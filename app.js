(function () {
  const data = window.TRIP_DATA;
  if (!data) return;

  const state = {
    activeDay: "day1",
    rokkoMode: "separate", // 'separate' | 'pass'
    dinnerMode: "soba",    // 'soba' | 'donkey'
    mapFilter: "all",
    activeVoter: "dad",
    votes: {} // { dad: { q1:'A', ..., memo:'' }, ... }
  };

  /* ---------- 1. D-Day Badge ---------- */
  function updateDDay() {
    const badge = document.getElementById("ddayBadge");
    if (!badge) return;
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const start = new Date(2027, 0, 15);
    const end = new Date(2027, 0, 19);
    const diffStart = Math.round((start - today) / 86400000);
    const diffEnd = Math.round((end - today) / 86400000);

    if (diffStart > 0) {
      badge.textContent = `출발까지 D-${diffStart}`;
    } else if (diffEnd >= 0) {
      badge.textContent = `여행 진행 중 · DAY ${Math.abs(diffStart) + 1}`;
    } else {
      badge.textContent = `2027.01.15–19 여행 기록`;
    }
  }

  /* ---------- 2. Share Button ---------- */
  function initShare() {
    const btn = document.getElementById("shareBtn");
    if (!btn) return;
    btn.addEventListener("click", async () => {
      const url = window.location.href;
      try {
        if (navigator.share) {
          await navigator.share({
            title: "2027 겨울 간사이 가족여행 가이드",
            text: "우리 가족 1/15~19 고베·오사카 4박 5일 일정표입니다.",
            url
          });
          return;
        }
        await navigator.clipboard.writeText(url);
        showToast("사이트 링크가 복사되었어요! 카톡에 붙여넣어 공유하세요.");
      } catch (_) {
        showToast("주소창의 링크를 복사해 가족 카톡방에 공유해 주세요.");
      }
    });
  }

  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 2800);
  }

  /* ---------- 3. Week Summary Strip ---------- */
  function renderWeekStrip() {
    const wrap = document.getElementById("weekStrip");
    if (!wrap) return;
    wrap.innerHTML = data.days
      .map((d) => {
        const pillClass = d.status === "confirmed" ? "status-done" : "status-tbd";
        return `
          <button type="button" class="week-card" data-jump-day="${d.id}">
            <div class="week-card-top">
              <span class="week-day">${d.dayNum}</span>
              <span class="status-pill ${pillClass}">${d.statusText}</span>
            </div>
            <div class="week-date">${d.dateLabel}</div>
            <div class="week-summary">${d.shortTitle}</div>
          </button>
        `;
      })
      .join("");

    wrap.querySelectorAll("[data-jump-day]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.activeDay = btn.dataset.jumpDay;
        renderDayTabs();
        renderDayPanel();
        document.getElementById("itinerary")?.scrollIntoView({ behavior: "smooth" });
      });
    });
  }

  /* ---------- 4. Day Tabs & Panel ---------- */
  function renderDayTabs() {
    const wrap = document.getElementById("dayTabs");
    if (!wrap) return;
    wrap.innerHTML = data.days
      .map((d) => {
        const active = d.id === state.activeDay ? "active" : "";
        return `
          <button type="button" role="tab" aria-selected="${d.id === state.activeDay}" class="day-tab ${active}" data-day="${d.id}">
            <span>${d.dayNum}</span>
            <span class="tab-sub">${d.dateLabel}</span>
          </button>
        `;
      })
      .join("");

    wrap.querySelectorAll(".day-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.activeDay = btn.dataset.day;
        renderDayTabs();
        renderDayPanel();
      });
    });
  }

  function formatYen(n) {
    return `${n.toLocaleString("ko-KR")}엔`;
  }

  // 1·2순위 식당 비교 카드용 사진 (해당 지점 실제 사진이 아닌 대표 음식 예시 · Wikimedia Commons CC)
  const DINNER_PHOTOS = {
    soba: {
      note: "※ 봇카케노 타쿠 매장·메뉴 실물이 아닌 <strong>대표 음식 예시 사진</strong>입니다.",
      photos: [
        {
          src: "images/dinner-sobameshi-teppan.jpg",
          alt: "철판에 담긴 소바메시 예시 사진 (오사카 이즈미사노의 다른 식당)",
          label: "소바메시",
          place: "예시 · 오사카 이즈미사노의 다른 식당",
          author: "Masayuki (Yuki) Kawagishi",
          source: "https://commons.wikimedia.org/wiki/File:Sobameshi_(8697338872).jpg",
          license: "CC BY 2.0",
          licenseUrl: "https://creativecommons.org/licenses/by/2.0/"
        },
        {
          src: "images/dinner-bokkake-yakisoba.jpg",
          alt: "봇카케 야키소바 예시 사진 (다른 식당 나가타 혼조켄)",
          label: "봇카케 야키소바",
          place: "예시 · 다른 식당 ‘나가타 혼조켄’",
          author: "Tokumeigakarinoaoshima",
          source: "https://commons.wikimedia.org/wiki/File:Nagata_Honjoken_Bokkake_Yakisoba.jpg",
          license: "CC BY-SA 4.0",
          licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/"
        }
      ]
    },
    donkey: {
      note: "※ 산노미야점이 아닌 <strong>같은 체인의 메뉴 예시 사진</strong>입니다. 현재 메뉴·구성은 다를 수 있어요.",
      photos: [
        {
          src: "images/dinner-donkey-egg.jpg",
          alt: "빗쿠리동키 에그버그 디시 예시 사진 (촬영 지점 미상)",
          label: "에그버그 디시",
          place: "예시 · 같은 체인(촬영 지점 미상)",
          author: "ノボホショコロトソ",
          source: "https://commons.wikimedia.org/wiki/File:%E3%81%B3%E3%81%A3%E3%81%8F%E3%82%8A%E3%83%89%E3%83%B3%E3%82%AD%E3%83%BC_%E3%82%A8%E3%83%83%E3%82%B0%E3%83%90%E3%83%BC%E3%82%B0%E3%83%87%E3%82%A3%E3%83%83%E3%82%B7%E3%83%A5.jpg",
          license: "CC BY 4.0",
          licenseUrl: "https://creativecommons.org/licenses/by/4.0/"
        },
        {
          src: "images/dinner-donkey-cheese.jpg",
          alt: "빗쿠리동키 퐁뒤풍 치즈버그 디시 예시 사진 (지바현 미나미교토쿠점, 2014년)",
          label: "퐁뒤풍 치즈버그 디시",
          place: "예시 · 지바 미나미교토쿠점(2014년)",
          author: "くろふね",
          source: "https://commons.wikimedia.org/wiki/File:%E3%83%95%E3%82%A9%E3%83%B3%E3%83%87%E3%83%A5%E9%A2%A8%E3%83%81%E3%83%BC%E3%82%BA%E3%83%90%E3%83%BC%E3%82%B0%E3%83%87%E3%82%A3%E3%83%83%E3%82%B7%E3%83%A5%EF%BC%88%E3%81%B3%E3%81%A3%E3%81%8F%E3%82%8A%E3%83%89%E3%83%B3%E3%82%AD%E3%83%BC%E5%8D%97%E8%A1%8C%E5%BE%B3%E5%BA%97%EF%BC%89.jpg",
          license: "CC BY-SA 4.0",
          licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/"
        }
      ]
    }
  };

  function renderDinnerPhotos(key) {
    const { note, photos } = DINNER_PHOTOS[key];
    return `
              <div class="food-photos">
                ${photos.map((p) => `
                <figure class="food-photo">
                  <img src="${p.src}" alt="${p.alt}" loading="lazy" />
                  <figcaption>
                    <strong>${p.label}</strong>
                    <span class="food-photo-place">${p.place}</span>
                    <span class="food-photo-credit">사진: <a href="${p.source}" target="_blank" rel="noopener">${p.author} / Wikimedia Commons</a> · <a href="${p.licenseUrl}" target="_blank" rel="noopener">${p.license}</a> · 축소</span>
                  </figcaption>
                </figure>`).join("")}
              </div>
              <p class="food-photo-note">${note}</p>`;
  }

  function renderDay1Extras() {
    const b = data.day1Budget;
    const rokko = b.rokkoOptions[state.rokkoMode];
    const dinner = b.dinnerOptions[state.dinnerMode];
    const items = [...b.baseItems, rokko, dinner];
    const totalYen = items.reduce((acc, cur) => acc + cur.yen, 0);
    const approxKrw = Math.round((totalYen * data.krwRate) / 1000) * 1000;

    return `
      <div class="day-extras-grid">
        <div class="card extra-card">
          <div class="card-head">
            <span class="card-icon">🍽️</span>
            <div>
              <h3 class="card-title">1일차 저녁 식당 1·2순위 비교</h3>
              <p class="card-sub">도보 5~10분 거리 · 현장 대기에 따라 즉시 전환</p>
            </div>
          </div>
          <div class="food-compare">
            <div class="food-option primary">
              <div class="food-option-head">
                <span class="food-rank">1순위 · 현지 명물</span>
                <span class="food-price">4인 약 4,724엔</span>
              </div>
              <div class="food-name">봇카케노 타쿠 (센터플라자 동관 B1)</div>
              <div class="food-jp">ぼっかけの拓 · 11:00~21:30 (L.O. 21:00) · 전석 금연</div>
              ${renderDinnerPhotos("soba")}
              <p class="food-meta">추천 조합: 계란 소바메시 2개 + 파 모던야키 + 호르몬 야키소바 + 돈페이야키. <strong>현금 결제</strong> · 20석 소규모라 19:40 사전예약 추천.</p>
              <a class="inline-map-link" href="https://www.google.com/maps/search/?api=1&query=ぼっかけの拓+神戸三宮" target="_blank" rel="noopener">구글 지도 열기 →</a>
            </div>
            <div class="food-option">
              <div class="food-option-head">
                <span class="food-rank rank-2">2순위 · 대기 10분 초과 시</span>
                <span class="food-price">4인 약 6,340엔</span>
              </div>
              <div class="food-name">빗쿠리동키 산노미야점</div>
              <div class="food-jp">びっくりドンキー 三宮店 · ~23:00 (L.O. 22:30) · 100석</div>
              ${renderDinnerPhotos("donkey")}
              <p class="food-meta">일본식 함박스테이크 전문 패밀리레스토랑. 카드·ICOCA 결제 가능, 늦은 시간에도 여유롭고 4인 각자 메뉴 선택 편리.</p>
              <a class="inline-map-link" href="https://www.google.com/maps/search/?api=1&query=びっくりドンキー+三宮店" target="_blank" rel="noopener">구글 지도 열기 →</a>
            </div>
          </div>
        </div>

        <div class="card extra-card">
          <div class="card-head">
            <span class="card-icon">💴</span>
            <div>
              <h3 class="card-title">1일차 4인 예상 예산 계산기</h3>
              <p class="card-sub">옵션을 눌러 실제 4인 총비용을 비교해 보세요</p>
            </div>
          </div>

          <div class="budget-toggles">
            <div class="toggle-group">
              <span class="toggle-label">롯코산 승차권</span>
              <div class="seg-control">
                <button type="button" class="seg-btn ${state.rokkoMode === "separate" ? "active" : ""}" data-rokko="separate">개별결제 (-680엔)</button>
                <button type="button" class="seg-btn ${state.rokkoMode === "pass" ? "active" : ""}" data-rokko="pass">주유승차권</button>
              </div>
            </div>
            <div class="toggle-group">
              <span class="toggle-label">저녁 식당</span>
              <div class="seg-control">
                <button type="button" class="seg-btn ${state.dinnerMode === "soba" ? "active" : ""}" data-dinner="soba">봇카케노 타쿠</button>
                <button type="button" class="seg-btn ${state.dinnerMode === "donkey" ? "active" : ""}" data-dinner="donkey">빗쿠리동키</button>
              </div>
            </div>
          </div>

          <ul class="budget-list">
            ${items.map((it) => `<li><span>${it.label}</span><strong>${formatYen(it.yen)}</strong></li>`).join("")}
          </ul>
          <div class="budget-total">
            <span class="budget-total-label">4인 합계 (교통 + 야경 + 저녁)</span>
            <span class="budget-total-val">${formatYen(totalYen)}</span>
          </div>
          <p class="card-footnote">※ 약 ${approxKrw.toLocaleString("ko-KR")}원 상당 (100엔 ≈ 920원 단순 환산, 음료·간식·택시 호출료 제외).</p>
        </div>
      </div>
    `;
  }

  function renderDayPanel() {
    const panel = document.getElementById("dayPanel");
    if (!panel) return;
    const day = data.days.find((d) => d.id === state.activeDay) || data.days[0];

    const routeHtml = day.routeFlow
      .map((step, i) => `${i > 0 ? '<span class="route-arrow">→</span>' : ""}<span class="route-chip">${step}</span>`)
      .join("");

    const calloutHtml = day.callout
      ? `
        <div class="alert-box ${day.callout.type === "warn" ? "alert-warn" : "alert-info"}">
          <span class="alert-icon">${day.callout.icon}</span>
          <div><strong>${day.callout.title}</strong><br />${day.callout.body}</div>
        </div>
      `
      : "";

    let bodyHtml = "";
    if (day.timeline && day.timeline.length) {
      const itemsHtml = day.timeline
        .map((item) => {
          const tipHtml = item.tip
            ? `<div class="tl-tip ${item.tipType === "warn" ? "tip-warn" : ""}">${item.tip}</div>`
            : "";
          const linksHtml =
            item.links && item.links.length
              ? `<div class="tl-links">${item.links
                  .map(
                    (lk) =>
                      `<a class="pill-link" href="${lk.url}" target="_blank" rel="noopener">📍 ${lk.label}</a>`
                  )
                  .join("")}</div>`
              : "";
          const thumbHtml = item.thumb
            ? `<div class="tl-thumb-wrap"><img class="tl-thumb" src="${item.thumb}" alt="${item.thumbAlt || item.title}" loading="lazy" /></div>`
            : "";
          const pollSlotHtml = item.pollAfter
            ? `<div class="tl-poll-slot" id="poll-${item.pollAfter}" data-poll-slot="${item.pollAfter}"></div>`
            : "";
          const bonusData = item.bonusAfter ? data[item.bonusAfter] : null;
          const bonusSlotHtml = bonusData
            ? `
              <div class="tl-bonus-slot" id="bonus-${item.bonusAfter}">
                <span class="tl-dot tl-bonus-dot" aria-hidden="true">🌅</span>
                <div class="tl-bonus-card">
                  <div class="tl-bonus-head">
                    <span class="tl-bonus-kicker">${bonusData.kicker}</span>
                    <h3 class="tl-bonus-title">${bonusData.title}</h3>
                    <p class="tl-bonus-sub">${bonusData.sub}</p>
                  </div>
                  <div class="tl-bonus-grid">
                    ${bonusData.items
                      .map(
                        (sp) => `
                          <article class="bonus-spot-card">
                            <div class="bonus-spot-img-wrap">
                              <img class="bonus-spot-img" src="${sp.thumb}" alt="${sp.thumbAlt || sp.title}" loading="lazy" />
                            </div>
                            <div class="bonus-spot-body">
                              <span class="bonus-spot-tag">${sp.tag}</span>
                              <h4 class="bonus-spot-title">${sp.title}</h4>
                              <div class="bonus-spot-meta">${sp.meta}</div>
                              <p class="bonus-spot-desc">${sp.desc}</p>
                              <div class="bonus-spot-links">
                                ${sp.links
                                  .map(
                                    (lk) =>
                                      `<a class="pill-link" href="${lk.url}" target="_blank" rel="noopener">📍 ${lk.label}</a>`
                                  )
                                  .join("")}
                              </div>
                            </div>
                          </article>
                        `
                      )
                      .join("")}
                  </div>
                </div>
              </div>
            `
            : "";
          return `
            <article class="tl-item ${item.highlight ? "highlight" : ""}">
              <span class="tl-dot" aria-hidden="true"></span>
              <div class="tl-top">
                <div class="tl-time-wrap">
                  <span class="tl-time">${item.time}</span>
                  ${item.badge ? `<span class="tl-badge">${item.badge}</span>` : ""}
                </div>
                ${item.cost ? `<span class="tl-cost">${item.cost}</span>` : ""}
              </div>
              <div class="tl-main ${item.thumb ? "has-thumb" : ""}">
                <div class="tl-text">
                  <h3 class="tl-title">${item.title}</h3>
                  <p class="tl-body">${item.body}</p>
                </div>
                ${thumbHtml}
              </div>
              ${tipHtml}
              ${linksHtml}
            </article>
            ${pollSlotHtml}
            ${bonusSlotHtml}
          `;
        })
        .join("");

      const voteSummarySlot = day.hasDay1Extras
        ? `<div class="vote-summary-slot" id="vote-summary"></div>`
        : "";
      bodyHtml = `<div class="timeline">${itemsHtml}</div>${voteSummarySlot}${day.hasDay1Extras ? renderDay1Extras() : ""}`;
    } else {
      bodyHtml = `
        <div class="card tbd-card">
          <div class="card-head">
            <span class="card-icon">🗓️</span>
            <div>
              <h3 class="card-title">가족 회의 후보 코스</h3>
              <p class="card-sub">${day.tbdIntro}</p>
            </div>
          </div>
          <div class="tbd-grid">
            ${day.tbdOptions
              .map(
                (opt) => `
                  <div class="tbd-option">
                    <span class="tbd-option-tag">${opt.tag}</span>
                    <h4>${opt.title}</h4>
                    <p>${opt.desc}</p>
                  </div>
                `
              )
              .join("")}
          </div>
        </div>
      `;
    }

    panel.innerHTML = `
      <div class="day-banner">
        <div class="day-banner-top">
          <span class="day-banner-kicker">${day.bannerKicker}</span>
          <span class="status-pill ${day.status === "confirmed" ? "status-done" : "status-tbd"}">${day.statusText}</span>
        </div>
        <h3 class="day-banner-title">${day.bannerTitle}</h3>
        <p class="day-banner-desc">${day.bannerDesc}</p>
        <div class="route-flow">${routeHtml}</div>
      </div>
      ${calloutHtml}
      ${bodyHtml}
    `;

    // Bind budget calculator toggles if rendered
    panel.querySelectorAll("[data-rokko]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.rokkoMode = btn.dataset.rokko;
        renderDayPanel();
      });
    });
    panel.querySelectorAll("[data-dinner]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.dinnerMode = btn.dataset.dinner;
        renderDayPanel();
      });
    });

    // Mount inline polls & vote summary if Day 1 is rendered
    if (day.hasDay1Extras) {
      mountVoteSummaryShell();
      syncAllVoteUI();
    }
  }

  /* ---------- 5. Interactive Leaflet Map ---------- */
  let mapInstance = null;
  let markersLayer = null;

  const mapPresets = [
    { id: "all", label: "전체 보기 (고베·우메다)" },
    { id: "kobe-all", label: "1일차 고베 전체" },
    { id: "rokko", label: "롯코산 환승 구간" },
    { id: "harbor", label: "산노미야 · 저녁 · 메리켄파크" },
    { id: "umeda", label: "우메다 숙소 2곳" }
  ];

  function initMap() {
    const controls = document.getElementById("mapControls");
    if (controls) {
      controls.innerHTML = mapPresets
        .map(
          (p) =>
            `<button type="button" class="map-filter-btn ${p.id === state.mapFilter ? "active" : ""}" data-filter="${p.id}">${p.label}</button>`
        )
        .join("");

      controls.querySelectorAll(".map-filter-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          state.mapFilter = btn.dataset.filter;
          controls.querySelectorAll(".map-filter-btn").forEach((b) => b.classList.toggle("active", b === btn));
          updateMapView();
        });
      });
    }

    const qrWrap = document.getElementById("quickRoutes");
    if (qrWrap) {
      qrWrap.innerHTML = data.quickRoutes
        .map(
          (r) => `
            <a class="quick-route-card" href="${r.url}" target="_blank" rel="noopener">
              <div>
                <div class="qr-tag">${r.tag}</div>
                <div class="qr-title">${r.title}</div>
              </div>
              <div class="qr-action">구글 지도 길찾기 열기 →</div>
            </a>
          `
        )
        .join("");
    }

    if (typeof L === "undefined") return;
    const mapEl = document.getElementById("tripMap");
    if (!mapEl) return;

    mapInstance = L.map(mapEl, { scrollWheelZoom: false });
    L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: "&copy; OpenStreetMap contributors",
      maxZoom: 19
    }).addTo(mapInstance);

    markersLayer = L.layerGroup().addTo(mapInstance);
    updateMapView();
  }

  function updateMapView() {
    if (!mapInstance || !markersLayer) return;
    markersLayer.clearLayers();

    const filter = state.mapFilter;
    const visiblePins = data.mapPins.filter((pin) => {
      if (filter === "all") return true;
      if (filter === "kobe-all") return pin.group !== "umeda";
      if (filter === "rokko") return pin.group === "rokko" || pin.id === 2;
      if (filter === "harbor") return pin.group === "harbor" || pin.id === 2;
      if (filter === "umeda") return pin.group === "umeda";
      return true;
    });

    // Draw Day 1 Kobe route polyline when showing Kobe
    if (filter === "all" || filter === "kobe-all" || filter === "rokko" || filter === "harbor") {
      const seqIds =
        filter === "rokko"
          ? [2, 3, 4, 5, 4, 3, 6, 2]
          : filter === "harbor"
          ? [2, 7, 9, 10, 11, 2]
          : [1, 2, 3, 4, 5, 6, 7, 9, 10, 11, 2];

      const latlngs = seqIds
        .map((id) => data.mapPins.find((p) => p.id === id))
        .filter(Boolean)
        .map((p) => [p.lat, p.lng]);

      L.polyline(latlngs, {
        color: "#c47622",
        weight: 3,
        opacity: 0.78,
        dashArray: "7 7"
      }).addTo(markersLayer);
    }

    const bounds = [];
    visiblePins.forEach((pin) => {
      bounds.push([pin.lat, pin.lng]);
      const icon = L.divIcon({
        className: "",
        html: `<div class="custom-pin pin-${pin.cat}">${pin.num}</div>`,
        iconSize: [28, 28],
        iconAnchor: [14, 14],
        popupAnchor: [0, -14]
      });

      const gmapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(pin.q)}`;
      const popupThumb = pin.thumb
        ? `<img class="popup-thumb" src="${pin.thumb}" alt="${pin.title}" loading="lazy" />`
        : "";
      const popupHtml = `
        <div class="popup-box">
          ${popupThumb}
          <div class="popup-tag">POINT ${pin.num}</div>
          <div class="popup-title">${pin.title}</div>
          <div class="popup-note">${pin.note}</div>
          <a class="popup-link" href="${gmapUrl}" target="_blank" rel="noopener">구글 지도로 열기 ↗</a>
        </div>
      `;

      L.marker([pin.lat, pin.lng], { icon }).bindPopup(popupHtml).addTo(markersLayer);
    });

    if (bounds.length > 1) {
      mapInstance.fitBounds(bounds, { padding: [42, 42], maxZoom: 15 });
    } else if (bounds.length === 1) {
      mapInstance.setView(bounds[0], 15);
    }
  }

  /* ---------- 6. Japanese Phrase Cards & Modal ---------- */
  function initPhrases() {
    const grid = document.getElementById("phraseGrid");
    const modal = document.getElementById("phraseModal");
    const closeBtn = document.getElementById("modalClose");
    if (!grid || !modal) return;

    grid.innerHTML = data.phrases
      .map(
        (p, idx) => `
          <button type="button" class="phrase-card" data-phrase="${idx}">
            <div class="phrase-top">
              <span class="phrase-tag">${p.tag}</span>
              <span class="phrase-zoom">크게 보기 ↗</span>
            </div>
            <div class="phrase-jp">${p.jp}</div>
            <div class="phrase-pron">${p.pron}</div>
            <div class="phrase-ko">${p.ko}</div>
          </button>
        `
      )
      .join("");

    function openModal(idx) {
      const p = data.phrases[idx];
      if (!p) return;
      document.getElementById("modalTag").textContent = p.tag;
      document.getElementById("modalJpText").textContent = p.jp;
      document.getElementById("modalPron").textContent = p.pron;
      document.getElementById("modalKo").textContent = p.ko;
      document.getElementById("modalExtra").textContent = p.extra || "";
      modal.hidden = false;
      modal.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
    }

    function closeModal() {
      modal.hidden = true;
      modal.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
    }

    grid.querySelectorAll(".phrase-card").forEach((card) => {
      card.addEventListener("click", () => openModal(Number(card.dataset.phrase)));
    });

    closeBtn?.addEventListener("click", closeModal);
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeModal();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !modal.hidden) closeModal();
    });
  }

  /* ---------- 7. Payment Matrix & Checklist ---------- */
  function renderPayments() {
    const tbody = document.querySelector("#paymentTable tbody");
    if (!tbody) return;
    const renderMark = (val) => {
      if (val === "ok") return '<span class="mark-ok">○</span>';
      if (val === "warn") return '<span class="mark-warn">△</span>';
      return '<span class="mark-no">✕</span>';
    };

    tbody.innerHTML = data.payments
      .map(
        (row) => `
          <tr>
            <td>${row.name}</td>
            <td>${renderMark(row.icoca)}</td>
            <td>${renderMark(row.card)}</td>
            <td>${renderMark(row.cash)}</td>
          </tr>
        `
      )
      .join("");
  }

  function initChecklist() {
    const listEl = document.getElementById("checklistEl");
    const counterEl = document.getElementById("checklistCounter");
    const progressEl = document.getElementById("checklistProgress");
    if (!listEl) return;

    const STORAGE_KEY = "kansai_2027_family_checklist_v1";
    let saved = {};
    try {
      saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
    } catch (_) {
      saved = {};
    }

    function updateProgress() {
      const total = data.checklist.length;
      const done = data.checklist.filter((item) => Boolean(saved[item.id])).length;
      if (counterEl) counterEl.textContent = `${done} / ${total}`;
      if (progressEl) progressEl.style.width = `${Math.round((done / total) * 100)}%`;
    }

    listEl.innerHTML = data.checklist
      .map((item) => {
        const checked = Boolean(saved[item.id]);
        return `
          <li class="check-item ${checked ? "checked" : ""}" data-cid="${item.id}">
            <label>
              <input type="checkbox" ${checked ? "checked" : ""} />
              <span class="check-text"><span class="check-tag">[${item.tag}]</span>${item.text}</span>
            </label>
          </li>
        `;
      })
      .join("");

    listEl.querySelectorAll(".check-item").forEach((li) => {
      const cb = li.querySelector('input[type="checkbox"]');
      cb.addEventListener("change", () => {
        const id = li.dataset.cid;
        saved[id] = cb.checked;
        li.classList.toggle("checked", cb.checked);
        try {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(saved));
        } catch (_) {}
        updateProgress();
      });
    });

    updateProgress();
  }

  /* ---------- 7.5. Family Poll & Live Google Sheets Sync ---------- */
  const VOTE_STORAGE_KEY = "kansai_2027_family_votes_v1";
  let memoSaveTimer = null;
  let syncStatus = "loading"; // 'loading' | 'synced' | 'saving' | 'offline'
  let latestSaveSeq = 0;
  let activeSaveCount = 0;

  function hasAnyVote(entry) {
    if (!entry) return false;
    return data.pollQuestions.some((q) => Boolean(entry[q.id])) || Boolean((entry.memo || "").trim());
  }

  function sanitizeVoteEntry(raw) {
    if (!raw || typeof raw !== "object") return {};
    const out = {};
    data.pollQuestions.forEach((q) => {
      if (typeof raw[q.id] === "string" && q.options.some((o) => o.id === raw[q.id])) {
        out[q.id] = raw[q.id];
      }
    });
    if (typeof raw.memo === "string" && raw.memo.trim()) {
      out.memo = raw.memo.slice(0, 160);
    }
    if (typeof raw.updatedAt === "string" && raw.updatedAt) {
      out.updatedAt = raw.updatedAt;
    }
    return out;
  }

  function sanitizeVotesMap(rawMap) {
    const validMembers = new Set(data.familyMembers.map((m) => m.id));
    const cleanMap = {};
    if (!rawMap || typeof rawMap !== "object") return cleanMap;
    Object.keys(rawMap).forEach((memberId) => {
      if (validMembers.has(memberId)) {
        const clean = sanitizeVoteEntry(rawMap[memberId]);
        if (hasAnyVote(clean)) cleanMap[memberId] = clean;
      }
    });
    return cleanMap;
  }

  function loadVotesLocal() {
    try {
      const parsed = JSON.parse(localStorage.getItem(VOTE_STORAGE_KEY) || "{}");
      state.votes = sanitizeVotesMap(parsed);
    } catch (_) {
      state.votes = {};
    }
  }

  function saveVotesLocal() {
    try {
      localStorage.setItem(VOTE_STORAGE_KEY, JSON.stringify(state.votes));
    } catch (_) {}
  }

  function setSyncStatus(status) {
    syncStatus = status;
    const pill = document.getElementById("syncStatusPill");
    if (!pill) return;
    pill.classList.remove("is-saving", "is-offline");
    if (status === "loading") {
      pill.classList.add("is-saving");
      pill.textContent = "⏳ 최신 투표 불러오는 중...";
    } else if (status === "saving") {
      pill.classList.add("is-saving");
      pill.textContent = "⏳ 구글 시트에 저장 중...";
    } else if (status === "offline") {
      pill.classList.add("is-offline");
      pill.textContent = "⚠️ 오프라인 (이 기기에만 임시 저장)";
    } else {
      pill.textContent = "🟢 실시간 저장 연결됨";
    }
  }

  async function fetchVotesFromServer(showNotice = false) {
    if (!data.voteApiUrl) {
      setSyncStatus("offline");
      return;
    }
    setSyncStatus("loading");
    try {
      const res = await fetch(data.voteApiUrl, {
        method: "GET",
        cache: "no-store"
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const json = await res.json();
      if (!json || !json.ok) throw new Error("Invalid response");

      const memoEl = document.getElementById("voteMemo");
      const isEditingMemo = memoEl && document.activeElement === memoEl;
      const liveMemoDraft = isEditingMemo ? memoEl.value : null;

      state.votes = sanitizeVotesMap(json.votes);
      if (liveMemoDraft !== null) {
        if (!state.votes[state.activeVoter]) state.votes[state.activeVoter] = {};
        state.votes[state.activeVoter].memo = liveMemoDraft;
      }
      saveVotesLocal();
      setSyncStatus("synced");
      syncAllVoteUI();
      if (showNotice) {
        showToast("최신 가족 투표 현황을 불러왔어요!");
      }
    } catch (_) {
      setSyncStatus("offline");
      if (showNotice) {
        showToast("서버 연결이 불안정해요. 잠시 후 다시 시도해 주세요.");
      }
    }
  }

  async function saveMemberVoteToServer(memberId, { showToastOnDone = false } = {}) {
    if (!data.voteApiUrl) {
      setSyncStatus("offline");
      return false;
    }
    const entry = state.votes[memberId] || {};
    const mySeq = ++latestSaveSeq;
    activeSaveCount += 1;
    setSyncStatus("saving");
    try {
      const res = await fetch(data.voteApiUrl, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify({
          action: "save",
          member: memberId,
          q1: entry.q1 || "",
          q3: entry.q3 || "",
          memo: (entry.memo || "").trim()
        })
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const json = await res.json();
      if (!json || !json.ok) throw new Error("Save failed");

      const serverVotes = sanitizeVotesMap(json.votes);
      const memoEl = document.getElementById("voteMemo");
      const isEditingMemo = memoEl && document.activeElement === memoEl;
      const liveMemoDraft = isEditingMemo ? memoEl.value : null;

      if (mySeq === latestSaveSeq) {
        // Latest response: authoritative for all members
        state.votes = serverVotes;
      } else {
        // Stale response: merge other members only, preserve newer local edits for memberId
        const localMemberCopy = state.votes[memberId];
        state.votes = { ...serverVotes };
        if (localMemberCopy) state.votes[memberId] = localMemberCopy;
      }

      if (liveMemoDraft !== null) {
        if (!state.votes[state.activeVoter]) state.votes[state.activeVoter] = {};
        state.votes[state.activeVoter].memo = liveMemoDraft;
      }
      saveVotesLocal();
      activeSaveCount = Math.max(0, activeSaveCount - 1);
      if (activeSaveCount === 0) setSyncStatus("synced");
      syncAllVoteUI();
      if (showToastOnDone) {
        showToast("구글 시트에 저장되었어요! 가족 모두에게 실시간 공유됩니다.");
      }
      return true;
    } catch (_) {
      activeSaveCount = Math.max(0, activeSaveCount - 1);
      setSyncStatus("offline");
      showToast("실시간 저장에 실패했어요. 네트워크 확인 후 [내 의견 저장]을 눌러주세요.");
      return false;
    }
  }

  async function resetVotesOnServer() {
    if (!data.voteApiUrl) {
      state.votes = {};
      saveVotesLocal();
      syncAllVoteUI();
      return;
    }
    setSyncStatus("saving");
    try {
      const res = await fetch(data.voteApiUrl, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify({ action: "reset" })
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const json = await res.json();
      if (!json || !json.ok) throw new Error("Reset failed");

      state.votes = sanitizeVotesMap(json.votes);
      saveVotesLocal();
      setSyncStatus("synced");
      syncAllVoteUI();
      showToast("구글 시트의 모든 가족 투표 기록이 초기화되었습니다.");
    } catch (_) {
      setSyncStatus("offline");
      showToast("초기화 중 네트워크 오류가 발생했어요. 잠시 후 다시 시도해 주세요.");
    }
  }

  function buildPermanentPollUrl() {
    return `${window.location.origin}${window.location.pathname}#poll-q1`;
  }

  function buildKakaoSummaryText() {
    const member = data.familyMembers.find((m) => m.id === state.activeVoter) || data.familyMembers[0];
    const entry = state.votes[member.id] || {};
    const lines = [`🗳️ [${member.label}의 2027 오사카·고베 투표 완료!]`];

    data.pollQuestions.forEach((q) => {
      const picked = q.options.find((o) => o.id === entry[q.id]);
      lines.push(`• ${q.badge}: ${picked ? picked.short : "미선택"}`);
    });

    if ((entry.memo || "").trim()) {
      lines.push(`💬 메모: ${entry.memo.trim()}`);
    }

    const votedNames = data.familyMembers
      .filter((m) => hasAnyVote(state.votes[m.id]))
      .map((m) => m.label);

    lines.push("");
    lines.push(`📊 현재 참여(${votedNames.length}/4): ${votedNames.join(", ") || "없음"}`);
    lines.push("👇 아래 링크에서 실시간 집계 확인 & 투표하기:");
    lines.push(buildPermanentPollUrl());
    return lines.join("\n");
  }

  function buildVoterPillsHtml() {
    return data.familyMembers
      .map((m) => {
        const active = m.id === state.activeVoter ? "active" : "";
        const done = hasAnyVote(state.votes[m.id]);
        return `
          <button type="button" role="radio" aria-checked="${m.id === state.activeVoter}" class="voter-pill ${active}" data-voter="${m.id}">
            <span>${m.emoji} ${m.label}</span>
            ${done ? '<span class="voted-dot" title="투표 완료"></span>' : ""}
          </button>
        `;
      })
      .join("");
  }

  function bindVoterPills(container) {
    if (!container) return;
    container.querySelectorAll(".voter-pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.activeVoter = btn.dataset.voter;
        syncAllVoteUI();
      });
    });
  }

  function renderInlinePollSlot(slotEl) {
    const qid = slotEl.dataset.pollSlot;
    const q = data.pollQuestions.find((item) => item.id === qid);
    if (!q) return;

    const currentEntry = state.votes[state.activeVoter] || {};
    const selectedId = currentEntry[q.id];
    const briefingHtml =
      Array.isArray(q.briefing) && q.briefing.length
        ? `
          <div class="poll-briefing">
            <div class="poll-briefing-title">📌 투표 전 사전 설명</div>
            <ul class="poll-briefing-list">
              ${q.briefing.map((line) => `<li>${line}</li>`).join("")}
            </ul>
          </div>
        `
        : "";

    const optionsHtml = q.options
      .map((opt) => {
        const sel = selectedId === opt.id ? "selected" : "";
        const voters = data.familyMembers.filter((m) => (state.votes[m.id] || {})[q.id] === opt.id);
        const miniTags = voters.length
          ? `<div class="tl-poll-mini-tally">${voters.map((v) => `<span class="voter-tag">${v.emoji} ${v.label}</span>`).join("")}</div>`
          : "";
        return `
          <button type="button" class="poll-opt ${sel}" data-qid="${q.id}" data-oid="${opt.id}">
            <span class="poll-radio" aria-hidden="true"></span>
            <span class="poll-opt-body">
              <div class="poll-opt-title">${opt.title}</div>
              <div class="poll-opt-desc">${opt.desc}</div>
              ${miniTags}
            </span>
          </button>
        `;
      })
      .join("");

    const footerJump =
      q.id === "q3"
        ? `<div class="tl-poll-foot"><a href="#vote-summary" class="tl-poll-jump-summary">👇 아래에서 한마디 남기고 카톡 공유하기</a></div>`
        : `<div class="tl-poll-foot"><span class="tl-poll-foot-hint">선택 즉시 자동 저장됩니다 · 아래 투표 ②까지 고른 뒤 카톡으로 공유해 주세요</span></div>`;

    slotEl.innerHTML = `
      <span class="tl-dot tl-poll-dot" aria-hidden="true">🗳️</span>
      <div class="tl-poll-card">
        <div class="tl-poll-banner">
          <span class="tl-poll-kicker">FAMILY POLL · 여기서 잠깐! 가족 의견 투표</span>
        </div>
        <div class="tl-poll-voter-row">
          <span class="tl-poll-voter-label">누구의 의견?</span>
          <div class="voter-pills compact" role="radiogroup" aria-label="가족 구성원 선택">${buildVoterPillsHtml()}</div>
        </div>
        <div class="poll-q-head">
          <span class="poll-q-num">${q.badge}</span>
          <h3 class="poll-q-title">${q.title}</h3>
        </div>
        <p class="poll-q-sub">${q.sub}</p>
        ${briefingHtml}
        <div class="poll-options">${optionsHtml}</div>
        ${footerJump}
      </div>
    `;

    bindVoterPills(slotEl);
    slotEl.querySelectorAll(".poll-opt").forEach((btn) => {
      btn.addEventListener("click", () => {
        const targetQid = btn.dataset.qid;
        const oid = btn.dataset.oid;
        if (!state.votes[state.activeVoter]) state.votes[state.activeVoter] = {};
        state.votes[state.activeVoter][targetQid] = oid;
        saveVotesLocal();
        syncAllVoteUI();
        saveMemberVoteToServer(state.activeVoter);
      });
    });
  }

  function mountVoteSummaryShell() {
    const wrap = document.getElementById("vote-summary");
    if (!wrap) return;

    wrap.innerHTML = `
      <div class="vote-summary-grid">
        <div class="card vote-form-card">
          <div class="card-head">
            <span class="card-icon">🗳️</span>
            <div>
              <h3 class="card-title">투표 마무리 &amp; 가족 카톡방 알리기</h3>
              <p class="card-sub">위 2개 투표 선택 후 한마디를 남겨 저장·공유해 주세요</p>
            </div>
          </div>

          <div class="vote-confirmed-banner" role="note">
            <span class="vote-confirmed-badge">✅ 사전 확정</span>
            <span>짐 보관 = <strong>ecbo cloak 사전예약</strong>(빅에코 산노미야역 앞점) · 저녁 = <strong>봇카케노 타쿠</strong> 우선(대기 10분 초과 시 빗쿠리동키)</span>
          </div>

          <div class="voter-bar">
            <span class="voter-bar-label">누구의 의견인가요?</span>
            <div class="voter-pills" id="summaryVoterPills" role="radiogroup" aria-label="가족 구성원 선택"></div>
          </div>

          <div class="memo-field">
            <label for="voteMemo" class="memo-label">💬 가족에게 남길 한마디 (선택)</label>
            <textarea id="voteMemo" rows="2" maxlength="160" placeholder="예: 1월이라 추우니까 저녁 후엔 택시 타자! / 롯코산 야경 꼭 가보고 싶어"></textarea>
          </div>

          <div class="vote-actions">
            <button type="button" class="btn-save-vote" id="saveVoteBtn">
              💾 내 의견 저장
            </button>
            <button type="button" class="btn-primary-vote" id="copyVoteBtn">
              📋 카톡에 투표 알리기 (복사)
            </button>
            <button type="button" class="btn-secondary-vote" id="nativeShareVoteBtn">
              ↗ 카톡으로 바로 공유
            </button>
          </div>
          <p class="card-footnote" id="voteStatusHint">
            ※ 선택 즉시 구글 시트에 자동 저장되어 가족 모두에게 실시간 공유됩니다.
          </p>
        </div>

        <div class="card vote-board-card">
          <div class="card-head board-head">
            <div class="board-head-left">
              <span class="card-icon">📊</span>
              <div>
                <h3 class="card-title">가족 의견 집계판</h3>
                <p class="card-sub">구글 시트와 실시간으로 동기화됩니다</p>
              </div>
            </div>
          </div>

          <div class="board-sync-bar">
            <span class="sync-pill" id="syncStatusPill">🟢 실시간 저장 연결됨</span>
            <div class="board-sync-actions">
              <button type="button" class="btn-sync-refresh" id="refreshVoteBtn" title="최신 투표 불러오기">🔄 새로고침</button>
              <button type="button" class="btn-reset-vote" id="resetVoteBtn" title="전체 투표 초기화">초기화</button>
            </div>
          </div>

          <div class="member-status-row" id="memberStatusRow"></div>
          <div class="tally-list" id="tallyList"></div>
          <div class="memo-wall" id="memoWall"></div>
        </div>
      </div>
    `;

    setSyncStatus(syncStatus);

    const memoEl = document.getElementById("voteMemo");
    memoEl?.addEventListener("input", () => {
      if (!state.votes[state.activeVoter]) state.votes[state.activeVoter] = {};
      state.votes[state.activeVoter].memo = memoEl.value;
      saveVotesLocal();
      renderMemoWall();
      renderMemberStatusRow();
      updateAllVoterDots();
      const voterId = state.activeVoter;
      clearTimeout(memoSaveTimer);
      memoSaveTimer = setTimeout(() => {
        memoSaveTimer = null;
        saveMemberVoteToServer(voterId);
      }, 900);
    });

    const saveBtn = document.getElementById("saveVoteBtn");
    saveBtn?.addEventListener("click", async () => {
      const entry = state.votes[state.activeVoter];
      if (!hasAnyVote(entry)) {
        showToast("먼저 위 1일차 투표에서 1개 이상 선택하거나 메모를 입력해 주세요!");
        return;
      }
      if (memoSaveTimer) {
        clearTimeout(memoSaveTimer);
        memoSaveTimer = null;
      }
      await saveMemberVoteToServer(state.activeVoter, { showToastOnDone: true });
    });

    const copyBtn = document.getElementById("copyVoteBtn");
    copyBtn?.addEventListener("click", async () => {
      const entry = state.votes[state.activeVoter];
      if (!hasAnyVote(entry)) {
        showToast("먼저 위 1일차 투표에서 1개 이상 선택해 주세요!");
        return;
      }
      if (memoSaveTimer) {
        clearTimeout(memoSaveTimer);
        memoSaveTimer = null;
        await saveMemberVoteToServer(state.activeVoter);
      }
      const msg = buildKakaoSummaryText();
      const copied = await copyTextSafe(msg);
      if (copied) {
        showToast("투표 요약과 사이트 링크가 복사되었어요! 가족 카톡방에 붙여넣으세요.");
      } else {
        window.prompt("아래 내용을 복사해 가족 카톡방에 붙여넣으세요:", msg);
      }
    });

    const shareBtn = document.getElementById("nativeShareVoteBtn");
    shareBtn?.addEventListener("click", async () => {
      const entry = state.votes[state.activeVoter];
      if (!hasAnyVote(entry)) {
        showToast("먼저 위 1일차 투표에서 1개 이상 선택해 주세요!");
        return;
      }
      if (memoSaveTimer) {
        clearTimeout(memoSaveTimer);
        memoSaveTimer = null;
        await saveMemberVoteToServer(state.activeVoter);
      }
      const msg = buildKakaoSummaryText();
      if (navigator.share) {
        try {
          await navigator.share({
            title: "2027 오사카·고베 가족여행 투표",
            text: msg
          });
          return;
        } catch (err) {
          if (err && err.name === "AbortError") return;
        }
      }
      const copied = await copyTextSafe(msg);
      if (copied) {
        showToast("카톡에 붙여넣을 수 있도록 복사했어요!");
      } else {
        window.prompt("아래 내용을 복사해 가족 카톡방에 붙여넣으세요:", msg);
      }
    });

    const refreshBtn = document.getElementById("refreshVoteBtn");
    refreshBtn?.addEventListener("click", () => {
      fetchVotesFromServer(true);
    });

    const resetBtn = document.getElementById("resetVoteBtn");
    resetBtn?.addEventListener("click", () => {
      if (!window.confirm("구글 시트에 저장된 모든 가족의 투표 기록을 초기화할까요?")) return;
      if (memoSaveTimer) {
        clearTimeout(memoSaveTimer);
        memoSaveTimer = null;
      }
      resetVotesOnServer();
    });
  }

  function updateAllVoterDots() {
    document.querySelectorAll(".voter-pill[data-voter]").forEach((pill) => {
      const memberId = pill.dataset.voter;
      const done = hasAnyVote(state.votes[memberId]);
      const existingDot = pill.querySelector(".voted-dot");
      if (done && !existingDot) {
        const dot = document.createElement("span");
        dot.className = "voted-dot";
        dot.title = "투표 완료";
        pill.appendChild(dot);
      } else if (!done && existingDot) {
        existingDot.remove();
      }
    });
  }

  function syncAllVoteUI() {
    // 1. Inline poll cards inside timeline
    document.querySelectorAll("[data-poll-slot]").forEach((slotEl) => {
      renderInlinePollSlot(slotEl);
    });

    // 2. Summary voter pills
    const summaryPillsEl = document.getElementById("summaryVoterPills");
    if (summaryPillsEl) {
      summaryPillsEl.innerHTML = buildVoterPillsHtml();
      bindVoterPills(summaryPillsEl);
    }

    // 3. Memo input (preserve focus)
    const memoEl = document.getElementById("voteMemo");
    const currentEntry = state.votes[state.activeVoter] || {};
    if (memoEl && document.activeElement !== memoEl) {
      memoEl.value = currentEntry.memo || "";
    }

    // 4. Member chips, tally bars, memo wall
    renderMemberStatusRow();
    renderTallyList();
    renderMemoWall();
  }

  function renderTallyList() {
    const tallyEl = document.getElementById("tallyList");
    if (!tallyEl) return;
    tallyEl.innerHTML = data.pollQuestions
      .map((q) => {
        const qVotersCount = data.familyMembers.filter(
          (m) => Boolean((state.votes[m.id] || {})[q.id])
        ).length;
        const rows = q.options
          .map((opt) => {
            const voters = data.familyMembers.filter(
              (m) => (state.votes[m.id] || {})[q.id] === opt.id
            );
            const pct = qVotersCount > 0 ? Math.round((voters.length / qVotersCount) * 100) : 0;
            const tagsHtml = voters.map((v) => `<span class="voter-tag">${v.label}</span>`).join("");
            return `
              <div class="tally-row">
                <div class="tally-row-top">
                  <span>${opt.short}</span>
                  <span class="tally-voters">${tagsHtml || '<span style="color:#9aa6b5">0표</span>'}</span>
                </div>
                <div class="tally-bar"><div class="tally-fill" style="width:${pct}%"></div></div>
              </div>
            `;
          })
          .join("");
        return `<div class="tally-q"><div class="tally-q-title">${q.badge} · ${q.title}</div>${rows}</div>`;
      })
      .join("");
  }

  function renderMemberStatusRow() {
    const statusRowEl = document.getElementById("memberStatusRow");
    if (!statusRowEl) return;
    statusRowEl.innerHTML = data.familyMembers
      .map((m) => {
        const done = hasAnyVote(state.votes[m.id]);
        return `
          <div class="member-chip ${done ? "done" : ""}">
            ${m.emoji} ${m.label}
            <small>${done ? "참여 완료" : "대기 중"}</small>
          </div>
        `;
      })
      .join("");
  }

  function renderMemoWall() {
    const memoWallEl = document.getElementById("memoWall");
    if (!memoWallEl) return;
    const memos = data.familyMembers
      .map((m) => ({ label: m.label, emoji: m.emoji, text: ((state.votes[m.id] || {}).memo || "").trim() }))
      .filter((x) => x.text);

    memoWallEl.innerHTML = `
      <div class="memo-wall-title">💬 가족 한마디 모음</div>
      ${
        memos.length
          ? memos.map((x) => `<div class="memo-bubble"><strong>${x.emoji} ${x.label}</strong>${escapeHtml(x.text)}</div>`).join("")
          : '<p class="memo-empty">아직 남겨진 메모가 없습니다. 먹고 싶은 메뉴나 원하는 코스를 적어주세요!</p>'
      }
    `;
  }

  async function copyTextSafe(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch (_) {}
    }
    try {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand("copy");
      document.body.removeChild(ta);
      if (ok) return true;
    } catch (_) {}
    return false;
  }

  function escapeHtml(str) {
    return str
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function jumpToFirstPoll(smooth = true) {
    if (state.activeDay !== "day1") {
      state.activeDay = "day1";
      renderDayTabs();
      renderDayPanel();
    }
    const target = document.getElementById("poll-q1");
    target?.scrollIntoView({ behavior: smooth ? "smooth" : "instant", block: "start" });
  }

  function initVoteJumpLinks() {
    document.querySelectorAll("[data-jump-vote]").forEach((el) => {
      el.addEventListener("click", (e) => {
        e.preventDefault();
        jumpToFirstPoll(true);
      });
    });
  }

  function handleInitialHashScroll() {
    const hash = window.location.hash;
    if (hash === "#vote" || hash === "#poll-q1") {
      requestAnimationFrame(() => jumpToFirstPoll(false));
    } else if (hash === "#poll-q3" || hash === "#vote-summary") {
      requestAnimationFrame(() => {
        const el = document.getElementById(hash.slice(1));
        el?.scrollIntoView({ behavior: "instant", block: "start" });
      });
    }
  }

  /* ---------- 8. Sticky Nav Active Spy ---------- */
  function initNavSpy() {
    const links = Array.from(document.querySelectorAll(".sticky-nav .nav-link:not([data-jump-vote])"));
    const sections = links
      .map((a) => document.querySelector(a.getAttribute("href")))
      .filter(Boolean);

    if (!("IntersectionObserver" in window) || !sections.length) return;

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = `#${entry.target.id}`;
            links.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === id));
          }
        });
      },
      { rootMargin: "-30% 0px -60% 0px" }
    );

    sections.forEach((sec) => io.observe(sec));
  }

  /* ---------- Init ---------- */
  updateDDay();
  initShare();
  renderWeekStrip();
  loadVotesLocal();
  initVoteJumpLinks();
  renderDayTabs();
  renderDayPanel();
  fetchVotesFromServer(false);
  handleInitialHashScroll();
  initMap();
  initPhrases();
  renderPayments();
  initChecklist();
  initNavSpy();
})();

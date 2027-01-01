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
          `;
        })
        .join("");

      bodyHtml = `<div class="timeline">${itemsHtml}</div>${day.hasDay1Extras ? renderDay1Extras() : ""}`;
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

  /* ---------- 7.5. Family Poll & Relay Share ---------- */
  const VOTE_STORAGE_KEY = "kansai_2027_family_votes_v1";

  function encodeVotes(obj) {
    try {
      const json = JSON.stringify(obj);
      const bytes = new TextEncoder().encode(json);
      let bin = "";
      bytes.forEach((b) => (bin += String.fromCharCode(b)));
      return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
    } catch (_) {
      return "";
    }
  }

  function decodeVotes(str) {
    try {
      const pad = str.length % 4 ? "=".repeat(4 - (str.length % 4)) : "";
      const bin = atob(str.replace(/-/g, "+").replace(/_/g, "/") + pad);
      const bytes = Uint8Array.from(bin, (c) => c.charCodeAt(0));
      const parsed = JSON.parse(new TextDecoder().decode(bytes));
      return parsed && typeof parsed === "object" ? parsed : {};
    } catch (_) {
      return {};
    }
  }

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
    return out;
  }

  function loadVotes() {
    const validMembers = new Set(data.familyMembers.map((m) => m.id));
    let local = {};
    try {
      const parsed = JSON.parse(localStorage.getItem(VOTE_STORAGE_KEY) || "{}");
      if (parsed && typeof parsed === "object") {
        Object.keys(parsed).forEach((memberId) => {
          if (validMembers.has(memberId)) {
            const clean = sanitizeVoteEntry(parsed[memberId]);
            if (hasAnyVote(clean)) local[memberId] = clean;
          }
        });
      }
    } catch (_) {
      local = {};
    }

    const params = new URLSearchParams(window.location.search);
    const encoded = params.get("v");
    let fromUrl = {};
    let mergedFromUrlCount = 0;
    if (encoded) {
      const decoded = decodeVotes(encoded);
      Object.keys(decoded).forEach((memberId) => {
        if (validMembers.has(memberId)) {
          const clean = sanitizeVoteEntry(decoded[memberId]);
          if (hasAnyVote(clean)) {
            fromUrl[memberId] = clean;
            mergedFromUrlCount += 1;
          }
        }
      });
    }

    // Merge URL votes on top of local votes per member so relay links accumulate everyone's answers
    const merged = { ...local };
    Object.keys(fromUrl).forEach((memberId) => {
      merged[memberId] = { ...(merged[memberId] || {}), ...fromUrl[memberId] };
    });

    state.votes = merged;
    saveVotes();

    // Pick first unvoted member by default if URL brought existing votes
    if (mergedFromUrlCount > 0) {
      const nextUnvoted = data.familyMembers.find((m) => !hasAnyVote(state.votes[m.id]));
      if (nextUnvoted) state.activeVoter = nextUnvoted.id;
      showToast(`가족 ${mergedFromUrlCount}명의 투표가 합쳐졌어요! 이어서 투표해 주세요.`);
    }
  }

  function saveVotes() {
    try {
      localStorage.setItem(VOTE_STORAGE_KEY, JSON.stringify(state.votes));
    } catch (_) {}
  }

  function buildShareUrlWithVotes() {
    const clean = {};
    data.familyMembers.forEach((m) => {
      const sanitized = sanitizeVoteEntry(state.votes[m.id]);
      if (hasAnyVote(sanitized)) {
        clean[m.id] = sanitized;
      }
    });
    const base = `${window.location.origin}${window.location.pathname}`;
    const token = Object.keys(clean).length ? encodeVotes(clean) : "";
    return token ? `${base}?v=${token}#vote` : `${base}#vote`;
  }

  function buildKakaoSummaryText() {
    const member = data.familyMembers.find((m) => m.id === state.activeVoter) || data.familyMembers[0];
    const entry = state.votes[member.id] || {};
    const lines = [`🗳️ [${member.label}의 2027 오사카·고베 투표]`];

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
    lines.push("👇 아래 링크를 열면 내 투표가 합쳐져 보여요 (이어서 투표하기):");
    lines.push(buildShareUrlWithVotes());
    return lines.join("\n");
  }

  function renderVoteSection() {
    const pillsEl = document.getElementById("voterPills");
    const questionsEl = document.getElementById("pollQuestions");
    const memoEl = document.getElementById("voteMemo");
    const statusRowEl = document.getElementById("memberStatusRow");
    const tallyEl = document.getElementById("tallyList");
    const memoWallEl = document.getElementById("memoWall");
    if (!pillsEl || !questionsEl || !tallyEl) return;

    const currentEntry = state.votes[state.activeVoter] || {};

    // Voter selector pills
    pillsEl.innerHTML = data.familyMembers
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

    pillsEl.querySelectorAll(".voter-pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.activeVoter = btn.dataset.voter;
        renderVoteSection();
      });
    });

    // Questions
    questionsEl.innerHTML = data.pollQuestions
      .map((q) => {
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
        return `
          <div class="poll-q">
            <div class="poll-q-head">
              <span class="poll-q-num ${q.bonus ? "bonus" : ""}">${q.badge}</span>
              <h3 class="poll-q-title">${q.title}</h3>
            </div>
            <p class="poll-q-sub">${q.sub}</p>
            ${briefingHtml}
            <div class="poll-options">
              ${q.options
                .map((opt) => {
                  const sel = selectedId === opt.id ? "selected" : "";
                  return `
                    <button type="button" class="poll-opt ${sel}" data-qid="${q.id}" data-oid="${opt.id}">
                      <span class="poll-radio" aria-hidden="true"></span>
                      <span>
                        <div class="poll-opt-title">${opt.title}</div>
                        <div class="poll-opt-desc">${opt.desc}</div>
                      </span>
                    </button>
                  `;
                })
                .join("")}
            </div>
          </div>
        `;
      })
      .join("");

    questionsEl.querySelectorAll(".poll-opt").forEach((btn) => {
      btn.addEventListener("click", () => {
        const qid = btn.dataset.qid;
        const oid = btn.dataset.oid;
        if (!state.votes[state.activeVoter]) state.votes[state.activeVoter] = {};
        state.votes[state.activeVoter][qid] = oid;
        saveVotes();
        renderVoteSection();
      });
    });

    // Memo input
    if (memoEl && document.activeElement !== memoEl) {
      memoEl.value = currentEntry.memo || "";
    }

    // Member completion chips
    renderMemberStatusRow();

    // Tally bars (percentage per question based on votes cast on that question)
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

    // Memo wall
    renderMemoWall();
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

  function initVoteSection() {
    loadVotes();
    renderVoteSection();

    const memoEl = document.getElementById("voteMemo");
    memoEl?.addEventListener("input", () => {
      if (!state.votes[state.activeVoter]) state.votes[state.activeVoter] = {};
      state.votes[state.activeVoter].memo = memoEl.value;
      saveVotes();
      // Update memo wall, member chips, and active pill dot without losing focus
      renderMemoWall();
      renderMemberStatusRow();
      const activePill = document.querySelector(`.voter-pill[data-voter="${state.activeVoter}"]`);
      if (activePill) {
        const done = hasAnyVote(state.votes[state.activeVoter]);
        const existingDot = activePill.querySelector(".voted-dot");
        if (done && !existingDot) {
          const dot = document.createElement("span");
          dot.className = "voted-dot";
          dot.title = "투표 완료";
          activePill.appendChild(dot);
        } else if (!done && existingDot) {
          existingDot.remove();
        }
      }
    });

    const copyBtn = document.getElementById("copyVoteBtn");
    copyBtn?.addEventListener("click", async () => {
      const entry = state.votes[state.activeVoter];
      if (!hasAnyVote(entry)) {
        showToast("먼저 1개 이상 항목을 선택해 주세요!");
        return;
      }
      const msg = buildKakaoSummaryText();
      const copied = await copyTextSafe(msg);
      if (copied) {
        showToast("내 투표와 누적 링크가 복사되었어요! 가족 카톡방에 붙여넣으세요.");
      } else {
        window.prompt("아래 내용을 복사해 가족 카톡방에 붙여넣으세요:", msg);
      }
    });

    const shareBtn = document.getElementById("nativeShareVoteBtn");
    shareBtn?.addEventListener("click", async () => {
      const entry = state.votes[state.activeVoter];
      if (!hasAnyVote(entry)) {
        showToast("먼저 1개 이상 항목을 선택해 주세요!");
        return;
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

    const resetBtn = document.getElementById("resetVoteBtn");
    resetBtn?.addEventListener("click", () => {
      if (!window.confirm("이 기기에 저장된 가족 투표 기록을 모두 초기화할까요?")) return;
      state.votes = {};
      saveVotes();
      if (window.location.search) {
        window.history.replaceState({}, "", `${window.location.pathname}#vote`);
      }
      renderVoteSection();
      showToast("투표 기록이 초기화되었습니다.");
    });
  }

  /* ---------- 8. Sticky Nav Active Spy ---------- */
  function initNavSpy() {
    const links = Array.from(document.querySelectorAll(".sticky-nav .nav-link"));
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
  initVoteSection();
  renderDayTabs();
  renderDayPanel();
  initMap();
  initPhrases();
  renderPayments();
  initChecklist();
  initNavSpy();
})();

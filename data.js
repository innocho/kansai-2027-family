window.TRIP_DATA = {
  departureDate: "2027-01-15",
  returnDate: "2027-01-19",
  krwRate: 9.2, // 1 JPY ≈ 9.2 KRW (참고 환산)
  voteApiUrl: "https://script.google.com/macros/s/AKfycbyferegrWaQRZ2C2n6SmOtU2ZQ6MvEVW2zrFINoXDV3Ryz_Ig5eaHmdNN5RZVkI_BXC/exec",

  days: [
    {
      id: "day1",
      dayNum: "DAY 1",
      dateLabel: "1/15 (금)",
      shortTitle: "고베 산·바다 야경",
      status: "confirmed",
      statusText: "일정 확정",
      bannerKicker: "DAY 1 · 2027.01.15 FRI · KOBE → OSAKA UMEDA",
      bannerTitle: "고베 롯코산 야경 & 메리켄파크 항구 산책",
      bannerDesc:
        "고베공항 도착의 장점을 살려 첫날 고베의 산 야경(롯코 가든테라스)과 바다 야경(메리켄파크)을 모두 즐긴 뒤 우메다 숙소로 이동합니다.",
      routeFlow: [
        "✈️ 고베공항 T2",
        "🚝 포트라이너",
        "🧳 산노미야 짐보관",
        "🚕 택시",
        "🚠 롯코산 야경",
        "🍳 산노미야 저녁",
        "🚶 구거류지·메리켄파크",
        "🚕 택시",
        "🚃 JR 오사카",
        "🏨 지오매틱 우메다"
      ],
      callout: {
        type: "warn",
        icon: "⏱️",
        title: "첫날 핵심 컷오프 기준 (16:45 산노미야 출발)",
        body: "1월 평일 롯코 가든테라스는 18:00에 매장·카페·실내 공간이 마감되며, 17:20 케이블카(→17:35 산상버스)가 마지막 현실적 편성입니다. 입국 지연 등으로 산노미야 택시 출발이 16:45를 넘기면 롯코산 대신 플랜 B(고베시청 24층 실내 전망대 → 여유로운 저녁 → 메리켄파크 야경)로 전환하세요."
      },
      timeline: [
        {
          time: "14:30경",
          badge: "진에어 LJ0281",
          cost: "",
          title: "고베공항 제2터미널(국제선) 도착 & 입국 수속",
          thumb: "images/kobe-airport.jpg",
          thumbAlt: "고베공항 터미널 외관",
          body: "수하물 수령 후 제1터미널을 거쳐 포트라이너 고베공항역으로 이동합니다. 캐리어 2개 동반 기준 터미널 간 도보 약 10분이 걸리므로 빠르게 이동하세요.",
          tip: "방한용품(핫팩·장갑·목도리)은 짐을 맡기기 전 캐리어를 다시 열지 않도록 기내 배낭에 따로 넣어두세요.",
          links: [
            { label: "고베공항 제2터미널 지도", url: "https://www.google.com/maps/search/?api=1&query=神戸空港第2ターミナル" }
          ]
        },
        {
          time: "15:35~16:00",
          badge: "포트라이너 18분 + ecbo cloak 확정",
          cost: "4인 1,360엔 + 짐 1,600엔",
          title: "고베공항역 → 산노미야역 이동 & ecbo cloak 캐리어 보관",
          pollAfter: "q1",
          thumb: "images/sannomiya.jpg",
          thumbAlt: "고베 산노미야역 승강장",
          body: "ICOCA로 포트라이너 탑승 후 산노미야 도착. 사전예약한 '빅에코 산노미야역 앞점(ビッグエコー三宮駅前店)'에 28인치·24인치 캐리어 2개를 맡깁니다(역 도보 1분 · JR 북쪽 택시 승강장 바로 옆).",
          tip: "확정 포인트: 금요일 오후 코인락커 만석 탐색 시간 0분! 캐리어 2개 약 1,600엔, 새벽 4시경까지 영업해 밤늦게 회수도 여유로우며 예약 전날까지 무료 취소 가능합니다.",
          links: [
            { label: "빅에코 산노미야역 앞점 지도", url: "https://www.google.com/maps/search/?api=1&query=ビッグエコー三宮駅前店" },
            { label: "ecbo cloak 예약 사이트", url: "https://cloak.ecbo.io/ko" }
          ]
        },
        {
          time: "16:15~16:45",
          badge: "일반 택시 · 약 25분 (마지노선 16:45)",
          cost: "약 3,400엔",
          title: "JR 산노미야 중앙구 북쪽 승강장 → 롯코 케이블 시타역",
          body: "빅에코 산노미야역 앞점 바로 옆 북쪽 택시 승강장에서 택시 1대(앞1·뒤3)로 케이블카 하부역까지 직행합니다. 17:00 케이블카(마지노선 17:20 · 택시 16:45 출발 컷오프) 탑승이 목표입니다.",
          tip: "역 남쪽은 재개발 공사 중이며, 짐 보관소(빅에코)와 바로 붙어 있는 북쪽 택시 승강장이 가장 빠릅니다. 탑승 전 ICOCA/카드 가능 여부를 물어보세요.",
          links: [
            { label: "북쪽 택시 승강장", url: "https://www.google.com/maps/search/?api=1&query=JR三ノ宮駅中央口北側タクシー乗り場" },
            { label: "롯코 케이블 시타역", url: "https://www.google.com/maps/search/?api=1&query=六甲ケーブル下駅" }
          ]
        },
        {
          time: "17:00~17:24",
          badge: "케이블카 10분 + 산상버스 1번",
          cost: "4인 8,520엔 (개별)",
          title: "롯코 케이블카 & 산상버스 1번으로 가든테라스 이동",
          thumb: "images/rokko-cable.jpg",
          thumbAlt: "롯코 케이블카 차량",
          body: "17:00 케이블카 탑승(17:10 정상역 도착 · 고베 일몰 17:11) 후 17:15 산상버스 1번을 타고 17:24 롯코 가든테라스에 도착합니다.",
          tip: "비용 절감 팁: 케이블카 왕복(1,550엔) + 산상버스 왕복(290엔×2) = 1인 2,130엔으로, 히가시롯코 주유승차권(2,300엔)보다 4인 기준 680엔 저렴합니다. 산상버스는 ICOCA 불가이며 컨택리스 카드 터치(1인 1카드) 또는 현금 결제입니다.",
          links: [
            { label: "롯코 가든테라스 지도", url: "https://www.google.com/maps/search/?api=1&query=六甲ガーデンテラス" }
          ]
        },
        {
          time: "17:25~18:05",
          badge: "핵심 야경 #1",
          cost: "무료 전망데크",
          highlight: true,
          title: "롯코 가든테라스 노을 & 1,000만 달러 야경 감상",
          thumb: "images/rokko-night.jpg",
          thumbAlt: "롯코산에서 바라본 고베 야경",
          body: "해발 약 880m에서 고베 도심과 오사카만 전체가 빛나는 파노라마 야경을 감상합니다. 도착 즉시 정류장에서 하산 산상버스(18:15 목표) 시각을 먼저 확인하세요.",
          tip: "유료 전망대 '롯코 시다레'는 최종 입장이 17:30이라 빠듯합니다. 무료 전망 공간(미하라시노 테라스·전망 데크)에서 사진과 야경 감상에 집중하는 편이 좋습니다. 시내보다 5℃ 이상 춥고 바람이 강합니다.",
          links: []
        },
        {
          time: "18:15~19:25",
          badge: "산상버스 → 케이블카 → 버스 16번 → 한큐",
          cost: "4인 약 1,720엔",
          title: "롯코산 하산 & 한큐 고베산노미야역 복귀",
          body: "18:15 산상버스 → 18:23 산조역 → 18:40 케이블카 하산(18:50 도착) → 18:54~55 시내버스 16번 → 한큐 롯코역 → 한큐전철로 고베산노미야역에 도착합니다.",
          tip: "4분 환승 주의! 하산 케이블카는 출구 쪽(아래쪽) 칸에 타세요. 18:55 버스를 놓치면 다음 평일 16번 버스가 19:24(30분 대기)이므로, 추위에 떨지 말고 GO/Uber 앱 택시로 한큐 롯코역(약 1,000엔대)까지 이동하세요.",
          tipType: "warn",
          links: [
            { label: "한큐 롯코역 지도", url: "https://www.google.com/maps/search/?api=1&query=阪急六甲駅" }
          ]
        },
        {
          time: "19:30~20:30",
          badge: "저녁 식사 · 1·2순위",
          cost: "4인 4,700~6,400엔",
          highlight: true,
          title: "1순위 봇카케노 타쿠 (대기 10분 초과 시 빗쿠리동키)",
          pollAfter: "q3",
          thumb: "images/sobameshi.jpg",
          thumbAlt: "고베 명물 봇카케 소바메시",
          body: "고베 나가타 명물 봇카케 소바메시(센터플라자 동관 B1, 현금)를 우선 방문하고, 4인석 대기가 10분을 넘으면 100석 규모의 빗쿠리동키 산노미야점으로 바로 전환합니다.",
          tip: "봇카케노 타쿠는 전체 20석(4인 테이블 소수)이라 금요일 19:30 워크인은 대기가 있을 수 있습니다. 19:40~45 사전 예약을 해두면 가장 안정적입니다.",
          links: [
            { label: "봇카케노 타쿠 지도", url: "https://www.google.com/maps/search/?api=1&query=ぼっかけの拓+神戸三宮" },
            { label: "빗쿠리동키 지도", url: "https://www.google.com/maps/search/?api=1&query=びっくりドンキー+三宮店" }
          ]
        },
        {
          time: "20:30~21:10",
          badge: "도보 야경 산책 · 약 30~35분",
          cost: "무료",
          title: "센터가이 → 다이마루 고베점 → 구거류지 38번관 → 메리켄파크",
          thumb: "images/kyukyoryuchi.jpg",
          thumbAlt: "다이마루 고베점과 구거류지 거리",
          body: "저녁 후 산노미야 센터가이에서 다이마루 고베점 외관과 유럽풍 구거류지 38번관 거리를 지나 고베 항구까지 걸어갑니다.",
          tip: "20:30 이후에는 다이마루(20시 마감)와 상점 대부분이 문을 닫아 거리·건축 조명 감상 위주입니다. 혹시 많이 춥거나 지치면 다이마루 옆 지하철 해안선(규쿄류치·다이마루마에역 → 미나토모토마치역) 1정거장 또는 택시로 바로 점프하세요.",
          links: [
            { label: "도보 산책 경로 열기", url: "https://www.google.com/maps/dir/?api=1&origin=ぼっかけの拓+神戸三宮&destination=BE+KOBE+メリケンパーク&waypoints=大丸神戸店%7C旧居留地38番館&travelmode=walking" }
          ]
        },
        {
          time: "21:10~21:40",
          badge: "핵심 야경 #2",
          cost: "무료",
          highlight: true,
          title: "메리켄파크 · 21:15 KOBE Night Mirage & BE KOBE 기념사진",
          thumb: "images/meriken-park.jpg",
          thumbAlt: "메리켄파크 고베 포트타워와 해양박물관 야경",
          body: "고베 포트타워와 해양박물관이 음악에 맞춰 빛나는 조명 쇼(21:15~21:20, 놓치면 21:45 마지막 회차)를 관람하고 BE KOBE 조형물에서 가족사진을 남깁니다.",
          links: [
            { label: "BE KOBE 지도", url: "https://www.google.com/maps/search/?api=1&query=BE+KOBE+メリケンパーク" }
          ]
        },
        {
          time: "21:40~22:05",
          badge: "택시 복귀 · 10~15분",
          cost: "약 1,200~1,800엔",
          title: "메리켄파크 오리엔탈 호텔 3층 정문 → JR 산노미야역 & 짐 회수",
          thumb: "images/oriental-hotel.jpg",
          thumbAlt: "고베 메리켄파크 오리엔탈 호텔",
          body: "배 모양의 흰색 오리엔탈 호텔 3층 정문 승하차장에서 대기 택시를 타거나 GO 앱으로 호출해 산노미야역으로 복귀한 뒤 캐리어 2개를 찾습니다.",
          links: [
            { label: "오리엔탈 호텔 지도", url: "https://www.google.com/maps/search/?api=1&query=神戸メリケンパークオリエンタルホテル" }
          ]
        },
        {
          time: "22:15~23:00",
          badge: "JR 신쾌속 21분 + 체크인",
          cost: "4인 1,680엔",
          title: "JR 산노미야 → JR 오사카역 이동 & 호텔 지오매틱 우메다 체크인",
          thumb: "images/osaka-umeda.jpg",
          thumbAlt: "JR 오사카역과 우메다 도심 전경",
          body: "신쾌속으로 오사카역까지 21분 이동 후 호텔에 체크인하고 첫날 일정을 마무리합니다.",
          tip: "23시 심야 주의! 화이티 우메다 7-75 출구는 계단이며 밤늦게 출입구 셔터가 닫힐 수 있습니다. 캐리어 2개를 끌고 헤매지 않도록 JR 오사카역에서 지상 보도 또는 기본요금 택시(약 600~800엔, 3분)로 편하게 들어가세요.",
          tipType: "warn",
          links: [
            { label: "호텔 지오매틱 우메다", url: "https://www.google.com/maps/search/?api=1&query=HOTEL+GEOMETIQ+Osaka+Umeda" }
          ]
        }
      ],
      hasDay1Extras: true
    },
    {
      id: "day5",
      dayNum: "DAY 5",
      dateLabel: "1/19 (화)",
      shortTitle: "고베규 런치 & 귀국",
      status: "confirmed",
      statusText: "일정 확정",
      bannerKicker: "DAY 5 · 2027.01.19 TUE · OSAKA → KOBE → INCHEON",
      bannerTitle: "고베규 철판 스테이크 런치 & 고베공항 귀국",
      bannerDesc:
        "첫날 저녁 대신 귀국일 평일 런치로 고베규를 먹으면 4인 기준 약 7,900엔 이상 절약되면서 고베공항 이동 동선까지 완벽하게 이어집니다.",
      routeFlow: [
        "🏨 한큐 레스파이어 체크아웃",
        "🚃 한큐 특급 (28분)",
        "🥩 스테이크랜드 고베관",
        "🚝 포트라이너",
        "🧾 T2 신 면세환급",
        "✈️ 진에어 LJ0282"
      ],
      callout: {
        type: "warn",
        icon: "🧾",
        title: "2026년 11월 시행 일본 새 면세제도(공항 환급) 필수 확인!",
        body: "일본 면세가 '구입 시 즉시 면세'에서 '출국 시 공항 세관 확인 후 환급(리펀드)'으로 바뀌었습니다. 면세 쇼핑 물품이 있다면 고베공항 제2터미널 1층 일반구역(수하물 위탁 전!) 세관 키오스크 절차가 필요하므로 13:00 T2 도착(12:20~30 포트라이너 탑승) 마지노선을 꼭 지키세요."
      },
      timeline: [
        {
          time: "09:30",
          badge: "체크아웃",
          cost: "",
          title: "호텔 한큐 레스파이어 오사카 체크아웃",
          body: "짐을 모두 정리하고 숙소 바로 옆 한큐 오사카우메다역으로 이동합니다.",
          links: [
            { label: "한큐 오사카우메다역", url: "https://www.google.com/maps/search/?api=1&query=阪急大阪梅田駅" }
          ]
        },
        {
          time: "09:45~10:15",
          badge: "한큐 특급 · 28분 (개선)",
          cost: "4인 1,320엔",
          title: "한큐 오사카우메다역 → 한큐 고베산노미야역",
          thumb: "images/sannomiya.jpg",
          thumbAlt: "한큐 고베산노미야역",
          body: "JR 대신 한큐 특급을 이용하면 숙소 출발도 편하고, 스테이크랜드 고베관 바로 앞(서쪽 출구 도보 1~2분)에 내려 4인 360엔도 절약됩니다.",
          tip: "캐리어 보관은 식사 후 포트라이너 탑승 편의를 위해 포트라이너/JR 동쪽 방면 코인락커에 맡기거나, 스테이크랜드 입구 카운터 보관 가능 여부를 확인해 이용하세요."
        },
        {
          time: "10:40~12:00",
          badge: "11:00 오픈 1회전 목표",
          cost: "4인 14,000엔",
          highlight: true,
          title: "스테이크랜드 고베관 — 고베규 철판 스테이크 런치",
          thumb: "images/kobe-beef.jpg",
          thumbAlt: "고베규 스테이크 마블링",
          body: "평일 런치는 사전예약이 불가하므로 10:40~45경 도착해 11:00 오픈 첫 타임에 입장합니다. 셰프가 눈앞 철판에서 구워주는 고베규 스테이크 런치(150g, 1인 3,500엔)로 여행을 멋지게 마무리합니다.",
          tip: "주문 주의! 1,380엔/1,880엔 일반 스테이크 런치와 구분되므로 반드시 '神戸牛(고베규)' 표기 메뉴를 주문하세요. 혹시 대기가 너무 길면 바로 인근 '스테이크랜드 고베점'이나 산플라자 B1 '고베 킷포'를 대안으로 활용하세요.",
          links: [
            { label: "스테이크랜드 고베관 지도", url: "https://www.google.com/maps/search/?api=1&query=ステーキランド神戸館" },
            { label: "대안: 스테이크랜드 고베점", url: "https://www.google.com/maps/search/?api=1&query=ステーキランド神戸店" },
            { label: "대안: 고베 킷포", url: "https://www.google.com/maps/search/?api=1&query=神戸吉豊さんプラザ" }
          ]
        },
        {
          time: "12:15~12:55",
          badge: "짐 회수 + 포트라이너 18분 + 도보 10분",
          cost: "4인 1,360엔",
          title: "캐리어 회수 → 포트라이너 → 고베공항 제2터미널 도착",
          body: "늦어도 12:25~12:30에는 포트라이너에 탑승해 12:48 고베공항역 도착, 제1터미널을 거쳐 도보 약 10분 이동하면 13:00경 제2터미널에 도착합니다.",
          tip: "출발 2시간 30분 전 도착으로 여유가 충분합니다. 식사가 지연되더라도 12:35까지는 반드시 포트라이너에 탑승하세요."
        },
        {
          time: "13:00~15:30",
          badge: "면세환급 · 수속 · 탑승",
          cost: "",
          highlight: true,
          title: "신 면세 환급(해당 시) → 체크인·출국 → 진에어 LJ0282 출발",
          thumb: "images/kobe-airport.jpg",
          thumbAlt: "고베공항 터미널",
          body: "면세 구매 내역이 있다면 위탁 수하물 부치기 전 T2 1층 세관 승인 키오스크를 먼저 거칩니다. 출국 심사 후에는 Duty Free BdeB 면세점과 골든컵 고베 카페를 이용할 수 있습니다.",
          tip: "15:30 고베공항 출발 → 17:40 인천공항 도착 예정. T2 일반구역은 소규모라 수속 전 시간이 남으면 T2 2층 롯코목장 카페(소프트아이스크림)나 T1 전망대에서 쉬기 좋습니다.",
          links: [
            { label: "고베공항 제2터미널", url: "https://www.google.com/maps/search/?api=1&query=神戸空港第2ターミナル" }
          ]
        }
      ]
    }
  ],

  day1Budget: {
    baseItems: [
      { label: "고베공항 → 산노미야 포트라이너 (4인)", yen: 1360 },
      { label: "ecbo cloak 캐리어 2개 사전예약 (빅에코 역 앞점)", yen: 1600 },
      { label: "산노미야 → 롯코 케이블 시타역 택시", yen: 3400 },
      { label: "하산 시내버스 16번 + 한큐전철 (4인)", yen: 1720 },
      { label: "메리켄파크 → 산노미야 택시 (예상)", yen: 1500 },
      { label: "산노미야 → 오사카역 JR 신쾌속 (4인)", yen: 1680 }
    ],
    rokkoOptions: {
      separate: { label: "롯코 케이블카 왕복 + 산상버스 왕복 (개별 4인)", yen: 8520 },
      pass: { label: "히가시롯코 주유승차권 (4인)", yen: 9200 }
    },
    dinnerOptions: {
      soba: { label: "저녁 1순위: 봇카케노 타쿠 (4인 추천 조합)", yen: 4724 },
      donkey: { label: "저녁 2순위: 빗쿠리동키 (함박 M 4인 예시)", yen: 6340 }
    }
  },

  mapPins: [
    { id: 1, group: "kobe", num: "1", cat: "kobe", title: "고베공항 제2터미널 (국제선)", note: "1/15 14:30 도착 · 1/19 15:30 출발 · 포트라이너역까지 도보 약 10분", lat: 34.6331, lng: 135.2206, q: "神戸空港第2ターミナル", thumb: "images/kobe-airport.jpg" },
    { id: 2, group: "kobe", num: "2", cat: "kobe", title: "JR 산노미야역 (ecbo cloak · 북쪽 택시)", note: "빅에코 산노미야역 앞점(ecbo cloak 도보 1분) · 중앙구 북쪽 택시승강장", lat: 34.6946, lng: 135.1955, q: "JR三ノ宮駅", thumb: "images/sannomiya.jpg" },
    { id: 3, group: "rokko", num: "3", cat: "kobe", title: "롯코 케이블 시타역", note: "17:00 케이블카 탑승 목표 · 하산 후 16번 버스 정류장 바로 앞", lat: 34.7376, lng: 135.2335, q: "六甲ケーブル下駅", thumb: "images/rokko-cable.jpg" },
    { id: 4, group: "rokko", num: "4", cat: "kobe", title: "롯코 케이블 산조역", note: "17:10 도착 → 17:15 산상버스 1번 환승", lat: 34.7536, lng: 135.2355, q: "六甲ケーブル山上駅" },
    { id: 5, group: "rokko", num: "5", cat: "kobe", title: "롯코 가든테라스", note: "핵심 야경 #1 (17:25~18:05) · 무료 전망데크 중심 관람", lat: 34.7647, lng: 135.2449, q: "六甲ガーデンテラス", thumb: "images/rokko-night.jpg" },
    { id: 6, group: "rokko", num: "6", cat: "kobe", title: "한큐 롯코역", note: "하산 시내버스 16번 환승 → 한큐전철로 고베산노미야역 복귀", lat: 34.7198, lng: 135.2344, q: "阪急六甲駅" },
    { id: 7, group: "harbor", num: "7", cat: "food", title: "봇카케노 타쿠 (1순위 저녁)", note: "센터플라자 동관 B1 · 고베 소바메시 · 현금 결제 · 사전예약 추천", lat: 34.6914, lng: 135.1917, q: "ぼっかけの拓+神戸三宮", thumb: "images/sobameshi.jpg" },
    { id: 8, group: "harbor", num: "8", cat: "food", title: "빗쿠리동키 산노미야점 (2순위 저녁)", note: "대기 10분 초과 시 전환 · 100석 규모 · 카드/ICOCA 가능", lat: 34.6946, lng: 135.1914, q: "びっくりドンキー+三宮店" },
    { id: 9, group: "harbor", num: "9", cat: "kobe", title: "다이마루 고베점 · 구거류지 38번관", note: "저녁 도보 산책 경유지 · 유럽풍 야간 조명 거리", lat: 34.6890, lng: 135.1900, q: "旧居留地38番館", thumb: "images/kyukyoryuchi.jpg" },
    { id: 10, group: "harbor", num: "10", cat: "kobe", title: "메리켄파크 & BE KOBE", note: "핵심 야경 #2 · 21:15 KOBE Night Mirage 관람 및 가족사진", lat: 34.6815, lng: 135.1886, q: "BE+KOBE+メリケンパーク", thumb: "images/meriken-park.jpg" },
    { id: 11, group: "harbor", num: "11", cat: "kobe", title: "메리켄파크 오리엔탈 호텔", note: "3층 정문 차량 승하차장에서 JR 산노미야역 복귀 택시 탑승", lat: 34.6793, lng: 135.1880, q: "神戸メリケンパークオリエンタルホテル", thumb: "images/oriental-hotel.jpg" },
    { id: 12, group: "harbor", num: "S", cat: "food", title: "스테이크랜드 고베관 (5일차 런치)", note: "1/19 10:40 도착 · 11:00 오픈 1회전 · 고베규 런치 4인 14,000엔", lat: 34.6939, lng: 135.1924, q: "ステーキランド神戸館", thumb: "images/kobe-beef.jpg" },
    { id: 13, group: "umeda", num: "H1", cat: "hotel", title: "호텔 지오매틱 오사카 우메다 (15~17일)", note: "1/15 23시 체크인 · 밤늦게는 지상 이동 또는 기본요금 택시 권장", lat: 34.7008, lng: 135.5015, q: "HOTEL+GEOMETIQ+Osaka+Umeda", thumb: "images/osaka-umeda.jpg" },
    { id: 14, group: "umeda", num: "H2", cat: "hotel", title: "호텔 한큐 레스파이어 오사카 (17~19일)", note: "1/17 오전 짐 선맡김 · 한큐 오사카우메다역 바로 인접", lat: 34.7044, lng: 135.4964, q: "Hotel+Hankyu+RESPIRE+OSAKA", thumb: "images/osaka-umeda.jpg" }
  ],

  quickRoutes: [
    {
      tag: "DAY 1 저녁 산책",
      title: "봇카케노 타쿠 → 구거류지 → BE KOBE",
      url: "https://www.google.com/maps/dir/?api=1&origin=ぼっかけの拓+神戸三宮&destination=BE+KOBE+メリケンパーク&waypoints=大丸神戸店%7C旧居留地38番館&travelmode=walking"
    },
    {
      tag: "DAY 1 저녁 2순위 전환",
      title: "봇카케노 타쿠 → 빗쿠리동키 산노미야점",
      url: "https://www.google.com/maps/dir/?api=1&origin=ぼっかけの拓+神戸三宮&destination=びっくりドンキー三宮店&travelmode=walking"
    }
  ],

  phrases: [
    {
      tag: "1일차 택시 탑승",
      jp: "4人です。\n六甲ケーブル下駅までお願いします。\nICOCAは使えますか？",
      pron: "욘닌데스. 롯코 케부루 시타에키마데 오네가이시마스. 이코카와 츠카에마스카?",
      ko: "4명입니다. 롯코 케이블카 하부역까지 부탁합니다. ICOCA 사용 가능한가요?",
      extra: "JR 산노미야역 중앙개찰구 북쪽 택시 승강장에서 사용"
    },
    {
      tag: "롯코 케이블 매표소",
      jp: "六甲ケーブルの往復乗車券を\n大人4枚お願いします。",
      pron: "롯코 케부루노 오후쿠 죠샤켄오 오토나 욘마이 오네가이시마스.",
      ko: "롯코 케이블카 왕복 승차권 성인 4장 부탁합니다.",
      extra: "개별 구매 시 1인 1,550엔 (주유승차권으로 사려면 '東六甲周遊乗車券を大人4枚お願いします' 사용)"
    },
    {
      tag: "식당 대기 확인",
      jp: "4人ですが、\n何分ぐらい待ちますか？",
      pron: "욘닌데스가, 난푼구라이 마치마스카?",
      ko: "4명인데 몇 분 정도 기다려야 하나요?",
      extra: "봇카케노 타쿠 도착 후 10분 넘으면 빗쿠리동키로 이동 판단"
    },
    {
      tag: "오리엔탈 호텔 택시 요청",
      jp: "すみません。宿泊客ではありませんが、\nタクシーを1台呼んでいただけますか？\n4人です。JR三ノ宮駅まで行きたいです。",
      pron: "스미마센. 슈쿠하쿠캬쿠데와 아리마센가, 타쿠시오 이치다이 욘데 이타다케마스카? 욘닌데스. JR 산노미야에키마데 이키타이데스.",
      ko: "실례합니다. 투숙객은 아니지만 택시 한 대 불러주실 수 있을까요? 4명이고 JR 산노미야역까지 가려 합니다.",
      extra: "오리엔탈 호텔 3층 정문에 대기 택시가 없을 때 직원에게 문의"
    },
    {
      tag: "산노미야 복귀 택시",
      jp: "JR三ノ宮駅の中央口、\n北側のタクシー乗り場までお願いします。",
      pron: "JR 산노미야에키노 츄오구치, 키타가와노 타쿠시 노리바마데 오네가이시마스.",
      ko: "JR 산노미야역 중앙개찰구 북쪽 택시 승강장까지 부탁합니다.",
      extra: "메리켄파크에서 짐 찾으러 돌아올 때 기사님께 보여주세요"
    },
    {
      tag: "5일차 고베규 주문",
      jp: "神戸牛ステーキランチ（150g）を\n4つお願いします。",
      pron: "코베규 스테키 란치 햐쿠고쥬구라무오 욧츠 오네가이시마스.",
      ko: "고베규 스테이크 런치(150g) 4개 부탁합니다.",
      extra: "스테이크랜드 고베관 — 일반 스테이크 런치와 헷갈리지 않도록 '神戸牛' 메뉴 확인!"
    }
  ],

  payments: [
    { name: "포트라이너 (공항↔산노미야)", icoca: "ok", card: "warn", cash: "ok", note: "ICOCA 추천" },
    { name: "JR 신쾌속 · 한큐전철 · 고베 시내버스", icoca: "ok", card: "warn", cash: "ok" },
    { name: "고베 일반 택시", icoca: "warn", card: "ok", cash: "ok" },
    { name: "롯코 케이블카 (매표소)", icoca: "no", card: "ok", cash: "ok" },
    { name: "롯코산 산상버스 1번", icoca: "no", card: "ok", cash: "ok" },
    { name: "봇카케노 타쿠 (1순위 저녁)", icoca: "no", card: "no", cash: "ok" },
    { name: "빗쿠리동키 산노미야점 (2순위)", icoca: "ok", card: "ok", cash: "ok" },
    { name: "스테이크랜드 고베관 (5일차)", icoca: "no", card: "ok", cash: "ok" }
  ],

  checklist: [
    { id: "c1", tag: "항공", text: "진에어 LJ0281(1/15) · LJ0282(1/19) 최종 출발·도착 시각 및 수하물 규정 재확인" },
    { id: "c2", tag: "숙소", text: "호텔 지오매틱 오사카 우메다에 '1월 15일 23시경 늦은 체크인' 사전 연락" },
    { id: "c3", tag: "식당", text: "봇카케노 타쿠 1/15(금) 19:40~19:45 4인 예약 시도 (실패 시 당일 10분 컷 적용)" },
    { id: "c4", tag: "짐보관", text: "ecbo cloak 앱/웹에서 '빅에코 산노미야역 앞점' 캐리어 2개 사전예약 (1/15 15:30~23:00, 약 1,600엔 · 전날까지 무료 취소)" },
    { id: "c5", tag: "방한", text: "핫팩·장갑·목도리·귀마개는 캐리어가 아닌 기내 배낭에 분리 수납 (롯코산 영하권 대비)" },
    { id: "c6", tag: "결제", text: "가족 4인 ICOCA 준비 + 봇카케노 타쿠·산상버스용 현금(최소 1만 엔 이상 소액권) 및 컨택리스 카드" },
    { id: "c7", tag: "앱", text: "택시 호출 예비용 GO 또는 Uber 앱 설치 및 결제 카드 등록 + Visit Japan Web 등록" },
    { id: "c8", tag: "면세", text: "2026.11 시행 신 면세 환급(리펀드) 대비 — 면세 쇼핑 시 영수증·물품 정리 후 귀국일 T2 수하물 위탁 전 세관 키오스크 통과" }
  ],

  familyMembers: [
    { id: "dad", label: "아빠", emoji: "👨" },
    { id: "mom", label: "엄마", emoji: "👩" },
    { id: "son", label: "아들", emoji: "🧑" },
    { id: "daughter", label: "딸", emoji: "👧" }
  ],

  pollQuestions: [
    {
      id: "q1",
      badge: "투표 ①",
      title: "1일차 롯코산 야경, 1월 금요일 오후에 그대로 갈까요?",
      sub: "시간·비용·추위와 플랜 B를 비교해 보고 가족 의견을 선택해 주세요.",
      briefing: [
        "<strong>실제 투자:</strong> 산노미야 왕복 <strong>약 3시간(16:15~19:25)</strong> · 4인 <strong>약 13,600~14,300엔</strong> · 해발 880m 영하권 강풍",
        "<strong>정상 진행(17:00 케이블카 → 17:15 산상버스 → 17:24 도착):</strong> 노을~야경 <strong>약 50분</strong> 관람 후 18:15 하산",
        "<strong>약간 지연(17:20 케이블카 → 17:35 산상버스 → 17:44 도착):</strong> 완전 야경 <strong>30분</strong>(18:15 하산) 또는 18:35 막차 <em>(단, 18:00에 매장·카페·실내 공간 마감)</em>",
        "<strong>마지노선:</strong> 17:40 케이블카부터는 다음 산상버스가 18:15이라 사실상 실패 → <strong>산노미야 택시 출발 16:45가 데드라인</strong>",
        "<em>※ 참고: 마야산 케이블카는 겨울 점검 운휴, 신코베 누노비키 로프웨이도 1월 평일 16:45 마감이라 야경 불가</em>"
      ],
      options: [
        {
          id: "A",
          short: "A. 롯코산 유지",
          title: "A. 롯코산 야경 그대로 간다 (16:45 컷오프)",
          desc: "고베 대표 산 야경을 첫날 바로 해결. 입국 지연 시에만 시내 플랜 B로 전환."
        },
        {
          id: "B",
          short: "B. 시내·항구 집중",
          title: "B. 롯코산 생략 → 고베 시내·항구 야경 집중",
          desc: "4인 1.4만 엔 절약, 영하권 산 추위·환승 스트레스 제로. 고베시청 24층 실내 무료 전망대(22시까지) + 난킨마치/구거류지 + 메리켄파크·포트타워·하버랜드까지 여유롭게 돌고 21:30경 우메다 체크인 가능."
        }
      ]
    },
    {
      id: "q3",
      badge: "투표 ②",
      title: "저녁 식사 후 메리켄파크 동선과 우메다 체크인 시각은?",
      sub: "출국 포함 긴 첫날입니다. 저녁 이후 체력·추위 강도를 골라주세요.",
      briefing: [
        "<strong>하루 체력 부담:</strong> 한국에서 오전 8시 전후부터 움직이는 날이라, 롯코산 + 저녁 + 메리켄파크 도보까지 모두 넣으면 우메다 체크인이 <strong>밤 23:00(총 15시간 이동)</strong>이 됩니다.",
        "<strong>겨울 밤 조건:</strong> 20:30 이후엔 다이마루·센터가이 상점 대부분이 닫고 항구 바닷바람이 매섭습니다. 다음 날부터 3일 풀일정이 이어지는 점을 함께 고려해 주세요.",
        "<em>※ 참고: 투표 ①에서 [B. 롯코산 생략]을 선택하면, 구거류지 도보 산책과 항구 야경을 모두 즐겨도 21:30 전후 체크인이 가능합니다.</em>"
      ],
      options: [
        {
          id: "A",
          short: "A. 도보 산책 (23:00)",
          title: "A. 현재안 유지 — 구거류지 도보(35분) + 메리켄파크 (23:00 체크인)",
          desc: "롯코산 → 저녁(19:30~20:30) → 구거류지 도보 35분 → 21:15 조명 쇼·BE KOBE → 택시 복귀 → 오사카 이동. 알차지만 추위·피로도 높음."
        },
        {
          id: "B",
          short: "B. 택시 단축 (22:10)",
          title: "B. 메리켄파크만 택시/지하철로 단축 (22:10 체크인)",
          desc: "저녁 후 도보 대신 택시(10분, 약 1,300엔)로 바로 메리켄파크 이동 → 20:45 조명 쇼 관람 → 21:15 복귀 출발. 체력·추위 부담 크게 감소, 45분 단축."
        },
        {
          id: "C",
          short: "C. 저녁 후 직행 (21:30)",
          title: "C. 롯코산 + 저녁만 먹고 우메다 직행 (21:30 체크인)",
          desc: "산 야경 하나에 집중하고 첫날 일찍 휴식. 2~4일차 컨디션 관리에 가장 유리."
        }
      ]
    }
  ]
};

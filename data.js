// 土庫國小 115 校園導覽圖 V2 - 細分 14 個校園位置資料庫

const LOCATIONS = [
  {
    id: "gate",
    name: { zh: "正校門與入口意象", en: "Main Gate & Entrance", ko: "정문 및 입구 전경" },
    shortName: { zh: "正校門", en: "Main Gate", ko: "정문" },
    icon: "🏫",
    color: "#2E7D32",
    description: {
      zh: "正校門全景、大門校徽、百年榕樹、雙語牆面與校門空拍影像。",
      en: "Main gate panoramas, school emblem, banyan tree, bilingual walls, and gate drone footage.",
      ko: "정문 전경, 학교 로고, 반얀트리, 이중언어 벽면 및 정문 드론 영상입니다."
    },
    mapPos: { x: 65.2, y: 62.3 },
    planPos: { x: 58.9, y: 80.1 }
  },
  {
    id: "shed",
    name: { zh: "車棚與圍牆周邊", en: "Bike Shed & Perimeter", ko: "자전거 보관소 및 담장" },
    shortName: { zh: "車棚圍牆", en: "Bike Shed", ko: "자전거보관소" },
    icon: "🚗",
    color: "#546E7A",
    description: {
      zh: "學生車棚外觀與校園圍牆周邊動線。",
      en: "Student bike shed exterior and surrounding perimeter walkway.",
      ko: "학생 자전거 보관소 외관 및 학교 담장 주변 동선입니다."
    },
    mapPos: { x: 11.7, y: 54.7 },
    planPos: { x: 14, y: 71.9 }
  },
  {
    id: "playground",
    name: { zh: "兒童遊戲場", en: "Children's Playground", ko: "어린이 놀이터" },
    shortName: { zh: "遊戲場", en: "Playground", ko: "놀이터" },
    icon: "🎠",
    color: "#F57C00",
    description: {
      zh: "兒童遊戲區設施實拍、側拍與環繞校園空拍影片。",
      en: "Playground equipment photos, side views, and aerial flyover clips.",
      ko: "어린이 놀이터 시설 사진, 측면 사진 및 항공 촬영 영상입니다."
    },
    mapPos: { x: 44.7, y: 57.3 },
    planPos: { x: 34.2, y: 79.1 }
  },
  {
    id: "track",
    name: { zh: "操場與 PU 跑道", en: "Sports Field & Track", ko: "운동장 및 PU 트랙" },
    shortName: { zh: "操場跑道", en: "Track & Field", ko: "운동장" },
    icon: "🏃",
    color: "#EF6C00",
    description: {
      zh: "綜合球場、PU 跑道、跑道石牆與高空俯瞰操場動態。",
      en: "Multi-purpose court, PU running track, stone wall, and aerial field views.",
      ko: "종합 구장, PU 트랙, 트랙 돌담 및 상공에서 내려다본 운동장 모습입니다."
    },
    mapPos: { x: 57, y: 43.7 },
    planPos: { x: 50.7, y: 54.9 }
  },
  {
    id: "stage",
    name: { zh: "司令台", en: "Main Assembly Stage", ko: "조회대" },
    shortName: { zh: "司令台", en: "Stage", ko: "조회대" },
    icon: "🎤",
    color: "#E65100",
    description: {
      zh: "司令台正面與全景視角實景。",
      en: "Main assembly stage front and panoramic views.",
      ko: "조회대 정면 및 파노라마 전경입니다."
    },
    mapPos: { x: 53.9, y: 31.8 },
    planPos: { x: 55.8, y: 36.9 }
  },
  {
    id: "hall",
    name: { zh: "教學大樓與中廊空間", en: "Teaching Building & Central Hall", ko: "교학동 및 중앙 홀" },
    shortName: { zh: "教學大樓中廊", en: "Central Hall", ko: "교학동·중앙홀" },
    icon: "🏛️",
    color: "#1565C0",
    description: {
      zh: "教學大樓全貌、中廊文化字牆、中廊彈跳床與洗手台空間。",
      en: "Teaching building overview, central hall calligraphy, indoor trampoline, and sink area.",
      ko: "교학동 전체 전경, 중앙 홀 문구, 실내 트램펄린 및 세면대 공간입니다."
    },
    mapPos: { x: 53.9, y: 24.3 },
    planPos: { x: 54.4, y: 25.3 }
  },
  {
    id: "corridor",
    name: { zh: "東西側走廊與英文走廊", en: "East/West & English Corridors", ko: "동·서측 및 영어 복도" },
    shortName: { zh: "東西側走廊", en: "Corridors", ko: "복도" },
    icon: "🚶",
    color: "#0277BD",
    description: {
      zh: "一二樓東西側走廊、無障礙通道、英文走廊與雨天走廊步行導覽影片。",
      en: "1F–2F east/west corridors, accessible ramp, English corridor, and rainy-day walkthroughs.",
      ko: "1~2층 동·서측 복도, 무장애 통로, 영어 복도 및 우천 시 복도 투어 영상입니다."
    },
    mapPos: { x: 39.7, y: 30.1 },
    planPos: { x: 35.8, y: 30.2 }
  },
  {
    id: "murals",
    name: { zh: "教室與樓梯彩繪壁畫", en: "Classroom & Stairwell Murals", ko: "교실 및 계단 벽화" },
    shortName: { zh: "彩繪壁畫", en: "Murals", ko: "벽화" },
    icon: "🎨",
    color: "#D84315",
    description: {
      zh: "教室壁畫 1–12、東側壁畫、羔羊跪乳意象與左右樓梯壁畫影片。",
      en: "Classroom murals 1–12, east mural, filial piety art, and left/right stairwell mural videos.",
      ko: "교실 벽화 1~12, 동측 벽화, 효도 조형물 및 좌·우측 계단 벽화 영상입니다."
    },
    mapPos: { x: 69.6, y: 28.4 },
    planPos: { x: 72.5, y: 29.8 }
  },
  {
    id: "sdgs",
    name: { zh: "SDGs 永續角落", en: "SDGs Sustainability Corner", ko: "SDGs 지속가능 코너" },
    shortName: { zh: "SDGs 角落", en: "SDGs", ko: "SDGs" },
    icon: "🌍",
    color: "#2E7D32",
    description: {
      zh: "SDGs 永續發展主題牆與校園石桌休憩區。",
      en: "SDGs sustainability theme wall and campus stone table resting corner.",
      ko: "SDGs 지속가능발전 테마 벽면 및 교정 돌탁자 쉼터입니다."
    },
    mapPos: { x: 83.2, y: 36.2 },
    planPos: { x: 79.2, y: 43.7 }
  },
  {
    id: "reading",
    name: { zh: "社區共讀站", en: "Community Reading Station", ko: "지역 독서실" },
    shortName: { zh: "社區共讀站", en: "Reading Station", ko: "독서실" },
    icon: "📚",
    color: "#00838F",
    description: {
      zh: "溫馨舒適的社區共讀站室內外空間實景。",
      en: "Warm and inviting community reading station interior and exterior views.",
      ko: "아늑하고 쾌적한 지역 독서실 내·외부 실사입니다."
    },
    mapPos: { x: 20.8, y: 33.2 },
    planPos: { x: 13.1, y: 36.6 }
  },
  {
    id: "agrifood",
    name: { zh: "食農教室、食育美學堂與才藝表演台", en: "Agri-Food Lab & Talent Stage", ko: "식농 교실·식육 미학당·재능 무대" },
    shortName: { zh: "食農食育", en: "Agri-Food", ko: "식농·식육" },
    icon: "🌱",
    color: "#388E3C",
    description: {
      zh: "食育美學堂、食農教室、旁側空地、才藝表演台與食育教室至水塔步行影片。",
      en: "Food & aesthetic hall, agri-food classroom, adjacent lawn, talent stage, and walking video to water tower.",
      ko: "식육 미학당, 식농 교실, 인접 공터, 재능 무대 및 급수탑 연결 도보 영상입니다."
    },
    mapPos: { x: 83.6, y: 25.9 },
    planPos: { x: 85.5, y: 19.8 }
  },
  {
    id: "activity",
    name: { zh: "活動中心、芳敕堂與太鼓室", en: "Activity Center & Taiko Room", ko: "활동 센터·방칙당·태고실" },
    shortName: { zh: "活動中心", en: "Activity Center", ko: "활동센터" },
    icon: "🥁",
    color: "#7B1FA2",
    description: {
      zh: "學生活動中心、芳敕堂以及東側儲藏室（太鼓社團空間）。",
      en: "Student activity center, Fangchi Hall, and east storage room for taiko drums.",
      ko: "학생 활동 센터, 방칙당 및 동측 창고(태고 동아리 공간)입니다."
    },
    mapPos: { x: 16.9, y: 40.4 },
    planPos: { x: 13.4, y: 55.7 }
  },
  {
    id: "water_west",
    name: { zh: "東側水塔與太鼓儲藏室", en: "East Water Tower & Taiko Room", ko: "동측 급수탑 및 태고 보관실" },
    shortName: { zh: "東側水塔", en: "East Tower", ko: "동측급수탑" },
    icon: "🗼",
    color: "#00695C",
    description: {
      zh: "東側側門水塔、水塔通道與東側太鼓儲藏室實景。",
      en: "East side-gate water tower, tower passage, and east taiko drum storage room.",
      ko: "동측 쪽문 급수탑, 급수탑 통로 및 동측 태고 보관실 전경입니다."
    },
    mapPos: { x: 88.1, y: 33.3 },
    planPos: { x: 88.1, y: 29.7 }
  },
  {
    id: "west",
    name: { zh: "西側空地", en: "West Open Grounds", ko: "서측 공터" },
    shortName: { zh: "西側空地", en: "West Grounds", ko: "서측공터" },
    icon: "🌿",
    color: "#558B2F",
    description: {
      zh: "校園西側空地與活動中心旁綠地實景。",
      en: "West campus open grounds and green space beside the activity center.",
      ko: "학교 서측 공터 및 활동 센터 옆 녹지 전경입니다."
    },
    mapPos: { x: 24, y: 25.5 },
    planPos: { x: 16.8, y: 18.4 }
  },
  {
    id: "aerial",
    name: { zh: "全區空拍與日夜環景", en: "Full Aerial & Day/Night Views", ko: "전체 항공 및 주야간 전경" },
    shortName: { zh: "全區空拍", en: "Aerial View", ko: "항공전경" },
    icon: "🚁",
    color: "#6A1B9A",
    description: {
      zh: "高空俯瞰全校、日夜全景、南北東西向飛行空拍影片與校園平面圖。",
      en: "Bird's-eye panoramas, day/night campus views, directional drone flights, and campus map.",
      ko: "학교 전체 조감도, 주야간 파노라마, 동서남북 드론 비행 영상 및 캠퍼스 평면도입니다."
    },
    mapPos: { x: 89.5, y: 71 },
    planPos: { x: 86.1, y: 87.5 }
  }
];

const MEDIA_ITEMS = [
  // === 1. 正校門與入口意象 (gate) ===
  { id: "1XLfCAV2nOEK9neid698mB_WVDbIUfs8s", name: "土庫校門.jpg", type: "image", zone: "gate", size: "467 KB" },
  { id: "1VuIJ_dpbIc-7lPWVclvzKdYUD_3wbUg0", name: "土庫國小正門口.jpg", type: "image", zone: "gate", size: "402 KB" },
  { id: "1dx0j_YOCD4WRVWdldlR67BcXa6zvEuar", name: "土庫國小正校門.jpg", type: "image", zone: "gate", size: "1.7 MB" },
  { id: "1SYqONxFXDghv0BXfQZPdo20AcI4oKSqu", name: "土庫國小正校門全景ok.png", type: "image", zone: "gate", size: "2.5 MB" },
  { id: "16-f8UJRHyLR0a3PQSnzbrg6b27A3yry0", name: "正校門全1.jpg", type: "image", zone: "gate", size: "387 KB" },
  { id: "1_paoouMkpAhzOxsAZpoebHaAk4S9zyf5", name: "正校門全2.jpg", type: "image", zone: "gate", size: "406 KB" },
  { id: "115tOX6muBEPzgWDJlXzZGvhvczR8I47V", name: "校門全景1.jpg", type: "image", zone: "gate", size: "690 KB" },
  { id: "12mmWYzG1oah4rc-tUJsYeVUfYIcgnV2Q", name: "校門全景2.jpg", type: "image", zone: "gate", size: "692 KB" },
  { id: "1OCA-hIZCvWGW0fpQEpCcXyXBVogb5PL9", name: "校門全景3.jpg", type: "image", zone: "gate", size: "652 KB" },
  { id: "1-TCw-CofH5voWoQb9XOR9hUSSHCD7OE-", name: "校門全景4.jpg", type: "image", zone: "gate", size: "829 KB" },
  { id: "1yCSVXdq66jOM7WgjD0Mlu9732wHq4oro", name: "校門全景5.jpg", type: "image", zone: "gate", size: "759 KB" },
  { id: "1x0GXjLmsJq1cKNogsRVZM5xkBYItjdIn", name: "往外看校門.jpg", type: "image", zone: "gate", size: "1.4 MB" },
  { id: "1c9KCdYeLfUKjIlBEv4Zkf6vZuPdNGl7M", name: "大門上的logo.jpg", type: "image", zone: "gate", size: "916 KB" },
  { id: "1-7LW2sHg4F1sWW2ifQFY_gajiY8nsAbL", name: "大門榕樹.jpg", type: "image", zone: "gate", size: "2.1 MB" },
  { id: "1PP5Vb8Z_EgerBClp1ygNe221QHM-mkKB", name: "大門壁畫.jpg", type: "image", zone: "gate", size: "1.7 MB" },
  { id: "1phwfviGRAiFcZieVCVh5dztFz7R0oAkS", name: "正校門雙語牆.jpg", type: "image", zone: "gate", size: "527 KB" },
  { id: "1nEZnA9HkcpCGUCSuf6NPp4vBpxp60ieK", name: "校門口左側雙語字.jpg", type: "image", zone: "gate", size: "1.3 MB" },
  { id: "16cdVaIjUiFJzfAwSRWBIWg0OvALuPyRv", name: "校門01.MP4", type: "video", zone: "gate", size: "876.5 MB" },
  { id: "1YInGIqFtwrrphr5ABwz-EoujygqX1yxC", name: "土庫雲與前門.MP4", type: "video", zone: "gate", size: "447.8 MB" },

  // === 2. 車棚與圍牆周邊 (shed) ===
  { id: "1Q3ZwIrIjWY26ihEv8wxR1Eq-4kvaulAh", name: "車棚外.jpg", type: "image", zone: "shed", size: "613 KB" },
  { id: "1GYd8iGulJvSo94vFJmuwJ0RIfgYaFsNY", name: "車棚圍牆.jpg", type: "image", zone: "shed", size: "489 KB" },

  // === 3. 兒童遊戲場 (playground) ===
  { id: "1_Ow3MSuOqDS2Nz4N_W9L3fAdMt_8lgaN", name: "土庫國小遊戲場.jpg", type: "image", zone: "playground", size: "399 KB" },
  { id: "1itKpxVndhK2x7GHITbzzHlp7RGBM_kMb", name: "遊戲場側拍.jpg", type: "image", zone: "playground", size: "1.7 MB" },
  { id: "1NmqHgYYN9U_5BdtdJa2RCvTcqwE7iWKN", name: "土庫國小遊戲場還學校一周.mp4", type: "video", zone: "playground", size: "5.6 MB" },
  { id: "1RZTOmj70HwDpKavJOdIC6eWGiyDFetsM", name: "土庫遊戲場01.MP4", type: "video", zone: "playground", size: "630.6 MB" },
  { id: "1qJuF7Edk7bC6WOM2SVO2sd0_Wh5WIfIn", name: "土庫遊戲場02.MP4", type: "video", zone: "playground", size: "660.9 MB" },
  { id: "1sIwvy33gvLOBfvt6M4TjJr_EwnNA2Qsz", name: "土庫遊戲場03.MP4", type: "video", zone: "playground", size: "562 MB" },

  // === 4. 操場與 PU 跑道 (track) ===
  { id: "10Dmxk28PjkwdI-JTER4Cg44pi_EEK5v4", name: "土庫國小操場.jpg", type: "image", zone: "track", size: "941 KB" },
  { id: "1dgp4Xsu7KM02NALD0eeBJ74_auEmMUV3", name: "跑道石牆.jpg", type: "image", zone: "track", size: "820 KB" },
  { id: "1e0icmEfQGMsqMR8JEefCE-9Dd_Nr5bak", name: "土庫校景(球場原地1圈).MP4", type: "video", zone: "track", size: "674.1 MB" },
  { id: "1aoyCzhLGUY6w-kbR-3GzeL3gj980m6J_", name: "土庫俯瞰學生追逐.MP4", type: "video", zone: "track", size: "70.5 MB" },

  // === 5. 司令台與才藝表演台 (stage) ===
  { id: "1S2ED_3qLO4DNZkeLWO1XXZ8Aa0km6pZY", name: "土庫國小司令台01.JPG", type: "image", zone: "stage", size: "367 KB" },
  { id: "1h-cph5N1-wbYlRYs6R9KKGtV_dTfmVdR", name: "土庫國小司令台全景.png", type: "image", zone: "stage", size: "1.9 MB" },
  { id: "1v8jCcbhCwWl1uBKv9ThRChrKLEap0r6a", name: "司令台正面.jpg", type: "image", zone: "stage", size: "450 KB" },
  { id: "1WLNZtB23gpmzLa4tgy2XmaGuzdAwiKYe", name: "司令台全景1.jpg", type: "image", zone: "stage", size: "710 KB" },
  { id: "1aTYXRCeZINpdBSbiQYoFzt7X06WOg_Vj", name: "司令台全景2.jpg", type: "image", zone: "stage", size: "678 KB" },

  // === 6. 教學大樓與中廊空間 (hall) ===
  { id: "1ljgjtwvL5c39MYb2frPJHErxhwIVzXNK", name: "土庫國小教學大樓 (全).jpg", type: "image", zone: "hall", size: "248 KB" },
  { id: "1ZxJL3XsWGJDIdkbw6rax4zpTHnRJ1kZa", name: "土庫國小教學大樓(東).jpg", type: "image", zone: "hall", size: "419 KB" },
  { id: "1Mkks2Dbu1pPAOLQrUej06iB4A48pmpw2", name: "土庫國小4-6教學大樓後方.JPG", type: "image", zone: "hall", size: "2.3 MB" },
  { id: "1hgLOsRVAJNF-rRG85Muk73tTOUzUl5DL", name: "中廊1.jpg", type: "image", zone: "hall", size: "666 KB" },
  { id: "1PXlBSjdocO-OOtLBXbqnW1OkPSW5PQbQ", name: "中廊字.jpg", type: "image", zone: "hall", size: "366 KB" },
  { id: "1veUx40OfIhRNhwzczDmd-Fn2s1gZts-b", name: "中廊彈跳床.JPG", type: "image", zone: "hall", size: "1.2 MB" },
  { id: "1A3mwOardCb_uhQ9fB58QUeWxa43D271h", name: "教學大樓中廊01.jpg", type: "image", zone: "hall", size: "392 KB" },
  { id: "1rDnS-mfUAVg3RIROU0-Ynza_-T6KRuOJ", name: "教學大樓中廊02.jpg", type: "image", zone: "hall", size: "384 KB" },
  { id: "1QbGP9mZdgjTQBqY0TetYPjEDrZVMzvx-", name: "教學大樓中廊03.jpg", type: "image", zone: "hall", size: "397 KB" },
  { id: "1btTRW8uaT5IJg7tDAMn34yaqTN_aA4Yu", name: "教學大樓中廊04.jpg", type: "image", zone: "hall", size: "396 KB" },
  { id: "1Qtpow5_31tD3n9X4wXUHaHlIXE86iAmT", name: "教學大樓中廊教學大樓中廊05.jpg", type: "image", zone: "hall", size: "347 KB" },
  { id: "1cLWn9JlharFw2xG2ZjkGzLYVASgEkZ3Z", name: "教學大樓中廊06.jpg", type: "image", zone: "hall", size: "1.9 MB" },
  { id: "1RoS22ai9JsPB_ngQRFzCXJtHXwe-r5ay", name: "教學大樓洗手台側面.jpg", type: "image", zone: "hall", size: "433 KB" },

  // === 7. 東西側走廊與英文走廊 (corridor) ===
  { id: "1_9Jf9OK6QryZLm8Ro0vDoLcNSe4_N2Dk", name: "土庫國小教學大樓一樓西側走廊.JPG", type: "image", zone: "corridor", size: "3 MB" },
  { id: "1t-57O2GZPO4Zx7TzEE0u7PvayF2ZVld8", name: "土庫國小教學大樓2樓東側走廊.JPG", type: "image", zone: "corridor", size: "2.7 MB" },
  { id: "18LPBBb-P5iI0zZmJLbrd7W0OtcFyZTYH", name: "土庫國小教學大樓2樓東側走廊2.JPG", type: "image", zone: "corridor", size: "3.1 MB" },
  { id: "108UP0D1ItkeJ_XxjCrwaWlzWJBJtVkn5", name: "東側走廊.jpg", type: "image", zone: "corridor", size: "610 KB" },
  { id: "1eW2Z5isVsq4B6eR-855MWQuohCTQYRzk", name: "東走廊無障礙.jpg", type: "image", zone: "corridor", size: "480 KB" },
  { id: "1qbNjwQKEMw92sLmlaktirWX2v_7mW4qt", name: "土庫國小1樓西側走廊壁畫.mp4", type: "video", zone: "corridor", size: "15.3 MB" },
  { id: "1eE9aQhzHxlccSj0SoOCUrP2-fDQK9pVd", name: "土庫國小2樓西側走廊(雨天).MOV", type: "video", zone: "corridor", size: "254.6 MB" },
  { id: "1pfWvnVnIohYsknYh_wkWkDD-klyp80Av", name: "土庫國小東側走廊(雨天).MOV", type: "video", zone: "corridor", size: "209.7 MB" },
  { id: "1UJdS1eDGwKNNVF3OmUEMLzwNrxuxmljm", name: "英文走廊.mp4", type: "video", zone: "corridor", size: "22 MB" },

  // === 8. 教室與樓梯彩繪壁畫 (murals) ===
  { id: "1rKHQ0Pz1HG07z2WsHVbxhsy9fH0ww2UF", name: "教室壁畫01.jpg", type: "image", zone: "murals", size: "4 MB" },
  { id: "1_yozGOygC0qQ_iiEFGgcR1qBCPiG0KgH", name: "教室壁畫02.jpg", type: "image", zone: "murals", size: "767 KB" },
  { id: "1hYxcXPbyPxwCccjG6SoyPJh8mQqmoi8c", name: "教室壁畫03.jpg", type: "image", zone: "murals", size: "1.8 MB" },
  { id: "1W4-xO3wTd1SsEt7YY0sRQjaM1lHseNUm", name: "教室壁畫04.jpg", type: "image", zone: "murals", size: "868 KB" },
  { id: "1XSac2uEFzMzjHCVTtqgCibHaLLQPlCqb", name: "教室壁畫05.jpg", type: "image", zone: "murals", size: "750 KB" },
  { id: "1VeNdoUMsH7QWeAbtkd7BDmeLdTdmqVjT", name: "教室壁畫06.jpg", type: "image", zone: "murals", size: "794 KB" },
  { id: "1aNxF1ZKsyxJUvFao-VnGnaZau9RZ4tOe", name: "教室壁畫07.jpg", type: "image", zone: "murals", size: "483 KB" },
  { id: "1MOvFtfjZClAEGYTOyjF3yPl8wSqjzKK-", name: "教室壁畫08.jpg", type: "image", zone: "murals", size: "365 KB" },
  { id: "1gsOiAYmBIQ10PBiDdXpPBv1FCP1KifQ0", name: "壁畫9.jpg", type: "image", zone: "murals", size: "524 KB" },
  { id: "1ePdpx-9k-8jJYTbZHhPCqZv3-KSnILda", name: "壁畫10.jpg", type: "image", zone: "murals", size: "412 KB" },
  { id: "14k09piPKBAnXn3dc5B-FObAZITKN09UH", name: "壁畫11.jpg", type: "image", zone: "murals", size: "590 KB" },
  { id: "1dxFi7bF_Erwoj7zQ2m0eV8810C5Vwxgp", name: "壁畫12.jpg", type: "image", zone: "murals", size: "395 KB" },
  { id: "1J4Ofb_KIKbVCPgly9KO52AomqnrfNBV2", name: "東側壁畫.jpg", type: "image", zone: "murals", size: "576 KB" },
  { id: "156ZWLYEVfXEHV4NzY8wA6LYU0YX89y5P", name: "羔羊跪乳2.jpg", type: "image", zone: "murals", size: "646 KB" },
  { id: "17PI2wrQ6Z7k4M2tLvcQiI9ehSZoupz42", name: "左樓梯壁畫.mp4", type: "video", zone: "murals", size: "6.9 MB" },
  { id: "1wLExP06RsM25znEfjV8GyI67K5F1iq24", name: "右樓梯壁畫.mp4", type: "video", zone: "murals", size: "5.3 MB" },

  // === 9. SDGs 永續角落 (sdgs) ===
  { id: "1fisgUZAHCRJJRz5BxKvDSd6xGmwpLKtT", name: "SDGS牆.jpg", type: "image", zone: "sdgs", size: "372 KB" },
  { id: "1XojyFga3mvbH69Hg-6hy22yIHrDDxyXe", name: "SDGS石桌.jpg", type: "image", zone: "sdgs", size: "652 KB" },

  // === 10. 社區共讀站 (reading) ===
  { id: "1uvQdq3BZe_kyxcvysAfNPtWgZ14dvmY_", name: "社區共讀站.jpg", type: "image", zone: "reading", size: "832 KB" },
  { id: "17nQbPI_NrG07wwwzZSlIES7qevkx85fs", name: "社區共讀站2.jpg", type: "image", zone: "reading", size: "413 KB" },
  { id: "1FEMhpq52xlNYCTuHqgEfLEqyA-buFC2l", name: "社區共讀站3.jpg", type: "image", zone: "reading", size: "595 KB" },
  { id: "1Um4CJbLNpuhtcGrvi5dE26DT_6ONHA_k", name: "社區共讀站4.jpg", type: "image", zone: "reading", size: "473 KB" },

  // === 11. 食農教室與食育美學堂 (agrifood) ===
  { id: "1iFPtFqWWiczWdindqZVR8LeUpeL3ZqOB", name: "食育美學堂.jpg", type: "image", zone: "agrifood", size: "414 KB" },
  { id: "1EBYqZGkLJibttIX1-Ont41ufI8ndETHW", name: "土庫國小食農教室.JPG", type: "image", zone: "agrifood", size: "3.6 MB" },
  { id: "1bJNbuLWGgP9AnKnD5VrPB-_f1UyTLerf", name: "土庫國小食農教室旁空地.JPG", type: "image", zone: "agrifood", size: "1.7 MB" },
  { id: "1ZpSmzs6kQcslmWYdeNyVEt_dWuLOUD4O", name: "才藝表演台.jpg", type: "image", zone: "agrifood", size: "1 MB" },
  { id: "1MGGmEEFJCKNfGEWrEGeCP0aIFylMJxpM", name: "土庫國小食育教室到水塔.MOV", type: "video", zone: "agrifood", size: "318.2 MB" },

  // === 12. 活動中心與芳敕堂 (activity) ===
  { id: "1mHzaqLqko2cS5wFXkapllqC7RlMqncVT", name: "芳敕堂.jpg", type: "image", zone: "activity", size: "602 KB" },
  { id: "1wHKfMHKp-rbA-1b-n0ypluTdmH_m_aFM", name: "活動中心01.jpg", type: "image", zone: "activity", size: "884 KB" },
  { id: "1OeLZFRyjzwlIjq8uzX9TZCuGkw7c3D6K", name: "活動中心02.jpg", type: "image", zone: "activity", size: "867 KB" },

  // === 13. 東側水塔與太鼓儲藏室 (water_west) ===
  { id: "1cL-i93LWfOhmUvtszYDD8bNnCc7DBdUP", name: "土庫國小東側儲藏室(太鼓).JPG", type: "image", zone: "water_west", size: "2.8 MB" },
  { id: "1hMoV_S7rEoDR3Lj6JkGHTWKnlwSQNfcx", name: "水塔.jpg", type: "image", zone: "water_west", size: "576 KB" },
  { id: "1gzsRqXdpuS2yGl_nb7kRkAltOdK0cZWS", name: "東側側門水塔.JPG", type: "image", zone: "water_west", size: "2.3 MB" },
  { id: "14h_RMvoJtz3VrD689fJw0yG49gpQ7rut", name: "東側側門水塔通道.JPG", type: "image", zone: "water_west", size: "3.5 MB" },

  // === 14. 西側空地 (west) ===
  { id: "1s6FrhVo_FVMy6KM-OfvhVuPhJxb6ppUw", name: "土庫國小西側空地.JPG", type: "image", zone: "west", size: "3.3 MB" },
  { id: "1AgfKF1oeqGq0MElvftmRS__M3ms7lBC6", name: "土庫國小西側空地01.JPG", type: "image", zone: "west", size: "3.7 MB" },
  { id: "1GcHYEypFQyX4I27mPRvIAyIUs6wuyA0b", name: "土庫國小西側空地俺.JPG", type: "image", zone: "west", size: "3.4 MB" },
  { id: "1--WnWqVnyNuPcUNi1az-3mtDT4dbMio6", name: "土庫國小西側空地案.JPG", type: "image", zone: "west", size: "3.5 MB" },

  // === 14. 全區空拍與日夜環景 (aerial) ===
  { id: "1tfhTyJR6iEyB7QqzF-70Arn9qKRySluB", name: "俯瞰土庫校景.JPG", type: "image", zone: "aerial", size: "25.1 MB" },
  { id: "1KNhr450fkMVrST5hzHTBg-a-l9Fo7inm", name: "夜晚土庫全景.JPG", type: "image", zone: "aerial", size: "20.7 MB" },
  { id: "1FGkbOVYnlnnKnOVD3E6SK-CAKVmRPbUl", name: "土庫校園全景(北往南).png", type: "image", zone: "aerial", size: "2.4 MB" },
  { id: "1vUdu9MV8aXIP1yLXB2tYRLiaPeGmeg7O", name: "土庫校園全景(北往南)2.png", type: "image", zone: "aerial", size: "2.5 MB" },
  { id: "1YUChVSmnHDPJqHu3dTalxWcovYKgrOh0", name: "校景(北往南拍).JPG", type: "image", zone: "aerial", size: "25.2 MB" },
  { id: "1guqo5sXkk-XfQ-hMd4bXKE8vs1i8X4Eb", name: "校景(西到東).JPG", type: "image", zone: "aerial", size: "24.3 MB" },
  { id: "1PtoXkx6jg98WiLJ8-DuM9nWLuj1augve", name: "校景(南向北拍).JPG", type: "image", zone: "aerial", size: "23 MB" },
  { id: "1LGqgGl7NK6MUlIAmwi-Z1qH9r1SfYDpH", name: "FHBSE6867.JPG", type: "image", zone: "aerial", size: "5.7 MB" },
  { id: "1tFwwRvwQAP6OQ1boQ39QP5P9_9pfEFKV", name: "IMG_9721.PNG", type: "image", zone: "aerial", size: "8.8 MB" },
  { id: "1GN1pKKOHwkJhzLsiQI5wOHmZGZA9nh2S", name: "OFYW4999.JPG", type: "image", zone: "aerial", size: "25.6 MB" },
  { id: "1-UAxsbV_c6mEd_Ueg906GiSomhSu_qJI", name: "RTTK6226.JPG", type: "image", zone: "aerial", size: "24.3 MB" },
  { id: "1VQIKK-8MhGU6GIpI9BK2enqRaYBuSDxY", name: "彰化竹塘國小校園平面圖.png", type: "image", zone: "aerial", size: "1.5 MB" },
  { id: "1T4f_4txVfhVf7X0PiTNeFT7Jsi6kh2AD", name: "1151127土庫天空.MP4", type: "video", zone: "aerial", size: "85.1 MB" },
  { id: "1gumV0LrN_3TO6aEwGu9OTLYTc7EMWBbp", name: "土庫(北往南拍)影片.MP4", type: "video", zone: "aerial", size: "852.1 MB" },
  { id: "11AczIhq51TEmXGSQHnWZ63KdmrIuSh3L", name: "土庫(南往北拍)影片.MP4", type: "video", zone: "aerial", size: "599.1 MB" },
  { id: "1CpbaeOrnfeZsjKqH3ylCNsypnWS5g0nv", name: "土庫1樓校園0.MP4", type: "video", zone: "aerial", size: "521.2 MB" },
  { id: "1pFHn2SwoYgS93n-eF52Jy0FeG99-Ubp1", name: "土庫1樓校園1.MP4", type: "video", zone: "aerial", size: "764.5 MB" },
  { id: "1oVMW_j5I2z9jc9lLuhQis7NF9OAXIJCj", name: "土庫1樓校園2.MP4", type: "video", zone: "aerial", size: "2.04 GB" },
  { id: "18rXXmcIANpxbbCz77s5PYn3dB-PCZ8Gi", name: "西向東飛.MP4", type: "video", zone: "aerial", size: "550.4 MB" },
  { id: "10LkfXfAeVZOJUqCnGCAxM_CcfmJj9ECE", name: "校景(北向南飛).MP4", type: "video", zone: "aerial", size: "428.5 MB" },
  { id: "12H1KHaekwVXlp9VKLwkuBaS6ifmOUFNP", name: "校景(北向南飛)2.MP4", type: "video", zone: "aerial", size: "253.3 MB" },
  { id: "1818b79Jczlm00iDsR9Aj-y1HO68ly0tg", name: "校景(台19西向東飛).MP4", type: "video", zone: "aerial", size: "579.4 MB" },
  { id: "10HvzOf3jbpQmsjZ9qdIT3hA55I1fLtTU", name: "校景(東向西飛).MP4", type: "video", zone: "aerial", size: "419.4 MB" },
  { id: "1qyBuIFfyb1WTR7cUmVuHe735m-Ydq8yG", name: "校景(南向北飛).MP4", type: "video", zone: "aerial", size: "449.9 MB" },
  { id: "1RSwJpbm_Pz9nBaQvOwBoMrKWHMFJGeku", name: "校景(南向北飛)2.MP4", type: "video", zone: "aerial", size: "349.2 MB" },
  { id: "17FoEwcoTtOILkRhpaFYvrWRmhQ4tdypI", name: "校園(西向東飛)2.MP4", type: "video", zone: "aerial", size: "453.8 MB" },
  { id: "1AY6JtijdkwUguQB49vSU_rx8330I5xQ_", name: "校園(東向西飛)影片.MP4", type: "video", zone: "aerial", size: "657.3 MB" },
  { id: "1VvKaLykIzsQs23e-12RCS4ZqGsr-xghW", name: "校園西向東飛.MP4", type: "video", zone: "aerial", size: "550.4 MB" },
  { id: "1fbR3qGQCtrLeIVZCZonHa1otEe6QfoaH", name: "土庫01.mp4", type: "video", zone: "aerial", size: "25.3 MB" },
  { id: "1Y6_FvnKXN-QJrlX3tYjGP7BWl0IcHjfv", name: "環視校園一圈(慢).mp4", type: "video", zone: "aerial", size: "16.1 MB" }
];

function getThumbUrl(id, width = 800) {
  return `https://drive.google.com/thumbnail?id=${id}&sz=w${width}`;
}

function getPreviewUrl(id) {
  return `https://drive.google.com/file/d/${id}/preview`;
}

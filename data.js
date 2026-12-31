/* ============================================================================
   포켓몬 숨은그림찾기 대모험 — 24종 포켓몬 도감 & 10개 스테이지 정밀 데이터
   ============================================================================ */

const POKEDEX = {
  pikachu:    { no: "025", name: "피카츄",   type: "전기",   icon: "assets/icons/pikachu.jpg" },
  squirtle:   { no: "007", name: "꼬부기",   type: "물",     icon: "assets/icons/squirtle.jpg" },
  caterpie:   { no: "010", name: "캐터피",   type: "벌레",   icon: "assets/icons/caterpie.jpg" },
  lotad:      { no: "270", name: "연꽃몬",   type: "물·풀",  icon: "assets/icons/lotad.jpg" },
  snorlax:    { no: "143", name: "잠만보",   type: "노말",   icon: "assets/icons/snorlax.jpg" },
  meowth:     { no: "052", name: "나옹",     type: "노말",   icon: "assets/icons/meowth.jpg" },
  charmander: { no: "004", name: "파이리",   type: "불꽃",   icon: "assets/icons/charmander.jpg" },
  bulbasaur:  { no: "001", name: "이상해씨", type: "풀·독",  icon: "assets/icons/bulbasaur.jpg" },
  eevee:      { no: "133", name: "이브이",   type: "노말",   icon: "assets/icons/eevee.jpg" },
  jigglypuff: { no: "039", name: "푸린",     type: "페어리", icon: "assets/icons/jigglypuff.jpg" },
  psyduck:    { no: "054", name: "고라파덕", type: "물",     icon: "assets/icons/psyduck.jpg" },
  gengar:     { no: "094", name: "팬텀",     type: "고스트", icon: "assets/icons/gengar.jpg" },
  ditto:      { no: "132", name: "메타몽",   type: "노말",   icon: "assets/icons/ditto.jpg" },
  dragonite:  { no: "149", name: "망나뇽",   type: "드래곤", icon: "assets/icons/dragonite.jpg" },
  mew:        { no: "151", name: "뮤",       type: "에스퍼", icon: "assets/icons/mew.jpg" },
  togepi:     { no: "175", name: "토게피",   type: "페어리", icon: "assets/icons/togepi.jpg" },
  diglett:    { no: "050", name: "디그다",   type: "땅",     icon: "assets/icons/diglett.jpg" },
  butterfree: { no: "012", name: "버터플",   type: "벌레",   icon: "assets/icons/butterfree.jpg" },
  mewtwo:     { no: "150", name: "뮤츠",     type: "에스퍼", icon: "assets/icons/mewtwo.jpg" },
  scyther:    { no: "123", name: "스라크",   type: "벌레",   icon: "assets/icons/scyther.jpg" },
  beedrill:   { no: "015", name: "독침붕",   type: "벌레·독",icon: "assets/icons/beedrill.jpg" },
  piplup:     { no: "393", name: "팽도리",   type: "물",     icon: "assets/icons/piplup.jpg" },
  clefairy:   { no: "035", name: "삐삐",     type: "페어리", icon: "assets/icons/clefairy.jpg" },
  slowpoke:   { no: "079", name: "야돈",     type: "물·에스퍼", icon: "assets/icons/slowpoke.jpg" }
};

const STAGES = [
  {
    id: "stage1",
    num: 1,
    title: "숲속 비밀 정원",
    subtitle: "햇살 가득한 트리하우스 정원",
    badgeName: "상록정원 배지",
    badgeEmoji: "🌿",
    badgeColor: "#10b981",
    image: "assets/stages/stage1.jpg",
    ambient: "forest",
    challengeTime: 90,
    targets: [
      { id: "pikachu",  x: 11.8, y: 65.2, w: 8.6, h: 15.2, clue: "왼쪽 해바라기와 피크닉 바구니 뒤를 살펴봐요!" },
      { id: "squirtle", x: 81.6, y: 69.2, w: 7.0, h: 12.6, clue: "오른쪽 파란 물뿌리개와 양동이 뒤쪽에 숨어 있어요!" },
      { id: "caterpie", x: 21.2, y: 14.8, w: 6.6, h: 9.8,  clue: "왼쪽 위 큰 나무의 나뭇가지 위를 올려다봐요!" },
      { id: "lotad",    x: 61.4, y: 88.6, w: 8.4, h: 11.2, clue: "아래쪽 연못의 분홍 연꽃과 연잎들 사이를 찾아봐요!" },
      { id: "snorlax",  x: 87.2, y: 29.8, w: 8.0, h: 12.2, clue: "오른쪽 위 돌계단 너머 파란 수풀 뒤에서 낮잠 자고 있어요!" },
      { id: "meowth",   x: 53.9, y: 25.4, w: 6.8, h: 11.2, clue: "가운데 위 나무 오두막 창문 안쪽을 들여다봐요!" }
    ]
  },
  {
    id: "stage2",
    num: 2,
    title: "장난감 가득한 비밀방",
    subtitle: "인형과 블록 사이에 숨은 포켓몬",
    badgeName: "비밀방 배지",
    badgeEmoji: "🧸",
    badgeColor: "#f59e0b",
    image: "assets/stages/stage2.jpg",
    ambient: "warm",
    challengeTime: 90,
    targets: [
      { id: "eevee",      x: 18.0, y: 37.5, w: 7.6, h: 11.5, clue: "왼쪽 침대 위 귀여운 곰인형들 사이에 숨어 있어요!" },
      { id: "ditto",      x: 53.0, y: 48.2, w: 7.0, h: 11.0, clue: "가운데 큰 책장 알록달록한 책들 사이를 살펴봐요!" },
      { id: "bulbasaur",  x: 84.8, y: 46.5, w: 8.2, h: 12.5, clue: "오른쪽 햇살 드는 창가 화분들 사이에 있어요!" },
      { id: "charmander", x: 25.2, y: 63.2, w: 7.6, h: 12.5, clue: "왼쪽 아래 나무 블록 성 뒤쪽에서 얼굴을 내밀고 있어요!" },
      { id: "jigglypuff", x: 58.2, y: 74.8, w: 8.2, h: 13.0, clue: "아래쪽 둥근 장난감 바구니 인형들 사이를 봐요!" },
      { id: "togepi",     x: 87.5, y: 86.2, w: 6.8, h: 11.0, clue: "오른쪽 책상의 열려 있는 서랍 안을 들여다봐요!" }
    ]
  },
  {
    id: "stage3",
    num: 3,
    title: "반짝이는 여름 해변 마을",
    subtitle: "파도와 모래성, 빙수 가게 해변",
    badgeName: "여름해변 배지",
    badgeEmoji: "🌊",
    badgeColor: "#0ea5e9",
    image: "assets/stages/stage3.jpg",
    ambient: "water",
    challengeTime: 95,
    targets: [
      { id: "psyduck",  x: 14.4, y: 38.5, w: 6.2, h: 11.5, clue: "왼쪽 위 노란 줄무늬 빙수 가게 옆을 살펴봐요!" },
      { id: "squirtle", x: 12.2, y: 76.5, w: 7.2, h: 13.0, clue: "왼쪽 아래 멋진 모래성 뒤쪽에 숨어 있어요!" },
      { id: "lotad",    x: 58.2, y: 83.2, w: 8.5, h: 11.5, clue: "아래쪽 바위로 둘러싸인 맑은 물웅덩이 속을 봐요!" },
      { id: "piplup",   x: 70.8, y: 52.0, w: 6.0, h: 10.0, clue: "오른쪽 나무 부두에 묶인 파란 나룻배 위에 있어요!" },
      { id: "slowpoke", x: 85.6, y: 29.0, w: 6.5, h: 9.0,  clue: "오른쪽 위 바위 절벽 분홍 비치타월 위에서 쉬고 있어요!" },
      { id: "pikachu",  x: 89.2, y: 75.5, w: 7.6, h: 13.0, clue: "오른쪽 아래 비치볼과 빨간 아이스박스 뒤를 찾아봐요!" }
    ]
  },
  {
    id: "stage4",
    num: 4,
    title: "달빛 천문대와 밤축제",
    subtitle: "등불이 반짝이는 여름밤 축제 광장",
    badgeName: "밤축제 배지",
    badgeEmoji: "🏮",
    badgeColor: "#8b5cf6",
    image: "assets/stages/stage4.jpg",
    ambient: "night",
    challengeTime: 95,
    targets: [
      { id: "mewtwo",   x: 13.5, y: 33.8, w: 8.0, h: 18.0, clue: "왼쪽 위 황금 천문대 옆 돌기둥 뒤를 올려다봐요!" },
      { id: "mew",      x: 46.2, y: 31.8, w: 6.8, h: 10.5, clue: "가운데 위 별빛 망원경 주변을 자세히 살펴봐요!" },
      { id: "gengar",   x: 13.8, y: 78.8, w: 8.4, h: 13.5, clue: "왼쪽 아래 가면·바람개비 포장마차 안쪽 그림자를 봐요!" },
      { id: "clefairy", x: 30.2, y: 75.2, w: 6.8, h: 11.0, clue: "왼쪽 아래 돌계단 옆 분홍 꽃덤불 사이에 숨어 있어요!" },
      { id: "meowth",   x: 71.8, y: 55.8, w: 7.2, h: 10.5, clue: "오른쪽 사과사탕 가게 나무 지붕 위를 확인해 봐요!" },
      { id: "snorlax",  x: 88.4, y: 84.5, w: 10.0, h: 18.5, clue: "오른쪽 아래 커다란 돌 아치 안쪽 나무통 옆에 있어요!" }
    ]
  },
  {
    id: "stage5",
    num: 5,
    title: "상록숲 피크닉 초원",
    subtitle: "이안의 최애 포켓몬 총출동 숲속 소풍",
    badgeName: "피크닉 배지",
    badgeEmoji: "🥪",
    badgeColor: "#22c55e",
    image: "assets/stages/stage5.jpg",
    ambient: "forest",
    challengeTime: 100,
    targets: [
      { id: "caterpie",   x: 15.2, y: 77.0, w: 9.5,  h: 14.5, clue: "왼쪽 아래 커다란 초록 고사리 잎 위에 앉아 있어요!" },
      { id: "lotad",      x: 24.2, y: 63.2, w: 8.5,  h: 11.0, clue: "나무 다리 아래 맑은 시냇물 위를 둥둥 떠다녀요!" },
      { id: "pikachu",    x: 37.0, y: 70.8, w: 11.0, h: 19.5, clue: "빨간 체크무늬 피크닉 돗자리 옆에서 신나 있어요!" },
      { id: "beedrill",   x: 53.6, y: 38.5, w: 6.8,  h: 11.0, clue: "가운데 숲속 이정표 위쪽 하늘을 날아다니고 있어요!" },
      { id: "scyther",    x: 63.5, y: 47.8, w: 12.0, h: 24.0, clue: "이끼 낀 커다란 바위 앞에 멋지게 서 있어요!" },
      { id: "diglett",    x: 47.5, y: 60.5, w: 6.0,  h: 10.0, clue: "가운데 나무 이정표 기둥 아래 풀숲에서 고개를 내밀었어요!" },
      { id: "butterfree", x: 20.5, y: 23.0, w: 6.6,  h: 11.0, clue: "빨간 지붕 숲속 오두막 왼쪽 나뭇가지 근처를 날고 있어요!" }
    ]
  },
  {
    id: "stage6",
    num: 6,
    title: "연꽃 호수 항구 마을",
    subtitle: "폭포와 등대가 보이는 평화로운 호수",
    badgeName: "연꽃호수 배지",
    badgeEmoji: "🪷",
    badgeColor: "#06b6d4",
    image: "assets/stages/stage6.jpg",
    ambient: "water",
    challengeTime: 105,
    targets: [
      { id: "pikachu",    x: 55.0, y: 67.0, w: 9.5,  h: 16.5, clue: "가운데 나무 부두 끝에서 밀짚모자를 쓰고 인사해요!" },
      { id: "lotad",      x: 31.0, y: 83.5, w: 11.0, h: 13.0, clue: "왼쪽 아래 연꽃잎 옆 맑은 물속에서 놀고 있어요!" },
      { id: "squirtle",   x: 78.0, y: 82.5, w: 10.0, h: 16.5, clue: "오른쪽 모래사장 물가에서 신나게 물장구치고 있어요!" },
      { id: "butterfree", x: 20.5, y: 24.5, w: 6.4,  h: 10.8, clue: "왼쪽 주황 지붕 마을 집들 위쪽 하늘을 날고 있어요!" },
      { id: "psyduck",    x: 11.0, y: 68.5, w: 6.6,  h: 11.2, clue: "맨 왼쪽 부두 옆에 묶인 파란 나룻배 안에 앉아 있어요!" },
      { id: "piplup",     x: 69.5, y: 57.5, w: 6.0,  h: 10.2, clue: "폭포 아래 호수 위 멀리 떠 있는 작은 배에 타고 있어요!" },
      { id: "dragonite",  x: 80.5, y: 21.5, w: 7.4,  h: 12.8, clue: "오른쪽 위 빨간 등대 옆 파란 하늘을 날아다니고 있어요!" }
    ]
  },
  {
    id: "stage7",
    num: 7,
    title: "전설의 별빛 천문대",
    subtitle: "은하수와 초승달이 빛나는 신비의 밤",
    badgeName: "별빛천문 배지",
    badgeEmoji: "🌌",
    badgeColor: "#6366f1",
    image: "assets/stages/stage7.jpg",
    ambient: "night",
    challengeTime: 105,
    targets: [
      { id: "mewtwo",   x: 42.5, y: 35.0, w: 9.5,  h: 18.5, clue: "왼쪽 위 천문대 옆 보라색 수정 위에 떠 있어요!" },
      { id: "pikachu",  x: 39.2, y: 74.5, w: 10.5, h: 19.5, clue: "앞쪽 돌난간 위에서 반짝이는 별 등불을 들고 있어요!" },
      { id: "snorlax",  x: 78.5, y: 84.0, w: 11.5, h: 19.0, clue: "오른쪽 아래 사과사탕 가게 옆에 편안히 앉아 있어요!" },
      { id: "mew",      x: 66.5, y: 23.5, w: 6.6,  h: 11.2, clue: "밤하늘 밝은 초승달 바로 왼쪽 은하수 속에 떠 있어요!" },
      { id: "gengar",   x: 13.5, y: 65.5, w: 7.2,  h: 12.2, clue: "왼쪽 아래 어두운 돌 아치 문 안쪽에 숨어 웃고 있어요!" },
      { id: "clefairy", x: 25.0, y: 74.0, w: 6.2,  h: 10.6, clue: "천문대로 올라가는 달빛 돌계단 중간에 앉아 있어요!" },
      { id: "togepi",   x: 54.2, y: 71.0, w: 5.8,  h: 9.8,  clue: "가운데 축제 포장마차 진열대 앞쪽을 유심히 살펴봐요!" }
    ]
  },
  {
    id: "stage8",
    num: 8,
    title: "노을빛 단풍 비밀 정원",
    subtitle: "황금 노을 속 새로 숨은 7마리 찾기",
    badgeName: "단풍노을 배지",
    badgeEmoji: "🍂",
    badgeColor: "#ea580c",
    image: "assets/stages/stage8.jpg",
    ambient: "autumn",
    challengeTime: 110,
    targets: [
      { id: "dragonite",  x: 77.5, y: 14.5, w: 7.5, h: 13.0, clue: "오른쪽 위 나무 울타리 너머 노을 하늘에 떠 있어요!" },
      { id: "butterfree", x: 34.5, y: 24.5, w: 6.4, h: 10.8, clue: "흔들다리 위쪽 주렁주렁 매달린 등불 옆을 날고 있어요!" },
      { id: "diglett",    x: 69.5, y: 69.0, w: 6.0, h: 10.2, clue: "오른쪽 갈색 토기 화분들 바로 왼쪽 땅에서 올라왔어요!" },
      { id: "eevee",      x: 42.5, y: 54.0, w: 6.4, h: 11.0, clue: "오두막으로 올라가는 나무 사다리 아래쪽을 살펴봐요!" },
      { id: "bulbasaur",  x: 24.5, y: 89.0, w: 6.8, h: 11.5, clue: "왼쪽 아래 체크무늬 피크닉 돗자리 끝자락에 숨어 있어요!" },
      { id: "charmander", x: 91.5, y: 58.0, w: 6.6, h: 11.2, clue: "맨 오른쪽 정원용 손수레 안에 쏙 들어가 있어요!" },
      { id: "gengar",     x: 49.5, y: 45.0, w: 6.6, h: 11.2, clue: "트리하우스 아래쪽 어두운 장난감 선반 위에서 웃고 있어요!" }
    ]
  },
  {
    id: "stage9",
    num: 9,
    title: "한밤중 비밀방 고스트 소동",
    subtitle: "달빛이 비치는 자정의 장난감 방",
    badgeName: "미드나잇 배지",
    badgeEmoji: "🌙",
    badgeColor: "#7c3aed",
    image: "assets/stages/stage9.jpg",
    ambient: "night",
    challengeTime: 110,
    targets: [
      { id: "gengar",   x: 5.8,  y: 25.0, w: 6.8, h: 11.5, clue: "맨 왼쪽 옷장 문과 걸려 있는 옷들 사이에 숨어 있어요!" },
      { id: "mew",      x: 77.5, y: 19.5, w: 6.6, h: 11.2, clue: "오른쪽 달빛 창문 유리 너머로 방 안을 들여다보고 있어요!" },
      { id: "mewtwo",   x: 39.5, y: 14.0, w: 7.2, h: 12.6, clue: "가운데 왼쪽 높은 책장 맨 위쪽 선반에 서 있어요!" },
      { id: "clefairy", x: 11.5, y: 52.0, w: 6.4, h: 11.0, clue: "왼쪽 침대 알록달록한 조각 이불 위에 앉아 있어요!" },
      { id: "meowth",   x: 43.0, y: 84.5, w: 6.4, h: 11.0, clue: "바닥 나무 기찻길 다리 오른쪽 끝부분에 숨어 있어요!" },
      { id: "slowpoke", x: 71.0, y: 66.5, w: 6.6, h: 11.2, clue: "오른쪽 책상 위 펼쳐진 그림책 옆에서 멍때리고 있어요!" },
      { id: "pikachu",  x: 36.5, y: 43.0, w: 6.2, h: 10.8, clue: "가운데 왼쪽 책장의 장난감 상자들 옆에 쏙 숨어 있어요!" }
    ]
  },
  {
    id: "stage10",
    num: 10,
    title: "황금 노을 해변 · 마스터 최종전",
    subtitle: "전설과 희귀 포켓몬 8마리 대집합!",
    badgeName: "포켓몬 마스터 배지",
    badgeEmoji: "👑",
    badgeColor: "#eab308",
    image: "assets/stages/stage10.jpg",
    ambient: "sunset",
    challengeTime: 120,
    targets: [
      { id: "mewtwo",    x: 57.5, y: 21.5, w: 7.4, h: 12.8, clue: "멀리 보이는 절벽 등대 바로 왼쪽 수평선 위에 떠 있어요!" },
      { id: "mew",       x: 43.5, y: 13.5, w: 6.2, h: 10.8, clue: "가운데 위 황금빛 노을 구름 사이를 날고 있어요!" },
      { id: "dragonite", x: 82.0, y: 15.5, w: 7.6, h: 13.2, clue: "오른쪽 위 바위 절벽 위쪽 노을 하늘을 날고 있어요!" },
      { id: "scyther",   x: 31.5, y: 45.0, w: 7.2, h: 12.4, clue: "파란색·빨간색 파라솔 사이 모래사장에 숨어 있어요!" },
      { id: "beedrill",  x: 18.5, y: 54.0, w: 6.4, h: 11.0, clue: "왼쪽 나무 데크 계단과 서핑보드 근처를 날고 있어요!" },
      { id: "ditto",     x: 41.0, y: 64.5, w: 6.0, h: 10.4, clue: "가운데 모래성 벽면에 딱 달라붙어 변신하고 있어요!" },
      { id: "diglett",   x: 74.5, y: 85.0, w: 5.8, h: 10.0, clue: "오른쪽 아래 빨간 불가사리 옆 모래에서 쏙 올라왔어요!" },
      { id: "snorlax",   x: 58.0, y: 41.0, w: 7.6, h: 13.0, clue: "나무 부두 위쪽 얕은 바다 물가에 느긋하게 앉아 있어요!" }
    ]
  }
];

const TRAINER_RANKS = [
  { min: 0,  title: "🌱 루키 트레이너",     desc: "모험을 막 시작한 초보 탐험가!" },
  { min: 3,  title: "⚡ 슈퍼 트레이너",     desc: "눈썰미가 날카로워지고 있어요!" },
  { min: 6,  title: "🔥 에이스 트레이너",   desc: "숨은 포켓몬도 척척 찾아내는 실력자!" },
  { min: 9,  title: "💎 포켓몬 사천왕",     desc: "마지막 배지 하나만 남았어요!" },
  { min: 10, title: "👑 포켓몬 숨은그림 마스터", desc: "10개 체육관 배지를 모두 정복한 전설의 챔피언!" }
];

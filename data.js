/* ============================================================================
   포켓몬 숨은그림찾기 대모험 v3.0 — 30단계 · 24종 포켓몬 · 12종 애니 아이템 · 30종 배지
   (자동 생성 정밀 좌표 데이터)
   ============================================================================ */

const POKEDEX = {
  pikachu:    { no: "025", name: "피카츄",   type: "전기",       kind: "poke", icon: "assets/icons/pikachu.jpg" },
  squirtle:   { no: "007", name: "꼬부기",   type: "물",         kind: "poke", icon: "assets/icons/squirtle.jpg" },
  caterpie:   { no: "010", name: "캐터피",   type: "벌레",       kind: "poke", icon: "assets/icons/caterpie.jpg" },
  lotad:      { no: "270", name: "연꽃몬",   type: "물·풀",      kind: "poke", icon: "assets/icons/lotad.jpg" },
  snorlax:    { no: "143", name: "잠만보",   type: "노말",       kind: "poke", icon: "assets/icons/snorlax.jpg" },
  meowth:     { no: "052", name: "나옹",     type: "노말",       kind: "poke", icon: "assets/icons/meowth.jpg" },
  charmander: { no: "004", name: "파이리",   type: "불꽃",       kind: "poke", icon: "assets/icons/charmander.jpg" },
  bulbasaur:  { no: "001", name: "이상해씨", type: "풀·독",      kind: "poke", icon: "assets/icons/bulbasaur.jpg" },
  eevee:      { no: "133", name: "이브이",   type: "노말",       kind: "poke", icon: "assets/icons/eevee.jpg" },
  jigglypuff: { no: "039", name: "푸린",     type: "페어리",     kind: "poke", icon: "assets/icons/jigglypuff.jpg" },
  psyduck:    { no: "054", name: "고라파덕", type: "물",         kind: "poke", icon: "assets/icons/psyduck.jpg" },
  gengar:     { no: "094", name: "팬텀",     type: "고스트",     kind: "poke", icon: "assets/icons/gengar.jpg" },
  ditto:      { no: "132", name: "메타몽",   type: "노말",       kind: "poke", icon: "assets/icons/ditto.jpg" },
  dragonite:  { no: "149", name: "망나뇽",   type: "드래곤",     kind: "poke", icon: "assets/icons/dragonite.jpg" },
  mew:        { no: "151", name: "뮤",       type: "에스퍼",     kind: "poke", icon: "assets/icons/mew.jpg" },
  togepi:     { no: "175", name: "토게피",   type: "페어리",     kind: "poke", icon: "assets/icons/togepi.jpg" },
  diglett:    { no: "050", name: "디그다",   type: "땅",         kind: "poke", icon: "assets/icons/diglett.jpg" },
  butterfree: { no: "012", name: "버터플",   type: "벌레",       kind: "poke", icon: "assets/icons/butterfree.jpg" },
  mewtwo:     { no: "150", name: "뮤츠",     type: "에스퍼",     kind: "poke", icon: "assets/icons/mewtwo.jpg" },
  scyther:    { no: "123", name: "스라크",   type: "벌레",       kind: "poke", icon: "assets/icons/scyther.jpg" },
  beedrill:   { no: "015", name: "독침붕",   type: "벌레·독",    kind: "poke", icon: "assets/icons/beedrill.jpg" },
  piplup:     { no: "393", name: "팽도리",   type: "물",         kind: "poke", icon: "assets/icons/piplup.jpg" },
  clefairy:   { no: "035", name: "삐삐",     type: "페어리",     kind: "poke", icon: "assets/icons/clefairy.jpg" },
  slowpoke:   { no: "079", name: "야돈",     type: "물·에스퍼",  kind: "poke", icon: "assets/icons/slowpoke.jpg" }
};

const ITEMDEX = {
  item_pokeball:     { no: "I-01", name: "몬스터볼",    type: "포획 볼",       kind: "item", icon: "assets/icons/item_pokeball.jpg" },
  item_greatball:    { no: "I-02", name: "슈퍼볼",      type: "포획 볼",       kind: "item", icon: "assets/icons/item_greatball.jpg" },
  item_ultraball:    { no: "I-03", name: "하이퍼볼",    type: "포획 볼",       kind: "item", icon: "assets/icons/item_ultraball.jpg" },
  item_masterball:   { no: "I-04", name: "마스터볼",    type: "전설의 볼",     kind: "item", icon: "assets/icons/item_masterball.jpg" },
  item_pokedex:      { no: "I-05", name: "포켓몬 도감", type: "트레이너 도구", kind: "item", icon: "assets/icons/item_pokedex.jpg" },
  item_ashcap:       { no: "I-06", name: "지우의 모자", type: "트레이너 장비", kind: "item", icon: "assets/icons/item_ashcap.jpg" },
  item_rarecandy:    { no: "I-07", name: "이상한사탕",  type: "레벨업 간식",   kind: "item", icon: "assets/icons/item_rarecandy.jpg" },
  item_potion:       { no: "I-08", name: "상처약",      type: "회복 도구",     kind: "item", icon: "assets/icons/item_potion.jpg" },
  item_thunderstone: { no: "I-09", name: "천둥의돌",    type: "진화의 돌",     kind: "item", icon: "assets/icons/item_thunderstone.jpg" },
  item_oranberry:    { no: "I-10", name: "오랭열매",    type: "포켓몬 열매",   kind: "item", icon: "assets/icons/item_oranberry.jpg" },
  item_thunderbadge: { no: "I-11", name: "번개 배지",   type: "체육관 배지",   kind: "item", icon: "assets/icons/item_thunderbadge.jpg" },
  item_pokeegg:      { no: "I-12", name: "포켓몬 알",   type: "신비한 알",     kind: "item", icon: "assets/icons/item_pokeegg.jpg" }
};

function getEntry(id) {
  return POKEDEX[id] || ITEMDEX[id];
}

const CHAPTERS = [
  { id: 1, title: "🌿 챕터 1 · 입문 모험", desc: "STAGE 1 ~ 10 (★ ~ ★★★)" },
  { id: 2, title: "🌊 챕터 2 · 계절 탐험", desc: "STAGE 11 ~ 20 (★★★ ~ ★★★★)" },
  { id: 3, title: "👑 챕터 3 · 마스터 극한", desc: "STAGE 21 ~ 30 (★★★★ ~ ★★★★★)" }
];

const STAGES = [
    {
        "id":  "stage1",
        "num":  1,
        "chapter":  1,
        "difficulty":  1,
        "diffLabel":  "★☆☆☆☆ 입문",
        "title":  "숲속 비밀 정원",
        "subtitle":  "햇살 정원의 첫 모험",
        "badgeName":  "상록정원 배지",
        "badgeEmoji":  "🌿",
        "badgeColor":  "#10b981",
        "image":  "assets/stages/stage1.jpg",
        "ambient":  "forest",
        "challengeTime":  90,
        "radarSize":  23,
        "targets":  [
                        {
                            "id":  "pikachu",
                            "x":  11.8,
                            "y":  65.2,
                            "w":  8.2,
                            "h":  14.4,
                            "clue":  "왼쪽 해바라기와 피크닉 바구니 뒤를 살펴봐요!"
                        },
                        {
                            "id":  "squirtle",
                            "x":  81.6,
                            "y":  69.2,
                            "w":  6.8,
                            "h":  12,
                            "clue":  "오른쪽 파란 물뿌리개와 양동이 뒤쪽에 숨어 있어요!"
                        },
                        {
                            "id":  "caterpie",
                            "x":  21.2,
                            "y":  14.8,
                            "w":  6.2,
                            "h":  9.4,
                            "clue":  "왼쪽 위 큰 나무의 나뭇가지 위를 올려다봐요!"
                        },
                        {
                            "id":  "lotad",
                            "x":  61.4,
                            "y":  88.6,
                            "w":  8,
                            "h":  10.8,
                            "clue":  "아래쪽 연못의 분홍 연꽃과 연잎들 사이를 찾아봐요!"
                        },
                        {
                            "id":  "snorlax",
                            "x":  87.2,
                            "y":  29.8,
                            "w":  7.6,
                            "h":  11.6,
                            "clue":  "오른쪽 위 돌계단 너머 파란 수풀 뒤에서 낮잠 자고 있어요!"
                        },
                        {
                            "id":  "item_greatball",
                            "x":  31.5,
                            "y":  79,
                            "w":  4.2,
                            "h":  7.6,
                            "clue":  "빨간 체크무늬 피크닉 돗자리 위 찻잔 옆을 살펴봐요!"
                        },
                        {
                            "id":  "item_potion",
                            "x":  83.2,
                            "y":  85.2,
                            "w":  4.2,
                            "h":  7.6,
                            "clue":  "오른쪽 아래 모종삽과 갈퀴 도구 옆 바닥을 봐요!"
                        }
                    ]
    },
    {
        "id":  "stage2",
        "num":  2,
        "chapter":  1,
        "difficulty":  1,
        "diffLabel":  "★☆☆☆☆ 입문",
        "title":  "장난감 가득한 비밀방",
        "subtitle":  "인형과 블록 속 숨바꼭질",
        "badgeName":  "비밀방 배지",
        "badgeEmoji":  "🧸",
        "badgeColor":  "#f59e0b",
        "image":  "assets/stages/stage2.jpg",
        "ambient":  "warm",
        "challengeTime":  90,
        "radarSize":  24,
        "targets":  [
                        {
                            "id":  "eevee",
                            "x":  18,
                            "y":  37.5,
                            "w":  7.2,
                            "h":  11,
                            "clue":  "왼쪽 침대 위 귀여운 곰인형들 사이에 숨어 있어요!"
                        },
                        {
                            "id":  "ditto",
                            "x":  53,
                            "y":  48.2,
                            "w":  6.6,
                            "h":  10.5,
                            "clue":  "가운데 큰 책장 알록달록한 책들 사이를 살펴봐요!"
                        },
                        {
                            "id":  "bulbasaur",
                            "x":  84.8,
                            "y":  46.5,
                            "w":  7.8,
                            "h":  12,
                            "clue":  "오른쪽 햇살 드는 창가 화분들 사이에 있어요!"
                        },
                        {
                            "id":  "charmander",
                            "x":  25.2,
                            "y":  63.2,
                            "w":  7.2,
                            "h":  12,
                            "clue":  "왼쪽 아래 나무 블록 성 뒤쪽에서 얼굴을 내밀고 있어요!"
                        },
                        {
                            "id":  "jigglypuff",
                            "x":  58.2,
                            "y":  74.8,
                            "w":  7.8,
                            "h":  12.5,
                            "clue":  "아래쪽 둥근 장난감 바구니 인형들 사이를 봐요!"
                        },
                        {
                            "id":  "togepi",
                            "x":  87.5,
                            "y":  86.2,
                            "w":  6.4,
                            "h":  10.5,
                            "clue":  "오른쪽 책상의 열려 있는 서랍 안을 들여다봐요!"
                        },
                        {
                            "id":  "item_potion",
                            "x":  62,
                            "y":  91,
                            "w":  4.1,
                            "h":  7.3,
                            "clue":  "장난감 바구니 오른쪽 아래 공 옆 바닥에 있어요!"
                        },
                        {
                            "id":  "item_rarecandy",
                            "x":  22.5,
                            "y":  82.5,
                            "w":  4.1,
                            "h":  7.3,
                            "clue":  "기찻길 안쪽 갈색 나무 다리 옆에 있어요!"
                        }
                    ]
    },
    {
        "id":  "stage3",
        "num":  3,
        "chapter":  1,
        "difficulty":  2,
        "diffLabel":  "★★☆☆☆ 초급",
        "title":  "반짝이는 여름 해변 마을",
        "subtitle":  "파도와 모래성 해변 탐험",
        "badgeName":  "여름해변 배지",
        "badgeEmoji":  "🌊",
        "badgeColor":  "#0ea5e9",
        "image":  "assets/stages/stage3.jpg",
        "ambient":  "water",
        "challengeTime":  95,
        "radarSize":  24,
        "targets":  [
                        {
                            "id":  "psyduck",
                            "x":  14.4,
                            "y":  38.5,
                            "w":  6,
                            "h":  11,
                            "clue":  "왼쪽 위 노란 줄무늬 빙수 가게 옆을 살펴봐요!"
                        },
                        {
                            "id":  "squirtle",
                            "x":  12.2,
                            "y":  76.5,
                            "w":  6.8,
                            "h":  12.2,
                            "clue":  "왼쪽 아래 멋진 모래성 뒤쪽에 숨어 있어요!"
                        },
                        {
                            "id":  "lotad",
                            "x":  58.2,
                            "y":  83.2,
                            "w":  8,
                            "h":  11,
                            "clue":  "아래쪽 바위로 둘러싸인 맑은 물웅덩이 속을 봐요!"
                        },
                        {
                            "id":  "piplup",
                            "x":  70.8,
                            "y":  52,
                            "w":  5.8,
                            "h":  9.6,
                            "clue":  "오른쪽 나무 부두에 묶인 파란 나룻배 위에 있어요!"
                        },
                        {
                            "id":  "slowpoke",
                            "x":  85.6,
                            "y":  29,
                            "w":  6.2,
                            "h":  8.8,
                            "clue":  "오른쪽 위 바위 절벽 분홍 비치타월 위에서 쉬고 있어요!"
                        },
                        {
                            "id":  "item_rarecandy",
                            "x":  11.5,
                            "y":  58,
                            "w":  4,
                            "h":  7,
                            "clue":  "서핑보드 옆 바구니와 나무 데크 사이에 있어요!"
                        },
                        {
                            "id":  "item_pokeball",
                            "x":  58,
                            "y":  41,
                            "w":  4,
                            "h":  7,
                            "clue":  "나무 부두 위쪽 바위 옆 얕은 물가에 있어요!"
                        },
                        {
                            "id":  "item_thunderstone",
                            "x":  32,
                            "y":  29.5,
                            "w":  4,
                            "h":  7,
                            "clue":  "초록 천막 가게 앞 나무 난간 아래에 있어요!"
                        }
                    ]
    },
    {
        "id":  "stage4",
        "num":  4,
        "chapter":  1,
        "difficulty":  2,
        "diffLabel":  "★★☆☆☆ 초급",
        "title":  "달빛 천문대와 밤축제",
        "subtitle":  "등불이 빛나는 여름밤 광장",
        "badgeName":  "밤축제 배지",
        "badgeEmoji":  "🏮",
        "badgeColor":  "#8b5cf6",
        "image":  "assets/stages/stage4.jpg",
        "ambient":  "night",
        "challengeTime":  95,
        "radarSize":  24,
        "targets":  [
                        {
                            "id":  "mewtwo",
                            "x":  13.5,
                            "y":  33.8,
                            "w":  7.6,
                            "h":  17,
                            "clue":  "왼쪽 위 황금 천문대 옆 돌기둥 뒤를 올려다봐요!"
                        },
                        {
                            "id":  "mew",
                            "x":  46.2,
                            "y":  31.8,
                            "w":  6.4,
                            "h":  10,
                            "clue":  "가운데 위 별빛 망원경 주변을 자세히 살펴봐요!"
                        },
                        {
                            "id":  "gengar",
                            "x":  13.8,
                            "y":  78.8,
                            "w":  8,
                            "h":  12.8,
                            "clue":  "왼쪽 아래 가면·바람개비 포장마차 안쪽 그림자를 봐요!"
                        },
                        {
                            "id":  "clefairy",
                            "x":  30.2,
                            "y":  75.2,
                            "w":  6.4,
                            "h":  10.5,
                            "clue":  "왼쪽 아래 돌계단 옆 분홍 꽃덤불 사이에 숨어 있어요!"
                        },
                        {
                            "id":  "meowth",
                            "x":  71.8,
                            "y":  55.8,
                            "w":  6.8,
                            "h":  10,
                            "clue":  "오른쪽 사과사탕 가게 나무 지붕 위를 확인해 봐요!"
                        },
                        {
                            "id":  "snorlax",
                            "x":  88.4,
                            "y":  84.5,
                            "w":  9.5,
                            "h":  17.5,
                            "clue":  "오른쪽 아래 커다란 돌 아치 안쪽 나무통 옆에 있어요!"
                        },
                        {
                            "id":  "item_pokeball",
                            "x":  3.5,
                            "y":  72,
                            "w":  4,
                            "h":  7,
                            "clue":  "맨 왼쪽 보라색 천막 아래 가면들 옆에 있어요!"
                        },
                        {
                            "id":  "item_masterball",
                            "x":  45,
                            "y":  91,
                            "w":  4,
                            "h":  7,
                            "clue":  "가운데 아래 분홍 꽃덤불 한가운데에 숨어 있어요!"
                        },
                        {
                            "id":  "item_thunderbadge",
                            "x":  56,
                            "y":  59.5,
                            "w":  4,
                            "h":  7,
                            "clue":  "뒤쪽 축제 포장마차 지붕 끝에 얹혀 있어요!"
                        }
                    ]
    },
    {
        "id":  "stage5",
        "num":  5,
        "chapter":  1,
        "difficulty":  2,
        "diffLabel":  "★★☆☆☆ 초중급",
        "title":  "상록숲 피크닉 초원",
        "subtitle":  "포켓몬 친구들의 숲속 소풍",
        "badgeName":  "피크닉 배지",
        "badgeEmoji":  "🥪",
        "badgeColor":  "#22c55e",
        "image":  "assets/stages/stage5.jpg",
        "ambient":  "forest",
        "challengeTime":  100,
        "radarSize":  25,
        "targets":  [
                        {
                            "id":  "mewtwo",
                            "x":  11.5,
                            "y":  14,
                            "w":  4.8,
                            "h":  8.5,
                            "clue":  "왼쪽 위 큰 나무 가지 잎사귀 사이에 있어요!"
                        },
                        {
                            "id":  "butterfree",
                            "x":  63.5,
                            "y":  22,
                            "w":  4.3,
                            "h":  7.7,
                            "clue":  "숲속 햇살이 비치는 높은 나뭇가지 사이를 날고 있어요!"
                        },
                        {
                            "id":  "clefairy",
                            "x":  27.5,
                            "y":  84.5,
                            "w":  4.5,
                            "h":  8.1,
                            "clue":  "피크닉 돗자리 왼쪽 들꽃들 사이에 있어요!"
                        },
                        {
                            "id":  "bulbasaur",
                            "x":  72.5,
                            "y":  39.5,
                            "w":  4.3,
                            "h":  7.7,
                            "clue":  "스라크 뒤쪽 꽃덤불 안에 숨어 있어요!"
                        },
                        {
                            "id":  "charmander",
                            "x":  85.5,
                            "y":  42.5,
                            "w":  4.4,
                            "h":  7.9,
                            "clue":  "오른쪽 큰 나무 덩굴 줄기 사이에 숨어 있어요!"
                        },
                        {
                            "id":  "item_rarecandy",
                            "x":  58.5,
                            "y":  84,
                            "w":  4,
                            "h":  7,
                            "clue":  "피크닉 돗자리 오른쪽 찻잔 옆 풀밭에 있어요!"
                        },
                        {
                            "id":  "item_pokedex",
                            "x":  68.2,
                            "y":  86.5,
                            "w":  4,
                            "h":  7,
                            "clue":  "잠만보 앞쪽 잔디밭 풀숲 사이에 있어요!"
                        },
                        {
                            "id":  "item_greatball",
                            "x":  56,
                            "y":  70.5,
                            "w":  4,
                            "h":  7,
                            "clue":  "피크닉 바구니 오른쪽 뒤 풀밭에 있어요!"
                        }
                    ]
    },
    {
        "id":  "stage6",
        "num":  6,
        "chapter":  1,
        "difficulty":  2,
        "diffLabel":  "★★☆☆☆ 초중급",
        "title":  "연꽃 호수 항구 마을",
        "subtitle":  "등대와 폭포가 흐르는 항구",
        "badgeName":  "연꽃호수 배지",
        "badgeEmoji":  "🪷",
        "badgeColor":  "#06b6d4",
        "image":  "assets/stages/stage6.jpg",
        "ambient":  "water",
        "challengeTime":  100,
        "radarSize":  25,
        "targets":  [
                        {
                            "id":  "butterfree",
                            "x":  80.5,
                            "y":  21.5,
                            "w":  4.2,
                            "h":  7.4,
                            "clue":  "오른쪽 위 빨간 등대 옆 구름 사이를 날고 있어요!"
                        },
                        {
                            "id":  "dragonite",
                            "x":  20.5,
                            "y":  24.5,
                            "w":  4.5,
                            "h":  8.1,
                            "clue":  "왼쪽 주황 지붕 마을 집들 위 하늘을 날고 있어요!"
                        },
                        {
                            "id":  "psyduck",
                            "x":  67.5,
                            "y":  75.5,
                            "w":  4.4,
                            "h":  7.9,
                            "clue":  "꼬부기 뒤쪽 백사장 조개껍데기 옆에 있어요!"
                        },
                        {
                            "id":  "ditto",
                            "x":  10.5,
                            "y":  68.5,
                            "w":  4.2,
                            "h":  7.4,
                            "clue":  "맨 왼쪽 부두 옆에 묶인 파란 나룻배 안에 있어요!"
                        },
                        {
                            "id":  "clefairy",
                            "x":  93,
                            "y":  49.5,
                            "w":  4.3,
                            "h":  7.7,
                            "clue":  "맨 오른쪽 마을 가게 파란 차양 아래에 있어요!"
                        },
                        {
                            "id":  "scyther",
                            "x":  69.5,
                            "y":  57.5,
                            "w":  4.2,
                            "h":  7.4,
                            "clue":  "폭포 아래 호수 위 멀리 떠 있는 작은 배에 있어요!"
                        },
                        {
                            "id":  "item_oranberry",
                            "x":  33.5,
                            "y":  45.5,
                            "w":  4,
                            "h":  7,
                            "clue":  "시장 가판대 빨간 줄무늬 지붕 아래에 있어요!"
                        },
                        {
                            "id":  "item_pokedex",
                            "x":  39,
                            "y":  64.5,
                            "w":  4,
                            "h":  7,
                            "clue":  "부두 뒤 초록 나룻배 옆에 숨어 있어요!"
                        },
                        {
                            "id":  "item_pokeball",
                            "x":  28,
                            "y":  52.5,
                            "w":  4,
                            "h":  7,
                            "clue":  "왼쪽 시장 가판대 앞 돌바닥에 놓여 있어요!"
                        }
                    ]
    },
    {
        "id":  "stage7",
        "num":  7,
        "chapter":  1,
        "difficulty":  3,
        "diffLabel":  "★★★☆☆ 중급",
        "title":  "전설의 별빛 천문대",
        "subtitle":  "은하수와 초승달이 뜬 밤",
        "badgeName":  "별빛천문 배지",
        "badgeEmoji":  "🌌",
        "badgeColor":  "#6366f1",
        "image":  "assets/stages/stage7.jpg",
        "ambient":  "night",
        "challengeTime":  100,
        "radarSize":  25,
        "targets":  [
                        {
                            "id":  "beedrill",
                            "x":  54,
                            "y":  18,
                            "w":  4.2,
                            "h":  7.4,
                            "clue":  "은하수 별똥별 아래 밤하늘을 날고 있어요!"
                        },
                        {
                            "id":  "butterfree",
                            "x":  12,
                            "y":  13,
                            "w":  4.2,
                            "h":  7.4,
                            "clue":  "천문대 왼쪽 별똥별 밤하늘을 날고 있어요!"
                        },
                        {
                            "id":  "clefairy",
                            "x":  61.5,
                            "y":  70.5,
                            "w":  4.2,
                            "h":  7.5,
                            "clue":  "축제 간식 포장마차 옆 빨간 의자 근처에 있어요!"
                        },
                        {
                            "id":  "piplup",
                            "x":  28.5,
                            "y":  61,
                            "w":  4.2,
                            "h":  7.4,
                            "clue":  "천문대 돌계단 위쪽 난간에 놓여 있어요!"
                        },
                        {
                            "id":  "togepi",
                            "x":  25,
                            "y":  74,
                            "w":  4.2,
                            "h":  7.4,
                            "clue":  "천문대로 올라가는 달빛 돌계단 중간에 앉아 있어요!"
                        },
                        {
                            "id":  "slowpoke",
                            "x":  66,
                            "y":  88.5,
                            "w":  4.2,
                            "h":  7.5,
                            "clue":  "잠만보 왼쪽 돌바닥 위에 놓여 있어요!"
                        },
                        {
                            "id":  "item_thunderbadge",
                            "x":  31,
                            "y":  84,
                            "w":  4,
                            "h":  7,
                            "clue":  "피카츄 왼쪽 돌난간 위에 놓여 있어요!"
                        },
                        {
                            "id":  "item_pokeegg",
                            "x":  13.5,
                            "y":  65.5,
                            "w":  4,
                            "h":  7,
                            "clue":  "왼쪽 아래 어두운 돌 아치 문 안쪽에 숨어 있어요!"
                        },
                        {
                            "id":  "item_rarecandy",
                            "x":  48.5,
                            "y":  89.5,
                            "w":  4,
                            "h":  7,
                            "clue":  "가운데 아래 돌난간 계단 옆 돌바닥에 있어요!"
                        }
                    ]
    },
    {
        "id":  "stage8",
        "num":  8,
        "chapter":  1,
        "difficulty":  3,
        "diffLabel":  "★★★☆☆ 중급",
        "title":  "봄바람 벚꽃 트리하우스",
        "subtitle":  "분홍 벚꽃빛이 감도는 정원",
        "badgeName":  "벚꽃정원 배지",
        "badgeEmoji":  "🌸",
        "badgeColor":  "#ec4899",
        "image":  "assets/stages/stage8.jpg",
        "ambient":  "warm",
        "challengeTime":  105,
        "radarSize":  26,
        "targets":  [
                        {
                            "id":  "mew",
                            "x":  13.5,
                            "y":  12,
                            "w":  4.5,
                            "h":  8.1,
                            "clue":  "왼쪽 위 나무 울타리 너머 숲 위를 날고 있어요!"
                        },
                        {
                            "id":  "dragonite",
                            "x":  22.5,
                            "y":  14.5,
                            "w":  4.3,
                            "h":  7.7,
                            "clue":  "왼쪽 위 나무 울타리 너머 하늘에 떠 있어요!"
                        },
                        {
                            "id":  "diglett",
                            "x":  72.5,
                            "y":  47,
                            "w":  4.2,
                            "h":  7.4,
                            "clue":  "뒤쪽 나무 울타리 앞 꽃길 위에 놓여 있어요!"
                        },
                        {
                            "id":  "charmander",
                            "x":  33.2,
                            "y":  49,
                            "w":  4.2,
                            "h":  7.4,
                            "clue":  "트리하우스 왼쪽 당근 상자 옆을 확인해 봐요!"
                        },
                        {
                            "id":  "togepi",
                            "x":  66.5,
                            "y":  57.5,
                            "w":  4.2,
                            "h":  7.5,
                            "clue":  "나무 다리 오른쪽 풀길과 돌담 가장자리를 살펴봐요!"
                        },
                        {
                            "id":  "clefairy",
                            "x":  57.5,
                            "y":  54.5,
                            "w":  4.2,
                            "h":  7.4,
                            "clue":  "오두막으로 올라가는 나무 사다리 발밑을 살펴봐요!"
                        },
                        {
                            "id":  "item_rarecandy",
                            "x":  37.2,
                            "y":  25.5,
                            "w":  4,
                            "h":  7,
                            "clue":  "트리하우스 왼쪽 화분 선반 옆에 놓여 있어요!"
                        },
                        {
                            "id":  "item_oranberry",
                            "x":  63.5,
                            "y":  71.5,
                            "w":  4,
                            "h":  7,
                            "clue":  "피크닉 돗자리 위 파란 책 옆에 놓여 있어요!"
                        },
                        {
                            "id":  "item_pokedex",
                            "x":  22.5,
                            "y":  45.5,
                            "w":  4,
                            "h":  7,
                            "clue":  "왼쪽 돌계단 중간 이끼 낀 바위 위에 앉아 있어요!"
                        }
                    ]
    },
    {
        "id":  "stage9",
        "num":  9,
        "chapter":  1,
        "difficulty":  3,
        "diffLabel":  "★★★☆☆ 중급",
        "title":  "오후 햇살 장난감 방",
        "subtitle":  "따스한 노을빛이 비치는 방",
        "badgeName":  "햇살방 배지",
        "badgeEmoji":  "☀️",
        "badgeColor":  "#fb923c",
        "image":  "assets/stages/stage9.jpg",
        "ambient":  "warm",
        "challengeTime":  105,
        "radarSize":  26,
        "targets":  [
                        {
                            "id":  "mewtwo",
                            "x":  31.5,
                            "y":  14,
                            "w":  4.4,
                            "h":  7.9,
                            "clue":  "창문 오른쪽 커튼 위쪽을 날고 있어요!"
                        },
                        {
                            "id":  "butterfree",
                            "x":  14,
                            "y":  16.5,
                            "w":  4.2,
                            "h":  7.4,
                            "clue":  "왼쪽 창문 매달린 화분 옆을 날고 있어요!"
                        },
                        {
                            "id":  "lotad",
                            "x":  95.2,
                            "y":  63,
                            "w":  4.2,
                            "h":  7.4,
                            "clue":  "맨 오른쪽 침대 발치 나무 기둥 옆을 봐요!"
                        },
                        {
                            "id":  "caterpie",
                            "x":  63.5,
                            "y":  43,
                            "w":  4.2,
                            "h":  7.4,
                            "clue":  "가운데 오른쪽 책장 장난감 상자 옆에 있어요!"
                        },
                        {
                            "id":  "snorlax",
                            "x":  70.5,
                            "y":  76.5,
                            "w":  4.2,
                            "h":  7.4,
                            "clue":  "나무 블록 성 안쪽 마당에 숨어 있어요!"
                        },
                        {
                            "id":  "meowth",
                            "x":  46.5,
                            "y":  21,
                            "w":  4.2,
                            "h":  7.5,
                            "clue":  "책장 위쪽 로봇 장난감들과 지구본 옆에 있어요!"
                        },
                        {
                            "id":  "item_pokeball",
                            "x":  53,
                            "y":  92,
                            "w":  4,
                            "h":  7,
                            "clue":  "장난감 바구니 오른쪽 바닥 파란 미니카 옆에 있어요!"
                        },
                        {
                            "id":  "item_pokedex",
                            "x":  72.5,
                            "y":  42.5,
                            "w":  4,
                            "h":  7,
                            "clue":  "침대 위 체크무늬 베개 옆 모서리에 있어요!"
                        },
                        {
                            "id":  "item_potion",
                            "x":  38,
                            "y":  91,
                            "w":  4,
                            "h":  7,
                            "clue":  "장난감 바구니 왼쪽 아래 공 옆 바닥에 있어요!"
                        }
                    ]
    },
    {
        "id":  "stage10",
        "num":  10,
        "chapter":  1,
        "difficulty":  3,
        "diffLabel":  "★★★☆☆ 중급+",
        "title":  "에메랄드 산호 해변",
        "subtitle":  "챕터 1 최종 시험! 에메랄드빛 바다",
        "badgeName":  "산호해변 배지",
        "badgeEmoji":  "🐚",
        "badgeColor":  "#14b8a6",
        "image":  "assets/stages/stage10.jpg",
        "ambient":  "water",
        "challengeTime":  110,
        "radarSize":  26,
        "targets":  [
                        {
                            "id":  "dragonite",
                            "x":  37.5,
                            "y":  19.5,
                            "w":  4.2,
                            "h":  7.4,
                            "clue":  "등대 왼쪽 바다 수평선 위 하늘을 날고 있어요!"
                        },
                        {
                            "id":  "mewtwo",
                            "x":  18,
                            "y":  15.5,
                            "w":  4.2,
                            "h":  7.5,
                            "clue":  "왼쪽 위 바위 절벽 위쪽 하늘을 날고 있어요!"
                        },
                        {
                            "id":  "caterpie",
                            "x":  29,
                            "y":  46,
                            "w":  4.2,
                            "h":  7.4,
                            "clue":  "부두 끝 감긴 밧줄 옆 나무 판자에 있어요!"
                        },
                        {
                            "id":  "jigglypuff",
                            "x":  35.5,
                            "y":  89.5,
                            "w":  4.2,
                            "h":  7.4,
                            "clue":  "연꽃몬 왼쪽 바위 틈 사이에 숨어 있어요!"
                        },
                        {
                            "id":  "meowth",
                            "x":  62,
                            "y":  77.5,
                            "w":  4.2,
                            "h":  7.4,
                            "clue":  "바위 웅덩이 오른쪽 통나무 옆 모래 위에 있어요!"
                        },
                        {
                            "id":  "diglett",
                            "x":  52,
                            "y":  68.5,
                            "w":  4.2,
                            "h":  7.4,
                            "clue":  "모래성 왼쪽 빨간 양동이와 불가사리 옆에 있어요!"
                        },
                        {
                            "id":  "item_ashcap",
                            "x":  70.5,
                            "y":  64.5,
                            "w":  4,
                            "h":  7,
                            "clue":  "빨간 파라솔 아래 돗자리와 모래성 사이를 살펴봐요!"
                        },
                        {
                            "id":  "item_thunderbadge",
                            "x":  44,
                            "y":  54,
                            "w":  4,
                            "h":  7,
                            "clue":  "나무 부두 중간 판자 위에 놓여 있어요!"
                        },
                        {
                            "id":  "item_pokedex",
                            "x":  48,
                            "y":  44.5,
                            "w":  4,
                            "h":  7,
                            "clue":  "부두 오른쪽 얕은 파도 가장자리에 있어요!"
                        },
                        {
                            "id":  "item_ultraball",
                            "x":  16.5,
                            "y":  86.5,
                            "w":  4,
                            "h":  7,
                            "clue":  "왼쪽 아래 튜브와 조개껍데기 사이에 있어요!"
                        }
                    ]
    },
    {
        "id":  "stage11",
        "num":  11,
        "chapter":  2,
        "difficulty":  3,
        "diffLabel":  "★★★☆☆ 중급+",
        "title":  "노을빛 단풍 숲속 오두막",
        "subtitle":  "붉게 물든 가을 숲속 소풍",
        "badgeName":  "단풍숲 배지",
        "badgeEmoji":  "🍁",
        "badgeColor":  "#ea580c",
        "image":  "assets/stages/stage11.jpg",
        "ambient":  "autumn",
        "challengeTime":  110,
        "radarSize":  27,
        "targets":  [
                        {
                            "id":  "butterfree",
                            "x":  36.5,
                            "y":  22,
                            "w":  4.2,
                            "h":  7.5,
                            "clue":  "숲속 햇살이 비치는 높은 나뭇가지 사이를 날고 있어요!"
                        },
                        {
                            "id":  "dragonite",
                            "x":  88.5,
                            "y":  14,
                            "w":  4.2,
                            "h":  7.5,
                            "clue":  "오른쪽 위 큰 나무 가지 잎사귀 사이에 있어요!"
                        },
                        {
                            "id":  "piplup",
                            "x":  41.5,
                            "y":  84,
                            "w":  4.2,
                            "h":  7.4,
                            "clue":  "피크닉 돗자리 왼쪽 찻잔 옆 풀밭에 있어요!"
                        },
                        {
                            "id":  "gengar",
                            "x":  77.5,
                            "y":  92,
                            "w":  4.2,
                            "h":  7.4,
                            "clue":  "오른쪽 아래 민들레와 노란 꽃들 사이에 있어요!"
                        },
                        {
                            "id":  "diglett",
                            "x":  20.5,
                            "y":  88,
                            "w":  4.2,
                            "h":  7.4,
                            "clue":  "잠만보 발 아래 꽃밭 풀숲에 있어요!"
                        },
                        {
                            "id":  "clefairy",
                            "x":  32.5,
                            "y":  67.5,
                            "w":  4.2,
                            "h":  7.4,
                            "clue":  "잠만보 오른쪽 나무 뿌리 위 버섯 옆에 있어요!"
                        },
                        {
                            "id":  "item_pokeegg",
                            "x":  38.5,
                            "y":  77.5,
                            "w":  4,
                            "h":  7,
                            "clue":  "피크닉 돗자리 왼쪽 흙길 가장자리에 있어요!"
                        },
                        {
                            "id":  "item_greatball",
                            "x":  44,
                            "y":  70.5,
                            "w":  4,
                            "h":  7,
                            "clue":  "피크닉 바구니 왼쪽 뒤 풀밭에 있어요!"
                        },
                        {
                            "id":  "item_oranberry",
                            "x":  73.5,
                            "y":  48.5,
                            "w":  4,
                            "h":  7,
                            "clue":  "나무 아치 다리 난간 위쪽을 살펴봐요!"
                        },
                        {
                            "id":  "item_thunderstone",
                            "x":  57.5,
                            "y":  42.5,
                            "w":  4,
                            "h":  7,
                            "clue":  "오두막 앞 계단과 풀밭 사이에 놓여 있어요!"
                        }
                    ]
    },
    {
        "id":  "stage12",
        "num":  12,
        "chapter":  2,
        "difficulty":  3,
        "diffLabel":  "★★★☆☆ 중급+",
        "title":  "비 오는 날의 호수 마을",
        "subtitle":  "촉촉한 빗방울과 안개 호수",
        "badgeName":  "빗방울 배지",
        "badgeEmoji":  "🌧️",
        "badgeColor":  "#3b82f6",
        "image":  "assets/stages/stage12.jpg",
        "ambient":  "water",
        "challengeTime":  110,
        "radarSize":  27,
        "targets":  [
                        {
                            "id":  "mew",
                            "x":  19.5,
                            "y":  21.5,
                            "w":  4.2,
                            "h":  7.5,
                            "clue":  "왼쪽 위 빨간 등대 옆 구름 사이를 날고 있어요!"
                        },
                        {
                            "id":  "butterfree",
                            "x":  79.5,
                            "y":  24.5,
                            "w":  4.2,
                            "h":  7.4,
                            "clue":  "오른쪽 주황 지붕 마을 집들 위 하늘을 날고 있어요!"
                        },
                        {
                            "id":  "bulbasaur",
                            "x":  29,
                            "y":  27,
                            "w":  4.2,
                            "h":  7.4,
                            "clue":  "왼쪽 위 절벽 등대 바로 아래 지붕 옆에 있어요!"
                        },
                        {
                            "id":  "caterpie",
                            "x":  32.5,
                            "y":  75.5,
                            "w":  4.2,
                            "h":  7.4,
                            "clue":  "꼬부기 뒤쪽 백사장 조개껍데기 옆에 있어요!"
                        },
                        {
                            "id":  "gengar",
                            "x":  78.5,
                            "y":  57,
                            "w":  4.2,
                            "h":  7.4,
                            "clue":  "오른쪽 돌바닥 광장 화분 옆에 놓여 있어요!"
                        },
                        {
                            "id":  "psyduck",
                            "x":  15.5,
                            "y":  52,
                            "w":  4.2,
                            "h":  7.5,
                            "clue":  "왼쪽 마을 가게 앞 돌길에 놓여 있어요!"
                        },
                        {
                            "id":  "item_ultraball",
                            "x":  38.5,
                            "y":  87.5,
                            "w":  4,
                            "h":  7,
                            "clue":  "피카츄 발 아래쪽 반짝이는 얕은 물가에 있어요!"
                        },
                        {
                            "id":  "item_ashcap",
                            "x":  94.5,
                            "y":  39.5,
                            "w":  4,
                            "h":  7,
                            "clue":  "맨 오른쪽 주황 천막 과일 가게 위 창가에 있어요!"
                        },
                        {
                            "id":  "item_thunderbadge",
                            "x":  58,
                            "y":  69,
                            "w":  4,
                            "h":  7,
                            "clue":  "나무 부두 중간 감긴 밧줄 옆 판자에 있어요!"
                        },
                        {
                            "id":  "item_pokedex",
                            "x":  87,
                            "y":  48,
                            "w":  4,
                            "h":  7,
                            "clue":  "오른쪽 파란 줄무늬 천막 가게 진열대 앞에 있어요!"
                        }
                    ]
    },
    {
        "id":  "stage13",
        "num":  13,
        "chapter":  2,
        "difficulty":  3,
        "diffLabel":  "★★★☆☆ 중급+",
        "title":  "보랏빛 신비의 밤축제",
        "subtitle":  "에스퍼 빛이 감도는 야시장",
        "badgeName":  "에스퍼축제 배지",
        "badgeEmoji":  "🔮",
        "badgeColor":  "#a855f7",
        "image":  "assets/stages/stage13.jpg",
        "ambient":  "night",
        "challengeTime":  110,
        "radarSize":  27,
        "targets":  [
                        {
                            "id":  "butterfree",
                            "x":  46,
                            "y":  22,
                            "w":  4.2,
                            "h":  7.4,
                            "clue":  "밤하늘 은하수와 등불 줄 위쪽 하늘에 떠 있어요!"
                        },
                        {
                            "id":  "beedrill",
                            "x":  27.5,
                            "y":  19,
                            "w":  4.2,
                            "h":  7.4,
                            "clue":  "밝은 초승달 왼쪽 밤하늘을 날고 있어요!"
                        },
                        {
                            "id":  "psyduck",
                            "x":  96.5,
                            "y":  72,
                            "w":  4.2,
                            "h":  7.4,
                            "clue":  "맨 오른쪽 보라색 천막 아래 가면들 옆에 있어요!"
                        },
                        {
                            "id":  "charmander",
                            "x":  40.5,
                            "y":  52.5,
                            "w":  4.2,
                            "h":  7.4,
                            "clue":  "멀리 축제 광장 사람들과 등불 사이 바닥에 있어요!"
                        },
                        {
                            "id":  "togepi",
                            "x":  70.5,
                            "y":  42,
                            "w":  4.2,
                            "h":  7.4,
                            "clue":  "천문대 위쪽 돌계단 난간 옆에 있어요!"
                        },
                        {
                            "id":  "scyther",
                            "x":  6.5,
                            "y":  31.5,
                            "w":  4.2,
                            "h":  7.4,
                            "clue":  "맨 왼쪽 목조 건물 베란다 난간에 있어요!"
                        },
                        {
                            "id":  "item_ashcap",
                            "x":  59.5,
                            "y":  73.5,
                            "w":  4,
                            "h":  7,
                            "clue":  "돌계단 중간 계단 턱 위에 놓여 있어요!"
                        },
                        {
                            "id":  "item_potion",
                            "x":  34.5,
                            "y":  82,
                            "w":  4,
                            "h":  7,
                            "clue":  "사과사탕 포장마차 앞쪽 나무 상자 옆에 있어요!"
                        },
                        {
                            "id":  "item_masterball",
                            "x":  84,
                            "y":  90.5,
                            "w":  4,
                            "h":  7,
                            "clue":  "가면 가게 앞 열쇠고리 진열대 아래 바닥에 있어요!"
                        },
                        {
                            "id":  "item_thunderstone",
                            "x":  31,
                            "y":  71.5,
                            "w":  4,
                            "h":  7,
                            "clue":  "사과사탕 진열대 위 빨간 사탕 옆에 있어요!"
                        }
                    ]
    },
    {
        "id":  "stage14",
        "num":  14,
        "chapter":  2,
        "difficulty":  4,
        "diffLabel":  "★★★★☆ 중상급",
        "title":  "노을빛 황금 비밀 정원",
        "subtitle":  "황금빛 노을 속 빡빡한 정원",
        "badgeName":  "황금정원 배지",
        "badgeEmoji":  "🍂",
        "badgeColor":  "#d97706",
        "image":  "assets/stages/stage14.jpg",
        "ambient":  "autumn",
        "challengeTime":  110,
        "radarSize":  28,
        "targets":  [
                        {
                            "id":  "mew",
                            "x":  46,
                            "y":  10.5,
                            "w":  4.2,
                            "h":  7.4,
                            "clue":  "트리하우스 지붕 꼭대기 위 하늘을 날고 있어요!"
                        },
                        {
                            "id":  "mewtwo",
                            "x":  77.5,
                            "y":  14.5,
                            "w":  4.2,
                            "h":  7.5,
                            "clue":  "오른쪽 위 나무 울타리 너머 하늘에 떠 있어요!"
                        },
                        {
                            "id":  "piplup",
                            "x":  66.8,
                            "y":  49,
                            "w":  4.2,
                            "h":  7.4,
                            "clue":  "트리하우스 오른쪽 당근 상자 옆을 확인해 봐요!"
                        },
                        {
                            "id":  "ditto",
                            "x":  39.2,
                            "y":  86.2,
                            "w":  4.2,
                            "h":  7.4,
                            "clue":  "피크닉 돗자리 오른쪽 아래 나무 수레 옆에 있어요!"
                        },
                        {
                            "id":  "slowpoke",
                            "x":  8.2,
                            "y":  82.5,
                            "w":  4.2,
                            "h":  7.4,
                            "clue":  "맨 왼쪽 아래 주황빛 꽃밭 풀숲 사이에 있어요!"
                        },
                        {
                            "id":  "jigglypuff",
                            "x":  65.5,
                            "y":  62.5,
                            "w":  4.2,
                            "h":  7.4,
                            "clue":  "연못 오른쪽 갈대숲 뒤쪽 풀밭에 있어요!"
                        },
                        {
                            "id":  "item_ultraball",
                            "x":  19,
                            "y":  56.5,
                            "w":  4,
                            "h":  7,
                            "clue":  "왼쪽 해바라기 뒤쪽 꽃덤불 안에 숨어 있어요!"
                        },
                        {
                            "id":  "item_masterball",
                            "x":  48,
                            "y":  31.5,
                            "w":  4,
                            "h":  7,
                            "clue":  "트리하우스 입구 나무 난간 안쪽에 있어요!"
                        },
                        {
                            "id":  "item_thunderstone",
                            "x":  44,
                            "y":  32.5,
                            "w":  4,
                            "h":  7,
                            "clue":  "트리하우스 난간 위 곰인형 옆 나무 바닥에 있어요!"
                        },
                        {
                            "id":  "item_rarecandy",
                            "x":  50.5,
                            "y":  88.5,
                            "w":  4,
                            "h":  7,
                            "clue":  "연못 앞 분홍 연꽃 옆 수면 가장자리를 봐요!"
                        }
                    ]
    },
    {
        "id":  "stage15",
        "num":  15,
        "chapter":  2,
        "difficulty":  4,
        "diffLabel":  "★★★★☆ 중상급",
        "title":  "새벽 안개 별빛 광장",
        "subtitle":  "동트기 직전 푸른 새벽 천문대",
        "badgeName":  "새벽별 배지",
        "badgeEmoji":  "🌠",
        "badgeColor":  "#0284c7",
        "image":  "assets/stages/stage15.jpg",
        "ambient":  "night",
        "challengeTime":  110,
        "radarSize":  28,
        "targets":  [
                        {
                            "id":  "mew",
                            "x":  33.5,
                            "y":  23.5,
                            "w":  4.2,
                            "h":  7.4,
                            "clue":  "밤하늘 밝은 초승달 바로 오른쪽 은하수 속에 떠 있어요!"
                        },
                        {
                            "id":  "butterfree",
                            "x":  17,
                            "y":  18,
                            "w":  4.2,
                            "h":  7.4,
                            "clue":  "초승달 왼쪽 보라빛 별하늘을 날고 있어요!"
                        },
                        {
                            "id":  "togepi",
                            "x":  51.5,
                            "y":  89.5,
                            "w":  4.2,
                            "h":  7.4,
                            "clue":  "가운데 아래 돌난간 계단 옆 돌바닥에 있어요!"
                        },
                        {
                            "id":  "caterpie",
                            "x":  45.8,
                            "y":  71,
                            "w":  4.2,
                            "h":  7.4,
                            "clue":  "가운데 축제 포장마차 진열대 앞쪽에 있어요!"
                        },
                        {
                            "id":  "piplup",
                            "x":  4,
                            "y":  74,
                            "w":  4.2,
                            "h":  7.4,
                            "clue":  "맨 왼쪽 사과사탕 가게 선반 화분 옆에 있어요!"
                        },
                        {
                            "id":  "clefairy",
                            "x":  81.5,
                            "y":  81.5,
                            "w":  4.2,
                            "h":  7.4,
                            "clue":  "돌계단 오른쪽 아래 반딧불이 풀숲에 있어요!"
                        },
                        {
                            "id":  "item_ashcap",
                            "x":  26,
                            "y":  62.5,
                            "w":  4,
                            "h":  7,
                            "clue":  "왼쪽 돌 아치 안쪽 기둥 아래에 있어요!"
                        },
                        {
                            "id":  "item_pokeball",
                            "x":  90.5,
                            "y":  88,
                            "w":  4,
                            "h":  7,
                            "clue":  "오른쪽 아래 파랗게 빛나는 밤꽃들 사이에 있어요!"
                        },
                        {
                            "id":  "item_potion",
                            "x":  88.5,
                            "y":  34.5,
                            "w":  4,
                            "h":  7,
                            "clue":  "천문대 맨 오른쪽 황금 별자리 기구 옆에 있어요!"
                        },
                        {
                            "id":  "item_masterball",
                            "x":  12,
                            "y":  49,
                            "w":  4,
                            "h":  7,
                            "clue":  "왼쪽 큰 돌 아치 옆 어두운 나무숲 가장자리에 있어요!"
                        }
                    ]
    },
    {
        "id":  "stage16",
        "num":  16,
        "chapter":  2,
        "difficulty":  4,
        "diffLabel":  "★★★★☆ 중상급",
        "title":  "핑크 선셋 바닷가",
        "subtitle":  "로맨틱한 핑크 노을 해변",
        "badgeName":  "핑크선셋 배지",
        "badgeEmoji":  "🌺",
        "badgeColor":  "#f43f5e",
        "image":  "assets/stages/stage16.jpg",
        "ambient":  "sunset",
        "challengeTime":  115,
        "radarSize":  28,
        "targets":  [
                        {
                            "id":  "beedrill",
                            "x":  22,
                            "y":  14.5,
                            "w":  4.2,
                            "h":  7.4,
                            "clue":  "왼쪽 위 야자수 잎사귀 사이 하늘을 날고 있어요!"
                        },
                        {
                            "id":  "mewtwo",
                            "x":  82,
                            "y":  15.5,
                            "w":  4.2,
                            "h":  7.4,
                            "clue":  "오른쪽 위 바위 절벽 위쪽 하늘을 날고 있어요!"
                        },
                        {
                            "id":  "snorlax",
                            "x":  7,
                            "y":  46,
                            "w":  4.2,
                            "h":  7.4,
                            "clue":  "맨 왼쪽 과일 가게 바구니 옆 데크에 놓여 있어요!"
                        },
                        {
                            "id":  "eevee",
                            "x":  32,
                            "y":  29.5,
                            "w":  4.2,
                            "h":  7.4,
                            "clue":  "초록 천막 가게 앞 나무 난간 아래에 있어요!"
                        },
                        {
                            "id":  "charmander",
                            "x":  48,
                            "y":  68.5,
                            "w":  4.2,
                            "h":  7.4,
                            "clue":  "모래성 오른쪽 빨간 양동이와 불가사리 옆에 있어요!"
                        },
                        {
                            "id":  "caterpie",
                            "x":  92,
                            "y":  34.5,
                            "w":  4.2,
                            "h":  7.4,
                            "clue":  "오른쪽 절벽 위 분홍 수건 옆 바위에 있어요!"
                        },
                        {
                            "id":  "togepi",
                            "x":  4.5,
                            "y":  72.5,
                            "w":  4.2,
                            "h":  7.4,
                            "clue":  "맨 왼쪽 아래 나무 상자 위에 얹혀 있어요!"
                        },
                        {
                            "id":  "item_rarecandy",
                            "x":  22.5,
                            "y":  35.5,
                            "w":  4,
                            "h":  7,
                            "clue":  "노란 줄무늬 빙수 가게 카운터 앞 나무 데크에 있어요!"
                        },
                        {
                            "id":  "item_pokeball",
                            "x":  11.5,
                            "y":  58,
                            "w":  4,
                            "h":  7,
                            "clue":  "서핑보드 옆 바구니와 나무 데크 사이에 있어요!"
                        },
                        {
                            "id":  "item_ashcap",
                            "x":  45.5,
                            "y":  86.5,
                            "w":  4,
                            "h":  7,
                            "clue":  "바위 웅덩이 왼쪽 해초 옆 돌 위에 있어요!"
                        },
                        {
                            "id":  "item_thunderbadge",
                            "x":  76,
                            "y":  57.5,
                            "w":  4,
                            "h":  7,
                            "clue":  "파란 나룻배 앞쪽 물결 가장자리에 있어요!"
                        }
                    ]
    },
    {
        "id":  "stage17",
        "num":  17,
        "chapter":  2,
        "difficulty":  4,
        "diffLabel":  "★★★★☆ 고급",
        "title":  "비 오는 오후의 비밀방",
        "subtitle":  "차분한 빗소리 속 장난감 탐험",
        "badgeName":  "아지트 배지",
        "badgeEmoji":  "☔",
        "badgeColor":  "#6366f1",
        "image":  "assets/stages/stage17.jpg",
        "ambient":  "water",
        "challengeTime":  115,
        "radarSize":  29,
        "targets":  [
                        {
                            "id":  "mew",
                            "x":  68.5,
                            "y":  14,
                            "w":  4.2,
                            "h":  7.4,
                            "clue":  "창문 왼쪽 커튼 위쪽을 날고 있어요!"
                        },
                        {
                            "id":  "dragonite",
                            "x":  77.5,
                            "y":  19.5,
                            "w":  4.2,
                            "h":  7.4,
                            "clue":  "오른쪽 창문 유리 너머 바깥쪽을 날고 있어요!"
                        },
                        {
                            "id":  "lotad",
                            "x":  48,
                            "y":  12.5,
                            "w":  4.2,
                            "h":  7.4,
                            "clue":  "오른쪽 책장 맨 위 책들 사이 별 장식 옆에 있어요!"
                        },
                        {
                            "id":  "psyduck",
                            "x":  36.5,
                            "y":  43,
                            "w":  4.2,
                            "h":  7.4,
                            "clue":  "가운데 왼쪽 책장 장난감 상자 옆에 있어요!"
                        },
                        {
                            "id":  "piplup",
                            "x":  56,
                            "y":  61.5,
                            "w":  4.2,
                            "h":  7.4,
                            "clue":  "책장 맨 아래 공 바구니 위쪽 선반에 있어요!"
                        },
                        {
                            "id":  "scyther",
                            "x":  96.5,
                            "y":  89,
                            "w":  4.2,
                            "h":  7.4,
                            "clue":  "맨 오른쪽 아래 가방과 책들 사이에 숨어 있어요!"
                        },
                        {
                            "id":  "snorlax",
                            "x":  4.8,
                            "y":  63,
                            "w":  4.2,
                            "h":  7.4,
                            "clue":  "맨 왼쪽 침대 발치 나무 기둥 옆을 봐요!"
                        },
                        {
                            "id":  "item_thunderstone",
                            "x":  16,
                            "y":  91,
                            "w":  4,
                            "h":  7,
                            "clue":  "왼쪽 아래 기찻길 커브 안쪽 러그 위에 있어요!"
                        },
                        {
                            "id":  "item_pokeball",
                            "x":  27.5,
                            "y":  42.5,
                            "w":  4,
                            "h":  7,
                            "clue":  "침대 위 체크무늬 베개 옆 모서리에 있어요!"
                        },
                        {
                            "id":  "item_oranberry",
                            "x":  8,
                            "y":  37,
                            "w":  4,
                            "h":  7,
                            "clue":  "침대 왼쪽 작은 서랍장 위를 살펴봐요!"
                        },
                        {
                            "id":  "item_ultraball",
                            "x":  40.8,
                            "y":  14.5,
                            "w":  4,
                            "h":  7,
                            "clue":  "가운데 책장 맨 위 선반 책들 사이에 꽂혀 있어요!"
                        }
                    ]
    },
    {
        "id":  "stage18",
        "num":  18,
        "chapter":  2,
        "difficulty":  4,
        "diffLabel":  "★★★★☆ 고급",
        "title":  "안개 낀 에메랄드 숲",
        "subtitle":  "신비로운 깊은 숲속 숨바꼭질",
        "badgeName":  "에메랄드 배지",
        "badgeEmoji":  "🌲",
        "badgeColor":  "#059669",
        "image":  "assets/stages/stage18.jpg",
        "ambient":  "forest",
        "challengeTime":  115,
        "radarSize":  29,
        "targets":  [
                        {
                            "id":  "dragonite",
                            "x":  19.5,
                            "y":  22.5,
                            "w":  4.2,
                            "h":  7.4,
                            "clue":  "빨간 지붕 오두막 왼쪽 나뭇가지 사이를 날고 있어요!"
                        },
                        {
                            "id":  "mewtwo",
                            "x":  63.5,
                            "y":  22,
                            "w":  4.2,
                            "h":  7.4,
                            "clue":  "숲속 햇살이 비치는 높은 나뭇가지 사이를 날고 있어요!"
                        },
                        {
                            "id":  "psyduck",
                            "x":  47.5,
                            "y":  60.5,
                            "w":  4.2,
                            "h":  7.4,
                            "clue":  "가운데 나무 이정표 기둥 바로 아래 풀숲에 있어요!"
                        },
                        {
                            "id":  "bulbasaur",
                            "x":  85.5,
                            "y":  42.5,
                            "w":  4.2,
                            "h":  7.4,
                            "clue":  "오른쪽 큰 나무 덩굴 줄기 사이에 숨어 있어요!"
                        },
                        {
                            "id":  "squirtle",
                            "x":  34.5,
                            "y":  52.5,
                            "w":  4.2,
                            "h":  7.4,
                            "clue":  "나무 다리 오른쪽 끝 흙길에 있어요!"
                        },
                        {
                            "id":  "diglett",
                            "x":  22.5,
                            "y":  92,
                            "w":  4.2,
                            "h":  7.4,
                            "clue":  "왼쪽 아래 민들레와 노란 꽃들 사이에 있어요!"
                        },
                        {
                            "id":  "gengar",
                            "x":  28.5,
                            "y":  38,
                            "w":  4.2,
                            "h":  7.4,
                            "clue":  "통나무 오두막 왼쪽 창문 아래 나무 벽에 있어요!"
                        },
                        {
                            "id":  "item_ultraball",
                            "x":  76,
                            "y":  44.5,
                            "w":  4,
                            "h":  7,
                            "clue":  "스라크 뒤쪽 이끼 낀 바위 위 수풀 사이에 있어요!"
                        },
                        {
                            "id":  "item_thunderbadge",
                            "x":  8,
                            "y":  37,
                            "w":  4,
                            "h":  7,
                            "clue":  "왼쪽 큰 나무 기둥 이끼 사이에 숨어 있어요!"
                        },
                        {
                            "id":  "item_pokedex",
                            "x":  32.8,
                            "y":  33.5,
                            "w":  4,
                            "h":  7,
                            "clue":  "숲속 통나무 오두막 앞 나무 베란다에 놓여 있어요!"
                        },
                        {
                            "id":  "item_pokeegg",
                            "x":  68.2,
                            "y":  86.5,
                            "w":  4,
                            "h":  7,
                            "clue":  "잠만보 앞쪽 잔디밭 풀숲 사이에 있어요!"
                        }
                    ]
    },
    {
        "id":  "stage19",
        "num":  19,
        "chapter":  2,
        "difficulty":  4,
        "diffLabel":  "★★★★☆ 고급",
        "title":  "황금 석양 등대 항구",
        "subtitle":  "붉은 노을이 내려앉은 부두",
        "badgeName":  "등대석양 배지",
        "badgeEmoji":  "🌅",
        "badgeColor":  "#f97316",
        "image":  "assets/stages/stage19.jpg",
        "ambient":  "sunset",
        "challengeTime":  115,
        "radarSize":  29,
        "targets":  [
                        {
                            "id":  "mewtwo",
                            "x":  61.5,
                            "y":  16.5,
                            "w":  4.2,
                            "h":  7.4,
                            "clue":  "등대 왼쪽 파란 하늘을 날고 있어요!"
                        },
                        {
                            "id":  "dragonite",
                            "x":  80.5,
                            "y":  21.5,
                            "w":  4.2,
                            "h":  7.4,
                            "clue":  "오른쪽 위 빨간 등대 옆 구름 사이를 날고 있어요!"
                        },
                        {
                            "id":  "snorlax",
                            "x":  39,
                            "y":  64.5,
                            "w":  4.2,
                            "h":  7.4,
                            "clue":  "부두 뒤 초록 나룻배 옆에 숨어 있어요!"
                        },
                        {
                            "id":  "psyduck",
                            "x":  69.5,
                            "y":  57.5,
                            "w":  4.2,
                            "h":  7.4,
                            "clue":  "폭포 아래 호수 위 멀리 떠 있는 작은 배에 있어요!"
                        },
                        {
                            "id":  "meowth",
                            "x":  42,
                            "y":  69,
                            "w":  4.2,
                            "h":  7.4,
                            "clue":  "나무 부두 중간 감긴 밧줄 옆 판자에 있어요!"
                        },
                        {
                            "id":  "scyther",
                            "x":  71,
                            "y":  27,
                            "w":  4.2,
                            "h":  7.4,
                            "clue":  "오른쪽 위 절벽 등대 바로 아래 지붕 옆에 있어요!"
                        },
                        {
                            "id":  "ditto",
                            "x":  84.5,
                            "y":  52,
                            "w":  4.2,
                            "h":  7.4,
                            "clue":  "오른쪽 마을 가게 앞 돌길에 놓여 있어요!"
                        },
                        {
                            "id":  "item_ultraball",
                            "x":  79.5,
                            "y":  60.5,
                            "w":  4,
                            "h":  7,
                            "clue":  "오른쪽 선착장 파란 나룻배 안에 있어요!"
                        },
                        {
                            "id":  "item_thunderbadge",
                            "x":  24.5,
                            "y":  44.5,
                            "w":  4,
                            "h":  7,
                            "clue":  "왼쪽 언덕 위 오두막 계단 옆에 있어요!"
                        },
                        {
                            "id":  "item_masterball",
                            "x":  88,
                            "y":  74,
                            "w":  4,
                            "h":  7,
                            "clue":  "오른쪽 파라솔 아래 비치타월 옆 모래에 있어요!"
                        },
                        {
                            "id":  "item_pokeball",
                            "x":  93,
                            "y":  49.5,
                            "w":  4,
                            "h":  7,
                            "clue":  "맨 오른쪽 마을 가게 파란 차양 아래에 있어요!"
                        }
                    ]
    },
    {
        "id":  "stage20",
        "num":  20,
        "chapter":  2,
        "difficulty":  4,
        "diffLabel":  "★★★★☆ 고급+",
        "title":  "불꽃놀이 여름 대축제",
        "subtitle":  "챕터 2 결승! 화려한 불빛 광장",
        "badgeName":  "불꽃축제 배지",
        "badgeEmoji":  "🎆",
        "badgeColor":  "#e11d48",
        "image":  "assets/stages/stage20.jpg",
        "ambient":  "night",
        "challengeTime":  120,
        "radarSize":  30,
        "targets":  [
                        {
                            "id":  "butterfree",
                            "x":  35,
                            "y":  14,
                            "w":  4.2,
                            "h":  7.4,
                            "clue":  "황금 천문대 망원경 옆 별빛 하늘에 떠 있어요!"
                        },
                        {
                            "id":  "beedrill",
                            "x":  81.5,
                            "y":  14,
                            "w":  4.2,
                            "h":  7.4,
                            "clue":  "오른쪽 건물 지붕 위 밤하늘을 날고 있어요!"
                        },
                        {
                            "id":  "ditto",
                            "x":  57.5,
                            "y":  87.5,
                            "w":  4.2,
                            "h":  7.4,
                            "clue":  "가운데 아래 축제 광장 돌바닥과 꽃덤불 사이에 있어요!"
                        },
                        {
                            "id":  "diglett",
                            "x":  51,
                            "y":  79,
                            "w":  4.2,
                            "h":  7.4,
                            "clue":  "축제 광장 돌길 꽃덤불 가장자리에 있어요!"
                        },
                        {
                            "id":  "slowpoke",
                            "x":  16,
                            "y":  90.5,
                            "w":  4.2,
                            "h":  7.4,
                            "clue":  "가면 가게 앞 열쇠고리 진열대 아래 바닥에 있어요!"
                        },
                        {
                            "id":  "caterpie",
                            "x":  35.5,
                            "y":  36,
                            "w":  4.2,
                            "h":  7.4,
                            "clue":  "천문대 테라스 돌난간 옆에 앉아 있어요!"
                        },
                        {
                            "id":  "bulbasaur",
                            "x":  3.5,
                            "y":  72,
                            "w":  4.2,
                            "h":  7.4,
                            "clue":  "맨 왼쪽 보라색 천막 아래 가면들 옆에 있어요!"
                        },
                        {
                            "id":  "item_oranberry",
                            "x":  59.5,
                            "y":  52.5,
                            "w":  4,
                            "h":  7,
                            "clue":  "멀리 축제 광장 사람들과 등불 사이 바닥에 있어요!"
                        },
                        {
                            "id":  "item_ashcap",
                            "x":  85.5,
                            "y":  35,
                            "w":  4,
                            "h":  7,
                            "clue":  "오른쪽 위 밤축제 목조 건물 난간 위에 있어요!"
                        },
                        {
                            "id":  "item_greatball",
                            "x":  77.5,
                            "y":  89.5,
                            "w":  4,
                            "h":  7,
                            "clue":  "오른쪽 나무통과 나무 상자 사이 바닥에 있어요!"
                        },
                        {
                            "id":  "item_pokedex",
                            "x":  47.5,
                            "y":  64.5,
                            "w":  4,
                            "h":  7,
                            "clue":  "가운데 줄무늬 포장마차 앞 돌바닥에 있어요!"
                        }
                    ]
    },
    {
        "id":  "stage21",
        "num":  21,
        "chapter":  3,
        "difficulty":  4,
        "diffLabel":  "★★★★☆ 고급+",
        "title":  "한밤중 비밀방 고스트 소동",
        "subtitle":  "달빛이 비치는 자정의 장난감 방",
        "badgeName":  "미드나잇 배지",
        "badgeEmoji":  "🌙",
        "badgeColor":  "#7c3aed",
        "image":  "assets/stages/stage21.jpg",
        "ambient":  "night",
        "challengeTime":  115,
        "radarSize":  30,
        "targets":  [
                        {
                            "id":  "butterfree",
                            "x":  86,
                            "y":  16.5,
                            "w":  4.2,
                            "h":  7.4,
                            "clue":  "오른쪽 창문 매달린 화분 옆을 날고 있어요!"
                        },
                        {
                            "id":  "mewtwo",
                            "x":  68.5,
                            "y":  14,
                            "w":  4.2,
                            "h":  7.4,
                            "clue":  "창문 왼쪽 커튼 위쪽을 날고 있어요!"
                        },
                        {
                            "id":  "clefairy",
                            "x":  62,
                            "y":  91,
                            "w":  4.2,
                            "h":  7.4,
                            "clue":  "장난감 바구니 오른쪽 아래 공 옆 바닥에 있어요!"
                        },
                        {
                            "id":  "snorlax",
                            "x":  41,
                            "y":  56.5,
                            "w":  4.2,
                            "h":  7.4,
                            "clue":  "책장 아래쪽 분홍 수납 상자 옆에 있어요!"
                        },
                        {
                            "id":  "piplup",
                            "x":  11.5,
                            "y":  52,
                            "w":  4.2,
                            "h":  7.4,
                            "clue":  "왼쪽 침대 알록달록한 조각 이불 위에 앉아 있어요!"
                        },
                        {
                            "id":  "meowth",
                            "x":  93.5,
                            "y":  64,
                            "w":  4.2,
                            "h":  7.4,
                            "clue":  "맨 오른쪽 책상 위 연필꽂이와 스탠드 사이에 있어요!"
                        },
                        {
                            "id":  "squirtle",
                            "x":  74.5,
                            "y":  84,
                            "w":  4.2,
                            "h":  7.4,
                            "clue":  "나무 의자 방석 위를 자세히 살펴봐요!"
                        },
                        {
                            "id":  "item_thunderstone",
                            "x":  8,
                            "y":  37,
                            "w":  4,
                            "h":  7,
                            "clue":  "침대 왼쪽 작은 서랍장 위를 살펴봐요!"
                        },
                        {
                            "id":  "item_potion",
                            "x":  13.5,
                            "y":  84.5,
                            "w":  4,
                            "h":  7,
                            "clue":  "왼쪽 아래 나무 기찻길 옆 바닥에 놓여 있어요!"
                        },
                        {
                            "id":  "item_masterball",
                            "x":  75.5,
                            "y":  44.5,
                            "w":  4,
                            "h":  7,
                            "clue":  "창가 갈색 화분들 사이 창틀 위에 숨어 있어요!"
                        },
                        {
                            "id":  "item_rarecandy",
                            "x":  43,
                            "y":  84.5,
                            "w":  4,
                            "h":  7,
                            "clue":  "바닥 나무 기찻길 다리 오른쪽 끝부분에 있어요!"
                        }
                    ]
    },
    {
        "id":  "stage22",
        "num":  22,
        "chapter":  3,
        "difficulty":  4,
        "diffLabel":  "★★★★☆ 고급+",
        "title":  "겨울 눈꽃 트리하우스",
        "subtitle":  "서늘한 겨울빛이 내린 비밀 정원",
        "badgeName":  "눈꽃정원 배지",
        "badgeEmoji":  "❄️",
        "badgeColor":  "#38bdf8",
        "image":  "assets/stages/stage22.jpg",
        "ambient":  "water",
        "challengeTime":  115,
        "radarSize":  30,
        "targets":  [
                        {
                            "id":  "mew",
                            "x":  13.5,
                            "y":  12,
                            "w":  4.2,
                            "h":  7.4,
                            "clue":  "왼쪽 위 나무 울타리 너머 숲 위를 날고 있어요!"
                        },
                        {
                            "id":  "beedrill",
                            "x":  54,
                            "y":  10.5,
                            "w":  4.2,
                            "h":  7.4,
                            "clue":  "트리하우스 지붕 꼭대기 위 하늘을 날고 있어요!"
                        },
                        {
                            "id":  "bulbasaur",
                            "x":  16.8,
                            "y":  85.2,
                            "w":  4.2,
                            "h":  7.4,
                            "clue":  "왼쪽 아래 모종삽과 갈퀴 도구 옆 바닥을 봐요!"
                        },
                        {
                            "id":  "charmander",
                            "x":  45.8,
                            "y":  57.2,
                            "w":  4.2,
                            "h":  7.4,
                            "clue":  "장난감 기차와 쌓인 책들 바로 옆 바닥을 봐요!"
                        },
                        {
                            "id":  "slowpoke",
                            "x":  25.5,
                            "y":  89.5,
                            "w":  4.2,
                            "h":  7.4,
                            "clue":  "연못 왼쪽 아래 돌테두리 옆 풀숲을 봐요!"
                        },
                        {
                            "id":  "gengar",
                            "x":  8.5,
                            "y":  58.5,
                            "w":  4.2,
                            "h":  7.4,
                            "clue":  "맨 왼쪽 정원용 손수레 안에 쏙 들어가 있어요!"
                        },
                        {
                            "id":  "jigglypuff",
                            "x":  22.5,
                            "y":  45.5,
                            "w":  4.2,
                            "h":  7.4,
                            "clue":  "왼쪽 돌계단 중간 이끼 낀 바위 위에 앉아 있어요!"
                        },
                        {
                            "id":  "item_rarecandy",
                            "x":  60.8,
                            "y":  86.2,
                            "w":  4,
                            "h":  7,
                            "clue":  "피크닉 돗자리 왼쪽 아래 나무 수레 옆에 있어요!"
                        },
                        {
                            "id":  "item_potion",
                            "x":  56,
                            "y":  32.5,
                            "w":  4,
                            "h":  7,
                            "clue":  "트리하우스 난간 위 곰인형 옆 나무 바닥에 있어요!"
                        },
                        {
                            "id":  "item_oranberry",
                            "x":  34.5,
                            "y":  62.5,
                            "w":  4,
                            "h":  7,
                            "clue":  "연못 왼쪽 갈대숲 뒤쪽 풀밭에 있어요!"
                        },
                        {
                            "id":  "item_ashcap",
                            "x":  81,
                            "y":  56.5,
                            "w":  4,
                            "h":  7,
                            "clue":  "오른쪽 해바라기 뒤쪽 꽃덤불 안에 숨어 있어요!"
                        }
                    ]
    },
    {
        "id":  "stage23",
        "num":  23,
        "chapter":  3,
        "difficulty":  5,
        "diffLabel":  "★★★★★ 최상급",
        "title":  "달빛 숲속 야간 소풍",
        "subtitle":  "어둠 속 반딧불이와 포켓몬 군단",
        "badgeName":  "달빛숲 배지",
        "badgeEmoji":  "🦉",
        "badgeColor":  "#4f46e5",
        "image":  "assets/stages/stage23.jpg",
        "ambient":  "night",
        "challengeTime":  120,
        "radarSize":  31,
        "targets":  [
                        {
                            "id":  "dragonite",
                            "x":  36.5,
                            "y":  22,
                            "w":  4.2,
                            "h":  7.4,
                            "clue":  "숲속 햇살이 비치는 높은 나뭇가지 사이를 날고 있어요!"
                        },
                        {
                            "id":  "butterfree",
                            "x":  88.5,
                            "y":  14,
                            "w":  4.2,
                            "h":  7.4,
                            "clue":  "오른쪽 위 큰 나무 가지 잎사귀 사이에 있어요!"
                        },
                        {
                            "id":  "togepi",
                            "x":  24,
                            "y":  44.5,
                            "w":  4.2,
                            "h":  7.4,
                            "clue":  "스라크 뒤쪽 이끼 낀 바위 위 수풀 사이에 있어요!"
                        },
                        {
                            "id":  "diglett",
                            "x":  50.5,
                            "y":  48,
                            "w":  4.2,
                            "h":  7.4,
                            "clue":  "이정표 위쪽 들꽃 수풀 사이에 있어요!"
                        },
                        {
                            "id":  "eevee",
                            "x":  59,
                            "y":  88.5,
                            "w":  4.2,
                            "h":  7.4,
                            "clue":  "피크닉 돗자리 앞쪽 풀밭에 놓여 있어요!"
                        },
                        {
                            "id":  "gengar",
                            "x":  38.5,
                            "y":  77.5,
                            "w":  4.2,
                            "h":  7.4,
                            "clue":  "피크닉 돗자리 왼쪽 흙길 가장자리에 있어요!"
                        },
                        {
                            "id":  "jigglypuff",
                            "x":  53.5,
                            "y":  76.5,
                            "w":  4.2,
                            "h":  7.4,
                            "clue":  "체크무늬 피크닉 돗자리 간식 접시 옆에 있어요!"
                        },
                        {
                            "id":  "item_potion",
                            "x":  32.5,
                            "y":  67.5,
                            "w":  4,
                            "h":  7,
                            "clue":  "잠만보 오른쪽 나무 뿌리 위 버섯 옆에 있어요!"
                        },
                        {
                            "id":  "item_ashcap",
                            "x":  92.8,
                            "y":  52,
                            "w":  4,
                            "h":  7,
                            "clue":  "맨 오른쪽 흙길과 풀숲 가장자리를 살펴봐요!"
                        },
                        {
                            "id":  "item_thunderstone",
                            "x":  71.5,
                            "y":  38,
                            "w":  4,
                            "h":  7,
                            "clue":  "통나무 오두막 오른쪽 창문 아래 나무 벽에 있어요!"
                        },
                        {
                            "id":  "item_rarecandy",
                            "x":  84,
                            "y":  62.5,
                            "w":  4,
                            "h":  7,
                            "clue":  "시냇물 오른쪽 돌과 풀숲 가장자리에 있어요!"
                        },
                        {
                            "id":  "item_greatball",
                            "x":  8.5,
                            "y":  88.5,
                            "w":  4,
                            "h":  7,
                            "clue":  "왼쪽 아래 빨간 버섯들 사이에 숨어 있어요!"
                        }
                    ]
    },
    {
        "id":  "stage24",
        "num":  24,
        "chapter":  3,
        "difficulty":  5,
        "diffLabel":  "★★★★★ 최상급",
        "title":  "심해 블루 미드나잇 항구",
        "subtitle":  "깊은 푸른밤 등대 마을 탐색",
        "badgeName":  "심해항구 배지",
        "badgeEmoji":  "⚓",
        "badgeColor":  "#1d4ed8",
        "image":  "assets/stages/stage24.jpg",
        "ambient":  "night",
        "challengeTime":  120,
        "radarSize":  31,
        "targets":  [
                        {
                            "id":  "mew",
                            "x":  19.5,
                            "y":  21.5,
                            "w":  4.2,
                            "h":  7.4,
                            "clue":  "왼쪽 위 빨간 등대 옆 구름 사이를 날고 있어요!"
                        },
                        {
                            "id":  "butterfree",
                            "x":  79.5,
                            "y":  24.5,
                            "w":  4.2,
                            "h":  7.4,
                            "clue":  "오른쪽 주황 지붕 마을 집들 위 하늘을 날고 있어요!"
                        },
                        {
                            "id":  "meowth",
                            "x":  58,
                            "y":  69,
                            "w":  4.2,
                            "h":  7.4,
                            "clue":  "나무 부두 중간 감긴 밧줄 옆 판자에 있어요!"
                        },
                        {
                            "id":  "jigglypuff",
                            "x":  86,
                            "y":  91.5,
                            "w":  4.2,
                            "h":  7.4,
                            "clue":  "오른쪽 아래 분홍 연꽃 옆 커다란 연잎 위에 있어요!"
                        },
                        {
                            "id":  "snorlax",
                            "x":  30.5,
                            "y":  57.5,
                            "w":  4.2,
                            "h":  7.4,
                            "clue":  "폭포 아래 호수 위 멀리 떠 있는 작은 배에 있어요!"
                        },
                        {
                            "id":  "diglett",
                            "x":  11.5,
                            "y":  86.5,
                            "w":  4.2,
                            "h":  7.4,
                            "clue":  "왼쪽 아래 모래사장 불가사리 옆에 있어요!"
                        },
                        {
                            "id":  "eevee",
                            "x":  47,
                            "y":  86.5,
                            "w":  4.2,
                            "h":  7.4,
                            "clue":  "부두 기둥 아래 반짝이는 물결 위에 있어요!"
                        },
                        {
                            "id":  "item_rarecandy",
                            "x":  20.5,
                            "y":  60.5,
                            "w":  4,
                            "h":  7,
                            "clue":  "왼쪽 선착장 파란 나룻배 안에 있어요!"
                        },
                        {
                            "id":  "item_pokedex",
                            "x":  78.5,
                            "y":  57,
                            "w":  4,
                            "h":  7,
                            "clue":  "오른쪽 돌바닥 광장 화분 옆에 놓여 있어요!"
                        },
                        {
                            "id":  "item_ashcap",
                            "x":  12,
                            "y":  74,
                            "w":  4,
                            "h":  7,
                            "clue":  "왼쪽 파라솔 아래 비치타월 옆 모래에 있어요!"
                        },
                        {
                            "id":  "item_greatball",
                            "x":  94.5,
                            "y":  39.5,
                            "w":  4,
                            "h":  7,
                            "clue":  "맨 오른쪽 주황 천막 과일 가게 위 창가에 있어요!"
                        },
                        {
                            "id":  "item_oranberry",
                            "x":  52,
                            "y":  57,
                            "w":  4,
                            "h":  7,
                            "clue":  "멀리 호수 가운데 떠 있는 작은 배에 있어요!"
                        }
                    ]
    },
    {
        "id":  "stage25",
        "num":  25,
        "chapter":  3,
        "difficulty":  5,
        "diffLabel":  "★★★★★ 최상급",
        "title":  "붉은 화산 노을 해변",
        "subtitle":  "강렬한 화산 노을 속 초고밀도!",
        "badgeName":  "화산노을 배지",
        "badgeEmoji":  "🌋",
        "badgeColor":  "#dc2626",
        "image":  "assets/stages/stage25.jpg",
        "ambient":  "sunset",
        "challengeTime":  120,
        "radarSize":  31,
        "targets":  [
                        {
                            "id":  "beedrill",
                            "x":  78,
                            "y":  14.5,
                            "w":  4.2,
                            "h":  7.4,
                            "clue":  "오른쪽 위 야자수 잎사귀 사이 하늘을 날고 있어요!"
                        },
                        {
                            "id":  "mewtwo",
                            "x":  56.5,
                            "y":  13.5,
                            "w":  4.2,
                            "h":  7.4,
                            "clue":  "가운데 위 뭉게구름 사이 하늘을 날고 있어요!"
                        },
                        {
                            "id":  "jigglypuff",
                            "x":  54.5,
                            "y":  86.5,
                            "w":  4.2,
                            "h":  7.4,
                            "clue":  "바위 웅덩이 오른쪽 해초 옆 돌 위에 있어요!"
                        },
                        {
                            "id":  "charmander",
                            "x":  4.5,
                            "y":  83.5,
                            "w":  4.2,
                            "h":  7.4,
                            "clue":  "맨 왼쪽 아래 빨간 아이스박스 옆 모래에 있어요!"
                        },
                        {
                            "id":  "scyther",
                            "x":  24,
                            "y":  57.5,
                            "w":  4.2,
                            "h":  7.4,
                            "clue":  "파란 나룻배 앞쪽 물결 가장자리에 있어요!"
                        },
                        {
                            "id":  "diglett",
                            "x":  95.5,
                            "y":  72.5,
                            "w":  4.2,
                            "h":  7.4,
                            "clue":  "맨 오른쪽 아래 나무 상자 위에 얹혀 있어요!"
                        },
                        {
                            "id":  "meowth",
                            "x":  74.5,
                            "y":  48,
                            "w":  4.2,
                            "h":  7.4,
                            "clue":  "빨간 파라솔 오른쪽 나무 계단 옆 모래에 있어요!"
                        },
                        {
                            "id":  "item_thunderstone",
                            "x":  32.5,
                            "y":  76.5,
                            "w":  4,
                            "h":  7,
                            "clue":  "부두 아래 밧줄 부표 옆 모래사장에 있어요!"
                        },
                        {
                            "id":  "item_thunderbadge",
                            "x":  25.5,
                            "y":  85,
                            "w":  4,
                            "h":  7,
                            "clue":  "왼쪽 아래 빨간 불가사리 옆 모래에 숨어 있어요!"
                        },
                        {
                            "id":  "item_pokeball",
                            "x":  59,
                            "y":  64.5,
                            "w":  4,
                            "h":  7,
                            "clue":  "가운데 모래성 벽면 옆 모래 위에 숨어 있어요!"
                        },
                        {
                            "id":  "item_ultraball",
                            "x":  29,
                            "y":  46,
                            "w":  4,
                            "h":  7,
                            "clue":  "부두 끝 감긴 밧줄 옆 나무 판자에 있어요!"
                        },
                        {
                            "id":  "item_masterball",
                            "x":  49.5,
                            "y":  57.5,
                            "w":  4,
                            "h":  7,
                            "clue":  "가운데 나무 부두 오른쪽 끝 바닥 판자 위에 있어요!"
                        }
                    ]
    },
    {
        "id":  "stage26",
        "num":  26,
        "chapter":  3,
        "difficulty":  5,
        "diffLabel":  "★★★★★ 최상급",
        "title":  "은하수 보라빛 천문대",
        "subtitle":  "뮤츠와 뮤가 지키는 극비 별빛",
        "badgeName":  "은하수 배지",
        "badgeEmoji":  "☄️",
        "badgeColor":  "#9333ea",
        "image":  "assets/stages/stage26.jpg",
        "ambient":  "night",
        "challengeTime":  120,
        "radarSize":  32,
        "targets":  [
                        {
                            "id":  "beedrill",
                            "x":  54,
                            "y":  18,
                            "w":  4.2,
                            "h":  7.4,
                            "clue":  "은하수 별똥별 아래 밤하늘을 날고 있어요!"
                        },
                        {
                            "id":  "dragonite",
                            "x":  12,
                            "y":  13,
                            "w":  4.2,
                            "h":  7.4,
                            "clue":  "천문대 왼쪽 별똥별 밤하늘을 날고 있어요!"
                        },
                        {
                            "id":  "jigglypuff",
                            "x":  88.5,
                            "y":  79.5,
                            "w":  4.2,
                            "h":  7.4,
                            "clue":  "사과사탕 가게 진열대 사과사탕 옆에 있어요!"
                        },
                        {
                            "id":  "ditto",
                            "x":  48.5,
                            "y":  89.5,
                            "w":  4.2,
                            "h":  7.4,
                            "clue":  "가운데 아래 돌난간 계단 옆 돌바닥에 있어요!"
                        },
                        {
                            "id":  "meowth",
                            "x":  28.5,
                            "y":  61,
                            "w":  4.2,
                            "h":  7.4,
                            "clue":  "천문대 돌계단 위쪽 난간에 놓여 있어요!"
                        },
                        {
                            "id":  "squirtle",
                            "x":  31,
                            "y":  84,
                            "w":  4.2,
                            "h":  7.4,
                            "clue":  "피카츄 왼쪽 돌난간 위에 놓여 있어요!"
                        },
                        {
                            "id":  "scyther",
                            "x":  96,
                            "y":  74,
                            "w":  4.2,
                            "h":  7.4,
                            "clue":  "맨 오른쪽 사과사탕 가게 선반 화분 옆에 있어요!"
                        },
                        {
                            "id":  "item_ashcap",
                            "x":  66,
                            "y":  88.5,
                            "w":  4,
                            "h":  7,
                            "clue":  "잠만보 왼쪽 돌바닥 위에 놓여 있어요!"
                        },
                        {
                            "id":  "item_ultraball",
                            "x":  18.5,
                            "y":  81.5,
                            "w":  4,
                            "h":  7,
                            "clue":  "돌계단 왼쪽 아래 반딧불이 풀숲에 있어요!"
                        },
                        {
                            "id":  "item_thunderbadge",
                            "x":  64,
                            "y":  77.5,
                            "w":  4,
                            "h":  7,
                            "clue":  "축제 광장 분재 화분 옆 바닥에 있어요!"
                        },
                        {
                            "id":  "item_pokeegg",
                            "x":  9.5,
                            "y":  88,
                            "w":  4,
                            "h":  7,
                            "clue":  "왼쪽 아래 파랗게 빛나는 밤꽃들 사이에 있어요!"
                        },
                        {
                            "id":  "item_pokedex",
                            "x":  74,
                            "y":  62.5,
                            "w":  4,
                            "h":  7,
                            "clue":  "오른쪽 돌 아치 안쪽 기둥 아래에 있어요!"
                        }
                    ]
    },
    {
        "id":  "stage27",
        "num":  27,
        "chapter":  3,
        "difficulty":  5,
        "diffLabel":  "★★★★★ 마스터",
        "title":  "짙은 황혼의 대혼잡 정원",
        "subtitle":  "초소형 타깃 12개! 돋보기 필수!",
        "badgeName":  "황혼정원 배지",
        "badgeEmoji":  "🦇",
        "badgeColor":  "#6d28d9",
        "image":  "assets/stages/stage27.jpg",
        "ambient":  "night",
        "challengeTime":  125,
        "radarSize":  32,
        "targets":  [
                        {
                            "id":  "beedrill",
                            "x":  34.5,
                            "y":  24.5,
                            "w":  4.2,
                            "h":  7.4,
                            "clue":  "흔들다리 위쪽 주렁주렁 매달린 등불 옆을 날고 있어요!"
                        },
                        {
                            "id":  "dragonite",
                            "x":  86.5,
                            "y":  12,
                            "w":  4.2,
                            "h":  7.4,
                            "clue":  "오른쪽 위 나무 울타리 너머 숲 위를 날고 있어요!"
                        },
                        {
                            "id":  "togepi",
                            "x":  21.5,
                            "y":  42.5,
                            "w":  4.2,
                            "h":  7.4,
                            "clue":  "왼쪽 나무 계단 앞 풀밭을 살펴봐요!"
                        },
                        {
                            "id":  "jigglypuff",
                            "x":  89,
                            "y":  65.5,
                            "w":  4.2,
                            "h":  7.4,
                            "clue":  "장화와 정원 화분들 사이 바닥에 있어요!"
                        },
                        {
                            "id":  "piplup",
                            "x":  85,
                            "y":  41.5,
                            "w":  4.2,
                            "h":  7.4,
                            "clue":  "오른쪽 바위 계단 위쪽 화단 옆에 숨어 있어요!"
                        },
                        {
                            "id":  "eevee",
                            "x":  50.5,
                            "y":  88.5,
                            "w":  4.2,
                            "h":  7.4,
                            "clue":  "연못 앞 분홍 연꽃 옆 수면 가장자리를 봐요!"
                        },
                        {
                            "id":  "gengar",
                            "x":  69.8,
                            "y":  69,
                            "w":  4.2,
                            "h":  7.4,
                            "clue":  "오른쪽 갈색 토기 화분들 바로 왼쪽 땅에 숨어 있어요!"
                        },
                        {
                            "id":  "item_thunderstone",
                            "x":  94.5,
                            "y":  89,
                            "w":  4,
                            "h":  7,
                            "clue":  "맨 오른쪽 아래 빨간 버섯과 화분들 사이에 있어요!"
                        },
                        {
                            "id":  "item_potion",
                            "x":  44,
                            "y":  32.5,
                            "w":  4,
                            "h":  7,
                            "clue":  "트리하우스 난간 위 곰인형 옆 나무 바닥에 있어요!"
                        },
                        {
                            "id":  "item_masterball",
                            "x":  54.2,
                            "y":  57.2,
                            "w":  4,
                            "h":  7,
                            "clue":  "장난감 기차와 쌓인 책들 바로 옆 바닥을 봐요!"
                        },
                        {
                            "id":  "item_pokedex",
                            "x":  91.5,
                            "y":  58.5,
                            "w":  4,
                            "h":  7,
                            "clue":  "맨 오른쪽 정원용 손수레 안에 쏙 들어가 있어요!"
                        },
                        {
                            "id":  "item_thunderbadge",
                            "x":  43.8,
                            "y":  66.5,
                            "w":  4,
                            "h":  7,
                            "clue":  "나무 다리 판자 위쪽을 유심히 살펴봐요!"
                        }
                    ]
    },
    {
        "id":  "stage28",
        "num":  28,
        "chapter":  3,
        "difficulty":  5,
        "diffLabel":  "★★★★★ 마스터",
        "title":  "그림자 장난감 방 대소동",
        "subtitle":  "초고밀도 장난감 방 극한 챌린지",
        "badgeName":  "그림자방 배지",
        "badgeEmoji":  "👻",
        "badgeColor":  "#4338ca",
        "image":  "assets/stages/stage28.jpg",
        "ambient":  "night",
        "challengeTime":  125,
        "radarSize":  32,
        "targets":  [
                        {
                            "id":  "dragonite",
                            "x":  31.5,
                            "y":  14,
                            "w":  4.2,
                            "h":  7.4,
                            "clue":  "창문 오른쪽 커튼 위쪽을 날고 있어요!"
                        },
                        {
                            "id":  "butterfree",
                            "x":  22.5,
                            "y":  19.5,
                            "w":  4.2,
                            "h":  7.4,
                            "clue":  "왼쪽 창문 유리 너머 바깥쪽을 날고 있어요!"
                        },
                        {
                            "id":  "scyther",
                            "x":  6.5,
                            "y":  64,
                            "w":  4.2,
                            "h":  7.4,
                            "clue":  "맨 왼쪽 책상 위 연필꽂이와 스탠드 사이에 있어요!"
                        },
                        {
                            "id":  "slowpoke",
                            "x":  94.2,
                            "y":  25,
                            "w":  4.2,
                            "h":  7.4,
                            "clue":  "맨 오른쪽 옷장 걸려 있는 옷들 사이에 숨어 있어요!"
                        },
                        {
                            "id":  "squirtle",
                            "x":  52,
                            "y":  12.5,
                            "w":  4.2,
                            "h":  7.4,
                            "clue":  "왼쪽 책장 맨 위 책들 사이 별 장식 옆에 있어요!"
                        },
                        {
                            "id":  "diglett",
                            "x":  86.5,
                            "y":  84.5,
                            "w":  4.2,
                            "h":  7.4,
                            "clue":  "오른쪽 아래 나무 기찻길 옆 바닥에 놓여 있어요!"
                        },
                        {
                            "id":  "meowth",
                            "x":  8.5,
                            "y":  47,
                            "w":  4.2,
                            "h":  7.4,
                            "clue":  "왼쪽 창가 초록 양치식물 화분 옆에 있어요!"
                        },
                        {
                            "id":  "lotad",
                            "x":  62,
                            "y":  29,
                            "w":  4.2,
                            "h":  7.4,
                            "clue":  "오른쪽 책장 보드게임 상자 위에 얹혀 있어요!"
                        },
                        {
                            "id":  "item_potion",
                            "x":  38,
                            "y":  91,
                            "w":  4,
                            "h":  7,
                            "clue":  "장난감 바구니 왼쪽 아래 공 옆 바닥에 있어요!"
                        },
                        {
                            "id":  "item_ashcap",
                            "x":  77.5,
                            "y":  82.5,
                            "w":  4,
                            "h":  7,
                            "clue":  "기찻길 안쪽 갈색 나무 다리 옆에 있어요!"
                        },
                        {
                            "id":  "item_masterball",
                            "x":  44,
                            "y":  61.5,
                            "w":  4,
                            "h":  7,
                            "clue":  "책장 맨 아래 공 바구니 위쪽 선반에 있어요!"
                        },
                        {
                            "id":  "item_pokedex",
                            "x":  67,
                            "y":  88.5,
                            "w":  4,
                            "h":  7,
                            "clue":  "러그 위 기찻길 아래쪽 초록 나무 블록 옆에 있어요!"
                        },
                        {
                            "id":  "item_pokeegg",
                            "x":  3.5,
                            "y":  89,
                            "w":  4,
                            "h":  7,
                            "clue":  "맨 왼쪽 아래 가방과 책들 사이에 숨어 있어요!"
                        }
                    ]
    },
    {
        "id":  "stage29",
        "num":  29,
        "chapter":  3,
        "difficulty":  5,
        "diffLabel":  "★★★★★ 마스터",
        "title":  "전설의 황금 천문대 축제",
        "subtitle":  "마지막 관문! 13개 보물 찾기!",
        "badgeName":  "황금축제 배지",
        "badgeEmoji":  "⚡",
        "badgeColor":  "#eab308",
        "image":  "assets/stages/stage29.jpg",
        "ambient":  "sunset",
        "challengeTime":  125,
        "radarSize":  33,
        "targets":  [
                        {
                            "id":  "beedrill",
                            "x":  27.5,
                            "y":  19,
                            "w":  4.2,
                            "h":  7.4,
                            "clue":  "밝은 초승달 왼쪽 밤하늘을 날고 있어요!"
                        },
                        {
                            "id":  "dragonite",
                            "x":  65,
                            "y":  14,
                            "w":  4.2,
                            "h":  7.4,
                            "clue":  "황금 천문대 망원경 옆 별빛 하늘에 떠 있어요!"
                        },
                        {
                            "id":  "eevee",
                            "x":  70.5,
                            "y":  42,
                            "w":  4.2,
                            "h":  7.4,
                            "clue":  "천문대 위쪽 돌계단 난간 옆에 있어요!"
                        },
                        {
                            "id":  "diglett",
                            "x":  76.5,
                            "y":  86.5,
                            "w":  4.2,
                            "h":  7.4,
                            "clue":  "오른쪽 아래 가면 가게 앞 돌바닥에 있어요!"
                        },
                        {
                            "id":  "piplup",
                            "x":  31,
                            "y":  71.5,
                            "w":  4.2,
                            "h":  7.4,
                            "clue":  "사과사탕 진열대 위 빨간 사탕 옆에 있어요!"
                        },
                        {
                            "id":  "slowpoke",
                            "x":  37.5,
                            "y":  69,
                            "w":  4.2,
                            "h":  7.4,
                            "clue":  "사과사탕 포장마차 오른쪽 기둥 아래에 있어요!"
                        },
                        {
                            "id":  "jigglypuff",
                            "x":  80.5,
                            "y":  64,
                            "w":  4.2,
                            "h":  7.4,
                            "clue":  "오른쪽 줄무늬 천막 지붕 모서리에 있어요!"
                        },
                        {
                            "id":  "caterpie",
                            "x":  64.5,
                            "y":  89.5,
                            "w":  4.2,
                            "h":  7.4,
                            "clue":  "돌계단 맨 아래 돌등불 옆 바닥에 있어요!"
                        },
                        {
                            "id":  "item_pokeball",
                            "x":  64.5,
                            "y":  36,
                            "w":  4,
                            "h":  7,
                            "clue":  "천문대 테라스 돌난간 옆에 앉아 있어요!"
                        },
                        {
                            "id":  "item_potion",
                            "x":  55,
                            "y":  91,
                            "w":  4,
                            "h":  7,
                            "clue":  "가운데 아래 분홍 꽃덤불 한가운데에 숨어 있어요!"
                        },
                        {
                            "id":  "item_pokeegg",
                            "x":  59.5,
                            "y":  73.5,
                            "w":  4,
                            "h":  7,
                            "clue":  "돌계단 중간 계단 턱 위에 놓여 있어요!"
                        },
                        {
                            "id":  "item_rarecandy",
                            "x":  17.5,
                            "y":  61.5,
                            "w":  4,
                            "h":  7,
                            "clue":  "왼쪽 돌 아치 기둥 덩굴 잎사귀 옆에 있어요!"
                        },
                        {
                            "id":  "item_thunderbadge",
                            "x":  19,
                            "y":  41,
                            "w":  4,
                            "h":  7,
                            "clue":  "왼쪽 위 축제 가게 천막 아래에 있어요!"
                        }
                    ]
    },
    {
        "id":  "stage30",
        "num":  30,
        "chapter":  3,
        "difficulty":  5,
        "diffLabel":  "★★★★★ 그랜드 마스터",
        "title":  "전설의 노을 해변 · 최종전",
        "subtitle":  "초극한 14개 찾기! 포켓몬 마스터 도전!",
        "badgeName":  "그랜드 마스터 왕관",
        "badgeEmoji":  "👑",
        "badgeColor":  "#facc15",
        "image":  "assets/stages/stage30.jpg",
        "ambient":  "sunset",
        "challengeTime":  135,
        "radarSize":  33,
        "targets":  [
                        {
                            "id":  "mew",
                            "x":  43.5,
                            "y":  13.5,
                            "w":  4.2,
                            "h":  7.4,
                            "clue":  "가운데 위 뭉게구름 사이 하늘을 날고 있어요!"
                        },
                        {
                            "id":  "butterfree",
                            "x":  62.5,
                            "y":  19.5,
                            "w":  4.2,
                            "h":  7.4,
                            "clue":  "등대 오른쪽 바다 수평선 위 하늘을 날고 있어요!"
                        },
                        {
                            "id":  "togepi",
                            "x":  48,
                            "y":  68.5,
                            "w":  4.2,
                            "h":  7.4,
                            "clue":  "모래성 오른쪽 빨간 양동이와 불가사리 옆에 있어요!"
                        },
                        {
                            "id":  "scyther",
                            "x":  25.5,
                            "y":  48,
                            "w":  4.2,
                            "h":  7.4,
                            "clue":  "빨간 파라솔 왼쪽 나무 계단 옆 모래에 있어요!"
                        },
                        {
                            "id":  "diglett",
                            "x":  67.5,
                            "y":  76.5,
                            "w":  4.2,
                            "h":  7.4,
                            "clue":  "부두 아래 밧줄 부표 옆 모래사장에 있어요!"
                        },
                        {
                            "id":  "meowth",
                            "x":  41,
                            "y":  64.5,
                            "w":  4.2,
                            "h":  7.4,
                            "clue":  "가운데 모래성 벽면 옆 모래 위에 숨어 있어요!"
                        },
                        {
                            "id":  "snorlax",
                            "x":  95.5,
                            "y":  83.5,
                            "w":  4.2,
                            "h":  7.4,
                            "clue":  "맨 오른쪽 아래 빨간 아이스박스 옆 모래에 있어요!"
                        },
                        {
                            "id":  "charmander",
                            "x":  35.5,
                            "y":  54.5,
                            "w":  4.2,
                            "h":  7.4,
                            "clue":  "파란 파라솔 아래 가방과 돗자리 옆에 있어요!"
                        },
                        {
                            "id":  "gengar",
                            "x":  45.5,
                            "y":  86.5,
                            "w":  4.2,
                            "h":  7.4,
                            "clue":  "바위 웅덩이 왼쪽 해초 옆 돌 위에 있어요!"
                        },
                        {
                            "id":  "item_greatball",
                            "x":  19,
                            "y":  74.5,
                            "w":  4,
                            "h":  7,
                            "clue":  "왼쪽 모래성 탑 사이 모래 위에 있어요!"
                        },
                        {
                            "id":  "item_oranberry",
                            "x":  56,
                            "y":  54,
                            "w":  4,
                            "h":  7,
                            "clue":  "나무 부두 중간 판자 위에 놓여 있어요!"
                        },
                        {
                            "id":  "item_pokeegg",
                            "x":  7,
                            "y":  46,
                            "w":  4,
                            "h":  7,
                            "clue":  "맨 왼쪽 과일 가게 바구니 옆 데크에 놓여 있어요!"
                        },
                        {
                            "id":  "item_rarecandy",
                            "x":  22.5,
                            "y":  35.5,
                            "w":  4,
                            "h":  7,
                            "clue":  "노란 줄무늬 빙수 가게 카운터 앞 나무 데크에 있어요!"
                        },
                        {
                            "id":  "item_pokeball",
                            "x":  18.5,
                            "y":  54,
                            "w":  4,
                            "h":  7,
                            "clue":  "왼쪽 나무 데크 계단과 서핑보드 근처에 있어요!"
                        }
                    ]
    }
];

const TRAINER_RANKS = [
  { min: 0,  title: "🌱 루키 트레이너",         desc: "30단계 포켓몬 대모험을 막 시작했어요!" },
  { min: 5,  title: "⚡ 슈퍼 트레이너",         desc: "눈썰미가 점점 날카로워지고 있어요!" },
  { min: 10, title: "🔥 에이스 트레이너",       desc: "챕터 1을 정복한 든든한 모험가!" },
  { min: 18, title: "💎 베테랑 레인저",         desc: "빡빡한 화면에서도 척척 찾아내는 고수!" },
  { min: 25, title: "🏆 포켓몬 사천왕",         desc: "그랜드 마스터가 코앞이에요!" },
  { min: 30, title: "👑 포켓몬 숨은그림 그랜드 마스터", desc: "30개 체육관 배지를 모두 정복한 전설의 챔피언!" }
];
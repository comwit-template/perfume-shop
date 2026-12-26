/**
 * 견본 상점의 내용. 연결하기 전에는 이 파일을 고치면 화면이 바뀌고, `pnpm seed:catalog` 가 그대로 DB 로 옮긴다.
 * 사진은 `public/sample/` 에 둔다. 향수 사진은 이름을 맞춘다(`library` 라면 `library-lit.webp`).
 *   lit, dark: 불을 켠 방과 끈 방(2:3)   bottle, scene: 병 사진과 방에 놓은 병(4:5)
 *   top, mid, base: 첫 향·중간 향·남는 향(4:5)   vial: 시향 병(2:3)
 * 카테고리와 상품의 `id` 는 주소로도 쓰므로 영문 소문자, 숫자, 하이픈만 쓴다.
 */
import type { ScentTime, ScentWeather } from "@/lib/scent";

type Note = [title: string, text: string];
export type SampleItem = {
  id: string;
  /** 영어 이름 뒤에 한글 이름을 적으면 영어를 크게, 한글을 작게 보여 준다. */
  name: string;
  category: string;
  /** 시향 병, 작은 병, 큰 병 순서. 연결한 뒤에도 싼 것부터 나온다. */
  prices: [vial: number, small: number, large: number];
  /** 품절로 보일 크기. */
  soldOut?: string[];
  /** 첫 줄은 카드에, 다음 줄부터 상세페이지에 나온다. */
  description: string;
  notes: [top: Note, mid: Note, base: Note];
  /** 방에 놓은 병 사진이 있는지. 없으면 그 자리에 불 켠 방을 보여 준다. */
  scene?: boolean;
  room: {
    number: string;
    color: string;
    times: ScentTime[];
    weathers: ScentWeather[];
    reason: string;
  };
};

/** 사진 이름 끝에 따른 크기. 원본 비율과 같아야 화면에서 찌그러지지 않는다. */
export const pictureSizes: Record<string, [width: number, height: number]> = {
  lit: [1000, 1500],
  dark: [1000, 1500],
  vial: [800, 1200],
  pc: [2000, 833],
};
export const defaultSize: [width: number, height: number] = [1040, 1300];

export const categories = [
  { id: "wood", name: "나무와 가죽", image: "library-mid.webp" },
  { id: "green", name: "풀과 흙", image: "conservatory-mid.webp" },
  { id: "flower", name: "꽃과 향신료", image: "corridor-mid.webp" },
  { id: "clean", name: "비누와 린넨", image: "bath-mid.webp" },
];

export const items: SampleItem[] = [
  {
    id: "library",
    name: "The Library 서재",
    category: "wood",
    prices: [6000, 68000, 158000],
    description:
      "흑후추, 묵은 종이, 담뱃잎\n흑후추의 알싸한 향 뒤로 가죽 표지와 묵은 종이 냄새가 납니다. 끝에는 담뱃잎과 앰버의 단 향이 남습니다.",
    notes: [
      [
        "흑후추와 카다멈",
        "마른 후추의 알싸한 향에 카다멈의 서늘함이 섞여요.",
      ],
      [
        "시더우드와 묵은 종이",
        "연필을 깎을 때 나던 나무 냄새예요. 오래 덮어 둔 책을 펼친 것 같아요.",
      ],
      [
        "담뱃잎과 앰버",
        "마른 담뱃잎과 앰버가 어우러져 달큰해요.",
      ],
    ],
    scene: true,
    room: {
      number: "203",
      color: "#5a3a24",
      times: ["낮", "저녁"],
      weathers: ["비", "눈"],
      reason: "책을 펴고 오래 앉아 있기 좋은 향이에요.",
    },
  },
  {
    id: "conservatory",
    name: "The Conservatory 온실",
    category: "green",
    prices: [6000, 66000, 152000],
    description:
      "토마토 잎, 무화과, 젖은 흙\n토마토 줄기를 꺾었을 때의 풋내에 무화과의 부드러운 단 향이 섞입니다. 잔향은 비에 젖은 흙과 이끼에 가깝습니다.",
    notes: [
      ["토마토 잎과 베르가못", "줄기를 꺾었을 때 손가락에 묻는 풋내예요."],
      [
        "무화과",
        "덜 익은 무화과를 반으로 가른 냄새예요. 우유처럼 부드럽고 조금 떫어요.",
      ],
      [
        "베티버와 이끼",
        "축축한 흙냄새 사이로 베티버의 마른 뿌리 향이 남아요.",
      ],
    ],
    scene: true,
    room: {
      number: "401",
      color: "#434f2f",
      times: ["아침", "낮"],
      weathers: ["맑음", "비"],
      reason: "창을 활짝 열어 둔 것처럼 풀 냄새가 나요.",
    },
  },
  {
    id: "corridor",
    name: "The Corridor 복도",
    category: "flower",
    prices: [6000, 72000, 162000],
    description:
      "핑크페퍼, 검붉은 장미, 밀랍\n핑크페퍼와 사프란의 매콤한 향 사이로 진한 장미 향이 납니다. 잔향은 밀랍으로 닦은 나무 바닥을 닮았습니다.",
    notes: [
      [
        "핑크페퍼와 사프란",
        "핑크페퍼의 알싸함에 사프란 특유의 달고 매운 향이 섞여요.",
      ],
      [
        "검붉은 장미",
        "활짝 핀 장미보다 하루 지난 장미에 가까워요. 조금 어둡고 진해요.",
      ],
      ["파촐리와 밀랍", "밀랍의 은은한 단 향과 파촐리의 흙냄새가 남아요."],
    ],
    scene: true,
    room: {
      number: "207",
      color: "#5e2023",
      times: ["저녁", "새벽"],
      weathers: ["비", "바람"],
      reason: "매콤한 첫 향 덕에 장미의 단맛이 옅어요.",
    },
  },
  {
    id: "bar",
    name: "The Bar 바",
    category: "wood",
    prices: [6000, 68000, 158000],
    description:
      "오렌지 껍질, 체리, 가죽\n오렌지 껍질의 쌉쌀한 향에 코냑에 절인 듯한 체리 향이 더해집니다. 바닐라의 단 향과 가죽 냄새가 함께 남습니다.",
    notes: [
      [
        "오렌지 껍질과 코냑",
        "잔 위에서 껍질을 비틀 때 튀는 기름 냄새예요.",
      ],
      ["체리와 통카빈", "술에 절인 체리예요. 달지만 끝이 쌉쌀해요."],
      [
        "바닐라와 가죽",
        "오래 앉은 가죽 의자에 바닐라가 스민 냄새예요.",
      ],
    ],
    room: {
      number: "101",
      color: "#74401d",
      times: ["저녁", "새벽"],
      weathers: ["눈", "비"],
      reason: "체리와 가죽 향이 달고 진해요.",
    },
  },
  {
    id: "bath",
    name: "The Bath 욕실",
    category: "clean",
    prices: [6000, 62000, 148000],
    description:
      "네롤리, 흰 비누, 캐시미어\n네롤리와 레몬 껍질의 산뜻한 향이 먼저 납니다. 장미 향이 옅게 밴 흰 비누를 지나 부드러운 머스크 향이 남습니다.",
    notes: [
      [
        "네롤리와 레몬 껍질",
        "네롤리의 흰 꽃향기에 레몬 껍질의 상큼함이 섞여요.",
      ],
      [
        "흰 비누와 장미",
        "포장을 막 벗긴 비누 냄새예요. 장미는 그 뒤에서 옅게 나요.",
      ],
      ["머스크와 캐시미어", "피부 가까이에서 은은한 머스크 향이 나요."],
    ],
    scene: true,
    room: {
      number: "305",
      color: "#94866a",
      times: ["아침", "저녁"],
      weathers: ["맑음", "눈"],
      reason: "흰 비누에 장미 향이 옅게 섞여요.",
    },
  },
  {
    id: "laundry",
    name: "The Laundry 세탁실",
    category: "clean",
    prices: [6000, 62000, 148000],
    description:
      "풋사과, 은방울꽃, 마른 시트\n새콤한 풋사과 향에 은방울꽃 향이 섞입니다. 잔향은 볕에 말린 린넨처럼 가볍고 보송합니다.",
    notes: [
      ["풋사과", "한 입 베어 문 자리에서 나는 냄새예요. 시고 맑아요."],
      [
        "은방울꽃과 린넨",
        "다림질한 천 사이에 꽃을 끼워 둔 것 같아요.",
      ],
      ["머스크와 샌달우드", "갓 마른 셔츠의 목덜미 냄새예요."],
    ],
    room: {
      number: "B04",
      color: "#66757d",
      times: ["아침", "낮"],
      weathers: ["맑음", "바람"],
      reason: "갓 마른 셔츠를 꺼내 입은 것처럼 깨끗해요.",
    },
  },
  {
    id: "rooftop",
    name: "The Rooftop 옥상",
    category: "green",
    prices: [6000, 66000, 152000],
    soldOut: ["큰 병"],
    description:
      "자몽, 세이지, 마른 나무\n자몽의 쌉쌀한 향 뒤로 소금기 어린 세이지 향이 납니다. 볕에 바랜 나무처럼 건조하고 단맛이 적은 향입니다.",
    notes: [
      ["자몽", "찬 자몽을 손으로 가른 듯 쌉쌀해요."],
      [
        "세이지와 바다 소금",
        "바닷가 언덕에서 맡은 풀 냄새예요. 달지 않아요.",
      ],
      [
        "떠내려온 나무",
        "볕에 바랜 나무처럼 마르고 조금 짠 냄새예요.",
      ],
    ],
    room: {
      number: "500",
      color: "#2b3a4c",
      times: ["저녁", "새벽"],
      weathers: ["맑음", "바람"],
      reason: "자몽의 쌉쌀함과 소금기 어린 풀 향이 또렷해요.",
    },
  },
  {
    id: "bedroom",
    name: "The Bedroom 새벽 침실",
    category: "flower",
    prices: [6000, 72000, 162000],
    description:
      "배, 아이리스, 샌달우드\n서늘한 배와 백차 향으로 시작합니다. 아이리스의 고운 분 냄새에 샌달우드의 부드러운 나무 향이 남습니다.",
    notes: [
      ["배와 백차", "과즙이 많은 배와 서늘한 백차 향이 나요."],
      ["아이리스와 우유", "분첩을 열었을 때 나는 보송한 냄새예요."],
      [
        "샌달우드와 캐시미어",
        "베개에 얼굴을 묻었을 때 남는 나무 냄새예요.",
      ],
    ],
    room: {
      number: "308",
      color: "#6d5d65",
      times: ["아침", "새벽"],
      weathers: ["눈", "바람"],
      reason: "아이리스와 샌달우드의 보송한 향이 남아요.",
    },
  },
];

/**
 * `image` 가 세로 사진이면 PC에서 글 옆 절반에, 가로 사진이면 화면 가득 나온다.
 * 가로 사진을 쓸 때는 `mobileImage` 에 휴대폰용 세로 사진을 따로 적는다.
 */
export const banners: {
  image: string;
  mobileImage?: string;
  color: string;
  title: string;
  text: string;
  href: string;
}[] = [
  {
    image: "banner-set.webp",
    color: "#1f130c",
    title: "세 가지 향을 한 상자에",
    text: "시향 세트에 담을 향수 세 종류를 한 병씩 골라 보세요.",
    href: "/samples",
  },
];

/** 맨 앞 진열은 홈 첫 화면의 방이다. 불을 켠 방 사진이 있는 상품만 나온다. */
export const sections: { title: string; image?: string; items: string[] }[] = [
  {
    title: "불 켜진 방",
    items: [
      "library",
      "conservatory",
      "bath",
      "corridor",
      "rooftop",
      "laundry",
      "bar",
      "bedroom",
    ],
  },
  {
    title: "After dark 해가 지면 뿌리는 향",
    items: ["library", "corridor", "bar", "rooftop"],
  },
  {
    title: "Before noon 아침에 뿌리는 향",
    items: ["bath", "laundry", "bedroom", "conservatory"],
  },
];

/** 향수를 팔 때 꼭 적는 정보. 패키지에 적은 내용으로 바꾼다. */
export const legal: [name: string, value: string][] = [
  ["종류", "향수"],
  ["용량", "미등록"],
  ["사용 기한", "미등록"],
  ["전성분", "미등록"],
  ["알레르기 유발 성분", "미등록"],
  ["화장품책임판매업자", "미등록"],
  ["제조국", "미등록"],
  ["주의사항", "미등록"],
];

export const detailNotice = "";

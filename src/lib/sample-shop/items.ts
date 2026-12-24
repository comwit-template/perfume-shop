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
      "흑후추, 묵은 종이, 담뱃잎\n벽마다 책이 꽂힌 방이에요. 안락의자에 앉으면 가죽 표지와 나무 선반 냄새가 천천히 올라와요. 마른 후추로 시작해 달큰한 담뱃잎으로 끝나요.",
    notes: [
      [
        "흑후추와 카다멈",
        "뚜껑을 열면 마른 후추가 먼저 와요. 코끝이 살짝 따끔해요.",
      ],
      [
        "시더우드와 묵은 종이",
        "연필을 깎을 때 나던 나무 냄새예요. 오래 덮어 둔 책을 펼친 것 같아요.",
      ],
      [
        "담뱃잎과 앰버",
        "불을 붙이지 않은 담뱃잎은 의외로 달아요. 스웨터 소매에 이 냄새가 남아요.",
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
      "토마토 잎, 무화과, 젖은 흙\n유리 천장 위로 비가 지나간 밤의 온실이에요. 손으로 잎을 비비면 나는 풋내가 먼저 오고, 뒤로 갈수록 화분 흙처럼 차분해져요.",
    notes: [
      ["토마토 잎과 베르가못", "줄기를 꺾었을 때 손가락에 묻는 풋내예요."],
      [
        "무화과",
        "덜 익은 무화과를 반으로 가른 냄새예요. 우유처럼 부드럽고 조금 떫어요.",
      ],
      [
        "베티버와 이끼",
        "화분 밑에 고인 물과 마른 뿌리 냄새가 낮게 남아요.",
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
      "핑크페퍼, 검붉은 장미, 밀랍\n두꺼운 카펫 때문에 발소리가 나지 않는 복도예요. 누가 지나갔는지 장미 향만 남아 있어요. 왁스로 닦은 마루 냄새가 끝까지 따라와요.",
    notes: [
      [
        "핑크페퍼와 사프란",
        "달고 매운 향신료가 먼저 와요. 코트를 벗기 전에 느끼는 냄새예요.",
      ],
      [
        "검붉은 장미",
        "활짝 핀 장미보다 하루 지난 장미에 가까워요. 조금 어둡고 진해요.",
      ],
      ["파촐리와 밀랍", "왁스 먹인 나무 바닥 냄새예요. 목도리에 오래 남아요."],
    ],
    scene: true,
    room: {
      number: "207",
      color: "#5e2023",
      times: ["저녁", "새벽"],
      weathers: ["비", "바람"],
      reason: "두꺼운 코트 안쪽에 뿌리기 좋은 향이에요.",
    },
  },
  {
    id: "bar",
    name: "The Bar 바",
    category: "wood",
    prices: [6000, 68000, 158000],
    description:
      "오렌지 껍질, 체리, 가죽\n로비 옆에 의자가 둘뿐인 바예요. 마지막 손님이 두고 간 잔에 오렌지 껍질이 남아 있어요. 체리와 통카빈이 달게 이어지다가 가죽 의자 냄새로 끝나요.",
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
      reason: "마지막 잔을 앞에 둔 것처럼 달고 진해요.",
    },
  },
  {
    id: "bath",
    name: "The Bath 욕실",
    category: "clean",
    prices: [6000, 62000, 148000],
    description:
      "네롤리, 흰 비누, 캐시미어\n물을 막 잠근 욕실이에요. 타일에 김이 남아 있고 수건은 아직 말라 있어요. 꽃향기가 나는 비누로 씻은 것처럼 가볍게 시작해요.",
    notes: [
      [
        "네롤리와 레몬 껍질",
        "하얀 꽃과 레몬 껍질이 같이 와요. 첫인상이 가장 밝은 향이에요.",
      ],
      [
        "흰 비누와 장미",
        "포장을 막 벗긴 비누 냄새예요. 장미는 그 뒤에서 옅게 나요.",
      ],
      ["머스크와 캐시미어", "살에 가까이 대야 나는 냄새만 남아요."],
    ],
    scene: true,
    room: {
      number: "305",
      color: "#94866a",
      times: ["아침", "저녁"],
      weathers: ["맑음", "눈"],
      reason: "막 씻고 나온 사람에게서 나는 냄새예요.",
    },
  },
  {
    id: "laundry",
    name: "The Laundry 세탁실",
    category: "clean",
    prices: [6000, 62000, 148000],
    description:
      "풋사과, 은방울꽃, 마른 시트\n지하 세탁실에는 늘 흰 시트가 걸려 있어요. 풋사과를 베어 문 듯 산뜻하게 시작해서, 볕에 마른 천 냄새로 남아요.",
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
      "자몽, 세이지, 마른 나무\n야경보다 바람이 먼저 닿는 옥상이에요. 차가운 자몽과 소금기 있는 풀 냄새가 나고, 난간에 기대면 마른 나무 냄새가 올라와요.",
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
      reason: "찬 공기를 마시러 나갈 때 어울려요.",
    },
  },
  {
    id: "bedroom",
    name: "The Bedroom 새벽 침실",
    category: "flower",
    prices: [6000, 72000, 162000],
    description:
      "배, 아이리스, 샌달우드\n커튼 틈이 막 파래지는 시간이에요. 이불은 흐트러져 있고 찻잔은 식었어요. 서늘한 배 향으로 시작해 분가루처럼 보송하게 끝나요.",
    notes: [
      ["배와 백차", "물기 많은 배와 식은 차예요. 조용하게 시작해요."],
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
      reason: "아직 아무도 말을 꺼내지 않은 방 같은 향이에요.",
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
    title: "세 방을 골라 먼저 맡아 봐요",
    text: "시향 병 세 개를 한 상자에 담아 보내요.",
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
  ["용량", "큰 병 00ml, 작은 병 00ml, 시향 병 0ml"],
  ["사용 기한", "제조일과 개봉 후 사용 기간을 적어 주세요"],
  ["전성분", "패키지에 적은 전성분을 그대로 적어 주세요"],
  ["알레르기 유발 성분", "패키지에 표시한 성분 이름을 적어 주세요"],
  ["화장품책임판매업자", "상호와 주소를 적어 주세요"],
  ["제조국", "제조국을 적어 주세요"],
  ["주의사항", "패키지에 적은 사용할 때의 주의사항을 적어 주세요"],
];

export const detailNotice =
  "견본 상품이에요. 사진은 AI로 만들었어요. 향, 가격, 재고와 표시 정보를 실제 상품으로 바꿔주세요.";

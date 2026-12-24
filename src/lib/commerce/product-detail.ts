import { z } from "zod";
import { imageSchema } from "./image";

const cell = z.string().trim().max(40);

/** 향 찾기에서 고르는 시간과 날씨. 상품마다 어울리는 값을 여러 개 고른다. */
export const SCENT_TIMES = ["아침", "낮", "저녁", "새벽"] as const;
export const SCENT_WEATHERS = ["맑음", "비", "바람", "눈"] as const;

/**
 * 상품 상세페이지의 본문. 상품마다 `products.detail` 에 JSON 으로 저장하고 관리자에서 고친다.
 * 모든 칸은 비워 둘 수 있고, 비운 칸은 화면에 나오지 않는다.
 */
export const productDetailSchema = z.object({
  /** 큰 사진과 짧은 글. 위에서부터 이어진다. */
  scenes: z
    .array(
      z.object({
        image: imageSchema,
        /** 사진 위 작은 이름. 향수는 첫 향, 중간 향, 남는 향을 적는다. */
        label: z.string().trim().max(20).default(""),
        title: z.string().trim().max(60).default(""),
        text: z.string().trim().max(300).default(""),
      }),
    )
    .max(12)
    .default([]),
  /** 이 향이 있는 방. 불 켠 사진이 있으면 홈 첫 화면과 향 찾기에 나온다. */
  room: z
    .object({
      /** 불을 켠 방 사진(세로 2:3)과 불을 끈 같은 방. 끈 사진이 없으면 켠 사진을 어둡게 보여 준다. */
      lit: imageSchema.optional(),
      dark: imageSchema.optional(),
      number: z.string().trim().max(8).default(""),
      color: z
        .string()
        .regex(/^#[0-9a-f]{6}$/i)
        .optional(),
      times: z.array(z.enum(SCENT_TIMES)).max(4).default([]),
      weathers: z.array(z.enum(SCENT_WEATHERS)).max(4).default([]),
      /** 향 찾기 결과에 붙는 한 줄. 앞에 "비 오는 저녁에"가 붙는다. */
      reason: z.string().trim().max(80).default(""),
    })
    .default({ number: "", times: [], weathers: [], reason: "" }),
  /** 옵션 값(예: 검정)에 붙이는 색과 사진. `value` 는 SKU 옵션 값과 같고 `image` 는 이 상품 사진 중 하나의 주소다. */
  swatches: z
    .array(
      z.object({
        value: z.string().trim().min(1).max(60),
        color: z
          .string()
          .regex(/^#[0-9a-f]{6}$/i)
          .optional(),
        image: z.string().optional(),
      }),
    )
    .max(20)
    .default([]),
  /** 소재, 원산지, 보관처럼 이름과 값으로 적는 정보. */
  facts: z
    .array(
      z.object({
        name: z.string().trim().min(1).max(30),
        value: z.string().trim().min(1).max(200),
      }),
    )
    .max(20)
    .default([]),
  /** 크기나 성분처럼 여러 줄로 비교하는 표. */
  table: z
    .object({
      title: z.string().trim().max(40).default(""),
      columns: z.array(cell).max(8).default([]),
      rows: z.array(z.array(cell).max(8)).max(20).default([]),
    })
    .default({ title: "", columns: [], rows: [] }),
  /** 맨 아래에 작게 나오는 안내. */
  notice: z.string().trim().max(300).default(""),
});
export type ProductDetail = z.infer<typeof productDetailSchema>;
export const emptyProductDetail = (): ProductDetail =>
  productDetailSchema.parse({});

/** 상세페이지 본문에 쓰는 사진 전부. 저장할 때 검증하고 견본을 옮길 때 올린다. */
export const detailImages = ({ scenes, room }: ProductDetail) => [
  ...scenes.map((scene) => scene.image),
  ...[room.lit, room.dark].filter((image) => image !== undefined),
];

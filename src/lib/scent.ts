import {
  formatMoney,
  type ProductView,
  type SCENT_TIMES,
  type SCENT_WEATHERS,
  type SkuView,
} from "@/lib/commerce";

/** 이 옵션 값을 가진 SKU가 시향 세트와 향 찾기에 담긴다. */
export const VIAL = "시향 병";
/** 시향 세트 하나에 담는 개수. */
export const SET_SIZE = 3;

export const isVial = (sku: SkuView) =>
  sku.options.some((option) => option.value === VIAL);
export const vialOf = (product: ProductView) =>
  product.skus.find((sku) => isVial(sku) && sku.active && sku.available > 0);

/** 본품과 시향용의 가격을 섞지 않는다. 품절 옵션은 상세에서만 표시한다. */
export const bottlesOf = (product: ProductView) =>
  product.skus.filter((sku) => sku.active && sku.available > 0 && !isVial(sku));

export function optionName(label: string) {
  return label === VIAL ? "시향용" : label;
}

export function bottlePrice(product: ProductView) {
  const prices = bottlesOf(product).map((sku) => sku.price);
  if (!prices.length) {
    const vial = vialOf(product);
    return vial ? "시향용 " + vial.priceLabel : "품절";
  }
  const low = Math.min(...prices);
  return (
    "본품 " + formatMoney(low) + (low === Math.max(...prices) ? "" : "부터")
  );
}

/** "The Library 서재" 를 영어 이름과 한글 이름으로 나눈다. 한쪽만 있으면 그대로 쓴다. */
export function splitName(name: string) {
  const [, latin = "", korean = ""] =
    /^([^가-힣]*?)\s*([가-힣].*)?$/.exec(name) ?? [];
  return { latin: latin.trim(), korean: korean.trim() };
}

/** 설명의 첫 줄은 카드와 제목 아래에, 나머지는 상세 본문에 쓴다. */
export function splitDescription(description: string) {
  const [lead = "", ...rest] = description.trim().split("\n");
  return { lead, body: rest.join("\n").trim() };
}

export type ScentTime = (typeof SCENT_TIMES)[number];
export type ScentWeather = (typeof SCENT_WEATHERS)[number];
export type ScentAnswers = {
  time?: ScentTime;
  weather?: ScentWeather;
  room?: string;
};
const WEATHER_WORDS: Record<ScentWeather, string> = {
  맑음: "맑은",
  비: "비 오는",
  바람: "바람 부는",
  눈: "눈 오는",
};

/**
 * 고른 방의 향을 맨 앞에 두고, 시간과 날씨가 많이 맞는 향을 이어 세 개 고른다.
 * 이유는 실제로 맞은 답만 적는다.
 */
export function findScents(products: ProductView[], answers: ScentAnswers) {
  return products
    .filter((product) => product.detail.room.lit)
    .map((product, order) => {
      const { times, weathers, reason } = product.detail.room;
      const time = times.find((value) => value === answers.time);
      const weather = weathers.find((value) => value === answers.weather);
      const chosen = product.id === answers.room;
      const when =
        weather && time
          ? `${WEATHER_WORDS[weather]} ${time}에 어울려요.`
          : weather
            ? `${WEATHER_WORDS[weather]} 날에 어울려요.`
            : time
              ? `${time}에 어울려요.`
              : "";
      return {
        product,
        chosen,
        order,
        reason: [when, reason].filter(Boolean).join(" "),
        score: (chosen ? 10 : 0) + (time ? 2 : 0) + (weather ? 2 : 0),
      };
    })
    .toSorted((a, b) => b.score - a.score || a.order - b.order)
    .slice(0, SET_SIZE);
}

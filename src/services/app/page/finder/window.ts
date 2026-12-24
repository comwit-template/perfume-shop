import type { ScentTime, ScentWeather } from "@/lib/scent";

const TIME: Record<ScentTime, string> = {
  아침: "morning",
  낮: "noon",
  저녁: "evening",
  새벽: "dawn",
};
const WEATHER: Record<ScentWeather, string> = {
  맑음: "clear",
  비: "rain",
  바람: "wind",
  눈: "snow",
};

/** 같은 창을 시간과 날씨마다 찍은 사진. 상품이 아니라 화면의 일부라 `public/window` 에 둔다. */
export const windowPhoto = (time: ScentTime, weather: ScentWeather) =>
  `/window/${TIME[time]}-${WEATHER[weather]}.webp`;

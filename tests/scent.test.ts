import { expect, it } from "vitest";
import { SCENT_TIMES, SCENT_WEATHERS } from "@/lib/commerce";
import { sampleData } from "@/lib/sample-shop";
import {
  bottlePrice,
  findScents,
  isVial,
  SET_SIZE,
  splitDescription,
  splitName,
  vialOf,
} from "@/lib/scent";

const { products } = sampleData;

it("splits English and Korean names and keeps either one alone", () => {
  expect(splitName("The Library 서재")).toEqual({
    latin: "The Library",
    korean: "서재",
  });
  expect(splitName("새벽 침실")).toEqual({ latin: "", korean: "새벽 침실" });
  expect(splitName("Amber No. 5")).toEqual({
    latin: "Amber No. 5",
    korean: "",
  });
});

it("uses the first description line as the scent line", () => {
  expect(splitDescription("후추, 종이\n방이에요.\n넓어요.")).toEqual({
    lead: "후추, 종이",
    body: "방이에요.\n넓어요.",
  });
});

it("finds a full set for every answer, puts the chosen room first and explains only real matches", () => {
  for (const time of SCENT_TIMES)
    for (const weather of SCENT_WEATHERS)
      for (const { id } of products) {
        const found = findScents(products, { time, weather, room: id });
        expect(found).toHaveLength(SET_SIZE);
        expect(found[0].product.id).toBe(id);
        for (const { product, reason } of found) {
          const { times } = product.detail.room;
          if (!times.includes(time)) expect(reason).not.toContain(time + "에");
          expect(vialOf(product)).toBeDefined();
        }
      }
});

it("leaves the sample vial out of the card price and skips a sold-out vial", () => {
  const [product] = products;
  const vial = product.skus.find(isVial)!;
  expect(bottlePrice(product)).not.toContain(vial.priceLabel);
  const soldOut = {
    ...product,
    skus: product.skus.map((sku) => ({ ...sku, available: 0 })),
  };
  expect(vialOf(soldOut)).toBeUndefined();
});

"use client";
import Link from "next/link";
import type { CSSProperties } from "react";
import { formatMoney, type ProductView } from "@/lib/commerce";
import { Button } from "@/lib/components/ui/button";
import {
  bottlePrice,
  findScents,
  SET_SIZE,
  splitDescription,
  vialOf,
  type ScentAnswers,
} from "@/lib/scent";
import { RoomPhoto } from "@/services/app/_components/room-photo";
import { ScentName } from "@/services/app/_components/scent-name";
import { useAddToBag } from "@/services/app/_components/use-bag";

export function Results({
  products,
  answers,
}: {
  products: ProductView[];
  answers: ScentAnswers;
}) {
  const bag = useAddToBag();
  const found = findScents(products, answers);
  const vials = found.flatMap(({ product }) => vialOf(product) ?? []);
  const total = vials.reduce((sum, vial) => sum + vial.price, 0);
  return (
    <section className="ha-results">
      <h1>
        <i className="ha-latin" lang="en">
          {found.length === SET_SIZE ? "Your three rooms" : "Your rooms"}
        </i>{" "}
        <span>추천 향수 {found.length}종</span>
      </h1>
      <ol>
        {found.map(({ product, reason }) => (
          <li
            key={product.id}
            style={{ "--room": product.detail.room.color } as CSSProperties}
          >
            <Link href={`/products/${product.id}`}>
              <RoomPhoto room={product.detail.room} eager />
              <span>
                <strong>
                  <ScentName name={product.name} />
                </strong>
                <em>{splitDescription(product.description).lead}</em>
                <span>{reason}</span>
                <b>
                  {bottlePrice(product)}
                  {vialOf(product) && (
                    <span className="block">
                      시향용 {vialOf(product)?.priceLabel}
                    </span>
                  )}
                </b>
              </span>
            </Link>
          </li>
        ))}
      </ol>
      <div className="ha-results-actions">
        {vials.length === SET_SIZE && (
          <Button
            size="lg"
            disabled={bag.busy}
            onClick={() =>
              void bag.add(
                vials.map((vial) => vial.id),
                "시향 세트를 장바구니에 담았습니다.",
              )
            }
          >
            시향 세트 {SET_SIZE}종 담기 · {formatMoney(total)}
          </Button>
        )}
        <Button size="lg" variant="outline" asChild>
          <Link
            href={
              "/samples?pick=" +
              found.map(({ product }) => product.id).join(",")
            }
          >
            {vials.length === SET_SIZE
              ? "시향 세트 구성 변경"
              : "시향 세트 직접 고르기"}
          </Link>
        </Button>
        <Link href="/finder" scroll={false}>
          처음부터 다시
        </Link>
      </div>
    </section>
  );
}

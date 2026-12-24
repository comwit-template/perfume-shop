"use client";
import Link from "next/link";
import type { CSSProperties } from "react";
import { formatMoney, type ProductView } from "@/lib/commerce";
import { Button } from "@/lib/components/ui/button";
import {
  bottlePrice,
  findScents,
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
          Your three rooms
        </i>{" "}
        <span>이 세 방에 불을 켰어요</span>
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
                <b>{bottlePrice(product)}</b>
              </span>
            </Link>
          </li>
        ))}
      </ol>
      <div className="ha-results-actions">
        {vials.length > 0 && (
          <Button
            size="lg"
            disabled={bag.busy}
            onClick={() =>
              void bag.add(
                vials.map((vial) => vial.id),
                "시향 세트를 장바구니에 담았어요.",
              )
            }
          >
            시향 병 {vials.length}개 담기 {formatMoney(total)}
          </Button>
        )}
        <Button size="lg" variant="outline" asChild>
          <Link
            href={
              "/samples?pick=" + found.map(({ product }) => product.id).join(",")
            }
          >
            다른 방으로 바꾸기
          </Link>
        </Button>
        <Link href="/finder" scroll={false}>
          처음부터 다시
        </Link>
      </div>
    </section>
  );
}

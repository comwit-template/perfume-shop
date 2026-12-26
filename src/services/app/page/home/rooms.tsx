"use client";
import Link from "next/link";
import { useRef, useState, type CSSProperties } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { ProductView } from "@/lib/commerce";
import { Button } from "@/lib/components/ui/button";
import {
  bottlePrice,
  bottlesOf,
  splitDescription,
  splitName,
  vialOf,
} from "@/lib/scent";
import { storefrontText as text } from "@/lib/ui-text";
import { RoomPhoto } from "@/services/app/_components/room-photo";
import { ScentName } from "@/services/app/_components/scent-name";
import { useAddToBag } from "@/services/app/_components/use-bag";

/**
 * 홈 첫 화면. 방이 옆으로 이어지고 가운데 방에만 불이 켜진다. 옆방을 누르거나 밀면 그 방으로 불이 옮겨 간다.
 * 관리자의 첫 번째 진열에서 불 켠 방 사진이 있는 상품을 순서대로 쓴다.
 */
export function Rooms({ products }: { products: ProductView[] }) {
  const [index, setIndex] = useState(0);
  const drag = useRef<number | null>(null);
  const moved = useRef(false);
  const count = products.length;
  const move = (step: number) =>
    setIndex((now) => (now + step + count) % count);
  /** 가운데에서 몇 칸 떨어졌는지. 끝 방 다음에는 첫 방이 이어진다. */
  const offsetOf = (position: number) => {
    const ahead = (position - index + count) % count;
    return ahead > count / 2 ? ahead - count : ahead;
  };
  const current = products[index];

  return (
    <section
      className="ha-rooms"
      aria-roledescription="carousel"
      aria-label="방"
    >
      <ul
        onPointerDown={(event) => {
          drag.current = event.clientX;
          moved.current = false;
        }}
        onPointerMove={(event) => {
          if (drag.current === null || moved.current) return;
          const distance = event.clientX - drag.current;
          if (Math.abs(distance) < 36) return;
          moved.current = true;
          move(distance < 0 ? 1 : -1);
        }}
        onPointerUp={() => (drag.current = null)}
        onPointerLeave={() => (drag.current = null)}
        onPointerCancel={() => (drag.current = null)}
      >
        {products.map((product, position) => {
          const offset = offsetOf(position);
          const lit = offset === 0;
          const { latin, korean } = splitName(product.name);
          return (
            <li
              key={product.id}
              data-lit={lit || undefined}
              data-next={offset === 1 || undefined}
              data-far={Math.abs(offset) > 3 || undefined}
              style={{ "--offset": offset } as CSSProperties}
            >
              <Link
                href={`/products/${product.id}`}
                draggable={false}
                tabIndex={Math.abs(offset) > 1 ? -1 : undefined}
                aria-current={lit || undefined}
                aria-label={lit ? product.name : `${product.name} 방에 불 켜기`}
                onClick={(event) => {
                  if (lit && !moved.current) return;
                  event.preventDefault();
                  if (!moved.current) setIndex(position);
                  moved.current = false;
                }}
              >
                <RoomPhoto
                  room={product.detail.room}
                  eager={Math.abs(offset) < 2}
                />
                {Math.abs(offset) === 1 && (
                  <span className="ha-rooms-side">
                    {korean || latin} <b>{bottlePrice(product)}</b>
                  </span>
                )}
              </Link>
            </li>
          );
        })}
      </ul>
      <Caption key={current.id} product={current} />
      {count > 1 && (
        <div className="ha-rooms-nav">
          <Button
            variant="plain"
            size="none"
            aria-label={text.previousRoom}
            onClick={() => move(-1)}
          >
            <ArrowLeft />
          </Button>
          <Button
            variant="plain"
            size="none"
            aria-label={text.nextRoom}
            onClick={() => move(1)}
          >
            <ArrowRight />
          </Button>
        </div>
      )}
    </section>
  );
}

function Caption({ product }: { product: ProductView }) {
  const bag = useAddToBag();
  const vial = vialOf(product);
  const bottles = bottlesOf(product);
  const { latin } = splitName(product.name);
  return (
    <div className="ha-rooms-caption" aria-live="polite">
      {/* 이름이 길면 화면 너비에 맞게 글자를 줄인다. */}
      <h2 style={{ "--letters": Math.max(latin.length, 1) } as CSSProperties}>
        <ScentName name={product.name} />
      </h2>
      <p>
        <span>{splitDescription(product.description).lead}</span>
        {bottles.length > 0 && (
          <b>
            {bottles
              .map((sku) =>
                [sku.optionLabel, sku.priceLabel].filter(Boolean).join(" "),
              )
              .join(" · ")}
          </b>
        )}
      </p>
      <div>
        {vial && (
          <Button
            disabled={bag.busy}
            onClick={() =>
              void bag.add([vial.id], "시향용 향수를 장바구니에 담았습니다.")
            }
          >
            시향용 향수 담기 · {vial.priceLabel}
          </Button>
        )}
        <Button variant="outline" asChild>
          <Link href={`/products/${product.id}`}>
            {bottles.length ? "본품 상세" : "향수 상세"}
          </Link>
        </Button>
      </div>
    </div>
  );
}

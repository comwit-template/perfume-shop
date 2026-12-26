"use client";

import Link from "next/link";
import type { ProductView } from "@/lib/commerce";
import { bottlePrice, bottlesOf, splitDescription, vialOf } from "@/lib/scent";
import { Skeleton } from "@/lib/components/ui/skeleton";
import { ScentName } from "./scent-name";

/**
 * 상품 카드(목록·홈 공용). 병 사진에 마우스를 올리면 그 방에 불이 켜진다.
 * 정식 상세 주소로 가는 평범한 `<Link>` 다 — 클릭 액션이 없다. 상세는 detail 모델의 `seed` 가 list 캐시에서 이 항목을 찾아
 * 바로 그린다(state.ai.md → Detail seed).
 */
export function ProductCard({ product }: { product: ProductView }) {
  const image = product.images[0];
  const { lit, color } = product.detail.room;
  const vial = vialOf(product);
  return (
    <Link href={`/products/${product.id}`} className="ha-card">
      <span className="ha-card-photo" style={{ backgroundColor: color }}>
        {image && (
          <img
            src={image.thumb ?? image.url}
            width={image.width}
            height={image.height}
            alt=""
            loading="lazy"
            decoding="async"
          />
        )}
        {lit && (
          <img
            className="ha-card-room"
            src={lit.thumb ?? lit.url}
            width={lit.width}
            height={lit.height}
            alt=""
            loading="lazy"
            decoding="async"
          />
        )}
      </span>
      <strong>
        <ScentName name={product.name} />
      </strong>
      <span className="ha-card-lead">
        {splitDescription(product.description).lead}
      </span>
      <span className="ha-card-price">
        {bottlePrice(product)}
        {vial && bottlesOf(product).length > 0 && (
          <span className="block">시향용 {vial.priceLabel}</span>
        )}
      </span>
    </Link>
  );
}

/** ProductCard 와 같은 자리·크기의 뼈대. 목록·홈 Suspense fallback 이 쓴다. */
export function ProductCardBones() {
  return (
    <div aria-hidden>
      <Skeleton className="aspect-[4/5] w-full" />
      <Skeleton className="mt-4 h-7 w-3/4" />
      <Skeleton className="mt-2 h-4 w-1/2" />
      <Skeleton className="mt-2 h-4 w-20" />
    </div>
  );
}

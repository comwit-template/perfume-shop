"use client";
import { ShoppingBag } from "lucide-react";
import { useBagCount } from "./use-bag";

/** 담은 개수가 붙는 장바구니 아이콘. 머리글과 하단 탭이 함께 쓴다. */
export function BagIcon() {
  const count = useBagCount();
  return (
    <span className="ha-bag">
      <ShoppingBag aria-hidden="true" />
      {count > 0 && <b>{count}</b>}
    </span>
  );
}

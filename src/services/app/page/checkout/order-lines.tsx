"use client";
import { optionName } from "@/lib/scent";
import { formatMoney, type CartView } from "@/lib/commerce";
import { ScentName } from "@/services/app/_components/scent-name";

/** 주문서의 상품과 배송비. 실제 주문서와 견본 주문서가 함께 쓴다. */
export function OrderLines({
  items,
  shippingFee,
}: Pick<CartView, "items" | "shippingFee">) {
  return (
    <>
      {items.map((line) => (
        <div
          key={line.skuId}
          className="ha-order-line"
        >
          <span>
            <ScentName name={line.name} />
            <small className="block text-muted-foreground">
              {optionName(line.optionLabel)} × {line.quantity}
            </small>
          </span>
          <b className="font-medium">{formatMoney(line.unitPrice * line.quantity)}</b>
        </div>
      ))}
      <div className="ha-order-line">
        배송비<b className="font-medium">{shippingFee ? formatMoney(shippingFee) : "무료"}</b>
      </div>
    </>
  );
}

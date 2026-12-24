"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import type { ProductView, SkuView } from "@/lib/commerce";
import { formatMoney } from "@/lib/commerce";
import { bottlePrice, isVial, vialOf } from "@/lib/scent";
import { useCart } from "@/services/app/state/cart";
import { useUser } from "@/services/app/state/user";
import { Stepper } from "@/services/app/_components/stepper";
import { Button } from "@/lib/components/ui/button";
import { Alert } from "@/lib/components/ui/alert";
import {
  BottomSheet,
  BottomSheetContent,
  BottomSheetHeader,
  BottomSheetTitle,
} from "@/lib/components/ui/bottom-sheet";
const swatchColor = (product: ProductView, sku: SkuView) =>
  product.detail.swatches.find(
    ({ value, color }) =>
      color && sku.options.some((option) => option.value === value),
  )?.color;
export function Purchase({
  product,
  mobile,
  onSelect,
}: {
  product: ProductView;
  mobile: boolean;
  onSelect?(sku: SkuView): void;
}) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  // 처음에는 살 수 있는 가장 작은 병을 골라 둔다. 시향 병은 직접 고른다.
  const [skuId, setSkuId] = useState(
    () =>
      product.skus
        .filter((item) => item.active && item.available > 0 && !isVial(item))
        .toSorted((a, b) => a.price - b.price)[0]?.id ?? "",
  );
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const cart = useCart((s) => ({
    busy: s.isSaving,
    error: s.error,
    actions: s.actions,
  }));
  const me = useUser((s) => s.me.data);
  const sku = product.skus.find((item) => item.id === skuId);
  const canBuy = product.skus.some((item) => item.active && item.available > 0);
  const ready =
    sku?.active &&
    !cart.busy &&
    quantity >= 1 &&
    quantity <= Math.min(99, sku.available);
  async function submit(buy: boolean) {
    if (!sku || !ready) return;
    if (await cart.actions.add(sku.id, quantity)) {
      setAdded(true);
      setOpen(false);
      if (buy) router.push("/cart");
    }
  }
  const done = added && (
    <p role="status" className="ha-added">
      장바구니에 담았어요. <Link href="/cart">장바구니 보기</Link>
    </p>
  );
  const options = (
    <div className="shop-options">
      <fieldset disabled={cart.busy}>
        <legend>{product.skus[0]?.options[0]?.name ?? "옵션"}</legend>
        <div className="ha-sizes">
          {product.skus.map((item) => {
            const soldOut = !item.active || item.available < 1;
            return (
              <Button
                key={item.id}
                variant="plain"
                size="none"
                aria-pressed={skuId === item.id}
                disabled={soldOut}
                onClick={() => {
                  setSkuId(item.id);
                  setQuantity(1);
                  setAdded(false);
                  onSelect?.(item);
                }}
              >
                {swatchColor(product, item) && (
                  <span
                    aria-hidden="true"
                    className="ha-dot"
                    style={{ background: swatchColor(product, item) }}
                  />
                )}
                <span>{item.optionLabel || item.code}</span>{" "}
                <b>{soldOut ? "품절" : item.priceLabel}</b>
              </Button>
            );
          })}
        </div>
      </fieldset>
      {sku && (
        <div className="ha-total">
          <Stepper
            label="수량"
            count={quantity}
            max={sku.available}
            disabled={cart.busy}
            onChange={setQuantity}
          />
          <strong>{formatMoney(sku.price * quantity)}</strong>
        </div>
      )}
      {cart.error && <Alert tone="destructive">{cart.error}</Alert>}
      {done}
      {!me ? (
        <Button size="lg" asChild>
          <Link href="/login">로그인하고 구매하기</Link>
        </Button>
      ) : (
        <div className="shop-purchase-actions">
          <Button
            size="lg"
            variant="outline"
            disabled={!ready}
            onClick={() => void submit(false)}
          >
            장바구니
          </Button>
          <Button
            size="lg"
            disabled={!ready}
            onClick={() => void submit(true)}
          >
            구매하기
          </Button>
        </div>
      )}
      {vialOf(product) && (
        <Link className="ha-try" href={`/samples?pick=${product.id}`}>
          처음이라면 시향 세트로 먼저 맡아 보기
        </Link>
      )}
    </div>
  );
  return mobile ? (
    <>
      {done}
      <div className="shop-buy-bar">
        <span>{bottlePrice(product)}</span>
        <Button size="lg" disabled={!canBuy} onClick={() => setOpen(true)}>
          {canBuy ? "옵션 선택" : "품절"}
        </Button>
      </div>
      <BottomSheet open={open} onOpenChange={setOpen}>
        <BottomSheetContent>
          <BottomSheetHeader>
            <BottomSheetTitle>{product.name}</BottomSheetTitle>
          </BottomSheetHeader>
          <div className="min-h-0 overflow-y-auto px-5 pb-6">{options}</div>
        </BottomSheetContent>
      </BottomSheet>
    </>
  ) : (
    options
  );
}

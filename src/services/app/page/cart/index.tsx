"use client";
import { optionName } from "@/lib/scent";
import Link from "next/link";
import { X } from "lucide-react";
import { formatMoney } from "@/lib/commerce";
import { useHydrated } from "@/lib/use-hydrated";
import { useCart } from "@/services/app/state/cart";
import { useUser } from "@/services/app/state/user";
import { AppScreen } from "@/lib/components/ui/app-screen";
import { Button } from "@/lib/components/ui/button";
import { Alert } from "@/lib/components/ui/alert";
import { ScentName } from "@/services/app/_components/scent-name";
import { Stepper } from "@/services/app/_components/stepper";
export default function Cart() {
  const me = useUser((s) => s.me.data);
  return (
    <AppScreen>
      <main className="shop-section ha-cart">
        <h1 className="shop-page-title">
          <ScentName name="Your bag 장바구니" />
        </h1>
        {me ? (
          <CartItems userId={me.id} />
        ) : (
          <Button asChild>
            <Link href="/login">로그인하고 장바구니 보기</Link>
          </Button>
        )}
      </main>
    </AppScreen>
  );
}
function CartItems({ userId }: { userId: string }) {
  const state = useCart((s) => ({
    cart: s.cart.load(userId),
    error: s.error,
    busy: s.isSaving,
    actions: s.actions,
  }));
  const hydrated = useHydrated();
  const cart = hydrated ? state.cart.data : null;
  if (state.cart.isError)
    return (
      <Alert tone="destructive">
        장바구니를 불러오지 못했습니다.
        <Button onClick={() => void state.actions.refresh()}>다시 시도</Button>
      </Alert>
    );
  if (!cart) return <p role="status">장바구니를 불러오는 중…</p>;
  if (!cart.items.length)
    return (
      <div className="shop-empty">
        <p>장바구니가 비어 있습니다.</p>
        <div className="flex flex-wrap gap-3">
          <Button asChild>
            <Link href="/finder">향 찾기</Link>
          </Button>
          <Button variant="outline" asChild>
            <Link href="/products">향수 둘러보기</Link>
          </Button>
        </div>
      </div>
    );
  return (
    <>
      {state.error && <Alert tone="destructive">{state.error}</Alert>}
      <div className="ha-cart-columns">
        <ul className="shop-cart-list">
          {cart.items.map((item) => (
            <li key={item.skuId}>
              {item.image && (
                <Link href={`/products/${item.productId}`} tabIndex={-1}>
                  <img
                    src={item.image.thumb ?? item.image.url}
                    width={item.image.width}
                    height={item.image.height}
                    alt=""
                  />
                </Link>
              )}
              <div>
                <h2>
                  <Link href={`/products/${item.productId}`}>
                    <ScentName name={item.name} />
                  </Link>
                </h2>
                <p>
                  {optionName(item.optionLabel)} · {item.priceLabel}
                </p>
                {!item.purchasable && (
                  <p className="text-destructive">품절 또는 구매 불가</p>
                )}
                <Stepper
                  label={`${item.name} 수량`}
                  count={item.quantity}
                  max={item.available}
                  disabled={state.busy}
                  onChange={(quantity) =>
                    void state.actions.setQuantity(item.skuId, quantity)
                  }
                />
              </div>
              <strong>{formatMoney(item.unitPrice * item.quantity)}</strong>
              <Button
                variant="plain"
                size="none"
                aria-label={`${item.name} ${item.optionLabel} 빼기`}
                disabled={state.busy}
                onClick={() => void state.actions.setQuantity(item.skuId, 0)}
              >
                <X />
              </Button>
            </li>
          ))}
        </ul>
        <div className="shop-cart-total">
          <dl>
            <div>
              <dt>상품 금액</dt>
              <dd>{formatMoney(cart.subtotal)}</dd>
            </div>
            <div>
              <dt>배송비</dt>
              <dd>
                {cart.shippingFee ? formatMoney(cart.shippingFee) : "무료"}
              </dd>
            </div>
            <div>
              <dt>총 주문 금액</dt>
              <dd>{cart.totalLabel}</dd>
            </div>
          </dl>
          {state.busy || cart.items.some((item) => !item.purchasable) ? (
            <Button size="lg" disabled>
              주문서 보기
            </Button>
          ) : (
            <Button size="lg" asChild>
              <Link href="/checkout">주문서 보기</Link>
            </Button>
          )}
        </div>
      </div>
    </>
  );
}

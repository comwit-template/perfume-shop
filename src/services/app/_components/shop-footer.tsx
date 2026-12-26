import Link from "next/link";
import { shopInfo } from "@/lib/shop-info";
import { sampleShop } from "@/lib/shop-mode";
import { storefrontText as text } from "@/lib/ui-text";

/** 가게 정보. 내용은 `src/lib/shop-info.ts` 에서 고친다. */
export function ShopFooter() {
  return (
    <footer className="shop-footer">
      <strong>{shopInfo.englishName || shopInfo.name}</strong>
      <div>
        <nav aria-label="아래 메뉴">
          <Link href="/products">{text.pages.products}</Link>
          <Link href="/finder">{text.pages.finder}</Link>
          <Link href="/samples">{text.pages.samples}</Link>
          <Link href="/account/orders">{text.pages.orders}</Link>
        </nav>
        {!sampleShop && (
          <>
            <p>
              {shopInfo.phone}
              {shopInfo.hours && <> · {shopInfo.hours}</>}
              <br />
              {shopInfo.email}
            </p>
            <p>
              {shopInfo.company} · 대표 {shopInfo.owner}
              <br />
              사업자등록번호 {shopInfo.businessNumber} · 통신판매업{" "}
              {shopInfo.mailOrderNumber}
              <br />
              {shopInfo.address}
            </p>
          </>
        )}
      </div>
      {sampleShop && (
        <small>
          주문 체험에서는 실제 주문을 접수하지 않으며 결제와 배송도 없습니다.
        </small>
      )}
    </footer>
  );
}

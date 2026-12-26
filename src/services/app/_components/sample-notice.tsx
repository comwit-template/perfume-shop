import Link from "next/link";
import { Button } from "@/lib/components/ui/button";

/** 견본 상점에서 로그인·가입·결제 결과 주소로 바로 들어왔을 때 보여 준다. */
export function SampleNotice({ title }: { title: string }) {
  return (
    <main className="shop-auth">
      <h1 className="shop-page-title">{title}</h1>
      <p className="mb-6 text-body text-soft-foreground">
        로그인 없이 주문을 체험할 수 있습니다. 장바구니와 체험 내역은 이
        브라우저에만 저장하며 실제 결제나 배송은 없습니다.
      </p>
      <Button asChild>
        <Link href="/products">상품 둘러보기</Link>
      </Button>
    </main>
  );
}

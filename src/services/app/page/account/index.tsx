"use client";
import Link from "next/link";
import { useUser } from "@/services/app/state/user";
import { DetailScreen } from "@/lib/components/ui/app-screen";
import { Button } from "@/lib/components/ui/button";
import { sampleShop } from "@/lib/shop-mode";
export default function Account() {
  const user = useUser((s) => ({
    me: s.me.data,
    busy: s.isLoading,
    actions: s.actions,
  }));
  return (
    <DetailScreen fallback="/" title="내 계정">
      <main className="shop-section ha-narrow">
        <h1 className="shop-page-title">내 계정</h1>
        {user.me ? (
          <div className="space-y-6">
            <p className="text-title-md">{user.me.name}</p>
            <Button asChild>
              <Link href="/account/orders">주문 내역</Link>
            </Button>
            {sampleShop ? (
              <p className="text-body-sm text-soft-foreground">
                이 브라우저에서 체험한 최근 주문 10건까지 확인할 수 있습니다.
              </p>
            ) : (
              <Button
                variant="outline"
                disabled={user.busy}
                onClick={() => void user.actions.signOut()}
              >
                로그아웃
              </Button>
            )}
          </div>
        ) : (
          <div className="flex gap-3">
            <Button asChild>
              <Link href="/login">로그인</Link>
            </Button>
            <Button variant="outline" asChild>
              <Link href="/signup">회원가입</Link>
            </Button>
          </div>
        )}
      </main>
    </DetailScreen>
  );
}

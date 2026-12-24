"use client";
import { useRouter } from "next/navigation";
import { useHydrated } from "@/lib/use-hydrated";
import { toast } from "@/lib/components/ui/toast";
import { useCart } from "@/services/app/state/cart";
import { useUser } from "@/services/app/state/user";

/** 장바구니에 든 전체 개수. 로그인하지 않았으면 0이다. */
export function useBagCount() {
  const hydrated = useHydrated();
  const me = useUser((s) => s.me.data);
  const { cart } = useCart((s) => ({ cart: me ? s.cart.load(me.id) : null }));
  if (!hydrated) return 0;
  return cart?.data?.items.reduce((sum, line) => sum + line.quantity, 0) ?? 0;
}

/** 화면 어디서나 바로 담는다. 실제 상점에서 로그인하지 않았으면 로그인 화면으로 보낸다. */
export function useAddToBag() {
  const router = useRouter();
  const me = useUser((s) => s.me.data);
  const { busy, actions } = useCart((s) => ({
    busy: s.isSaving,
    actions: s.actions,
  }));
  async function add(skuIds: string[], message: string) {
    if (!me) {
      router.push("/login");
      return false;
    }
    const error = await actions.addAll(skuIds);
    if (error) toast.error(error);
    else
      toast.success(message, {
        action: { label: "보기", onClick: () => router.push("/cart") },
      });
    return !error;
  }
  return { busy, add };
}

import { House, KeyRound, Lamp, LayoutGrid } from "lucide-react";
import type { AppTab } from "@/lib/components/ui/tab-bar";
import { BagIcon } from "@/services/app/_components/bag-icon";

/**
 * The single tab definition, passed to <AppShell tabs={APP_TABS}> in layout/client.tsx.
 * Array order controls tab order and transition direction; do not duplicate this list.
 * Each tab corresponds to a page.tsx under src/app/(app)/(top-level)/.
 */
export const APP_TABS: readonly AppTab[] = [
  { href: "/", label: "홈", icon: House },
  { href: "/products", label: "향수", icon: LayoutGrid },
  { href: "/finder", label: "향 찾기", icon: Lamp },
  { href: "/samples", label: "시향 세트", icon: KeyRound },
  { href: "/cart", label: "장바구니", icon: BagIcon },
];

/** Tab hrefs in order, for custom rules: appTransitions(APP_TAB_PATHS, { transitions }). */
export const APP_TAB_PATHS: readonly string[] = APP_TABS.map((tab) => tab.href);

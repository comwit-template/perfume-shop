"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Search, UserRound } from "lucide-react";
import { useMobile } from "@comwit/ui";
import { shopInfo } from "@/lib/shop-info";
import { storefrontText as text } from "@/lib/ui-text";
import { BagIcon } from "@/services/app/_components/bag-icon";

const MENU = [
  ["/products", text.pages.products],
  ["/finder", text.pages.finder],
  ["/samples", text.pages.samples],
] as const;

// Non-tab desktop routes have no mobile back bar. Keep their navigation in the group.
export function DesktopShopNavigation() {
  const { isMobile, detected } = useMobile();
  return detected && !isMobile ? <StoreNavigation showMenu /> : null;
}

export function ShopHeader() {
  const { isMobile } = useMobile();
  return <StoreNavigation showMenu={!isMobile} />;
}

function StoreNavigation({ showMenu }: { showMenu: boolean }) {
  const path = usePathname();
  return (
    <header className="shop-header" data-menu={showMenu || undefined}>
      {showMenu && (
        <nav aria-label="쇼핑 메뉴">
          {MENU.map(([href, name]) => (
            <Link
              key={href}
              href={href}
              aria-current={path === href ? "page" : undefined}
            >
              {name}
            </Link>
          ))}
        </nav>
      )}
      <Link href="/" className="shop-wordmark" aria-label={shopInfo.name}>
        {shopInfo.englishName || shopInfo.name}
      </Link>
      <div className="ha-tools">
        <Link href="/products#search" aria-label={text.searchProducts}>
          <Search />
        </Link>
        <Link href="/account" aria-label={text.pages.account}>
          <UserRound />
        </Link>
        {showMenu && (
          <Link href="/cart" aria-label={text.pages.cart}>
            <BagIcon />
          </Link>
        )}
      </div>
    </header>
  );
}

"use client";
import Link from "next/link";
import { useMobile } from "@comwit/ui";
import type { ReactNode } from "react";
import { BannerRail } from "./banner-rail";
import { FinderEntry } from "./finder-entry";
import { Rooms } from "./rooms";
import { useCatalog } from "@/services/app/state/catalog";
import { ProductCard } from "@/services/app/_components/product-card";
import { ScentName } from "@/services/app/_components/scent-name";
import { ShopFooter } from "@/services/app/_components/shop-footer";

export function HomeContent({ newArrivals }: { newArrivals: ReactNode }) {
  const { isMobile } = useMobile();
  const home = useCatalog((s) => s.home.suspend()).data;
  if (!home) return null;
  const rooms =
    home.collections[0]?.products.filter(({ detail }) => detail.room.lit) ?? [];
  // 방 사진이 없는 가게에서는 첫 진열도 상품 줄로 보여 준다.
  const [first, ...rest] = home.collections.slice(rooms.length ? 1 : 0);
  return (
    <main className="shop-home">
      <h1 className="sr-only">{home.name}</h1>
      {rooms.length > 0 && <Rooms products={rooms} />}
      {isMobile && rooms.length > 0 && <FinderEntry />}
      {!rooms.length && home.banners.length > 0 && (
        <BannerRail banners={home.banners} />
      )}
      {first && <Collection collection={first} />}
      {rooms.length > 0 && home.banners.length > 0 && (
        <BannerRail banners={home.banners} />
      )}
      {rest.map((collection, index) => (
        <Collection key={collection.title + index} collection={collection} />
      ))}
      {!home.collections.length && newArrivals}
      {!isMobile && rooms.length > 0 && <FinderEntry />}
      {home.categories.length > 0 && (
        <nav aria-label="상품 카테고리" className="shop-categories">
          {home.categories.map((category) => (
            <Link key={category.id} href={`/products?category=${category.id}`}>
              {category.image && (
                <img
                  src={category.image.thumb ?? category.image.url}
                  width={category.image.width}
                  height={category.image.height}
                  alt=""
                  loading="lazy"
                />
              )}
              <span>{category.name}</span>
            </Link>
          ))}
        </nav>
      )}
      <ShopFooter />
    </main>
  );
}

function Collection({
  collection,
}: {
  collection: {
    title: string;
    image?: { url: string; width: number; height: number };
    products: Parameters<typeof ProductCard>[0]["product"][];
  };
}) {
  return (
    <section className="shop-section">
      <h2>
        <ScentName name={collection.title} />
      </h2>
      <ul className="shop-product-grid">
        {collection.image && (
          <li className="shop-section-photo">
            <img
              src={collection.image.url}
              width={collection.image.width}
              height={collection.image.height}
              alt=""
              loading="lazy"
            />
          </li>
        )}
        {collection.products.map((product) => (
          <li key={product.id}>
            <ProductCard product={product} />
          </li>
        ))}
      </ul>
    </section>
  );
}

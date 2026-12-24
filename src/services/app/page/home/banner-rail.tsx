"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Button } from "@/lib/components/ui/button";
import { storefrontText as text } from "@/lib/ui-text";
import type { StorefrontView } from "@/lib/storefront";

export function BannerRail({
  banners,
}: {
  banners: StorefrontView["banners"];
}) {
  const rail = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const current = Math.min(index, banners.length - 1);
  function step(direction: number) {
    const el = rail.current;
    if (!el?.clientWidth) return;
    const next = (current + direction + banners.length) % banners.length;
    el.scrollTo({
      left: next * el.clientWidth,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "instant"
        : "smooth",
    });
  }
  return (
    <section aria-label={text.banners} className="relative">
      <div
        className="shop-banners"
        ref={rail}
        onScroll={(event) => {
          const el = event.currentTarget;
          if (el.clientWidth)
            setIndex(Math.max(0, Math.round(el.scrollLeft / el.clientWidth)));
        }}
      >
        {banners.map((banner, i) => (
          <Link
            key={banner.image.url + i}
            href={banner.href}
            className="shop-banner"
            data-titled={banner.title ? true : undefined}
            data-portrait={
              banner.image.height > banner.image.width || undefined
            }
            style={{ background: banner.color }}
          >
            {banner.title && (
              <span className="shop-banner-text">
                <strong>{banner.title}</strong>
                {banner.text && <span>{banner.text}</span>}
              </span>
            )}
            <picture>
              {banner.mobileImage && (
                <source
                  media="(max-width: 768px)"
                  srcSet={banner.mobileImage.url}
                  width={banner.mobileImage.width}
                  height={banner.mobileImage.height}
                />
              )}
              <img
                src={banner.image.url}
                width={banner.image.width}
                height={banner.image.height}
                alt={banner.title ? "" : banner.alt}
                loading="lazy"
              />
            </picture>
          </Link>
        ))}
      </div>
      {banners.length > 1 && (
        <div className="shop-banner-nav">
          <Button
            variant="plain"
            size="none"
            aria-label={text.previousBanner}
            onClick={() => step(-1)}
          >
            <ArrowLeft />
          </Button>
          <span aria-live="polite" className="text-caption tabular-nums">
            {current + 1} / {banners.length}
          </span>
          <Button
            variant="plain"
            size="none"
            aria-label={text.nextBanner}
            onClick={() => step(1)}
          >
            <ArrowRight />
          </Button>
        </div>
      )}
    </section>
  );
}

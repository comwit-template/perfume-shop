import type { Metadata } from "next";
import Products from "@/services/app/page/products";

export const metadata: Metadata = {
  title: "향수",
  description: "방마다 하나씩, 호텔의 모든 향수를 골라요.",
};

export default function Page({ searchParams }: PageProps<"/products">) {
  return <Products searchParams={searchParams} />;
}

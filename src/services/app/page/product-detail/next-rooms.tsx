"use client";
import { useCatalog } from "@/services/app/state/catalog";
import { ProductCard } from "@/services/app/_components/product-card";

/** 목록 순서로 이어지는 다음 방 네 곳. */
export function NextRooms({ productId }: { productId: string }) {
  const items = useCatalog((s) =>
    s.list.suspend({
      filter: { search: "", status: "" },
      pageable: { page: 1, limit: 100 },
    }),
  ).data.items;
  const at = items.findIndex((product) => product.id === productId);
  const next = [...items.slice(at + 1), ...items.slice(0, Math.max(at, 0))]
    .filter((product) => product.id !== productId)
    .slice(0, 4);
  if (!next.length) return null;
  return (
    <section className="shop-section ha-next">
      <h2>
        <i className="ha-latin" lang="en">
          Next door
        </i>{" "}
        <span className="ha-korean">옆방의 향</span>
      </h2>
      <ul className="shop-product-grid">
        {next.map((product) => (
          <li key={product.id}>
            <ProductCard product={product} />
          </li>
        ))}
      </ul>
    </section>
  );
}

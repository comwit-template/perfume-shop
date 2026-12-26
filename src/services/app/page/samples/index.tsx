"use client";
import { Suspense, use, useState, type CSSProperties } from "react";
import { Check, Plus, X } from "lucide-react";
import { AppScreen } from "@/lib/components/ui/app-screen";
import { Button } from "@/lib/components/ui/button";
import { formatMoney, type ProductView } from "@/lib/commerce";
import {
  isVial,
  SET_SIZE,
  splitDescription,
  VIAL,
  vialOf,
} from "@/lib/scent";
import { useCatalog } from "@/services/app/state/catalog";
import { ScentName } from "@/services/app/_components/scent-name";
import { ShopFooter } from "@/services/app/_components/shop-footer";
import { useAddToBag } from "@/services/app/_components/use-bag";

type Props = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export default function Samples({ searchParams }: Props) {
  return (
    <AppScreen>
      <main className="ha-samples">
        <header>
          <h1>
            <i className="ha-latin" lang="en">
              Three keys
            </i>{" "}
            <span>시향 세트 · 세 가지 향을 한 병씩</span>
          </h1>
        </header>
        <Suspense>
          <Route searchParams={searchParams} />
        </Suspense>
      </main>
      <ShopFooter />
    </AppScreen>
  );
}

const photoOf = (product: ProductView) =>
  product.images.find(
    ({ url }) =>
      url === product.detail.swatches.find((s) => s.value === VIAL)?.image,
  ) ?? product.images[0];

function Route({ searchParams }: Props) {
  const { pick } = use(searchParams);
  return (
    <Suspense>
      <Builder key={String(pick ?? "")} pick={String(pick ?? "")} />
    </Suspense>
  );
}

function Builder({ pick }: { pick: string }) {
  const products = useCatalog((s) =>
    s.list.suspend({
      filter: { search: "", status: "" },
      pageable: { page: 1, limit: 100 },
    }),
  ).data.items.filter((product) => product.skus.some(isVial));
  const [chosen, setChosen] = useState<string[]>(() =>
    [...new Set(pick.split(","))]
      .filter((id) => products.some((p) => p.id === id && vialOf(p)))
      .slice(0, SET_SIZE),
  );
  const bag = useAddToBag();
  const picked = chosen.flatMap(
    (id) => products.find((product) => product.id === id) ?? [],
  );
  const vials = picked.flatMap((product) => vialOf(product) ?? []);
  const total = vials.reduce((sum, vial) => sum + vial.price, 0);
  const left = SET_SIZE - picked.length;
  const toggle = (id: string) =>
    setChosen((now) =>
      now.includes(id)
        ? now.filter((value) => value !== id)
        : now.length < SET_SIZE
          ? [...now, id]
          : now,
    );

  if (!products.length)
    return <p className="ha-samples-empty">지금은 고를 수 있는 시향용 향수가 없습니다.</p>;
  return (
    <div className="ha-builder">
      <div className="ha-tray">
        <ol aria-label="고른 향">
          {Array.from({ length: SET_SIZE }, (_, index) => {
            const product = picked[index];
            const photo = product && photoOf(product);
            return (
              <li key={product?.id ?? "empty-" + index}>
                {product ? (
                  <Button
                    variant="plain"
                    size="none"
                    aria-label={`${product.name} 빼기`}
                    onClick={() => toggle(product.id)}
                  >
                    {photo && (
                      <img
                        src={photo.url}
                        width={photo.width}
                        height={photo.height}
                        alt=""
                      />
                    )}
                    <ScentName name={product.name} />
                    <X />
                  </Button>
                ) : (
                  <span aria-label={`${index + 1}번째 빈자리`}>
                    <i className="ha-latin">{index + 1}</i>
                  </span>
                )}
              </li>
            );
          })}
        </ol>
        <Button
          size="lg"
          disabled={vials.length !== SET_SIZE || bag.busy}
          onClick={async () => {
            const added = await bag.add(
              vials.map((vial) => vial.id),
              "시향 세트를 장바구니에 담았습니다.",
            );
            if (added) setChosen([]);
          }}
        >
          {left > 0
            ? `${left}종 더 선택`
            : `시향 세트 담기 · ${formatMoney(total)}`}
        </Button>
      </div>
      <ul className="ha-keys">
        {products.map((product) => {
          const vial = vialOf(product);
          const on = chosen.includes(product.id);
          return (
            <li
              key={product.id}
              style={{ "--room": product.detail.room.color } as CSSProperties}
            >
              <Button
                variant="plain"
                size="none"
                aria-pressed={on}
                aria-label={`${product.name} 시향 병`}
                disabled={!vial || (!on && left === 0)}
                onClick={() => toggle(product.id)}
              >
                <strong>
                  <ScentName name={product.name} />
                </strong>
                <span>{splitDescription(product.description).lead}</span>
                <b>{vial?.priceLabel ?? "품절"}</b>
                {on ? <Check /> : <Plus />}
              </Button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

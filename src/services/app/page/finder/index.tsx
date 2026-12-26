"use client";
import Link from "next/link";
import { Suspense, use } from "react";
import { AppScreen } from "@/lib/components/ui/app-screen";
import {
  SCENT_TIMES,
  SCENT_WEATHERS,
  type ProductView,
} from "@/lib/commerce";
import type { ScentAnswers } from "@/lib/scent";
import { useCatalog } from "@/services/app/state/catalog";
import { RoomPhoto } from "@/services/app/_components/room-photo";
import { ScentName } from "@/services/app/_components/scent-name";
import { Results } from "./results";
import { WindowQuestion } from "./window-question";
import { windowPhoto } from "./window";

type Props = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

/** 향 찾기. 답은 주소에 남아 뒤로 가기와 공유가 그대로 된다. */
export default function Finder({ searchParams }: Props) {
  return (
    <AppScreen className="ha-night">
      <main className="ha-finder">
        <Suspense>
          <Route searchParams={searchParams} />
        </Suspense>
      </main>
    </AppScreen>
  );
}

function hrefOf(answers: ScentAnswers) {
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(answers))
    if (value) params.set(key, value);
  return params.size ? "/finder?" + params : "/finder";
}

function Route({ searchParams }: Props) {
  const { time, weather, room } = use(searchParams);
  return (
    <Suspense>
      <Steps query={{ time, weather, room }} />
    </Suspense>
  );
}

function Steps({ query }: { query: Awaited<Props["searchParams"]> }) {
  const products = useCatalog((s) =>
    s.list.suspend({
      filter: { search: "", status: "" },
      pageable: { page: 1, limit: 100 },
    }),
  ).data.items.filter(({ detail }) => detail.room.lit);
  const time = SCENT_TIMES.find((value) => value === query.time);
  const weather = SCENT_WEATHERS.find((value) => value === query.weather);
  const room = products.find((product) => product.id === query.room)?.id;

  return (
    <>
      <Trail time={time} weather={weather} />
      {!time ? (
        <WindowQuestion
          key="time"
          latin="What time is it?"
          title="언제 뿌릴 향을 찾으세요?"
          initial="저녁"
          options={SCENT_TIMES.map((value) => ({
            value,
            href: hrefOf({ time: value }),
            photo: windowPhoto(value, "맑음"),
          }))}
        />
      ) : !weather ? (
        <WindowQuestion
          key="weather"
          latin="And the weather?"
          title="어떤 날씨를 떠올리셨나요?"
          initial="맑음"
          options={SCENT_WEATHERS.map((value) => ({
            value,
            href: hrefOf({ time, weather: value }),
            photo: windowPhoto(time, value),
          }))}
        />
      ) : !room ? (
        <Doors
          products={products}
          hrefOf={(id) => hrefOf({ time, weather, room: id })}
        />
      ) : (
        <Results products={products} answers={{ time, weather, room }} />
      )}
    </>
  );
}

/** 지금까지 고른 답. 누르면 그 질문으로 돌아간다. */
function Trail({ time, weather }: ScentAnswers) {
  if (!time) return null;
  return (
    <nav className="ha-trail" aria-label="고른 답">
      <Link href={hrefOf({})} scroll={false}>
        {time}
      </Link>
      {weather && (
        <Link href={hrefOf({ time })} scroll={false}>
          {weather}
        </Link>
      )}
    </nav>
  );
}

function Doors({
  products,
  hrefOf,
}: {
  products: ProductView[];
  hrefOf(id: string): string;
}) {
  return (
    <section className="ha-doors">
      <h1>
        <i className="ha-latin" lang="en">
          Which room?
        </i>{" "}
        <span>어느 방에 머물고 싶어요?</span>
      </h1>
      <ul>
        {products.map((product) => (
          <li key={product.id}>
            <Link href={hrefOf(product.id)} scroll={false}>
              <RoomPhoto room={product.detail.room} eager />
              <strong>
                <ScentName name={product.name} />
              </strong>
            </Link>
          </li>
        ))}
      </ul>
      {!products.length && (
        <p>지금은 추천할 향수가 없습니다. <Link href="/products">전체 향수 보기</Link></p>
      )}
    </section>
  );
}

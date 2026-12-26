"use client";
import Link from "next/link";
import { SCENT_TIMES } from "@/lib/commerce";
import { windowPhoto } from "@/services/app/page/finder/window";

/** 홈에서 향 찾기의 첫 질문에 바로 답한다. */
export function FinderEntry() {
  return (
    <section className="ha-finder-entry">
      <h2>
        <i className="ha-latin" lang="en">
          What time is it?
        </i>{" "}
        <span>언제 뿌릴 향을 찾으세요?</span>
      </h2>
      <p>시간대와 날씨, 마음에 드는 방에 맞춰 세 가지 향을 추천합니다.</p>
      <ul>
        {SCENT_TIMES.map((time) => (
          <li key={time}>
            <Link href={`/finder?time=${encodeURIComponent(time)}`}>
              <img
                src={windowPhoto(time, "맑음")}
                width={960}
                height={1200}
                alt=""
                loading="lazy"
              />
              <span>{time}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

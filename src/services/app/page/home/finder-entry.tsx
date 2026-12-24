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
        <span>지금 창밖이 어때요?</span>
      </h2>
      <p>시간, 날씨, 머물고 싶은 방을 고르면 어울리는 향 세 개를 찾아요.</p>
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

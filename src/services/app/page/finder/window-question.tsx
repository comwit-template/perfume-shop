"use client";
import Link from "next/link";
import { useState } from "react";

/** 창밖 사진 하나와 답 네 개. 답에 마우스를 올리거나 초점을 두면 창밖이 먼저 바뀐다. */
export function WindowQuestion({
  latin,
  title,
  initial,
  options,
}: {
  latin: string;
  title: string;
  initial: string;
  options: { value: string; href: string; photo: string }[];
}) {
  const [shown, setShown] = useState(initial);
  return (
    <section className="ha-question">
      <div className="ha-window" aria-hidden="true">
        {options.map(({ value, photo }) => (
          <img
            key={value}
            src={photo}
            width={960}
            height={1200}
            alt=""
            data-shown={value === shown || undefined}
          />
        ))}
      </div>
      <div className="ha-question-body">
        <h1>
          <i className="ha-latin" lang="en">
            {latin}
          </i>{" "}
          <span>{title}</span>
        </h1>
        <ul>
          {options.map(({ value, href }) => (
            <li key={value}>
              <Link
                href={href}
                scroll={false}
                onPointerEnter={() => setShown(value)}
                onFocus={() => setShown(value)}
              >
                {value}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

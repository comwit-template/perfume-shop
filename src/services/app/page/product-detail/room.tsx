"use client";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import type { ProductView } from "@/lib/commerce";
import { splitDescription } from "@/lib/scent";
import { RoomPhoto } from "@/services/app/_components/room-photo";

/** 향이 있는 방. 화면에 들어오면 불이 켜진다. 이어서 첫 향부터 남는 향까지 불빛이 점점 낮아진다. */
export function Room({ product }: { product: ProductView }) {
  const { room, scenes } = product.detail;
  const { body } = splitDescription(product.description);
  const frame = useRef<HTMLDivElement>(null);
  const [lit, setLit] = useState(false);
  useEffect(() => {
    if (!frame.current) return;
    const watch = new IntersectionObserver(
      ([entry]) => entry.isIntersecting && setLit(true),
      { threshold: 0.35 },
    );
    watch.observe(frame.current);
    return () => watch.disconnect();
  }, []);
  if (!room.lit && !scenes.length) return null;
  return (
    <div
      className="ha-room"
      style={{ "--room": room.color } as CSSProperties}
    >
      {room.lit && (
        <section
          className="ha-room-intro"
          ref={frame}
          data-lit={lit || undefined}
        >
          <RoomPhoto room={room} />
          <div>
            {room.number && (
              <i className="ha-latin ha-room-number">{room.number}</i>
            )}
            <p>{body}</p>
          </div>
        </section>
      )}
      {scenes.length > 0 && (
        <ol className="ha-notes">
          {scenes.map(({ image, label, title, text }, index) => (
            <li key={image.url + index}>
              <img
                src={image.url}
                width={image.width}
                height={image.height}
                alt={title}
                loading="lazy"
              />
              {label && <small>{label}</small>}
              {title && <h2>{title}</h2>}
              {text && <p>{text}</p>}
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}

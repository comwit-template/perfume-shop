import type { ProductView } from "@/lib/commerce";

/** 불을 켠 방과 끈 방을 겹쳐 둔다. 끈 사진이 없으면 켠 사진을 어둡게 보여 준다. */
export function RoomPhoto({
  room,
  eager,
}: {
  room: ProductView["detail"]["room"];
  eager?: boolean;
}) {
  const { lit, dark } = room;
  if (!lit) return null;
  const loading = eager ? "eager" : "lazy";
  return (
    <span className="ha-room-photo" data-dim={dark ? undefined : true}>
      {dark && (
        <img
          src={dark.url}
          width={dark.width}
          height={dark.height}
          alt=""
          loading={loading}
          draggable={false}
        />
      )}
      <img
        className="ha-lit"
        src={lit.url}
        width={lit.width}
        height={lit.height}
        alt=""
        loading={loading}
        draggable={false}
      />
    </span>
  );
}

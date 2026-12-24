import { splitName } from "@/lib/scent";

/** "The Library 서재" 를 기울인 영어와 작은 한글로 보여 준다. 읽을 때는 이름 그대로 한 번에 읽힌다. */
export function ScentName({ name }: { name: string }) {
  const { latin, korean } = splitName(name);
  return (
    <>
      {latin && (
        <i className="ha-latin" lang="en">
          {latin}
        </i>
      )}
      {latin && korean && " "}
      {korean && <span className="ha-korean">{korean}</span>}
    </>
  );
}

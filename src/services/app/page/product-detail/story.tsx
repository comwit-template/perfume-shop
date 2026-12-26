"use client";
import type { ProductView } from "@/lib/commerce";

/** 맨 아래 표와 표시 정보. 관리자 상품 수정의 "상세페이지"에서 고치고, 비운 칸은 나오지 않는다. */
export function Story({ detail }: { detail: ProductView["detail"] }) {
  const { table, notice } = detail;
  const facts = detail.facts.filter(({ value }) => value !== "미등록");
  if (!facts.length && !table.rows.length && !notice) return null;
  return (
    <div className="shop-story">
      {table.rows.length > 0 && (
        <section>
          {table.title && <h2>{table.title}</h2>}
          <div className="overflow-x-auto">
            <table>
              <thead>
                <tr>
                  {table.columns.map((name, index) => (
                    <th key={index} scope="col">
                      {name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {table.rows.map(([name, ...values], row) => (
                  <tr key={row}>
                    <th scope="row">{name}</th>
                    {values.map((value, index) => (
                      <td key={index}>{value}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}
      {facts.length > 0 && (
        <section>
          <h2>상품 정보</h2>
          <dl>
            {facts.map(({ name, value }, index) => (
              <div key={index}>
                <dt>{name}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </section>
      )}
      {notice && <p className="shop-story-notice">{notice}</p>}
    </div>
  );
}

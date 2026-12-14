"use client";

import { useId, useState } from "react";
import { APT_TYPES, OT_TYPES, type TypeRow } from "@/lib/site";

const GROUPS = [
  { key: "apt", label: "아파트", rows: APT_TYPES, total: "894세대" },
  { key: "ot", label: "오피스텔", rows: OT_TYPES, total: "256실" },
] as const;

export default function TypeTabs() {
  const [group, setGroup] = useState<(typeof GROUPS)[number]["key"]>("apt");
  const uid = useId();
  const current = GROUPS.find((g) => g.key === group) ?? GROUPS[0];

  return (
    <div style={{ maxWidth: 1020 }}>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 12, alignItems: "center", marginBottom: 18 }}>
        <div className="tabs" role="tablist" aria-label="타입 구분">
          {GROUPS.map((g) => (
            <button
              key={g.key}
              type="button"
              role="tab"
              id={`${uid}-${g.key}`}
              aria-selected={group === g.key}
              aria-controls={`${uid}-panel`}
              className="tab"
              data-on={group === g.key}
              onClick={() => setGroup(g.key)}
            >
              {g.label}
            </button>
          ))}
        </div>
        <span style={{ fontSize: 12.5, color: "var(--muted)", fontWeight: 600 }}>
          {current.label} 총 {current.total}
        </span>
      </div>

      <div role="tabpanel" id={`${uid}-panel`} aria-labelledby={`${uid}-${group}`}>
        <table className="type-table">
          <caption>
            {current.label} 타입별 세대수 및 면적 (전용면적 / 공급면적)
          </caption>
          <thead>
            <tr>
              <th scope="col">타입</th>
              <th scope="col">세대수</th>
              <th scope="col">전용면적</th>
              <th scope="col">공급면적</th>
            </tr>
          </thead>
          <tbody>
            {(current.rows as TypeRow[]).map((row) => (
              <tr key={row.name}>
                <td>{row.name}</td>
                <td>{row.households}</td>
                <td>{row.exclusive}</td>
                <td>{row.supply}</td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr>
              <td>합계</td>
              <td>{current.total}</td>
              <td colSpan={2}>상담북 기준</td>
            </tr>
          </tfoot>
        </table>
        <p className="type-table__note">
          * 면적 및 세대수는 상담북 기준이며, 층·호·향에 따라 일부 차이가 있을 수 있습니다.
        </p>
      </div>
    </div>
  );
}

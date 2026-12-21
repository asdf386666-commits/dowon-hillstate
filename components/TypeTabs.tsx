import { OT_TYPES, type TypeRow } from "@/lib/site";

const TOTAL = "256실";

export default function TypeTabs() {
  return (
    <div style={{ width: "100%", maxWidth: 1020 }}>
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: 12,
          alignItems: "center",
          marginBottom: 18,
        }}
      >
        <span
          style={{
            display: "inline-flex",
            alignItems: "center",
            minHeight: 40,
            padding: "0 22px",
            borderRadius: 999,
            background: "var(--navy)",
            color: "#fff",
            fontSize: 14,
            fontWeight: 700,
            boxShadow: "var(--shadow-s)",
          }}
        >
          {`오피스텔 총 ${TOTAL}`}
        </span>
      </div>

      {/* 오피스텔 타입 표를 SSR HTML에 그대로 출력해 JS 없이도 세대수·면적을 크롤링할 수 있게 한다. */}
      <table className="type-table">
        <caption>
          오피스텔 타입별 세대수 및 면적 (전용면적 / 공급면적)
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
          {OT_TYPES.map((row: TypeRow) => (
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
            <td>{TOTAL}</td>
            <td colSpan={2}>{`오피스텔 ${OT_TYPES.length}개 타입`}</td>
          </tr>
        </tfoot>
      </table>
      <p className="type-table__note">
        * 면적 및 세대수는 층·호·향에 따라 일부 차이가 있을 수 있습니다.
      </p>
    </div>
  );
}

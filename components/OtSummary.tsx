import { OT_COMPARE, OT_FACTS } from "@/lib/site";

/**
 * 오피스텔 핵심 요약 + 84A·84B 타입 비교 표
 * - 서버 컴포넌트로 SSR HTML에 그대로 출력해 검색엔진이 JS 없이도 읽을 수 있다.
 * - 모든 수치는 lib/site.ts(사업개요·타입표·평면 데이터)에 있는 자료만 사용한다.
 */
export default function OtSummary() {
  return (
    <section className="otsum" id="summary" aria-labelledby="otsum-title">
      <div className="otsum__head">
        <span className="otsum__eyebrow">OFFICETEL SUMMARY</span>
        <h3 className="otsum__title" id="otsum-title">
          오피스텔 <em>핵심 요약</em>
        </h3>
        <p className="otsum__desc">
          현재 분양 대상인 25평형(84㎡) 오피스텔 잔여세대의 위치·규모·분양 조건·주차·교통을
          한눈에 정리했습니다. 아래 타입 비교 표에서 84A·84B의 세대수와 면적 차이도 함께
          확인하세요.
        </p>
      </div>

      <dl className="otsum__facts">
        {OT_FACTS.map((fact) => (
          <div className="otsum__fact" key={fact.k}>
            <dt>{fact.k}</dt>
            <dd>{fact.v}</dd>
          </div>
        ))}
      </dl>

      <div className="otsum__compare">
        <span className="otsum__eyebrow">TYPE COMPARE · 84A vs 84B</span>
        <h3 className="otsum__sub">84A · 84B 타입 비교</h3>

        <div className="compare-wrap">
          <table className="compare-table">
            <caption>
              힐스테이트 도원 센트럴 오피스텔 84A·84B 타입 비교 (25평형 · 전용 84㎡대)
            </caption>
            <thead>
              <tr>
                <th scope="col">구분</th>
                {OT_COMPARE.groups.map((group) => (
                  <th scope="col" key={group.key}>
                    {group.key} 타입
                    <small>{group.types}</small>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {OT_COMPARE.rows.map((row) => (
                <tr key={row.key}>
                  <th scope="row">{row.label}</th>
                  {OT_COMPARE.groups.map((group) => (
                    <td key={group.key}>{group[row.key]}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="compare-note">
          * 84A1은 넓은 테라스 공간과 넓은 주방 발코니가 함께 제공됩니다. 면적·세대수는
          층·호·향에 따라 일부 차이가 있을 수 있으며, 세부 면적은 상담 시 안내해 드립니다.
        </p>
      </div>
    </section>
  );
}

"use client";

import Image from "next/image";
import { useId, useState } from "react";
import { PLANS } from "@/lib/site";
import { IconArrow } from "./icons";

// 아파트 타입은 분양 대상 물건이 없어 평면정보에서 제외하고, 오피스텔 6개 타입만 보여준다.
const PLANS_OT = PLANS.filter((p) => p.group === "ot");

export default function PlanViewer({ reserveHref = "#reserve" }: { reserveHref?: string }) {
  const [id, setId] = useState(PLANS_OT[0].id);
  const uid = useId();

  return (
    <div className="plans">
      <div className="plans__rail">
        <div>
          <p className="plans__group-title">오피스텔 타입</p>
          <div className="plans__list" role="tablist" aria-label="타입 선택">
            {PLANS_OT.map((p) => (
              <button
                key={p.id}
                type="button"
                role="tab"
                id={`${uid}-tab-${p.id}`}
                className="plans__btn"
                data-on={id === p.id}
                aria-selected={id === p.id}
                aria-controls={`${uid}-panel-${p.id}`}
                onClick={() => setId(p.id)}
              >
                {p.name}
              </button>
            ))}
          </div>
        </div>

        <p style={{ fontSize: 12.5, lineHeight: 1.8, color: "var(--muted)" }}>
          평면도는 분양 자료의 도면을 그대로 옮긴 것으로, 실제 시공 시 구조·마감이 일부 변경될 수
          있습니다. 확장 여부에 따라 면적이 달라질 수 있습니다.
        </p>
      </div>

      {/* 6개 타입 패널을 모두 SSR HTML에 출력하고, 비활성 패널만 hidden 처리해
          검색엔진(네이버 Yeti 등)이 JS 없이도 모든 타입 정보를 읽을 수 있게 한다. */}
      <div className="plans__panels">
        {PLANS_OT.map((plan) => {
          const active = plan.id === id;
          return (
            <article
              key={plan.id}
              id={`${uid}-panel-${plan.id}`}
              role="tabpanel"
              aria-labelledby={`${uid}-tab-${plan.id}`}
              className="plan-card"
              hidden={!active}
            >
              <div className="plan-card__media">
                <Image
                  src={plan.image}
                  alt={`힐스테이트 도원 센트럴 오피스텔 ${plan.name} 타입 평면도 – ${plan.pyeong}, ${plan.rooms}·${plan.baths}, 전용 ${plan.exclusive}`}
                  width={860}
                  height={720}
                  sizes="(max-width: 900px) 90vw, 520px"
                  style={{ width: "100%", height: "auto" }}
                  priority={false}
                />
              </div>

              <div>
                <p className="eyebrow" style={{ marginBottom: 12 }}>
                  OFFICETEL UNIT PLAN
                </p>
                <h3 className="plan-card__name">{plan.name}</h3>
                <p className="plan-card__pyeong">
                  {`${plan.pyeong} · ${plan.rooms} · ${plan.baths}`}
                </p>

                <div className="plan-card__badges">
                  <span className="plan-card__badge">{plan.households}</span>
                  <span className="plan-card__badge">{plan.rooms}</span>
                  <span className="plan-card__badge">{plan.baths}</span>
                  {plan.extra?.map((e) => (
                    <span className="plan-card__badge" key={e.k}>
                      {`${e.k} ${e.v}`}
                    </span>
                  ))}
                </div>

                <dl className="plan-card__dl">
                  <div>
                    <dt>전용면적</dt>
                    <dd>{plan.exclusive}</dd>
                  </div>
                  <div>
                    <dt>공급면적</dt>
                    <dd>{plan.supply}</dd>
                  </div>
                </dl>

                <ul className="plan-card__points">
                  {plan.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>

                <a
                  className="btn btn--outline btn--sm"
                  href={reserveHref}
                  style={{ marginTop: 22, width: "100%" }}
                >
                  {`${plan.name} 타입 방문 상담 신청`}
                  <IconArrow />
                </a>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}

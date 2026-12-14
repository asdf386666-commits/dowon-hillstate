"use client";

import Image from "next/image";
import { useState } from "react";
import { PLANS } from "@/lib/site";
import { IconArrow } from "./icons";

// 아파트 타입은 분양 대상 물건이 없어 평면정보에서 제외하고, 오피스텔 6개 타입만 보여준다.
const PLANS_OT = PLANS.filter((p) => p.group === "ot");

export default function PlanViewer() {
  const [id, setId] = useState(PLANS_OT[0].id);

  const plan = PLANS_OT.find((p) => p.id === id) ?? PLANS_OT[0];

  return (
    <div className="plans">
      <div className="plans__rail">
        <div>
          <p className="plans__group-title">오피스텔 타입</p>
          <div className="plans__list" role="group" aria-label="타입 선택">
            {PLANS_OT.map((p) => (
              <button
                key={p.id}
                type="button"
                className="plans__btn"
                data-on={plan.id === p.id}
                aria-pressed={plan.id === p.id}
                onClick={() => setId(p.id)}
              >
                {p.name}
              </button>
            ))}
          </div>
        </div>

        <p style={{ fontSize: 12.5, lineHeight: 1.8, color: "var(--muted)" }}>
          평면도는 상담북 도면을 그대로 옮긴 것으로, 실제 시공 시 구조·마감이 일부 변경될 수
          있습니다. 확장 여부에 따라 면적이 달라질 수 있습니다.
        </p>
      </div>

      <article className="plan-card">
        <div className="plan-card__media">
          <Image
            key={plan.id}
            src={plan.image}
            alt={`${plan.name} 타입 평면도`}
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
            {plan.pyeong} · {plan.rooms} · {plan.baths}
          </p>

          <div className="plan-card__badges">
            <span className="plan-card__badge">{plan.households}</span>
            <span className="plan-card__badge">{plan.rooms}</span>
            <span className="plan-card__badge">{plan.baths}</span>
            {plan.extra?.map((e) => (
              <span className="plan-card__badge" key={e.k}>
                {e.k} {e.v}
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
            href="#reserve"
            style={{ marginTop: 22, width: "100%" }}
          >
            {`${plan.name} 타입 방문 상담 신청`}
            <IconArrow />
          </a>
        </div>
      </article>
    </div>
  );
}

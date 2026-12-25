import Link from "next/link";
import { CONTACT } from "@/lib/site";
import { IconCalendar, IconPhone } from "./icons";

/** 서브 페이지 하단 방문예약·전화상담 CTA */
export default function CtaBand({ desc }: { desc?: string }) {
  return (
    <section className="ctaband" aria-label="방문예약 및 전화상담">
      <div className="wrap ctaband__inner">
        <div className="ctaband__copy">
          <span className="eyebrow">HILLSTATE · VISIT</span>
          <h2 className="ctaband__title">
            방문예약 · 전화상담 <em>{CONTACT.phone}</em>
          </h2>
          <p className="ctaband__desc">
            {desc ??
              "잔여세대·분양가·즉시입주·실물집 관람 안내는 전화 또는 방문예약으로 확인하세요. 모델하우스 주소는 전화 예약 시 문자로 안내드립니다."}
          </p>
        </div>
        <div className="ctaband__actions">
          <Link className="btn btn--gold" href="/visit">
            <IconCalendar />
            방문예약 신청
          </Link>
          <a className="btn" href={CONTACT.phoneHref}>
            <IconPhone />
            {CONTACT.phone} 전화상담
          </a>
        </div>
      </div>
    </section>
  );
}

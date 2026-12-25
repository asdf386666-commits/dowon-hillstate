import Link from "next/link";
import { CONTACT } from "@/lib/site";
import { IconCalendar, IconPhone } from "./icons";

/** 모바일 하단 고정 상담 바 (메인·서브 페이지 공용) */
export default function MobileBar({ reserveHref = "#reserve" }: { reserveHref?: string }) {
  return (
    <div className="mobilebar" role="navigation" aria-label="빠른 상담">
      <a className="mobilebar__btn mobilebar__btn--call" href={CONTACT.phoneHref}>
        <IconPhone />
        {CONTACT.phone} 전화상담
      </a>
      <Link className="mobilebar__btn mobilebar__btn--reserve" href={reserveHref}>
        <IconCalendar />
        방문예약 신청
      </Link>
    </div>
  );
}

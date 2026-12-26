import Link from "next/link";
import { CONTACT, SITE_PAGES } from "@/lib/site";
import { IconPhone } from "./icons";

/** 사이트 공통 푸터 (메인·서브 페이지 공용) */
export default function SiteFooter() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer__top">
          <div className="footer__brand">
            <span className="brand__mark"><img src="/images/hillstate-h-burgundy.png" alt="힐스테이트 도원 센트럴 로고" width={1626} height={1014} /></span>
            <div>
              <span className="footer__en">HILLSTATE</span>
              <span className="footer__name">힐스테이트 도원 센트럴</span>
            </div>
          </div>

          <a className="footer__phone" href={CONTACT.phoneHref}>
            <IconPhone />
            <span>
              {CONTACT.phone}
              <small>분양문의 / 방문예약</small>
            </span>
          </a>
        </div>

        <nav className="footer__nav" aria-label="사이트 메뉴">
          <Link href="/">홈</Link>
          {SITE_PAGES.map((p) => (
            <Link key={p.path} href={p.path}>
              {p.label}
            </Link>
          ))}
        </nav>

        <div className="footer__meta">
          <p>
            <strong>사업명</strong> 힐스테이트 도원 센트럴
            <strong style={{ marginLeft: 24 }}>시공</strong> {CONTACT.developer}
          </p>
          <p>
            <strong>소재지</strong> {CONTACT.address}
          </p>
          <p>
            <strong>모델하우스</strong> {CONTACT.modelHouseNote.replace(/^모델하우스\s+/, "")} (☎{CONTACT.phone})
          </p>
          <p>
            <strong>분양문의</strong>{" "}
            <a href={CONTACT.phoneHref} style={{ color: "var(--gold-2)", fontWeight: 700 }}>
              {CONTACT.phone}
            </a>
          </p>
        </div>

        <p className="footer__notice">
          본 홈페이지의 이미지와 일러스트는 소비자의 이해를 돕기 위한 것으로 실제 시공과 다를 수
          있습니다. 평면도·면적·세대수 등 제반 사항은 인·허가 과정에서 변경될 수 있으며, 분양가와
          잔여세대 현황은 시점에 따라 달라질 수 있습니다. 계약 전 반드시 현장 확인 및 상담을
          받으시기 바랍니다. 본 페이지는 분양 홍보 및 방문예약 안내를 목적으로 제작되었습니다.
        </p>

        <p className="footer__copy">© {new Date().getFullYear()} HILLSTATE · ALL RIGHTS RESERVED.</p>
      </div>
    </footer>
  );
}

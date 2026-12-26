"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { CONTACT, NAV, SITE_PAGES } from "@/lib/site";
import { IconPhone } from "./icons";

export default function Header() {
  const pathname = usePathname();
  const path = pathname ?? "/";
  const isHome = path === "/";
  const reserveHref = isHome ? "#reserve" : "/visit";

  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("");

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // 메인 페이지에서만 섹션 스크롤스파이를 동작시킨다.
  useEffect(() => {
    if (!isHome) {
      setActive("");
      return;
    }
    const ids = [...NAV.map((n) => n.id), "reserve"];
    const targets = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: [0, 0.25, 0.5, 1] },
    );

    targets.forEach((t) => observer.observe(t));
    return () => observer.disconnect();
  }, [isHome]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    // 드로어가 열려 있는 동안 하단 고정 상담 바가 드로어 버튼을 가리지 않도록 숨긴다.
    document.body.classList.toggle("drawer-open", open);
    return () => {
      document.body.style.overflow = "";
      document.body.classList.remove("drawer-open");
    };
  }, [open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <header className={`header${solid ? " header--solid" : ""}`}>
        <div className="header__inner">
          <a className="brand" href={isHome ? "#top" : "/"} aria-label="힐스테이트 도원 센트럴 홈">
            <span className="brand__mark"><img src="/images/hillstate-h-burgundy.png" alt="힐스테이트 도원 센트럴 로고" width={1626} height={1014} /></span>
            <span className="brand__text">
              <span className="brand__en">HILLSTATE</span>
              <span className="brand__ko">힐스테이트 도원 센트럴</span>
            </span>
          </a>

          {isHome ? (
            <nav className="nav" aria-label="주요 섹션">
              {NAV.map((n) => (
                <a
                  key={n.id}
                  className="nav__link"
                  href={`#${n.id}`}
                  data-active={active === n.id}
                >
                  {n.label}
                </a>
              ))}
            </nav>
          ) : (
            /* 서브 페이지: 1줄 헤더 메뉴가 실제 페이지 URL을 가리킨다 (방문예약은 우측 CTA 버튼) */
            <nav className="nav" aria-label="페이지 바로가기">
              {SITE_PAGES.filter((p) => p.path !== "/visit").map((p) => (
                <Link
                  key={p.path}
                  href={p.path}
                  className="nav__link"
                  data-active={path === p.path}
                  aria-current={path === p.path ? "page" : undefined}
                >
                  {p.label}
                </Link>
              ))}
            </nav>
          )}

          <div className="header__cta">
            <a className="header__phone" href={CONTACT.phoneHref} aria-label={`전화 상담 ${CONTACT.phone}`}>
              <IconPhone />
              {CONTACT.phone}
            </a>
            <Link
              className="header__order"
              href={reserveHref}
              data-active={path === "/visit"}
              aria-current={path === "/visit" ? "page" : undefined}
            >
              방문예약
            </Link>
            <button
              type="button"
              className="header__burger"
              aria-label="메뉴 열기"
              aria-expanded={open}
              aria-controls="mobile-drawer"
              onClick={() => setOpen(true)}
            >
              <span />
            </button>
          </div>
        </div>
      </header>

      <div className="drawer" id="mobile-drawer" data-open={open} aria-hidden={!open}>
        <div className="drawer__top">
          <span className="brand">
            <span className="brand__mark"><img src="/images/hillstate-h-burgundy.png" alt="힐스테이트 도원 센트럴 로고" width={1626} height={1014} /></span>
            <span className="brand__text">
              <span className="brand__en">HILLSTATE</span>
              <span className="brand__ko">힐스테이트 도원 센트럴</span>
            </span>
          </span>
          <button
            type="button"
            className="drawer__close"
            aria-label="메뉴 닫기"
            onClick={() => setOpen(false)}
          >
            ✕
          </button>
        </div>

        <nav className={`drawer__nav${isHome ? " drawer__nav--home" : ""}`} aria-label="모바일 메뉴">
          {!isHome && (
            <Link className="drawer__link" href="/" onClick={() => setOpen(false)}>
              홈
              <small>HOME</small>
            </Link>
          )}
          {isHome &&
            [...NAV, { id: "reserve", label: "방문예약" }].map((n, i) => (
              <a
                key={n.id}
                className="drawer__link"
                href={`#${n.id}`}
                onClick={() => setOpen(false)}
              >
                {n.label}
                <small>{String(i + 1).padStart(2, "0")}</small>
              </a>
            ))}

          <div className="drawer__pages" aria-label="페이지 바로가기">
            {SITE_PAGES.map((p, i) => (
              <Link
                key={p.path}
                className="drawer__page"
                href={p.path}
                data-active={path === p.path}
                aria-current={path === p.path ? "page" : undefined}
                onClick={() => setOpen(false)}
              >
                {p.label}
                <small>{String(i + 1).padStart(2, "0")}</small>
              </Link>
            ))}
          </div>
        </nav>

        <div className="drawer__foot">
          <a className="btn btn--gold" href={CONTACT.phoneHref}>
            <IconPhone />
            {CONTACT.phone} 전화상담
          </a>
          <Link className="btn" href={reserveHref} onClick={() => setOpen(false)}>
            방문예약 신청하기
          </Link>
        </div>
      </div>
    </>
  );
}

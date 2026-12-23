"use client";

import { useEffect, useState } from "react";
import { CONTACT, NAV } from "@/lib/site";
import { IconPhone } from "./icons";

export default function Header() {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("");

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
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
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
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
          <a className="brand" href="#top" aria-label="힐스테이트 도원 센트럴 홈">
            <span className="brand__mark"><img src="/images/hillstate-h-burgundy.png" alt="" width={1626} height={1014} /></span>
            <span className="brand__text">
              <span className="brand__en">HILLSTATE</span>
              <span className="brand__ko">힐스테이트 도원 센트럴</span>
            </span>
          </a>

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

          <div className="header__cta">
            <a className="header__phone" href={CONTACT.phoneHref} aria-label={`전화 상담 ${CONTACT.phone}`}>
              <IconPhone />
              {CONTACT.phone}
            </a>
            <a className="header__order" href="#reserve">
              방문예약
            </a>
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
            <span className="brand__mark"><img src="/images/hillstate-h-burgundy.png" alt="" width={1626} height={1014} /></span>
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

        <nav className="drawer__nav" aria-label="모바일 메뉴">
          {[...NAV, { id: "reserve", label: "방문예약" }].map((n, i) => (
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
        </nav>

        <div className="drawer__foot">
          <a className="btn btn--gold" href={CONTACT.phoneHref}>
            <IconPhone />
            {CONTACT.phone} 전화상담
          </a>
          <a className="btn" href="#reserve" onClick={() => setOpen(false)}>
            방문예약 신청하기
          </a>
        </div>
      </div>
    </>
  );
}

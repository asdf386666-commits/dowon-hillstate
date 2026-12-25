import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

type Props = {
  /** 섹션 번호 (예: "01 — OVERVIEW") */
  num: string;
  /** 현재 페이지 이름 (브레드크럼·aria) */
  label: string;
  title: ReactNode;
  desc: string;
  image: string;
  imageAlt: string;
};

/** 서브 페이지 상단 히어로 + 브레드크럼 */
export default function PageHero({ num, label, title, desc, image, imageAlt }: Props) {
  return (
    <section className="page-hero" aria-labelledby="page-title">
      <Image
        className="page-hero__bg"
        src={image}
        alt={imageAlt}
        fill
        priority
        sizes="100vw"
        style={{ objectFit: "cover" }}
      />
      <div className="page-hero__veil" />
      <div className="wrap page-hero__inner">
        <nav className="crumbs" aria-label="현재 위치">
          <Link href="/">홈</Link>
          <span aria-hidden="true">›</span>
          <span aria-current="page">{label}</span>
        </nav>
        <span className="sec-num">{num}</span>
        <h1 className="page-hero__title" id="page-title">
          {title}
        </h1>
        <p className="page-hero__desc">{desc}</p>
      </div>
    </section>
  );
}

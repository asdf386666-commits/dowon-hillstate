import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import ScrollReveal from "@/components/ScrollReveal";
import PageHero from "@/components/PageHero";
import CtaBand from "@/components/CtaBand";
import SiteFooter from "@/components/SiteFooter";
import MobileBar from "@/components/MobileBar";
import JsonLd from "@/components/JsonLd";
import { IconArrow, IconCheck } from "@/components/icons";
import { PHONE_NB, breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { PREMIUM, SPECS } from "@/lib/site";

const PATH = "/overview";
const LABEL = "사업개요";

export const metadata: Metadata = pageMetadata({
  path: PATH,
  title: "사업개요 — 대구 도원동 오피스텔 1,150세대",
  description: `대구 중구 도원동 힐스테이트 도원 센트럴 사업개요. 지하 6층~지상 49층 5개동 1,150세대(아파트 894세대·오피스텔 256실), 즉시입주 가능한 25평형 2억대 잔여세대 ☎${PHONE_NB}`,
});

const KEY_POINTS = [
  { strong: "25평형(84㎡) 2억대", rest: " · 방 3 · 욕실 2 · 드레스룸 구성" },
  { strong: "즉시 입주 가능", rest: " · 입주 지정 기간 내 바로 입주" },
  { strong: "오피스텔 총 256실", rest: " · 84A 172실 · 84B 84실, 6개 타입" },
  { strong: "파우더룸 · 드레스룸", rest: " · 84A 타입 넓은 테라스, 넓은 주방 발코니" },
  { strong: "초품아 · 초역세권", rest: " · 수창초 도보 5분, 3호선 달성공원역 도보 2분" },
  { strong: "현대건설 힐스테이트", rest: " · 브랜드 프리미엄 아파트 894세대 + 오피스텔 256실" },
];

export default function OverviewPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd(LABEL, PATH)} />
      <Header />
      <ScrollReveal />

      <main id="top">
        <PageHero
          num="01 — OVERVIEW"
          label={LABEL}
          title={
            <>
              사업<em>개요</em>
            </>
          }
          desc="대구 중구 도원동 일원, 지하 6층 ~ 지상 49층 5개동 1,150세대. 아파트 894세대와 오피스텔 256실이 함께하는 원도심 대단지입니다."
          image="/images/overview-render.webp"
          imageAlt="힐스테이트 도원 센트럴 오피스텔 투시도 – 대구 중구 도원동 1,150세대 단지"
        />

        {/* ================= 단지 기본 정보 ================= */}
        <section className="section section--cream">
          <div className="wrap">
            <div className="sec-head" data-reveal>
              <span className="sec-num">01 — PROJECT SUMMARY</span>
              <h2 className="sec-title">
                단지 <em>기본 정보</em>
              </h2>
              <p className="sec-desc">
                힐스테이트 도원 센트럴은 대구광역시 중구 도원동 3-11번지 일원에 들어서는 지하
                6층 ~ 지상 49층, 5개동, 총 1,150세대 단지입니다. 시공사는 현대건설입니다.
              </p>
            </div>

            <div className="overview" style={{ marginTop: "clamp(32px, 4vw, 56px)" }}>
              <div className="overview__media" data-reveal>
                <Image
                  src="/images/overview-render.webp"
                  alt="힐스테이트 도원 센트럴 오피스텔 투시도 – 대구 중구 도원동 1,150세대 단지"
                  width={1100}
                  height={672}
                  sizes="(max-width: 1100px) 92vw, 620px"
                />
                <div className="overview__badge">
                  <b>1,150</b>
                  <span>총 세대수 · 아파트 894 / 오피스텔 256</span>
                </div>
              </div>

              <div data-reveal data-delay="120">
                <dl className="spec">
                  {SPECS.map((s) => (
                    <div className="spec__row" key={s.k}>
                      <dt className="spec__k">{s.k}</dt>
                      <dd className="spec__v">{s.v}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>
        </section>

        {/* ================= 즉시입주 · 오피스텔 특징 ================= */}
        <section className="section section--paper">
          <div className="wrap">
            <div className="sec-head" data-reveal>
              <span className="sec-num">02 — KEY POINT</span>
              <h2 className="sec-title">
                즉시입주 · <em>오피스텔 특징</em>
              </h2>
              <p className="sec-desc">
                현재 분양 대상은 25평형(84㎡) 오피스텔 잔여세대로, 입주 지정 기간 내 즉시 입주가
                가능합니다. 오피스텔은 84A1~84A3, 84B1~84B3의 6개 타입으로 구성됩니다.
              </p>
            </div>

            <ul className="price__list" data-reveal>
              {KEY_POINTS.map((item) => (
                <li key={item.strong}>
                  <span className="price__check">
                    <IconCheck />
                  </span>
                  <span>
                    <b>{item.strong}</b>
                    {item.rest}
                  </span>
                </li>
              ))}
            </ul>

            <div className="page-links" data-reveal>
              <Link className="btn btn--outline" href="/units">
                평면·타입 자세히 보기
                <IconArrow />
              </Link>
              <Link className="btn btn--outline" href="/benefit">
                할인혜택·잔여세대 보기
                <IconArrow />
              </Link>
            </div>
          </div>
        </section>

        {/* ================= 특화설계 ================= */}
        <section className="section section--burgundy">
          <div className="wrap">
            <div className="sec-head" data-reveal>
              <span className="sec-num">03 — PREMIUM</span>
              <h2 className="sec-title">
                힐스테이트 <em>특화설계</em>
              </h2>
              <p className="sec-desc">
                힐스테이트만의 상품. 고품격 라이프와 스마트 시스템, 그리고 단지 안 교육까지 한
                번에 갖췄습니다.
              </p>
            </div>

            <div className="premium__grid">
              {PREMIUM.map((group, i) => (
                <article className="premium__card" key={group.tag} data-reveal data-delay={i * 100}>
                  <span className="premium__tag">{group.tag}</span>
                  <h3 className="premium__title">{group.title}</h3>
                  <dl className="premium__items">
                    {group.items.map((item) => (
                      <div key={item.k}>
                        <dt>{item.k}</dt>
                        <dd>{item.v}</dd>
                      </div>
                    ))}
                  </dl>
                  <p className="premium__note">{group.note}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <CtaBand />
      </main>

      <SiteFooter />
      <MobileBar reserveHref="/visit" />
    </>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import ScrollReveal from "@/components/ScrollReveal";
import PageHero from "@/components/PageHero";
import CtaBand from "@/components/CtaBand";
import SiteFooter from "@/components/SiteFooter";
import MobileBar from "@/components/MobileBar";
import JsonLd from "@/components/JsonLd";
import VisitPromo from "@/components/VisitPromo";
import { IconArrow, IconCalendar, IconCheck, IconPhone } from "@/components/icons";
import { PHONE_NB, breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { CONTACT, FAQ } from "@/lib/site";

const PATH = "/benefit";
const LABEL = "할인혜택";

export const metadata: Metadata = pageMetadata({
  path: PATH,
  title: "할인혜택 — 부적격 25% 할인·잔여세대 분양가",
  description: `힐스테이트 도원 센트럴 할인혜택. 부적격 세대 25% 할인 분양, 25평형(84㎡) 2억대 잔여세대·즉시입주·방문예약 고객 신세계 상품권 혜택 안내 ☎${PHONE_NB}`,
});

const BENEFIT_POINTS = [
  { strong: "부적격 세대 25% 할인 분양", rest: " · 잔여세대 한정" },
  { strong: "25평형(84㎡) 2억대", rest: " · 방 3 · 욕실 2 구성" },
  { strong: "즉시 입주 가능", rest: " · 입주 지정 기간 내 바로 입주" },
  { strong: "실물집 관람", rest: " · 방문예약 후 모델하우스 주소 문자 안내" },
  { strong: "방문예약 고객 혜택", rest: " · 예약 후 방문 시 신세계 상품권 제공" },
  { strong: "마지막 부적격 세대", rest: " · 계약 시 특별 선물" },
];

const BENEFIT_FAQ = FAQ.filter((item) =>
  /25%|분양가|즉시입주|방문예약/.test(item.q),
);

export default function BenefitPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd(LABEL, PATH)} />
      <Header />
      <ScrollReveal />

      <main id="top">
        <PageHero
          num="04 — BENEFIT"
          label={LABEL}
          title={
            <>
              할인<em>혜택</em>
            </>
          }
          desc="부적격 세대 25% 할인 분양. 25평형(84㎡) 2억대 잔여세대를 즉시 입주 가능한 실물집으로 만나보세요."
          image="/images/overview-render.webp"
          imageAlt="힐스테이트 도원 센트럴 오피스텔 투시도 – 대구 중구 도원동 1,150세대 단지"
        />

        {/* ================= 할인혜택 · 분양조건 ================= */}
        <section className="section section--cream" id="discount">
          <div className="wrap">
            <div className="price">
              <div data-reveal>
                <div className="sec-head">
                  <span className="sec-num">01 — DISCOUNT</span>
                  <h2 className="sec-title">
                    분양 <em>혜택</em>
                  </h2>
                  <p className="sec-desc">
                    대구 도원동 힐스테이트 25평형을 2억대에. 잔여세대 중 부적격 세대 25% 할인
                    분양으로 즉시 입주가 가능하며, 분양가는 층·향에 따라 달라질 수 있습니다.
                    정확한 분양가와 잔여 현황은 1800-1995로 문의하세요.
                  </p>
                </div>

                <ul className="price__list">
                  {BENEFIT_POINTS.map((item) => (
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

                <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginTop: 28 }}>
                  <Link className="btn" href="/visit">
                    <IconCalendar />
                    방문예약 신청
                  </Link>
                  <a className="btn btn--outline" href={CONTACT.phoneHref}>
                    <IconPhone />
                    {CONTACT.phone}
                  </a>
                </div>
              </div>

              <div className="price__figure" data-reveal data-delay="120">
                <span className="eyebrow" style={{ color: "var(--gold-3)" }}>
                  부적격 세대 · 84㎡
                </span>
                <div className="price__big">
                  <b>25</b>
                  <span>%</span>
                </div>
                <p className="price__caption">부적격 세대 할인 분양</p>
                <p className="price__meta">
                  25평형(84㎡) 2억대 · 즉시 입주 가능
                  <br />
                  할인 조건·분양가는 층·향·잔여세대에 따라 상이
                </p>
                <a
                  className="btn btn--outline btn--sm"
                  href={CONTACT.phoneHref}
                  style={{ marginTop: 24, width: "100%" }}
                >
                  잔여세대·분양가 문의 {CONTACT.phone}
                  <IconArrow />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* ================= 방문예약 고객 혜택 ================= */}
        <section className="section section--navy" id="visit-benefit">
          <div className="wrap">
            <VisitPromo />
          </div>
        </section>

        {/* ================= 할인·잔여세대 FAQ ================= */}
        <section className="section section--paper" id="faq">
          <div className="wrap">
            <div className="sec-head" data-reveal>
              <span className="sec-num">02 — FAQ</span>
              <h2 className="sec-title">
                할인·잔여세대 <em>자주 묻는 질문</em>
              </h2>
              <p className="sec-desc">
                할인 조건과 잔여세대, 즉시입주, 방문예약에 대해 자주 확인하시는 내용입니다.
              </p>
            </div>

            <div className="faq" data-reveal data-delay="80">
              {BENEFIT_FAQ.map((item, i) => (
                <details className="faq__item" key={item.q} open={i === 0}>
                  <summary>
                    <span className="faq__index">{String(i + 1).padStart(2, "0")}</span>
                    <h3 className="faq__q">{item.q}</h3>
                  </summary>
                  <p className="faq__a">{item.a}</p>
                </details>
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

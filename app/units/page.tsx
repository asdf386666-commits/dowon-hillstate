import type { Metadata } from "next";
import Header from "@/components/Header";
import ScrollReveal from "@/components/ScrollReveal";
import PageHero from "@/components/PageHero";
import CtaBand from "@/components/CtaBand";
import SiteFooter from "@/components/SiteFooter";
import MobileBar from "@/components/MobileBar";
import JsonLd from "@/components/JsonLd";
import TypeTabs from "@/components/TypeTabs";
import OtSummary from "@/components/OtSummary";
import PlanViewer from "@/components/PlanViewer";
import { PHONE_NB, breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

const PATH = "/units";
const LABEL = "평면·타입";

export const metadata: Metadata = pageMetadata({
  path: PATH,
  title: "평면·타입 — 25평형(84㎡) 오피스텔 6개 타입",
  description: `힐스테이트 도원 센트럴 오피스텔 평면·타입 안내. 25평형(84㎡) 84A1~84A3·84B1~84B3 6개 타입 평면도와 면적·세대수 구성. 방 3·욕실 2·드레스룸 ☎${PHONE_NB}`,
});

export default function UnitsPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd(LABEL, PATH)} />
      <Header />
      <ScrollReveal />

      <main id="top">
        <PageHero
          num="03 — UNITS"
          label={LABEL}
          title={
            <>
              평면<em>·타입</em>
            </>
          }
          desc="25평형(84㎡) 오피스텔 6개 타입의 실제 평면도와 타입별 세대수·면적을 확인하세요. 방 3개 · 욕실 2개 · 드레스룸 구성입니다."
          image="/images/hero-cover.webp"
          imageAlt="힐스테이트 도원 센트럴 오피스텔 조감도 – 대구 중구 도원동 1,150세대"
        />

        {/* ================= 타입별 세대수·면적 ================= */}
        <section className="section section--cream" id="types">
          <div className="wrap">
            <div className="sec-head" data-reveal>
              <span className="sec-num">01 — UNIT TYPE</span>
              <h2 className="sec-title">
                오피스텔 <em>타입별 안내</em>
              </h2>
              <p className="sec-desc">
                현재 분양 대상은 25평형(84㎡) 오피스텔 잔여세대입니다. 오피스텔은 84A1~84A3,
                84B1~84B3의 6개 타입, 총 256실로 구성되어 있습니다.
              </p>
            </div>

            <div style={{ marginTop: "clamp(26px, 3vw, 40px)" }} data-reveal>
              <TypeTabs />
            </div>

            <div style={{ marginTop: "clamp(40px, 4.5vw, 64px)" }} data-reveal data-delay="80">
              <OtSummary />
            </div>
          </div>
        </section>

        {/* ================= 평면도 ================= */}
        <section className="section section--paper" id="plan">
          <div className="wrap">
            <div className="sec-head" data-reveal>
              <span className="sec-num">02 — UNIT PLAN</span>
              <h2 className="sec-title">
                오피스텔 <em>평면도</em>
              </h2>
              <p className="sec-desc">
                84A 타입은 넓은 테라스 공간이 제공되며, 모든 타입에 파우더룸·드레스룸이
                제공됩니다. 타입을 선택해 평면도와 면적을 확인하세요.
              </p>
            </div>

            <div data-reveal data-delay="80">
              <PlanViewer reserveHref="/visit" />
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

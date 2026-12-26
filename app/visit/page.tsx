import type { Metadata } from "next";
import Header from "@/components/Header";
import ScrollReveal from "@/components/ScrollReveal";
import PageHero from "@/components/PageHero";
import CtaBand from "@/components/CtaBand";
import SiteFooter from "@/components/SiteFooter";
import MobileBar from "@/components/MobileBar";
import JsonLd from "@/components/JsonLd";
import VisitPromo from "@/components/VisitPromo";
import ReservationForm from "@/components/ReservationForm";
import { IconCheck } from "@/components/icons";
import { PHONE_NB, breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { CONTACT, FAQ } from "@/lib/site";

const PATH = "/visit";
const LABEL = "방문예약";

export const metadata: Metadata = pageMetadata({
  path: PATH,
  title: `방문예약 — 실물집 관람·전화상담 ${PHONE_NB}`,
  description: `힐스테이트 도원 센트럴 방문예약·관람안내. 방문 희망일과 시간대를 남기면 담당자가 확인 후 연락드립니다. 모델하우스 주소는 전화 예약 시 문자로 안내 ☎${PHONE_NB}`,
});

const VISIT_GUIDE = [
  { strong: "실물집 관람", rest: " · 실물 주택(세대) 관람으로 진행" },
  { strong: "모델하우스 주소 문자 안내", rest: " · 전화 예약 시 문자로 안내드립니다" },
  { strong: "평일·주말 09:00 ~ 18:00", rest: " · 상담 가능 시간" },
  { strong: "방문예약 고객 혜택", rest: " · 예약 후 방문 시 신세계 상품권 제공" },
  { strong: "잔여세대·분양가·즉시입주", rest: " · 상담 시 정확히 안내드립니다" },
];

const VISIT_FAQ = FAQ.filter((item) => /방문예약|어디에|즉시입주|실물집/.test(item.q));

export default function VisitPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd(LABEL, PATH)} />
      <Header />
      <ScrollReveal />

      <main id="top">
        <PageHero
          num="05 — VISIT"
          label={LABEL}
          title={
            <>
              방문<em>예약</em>
            </>
          }
          desc="방문을 원하시는 날짜와 시간을 남겨주시면 담당자가 확인 후 연락드립니다. 모델하우스 주소는 전화 예약 시 문자로 안내드립니다."
          image="/images/hero-cover.webp"
          imageAlt="힐스테이트 도원 센트럴 오피스텔 조감도 – 대구 중구 도원동 1,150세대"
        />

        {/* ================= 방문예약 신청 ================= */}
        <section className="section section--navy" id="reserve">
          <div className="wrap">
            <VisitPromo />

            <div className="reserve">
              <div className="reserve__info" data-reveal>
                <div className="sec-head">
                  <span className="sec-num">01 — RESERVE</span>
                  <h2 className="sec-title">
                    방문<em>예약</em>
                  </h2>
                  <p className="sec-desc">
                    도원 힐스테이트 방문예약을 원하시는 날짜와 시간을 남겨주시면 담당자가 확인 후
                    연락드립니다. 방문 전 미리 예약하시면 대기 없이 상담받으실 수 있습니다.
                  </p>
                </div>

                <div className="reserve__box">
                  <span>MODEL HOUSE</span>
                  <b>{CONTACT.modelHouseNote}</b>
                  <small>전화·방문예약 접수 후 담당자가 문자로 위치를 안내드립니다.</small>
                </div>

                <div className="reserve__box">
                  <span>SITE ADDRESS</span>
                  <b>{CONTACT.roadAddress}</b>
                  <small>{CONTACT.parcelShort}</small>
                </div>

                <div className="reserve__box">
                  <span>분양문의 / 방문예약</span>
                  <b>
                    <a href={CONTACT.phoneHref} style={{ color: "inherit" }}>
                      {CONTACT.phone}
                    </a>
                  </b>
                  <small>평일·주말 09:00 ~ 18:00 상담 가능</small>
                </div>

                <ul className="reserve__notes">
                  <li>예약 시간은 방문 상담 기준이며, 현장 상황에 따라 순서가 조정될 수 있습니다.</li>
                  <li>개인정보(성함·연락처)는 방문예약 상담 목적으로만 사용됩니다.</li>
                  <li>잔여세대 및 분양가, 즉시 입주 가능 여부는 상담 시 정확히 안내드립니다.</li>
                </ul>
              </div>

              <div data-reveal data-delay="100">
                <ReservationForm />
              </div>
            </div>
          </div>
        </section>

        {/* ================= 관람 안내 ================= */}
        <section className="section section--cream" id="guide">
          <div className="wrap">
            <div className="sec-head" data-reveal>
              <span className="sec-num">02 — GUIDE</span>
              <h2 className="sec-title">
                관람 <em>안내</em>
              </h2>
              <p className="sec-desc">
                방문 전 아래 내용을 확인해 주세요. 더 자세한 사항은 1800-1995로 문의하세요.
              </p>
            </div>

            <ul className="price__list" data-reveal>
              {VISIT_GUIDE.map((item) => (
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
          </div>
        </section>

        {/* ================= 방문예약 FAQ ================= */}
        <section className="section section--paper" id="faq">
          <div className="wrap">
            <div className="sec-head" data-reveal>
              <span className="sec-num">03 — FAQ</span>
              <h2 className="sec-title">
                방문예약 <em>자주 묻는 질문</em>
              </h2>
              <p className="sec-desc">
                방문예약과 관람, 입지에 대해 자주 확인하시는 내용입니다.
              </p>
            </div>

            <div className="faq" data-reveal data-delay="80">
              {VISIT_FAQ.map((item, i) => (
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
      <MobileBar reserveHref="#reserve" />
    </>
  );
}

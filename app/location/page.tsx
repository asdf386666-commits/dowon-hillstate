import type { Metadata } from "next";
import Image from "next/image";
import Header from "@/components/Header";
import ScrollReveal from "@/components/ScrollReveal";
import PageHero from "@/components/PageHero";
import CtaBand from "@/components/CtaBand";
import SiteFooter from "@/components/SiteFooter";
import MobileBar from "@/components/MobileBar";
import JsonLd from "@/components/JsonLd";
import { IconArrow, LOCATION_ICONS } from "@/components/icons";
import { PHONE_NB, breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { CONTACT, LOCATION_FEATURES, MAP_LINKS } from "@/lib/site";

const PATH = "/location";
const LABEL = "입지환경";

export const metadata: Metadata = pageMetadata({
  path: PATH,
  title: "입지환경 — 3호선 달성공원역 도보 2분·태평로",
  description: `대구 태평로 힐스테이트 도원 센트럴 입지환경. 3호선 달성공원역 도보 2분, 수창초 도보 5분, 동성로·반월당·신천대로 인접. 단지 주소 대구광역시 중구 태평로 50 ☎${PHONE_NB}`,
});

export default function LocationPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd(LABEL, PATH)} />
      <Header />
      <ScrollReveal />

      <main id="top">
        <PageHero
          num="02 — LOCATION"
          label={LABEL}
          title={
            <>
              입지<em>환경</em>
            </>
          }
          desc="3호선 달성공원역 도보 2분, 수창초 도보 5분. 동성로와 반월당, 신천대로가 한 손에 잡히는 대구 원도심의 중심 입지입니다."
          image="/images/aerial-wide.webp"
          imageAlt="힐스테이트 도원 센트럴 오피스텔 광역 조감도 – 대구 중구 도원동"
        />

        {/* ================= 입지 지도 · 주소 ================= */}
        <section className="section section--navy" id="map">
          <div className="wrap">
            <div className="sec-head" data-reveal>
              <span className="sec-num">01 — LOCATION MAP</span>
              <h2 className="sec-title">
                대구 태평로 · <em>원도심 입지</em>
              </h2>
              <p className="sec-desc">
                대구광역시 중구 태평로 50(도원동 3-11번지 일원). 3호선 달성공원역 도보 2분
                이내(약 400m)의 초역세권으로, 신천대로·태평로 등 간선도로를 통해 대구역,
                동대구역, 공항과 빠르게 연결됩니다.
              </p>
            </div>

            <div className="location__map" data-reveal>
              <a
                className="zoomable"
                href="/images/location-map.webp"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="입지 환경 지도 크게 보기"
              >
                <Image
                  src="/images/location-map.webp"
                  alt="힐스테이트 도원 센트럴 오피스텔 입지 환경 지도 – 3호선 달성공원역 도보 2분, 수창초 도보 5분"
                  width={1600}
                  height={1039}
                  sizes="(max-width: 1240px) 92vw, 1240px"
                  style={{ width: "100%", height: "auto" }}
                />
              </a>
            </div>

            <div className="location__address" data-reveal>
              <div>
                <span className="location__address-label">SITE ADDRESS · 단지 주소</span>
                <p className="location__address-text">
                  {`${CONTACT.roadAddress} `}
                  <span>{`(${CONTACT.parcelShort})`}</span>
                </p>
              </div>
              <div className="location__maplinks">
                <a
                  className="location__maplink"
                  href={MAP_LINKS.naver}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="힐스테이트 도원 센트럴 네이버 지도에서 보기 (새 창)"
                >
                  네이버 지도
                  <IconArrow />
                </a>
                <a
                  className="location__maplink"
                  href={MAP_LINKS.kakao}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="힐스테이트 도원 센트럴 카카오맵에서 보기 (새 창)"
                >
                  카카오맵
                  <IconArrow />
                </a>
              </div>
            </div>

            <div className="location__grid">
              {LOCATION_FEATURES.map((feature, i) => {
                const Icon = LOCATION_ICONS[feature.icon];
                return (
                  <article
                    className="location__card"
                    key={feature.title}
                    data-reveal
                    data-delay={i * 90}
                  >
                    <span className="location__icon">
                      <Icon />
                    </span>
                    <div>
                      <h3 className="location__title">{feature.title}</h3>
                      <p className="location__sub">{feature.subtitle}</p>
                    </div>
                    <ul className="location__list">
                      {feature.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* ================= 광역 조감 ================= */}
        <section className="band" aria-label="단지 광역 조감">
          <Image
            src="/images/aerial-wide.webp"
            alt="힐스테이트 도원 센트럴 오피스텔 광역 조감도 – 대구 중구 도원동"
            fill
            sizes="100vw"
            style={{ objectFit: "cover" }}
          />
          <div className="wrap">
            <div className="band__inner" data-reveal>
              <span className="eyebrow">DAEGU · JUNG-GU</span>
              <p className="band__quote">
                대구의 심장,
                <br />
                원도심의 <em>새로운 기준</em>
              </p>
              <div className="band__facts">
                <div className="band__fact">
                  <b>1,150</b>
                  <span>총 세대수</span>
                </div>
                <div className="band__fact">
                  <b>49F</b>
                  <span>최고 층수</span>
                </div>
                <div className="band__fact">
                  <b>5</b>
                  <span>개동</span>
                </div>
                <div className="band__fact">
                  <b>1,781</b>
                  <span>주차대수</span>
                </div>
              </div>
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

import Image from "next/image";
import Header from "@/components/Header";
import ScrollReveal from "@/components/ScrollReveal";
import TypeTabs from "@/components/TypeTabs";
import PlanViewer from "@/components/PlanViewer";
import ReservationForm from "@/components/ReservationForm";
import {
  CONTACT,
  FAQ,
  HERO_CHIPS,
  LAST_UPDATED,
  LOCATION_FEATURES,
  MAP_LINKS,
  PREMIUM,
  SPECS,
} from "@/lib/site";
import {
  IconArrow,
  IconCalendar,
  IconCheck,
  IconPhone,
  LOCATION_ICONS,
} from "@/components/icons";

const DONG_LEGEND = [
  { name: "84A", households: "178세대", color: "#b8d36a" },
  { name: "84B", households: "178세대", color: "#e0e26b" },
  { name: "84C", households: "178세대", color: "#8fbf4d" },
  { name: "99", households: "90세대", color: "#9aa44a" },
  { name: "107A", households: "180세대", color: "#d9534f" },
  { name: "107B", households: "90세대", color: "#e2909a" },
];

const OT_LEGEND = [
  { name: "오피스텔 84A", households: "172실", color: "#7a5aa8" },
  { name: "오피스텔 84B", households: "84실", color: "#2f6fb0" },
];

export default function Home() {
  return (
    <>
      <Header />
      <ScrollReveal />

      <main id="top">
        {/* ================= HERO ================= */}
        <section className="hero" aria-label="힐스테이트 도원 센트럴 소개">
          <Image
            className="hero__bg"
            src="/images/hero-cover.webp"
            alt="힐스테이트 도원 센트럴 조감도"
            fill
            priority
            sizes="100vw"
            style={{ objectFit: "cover" }}
          />
          <div className="hero__veil" />
          <div className="hero__grain" />

          <div className="hero__inner">
            <p className="hero__badge">
              <i />
              대구 중구 도원동 · {CONTACT.developer}
            </p>

            <h1 className="hero__title">
              <span>힐스테이트</span>{" "}
              <span>도원 센트럴</span>
              <span className="hero__title-sub">대구 도원동 오피스텔</span>
            </h1>

            <p className="hero__sub">
              대구 원도심의 중심, 1,150세대 프리미엄 랜드마크.
              <br />
              25평형 2억대 · 즉시 입주 가능한 잔여세대를 지금 만나보세요.
            </p>

            <ul className="hero__chips">
              {HERO_CHIPS.map((chip) => (
                <li className="hero__chip" key={chip.strong}>
                  <b>{chip.strong}</b>
                  {chip.label}
                </li>
              ))}
            </ul>

            <div className="hero__cta">
              <a className="btn btn--gold" href="#reserve">
                <IconCalendar />
                방문예약 신청하기
              </a>
              <a className="btn" href={CONTACT.phoneHref}>
                <IconPhone />
                {CONTACT.phone} 전화상담
              </a>
            </div>
          </div>

          <div className="hero__scroll">
            SCROLL
            <i />
          </div>
        </section>

        {/* ================= KEY POINTS ================= */}
        <section className="keys" aria-label="핵심 소구 포인트">
          <div className="wrap">
            <div className="keys__inner">
              <div className="keys__item" data-reveal>
                <span className="keys__k">PRICE</span>
                <p className="keys__label">
                  25평형 <b>2억대</b>
                </p>
                <p className="keys__sub">방 3 · 욕실 2, 합리적인 분양가</p>
              </div>
              <div className="keys__item" data-reveal data-delay="80">
                <span className="keys__k">MOVE IN</span>
                <p className="keys__label">
                  <b>즉시 입주</b> 가능
                </p>
                <p className="keys__sub">기다림 없이 바로 시작하는 새 집</p>
              </div>
              <div className="keys__item" data-reveal data-delay="160">
                <span className="keys__k">EDUCATION</span>
                <p className="keys__label">
                  <b>초품아</b> · 수창초 도보 5분
                </p>
                <p className="keys__sub">단지 내 종로엠스쿨 교육특화</p>
              </div>
              <div className="keys__item" data-reveal data-delay="240">
                <span className="keys__k">LOCATION</span>
                <p className="keys__label">
                  <b>초역세권</b> 3호선 달성공원역
                </p>
                <p className="keys__sub">도보 2분, 원도심 생활 인프라</p>
              </div>
            </div>
          </div>
        </section>

        {/* ================= OVERVIEW ================= */}
        <section className="section section--cream" id="overview">
          <div className="wrap">
            <div className="sec-head" data-reveal>
              <span className="sec-num">01 — OVERVIEW</span>
              <h2 className="sec-title">
                사업<em>개요</em>
              </h2>
              <p className="sec-desc">
                대구 중구 도원동 일원, 지하 6층 ~ 지상 49층 5개동 1,150세대. 흔히 도원 힐스테이트로
                불리는 힐스테이트 도원 센트럴은 아파트 894세대와 오피스텔 256실이 함께하는 원도심
                대단지입니다.
              </p>
            </div>

            <div className="overview" style={{ marginTop: "clamp(32px, 4vw, 56px)" }}>
              <div className="overview__media" data-reveal>
                <Image
                  src="/images/overview-render.webp"
                  alt="힐스테이트 도원 센트럴 투시도"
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

            <div style={{ marginTop: "clamp(44px, 5vw, 76px)" }} data-reveal>
              <TypeTabs />
            </div>
          </div>
        </section>

        {/* ================= RESERVE / VISIT ================= */}
        <span id="reserve" aria-hidden="true" style={{ display: "block", height: 0 }} />
        <section className="section section--navy" id="visit">
          <div className="wrap">
            <div className="visit-promo" data-reveal>
              <div className="visit-promo__head">
                <span className="visit-promo__eyebrow">SPECIAL EVENT · 방문예약 고객 혜택</span>
              </div>

              <div className="visit-promo__body">
                <a
                  className="visit-promo__poster"
                  href={CONTACT.phoneHref}
                  aria-label={`방문예약 및 상담 문의 ${CONTACT.phone} 전화 연결`}
                >
                  <Image
                    src="/images/visit-promo.jpg"
                    alt="도원 힐스테이트 중구 태평로 84㎡ 2억대 마지막 부적격 세대 · 예약 후 방문 시 신세계 상품권 제공 · 상담 문의 1800-1995"
                    width={1373}
                    height={2048}
                    sizes="(max-width: 900px) 88vw, 380px"
                  />
                </a>

                <div className="visit-promo__side">
                  <span className="visit-promo__kicker">HILLSTATE · VISIT BENEFIT</span>
                  <p className="visit-promo__title">
                    예약 후 방문만 해도
                    <br />
                    <em>신세계 상품권</em> 제공
                  </p>
                  <ul className="visit-promo__list">
                    <li>
                      <b>84㎡ · 2억대</b>
                      <span>중구 태평로</span>
                    </li>
                    <li>
                      <b>마지막 부적격 세대</b>
                      <span>계약 시 특별 선물</span>
                    </li>
                    <li>
                      <b>대단지 첫 입주</b>
                      <span>태평로 대장단지</span>
                    </li>
                  </ul>
                  <a className="btn btn--gold visit-promo__cta" href={CONTACT.phoneHref}>
                    <IconPhone />
                    방문예약 · 상담 문의 {CONTACT.phone}
                  </a>
                  <p className="visit-promo__hint">포스터를 클릭하면 바로 전화 연결됩니다.</p>
                </div>
              </div>
            </div>

            <div className="reserve">
              <div className="reserve__info" data-reveal>
                <div className="sec-head">
                  <span className="sec-num">02 — VISIT</span>
                  <h2 className="sec-title">
                    방문<em>예약</em>
                  </h2>
                  <p className="sec-desc">
                    도원 힐스테이트 모델하우스 방문예약을 원하시는 날짜와 시간을 남겨주시면 담당자가
                    확인 후 연락드립니다. 견본주택 방문 전 미리 예약하시면 대기 없이 상담받으실 수
                    있습니다.
                  </p>
                </div>

                <div className="reserve__box">
                  <span>MODEL HOUSE</span>
                  <b>{CONTACT.modelHouse}</b>
                  <small>견본주택 방문 시 안내 문자를 함께 발송해 드립니다.</small>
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

        {/* ================= LOCATION ================= */}
        <section className="section section--navy" id="location">
          <div className="wrap">
            <div className="sec-head" data-reveal>
              <span className="sec-num">03 — LOCATION</span>
              <h2 className="sec-title">
                입지<em>환경</em>
              </h2>
              <p className="sec-desc">
                3호선 달성공원역 도보 2분, 수창초 도보 5분. 동성로와 반월당, 신천대로가 한
                손에 잡히는 대구 원도심의 중심 입지입니다.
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
                  alt="힐스테이트 도원 센트럴 입지 환경 지도"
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

        {/* ================= AERIAL BAND ================= */}
        <section className="band" aria-label="단지 광역 조감">
          <Image
            src="/images/aerial-wide.webp"
            alt="힐스테이트 도원 센트럴 광역 조감도"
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

        {/* ================= COMPLEX ================= */}
        <section className="section section--cream" id="complex">
          <div className="wrap">
            <div className="sec-head" data-reveal>
              <span className="sec-num">04 — SITE PLAN</span>
              <h2 className="sec-title">
                단지<em>배치도</em>
              </h2>
              <p className="sec-desc">
                101동부터 105동까지 5개동이 남향 중심으로 배치됩니다. 타입별 색상으로 동 위치를
                확인하실 수 있습니다.
              </p>
            </div>

            <div className="complex" style={{ marginTop: "clamp(30px, 3.6vw, 48px)" }}>
              <div className="complex__media" data-reveal>
                <a
                  className="zoomable"
                  href="/images/site-plan.webp"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="단지배치도 크게 보기"
                >
                  <Image
                    src="/images/site-plan.webp"
                    alt="힐스테이트 도원 센트럴 단지배치도"
                    width={1600}
                    height={919}
                    sizes="(max-width: 1100px) 92vw, 700px"
                    style={{ width: "100%", height: "auto" }}
                  />
                </a>
              </div>

              <div data-reveal data-delay="110">
                <p className="complex__caption">
                  101동 ~ 105동 · 5개동 · 지하 6층 ~ 지상 49층
                </p>

                <p className="complex__types-title">아파트 타입</p>
                <ul className="type-chips">
                  {DONG_LEGEND.map((t) => (
                    <li key={t.name}>
                      <i style={{ background: t.color }} />
                      <b>{t.name}</b>
                      <span>{t.households}</span>
                    </li>
                  ))}
                </ul>

                <p className="complex__types-title" style={{ marginTop: 24 }}>
                  오피스텔 타입
                </p>
                <ul className="type-chips">
                  {OT_LEGEND.map((t) => (
                    <li key={t.name}>
                      <i style={{ background: t.color }} />
                      <b>{t.name.replace("오피스텔 ", "")}</b>
                      <span>{t.households}</span>
                      <small>
                        {t.name.includes("84A") ? "84A1 · A2 · A3" : "84B1 · B2 · B3"}
                      </small>
                    </li>
                  ))}
                </ul>

                <div className="complex__sum">
                  아파트 <b>894세대</b> · 오피스텔 <b>256실</b> · 합계 <b>1,150세대</b>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================= PLANS ================= */}
        <section className="section section--paper" id="plan">
          <div className="wrap">
            <div className="sec-head" data-reveal>
              <span className="sec-num">05 — UNIT PLAN</span>
              <h2 className="sec-title">
                평면<em>정보</em>
              </h2>
              <p className="sec-desc">
                25평형(84㎡) 잔여세대는 방 3개 · 욕실 2개 구성입니다. 25평형(84㎡) 오피스텔 6개
                타입의 실제 평면도를 그대로 확인하세요.
              </p>
            </div>

            <div data-reveal data-delay="80">
              <PlanViewer />
            </div>
          </div>
        </section>

        {/* ================= PREMIUM ================= */}
        <section className="section section--burgundy" id="premium">
          <div className="wrap">
            <div className="sec-head" data-reveal>
              <span className="sec-num">06 — PREMIUM</span>
              <h2 className="sec-title">
                특화<em>설계</em>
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

        {/* ================= PRICE ================= */}
        <section className="section section--cream" id="price">
          <div className="wrap">
            <div className="price">
              <div data-reveal>
                <div className="sec-head">
                  <span className="sec-num">07 — PRICE</span>
                  <h2 className="sec-title">
                    분양<em>조건</em>
                  </h2>
                  <p className="sec-desc">
                    대구 도원동 힐스테이트 25평형을 2억대에. 잔여세대 한정 분양으로 즉시 입주가
                    가능하며, 도원 힐스테이트 분양가는 층·향에 따라 달라질 수 있습니다. 정확한
                    분양가와 잔여 현황은 1800-1995로 문의하세요.
                  </p>
                </div>

                <ul className="price__list">
                  <li>
                    <span className="price__check">
                      <IconCheck />
                    </span>
                    <span>
                      <b>25평형(84㎡) 2억대</b> · 방 3 · 욕실 2 구성
                    </span>
                  </li>
                  <li>
                    <span className="price__check">
                      <IconCheck />
                    </span>
                    <span>
                      <b>즉시 입주 가능</b> · 입주 지정 기간 내 바로 입주
                    </span>
                  </li>
                  <li>
                    <span className="price__check">
                      <IconCheck />
                    </span>
                    <span>
                      <b>초품아 · 초역세권</b> · 수창초 도보 5분, 달성공원역 도보 2분
                    </span>
                  </li>
                  <li>
                    <span className="price__check">
                      <IconCheck />
                    </span>
                    <span>
                      <b>현대건설 힐스테이트</b> 브랜드 프리미엄
                    </span>
                  </li>
                </ul>

                <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginTop: 28 }}>
                  <a className="btn" href="#reserve">
                    <IconCalendar />
                    방문예약 신청
                  </a>
                  <a className="btn btn--outline" href={CONTACT.phoneHref}>
                    <IconPhone />
                    {CONTACT.phone}
                  </a>
                </div>
              </div>

              <div className="price__figure" data-reveal data-delay="120">
                <span className="eyebrow" style={{ color: "var(--gold-3)" }}>
                  25 PYUNG · 84㎡
                </span>
                <div className="price__big">
                  <b>2억</b>
                  <span>대</span>
                </div>
                <p className="price__caption">25평형(84㎡) 분양가</p>
                <p className="price__meta">
                  방 3 · 욕실 2 · 드레스룸 · 팬트리
                  <br />
                  층·향·잔여세대에 따라 상이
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

        {/* ================= FAQ ================= */}
        <section className="section section--paper" id="faq" aria-labelledby="faq-title">
          <div className="wrap">
            <div className="sec-head" data-reveal>
              <span className="sec-num">08 — FAQ</span>
              <h2 className="sec-title" id="faq-title">
                자주 <em>묻는 질문</em>
              </h2>
              <p className="sec-desc">
                분양 문의 전에 자주 확인하시는 내용을 정리했습니다. 더 자세한 사항은 1800-1995로
                문의하세요.
              </p>
            </div>

            <div className="faq" data-reveal data-delay="80">
              {FAQ.map((item, i) => (
                <details className="faq__item" key={item.q} open={i === 0}>
                  <summary>
                    <span className="faq__index">{String(i + 1).padStart(2, "0")}</span>
                    <h3 className="faq__q">{item.q}</h3>
                  </summary>
                  <p className="faq__a">{item.a}</p>
                </details>
              ))}
            </div>

            <p className="faq__updated">
              최종 안내 기준일: <time dateTime={LAST_UPDATED}>2026년 12월 22일</time>
            </p>
          </div>
        </section>
      </main>

      {/* ================= FOOTER ================= */}
      <footer className="footer">
        <div className="wrap">
          <div className="footer__top">
            <div className="footer__brand">
              <span className="brand__mark"><img src="/images/hillstate-h-burgundy.png" alt="" width={1626} height={1014} /></span>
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

          <div className="footer__meta">
            <p>
              <strong>사업명</strong> 힐스테이트 도원 센트럴
              <strong style={{ marginLeft: 24 }}>시공</strong> {CONTACT.developer}
            </p>
            <p>
              <strong>소재지</strong> {CONTACT.address}
            </p>
            <p>
              <strong>견본주택</strong> {CONTACT.modelHouse}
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
            잔여세대 현황은 시점에 따라 달라질 수 있습니다. 계약 전 반드시 견본주택에서 확인하시기
            바랍니다. 본 페이지는 분양 홍보 및 방문예약 안내를 목적으로 제작되었습니다.
          </p>

          <p className="footer__copy">© {new Date().getFullYear()} HILLSTATE · ALL RIGHTS RESERVED.</p>
        </div>
      </footer>

      {/* ================= MOBILE BAR ================= */}
      <div className="mobilebar" role="navigation" aria-label="빠른 상담">
        <a className="mobilebar__btn mobilebar__btn--call" href={CONTACT.phoneHref}>
          <IconPhone />
          {CONTACT.phone} 전화상담
        </a>
        <a className="mobilebar__btn mobilebar__btn--reserve" href="#reserve">
          <IconCalendar />
          방문예약 신청
        </a>
      </div>
    </>
  );
}

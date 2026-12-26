import type { Metadata } from "next";
import { CONTACT, FAQ, LAST_UPDATED, MAP_LINKS, SITE_PAGES } from "./site";

/**
 * 사이트 SEO 기준값
 * - SITE_URL 은 실제 HTTPS 로 서비스되는 주소를 쓴다.
 *   (커스텀 도메인 연결이 끝나면 Vercel 환경변수 NEXT_PUBLIC_SITE_URL 로 교체)
 */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://dowon-hillstate.vercel.app"
).replace(/\/+$/, "");

export const SITE_NAME = CONTACT.brand;

export const TITLE =
  "힐스테이트 도원 센트럴 오피스텔 | 25% 할인·잔여세대·분양가";

export const OG_TITLE = TITLE;

/** 전화번호의 하이픈을 줄바꿈되지 않는 U+2011 NON-BREAKING HYPHEN으로 표기 */
export const PHONE_NB = CONTACT.phone.replace("-", "\u2011");

/** 검색결과 스니펫에서 잘리지 않도록 80자대(한글 기준)로 유지 */
export const DESCRIPTION = `대구 태평로 힐스테이트 도원 센트럴 오피스텔 잔여세대·부적격 25% 할인 | 실물집 관람·주소 문자전송 ☎${PHONE_NB}`;

export const OG_DESCRIPTION = DESCRIPTION;

export const KEYWORDS = [
  "힐스테이트 도원 센트럴 오피스텔",
  "대구 도원동 오피스텔",
  "대구 도원동 즉시입주",
  "힐스테이트 도원 센트럴 즉시입주",
  "도원동 모델하우스",
  "힐스테이트 도원 센트럴 모델하우스 방문예약",
  "도원 힐스테이트",
  "힐스테이트 도원 센트럴",
  "힐스테이트 도원 센트럴 잔여세대",
  "힐스테이트 도원 센트럴 분양가",
  "힐스테이트 도원 센트럴 모델하우스",
  "힐스테이트 도원 센트럴 방문예약",
  "대구 도원 힐스테이트",
  "도원동 힐스테이트",
  "힐스테이트 도원",
  "대구 힐스테이트 도원 센트럴",
  "도원 힐스테이트 잔여세대",
  "도원 힐스테이트 분양가",
  "도원 힐스테이트 모델하우스",
  "도원 힐스테이트 방문예약",
  "대구 도원동 힐스테이트 25평형",
  "25평형 2억대 즉시입주",
  "대구 즉시입주 아파트",
  "대구 즉시입주 오피스텔",
  "대구 중구 미분양",
  "대구 중구 아파트 분양",
  "대구 중구 오피스텔 분양",
  "달성공원역 아파트",
  "달성공원역 오피스텔",
  "수창초 아파트",
  "도원동 아파트",
  "도원동 오피스텔",
  "중구 재개발 아파트",
  "힐스테이트 분양",
  "25평형 아파트",
  "대구 원도심 아파트",
  "현대건설",
];

export const OG_IMAGE = {
  url: "/og-image.png",
  width: 1200,
  height: 630,
  alt: "힐스테이트 도원 센트럴 조감도 – 대구 중구 도원동 1,150세대 프리미엄 랜드마크",
} as const;

/** 네이버 서치어드바이저 소유확인 */
export const NAVER_VERIFICATION = "a80898f94e741d3151f309ad289f17b4b5a1fc18";

/** 구글 서치콘솔 소유확인 */
export const GOOGLE_VERIFICATION = "Iy0k1hTYE6leHOJbp84QpdEWZkIlnFI7Uo5sTPBFSYY";

const ORG_ID = `${SITE_URL}/#organization`;
const COMPLEX_ID = `${SITE_URL}/#apartment`;
const LISTING_ID = `${SITE_URL}/#listing`;
const WEBSITE_ID = `${SITE_URL}/#website`;
const FAQ_ID = `${SITE_URL}/#faq`;
const NAV_ID = `${SITE_URL}/#navigation`;

/**
 * 구조화 데이터 (schema.org @graph)
 * - WebSite : 사이트
 * - SiteNavigationElement : 서브 페이지 5개 (네이버·구글 사이트링크)
 * - ApartmentComplex : 단지 정보
 * - RealEstateListing : 분양 매물 정보
 * - RealEstateAgent(LocalBusiness) : 분양 문의처 (모델하우스 상세 주소는 넣지 않음)
 * - FAQPage : 자주 묻는 질문
 */
export const JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": WEBSITE_ID,
      url: `${SITE_URL}/`,
      name: SITE_NAME,
      inLanguage: "ko-KR",
      dateModified: LAST_UPDATED,
      publisher: { "@id": ORG_ID },
    },
    {
      "@type": "SiteNavigationElement",
      "@id": NAV_ID,
      name: SITE_PAGES.map((p) => p.label),
      url: SITE_PAGES.map((p) => `${SITE_URL}${p.path}`),
    },
    {
      "@type": "ApartmentComplex",
      "@id": COMPLEX_ID,
      name: SITE_NAME,
      alternateName: [
        "힐스테이트 도원 센트럴 오피스텔",
        "도원 힐스테이트",
        "힐스테이트 도원 센트럴 잔여세대 분양",
      ],
      keywords:
        "도원 힐스테이트, 힐스테이트 도원 센트럴, 대구 중구 도원동 25평형 잔여세대, 즉시 입주, 모델하우스 방문예약",
      description:
        "대구광역시 중구 도원동 3-11번지 일원에 들어서는 지하 6층~지상 49층, 5개동, 총 1,150세대(아파트 894세대·오피스텔 256실) 프리미엄 랜드마크.",
      url: `${SITE_URL}/`,
      image: [`${SITE_URL}/og-image.png`, `${SITE_URL}/images/hero-cover.webp`],
      logo: `${SITE_URL}/icon.png`,
      telephone: CONTACT.phone,
      address: {
        "@type": "PostalAddress",
        streetAddress: "태평로 50 (도원동 3-11번지 일원)",
        addressLocality: "중구",
        addressRegion: "대구광역시",
        addressCountry: "KR",
      },
      additionalProperty: [
        {
          "@type": "PropertyValue",
          name: "총 세대수",
          value: "1,150세대 (아파트 894세대 · 오피스텔 256실)",
        },
        {
          "@type": "PropertyValue",
          name: "건축규모",
          value: "지하 6층 ~ 지상 49층, 5개동",
        },
        {
          "@type": "PropertyValue",
          name: "오피스텔",
          value: "256실 (84A 172실 · 84B 84실, 84A1~84A3·84B1~84B3 6개 타입)",
        },
        {
          "@type": "PropertyValue",
          name: "주차대수",
          value: "총 1,781대 (아파트 1,239대 · 오피스텔 342대 · 상업 192대)",
        },
        {
          "@type": "PropertyValue",
          name: "분양가",
          value: "25평형(84㎡) 2억대 · 부적격 세대 25% 할인 분양, 층·향별 상이",
        },
      ],
      amenityFeature: [
        { "@type": "LocationFeatureSpecification", name: "수창초등학교 도보 5분", value: true },
        { "@type": "LocationFeatureSpecification", name: "3호선 달성공원역 도보 2분", value: true },
        { "@type": "LocationFeatureSpecification", name: "단지 내 주차 1,781대", value: true },
      ],
      containsPlace: { "@type": "Place", name: "대구광역시 중구 도원동" },
    },
    {
      "@type": "RealEstateListing",
      "@id": LISTING_ID,
      name: "힐스테이트 도원 센트럴 오피스텔 25평형 잔여세대 분양",
      alternateName: "도원 힐스테이트 25평형 오피스텔 잔여세대",
      url: `${SITE_URL}/`,
      description:
        "힐스테이트 도원 센트럴 오피스텔 25평형(전용 84㎡) 2억대 잔여세대 한정 분양. 부적격 세대 25% 할인, 즉시 입주 가능, 실물집 관람·분양가·방문예약 1800-1995.",
      image: `${SITE_URL}/og-image.png`,
      inLanguage: "ko-KR",
      dateModified: LAST_UPDATED,
      lastReviewed: LAST_UPDATED,
      isRelatedTo: { "@id": COMPLEX_ID },
      about: { "@id": COMPLEX_ID },
      address: {
        "@type": "PostalAddress",
        streetAddress: "태평로 50 (도원동 3-11번지 일원)",
        addressLocality: "중구",
        addressRegion: "대구광역시",
        addressCountry: "KR",
      },
      offers: {
        "@type": "Offer",
        priceSpecification: {
          "@type": "PriceSpecification",
          minPrice: 200000000,
          priceCurrency: "KRW",
        },
        description: "부적격 세대 25% 할인 분양 – 25평형(84㎡) 2억대, 층·향별 상이",
        availability: "https://schema.org/InStock",
        url: `${SITE_URL}/#reserve`,
        seller: { "@id": ORG_ID },
      },
    },
    {
      "@type": ["RealEstateAgent", "LocalBusiness"],
      "@id": ORG_ID,
      name: "힐스테이트 도원 센트럴 분양 문의",
      url: `${SITE_URL}/`,
      image: `${SITE_URL}/og-image.png`,
      logo: `${SITE_URL}/icon.png`,
      telephone: CONTACT.phone,
      priceRange: "2억원대",
      areaServed: { "@type": "AdministrativeArea", name: "대구광역시 중구" },
      geo: {
        "@type": "GeoCoordinates",
        latitude: 35.87657,
        longitude: 128.58275,
      },
      hasMap: MAP_LINKS.naver,
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: [
            "Monday",
            "Tuesday",
            "Wednesday",
            "Thursday",
            "Friday",
            "Saturday",
            "Sunday",
          ],
          opens: "09:00",
          closes: "18:00",
        },
      ],
      parentOrganization: { "@type": "Organization", name: CONTACT.developer },
    },
    {
      "@type": "FAQPage",
      "@id": FAQ_ID,
      url: `${SITE_URL}/#faq`,
      inLanguage: "ko-KR",
      dateModified: LAST_UPDATED,
      lastReviewed: LAST_UPDATED,
      about: { "@id": COMPLEX_ID },
      isPartOf: { "@id": WEBSITE_ID },
      publisher: { "@id": ORG_ID },
      mainEntity: FAQ.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.a,
        },
      })),
    },
  ],
} as const;

/** 서브 페이지 메타데이터 (고유 title · description · canonical · OG/Twitter) */
export function pageMetadata({
  path,
  title,
  description,
}: {
  path: string;
  title: string;
  description: string;
}): Metadata {
  const ogTitle = title.includes(SITE_NAME) ? title : `${title} | ${SITE_NAME}`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      locale: "ko_KR",
      url: path,
      title: ogTitle,
      description,
      images: [{ ...OG_IMAGE }],
    },
    twitter: {
      card: "summary_large_image",
      title: ogTitle,
      description,
      images: [
        { url: OG_IMAGE.url, width: OG_IMAGE.width, height: OG_IMAGE.height, alt: OG_IMAGE.alt },
      ],
    },
  };
}

/** BreadcrumbList 구조화 데이터 (홈 › 현재 페이지) */
export function breadcrumbJsonLd(label: string, path: string) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "홈", item: `${SITE_URL}/` },
      { "@type": "ListItem", position: 2, name: label, item: `${SITE_URL}${path}` },
    ],
  };
}

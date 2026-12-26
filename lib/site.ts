/**
 * 힐스테이트 도원 센트럴 – 사이트 공통 데이터
 * 출처: 현대건설 분양 홍보 자료 및 현장 안내 자료
 */

/** 최종 안내 기준일 (페이지·JSON-LD dateModified 공통) */
export const LAST_UPDATED = "2026-12-26";

export const CONTACT = {
  brand: "힐스테이트 도원 센트럴",
  brandEn: "HILLSTATE",
  phone: "1800-1995",
  phoneHref: "tel:1800-1995",
  email: "21binibini@naver.com",
  site: "대구광역시 중구 도원동 3-11번지 일원",
  parcelShort: "도원동 3-11번지 일원",
  roadAddress: "대구광역시 중구 태평로 50",
  address: "대구광역시 중구 태평로 50 (도원동 3-11번지 일원)",
  /** 모델하우스(견본주택) 상세 주소는 사이트에 넣지 않고 전화 예약 시 문자로만 안내한다 */
  modelHouseNote: "모델하우스 주소는 전화 예약 시 문자로 안내",
  developer: "현대건설",
  hours: "평일·주말 09:00 ~ 18:00",
} as const;

/** 지도 검색 링크 (단지명 기준 검색 결과) */
export const MAP_LINKS = {
  naver:
    "https://map.naver.com/p/search/%ED%9E%90%EC%8A%A4%ED%85%8C%EC%9D%B4%ED%8A%B8%20%EB%8F%84%EC%9B%90%20%EC%84%BC%ED%8A%B8%EB%9F%B4",
  kakao:
    "https://map.kakao.com/?q=%ED%9E%90%EC%8A%A4%ED%85%8C%EC%9D%B4%ED%8A%B8%20%EB%8F%84%EC%9B%90%20%EC%84%BC%ED%8A%B8%EB%9F%B4",
} as const;

export const NAV = [
  { id: "overview", label: "사업개요" },
  { id: "location", label: "입지환경" },
  { id: "complex", label: "단지배치도" },
  { id: "plan", label: "평면정보" },
  { id: "premium", label: "특화설계" },
  { id: "faq", label: "FAQ" },
] as const;

/** 서브 페이지 (상단 메뉴 · 푸터 · sitemap.xml · SiteNavigationElement 공통) */
export const SITE_PAGES = [
  { path: "/overview", label: "사업개요", desc: "단지 기본 정보·즉시입주·오피스텔 특징" },
  { path: "/location", label: "입지환경", desc: "대구 태평로·교통·생활 인프라" },
  { path: "/units", label: "평면·타입", desc: "25평형(84㎡) 오피스텔 6개 타입 평면도" },
  { path: "/benefit", label: "할인혜택", desc: "부적격 25% 할인·잔여세대 분양 조건" },
  { path: "/visit", label: "방문예약", desc: "방문예약 신청·관람 안내" },
] as const;

export const HERO_CHIPS = [
  { strong: "25평형", label: "2억대" },
  { strong: "즉시", label: "입주 가능" },
  { strong: "초품아", label: "수창초 도보 5분" },
  { strong: "초역세권", label: "3호선 달성공원역" },
] as const;

export const SPECS = [
  { k: "사업명", v: "힐스테이트 도원 센트럴" },
  { k: "대지위치", v: "대구광역시 중구 도원동 3-11번지 일원" },
  { k: "도로명주소", v: "대구광역시 중구 태평로 50 (도원동 3-11번지 일원)" },
  { k: "건축규모", v: "지하 6층 ~ 지상 49층, 5개동" },
  { k: "총 세대수", v: "1,150세대 (아파트 894세대 · 오피스텔 256실)" },
  { k: "대지면적", v: "16,926.70㎡ (5,120.33평)" },
  { k: "건축면적", v: "11,946.33㎡ (3,613.83평)" },
  { k: "연면적", v: "247,719.53㎡ (74,935.16평)" },
  { k: "주차대수", v: "총 1,781대 (아파트 1,239대 · 오피스텔 342대 · 상업 192대)" },
  { k: "시공사", v: "현대건설" },
] as const;

export type TypeRow = {
  name: string;
  households: string;
  exclusive: string;
  supply: string;
};

export const APT_TYPES: TypeRow[] = [
  { name: "84A", households: "178세대", exclusive: "84.99㎡ / 25.71평", supply: "120.18㎡ / 36.35평" },
  { name: "84B", households: "178세대", exclusive: "84.99㎡ / 25.71평", supply: "120.18㎡ / 36.35평" },
  { name: "84C", households: "178세대", exclusive: "84.99㎡ / 25.71평", supply: "120.18㎡ / 36.35평" },
  { name: "99", households: "90세대", exclusive: "99.97㎡ / 30.24평", supply: "141.88㎡ / 42.92평" },
  { name: "107A", households: "180세대", exclusive: "107.98㎡ / 32.66평", supply: "151.87㎡ / 45.94평" },
  { name: "107B", households: "90세대", exclusive: "107.98㎡ / 32.66평", supply: "151.87㎡ / 45.94평" },
];

export const OT_TYPES: TypeRow[] = [
  { name: "84A1", households: "56실", exclusive: "84.92㎡ / 25.68평", supply: "121.21㎡ / 36.67평" },
  { name: "84A2", households: "60실", exclusive: "84㎡대", supply: "121㎡대" },
  { name: "84A3", households: "56실", exclusive: "84㎡대", supply: "121㎡대" },
  { name: "84B1", households: "28실", exclusive: "84㎡대", supply: "121㎡대" },
  { name: "84B2", households: "28실", exclusive: "84㎡대", supply: "121㎡대" },
  { name: "84B3", households: "28실", exclusive: "84㎡대", supply: "121㎡대" },
];

export const LOCATION_FEATURES = [
  {
    icon: "train",
    title: "교통",
    subtitle: "초역세권 · 사통팔달 도로망",
    items: [
      "3호선 달성공원역 도보 2분 이내(약 400m)",
      "신천대로 · 신천동로 · 태평로 · 국채보상로 등 간선도로",
      "대구역 · 동대구역 · 공항으로 빠르게 연결",
    ],
  },
  {
    icon: "school",
    title: "교육",
    subtitle: "초품아 · 단지 내 교육특화",
    items: [
      "수창초등학교 도보 5분 이내",
      "중 · 고등학교 도보 15분 이내",
      "단지 내 종로엠스쿨(기숙 · 영어 · 수학) 운영",
    ],
  },
  {
    icon: "culture",
    title: "생활 · 문화",
    subtitle: "원도심 라이프",
    items: [
      "동성로 · 중앙로 · 반월당 상권 인접",
      "롯데백화점 · 이마트 · 롯데마트 등 대형 유통시설",
      "예술발전소 · 콘서트하우스 · 오페라하우스 등 문화시설",
    ],
  },
  {
    icon: "growth",
    title: "미래가치",
    subtitle: "중구 도원동 일원",
    items: [
      "중구 도원동 일원 정비사업과 함께하는 원도심 재도약",
      "노후 주거지 개선에 따른 주거환경 상향 기대",
      "1,150세대 대단지가 만드는 지역 랜드마크",
    ],
  },
] as const;

export type Plan = {
  id: string;
  group: "apt" | "ot";
  name: string;
  pyeong: string;
  rooms: string;
  baths: string;
  households: string;
  exclusive: string;
  supply: string;
  extra?: { k: string; v: string }[];
  image: string;
  points: string[];
};

export const PLANS: Plan[] = [
  {
    id: "84a",
    group: "apt",
    name: "84A",
    pyeong: "25평형",
    rooms: "침실 3",
    baths: "욕실 2",
    households: "178세대",
    exclusive: "84.99㎡ / 25.71평",
    supply: "120.18㎡ / 36.35평",
    extra: [{ k: "확장면적", v: "9.52평" }],
    image: "/images/plan-84a.webp",
    points: ["너른 수납공간", "대형 드레스룸 제공", "자녀방 붙박이장 제공", "폭 넓은 거실"],
  },
  {
    id: "84b",
    group: "apt",
    name: "84B",
    pyeong: "25평형",
    rooms: "침실 3",
    baths: "욕실 2",
    households: "178세대",
    exclusive: "84.99㎡ / 25.71평",
    supply: "120.18㎡ / 36.35평",
    extra: [{ k: "확장면적", v: "9.52평" }],
    image: "/images/plan-84b.webp",
    points: ["자녀방 붙박이장 제공", "대형 드레스룸 제공", "폭 넓은 거실"],
  },
  {
    id: "84c",
    group: "apt",
    name: "84C",
    pyeong: "25평형",
    rooms: "침실 3",
    baths: "욕실 2",
    households: "178세대",
    exclusive: "84.99㎡ / 25.71평",
    supply: "120.18㎡ / 36.35평",
    extra: [{ k: "확장면적", v: "9.52평" }],
    image: "/images/plan-84c.webp",
    points: ["대형 드레스룸 제공", "자녀방 붙박이장 제공", "폭 넓은 거실"],
  },
  {
    id: "99",
    group: "apt",
    name: "99",
    pyeong: "30평형",
    rooms: "침실 4",
    baths: "욕실 2",
    households: "90세대",
    exclusive: "99.97㎡ / 30.24평",
    supply: "141.88㎡ / 42.92평",
    image: "/images/plan-99.webp",
    points: ["침실 4 구성", "대형 드레스룸", "폭 넓은 거실"],
  },
  {
    id: "107a",
    group: "apt",
    name: "107A",
    pyeong: "32평형",
    rooms: "침실 3",
    baths: "욕실 2",
    households: "180세대",
    exclusive: "107.98㎡ / 32.66평",
    supply: "151.87㎡ / 45.94평",
    image: "/images/plan-107a.webp",
    points: ["대형 드레스룸", "너른 수납공간", "폭 넓은 거실"],
  },
  {
    id: "107b",
    group: "apt",
    name: "107B",
    pyeong: "32평형",
    rooms: "침실 3",
    baths: "욕실 2",
    households: "90세대",
    exclusive: "107.98㎡ / 32.66평",
    supply: "151.87㎡ / 45.94평",
    image: "/images/plan-107b.webp",
    points: ["대형 드레스룸", "너른 주방 발코니", "폭 넓은 거실"],
  },
  {
    id: "ot84a1",
    group: "ot",
    name: "84A1",
    pyeong: "25평형 오피스텔",
    rooms: "침실 3",
    baths: "욕실 2",
    households: "56실",
    exclusive: "84.92㎡ / 25.68평",
    supply: "121.21㎡ / 36.67평",
    extra: [{ k: "테라스면적", v: "1.27평" }],
    image: "/images/plan-ot-84a1.webp",
    points: ["파우더룸 · 드레스룸 제공", "넓은 테라스 공간 제공", "넓은 주방 발코니"],
  },
  {
    id: "ot84a2",
    group: "ot",
    name: "84A2",
    pyeong: "25평형 오피스텔",
    rooms: "침실 3",
    baths: "욕실 2",
    households: "60실",
    exclusive: "84㎡대",
    supply: "121㎡대",
    image: "/images/plan-ot-84a2.webp",
    points: ["파우더룸 · 드레스룸 제공", "넓은 테라스 공간 제공"],
  },
  {
    id: "ot84a3",
    group: "ot",
    name: "84A3",
    pyeong: "25평형 오피스텔",
    rooms: "침실 3",
    baths: "욕실 2",
    households: "56실",
    exclusive: "84㎡대",
    supply: "121㎡대",
    image: "/images/plan-ot-84a3.webp",
    points: ["파우더룸 · 드레스룸 제공", "넓은 테라스 공간 제공"],
  },
  {
    id: "ot84b1",
    group: "ot",
    name: "84B1",
    pyeong: "25평형 오피스텔",
    rooms: "침실 3",
    baths: "욕실 2",
    households: "28실",
    exclusive: "84㎡대",
    supply: "121㎡대",
    image: "/images/plan-ot-84b1.webp",
    points: ["파우더룸 · 드레스룸 제공", "넓은 주방 발코니"],
  },
  {
    id: "ot84b2",
    group: "ot",
    name: "84B2",
    pyeong: "25평형 오피스텔",
    rooms: "침실 3",
    baths: "욕실 2",
    households: "28실",
    exclusive: "84㎡대",
    supply: "121㎡대",
    image: "/images/plan-ot-84b2.webp",
    points: ["파우더룸 · 드레스룸 제공", "넓은 주방 발코니"],
  },
  {
    id: "ot84b3",
    group: "ot",
    name: "84B3",
    pyeong: "25평형 오피스텔",
    rooms: "침실 3",
    baths: "욕실 2",
    households: "28실",
    exclusive: "84㎡대",
    supply: "121㎡대",
    image: "/images/plan-ot-84b3.webp",
    points: ["파우더룸 · 드레스룸 제공", "넓은 주방 발코니"],
  },
];

export const PREMIUM = [
  {
    tag: "BEST LIFE",
    title: "고품격 라이프",
    items: [
      { k: "HEALING", v: "힐링 · 안전 · 안심" },
      { k: "HUB", v: "공유 · 공감 · 휴게" },
      { k: "HIGH-TECH", v: "첨단 · 스마트" },
    ],
    note: "삶의 격을 높이는 커뮤니티와 조경, 첨단 설비를 한 번에.",
  },
  {
    tag: "BEST SYSTEM",
    title: "스마트 시스템",
    items: [
      { k: "에너지절감", v: "세대 에너지관리(HEMS) · 대기전력차단 · 지하주차장 지능형 조명" },
      { k: "안전", v: "무인경비 · 차번인식 주차 · CCTV 200만화소 · Push-Pull 도어록" },
      { k: "청정", v: "HEPA 필터 전열교환 환기 · 드레스룸 난방 및 배기" },
      { k: "편의", v: "10인치 월패드 · 스마트폰 키 · 무인택배 · Hi-oT" },
    ],
    note: "보이지 않는 곳까지 생각한 설비로 쾌적하고 안전한 주거환경을 완성합니다.",
  },
  {
    tag: "BEST EDUCATION",
    title: "교육 특화",
    items: [
      { k: "단지 내 교육", v: "대구 최초 종로엠스쿨 유치" },
      { k: "프로그램", v: "기숙 · 영어 · 수학 / 수준별 학습" },
      { k: "입주민 혜택", v: "입주민 우선등록 · 학원비 30% 할인(아파트)" },
      { k: "강사진", v: "전문 강사 운영 · 서울대 강사" },
    ],
    note: "초품아 입지에 단지 안 교육까지, 아이의 하루가 안전하게 이어집니다.",
  },
] as const;

/** 오피스텔 핵심 요약 (사업개요 표·타입표·분양 조건과 동일한 저장소 자료만 사용) */
export const OT_FACTS = [
  { k: "사업명", v: "힐스테이트 도원 센트럴 (시공 현대건설)" },
  { k: "단지 주소", v: "대구광역시 중구 태평로 50 (도원동 3-11번지 일원)" },
  { k: "단지 규모", v: "지하 6층 ~ 지상 49층, 5개동, 총 1,150세대 (아파트 894세대 · 오피스텔 256실)" },
  { k: "분양 대상", v: "25평형(84㎡) 오피스텔 잔여세대 6개 타입 (84A1~84A3 · 84B1~84B3)" },
  { k: "분양가 · 할인", v: "25평형(84㎡) 2억대 · 부적격 세대 25% 할인 분양 (층·향별 상이)" },
  { k: "입주", v: "즉시 입주 가능 (입주 지정 기간 내 입주)" },
  { k: "주차", v: "총 1,781대 (아파트 1,239대 · 오피스텔 342대 · 상업 192대)" },
  { k: "교통 · 교육", v: "3호선 달성공원역 도보 2분(약 400m) · 수창초 도보 5분 · 단지 내 종로엠스쿨" },
  { k: "분양문의", v: "1800-1995 (평일·주말 09:00 ~ 18:00)" },
] as const;

/** 오피스텔 84A · 84B 타입 비교 (OT_TYPES · PLANS 오피스텔 6개 타입 자료 기준) */
export const OT_COMPARE = {
  groups: [
    {
      key: "84A",
      types: "84A1 · 84A2 · 84A3",
      households: "172실 (56실 · 60실 · 56실)",
      exclusive: "전용 84.92㎡ / 25.68평 (84A1 기준, 그 외 84㎡대)",
      supply: "공급 121.21㎡ / 36.67평 (84A1 기준, 그 외 121㎡대)",
      rooms: "침실 3 · 욕실 2",
      points: "넓은 테라스 공간(84A1 테라스면적 1.27평) · 파우더룸 · 드레스룸",
    },
    {
      key: "84B",
      types: "84B1 · 84B2 · 84B3",
      households: "84실 (28실 · 28실 · 28실)",
      exclusive: "전용 84㎡대",
      supply: "공급 121㎡대",
      rooms: "침실 3 · 욕실 2",
      points: "넓은 주방 발코니 · 파우더룸 · 드레스룸",
    },
  ],
  rows: [
    { label: "세대수", key: "households" },
    { label: "전용면적", key: "exclusive" },
    { label: "공급면적", key: "supply" },
    { label: "구성", key: "rooms" },
    { label: "특화", key: "points" },
  ],
} as const;

/** 자주 묻는 질문 (FAQ 섹션 표시용 · FAQPage JSON-LD와 동일 문구 사용) */
export const FAQ = [
  {
    q: "힐스테이트 도원 센트럴 오피스텔은 어디에 있나요?",
    a: "대구광역시 중구 태평로 50(도원동 3-11번지 일원)에 들어서며, 3호선 달성공원역 도보 2분 이내(약 400m)의 초역세권 입지입니다. 신천대로·태평로 등 간선도로로 대구역, 동대구역, 공항과 빠르게 연결됩니다.",
  },
  {
    q: "부적격 25% 할인 분양이란 무엇인가요?",
    a: "잔여세대 중 부적격 세대에 대해 25% 할인 분양이 진행되고 있습니다. 대상은 25평형(84㎡) 2억대 잔여세대이며, 할인 적용 조건과 잔여 현황은 층·향에 따라 달라질 수 있습니다. 정확한 분양가와 신청 가능 여부는 1800-1995로 문의하시면 안내받을 수 있습니다.",
  },
  {
    q: "잔여세대 분양가와 평형은 어떻게 되나요?",
    a: "잔여세대는 25평형(전용 84㎡) 2억대로, 방 3개·욕실 2개·드레스룸 구성입니다. 분양가는 층·향·잔여세대에 따라 달라질 수 있으며, 정확한 분양가와 잔여 현황은 1800-1995로 문의하시면 안내받을 수 있습니다.",
  },
  {
    q: "즉시입주가 가능한가요?",
    a: "네, 잔여세대는 즉시입주가 가능합니다. 입주 지정 기간 내 바로 입주하실 수 있으며, 세부 입주 일정은 상담 시 안내해 드립니다.",
  },
  {
    q: "오피스텔 평면 타입은 어떻게 구성되어 있나요?",
    a: "오피스텔은 25평형(84㎡대)으로 84A1~84A3, 84B1~84B3의 6개 타입이 있습니다. 84A 타입은 넓은 테라스 공간이 제공되며, 타입별 정확한 면적은 상담 시 안내해 드립니다.",
  },
  {
    q: "방문예약 방법과 관람 안내는 어떻게 되나요?",
    a: "모델하우스 주소는 전화 예약 시 문자로 안내드립니다. 평일·주말 09:00~18:00 상담 가능하며, 방문예약은 전화 1800-1995 또는 홈페이지 방문예약 신청으로 접수하시면 담당자가 확인 후 연락드립니다.",
  },
  {
    q: "단지 규모와 시공사, 학군은 어떻게 되나요?",
    a: "지하 6층~지상 49층, 5개동, 총 1,150세대(아파트 894세대·오피스텔 256실)로 조성되며 시공사는 현대건설입니다. 주차대수는 총 1,781대이며, 수창초등학교 도보 5분 이내 초품아 입지로 단지 내 종로엠스쿨(기숙·영어·수학)이 운영됩니다.",
  },
  {
    q: "오피스텔 84A·84B 타입은 어떻게 다른가요?",
    a: "오피스텔 25평형(84㎡대)은 84A(84A1~84A3, 172실)와 84B(84B1~84B3, 84실)로 나뉩니다. 84A 타입은 넓은 테라스 공간이 제공되며(84A1 테라스면적 1.27평, 전용 84.92㎡·공급 121.21㎡), 84B 타입은 넓은 주방 발코니가 특징입니다. 모든 타입이 침실 3·욕실 2·파우더룸·드레스룸 구성이며, 세부 면적은 상담 시 안내해 드립니다.",
  },
  {
    q: "단지 주차대수는 얼마나 되나요?",
    a: "단지 주차대수는 총 1,781대입니다. 아파트 1,239대, 오피스텔 342대, 상업 192대로 구성되며 차번인식 주차 시스템과 지하주차장 지능형 조명이 적용됩니다.",
  },
  {
    q: "실물집 관람과 주소 안내는 어떻게 받나요?",
    a: "실물집(실제 세대) 관람은 전화 1800-1995 또는 홈페이지 방문예약 신청으로 접수하시면 담당자가 확인 후 연락드립니다. 모델하우스 주소는 전화 예약 시 문자로 안내드리며, 평일·주말 09:00~18:00 상담 가능합니다. 예약 후 방문 시 신세계 상품권이 제공됩니다.",
  },
] as const;

export const TIME_SLOTS = [
  "10:00 ~ 12:00",
  "12:00 ~ 14:00",
  "14:00 ~ 16:00",
  "16:00 ~ 18:00",
  "18:00 ~ 20:00",
  "상담 후 조율",
] as const;

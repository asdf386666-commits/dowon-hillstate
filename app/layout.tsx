import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: "힐스테이트 도원 센트럴 | 분양 홍보 · 방문예약",
  description:
    "대구광역시 중구 도원동 3-11번지 일원, 1,150세대 프리미엄 랜드마크 힐스테이트 도원 센트럴. 25평형 2억대 · 즉시 입주 가능 · 초품아 · 초역세권. 방문예약 1800-1995.",
  keywords: [
    "힐스테이트 도원 센트럴",
    "도원 힐스테이트 센트럴",
    "대구 중구 아파트",
    "도원동 분양",
    "대구 오피스텔 분양",
    "달성공원역 아파트",
  ],
  openGraph: {
    title: "힐스테이트 도원 센트럴 | 분양 홍보 · 방문예약",
    description:
      "대구 원도심 1,150세대 프리미엄 랜드마크. 25평형 2억대, 즉시 입주 가능. 방문예약 1800-1995.",
    type: "website",
    locale: "ko_KR",
    siteName: "힐스테이트 도원 센트럴",
    images: ["/images/hero-cover.webp"],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#0E1A31",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <head>
        <link
          rel="preload"
          href="/fonts/PretendardVariable.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <noscript>
          {/* 자바스크립트 없이도 모든 섹션 내용이 보이도록 */}
          <style>{`[data-reveal]{opacity:1 !important;transform:none !important}`}</style>
        </noscript>
      </head>
      <body>{children}</body>
    </html>
  );
}

import type { Metadata, Viewport } from "next";
import { preload } from "react-dom";
import "./globals.css";
import {
  DESCRIPTION,
  GOOGLE_VERIFICATION,
  JSON_LD,
  KEYWORDS,
  NAVER_VERIFICATION,
  OG_DESCRIPTION,
  OG_IMAGE,
  OG_TITLE,
  SITE_NAME,
  SITE_URL,
  TITLE,
} from "@/lib/seo";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: TITLE,
    template: "%s | 힐스테이트 도원 센트럴",
  },
  description: DESCRIPTION,
  keywords: KEYWORDS,
  applicationName: SITE_NAME,
  category: "부동산 분양",
  alternates: { canonical: "/" },
  verification: {
    google: GOOGLE_VERIFICATION,
    other: { "naver-site-verification": NAVER_VERIFICATION },
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.png", type: "image/png", sizes: "192x192" },
    ],
    shortcut: ["/favicon.ico"],
    apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
  },
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    locale: "ko_KR",
    url: "/",
    title: OG_TITLE,
    description: OG_DESCRIPTION,
    images: [{ ...OG_IMAGE }],
  },
  twitter: {
    card: "summary_large_image",
    title: OG_TITLE,
    description: OG_DESCRIPTION,
    images: [{ url: OG_IMAGE.url, width: OG_IMAGE.width, height: OG_IMAGE.height, alt: OG_IMAGE.alt }],
  },
  appleWebApp: {
    capable: true,
    title: "힐스테이트 도원",
    statusBarStyle: "default",
  },
  formatDetection: { telephone: true, address: true, email: true },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export const viewport: Viewport = {
  themeColor: "#0E1A31",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  // Pretendard 폰트 preload를 React DOM 리소스 API로 한 번만 출력한다.
  // (layout의 <link> 태그로 직접 넣으면 하이드레이션용 preload와 중복 출력됨)
  preload("/fonts/PretendardVariable.woff2", {
    as: "font",
    type: "font/woff2",
    crossOrigin: "anonymous",
  });

  return (
    <html lang="ko-KR">
      <head>
        <script
          type="application/ld+json"
          // 구조화 데이터: 단지·분양 매물·문의처·웹사이트
          dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }}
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

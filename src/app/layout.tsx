import type { Metadata } from "next";
import "./globals.css";
import { BRAND } from "@/lib/brand";
import { assetPath } from "@/lib/paths";

export const metadata: Metadata = {
  title: {
    default: `${BRAND.name} · ${BRAND.nameEn} — ${BRAND.slogan}`,
    template: `%s · ${BRAND.name}`,
  },
  description:
    "이동식 간식 이벤트 전문업체. 70+ 메뉴 · 20+ 장비 대여 · 전국 출장. 기업·학교·관공서·축제 무료 견적. 010-2051-8444",
  keywords: [
    "간식왕", "SNACKING", "이동식 간식", "이벤트 케이터링",
    "간식 대여", "팝콘 대여", "솜사탕 대여", "팥빙수", "츄러스",
    "경남 케이터링", "기업 이벤트", "학교 축제",
  ],
  metadataBase: new URL("https://snacking.wowpia.kr"),
  openGraph: {
    title: `${BRAND.name} · ${BRAND.nameEn}`,
    description: BRAND.slogan,
    url: "https://snacking.wowpia.kr",
    siteName: BRAND.name,
    locale: "ko_KR",
    type: "website",
  },
  icons: {
    icon: assetPath("/images/logo.png"),
    apple: assetPath("/images/logo.png"),
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://cdn.jsdelivr.net" />
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable.min.css"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,400;0,9..144,700;0,9..144,900;1,9..144,700;1,9..144,900&family=JetBrains+Mono:wght@500;700&display=swap"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}

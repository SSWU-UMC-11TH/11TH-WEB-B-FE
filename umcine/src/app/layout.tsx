import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Header } from "../components/layout/header";
import { Providers } from "./providers";
import "./globals.css";

// 모든 페이지에 공통으로 적용할 정보예요. 각 페이지의 title은 template의 %s 자리에 들어가요.
export const metadata: Metadata = {
  title: {
    default: "UMCine",
    template: "%s | UMCine",
  },
  description: "인기 영화를 둘러보고 검색하고, 마음에 드는 영화를 즐겨찾기하는 UMCine예요.",
  openGraph: {
    siteName: "UMCine",
    locale: "ko_KR",
    type: "website",
  },
};

interface RootLayoutProps {
  children: ReactNode;
}

// TanStack Router의 __root.tsx(createRootRoute + Outlet) 역할을 해요. children 자리에 각 페이지가 들어가요.
export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="ko">
      <head>
        {/* Pretendard는 Google Fonts에 없어 기존처럼 CDN 스타일시트로 불러와요. */}
        <link rel="preconnect" href="https://cdn.jsdelivr.net" />
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css"
        />
      </head>
      <body>
        <Providers>
          <div className="flex min-h-screen flex-col bg-[#f8f9fa]">
            <Header />
            {children}
          </div>
        </Providers>
      </body>
    </html>
  );
}

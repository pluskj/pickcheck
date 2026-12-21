import type { Metadata } from "next";
import Link from "next/link";
import { Dices } from "lucide-react";
import { CURRENT_YEAR, SITE_URL } from "@/lib/config";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `결정체크 — ${CURRENT_YEAR} 무료 돌림판(룰렛) · 사다리타기 · 랜덤 팀 배정기`,
    template: "%s | 결정체크",
  },
  description:
    "회식 메뉴 고르기, 내기, 경품 추첨, 랜덤 팀 나누기! 로그인 없이 바로 쓰는 커스텀 룰렛(돌림판), 사다리타기, 팀 배정기.",
  openGraph: {
    type: "website",
    locale: "ko_KR",
    siteName: "결정체크",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "결정체크" }],
  },
  verification: {
    google:
      process.env.NEXT_PUBLIC_GOOGLE_VERIFICATION ||
      "2XiZVIMaTlvqy2yl8ekmTR9_Ja0qOdhzS90-oYXXeqA",
    other: {
      "naver-site-verification":
        process.env.NEXT_PUBLIC_NAVER_VERIFICATION || "3b99199e7f7a66805b56dc7fa4c67154c567e815",
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const adsenseId =
    process.env.NEXT_PUBLIC_ADSENSE_ID || "ca-pub-5710532873615835";

  return (
    <html lang="ko">
      <head>
        {adsenseId && (
          <script
            async
            src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${adsenseId}`}
            crossOrigin="anonymous"
          />
        )}
      </head>
      <body className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
        <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/90 backdrop-blur">
          <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3.5">
            <Link href="/" className="flex items-center gap-2 font-bold text-slate-900">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-orange-500 text-white shadow-xs">
                <Dices className="h-5 w-5" />
              </span>
              <span className="text-lg">결정체크</span>
              <span className="hidden rounded-full bg-orange-50 px-2 py-0.5 text-xs font-semibold text-orange-700 sm:inline-block">
                {CURRENT_YEAR}
              </span>
            </Link>
            <nav className="flex items-center gap-2 text-sm font-medium text-slate-600">
              <Link href="/#roulette" className="rounded-md px-2.5 py-1.5 hover:bg-slate-100 hover:text-orange-600">
                돌림판
              </Link>
              <Link href="/#ladder" className="rounded-md px-2.5 py-1.5 hover:bg-slate-100 hover:text-orange-600">
                사다리타기
              </Link>
              <Link href="/#team" className="rounded-md px-2.5 py-1.5 hover:bg-slate-100 hover:text-orange-600">
                팀 배정기
              </Link>
            </nav>
          </div>
        </header>

        <main className="flex-1">{children}</main>

        <footer className="mt-16 border-t border-slate-200 bg-white py-10 text-sm text-slate-500">
          <div className="mx-auto max-w-5xl px-4 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div className="flex items-center gap-2 font-semibold text-slate-800">
              <Dices className="h-4 w-4 text-orange-500" />
              <span>결정체크 (PickCheck)</span>
            </div>
            <div className="flex flex-wrap gap-4 text-xs">
              <Link href="/about/" className="hover:text-slate-900">서비스 소개</Link>
              <Link href="/privacy/" className="hover:text-slate-900">개인정보처리방침</Link>
              <Link href="/sitemap.xml" className="hover:text-slate-900">사이트맵</Link>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}

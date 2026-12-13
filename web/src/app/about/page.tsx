import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { SITE_URL } from "@/lib/config";

export const metadata: Metadata = {
  title: "서비스 소개",
  alternates: { canonical: `${SITE_URL}/about/` },
};

export default function AboutPage() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-10 space-y-6">
      <Link href="/" className="inline-flex items-center gap-1 text-xs text-slate-500 hover:text-orange-600">
        <ArrowLeft className="h-3.5 w-3.5" />
        홈으로 돌아가기
      </Link>
      <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 space-y-4 text-sm leading-relaxed text-slate-700">
        <h1 className="text-2xl font-extrabold text-slate-900">결정체크(PickCheck) 소개</h1>
        <p>
          결정체크는 모임, 회식, 워크숍에서 바로 쓸 수 있는 커스텀 룰렛(돌림판), 사다리타기,
          랜덤 팀 배정기를 로그인 없이 무료로 제공하는 웹 유틸리티입니다.
        </p>
      </div>
    </article>
  );
}

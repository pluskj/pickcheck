import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { SITE_URL } from "@/lib/config";

export const metadata: Metadata = {
  title: "개인정보처리방침",
  alternates: { canonical: `${SITE_URL}/privacy/` },
};

export default function PrivacyPage() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-10 space-y-6">
      <Link href="/" className="inline-flex items-center gap-1 text-xs text-slate-500 hover:text-orange-600">
        <ArrowLeft className="h-3.5 w-3.5" />
        홈으로 돌아가기
      </Link>
      <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 space-y-4 text-sm leading-relaxed text-slate-700">
        <h1 className="text-2xl font-extrabold text-slate-900">개인정보처리방침</h1>
        <p>
          결정체크(PickCheck)는 회원가입 없이 제공되며 입력된 항목과 참가자 이름은 서버에 저장되지
          않습니다.
        </p>
        <p>
          Google AdSense 등 제3자 광고가 게재될 수 있으며,{" "}
          <a href="https://adssettings.google.com" target="_blank" rel="noopener noreferrer" className="text-orange-600 underline">
            Google 광고 설정
          </a>
          에서 맞춤형 광고를 해제할 수 있습니다.
        </p>
      </div>
    </article>
  );
}

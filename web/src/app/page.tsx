import { CURRENT_YEAR } from "@/lib/config";
import { RouletteWheel, LadderGame, TeamSplitter } from "@/components/PickTools";
import { AdSlot } from "@/components/AdSlot";

export default function HomePage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:py-12 space-y-10">
      <section className="text-center space-y-3">
        <h1 className="mx-auto max-w-3xl text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
          {CURRENT_YEAR} 돌림판 · 사다리타기 · 팀 배정기
        </h1>
        <p className="mx-auto max-w-2xl text-sm text-slate-600 sm:text-base">
          점심 메뉴 고르기, 회식 내기, 경품 추첨, 랜덤 팀 나누기를 로그인 없이 5초 만에 해결하세요.
        </p>
      </section>

      <RouletteWheel />
      <AdSlot slotName="pick-home-mid1" />
      <LadderGame />
      <TeamSplitter />
      <AdSlot slotName="pick-home-mid2" />
    </div>
  );
}

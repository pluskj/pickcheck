"use client";

import { useState } from "react";
import { RotateCw, Shuffle, Users, Sparkles } from "lucide-react";

const COLORS = [
  "#f97316", "#3b82f6", "#10b981", "#8b5cf6",
  "#ec4899", "#eab308", "#06b6d4", "#ef4444",
];

export function RouletteWheel() {
  const [itemsText, setItemsText] = useState("삼겹살\n치킨\n초밥\n마라탕\n파스타\n국밥");
  const [rotation, setRotation] = useState(0);
  const [spinning, setSpinning] = useState(false);
  const [winner, setWinner] = useState<string | null>(null);

  const items = itemsText
    .split("\n")
    .map((s) => s.trim())
    .filter(Boolean);

  const spin = () => {
    if (spinning || items.length < 2) return;
    setSpinning(true);
    setWinner(null);
    const extra = 1440 + Math.floor(Math.random() * 360);
    const nextRot = rotation + extra;
    setRotation(nextRot);

    setTimeout(() => {
      const sliceDeg = 360 / items.length;
      const normalized = (360 - (nextRot % 360)) % 360;
      const idx = Math.floor(normalized / sliceDeg) % items.length;
      setWinner(items[idx]);
      setSpinning(false);
    }, 3200);
  };

  const gradientStops = items
    .map((_, i) => {
      const start = (i * 100) / items.length;
      const end = ((i + 1) * 100) / items.length;
      return `${COLORS[i % COLORS.length]} ${start}% ${end}%`;
    })
    .join(", ");

  return (
    <section id="roulette" className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8 space-y-6">
      <div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-orange-50 px-3 py-1 text-xs font-semibold text-orange-700">
          <RotateCw className="h-3.5 w-3.5" />
          커스텀 원판 돌림판 (룰렛)
        </span>
        <h2 className="mt-2 text-xl font-bold text-slate-900">점심 메뉴 · 내기 · 경품 추첨 룰렛</h2>
      </div>

      <div className="grid gap-8 md:grid-cols-2 md:items-center">
        <div className="flex flex-col items-center space-y-4">
          <div className="relative">
            {/* Pointer */}
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 z-20 h-0 w-0 border-x-[10px] border-t-[18px] border-x-transparent border-t-slate-900" />
            <div
              className="h-64 w-64 rounded-full border-4 border-slate-900 shadow-lg transition-transform duration-[3200ms] ease-out flex items-center justify-center"
              style={{
                transform: `rotate(${rotation}deg)`,
                background: items.length >= 2 ? `conic-gradient(${gradientStops})` : "#e2e8f0",
              }}
            >
              <div className="h-12 w-12 rounded-full bg-white border-2 border-slate-900 shadow-xs" />
            </div>
          </div>

          <button
            type="button"
            onClick={spin}
            disabled={spinning || items.length < 2}
            className="rounded-2xl bg-orange-500 px-8 py-3 text-base font-bold text-white shadow-md hover:bg-orange-600 disabled:opacity-50"
          >
            {spinning ? "돌아가는 중..." : "룰렛 돌리기!"}
          </button>

          {winner && (
            <div className="rounded-2xl border border-orange-200 bg-orange-50 px-6 py-3 text-center">
              <span className="text-xs font-semibold text-orange-700">당첨 결과</span>
              <div className="text-xl font-extrabold text-orange-900">🎉 {winner}</div>
            </div>
          )}
        </div>

        <div className="space-y-3">
          <label className="block text-xs font-semibold text-slate-600">
            항목 입력 (줄바꿈으로 구분, {items.length}개)
          </label>
          <textarea
            rows={7}
            value={itemsText}
            onChange={(e) => setItemsText(e.target.value)}
            className="w-full rounded-2xl border border-slate-200 bg-slate-50 p-3.5 text-sm font-medium focus:border-orange-500 focus:bg-white focus:outline-none"
          />
          <div className="flex flex-wrap gap-1.5">
            {items.map((item, i) => (
              <span
                key={i}
                className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-700"
              >
                <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: COLORS[i % COLORS.length] }} />
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function LadderGame() {
  const [playersText, setPlayersText] = useState("철수, 영희, 민수, 지영");
  const [prizesText, setPrizesText] = useState("커피 쏘기, 통과, 통과, 간식 쏘기");
  const [results, setResults] = useState<{ player: string; prize: string }[] | null>(null);

  const runLadder = () => {
    const players = playersText.split(",").map((s) => s.trim()).filter(Boolean);
    const prizes = prizesText.split(",").map((s) => s.trim()).filter(Boolean);
    if (players.length < 2 || prizes.length < players.length) return;

    const shuffled = [...prizes.slice(0, players.length)];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    setResults(players.map((player, i) => ({ player, prize: shuffled[i] })));
  };

  return (
    <section id="ladder" className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8 space-y-5">
      <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
        <Shuffle className="h-3.5 w-3.5" />
        간편 사다리타기 · 제비뽑기
      </span>
      <h2 className="text-xl font-bold text-slate-900">참가자 · 당첨 항목 매칭</h2>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="block text-xs font-semibold text-slate-600">참가자 (쉼표 구분)</label>
          <input type="text" value={playersText} onChange={(e) => setPlayersText(e.target.value)} className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm font-bold" />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-600">결과 항목 (쉼표 구분)</label>
          <input type="text" value={prizesText} onChange={(e) => setPrizesText(e.target.value)} className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm font-bold" />
        </div>
      </div>

      <button
        type="button"
        onClick={runLadder}
        className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-2.5 text-sm font-bold text-white hover:bg-blue-700"
      >
        <Sparkles className="h-4 w-4" />
        사다리 결과 확인
      </button>

      {results && (
        <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
          {results.map((r, i) => (
            <div key={i} className="rounded-2xl border border-blue-100 bg-blue-50/70 p-4 text-center">
              <div className="text-xs font-semibold text-slate-500">{r.player}</div>
              <div className="mt-1 text-base font-extrabold text-blue-900">{r.prize}</div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

export function TeamSplitter() {
  const [namesText, setNamesText] = useState("김민수, 이지은, 박서준, 최유나, 정우성, 한지민, 강동원, 송혜교");
  const [teamCount, setTeamCount] = useState(2);
  const [teams, setTeams] = useState<string[][] | null>(null);

  const splitTeams = () => {
    const names = namesText.split(",").map((s) => s.trim()).filter(Boolean);
    if (names.length < 2) return;
    const shuffled = [...names];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    const buckets: string[][] = Array.from({ length: teamCount }, () => []);
    shuffled.forEach((n, idx) => buckets[idx % teamCount].push(n));
    setTeams(buckets);
  };

  return (
    <section id="team" className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8 space-y-5">
      <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
        <Users className="h-3.5 w-3.5" />
        랜덤 팀 나누기
      </span>
      <h2 className="text-xl font-bold text-slate-900">워크숍 · 게임 · 조별과제 팀 배정기</h2>

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="sm:col-span-2">
          <label className="block text-xs font-semibold text-slate-600">전체 인원 (쉼표 구분)</label>
          <input type="text" value={namesText} onChange={(e) => setNamesText(e.target.value)} className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm font-bold" />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-600">팀 개수</label>
          <input type="number" min={2} max={10} value={teamCount} onChange={(e) => setTeamCount(Math.max(2, Number(e.target.value)))} className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm font-bold" />
        </div>
      </div>

      <button type="button" onClick={splitTeams} className="rounded-xl bg-emerald-600 px-6 py-2.5 text-sm font-bold text-white hover:bg-emerald-700">
        랜덤 팀 배정하기
      </button>

      {teams && (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {teams.map((members, idx) => (
            <div key={idx} className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-4">
              <div className="text-xs font-bold text-emerald-800">{idx + 1}팀 ({members.length}명)</div>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {members.map((m, mi) => (
                  <span key={mi} className="rounded-md bg-white px-2 py-1 text-xs font-semibold text-slate-800 shadow-2xs">
                    {m}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

import { motion } from 'motion/react';
import { Anchor, ArrowRight, Compass, Flame, Heart, Sparkles } from 'lucide-react';
import { OCEAN_ZONES } from '../data/oceanZones';

interface WelcomeScreenProps {
  key?: string;
  onStart: () => void;
}

export function WelcomeScreen({ onStart }: WelcomeScreenProps) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -14 }}
      transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
      className="bg-surface/96 backdrop-blur-md border border-white/60 rounded-3xl shadow-[0_24px_60px_-18px_rgba(2,24,41,0.45)] overflow-hidden"
    >
      {/* Top Ocean Voyage Launch Deck */}
      <div className="px-6 py-9 sm:px-12 sm:py-12 border-b border-border">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8">
          <div className="max-w-xl">
            <h1 className="font-reading keep-all text-[clamp(1.9rem,4.2vw,2.8rem)] font-bold leading-[1.2] tracking-[-0.03em] text-ink">
              푸른 바다를 항해하며 읽기 능력을 탐험하세요
            </h1>
            <p className="keep-all mt-4 text-[1.0625rem] text-ink-secondary leading-[1.7] max-w-[50ch]">
              산호 해변부터 보물 심해까지 5개 바다 구역을 차례로 통과하며, 자모음부터 문단 이해까지 나의 읽기 실력을 게임처럼 진단합니다.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-4">
              <button
                type="button"
                onClick={onStart}
                className="inline-flex items-center justify-center gap-2.5 bg-accent hover:bg-accent-hover text-white px-7 py-4 rounded-xl text-[1.0625rem] font-bold shadow-[0_10px_24px_-8px_rgba(2,119,189,0.55)] transition-[background-color,transform] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent w-full sm:w-auto"
              >
                <Compass className="w-5 h-5" />
                <span>탐험 출항하기</span>
                <ArrowRight className="w-5 h-5" />
              </button>
              <span className="text-[0.875rem] font-medium text-ink-muted tabular-nums">
                총 30개 미션, 문항당 생명 2개
              </span>
            </div>
          </div>

          {/* Compact game rules summary (no nested card cages) */}
          <div className="md:w-64 shrink-0 border-t md:border-t-0 md:border-l border-border pt-6 md:pt-0 md:pl-7 space-y-4">
            <div className="flex items-start gap-3">
              <Sparkles className="w-5 h-5 text-gold shrink-0 mt-0.5" />
              <div>
                <p className="text-[1.0625rem] font-bold text-ink">탐험 포인트</p>
                <p className="text-[0.875rem] text-ink-muted">첫 시도 정답 +100 XP</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Flame className="w-5 h-5 text-orange-600 shrink-0 mt-0.5" />
              <div>
                <p className="text-[1.0625rem] font-bold text-ink">연속 콤보 보너스</p>
                <p className="text-[0.875rem] text-ink-muted">이어서 맞히면 추가 점수</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Heart className="w-5 h-5 text-danger shrink-0 mt-0.5" />
              <div>
                <p className="text-[1.0625rem] font-bold text-ink">재도전 기회</p>
                <p className="text-[0.875rem] text-ink-muted">문항마다 2번까지 도전</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 5-Zone Ocean Voyage Map */}
      <div className="px-6 py-7 sm:px-12 sm:py-9 bg-surface-subtle/70">
        <div className="flex items-center gap-2.5 mb-5">
          <Anchor className="w-5 h-5 text-accent" />
          <h2 className="text-[1.5rem] font-bold tracking-[-0.02em] text-ink">
            5단계 바다 항해 코스
          </h2>
        </div>

        <ol className="divide-y divide-border border-t border-b border-border">
          {OCEAN_ZONES.map((zone) => (
            <li
              key={zone.level}
              className="py-4 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1.5 sm:gap-6"
            >
              <div className="flex items-baseline gap-4">
                <span className="text-[0.875rem] font-extrabold text-accent tabular-nums shrink-0 w-12">
                  {zone.step}단계
                </span>
                <div>
                  <span className="text-[1.0625rem] font-bold text-ink">
                    {zone.zoneName}
                  </span>
                  <span className="text-[0.875rem] font-semibold text-accent ml-2">
                    {zone.title}
                  </span>
                  <p className="text-[0.875rem] text-ink-muted mt-0.5 keep-all">
                    {zone.description}
                  </p>
                </div>
              </div>
              <span className="text-[0.875rem] font-bold text-ink-secondary tabular-nums pl-16 sm:pl-0 shrink-0">
                {zone.count}미션
              </span>
            </li>
          ))}
        </ol>
      </div>
    </motion.section>
  );
}

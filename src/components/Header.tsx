import { Compass, Flame, RotateCcw, Sparkles } from 'lucide-react';
import { QuestionLevel } from '../data/questions';
import { OCEAN_ZONE_MAP } from '../data/oceanZones';

export type GameState = 'welcome' | 'quiz' | 'result';

interface HeaderProps {
  gameState: GameState;
  currentLevel?: QuestionLevel;
  currentIndex: number;
  totalQuestions: number;
  xp: number;
  streak: number;
  onGoHome: () => void;
}

export function Header({
  gameState,
  currentLevel,
  currentIndex,
  totalQuestions,
  xp,
  streak,
  onGoHome,
}: HeaderProps) {
  const progressPercent =
    totalQuestions > 0 ? Math.min(100, ((currentIndex + 1) / totalQuestions) * 100) : 0;
  const activeZone = currentLevel ? OCEAN_ZONE_MAP[currentLevel] : undefined;

  return (
    <header className="sticky top-0 z-50 bg-ocean-deep/75 backdrop-blur-md border-b border-white/15 text-white">
      <div className="w-[92%] md:w-[75%] mx-auto h-16 flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={onGoHome}
          className="inline-flex items-center gap-2.5 text-white hover:text-cyan-200 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-300 rounded-md"
        >
          <span className="w-8 h-8 rounded-lg bg-cyan-400/20 border border-cyan-200/40 text-cyan-200 flex items-center justify-center shrink-0">
            <Compass className="w-4 h-4" strokeWidth={2.2} />
          </span>
          <span className="text-[1.125rem] font-extrabold tracking-[-0.02em] whitespace-nowrap">
            바다 읽기 탐험
          </span>
        </button>

        {gameState === 'quiz' && (
          <div className="flex items-center gap-3.5 sm:gap-5">
            {activeZone && (
              <span className="hidden md:inline text-[0.875rem] font-semibold text-cyan-200">
                {activeZone.zoneName}
              </span>
            )}

            <div className="flex items-center gap-1.5 text-[0.875rem] font-bold text-amber-300 tabular-nums">
              <Sparkles className="w-4 h-4 shrink-0" />
              <span>{xp.toLocaleString()} XP</span>
            </div>

            {streak >= 2 && (
              <div className="hidden sm:flex items-center gap-1 text-[0.875rem] font-bold text-orange-300 tabular-nums">
                <Flame className="w-4 h-4 shrink-0" />
                <span>{streak}연속</span>
              </div>
            )}

            <span className="text-[0.875rem] font-bold text-white tabular-nums">
              {currentIndex + 1}
              <span className="text-cyan-200/75 font-medium"> / {totalQuestions}</span>
            </span>

            <button
              type="button"
              onClick={onGoHome}
              className="inline-flex items-center gap-1.5 text-[0.875rem] font-medium text-cyan-100/80 hover:text-white transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-300 rounded-md"
              aria-label="처음 화면으로 돌아가기"
            >
              <RotateCcw className="w-4 h-4" />
              <span className="hidden sm:inline">처음으로</span>
            </button>
          </div>
        )}

        {gameState === 'result' && (
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1.5 text-[0.875rem] font-bold text-amber-300 tabular-nums">
              <Sparkles className="w-4 h-4 shrink-0" />
              <span>{xp.toLocaleString()} XP</span>
            </div>
            <button
              type="button"
              onClick={onGoHome}
              className="inline-flex items-center gap-1.5 text-[0.875rem] font-medium text-cyan-100/85 hover:text-white transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-300 rounded-md"
            >
              <RotateCcw className="w-4 h-4" />
              <span>처음으로</span>
            </button>
          </div>
        )}
      </div>

      {gameState === 'quiz' && (
        <div
          className="w-full h-1 bg-white/15 overflow-hidden"
          role="progressbar"
          aria-valuenow={currentIndex + 1}
          aria-valuemin={1}
          aria-valuemax={totalQuestions}
          aria-label="항해 진행률"
        >
          <div
            className="h-full bg-gradient-to-r from-cyan-300 via-sky-300 to-amber-300 transition-[width] duration-400 ease-[cubic-bezier(0.22,1,0.36,1)]"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      )}
    </header>
  );
}

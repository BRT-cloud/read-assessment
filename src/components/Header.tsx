import { BookOpen, RotateCcw } from 'lucide-react';
import { QuestionLevel } from '../data/questions';

export type GameState = 'welcome' | 'quiz' | 'result';

interface HeaderProps {
  gameState: GameState;
  currentLevel?: QuestionLevel;
  currentIndex: number;
  totalQuestions: number;
  onGoHome: () => void;
}

export function Header({
  gameState,
  currentLevel,
  currentIndex,
  totalQuestions,
  onGoHome,
}: HeaderProps) {
  const progressPercent =
    totalQuestions > 0 ? Math.min(100, ((currentIndex + 1) / totalQuestions) * 100) : 0;

  return (
    <header className="sticky top-0 z-50 bg-surface/92 backdrop-blur-md border-b border-border">
      <div className="max-w-4xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={onGoHome}
          className="inline-flex items-center gap-2.5 text-ink hover:text-accent transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent rounded-md"
        >
          <span className="w-8 h-8 rounded-lg bg-accent text-white flex items-center justify-center shrink-0">
            <BookOpen className="w-4 h-4" strokeWidth={2.2} />
          </span>
          <span className="text-[1.125rem] font-extrabold tracking-[-0.02em] whitespace-nowrap">
            한국어 읽기 진단평가
          </span>
        </button>

        {gameState === 'quiz' && (
          <div className="flex items-center gap-4 sm:gap-6">
            <div className="flex items-center gap-3 text-[0.875rem]">
              {currentLevel && (
                <span className="hidden sm:inline font-semibold text-accent">
                  {currentLevel} 단계
                </span>
              )}
              <span className="tabular-nums font-bold text-ink">
                {currentIndex + 1}
                <span className="text-ink-muted font-medium"> / {totalQuestions}</span>
              </span>
            </div>

            <button
              type="button"
              onClick={onGoHome}
              className="inline-flex items-center gap-1.5 text-[0.875rem] font-medium text-ink-muted hover:text-ink transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent rounded-md"
              aria-label="처음 화면으로 돌아가기"
            >
              <RotateCcw className="w-4 h-4" />
              <span className="hidden sm:inline">처음으로</span>
            </button>
          </div>
        )}

        {gameState === 'result' && (
          <button
            type="button"
            onClick={onGoHome}
            className="inline-flex items-center gap-1.5 text-[0.875rem] font-medium text-ink-muted hover:text-ink transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent rounded-md"
          >
            <RotateCcw className="w-4 h-4" />
            <span>처음으로</span>
          </button>
        )}
      </div>

      {gameState === 'quiz' && (
        <div
          className="w-full h-[3px] bg-surface-subtle overflow-hidden"
          role="progressbar"
          aria-valuenow={currentIndex + 1}
          aria-valuemin={1}
          aria-valuemax={totalQuestions}
          aria-label="평가 진행률"
        >
          <div
            className="h-full bg-accent transition-[width] duration-400 ease-[cubic-bezier(0.22,1,0.36,1)]"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      )}
    </header>
  );
}

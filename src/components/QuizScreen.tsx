import { useEffect } from 'react';
import { motion } from 'motion/react';
import {
  AlertCircle,
  CheckCircle2,
  ChevronRight,
  Flame,
  Heart,
  Ship,
  Sparkles,
  XCircle,
} from 'lucide-react';
import { Question, QuestionLevel } from '../data/questions';
import { getTierLabel, OCEAN_ZONES, OCEAN_ZONE_MAP } from '../data/oceanZones';

export type AnswerFeedback = 'correct' | 'retry' | 'incorrect' | null;

const LEVEL_ORDER: QuestionLevel[] = ['자모음', '단어', '문장', '이해', '문단'];

interface QuizScreenProps {
  key?: string;
  question: Question;
  questionNumber: number;
  totalQuestions: number;
  onAnswer: (answer: string) => void;
  selectedOption: string | null;
  wrongAnswer: string | null;
  currentAttempts: number;
  answerFeedback: AnswerFeedback;
  streak: number;
  lastEarnedXp: number;
}

export function QuizScreen({
  question,
  questionNumber,
  totalQuestions,
  onAnswer,
  selectedOption,
  wrongAnswer,
  currentAttempts,
  answerFeedback,
  streak,
  lastEarnedXp,
}: QuizScreenProps) {
  const activeLevelIndex = LEVEL_ORDER.indexOf(question.level);
  const activeZone = OCEAN_ZONE_MAP[question.level];
  const isLocked = answerFeedback !== null;
  const remainingLives = currentAttempts === 0 ? 2 : answerFeedback === 'incorrect' ? 0 : 1;

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (isLocked) return;
      if (event.metaKey || event.ctrlKey || event.altKey) return;

      const numericKey = Number(event.key);
      if (numericKey >= 1 && numericKey <= question.options.length) {
        event.preventDefault();
        onAnswer(question.options[numericKey - 1]);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isLocked, onAnswer, question.options]);

  const hasVisualPrompt = Boolean(question.emoji && !question.passage);

  return (
    <motion.section
      key={question.id}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
      className="bg-surface/96 backdrop-blur-md border border-white/60 rounded-3xl shadow-[0_24px_60px_-18px_rgba(2,24,41,0.45)] overflow-hidden"
    >
      {/* Top 5-zone ocean voyage map */}
      <div className="px-6 sm:px-10 py-4 border-b border-border bg-surface-subtle/80">
        <div className="flex items-center justify-between gap-2 overflow-x-auto">
          {OCEAN_ZONES.map((zone, index) => {
            const isCompleted = index < activeLevelIndex;
            const isCurrent = index === activeLevelIndex;
            return (
              <div
                key={zone.level}
                className="flex items-center gap-2 shrink-0"
                aria-current={isCurrent ? 'step' : undefined}
              >
                {isCurrent ? (
                  <Ship className="w-4 h-4 text-accent shrink-0" />
                ) : (
                  <span
                    className={`w-2.5 h-2.5 rounded-full transition-colors duration-200 ${
                      isCompleted ? 'bg-success' : 'bg-border-strong'
                    }`}
                  />
                )}
                <span
                  className={`text-[0.875rem] transition-colors duration-200 ${
                    isCurrent
                      ? 'font-extrabold text-ink'
                      : isCompleted
                        ? 'font-semibold text-success'
                        : 'font-normal text-ink-muted'
                  }`}
                >
                  {zone.zoneName}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Mission Workspace */}
      <div className="px-6 py-7 sm:px-10 sm:py-9">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
          <p className="text-[0.875rem] font-semibold text-ink-muted tabular-nums">
            미션 {questionNumber} / {totalQuestions}, {activeZone.zoneName} ({question.level}), {getTierLabel(question.gradeBand)}
          </p>

          <div className="flex items-center gap-4">
            {streak >= 2 && (
              <span className="inline-flex items-center gap-1 text-[0.875rem] font-bold text-orange-600 tabular-nums">
                <Flame className="w-4 h-4" />
                {streak}연속 콤보
              </span>
            )}
            <div
              className="flex items-center gap-1.5"
              aria-label={`남은 기회 ${remainingLives}회`}
            >
              {[0, 1].map((heartIndex) => {
                const isAlive = heartIndex < remainingLives;
                return (
                  <Heart
                    key={heartIndex}
                    className={`w-4 h-4 transition-colors duration-200 ${
                      isAlive
                        ? 'text-danger fill-danger'
                        : 'text-border-strong fill-transparent'
                    }`}
                  />
                );
              })}
            </div>
          </div>
        </div>

        {/* Reading passage */}
        {question.passage && (
          <div className="mb-8 pl-5 pr-5 py-6 bg-surface-subtle/85 border-l-4 border-accent rounded-r-2xl">
            <p className="font-reading text-[1.25rem] leading-[1.9] text-ink max-w-[60ch]">
              {question.passage}
            </p>
          </div>
        )}

        {/* Question prompt */}
        <h2 className="keep-all text-[1.5rem] font-bold leading-[1.4] tracking-[-0.02em] text-ink mb-7">
          {question.question}
        </h2>

        {/* Visual prompt + options */}
        <div
          className={
            hasVisualPrompt
              ? 'grid grid-cols-1 md:grid-cols-[240px_1fr] gap-6 md:gap-8 items-center'
              : 'block'
          }
        >
          {hasVisualPrompt && (
            <div className="w-full max-w-[240px] mx-auto md:mx-0 aspect-square bg-surface-subtle border border-border rounded-2xl flex items-center justify-center p-4">
              <span
                role="img"
                aria-label={question.imageAlt}
                className="select-none leading-none text-[5.5rem] sm:text-[6.25rem]"
                style={{
                  transform: `scale(${question.imageScale || 1})`,
                }}
              >
                {question.emoji}
              </span>
            </div>
          )}

          <div className="flex flex-col gap-3" role="group" aria-label="선택지">
            {question.options.map((option, index) => {
              const isSelectedCorrect =
                answerFeedback === 'correct' && selectedOption === option;
              const isWrongSelected =
                (answerFeedback === 'retry' && wrongAnswer === option) ||
                (answerFeedback === 'incorrect' && selectedOption === option);
              const isDimmed = isLocked && !isSelectedCorrect && !isWrongSelected;

              let buttonStateClasses =
                'bg-surface border-border text-ink hover:border-accent hover:bg-accent-soft/75 active:scale-[0.99]';
              let keycapClasses =
                'bg-surface-subtle text-ink-secondary border-border group-hover:bg-accent group-hover:text-white group-hover:border-accent';

              if (isSelectedCorrect) {
                buttonStateClasses =
                  'bg-success-soft border-success text-success';
                keycapClasses = 'bg-success text-white border-success';
              } else if (isWrongSelected) {
                buttonStateClasses =
                  'bg-danger-soft border-danger text-danger animate-shake';
                keycapClasses = 'bg-danger text-white border-danger';
              }

              return (
                <button
                  key={`${question.id}-${index}`}
                  type="button"
                  onClick={() => onAnswer(option)}
                  disabled={isLocked}
                  className={`group w-full text-left px-4 py-4 sm:px-5 sm:py-4 rounded-xl border transition-[background-color,border-color,color,transform,opacity] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${buttonStateClasses} ${
                    isDimmed ? 'opacity-50' : ''
                  }`}
                >
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3.5 min-w-0">
                      <span
                        className={`w-7 h-7 rounded-lg border text-[0.875rem] font-bold tabular-nums flex items-center justify-center shrink-0 transition-colors duration-200 ${keycapClasses}`}
                      >
                        {index + 1}
                      </span>
                      <span className="keep-all text-[1.0625rem] font-semibold leading-[1.45]">
                        {option}
                      </span>
                    </div>

                    <div className="shrink-0">
                      {isSelectedCorrect ? (
                        <CheckCircle2 className="w-5 h-5 text-success" />
                      ) : isWrongSelected ? (
                        <XCircle className="w-5 h-5 text-danger" />
                      ) : (
                        <ChevronRight className="w-5 h-5 text-border-strong group-hover:text-accent transition-colors duration-200" />
                      )}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Stable feedback region */}
        <div
          className="mt-6 min-h-[54px] flex items-center justify-between gap-3"
          aria-live="polite"
        >
          {answerFeedback === 'correct' && (
            <div className="w-full flex items-center justify-between gap-3 px-4 py-3 rounded-xl bg-success-soft border border-success-border text-success text-[0.875rem] font-bold">
              <span className="inline-flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>정답입니다! 다음 항로로 이동합니다.</span>
              </span>
              <span className="inline-flex items-center gap-1 text-gold tabular-nums shrink-0">
                <Sparkles className="w-4 h-4" />
                +{lastEarnedXp} XP
              </span>
            </div>
          )}

          {answerFeedback === 'retry' && (
            <div className="w-full flex items-center gap-2.5 px-4 py-3 rounded-xl bg-warning-soft border border-warning-border text-warning text-[0.875rem] font-semibold">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>파도가 살짝 흔들렸어요. 글과 선택지를 한 번 더 살펴보세요.</span>
            </div>
          )}

          {answerFeedback === 'incorrect' && (
            <div className="w-full flex items-center gap-2.5 px-4 py-3 rounded-xl bg-danger-soft border border-danger-border text-danger text-[0.875rem] font-semibold">
              <XCircle className="w-4 h-4 shrink-0" />
              <span>아쉽지만 항해 일지에 기록하고 다음 미션으로 이동합니다.</span>
            </div>
          )}

          {answerFeedback === null && (
            <p className="text-[0.875rem] text-ink-muted hidden sm:block">
              키보드 숫자 1부터 4 키로도 빠르게 답을 고를 수 있습니다.
            </p>
          )}
        </div>
      </div>
    </motion.section>
  );
}

import { useState } from 'react';
import { motion } from 'motion/react';
import { RefreshCw, CheckCircle2, XCircle, ChevronDown, ChevronUp } from 'lucide-react';
import { GradeBand, Question, QuestionLevel } from '../data/questions';

const LEVEL_ORDER: QuestionLevel[] = ['자모음', '단어', '문장', '이해', '문단'];
const GRADE_BANDS: GradeBand[] = ['1~2학년군', '3~4학년군'];

interface ResultScreenProps {
  key?: string;
  score: number;
  total: number;
  quizQuestions: Question[];
  answers: Record<string, string>;
  results: Record<string, boolean>;
  onRestart: () => void;
}

export function ResultScreen({
  score,
  total,
  quizQuestions,
  answers,
  results,
  onRestart,
}: ResultScreenProps) {
  const [reviewOpen, setReviewOpen] = useState(false);
  const [reviewFilter, setReviewFilter] = useState<'all' | 'incorrect'>('all');

  const percentage = total > 0 ? Math.round((score / total) * 100) : 0;

  let feedback = '천천히 자모음부터 다시 연습하면 읽기 실력이 꾸준히 자랍니다.';
  if (percentage === 100) {
    feedback = '모든 문항을 정확하게 읽고 이해했습니다. 아주 훌륭합니다.';
  } else if (percentage >= 80) {
    feedback = '전반적으로 읽기 실력이 안정적입니다. 다양한 글을 꾸준히 읽어 보세요.';
  } else if (percentage >= 50) {
    feedback = '기초 읽기 능력이 잘 잡혀 있습니다. 틀린 영역을 중심으로 복습해 보세요.';
  }

  const levelStats = LEVEL_ORDER.map((level) => {
    const levelQuestions = quizQuestions.filter((q) => q.level === level);
    const correctCount = levelQuestions.filter((q) => results[q.id]).length;
    const totalCount = levelQuestions.length;
    const ratio = totalCount > 0 ? Math.round((correctCount / totalCount) * 100) : 0;
    return { level, correct: correctCount, total: totalCount, ratio };
  }).filter((item) => item.total > 0);

  const gradeBandStats = GRADE_BANDS.map((band) => {
    const bandQuestions = quizQuestions.filter((q) => q.gradeBand === band);
    const correctCount = bandQuestions.filter((q) => results[q.id]).length;
    const totalCount = bandQuestions.length;
    const ratio = totalCount > 0 ? Math.round((correctCount / totalCount) * 100) : 0;
    return { band, correct: correctCount, total: totalCount, ratio };
  }).filter((item) => item.total > 0);

  const missedStandards = Array.from(
    quizQuestions
      .filter((q) => !results[q.id])
      .reduce((map, q) => {
        const existing = map.get(q.standardCode);
        if (existing) {
          existing.count += 1;
        } else {
          map.set(q.standardCode, {
            code: q.standardCode,
            title: q.standardTitle,
            gradeBand: q.gradeBand,
            count: 1,
          });
        }
        return map;
      }, new Map<string, { code: string; title: string; gradeBand: GradeBand; count: number }>())
      .values()
  ).sort((a, b) => b.count - a.count);

  const weakestLevel = [...levelStats].sort((a, b) => a.ratio - b.ratio)[0];
  const hasWeakArea = weakestLevel && weakestLevel.correct < weakestLevel.total;

  const analysisText = hasWeakArea
    ? `${weakestLevel.level} 영역에서 ${weakestLevel.total - weakestLevel.correct}문항을 더 연습하면 좋습니다. 해당 학년군의 2022 개정 국어 성취기준을 중심으로 짧은 글을 소리 내어 읽고 중심 생각을 정리해 보세요.`
    : '1~4학년군 전 영역의 성취기준을 고르게 달성했습니다. 지금처럼 다양한 갈래의 글을 읽으며 어휘와 비판적 읽기 능력을 넓혀 보세요.';

  const incorrectCount = total - score;
  const filteredQuestions =
    reviewFilter === 'incorrect'
      ? quizQuestions.filter((q) => !results[q.id])
      : quizQuestions;

  const ringRadius = 52;
  const ringCircumference = 2 * Math.PI * ringRadius;
  const ringOffset = ringCircumference * (1 - percentage / 100);

  return (
    <motion.section
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="bg-surface border border-border rounded-2xl shadow-[0_12px_36px_-12px_rgba(15,23,42,0.08)] overflow-hidden"
    >
      {/* Score Summary */}
      <div className="px-6 py-9 sm:px-12 sm:py-11 border-b border-border">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-8">
          <div className="max-w-lg">
            <h1 className="font-reading text-[clamp(1.75rem,3.5vw,2.35rem)] font-bold tracking-[-0.025em] text-ink">
              진단평가를 완료했습니다
            </h1>
            <p className="keep-all mt-3 text-[1.0625rem] text-ink-secondary leading-[1.65]">
              {feedback}
            </p>
            <div className="mt-7">
              <button
                type="button"
                onClick={onRestart}
                className="inline-flex items-center justify-center gap-2 bg-accent hover:bg-accent-hover text-white px-6 py-3.5 rounded-xl text-[1.0625rem] font-semibold transition-[background-color,transform] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent w-full sm:w-auto"
              >
                <RefreshCw className="w-4 h-4" />
                <span>다시 평가하기</span>
              </button>
            </div>
          </div>

          <div className="flex items-center gap-5 sm:gap-6 shrink-0 self-start sm:self-center">
            <div className="relative w-32 h-32 flex items-center justify-center">
              <svg
                className="w-full h-full -rotate-90"
                viewBox="0 0 120 120"
                aria-hidden="true"
              >
                <circle
                  cx="60"
                  cy="60"
                  r={ringRadius}
                  fill="none"
                  stroke="var(--color-surface-subtle)"
                  strokeWidth="10"
                />
                <motion.circle
                  cx="60"
                  cy="60"
                  r={ringRadius}
                  fill="none"
                  stroke={percentage >= 80 ? 'var(--color-success)' : 'var(--color-accent)'}
                  strokeWidth="10"
                  strokeLinecap="round"
                  strokeDasharray={ringCircumference}
                  initial={{ strokeDashoffset: ringCircumference }}
                  animate={{ strokeDashoffset: ringOffset }}
                  transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center tabular-nums">
                <span className="text-[1.75rem] font-extrabold text-ink leading-none">
                  {percentage}점
                </span>
                <span className="text-[0.875rem] font-medium text-ink-muted mt-1">
                  {score} / {total}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Stage-by-stage breakdown */}
      <div className="px-6 py-8 sm:px-12 sm:py-9 border-b border-border">
        <h2 className="text-[1.5rem] font-bold tracking-[-0.02em] text-ink mb-6">
          단계별 분석 결과
        </h2>

        <div className="space-y-5">
          {levelStats.map((stat) => {
            const isPerfect = stat.correct === stat.total;
            const needsPractice = stat.ratio < 70;
            return (
              <div
                key={stat.level}
                className="grid grid-cols-[64px_1fr_84px] sm:grid-cols-[80px_1fr_104px] items-center gap-4"
              >
                <span className="text-[1.0625rem] font-bold text-ink">
                  {stat.level}
                </span>
                <div className="w-full h-2.5 bg-surface-subtle rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${stat.ratio}%` }}
                    transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                    className={`h-full rounded-full ${
                      isPerfect
                        ? 'bg-success'
                        : needsPractice
                          ? 'bg-warning'
                          : 'bg-accent'
                    }`}
                  />
                </div>
                <div className="text-right tabular-nums">
                  <span className="text-[1.0625rem] font-bold text-ink">
                    {stat.correct}/{stat.total}
                  </span>
                  <span className="text-[0.875rem] text-ink-muted ml-1.5">
                    ({stat.ratio}%)
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Grade-band breakdown */}
        <div className="mt-8 pt-7 border-t border-border">
          <h3 className="text-[1.0625rem] font-bold text-ink mb-4">
            학년군별 성취도
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {gradeBandStats.map((stat) => (
              <div
                key={stat.band}
                className="px-5 py-4 rounded-xl bg-surface-subtle/60 border border-border flex items-baseline justify-between gap-4"
              >
                <div>
                  <p className="text-[1.0625rem] font-bold text-ink">{stat.band}</p>
                  <p className="text-[0.875rem] text-ink-muted mt-0.5">
                    {stat.band === '1~2학년군'
                      ? '기초 해독, 띄어 읽기, 중심 내용'
                      : '어휘 관계, 문장 짜임, 문단 및 비판적 읽기'}
                  </p>
                </div>
                <div className="text-right tabular-nums shrink-0">
                  <span className="text-[1.25rem] font-extrabold text-ink">
                    {stat.ratio}%
                  </span>
                  <span className="block text-[0.875rem] text-ink-muted">
                    {stat.correct} / {stat.total}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Learning Analysis */}
        <div className="mt-8 pl-5 pr-5 py-5 bg-surface-subtle/60 border-l-[3px] border-accent rounded-r-xl">
          <h3 className="text-[1.0625rem] font-bold text-ink mb-1.5">
            학습 분석 및 성취기준 보완 안내
          </h3>
          <p className="keep-all text-[1.0625rem] text-ink-secondary leading-[1.7] max-w-[62ch]">
            {analysisText}
          </p>
          {missedStandards.length > 0 && (
            <ul className="mt-4 pt-3 border-t border-border space-y-1.5">
              {missedStandards.slice(0, 4).map((item) => (
                <li
                  key={item.code}
                  className="text-[0.875rem] text-ink-secondary flex flex-wrap items-baseline justify-between gap-2"
                >
                  <span>
                    <strong className="text-ink font-semibold">[{item.code}]</strong>{' '}
                    {item.title} ({item.gradeBand})
                  </span>
                  <span className="text-warning font-semibold tabular-nums">
                    오답 {item.count}문항
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      {/* Expandable question-by-question review */}
      <div className="px-6 py-6 sm:px-12 sm:py-7 bg-surface-subtle/35">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => setReviewOpen((prev) => !prev)}
            aria-expanded={reviewOpen}
            className="inline-flex items-center gap-2 text-[1.0625rem] font-bold text-ink hover:text-accent transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent rounded-md"
          >
            <span>문항별 결과 확인</span>
            {reviewOpen ? (
              <ChevronUp className="w-5 h-5" />
            ) : (
              <ChevronDown className="w-5 h-5" />
            )}
          </button>

          {reviewOpen && (
            <div
              className="inline-flex p-1 rounded-lg bg-surface border border-border"
              role="tablist"
              aria-label="문항 필터"
            >
              <button
                type="button"
                role="tab"
                aria-selected={reviewFilter === 'all'}
                onClick={() => setReviewFilter('all')}
                className={`px-3 py-1.5 rounded-md text-[0.875rem] font-semibold transition-colors duration-200 tabular-nums ${
                  reviewFilter === 'all'
                    ? 'bg-accent text-white'
                    : 'text-ink-muted hover:text-ink'
                }`}
              >
                전체 ({total})
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={reviewFilter === 'incorrect'}
                onClick={() => setReviewFilter('incorrect')}
                className={`px-3 py-1.5 rounded-md text-[0.875rem] font-semibold transition-colors duration-200 tabular-nums ${
                  reviewFilter === 'incorrect'
                    ? 'bg-accent text-white'
                    : 'text-ink-muted hover:text-ink'
                }`}
              >
                오답만 보기 ({incorrectCount})
              </button>
            </div>
          )}
        </div>

        {reviewOpen && (
          <div className="mt-5">
            {filteredQuestions.length === 0 ? (
              <p className="py-6 text-[1.0625rem] text-ink-secondary">
                틀린 문항이 없습니다. 모든 문항을 정확하게 맞혔습니다.
              </p>
            ) : (
              <ol className="divide-y divide-border border-t border-border">
                {filteredQuestions.map((q) => {
                  const questionIndex = quizQuestions.findIndex((item) => item.id === q.id);
                  const isCorrect = Boolean(results[q.id]);
                  const userAnswer = answers[q.id];

                  return (
                    <li key={q.id} className="py-4 flex items-start gap-3.5">
                      <div className="mt-1 shrink-0">
                        {isCorrect ? (
                          <CheckCircle2 className="w-5 h-5 text-success" />
                        ) : (
                          <XCircle className="w-5 h-5 text-danger" />
                        )}
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-[0.875rem] font-semibold text-ink-muted tabular-nums">
                          {questionIndex + 1}번, {q.level} 영역, {q.gradeBand} [{q.standardCode}] {q.competency}
                        </p>
                        <p className="keep-all text-[1.0625rem] font-semibold text-ink mt-0.5">
                          {q.question}
                        </p>
                        <div className="mt-2 flex flex-wrap gap-x-6 gap-y-1 text-[0.875rem]">
                          <span className="text-ink-secondary">
                            선택한 답:{' '}
                            <strong
                              className={isCorrect ? 'text-success' : 'text-danger'}
                            >
                              {userAnswer || '미응답'}
                            </strong>
                          </span>
                          {!isCorrect && (
                            <span className="text-ink-secondary">
                              정답: <strong className="text-ink">{q.answer}</strong>
                            </span>
                          )}
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ol>
            )}
          </div>
        )}
      </div>
    </motion.section>
  );
}

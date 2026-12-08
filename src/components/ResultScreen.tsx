import { useState } from 'react';
import { motion } from 'motion/react';
import {
  Award,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Flame,
  RefreshCw,
  Sparkles,
  XCircle,
} from 'lucide-react';
import { GradeBand, Question, QuestionLevel } from '../data/questions';
import { getTierLabel, OCEAN_ZONE_MAP } from '../data/oceanZones';

const LEVEL_ORDER: QuestionLevel[] = ['자모음', '단어', '문장', '이해', '문단'];
const TIER_BANDS: GradeBand[] = ['1~2학년군', '3~4학년군'];

interface ResultScreenProps {
  key?: string;
  score: number;
  total: number;
  xp: number;
  bestStreak: number;
  quizQuestions: Question[];
  answers: Record<string, string>;
  results: Record<string, boolean>;
  onRestart: () => void;
}

function getExplorerRank(percentage: number): { title: string; summary: string } {
  if (percentage === 100) {
    return {
      title: '전설의 바다 탐험가',
      summary: '모든 바다 구역의 읽기 미션을 완벽하게 통과했습니다. 아주 훌륭합니다.',
    };
  }
  if (percentage >= 80) {
    return {
      title: '숙련된 항해사',
      summary: '전반적인 읽기 실력이 안정적입니다. 더 넓은 글의 바다로 나아가 보세요.',
    };
  }
  if (percentage >= 50) {
    return {
      title: '용감한 견습 항해사',
      summary: '기초 읽기 항로가 잘 열려 있습니다. 아쉬웠던 구역을 한 번 더 탐험해 보세요.',
    };
  }
  return {
    title: '첫 출항 탐험가',
    summary: '좋은 출발입니다. 산호 해변부터 차근차근 연습하면 항해 실력이 쑥쑥 자랍니다.',
  };
}

export function ResultScreen({
  score,
  total,
  xp,
  bestStreak,
  quizQuestions,
  answers,
  results,
  onRestart,
}: ResultScreenProps) {
  const [reviewOpen, setReviewOpen] = useState(false);
  const [reviewFilter, setReviewFilter] = useState<'all' | 'incorrect'>('all');

  const percentage = total > 0 ? Math.round((score / total) * 100) : 0;
  const explorerRank = getExplorerRank(percentage);

  const levelStats = LEVEL_ORDER.map((level) => {
    const levelQuestions = quizQuestions.filter((q) => q.level === level);
    const correctCount = levelQuestions.filter((q) => results[q.id]).length;
    const totalCount = levelQuestions.length;
    const ratio = totalCount > 0 ? Math.round((correctCount / totalCount) * 100) : 0;
    return {
      level,
      zoneName: OCEAN_ZONE_MAP[level].zoneName,
      correct: correctCount,
      total: totalCount,
      ratio,
    };
  }).filter((item) => item.total > 0);

  const tierStats = TIER_BANDS.map((band) => {
    const bandQuestions = quizQuestions.filter((q) => q.gradeBand === band);
    const correctCount = bandQuestions.filter((q) => results[q.id]).length;
    const totalCount = bandQuestions.length;
    const ratio = totalCount > 0 ? Math.round((correctCount / totalCount) * 100) : 0;
    return {
      band,
      label: getTierLabel(band),
      correct: correctCount,
      total: totalCount,
      ratio,
    };
  }).filter((item) => item.total > 0);

  const missedCompetencies = Array.from(
    quizQuestions
      .filter((q) => !results[q.id])
      .reduce((map, q) => {
        const key = `${q.level}:${q.standardTitle}`;
        const existing = map.get(key);
        if (existing) {
          existing.count += 1;
        } else {
          map.set(key, {
            level: q.level,
            zoneName: OCEAN_ZONE_MAP[q.level].zoneName,
            title: q.standardTitle,
            count: 1,
          });
        }
        return map;
      }, new Map<string, { level: QuestionLevel; zoneName: string; title: string; count: number }>())
      .values()
  ).sort((a, b) => b.count - a.count);

  const weakestLevel = [...levelStats].sort((a, b) => a.ratio - b.ratio)[0];
  const hasWeakArea = weakestLevel && weakestLevel.correct < weakestLevel.total;

  const analysisText = hasWeakArea
    ? `${weakestLevel.zoneName}(${weakestLevel.level}) 구역에서 ${weakestLevel.total - weakestLevel.correct}개 미션을 더 연습하면 좋습니다. 글을 소리 내어 읽고 핵심 낱말과 중심 생각을 찾아보는 연습을 추천합니다.`
    : '5개 바다 구역의 읽기 미션을 모두 고르게 정복했습니다. 다양한 주제의 글을 꾸준히 읽으며 어휘와 독해력을 넓혀 보세요.';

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
      className="bg-surface/96 backdrop-blur-md border border-white/60 rounded-3xl shadow-[0_24px_60px_-18px_rgba(2,24,41,0.45)] overflow-hidden"
    >
      {/* Voyage Completion Summary */}
      <div className="px-6 py-9 sm:px-12 sm:py-11 border-b border-border">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-8">
          <div className="max-w-lg">
            <div className="inline-flex items-center gap-2 text-accent font-bold text-[1.0625rem] mb-2">
              <Award className="w-5 h-5" />
              <span>{explorerRank.title}</span>
            </div>
            <h1 className="font-reading text-[clamp(1.75rem,3.6vw,2.4rem)] font-bold tracking-[-0.025em] text-ink">
              바다 읽기 탐험을 완주했습니다
            </h1>
            <p className="keep-all mt-3 text-[1.0625rem] text-ink-secondary leading-[1.65]">
              {explorerRank.summary}
            </p>

            {/* Reward stats inline row */}
            <div className="mt-6 flex flex-wrap items-center gap-6 text-[1.0625rem] font-bold tabular-nums">
              <span className="inline-flex items-center gap-1.5 text-gold">
                <Sparkles className="w-5 h-5" />
                {xp.toLocaleString()} XP 획득
              </span>
              <span className="inline-flex items-center gap-1.5 text-orange-600">
                <Flame className="w-5 h-5" />
                최고 {bestStreak}연속 정답
              </span>
            </div>

            <div className="mt-7">
              <button
                type="button"
                onClick={onRestart}
                className="inline-flex items-center justify-center gap-2 bg-accent hover:bg-accent-hover text-white px-6 py-3.5 rounded-xl text-[1.0625rem] font-bold shadow-[0_10px_24px_-8px_rgba(2,119,189,0.55)] transition-[background-color,transform] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent w-full sm:w-auto"
              >
                <RefreshCw className="w-4 h-4" />
                <span>다시 탐험하기</span>
              </button>
            </div>
          </div>

          <div className="flex items-center gap-5 shrink-0 self-start sm:self-center">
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

      {/* 5-Zone Mastery Breakdown */}
      <div className="px-6 py-8 sm:px-12 sm:py-9 border-b border-border">
        <h2 className="text-[1.5rem] font-bold tracking-[-0.02em] text-ink mb-6">
          구역별 탐험 결과
        </h2>

        <div className="space-y-5">
          {levelStats.map((stat) => {
            const isPerfect = stat.correct === stat.total;
            const needsPractice = stat.ratio < 70;
            return (
              <div
                key={stat.level}
                className="grid grid-cols-[108px_1fr_84px] sm:grid-cols-[148px_1fr_104px] items-center gap-4"
              >
                <div>
                  <span className="text-[1.0625rem] font-bold text-ink block leading-tight">
                    {stat.zoneName}
                  </span>
                  <span className="text-[0.875rem] text-ink-muted">{stat.level}</span>
                </div>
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

        {/* Foundation vs Deep reading balance */}
        <div className="mt-8 pt-7 border-t border-border">
          <h3 className="text-[1.0625rem] font-bold text-ink mb-4">
            난이도별 읽기 달성률
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {tierStats.map((stat) => (
              <div
                key={stat.band}
                className="px-5 py-4 rounded-xl bg-surface-subtle/80 border border-border flex items-baseline justify-between gap-4"
              >
                <div>
                  <p className="text-[1.0625rem] font-bold text-ink">{stat.label}</p>
                  <p className="text-[0.875rem] text-ink-muted mt-0.5">
                    {stat.band === '1~2학년군'
                      ? '글자 해독, 띄어 읽기, 중심 내용 파악'
                      : '어휘 관계, 문장 짜임, 문단 이해와 의견 구분'}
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

        {/* Next Voyage Guidance */}
        <div className="mt-8 pl-5 pr-5 py-5 bg-surface-subtle/80 border-l-4 border-accent rounded-r-2xl">
          <h3 className="text-[1.0625rem] font-bold text-ink mb-1.5">
            다음 항해 추천 퀘스트
          </h3>
          <p className="keep-all text-[1.0625rem] text-ink-secondary leading-[1.7] max-w-[62ch]">
            {analysisText}
          </p>
          {missedCompetencies.length > 0 && (
            <ul className="mt-4 pt-3 border-t border-border space-y-1.5">
              {missedCompetencies.slice(0, 4).map((item) => (
                <li
                  key={`${item.level}-${item.title}`}
                  className="text-[0.875rem] text-ink-secondary flex flex-wrap items-baseline justify-between gap-2"
                >
                  <span>
                    <strong className="text-ink font-semibold">{item.zoneName}</strong>{' '}
                    {item.title}
                  </span>
                  <span className="text-warning font-semibold tabular-nums">
                    보완 {item.count}미션
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      {/* Expandable Voyage Logbook */}
      <div className="px-6 py-6 sm:px-12 sm:py-7 bg-surface-subtle/60">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => setReviewOpen((prev) => !prev)}
            aria-expanded={reviewOpen}
            className="inline-flex items-center gap-2 text-[1.0625rem] font-bold text-ink hover:text-accent transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent rounded-md"
          >
            <span>항해 일지 확인</span>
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
              aria-label="미션 필터"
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
                다시 볼 미션 ({incorrectCount})
              </button>
            </div>
          )}
        </div>

        {reviewOpen && (
          <div className="mt-5">
            {filteredQuestions.length === 0 ? (
              <p className="py-6 text-[1.0625rem] text-ink-secondary">
                틀린 미션이 없습니다. 모든 항로를 완벽하게 통과했습니다.
              </p>
            ) : (
              <ol className="divide-y divide-border border-t border-border">
                {filteredQuestions.map((q) => {
                  const questionIndex = quizQuestions.findIndex((item) => item.id === q.id);
                  const isCorrect = Boolean(results[q.id]);
                  const userAnswer = answers[q.id];
                  const zoneName = OCEAN_ZONE_MAP[q.level].zoneName;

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
                          미션 {questionIndex + 1}, {zoneName} ({q.level}), {getTierLabel(q.gradeBand)}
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

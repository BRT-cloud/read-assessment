import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { QuestionLevel } from '../data/questions';

interface StageSummary {
  step: number;
  level: QuestionLevel;
  title: string;
  description: string;
  count: number;
}

const STAGES: StageSummary[] = [
  {
    step: 1,
    level: '자모음',
    title: '자모음 읽기',
    description: '그림을 보고 첫 자음과 모음을 구별합니다.',
    count: 4,
  },
  {
    step: 2,
    level: '단어',
    title: '단어 읽기',
    description: '일상 사물과 자연물에 알맞은 낱말을 고릅니다.',
    count: 4,
  },
  {
    step: 3,
    level: '문장',
    title: '문장 읽기',
    description: '그림 속 상황을 정확히 설명하는 문장을 찾습니다.',
    count: 4,
  },
  {
    step: 4,
    level: '이해',
    title: '글 이해하기',
    description: '짧은 이야기를 읽고 핵심 내용을 파악합니다.',
    count: 14,
  },
  {
    step: 5,
    level: '문단',
    title: '문단 이해하기',
    description: '설명하는 글을 읽고 원인과 세부 정보를 이해합니다.',
    count: 4,
  },
];

interface WelcomeScreenProps {
  key?: string;
  onStart: () => void;
}

export function WelcomeScreen({ onStart }: WelcomeScreenProps) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      className="bg-surface border border-border rounded-2xl shadow-[0_12px_36px_-12px_rgba(15,23,42,0.08)] overflow-hidden"
    >
      <div className="px-6 py-9 sm:px-12 sm:py-12 border-b border-border">
        <h1 className="font-reading keep-all text-[clamp(1.85rem,4vw,2.75rem)] font-bold leading-[1.22] tracking-[-0.03em] text-ink max-w-2xl">
          한국어 읽기 실력을 단계별로 진단합니다
        </h1>
        <p className="keep-all mt-4 text-[1.0625rem] text-ink-secondary leading-[1.7] max-w-[54ch]">
          자모음 인식부터 문단 독해까지 총 30문항을 순서대로 풀며, 현재 읽기 수준과 보완이 필요한 영역을 한눈에 확인해 보세요.
        </p>

        <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-5">
          <button
            type="button"
            onClick={onStart}
            className="inline-flex items-center justify-center gap-2.5 bg-accent hover:bg-accent-hover text-white px-7 py-3.5 rounded-xl text-[1.0625rem] font-semibold transition-[background-color,transform] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent w-full sm:w-auto"
          >
            <span>평가 시작하기</span>
            <ArrowRight className="w-5 h-5" />
          </button>

          <p className="text-[0.875rem] text-ink-muted tabular-nums">
            총 30문항, 문항당 최대 2회 기회 제공
          </p>
        </div>
      </div>

      <div className="px-6 py-7 sm:px-12 sm:py-9 bg-surface-subtle/45">
        <h2 className="text-[1.5rem] font-bold tracking-[-0.02em] text-ink mb-5">
          평가 구성
        </h2>

        <ol className="divide-y divide-border border-t border-b border-border">
          {STAGES.map((stage) => (
            <li
              key={stage.level}
              className="py-4 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1.5 sm:gap-6"
            >
              <div className="flex items-baseline gap-4">
                <span className="text-[0.875rem] font-bold text-accent tabular-nums shrink-0 w-11">
                  {stage.step}단계
                </span>
                <div>
                  <span className="text-[1.0625rem] font-bold text-ink">
                    {stage.title}
                  </span>
                  <p className="text-[0.875rem] text-ink-muted mt-0.5 keep-all">
                    {stage.description}
                  </p>
                </div>
              </div>
              <span className="text-[0.875rem] font-semibold text-ink-secondary tabular-nums pl-15 sm:pl-0 shrink-0">
                {stage.count}문항
              </span>
            </li>
          ))}
        </ol>
      </div>
    </motion.section>
  );
}

import { GradeBand, QuestionLevel } from './questions';

export interface OceanZoneInfo {
  step: number;
  level: QuestionLevel;
  zoneName: string;
  title: string;
  description: string;
  count: number;
}

export const OCEAN_ZONES: OceanZoneInfo[] = [
  {
    step: 1,
    level: '자모음',
    zoneName: '산호 해변',
    title: '자모음 읽기',
    description: '글자의 첫소리, 모음, 받침 소리를 정확하게 구별합니다.',
    count: 4,
  },
  {
    step: 2,
    level: '단어',
    zoneName: '진주 암초',
    title: '단어 읽기',
    description: '소리와 표기가 다른 낱말과 단어 사이의 뜻 관계를 파악합니다.',
    count: 4,
  },
  {
    step: 3,
    level: '문장',
    zoneName: '파도 해협',
    title: '문장 읽기',
    description: '띄어 읽기, 문장 부호, 자연스러운 문장의 짜임을 익힙니다.',
    count: 4,
  },
  {
    step: 4,
    level: '이해',
    zoneName: '등대 군도',
    title: '글 이해하기',
    description: '이야기의 중심 내용과 인물의 마음을 파악하며 내용을 예측합니다.',
    count: 14,
  },
  {
    step: 5,
    level: '문단',
    zoneName: '보물 심해',
    title: '문단 이해하기',
    description: '문단의 중심 생각을 간추리고 사실과 의견을 정확히 구분합니다.',
    count: 4,
  },
];

export const OCEAN_ZONE_MAP: Record<QuestionLevel, OceanZoneInfo> = OCEAN_ZONES.reduce(
  (acc, zone) => {
    acc[zone.level] = zone;
    return acc;
  },
  {} as Record<QuestionLevel, OceanZoneInfo>
);

export function getTierLabel(gradeBand: GradeBand): string {
  return gradeBand === '1~2학년군' ? '기초 탐험' : '심화 탐험';
}

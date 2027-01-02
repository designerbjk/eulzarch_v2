import { evaluateAnswers, type Answers, type RegionCheckContext } from '../../src/data/legalization';
import {
  isValidPenaltyHistory,
  isValidViolationType,
  type LegalizationCase,
  type PenaltyHistoryId,
  type ViolationTypeId,
} from '../../src/data/legalizationCases';

/** 관할 지자체 공식 확인된 특례 조례 최소 요약 (서버 판정 일치용) */
const VERIFIED_ORDINANCE_BY_SLUG: Record<string, RegionCheckContext> = {
  'jongno-gu': {
    slug: 'jongno-gu',
    name: '종로구',
    officeName: '종로구청',
    department: '건축과',
    verifiedOrdinance: {
      title: '서울특별시 종로구 부설주차장 설치 특례에 관한 조례(조례 제1855호, 2026-12-18 공포)',
      summary: '부설주차장 추가 설치 의무 면제',
      href: 'https://www.law.go.kr/자치법규/서울특별시종로구부설주차장설치특례에관한조례',
      detachedMaxSqm: 165,
      parkingRelief: 'exempt',
    },
  },
  'yangpyeong-gun': {
    slug: 'yangpyeong-gun',
    name: '양평군',
    officeName: '양평군청',
    department: '건축과',
    verifiedOrdinance: {
      title: '양평군 특정건축물 정리에 관한 특별조치 조례(조례 제3262호, 2026-12-30 공포)',
      summary: '단독주택 330㎡ 확대 및 부설주차장 설치 의무 면제',
      href: 'https://www.law.go.kr/',
      detachedMaxSqm: 330,
      parkingRelief: 'exempt',
    },
  },
  'seongnam-si': {
    slug: 'seongnam-si',
    name: '성남시',
    officeName: '성남시청',
    department: '건축과',
    verifiedOrdinance: {
      title: '성남시 특정건축물 정리에 관한 특별조치 조례(조례 제4463호, 2026-12-28 공포)',
      summary: '단독주택 330㎡ 확대 및 부설주차장 1/2 완화',
      href: 'https://www.law.go.kr/',
      detachedMaxSqm: 330,
      parkingRelief: 'half',
    },
  },
  'bucheon-si': {
    slug: 'bucheon-si',
    name: '부천시',
    officeName: '부천시청',
    department: '건축관리과',
    verifiedOrdinance: {
      title: '부천시 특정건축물 정리에 관한 특별조치 조례(조례 제4385호, 2026-12-21 공포)',
      summary: '단독주택 330㎡ 확대 및 주차장 설치비용 50% 감액',
      href: 'https://www.law.go.kr/',
      detachedMaxSqm: 330,
      parkingRelief: 'cost-half',
    },
  },
  'pyeongtaek-si': {
    slug: 'pyeongtaek-si',
    name: '평택시',
    officeName: '평택시청',
    department: '건축허가과',
    verifiedOrdinance: {
      title: '평택시 특정건축물 정리에 관한 특별조치 조례(조례 제2690호, 2026-11-16 공포)',
      summary: '단독주택 330㎡ 확대',
      href: 'https://www.law.go.kr/',
      detachedMaxSqm: 330,
      parkingRelief: 'none',
    },
  },
  'paju-si': {
    slug: 'paju-si',
    name: '파주시',
    officeName: '파주시청',
    department: '건축디자인과',
    verifiedOrdinance: {
      title: '파주시 특정건축물 정리에 관한 특별조치 조례(조례 제2467호, 2026-12-28 공포)',
      summary: '단독주택 330㎡ 확대 및 부설주차장 1/2 완화',
      href: 'https://www.law.go.kr/',
      detachedMaxSqm: 330,
      parkingRelief: 'half',
    },
  },
  'icheon-si': {
    slug: 'icheon-si',
    name: '이천시',
    officeName: '이천시청',
    department: '건축과',
    verifiedOrdinance: {
      title: '이천시 특정건축물 정리에 관한 특별조치 조례(조례 제2422호, 2026-11-06 공포)',
      summary: '단독주택 330㎡ 확대 및 주차장 설치비용 50% 감액',
      href: 'https://www.law.go.kr/',
      detachedMaxSqm: 330,
      parkingRelief: 'cost-half',
    },
  },
};

export const getServerRegionContext = (regionSlug: string): RegionCheckContext | undefined =>
  VERIFIED_ORDINANCE_BY_SLUG[regionSlug];

const ALLOWED_VALUES: Record<string, Set<string>> = {
  type: new Set(['multi', 'multiFamily', 'single', 'other', 'unknown']),
  completion: new Set(['before', 'mixed', 'after', 'unknown']),
  area: new Set(['within', 'ordinance', 'over', 'unknown']),
  residential: new Set(['half', 'less', 'unknown']),
  change: new Set(['none', 'shop', 'split', 'both', 'unknown']),
  zone: new Set(['none', 'redevelopment', 'restricted', 'excluded', 'unknown']),
};

/** 개인정보(전화번호·이메일·지번/호수 패턴) 제거 및 길이 제한 */
const stripPii = (raw: string, maxLen: number): string =>
  raw
    .replace(/[\r\n\t]+/g, ' ')
    .replace(/[0-9]{2,4}[-.\s]?[0-9]{3,4}[-.\s]?[0-9]{4}/g, '')
    .replace(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g, '')
    .replace(/\s{2,}/g, ' ')
    .trim()
    .slice(0, maxLen);

export const sanitizeDong = (value: unknown): string | undefined => {
  if (typeof value !== 'string') return undefined;
  // 동·읍·면·가 이름만 허용 (지번 하이픈 숫자 등은 제거)
  const cleaned = stripPii(value, 20)
    .replace(/\d+-\d+/g, '')
    .replace(/[^가-힣a-zA-Z0-9\s]/g, '')
    .replace(/\s{2,}/g, ' ')
    .trim();
  return cleaned.length > 0 ? cleaned : undefined;
};

export const sanitizeScaleNote = (value: unknown): string | undefined => {
  if (typeof value !== 'string') return undefined;
  const cleaned = stripPii(value, 90);
  return cleaned.length > 0 ? cleaned : undefined;
};

export const sanitizeRegionSlug = (value: unknown): string => {
  if (typeof value !== 'string') return 'other';
  const trimmed = value.trim().toLowerCase();
  if (/^[a-z0-9-]{2,40}$/.test(trimmed)) return trimmed;
  return 'other';
};

export const sanitizeRegionName = (value: unknown): string => {
  if (typeof value !== 'string') return '전국(기타 지역)';
  const cleaned = stripPii(value, 30).replace(/[^가-힣a-zA-Z0-9\s·()-]/g, '').trim();
  return cleaned.length > 0 ? cleaned : '전국(기타 지역)';
};

export interface ValidatedCasePayload {
  regionSlug: string;
  regionName: string;
  dong?: string;
  violationType: ViolationTypeId;
  answers: Answers;
  penaltyHistory: PenaltyHistoryId;
  scaleNote?: string;
  verdict: 'likely' | 'check' | 'hard';
}

export const validateCreateCasePayload = (
  body: unknown,
): { ok: true; data: ValidatedCasePayload } | { ok: false; error: string } => {
  if (!body || typeof body !== 'object') {
    return { ok: false, error: '입력 데이터가 올바르지 않습니다.' };
  }

  const record = body as Record<string, unknown>;
  const violationTypeRaw = typeof record.violationType === 'string' ? record.violationType : '';
  if (!isValidViolationType(violationTypeRaw)) {
    return { ok: false, error: '주요 위반 유형을 선택해 주세요.' };
  }

  const penaltyRaw = typeof record.penaltyHistory === 'string' ? record.penaltyHistory : 'unknown';
  const penaltyHistory: PenaltyHistoryId = isValidPenaltyHistory(penaltyRaw) ? penaltyRaw : 'unknown';

  const rawAnswers = record.answers;
  if (!rawAnswers || typeof rawAnswers !== 'object') {
    return { ok: false, error: '자가진단 답변이 누락되었습니다.' };
  }

  const answers: Answers = {};
  for (const [key, allowed] of Object.entries(ALLOWED_VALUES)) {
    const val = (rawAnswers as Record<string, unknown>)[key];
    if (typeof val === 'string' && allowed.has(val)) {
      answers[key] = val;
    }
  }

  const regionSlug = sanitizeRegionSlug(record.regionSlug);
  const regionName = sanitizeRegionName(record.regionName);
  const dong = sanitizeDong(record.dong);
  const scaleNote = sanitizeScaleNote(record.scaleNote);

  const serverRegion = getServerRegionContext(regionSlug);
  const evaluated = evaluateAnswers(answers, serverRegion);
  if (!evaluated) {
    return { ok: false, error: '자가진단 필수 문항에 모두 답해 주세요.' };
  }

  return {
    ok: true,
    data: {
      regionSlug,
      regionName,
      dong,
      violationType: violationTypeRaw,
      answers,
      penaltyHistory,
      scaleNote,
      verdict: evaluated.verdict,
    },
  };
};

export interface CaseDbRow {
  id: number;
  region_slug: string;
  region_name: string;
  dong: string | null;
  violation_type: string;
  answers_json: string;
  penalty_history: string;
  scale_note: string | null;
  verdict: string;
  created_at: string;
}

export const mapDbRowToCase = (row: CaseDbRow): LegalizationCase => {
  let answers: Answers = {};
  try {
    const parsed = JSON.parse(row.answers_json);
    if (parsed && typeof parsed === 'object') answers = parsed as Answers;
  } catch {
    answers = {};
  }

  const violationType: ViolationTypeId = isValidViolationType(row.violation_type)
    ? row.violation_type
    : 'other';
  const penaltyHistory: PenaltyHistoryId = isValidPenaltyHistory(row.penalty_history)
    ? row.penalty_history
    : 'unknown';
  const verdict =
    row.verdict === 'likely' || row.verdict === 'check' || row.verdict === 'hard'
      ? row.verdict
      : 'check';

  return {
    id: Number(row.id),
    source: 'user',
    regionSlug: row.region_slug,
    regionName: row.region_name,
    dong: row.dong ?? undefined,
    violationType,
    answers,
    penaltyHistory,
    scaleNote: row.scale_note ?? undefined,
    verdict,
    createdAt: row.created_at,
  };
};

export const hashClientIp = async (request: Request): Promise<string> => {
  const ip =
    request.headers.get('CF-Connecting-IP') ??
    request.headers.get('X-Forwarded-For')?.split(',')[0]?.trim() ??
    'unknown';
  const data = new TextEncoder().encode(`eulzarch-cases-v1:${ip}`);
  const digest = await crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(digest))
    .slice(0, 12)
    .map((byte) => byte.toString(16).padStart(2, '0'))
    .join('');
};

export const jsonResponse = (data: unknown, status = 200, extraHeaders?: Record<string, string>): Response =>
  new Response(JSON.stringify(data), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      ...extraHeaders,
    },
  });

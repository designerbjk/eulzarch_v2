import {
  buildCaseReport,
  findSampleCase,
  sampleCases,
  type LegalizationCase,
  type PenaltyHistoryId,
  type ViolationTypeId,
} from '../data/legalizationCases';
import type { Answers, RegionCheckContext } from '../data/legalization';

const LOCAL_STORAGE_KEY = 'eulzarch_local_legalization_cases_v1';

export interface CreateCaseInput {
  regionSlug: string;
  regionName: string;
  dong?: string;
  violationType: ViolationTypeId;
  answers: Answers;
  penaltyHistory: PenaltyHistoryId;
  scaleNote?: string;
}

export interface CreateCaseResult {
  caseItem: LegalizationCase;
  persistedRemotely: boolean;
}

const isBrowser = () => typeof window !== 'undefined';

const readInitialCaseFromDom = (id: number): LegalizationCase | undefined => {
  if (!isBrowser()) return undefined;
  const script = document.getElementById('__INITIAL_CASE__');
  if (!script?.textContent) return undefined;
  try {
    const parsed = JSON.parse(script.textContent) as LegalizationCase;
    if (parsed && parsed.id === id) return parsed;
  } catch {
    // ignore malformed embedded state
  }
  return undefined;
};

const readLocalCases = (): LegalizationCase[] => {
  if (!isBrowser()) return [];
  try {
    const raw = window.localStorage.getItem(LOCAL_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as LegalizationCase[]) : [];
  } catch {
    return [];
  }
};

const saveLocalCase = (item: LegalizationCase) => {
  if (!isBrowser()) return;
  try {
    const current = readLocalCases().filter((existing) => existing.id !== item.id);
    window.localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify([item, ...current].slice(0, 50)));
  } catch {
    // ignore storage quota errors
  }
};

const mergeAndSortCases = (remoteCases: LegalizationCase[], localCases: LegalizationCase[]): LegalizationCase[] => {
  const byId = new Map<number, LegalizationCase>();
  for (const item of sampleCases) byId.set(item.id, item);
  for (const item of localCases) byId.set(item.id, item);
  for (const item of remoteCases) byId.set(item.id, item);

  return Array.from(byId.values()).sort((a, b) => {
    const timeDiff = Date.parse(b.createdAt) - Date.parse(a.createdAt);
    if (timeDiff !== 0) return timeDiff;
    return b.id - a.id;
  });
};

export const getInitialCasesSnapshot = (): LegalizationCase[] =>
  mergeAndSortCases([], readLocalCases());

export const fetchAllCases = async (): Promise<LegalizationCase[]> => {
  const localCases = readLocalCases();
  try {
    const response = await fetch('/api/cases?limit=200', {
      headers: { Accept: 'application/json' },
    });
    if (!response.ok) return mergeAndSortCases([], localCases);
    const data = (await response.json()) as { cases?: LegalizationCase[] };
    const remoteCases = Array.isArray(data.cases) ? data.cases : [];
    return mergeAndSortCases(remoteCases, localCases);
  } catch {
    return mergeAndSortCases([], localCases);
  }
};

export const fetchCaseById = async (id: number): Promise<LegalizationCase | undefined> => {
  const sample = findSampleCase(id);
  if (sample) return sample;

  const embedded = readInitialCaseFromDom(id);
  if (embedded) return embedded;

  const localHit = readLocalCases().find((item) => item.id === id);

  try {
    const response = await fetch(`/api/cases/${id}`, {
      headers: { Accept: 'application/json' },
    });
    if (response.ok) {
      const data = (await response.json()) as { caseItem?: LegalizationCase };
      if (data.caseItem) return data.caseItem;
    }
  } catch {
    // fall through to local cache
  }

  return localHit;
};

export const createCase = async (
  input: CreateCaseInput,
  regionContext?: RegionCheckContext,
): Promise<CreateCaseResult> => {
  try {
    const response = await fetch('/api/cases', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(input),
    });

    if (response.ok) {
      const data = (await response.json()) as { caseItem?: LegalizationCase };
      if (data.caseItem) {
        return { caseItem: data.caseItem, persistedRemotely: true };
      }
    }

    if (response.status === 400 || response.status === 429) {
      const err = (await response.json().catch(() => null)) as { error?: string } | null;
      throw new Error(err?.error ?? '케이스 등록 요청을 처리하지 못했습니다.');
    }
  } catch (error) {
    // Re-throw explicit validation/rate-limit errors from server
    if (error instanceof Error && (error.message.includes('입력') || error.message.includes('잠시') || error.message.includes('요청'))) {
      throw error;
    }
  }

  // Fallback for local vite dev (when Cloudflare Pages Functions / D1 aren't mounted)
  const existingLocal = readLocalCases();
  const nextId = Math.max(100, ...existingLocal.map((item) => item.id)) + 1;
  const draft: LegalizationCase = {
    id: nextId,
    source: 'user',
    regionSlug: input.regionSlug || 'other',
    regionName: input.regionName || '전국(기타 지역)',
    dong: input.dong?.trim() || undefined,
    violationType: input.violationType,
    answers: input.answers,
    penaltyHistory: input.penaltyHistory,
    scaleNote: input.scaleNote?.trim() || undefined,
    verdict: 'check',
    createdAt: new Date().toISOString(),
  };
  const report = buildCaseReport(draft, regionContext);
  const created: LegalizationCase = { ...draft, verdict: report.verdict };
  saveLocalCase(created);
  return { caseItem: created, persistedRemotely: false };
};

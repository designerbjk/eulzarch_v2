import {
  hashClientIp,
  jsonResponse,
  mapDbRowToCase,
  validateCreateCasePayload,
  type CaseDbRow,
} from '../_lib/casesValidation';
import type { PagesFunctionContext } from '../_lib/types';

export const onRequestGet = async (context: PagesFunctionContext): Promise<Response> => {
  const db = context.env.DB;
  if (!db) {
    return jsonResponse({ cases: [], storage: 'unconfigured' }, 200, {
      'Cache-Control': 'no-store',
    });
  }

  const url = new URL(context.request.url);
  const rawLimit = Number(url.searchParams.get('limit') ?? '100');
  const limit = Number.isFinite(rawLimit) ? Math.min(Math.max(Math.trunc(rawLimit), 1), 200) : 100;

  try {
    const { results } = await db
      .prepare(
        `SELECT id, region_slug, region_name, dong, violation_type, answers_json,
                penalty_history, scale_note, verdict, created_at
         FROM legalization_cases
         ORDER BY id DESC
         LIMIT ?`,
      )
      .bind(limit)
      .all<CaseDbRow>();

    return jsonResponse(
      { cases: results.map(mapDbRowToCase) },
      200,
      { 'Cache-Control': 'public, max-age=15' },
    );
  } catch {
    return jsonResponse({ error: '케이스 목록을 불러오지 못했습니다.' }, 500);
  }
};

export const onRequestPost = async (context: PagesFunctionContext): Promise<Response> => {
  const db = context.env.DB;
  if (!db) {
    return jsonResponse({ error: '데이터베이스 연결이 설정되지 않았습니다.' }, 503);
  }

  let body: unknown;
  try {
    body = await context.request.json();
  } catch {
    return jsonResponse({ error: '입력 형식이 올바르지 않습니다.' }, 400);
  }

  const validated = validateCreateCasePayload(body);
  if (!validated.ok) {
    return jsonResponse({ error: validated.error }, 400);
  }

  const ipHash = await hashClientIp(context.request);
  const nowIso = new Date().toISOString();
  const oneHourAgoIso = new Date(Date.now() - 60 * 60 * 1000).toISOString();

  try {
    const rateRow = await db
      .prepare(
        `SELECT COUNT(*) AS count
         FROM legalization_cases
         WHERE ip_hash = ? AND created_at >= ?`,
      )
      .bind(ipHash, oneHourAgoIso)
      .first<{ count: number }>();

    if ((rateRow?.count ?? 0) >= 15) {
      return jsonResponse(
        { error: '단시간에 너무 많은 케이스를 등록하셨습니다. 잠시 후 다시 시도해 주세요.' },
        429,
      );
    }

    const { data } = validated;
    const answersJson = JSON.stringify(data.answers);

    const insertResult = await db
      .prepare(
        `INSERT INTO legalization_cases (
           region_slug, region_name, dong, violation_type,
           answers_json, penalty_history, scale_note, verdict,
           ip_hash, created_at
         ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      )
      .bind(
        data.regionSlug,
        data.regionName,
        data.dong ?? null,
        data.violationType,
        answersJson,
        data.penaltyHistory,
        data.scaleNote ?? null,
        data.verdict,
        ipHash,
        nowIso,
      )
      .run();

    const newId = insertResult.meta?.last_row_id;
    if (!newId) {
      return jsonResponse({ error: '케이스 저장에 실패했습니다.' }, 500);
    }

    const row = await db
      .prepare(
        `SELECT id, region_slug, region_name, dong, violation_type, answers_json,
                penalty_history, scale_note, verdict, created_at
         FROM legalization_cases
         WHERE id = ?`,
      )
      .bind(newId)
      .first<CaseDbRow>();

    if (!row) {
      return jsonResponse({ error: '저장된 케이스를 조회하지 못했습니다.' }, 500);
    }

    return jsonResponse({ caseItem: mapDbRowToCase(row) }, 201, {
      'Cache-Control': 'no-store',
    });
  } catch {
    return jsonResponse({ error: '케이스 저장 중 오류가 발생했습니다.' }, 500);
  }
};

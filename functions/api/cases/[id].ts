import { jsonResponse, mapDbRowToCase, type CaseDbRow } from '../../_lib/casesValidation';
import type { PagesFunctionContext } from '../../_lib/types';

export const onRequestGet = async (
  context: PagesFunctionContext<{ id?: string }>,
): Promise<Response> => {
  const rawId = context.params.id ?? '';
  if (!/^\d+$/.test(rawId)) {
    return jsonResponse({ error: '잘못된 케이스 번호입니다.' }, 400);
  }

  const id = Number(rawId);
  const db = context.env.DB;
  if (!db) {
    return jsonResponse({ error: '케이스를 찾을 수 없습니다.' }, 404);
  }

  try {
    const row = await db
      .prepare(
        `SELECT id, region_slug, region_name, dong, violation_type, answers_json,
                penalty_history, scale_note, verdict, created_at
         FROM legalization_cases
         WHERE id = ?`,
      )
      .bind(id)
      .first<CaseDbRow>();

    if (!row) {
      return jsonResponse({ error: '케이스를 찾을 수 없습니다.' }, 404);
    }

    return jsonResponse({ caseItem: mapDbRowToCase(row) }, 200, {
      'Cache-Control': 'public, max-age=60',
    });
  } catch {
    return jsonResponse({ error: '케이스 조회 중 오류가 발생했습니다.' }, 500);
  }
};

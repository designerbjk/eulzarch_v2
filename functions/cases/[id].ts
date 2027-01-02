import { site } from '../../src/config/site';
import { buildCaseReport, casePath } from '../../src/data/legalizationCases';
import { getServerRegionContext, mapDbRowToCase, type CaseDbRow } from '../_lib/casesValidation';
import type { PagesFunctionContext } from '../_lib/types';

const escapeHtml = (value: string) =>
  value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

const escapeJsonForScript = (value: unknown) =>
  JSON.stringify(value).replace(/</g, '\\u003c');

export const onRequestGet = async (
  context: PagesFunctionContext<{ id?: string }>,
): Promise<Response> => {
  // 1. Prerendered static sample cases (/cases/1 ~ /cases/12) are served directly as static HTML.
  const staticResponse = await context.next();
  if (staticResponse.status === 200) {
    return staticResponse;
  }

  // 2. Dynamic user-submitted cases stored in D1 (#101+)
  const rawId = context.params.id ?? '';
  if (!/^\d+$/.test(rawId) || !context.env.DB) {
    return staticResponse;
  }

  const id = Number(rawId);
  try {
    const row = await context.env.DB
      .prepare(
        `SELECT id, region_slug, region_name, dong, violation_type, answers_json,
                penalty_history, scale_note, verdict, created_at
         FROM legalization_cases
         WHERE id = ?`,
      )
      .bind(id)
      .first<CaseDbRow>();

    if (!row) {
      return staticResponse;
    }

    const caseItem = mapDbRowToCase(row);
    const report = buildCaseReport(caseItem, getServerRegionContext(caseItem.regionSlug));
    const canonicalUrl = `${site.url}${casePath(caseItem.id)}`;
    const title = `케이스 #${caseItem.id} ${report.title} | ${site.companyName}`;
    const description = `${report.locationLabel} ${report.buildingTypeLabel} ${report.violation.label} 양성화 자가진단 결과(${report.verdictInfo.label}). 특정건축물 특별조치법(법률 제21820호) 기준 요건 검토와 절차·과태료 안내.`;

    const shellUrl = new URL('/404.html', context.request.url);
    const shellResponse = await context.env.ASSETS.fetch(new Request(shellUrl.toString()));
    if (!shellResponse.ok) {
      return staticResponse;
    }

    let html = await shellResponse.text();
    html = html
      .replace(/<title>[\s\S]*?<\/title>/i, () => `<title>${escapeHtml(title)}</title>`)
      .replace(
        /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i,
        () => `<meta name="description" content="${escapeHtml(description)}">`,
      )
      .replace(
        /<meta\s+name="robots"\s+content="[^"]*"\s*\/?>/i,
        () => '<meta name="robots" content="index,follow">',
      )
      .replace(
        /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/i,
        () => `<meta property="og:title" content="${escapeHtml(title)}">`,
      )
      .replace(
        /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/i,
        () => `<meta property="og:description" content="${escapeHtml(description)}">`,
      )
      .replace(
        /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/i,
        () => `<meta name="twitter:title" content="${escapeHtml(title)}">`,
      )
      .replace(
        /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/i,
        () => `<meta name="twitter:description" content="${escapeHtml(description)}">`,
      )
      .replace(
        /<\/head>/i,
        () =>
          `    <link rel="canonical" href="${escapeHtml(canonicalUrl)}">\n    <meta property="og:url" content="${escapeHtml(canonicalUrl)}">\n  </head>`,
      )
      .replace(
        /<\/body>/i,
        () =>
          `<script id="__INITIAL_CASE__" type="application/json">${escapeJsonForScript(caseItem)}</script></body>`,
      );

    return new Response(html, {
      status: 200,
      headers: {
        'Content-Type': 'text/html; charset=utf-8',
        'Cache-Control': 'public, max-age=60',
      },
    });
  } catch {
    return staticResponse;
  }
};

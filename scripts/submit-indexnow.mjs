#!/usr/bin/env node

import { access, readFile } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import process from 'node:process';
import { fileURLToPath } from 'node:url';

const INDEXNOW_ENDPOINT = 'https://api.indexnow.org/indexnow';
const DEFAULT_HOST = 'eulzarch.com';
const DEFAULT_DAYS = 14;
const MAX_BATCH_SIZE = 10_000;
const KEY_PATTERN = /^[a-zA-Z0-9-]{8,128}$/;
const ISO_DATE_PATTERN = /^(\d{4})-(\d{2})-(\d{2})$/;
const LEGALIZATION_PATH_PATTERN = /(legalization|regularization|violation|penalty|retroactive)/i;

const rootDir = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const defaultSitemapPath = join(rootDir, 'dist', 'sitemap.xml');
const publicDir = join(rootDir, 'public');
const distDir = join(rootDir, 'dist');

const HELP_TEXT = `Usage: node scripts/submit-indexnow.mjs [options]

Submit built eulzarch.com URLs from dist/sitemap.xml to IndexNow
(shared with Bing / ChatGPT Search, Naver, Yandex, Seznam, etc.).

Options:
  --dry-run                    Parse sitemap and print JSON payload(s) without calling IndexNow API
  --all                        Include all URLs from dist/sitemap.xml (ignore lastmod filter)
  --since YYYY-MM-DD           Include URLs with lastmod >= YYYY-MM-DD
  --days N                     Include URLs with lastmod within the last N days (default: ${DEFAULT_DAYS})
  --prioritize-legalization    Always include /news and legalization/violation URLs and place them first
  --urls url1,url2             Comma-separated URLs or root-relative paths (e.g. /news,/blog/...)
  --key KEY                    IndexNow key (defaults to INDEXNOW_KEY environment variable)
  --sitemap PATH               Path to sitemap.xml (default: dist/sitemap.xml)
  --batch-size N               URLs per IndexNow POST request (1-${MAX_BATCH_SIZE}, default: ${MAX_BATCH_SIZE})
  -h, --help                   Show this help message

Examples:
  pnpm run indexnow:dry
  INDEXNOW_KEY=<key> pnpm run indexnow
  INDEXNOW_KEY=<key> pnpm run indexnow -- --prioritize-legalization
  INDEXNOW_KEY=<key> pnpm run indexnow -- --since 2026-12-20 --prioritize-legalization
  INDEXNOW_KEY=<key> pnpm run indexnow -- --urls https://eulzarch.com/news,/blog/legalization-cost
`;

const STATUS_DESCRIPTIONS = {
  200: 'OK — URLs submitted successfully',
  202: 'Accepted — URLs received; IndexNow key validation is pending',
  400: 'Bad Request — Invalid request format',
  403: 'Forbidden — Key not valid or key file not reachable on live host',
  422: 'Unprocessable Entity — URLs do not belong to host or key schema mismatch',
  429: 'Too Many Requests — Rate limited; retry later',
};

const decodeXmlEntities = (value) =>
  value
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'");

const isValidIsoDate = (value) => {
  const match = ISO_DATE_PATTERN.exec(value);
  if (!match) return false;
  const [, yearText, monthText, dayText] = match;
  const year = Number(yearText);
  const month = Number(monthText);
  const day = Number(dayText);
  const date = new Date(Date.UTC(year, month - 1, day));
  return (
    date.getUTCFullYear() === year &&
    date.getUTCMonth() === month - 1 &&
    date.getUTCDate() === day
  );
};

const getSeoulTodayIsoDate = () =>
  new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Seoul',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(new Date());

const subtractDays = (isoDate, days) => {
  const [year, month, day] = isoDate.split('-').map(Number);
  const utcMs = Date.UTC(year, month - 1, day) - days * 86_400_000;
  return new Date(utcMs).toISOString().slice(0, 10);
};

const parseArgs = (argv) => {
  const options = {
    dryRun: false,
    all: false,
    since: undefined,
    days: undefined,
    prioritizeLegalization: false,
    urls: [],
    key: undefined,
    sitemapPath: defaultSitemapPath,
    batchSize: MAX_BATCH_SIZE,
    help: false,
  };

  const readValue = (args, index, flagName) => {
    const token = args[index];
    const eqIndex = token.indexOf('=');
    if (eqIndex !== -1) {
      return { value: token.slice(eqIndex + 1), nextIndex: index };
    }
    const nextValue = args[index + 1];
    if (nextValue === undefined || nextValue.startsWith('-')) {
      throw new Error(`Missing value for ${flagName}.`);
    }
    return { value: nextValue, nextIndex: index + 1 };
  };

  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === '--') continue;

    if (arg === '-h' || arg === '--help') {
      options.help = true;
      continue;
    }
    if (arg === '--dry-run') {
      options.dryRun = true;
      continue;
    }
    if (arg === '--all') {
      options.all = true;
      continue;
    }
    if (arg === '--prioritize-legalization') {
      options.prioritizeLegalization = true;
      continue;
    }
    if (arg === '--since' || arg.startsWith('--since=')) {
      const { value, nextIndex } = readValue(argv, i, '--since');
      if (!isValidIsoDate(value)) {
        throw new Error(`Invalid --since date "${value}". Expected YYYY-MM-DD.`);
      }
      options.since = value;
      i = nextIndex;
      continue;
    }
    if (arg === '--days' || arg.startsWith('--days=')) {
      const { value, nextIndex } = readValue(argv, i, '--days');
      if (!/^\d+$/.test(value)) {
        throw new Error(`Invalid --days value "${value}". Expected a non-negative integer.`);
      }
      options.days = Number(value);
      i = nextIndex;
      continue;
    }
    if (arg === '--urls' || arg.startsWith('--urls=')) {
      const { value, nextIndex } = readValue(argv, i, '--urls');
      const parsed = value
        .split(',')
        .map((item) => item.trim())
        .filter(Boolean);
      if (parsed.length === 0) {
        throw new Error('Option --urls requires at least one URL.');
      }
      options.urls.push(...parsed);
      i = nextIndex;
      continue;
    }
    if (arg === '--key' || arg.startsWith('--key=')) {
      const { value, nextIndex } = readValue(argv, i, '--key');
      options.key = value.trim();
      i = nextIndex;
      continue;
    }
    if (arg === '--sitemap' || arg.startsWith('--sitemap=')) {
      const { value, nextIndex } = readValue(argv, i, '--sitemap');
      options.sitemapPath = resolve(process.cwd(), value);
      i = nextIndex;
      continue;
    }
    if (arg === '--batch-size' || arg.startsWith('--batch-size=')) {
      const { value, nextIndex } = readValue(argv, i, '--batch-size');
      if (!/^\d+$/.test(value)) {
        throw new Error(`Invalid --batch-size value "${value}". Expected an integer between 1 and ${MAX_BATCH_SIZE}.`);
      }
      const batchSize = Number(value);
      if (batchSize < 1 || batchSize > MAX_BATCH_SIZE) {
        throw new Error(`--batch-size must be between 1 and ${MAX_BATCH_SIZE}.`);
      }
      options.batchSize = batchSize;
      i = nextIndex;
      continue;
    }

    throw new Error(`Unknown option: ${arg}`);
  }

  if (options.since && options.days !== undefined) {
    throw new Error('Cannot combine --since and --days. Choose one date filter.');
  }
  if (options.all && (options.since || options.days !== undefined)) {
    throw new Error('Cannot combine --all with --since or --days.');
  }

  return options;
};

const parseSitemapXml = (xml) => {
  const entries = [];
  const urlBlocks = xml.matchAll(/<url\b[^>]*>([\s\S]*?)<\/url>/gi);

  for (const match of urlBlocks) {
    const block = match[1];
    const locMatch = /<loc>\s*([\s\S]*?)\s*<\/loc>/i.exec(block);
    if (!locMatch) continue;

    const loc = decodeXmlEntities(locMatch[1].trim());
    const lastmodMatch = /<lastmod>\s*([\s\S]*?)\s*<\/lastmod>/i.exec(block);
    const lastmodRaw = lastmodMatch ? decodeXmlEntities(lastmodMatch[1].trim()) : undefined;
    const lastmodDateMatch = lastmodRaw ? /^(\d{4}-\d{2}-\d{2})/.exec(lastmodRaw) : null;
    const lastmodDate =
      lastmodDateMatch && isValidIsoDate(lastmodDateMatch[1]) ? lastmodDateMatch[1] : undefined;

    entries.push({ loc, lastmod: lastmodRaw, lastmodDate });
  }

  return entries;
};

const fileExists = async (filePath) => {
  try {
    await access(filePath);
    return true;
  } catch {
    return false;
  }
};

const normalizeUrl = (rawUrl, host) => {
  const candidate = rawUrl.startsWith('/') ? `https://${host}${rawUrl}` : rawUrl;
  let parsed;
  try {
    parsed = new URL(candidate);
  } catch {
    throw new Error(`Invalid URL: "${rawUrl}"`);
  }

  if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
    throw new Error(`Unsupported URL protocol in "${rawUrl}". Expected http(s).`);
  }
  if (parsed.hostname !== host) {
    throw new Error(`URL "${parsed.href}" does not match IndexNow host "${host}".`);
  }

  return parsed.href;
};

const getLegalizationPriority = (urlString) => {
  const { pathname } = new URL(urlString);
  const normalizedPath = pathname.replace(/\/+$/, '') || '/';
  if (normalizedPath === '/news') return 0;
  if (LEGALIZATION_PATH_PATTERN.test(normalizedPath)) return 1;
  return 2;
};

const isLegalizationUrl = (urlString) => getLegalizationPriority(urlString) < 2;

const deduplicatePreserveOrder = (urls) => {
  const seen = new Set();
  const result = [];
  for (const url of urls) {
    if (!seen.has(url)) {
      seen.add(url);
      result.push(url);
    }
  }
  return result;
};

const chunkArray = (items, size) => {
  const chunks = [];
  for (let i = 0; i < items.length; i += size) {
    chunks.push(items.slice(i, i + size));
  }
  return chunks;
};

const verifyKeySetup = async (key) => {
  if (!key) {
    return {
      ok: false,
      reason: 'INDEXNOW_KEY 환경변수(또는 --key 옵션)가 설정되지 않았습니다.',
    };
  }

  if (!KEY_PATTERN.test(key)) {
    return {
      ok: false,
      reason:
        'INDEXNOW_KEY 형식이 올바르지 않습니다. IndexNow 키는 8~128자의 영문자, 숫자, 하이픈(-)만 사용할 수 있습니다.',
    };
  }

  const publicKeyFile = join(publicDir, `${key}.txt`);
  if (!(await fileExists(publicKeyFile))) {
    return {
      ok: false,
      reason: `키 검증 파일이 없습니다: public/${key}.txt`,
      publicKeyFile,
    };
  }

  const publicContent = (await readFile(publicKeyFile, 'utf8')).trim();
  if (publicContent !== key) {
    return {
      ok: false,
      reason: `public/${key}.txt 파일 내용이 키 값과 일치하지 않습니다. 파일 본문에는 키 문자열만 1줄로 기록해야 합니다.`,
      publicKeyFile,
    };
  }

  const warnings = [];
  const distKeyFile = join(distDir, `${key}.txt`);
  if (!(await fileExists(distKeyFile))) {
    warnings.push(
      `dist/${key}.txt 파일이 아직 빌드 산출물에 없습니다. 실제 제출 전 \`pnpm run build\` 및 프로덕션 배포로 https://${DEFAULT_HOST}/${key}.txt 접근이 가능한지 확인하세요.`,
    );
  } else {
    const distContent = (await readFile(distKeyFile, 'utf8')).trim();
    if (distContent !== key) {
      warnings.push(
        `dist/${key}.txt 파일 내용이 public/${key}.txt와 다릅니다. \`pnpm run build\` 후 다시 배포하세요.`,
      );
    }
  }

  return { ok: true, publicKeyFile, warnings };
};

const printSetupGuide = (reason, host) => {
  console.error(`\n[IndexNow] 설정 확인 필요: ${reason}`);
  console.error(`
IndexNow 키 설정 및 실행 절차:
  1) 32자리 16진수 키 생성:
     KEY=$(openssl rand -hex 16)
  2) 공개 검증 파일 생성 (파일 내용에 키 문자열만 1줄 저장):
     printf '%s\\n' "$KEY" > "public/\${KEY}.txt"
  3) 빌드 및 배포 (Cloudflare Pages에 https://${host}/<KEY>.txt 반영):
     pnpm run build && pnpm run deploy
  4) 라이브 검증 파일 응답 확인:
     curl -fsS "https://${host}/\${KEY}.txt"
  5) IndexNow 제출 실행:
     INDEXNOW_KEY="$KEY" pnpm run indexnow -- --prioritize-legalization

자세한 운영 가이드는 docs/geo/crawl-indexnow-runbook.md를 참고하세요.
`);
};

const loadSitemapEntries = async (sitemapPath) => {
  if (!(await fileExists(sitemapPath))) {
    throw new Error(
      `Sitemap 파일을 찾을 수 없습니다: ${sitemapPath}\n먼저 \`pnpm run build\`를 실행해 dist/sitemap.xml을 생성하세요.`,
    );
  }

  const xml = await readFile(sitemapPath, 'utf8');
  const entries = parseSitemapXml(xml);
  if (entries.length === 0) {
    throw new Error(`Sitemap에서 <url><loc> 항목을 찾지 못했습니다: ${sitemapPath}`);
  }
  return entries;
};

const selectUrls = (entries, options, host) => {
  const hasExplicitSitemapFilter = options.all || Boolean(options.since) || options.days !== undefined;
  const useOnlyExplicitUrls =
    options.urls.length > 0 && !hasExplicitSitemapFilter && !options.prioritizeLegalization;

  const explicitUrls = options.urls.map((raw) => normalizeUrl(raw, host));
  if (useOnlyExplicitUrls) {
    return {
      urls: deduplicatePreserveOrder(explicitUrls),
      selectionLabel: `explicit --urls (${explicitUrls.length})`,
    };
  }

  let selectedFromSitemap = [];
  let selectionLabel = '';

  if (options.all) {
    selectedFromSitemap = entries.map((entry) => normalizeUrl(entry.loc, host));
    selectionLabel = 'all sitemap URLs';
  } else {
    const cutoffDate = options.since ?? subtractDays(getSeoulTodayIsoDate(), options.days ?? DEFAULT_DAYS);
    selectedFromSitemap = entries
      .filter((entry) => entry.lastmodDate && entry.lastmodDate >= cutoffDate)
      .map((entry) => normalizeUrl(entry.loc, host));
    selectionLabel = options.since
      ? `lastmod >= ${options.since}`
      : `lastmod within last ${options.days ?? DEFAULT_DAYS} days (since ${cutoffDate} KST)`;
  }

  let combined = [...explicitUrls, ...selectedFromSitemap];

  if (options.prioritizeLegalization) {
    const legalizationSitemapUrls = entries
      .map((entry) => normalizeUrl(entry.loc, host))
      .filter((url) => isLegalizationUrl(url));
    combined = [...legalizationSitemapUrls, ...combined];
    selectionLabel = `${selectionLabel} + prioritize legalization`;
  }

  let deduped = deduplicatePreserveOrder(combined);

  if (options.prioritizeLegalization) {
    deduped = deduped
      .map((url, index) => ({ url, index, priority: getLegalizationPriority(url) }))
      .sort((a, b) => a.priority - b.priority || a.index - b.index)
      .map((item) => item.url);
  }

  return { urls: deduped, selectionLabel };
};

const submitBatch = async (payload, batchIndex, totalBatches) => {
  const response = await fetch(INDEXNOW_ENDPOINT, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'User-Agent': 'eulzarch-indexnow-submitter/1.0',
    },
    body: JSON.stringify(payload),
    signal: AbortSignal.timeout(30_000),
  });

  const bodyText = (await response.text()).trim();
  const statusHint = STATUS_DESCRIPTIONS[response.status] ?? response.statusText;
  console.log(
    `[IndexNow] Batch ${batchIndex + 1}/${totalBatches} (${payload.urlList.length} URLs) -> HTTP ${response.status} (${statusHint})`,
  );
  if (bodyText) {
    console.log(`[IndexNow] Response body: ${bodyText}`);
  }

  if (!response.ok) {
    throw new Error(`IndexNow API returned HTTP ${response.status} for batch ${batchIndex + 1}/${totalBatches}.`);
  }
};

const main = async () => {
  let options;
  try {
    options = parseArgs(process.argv.slice(2));
  } catch (error) {
    console.error(`[IndexNow] 인자 오류: ${error.message}\n`);
    console.error(HELP_TEXT);
    process.exitCode = 2;
    return;
  }

  if (options.help) {
    console.log(HELP_TEXT);
    return;
  }

  const hasExplicitSitemapFilter = options.all || Boolean(options.since) || options.days !== undefined;
  const needsSitemap =
    options.urls.length === 0 || hasExplicitSitemapFilter || options.prioritizeLegalization;

  const entries = needsSitemap ? await loadSitemapEntries(options.sitemapPath) : [];
  const host = entries.length > 0 ? new URL(entries[0].loc).hostname : DEFAULT_HOST;

  const { urls, selectionLabel } = selectUrls(entries, options, host);

  const key = options.key ?? process.env.INDEXNOW_KEY?.trim() ?? '';
  const keyCheck = await verifyKeySetup(key);

  if (!keyCheck.ok && !options.dryRun) {
    printSetupGuide(keyCheck.reason, host);
    process.exitCode = 1;
    return;
  }

  const effectiveKey = keyCheck.ok ? key : '<INDEXNOW_KEY>';
  const keyLocation = `https://${host}/${effectiveKey}.txt`;
  const batches = chunkArray(urls, options.batchSize);

  const datedCount = entries.filter((entry) => Boolean(entry.lastmodDate)).length;
  console.log(`[IndexNow] Host: ${host}`);
  if (needsSitemap) {
    console.log(
      `[IndexNow] Sitemap: ${options.sitemapPath} (${entries.length} total URLs, ${datedCount} with <lastmod>)`,
    );
  }
  console.log(`[IndexNow] Selection: ${selectionLabel}`);
  console.log(`[IndexNow] Selected URLs: ${urls.length} (${batches.length} batch${batches.length === 1 ? '' : 'es'})`);

  if (keyCheck.warnings?.length) {
    for (const warning of keyCheck.warnings) {
      console.warn(`[IndexNow] 경고: ${warning}`);
    }
  }

  if (urls.length === 0) {
    console.log(
      '[IndexNow] 제출 대상 URL이 0건입니다. `--all`, `--since YYYY-MM-DD`, `--days N`, 또는 `--prioritize-legalization` 옵션을 확인하세요.',
    );
    if (!keyCheck.ok && options.dryRun) {
      printSetupGuide(keyCheck.reason, host);
    }
    return;
  }

  const payloads = batches.map((urlList) => ({
    host,
    key: effectiveKey,
    keyLocation,
    urlList,
  }));

  if (options.dryRun) {
    console.log(`[IndexNow] Dry-run mode: API 호출을 생략합니다 (${INDEXNOW_ENDPOINT}).`);
    for (let i = 0; i < payloads.length; i += 1) {
      console.log(`\n--- Batch ${i + 1}/${payloads.length} Payload ---`);
      console.log(JSON.stringify(payloads[i], null, 2));
    }
    if (!keyCheck.ok) {
      printSetupGuide(keyCheck.reason, host);
    }
    return;
  }

  for (let i = 0; i < payloads.length; i += 1) {
    await submitBatch(payloads[i], i, payloads.length);
  }

  console.log(`[IndexNow] 완료: 총 ${urls.length}건 제출되었습니다.`);
};

main().catch((error) => {
  console.error(`[IndexNow] 실행 실패: ${error.message}`);
  process.exitCode = 1;
});

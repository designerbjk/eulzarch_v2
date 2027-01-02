import { existsSync } from 'node:fs';
import { mkdir } from 'node:fs/promises';
import { registerHooks } from 'node:module';
import { join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import sharp from 'sharp';

// Node 22 native TS loader needs explicit .ts extensions; resolve extensionless local TS imports cleanly.
registerHooks({
  resolve(specifier, context, nextResolve) {
    if (
      (specifier.startsWith('./') || specifier.startsWith('../')) &&
      !/\.[a-z]+$/i.test(specifier) &&
      context.parentURL?.startsWith('file://')
    ) {
      const base = resolve(fileURLToPath(context.parentURL), '..', specifier);
      if (existsSync(`${base}.ts`)) {
        return { url: pathToFileURL(`${base}.ts`).href, shortCircuit: true };
      }
      if (existsSync(`${base}/index.ts`)) {
        return { url: pathToFileURL(`${base}/index.ts`).href, shortCircuit: true };
      }
    }
    return nextResolve(specifier, context);
  },
});

const { site } = await import('../src/config/site.ts');
const { formatConciseDistricts, legalizationRegions } = await import('../src/data/legalizationRegions.ts');

// 지역 데이터가 바뀌면 pnpm run region-images로 1200×630 공유 카드를 재생성한다.
const publicDir = resolve(import.meta.dirname, '..', 'public');
const outDir = join(publicDir, 'legalization_img', 'og');
await mkdir(outDir, { recursive: true });

const WIDTH = 1200;
const HEIGHT = 630;
const INK = '#15181a';
const GRAPHITE = '#50585c';
const MIST = '#f3f5f6';
const LINE = '#d8dee2';
const FONT = 'Apple SD Gothic Neo, Noto Sans KR, Malgun Gothic, sans-serif';

const escapeText = (value) =>
  value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');

const renderText = (markup, { size, width, spacing = 0, wrap = 'word' }) =>
  sharp({
    text: {
      text: markup,
      font: `${FONT} ${size}`,
      rgba: true,
      ...(width ? { width } : {}),
      ...(spacing ? { spacing } : {}),
      ...(width ? { wrap } : {}),
    },
  })
    .png()
    .toBuffer({ resolveWithObject: true });

const renderNoWrapLabel = (text, size, color = INK, weight = 'bold') =>
  renderText(`<span foreground="${color}" weight="${weight}">${escapeText(text)}</span>`, { size });

const renderWrappedParagraph = (text, size, maxWidth, color = GRAPHITE, weight = 'normal') => {
  const formatted = text
    .split('\n')
    .map((line) =>
      line
        .split(/\s+/)
        .map((word) => `<span allow_breaks="false">${escapeText(word)}</span>`)
        .join(' '),
    )
    .join('\n');
  return renderText(`<span foreground="${color}" weight="${weight}">${formatted}</span>`, {
    size,
    width: maxWidth,
    spacing: Math.round(size * 0.3),
    wrap: 'word',
  });
};

const renderHeadline = async (regionName, maxWidth) => {
  for (let size = 60; size >= 34; size -= 2) {
    const markup = [
      `<span foreground="${INK}" weight="bold">${escapeText(regionName)}</span>`,
      `<span foreground="${INK}" weight="bold">불법건축물 양성화 안내</span>`,
    ].join('\n');
    const result = await renderText(markup, {
      size,
      width: maxWidth,
      spacing: Math.round(size * 0.22),
      wrap: 'word',
    });
    if (result.info.width <= maxWidth && result.info.height <= 178) {
      return result;
    }
  }
  throw new Error(`지역 헤드라인 렌더링 크기 초과: ${regionName}`);
};

const renderOrdinanceBadge = async (text) => {
  const label = await renderNoWrapLabel(text, 19, '#ffffff', 'bold');
  const padX = 16;
  const padY = 9;
  const badgeW = label.info.width + padX * 2;
  const badgeH = label.info.height + padY * 2;
  const data = await sharp({
    create: { width: badgeW, height: badgeH, channels: 4, background: { r: 21, g: 24, b: 26, alpha: 1 } },
  })
    .composite([{ input: label.data, left: padX, top: padY }])
    .png()
    .toBuffer();
  return { data, width: badgeW, height: badgeH };
};

const ordinanceBadgeText = (region) => {
  const ord = region.verifiedOrdinance;
  if (!ord) return null;
  if (ord.detachedMaxSqm === 330 && ord.parkingRelief === 'exempt') {
    return '단독 330㎡ · 주차장 면제 조례 시행';
  }
  if (ord.detachedMaxSqm === 330 && ord.parkingRelief === 'half') {
    return '단독 330㎡ · 주차장 1/2 완화 조례';
  }
  if (ord.detachedMaxSqm === 330 && ord.parkingRelief === 'cost-half') {
    return '단독 330㎡ · 주차비 50% 감액 조례';
  }
  if (ord.detachedMaxSqm === 330) {
    return '단독주택 330㎡ 확대 조례 시행';
  }
  if (ord.parkingRelief === 'exempt') {
    return '부설주차장 설치 면제 특례 조례';
  }
  return '지자체 특례 조례 시행';
};

// 공통 고정 레이블 미리 생성
const brandTitle = await renderNoWrapLabel('EULZARCH', 24, INK, 'bold');
const brandSub = await renderNoWrapLabel(`${site.companyName}  ·  eulzarch.com`, 20, GRAPHITE, 'normal');

const panelHeader = await renderNoWrapLabel('특별조치법 핵심 기준', 22, INK, 'bold');
const panelItem1Label = await renderNoWrapLabel('신고 기간 (18개월 한시)', 16, GRAPHITE, 'bold');
const panelItem1Value = await renderNoWrapLabel('2026.12.17 ~ 2028.06.16', 21, INK, 'bold');
const panelItem2Label = await renderNoWrapLabel('적용 완공 기준일', 16, GRAPHITE, 'bold');
const panelItem2Value = await renderNoWrapLabel('2023.12.31 이전 완공', 21, INK, 'bold');
const panelItem3Label = await renderNoWrapLabel('주거용 면적 상한', 16, GRAPHITE, 'bold');
const panelItem3Value = await renderWrappedParagraph(
  '다세대 85㎡ · 다가구 660㎡\n단독 165㎡(조례 330㎡)',
  19,
  304,
  INK,
  'bold',
);

const leftMargin = 68;
const panelLeft = 804;
const panelWidth = WIDTH - panelLeft;
const leftColumnWidth = panelLeft - leftMargin - 48;

for (const region of legalizationRegions) {
  const districts = formatConciseDistricts(region.keyDistricts, 4);
  const eyebrow = await renderNoWrapLabel(`${region.metro}  ·  ${region.officeName}`, 24, GRAPHITE, 'bold');
  const headline = await renderHeadline(region.name, leftColumnWidth);

  const subLineText = region.verifiedOrdinance
    ? `${districts} 등\n${region.officeName} 조례 특례 · 자가진단 · 무료 사전 검토`
    : `${districts} 등\n${region.officeName} 조례 · 제외구역 · 자가진단 · 무료 사전 검토`;
  const subLine = await renderWrappedParagraph(subLineText, 22, leftColumnWidth, GRAPHITE, 'normal');

  const panelJurisdictionLabel = await renderNoWrapLabel('관할 허가권자', 16, GRAPHITE, 'bold');
  const panelJurisdictionValue = await renderWrappedParagraph(
    region.officePhone ? `${region.officeName}\n${region.officePhone}` : region.officeName,
    20,
    304,
    INK,
    'bold',
  );

  const badgeLabel = ordinanceBadgeText(region);
  const badge = badgeLabel ? await renderOrdinanceBadge(badgeLabel) : null;

  const layers = [
    // 좌측 검정 액센트 바
    { input: { create: { width: 16, height: HEIGHT, channels: 3, background: INK } }, left: 0, top: 0 },
    // 우측 정보 패널 배경 + 구분선
    { input: { create: { width: panelWidth, height: HEIGHT, channels: 3, background: MIST } }, left: panelLeft, top: 0 },
    { input: { create: { width: 2, height: HEIGHT, channels: 3, background: LINE } }, left: panelLeft, top: 0 },
    // 상단 수평선
    { input: { create: { width: leftColumnWidth, height: 3, channels: 3, background: INK } }, left: leftMargin, top: 58 },
    // 좌측 콘텐츠
    { input: eyebrow.data, left: leftMargin, top: 82 },
    ...(badge ? [{ input: badge.data, left: leftMargin, top: 126 }] : []),
    { input: headline.data, left: leftMargin, top: badge ? 186 : 146 },
    { input: subLine.data, left: leftMargin, top: badge ? 386 : 352 },
    // 좌측 하단 브랜드
    { input: { create: { width: leftColumnWidth, height: 1, channels: 3, background: LINE } }, left: leftMargin, top: 506 },
    { input: brandTitle.data, left: leftMargin, top: 526 },
    { input: brandSub.data, left: leftMargin, top: 560 },
    // 우측 패널 항목
    { input: panelHeader.data, left: panelLeft + 40, top: 68 },
    { input: { create: { width: 316, height: 2, channels: 3, background: INK } }, left: panelLeft + 40, top: 108 },
    { input: panelItem1Label.data, left: panelLeft + 40, top: 136 },
    { input: panelItem1Value.data, left: panelLeft + 40, top: 164 },
    { input: { create: { width: 316, height: 1, channels: 3, background: LINE } }, left: panelLeft + 40, top: 210 },
    { input: panelItem2Label.data, left: panelLeft + 40, top: 232 },
    { input: panelItem2Value.data, left: panelLeft + 40, top: 260 },
    { input: { create: { width: 316, height: 1, channels: 3, background: LINE } }, left: panelLeft + 40, top: 306 },
    { input: panelItem3Label.data, left: panelLeft + 40, top: 328 },
    { input: panelItem3Value.data, left: panelLeft + 40, top: 356 },
    { input: { create: { width: 316, height: 1, channels: 3, background: LINE } }, left: panelLeft + 40, top: 446 },
    { input: panelJurisdictionLabel.data, left: panelLeft + 40, top: 468 },
    { input: panelJurisdictionValue.data, left: panelLeft + 40, top: 496 },
  ];

  await sharp({ create: { width: WIDTH, height: HEIGHT, channels: 3, background: '#ffffff' } })
    .composite(layers)
    .jpeg({ quality: 86, mozjpeg: true })
    .toFile(join(outDir, `${region.slug}.jpg`));
}

console.log(`Generated ${legalizationRegions.length} regional OG images in public/legalization_img/og/.`);

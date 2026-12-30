import { mkdir } from 'node:fs/promises';
import { join, resolve } from 'node:path';
import sharp from 'sharp';
import { site } from '../src/config/site.ts';
import { posts } from '../src/data/posts/index.ts';

// 모든 블로그 글의 1200×630 카카오톡·네이버·오픈그래프 공유 이미지를 만든다.
// 사진이 있는 글은 사진을 크롭하고, 사진이 없는 글은 제목·카테고리·핵심 막대그래프 SVG를 합성한다.
// 글을 추가하거나 수정한 뒤 `pnpm run post-images`로 다시 만든다.

const WIDTH = 1200;
const HEIGHT = 630;
const FONT_FAMILY = "'Apple SD Gothic Neo', 'AppleGothic', 'Noto Sans KR', 'Malgun Gothic', sans-serif";

const publicDir = resolve(import.meta.dirname, '..', 'public');
const outDir = join(publicDir, 'post_img', 'og');
await mkdir(outDir, { recursive: true });

const escapeXml = (value) =>
  String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');

/** Estimate visual character width in em units for Korean/Latin mixed text. */
const charWidth = (ch) => {
  if (ch === ' ') return 0.34;
  if (/[·.,:;'"!|/\\()[\]{}]/.test(ch)) return 0.44;
  if (/[0-9%+\-~–—]/.test(ch)) return 0.6;
  if (/[A-Za-z]/.test(ch)) return 0.58;
  return 0.98;
};

const measureUnits = (text) => Array.from(text).reduce((sum, ch) => sum + charWidth(ch), 0);

/** Wrap Korean/Latin text cleanly by words (falling back to punctuation/chars for long tokens). */
const wrapText = (text, maxUnits, maxLines) => {
  const words = text.trim().split(/\s+/);
  const lines = [];
  let current = '';

  const pushLine = (line) => {
    if (line) lines.push(line);
  };

  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (measureUnits(candidate) <= maxUnits) {
      current = candidate;
      continue;
    }

    if (current) {
      pushLine(current);
      current = '';
    }

    if (measureUnits(word) <= maxUnits) {
      current = word;
      continue;
    }

    // Break an extra-long token cleanly at character boundaries.
    let chunk = '';
    for (const ch of Array.from(word)) {
      if (measureUnits(chunk + ch) > maxUnits && chunk) {
        pushLine(chunk);
        chunk = ch;
      } else {
        chunk += ch;
      }
    }
    current = chunk;
  }

  pushLine(current);

  if (lines.length <= maxLines) {
    return lines;
  }

  const trimmed = lines.slice(0, maxLines);
  let last = trimmed[maxLines - 1];
  while (last.length > 1 && measureUnits(`${last}…`) > maxUnits) {
    last = last.slice(0, -1).trimEnd();
  }
  trimmed[maxLines - 1] = `${last}…`;
  return trimmed;
};

const buildCardSvg = (post) => {
  const contentWidth = 1072; // 1200 - 64*2
  const categoryFontSize = 19;
  const categoryPaddingX = 18;
  const categoryWidth = Math.ceil(measureUnits(post.category) * categoryFontSize + categoryPaddingX * 2);

  // Pick a clean title scale that fits within 2~3 lines without clipping.
  let titleFontSize = 42;
  let titleLineHeight = 56;
  let titleLines = wrapText(post.title, (contentWidth - 16) / titleFontSize, 3);
  if (titleLines.length > 2) {
    titleFontSize = 36;
    titleLineHeight = 50;
    titleLines = wrapText(post.title, (contentWidth - 16) / titleFontSize, 3);
  }
  if (titleLines.length === 3 && titleLines[2].endsWith('…')) {
    titleFontSize = 33;
    titleLineHeight = 46;
    titleLines = wrapText(post.title, (contentWidth - 16) / titleFontSize, 3);
  }

  const titleStartY = titleLines.length === 1 ? 196 : titleLines.length === 2 ? 166 : 146;
  const titleSvg = titleLines
    .map(
      (line, index) =>
        `<text x="64" y="${titleStartY + index * titleLineHeight}" font-family="${FONT_FAMILY}" font-size="${titleFontSize}" font-weight="700" fill="#15181a" letter-spacing="-0.5">${escapeXml(line)}</text>`,
    )
    .join('\n  ');

  const panelY = 292;
  const panelHeight = 224;
  let panelContentSvg = '';

  if (post.bars && post.bars.length > 0) {
    const bars = post.bars.slice(0, 3);
    const barX = 96;
    const barWidth = 1008;
    const rowStep = bars.length === 3 ? 66 : 74;
    const firstRowY = panelY + (bars.length === 3 ? 34 : 46);

    panelContentSvg = bars
      .map((bar, index) => {
        const y = firstRowY + index * rowStep;
        const pct = Math.max(0, Math.min(100, bar.percent));
        const fillWidth = pct === 0 ? 0 : Math.max(8, Math.round((barWidth * pct) / 100));
        return [
          `<text x="${barX}" y="${y}" font-family="${FONT_FAMILY}" font-size="20" font-weight="600" fill="#15181a">${escapeXml(bar.label)}</text>`,
          `<text x="${barX + barWidth}" y="${y}" text-anchor="end" font-family="${FONT_FAMILY}" font-size="20" font-weight="700" fill="#15181a">${escapeXml(bar.value)}</text>`,
          `<rect x="${barX}" y="${y + 12}" width="${barWidth}" height="14" fill="#d3d8da" />`,
          fillWidth > 0
            ? `<rect x="${barX}" y="${y + 12}" width="${fillWidth}" height="14" fill="#15181a" />`
            : `<rect x="${barX}" y="${y + 12}" width="4" height="14" fill="#50585c" />`,
        ].join('\n  ');
      })
      .join('\n  ');
  } else {
    const descFontSize = 23;
    const descLines = wrapText(post.description, 1000 / descFontSize, 4);
    panelContentSvg = [
      `<text x="96" y="${panelY + 42}" font-family="${FONT_FAMILY}" font-size="17" font-weight="700" fill="#50585c">핵심 요약</text>`,
      ...descLines.map(
        (line, index) =>
          `<text x="96" y="${panelY + 82 + index * 36}" font-family="${FONT_FAMILY}" font-size="${descFontSize}" font-weight="500" fill="#15181a">${escapeXml(line)}</text>`,
      ),
    ].join('\n  ');
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${WIDTH}" height="${HEIGHT}" viewBox="0 0 ${WIDTH} ${HEIGHT}">
  <rect width="${WIDTH}" height="${HEIGHT}" fill="#ffffff" />
  <rect x="0" y="0" width="${WIDTH}" height="12" fill="#15181a" />

  <rect x="64" y="48" width="${categoryWidth}" height="40" fill="#15181a" />
  <text x="${64 + categoryWidth / 2}" y="75" text-anchor="middle" font-family="${FONT_FAMILY}" font-size="${categoryFontSize}" font-weight="700" fill="#ffffff">${escapeXml(post.category)}</text>
  <text x="1136" y="75" text-anchor="end" font-family="${FONT_FAMILY}" font-size="18" font-weight="500" fill="#50585c">EULZARCH.COM · 건축 실무 가이드</text>

  ${titleSvg}

  <rect x="64" y="${panelY}" width="${contentWidth}" height="${panelHeight}" fill="#eff1f1" stroke="#d3d8da" stroke-width="1.5" />
  ${panelContentSvg}

  <line x1="64" y1="548" x2="1136" y2="548" stroke="#d3d8da" stroke-width="1.5" />
  <text x="64" y="590" font-family="${FONT_FAMILY}" font-size="22" font-weight="700" fill="#15181a">${escapeXml(site.companyName)}</text>
  <text x="1136" y="590" text-anchor="end" font-family="${FONT_FAMILY}" font-size="19" font-weight="500" fill="#50585c">서울 강남구 삼성동 · ${escapeXml(site.phone)}</text>
</svg>`;
};

let photoCount = 0;
let generatedCount = 0;

for (const post of posts) {
  const outPath = join(outDir, `${post.slug}.jpg`);
  if (post.image) {
    await sharp(join(publicDir, post.image.src))
      .resize(WIDTH, HEIGHT, { fit: 'cover', position: 'attention' })
      .jpeg({ quality: 82, mozjpeg: true })
      .toFile(outPath);
    photoCount += 1;
    console.log(`[photo] ${post.slug}`);
  } else {
    const svg = buildCardSvg(post);
    await sharp(Buffer.from(svg))
      .jpeg({ quality: 86, mozjpeg: true })
      .toFile(outPath);
    generatedCount += 1;
    console.log(`[card]  ${post.slug}`);
  }
}

console.log(`Generated ${photoCount + generatedCount} OG images (${photoCount} photo, ${generatedCount} typographic cards).`);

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
const { postCover, posts } = await import('../src/data/posts/index.ts');

// 글이나 커버를 바꾼 뒤 pnpm run post-images로 1200×630 공유 카드를 만든다.
const publicDir = resolve(import.meta.dirname, '..', 'public');
const outDir = join(publicDir, 'post_img', 'og');
await mkdir(outDir, { recursive: true });

const width = 1200;
const height = 630;
const margin = 48;
const ink = '#15181a';
const graphite = '#50585c';
const font = 'Apple SD Gothic Neo, Noto Sans KR, Malgun Gothic, sans-serif';
const escapeText = (value) => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');

const label = (value, size, color = ink) =>
  sharp({
    text: {
      text: `<span foreground="${color}" weight="bold">${escapeText(value)}</span>`,
      font: `${font} ${size}`,
      rgba: true,
    },
  }).png().toBuffer();

// 한글도 어절 사이에서만 줄을 나눈다. 긴 제목은 실제 글자 폭을 재서 축소한다.
const headline = async (title, maxWidth) => {
  const lines = title.split(', ').map((line) =>
    line.split(/\s+/).map((word) => `<span allow_breaks="false">${escapeText(word)}</span>`).join(' '),
  );
  for (let size = 54; size >= 22; size -= 2) {
    const result = await sharp({
      text: {
        text: `<span foreground="${ink}" weight="bold">${lines.join(',\n')}</span>`,
        font: `${font} ${size}`,
        rgba: true,
        width: maxWidth,
        spacing: Math.round(size * 0.2),
        wrap: 'word',
      },
    }).png().toBuffer({ resolveWithObject: true });
    if (result.info.width <= maxWidth && result.info.height <= 270) return result;
  }
  throw new Error(`공유 이미지에 들어갈 짧은 cardTitle이 필요합니다. ${title}`);
};

for (const post of posts) {
  const cover = postCover(post);
  const source = sharp(join(publicDir, cover.src));
  const metadata = await source.metadata();
  if (metadata.width !== cover.width || metadata.height !== cover.height) {
    throw new Error(`커버 크기 정보가 파일과 다릅니다. ${cover.src}`);
  }

  // 모형의 지붕이나 도면 가장자리가 잘리지 않도록 원본 비율을 유지한다.
  const photo = await source.resize(672, height - 2 * margin, { fit: 'inside' })
    .png().toBuffer({ resolveWithObject: true });
  const photoLeft = width - margin - photo.info.width;
  const column = photoLeft - 2 * margin;
  const title = await headline(post.cardTitle ?? post.title, column);
  const rule = { create: { width: column, height: 2, channels: 3, background: ink } };

  await sharp({ create: { width, height, channels: 3, background: '#ffffff' } })
    .composite([
      { input: photo.data, left: photoLeft, top: Math.round((height - photo.info.height) / 2) },
      { input: rule, left: margin, top: margin },
      { input: await label(post.category, 27, graphite), left: margin, top: 76 },
      { input: title.data, left: margin, top: Math.round((height - title.info.height) / 2) },
      { input: await label('EULZARCH', 25), left: margin, top: 522 },
      { input: await label(site.companyName, 23, graphite), left: margin, top: 560 },
    ])
    .jpeg({ quality: 86, mozjpeg: true })
    .toFile(join(outDir, `${post.slug}.jpg`));
}

console.log(`Generated ${posts.length} OG images.`);

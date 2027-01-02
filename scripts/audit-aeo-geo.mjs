import { access, readFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { registerHooks } from 'node:module';
import { join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

// Node 22 native TS loader needs explicit .ts extensions; resolve extensionless local TS imports cleanly.
registerHooks({
  resolve(specifier, context, nextResolve) {
    if (
      (specifier.startsWith('./') || specifier.startsWith('../')) &&
      !/\.[a-z]+$/i.test(specifier) &&
      context.parentURL?.startsWith('file://')
    ) {
      const candidate = resolve(fileURLToPath(context.parentURL), '..', `${specifier}.ts`);
      if (existsSync(candidate)) {
        return { url: pathToFileURL(candidate).href, shortCircuit: true };
      }
    }
    return nextResolve(specifier, context);
  },
});

const { posts } = await import('../src/data/posts/index.ts');
const { postBodies } = await import('../src/data/posts/bodies.ts');

const rootDir = resolve(import.meta.dirname, '..');
const distDir = join(rootDir, 'dist');
const ogDir = join(rootDir, 'public', 'post_img', 'og');

const errors = [];
const warnings = [];

const slugSet = new Set(posts.map((post) => post.slug));

let summaryCount = 0;
let lawBoxCount = 0;
let checklistCount = 0;
let howToCount = 0;
let totalStatutes = 0;
let totalFaqs = 0;

for (const post of posts) {
  const body = postBodies[post.slug];
  if (!body) {
    errors.push(`[${post.slug}] postBodies에 본문이 없습니다.`);
    continue;
  }

  if (body.summary && body.summary.points.length >= 3) {
    summaryCount++;
  } else {
    errors.push(`[${post.slug}] 결론 선행 summary(3개 이상 항목)가 누락되었습니다.`);
  }

  const allBlocks = body.sections.flatMap((section) => section.blocks);
  const lawBoxes = allBlocks.filter((block) => block.type === 'lawBox');
  const checklists = allBlocks.filter((block) => block.type === 'checklist');

  if (lawBoxes.length > 0) {
    lawBoxCount++;
    for (const box of lawBoxes) {
      totalStatutes += box.items.length;
      if (box.items.length === 0) {
        errors.push(`[${post.slug}] 비어 있는 lawBox가 있습니다.`);
      }
    }
  } else {
    errors.push(`[${post.slug}] 법적 근거(lawBox)가 누락되었습니다.`);
  }

  if (checklists.length > 0) {
    checklistCount++;
  } else {
    errors.push(`[${post.slug}] 실무 점검표(checklist)가 누락되었습니다.`);
  }

  if (body.howTo) {
    howToCount++;
    if (body.howTo.steps.length < 3) {
      errors.push(`[${post.slug}] howTo 단계가 3개 미만입니다.`);
    }
  }

  totalFaqs += body.faq.length;
  if (body.faq.length < 3) {
    errors.push(`[${post.slug}] FAQ가 3개 미만입니다 (${body.faq.length}개).`);
  }

  for (const { question, answer } of body.faq) {
    if (/\[[^\]]+\]\([^)]+\)/.test(answer)) {
      errors.push(`[${post.slug}] FAQ 답변에 마크다운 링크가 들어 있습니다 (JSON-LD 오염 방지): ${question}`);
    }
  }

  if (body.sources.length < 2) {
    errors.push(`[${post.slug}] 1차 근거 출처(sources)가 2개 미만입니다.`);
  }

  if (!post.lawCheckedAt && !post.updatedAt) {
    errors.push(`[${post.slug}] 법령 확인 기준일(lawCheckedAt/updatedAt)이 없습니다.`);
  }

  for (const relatedSlug of body.related) {
    if (!slugSet.has(relatedSlug)) {
      errors.push(`[${post.slug}] 존재하지 않는 related slug: ${relatedSlug}`);
    }
  }

  try {
    await access(join(ogDir, `${post.slug}.jpg`));
  } catch {
    warnings.push(`[${post.slug}] OG 공유 이미지 누락 (pnpm run post-images 실행 필요): public/post_img/og/${post.slug}.jpg`);
  }
}

// Check built outputs if dist/ exists
let distChecked = false;
try {
  const [llmsTxt, llmsFullTxt, sampleHtml] = await Promise.all([
    readFile(join(distDir, 'llms.txt'), 'utf8'),
    readFile(join(distDir, 'llms-full.txt'), 'utf8'),
    readFile(join(distDir, 'blog', 'building-use-change-documents-procedure.html'), 'utf8'),
  ]);
  distChecked = true;

  if (!llmsTxt.includes('llms-full.txt')) {
    errors.push('dist/llms.txt에 llms-full.txt 링크가 없습니다.');
  }
  for (const post of posts) {
    if (!llmsFullTxt.includes(`/blog/${post.slug}`)) {
      errors.push(`dist/llms-full.txt에 /blog/${post.slug}가 누락되었습니다.`);
    }
  }

  for (const schemaType of ['"Article"', '"FAQPage"', '"Legislation"', '"HowTo"', '"BreadcrumbList"']) {
    if (!sampleHtml.includes(schemaType)) {
      errors.push(`프리렌더 HTML(building-use-change-documents-procedure.html)에 ${schemaType} JSON-LD가 누락되었습니다.`);
    }
  }
} catch {
  warnings.push('dist/ 빌드 산출물이 없거나 일부 파일이 미생성 상태입니다 (pnpm run build 후 재검증 권장).');
}

console.log('=== eulzarch.com AEO · GEO 콘텐츠 구조 감사 ===');
console.log(`전체 가이드: ${posts.length}편`);
console.log(`- 결론 선행 요약(summary): ${summaryCount}/${posts.length} (${Math.round((summaryCount / posts.length) * 100)}%)`);
console.log(`- 법적 근거 박스(lawBox):  ${lawBoxCount}/${posts.length} (${Math.round((lawBoxCount / posts.length) * 100)}%), 총 조문·법령 ${totalStatutes}건`);
console.log(`- 실무 점검표(checklist): ${checklistCount}/${posts.length} (${Math.round((checklistCount / posts.length) * 100)}%)`);
console.log(`- 절차형 HowTo JSON-LD:   ${howToCount}편`);
console.log(`- FAQPage Q&A 문항 합계:  ${totalFaqs}문항 (편당 평균 ${(totalFaqs / posts.length).toFixed(1)}문항)`);
console.log(`- dist/ 정적 HTML · llms-full.txt 검증: ${distChecked ? '완료' : '건너뜀'}`);

if (warnings.length > 0) {
  console.log('\n[경고]');
  for (const warning of warnings) console.log(`  - ${warning}`);
}

if (errors.length > 0) {
  console.error('\n[오류]');
  for (const error of errors) console.error(`  - ${error}`);
  process.exit(1);
}

console.log('\n✅ 모든 AEO · GEO 구조화 기준을 100% 통과했습니다.');

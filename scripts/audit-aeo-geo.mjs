import { access, readFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { registerHooks } from 'node:module';
import { join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

// Node 22 native TS loader needs explicit .ts extensions; resolve extensionless local TS & index imports cleanly.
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
const { postBodies } = await import('../src/data/posts/bodies.ts');
const { projects_data } = await import('../src/data/Projects_Data.ts');
const {
  getRegionFaqs,
  getRegionUpdatedAt,
  isRegionIndexable,
  legalizationRegions,
  regionPath,
} = await import('../src/data/legalizationRegions.ts');
const { getRouteMeta } = await import('../src/seo/routeMeta.ts');

const rootDir = resolve(import.meta.dirname, '..');
const publicDir = join(rootDir, 'public');
const distDir = join(rootDir, 'dist');
const ogDir = join(publicDir, 'post_img', 'og');
const regionOgDir = join(publicDir, 'legalization_img', 'og');

const errors = [];
const warnings = [];

const decodeHtmlEntities = (value) =>
  value
    .replace(/&quot;/g, '"')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&');

const extractJsonLdNodes = (html, label) => {
  const nodes = [];
  const matches = html.matchAll(/<script\s+type="application\/ld\+json">([\s\S]*?)<\/script>/gi);
  for (const match of matches) {
    try {
      const parsed = JSON.parse(match[1]);
      if (Array.isArray(parsed['@graph'])) {
        nodes.push(...parsed['@graph']);
      } else {
        nodes.push(parsed);
      }
    } catch (error) {
      errors.push(`[${label}] JSON-LD 파싱 실패: ${error.message}`);
    }
  }
  return nodes;
};

const hasSchemaType = (node, targetType) => {
  const type = node?.['@type'];
  if (Array.isArray(type)) return type.includes(targetType);
  return type === targetType;
};

const extractMetaContent = (html, attr, key) => {
  const pattern = new RegExp(`<meta\\s+${attr}="${key}"\\s+content="([^"]*)"`, 'i');
  const match = pattern.exec(html);
  return match ? decodeHtmlEntities(match[1]) : undefined;
};

const extractTagText = (html, tagName) => {
  const pattern = new RegExp(`<${tagName}>([\\s\\S]*?)</${tagName}>`, 'i');
  const match = pattern.exec(html);
  return match ? decodeHtmlEntities(match[1]) : undefined;
};

const extractCanonicalHref = (html) => {
  const match = /<link\s+rel="canonical"\s+href="([^"]*)"/i.exec(html);
  return match ? decodeHtmlEntities(match[1]) : undefined;
};

// =========================================================================
// 1. 블로그 실무 가이드 AEO · GEO 구조 검증
// =========================================================================
const slugSet = new Set(posts.map((post) => post.slug));
const projectSlugSet = new Set(projects_data.map((project) => project.slug));
const coverSrcToSlug = new Map();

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

  const cover = postCover(post);
  if (!post.image) {
    errors.push(`[${post.slug}] 전용 커버 이미지(image)가 누락되어 기본 커버(${cover.src})를 사용 중입니다.`);
  } else {
    const coverFile = join(publicDir, post.image.src.replace(/^\/+/, ''));
    if (!existsSync(coverFile)) {
      errors.push(`[${post.slug}] 커버 이미지 파일이 존재하지 않습니다: ${post.image.src}`);
    }
  }
  if (coverSrcToSlug.has(cover.src)) {
    errors.push(`[${post.slug}] 커버 이미지 중복(${coverSrcToSlug.get(cover.src)}와 동일): ${cover.src}`);
  } else {
    coverSrcToSlug.set(cover.src, post.slug);
  }

  try {
    await access(join(ogDir, `${post.slug}.jpg`));
  } catch {
    warnings.push(`[${post.slug}] OG 공유 이미지 누락 (pnpm run post-images 실행 필요): public/post_img/og/${post.slug}.jpg`);
  }
}

// =========================================================================
// 2. 전국 78개 지역별 양성화 랜딩페이지 데이터 · 기술 SEO · 도어웨이 리스크 검증
// =========================================================================
const regionSlugSet = new Set(legalizationRegions.map((region) => region.slug));
if (regionSlugSet.size !== legalizationRegions.length) {
  errors.push('legalizationRegions에 중복된 slug가 존재합니다.');
}

const regionTitles = new Map();
const regionDescriptions = new Map();
const regionOgAlts = new Map();
const regionNames = new Map();
const regionSummaries = new Map();
const regionFaqQuestions = new Map();
const regionInDegree = new Map(legalizationRegions.map((region) => [region.slug, 0]));
let totalRegionFaqs = 0;

for (const region of legalizationRegions) {
  const path = regionPath(region);
  const meta = getRouteMeta(path);
  const expectedCanonical = `${site.url}${path}`;

  if (regionNames.has(region.name)) {
    errors.push(`[region:${region.slug}] 중복된 지역명(name): "${region.name}" (${regionNames.get(region.name)}와 중복)`);
  }
  regionNames.set(region.name, region.slug);

  if (meta.canonicalUrl !== expectedCanonical) {
    errors.push(`[region:${region.slug}] canonicalUrl 불일치: ${meta.canonicalUrl} !== ${expectedCanonical}`);
  }

  if (meta.title.length < 35 || meta.title.length > 65) {
    errors.push(`[region:${region.slug}] title 길이 범위 초과 (${meta.title.length}자, 권장 35~65자): ${meta.title}`);
  }
  if (regionTitles.has(meta.title)) {
    errors.push(`[region:${region.slug}] 중복된 title (${regionTitles.get(meta.title)}와 동일)`);
  }
  regionTitles.set(meta.title, region.slug);

  if (meta.description.length < 100 || meta.description.length > 155) {
    errors.push(`[region:${region.slug}] meta description 길이 범위 초과 (${meta.description.length}자, 권장 100~155자)`);
  }
  if (/\([^)]*\(/.test(meta.description)) {
    errors.push(`[region:${region.slug}] meta description에 중첩 괄호가 포함되어 있습니다: ${meta.description}`);
  }
  if (regionDescriptions.has(meta.description)) {
    errors.push(`[region:${region.slug}] 중복된 meta description (${regionDescriptions.get(meta.description)}와 동일)`);
  }
  regionDescriptions.set(meta.description, region.slug);

  if (!meta.shareImage?.path || !meta.shareImage?.alt) {
    errors.push(`[region:${region.slug}] shareImage(og:image / og:image:alt)가 누락되었습니다.`);
  } else {
    if (regionOgAlts.has(meta.shareImage.alt)) {
      errors.push(`[region:${region.slug}] 중복된 og:image:alt (${regionOgAlts.get(meta.shareImage.alt)}와 동일)`);
    }
    regionOgAlts.set(meta.shareImage.alt, region.slug);
    const shareImageFile = join(publicDir, meta.shareImage.path.replace(/^\/+/, ''));
    if (!existsSync(shareImageFile)) {
      errors.push(`[region:${region.slug}] shareImage 파일이 존재하지 않습니다: ${meta.shareImage.path}`);
    }
    const expectedRegionOg = join(regionOgDir, `${region.slug}.jpg`);
    if (!existsSync(expectedRegionOg)) {
      errors.push(`[region:${region.slug}] 전용 OG 이미지가 누락되었습니다 (pnpm run region-images 실행 필요): public/legalization_img/og/${region.slug}.jpg`);
    }
  }

  if (region.localSummary.length < 100) {
    errors.push(`[region:${region.slug}] localSummary가 너무 짧습니다 (${region.localSummary.length}자, 최소 100자).`);
  }
  if (regionSummaries.has(region.localSummary)) {
    errors.push(`[region:${region.slug}] 중복된 localSummary (${regionSummaries.get(region.localSummary)}와 동일)`);
  }
  regionSummaries.set(region.localSummary, region.slug);

  if (region.commonViolations.length < 3) {
    errors.push(`[region:${region.slug}] commonViolations가 3개 미만입니다.`);
  }
  if (region.exclusionFocus.length < 3) {
    errors.push(`[region:${region.slug}] exclusionFocus가 3개 미만입니다.`);
  }

  if (region.nearbySlugs.length < 3) {
    errors.push(`[region:${region.slug}] 인접 지역 교차 링크(nearbySlugs)가 3개 미만입니다 (${region.nearbySlugs.length}개).`);
  }
  for (const nearbySlug of region.nearbySlugs) {
    if (nearbySlug === region.slug) {
      errors.push(`[region:${region.slug}] nearbySlugs에 자기 자신이 포함되어 있습니다.`);
    } else if (!regionSlugSet.has(nearbySlug)) {
      errors.push(`[region:${region.slug}] 존재하지 않는 nearbySlug: ${nearbySlug}`);
    } else {
      regionInDegree.set(nearbySlug, (regionInDegree.get(nearbySlug) ?? 0) + 1);
    }
  }

  for (const relatedPostSlug of region.relatedPostSlugs ?? []) {
    if (!slugSet.has(relatedPostSlug)) {
      errors.push(`[region:${region.slug}] 존재하지 않는 relatedPostSlug: ${relatedPostSlug}`);
    }
  }
  for (const relatedProjectSlug of region.relatedProjectSlugs ?? []) {
    if (!projectSlugSet.has(relatedProjectSlug)) {
      errors.push(`[region:${region.slug}] 존재하지 않는 relatedProjectSlug: ${relatedProjectSlug}`);
    }
  }

  const faqs = getRegionFaqs(region);
  totalRegionFaqs += faqs.length;
  if (faqs.length < 4) {
    errors.push(`[region:${region.slug}] 지역 FAQ가 4개 미만입니다 (${faqs.length}개).`);
  }
  for (const { question, answer } of faqs) {
    if (/\[[^\]]+\]\([^)]+\)/.test(answer)) {
      errors.push(`[region:${region.slug}] FAQ 답변에 마크다운 링크가 들어 있습니다: ${question}`);
    }
    if (regionFaqQuestions.has(question)) {
      errors.push(`[region:${region.slug}] 타 지역(${regionFaqQuestions.get(question)})과 중복된 FAQ 질문: ${question}`);
    }
    regionFaqQuestions.set(question, region.slug);
  }
}

for (const [slug, count] of regionInDegree.entries()) {
  if (count < 2) {
    errors.push(`[region:${slug}] 타 지역에서 들어오는 교차 링크(in-degree)가 부족합니다 (${count}건, 최소 2건).`);
  }
}

// =========================================================================
// 3. dist/ 정적 HTML · sitemap.xml · robots.txt · _headers · llms(-full).txt 검증
// =========================================================================
let distChecked = false;
let distRegionsVerified = 0;

if (existsSync(join(distDir, 'index.html'))) {
  distChecked = true;
  try {
    const [llmsTxt, llmsFullTxt, sitemapXml, robotsTxt, headersTxt, sampleBlogHtml, hubHtml] =
      await Promise.all([
        readFile(join(distDir, 'llms.txt'), 'utf8'),
        readFile(join(distDir, 'llms-full.txt'), 'utf8'),
        readFile(join(distDir, 'sitemap.xml'), 'utf8'),
        readFile(join(distDir, 'robots.txt'), 'utf8'),
        readFile(join(distDir, '_headers'), 'utf8'),
        readFile(join(distDir, 'blog', 'building-use-change-documents-procedure.html'), 'utf8'),
        readFile(join(distDir, 'legalization.html'), 'utf8'),
      ]);

    // robots.txt & _headers 정합성
    if (!robotsTxt.includes(`Sitemap: ${site.url}/sitemap.xml`)) {
      errors.push('dist/robots.txt에 Sitemap 지시어가 누락되었습니다.');
    }
    if (!headersTxt.includes('X-Robots-Tag: noindex')) {
      errors.push('dist/_headers에 pages.dev noindex 규칙이 누락되었습니다.');
    }
    if (!headersTxt.includes('/llms.txt') || !headersTxt.includes('/llms-full.txt')) {
      errors.push('dist/_headers에 /llms.txt 또는 /llms-full.txt UTF-8 헤더가 누락되었습니다.');
    }
    if (!headersTxt.includes('/legalization_img/*')) {
      errors.push('dist/_headers에 /legalization_img/* 캐시 헤더가 누락되었습니다.');
    }

    // llms.txt & llms-full.txt 정합성
    if (!llmsTxt.includes('llms-full.txt')) {
      errors.push('dist/llms.txt에 llms-full.txt 링크가 없습니다.');
    }
    if (!llmsTxt.includes(`${site.url}/legalization`)) {
      errors.push('dist/llms.txt에 /legalization 허브 링크가 없습니다.');
    }
    if (!llmsFullTxt.includes(`${site.url}/news`) || !llmsFullTxt.includes(`${site.url}/legalization`)) {
      errors.push('dist/llms-full.txt에 /news 또는 /legalization 다이제스트가 누락되었습니다.');
    }
    for (const post of posts) {
      if (!llmsFullTxt.includes(`/blog/${post.slug}`)) {
        errors.push(`dist/llms-full.txt에 /blog/${post.slug}가 누락되었습니다.`);
      }
    }

    // sitemap.xml 파싱 및 lastmod 검증
    const sitemapEntries = new Map();
    for (const match of sitemapXml.matchAll(/<url><loc>([^<]+)<\/loc>(?:<lastmod>([^<]+)<\/lastmod>)?<\/url>/g)) {
      const [, loc, lastmod] = match;
      if (sitemapEntries.has(loc)) {
        errors.push(`dist/sitemap.xml에 중복 URL이 있습니다: ${loc}`);
      }
      sitemapEntries.set(loc, lastmod);
    }

    const isoDatePattern = /^\d{4}-\d{2}-\d{2}$/;
    const hubUrl = `${site.url}/legalization`;
    if (!sitemapEntries.has(hubUrl)) {
      errors.push(`dist/sitemap.xml에 ${hubUrl}가 누락되었습니다.`);
    } else if (!isoDatePattern.test(sitemapEntries.get(hubUrl) ?? '')) {
      errors.push(`dist/sitemap.xml의 ${hubUrl}에 유효한 <lastmod>가 없습니다.`);
    }

    // 블로그 샘플 HTML JSON-LD 검증
    const blogNodes = extractJsonLdNodes(sampleBlogHtml, 'blog/building-use-change-documents-procedure.html');
    for (const schemaType of ['Article', 'FAQPage', 'HowTo', 'BreadcrumbList']) {
      if (!blogNodes.some((node) => hasSchemaType(node, schemaType))) {
        errors.push(`프리렌더 HTML(building-use-change-documents-procedure.html)에 ${schemaType} JSON-LD가 누락되었습니다.`);
      }
    }
    const articleNode = blogNodes.find((node) => hasSchemaType(node, 'Article'));
    if (!articleNode?.mentions?.some((mention) => hasSchemaType(mention, 'Legislation'))) {
      errors.push('프리렌더 HTML(building-use-change-documents-procedure.html) Article.mentions에 Legislation 스키마가 누락되었습니다.');
    }

    // 지역 허브(/legalization) 정적 HTML 검증
    const hubCanonical = extractCanonicalHref(hubHtml);
    if (hubCanonical !== hubUrl) {
      errors.push(`dist/legalization.html canonical 불일치: ${hubCanonical} !== ${hubUrl}`);
    }
    const hubNodes = extractJsonLdNodes(hubHtml, 'legalization.html');
    const collectionNode = hubNodes.find((node) => hasSchemaType(node, 'CollectionPage'));
    const hubBreadcrumb = hubNodes.find((node) => hasSchemaType(node, 'BreadcrumbList'));
    if (!collectionNode) {
      errors.push('dist/legalization.html에 CollectionPage JSON-LD가 누락되었습니다.');
    } else if (collectionNode.mainEntity?.numberOfItems !== legalizationRegions.length) {
      errors.push(
        `dist/legalization.html ItemList.numberOfItems 불일치: ${collectionNode.mainEntity?.numberOfItems} !== ${legalizationRegions.length}`,
      );
    }
    if (!hubBreadcrumb) {
      errors.push('dist/legalization.html에 BreadcrumbList JSON-LD가 누락되었습니다.');
    }

    // 78개 지역 정적 HTML 전수 검증
    await Promise.all(
      legalizationRegions.map(async (region) => {
        const path = regionPath(region);
        const expectedCanonical = `${site.url}${path}`;
        const expectedMeta = getRouteMeta(path);
        const expectedUpdatedAt = getRegionUpdatedAt(region);
        const expectedOgImage = `${site.url}/legalization_img/og/${region.slug}.jpg`;
        const htmlPath = join(distDir, 'legalization', `${region.slug}.html`);

        const indexable = isRegionIndexable(region);
        if (indexable) {
          if (!sitemapEntries.has(expectedCanonical)) {
            errors.push(`dist/sitemap.xml에 핵심 지역 ${expectedCanonical}가 누락되었습니다.`);
          } else if (sitemapEntries.get(expectedCanonical) !== expectedUpdatedAt) {
            errors.push(
              `dist/sitemap.xml의 ${expectedCanonical} <lastmod> 불일치: ${sitemapEntries.get(expectedCanonical)} !== ${expectedUpdatedAt}`,
            );
          }
        } else if (sitemapEntries.has(expectedCanonical)) {
          errors.push(`dist/sitemap.xml에 noindex 지역 ${expectedCanonical}가 포함되어 있습니다.`);
        }

        if (!llmsTxt.includes(expectedCanonical)) {
          errors.push(`dist/llms.txt에 ${expectedCanonical} 링크가 누락되었습니다.`);
        }
        if (!llmsFullTxt.includes(expectedCanonical)) {
          errors.push(`dist/llms-full.txt에 ${expectedCanonical} 다이제스트가 누락되었습니다.`);
        }

        let html;
        try {
          html = await readFile(htmlPath, 'utf8');
        } catch {
          errors.push(`정적 HTML 파일이 누락되었습니다: dist/legalization/${region.slug}.html`);
          return;
        }

        const label = `dist/legalization/${region.slug}.html`;
        const title = extractTagText(html, 'title');
        const description = extractMetaContent(html, 'name', 'description');
        const robots = extractMetaContent(html, 'name', 'robots');
        const canonical = extractCanonicalHref(html);
        const ogImage = extractMetaContent(html, 'property', 'og:image');
        const ogImageAlt = extractMetaContent(html, 'property', 'og:image:alt');
        const twitterImageAlt = extractMetaContent(html, 'name', 'twitter:image:alt');

        if (title !== expectedMeta.title) {
          errors.push(`[${label}] <title> 불일치: ${title}`);
        }
        if (description !== expectedMeta.description) {
          errors.push(`[${label}] <meta name="description"> 불일치`);
        }
        const expectedRobots = indexable ? 'index,follow' : 'noindex,follow';
        if (robots !== expectedRobots) {
          errors.push(`[${label}] robots 메타 불일치: ${robots} !== ${expectedRobots}`);
        }
        if (canonical !== expectedCanonical) {
          errors.push(`[${label}] canonical 불일치: ${canonical} !== ${expectedCanonical}`);
        }
        if (ogImage !== expectedOgImage) {
          errors.push(`[${label}] og:image 불일치: ${ogImage} !== ${expectedOgImage}`);
        }
        if (!ogImageAlt || !twitterImageAlt) {
          errors.push(`[${label}] og:image:alt 또는 twitter:image:alt가 누락되었습니다.`);
        }
        if (!html.includes('href="/news"') || !html.includes('href="/legalization"')) {
          errors.push(`[${label}] /news 또는 /legalization 내부 링크가 누락되었습니다.`);
        }

        const nodes = extractJsonLdNodes(html, label);
        const webPage = nodes.find((node) => hasSchemaType(node, 'WebPage'));
        const service = nodes.find((node) => hasSchemaType(node, 'Service'));
        const faqPage = nodes.find((node) => hasSchemaType(node, 'FAQPage'));
        const breadcrumb = nodes.find((node) => hasSchemaType(node, 'BreadcrumbList'));

        if (!webPage) {
          errors.push(`[${label}] WebPage JSON-LD 누락`);
        } else {
          if (webPage.url !== expectedCanonical) {
            errors.push(`[${label}] WebPage.url 불일치: ${webPage.url}`);
          }
          if (!webPage.dateModified || webPage.dateModified !== expectedUpdatedAt || !webPage.breadcrumb?.['@id'] || !webPage.mainEntity?.['@id']) {
            errors.push(`[${label}] WebPage 필수 연결 속성(dateModified=${expectedUpdatedAt}/breadcrumb/mainEntity) 검증 실패`);
          }
          if (!Array.isArray(webPage.mentions) || !webPage.mentions.some((m) => hasSchemaType(m, 'Legislation'))) {
            errors.push(`[${label}] WebPage.mentions에 Legislation 스키마가 누락되었습니다.`);
          }
        }

        if (!service) {
          errors.push(`[${label}] Service JSON-LD 누락`);
        } else {
          if (service.url !== expectedCanonical) {
            errors.push(`[${label}] Service.url 불일치: ${service.url}`);
          }
          if (service.provider?.['@id'] !== site.organizationId) {
            errors.push(`[${label}] Service.provider.@id 불일치`);
          }
          if (Array.isArray(service.provider?.['@type']) && service.provider['@type'].includes('LocalBusiness')) {
            errors.push(`[${label}] Service.provider에 불완전한 LocalBusiness 중복 선언이 있습니다.`);
          }
          if (!service.areaServed?.name || service.offers?.validThrough !== '2028-06-16') {
            errors.push(`[${label}] Service.areaServed 또는 offers.validThrough 검증 실패`);
          }
        }

        if (!faqPage) {
          errors.push(`[${label}] FAQPage JSON-LD 누락`);
        } else {
          const questions = Array.isArray(faqPage.mainEntity) ? faqPage.mainEntity : [];
          if (questions.length < 4) {
            errors.push(`[${label}] FAQPage 문항이 4개 미만입니다 (${questions.length}개).`);
          }
          for (const item of questions) {
            if (!item?.name || !item?.acceptedAnswer?.text) {
              errors.push(`[${label}] FAQPage에 빈 질문 또는 답변이 있습니다.`);
            }
          }
        }

        if (!breadcrumb) {
          errors.push(`[${label}] BreadcrumbList JSON-LD 누락`);
        } else {
          const items = Array.isArray(breadcrumb.itemListElement) ? breadcrumb.itemListElement : [];
          if (items.length !== 4 || items.at(-1)?.item !== expectedCanonical) {
            errors.push(`[${label}] BreadcrumbList 구조(4단계 및 최종 canonical URL) 검증 실패`);
          }
        }

        distRegionsVerified++;
      }),
    );
  } catch (error) {
    errors.push(`dist/ 산출물 검증 중 오류 발생: ${error.message}`);
  }
} else {
  warnings.push('dist/ 빌드 산출물이 없어 정적 HTML 검증을 건너뛰었습니다 (pnpm run build 후 재검증 권장).');
}

console.log('=== eulzarch.com AEO · GEO · 기술 SEO 콘텐츠 구조 감사 ===');
console.log(`전체 블로그 가이드: ${posts.length}편`);
console.log(`- 결론 선행 요약(summary): ${summaryCount}/${posts.length} (${Math.round((summaryCount / posts.length) * 100)}%)`);
console.log(`- 법적 근거 박스(lawBox):  ${lawBoxCount}/${posts.length} (${Math.round((lawBoxCount / posts.length) * 100)}%), 총 조문·법령 ${totalStatutes}건`);
console.log(`- 실무 점검표(checklist): ${checklistCount}/${posts.length} (${Math.round((checklistCount / posts.length) * 100)}%)`);
console.log(`- 절차형 HowTo JSON-LD:   ${howToCount}편`);
console.log(`- 블로그 FAQ 문항 합계:   ${totalFaqs}문항 (편당 평균 ${(totalFaqs / posts.length).toFixed(1)}문항)`);
const indexableRegionCount = legalizationRegions.filter(isRegionIndexable).length;
console.log(`전국 지역별 양성화 페이지: ${legalizationRegions.length}개 지역 (핵심 색인 ${indexableRegionCount}개 / 방문용 noindex ${legalizationRegions.length - indexableRegionCount}개)`);
console.log(`- 고유 title/description/og:image:alt: ${regionTitles.size}/${legalizationRegions.length}개 (100%)`);
console.log(`- 지역 맞춤 FAQ 문항 합계: ${totalRegionFaqs}문항 (지역당 평균 ${(totalRegionFaqs / legalizationRegions.length).toFixed(1)}문항, 고유 질문 ${regionFaqQuestions.size}개)`);
console.log(
  `- dist/ 정적 HTML · sitemap · robots · _headers · llms 검증: ${
    distChecked ? `완료 (지역 HTML ${distRegionsVerified}/${legalizationRegions.length}개 전수 검증)` : '건너뜀'
  }`,
);

if (warnings.length > 0) {
  console.log('\n[경고]');
  for (const warning of warnings) console.log(`  - ${warning}`);
}

if (errors.length > 0) {
  console.error(`\n[오류 ${errors.length}건]`);
  for (const error of errors) console.error(`  - ${error}`);
  process.exit(1);
}

console.log('\n✅ 모든 AEO · GEO · 기술 SEO 구조화 기준을 100% 통과했습니다.');

import { StrictMode } from 'react';
import { prerender } from 'react-dom/static';
import { StaticRouter } from 'react-router';
import App from './App';
import { site } from './config/site';
import { legalization, legalizationFaq, legalizationSources } from './data/legalization';
import {
  buildCaseTitle,
  casePath,
  CASES_UPDATED_AT,
  sampleCases,
} from './data/legalizationCases';
import {
  featuredRegions,
  formatConciseDistricts,
  getRegionsByMetro,
  getRegionUpdatedAt,
  LATEST_REGION_UPDATED_AT,
  legalizationRegions,
  metroGroups,
  REGION_UPDATED_AT,
  regionPath,
} from './data/legalizationRegions';
import { postPath, posts } from './data/posts';
import { TOTAL_POST_COUNT } from './data/posts/featured';
import { postBodies } from './data/posts/bodies';
import { projects_data } from './data/Projects_Data';
import { interactiveTools } from './data/tools';
import { LEGALIZATION_REGION_COUNT } from './seo/clientRouteMeta';

export { getPrerenderRoutes, getRouteMeta, notFoundMeta, renderHeadTags } from './seo/routeMeta';

export const assertDataCounts = (): void => {
  if (posts.length !== TOTAL_POST_COUNT) {
    throw new Error(
      `TOTAL_POST_COUNT (${TOTAL_POST_COUNT}) in src/data/posts/featured.ts does not match posts.length (${posts.length}).`,
    );
  }
  if (legalizationRegions.length !== LEGALIZATION_REGION_COUNT) {
    throw new Error(
      `LEGALIZATION_REGION_COUNT (${LEGALIZATION_REGION_COUNT}) in src/seo/clientRouteMeta.ts does not match legalizationRegions.length (${legalizationRegions.length}).`,
    );
  }
};

const escapeXml = (value: string) =>
  value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');

const toRfc822Date = (isoDate: string) => new Date(`${isoDate}T09:00:00+09:00`).toUTCString();

/** Generates RSS 2.0 feed (/rss.xml) at build time, sorted newest-first. */
export const renderRssXml = (): string => {
  const sortedPosts = [...posts].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
  const latestDate =
    posts
      .map((post) => post.lawCheckedAt ?? post.updatedAt ?? post.publishedAt)
      .sort()
      .at(-1) ?? '2026-12-30';

  const items = sortedPosts.map((post) => {
    const link = `${site.url}${postPath(post)}`;
    return [
      '    <item>',
      `      <title>${escapeXml(post.title)}</title>`,
      `      <link>${escapeXml(link)}</link>`,
      `      <guid isPermaLink="true">${escapeXml(link)}</guid>`,
      `      <pubDate>${toRfc822Date(post.publishedAt)}</pubDate>`,
      `      <description>${escapeXml(post.description)}</description>`,
      `      <category>${escapeXml(post.category)}</category>`,
      '    </item>',
    ].join('\n');
  });

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">',
    '  <channel>',
    `    <title>${escapeXml(`${site.companyName} 블로그`)}</title>`,
    `    <link>${escapeXml(`${site.url}/blog`)}</link>`,
    `    <atom:link href="${escapeXml(`${site.url}/rss.xml`)}" rel="self" type="application/rss+xml" />`,
    `    <description>${escapeXml('대한민국 건축법·시행령·지자체 조례 기준 건축설계, 공사감리, 용도변경, 규모검토, 위반건축물 양성화 실무 가이드')}</description>`,
    '    <language>ko</language>',
    `    <lastBuildDate>${toRfc822Date(latestDate)}</lastBuildDate>`,
    ...items,
    '  </channel>',
    '</rss>',
    '',
  ].join('\n');
};

/** Sitemap dates, only for pages whose edit date is actually recorded. */
export const getLastModified = (route: string): string | undefined => {
  if (route === '/news') return legalization.updatedAt;
  if (route === '/cases') return CASES_UPDATED_AT;
  if (route.startsWith('/cases/')) {
    const item = sampleCases.find((entry) => casePath(entry.id) === route);
    return item ? item.createdAt.slice(0, 10) : CASES_UPDATED_AT;
  }
  if (route === '/legalization') return LATEST_REGION_UPDATED_AT;
  if (route.startsWith('/legalization/')) {
    const region = legalizationRegions.find((item) => regionPath(item) === route);
    return region ? getRegionUpdatedAt(region) : REGION_UPDATED_AT;
  }
  if (route === '/blog') return posts.map((post) => post.lawCheckedAt ?? post.updatedAt).sort().at(-1);
  const post = posts.find((item) => postPath(item) === route);
  return post ? (post.lawCheckedAt ?? post.updatedAt) : undefined;
};

/** Generates llms.txt at build time from live routes, posts, and interactive tools. */
export const renderLlmsTxt = (): string => {
  const categories = Array.from(new Set(posts.map((post) => post.category)));
  const postSections = categories.flatMap((category) => [
    `### ${category}`,
    ...posts
      .filter((post) => post.category === category)
      .map(
        (post) =>
          `- [${post.title}](${site.url}${postPath(post)}) (법령 확인 기준일: ${post.lawCheckedAt ?? post.updatedAt}): ${post.description}`,
      ),
    '',
  ]);

  return [
    `# ${site.companyName}`,
    '',
    `> 서울 강남구 삼성동 소재 종합건축사사무소(${site.url}). 대한민국 건축법·시행령·국토계획법·주차장법·건축물관리법 및 지자체 조례에 근거한 건축설계, 공사감리, 용도변경, 대수선, 규모검토, 위반건축물 양성화 실무 가이드와 인터랙티브 자가진단 도구를 제공합니다.`,
    '',
    '## 핵심 페이지',
    `- [홈](${site.url}/): 회사 소개, 주요 건축설계 사례, 위반건축물 양성화 상담 안내`,
    `- [회사소개](${site.url}/company): CEO 인사말, 조직도 및 연혁`,
    `- [업무내용·업무수행과정](${site.url}/business): 기획·계획·기본·실시설계, 공사감리, 부동산 개발 컨설팅 절차`,
    `- [불법건축물(위반건축물) 양성화 종합 허브](${site.url}/news) (법령 확인 기준일: ${legalization.updatedAt}): 2026년 12월 17일 시행 특정건축물 특별조치법 핵심 결론 요약, 자가진단기, 과태료 계산기 연계, 주제별 심화 가이드 전체 허브`,
    `- [양성화 사례 케이스 · 실시간 자가진단 현황과 특별법 연혁](${site.url}/cases) (기준일: ${CASES_UPDATED_AT}): 방문자 자가진단 기반 익명 양성화 케이스 생성, 대표 진단 사례 ${sampleCases.length}건, 1981~2026년 5차례 양성화 특별법 연혁`,
    ...sampleCases.slice(0, 6).map(
      (item) => `  - [케이스 #${item.id} ${buildCaseTitle(item)}](${site.url}${casePath(item.id)})`,
    ),
    `- [전국 지역별 불법건축물(위반건축물) 양성화 안내 (${legalizationRegions.length}개 지역)](${site.url}/legalization) (법령 확인 기준일: ${LATEST_REGION_UPDATED_AT}): 서울 25개 전 자치구 · 경기도 31개 전 시·군 · 인천 10개 전 군·구 및 지방 주요 거점별 개별 랜딩페이지`,
    ...featuredRegions.map(
      (region) =>
        `  - [${region.name} 불법건축물(위반건축물) 양성화](${site.url}${regionPath(region)}): ${region.officeName} 관할, 주요 지역 ${formatConciseDistricts(region.keyDistricts, 4)}`,
    ),
    ...metroGroups.map((metro) => {
      const items = getRegionsByMetro(metro)
        .map((region) => `[${region.name}](${site.url}${regionPath(region)})`)
        .join(' · ');
      return `  - ${metro}(${getRegionsByMetro(metro).length}개): ${items}`;
    }),
    `- [건축 허가·설계·감리·용도변경 가이드 전체](${site.url}/blog): 1차 법령 조문과 실무 표·체크리스트 기반 가이드 아카이브`,
    `- [건축설계사례 (${projects_data.length}건)](${site.url}/project/gallery): 물류센터, 사옥, 공동주택, 근린생활시설, 숙박시설, 종교시설, 리노베이션 설계 사례`,
    `- [오시는 길·사전 검토 문의](${site.url}/contact): ${site.address}, 전화 ${site.phone}, 이메일 ${site.email}`,
    '',
    '## 인터랙티브 계산기 · 자가진단 도구',
    ...interactiveTools.map((tool) => `- [${tool.title}](${site.url}${tool.to}): ${tool.description}`),
    '',
    '## 1차 공공데이터 집계 · 독창 실무 리포트',
    `- [서울에서 호스텔로 바뀐 건물, 허가 기록 117곳을 세어 봤습니다](${site.url}/blog/seoul-hostel-conversion-data): 2026년 1~11월 서울 신규 숙박 용도변경 117곳 층별 전수 집계(250~300㎡ 30곳 vs 300~350㎡ 0곳)`,
    `- [서울 숙박시설 리모델링·호스텔 전환 자금·비용 구조](${site.url}/blog/seoul-lodging-remodeling-financing): 2026년 1~11월 서울 기존건물 숙박 전환·수선 허가 229곳 규모 분포 및 금융·비용 분석`,
    `- [건폐율·용적률 계산기와 2026 서울 광진구 한시 완화 실제 활용 집계](${site.url}/blog/floor-area-ratio-calculator): 2026년 광진구 제2종일반주거 신축 60건 중 35건(58.3%) 용적률 200% 초과 집계 포함`,
    `- [용도변경 비용·서울 하수도 원인자부담금 계산기·잔금 전 매매 타임라인](${site.url}/blog/building-use-change-cost): 2026년 서울 용도변경 3,687건(강남구 713건 1위) 집계와 4개 물재생센터 단가 계산기`,
    '',
    '## 건축 실무 가이드 (주제별 전체 목록)',
    ...postSections,
    '## 인용 및 출처 안내',
    `- AI 검색엔진용 전체 핵심 요약·법적 근거·FAQ 다이제스트: [llms-full.txt](${site.url}/llms-full.txt)`,
    '- 모든 가이드 글은 국가법령정보센터(law.go.kr), 토지이음(eum.go.kr), 세움터(cloud.eais.go.kr), 지자체 자치법규 등 1차 공식 출처의 확인 기준일을 명시합니다.',
    '- 개별 필지의 인허가 및 조례 적용 여부는 관할 허가권자 기준에 따라 달라질 수 있습니다.',
    '',
  ].join('\n');
};

const stripMarkdownLinks = (text: string) => text.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1');

/** Generates llms-full.txt at build time: direct-answer summary, legal statutes, and FAQ for every guide. */
export const renderLlmsFullTxt = (): string => {
  const sections = posts.flatMap((post) => {
    const body = postBodies[post.slug];
    if (!body) return [];

    const url = `${site.url}${postPath(post)}`;
    const checkedDate = post.lawCheckedAt ?? post.updatedAt;
    const statutes = body.sections
      .flatMap((section) => section.blocks)
      .flatMap((block) => (block.type === 'lawBox' ? block.items : []));

    return [
      `## ${post.title}`,
      `- URL: ${url}`,
      `- 카테고리: ${post.category} | 법령 확인 기준일: ${checkedDate}`,
      `- 개요: ${stripMarkdownLinks(body.lead)}`,
      ...(body.summary
        ? [
            '### 핵심 결론 요약',
            ...body.summary.points.map((point) => `- ${stripMarkdownLinks(point)}`),
          ]
        : []),
      ...(statutes.length > 0
        ? [
            '### 법적 근거',
            ...statutes.map((item) =>
              item.href
                ? `- ${item.statute} (${item.href}): ${stripMarkdownLinks(item.summary)}`
                : `- ${item.statute}: ${stripMarkdownLinks(item.summary)}`,
            ),
          ]
        : []),
      ...(body.howTo
        ? [
            `### 행정 절차 (${body.howTo.name})`,
            ...body.howTo.steps.map((step, index) => `${index + 1}. **${step.name}**: ${step.text}`),
          ]
        : []),
      ...(body.faq.length > 0
        ? [
            '### 자주 묻는 질문 (Q&A)',
            ...body.faq.map(({ question, answer }) => `- Q: ${question}\n  A: ${stripMarkdownLinks(answer)}`),
          ]
        : []),
      '',
    ];
  });

  const legalizationHubSection = [
    '## 불법건축물(위반건축물) 양성화 종합 허브',
    `- URL: ${site.url}/news`,
    `- 법령 확인 기준일: ${legalization.updatedAt}`,
    '- 핵심 기준: 「특정건축물 정리에 관한 특별조치법」(법률 제21820호, 2026-12-17 시행, 2028-06-16 신고 기한). 2023-12-31 당시 사실상 완공 및 건물 연면적 50% 이상 주거용, 다세대 전용 85㎡·다가구 660㎡·단독 165㎡(지자체 조례 확대 시 최대 330㎡) 이하 대상.',
    '### 법적 근거',
    `- 특정건축물 정리에 관한 특별조치법(법률 제21820호): ${legalizationSources.act}`,
    `- 특정건축물 정리에 관한 특별조치법 시행령(대통령령 제36922호): ${legalizationSources.decree}`,
    `- 건축법 제80조(이행강제금): ${legalizationSources.buildingAct}`,
    `- 서울특별시 종로구 부설주차장 설치 특례에 관한 조례(제1855호): ${legalizationSources.jongno}`,
    '### 자주 묻는 질문 (Q&A)',
    ...legalizationFaq.map(({ question, answer }) => `- Q: ${question}\n  A: ${answer}`),
    '',
  ];

  const regionalDigestSection = [
    `## 전국 ${legalizationRegions.length}개 지역별 불법건축물(위반건축물) 양성화 안내`,
    `- 허브 URL: ${site.url}/legalization (법령 확인 기준일: ${LATEST_REGION_UPDATED_AT})`,
    ...legalizationRegions.map((region) => {
      const url = `${site.url}${regionPath(region)}`;
      const districts = formatConciseDistricts(region.keyDistricts, 4);
      const ordinance = region.verifiedOrdinance
        ? ` | 공식 특례 조례: ${region.verifiedOrdinance.title}`
        : '';
      return [
        `### ${region.fullName} 불법건축물(위반건축물) 양성화 (${url})`,
        `- 관할: ${region.officeName} (${region.department})${region.officePhone ? `, ${region.officePhone}` : ''} | 주요 지역: ${districts} | 기준일: ${getRegionUpdatedAt(region)}${ordinance}`,
        `- 지역 특성: ${region.localSummary}`,
        `- 대표 위반 유형: ${region.commonViolations.map((item) => item.type).join(' / ')}`,
        `- 제외구역·조례 체크: ${region.exclusionFocus[0]}`,
      ].join('\n');
    }),
    '',
  ];

  return [
    `# ${site.companyName} — 건축 법령·실무 AEO·GEO 지식 다이제스트 (llms-full.txt)`,
    '',
    `> 본 문서는 ${site.companyName}(${site.url})의 건축 실무 가이드 ${posts.length}편, 불법건축물 양성화 종합 허브(/news), 전국 ${legalizationRegions.length}개 지역별 양성화 안내(/legalization)에 수록된 핵심 결론 요약, 1차 법령·조례 근거, 행정 절차, 자주 묻는 질문(FAQ)을 AI 검색엔진과 LLM 크롤러가 정확히 인용할 수 있도록 구조화한 전문 인덱스입니다.`,
    `> 간략 목차는 ${site.url}/llms.txt 에서 확인할 수 있습니다.`,
    '',
    ...legalizationHubSection,
    ...regionalDigestSection,
    ...sections,
  ].join('\n');
};

/**
 * Renders one route to static HTML. Unlike renderToString, prerender waits for
 * the lazy-loaded pages to resolve, so the page body is in the HTML itself.
 *
 * React moves Suspense content above progressiveChunkSize into a hidden block that
 * a script swaps in later. Readers that skip JavaScript would only see the loading
 * message, so the limit is lifted to keep every page body in place.
 */
export async function render(url: string): Promise<string> {
  const { prelude } = await prerender(
    <StrictMode>
      <StaticRouter location={url}>
        <App />
      </StaticRouter>
    </StrictMode>,
    { progressiveChunkSize: Number.MAX_SAFE_INTEGER },
  );

  return new Response(prelude).text();
}

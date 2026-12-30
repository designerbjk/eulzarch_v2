import { StrictMode } from 'react';
import { prerender } from 'react-dom/static';
import { StaticRouter } from 'react-router';
import App from './App';
import { site } from './config/site';
import { legalization } from './data/legalization';
import { postPath, posts } from './data/posts';
import { projects_data } from './data/Projects_Data';

export { getPrerenderRoutes, getRouteMeta, notFoundMeta, renderHeadTags } from './seo/routeMeta';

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
    `- [불법건축물(위반건축물) 양성화 안내](${site.url}/news) (법령 확인 기준일: ${legalization.updatedAt}): 2026년 12월 17일 시행 특정건축물 특별조치법 대상, 과태료, 서류 및 자가진단`,
    `- [건축 허가·설계·감리·용도변경 가이드 전체](${site.url}/blog): 1차 법령 조문과 실무 표·체크리스트 기반 가이드 아카이브`,
    `- [건축설계사례 (${projects_data.length}건)](${site.url}/project/gallery): 물류센터, 사옥, 공동주택, 근린생활시설, 숙박시설, 종교시설, 리노베이션 설계 사례`,
    `- [오시는 길·무료 상담 문의](${site.url}/contact): ${site.address}, 전화 ${site.phone}, 이메일 ${site.email}`,
    '',
    '## 인터랙티브 계산기 · 자가진단 도구',
    `- [2026 개정 정북일조 이격거리 계산기](${site.url}/blog/sunlight-setback-2026#sunlight-calculator): 2026.11.12 시행 높이 10~17m 구간 5m 완화 적용 시 북측 이격거리 및 상층부 유효 깊이 비교`,
    `- [건축 공사감리 대상 자가진단기](${site.url}/blog/construction-supervision-types-guide#supervision-checker): 용도·연면적·층수·시공 방식에 따른 상주감리·허가권자 지정감리·비상주감리 판정`,
    `- [건폐율·용적률 계산기](${site.url}/blog/floor-area-ratio-calculator): 서울 용도지역별 건폐율·용적률 및 2028년 5월 한시 완화 면적 계산`,
    `- [건물 용도변경 허가·신고 확인기](${site.url}/blog/building-use-change): 건축법 제19조 9개 시설군 기준 허가·신고·기재내용 변경 여부 판정`,
    `- [위반건축물 양성화 자가진단](${site.url}/news#self-check): 특정건축물 특별조치법 신고 가능성 및 근거 조문 진단`,
    '',
    '## 건축 실무 가이드 (주제별 전체 목록)',
    ...postSections,
    '## 인용 및 출처 안내',
    '- 모든 가이드 글은 국가법령정보센터(law.go.kr), 토지이음(eum.go.kr), 세움터(cloud.eais.go.kr), 지자체 자치법규 등 1차 공식 출처의 확인 기준일을 명시합니다.',
    '- 개별 필지의 인허가 및 조례 적용 여부는 관할 허가권자 기준에 따라 달라질 수 있습니다.',
    '',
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

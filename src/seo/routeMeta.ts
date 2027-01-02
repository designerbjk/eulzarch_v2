import { site } from '../config/site';
import {
  buildRegionMetaDescription,
  legalizationRegions,
  regionPath,
  type LegalizationRegion,
} from '../data/legalizationRegions';
import { postCover, postPath, posts, type PostMeta } from '../data/posts';
import { projects_data, type Project } from '../data/Projects_Data';

export interface RouteMeta {
  title: string;
  description: string;
  /** Absolute canonical URL. Missing for pages that should not be indexed. */
  canonicalUrl?: string;
  noindex?: boolean;
  /** 1200×630 공유 이미지. 없으면 회사 공통 이미지를 쓴다. */
  shareImage?: { path: string; alt: string };
  /** 블로그 글 전용 article 메타 태그 */
  article?: { publishedAt: string; updatedAt: string; section: string };
}

type HeadTag =
  | { kind: 'meta'; attr: 'name' | 'property'; key: string; content: string }
  | { kind: 'link'; rel: string; href: string; type?: string; title?: string };

const titleSuffix = ` | ${site.companyName}`;
const ogImageUrl = `${site.url}${site.ogImagePath}`;
const rssFeedUrl = `${site.url}/rss.xml`;
const rssFeedTitle = `${site.companyName} 블로그`;
const OG_IMAGE_WIDTH = '1200';
const OG_IMAGE_HEIGHT = '630';

const staticPages: Record<string, Omit<RouteMeta, 'canonicalUrl'>> = {
  '/': {
    title: `${site.companyName} | 건축설계·감리·부동산 개발 컨설팅`,
    description:
      '서울 강남구 삼성동의 을지엔지니어링 종합건축사사무소는 부동산 개발 컨설팅, 건축설계, 감리 전문 회사입니다. 물류센터·공동주택·상업시설 설계 사례와 위반건축물 양성화 상담을 안내합니다.',
  },
  '/company': {
    title: `회사소개·CEO 인사말${titleSuffix}`,
    description:
      '부동산 개발 컨설팅 및 건축설계·감리 전문회사 (주)을지엔지니어링 종합건축사사무소의 CEO 인사말과 조직도를 소개합니다.',
  },
  '/business': {
    title: `업무내용·업무수행과정${titleSuffix}`,
    description:
      '을지엔지니어링 종합건축사사무소의 업무내용과 기획설계, 계획설계, 기본설계, 실시설계, 공사감리, 유지관리로 이어지는 업무수행과정을 안내합니다.',
  },
  '/news': {
    title: `불법건축물(위반건축물) 양성화 대상·비용·신고 방법${titleSuffix}`,
    description:
      '2026년 12월 17일 시행된 특별조치법으로 불법건축물(위반건축물)을 양성화할 수 있는 대상과 면적 기준, 과태료, 서류를 정리했습니다. 자가진단으로 신고 대상인지 확인해 보십시오.',
  },
  '/legalization': {
    title: `전국 지역별 불법건축물(위반건축물) 양성화 안내${titleSuffix}`,
    description: `서울 25개 전 자치구와 양평군·화성시·고양시 등 경기·인천·전국 ${legalizationRegions.length}개 지역별 불법건축물(위반건축물) 양성화 대상, 관할 지자체 조례 확인 포인트, 제외구역, 절차를 안내합니다.`,
    shareImage: {
      path: site.ogImagePath,
      alt: `전국 ${legalizationRegions.length}개 지역별 불법건축물(위반건축물) 양성화 안내 — ${site.companyName}`,
    },
  },
  '/blog': {
    title: `건축 허가·설계비·감리·용도변경 안내${titleSuffix}`,
    description:
      '일조권 사선제한 계산기, 건축설계비 계약 체크리스트, 공사감리 자가진단, 단독주택 카페 용도변경, 건폐율·용적률, 대수선, 위반건축물 정리 기준을 최신 법령에 맞춰 정리한 을지엔지니어링 종합건축사사무소의 안내입니다.',
  },
  '/contact': {
    title: `오시는 길·문의${titleSuffix}`,
    description: `${site.address}. 전화 ${site.phone}, 이메일 ${site.email}로 건축설계·감리·부동산 개발 컨설팅 문의를 받습니다.`,
  },
  '/project/gallery': {
    title: `건축설계사례${titleSuffix}`,
    description:
      '물류센터, 공동주택, 근린생활시설, 업무시설, 종교시설, 인테리어 등 을지엔지니어링 종합건축사사무소의 건축설계 사례를 소개합니다.',
  },
  '/project/movie': {
    title: `홍보영상${titleSuffix}`,
    description:
      '강남구 세곡동 다래가, 평창 금당마을 전원주택단지, 여주 강천면 물류센터 등 을지엔지니어링 종합건축사사무소의 프로젝트 홍보영상입니다.',
  },
};

export const notFoundMeta: RouteMeta = {
  title: `페이지를 찾을 수 없습니다${titleSuffix}`,
  description: staticPages['/'].description,
  noindex: true,
};

const projectPath = (project: Project) => `/project/gallery/${project.slug}`;

const projectDescription = (project: Project) => {
  const size = project.description?.trim();
  const location = project.details?.specifications.find((item) => item.label === '소재지')?.value;

  return [
    `${project.title}.`,
    `${project.category} 분야 건축설계 사례입니다.`,
    size && `${size}.`,
    location && `소재지 ${location}.`,
    site.companyName,
  ]
    .filter(Boolean)
    .join(' ');
};

const postMeta = (post: PostMeta): Omit<RouteMeta, 'canonicalUrl'> => ({
  title: `${post.seoTitle}${titleSuffix}`,
  description: post.description,
  shareImage: {
    path: `/post_img/og/${post.slug}.jpg`,
    alt: `${post.cardTitle ?? post.title} — ${postCover(post).alt}`,
  },
  article: {
    publishedAt: post.publishedAt,
    updatedAt: post.lawCheckedAt ?? post.updatedAt,
    section: post.category,
  },
});

const normalizePath = (pathname: string) => {
  const trimmed = pathname.replace(/\/+$/, '');
  return trimmed === '' ? '/' : trimmed;
};

const regionMeta = (region: LegalizationRegion): Omit<RouteMeta, 'canonicalUrl'> => ({
  title: `${region.name} 불법건축물(위반건축물) 양성화 대상·조례·절차 안내${titleSuffix}`,
  description: buildRegionMetaDescription(region),
  shareImage: {
    path: site.ogImagePath,
    alt: `${region.fullName} 불법건축물(위반건축물) 양성화 안내 — ${site.companyName}`,
  },
});

/** Every indexable page, in sitemap order. */
export const getPrerenderRoutes = (): string[] => [
  ...Object.keys(staticPages),
  ...legalizationRegions.map(regionPath),
  ...posts.map(postPath),
  ...projects_data.map(projectPath),
];

export const getRouteMeta = (pathname: string): RouteMeta => {
  const path = normalizePath(pathname);
  const canonicalUrl = path === '/' ? `${site.url}/` : `${site.url}${path}`;

  const staticPage = staticPages[path];
  if (staticPage) return { ...staticPage, canonicalUrl };

  const region = legalizationRegions.find((item) => regionPath(item) === path);
  if (region) return { ...regionMeta(region), canonicalUrl };

  const post = posts.find((item) => postPath(item) === path);
  if (post) return { ...postMeta(post), canonicalUrl };

  const project = projects_data.find((item) => projectPath(item) === path);
  if (project) {
    return {
      title: `${project.title}${titleSuffix}`,
      description: projectDescription(project),
      canonicalUrl,
    };
  }

  return notFoundMeta;
};

const getHeadTags = (meta: RouteMeta): HeadTag[] => {
  const shareImageUrl = meta.shareImage ? `${site.url}${meta.shareImage.path}` : ogImageUrl;
  const tags: HeadTag[] = [
    { kind: 'meta', attr: 'name', key: 'description', content: meta.description },
    { kind: 'meta', attr: 'name', key: 'robots', content: meta.noindex ? 'noindex,follow' : 'index,follow' },
  ];

  if (meta.canonicalUrl) {
    tags.push({ kind: 'link', rel: 'canonical', href: meta.canonicalUrl });
  }

  tags.push({
    kind: 'link',
    rel: 'alternate',
    type: 'application/rss+xml',
    title: rssFeedTitle,
    href: rssFeedUrl,
  });

  tags.push(
    { kind: 'meta', attr: 'property', key: 'og:type', content: meta.article ? 'article' : 'website' },
    { kind: 'meta', attr: 'property', key: 'og:site_name', content: site.companyName },
    { kind: 'meta', attr: 'property', key: 'og:locale', content: 'ko_KR' },
    { kind: 'meta', attr: 'property', key: 'og:title', content: meta.title },
    { kind: 'meta', attr: 'property', key: 'og:description', content: meta.description },
  );

  if (meta.article) {
    tags.push(
      { kind: 'meta', attr: 'property', key: 'article:published_time', content: meta.article.publishedAt },
      { kind: 'meta', attr: 'property', key: 'article:modified_time', content: meta.article.updatedAt },
      { kind: 'meta', attr: 'property', key: 'article:section', content: meta.article.section },
    );
  }

  if (meta.canonicalUrl) {
    tags.push({ kind: 'meta', attr: 'property', key: 'og:url', content: meta.canonicalUrl });
  }

  const shareImageAlt = meta.shareImage?.alt ?? site.companyName;
  tags.push(
    { kind: 'meta', attr: 'property', key: 'og:image', content: shareImageUrl },
    { kind: 'meta', attr: 'property', key: 'og:image:width', content: OG_IMAGE_WIDTH },
    { kind: 'meta', attr: 'property', key: 'og:image:height', content: OG_IMAGE_HEIGHT },
    { kind: 'meta', attr: 'property', key: 'og:image:alt', content: shareImageAlt },
    { kind: 'meta', attr: 'name', key: 'twitter:card', content: 'summary_large_image' },
    { kind: 'meta', attr: 'name', key: 'twitter:title', content: meta.title },
    { kind: 'meta', attr: 'name', key: 'twitter:description', content: meta.description },
    { kind: 'meta', attr: 'name', key: 'twitter:image', content: shareImageUrl },
    { kind: 'meta', attr: 'name', key: 'twitter:image:alt', content: shareImageAlt },
  );

  return tags;
};

const escapeHtml = (value: string) =>
  value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

/** Head markup written into each prerendered HTML file at build time. */
export const renderHeadTags = (meta: RouteMeta): string =>
  [
    `<title>${escapeHtml(meta.title)}</title>`,
    ...getHeadTags(meta).map((tag) => {
      if (tag.kind === 'link') {
        const attrs = [
          `rel="${tag.rel}"`,
          ...(tag.type ? [`type="${escapeHtml(tag.type)}"`] : []),
          ...(tag.title ? [`title="${escapeHtml(tag.title)}"`] : []),
          `href="${escapeHtml(tag.href)}"`,
        ];
        return `<link ${attrs.join(' ')}>`;
      }
      return `<meta ${tag.attr}="${tag.key}" content="${escapeHtml(tag.content)}">`;
    }),
  ].join('\n    ');

const managedMetaKeys: Array<{ attr: 'name' | 'property'; key: string }> = getHeadTags({
  ...notFoundMeta,
  canonicalUrl: site.url,
  article: { publishedAt: '2026-01-01', updatedAt: '2026-01-01', section: '' },
}).flatMap((tag) => (tag.kind === 'meta' ? [{ attr: tag.attr, key: tag.key }] : []));

/** Keeps the document head in sync during client-side navigation. */
export const applyRouteMeta = (meta: RouteMeta) => {
  document.title = meta.title;
  const tags = getHeadTags(meta);

  for (const { attr, key } of managedMetaKeys) {
    const selector = `meta[${attr}="${key}"]`;
    const tag = tags.find((item) => item.kind === 'meta' && item.key === key);
    let element = document.head.querySelector<HTMLMetaElement>(selector);

    if (!tag || tag.kind !== 'meta') {
      element?.remove();
      continue;
    }

    if (!element) {
      element = document.createElement('meta');
      element.setAttribute(attr, key);
      document.head.appendChild(element);
    }
    element.content = tag.content;
  }

  let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!meta.canonicalUrl) {
    canonical?.remove();
  } else {
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = meta.canonicalUrl;
  }
};

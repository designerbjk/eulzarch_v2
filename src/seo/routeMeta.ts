import { site } from '../config/site';
import {
  buildCaseLocationLabel,
  buildCaseTitle,
  buildingTypeLabels,
  casePath,
  sampleCases,
  verdictDisplay,
  violationTypeMap,
} from '../data/legalizationCases';
import {
  buildRegionMetaDescription,
  isRegionIndexable,
  legalizationRegions,
  regionPath,
} from '../data/legalizationRegions';
import { postPath, posts } from '../data/posts';
import { projects_data } from '../data/Projects_Data';
import {
  applyRouteMeta,
  buildRegionMeta,
  buildStaticPages,
  getHeadTags,
  normalizePath,
  notFoundMeta,
  postMeta,
  projectDescription,
  projectPath,
  titleSuffix,
  type RouteMeta,
} from './clientRouteMeta';

export { applyRouteMeta, notFoundMeta, type RouteMeta };

const staticPages = buildStaticPages(legalizationRegions.length);

/** Every indexable page, in sitemap order. */
export const getPrerenderRoutes = (): string[] => [
  ...Object.keys(staticPages),
  ...sampleCases.map((item) => casePath(item.id)),
  ...legalizationRegions.map(regionPath),
  ...posts.map(postPath),
  ...projects_data.map(projectPath),
];

export const getRouteMeta = (pathname: string): RouteMeta => {
  const path = normalizePath(pathname);
  const canonicalUrl = path === '/' ? `${site.url}/` : `${site.url}${path}`;

  const staticPage = staticPages[path];
  if (staticPage) return { ...staticPage, canonicalUrl };

  const sampleCase = sampleCases.find((item) => casePath(item.id) === path);
  if (sampleCase) {
    const title = buildCaseTitle(sampleCase);
    const location = buildCaseLocationLabel(sampleCase);
    const building = buildingTypeLabels[sampleCase.answers.type ?? 'unknown'] ?? '주거용 건축물';
    const violation = violationTypeMap[sampleCase.violationType]?.label ?? '위반건축물';
    const verdictLabel = verdictDisplay[sampleCase.verdict].label;
    return {
      title: `케이스 #${sampleCase.id} ${title}${titleSuffix}`,
      description: `${location} ${building} ${violation} 양성화 자가진단 결과(${verdictLabel}). 특정건축물 특별조치법(법률 제21820호) 기준 요건 검토와 절차·과태료 안내.`,
      canonicalUrl,
    };
  }

  const region = legalizationRegions.find((item) => regionPath(item) === path);
  if (region) {
    return {
      ...buildRegionMeta(region, buildRegionMetaDescription(region), isRegionIndexable(region)),
      canonicalUrl,
    };
  }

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

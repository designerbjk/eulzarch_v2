import { posts, type PostMeta } from './posts';
import type { Project } from './Projects_Data';

// 설계사례 화면 아래에 보여 줄 글. 위에서부터 처음 맞는 줄을 쓴다.
// 위반건축물 글은 넣지 않는다. 을지가 설계한 건물이 위반건축물로 오해받을 수 있다.
const rules: Array<{ matches: (project: Project) => boolean; slugs: string[] }> = [
  {
    matches: ({ title }) => /물류/.test(title),
    slugs: ['warehouse-building-permit', 'floor-area-ratio-calculator'],
  },
  {
    matches: ({ title }) => /리노베이션/.test(title),
    slugs: ['major-repair-scope', 'building-use-change', 'hostel-hotel-conversion'],
  },
  {
    matches: ({ title }) => /호텔|숙박|풀빌라/.test(title),
    slugs: ['hostel-hotel-conversion', 'seoul-lodging-remodeling-financing', 'building-use-change'],
  },
  {
    matches: ({ title }) => /협정건축/.test(title),
    slugs: ['building-agreement-narrow-lot', 'floor-area-ratio-calculator', 'sunlight-setback-2026'],
  },
  {
    matches: ({ title }) => /다가구|도시형/.test(title),
    slugs: ['multi-household-housing-types', 'sunlight-setback-2026', 'floor-area-ratio-calculator'],
  },
  {
    matches: ({ title }) => /근린|근생/.test(title),
    slugs: ['neighborhood-facility-types', 'building-use-change', 'floor-area-ratio-calculator'],
  },
  {
    matches: ({ title }) => /전원주택|영산포주택|고급주택|갤러리하우스/.test(title),
    slugs: ['floor-area-ratio-calculator', 'farm-hut-rural-shelter'],
  },
  {
    matches: ({ category }) => category === '주상복합/공동주택',
    slugs: ['floor-area-ratio-calculator', 'sunlight-setback-2026'],
  },
  {
    matches: ({ category }) => category === '종교시설',
    slugs: ['major-repair-scope', 'floor-area-ratio-calculator'],
  },
  {
    matches: ({ category }) => category === '인테리어',
    slugs: ['major-repair-scope', 'building-use-change'],
  },
];

const defaultSlugs = ['floor-area-ratio-calculator', 'building-use-change'];

export const getProjectPosts = (project: Project): PostMeta[] => {
  const slugs = rules.find(({ matches }) => matches(project))?.slugs ?? defaultSlugs;
  return slugs.flatMap((slug) => posts.find((post) => post.slug === slug) ?? []);
};

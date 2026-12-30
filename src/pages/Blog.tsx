import React, { useState } from 'react';
import { Link } from 'react-router';
import PostCard from '../components/blog/PostCard';
import StructuredData from '../components/StructuredData';
import { cardLinkClass, linkClass } from '../components/styles';
import { site } from '../config/site';
import { postPath, posts } from '../data/posts';

const ALL = '전체';

const interactiveTools = [
  {
    title: '2026 개정 정북일조 이격거리 계산기',
    description: '높이 10~17m 5m 완화 적용 시 북측 이격거리와 상층부 깊이 비교',
    to: '/blog/sunlight-setback-2026#sunlight-calculator',
  },
  {
    title: '건축 공사감리 대상 자가진단기',
    description: '상주감리·허가권자 지정감리·비상주감리 및 설계자 감리 가능 여부 판정',
    to: '/blog/construction-supervision-types-guide#supervision-checker',
  },
  {
    title: '건폐율·용적률 계산기',
    description: '서울 용도지역별 건축면적·지상 연면적 및 한시 완화 한도 계산',
    to: '/blog/floor-area-ratio-calculator',
  },
  {
    title: '건물 용도변경 허가·신고 확인기',
    description: '9개 시설군 기준 허가·신고·건축물대장 변경 신청 여부 확인',
    to: '/blog/building-use-change',
  },
  {
    title: '위반건축물 양성화 자가진단',
    description: '특정건축물 특별조치법(2026.12.17 시행) 신고 대상 여부 점검',
    to: '/news#self-check',
  },
];

const blogStructuredData = {
  '@context': 'https://schema.org',
  '@type': 'CollectionPage',
  name: '건축 허가·설계·감리·용도변경 안내',
  url: `${site.url}/blog`,
  inLanguage: 'ko',
  mainEntity: {
    '@type': 'ItemList',
    itemListElement: posts.map((post, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: post.title,
      url: `${site.url}${postPath(post)}`,
    })),
  },
};

const Blog: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState(ALL);
  const categories = [ALL, ...Array.from(new Set(posts.map((post) => post.category)))];
  const visiblePosts =
    selectedCategory === ALL ? posts : posts.filter((post) => post.category === selectedCategory);

  return (
    <div className="py-10 md:py-16">
      <StructuredData data={blogStructuredData} />
      <div className="shell">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="page-title">건축 허가와 규모 안내</h1>
            <p className="mt-3 max-w-2xl text-base leading-7 text-graphite">
              대한민국 건축법·시행령·지자체 조례를 기준으로 설계비 계약, 일조권·용적률, 용도변경, 공사감리, 위반건축물 정리 기준을 정리합니다.
            </p>
          </div>
          <a href={site.blogUrl} target="_blank" rel="noopener noreferrer" className={linkClass}>네이버 블로그 (새 창)</a>
        </div>

        <section aria-labelledby="blog-tools-heading" className="mt-8 border border-line bg-mist p-5 sm:p-6">
          <h2 id="blog-tools-heading" className="text-base font-semibold text-ink">
            바로 쓰는 법규 계산기 · 자가진단 도구
          </h2>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {interactiveTools.map((tool) => (
              <li key={tool.to} className="relative border border-line bg-white p-4">
                <h3 className="text-sm font-semibold leading-5 text-ink">
                  <Link to={tool.to} className={`${cardLinkClass} after:absolute after:inset-0`}>
                    {tool.title}
                  </Link>
                </h3>
                <p className="mt-1.5 text-xs leading-5 text-graphite">{tool.description}</p>
              </li>
            ))}
          </ul>
        </section>

        <nav aria-label="주제별 보기" className="mt-8 flex flex-wrap gap-2">
          {categories.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                aria-pressed={active}
                onClick={() => setSelectedCategory(category)}
                className={`min-h-10 border px-4 py-1.5 text-sm font-semibold transition-colors ${
                  active
                    ? 'border-ink bg-ink text-white'
                    : 'border-line bg-white text-ink hover:border-ink'
                }`}
              >
                {category}
              </button>
            );
          })}
        </nav>

        <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visiblePosts.map((post) => <PostCard key={post.slug} post={post} heading="h2" />)}
        </ul>
      </div>
    </div>
  );
};

export default Blog;

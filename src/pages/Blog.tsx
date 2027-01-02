import React, { useState } from 'react';
import { Link, useSearchParams } from 'react-router';
import { Search, X } from 'lucide-react';
import PostCard from '../components/blog/PostCard';
import StructuredData from '../components/StructuredData';
import { cardLinkClass, linkClass, secondaryButtonClass } from '../components/styles';
import { site } from '../config/site';
import { postPath, posts, type PostMeta } from '../data/posts';
import { interactiveTools } from '../data/tools';

const ALL = '전체';

const categories = [ALL, ...Array.from(new Set(posts.map((post) => post.category)))];

const matchesQuery = (post: PostMeta, tokens: string[]) => {
  if (tokens.length === 0) return true;
  const haystack = `${post.title} ${post.cardTitle ?? ''} ${post.seoTitle} ${post.description} ${post.category}`.toLowerCase();
  return tokens.every((token) => haystack.includes(token));
};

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
  const [searchParams, setSearchParams] = useSearchParams();
  const [selectedCategory, setSelectedCategory] = useState(ALL);
  const query = searchParams.get('q') ?? '';

  const updateQuery = (nextValue: string) => {
    const nextParams = new URLSearchParams(searchParams);
    if (nextValue.trim()) {
      nextParams.set('q', nextValue);
    } else {
      nextParams.delete('q');
    }
    setSearchParams(nextParams, { replace: true });
  };

  const trimmedQuery = query.trim();
  const tokens = trimmedQuery ? trimmedQuery.toLowerCase().split(/\s+/) : [];
  const searchMatchedPosts = posts.filter((post) => matchesQuery(post, tokens));
  const visiblePosts =
    selectedCategory === ALL
      ? searchMatchedPosts
      : searchMatchedPosts.filter((post) => post.category === selectedCategory);

  const countForCategory = (category: string) =>
    category === ALL
      ? searchMatchedPosts.length
      : searchMatchedPosts.filter((post) => post.category === category).length;

  const resetFilters = () => {
    setSelectedCategory(ALL);
    updateQuery('');
  };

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
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
            <a href="/rss.xml" className={linkClass}>RSS 피드</a>
            <a href={site.blogUrl} target="_blank" rel="noopener noreferrer" className={linkClass}>네이버 블로그 (새 창)</a>
          </div>
        </div>

        <section aria-labelledby="blog-tools-heading" className="mt-8 border border-line bg-mist p-5 sm:p-6">
          <h2 id="blog-tools-heading" className="text-base font-semibold text-ink">
            바로 쓰는 법규 계산기 · 자가진단 도구
          </h2>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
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

        <div className="mt-8 flex flex-col gap-4 border-b border-line pb-6">
          <div role="search" aria-label="블로그 글 검색" className="relative max-w-xl">
            <label htmlFor="blog-search-input" className="visually-hidden">
              블로그 글 검색 (제목, 설명, 주제)
            </label>
            <Search
              aria-hidden="true"
              size={18}
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-graphite"
            />
            <input
              id="blog-search-input"
              type="search"
              value={query}
              onChange={(event) => updateQuery(event.target.value)}
              placeholder="키워드로 검색 (예: 일조권, 용도변경, 감리, 주차장, 설계비)"
              className="min-h-12 w-full rounded-none border border-graphite bg-white py-2.5 pl-10 pr-12 text-base text-ink placeholder:text-graphite/80"
            />
            {query && (
              <button
                type="button"
                onClick={() => updateQuery('')}
                aria-label="검색어 초기화"
                className="absolute right-1.5 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center text-graphite hover:text-ink"
              >
                <X aria-hidden="true" size={18} />
              </button>
            )}
          </div>

          <nav aria-label="주제별 보기" className="flex flex-wrap gap-2">
            {categories.map((category) => {
              const active = selectedCategory === category;
              const count = countForCategory(category);
              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`inline-flex min-h-10 items-center gap-1.5 border px-4 py-1.5 text-sm font-semibold transition-colors ${
                    active
                      ? 'border-ink bg-ink text-white'
                      : 'border-line bg-white text-ink hover:border-ink'
                  }`}
                >
                  <span>{category}</span>
                  <span
                    className={`text-xs tabular-nums ${
                      active ? 'text-white/80' : 'text-graphite'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </nav>

          <p role="status" aria-live="polite" className="text-sm text-graphite">
            {trimmedQuery ? (
              <>
                <strong className="font-semibold text-ink">‘{trimmedQuery}’</strong>
                {selectedCategory !== ALL && <> · {selectedCategory}</>} 검색 결과{' '}
                <strong className="font-semibold tabular-nums text-ink">{visiblePosts.length}건</strong>
              </>
            ) : (
              <>
                {selectedCategory === ALL ? '전체 가이드' : selectedCategory}{' '}
                <strong className="font-semibold tabular-nums text-ink">{visiblePosts.length}편</strong>
              </>
            )}
          </p>
        </div>

        {visiblePosts.length > 0 ? (
          <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {visiblePosts.map((post, index) => (
              <PostCard
                key={post.slug}
                post={post}
                heading="h2"
                featured={index === 0 && !trimmedQuery && selectedCategory === ALL}
              />
            ))}
          </ul>
        ) : (
          <div className="mt-8 border border-line bg-mist p-8 text-center">
            <p className="text-lg font-semibold text-ink">조건에 맞는 글이 없습니다</p>
            <p className="mt-2 text-sm leading-6 text-graphite">
              검색어를 줄이거나 다른 주제로 확인해 보세요. 찾는 법규 기준이 없다면 건물 주소나 지번을 알려주시면 직접 검토해 드립니다.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <button type="button" onClick={resetFilters} className={secondaryButtonClass}>
                검색·필터 초기화
              </button>
              <Link to="/contact" className={secondaryButtonClass}>
                사전 검토 문의
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Blog;

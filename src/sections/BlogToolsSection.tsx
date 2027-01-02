import React from 'react';
import { Link } from 'react-router';
import PostCard from '../components/blog/PostCard';
import { cardLinkClass, linkClass } from '../components/styles';
import { featuredPosts, TOTAL_POST_COUNT } from '../data/posts/featured';
import { interactiveTools } from '../data/tools';

const BlogToolsSection: React.FC = () => (
  <section id="blog-preview" aria-labelledby="blog-preview-title" className="scroll-mt-20 border-t border-line py-16 md:py-28">
    <div className="shell">
      <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-3">
        <div>
          <h2 id="blog-preview-title" className="section-title">건축 실무 가이드 · 법규 계산기</h2>
          <p className="mt-3 max-w-2xl leading-7 text-graphite">
            최신 건축법·시행령·지자체 조례를 기준으로 정리한 {TOTAL_POST_COUNT}편의 실무 가이드와 바로 쓰는 {interactiveTools.length}종 법규 계산기입니다.
          </p>
        </div>
        <Link to="/blog" className={linkClass}>전체 {TOTAL_POST_COUNT}편 보기</Link>
      </div>

      <div className="mt-8 border border-line bg-mist p-5 sm:p-6">
        <h3 className="text-base font-semibold text-ink">바로 쓰는 법규 계산기 · 자가진단 도구</h3>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {interactiveTools.map((tool) => (
            <li key={tool.to} className="relative border border-line bg-white p-4">
              <h4 className="text-sm font-semibold leading-5 text-ink">
                <Link to={tool.to} className={`${cardLinkClass} after:absolute after:inset-0`}>
                  {tool.title}
                </Link>
              </h4>
              <p className="mt-1.5 text-xs leading-5 text-graphite">{tool.description}</p>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-10">
        <div className="flex items-baseline justify-between gap-4">
          <h3 className="text-lg font-semibold text-ink">최신 실무 가이드</h3>
          <Link to="/blog" className={`text-sm ${linkClass}`}>키워드 검색 · 주제별 보기</Link>
        </div>
        <ul className="mt-5 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featuredPosts.map((post) => (
            <PostCard key={post.slug} post={post} heading="h4" />
          ))}
        </ul>
      </div>
    </div>
  </section>
);

export default BlogToolsSection;

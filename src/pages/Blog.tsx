import React from 'react';
import PostCard from '../components/blog/PostCard';
import { linkClass } from '../components/blog/styles';
import { site } from '../config/site';
import { posts } from '../data/posts';

const Blog: React.FC = () => (
  <div className="bg-slate-50 py-12 sm:py-16">
    <div className="container mx-auto max-w-6xl break-keep px-4">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm font-bold tracking-wide text-blue-700">BLOG</p>
          <h1 className="mt-3 text-3xl font-bold leading-tight text-slate-900 sm:text-4xl">건축 허가와 규모 안내</h1>
        </div>
        <a href={site.blogUrl} target="_blank" rel="noopener noreferrer" className={linkClass}>네이버 블로그 (새 창)</a>
      </div>
      <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {posts.map((post) => <PostCard key={post.slug} post={post} heading="h2" />)}
      </ul>
    </div>
  </div>
);

export default Blog;

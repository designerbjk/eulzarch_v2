import React from 'react';
import PostCard from '../components/blog/PostCard';
import { linkClass } from '../components/styles';
import { site } from '../config/site';
import { posts } from '../data/posts';

const Blog: React.FC = () => (
  <div className="py-10 md:py-16">
    <div className="shell">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="page-title">건축 허가와 규모 안내</h1>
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

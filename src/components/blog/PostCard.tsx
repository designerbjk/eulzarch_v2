import React from 'react';
import { Link } from 'react-router';
import { postPath, type PostMeta } from '../../data/posts';
import PenaltyRates from './PenaltyRates';
import PostBars from './PostBars';
import { cardLinkClass } from '../styles';

const PostCard: React.FC<{ post: PostMeta; heading: 'h2' | 'h3' | 'h4' }> = ({ post, heading: Heading }) => (
  <li className="relative flex flex-col overflow-hidden border border-line bg-white">
    <div className="relative aspect-[4/3] overflow-hidden bg-mist">
      {post.image ? (
        <img
          src={post.image.src}
          alt=""
          width={post.image.width}
          height={post.image.height}
          loading="lazy"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover"
        />
      ) : (
        <div aria-hidden="true" className="absolute inset-0 flex flex-col justify-center px-6">
          {post.bars ? <PostBars bars={post.bars} /> : <PenaltyRates />}
        </div>
      )}
    </div>
    <div className="flex flex-1 flex-col p-5">
      <p className="text-sm font-semibold text-ink">{post.category}</p>
      <Heading className="mt-2 text-balance text-lg font-semibold leading-7 text-ink">
        <Link to={postPath(post)} className={`${cardLinkClass} after:absolute after:inset-0`}>{post.title}</Link>
      </Heading>
      <time dateTime={post.updatedAt} className="mt-auto pt-3 text-sm text-graphite">{post.updatedAt.replace(/-/g, '.')}</time>
    </div>
  </li>
);

export default PostCard;

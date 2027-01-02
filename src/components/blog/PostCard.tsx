import React from 'react';
import { Link } from 'react-router';
import { postCover, postPath } from '../../data/posts/helpers';
import type { PostMeta } from '../../data/posts/types';
import { cardLinkClass } from '../styles';

interface PostCardProps {
  post: PostMeta;
  heading: 'h2' | 'h3' | 'h4';
  featured?: boolean;
}

const PostCard: React.FC<PostCardProps> = ({ post, heading: Heading, featured = false }) => {
  const image = postCover(post);
  return (
    <li className={`group relative ${featured ? 'col-span-full grid items-center bg-mist sm:grid-cols-2' : ''}`}>
      <div className="aspect-[4/3] w-full overflow-hidden bg-mist">
        <img
          src={image.src}
          alt=""
          width={image.width}
          height={image.height}
          loading={featured ? 'eager' : 'lazy'}
          decoding="async"
          className="h-full w-full object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-[1.025]"
        />
      </div>
      <div className={featured ? 'p-5 md:p-8 xl:p-14' : 'pb-4 pt-4'}>
        <div className="flex flex-wrap items-baseline justify-between gap-x-2 gap-y-1 text-sm">
          <p className="font-semibold text-graphite">{post.category}</p>
          <time dateTime={post.updatedAt} className="tabular-nums text-graphite">{post.updatedAt.replace(/-/g, '.')}</time>
        </div>
        <Heading className={`mt-2 text-balance font-semibold text-ink ${featured ? 'text-2xl leading-snug lg:mt-5 lg:text-4xl lg:leading-tight' : 'text-lg leading-7'}`}>
          <Link to={postPath(post)} className={`${cardLinkClass} after:absolute after:inset-0 focus-visible:outline-none focus-visible:after:outline focus-visible:after:outline-2 focus-visible:after:outline-offset-4`}>{post.cardTitle ?? post.title}</Link>
        </Heading>
        {featured && <p className="mt-5 hidden leading-7 text-graphite lg:block">{post.description}</p>}
      </div>
    </li>
  );
};

export default PostCard;

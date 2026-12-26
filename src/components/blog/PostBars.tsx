import React from 'react';
import type { PostBar } from '../../data/posts/types';

/** 사진이 없는 글의 목록 카드에 넣는 막대그림 */
const PostBars: React.FC<{ bars: PostBar[] }> = ({ bars }) => (
  <dl className="space-y-3">
    {bars.map(({ label, value, percent }) => (
      <div key={label} className="text-sm">
        <div className="flex justify-between gap-3 font-semibold text-ink">
          <dt>{label}</dt>
          <dd className="whitespace-nowrap">{value}</dd>
        </div>
        <span aria-hidden="true" className="mt-1 block h-5 bg-line">
          <span className="block h-full bg-ink" style={{ width: `${percent}%` }} />
        </span>
      </div>
    ))}
  </dl>
);

export default PostBars;

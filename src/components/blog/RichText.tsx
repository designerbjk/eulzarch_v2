import React from 'react';
import { Link } from 'react-router';
import { linkClass } from '../styles';

const LINK_PATTERN = /\[([^\]]+)\]\(([^)]+)\)/g;
const UNIT_PATTERN = /([\d,.]+(?:㎡|%)[가-힣]*)/;

/** 줄이 바뀔 때 "30"과 "㎡"가 갈라지지 않게 묶는다. */
const keepUnits = (text: string): React.ReactNode[] =>
  text.split(UNIT_PATTERN).map((part, index) =>
    index % 2 === 1 ? <span key={index} className="whitespace-nowrap">{part}</span> : part,
  );

/** [글자](/경로)와 [글자](#같은 글 안 위치) 형식의 링크만 바꾸고 나머지는 글자 그대로 둔다. */
const RichText: React.FC<{ text: string }> = ({ text }) => {
  const parts: React.ReactNode[] = [];
  let position = 0;
  const addText = (end?: number) => {
    parts.push(<React.Fragment key={`text-${position}`}>{keepUnits(text.slice(position, end))}</React.Fragment>);
  };

  for (const match of text.matchAll(LINK_PATTERN)) {
    const [whole, label, href] = match;
    addText(match.index);
    parts.push(
      href.startsWith('/') ? (
        <Link key={match.index} to={href} className={linkClass}>{label}</Link>
      ) : href.startsWith('#') ? (
        <a key={match.index} href={href} className={linkClass}>{label}</a>
      ) : (
        <a key={match.index} href={href} target="_blank" rel="noopener noreferrer" className={linkClass}>{label} (새 창)</a>
      ),
    );
    position = match.index + whole.length;
  }
  addText();
  return <>{parts}</>;
};

export default RichText;

import React from 'react';
import type { CaseStudy, CaseVerdict } from '../../data/posts/types';
import { linkClass } from '../styles';
import CaseDrawing from './CaseDrawing';
import RichText from './RichText';

const verdicts: Record<CaseVerdict, { label: string; className: string }> = {
  yes: { label: '신고 가능', className: 'border-ink bg-ink text-white' },
  check: { label: '조건 확인', className: 'border-ink bg-white text-ink' },
  no: { label: '신고 불가', className: 'border-line bg-line text-ink' },
};

const Verdict: React.FC<{ verdict: CaseVerdict }> = ({ verdict }) => (
  <span className={`inline-block shrink-0 whitespace-nowrap border px-2 py-0.5 text-sm font-semibold ${verdicts[verdict].className}`}>
    {verdicts[verdict].label}
  </span>
);

const fitLabel = (fits: boolean | undefined) => (fits === undefined ? '확인 필요' : fits ? '맞음' : '안 맞음');

/** 글 위쪽 목록. 누르면 해당 사례로 간다. */
export const CaseIndex: React.FC<{ cases: CaseStudy[] }> = ({ cases }) => (
  <ol className="mt-5 border-t border-line">
    {cases.map(({ id, title, verdict }) => (
      <li key={id} className="flex items-center justify-between gap-4 border-b border-line py-3 leading-7 text-ink">
        <a href={`#${id}`} className={linkClass}>{title}</a>
        <Verdict verdict={verdict} />
      </li>
    ))}
  </ol>
);

export const CaseBlock: React.FC<{ item: CaseStudy }> = ({ item }) => (
  <section id={item.id} aria-labelledby={`${item.id}-title`} className="mt-6 scroll-mt-24 border border-line p-4 sm:p-6">
    <Verdict verdict={item.verdict} />
    <h3 id={`${item.id}-title`} className="mt-3 text-xl font-semibold leading-8 text-ink">{item.title}</h3>
    <p className="mt-2 leading-8 text-ink"><RichText text={item.situation} /></p>

    <div className="mt-5 grid gap-6 sm:grid-cols-2 sm:items-center">
      <CaseDrawing drawing={item.drawing} alt={item.drawingAlt} />
      <dl className="divide-y divide-line border-y border-line">
        {item.sums.map(({ label, value, rule, fits }) => (
          <div key={label} className="py-3">
            <dt className="text-sm font-semibold text-graphite">{label}</dt>
            <dd className="mt-1 font-semibold leading-7 text-ink">{value}</dd>
            <dd className="text-sm leading-6 text-ink">{rule} · {fitLabel(fits)}</dd>
          </div>
        ))}
      </dl>
    </div>

    <p className="mt-5 leading-8 text-ink"><RichText text={item.reason} /></p>
    <h4 className="mt-4 font-semibold text-ink">{item.nextTitle}</h4>
    <ul className="mt-2 list-disc space-y-2 pl-5 leading-7 text-ink">
      {item.next.map((text) => <li key={text}><RichText text={text} /></li>)}
    </ul>
  </section>
);

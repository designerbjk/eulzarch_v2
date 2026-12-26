import React from 'react';

// 건축법 시행령 제115조의3제1항
const rates: Array<[string, number]> = [
  ['무허가 건축', 100],
  ['용적률 초과', 90],
  ['건폐율 초과', 80],
  ['무신고 건축', 70],
];

/** 위반별 비율 막대그림. 본문과 목록 카드에서 함께 쓴다. */
const PenaltyRates: React.FC<{ className?: string }> = ({ className = '' }) => (
  <dl className={`space-y-3 ${className}`}>
    {rates.map(([name, percent]) => (
      <div key={name} className="grid grid-cols-[6rem_1fr_3rem] items-center gap-3 text-sm">
        <dt className="font-semibold text-slate-800">{name}</dt>
        <dd className="contents">
          <span aria-hidden="true" className="h-5 rounded-sm bg-slate-200">
            <span className="block h-full rounded-sm bg-blue-800" style={{ width: `${percent}%` }} />
          </span>
          <span className="text-right font-bold text-slate-900">{percent}%</span>
        </dd>
      </div>
    ))}
  </dl>
);

export default PenaltyRates;

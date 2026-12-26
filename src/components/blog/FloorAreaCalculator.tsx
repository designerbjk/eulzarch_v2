import React, { useState } from 'react';
import { fieldClass, toolClass } from './styles';

interface Zone {
  name: string;
  coverage: number;
  ratio: number;
  /** 서울 도시계획 조례 제51조제2항제9호. 2028-05-18 신청분까지. */
  relaxedRatio?: number;
}

// 서울특별시 도시계획 조례 제44조, 제48조 (시행 2026-07-13)
const seoulZones: Zone[] = [
  { name: '제1종전용주거지역', coverage: 50, ratio: 100 },
  { name: '제2종전용주거지역', coverage: 40, ratio: 120 },
  { name: '제1종일반주거지역', coverage: 60, ratio: 150 },
  { name: '제2종일반주거지역', coverage: 60, ratio: 200, relaxedRatio: 250 },
  { name: '제3종일반주거지역', coverage: 50, ratio: 250, relaxedRatio: 300 },
  { name: '준주거지역', coverage: 60, ratio: 400 },
  { name: '근린상업지역(서울도심 외)', coverage: 60, ratio: 600 },
  { name: '일반상업지역(서울도심 외)', coverage: 60, ratio: 800 },
  { name: '준공업지역', coverage: 60, ratio: 400 },
  { name: '자연녹지지역', coverage: 20, ratio: 50 },
];

const CUSTOM = 'custom';
const SQUARE_METRES_PER_PYEONG = 3.305785;

const formatArea = (value: number) => value.toLocaleString('ko-KR', { maximumFractionDigits: 1 });
const toPyeong = (value: number) =>
  (value / SQUARE_METRES_PER_PYEONG).toLocaleString('ko-KR', { maximumFractionDigits: 1 });

/** 비었거나 0 이하이면 undefined */
const parsePositive = (text: string): number | undefined => {
  const value = Number(text.replace(/,/g, ''));
  return text.trim() !== '' && Number.isFinite(value) && value > 0 ? value : undefined;
};

const Result: React.FC<{ label: string; area: number | undefined }> = ({ label, area }) => (
  <div className="rounded-md bg-slate-100 p-4">
    <dt className="text-sm font-semibold text-slate-700">{label}</dt>
    <dd className="mt-1 text-2xl font-bold text-slate-900">
      {area === undefined ? '-' : `${formatArea(area)}㎡`}
      {area !== undefined && <span className="ml-2 text-base font-medium text-slate-600">{toPyeong(area)}평</span>}
    </dd>
  </div>
);

const FloorAreaCalculator: React.FC = () => {
  const [siteText, setSiteText] = useState('200');
  const [zoneName, setZoneName] = useState('제2종일반주거지역');
  const [coverageText, setCoverageText] = useState('40');
  const [ratioText, setRatioText] = useState('100');

  const zone = seoulZones.find((item) => item.name === zoneName);
  const site = parsePositive(siteText);
  const coverage = zone ? zone.coverage : parsePositive(coverageText);
  const ratio = zone ? zone.ratio : parsePositive(ratioText);
  const areaFor = (percent: number | undefined) =>
    site === undefined || percent === undefined ? undefined : (site * percent) / 100;

  return (
    <div className={toolClass}>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block text-sm font-semibold text-slate-800">
          대지면적(㎡)
          <input
            type="text"
            inputMode="decimal"
            value={siteText}
            onChange={(event) => setSiteText(event.target.value)}
            className={fieldClass}
          />
        </label>
        <label className="block text-sm font-semibold text-slate-800">
          용도지역
          <select value={zoneName} onChange={(event) => setZoneName(event.target.value)} className={fieldClass}>
            <optgroup label="서울">
              {seoulZones.map((item) => (
                <option key={item.name} value={item.name}>{item.name}</option>
              ))}
            </optgroup>
            <option value={CUSTOM}>다른 지역(직접 입력)</option>
          </select>
        </label>
        {!zone && (
          <>
            <label className="block text-sm font-semibold text-slate-800">
              건폐율(%)
              <input type="text" inputMode="decimal" value={coverageText} onChange={(event) => setCoverageText(event.target.value)} className={fieldClass} />
            </label>
            <label className="block text-sm font-semibold text-slate-800">
              용적률(%)
              <input type="text" inputMode="decimal" value={ratioText} onChange={(event) => setRatioText(event.target.value)} className={fieldClass} />
            </label>
          </>
        )}
      </div>
      <dl aria-live="polite" className="mt-5 grid gap-3 sm:grid-cols-2">
        <Result label={`건축면적 한도 (건폐율 ${coverage ?? '-'}%)`} area={areaFor(coverage)} />
        <Result label={`지상 연면적 한도 (용적률 ${ratio ?? '-'}%)`} area={areaFor(ratio)} />
        {zone?.relaxedRatio && (
          <Result label={`한시 완화 적용 시 (용적률 ${zone.relaxedRatio}%)`} area={areaFor(zone.relaxedRatio)} />
        )}
      </dl>
    </div>
  );
};

export default FloorAreaCalculator;

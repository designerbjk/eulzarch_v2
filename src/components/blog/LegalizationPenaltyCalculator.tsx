import React, { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router';
import type { LegalizationRegion } from '../../data/legalizationRegions';
import { fieldClass, linkClass, toolClass } from '../styles';

interface ViolationOption {
  id: string;
  label: string;
  /** 시가표준액 × 면적에 곱하는 최종 비율 (예: 무허가 증축 50% × 100% = 0.50, 용도변경 10% = 0.10) */
  rate: number;
  formulaLabel: string;
  basis: string;
  /** 법 제80조 제1항 단서(주거용 60㎡ 이하 1/2 부과) 적용 여부 안내 */
  isAreaMajorViolation: boolean;
  areaNote?: string;
}

interface AdjustmentOption {
  id: string;
  label: string;
  factor: number;
  note: string;
}

interface RepeatModeOption {
  id: string;
  label: string;
  perYear: 1 | 2;
  /** 2027년 2월 12일 이후 시정명령 건(입법예고안 연차별 +10%/+20%/+50% 가중) 적용 여부 */
  apply2027Surcharge: boolean;
}

// 근거: 건축법 제80조 제1항, 시행령 제115조의2·제115조의3·별표 15 (2027-01-01 기준)
const violationOptions: ViolationOption[] = [
  {
    id: 'no-permit',
    label: '무허가 증축·신축 (시가표준액 50% × 100%)',
    rate: 0.5,
    formulaLabel: '시가표준액 × 50% × 100%',
    basis: '건축법 제80조 제1항 제1호 · 시행령 제115조의3 제1항',
    isAreaMajorViolation: true,
  },
  {
    id: 'far-over',
    label: '용적률 초과 (시가표준액 50% × 90%)',
    rate: 0.45,
    formulaLabel: '시가표준액 × 50% × 90%',
    basis: '건축법 제80조 제1항 제1호 · 시행령 제115조의3 제1항',
    isAreaMajorViolation: true,
  },
  {
    id: 'bcr-over',
    label: '건폐율 초과 (시가표준액 50% × 80%)',
    rate: 0.4,
    formulaLabel: '시가표준액 × 50% × 80%',
    basis: '건축법 제80조 제1항 제1호 · 시행령 제115조의3 제1항',
    isAreaMajorViolation: true,
  },
  {
    id: 'no-report',
    label: '무신고 증축·건축 (시가표준액 50% × 70%)',
    rate: 0.35,
    formulaLabel: '시가표준액 × 50% × 70%',
    basis: '건축법 제80조 제1항 제1호 · 시행령 제115조의3 제1항',
    isAreaMajorViolation: true,
  },
  {
    id: 'use-change',
    label: '무단 용도변경 · 근생빌라 (위반 부분 시가표준액 × 10%)',
    rate: 0.1,
    formulaLabel: '위반 부분 시가표준액 × 10%',
    basis: '건축법 제80조 제1항 제2호 · 시행령 별표 15 제1의2호',
    isAreaMajorViolation: false,
    areaNote: '근생빌라는 주거로 쓰는 호실 전체 면적을 입력합니다.',
  },
  {
    id: 'major-repair',
    label: '무허가 대수선 · 방쪼개기(경계벽 증설) (시가표준액 × 10%)',
    rate: 0.1,
    formulaLabel: '시가표준액 × 10%',
    basis: '건축법 제80조 제1항 제2호 · 시행령 별표 15 제1호',
    isAreaMajorViolation: false,
    areaNote: '별표 15 제1호 대수선 위반은 지자체 산정에 따라 위반 세대·층 또는 건물 전체 면적이 적용될 수 있으므로 고지서 면적을 확인하십시오.',
  },
  {
    id: 'sunlight-fire',
    label: '일조·높이 제한 · 방화구획·피난 위반 (시가표준액 × 10%)',
    rate: 0.1,
    formulaLabel: '시가표준액 × 10%',
    basis: '건축법 제80조 제1항 제2호 · 시행령 별표 15',
    isAreaMajorViolation: false,
  },
  {
    id: 'pre-approval-use',
    label: '사용승인 전 무단 사용 (시가표준액 × 2%)',
    rate: 0.02,
    formulaLabel: '시가표준액 × 2%',
    basis: '건축법 제80조 제1항 제2호 · 시행령 별표 15',
    isAreaMajorViolation: false,
  },
];

const standardPricePresets: Array<{ label: string; value: string }> = [
  { label: '40만 (구옥·조적)', value: '400000' },
  { label: '60만 (일반 빌라·다가구)', value: '600000' },
  { label: '90만 (신축급 RC)', value: '900000' },
  { label: '120만 (도심 상가·신축)', value: '1200000' },
];

const paidCountOptions = [
  { value: 0, label: '0회 (부과 이력 없음 · 미단속)' },
  { value: 1, label: '1회 납부 완료' },
  { value: 2, label: '2회 납부 완료' },
  { value: 3, label: '3회 납부 완료' },
  { value: 4, label: '4회 납부 완료' },
  { value: 5, label: '5회 이상 부과·완납 (추가 위반 없음)' },
];

// 근거: 건축법 제80조 제1항 단서·제2항, 시행령 제115조의3·제115조의4, 서울특별시 건축 조례 제45조
const adjustmentOptions: AdjustmentOption[] = [
  {
    id: 'none',
    label: '감경 · 가중 없음 (100%)',
    factor: 1,
    note: '기본 법정 산정식을 그대로 적용합니다.',
  },
  {
    id: 'small-house-half',
    label: '주거용 연면적(세대) 60㎡ 이하 1/2 부과 (50%)',
    factor: 0.5,
    note: '건축법 제80조 제1항 단서 및 지자체 조례(서울 조례 제45조) 기준. 영리·상습 가중 시 배제될 수 있습니다.',
  },
  {
    id: 'mitigation-75',
    label: '소유권 변경 · 임차인 사유 · 비집합 30㎡ 이하 75% 감경 (25%)',
    factor: 0.25,
    note: '시행령 제115조의4 제1항(집합건물은 5㎡ 이하). 서울은 최초 시정명령 후 3년 이내 시정 조건이 있습니다.',
  },
  {
    id: 'half-plus-50',
    label: '주거용 60㎡ 이하 1/2 부과 + 감경 사유 중복 시 추가 50% 감경 (25%)',
    factor: 0.25,
    note: '시행령 제115조의4 제2항에 따라 1/2 부과 대상에 감경 사유가 겹치면 1/2 금액에서 다시 50%를 감경합니다.',
  },
  {
    id: 'commercial-50',
    label: '영리 목적 · 상습 위반 가중 (+50% → 150%)',
    factor: 1.5,
    note: '임대 등 영리 목적 50㎡ 초과, 5세대 이상 증가, 3년 내 2회 이상 위반. 2027.2.12부터 50~100% 하한이 적용됩니다.',
  },
  {
    id: 'commercial-100',
    label: '영리 목적 · 상습 위반 최대 가중 (+100% → 200%)',
    factor: 2,
    note: '건축법 제80조 제2항 상한(100% 가중). 가중 대상은 시행령 제115조의4 감경이 적용되지 않습니다.',
  },
];

const repeatModeOptions: RepeatModeOption[] = [
  {
    id: 'legacy-1',
    label: '2027.2.12 이전 시정명령 · 연 1회 부과 (종전 규정)',
    perYear: 1,
    apply2027Surcharge: false,
  },
  {
    id: 'legacy-2',
    label: '2027.2.12 이전 시정명령 · 연 2회 부과 (종전 규정)',
    perYear: 2,
    apply2027Surcharge: false,
  },
  {
    id: 'new2027-1',
    label: '2027.2.12 이후 신규 시정명령 · 연 1회 (입법예고안 연차별 가중)',
    perYear: 1,
    apply2027Surcharge: true,
  },
  {
    id: 'new2027-2',
    label: '2027.2.12 이후 신규 시정명령 · 연 2회 (입법예고안 연차별 가중)',
    perYear: 2,
    apply2027Surcharge: true,
  },
];

const parsePositive = (text: string): number | undefined => {
  const value = Number(text.replace(/,/g, ''));
  return text.trim() !== '' && Number.isFinite(value) && value > 0 ? value : undefined;
};

const formatWon = (value: number) => `${Math.round(value).toLocaleString('ko-KR')}원`;

const formatManWon = (value: number) => {
  const rounded = Math.round(value);
  if (rounded === 0) return '0원';
  const man = rounded / 10_000;
  if (man >= 10_000) {
    return `${(man / 10_000).toLocaleString('ko-KR', { maximumFractionDigits: 2 })}억 원`;
  }
  return `${man.toLocaleString('ko-KR', { maximumFractionDigits: 1 })}만 원`;
};

/**
 * 유지 기간(년) 동안 향후 누적되는 예상 이행강제금 합계.
 * 2027년 2월 12일 개정법 시행령 입법예고안(2026-11-27) 기준:
 * - 1년 차(최초 부과 해): 가중 없음 (1.0배)
 * - 2년 차(다음 해): +10% (1.1배)
 * - 3년 차: +20% (1.2배)
 * - 4년 차 이후(3년 차 이후): +50% (1.5배)
 */
const calcCumulativePenalty = (singleAmount: number, years: number, mode: RepeatModeOption): number => {
  let total = 0;
  for (let year = 1; year <= years; year += 1) {
    let yearMultiplier = 1;
    if (mode.apply2027Surcharge) {
      if (year === 2) yearMultiplier = 1.1;
      else if (year === 3) yearMultiplier = 1.2;
      else if (year >= 4) yearMultiplier = 1.5;
    }
    total += singleAmount * mode.perYear * yearMultiplier;
  }
  return total;
};

const LegalizationPenaltyCalculator: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const regionSlug = searchParams.get('region') ?? undefined;
  const [presetRegion, setPresetRegion] = useState<LegalizationRegion | undefined>(undefined);

  const [unitPriceText, setUnitPriceText] = useState('600000');
  const [areaText, setAreaText] = useState('20');
  const [violationId, setViolationId] = useState('no-permit');
  const [paidCount, setPaidCount] = useState(0);
  const [adjustmentId, setAdjustmentId] = useState('none');
  const [repeatModeId, setRepeatModeId] = useState('new2027-1');

  useEffect(() => {
    if (!regionSlug) return;
    let cancelled = false;
    void import('../../data/legalizationRegions').then(({ findRegion }) => {
      if (cancelled) return;
      const found = findRegion(regionSlug);
      setPresetRegion(found);
      if (found?.localReference) {
        setUnitPriceText(String(found.localReference.defaultUnitPrice));
        setAreaText(String(found.localReference.defaultAreaSqm));
        setViolationId(found.localReference.defaultViolationId);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [regionSlug]);

  const activePresetRegion =
    regionSlug && presetRegion?.slug === regionSlug ? presetRegion : undefined;

  const clearRegionPreset = () => {
    const next = new URLSearchParams(searchParams);
    next.delete('region');
    setSearchParams(next, { replace: true });
    setPresetRegion(undefined);
    setUnitPriceText('600000');
    setAreaText('20');
    setViolationId('no-permit');
  };

  const violation = violationOptions.find((item) => item.id === violationId) ?? violationOptions[0];
  const adjustment = adjustmentOptions.find((item) => item.id === adjustmentId) ?? adjustmentOptions[0];
  const repeatMode = repeatModeOptions.find((item) => item.id === repeatModeId) ?? repeatModeOptions[2];

  const unitPrice = parsePositive(unitPriceText);
  const area = parsePositive(areaText);

  const baseSingle =
    unitPrice !== undefined && area !== undefined ? unitPrice * area * violation.rate : undefined;
  const singlePenalty = baseSingle !== undefined ? baseSingle * adjustment.factor : undefined;

  const remainingForFine = Math.max(0, 5 - paidCount);
  const legalizationFine =
    singlePenalty !== undefined ? singlePenalty * remainingForFine : undefined;

  const keep1Yr = singlePenalty !== undefined ? calcCumulativePenalty(singlePenalty, 1, repeatMode) : undefined;
  const keep3Yr = singlePenalty !== undefined ? calcCumulativePenalty(singlePenalty, 3, repeatMode) : undefined;
  const keep5Yr = singlePenalty !== undefined ? calcCumulativePenalty(singlePenalty, 5, repeatMode) : undefined;
  const keep10Yr = singlePenalty !== undefined ? calcCumulativePenalty(singlePenalty, 10, repeatMode) : undefined;

  const fiveYearDiff =
    keep5Yr !== undefined && legalizationFine !== undefined ? keep5Yr - legalizationFine : undefined;

  return (
    <div id="legalization-penalty-calculator" className={`scroll-mt-24 ${toolClass}`}>
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h3 className="text-base font-semibold text-ink">위반건축물 이행강제금 · 양성화 과태료 계산기</h3>
        <span className="text-xs text-graphite">건축법 제80조 · 시행령 별표 15 · 특정건축물법 제9조 기준</span>
      </div>
      <p className="mt-1.5 text-sm leading-6 text-graphite">
        건물 시가표준액, 위반 면적, 위반 유형과 현 소유자의 기존 납부 횟수를 입력하면 1회 이행강제금, 특별법 양성화 과태료(5회분 차액), 향후 유지 시 누적 부담을 한눈에 비교합니다.
      </p>

      {activePresetRegion && (
        <div className="mt-4 border-l-4 border-ink bg-mist p-4 text-sm leading-6 text-ink">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="font-semibold">
              {activePresetRegion.fullName} 기준 프리셋 적용됨 ({activePresetRegion.officeName} {activePresetRegion.department}
              {activePresetRegion.officePhone ? `, ${activePresetRegion.officePhone}` : ''})
            </p>
            <button
              type="button"
              onClick={clearRegionPreset}
              className="border border-line bg-white px-2.5 py-1 text-xs font-medium text-graphite transition hover:border-ink hover:text-ink"
            >
              기본값으로 초기화
            </button>
          </div>
          {activePresetRegion.verifiedOrdinance ? (
            <p className="mt-1.5 text-xs leading-5 text-ink">
              <strong>관할 조례 특례:</strong> {activePresetRegion.verifiedOrdinance.title} — {activePresetRegion.verifiedOrdinance.summary}
            </p>
          ) : activePresetRegion.localReference ? (
            <p className="mt-1.5 text-xs leading-5 text-graphite">
              <strong>관할 참고:</strong> {activePresetRegion.localReference.parkingNote}
            </p>
          ) : null}
          <p className="mt-2 text-xs text-graphite">
            아래 입력값(시가표준액·면적·위반유형)은 {activePresetRegion.name} 주요 상담 유형에 맞춘 참고 기본값이며, 실제 고지서 수치로 자유롭게 수정할 수 있습니다.{' '}
            <Link to={`/legalization/${activePresetRegion.slug}`} className={linkClass}>
              {activePresetRegion.name} 양성화 안내로 돌아가기
            </Link>
          </p>
        </div>
      )}

      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <div className="block text-sm font-semibold text-ink">
          <label htmlFor="penalty-unit-price" className="block">
            건물 시가표준액 (㎡당, 원)
          </label>
          <input
            id="penalty-unit-price"
            type="text"
            inputMode="numeric"
            value={unitPriceText}
            onChange={(e) => setUnitPriceText(e.target.value)}
            className={fieldClass}
          />
          <div className="mt-2 flex flex-wrap gap-1.5">
            {standardPricePresets.map((preset) => (
              <button
                key={preset.value}
                type="button"
                onClick={() => setUnitPriceText(preset.value)}
                className={`border px-2 py-1 text-xs font-medium transition ${
                  unitPriceText.replace(/,/g, '') === preset.value
                    ? 'border-ink bg-ink text-white'
                    : 'border-line bg-white text-graphite hover:border-ink hover:text-ink'
                }`}
              >
                {preset.label}
              </button>
            ))}
          </div>
        </div>

        <label className="block text-sm font-semibold text-ink">
          위반 면적 (㎡)
          <input
            type="text"
            inputMode="decimal"
            value={areaText}
            onChange={(e) => setAreaText(e.target.value)}
            className={fieldClass}
          />
          <span className="mt-1.5 block text-xs font-normal leading-5 text-graphite">
            {violation.areaNote ?? '허가·신고 없이 늘리거나 기준을 초과한 면적(㎡)을 입력합니다.'}
          </span>
        </label>

        <label className="block text-sm font-semibold text-ink sm:col-span-2">
          위반 유형 (건축법 제80조 · 시행령 별표 15)
          <select value={violationId} onChange={(e) => setViolationId(e.target.value)} className={fieldClass}>
            {violationOptions.map((option) => (
              <option key={option.id} value={option.id}>
                {option.label}
              </option>
            ))}
          </select>
          <span className="mt-1.5 block text-xs font-normal text-graphite">근거: {violation.basis}</span>
        </label>

        <label className="block text-sm font-semibold text-ink">
          현 소유자 기존 이행강제금 납부 횟수
          <select
            value={paidCount}
            onChange={(e) => setPaidCount(Number(e.target.value))}
            className={fieldClass}
          >
            {paidCountOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </label>

        <label className="block text-sm font-semibold text-ink">
          감경 · 가중 적용 여부
          <select value={adjustmentId} onChange={(e) => setAdjustmentId(e.target.value)} className={fieldClass}>
            {adjustmentOptions.map((option) => (
              <option key={option.id} value={option.id}>
                {option.label}
              </option>
            ))}
          </select>
          <span className="mt-1.5 block text-xs font-normal leading-5 text-graphite">{adjustment.note}</span>
        </label>

        <label className="block text-sm font-semibold text-ink sm:col-span-2">
          미정리 유지 시 비교 기준 (2027년 2월 12일 개정 반영)
          <select value={repeatModeId} onChange={(e) => setRepeatModeId(e.target.value)} className={fieldClass}>
            {repeatModeOptions.map((option) => (
              <option key={option.id} value={option.id}>
                {option.label}
              </option>
            ))}
          </select>
        </label>
      </div>

      <dl aria-live="polite" className="mt-5 grid gap-3 sm:grid-cols-3">
        <div className="bg-mist p-4">
          <dt className="text-xs font-semibold text-graphite">1회 예상 이행강제금</dt>
          <dd className="mt-1 text-xl font-semibold text-ink">
            {singlePenalty === undefined ? '-' : formatWon(singlePenalty)}
          </dd>
          <p className="mt-1 text-xs leading-5 text-graphite">
            {singlePenalty === undefined
              ? '시가표준액과 면적을 입력하세요.'
              : `${violation.formulaLabel}${adjustment.factor !== 1 ? ` × ${Math.round(adjustment.factor * 100)}%` : ''}`}
          </p>
        </div>

        <div className="border border-ink bg-white p-4">
          <dt className="text-xs font-semibold text-graphite">특별법 양성화 예상 과태료</dt>
          <dd className="mt-1 text-xl font-semibold text-ink">
            {legalizationFine === undefined ? '-' : formatWon(legalizationFine)}
          </dd>
          <p className="mt-1 text-xs leading-5 text-graphite">
            {paidCount >= 5
              ? '현 소유자 5회 이상 완납 시 추가 과태료 없음 (추가 위반 없을 때)'
              : `5회분 − 기납부 ${paidCount}회분 = 잔여 ${remainingForFine}회분 (1회 종료)`}
          </p>
        </div>

        <div className="bg-mist p-4">
          <dt className="text-xs font-semibold text-graphite">향후 5년 유지 시 누적 이행강제금</dt>
          <dd className="mt-1 text-xl font-semibold text-ink">
            {keep5Yr === undefined ? '-' : formatWon(keep5Yr)}
          </dd>
          <p className="mt-1 text-xs leading-5 text-graphite">
            {fiveYearDiff === undefined
              ? '-'
              : fiveYearDiff > 0
                ? `양성화 과태료보다 5년간 약 ${formatManWon(fiveYearDiff)} 더 부담`
                : fiveYearDiff < 0
                  ? `5년 누적액이 양성화 과태료보다 약 ${formatManWon(Math.abs(fiveYearDiff))} 적음`
                  : '5년 누적액과 양성화 과태료가 동일'}
          </p>
        </div>
      </dl>

      {singlePenalty !== undefined && keep1Yr !== undefined && keep3Yr !== undefined && keep5Yr !== undefined && keep10Yr !== undefined && legalizationFine !== undefined && (
        <div className="mt-5 overflow-x-auto" tabIndex={0} role="region" aria-label="유지 기간별 누적 이행강제금과 양성화 과태료 비교">
          <table className="w-full border-collapse text-left text-sm leading-6 text-ink">
            <caption className="visually-hidden">유지 기간별 누적 이행강제금과 특별법 양성화 과태료 비교</caption>
            <thead>
              <tr className="border-b-2 border-graphite text-xs text-graphite">
                <th scope="col" className="py-2 pr-3 font-semibold">유지 기간</th>
                <th scope="col" className="py-2 pr-3 font-semibold">향후 누적 이행강제금</th>
                <th scope="col" className="py-2 pr-3 font-semibold">양성화 과태료(1회 종료)</th>
                <th scope="col" className="py-2 font-semibold">차이 (유지 − 양성화)</th>
              </tr>
            </thead>
            <tbody>
              {[
                { label: '1년 유지', keep: keep1Yr },
                { label: '3년 유지', keep: keep3Yr },
                { label: '5년 유지', keep: keep5Yr },
                { label: '10년 유지', keep: keep10Yr },
              ].map(({ label, keep }) => {
                const diff = keep - legalizationFine;
                return (
                  <tr key={label} className="border-b border-line">
                    <th scope="row" className="py-2.5 pr-3 font-semibold text-ink">{label}</th>
                    <td className="py-2.5 pr-3 tabular-nums">{formatWon(keep)}</td>
                    <td className="py-2.5 pr-3 tabular-nums">{formatWon(legalizationFine)}</td>
                    <td className="py-2.5 tabular-nums font-medium">
                      {diff > 0 ? `+${formatWon(diff)}` : diff < 0 ? `-${formatWon(Math.abs(diff))}` : '0원'}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      <div className="mt-4 border-l-2 border-graphite bg-mist/70 p-3.5 text-xs leading-5 text-ink">
        <p className="font-semibold">2027년 2월 12일 개정 건축법 유의사항 (법률 제21880호)</p>
        <p className="mt-1 text-graphite">
          2027년 2월 12일부터 위반건축물 연 1회 이상 실태조사와 조례 횟수만큼의 이행강제금 반복 부과가 의무화되며, 최초 부과 다음 해부터 연차별 가중(2026-11-27 시행령 입법예고안 기준 2년 차 +10% · 3년 차 +20% · 4년 차부터 +50%, 확정 공포 시 변동 가능)이 적용됩니다. 다만 부칙 제5조에 따라 2027년 2월 12일 전에 이미 시정명령을 받은 위반에는 종전 규정이 적용됩니다.
        </p>
      </div>

      <p className="mt-3 text-xs leading-5 text-graphite">
        안내: 이 계산 결과는 법령 산정식 기준의 개략 시뮬레이션입니다. 전 소유자가 낸 이행강제금은 공제되지 않을 수 있고, 최초 부과 이후 추가 위반이 있으면 5회분 전액이 부과될 수 있습니다. 실제 총비용에는 건축사 설계·현장조사비, 보강 공사비, 근생빌라·방쪼개기 주차장 설치(또는 비용 납부), 미신고 증축분 취득세가 별도로 포함되며, 전세사기피해자 피해주택 면제 및 질서위반행위규제법 제18조 자진납부 감경 여부는 관할 구청 건축과에 확인하십시오.
      </p>
    </div>
  );
};

export default LegalizationPenaltyCalculator;

import React, { useState } from 'react';
import { fieldClass, toolClass } from '../styles';

interface UsageOption {
  id: string;
  label: string;
  /** L/㎡·일 (환경부 고시 원단위). 0이면 오수 미발생/부설주차장 */
  unitLitersPerSqm: number;
  note: string;
}

interface SewerZone {
  id: string;
  label: string;
  districts: string;
  /** 원/㎥ (서울특별시 공고 제2026-481호, 2026.02.26 공고) */
  unitPrice: number;
}

// 환경부 고시「건축물의 용도별 오수발생량 및 정화조 처리대상인원 산정방법」주요 용도 원단위
const usageOptions: UsageOption[] = [
  { id: 'warehouse', label: '창고(오수 미발생) · 부설주차장 (0 L/㎡)', unitLitersPerSqm: 0, note: '오수 미발생 창고·부설주차장은 기존 오수량을 0으로 산정' },
  { id: 'dorm', label: '기숙사 · 다중주택(원룸) (7.5 L/㎡)', unitLitersPerSqm: 7.5, note: '기숙사·다중주택 기준 7.5 L/㎡·일' },
  { id: 'office', label: '사무소 · 소매점 · 학원 · 미용원 (15 L/㎡)', unitLitersPerSqm: 15, note: '일반 사무소·1·2종 근생 소매점·학원·미용원 공통 15 L/㎡·일' },
  { id: 'gym', label: '체력단련장 · 헬스장(샤워실 제외) (15 L/㎡)', unitLitersPerSqm: 15, note: '샤워실 설치 시 해당 면적에 목욕장 기준(46 L/㎡) 별도 가산' },
  { id: 'lodging', label: '숙박시설 · 호스텔 · 고시원 (20 L/㎡)', unitLitersPerSqm: 20, note: '관광숙박시설·일반숙박시설·생활숙박시설·고시원 기준 20 L/㎡·일' },
  { id: 'clinic', label: '의원 · 치과의원 · 한의원 (25 L/㎡)', unitLitersPerSqm: 25, note: '입원시설이 없는 의원급 기준 25 L/㎡·일' },
  { id: 'cafe', label: '휴게음식점 · 카페 · 제과점 (35 L/㎡)', unitLitersPerSqm: 35, note: '카페·제과점·휴게음식점 기준 35 L/㎡·일 (옥외영업장 포함 검토)' },
  { id: 'restaurant', label: '일반음식점 (60 L/㎡)', unitLitersPerSqm: 60, note: '한식·양식·주점 등 일반음식점 기준 60 L/㎡·일' },
];

// 서울특별시 공고 제2026-481호 (2026-02-26 공고) 처리구역별 단위단가
const sewerZones: SewerZone[] = [
  { id: 'tancheon', label: '서울 탄천 처리구역 (1,325,000원/㎥)', districts: '송파·강동, 강남·서초 일부', unitPrice: 1_325_000 },
  { id: 'seonam', label: '서울 서남 처리구역 (1,143,000원/㎥)', districts: '강서·양천·구로·영등포·동작·관악·금천, 강남·서초 일부', unitPrice: 1_143_000 },
  { id: 'jungnang', label: '서울 중랑 처리구역 (1,044,000원/㎥)', districts: '광진·성동·동대문·중랑·성북·강북·도봉·노원, 종로·중구 일부', unitPrice: 1_044_000 },
  { id: 'nanji', label: '서울 난지 처리구역 (938,000원/㎥)', districts: '마포·용산·은평·서대문, 종로·중구·성동 일부', unitPrice: 938_000 },
  { id: 'custom', label: '다른 지역 (지자체 톤당 단가 직접 입력)', districts: '관할 시·군·구 하수도 사용 조례 공고 단가 입력', unitPrice: 1_200_000 },
];

const THRESHOLD_TONS = 10;

const parsePositive = (text: string): number | undefined => {
  const value = Number(text.replace(/,/g, ''));
  return text.trim() !== '' && Number.isFinite(value) && value > 0 ? value : undefined;
};

const formatNumber = (value: number, maxFraction = 2) =>
  value.toLocaleString('ko-KR', { maximumFractionDigits: maxFraction });

const formatWon = (value: number) => `${Math.round(value).toLocaleString('ko-KR')}원`;

const SewerageFeeCalculator: React.FC = () => {
  const [beforeId, setBeforeId] = useState('office');
  const [afterId, setAfterId] = useState('restaurant');
  const [areaText, setAreaText] = useState('250');
  const [zoneId, setZoneId] = useState('tancheon');
  const [customPriceText, setCustomPriceText] = useState('1200000');

  const beforeUsage = usageOptions.find((u) => u.id === beforeId) ?? usageOptions[2];
  const afterUsage = usageOptions.find((u) => u.id === afterId) ?? usageOptions[7];
  const zone = sewerZones.find((z) => z.id === zoneId) ?? sewerZones[0];

  const area = parsePositive(areaText);
  const unitPrice = zone.id === 'custom' ? parsePositive(customPriceText) : zone.unitPrice;

  const beforeTons = area !== undefined ? (area * beforeUsage.unitLitersPerSqm) / 1000 : undefined;
  const afterTons = area !== undefined ? (area * afterUsage.unitLitersPerSqm) / 1000 : undefined;
  const diffTons = beforeTons !== undefined && afterTons !== undefined ? afterTons - beforeTons : undefined;
  const isTaxable = diffTons !== undefined && diffTons >= THRESHOLD_TONS;
  const estimatedFee = isTaxable && unitPrice !== undefined && diffTons !== undefined ? diffTons * unitPrice : 0;

  const unitDiff = afterUsage.unitLitersPerSqm - beforeUsage.unitLitersPerSqm;
  const maxExemptArea = unitDiff > 0 ? (THRESHOLD_TONS * 1000) / unitDiff : undefined;

  return (
    <div id="sewerage-fee-calculator" className={`scroll-mt-24 ${toolClass}`}>
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h3 className="text-base font-semibold text-ink">서울 하수도 원인자부담금 계산기</h3>
        <span className="text-xs text-graphite">환경부 고시 · 서울 공고 제2026-481호 기준</span>
      </div>
      <p className="mt-1.5 text-sm leading-6 text-graphite">
        용도변경 전·후 업종과 변경 면적을 입력하면 1일 오수발생량 증가량(10㎥ 부과 기준)과 예상 원인자부담금을 바로 계산합니다.
      </p>

      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <label className="block text-sm font-semibold text-ink">
          변경 전 용도
          <select value={beforeId} onChange={(e) => setBeforeId(e.target.value)} className={fieldClass}>
            {usageOptions.map((u) => (
              <option key={u.id} value={u.id}>{u.label}</option>
            ))}
          </select>
        </label>

        <label className="block text-sm font-semibold text-ink">
          변경 후 용도
          <select value={afterId} onChange={(e) => setAfterId(e.target.value)} className={fieldClass}>
            {usageOptions.map((u) => (
              <option key={u.id} value={u.id}>{u.label}</option>
            ))}
          </select>
        </label>

        <label className="block text-sm font-semibold text-ink">
          용도변경 바닥면적 (㎡)
          <input
            type="text"
            inputMode="decimal"
            value={areaText}
            onChange={(e) => setAreaText(e.target.value)}
            className={fieldClass}
          />
        </label>

        <label className="block text-sm font-semibold text-ink">
          하수처리구역 (톤당 단위단가)
          <select value={zoneId} onChange={(e) => setZoneId(e.target.value)} className={fieldClass}>
            {sewerZones.map((z) => (
              <option key={z.id} value={z.id}>{z.label}</option>
            ))}
          </select>
        </label>

        {zone.id === 'custom' && (
          <label className="block text-sm font-semibold text-ink sm:col-span-2">
            관할 지자체 톤당 단가 (원/㎥)
            <input
              type="text"
              inputMode="numeric"
              value={customPriceText}
              onChange={(e) => setCustomPriceText(e.target.value)}
              className={fieldClass}
            />
          </label>
        )}
      </div>

      <dl aria-live="polite" className="mt-5 grid gap-3 sm:grid-cols-3">
        <div className="bg-mist p-4">
          <dt className="text-xs font-semibold text-graphite">1일 오수발생량 변화</dt>
          <dd className="mt-1 text-xl font-semibold text-ink">
            {diffTons === undefined ? '-' : `${diffTons > 0 ? '+' : ''}${formatNumber(diffTons)}㎥/일`}
          </dd>
          {beforeTons !== undefined && afterTons !== undefined && (
            <p className="mt-1 text-xs text-graphite">
              {formatNumber(beforeTons)}㎥ → {formatNumber(afterTons)}㎥
            </p>
          )}
        </div>

        <div className="bg-mist p-4">
          <dt className="text-xs font-semibold text-graphite">10㎥(10톤) 부과 기준 판정</dt>
          <dd className="mt-1 text-xl font-semibold text-ink">
            {diffTons === undefined ? '-' : isTaxable ? '부과 대상' : '미부과 (10㎥ 미만)'}
          </dd>
          <p className="mt-1 text-xs text-graphite">
            {maxExemptArea !== undefined
              ? `이 조합은 약 ${formatNumber(maxExemptArea, 1)}㎡ 미만 시 10㎥ 미만`
              : '오수 증가 없음'}
          </p>
        </div>

        <div className="border border-line bg-white p-4">
          <dt className="text-xs font-semibold text-graphite">예상 원인자부담금</dt>
          <dd className="mt-1 text-xl font-semibold text-ink">
            {diffTons === undefined || unitPrice === undefined ? '-' : isTaxable ? formatWon(estimatedFee) : '0원'}
          </dd>
          <p className="mt-1 text-xs text-graphite">{zone.districts}</p>
        </div>
      </dl>

      <p className="mt-4 text-xs leading-5 text-graphite">
        참고: 단독·공동주택은 면적 단위가 아닌 거실 수 기반 인원산정식(200 L/인)을 적용합니다. 서울시 단위단가는 매년 2월 말 공고로 갱신되며, 기존 건물에 기납부 이력·누적 증감·자치구 조례 감면이 있으면 실제 고지액과 달라지므로 관할 구청 하수과에 사전 조회해야 합니다.
      </p>
    </div>
  );
};

export default SewerageFeeCalculator;

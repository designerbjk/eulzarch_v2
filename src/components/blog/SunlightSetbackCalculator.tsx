import React, { useState } from 'react';
import { fieldClass, toolClass } from '../styles';

type BuildingKind = 'general' | 'multi';

const parseNumber = (text: string, allowZero = false): number | undefined => {
  const value = Number(text.replace(/,/g, ''));
  if (text.trim() === '' || !Number.isFinite(value)) return undefined;
  return allowZero ? (value >= 0 ? value : undefined) : value > 0 ? value : undefined;
};

const formatMetres = (value: number | undefined) =>
  value === undefined ? '-' : `${value.toLocaleString('ko-KR', { maximumFractionDigits: 2 })}m`;

/** 건축법 시행령 제86조 제1항(2026-11-12 시행) 및 서울특별시 건축 조례 제35조 기준 */
const calcLegacySetback = (height: number) => (height <= 10 ? 1.5 : height / 2);
const calcCurrentSetback = (height: number) => (height <= 10 ? 1.5 : height <= 17 ? 5 : height / 2);

const SunlightSetbackCalculator: React.FC = () => {
  const [heightText, setHeightText] = useState('16.5');
  const [lotDepthText, setLotDepthText] = useState('15');
  const [northRoadText, setNorthRoadText] = useState('0');
  const [buildingKind, setBuildingKind] = useState<BuildingKind>('general');

  const height = parseNumber(heightText);
  const lotDepth = parseNumber(lotDepthText);
  const northRoad = parseNumber(northRoadText, true) ?? 0;

  // 북쪽에 도로·공원·하천이 있으면 일반 건축물은 건너편 경계선, 공동주택은 중심선에서 잰다.
  const roadOffset = buildingKind === 'multi' ? northRoad / 2 : northRoad;

  const legacyRaw = height === undefined ? undefined : calcLegacySetback(height);
  const currentRaw = height === undefined ? undefined : calcCurrentSetback(height);
  const legacySite = legacyRaw === undefined ? undefined : Math.max(0, legacyRaw - roadOffset);
  const currentSite = currentRaw === undefined ? undefined : Math.max(0, currentRaw - roadOffset);
  const gainedDepth =
    legacySite !== undefined && currentSite !== undefined ? Math.max(0, legacySite - currentSite) : undefined;

  const legacyUsable =
    lotDepth !== undefined && legacySite !== undefined ? Math.max(0, lotDepth - legacySite) : undefined;
  const currentUsable =
    lotDepth !== undefined && currentSite !== undefined ? Math.max(0, lotDepth - currentSite) : undefined;

  const isRelaxedBand = height !== undefined && height > 10 && height <= 17;
  const isAbove17 = height !== undefined && height > 17;

  return (
    <div id="sunlight-calculator" className={`${toolClass} scroll-mt-24`}>
      <p className="text-sm font-semibold text-ink">2026년 11월 개정 정북일조 이격거리 계산기</p>
      <p className="mt-1 text-sm leading-6 text-graphite">
        전용주거지역·일반주거지역 기준입니다. 건물 높이와 대지 남북 길이를 넣으면 종전 기준과 개정 기준의 차이를 바로 비교합니다.
      </p>

      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <label className="block text-sm font-semibold text-ink">
          검토 높이(m) — 예: 4층 13.2m, 5층 16.5m
          <input
            type="text"
            inputMode="decimal"
            value={heightText}
            onChange={(event) => setHeightText(event.target.value)}
            className={fieldClass}
          />
        </label>
        <label className="block text-sm font-semibold text-ink">
          대지 남북 길이(m)
          <input
            type="text"
            inputMode="decimal"
            value={lotDepthText}
            onChange={(event) => setLotDepthText(event.target.value)}
            className={fieldClass}
          />
        </label>
        <label className="block text-sm font-semibold text-ink">
          북쪽 접도 도로·공원 폭(m, 없으면 0)
          <input
            type="text"
            inputMode="decimal"
            value={northRoadText}
            onChange={(event) => setNorthRoadText(event.target.value)}
            className={fieldClass}
          />
        </label>
        <label className="block text-sm font-semibold text-ink">
          건축물 유형
          <select
            value={buildingKind}
            onChange={(event) => setBuildingKind(event.target.value as BuildingKind)}
            className={fieldClass}
          >
            <option value="general">단독·상가주택·다가구·근생 (건너편 경계선 기준)</option>
            <option value="multi">다세대·연립 등 공동주택 (도로 중심선 기준)</option>
          </select>
        </label>
      </div>

      <dl aria-live="polite" className="mt-5 grid gap-3 sm:grid-cols-3">
        <div className="bg-mist p-4">
          <dt className="text-sm font-semibold text-graphite">종전 기준 (2026.11.11까지)</dt>
          <dd className="mt-1 text-2xl font-semibold text-ink">{formatMetres(legacySite)}</dd>
          {legacyRaw !== undefined && northRoad > 0 && (
            <dd className="mt-1 text-xs text-graphite">법정 {formatMetres(legacyRaw)} − 보정 {formatMetres(roadOffset)}</dd>
          )}
        </div>
        <div className="border-l-4 border-ink bg-mist p-4">
          <dt className="text-sm font-semibold text-ink">개정 기준 (2026.11.12~)</dt>
          <dd className="mt-1 text-2xl font-semibold text-ink">{formatMetres(currentSite)}</dd>
          {currentRaw !== undefined && northRoad > 0 && (
            <dd className="mt-1 text-xs text-graphite">법정 {formatMetres(currentRaw)} − 보정 {formatMetres(roadOffset)}</dd>
          )}
        </div>
        <div className="bg-mist p-4">
          <dt className="text-sm font-semibold text-ink">추가 확보 깊이</dt>
          <dd className="mt-1 text-2xl font-semibold text-ink">
            {gainedDepth === undefined ? '-' : gainedDepth > 0 ? `+${formatMetres(gainedDepth)}` : '변동 없음'}
          </dd>
          {legacyUsable !== undefined && currentUsable !== undefined && (
            <dd className="mt-1 text-xs text-graphite">
              남측 이격 제외 깊이: {formatMetres(legacyUsable)} → {formatMetres(currentUsable)}
            </dd>
          )}
        </div>
      </dl>

      <div className="mt-4 border-t border-line pt-3 text-sm leading-6 text-graphite">
        {isRelaxedBand && (
          <p className="font-medium text-ink">
            10m 초과 17m 이하 완화 구간에 해당합니다. 옥상 막힌 난간벽(파라펫)을 올려 총높이가 17m를 넘으면 17m 초과 부분부터 높이의 절반을 띄워야 하므로 난간 개구율(1/2 이상)을 함께 확인하십시오.
          </p>
        )}
        {isAbove17 && (
          <p className="font-medium text-ink">
            17m를 초과하는 높이에서는 종전과 동일하게 높이의 절반({formatMetres(currentRaw)})을 적용합니다. 17m 이하 층까지만 5m 이격 완화 효과를 받습니다.
          </p>
        )}
        {height !== undefined && height <= 10 && (
          <p>
            높이 10m 이하 구간은 종전과 동일하게 1.5m 이상 이격합니다.
          </p>
        )}
        <p className="mt-1 text-xs text-graphite">
          근거: 건축법 제61조, 시행령 제86조·제119조, 서울특별시 건축 조례 제35조. 대지 안의 공지(민법·조례 최소 이격)와 지구단위계획 기준은 별도로 확인해야 합니다.
        </p>
      </div>
    </div>
  );
};

export default SunlightSetbackCalculator;

import React, { useId, useState } from 'react';
import { fieldClass, toolClass } from '../styles';

type CalcTab = 'attic' | 'balcony';
type RoofType = 'flat' | 'pitched';
type AtticInputMode = 'heights' | 'volume';

const parseNumber = (text: string, allowZero = false): number | undefined => {
  const value = Number(text.replace(/,/g, ''));
  if (text.trim() === '' || !Number.isFinite(value)) return undefined;
  return allowZero ? (value >= 0 ? value : undefined) : value > 0 ? value : undefined;
};

const formatMetres = (value: number | undefined) =>
  value === undefined ? '-' : `${value.toLocaleString('ko-KR', { maximumFractionDigits: 2 })}m`;

const formatArea = (value: number | undefined) =>
  value === undefined ? '-' : `${value.toLocaleString('ko-KR', { maximumFractionDigits: 2 })}㎡`;

const AtticSectionSvg: React.FC<{
  roofType: RoofType;
  eaveHeight: number;
  ridgeHeight: number;
  avgHeight: number;
  limit: number;
  excluded: boolean;
}> = ({ roofType, eaveHeight, ridgeHeight, avgHeight, limit, excluded }) => {
  const width = 340;
  const height = 210;
  const ground = 176;
  const left = 56;
  const right = 286;
  const maxVisualH = Math.max(limit + 0.6, ridgeHeight + 0.4, avgHeight + 0.4, 2.4);
  const scale = 132 / maxVisualH;
  const yOf = (m: number) => ground - m * scale;

  const clampedEave = Math.max(0.2, Math.min(eaveHeight, maxVisualH));
  const clampedRidge = Math.max(clampedEave, Math.min(ridgeHeight, maxVisualH));
  const limitY = yOf(limit);
  const avgY = yOf(Math.min(avgHeight, maxVisualH));
  const midX = (left + right) / 2;

  const roofPolygon =
    roofType === 'flat'
      ? `${left},${ground} ${left},${yOf(clampedRidge)} ${right},${yOf(clampedRidge)} ${right},${ground}`
      : `${left},${ground} ${left},${yOf(clampedEave)} ${midX},${yOf(clampedRidge)} ${right},${yOf(clampedEave)} ${right},${ground}`;

  return (
    <figure className="mt-5 border border-line bg-white p-3 sm:p-4">
      <svg
        viewBox={`0 0 ${width} ${height}`}
        role="img"
        aria-label={
          roofType === 'flat'
            ? `평지붕 다락 단면 도해. 가중평균높이 ${formatMetres(avgHeight)}, 법정 제외 기준 ${limit}m 이하.`
            : `경사지붕 다락 단면 도해. 처마 ${formatMetres(eaveHeight)}, 용마루 ${formatMetres(ridgeHeight)}, 가중평균높이 ${formatMetres(avgHeight)}, 법정 제외 기준 ${limit}m 이하.`
        }
        className="mx-auto block w-full max-w-md text-[11px] font-medium"
      >
        {/* 다락 내부 단면 */}
        <polygon
          points={roofPolygon}
          className={excluded ? 'fill-mist stroke-ink' : 'fill-amber-100 stroke-amber-800'}
          strokeWidth={2}
          strokeLinejoin="round"
        />

        {/* 바닥 슬래브 기준선 */}
        <line x1={22} y1={ground} x2={318} y2={ground} className="stroke-ink" strokeWidth={2.5} />
        <text x={midX} y={ground + 18} textAnchor="middle" className="fill-graphite">
          다락 바닥 슬래브 윗면 (0.0m)
        </text>

        {/* 법정 상한선 */}
        <line
          x1={left - 18}
          y1={limitY}
          x2={right + 18}
          y2={limitY}
          className="stroke-red-700"
          strokeWidth={1.5}
          strokeDasharray="5 4"
        />
        <text x={right + 22} y={limitY + 4} className="fill-red-800 font-semibold">
          기준 {limit}m
        </text>

        {/* 계산된 가중평균높이 선 */}
        <line
          x1={left}
          y1={avgY}
          x2={right}
          y2={avgY}
          className={excluded ? 'stroke-ink' : 'stroke-amber-800'}
          strokeWidth={1.5}
          strokeDasharray="2 2"
        />
        <text
          x={left - 6}
          y={avgY + 4}
          textAnchor="end"
          className={excluded ? 'fill-ink font-semibold' : 'fill-amber-900 font-semibold'}
        >
          평균 {avgHeight.toFixed(2)}m
        </text>

        {/* 처마/용마루 치수 표시 */}
        {roofType === 'pitched' ? (
          <>
            <line x1={midX} y1={ground} x2={midX} y2={yOf(clampedRidge)} className="stroke-graphite" strokeWidth={1} strokeDasharray="3 3" />
            <text x={midX} y={Math.max(14, yOf(clampedRidge) - 7)} textAnchor="middle" className="fill-ink font-semibold">
              용마루 {ridgeHeight.toFixed(2)}m
            </text>
            <text x={left + 6} y={yOf(clampedEave) - 6} className="fill-graphite">
              처마 {eaveHeight.toFixed(2)}m
            </text>
          </>
        ) : (
          <text x={midX} y={Math.max(14, yOf(clampedRidge) - 7)} textAnchor="middle" className="fill-ink font-semibold">
            평지붕 천장 {ridgeHeight.toFixed(2)}m
          </text>
        )}
      </svg>
      <figcaption className="mt-2 text-center text-xs text-graphite">
        건축법 시행령 제119조제1항제3호라목 · 제8호 가중평균높이 단면 개념도
      </figcaption>
    </figure>
  );
};

const BalconySectionSvg: React.FC<{
  depth: number;
  wallLength: number;
  excludedArea: number;
  includedArea: number;
}> = ({ depth, wallLength, excludedArea, includedArea }) => {
  const hatchId = useId();
  const width = 340;
  const height = 195;
  const floorY = 148;
  const ceilingY = 48;
  const wallX = 112;
  const maxVisualDepth = Math.max(depth, 2.2);
  const scale = 178 / maxVisualDepth;
  const deductEndX = wallX + Math.min(depth, 1.5) * scale;
  const balconyEndX = wallX + depth * scale;
  const hasExcess = depth > 1.5;

  return (
    <figure className="mt-5 border border-line bg-white p-3 sm:p-4">
      <svg
        viewBox={`0 0 ${width} ${height}`}
        role="img"
        aria-label={`발코니 바닥면적 공제 단면 도해. 외벽 접합 길이 ${formatMetres(wallLength)}, 돌출 깊이 ${formatMetres(depth)}, 제외 면적 ${formatArea(excludedArea)}, 바닥면적 산입 ${formatArea(includedArea)}.`}
        className="mx-auto block w-full max-w-md text-[11px] font-medium"
      >
        <defs>
          <pattern id={hatchId} width={6} height={6} patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <line x1={0} y1={0} x2={0} y2={6} className="stroke-amber-800" strokeWidth={1.5} />
          </pattern>
        </defs>

        {/* 실내 공간 */}
        <rect x={24} y={ceilingY} width={wallX - 24} height={floorY - ceilingY} className="fill-line stroke-ink" strokeWidth={1.5} />
        <text x={(24 + wallX) / 2} y={(ceilingY + floorY) / 2 + 4} textAnchor="middle" className="fill-ink font-semibold">
          실내 (거실)
        </text>

        {/* 발코니 1.5m 공제 구간 */}
        <rect x={wallX} y={floorY - 68} width={deductEndX - wallX} height={68} className="fill-mist stroke-graphite" strokeWidth={1} />
        <text x={(wallX + deductEndX) / 2} y={floorY - 30} textAnchor="middle" className="fill-ink font-semibold">
          공제 (제외)
        </text>

        {/* 1.5m 초과 산입 구간 */}
        {hasExcess && (
          <>
            <rect
              x={deductEndX}
              y={floorY - 68}
              width={balconyEndX - deductEndX}
              height={68}
              fill={`url(#${hatchId})`}
              className="stroke-amber-800"
              strokeWidth={1.5}
            />
            <text x={(deductEndX + balconyEndX) / 2} y={floorY - 76} textAnchor="middle" className="fill-amber-900 font-semibold">
              산입 (+{(depth - 1.5).toFixed(2)}m)
            </text>
          </>
        )}

        {/* 바닥 슬래브 및 난간 */}
        <line x1={20} y1={floorY} x2={balconyEndX + 4} y2={floorY} className="stroke-ink" strokeWidth={3} />
        <line x1={balconyEndX} y1={floorY} x2={balconyEndX} y2={floorY - 46} className="stroke-ink" strokeWidth={2.5} />
        <text x={balconyEndX} y={floorY - 52} textAnchor="middle" className="fill-graphite">
          난간
        </text>

        {/* 외벽 중심선 */}
        <line x1={wallX} y1={26} x2={wallX} y2={floorY + 26} className="stroke-red-700" strokeWidth={1.5} strokeDasharray="5 4" />
        <text x={wallX} y={20} textAnchor="middle" className="fill-red-800 font-semibold">
          외벽 중심선
        </text>

        {/* 치수선 */}
        <line x1={wallX} y1={floorY + 18} x2={deductEndX} y2={floorY + 18} className="stroke-ink" strokeWidth={1.5} />
        <text x={(wallX + deductEndX) / 2} y={floorY + 34} textAnchor="middle" className="fill-ink">
          {Math.min(depth, 1.5).toFixed(2)}m (최대 1.5m 공제)
        </text>

        {hasExcess && (
          <>
            <line x1={deductEndX} y1={floorY + 18} x2={balconyEndX} y2={floorY + 18} className="stroke-amber-800" strokeWidth={1.5} />
            <text x={(deductEndX + balconyEndX) / 2} y={floorY + 34} textAnchor="middle" className="fill-amber-900">
              초과분
            </text>
          </>
        )}
      </svg>
      <figcaption className="mt-2 text-center text-xs text-graphite">
        건축법 시행령 제119조제1항제3호나목 발코니 공제(외벽 중심선~끝부분, 1.5m 한도) 단면 개념도
      </figcaption>
    </figure>
  );
};

const AtticBalconyCalculator: React.FC = () => {
  const [tab, setTab] = useState<CalcTab>('attic');

  // 다락 입력 상태
  const [roofType, setRoofType] = useState<RoofType>('pitched');
  const [inputMode, setInputMode] = useState<AtticInputMode>('heights');
  const [eaveText, setEaveText] = useState('1.1');
  const [ridgeText, setRidgeText] = useState('2.3');
  const [flatHeightText, setFlatHeightText] = useState('1.45');
  const [atticAreaText, setAtticAreaText] = useState('24');
  const [atticVolumeText, setAtticVolumeText] = useState('40.8');

  // 발코니 입력 상태
  const [wallLengthText, setWallLengthText] = useState('8');
  const [balconyDepthText, setBalconyDepthText] = useState('2.0');

  // 다락 계산
  const limit = roofType === 'flat' ? 1.5 : 1.8;
  const eave = parseNumber(eaveText, true);
  const ridge = parseNumber(ridgeText);
  const flatHeight = parseNumber(flatHeightText);
  const atticArea = parseNumber(atticAreaText);
  const atticVolume = parseNumber(atticVolumeText);

  let weightedAvg: number | undefined;
  let computedVolume: number | undefined;

  if (inputMode === 'volume') {
    if (atticVolume !== undefined && atticArea !== undefined) {
      weightedAvg = atticVolume / atticArea;
      computedVolume = atticVolume;
    }
  } else if (roofType === 'flat') {
    weightedAvg = flatHeight;
    if (flatHeight !== undefined && atticArea !== undefined) {
      computedVolume = flatHeight * atticArea;
    }
  } else if (eave !== undefined && ridge !== undefined && ridge >= eave) {
    // 처마~용마루가 일정한 경사로 이어지는 대칭 박공·외쪽 지붕의 가중평균높이
    weightedAvg = (eave + ridge) / 2;
    if (atticArea !== undefined) {
      computedVolume = weightedAvg * atticArea;
    }
  }

  const isAtticExcluded = weightedAvg !== undefined ? weightedAvg <= limit + 1e-9 : undefined;
  const atticExcess = weightedAvg !== undefined ? Math.max(0, weightedAvg - limit) : undefined;

  // 발코니 계산
  const wallLength = parseNumber(wallLengthText);
  const balconyDepth = parseNumber(balconyDepthText);
  const totalBalconyArea =
    wallLength !== undefined && balconyDepth !== undefined ? wallLength * balconyDepth : undefined;
  const deductionCap = wallLength !== undefined ? wallLength * 1.5 : undefined;
  const excludedBalconyArea =
    totalBalconyArea !== undefined && deductionCap !== undefined
      ? Math.min(totalBalconyArea, deductionCap)
      : undefined;
  const includedBalconyArea =
    totalBalconyArea !== undefined && deductionCap !== undefined
      ? Math.max(0, totalBalconyArea - deductionCap)
      : undefined;

  const svgEave =
    roofType === 'flat'
      ? (weightedAvg ?? 1.45)
      : inputMode === 'heights'
        ? (eave ?? 1.1)
        : Math.max(0.6, (weightedAvg ?? 1.7) - 0.5);
  const svgRidge =
    roofType === 'flat'
      ? (weightedAvg ?? 1.45)
      : inputMode === 'heights'
        ? (ridge ?? 2.3)
        : (weightedAvg ?? 1.7) + 0.5;

  return (
    <div id="attic-balcony-calculator" className={`${toolClass} scroll-mt-24`}>
      <p className="text-sm font-semibold text-ink">다락 가중평균높이 · 발코니 바닥면적 공제 계산기</p>
      <p className="mt-1 text-sm leading-6 text-graphite">
        건축법 시행령 제119조 기준으로 다락의 바닥면적 제외 여부(평지붕 1.5m·경사지붕 1.8m)와 발코니 공제 면적(외벽 접합 길이 × 1.5m)을 바로 계산합니다.
      </p>

      <div role="tablist" aria-label="계산기 유형 선택" className="mt-4 grid grid-cols-2 border border-ink">
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'attic'}
          onClick={() => setTab('attic')}
          className={`min-h-11 px-3 py-2 text-sm font-semibold transition-colors ${
            tab === 'attic' ? 'bg-ink text-white' : 'bg-white text-ink hover:bg-mist'
          }`}
        >
          다락 가중평균높이 계산기
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'balcony'}
          onClick={() => setTab('balcony')}
          className={`min-h-11 border-l border-ink px-3 py-2 text-sm font-semibold transition-colors ${
            tab === 'balcony' ? 'bg-ink text-white' : 'bg-white text-ink hover:bg-mist'
          }`}
        >
          발코니 공제 면적 계산기
        </button>
      </div>

      {tab === 'attic' ? (
        <div role="tabpanel" className="mt-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block text-sm font-semibold text-ink">
              지붕 형태
              <select
                value={roofType}
                onChange={(event) => setRoofType(event.target.value as RoofType)}
                className={fieldClass}
              >
                <option value="pitched">경사지붕 (가중평균높이 1.8m 이하 제외)</option>
                <option value="flat">평지붕 (가중평균높이 1.5m 이하 제외)</option>
              </select>
            </label>
            <label className="block text-sm font-semibold text-ink">
              입력 방식
              <select
                value={inputMode}
                onChange={(event) => setInputMode(event.target.value as AtticInputMode)}
                className={fieldClass}
              >
                <option value="heights">높이 간편 입력 (처마·용마루 / 천장 높이)</option>
                <option value="volume">체적 ÷ 바닥면적 직접 입력 (복합 경사지붕)</option>
              </select>
            </label>

            {inputMode === 'heights' ? (
              roofType === 'pitched' ? (
                <>
                  <label className="block text-sm font-semibold text-ink">
                    처마 쪽 낮은 높이(m) — 바닥구조체 윗면 기준
                    <input
                      type="text"
                      inputMode="decimal"
                      value={eaveText}
                      onChange={(event) => setEaveText(event.target.value)}
                      className={fieldClass}
                    />
                  </label>
                  <label className="block text-sm font-semibold text-ink">
                    용마루 쪽 최고 높이(m) — 처마 높이 이상 입력
                    <input
                      type="text"
                      inputMode="decimal"
                      value={ridgeText}
                      onChange={(event) => setRidgeText(event.target.value)}
                      className={fieldClass}
                    />
                  </label>
                </>
              ) : (
                <label className="block text-sm font-semibold text-ink">
                  평지붕 다락 층고(m) — 바닥~지붕구조체 윗면
                  <input
                    type="text"
                    inputMode="decimal"
                    value={flatHeightText}
                    onChange={(event) => setFlatHeightText(event.target.value)}
                    className={fieldClass}
                  />
                </label>
              )
            ) : (
              <label className="block text-sm font-semibold text-ink">
                다락 내부 체적(㎥) — 단면적 합산 체적
                <input
                  type="text"
                  inputMode="decimal"
                  value={atticVolumeText}
                  onChange={(event) => setAtticVolumeText(event.target.value)}
                  className={fieldClass}
                />
              </label>
            )}

            <label className="block text-sm font-semibold text-ink">
              다락 바닥면적(㎡)
              <input
                type="text"
                inputMode="decimal"
                value={atticAreaText}
                onChange={(event) => setAtticAreaText(event.target.value)}
                className={fieldClass}
              />
            </label>
          </div>

          <dl aria-live="polite" className="mt-5 grid gap-3 sm:grid-cols-3">
            <div className="bg-mist p-4">
              <dt className="text-sm font-semibold text-graphite">가중평균높이</dt>
              <dd className="mt-1 text-2xl font-semibold text-ink">{formatMetres(weightedAvg)}</dd>
              {computedVolume !== undefined && atticArea !== undefined && (
                <dd className="mt-1 text-xs text-graphite">
                  체적 약 {computedVolume.toLocaleString('ko-KR', { maximumFractionDigits: 1 })}㎥ ÷ {formatArea(atticArea)}
                </dd>
              )}
            </div>
            <div className="bg-mist p-4">
              <dt className="text-sm font-semibold text-graphite">법정 제외 기준</dt>
              <dd className="mt-1 text-2xl font-semibold text-ink">{limit.toFixed(1)}m 이하</dd>
              <dd className="mt-1 text-xs text-graphite">
                {roofType === 'flat' ? '평지붕 다락 기준' : '경사지붕 다락 기준'}
              </dd>
            </div>
            <div className="border-l-4 border-ink bg-mist p-4">
              <dt className="text-sm font-semibold text-ink">바닥면적 판정</dt>
              <dd className="mt-1 text-2xl font-semibold text-ink">
                {isAtticExcluded === undefined
                  ? '-'
                  : isAtticExcluded
                    ? '바닥면적 제외'
                    : '바닥면적 산입'}
              </dd>
              {atticExcess !== undefined && atticExcess > 0 && (
                <dd className="mt-1 text-xs text-graphite">
                  기준보다 +{atticExcess.toFixed(2)}m 초과 (층수·용적률 포함)
                </dd>
              )}
            </div>
          </dl>

          {weightedAvg !== undefined && (
            <AtticSectionSvg
              roofType={roofType}
              eaveHeight={svgEave}
              ridgeHeight={svgRidge}
              avgHeight={weightedAvg}
              limit={limit}
              excluded={Boolean(isAtticExcluded)}
            />
          )}

          <div className="mt-4 border-t border-line pt-3 text-sm leading-6 text-graphite">
            {isAtticExcluded === false && (
              <p className="font-medium text-ink">
                가중평균높이가 {limit}m를 초과하므로 다락 전체 바닥면적이 연면적과 용적률, 층수에 산입됩니다. 지붕 구배를 낮추거나 처마 높이를 조정해야 제외 요건을 맞출 수 있습니다.
              </p>
            )}
            {isAtticExcluded === true && (
              <p className="font-medium text-ink">
                높이 기준은 충족합니다. 다만 보일러 온수난방 배관, 취사시설, 독립 욕실 등을 설치해 거실·주거용으로 쓰면 지자체 기준 위반 및 위반건축물 적발 대상이 될 수 있습니다.
              </p>
            )}
            {weightedAvg === undefined && (
              <p>처마 높이 이하로 용마루 높이를 입력했거나 빈칸이 있습니다. 올바른 숫자를 입력해 주세요.</p>
            )}
            <p className="mt-1 text-xs text-graphite">
              근거: 건축법 시행령 제119조제1항제3호라목·제8호. 꺾인 지붕이나 도머 창이 있는 경우 정확한 3차원 체적을 바닥면적으로 나누어 산정합니다.
            </p>
          </div>
        </div>
      ) : (
        <div role="tabpanel" className="mt-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block text-sm font-semibold text-ink">
              발코니가 접한 가장 긴 외벽 길이(m)
              <input
                type="text"
                inputMode="decimal"
                value={wallLengthText}
                onChange={(event) => setWallLengthText(event.target.value)}
                className={fieldClass}
              />
            </label>
            <label className="block text-sm font-semibold text-ink">
              실제 발코니 돌출 깊이(m) — 외벽 중심선~끝부분
              <input
                type="text"
                inputMode="decimal"
                value={balconyDepthText}
                onChange={(event) => setBalconyDepthText(event.target.value)}
                className={fieldClass}
              />
            </label>
          </div>

          <dl aria-live="polite" className="mt-5 grid gap-3 sm:grid-cols-3">
            <div className="bg-mist p-4">
              <dt className="text-sm font-semibold text-graphite">발코니 전체 면적</dt>
              <dd className="mt-1 text-2xl font-semibold text-ink">{formatArea(totalBalconyArea)}</dd>
              {wallLength !== undefined && balconyDepth !== undefined && (
                <dd className="mt-1 text-xs text-graphite">
                  {formatMetres(wallLength)} × {formatMetres(balconyDepth)}
                </dd>
              )}
            </div>
            <div className="border-l-4 border-ink bg-mist p-4">
              <dt className="text-sm font-semibold text-ink">바닥면적 제외(공제)</dt>
              <dd className="mt-1 text-2xl font-semibold text-ink">{formatArea(excludedBalconyArea)}</dd>
              {deductionCap !== undefined && (
                <dd className="mt-1 text-xs text-graphite">법정 공제 한도: {formatArea(deductionCap)}</dd>
              )}
            </div>
            <div className="bg-mist p-4">
              <dt className="text-sm font-semibold text-ink">바닥면적 산입 면적</dt>
              <dd className="mt-1 text-2xl font-semibold text-ink">{formatArea(includedBalconyArea)}</dd>
              <dd className="mt-1 text-xs text-graphite">
                {includedBalconyArea === undefined
                  ? '-'
                  : includedBalconyArea > 0
                    ? '1.5m 초과분 연면적·용적률 포함'
                    : '전액 바닥면적 제외'}
              </dd>
            </div>
          </dl>

          {wallLength !== undefined &&
            balconyDepth !== undefined &&
            excludedBalconyArea !== undefined &&
            includedBalconyArea !== undefined && (
              <BalconySectionSvg
                depth={balconyDepth}
                wallLength={wallLength}
                excludedArea={excludedBalconyArea}
                includedArea={includedBalconyArea}
              />
            )}

          <div className="mt-4 border-t border-line pt-3 text-sm leading-6 text-graphite">
            {includedBalconyArea !== undefined && includedBalconyArea > 0 && (
              <p className="font-medium text-ink">
                돌출 깊이가 1.5m를 넘어 {formatArea(includedBalconyArea)}가 바닥면적(용적률)에 산입됩니다. 용적률 여유가 없다면 깊이를 1.5m 이내로 계획해야 합니다.
              </p>
            )}
            {includedBalconyArea !== undefined && includedBalconyArea === 0 && (
              <p className="font-medium text-ink">
                외벽 중심선 기준 1.5m 이내이므로 발코니 면적 전액이 바닥면적에서 제외됩니다. 단, 주택 외 비주거(근생·업무) 발코니를 실내로 무단 확장하거나 사용승인 후 불법 증축하면 위반건축물에 해당합니다.
              </p>
            )}
            <p className="mt-1 text-xs text-graphite">
              근거: 건축법 시행령 제119조제1항제3호나목·제2조제14호. 2면 이상 개방된 코너 발코니나 노대 형태에 따라 산정 기준이 달라질 수 있으므로 최종 도면은 건축사 확인이 필요합니다.
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default AtticBalconyCalculator;

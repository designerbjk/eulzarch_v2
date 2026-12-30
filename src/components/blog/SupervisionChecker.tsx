import React, { useState } from 'react';
import { fieldClass, toolClass } from '../styles';

type BuildingUse = 'singleHouse' | 'multiHousehold' | 'multiFamily' | 'neighborhood' | 'commercial';
type ConstructionMode = 'contractor' | 'ownerDirect';
type SpecialType = 'none' | 'semiMultiUse' | 'multiUse';

interface SupervisionResult {
  typeLabel: string;
  canDesignerSupervise: string;
  designIntentRecommended: boolean;
  summary: string;
  warnings: string[];
  statutes: string[];
}

const parsePositive = (text: string): number | undefined => {
  const value = Number(text.replace(/,/g, ''));
  return text.trim() !== '' && Number.isFinite(value) && value > 0 ? value : undefined;
};

const evaluateSupervision = (
  use: BuildingUse,
  area: number,
  floors: number,
  mode: ConstructionMode,
  special: SpecialType,
): SupervisionResult => {
  const warnings: string[] = [];

  // 건설산업기본법 제41조: 200㎡ 초과 또는 다중·다가구·공동주택·다중이용건축물은 건설사업자 시공 의무
  const requiresLicensedBuilder =
    area > 200 ||
    use === 'multiHousehold' ||
    use === 'multiFamily' ||
    special !== 'none';

  if (mode === 'ownerDirect' && requiresLicensedBuilder) {
    warnings.push(
      '건설산업기본법 제41조에 따라 연면적 200㎡ 초과 건축물과 다가구·다세대·연립주택, 다중이용건축물은 원칙적으로 건축주 직영시공이 불가하며 등록된 건설사업자가 시공해야 합니다.',
    );
  }

  // 1. 상주감리 (건축법 시행령 제19조제5항)
  const isResident =
    area >= 5000 ||
    (floors >= 5 && area >= 3000) ||
    special === 'multiUse' ||
    (special === 'semiMultiUse' && area >= 1000);

  if (isResident) {
    const reasons: string[] = [];
    if (area >= 5000) reasons.push('바닥면적 합계 5,000㎡ 이상');
    if (floors >= 5 && area >= 3000) reasons.push('연속된 5개 층 이상이면서 바닥면적 합계 3,000㎡ 이상');
    if (special === 'multiUse') reasons.push('다중이용건축물(5,000㎡ 이상 문화·판매·숙박 등 또는 16층 이상)');
    if (special === 'semiMultiUse' && area >= 1000) reasons.push('준다중이용건축물(바닥면적 1,000㎡ 이상)');

    return {
      typeLabel: '상주감리 대상',
      canDesignerSupervise:
        use === 'multiFamily' || use === 'multiHousehold'
          ? '주택 용도(허가권자 지정 대상)는 구청 지정 원칙'
          : '건축주가 감리자 지정 가능 (단, 현장 상주 감리원 배치 필수)',
      designIntentRecommended: use === 'multiFamily' || use === 'multiHousehold',
      summary: `${reasons.join(', ')}에 해당해 건축 분야 건축사보가 전체 공사기간 동안 현장에 상주하는 상주감리 대상입니다. 토목·전기·기계 분야 건축사보도 해당 공정 기간 동안 배치해야 합니다.`,
      warnings,
      statutes: ['건축법 제25조', '건축법 시행령 제19조제5항'],
    };
  }

  // 2. 건축신고 소규모 (감리 제외 가능성 안내)
  // 건축법 제14조제1항제1호: 바닥면적 합계 85㎡ 이내 증축·개축·재축, 제2호 관리·농림 등 200㎡ 미만 3층 미만, 제4호 연면적 100㎡ 이하 신축 등
  if (area <= 100 && floors <= 2 && use === 'singleHouse' && mode === 'contractor') {
    return {
      typeLabel: '건축신고 대상 (감리 의무 제외 가능)',
      canDesignerSupervise: '법정 감리 의무 제외 가능 (필요 시 임의 감리 계약)',
      designIntentRecommended: false,
      summary:
        '연면적 100㎡ 이하 단독주택 신축 등 건축법 제14조 건축신고 대상은 원칙적으로 공사감리자 지정 의무에서 제외됩니다. 다만 건축허가 대상이거나 지구단위계획·구조 안전상 확인이 필요하면 건축사와 별도 현장 확인 계약을 검토합니다.',
      warnings,
      statutes: ['건축법 제14조', '건축법 제25조제1항'],
    };
  }

  // 3. 허가권자 지정감리 (건축법 제25조제2항, 시행령 제19조의2)
  const isHousingDesignated = use === 'multiHousehold' || use === 'multiFamily';
  const isOwnerDirectSmall = mode === 'ownerDirect' && area <= 200;

  if (isHousingDesignated || isOwnerDirectSmall) {
    const reason = isHousingDesignated
      ? use === 'multiFamily'
        ? '다세대·연립 등 소규모 공동주택(30세대 미만)'
        : '다가구·다중주택(상가주택 포함)'
      : '건설사업자가 시공하지 않는 소규모 직영 시공 건축물(연면적 200㎡ 이하)';

    warnings.push(
      '허가권자 지정감리 대상이라도 신기술 적용, 역량 있는 건축사 설계, 설계공모 건축물에 해당하면 건축주 신청으로 설계자를 감리자로 지정할 수 있는 예외가 있습니다(건축법 제25조제2항 단서).',
    );

    return {
      typeLabel: '허가권자 지정감리 대상 (비상주)',
      canDesignerSupervise: '원칙 불가 — 시·도 명부에서 구청장(허가권자)이 무작위·순번 지정',
      designIntentRecommended: true,
      summary: `${reason}에 해당하므로 건축주가 설계한 건축사를 감리자로 직접 선임할 수 없고, 허가권자가 지정하는 감리자와 계약해야 합니다. 시공 중 마감·디테일 변경을 설계자가 챙기려면 별도의 설계의도 구현(사후설계관리) 계약을 검토하십시오.`,
      warnings,
      statutes: ['건축법 제25조제2항', '건축법 시행령 제19조의2', '건설산업기본법 제41조'],
    };
  }

  // 4. 일반 비상주감리 (건축주 지정)
  return {
    typeLabel: '비상주감리 대상 (건축주 직접 지정)',
    canDesignerSupervise: '가능 — 설계한 건축사 또는 별도 건축사를 건축주가 직접 선임',
    designIntentRecommended: false,
    summary:
      '건설사업자(종합건설업 등)가 시공하는 일반 건축허가 대상이므로 건축주가 직접 공사감리자를 지정할 수 있습니다. 설계한 건축사가 감리를 함께 맡으면 도면 의도와 현장 디테일 일관성을 유지하기 유리합니다.',
    warnings,
    statutes: ['건축법 제25조제1항', '건축법 시행령 제19조'],
  };
};

const SupervisionChecker: React.FC = () => {
  const [use, setUse] = useState<BuildingUse>('multiHousehold');
  const [areaText, setAreaText] = useState('480');
  const [floorsText, setFloorsText] = useState('4');
  const [mode, setMode] = useState<ConstructionMode>('contractor');
  const [special, setSpecial] = useState<SpecialType>('none');

  const area = parsePositive(areaText) ?? 0;
  const floors = Math.max(1, Math.round(parsePositive(floorsText) ?? 1));
  const result = area > 0 ? evaluateSupervision(use, area, floors, mode, special) : undefined;

  return (
    <div id="supervision-checker" className={`${toolClass} scroll-mt-24`}>
      <p className="text-sm font-semibold text-ink">건축 공사감리 대상 자가진단기</p>
      <p className="mt-1 text-sm leading-6 text-graphite">
        신축 예정 건물의 용도, 연면적, 층수, 시공 방식을 고르면 상주감리·허가권자 지정감리·비상주감리 여부와 설계자 감리 가능 여부를 바로 확인합니다.
      </p>

      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <label className="block text-sm font-semibold text-ink">
          건축물 주용도
          <select
            value={use}
            onChange={(event) => setUse(event.target.value as BuildingUse)}
            className={fieldClass}
          >
            <option value="singleHouse">단독주택 (1가구 거주)</option>
            <option value="multiHousehold">다가구·다중주택 (상가주택 포함)</option>
            <option value="multiFamily">다세대·연립주택 (30세대 미만 분양·신축)</option>
            <option value="neighborhood">근린생활시설·꼬마빌딩 (주택 없음)</option>
            <option value="commercial">업무·숙박·창고 등 일반 비주거</option>
          </select>
        </label>
        <label className="block text-sm font-semibold text-ink">
          시공 방식
          <select
            value={mode}
            onChange={(event) => setMode(event.target.value as ConstructionMode)}
            className={fieldClass}
          >
            <option value="contractor">건설사업자(종합건설면허) 도급 시공</option>
            <option value="ownerDirect">건축주 직영 시공 (면허 미등록)</option>
          </select>
        </label>
        <label className="block text-sm font-semibold text-ink">
          연면적 합계(㎡)
          <input
            type="text"
            inputMode="decimal"
            value={areaText}
            onChange={(event) => setAreaText(event.target.value)}
            className={fieldClass}
          />
        </label>
        <label className="block text-sm font-semibold text-ink">
          총 층수 (지하 포함 연속 층수)
          <input
            type="text"
            inputMode="numeric"
            value={floorsText}
            onChange={(event) => setFloorsText(event.target.value)}
            className={fieldClass}
          />
        </label>
        <label className="block text-sm font-semibold text-ink sm:col-span-2">
          다중이용·특수 용도 해당 여부
          <select
            value={special}
            onChange={(event) => setSpecial(event.target.value as SpecialType)}
            className={fieldClass}
          >
            <option value="none">해당 없음 (일반 주택·근생·사옥)</option>
            <option value="semiMultiUse">준다중이용건축물 (바닥면적 1,000㎡ 이상 문화·종교·판매·숙박·의료·교육 등)</option>
            <option value="multiUse">다중이용건축물 (5,000㎡ 이상 문화·판매·숙박·의료 등 또는 16층 이상)</option>
          </select>
        </label>
      </div>

      {result ? (
        <div aria-live="polite" className="mt-5 border-l-4 border-ink bg-mist p-4 sm:p-5">
          <p className="text-xs font-semibold uppercase tracking-wide text-graphite">진단 결과</p>
          <p className="mt-1 text-xl font-semibold text-ink">{result.typeLabel}</p>
          <p className="mt-2 leading-7 text-ink">{result.summary}</p>

          <dl className="mt-4 grid gap-3 border-t border-line pt-4 text-sm sm:grid-cols-2">
            <div>
              <dt className="font-semibold text-graphite">설계한 건축사 감리 가능 여부</dt>
              <dd className="mt-1 font-semibold text-ink">{result.canDesignerSupervise}</dd>
            </div>
            <div>
              <dt className="font-semibold text-graphite">설계의도 구현(사후설계관리) 계약</dt>
              <dd className="mt-1 font-semibold text-ink">
                {result.designIntentRecommended
                  ? '권장 (설계자·감리자 분리 시 디테일·마감 변경 협의)'
                  : '선택 (설계자가 감리를 겸임하면 별도 계약 불필요)'}
              </dd>
            </div>
          </dl>

          {result.warnings.length > 0 && (
            <ul className="mt-4 list-disc space-y-1.5 border-t border-line pl-5 pt-3 text-sm leading-6 text-ink">
              {result.warnings.map((warning) => (
                <li key={warning}>{warning}</li>
              ))}
            </ul>
          )}

          <p className="mt-3 text-xs text-graphite">
            적용 법령: {result.statutes.join(', ')} (30세대 이상 공동주택은 주택법 사업계획승인 및 감리 기준 적용, 최종 판단은 관할 허가권자 확인 필요).
          </p>
        </div>
      ) : (
        <div aria-live="polite" className="mt-5 bg-mist p-4 text-sm text-graphite">
          연면적에 0보다 큰 숫자를 입력하면 감리 유형을 판정합니다.
        </div>
      )}
    </div>
  );
};

export default SupervisionChecker;

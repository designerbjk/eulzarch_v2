// 위반건축물 양성화 진단 사례(케이스) 데이터·보고서 생성 엔진·연혁.
// 근거: 「특정건축물 정리에 관한 특별조치법」(법률 제21820호, 2026.12.17 시행 ~ 2028.06.16 신고 기한).

import {
  evaluateAnswers,
  type Answers,
  type Finding,
  type RegionCheckContext,
  type Verdict,
} from './legalization';

export const CASES_UPDATED_AT = '2027-01-02';

export type ViolationTypeId =
  | 'veranda'
  | 'rooftop'
  | 'extension'
  | 'shop-residential'
  | 'room-split'
  | 'piloti'
  | 'structural'
  | 'other';

export type PenaltyHistoryId = 'none' | 'partial' | 'fivePlus' | 'unknown';

export interface LegalizationCase {
  id: number;
  source: 'sample' | 'user';
  /** legalizationRegions.ts의 slug (목록 외 지역은 'other') */
  regionSlug: string;
  /** 표시용 관할 지역명 (예: '서울 강남구', '경기 양평군') */
  regionName: string;
  /** 선택 입력 동·읍·면 (예: '역삼동', '양서면') — 지번·호수 미포함 */
  dong?: string;
  violationType: ViolationTypeId;
  answers: Answers;
  penaltyHistory: PenaltyHistoryId;
  /** 선택 입력 건물 규모·현황 요약 (예: '지상 4층, 4층 발코니 약 11㎡ 샤시 확장') */
  scaleNote?: string;
  verdict: Verdict;
  /** ISO 8601 타임스탬프 */
  createdAt: string;
}

export interface ViolationTypeInfo {
  id: ViolationTypeId;
  label: string;
  shortLabel: string;
  summary: string;
  requirements: string[];
  faq: Array<{ question: string; answer: string }>;
}

export const violationTypes: ViolationTypeInfo[] = [
  {
    id: 'veranda',
    label: '베란다·발코니 확장(샤시)',
    shortLabel: '베란다·발코니 확장',
    summary:
      '일조권 사선제한으로 꺾인 상층부 발코니·테라스나 기존 베란다에 샤시·지붕을 설치해 방·거실·창고로 확장한 유형입니다. 다세대·다가구주택에서 가장 흔하게 접수됩니다.',
    requirements: [
      '2023년 12월 31일 이전 완공 및 무단 확장 면적을 합산한 전용·연면적이 기준(다세대 전용 85㎡·다가구 660㎡·단독 165㎡/조례 최대 330㎡) 이하여야 합니다(법 §3①).',
      '확장 부위가 구조안전과 방화·피난에 현저한 지장을 주지 않아야 하며, 인접 대지 경계 침범이나 일조 피해 여부를 건축위원회가 심의합니다(법 §6①2).',
      '다세대주택의 공용 테라스·복도 등을 점유해 확장한 경우 집합건물법상 관리단 결의 등 대지·공용부분 사용권 증빙이 요구될 수 있습니다.',
    ],
    faq: [
      {
        question: '베란다 샤시 확장 면적도 전용면적 85㎡ 한도에 포함되나요?',
        answer:
          '예. 2023년 12월 31일 당시 기존 전용면적에 무단 확장 면적을 더한 값이 85㎡ 이하여야 신고 대상이 됩니다. 기준일 이후 일부를 철거해 85㎡ 이하로 맞춰도 대상이 되지 않습니다.',
      },
      {
        question: '다세대주택 한 세대만 베란다를 확장했는데 단독 신고가 가능한가요?',
        answer:
          '전유부분에 부속된 발코니 확장이라면 해당 세대만 단독으로 신고할 수 있습니다. 다만 외벽·공용 테라스 사용이 수반되면 관리단 동의서 필요 여부를 사전에 확인해야 합니다.',
      },
    ],
  },
  {
    id: 'rooftop',
    label: '옥탑방·옥상 증축',
    shortLabel: '옥탑방·옥상 증축',
    summary:
      '다가구·다세대·단독주택 옥상에 조립식 패널·경량철골·벽돌 등으로 방·창고·계단실 상부 공간을 무단 증축해 주거용으로 사용하는 유형입니다.',
    requirements: [
      '옥탑방 증축으로 다가구주택이 사실상 5개 층이 되더라도 국토교통부 가이드상 연면적 660㎡ 이하·주거용 50% 이상이면 신고 대상으로 검토할 수 있습니다(법 §3①).',
      '하중을 견딜 수 있는 구조안전성과 지붕·외벽의 방화 성능, 인접 대지 일조 침해 여부가 건축위원회 심의의 핵심 쟁점입니다(법 §6①2).',
      '다세대주택 옥상(공용부분)에 증축한 경우 늘어난 면적을 지분대로 배분했을 때 관련 세대의 전용면적이 85㎡ 이하인지와 공용부분 사용권 결의를 함께 검토합니다.',
    ],
    faq: [
      {
        question: '옥탑방을 올려 4층 건물이 5층이 되었는데도 신고할 수 있나요?',
        answer:
          '국토교통부 업무처리 가이드는 층수 초과가 발생하더라도 2023년 12월 31일 이전 완공·다가구 연면적 660㎡ 이하 등 요건을 충족하면 특별법 적용 대상으로 봅니다. 다만 구조안전과 일조 피해는 건축위원회 심의로 판단합니다.',
      },
      {
        question: '조립식 샌드위치패널 옥탑방도 그대로 통과되나요?',
        answer:
          '현장조사 시 구조안전과 방화·난연 성능 보강이 필요한지 확인합니다. 단열·방화 보강이나 난간 안전 조치 후 심의를 받는 사례가 많습니다.',
      },
    ],
  },
  {
    id: 'extension',
    label: '무단 증축(마당·계단실·다락 등)',
    shortLabel: '무단 증축',
    summary:
      '단독·다가구·다세대주택의 마당, 외부 계단실, 보일러실, 다락, 1층 후면 공지 등에 허가·신고 없이 면적을 늘려 지은 유형입니다.',
    requirements: [
      '2023년 12월 31일 당시 사실상 완공되어 있어야 하며, 무단 증축 면적을 포함한 전체 연면적(또는 세대 전용면적)이 특별법 상한 이하여야 합니다(법 §3①).',
      '단독주택은 기본 165㎡ 이하이나, 관할 지자체가 확대 조례를 제정한 지역(예: 양평군·성남시·부천시·파주시·이천시·평택시 등)은 330㎡ 이하까지 신고 대상이 됩니다.',
      '대지 경계선 침범이 없어야 하며, 건폐율 여유가 남아 있는 단독주택은 특별법 과태료(이행강제금 5회분)와 일반 추인허가 비용을 비교해 유리한 경로를 선택하는 것이 좋습니다.',
    ],
    faq: [
      {
        question: '마당에 지은 창고·보일러실도 주거용 양성화 대상인가요?',
        answer:
          '건물 전체 연면적의 50% 이상이 주거용으로 사용되고 기준일 이전 완공·면적 기준에 맞으면 부속 무단 증축 부분도 함께 정리 대상으로 검토할 수 있습니다.',
      },
      {
        question: '단독주택 연면적이 210㎡인데 신고가 가능한가요?',
        answer:
          '기본 상한은 165㎡이지만, 관할 시·군·구에 단독주택 330㎡ 확대 조례가 공포되어 있다면 신고 대상에 포함됩니다. 조례가 없는 지역이라면 일반 추인허가 가능 여부를 검토해야 합니다.',
      },
    ],
  },
  {
    id: 'shop-residential',
    label: '근린생활시설 주거 사용(근생빌라)',
    shortLabel: '근린생활시설 주거 사용',
    summary:
      '건축물대장상 1~2층 근린생활시설(상가·사무소)로 허가받았으나 취사·욕실 설비를 갖추고 사실상 주택으로 사용해 온 근생빌라 유형입니다.',
    requirements: [
      '2023년 12월 31일 이전부터 사실상 주택으로 사용했다는 객관적 증빙(전입세대열람내역, 임대차계약서, 재산세 주택분 과세내역, 전기·가스·수도 사용내역 등)이 필수입니다(법 §3①3).',
      '용도변경으로 주택 호수가 늘어나므로 피난·방화·내화·소방 강화 기준을 충족해야 합니다(법 §6①3).',
      '법정 부설주차장 추가 설치 또는 설치비용 납부 의무가 붙습니다(법 §7). 다만 종로구·양평군(면제), 성남시·파주시(1/2 완화), 부천시·이천시(설치비용 50% 감액) 등 지자체 특례 조례가 있는 경우 부담이 크게 줄어듭니다.',
    ],
    faq: [
      {
        question: '근생빌라는 주차장을 못 만들면 아예 양성화가 안 되나요?',
        answer:
          '물리적 주차면 확보가 어렵더라도 설치비용 납부로 갈음하거나, 관할 지자체의 부설주차장 완화·면제 조례를 적용받을 수 있습니다. 관할 시·군·구 조례 유무 확인이 첫 단계입니다.',
      },
      {
        question: '근생에서 주택으로 양성화하면 세금(주택 수)이 바뀌나요?',
        answer:
          '건축물대장이 주택으로 정리되면 향후 취득세·양도세·종부세 산정 시 주택 수에 반영될 수 있으므로, 다주택자는 세무 검토를 병행하는 것이 안전합니다.',
      },
    ],
  },
  {
    id: 'room-split',
    label: '방 쪼개기(세대수 증가)',
    shortLabel: '방 쪼개기(세대수 증가)',
    summary:
      '다가구·다세대주택에서 경계벽을 임의로 증설해 허가받은 가구·세대 수보다 많은 원룸·임대 호실로 분할한 무단 대수선 유형입니다.',
    requirements: [
      '기준일(2023년 12월 31일) 이전 분할 완공 및 면적 한도(다가구 660㎡·다세대 세대당 85㎡ 이하)를 충족해야 합니다(법 §3①).',
      '가구·세대 수 증가에 따라 경계벽 내화구조, 층간·복도 피난 동선, 소화기·단독경보형감지기 등 강화된 피난·방화·소방 기준을 갖춰야 합니다(법 §6①3).',
      '증가한 가구·세대 수에 비례한 부설주차장 확보 또는 설치비용 납부가 핵심 변수이며, 관할 지자체 주차장 특례 조례 적용 여부를 반드시 확인해야 합니다(법 §7).',
    ],
    faq: [
      {
        question: '방 쪼개기 세대가 많아 주차장 비용이 부담되면 어떻게 하나요?',
        answer:
          '관할 지자체의 주차장 설치 면제·1/2 완화·설치비용 50% 감액 조례를 우선 확인하고, 일부 호실 원상복구 후 잔여 호실만 정리하는 혼합 전략도 비교 검토합니다.',
      },
      {
        question: '세대 간 경계벽이 석고보드 가벽이면 심의를 통과할 수 있나요?',
        answer:
          '경계벽 방화·차음 기준과 피난 복도 폭, 소방 설비 기준 충족 여부가 심의 대상이므로 현장조사 단계에서 필요한 최소 보강 공사를 산출해 진행합니다.',
      },
    ],
  },
  {
    id: 'piloti',
    label: '필로티(1층 주차장) 전용',
    shortLabel: '필로티(1층 주차장) 전용',
    summary:
      '1층 필로티 주차장 공간에 벽체·출입문을 설치해 방·창고·근린생활공간 등으로 무단 증축 또는 전용한 유형입니다.',
    requirements: [
      '전용 부위를 포함한 면적이 특별법 한도(다세대 85㎡·다가구 660㎡ 이하)에 들고 2023년 12월 31일 이전 완공되어야 합니다(법 §3①).',
      '1층 주차장 구획을 침해한 경우 주차장법상 부설주차장 용도변경 위반이 동반되어 일반 무단증축보다 심사 난이도가 높습니다.',
      '필로티 기둥 주변 방화·피난 동선 확보와 대체 주차장 또는 주차장 특례 조례 적용 가능성을 건축사 현장조사 단계에서 정밀 검토해야 합니다(법 §6①2·§7).',
    ],
    faq: [
      {
        question: '필로티 주차장을 막아 만든 1층 원룸도 양성화가 되나요?',
        answer:
          '주거용 무단증축에 해당하고 기준일·면적 요건을 충족하면 신고 검토 대상이 되지만, 법정 주차 대수 부족과 1층 피난 동선 문제로 심의가 까다롭습니다. 부설주차장 확보 대안을 먼저 검토해야 합니다.',
      },
      {
        question: '필로티 전용이 주차장법 위반으로만 판단되면 어떻게 되나요?',
        answer:
          '주거용 특정건축물 요건에 해당하지 않거나 주차 대수 미달 해소가 불가능한 경우, 1층 침범 부분만 원상복구하고 나머지 위반 부위만 정리하는 방안을 비교해야 합니다.',
      },
    ],
  },
  {
    id: 'structural',
    label: '무단 대수선·구조변경',
    shortLabel: '무단 대수선·구조변경',
    summary:
      '허가·신고 없이 내력벽·계단·외벽 마감·지붕틀을 변경하거나 다락·계단실 구조를 개조해 사용하는 유형입니다.',
    requirements: [
      '2023년 12월 31일 당시 사실상 완공된 주거용 특정건축물(연면적 50% 이상 주거용)이어야 합니다(법 §2①2·§3①).',
      '내력벽 철거·개구부 신설·계단 이설 등이 포함된 경우 구조안전 확인서 또는 보강 검토가 건축위원회 심의의 핵심입니다(법 §6①2).',
      '가구·세대 수 증가가 동반되지 않은 순수 대수선이라면 주차장 추가 의무는 붙지 않으나, 방화·피난·구조 안전성 입증이 관건입니다.',
    ],
    faq: [
      {
        question: '내력벽을 일부 건드린 경우에도 특별법 신고가 가능한가요?',
        answer:
          '가능할 수 있으나 구조안전성 검토가 필수입니다. 건축사 현장조사 시 구조기술사 검토 및 철골 보강 등이 필요한지 사전에 확인합니다.',
      },
      {
        question: '대수선 위반은 일반 추인허가와 특별법 중 무엇이 유리한가요?',
        answer:
          '현행 건축법 기준에 맞출 수 있는 경미한 대수선은 일반 추인허가가 과태료(이행강제금 5회분) 부담 없이 유리할 수 있으므로 두 경로의 총비용을 비교해 결정합니다.',
      },
    ],
  },
  {
    id: 'other',
    label: '기타 주거용 위반건축물',
    shortLabel: '기타 위반건축물',
    summary:
      '복합 위반, 사용승인 미필, 가설건축물 주거 전환 등 다양한 형태의 주거용 위반건축물 사전 검토 유형입니다.',
    requirements: [
      '2023년 12월 31일 이전 사실상 완공 및 건물 전체 연면적의 50% 이상 주거용 사용 여부가 기본 전제입니다(법 §2①2·§3①).',
      '다세대 세대당 전용 85㎡, 다가구 연면적 660㎡, 단독 165㎡(조례 확대 시 최대 330㎡) 이하 기준과 제외구역 해당 여부를 먼저 확인합니다(법 §3①·②).',
      '복합 위반이 있는 경우 특별법 신고 가능 부분과 원상복구·일반 추인허가가 필요한 부분을 분리 설계하는 전략이 효과적입니다.',
    ],
    faq: [
      {
        question: '건축물대장에 아직 위반건축물 표기가 없는데도 신고할 수 있나요?',
        answer:
          '예. 단속 이력이 없는 자진 신고 건도 2023년 12월 31일 이전 완공을 항공사진·과세내역·공사자료 등으로 입증하면 신고할 수 있습니다.',
      },
      {
        question: '여러 위반 항목이 섞여 있으면 일부만 양성화할 수 있나요?',
        answer:
          '건축물 전체 기준에 부합하도록 위반 내용을 정리해야 하므로, 양성화 가능 부위와 원상복구 대상 부위를 현장 실측 후 함께 설계하는 것이 원칙입니다.',
      },
    ],
  },
];

export const violationTypeMap: Record<ViolationTypeId, ViolationTypeInfo> = Object.fromEntries(
  violationTypes.map((item) => [item.id, item]),
) as Record<ViolationTypeId, ViolationTypeInfo>;

export const isValidViolationType = (value: string): value is ViolationTypeId =>
  value in violationTypeMap;

export const penaltyHistoryLabels: Record<PenaltyHistoryId, string> = {
  none: '이행강제금 부과 이력 없음 (자진 신고)',
  partial: '이행강제금 1~4회 납부 이력 있음',
  fivePlus: '이행강제금 5회 이상 납부 완료',
  unknown: '부과 이력 확인 필요',
};

export const isValidPenaltyHistory = (value: string): value is PenaltyHistoryId =>
  value in penaltyHistoryLabels;

export const verdictDisplay: Record<
  Verdict,
  { label: string; shortLabel: string; badgeClass: string; panelClass: string }
> = {
  likely: {
    label: '양성화 가능성 높음',
    shortLabel: '가능성 높음',
    badgeClass: 'border border-emerald-700/30 bg-emerald-50 text-emerald-800',
    panelClass: 'border-emerald-700 bg-emerald-50',
  },
  check: {
    label: '추가 확인 필요',
    shortLabel: '확인 필요',
    badgeClass: 'border border-amber-700/30 bg-amber-50 text-amber-800',
    panelClass: 'border-amber-600 bg-amber-50',
  },
  hard: {
    label: '신고 어려움',
    shortLabel: '신고 어려움',
    badgeClass: 'border border-red-700/30 bg-red-50 text-red-800',
    panelClass: 'border-red-700 bg-red-50',
  },
};

export const buildingTypeLabels: Record<string, string> = {
  multi: '다세대주택(빌라)',
  multiFamily: '다가구주택(원룸 건물 등)',
  single: '단독주택',
  other: '연립주택·상가·사무실 등 비대상 용도',
  unknown: '건물 유형 확인 필요',
};

const completionLabels: Record<string, string> = {
  before: '2023년 12월 31일 이전 완공',
  mixed: '2023년 말 이전 + 2024년 이후 공사 혼재',
  after: '2024년 이후 시공',
  unknown: '완공 시점 증빙 확인 필요',
};

const residentialLabels: Record<string, string> = {
  half: '전체 연면적의 50% 이상 주거용',
  less: '주거용 비율 50% 미만',
  unknown: '층별 주거용 면적 비율 확인 필요',
};

const changeLabels: Record<string, string> = {
  none: '해당 없음 (일반 무단증축·대수선)',
  shop: '근린생활시설의 주거용 사용 (근생빌라)',
  split: '벽체 분할·세대수 증가 (방 쪼개기)',
  both: '근생빌라 + 방 쪼개기 모두 해당',
  unknown: '대장 용도·세대수 대조 확인 필요',
};

const zoneLabels: Record<string, string> = {
  none: '제외구역 해당 없음',
  redevelopment: '재개발·재건축 정비구역 / 도시개발구역',
  restricted: '개발제한구역 / 군사시설 보호구역',
  excluded: '도시계획시설 부지·접도구역·보전산지 등 제외구역',
  unknown: '토지이용계획 확인 필요',
};

export const formatAreaAnswer = (type: string | undefined, area: string | undefined): string => {
  if (!area || area === 'unknown') return '실측 면적 확인 필요';
  if (type === 'multi') return area === 'within' ? '세대 전용면적 85㎡ 이하' : '세대 전용면적 85㎡ 초과';
  if (type === 'multiFamily') return area === 'within' ? '건물 연면적 660㎡ 이하' : '건물 연면적 660㎡ 초과';
  if (type === 'single') {
    if (area === 'within') return '연면적 165㎡ 이하';
    if (area === 'ordinance') return '연면적 165㎡ 초과 330㎡ 이하 (조례 확대 구간)';
    return '연면적 330㎡ 초과';
  }
  return '건물 유형 확정 후 면적 판정';
};

export const casePath = (id: number | string) => `/cases/${id}`;

export const buildCaseLocationLabel = (item: Pick<LegalizationCase, 'regionName' | 'dong'>): string =>
  item.dong ? `${item.regionName} ${item.dong}` : item.regionName;

export const buildCaseTitle = (
  item: Pick<LegalizationCase, 'regionName' | 'dong' | 'violationType'>,
): string => {
  const location = buildCaseLocationLabel(item);
  const violation = violationTypeMap[item.violationType]?.label ?? '위반건축물';
  return `${location} ${violation} 양성화 진단`;
};

export type RequirementStatus = 'pass' | 'check' | 'fail';

export interface RequirementRow {
  label: string;
  basis: string;
  status: RequirementStatus;
  detail: string;
}

export interface CaseReport {
  title: string;
  locationLabel: string;
  violation: ViolationTypeInfo;
  buildingTypeLabel: string;
  areaLabel: string;
  verdict: Verdict;
  verdictInfo: (typeof verdictDisplay)[Verdict];
  findings: Finding[];
  situationFacts: Array<{ label: string; value: string }>;
  situationNarrative: string;
  requirementRows: RequirementRow[];
  diagnosticCommentary: string;
  penaltyGuidance: string;
  procedureSteps: Array<{ step: string; title: string; detail: string }>;
}

const standardProcedureSteps: Array<{ step: string; title: string; detail: string }> = [
  {
    step: '1단계',
    title: '사전 진단 · 대장 대조',
    detail:
      '건축물대장·토지이용계획·항공사진으로 특별법 대상 요건(§3)과 관할 지자체 조례 특례, 일반 추인허가 대비 유불리를 검토합니다. 사전 검토 단계는 관청에 노출되지 않습니다.',
  },
  {
    step: '2단계',
    title: '현장 실측 · 설계도서·현장조사서 작성',
    detail:
      '건축사가 현장을 실측해 배치도·평면도·입면도·단면도와 현장조사서를 작성합니다(§4① 필수 첨부 서류). 구조·방화·피난 보강이 필요한 부분도 이 단계에서 정리합니다.',
  },
  {
    step: '3단계',
    title: '세움터 · 관할 지자체 신고 접수',
    detail:
      '2026년 12월 17일부터 2028년 6월 16일까지(18개월 한시) 관할 시장·군수·구청장 또는 세움터로 신고합니다. 기한 내 접수된 건은 유효기간 만료 후에도 계속 적용됩니다.',
  },
  {
    step: '4단계',
    title: '건축위원회 심의 → 사용승인서 발급',
    detail:
      '구조안전·위생·방화·일조 및 강화 요건 충족 여부를 건축위원회가 심의하며, 요건 적합 시 신고일부터 30일 이내 사용승인서를 발급합니다(§6①).',
  },
  {
    step: '5단계',
    title: '과태료 정산 · 건축물대장 위반 표기 해제',
    detail:
      '이행강제금 5회분 상당의 과태료(기납부분 차감 규칙 적용) 정산과 함께 건축물대장의 위반건축물 표기가 정리되어 반복 부과가 종료됩니다(§9).',
  },
];

const buildPenaltyGuidance = (history: PenaltyHistoryId): string => {
  switch (history) {
    case 'none':
      return '이행강제금 부과 이력이 없는 자진 신고 건은 이행강제금 5회분에 상당하는 과태료 1회 납부가 원칙입니다(법 §9①). 다만 2027년 2월 12일부터 최초 시정명령 건의 반복 부과 의무화·연차별 가중이 시행되므로, 장기 유지 시 누적 이행강제금과 총부담을 반드시 비교해 보시기 바랍니다.';
    case 'partial':
      return '이행강제금을 1~4회 납부했고 이후 추가 위반내용이 없다면, 5회분 상당 과태료에서 현 소유자가 이미 납부한 이행강제금을 차감한 잔액만 납부합니다(법 §9②). 추가 위반이 발생한 경우에는 차감 없이 5회분이 부과됩니다.';
    case 'fivePlus':
      return '현 소유자 기준으로 이행강제금을 5회 이상 납부했고 이후 추가 위반내용이 없다면 별도 과태료는 0원입니다(법 §9②). 건축사 현장조사·설계도서 작성비와 필요한 보강 공사비만 확인하면 되므로 양성화 실익이 매우 높습니다.';
    default:
      return '특별법 과태료는 이행강제금 5회분 상당이며, 현 소유자의 기납부 이력과 추가 위반 여부에 따라 차감 또는 0원이 될 수 있습니다(법 §9). 건축물대장 변동사항과 지자체 고지서 이력을 확인해 정확한 정산액을 산출해야 합니다.';
  }
};

export const buildCaseReport = (
  item: LegalizationCase,
  region?: RegionCheckContext,
): CaseReport => {
  const violation = violationTypeMap[item.violationType] ?? violationTypeMap.other;
  const locationLabel = buildCaseLocationLabel(item);
  const title = buildCaseTitle(item);
  const evaluated = evaluateAnswers(item.answers, region);
  const verdict = evaluated?.verdict ?? item.verdict;
  const findings = evaluated?.findings ?? [];
  const verdictInfo = verdictDisplay[verdict];

  const buildingTypeLabel = buildingTypeLabels[item.answers.type ?? 'unknown'] ?? '건물 유형 확인 필요';
  const areaLabel = formatAreaAnswer(item.answers.type, item.answers.area);
  const completionLabel = completionLabels[item.answers.completion ?? 'unknown'] ?? '확인 필요';
  const residentialLabel = residentialLabels[item.answers.residential ?? 'unknown'] ?? '확인 필요';
  const changeLabel = changeLabels[item.answers.change ?? 'none'] ?? '확인 필요';
  const zoneLabel = zoneLabels[item.answers.zone ?? 'unknown'] ?? '확인 필요';

  const situationFacts: Array<{ label: string; value: string }> = [
    { label: '위반 유형', value: violation.label },
    { label: '관할 지역', value: locationLabel },
    { label: '건물 유형', value: buildingTypeLabel },
    { label: '기준일 면적 구간', value: areaLabel },
    { label: '완공 시점', value: completionLabel },
    { label: '주거용 비율', value: residentialLabel },
    { label: '근생·방쪼개기 여부', value: changeLabel },
    { label: '토지 제외구역', value: zoneLabel },
    { label: '이행강제금 이력', value: penaltyHistoryLabels[item.penaltyHistory] },
    ...(item.scaleNote ? [{ label: '규모·현황 메모', value: item.scaleNote }] : []),
    ...(region?.verifiedOrdinance
      ? [{ label: '관할 특례 조례', value: region.verifiedOrdinance.title }]
      : []),
  ];

  const narrativeParts = [
    `${locationLabel} 소재 ${buildingTypeLabel}의 「${violation.label}」 양성화 자가진단 사례입니다.`,
    item.scaleNote ? `현황은 ${item.scaleNote.replace(/\.$/, '')}으로 접수되었습니다.` : null,
    `입력 기준으로 ${completionLabel}, ${areaLabel}, ${residentialLabel} 조건에 해당하며, ${zoneLabel}로 확인됩니다.`,
    region?.verifiedOrdinance
      ? `관할 ${region.officeName}에는 「${region.verifiedOrdinance.title}」가 공포되어 있어 해당 특례 기준을 판정에 함께 반영했습니다.`
      : region
        ? `관할은 ${region.officeName}(${region.department})이며, 착수 전 최신 조례 공포 현황과 건축물대장 대조가 필요합니다.`
        : null,
  ].filter(Boolean);

  // 법령 요건별 검토 행 구성
  const completionStatus: RequirementStatus =
    item.answers.completion === 'before'
      ? 'pass'
      : item.answers.completion === 'after'
        ? 'fail'
        : 'check';

  const typeAndAreaStatus: RequirementStatus = (() => {
    if (item.answers.type === 'other' || item.answers.area === 'over') return 'fail';
    if (item.answers.type === 'unknown' || !item.answers.area || item.answers.area === 'unknown') {
      return 'check';
    }
    if (item.answers.type === 'single' && item.answers.area === 'ordinance') {
      return region?.verifiedOrdinance?.detachedMaxSqm === 330 ? 'pass' : 'check';
    }
    return 'pass';
  })();

  const residentialStatus: RequirementStatus =
    item.answers.residential === 'half'
      ? 'pass'
      : item.answers.residential === 'less'
        ? 'fail'
        : 'check';

  const zoneStatus: RequirementStatus =
    item.answers.zone === 'none'
      ? 'pass'
      : item.answers.zone === 'excluded'
        ? 'fail'
        : 'check';

  const strengthenedStatus: RequirementStatus =
    item.answers.change === 'none' ? 'pass' : 'check';

  const requirementRows: RequirementRow[] = [
    {
      label: '기준일 완공 요건 (2023.12.31 이전)',
      basis: '법 제3조 제1항',
      status: completionStatus,
      detail: completionLabel,
    },
    {
      label: '건물 유형 및 규모 상한',
      basis: '법 제3조 제1항 제1~2호',
      status: typeAndAreaStatus,
      detail: `${buildingTypeLabel} · ${areaLabel}`,
    },
    {
      label: '연면적 50% 이상 주거용 사용',
      basis: '법 제2조 제1항 제2호',
      status: residentialStatus,
      detail: residentialLabel,
    },
    {
      label: '제외구역 해당 여부',
      basis: '법 제3조 제2항',
      status: zoneStatus,
      detail: zoneLabel,
    },
    {
      label: '근생빌라·방쪼개기 강화 요건 (피난·소방·주차장)',
      basis: '법 제6조 제1항 제3호 · 제7조',
      status: strengthenedStatus,
      detail:
        item.answers.change === 'none'
          ? '강화 요건 비대상 (일반 구조·방화·일조 심의 적용)'
          : region?.verifiedOrdinance?.parkingRelief && region.verifiedOrdinance.parkingRelief !== 'none'
            ? `${changeLabel} — ${region.name} 주차장 특례 조례 반영 필요`
            : `${changeLabel} — 피난·소방 및 부설주차장 기준 확인 필요`,
    },
  ];

  const diagnosticCommentary = (() => {
    if (verdict === 'likely') {
      return `「특정건축물 정리에 관한 특별조치법」(법률 제21820호) 기준일, 건물 유형·면적 상한, 주거용 비율, 제외구역 요건이 모두 신고 가능 범위에 들어옵니다. 2023년 12월 31일 이전 완공을 입증할 자료(항공사진·재산세 고지서·공사 내역 등)를 정리한 뒤 건축사 현장 실측과 구조안전·방화·일조 검토를 거쳐 2028년 6월 16일 이전 세움터 신고를 진행하는 방향이 유리합니다.`;
    }
    if (verdict === 'check') {
      return `기본 대상 요건에는 근접해 있으나, 위 점검표에서 ‘확인 필요’로 표시된 쟁점(완공 증빙, 조례 확대 여부, 근생빌라·방쪼개기 피난·소방·주차장 기준, 또는 구역 예외 인정 여부)을 착수 전에 먼저 검증해야 합니다. 건축물대장과 토지이용계획, 현장 실측 도면을 대조하면 특별법 신고와 일반 추인허가·일부 원상복구 중 가장 비용 효율적인 경로를 확정할 수 있습니다.`;
    }
    return `입력된 조건으로는 「특정건축물 정리에 관한 특별조치법」 신고 대상에서 제외될 가능성이 높습니다. 다만 기준일 면적 산정 오류나 용도 해석 차이가 있는 경우도 적지 않으므로, 건축물대장·실측 면적을 재확인하고 특별법 적용이 어렵다면 건축법상 일반 추인허가(건폐율·용적률 여유 시) 또는 부분 원상복구 후 위반건축물 표기 해제 절차를 검토해야 합니다.`;
  })();

  return {
    title,
    locationLabel,
    violation,
    buildingTypeLabel,
    areaLabel,
    verdict,
    verdictInfo,
    findings,
    situationFacts,
    situationNarrative: narrativeParts.join(' '),
    requirementRows,
    diagnosticCommentary,
    penaltyGuidance: buildPenaltyGuidance(item.penaltyHistory),
    procedureSteps: standardProcedureSteps,
  };
};

/**
 * 초기 방문자가 참고할 수 있도록 대표 위반 유형·주요 지역·관할 조례 특례·불가 경계 사례까지
 * 균형 있게 구성한 표준 대표 진단 케이스 12건 (#1~#12).
 * 사용자 실시간 접수 케이스는 Cloudflare D1에서 #101부터 자동 부여된다.
 */
export const sampleCases: LegalizationCase[] = [
  {
    id: 12,
    source: 'sample',
    regionSlug: 'seongbuk-gu',
    regionName: '서울 성북구',
    dong: '정릉동',
    violationType: 'rooftop',
    answers: {
      type: 'multiFamily',
      completion: 'after',
      area: 'within',
      residential: 'half',
      change: 'none',
      zone: 'none',
    },
    penaltyHistory: 'none',
    scaleNote: '지상 3층 다가구주택, 2024년 상반기 옥상 약 16㎡ 패널 증축',
    verdict: 'hard',
    createdAt: '2026-12-21T02:15:00Z',
  },
  {
    id: 11,
    source: 'sample',
    regionSlug: 'seongnam-si',
    regionName: '경기 성남시',
    dong: '수정구 태평동',
    violationType: 'extension',
    answers: {
      type: 'multi',
      completion: 'before',
      area: 'over',
      residential: 'half',
      change: 'none',
      zone: 'none',
    },
    penaltyHistory: 'partial',
    scaleNote: '다세대주택 4층 테라스 증축 합산 전용 92㎡(기준일 85㎡ 초과)',
    verdict: 'hard',
    createdAt: '2026-12-22T05:30:00Z',
  },
  {
    id: 10,
    source: 'sample',
    regionSlug: 'michuhol-gu',
    regionName: '인천 미추홀구',
    dong: '주안동',
    violationType: 'structural',
    answers: {
      type: 'multiFamily',
      completion: 'before',
      area: 'within',
      residential: 'half',
      change: 'none',
      zone: 'none',
    },
    penaltyHistory: 'partial',
    scaleNote: '지상 4층 연면적 약 480㎡ 다가구주택, 외부 계단실 지붕 및 벽체 대수선',
    verdict: 'likely',
    createdAt: '2026-12-24T01:40:00Z',
  },
  {
    id: 9,
    source: 'sample',
    regionSlug: 'yeongdeungpo-gu',
    regionName: '서울 영등포구',
    dong: '대림동',
    violationType: 'rooftop',
    answers: {
      type: 'multi',
      completion: 'before',
      area: 'within',
      residential: 'half',
      change: 'none',
      zone: 'none',
    },
    penaltyHistory: 'fivePlus',
    scaleNote: '지상 4층 빌라 최상층 옥탑 방 약 14㎡ 증축(합산 전용 74㎡)',
    verdict: 'likely',
    createdAt: '2026-12-25T06:10:00Z',
  },
  {
    id: 8,
    source: 'sample',
    regionSlug: 'bucheon-si',
    regionName: '경기 부천시',
    dong: '심곡동',
    violationType: 'veranda',
    answers: {
      type: 'multi',
      completion: 'before',
      area: 'within',
      residential: 'half',
      change: 'none',
      zone: 'none',
    },
    penaltyHistory: 'partial',
    scaleNote: '지상 5층 다세대주택 5층 일조권 꺾임부 베란다 약 9.5㎡ 샤시 확장',
    verdict: 'likely',
    createdAt: '2026-12-26T04:20:00Z',
  },
  {
    id: 7,
    source: 'sample',
    regionSlug: 'yangpyeong-gun',
    regionName: '경기 양평군',
    dong: '양서면',
    violationType: 'extension',
    answers: {
      type: 'single',
      completion: 'before',
      area: 'ordinance',
      residential: 'half',
      change: 'none',
      zone: 'none',
    },
    penaltyHistory: 'none',
    scaleNote: '지상 2층 단독주택, 데크 상부·다용도실 약 24㎡ 증축(합산 연면적 218㎡ · 양평군 330㎡ 확대 조례 구간)',
    verdict: 'likely',
    createdAt: '2026-12-27T07:05:00Z',
  },
  {
    id: 6,
    source: 'sample',
    regionSlug: 'songpa-gu',
    regionName: '서울 송파구',
    dong: '석촌동',
    violationType: 'piloti',
    answers: {
      type: 'multi',
      completion: 'before',
      area: 'within',
      residential: 'half',
      change: 'split',
      zone: 'none',
    },
    penaltyHistory: 'partial',
    scaleNote: '지상 5층 8세대 다세대주택, 1층 필로티 일부 약 15㎡ 주거 공간 전용',
    verdict: 'check',
    createdAt: '2026-12-28T03:45:00Z',
  },
  {
    id: 5,
    source: 'sample',
    regionSlug: 'gwanak-gu',
    regionName: '서울 관악구',
    dong: '신림동',
    violationType: 'room-split',
    answers: {
      type: 'multiFamily',
      completion: 'before',
      area: 'within',
      residential: 'half',
      change: 'split',
      zone: 'none',
    },
    penaltyHistory: 'fivePlus',
    scaleNote: '지상 4층 연면적 약 410㎡ 다가구주택, 기존 8가구에서 12가구로 가벽 분할',
    verdict: 'check',
    createdAt: '2026-12-29T08:15:00Z',
  },
  {
    id: 4,
    source: 'sample',
    regionSlug: 'mapo-gu',
    regionName: '서울 마포구',
    dong: '연남동',
    violationType: 'rooftop',
    answers: {
      type: 'multiFamily',
      completion: 'before',
      area: 'within',
      residential: 'half',
      change: 'none',
      zone: 'none',
    },
    penaltyHistory: 'partial',
    scaleNote: '지상 3층 연면적 약 340㎡ 다가구주택, 옥상 조립식 패널 약 22㎡ 주거 증축',
    verdict: 'likely',
    createdAt: '2026-12-30T02:50:00Z',
  },
  {
    id: 3,
    source: 'sample',
    regionSlug: 'yangcheon-gu',
    regionName: '서울 양천구',
    dong: '목동',
    violationType: 'veranda',
    answers: {
      type: 'multi',
      completion: 'before',
      area: 'within',
      residential: 'half',
      change: 'none',
      zone: 'none',
    },
    penaltyHistory: 'none',
    scaleNote: '지상 5층 다세대주택 4층 베란다 약 11.2㎡ 샤시 확장(합산 전용 69㎡)',
    verdict: 'likely',
    createdAt: '2026-12-31T05:10:00Z',
  },
  {
    id: 2,
    source: 'sample',
    regionSlug: 'jongno-gu',
    regionName: '서울 종로구',
    dong: '부암동',
    violationType: 'shop-residential',
    answers: {
      type: 'multi',
      completion: 'before',
      area: 'within',
      residential: 'half',
      change: 'shop',
      zone: 'none',
    },
    penaltyHistory: 'partial',
    scaleNote: '지상 4층 다세대주택 2층 근린생활시설(전용 54㎡) 주거 사용 · 종로구 주차장 면제 조례 적용',
    verdict: 'check',
    createdAt: '2027-01-01T04:00:00Z',
  },
  {
    id: 1,
    source: 'sample',
    regionSlug: 'gangnam-gu',
    regionName: '서울 강남구',
    dong: '역삼동',
    violationType: 'shop-residential',
    answers: {
      type: 'multi',
      completion: 'before',
      area: 'within',
      residential: 'half',
      change: 'shop',
      zone: 'none',
    },
    penaltyHistory: 'partial',
    scaleNote: '지상 5층 빌라 2층 근린생활시설(전용 62㎡) 2020년부터 주거 사용 중',
    verdict: 'check',
    createdAt: '2027-01-02T01:30:00Z',
  },
];

export const SAMPLE_CASE_COUNT = sampleCases.length;

export const findSampleCase = (id: number): LegalizationCase | undefined =>
  sampleCases.find((item) => item.id === id);

/** 1981년~2026년 5차례 특정건축물 양성화 특별조치법 연혁 */
export interface LegalizationHistoryEntry {
  round: string;
  period: string;
  duration: string;
  cutoffDate: string;
  lawTitle: string;
  headline: string;
  target: string;
  background: string;
  outcome: string;
  isCurrent?: boolean;
}

export const legalizationHistory: LegalizationHistoryEntry[] = [
  {
    round: '1차 양성화',
    period: '1981.12 ~ 1985.06',
    duration: '42개월',
    cutoffDate: '1981.12.31 이전',
    lawTitle: '특정건축물 정리에 관한 특별조치법 (제정)',
    headline: '최초 양성화 특별법 제정',
    target: '1981년 12월 31일 이전 완공된 주거용 특정건축물',
    background:
      '1970년대 급격한 도시화 과정에서 주택 수요가 폭증하며 인허가를 거치지 못한 무허가·위반 주택이 대량 발생했습니다.',
    outcome:
      '수만 동의 무허가 주택을 합법화하며 이후 약 10년 주기 양성화 정책과 건축물 관리 체계의 기틀을 마련했습니다.',
  },
  {
    round: '2차 양성화',
    period: '2000.03 ~ 2000.12',
    duration: '9개월',
    cutoffDate: '1998.12.31 이전',
    lawTitle: '특정건축물 정리에 관한 특별조치법 (재제정)',
    headline: 'IMF 외환위기 이후 서민 주거 안정',
    target: '1998년 12월 31일 이전 완공된 주거용 건축물',
    background:
      '외환위기 이후 경기 침체 속에서 15년간 누적된 소규모 위반주택의 재산권과 서민 주거 안정이 과제로 떠올랐습니다.',
    outcome:
      '9개월 단기 시행으로 서민 주거 안정과 소규모 주택 거래 정상화에 기여했습니다.',
  },
  {
    round: '3차 양성화',
    period: '2006.02 ~ 2007.02',
    duration: '12개월',
    cutoffDate: '2003.12.31 이전',
    lawTitle: '특정건축물 정리에 관한 특별조치법',
    headline: '구조안전·방화 심사 기준 정립',
    target: '2003년 12월 31일 이전 완공된 주거용 특정건축물',
    background:
      '다세대·다가구주택 보급 확대와 함께 베란다 확장·옥탑방 증축 등 소규모 무단 증축이 누적되었습니다.',
    outcome:
      '건축사의 현장조사서와 건축위원회 구조안전·방화 심의를 전제로 한 양성화 심사 구조가 정착되었습니다.',
  },
  {
    round: '4차 양성화',
    period: '2014.01 ~ 2015.01',
    duration: '12개월',
    cutoffDate: '2012.12.31 이전',
    lawTitle: '특정건축물 정리에 관한 특별조치법',
    headline: '전국 26,924동 양성화 · 자진 신고 활성화',
    target: '2012년 12월 31일 이전 완공된 주거용 특정건축물',
    background:
      '이행강제금 부과에도 원상복구가 어렵거나 위반 사실을 모르고 매수한 선의의 소유자 구제 요구가 커졌습니다.',
    outcome:
      '전국 약 26,924동이 사용승인을 받았으며, 다수 지자체에서 단속 건보다 자진 신고 건수가 더 많았습니다.',
  },
  {
    round: '5차 양성화 (시행 중)',
    period: '2026.12.17 ~ 2028.06.16',
    duration: '18개월',
    cutoffDate: '2023.12.31 이전',
    lawTitle: '특정건축물 정리에 관한 특별조치법 (법률 제21820호)',
    headline: '12년 만의 5차 특별법 · 근생빌라·방쪼개기 포함',
    target:
      '2023년 12월 31일 이전 완공·연면적 50% 이상 주거용 — 다세대 전용 85㎡·다가구 660㎡·단독 165㎡(조례 최대 330㎡) 이하 및 근생빌라',
    background:
      '4차 시행 이후 12년간 누적된 빌라 발코니 확장·옥탑방·근생빌라·방쪼개기 문제와 전세사기 피해주택 정리가 시급해졌습니다.',
    outcome:
      '2026년 12월 17일 시행되어 2028년 6월 16일까지 18개월 한시 접수 중입니다. 2027년 2월 12일부터는 건축법 개정으로 이행강제금 반복 부과 의무화·가중이 강화됩니다.',
    isCurrent: true,
  },
];

export const legalizationHistoryTakeaways: Array<{ title: string; body: string }> = [
  {
    title: '약 10~12년 주기의 한시 기회',
    body: '1981년 이후 4차례 모두 9~42개월 한시법으로만 열렸습니다. 이번 5차 특별법도 2028년 6월 16일 이후에는 신규 접수가 종료됩니다.',
  },
  {
    title: '2027년 2월 이행강제금 가중 시행',
    body: '2027년 2월 12일 이후 최초 시정명령 건부터 연 1회 이상 조사와 반복 부과 의무화·연차별 가중이 적용되어 미조치 유지 부담이 커집니다.',
  },
  {
    title: '지자체 조례에 따라 비용·대상 차이',
    body: '단독주택 330㎡ 확대(양평·성남·부천·파주·이천·평택 등)와 주차장 완화·면제(종로·양평·성남·부천·파주·이천 등)는 관할 지자체마다 다릅니다.',
  },
  {
    title: '사전 검토는 관청에 노출되지 않음',
    body: '자가진단과 건축사 사전 검토 단계는 지자체 신고가 아니므로, 과태료·주차장 비용·일반 추인허가 가능성을 먼저 비교한 뒤 신고 여부를 결정할 수 있습니다.',
  },
];

export const formatRelativeKoreanTime = (isoDate: string, nowMs: number = Date.now()): string => {
  const timestamp = Date.parse(isoDate);
  if (Number.isNaN(timestamp)) return isoDate.slice(0, 10);
  const diffMs = nowMs - timestamp;
  if (diffMs < 0) return isoDate.slice(0, 10);

  const minutes = Math.floor(diffMs / 60_000);
  if (minutes < 1) return '방금 전';
  if (minutes < 60) return `${minutes}분 전`;

  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}시간 전`;

  const days = Math.floor(hours / 24);
  if (days === 1) return '어제';
  if (days <= 14) return `${days}일 전`;

  return isoDate.slice(0, 10);
};

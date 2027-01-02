// 전국 지역별 불법건축물(위반건축물) 양성화 프로그래매틱 SEO 데이터.
// 법령 기준: 「특정건축물 정리에 관한 특별조치법」(법률 제21820호, 2026-12-17 시행, 2028-06-16 신고 기한).
// 원칙: 미확인 전화번호·조례 번호·통계 수치는 추측 입력하지 않고, 1차 확인된 공식 정보와
// 관할 지자체 자치법규 검색 링크·지역별 건축/토지 특성 중심으로 구성한다.

import { legalization } from './legalization';
import {
  regionEnrichmentBySlug,
  type RegionLocalReference,
} from './legalizationRegionEnrichment';

export type { CalculatorViolationId, RegionLocalReference } from './legalizationRegionEnrichment';

export type MetroGroup = '서울' | '경기' | '인천' | '지방 주요 권역';

export type HousingProfile =
  | 'high-value-mixed'
  | 'urban-villa'
  | 'redevelopment-old'
  | 'suburban-newtown'
  | 'rural-detached';

export type ParkingReliefType = 'exempt' | 'half' | 'cost-half' | 'none';

export interface RegionViolationItem {
  type: string;
  scenario: string;
  keyCheck: string;
}

export interface RegionFaqItem {
  question: string;
  answer: string;
}

export interface VerifiedOrdinance {
  title: string;
  summary: string;
  href: string;
  /** 1차 공식 출처 확인 기준일 (YYYY-MM-DD) */
  checkedAt?: string;
  /** 조례상 단독주택 연면적 상한 (기본 165, 조례 확대 시 330) */
  detachedMaxSqm?: 165 | 330;
  /** 근생빌라·방쪼개기 부설주차장 특례 유형 */
  parkingRelief?: ParkingReliefType;
}

export interface LegalizationRegion {
  /** URL 슬러그 (/legalization/:slug) */
  slug: string;
  /** 짧은 지역명 (예: 강남구, 양평군, 화성시, 고양시) */
  name: string;
  /** 광역 포함 공식 행정구역명 (예: 서울특별시 강남구) */
  fullName: string;
  /** 상위 광역자치단체명 (Schema.org containedInPlace 용) */
  parentRegion: string;
  /** 허브 필터용 권역 구분 */
  metro: MetroGroup;
  /** 관할 청사명 (예: 강남구청, 양평군청, 화성시청, 고양특례시청) */
  officeName: string;
  /** 담당 부서 안내 */
  department: string;
  /** 공식 확인된 전화번호 (미확인 시 생략) */
  officePhone?: string;
  /** 공식 확인된 공지/안내 URL (미확인 시 생략) */
  officeNoticeUrl?: string;
  /** 공식 확인된 지자체 특례 조례 (미확인 시 생략) */
  verifiedOrdinance?: VerifiedOrdinance;
  /** 지역별 개별 최종 확인·수정일 (YYYY-MM-DD, 미지정 시 REGION_UPDATED_AT) */
  updatedAt?: string;
  /** 지역 참고 특성 · 주차장/지원센터 안내 및 과태료 계산기 프리셋 */
  localReference?: RegionLocalReference;
  /** 국가법령정보센터 자치법규 검색 키워드 */
  lawSearchQuery: string;
  /** 지역 내 주거용 위반건축물 상담이 잦은 주요 동·읍·면·생활권 */
  keyDistricts: string[];
  /** 지역 건축·주거 유형 프로필 */
  housingProfile: HousingProfile;
  /** 해당 지역 고유 특성 요약 (리드 문단 보강) */
  localSummary: string;
  /** 해당 지역에서 상담이 많은 대표 위반 유형 3가지 */
  commonViolations: RegionViolationItem[];
  /** 해당 지역 토지이용계획·제외구역·입지 핵심 체크포인트 3가지 */
  exclusionFocus: string[];
  /** 지역 맞춤 추가 FAQ (공통/프로필 FAQ와 병합) */
  customFaq?: RegionFaqItem[];
  /** 간편 상담 폼 주소 입력 예시 */
  addressPlaceholder: string;
  /** 간편 상담 폼 문의 내용 예시 */
  messagePlaceholder: string;
  /** 지역 대표·인접 을지건축 설계 사례 슬러그 (Projects_Data.ts 기준) */
  relatedProjectSlugs?: string[];
  /** 지역 맞춤 심화 블로그 글 슬러그 */
  relatedPostSlugs?: string[];
  /** 인근 지역 내부 링크 슬러그 */
  nearbySlugs: string[];
  /** 허브/인기 지역 노출 여부 */
  featured?: boolean;
  /** 검색엔진 색인 여부 (미지정 시 서울 + 1차 확인 경기 핵심권만 색인) */
  indexable?: boolean;
}

export const REGION_PUBLISHED_AT = '2027-01-01';
export const REGION_UPDATED_AT = legalization.updatedAt;
export const REGION_UPDATED_AT_LABEL = legalization.updatedAtLabel;

export const getRegionUpdatedAt = (region: Pick<LegalizationRegion, 'updatedAt'>): string =>
  region.updatedAt ?? REGION_UPDATED_AT;

export const formatKoreanDate = (isoDate: string): string => {
  const [year, month, day] = isoDate.split('-').map(Number);
  if (!year || !month || !day) return isoDate;
  return `${year}년 ${month}월 ${day}일`;
};

export const regionPath = (region: Pick<LegalizationRegion, 'slug'>) => `/legalization/${region.slug}`;

/**
 * 초기 도메인 크롤링 집중 및 도어웨이 리스크 방지를 위해
 * 서울 25개 전 자치구와 1차 공식 조례·안내·연락처가 확인된 경기 핵심 시·군만 색인(index)하고,
 * 그 외 지역 페이지는 방문자 열람은 유지하되 noindex,follow 및 사이트맵 제외로 관리한다.
 * (개별 지역 근거 보강 시 `indexable: true`로 즉시 색인 전환 가능)
 */
export const isRegionIndexable = (region: LegalizationRegion): boolean => {
  if (region.indexable !== undefined) return region.indexable;
  if (region.metro === '서울') return true;
  if (region.metro === '경기') {
    return Boolean(
      region.featured ||
        region.verifiedOrdinance ||
        region.officeNoticeUrl ||
        region.officePhone,
    );
  }
  return false;
};

/** 메타 설명·요약용으로 괄호 세부 목록을 정리한 간결한 주요 생활권 문자열을 반환한다. */
export const formatConciseDistricts = (keyDistricts: string[], limit = 3): string =>
  keyDistricts
    .slice(0, limit)
    .map((item) => item.replace(/\([^)]*\)/g, '').trim())
    .filter(Boolean)
    .join('·');

/** 전국 78개 지역 랜딩페이지용 고유하고 검색결과에서 잘리지 않는 메타 설명(약 115~152자)을 생성한다. */
export const buildRegionMetaDescription = (region: LegalizationRegion): string => {
  const districts = formatConciseDistricts(region.keyDistricts, 3);
  const ord = region.verifiedOrdinance;
  const ordinanceNote = ord
    ? ord.detachedMaxSqm === 330 && ord.parkingRelief && ord.parkingRelief !== 'none'
      ? `${region.officeName} 단독 330㎡·주차장 특례 조례 시행·`
      : ord.detachedMaxSqm === 330
        ? `${region.officeName} 단독 330㎡ 확대 조례 시행·`
        : `${region.officeName} 부설주차장 면제 특례 조례 시행·`
    : `${region.officeName} 조례·`;
  const primaryCheck =
    region.housingProfile === 'rural-detached'
      ? '단독 165~330㎡·추인 비교'
      : region.housingProfile === 'redevelopment-old'
        ? '정비구역 예외·구옥 완공 입증'
        : region.housingProfile === 'suburban-newtown'
          ? '상가주택 50% 기준·지구단위 검토'
          : region.housingProfile === 'high-value-mixed'
            ? '근생빌라 주차장·이행강제금 비교'
            : '다세대 85㎡·다가구 660㎡·공용부 동의';

  return `${region.fullName}(${districts} 등) 불법건축물(위반건축물) 양성화 안내. 2026.12~2028.06 특별조치법 기준 ${ordinanceNote}제외구역, ${primaryCheck}, 자가진단·사전 검토 절차를 확인하세요.`;
};

export const buildOrdinanceSearchUrl = (query: string) =>
  `https://www.law.go.kr/LSW/ordinSc.do?menuId=1&subMenuId=27&tabMenuId=115&query=${encodeURIComponent(query)}`;

export const metroGroups: MetroGroup[] = ['서울', '경기', '인천', '지방 주요 권역'];

export const housingProfileMeta: Record<
  HousingProfile,
  {
    label: string;
    primaryFocus: string;
    defaultPosts: string[];
    defaultViolations: RegionViolationItem[];
    defaultExclusionPoints: string[];
  }
> = {
  'high-value-mixed': {
    label: '도심 고밀 주거 · 근생·다가구 혼합권',
    primaryFocus: '높은 시가표준액에 따른 이행강제금 부담과 근생빌라 주차장·일조 심의 대응',
    defaultPosts: [
      'shop-villa-legalization-parking',
      'penalty-or-legalization',
      'violation-legalization-tax-ordinance',
      'legalization-cost',
    ],
    defaultViolations: [
      {
        type: '근생빌라 (상가 → 주택 무단 용도변경)',
        scenario: '저층 근린생활시설을 원룸·투룸 주거로 개조해 임대·거주 중인 사례',
        keyCheck: '2023년 12월 31일 이전 주거 사용 증빙, 부설주차장 확보(또는 비용 납부·조례 면제 여부), 피난·소방 보강',
      },
      {
        type: '옥탑방 · 베란다 · 발코니 무단 증축',
        scenario: '다세대·다가구 옥상이나 발코니에 패널·샤시로 방·거실을 확장한 사례',
        keyCheck: '무단 증축 면적 합산 시 다세대 전용 85㎡·다가구 660㎡ 초과 여부, 이웃 정북일조·구조 안전 심의',
      },
      {
        type: '방쪼개기 (세대·가구 수 무단 증설)',
        scenario: '다가구·다세대 내부 경계벽을 신설해 임대 호실을 늘린 대수선 위반 사례',
        keyCheck: '증가 세대분 주차장 확보 기준, 세대 간 방화·차음 경계벽, 직통계단·피난 통로 충족 여부',
      },
    ],
    defaultExclusionPoints: [
      '시가표준액이 높은 도심 필지는 이행강제금 1회분과 특별법 과태료(최대 5회분 차액) 차이가 크므로 2027년 2월 반복·가중 부과와 총액을 먼저 비교해야 합니다.',
      '현행 건축법 기준에 맞는 경미한 위반이라면 과태료 5회분이 붙는 특별법보다 일반 추인허가·신고가 유리한지 먼저 검토해야 합니다.',
      '다세대주택 옥상·외벽 등 공용부분 증축은 집합건물법상 관리단 결의(동의율)와 대지 사용권 증빙이 필수입니다.',
    ],
  },
  'urban-villa': {
    label: '다세대·빌라·다가구 밀집 주거권',
    primaryFocus: '다세대 전용 85㎡·다가구 660㎡ 면적 판정, 공용부분 동의율, 근생빌라 주차장 검토',
    defaultPosts: [
      'villa-common-area-legalization-consent',
      'shop-villa-legalization-parking',
      'legalization-completion-date-proof',
      'legalization-examples',
    ],
    defaultViolations: [
      {
        type: '다세대(빌라) 베란다·테라스·옥탑 증축',
        scenario: '최상층 옥상 또는 1층·발코니를 새시·조립식 패널로 확장해 주거로 사용하는 사례',
        keyCheck: '해당 세대 전용면적(증축 포함) 85㎡ 이하 여부와 공용부분 변경 시 집합건물 관리단 결의서 준비',
      },
      {
        type: '근생빌라 · 반지하 근생 주거 전환',
        scenario: '건축물대장상 근린생활시설 호실을 주택으로 개조해 실거주·임대 중인 사례',
        keyCheck: '2023년 말 이전 전기·가스·수도·전입 등 주거 증빙과 관할 자치구 부설주차장 특례 조례 확인',
      },
      {
        type: '다가구주택 원룸 방쪼개기',
        scenario: '허가 가구 수를 초과해 원룸 호실을 늘려 이행강제금이 반복 부과되는 사례',
        keyCheck: '건물 전체 연면적 660㎡ 이하 여부, 주거용 50% 이상 비율, 증가 가구 주차장·소방 기준 검토',
      },
    ],
    defaultExclusionPoints: [
      '다세대주택에서 일부 세대만 85㎡를 넘으면 초과 세대만 제외되고 85㎡ 이하 세대는 개별 신고가 가능합니다(단, 공용부분 공동 사용 시 지분 안분 합산).',
      '전세사기피해자 결정문을 받아 피해주택을 취득한 경우에는 특별법상 과태료와 부설주차장 추가 설치 의무가 면제됩니다.',
      '단독·다가구 밀집지 내 모아타운·재개발 추진 구역은 정비구역 지정 여부와 사업 지장 없음 확인이 선행되어야 합니다.',
    ],
  },
  'redevelopment-old': {
    label: '구도심 노후 주택 · 정비구역 혼재권',
    primaryFocus: '정비구역·도시계획시설 제외 예외 검토, 구옥 단독·다가구 완공 입증, 일조·경계 분쟁 대응',
    defaultPosts: [
      'redevelopment-violation-legalization-guide',
      'legalization-completion-date-proof',
      'violation-corrective-order-penalty-timeline',
      'violation-legalization-tax-ordinance',
    ],
    defaultViolations: [
      {
        type: '구옥 단독·다가구 옥탑방·창고·화장실 증축',
        scenario: '오래된 조적·슬래브 주택 옥상이나 마당에 방·보일러실·다용도실을 늘린 사례',
        keyCheck: '2023년 12월 31일 이전 완공을 보여 주는 국토정보플랫폼 시계열 항공사진·재산세 과세내역 확보',
      },
      {
        type: '정비구역·재개발 추진지 내 위반건축물',
        scenario: '재개발·모아타운·가로주택정비 추진 구역 안의 다가구·다세대·근생빌라 위반 사례',
        keyCheck: '정비구역 지정 여부와 정비사업에 지장이 없다는 인정 가능성, 감정평가·입주권 영향 사전 확인',
      },
      {
        type: '노후 상가주택 · 근생빌라 주거 사용',
        scenario: '1~2층 상가 위 주거용 건물에서 근생 호실을 주택으로 바꾸거나 방을 나눈 사례',
        keyCheck: '건물 전체 연면적 중 주거용 50% 이상 충족 여부와 1가구 2주택·취득세 정산 영향 점검',
      },
    ],
    defaultExclusionPoints: [
      '재개발·재건축 정비구역과 도시개발구역은 원칙적으로 제외되지만, 관할 허가권자가 해당 사업에 지장이 없다고 인정하면 예외적으로 신고할 수 있습니다.',
      '도시계획시설 부지(도로·공원 예정지), 접도구역, 상습재해구역은 예외 없이 제외되므로 토지이음(eum.go.kr)에서 먼저 확인해야 합니다.',
      '경사지·좁은 골목 구옥은 인접 대지 경계 침범이나 맹지·현황도로 요건, 정북일조 침해 여부가 건축위원회 심의 핵심 쟁점이 됩니다.',
    ],
  },
  'suburban-newtown': {
    label: '신도시 이주자택지 · 도농복합 주거권',
    primaryFocus: '점포겸용 단독·상가주택 주거비율 50% 판정, 다락·발코니 확장, 지구단위계획·그린벨트 확인',
    defaultPosts: [
      'legalization-examples',
      'balcony-attic-piloti-area-exclusion',
      'shop-villa-legalization-parking',
      'penalty-or-legalization',
    ],
    defaultViolations: [
      {
        type: '점포겸용 단독·상가주택 방쪼개기 및 다락 확장',
        scenario: '택지개발지구·이주자택지 상가주택에서 가구 수를 늘리거나 다락·테라스를 주거로 확장한 사례',
        keyCheck: '1층 상가를 포함한 건물 전체 연면적 중 실제 주거용 면적이 50% 이상인지와 다가구 660㎡ 상한 확인',
      },
      {
        type: '단독·타운하우스 데크·썬룸·필로티 창고 증축',
        scenario: '신도시 단독주택 필지 마당·주차장·테라스에 지붕·유리벽을 설치해 연면적이 늘어난 사례',
        keyCheck: '단독주택 기본 165㎡(지자체 조례 제정 시 최대 330㎡) 상한과 지구단위계획 위반 여부 검토',
      },
      {
        type: '구도심·외곽 다가구·다세대 베란다·근생빌라',
        scenario: '기존 시가지 빌라·원룸 건물의 발코니 확장, 옥탑 증축, 근생 호실 주거 전환 사례',
        keyCheck: '기준일(2023-12-31) 당시 면적 기준(사후 철거 축소 불가) 및 관할 시·구청 주차장 기준 확인',
      },
    ],
    defaultExclusionPoints: [
      '신도시 점포겸용 주택은 1층 상가 비중이 높아 주거용 면적 50% 이상 요건과 지구단위계획상 가구 수 제한을 반드시 함께 점검해야 합니다.',
      '외곽 도농복합 읍·면 지역은 개발제한구역(그린벨트), 보전산지, 접도구역, 군사시설 보호구역 포함 여부를 토지이용계획확인원으로 선확인해야 합니다.',
      '단독주택 연면적이 165㎡를 넘고 330㎡ 이하인 경우 관할 시의 특정건축물 확대 조례 제정 여부가 통과를 좌우합니다.',
    ],
  },
  'rural-detached': {
    label: '전원주택 · 단독주택 · 비도시 자연권',
    primaryFocus: '단독주택 165㎡ vs 조례 330㎡ 상한, 데크·썬룸·창고 증축, 상수원·보전산지·그린벨트 제외구역 확인',
    defaultPosts: [
      'violation-legalization-tax-ordinance',
      'legalization-completion-date-proof',
      'retroactive-building-permit',
      'legalization-cost',
    ],
    defaultViolations: [
      {
        type: '전원주택 썬룸 · 테라스 지붕 · 데크 확장',
        scenario: '사용승인 이후 마당 데크에 지붕과 창호를 씌워 거실·온실·썬룸으로 증축한 사례',
        keyCheck: '증축 면적 합산 연면적 165㎡ 이하(조례 시 최대 330㎡) 여부와 건폐율 여유 시 일반 추인허가 비교',
      },
      {
        type: '단독주택 부속 창고 · 보일러실 · 다락 무단 증축',
        scenario: '별동 조립식 판넬 창고, 차고, 다락방 층고 상향 등으로 위반건축물 통지를 받은 사례',
        keyCheck: '2023년 12월 31일 이전 완공 시점 항공사진 입증 및 대지 경계·이격거리·정화조 용량 검토',
      },
      {
        type: '농막·근생·펜션형 건물의 주거 무단 사용',
        scenario: '근린생활시설·창고·비주거 허가 건물을 주택으로 개조해 상시 거주 중인 사례',
        keyCheck: '건축물대장 용도와 실제 주거 사용 증빙(전기·수도·전입) 확인, 비주거(창고·펜션) 제외 여부 판별',
      },
    ],
    defaultExclusionPoints: [
      '전원주택 밀집 시·군은 연면적 165㎡를 초과하는 단독주택이 많으므로, 관할 시·군의 330㎡ 확대 조례 제정 여부 확인이 최우선입니다.',
      '보전산지, 상수원·수변·환경정비구역, 접도구역은 특별법 제외 대상이며, 개발제한구역·군사시설보호구역은 구역 지정 전 건축분만 예외적으로 허용됩니다.',
      '비도시지역 단독주택은 건폐율·용적률 여유가 남은 필지가 많아 과태료 5회분이 드는 특별법보다 일반 추인(증축 신고·허가)이 훨씬 저렴한 경우가 적지 않습니다.',
    ],
  },
};

const rawLegalizationRegions: LegalizationRegion[] = [
  // =========================================================================
  // 1. 서울특별시 (25개 전 자치구)
  // =========================================================================
  {
    slug: 'gangnam-gu',
    name: '강남구',
    fullName: '서울특별시 강남구',
    parentRegion: '서울특별시',
    metro: '서울',
    officeName: '강남구청',
    department: '건축과 · 건축민원지원센터',
    officePhone: '02-3423-5073',
    officeNoticeUrl: 'https://www.gangnam.go.kr/board/B_000031/1075732/view.do?mid=ID01_0313',
    lawSearchQuery: '서울특별시 강남구 주차장',
    keyDistricts: ['역삼동', '논현동', '삼성동', '대치동', '청담동', '개포동', '세곡동', '자곡동', '일원동'],
    housingProfile: 'high-value-mixed',
    localSummary:
      '강남구는 주거용 위반건축물 규모가 크고(2026년 12월 강남구 발표 기준 1,686건) 시가표준액이 높아 이행강제금 부담이 큰 지역입니다. 강남구청이 운영하는 AI 자가진단과 건축사 무료 상담은 1차 대상 판별 단계이며, 실제 사용승인을 받으려면 건축사 현장 실측·설계도서·현장조사서를 작성해 세움터로 신고하고 30일 이내 강남구 건축위원회 심의를 통과해야 합니다.',
    commonViolations: [
      {
        type: '역삼·논현·삼성동 근생빌라·원룸 방쪼개기',
        scenario: '근린생활시설 층을 주택으로 전환했거나 다가구·다세대 호실을 늘린 임대형 건물',
        keyCheck: '2023-12-31 이전 주거 사용 증빙, 부설주차장 추가 확보(또는 비용 납부) 및 피난·방화 기준 검토',
      },
      {
        type: '대치·개포·청담동 다세대·다가구 옥탑방·베란다 증축',
        scenario: '최상층 옥상 증축이나 발코니 확장으로 위반건축물 표기가 등재된 사례',
        keyCheck: '무단 증축 포함 다세대 전용 85㎡·다가구 660㎡ 상한, 이웃 정북일조 및 다세대 공용부분 결의 여부',
      },
      {
        type: '세곡·자곡·일원동 단독·점포주택 테라스·다락 확장',
        scenario: '단독·다가구주택 테라스 지붕 설치, 다락 개조, 외부 창고 증축 사례',
        keyCheck: '단독주택 기본 165㎡ 상한(자체 확대 조례 제정 여부 구청 확인 필수) 및 일반 추인 가능성 비교',
      },
    ],
    exclusionFocus: [
      '2026년 12월 말 기준 국가법령정보센터상 강남구 자체 완화 조례(단독 330㎡·주차장 면제)가 미확인 상태이므로 신고 전 강남구청 건축민원지원센터(02-3423-5073)에서 최신 조례 동향을 확인해야 합니다.',
      '강남구 삼성동 소재 을지엔지니어링 종합건축사사무소는 현장 방문 실측, 설계도서·현장조사서 작성, 강남구 건축위원회 심의·보완까지 원스톱으로 대응합니다.',
      '재건축·재개발 정비구역이나 토지거래허가·지구단위계획 구역 내 필지는 정비사업 지장 여부와 매매·세금(1가구 2주택) 영향을 사전에 함께 점검해야 합니다.',
    ],
    customFaq: [
      {
        question: '강남구청 AI 자가진단이나 건축민원지원센터 상담에서 대상이라고 나오면 바로 승인됩니까?',
        answer:
          '아닙니다. 구청 자가진단과 상담은 법령상 기본 적용 대상 여부를 가늠하는 1차 단계입니다. 실제 사용승인을 받으려면 건축사가 현장을 실측해 설계도서와 현장조사서를 작성하고 세움터로 신고한 뒤, 30일 이내 강남구 건축위원회 심의(구조안전·방화·일조·주차)를 통과해야 합니다.',
      },
      {
        question: '강남구도 종로구처럼 근생빌라 주차장 설치 의무가 면제됩니까?',
        answer:
          '2027년 1월 기준 종로구는 부설주차장 설치 특례 조례(제1855호)를 시행 중이나, 강남구 자체 면제 조례는 확인되지 않아 기본 기준(설치 또는 비용 납부)으로 검토해야 합니다. 신고 전 강남구청 건축과·건축민원지원센터(02-3423-5073)에서 최신 조례 제정 여부를 반드시 확인하십시오.',
      },
    ],
    addressPlaceholder: '예: 서울 강남구 역삼동 000-0 또는 삼성동 00-0',
    messagePlaceholder: '예: 역삼동 다가구 옥탑방 증축(약 25㎡), 이행강제금 2회 납부 상태 — 양성화 가능 여부 및 비용 문의',
    relatedProjectSlugs: ['gallery-42', 'gallery-1'],
    relatedPostSlugs: [
      'gangnam-violation-building-legalization',
      'shop-villa-legalization-parking',
      'penalty-or-legalization',
      'violation-legalization-tax-ordinance',
    ],
    nearbySlugs: ['seocho-gu', 'songpa-gu', 'seongdong-gu', 'gwangjin-gu', 'yongsan-gu', 'seongnam-si'],
    featured: true,
  },
  {
    slug: 'jongno-gu',
    name: '종로구',
    fullName: '서울특별시 종로구',
    parentRegion: '서울특별시',
    metro: '서울',
    officeName: '종로구청',
    department: '건축과 · 특정건축물 지원센터',
    lawSearchQuery: '서울특별시 종로구 부설주차장 설치 특례',
    verifiedOrdinance: {
      title: '서울특별시 종로구 부설주차장 설치 특례에 관한 조례(조례 제1855호, 2026-12-18 공포)',
      summary:
        '2026년 12월 17일부터 2028년 6월 16일까지 특별조치법으로 신고하는 특정건축물(근생빌라·방쪼개기 등)의 부설주차장 설치 의무를 자치구 최초로 면제한 특례 조례입니다.',
      href: 'https://www.law.go.kr/자치법규/서울특별시종로구부설주차장설치특례에관한조례',
      checkedAt: '2027-01-02',
      detachedMaxSqm: 165,
      parkingRelief: 'exempt',
    },
    keyDistricts: ['창신동', '숭인동', '부암동', '평창동', '구기동', '혜화동', '명륜동', '옥인동', '사직동'],
    housingProfile: 'redevelopment-old',
    localSummary:
      '종로구는 「서울특별시 종로구 부설주차장 설치 특례에 관한 조례(제1855호)」를 선제적으로 공포해, 근생빌라와 방쪼개기 양성화 시 가장 큰 걸림돌인 부설주차장 설치 의무를 면제했습니다. 다만 창신·숭인동 노후 주거지와 평창·부암·구기동 구릉지 단독주택은 역사문화환경 보존지역, 자연경관지구, 정비구역 여부와 165㎡ 면적 상한을 꼼꼼히 확인해야 합니다.',
    commonViolations: [
      {
        type: '창신·숭인·명륜동 근생빌라·방쪼개기',
        scenario: '구도심 다가구·다세대에서 근생 층을 주택으로 쓰거나 호실을 분할한 사례',
        keyCheck: '종로구 조례 제1855호 부설주차장 면제 적용 여부, 2023-12-31 이전 주거 사용 증빙, 피난·소방 기준',
      },
      {
        type: '평창·부암·구기동 구릉지 단독주택 증축',
        scenario: '경사지 단독주택 테라스·지하층·보일러실·다락 무단 증축 사례',
        keyCheck: '단독주택 165㎡ 상한(확대 조례 여부 확인), 보전산지·자연경관·역사문화 규제 및 경계 침범 점검',
      },
      {
        type: '서촌·북촌·혜화동 구옥 옥탑·창고 무단 증축',
        scenario: '오래된 한옥·조적주택에 샤시·패널로 방이나 화장실을 늘린 사례',
        keyCheck: '시계열 항공사진을 통한 2023년 말 이전 완공 입증 및 인접 대지 일조·배수 심의 대비',
      },
    ],
    exclusionFocus: [
      '종로구 조례 제1855호로 부설주차장 의무가 면제되더라도, 피난·방화·소방 기준과 2023년 12월 31일 이전 주거 사용 입증 요건은 그대로 충족해야 합니다.',
      '창신·숭인동 등 정비구역(재개발·모아타운)과 도시계획시설(도로·공원) 예정 부지는 제외 기준 및 사업 지장 없음 인정 가능성을 사전 확인해야 합니다.',
      '단독주택 연면적이 165㎡를 넘는 경우(165~330㎡)에는 단독주택 면적 확대 조례 제정 여부를 종로구청 건축과에 확인해야 합니다.',
    ],
    customFaq: [
      {
        question: '종로구 근생빌라는 주차장 설치 비용을 전혀 내지 않아도 됩니까?',
        answer:
          '2026년 12월 18일 공포된 「종로구 부설주차장 설치 특례에 관한 조례(제1855호)」에 따라 2028년 6월 16일까지 신고하는 특정건축물은 부설주차장 설치 의무가 면제됩니다. 다만 과태료(이행강제금 5회분 차액), 건축사 설계비, 피난·소방 보강 요건은 별도로 검토해야 합니다.',
      },
    ],
    addressPlaceholder: '예: 서울 종로구 창신동 000-0 또는 평창동 000-0',
    messagePlaceholder: '예: 창신동 근생빌라 주거 사용, 종로구 주차장 면제 조례 적용 양성화 문의',
    relatedProjectSlugs: ['gallery-60'],
    relatedPostSlugs: [
      'violation-legalization-tax-ordinance',
      'shop-villa-legalization-parking',
      'redevelopment-violation-legalization-guide',
      'legalization-completion-date-proof',
    ],
    nearbySlugs: ['jung-gu-seoul', 'seongbuk-gu', 'seodaemun-gu', 'eunpyeong-gu', 'yongsan-gu', 'gangnam-gu'],
    featured: true,
  },
  {
    slug: 'seocho-gu',
    name: '서초구',
    fullName: '서울특별시 서초구',
    parentRegion: '서울특별시',
    metro: '서울',
    officeName: '서초구청',
    department: '건축과',
    lawSearchQuery: '서울특별시 서초구 주차장',
    keyDistricts: ['방배동', '서초동', '양재동', '우면동', '내곡동', '신원동', '반포동', '잠원동'],
    housingProfile: 'high-value-mixed',
    localSummary:
      '서초구는 방배·서초·양재동 일대 다세대·다가구·상가주택 밀집지와 내곡·신원·우면동 단독주택지가 공존합니다. 강남권 특유의 높은 시가표준액 때문에 이행강제금 누적액이 빠르게 커지며, 양재·방배 일대 근생빌라 주차장 기준과 내곡·우면동 개발제한구역(그린벨트) 경계 여부를 정확히 가려야 합니다.',
    commonViolations: [
      {
        type: '방배·서초·양재동 다세대·근생빌라 무단 증축·용도변경',
        scenario: '발코니·옥탑방 증축 및 1~2층 근생 호실의 주거 전환, 원룸 방쪼개기 사례',
        keyCheck: '다세대 전용 85㎡·다가구 660㎡ 기준, 2023년 말 이전 주거 증빙 및 부설주차장 기준 확인',
      },
      {
        type: '양재동·서초동 상가주택 주거 비율·방쪼개기',
        scenario: '근생과 주택이 섞인 4~5층 상가주택에서 가구 수를 늘리거나 옥탑을 확장한 사례',
        keyCheck: '건물 전체 연면적 중 주거용 50% 이상 여부와 다가구 660㎡ 상한 충족 여부',
      },
      {
        type: '내곡·신원·우면동 단독주택 테라스·창고 증축',
        scenario: '단독주택 마당 썬룸·데크 지붕·다락 확장 등으로 위반 통지를 받은 사례',
        keyCheck: '단독주택 165㎡ 기본 상한, 개발제한구역 지정 전후 건축 시점 확인',
      },
    ],
    exclusionFocus: [
      '방배동 재건축 정비구역과 양재·우면동 개발제한구역·도시계획시설 부지 해당 여부를 토지이음에서 먼저 확인해야 합니다.',
      '서초구 자체 완화 조례(단독 330㎡·주차장 특례) 공포 여부를 신고 전 서초구청 건축과에서 확인하십시오.',
      '강남구 삼성동 소재 을지건축은 서초구 인접 현장 실측과 건축위원회 심의 대응을 신속히 진행할 수 있습니다.',
    ],
    addressPlaceholder: '예: 서울 서초구 방배동 000-0 또는 양재동 000-0',
    messagePlaceholder: '예: 양재동 다가구주택 베란다 확장 및 방쪼개기 양성화 가능 여부 문의',
    relatedProjectSlugs: ['gallery-62', 'gallery-42', 'gallery-2'],
    nearbySlugs: ['gangnam-gu', 'dongjak-gu', 'gwanak-gu', 'yongsan-gu', 'seongnam-si', 'gwacheon-si'],
  },
  {
    slug: 'songpa-gu',
    name: '송파구',
    fullName: '서울특별시 송파구',
    parentRegion: '서울특별시',
    metro: '서울',
    officeName: '송파구청',
    department: '건축과',
    lawSearchQuery: '서울특별시 송파구 주차장',
    keyDistricts: ['석촌동', '송파동', '방이동', '삼전동', '가락동', '문정동', '거여동', '마천동', '풍납동'],
    housingProfile: 'high-value-mixed',
    localSummary:
      '송파구는 석촌·삼전·방이·송파동 일대에 다세대·다가구·근생빌라가 촘촘히 밀집해 있고, 거여·마천동 재정비촉진구역과 풍납동 문화재 보존 관리 구역 등 입지별 규제가 뚜렷합니다. 고밀 빌라 단지의 공용부분 동의율, 정북일조 심의, 주차장 기준을 사전에 정밀 검토해야 합니다.',
    commonViolations: [
      {
        type: '석촌·삼전·방이동 다세대·다가구 옥탑·발코니 증축',
        scenario: '역세권 빌라·원룸 건물의 옥탑방 신설, 발코니 샤시 확장, 필로티 창고 증축 사례',
        keyCheck: '세대 전용 85㎡·다가구 660㎡ 기준 및 다세대 공용부분 관리단 결의 확보 여부',
      },
      {
        type: '가락·문정·송파동 근생빌라·방쪼개기',
        scenario: '저층 상가 호실의 주거 개조 및 원룸 세대 수 증설로 이행강제금이 부과된 사례',
        keyCheck: '부설주차장 추가 대수·비용 납부 기준과 2023년 말 이전 주거 사용 증빙 자료',
      },
      {
        type: '거여·마천·풍납동 노후 주택 증축 및 정비구역 예외 검토',
        scenario: '노후 단독·다가구 주택 증축분이 정비사업 추진 구역에 걸쳐 있는 사례',
        keyCheck: '정비구역 지정 여부·사업 지장 없음 인정 가능성 및 풍납동 역사문화 규제 점검',
      },
    ],
    exclusionFocus: [
      '거여·마천 재정비촉진구역 등 정비구역 내 위반건축물은 사업 지장 없음 확인과 감정평가·입주권 영향을 함께 살펴야 합니다.',
      '송파구 자체 완화 조례(단독 330㎡·주차장 특례) 제정 여부를 송파구청 건축과에서 확인한 뒤 신고 시점을 조율하십시오.',
      '필로티 주차장 공간을 창고·방으로 막아 쓴 경우에는 주차 대수 복구 없이 양성화가 어려우므로 현장 실측으로 복구 범위를 가려야 합니다.',
    ],
    addressPlaceholder: '예: 서울 송파구 석촌동 000-0 또는 방이동 000-0',
    messagePlaceholder: '예: 삼전동 근생빌라 주거 전환 호실 양성화 과태료·주차장 검토 문의',
    relatedProjectSlugs: ['gallery-38', 'gallery-42'],
    nearbySlugs: ['gangnam-gu', 'gangdong-gu', 'gwangjin-gu', 'hanam-si', 'seongnam-si'],
  },
  {
    slug: 'gangdong-gu',
    name: '강동구',
    fullName: '서울특별시 강동구',
    parentRegion: '서울특별시',
    metro: '서울',
    officeName: '강동구청',
    department: '건축과',
    lawSearchQuery: '서울특별시 강동구 주차장',
    keyDistricts: ['천호동', '성내동', '길동', '암사동', '명일동', '굽은다리', '둔촌동', '강일동', '고덕동'],
    housingProfile: 'urban-villa',
    localSummary:
      '강동구는 천호·성내·길동·암사동 일대 다세대·다가구주택 밀집지와 둔촌·고덕·강일동 일대 단독·다가구 주거지가 넓게 분포합니다. 좁은 이면도로 변 빌라의 베란다·옥탑 증축, 근생빌라 전환, 천호·성내 일대 정비구역 예외 여부를 중심으로 점검해야 합니다.',
    commonViolations: [
      {
        type: '천호·성내·길동 다세대·근생빌라',
        scenario: '역세권 빌라·다가구 1~2층 근생 주거 전환 및 옥탑·베란다 무단 확장 사례',
        keyCheck: '2023년 말 이전 주거 증빙, 세대 85㎡·다가구 660㎡ 상한, 부설주차장 기준 확인',
      },
      {
        type: '암사·명일·둔촌동 노후 다가구 방쪼개기',
        scenario: '원룸·투룸 임대 가구 수를 늘려 시정명령·이행강제금이 부과된 사례',
        keyCheck: '증가 가구 주차장·피난·방화벽 기준 및 이행강제금 기납부 횟수 공제 계산',
      },
      {
        type: '고덕·강일동 단독·점포주택 테라스·창고 증축',
        scenario: '단독주택 마당 창고·데크 지붕 설치 및 다락 확장 사례',
        keyCheck: '단독주택 165㎡ 기본 상한과 강동구 조례 확대 여부, 일반 추인허가 가능성 비교',
      },
    ],
    exclusionFocus: [
      '천호·성내·길동 일대 재개발·모아타운·가로주택정비 구역 해당 여부를 토지이음으로 먼저 확인하십시오.',
      '강동구 자체 주차장 특례·단독 330㎡ 조례 제정 현황을 강동구청 건축과에서 확인해야 합니다.',
      '한강변·상일·강일 일대 개발제한구역 및 도시계획시설 부지는 제외 대상 여부를 사전 점검해야 합니다.',
    ],
    addressPlaceholder: '예: 서울 강동구 천호동 000-0 또는 길동 000-0',
    messagePlaceholder: '예: 성내동 다세대주택 옥탑방 증축 양성화 가능 여부 및 설계비 문의',
    relatedProjectSlugs: ['gallery-38', 'gallery-89'],
    nearbySlugs: ['songpa-gu', 'gwangjin-gu', 'hanam-si', 'guri-si', 'namyangju-si', 'gangnam-gu'],
  },
  {
    slug: 'jung-gu-seoul',
    name: '서울 중구',
    fullName: '서울특별시 중구',
    parentRegion: '서울특별시',
    metro: '서울',
    officeName: '중구청',
    department: '건축과',
    lawSearchQuery: '서울특별시 중구 주차장',
    keyDistricts: ['신당동', '황학동', '중림동', '만리동', '회현동', '필동', '광희동', '약수동', '청구동'],
    housingProfile: 'redevelopment-old',
    localSummary:
      '서울 중구는 신당·약수·청구·중림·만리동 일대 구릉지 노후 단독·다가구·다세대 주택과 광희·황학동 상업·주거 혼재 건물이 많습니다. 상가 비중이 높은 건물의 주거용 50% 이상 판정과 도심 재개발 구역 예외, 협소 필지의 일조·경계 검토가 핵심입니다.',
    commonViolations: [
      {
        type: '신당·청구·중림동 구옥 옥탑방·발코니 증축',
        scenario: '경사지 노후 다가구·단독주택 옥상이나 계단실 주변에 방·창고를 증축한 사례',
        keyCheck: '시계열 항공사진 완공 입증, 인접 대지 경계 침범 여부 및 정북일조 심의 대비',
      },
      {
        type: '광희·황학·회현동 상가주택 주거 비율 검토',
        scenario: '저층 점포·작업장 위층에 주택이 있는 노후 상가주택의 무단 증축·용도변경',
        keyCheck: '건물 전체 연면적 중 실제 주거용 면적이 50% 이상인지 실측 산정 필수',
      },
      {
        type: '약수·다산동 다세대·근생빌라',
        scenario: '근생 호실을 주택으로 개조했거나 다세대 발코니·테라스를 확장한 사례',
        keyCheck: '2023년 말 이전 주거 사용 자료, 중구 부설주차장 기준 및 공용부분 동의율',
      },
    ],
    exclusionFocus: [
      '도심 재개발(도시정비형 재개발)·신당 일대 정비구역 지정 여부와 사업 지장 없음 확인이 우선입니다.',
      '남산 주변 최고고도지구·역사문화환경 보존지역 및 도시계획시설 부지 여부를 토지이음에서 점검하십시오.',
      '상업·업무 비율이 50%를 초과하는 건물은 특별법 제외 대상이므로 일반 추인허가 가능성을 따로 검토해야 합니다.',
    ],
    addressPlaceholder: '예: 서울 중구 신당동 000-0 또는 중림동 000-0',
    messagePlaceholder: '예: 신당동 노후 다가구주택 옥탑 증축 양성화 가능 여부 문의',
    relatedProjectSlugs: ['gallery-83'],
    nearbySlugs: ['jongno-gu', 'yongsan-gu', 'seongdong-gu', 'seodaemun-gu', 'mapo-gu'],
  },
  {
    slug: 'yongsan-gu',
    name: '용산구',
    fullName: '서울특별시 용산구',
    parentRegion: '서울특별시',
    metro: '서울',
    officeName: '용산구청',
    department: '건축과',
    lawSearchQuery: '서울특별시 용산구 주차장',
    keyDistricts: ['후암동', '해방촌(용산동2가)', '이태원동', '한남동', '보광동', '효창동', '청파동', '원효로'],
    housingProfile: 'redevelopment-old',
    localSummary:
      '용산구는 후암동·해방촌·청파동·보광동·한남동 일대 노후 다세대·다가구와 재개발(한남뉴타운·신속통합기획) 추진 구역이 넓게 맞물려 있습니다. 정비구역 내 양성화 예외 인정 여부, 재개발 감정평가·입주권 영향, 구릉지 경계·일조 심의가 핵심 쟁점입니다.',
    commonViolations: [
      {
        type: '한남·보광·후암동 정비구역·추진지 위반건축물',
        scenario: '재개발 구역 또는 추진 지역 내 노후 다가구·근생빌라의 옥탑·발코니·방쪼개기 위반',
        keyCheck: '정비구역 지정 여부와 사업 지장 없음 인정 여부, 양성화가 입주권·감정평가에 미치는 영향 점검',
      },
      {
        type: '이태원·해방촌·청파동 구릉지 단독·다가구 증축',
        scenario: '경사지 주택의 지하·옥상·발코니 무단 증축 및 근생 호실 주거 사용',
        keyCheck: '주거용 50% 이상 비율, 2023년 말 이전 완공 입증, 경계 침범·구조 안전 확인',
      },
      {
        type: '원효로·효창동 다세대·근생빌라',
        scenario: '역세권 빌라 베란다 확장 및 저층 근린생활시설의 주거 용도변경 사례',
        keyCheck: '전용 85㎡ 상한, 집합건물 공용부분 동의율, 부설주차장 기준 확인',
      },
    ],
    exclusionFocus: [
      '한남재정비촉진구역 등 정비구역 안의 건물은 양성화 전 조합·용산구청과 정비사업 지장 여부 및 감정평가 영향을 반드시 확인해야 합니다.',
      '용산공원·남산 인접 고도지구, 군사시설 관련 구역, 도시계획시설 부지 해당 여부를 토지이음으로 선확인하십시오.',
      '시가표준액이 높은 지역이므로 이행강제금 5회분 과태료와 향후 보유·매도 세금 영향을 함께 계산해야 합니다.',
    ],
    addressPlaceholder: '예: 서울 용산구 후암동 000-0 또는 청파동 000-0',
    messagePlaceholder: '예: 후암동 다가구주택 옥탑방 증축 양성화 및 정비구역 영향 문의',
    relatedProjectSlugs: ['gallery-83'],
    nearbySlugs: ['jung-gu-seoul', 'gangnam-gu', 'seocho-gu', 'mapo-gu', 'seongdong-gu', 'dongjak-gu'],
  },
  {
    slug: 'seongdong-gu',
    name: '성동구',
    fullName: '서울특별시 성동구',
    parentRegion: '서울특별시',
    metro: '서울',
    officeName: '성동구청',
    department: '건축과',
    lawSearchQuery: '서울특별시 성동구 주차장',
    keyDistricts: ['성수동', '금호동', '옥수동', '행당동', '마장동', '사근동', '왕십리(도선동)', '송정동'],
    housingProfile: 'high-value-mixed',
    localSummary:
      '성동구는 성수동·왕십리·행당·마장·사근동 일대 노후 다가구·상가주택과 금호·옥수동 구릉지 빌라, 송정동 저층 주거지가 혼재합니다. 성수동 일대 상업화 건물의 주거 비율(50%) 판정과 사근·마장·송정동 다가구·근생빌라 주차장·정비구역 확인이 중요합니다.',
    commonViolations: [
      {
        type: '성수·마장·송정동 노후 다가구·상가주택 증축',
        scenario: '1층 점포·공방 위 주거층 옥탑·발코니 무단 증축 및 방쪼개기 사례',
        keyCheck: '전체 연면적 대비 주거용 50% 이상 여부와 다가구 660㎡ 상한 정밀 실측',
      },
      {
        type: '금호·옥수·행당동 다세대·다가구 베란다·옥탑',
        scenario: '구릉지 빌라·다가구의 옥탑방 증축과 발코니 샤시 확장 사례',
        keyCheck: '세대 전용 85㎡ 상한, 공용부분 관리단 결의, 인접 대지 일조·경계 심의',
      },
      {
        type: '사근동·왕십리 대학가·역세권 근생빌라·원룸',
        scenario: '근생 호실을 원룸으로 개조하거나 가구 수를 늘려 단속된 사례',
        keyCheck: '2023년 말 이전 주거 증빙, 부설주차장 기준, 피난·소방 보강 범위 확인',
      },
    ],
    exclusionFocus: [
      '성수전략정비구역, 마장·사근·송정 모아타운 및 재개발 추진 구역은 정비구역 지정·사업 지장 여부를 먼저 확인해야 합니다.',
      '성수동 상업화 지역은 1~2층 상가 면적이 50%를 넘으면 특별법 제외 대상이므로 일반 추인허가 가능성을 비교하십시오.',
      '성동구 자체 완화 조례(단독 330㎡·주차장 특례) 공포 현황을 성동구청 건축과에서 확인해야 합니다.',
    ],
    addressPlaceholder: '예: 서울 성동구 성수동 000-0 또는 행당동 000-0',
    messagePlaceholder: '예: 마장동 다가구주택 옥탑·방쪼개기 양성화 가능 여부 문의',
    relatedProjectSlugs: ['gallery-25', 'gallery-1'],
    nearbySlugs: ['gwangjin-gu', 'gangnam-gu', 'jung-gu-seoul', 'yongsan-gu', 'dongdaemun-gu'],
  },
  {
    slug: 'gwangjin-gu',
    name: '광진구',
    fullName: '서울특별시 광진구',
    parentRegion: '서울특별시',
    metro: '서울',
    officeName: '광진구청',
    department: '건축과',
    lawSearchQuery: '서울특별시 광진구 주차장',
    keyDistricts: ['화양동', '자양동', '구의동', '중곡동', '군자동', '능동', '광장동'],
    housingProfile: 'urban-villa',
    localSummary:
      '광진구는 화양·군자·자양·구의·중곡동 일대에 대학가 원룸 다가구, 근생빌라, 다세대주택이 밀집해 위반건축물 양성화 수요가 매우 높습니다. 특히 화양·군자 일대 방쪼개기와 중곡·자양동 노후 빌라의 옥탑·베란다 증축, 모아타운 구역 예외 검토가 핵심입니다.',
    commonViolations: [
      {
        type: '화양·군자·자양동 원룸 다가구 방쪼개기·근생빌라',
        scenario: '건대·세종대 인근 원룸 건물의 가구 수 증설 및 저층 근생 주거 전환 사례',
        keyCheck: '다가구 660㎡ 상한, 주거용 50% 이상, 증가 가구 주차장·소방 보강 비용 산정',
      },
      {
        type: '중곡·구의·능동 다세대(빌라) 옥탑·베란다 증축',
        scenario: '빌라 최상층 옥탑방 신설, 발코니 확장, 필로티 공간 창고 개조 사례',
        keyCheck: '세대 전용 85㎡ 기준, 공용부분 관리단 동의율, 필로티 주차 기능 훼손 여부',
      },
      {
        type: '자양·중곡동 모아타운·정비 추진지 노후 주택',
        scenario: '노후 단독·다가구 주택 증축 후 매매·대출 과정에서 위반이 확인된 사례',
        keyCheck: '정비구역 지정 여부와 2023년 말 이전 완공 증빙(항공사진·재산세) 확보',
      },
    ],
    exclusionFocus: [
      '자양·중곡·구의동 모아타운 및 신속통합기획 대상지는 정비구역 지정 여부와 사업 지장 없음 확인이 필요합니다.',
      '광진구 자체 주차장 특례·단독 330㎡ 조례 공포 현황을 광진구청 건축과에서 확인하십시오.',
      '을지건축은 화양동·군자역 다수 설계 실적을 보유해 광진구 필지 여건과 인허가 기준에 익숙합니다.',
    ],
    addressPlaceholder: '예: 서울 광진구 자양동 000-0 또는 중곡동 000-0',
    messagePlaceholder: '예: 화양동 다가구주택 방쪼개기·근생 호실 양성화 검토 문의',
    relatedProjectSlugs: ['gallery-1', 'gallery-43'],
    nearbySlugs: ['seongdong-gu', 'gangnam-gu', 'songpa-gu', 'gangdong-gu', 'jungnang-gu', 'dongdaemun-gu'],
  },
  {
    slug: 'dongdaemun-gu',
    name: '동대문구',
    fullName: '서울특별시 동대문구',
    parentRegion: '서울특별시',
    metro: '서울',
    officeName: '동대문구청',
    department: '건축과',
    lawSearchQuery: '서울특별시 동대문구 주차장',
    keyDistricts: ['장안동', '답십리동', '전농동', '제기동', '청량리동', '회기동', '이문동', '휘경동', '용두동'],
    housingProfile: 'urban-villa',
    localSummary:
      '동대문구는 회기·이문·휘경동 대학가 원룸 다가구와 장안·답십리·전농동 다세대·근생빌라가 밀집해 있습니다. 청량리·이문·휘경·제기동 일대는 재개발·재정비촉진구역이 넓게 분포하므로 정비구역 제외 예외와 방쪼개기 주차장 기준을 우선 확인해야 합니다.',
    commonViolations: [
      {
        type: '회기·이문·휘경동 대학가 다가구 방쪼개기',
        scenario: '경희대·외대·시립대 인근 원룸 건물의 가구 수 증설 및 옥탑 증축 사례',
        keyCheck: '다가구 660㎡ 상한, 증가 가구 부설주차장 기준, 세대 간 경계벽 방화·피난 요건',
      },
      {
        type: '장안·답십리·전농동 다세대·근생빌라',
        scenario: '저층 근린생활시설을 주택으로 개조했거나 발코니·테라스를 확장한 사례',
        keyCheck: '2023-12-31 이전 주거 사용 증빙, 세대 전용 85㎡ 기준, 공용부분 결의',
      },
      {
        type: '제기·청량리·용두동 노후 구옥 증축',
        scenario: '오래된 단독·다가구 주택의 무단 증축 및 정비구역 내 위반건축물 사례',
        keyCheck: '정비구역 지정 여부·사업 지장 없음 확인 및 시계열 항공사진 완공 입증',
      },
    ],
    exclusionFocus: [
      '이문·휘경·청량리·제기동 정비구역 및 모아타운 추진 구역은 사업 지장 여부와 입주권 영향을 함께 확인해야 합니다.',
      '동대문구 자체 완화 조례(단독 330㎡·주차장 특례) 제정 여부를 동대문구청 건축과에 확인하십시오.',
      '임대형 원룸 방쪼개기 영리·상습 가중(2027년 2월 시행 강화) 대상이라면 특별법 조기 정리 유불리를 시뮬레이션해야 합니다.',
    ],
    addressPlaceholder: '예: 서울 동대문구 장안동 000-0 또는 휘경동 000-0',
    messagePlaceholder: '예: 회기동 다가구 원룸 방쪼개기 이행강제금 대비 양성화 문의',
    nearbySlugs: ['seongdong-gu', 'jungnang-gu', 'seongbuk-gu', 'gwangjin-gu', 'jongno-gu'],
  },
  {
    slug: 'jungnang-gu',
    name: '중랑구',
    fullName: '서울특별시 중랑구',
    parentRegion: '서울특별시',
    metro: '서울',
    officeName: '중랑구청',
    department: '건축과',
    lawSearchQuery: '서울특별시 중랑구 주차장',
    keyDistricts: ['면목동', '상봉동', '중화동', '묵동', '망우동', '신내동'],
    housingProfile: 'urban-villa',
    localSummary:
      '중랑구는 면목·중화·망우·상봉·묵동 일대에 다세대·다가구주택과 모아타운(소규모주택정비 관리지역)이 서울에서 가장 활발히 분포한 지역 중 하나입니다. 빌라 옥탑방·베란다 증축, 근생빌라 주차장 검토, 정비사업 구역과의 관계를 함께 확인해야 합니다.',
    commonViolations: [
      {
        type: '면목·상봉·망우동 다세대(빌라) 옥탑·베란다 증축',
        scenario: '저층 밀집지 빌라의 최상층 옥탑방, 테라스 지붕, 베란다 확장 사례',
        keyCheck: '세대당 전용 85㎡ 기준, 공용부분 관리단 동의율, 이웃 정북일조 심의 대응',
      },
      {
        type: '면목·중화·묵동 근생빌라·방쪼개기',
        scenario: '1~2층 근생 호실 주거 전환 및 다가구 원룸 호실 증설 사례',
        keyCheck: '2023년 말 이전 주거 증빙, 부설주차장 기준, 1가구 2주택 세금 변화 점검',
      },
      {
        type: '신내·망우동 외곽 단독·다가구 증축',
        scenario: '노후 단독주택 창고·방 증축 및 개발제한구역 인접지 위반 사례',
        keyCheck: '단독 165㎡ 상한, 개발제한구역 지정 전후 완공 시점 및 항공사진 입증',
      },
    ],
    exclusionFocus: [
      '면목·중화·망우동 모아타운 및 재개발 추진 구역은 정비구역 지정·사업 지장 없음 확인과 감정평가 영향을 사전 검토해야 합니다.',
      '중랑구 자체 완화 조례 제정 현황을 중랑구청 건축과에서 확인하십시오.',
      '전세사기피해자 매수 피해주택에 해당하면 과태료와 주차장 추가 설치 의무 면제 특례를 적용받을 수 있습니다.',
    ],
    addressPlaceholder: '예: 서울 중랑구 면목동 000-0 또는 상봉동 000-0',
    messagePlaceholder: '예: 면목동 빌라 베란다 확장·옥탑방 양성화 대상 여부 문의',
    nearbySlugs: ['dongdaemun-gu', 'nowon-gu', 'gwangjin-gu', 'seongbuk-gu', 'guri-si', 'namyangju-si'],
  },
  {
    slug: 'seongbuk-gu',
    name: '성북구',
    fullName: '서울특별시 성북구',
    parentRegion: '서울특별시',
    metro: '서울',
    officeName: '성북구청',
    department: '건축과',
    lawSearchQuery: '서울특별시 성북구 주차장',
    keyDistricts: ['정릉동', '길음동', '돈암동', '안암동', '보문동', '장위동', '석관동', '성북동', '삼선동'],
    housingProfile: 'redevelopment-old',
    localSummary:
      '성북구는 안암·보문·돈암동 대학가 원룸 다가구, 정릉·성북·삼선동 구릉지 노후 주택, 장위·석관동 뉴타운·모아타운 인근 저층 주거지가 다양하게 섞여 있습니다. 경사지 구옥의 경계·일조 심의와 정비구역 예외, 대학가 방쪼개기 주차장 검토가 주요 쟁점입니다.',
    commonViolations: [
      {
        type: '안암·보문·정릉동 대학가 다가구 방쪼개기·근생빌라',
        scenario: '고려대·국민대·성신여대 인근 원룸 가구 증설 및 근생 호실 주거 사용',
        keyCheck: '다가구 660㎡ 기준, 증가 가구 주차장·소방 보강 및 2023-12-31 이전 주거 증빙',
      },
      {
        type: '장위·석관·삼선동 노후 다세대·다가구 옥탑 증축',
        scenario: '구도심 주택의 옥탑방·발코니·다용도실 무단 증축 사례',
        keyCheck: '정비구역 지정 여부 및 사업 지장 없음 확인, 항공사진 완공 시점 증빙',
      },
      {
        type: '성북동·정릉동 단독주택 테라스·지하·창고 증축',
        scenario: '경사지 단독주택의 증축으로 연면적이 증가한 사례',
        keyCheck: '단독주택 165㎡ 기본 상한, 자연경관·보전산지 여부, 경사지 지표면·일조 검토',
      },
    ],
    exclusionFocus: [
      '장위재정비촉진구역, 성북·삼선·정릉 정비구역 및 모아타운 구역은 사업 지장 없음 확인이 선행되어야 합니다.',
      '성북동·정릉동 북한산 인접 필지는 보전산지·자연경관지구·도시계획시설 부지 여부를 토지이음에서 점검하십시오.',
      '성북구 자체 완화 조례(단독 330㎡·주차장 특례) 공포 여부를 성북구청 건축과에서 확인해야 합니다.',
    ],
    addressPlaceholder: '예: 서울 성북구 정릉동 000-0 또는 장위동 000-0',
    messagePlaceholder: '예: 정릉동 다가구주택 옥탑방 증축 및 완공 입증 방법 문의',
    nearbySlugs: ['jongno-gu', 'gangbuk-gu', 'dongdaemun-gu', 'nowon-gu', 'jungnang-gu'],
  },
  {
    slug: 'gangbuk-gu',
    name: '강북구',
    fullName: '서울특별시 강북구',
    parentRegion: '서울특별시',
    metro: '서울',
    officeName: '강북구청',
    department: '건축과',
    lawSearchQuery: '서울특별시 강북구 주차장',
    keyDistricts: ['미아동', '수유동', '번동', '우이동', '인수동', '삼양동'],
    housingProfile: 'redevelopment-old',
    localSummary:
      '강북구는 수유·미아·번동·삼양동 일대에 노후 다가구·다세대·단독주택이 밀집해 있고, 북한산 주변 고도지구·모아타운·신속통합기획 구역이 넓게 분포합니다. 구옥의 2023년 말 이전 완공 입증, 빌라 옥탑·베란다 공용부분 결의, 모아타운 구역 예외 확인이 핵심입니다.',
    commonViolations: [
      {
        type: '수유·미아·번동 다세대·다가구 옥탑방·베란다 증축',
        scenario: '저층 빌라·다가구 옥상 패널 증축, 베란다 확장, 외부 계단실 증축 사례',
        keyCheck: '다세대 전용 85㎡·다가구 660㎡ 상한, 공용부분 관리단 동의 및 정북일조 심의',
      },
      {
        type: '수유·삼양·인수동 근생빌라·방쪼개기',
        scenario: '1층·반지하 근린생활시설 주거 사용 및 임대 호실 분할 사례',
        keyCheck: '2023년 말 이전 주거 증빙, 부설주차장 기준, 피난·방화 보강 검토',
      },
      {
        type: '우이동·수유동 구릉지 단독주택 창고·테라스 증축',
        scenario: '북한산 인근 단독주택의 창고·다용도실·지붕 증축 사례',
        keyCheck: '단독 165㎡ 기본 상한, 북한산 인접 보전산지·도시계획시설 부지 제외 여부 확인',
      },
    ],
    exclusionFocus: [
      '번동·미아·수유 일대 모아타운 및 재개발 정비구역 해당 여부와 사업 지장 없음 인정 가능성을 먼저 확인하십시오.',
      '우이동·수유동 북한산 경계 필지는 보전산지·개발제한구역·고도지구 규제 여부를 토지이음에서 점검해야 합니다.',
      '강북구 자체 완화 조례 공포 현황을 강북구청 건축과에서 확인한 뒤 신고 일정을 잡으십시오.',
    ],
    addressPlaceholder: '예: 서울 강북구 수유동 000-0 또는 미아동 000-0',
    messagePlaceholder: '예: 수유동 다세대주택 베란다·옥탑방 양성화 가능 여부 문의',
    nearbySlugs: ['dobong-gu', 'nowon-gu', 'seongbuk-gu', 'eunpyeong-gu'],
  },
  {
    slug: 'dobong-gu',
    name: '도봉구',
    fullName: '서울특별시 도봉구',
    parentRegion: '서울특별시',
    metro: '서울',
    officeName: '도봉구청',
    department: '건축과',
    lawSearchQuery: '서울특별시 도봉구 주차장',
    keyDistricts: ['쌍문동', '방학동', '창동', '도봉동'],
    housingProfile: 'urban-villa',
    localSummary:
      '도봉구는 쌍문·방학·창동·도봉동 저층 주거지에 다세대·다가구주택과 노후 단독주택이 넓게 분포합니다. 소규모 주택의 옥탑방·베란다 증축, 근생빌라 주거 전환, 도봉산 인접 개발제한구역·보전산지 여부 확인이 실무 핵심입니다.',
    commonViolations: [
      {
        type: '쌍문·방학·창동 다세대(빌라) 베란다·옥탑 증축',
        scenario: '빌라 발코니 샤시 확장, 최상층 옥탑방 증축으로 위반건축물 등재된 사례',
        keyCheck: '세대 전용 85㎡ 기준, 다세대 공용부분 관리단 결의서 및 일조·구조 안전 심의',
      },
      {
        type: '쌍문·도봉동 근생빌라 및 다가구 방쪼개기',
        scenario: '근생 호실을 주택으로 사용하거나 원룸 호실을 늘린 사례',
        keyCheck: '2023-12-31 이전 주거 사용 자료, 부설주차장 기준, 이행강제금 기납부 횟수 확인',
      },
      {
        type: '도봉동·방학동 외곽 단독주택 증축',
        scenario: '단독주택 마당 창고·테라스 지붕·다용도실 무단 증축 사례',
        keyCheck: '단독 165㎡ 기본 상한, 개발제한구역·보전산지 제외 기준 및 일반 추인 가능성 비교',
      },
    ],
    exclusionFocus: [
      '도봉동·방학동 도봉산 인접 지역은 개발제한구역(그린벨트)과 보전산지 포함 여부를 토지이음에서 반드시 확인해야 합니다.',
      '쌍문·방학·창동 모아타운 및 정비구역 추진 필지는 사업 지장 없음 인정 여부를 사전 점검하십시오.',
      '도봉구 자체 완화 조례(단독 330㎡·주차장 특례) 제정 현황을 도봉구청 건축과에서 확인해야 합니다.',
    ],
    addressPlaceholder: '예: 서울 도봉구 쌍문동 000-0 또는 방학동 000-0',
    messagePlaceholder: '예: 쌍문동 빌라 옥탑방 증축 양성화 절차 및 비용 문의',
    nearbySlugs: ['gangbuk-gu', 'nowon-gu', 'uijeongbu-si', 'yangju-si'],
  },
  {
    slug: 'nowon-gu',
    name: '노원구',
    fullName: '서울특별시 노원구',
    parentRegion: '서울특별시',
    metro: '서울',
    officeName: '노원구청',
    department: '건축과',
    lawSearchQuery: '서울특별시 노원구 주차장',
    keyDistricts: ['공릉동', '상계동', '중계동', '하계동', '월계동'],
    housingProfile: 'urban-villa',
    localSummary:
      '노원구는 공릉·월계·상계동 저층 주거지에 대학가 다가구·다세대·노후 단독주택이 밀집해 있으며, 상계·중계동 외곽은 개발제한구역과 재개발 추진지가 인접합니다. 공릉·월계동 원룸·근생빌라와 상계동 구옥 증축의 대상 판정이 주요 상담 분야입니다.',
    commonViolations: [
      {
        type: '공릉·월계동 대학가 다가구 방쪼개기·근생빌라',
        scenario: '서울과기대·광운대 인근 원룸 가구 수 증설 및 근린생활시설 주거 전환 사례',
        keyCheck: '다가구 660㎡ 상한, 주거용 50% 이상, 증가 가구 주차장·소방 기준 검토',
      },
      {
        type: '상계·월계동 다세대·노후 단독 옥탑·베란다 증축',
        scenario: '저층 빌라·구옥의 발코니 확장, 옥탑방·창고 무단 증축 사례',
        keyCheck: '2023년 말 이전 완공 입증, 세대 85㎡·단독 165㎡ 기준 및 공용부분 동의율',
      },
      {
        type: '상계동·중계동 정비구역·외곽 필지 위반건축물',
        scenario: '상계뉴타운·백사마을 인근 등 정비·개발제한구역 인접 노후 주택 위반 사례',
        keyCheck: '정비구역 사업 지장 없음 확인 및 개발제한구역 지정 전후 완공 시점 검토',
      },
    ],
    exclusionFocus: [
      '상계·월계동 재개발·모아타운 구역과 수락산·불암산 인접 개발제한구역·보전산지 여부를 토지이음으로 선확인하십시오.',
      '노원구 자체 완화 조례(단독 330㎡·주차장 특례) 공포 현황을 노원구청 건축과에서 확인해야 합니다.',
      '다세대·다가구 매매·전세를 앞둔 경우 2027년 2월 이행강제금 반복·가중 시행 전 정리 시점을 잡는 것이 유리합니다.',
    ],
    addressPlaceholder: '예: 서울 노원구 공릉동 000-0 또는 상계동 000-0',
    messagePlaceholder: '예: 공릉동 다가구주택 근생 호실 주거 전환 양성화 문의',
    relatedProjectSlugs: ['gallery-31'],
    nearbySlugs: ['dobong-gu', 'gangbuk-gu', 'seongbuk-gu', 'jungnang-gu', 'uijeongbu-si', 'namyangju-si'],
  },
  {
    slug: 'eunpyeong-gu',
    name: '은평구',
    fullName: '서울특별시 은평구',
    parentRegion: '서울특별시',
    metro: '서울',
    officeName: '은평구청',
    department: '건축과',
    lawSearchQuery: '서울특별시 은평구 주차장',
    keyDistricts: ['불광동', '대조동', '갈현동', '역촌동', '응암동', '신사동', '증산동', '수색동', '진관동'],
    housingProfile: 'urban-villa',
    localSummary:
      '은평구는 갈현·대조·역촌·불광·응암·신사동 일대가 서울 서북권의 대표적인 다세대·빌라·근생빌라 밀집지이며, 진관동 한옥마을·단독주택지와 수색·증산·불광 재개발 구역도 공존합니다. 빌라 발코니·옥탑 증축과 근생빌라 주차장·동의율 검토가 핵심입니다.',
    commonViolations: [
      {
        type: '갈현·대조·역촌·응암동 다세대(빌라) 옥탑·발코니 증축',
        scenario: '구릉지·이면도로 빌라의 베란다 확장, 최상층 옥탑방, 테라스 지붕 무단 증축',
        keyCheck: '세대 전용 85㎡ 상한, 공용부분 변경 시 집합건물 관리단 결의 및 일조·경계 심의',
      },
      {
        type: '불광·응암·신사동 근생빌라·방쪼개기',
        scenario: '1~2층 근생 호실 주거 전환 및 다가구 호실 증설로 단속된 사례',
        keyCheck: '2023년 말 이전 주거 사용 증빙, 부설주차장 기준, 전세사기피해자 면제 특례 해당 여부',
      },
      {
        type: '진관동·불광동 단독주택 증축 및 정비구역 인접 필지',
        scenario: '단독주택 테라스·창고 증축 및 재개발·모아타운 추진 구역 내 위반 사례',
        keyCheck: '단독 165㎡ 기본 상한, 정비구역·개발제한구역 제외 예외 확인',
      },
    ],
    exclusionFocus: [
      '불광·대조·갈현·응암·수색·증산 일대 재개발·모아타운 구역 지정 여부와 사업 지장 없음 확인이 우선입니다.',
      '북한산 인접 진관·불광동 필지는 개발제한구역·보전산지·역사문화 규제 여부를 토지이음에서 확인하십시오.',
      '은평구 자체 완화 조례(단독 330㎡·주차장 특례) 공포 여부를 은평구청 건축과에서 확인해야 합니다.',
    ],
    addressPlaceholder: '예: 서울 은평구 갈현동 000-0 또는 응암동 000-0',
    messagePlaceholder: '예: 역촌동 다세대주택 근생빌라 호실 양성화 가능 여부 문의',
    nearbySlugs: ['seodaemun-gu', 'mapo-gu', 'jongno-gu', 'gangbuk-gu', 'goyang-si'],
  },
  {
    slug: 'seodaemun-gu',
    name: '서대문구',
    fullName: '서울특별시 서대문구',
    parentRegion: '서울특별시',
    metro: '서울',
    officeName: '서대문구청',
    department: '건축과',
    lawSearchQuery: '서울특별시 서대문구 주차장',
    keyDistricts: ['연희동', '홍제동', '홍은동', '남가좌동', '북가좌동', '창천동(신촌)', '대현동', '북아현동', '충정로'],
    housingProfile: 'redevelopment-old',
    localSummary:
      '서대문구는 신촌·대현·연희동 대학가 다가구·단독주택과 홍제·홍은·남북가좌동 구릉지 빌라·정비구역이 넓게 분포합니다. 연희동 대형 단독주택의 165㎡ 면적 상한, 신촌 일대 방쪼개기 주차장, 홍제·홍은동 경사지 구옥의 일조·경계 심의가 핵심입니다.',
    commonViolations: [
      {
        type: '신촌·대현·연희동 대학가 다가구 방쪼개기·근생빌라',
        scenario: '연세대·이화여대 인근 원룸 가구 증설 및 저층 근생 주거 전환 사례',
        keyCheck: '다가구 660㎡ 상한, 주거용 50% 이상 비율, 증가 가구 주차장·소방 기준 검토',
      },
      {
        type: '홍제·홍은·남북가좌동 다세대·구옥 옥탑·베란다 증축',
        scenario: '구릉지 다세대·다가구 옥탑방·발코니 확장 및 정비구역 인근 위반 사례',
        keyCheck: '정비구역 사업 지장 없음 확인, 공용부분 결의, 경사지 정북일조·구조 안전 심의',
      },
      {
        type: '연희동 단독주택 테라스·창고·다락 무단 증축',
        scenario: '대형 단독주택 마당·옥상 증축으로 연면적이 165㎡를 넘는 사례',
        keyCheck: '단독 165㎡ 기본 상한(확대 조례 여부 확인) 및 일반 추인허가 가능성 선검토',
      },
    ],
    exclusionFocus: [
      '북아현·홍제·홍은·가좌 일대 재개발·모아타운 정비구역 지정 여부와 사업 지장 없음 인정 가능성을 확인해야 합니다.',
      '연희동 등 165㎡ 초과 단독주택은 특별법 기본 기준 초과이므로 조례 제정 여부와 일반 추인 가능성을 먼저 비교하십시오.',
      '서대문구 자체 완화 조례(단독 330㎡·주차장 특례) 공포 현황을 서대문구청 건축과에서 확인해야 합니다.',
    ],
    addressPlaceholder: '예: 서울 서대문구 연희동 000-0 또는 홍제동 000-0',
    messagePlaceholder: '예: 홍은동 다세대주택 옥탑 증축 및 정북일조 심의 가능 여부 문의',
    relatedProjectSlugs: ['gallery-58'],
    nearbySlugs: ['mapo-gu', 'eunpyeong-gu', 'jongno-gu', 'jung-gu-seoul'],
  },
  {
    slug: 'mapo-gu',
    name: '마포구',
    fullName: '서울특별시 마포구',
    parentRegion: '서울특별시',
    metro: '서울',
    officeName: '마포구청',
    department: '건축과',
    lawSearchQuery: '서울특별시 마포구 주차장',
    keyDistricts: ['연남동', '망원동', '합정동', '서교동', '성산동', '상수동', '아현동', '공덕동', '대흥동'],
    housingProfile: 'high-value-mixed',
    localSummary:
      '마포구는 망원·성산·연남·합정·서교동 일대에 다세대·다가구·상가주택이 밀집해 있고, 상업화로 인한 근생-주거 혼재 건물과 높은 시가표준액이 특징입니다. 상가주택의 주거용 50% 이상 판정, 망원·성산동 빌라·근생빌라 주차장 기준, 이행강제금 대비 과태료 비교가 필수입니다.',
    commonViolations: [
      {
        type: '연남·합정·서교동 상가주택 옥탑·테라스 증축 및 용도 혼재',
        scenario: '저층 카페·상가 위 주거층의 옥탑·발코니 무단 증축 사례',
        keyCheck: '건물 전체 연면적 중 실제 주거용 면적 50% 이상 충족 여부 정밀 실측',
      },
      {
        type: '망원·성산·대흥동 다세대·다가구·근생빌라',
        scenario: '저층 근생 호실 주거 전환, 원룸 방쪼개기, 빌라 발코니·옥탑 확장 사례',
        keyCheck: '2023년 말 이전 주거 증빙, 세대 85㎡·다가구 660㎡ 상한, 부설주차장 기준',
      },
      {
        type: '아현·공덕·염리동 노후 구옥 및 정비구역 인접지',
        scenario: '재개발 구역 인근 노후 다가구·단독주택의 무단 증축 사례',
        keyCheck: '정비구역 지정 여부·사업 지장 없음 확인 및 시계열 항공사진 완공 입증',
      },
    ],
    exclusionFocus: [
      '연남·서교·합정동 상권 내 상가주택은 상가 면적이 50% 이상이면 특별법 제외 대상이므로 일반 추인허가·원상복구를 비교해야 합니다.',
      '망원·성산·공덕 일대 모아타운·재개발 추진 구역 해당 여부를 토지이음에서 선확인하십시오.',
      '마포구 자체 완화 조례(단독 330㎡·주차장 특례) 공포 현황을 마포구청 건축과에서 확인해야 합니다.',
    ],
    addressPlaceholder: '예: 서울 마포구 망원동 000-0 또는 성산동 000-0',
    messagePlaceholder: '예: 망원동 다가구주택 근생 호실·옥탑방 양성화 가능 여부 문의',
    relatedProjectSlugs: ['gallery-53', 'gallery-54'],
    nearbySlugs: ['seodaemun-gu', 'yongsan-gu', 'yeongdeungpo-gu', 'eunpyeong-gu', 'gangseo-gu', 'goyang-si'],
  },
  {
    slug: 'yangcheon-gu',
    name: '양천구',
    fullName: '서울특별시 양천구',
    parentRegion: '서울특별시',
    metro: '서울',
    officeName: '양천구청',
    department: '건축과',
    lawSearchQuery: '서울특별시 양천구 주차장',
    keyDistricts: ['목동', '신월동', '신정동'],
    housingProfile: 'urban-villa',
    localSummary:
      '양천구는 신월동·신정동·목2~4동 일대에 다세대·다가구주택과 근생빌라가 집중 분포합니다. 특히 신월·신정동 일대는 빌라 옥탑방·베란다 증축, 근생빌라 주거 전환, 모아타운 추진 구역과 공항소음·고도제한 구역 검토가 주요 실무 포인트입니다.',
    commonViolations: [
      {
        type: '신월·신정·목2~4동 다세대(빌라) 옥탑·베란다 증축',
        scenario: '저층 밀집 빌라의 발코니 샤시 확장 및 최상층 옥탑방 증축 사례',
        keyCheck: '세대 전용 85㎡ 상한, 집합건물 공용부분 관리단 동의율, 일조·구조 안전 심의',
      },
      {
        type: '신월·목동 근생빌라 및 방쪼개기',
        scenario: '1~2층 근린생활시설을 주택으로 쓰거나 다가구 가구 수를 늘린 사례',
        keyCheck: '2023년 말 이전 주거 증빙, 부설주차장 기준, 1가구 2주택 세금 변화 점검',
      },
      {
        type: '목동·신정동 노후 다가구·상가주택 무단 증축',
        scenario: '점포 위 주거층 확장 및 계단실·창고 증축으로 단속된 사례',
        keyCheck: '전체 연면적 중 주거용 50% 이상, 다가구 660㎡ 기준 및 항공사진 완공 입증',
      },
    ],
    exclusionFocus: [
      '목동·신월·신정동 모아타운 및 재개발 추진 구역 해당 여부와 사업 지장 없음 확인이 필요합니다.',
      '김포공항 인접 신월동 일대는 항공기 소음·고도제한 등 관계 법령 저촉 여부를 현장조사 단계에서 함께 점검해야 합니다.',
      '양천구 자체 완화 조례(단독 330㎡·주차장 특례) 공포 현황을 양천구청 건축과에서 확인하십시오.',
    ],
    addressPlaceholder: '예: 서울 양천구 목동 000-0 또는 신월동 000-0',
    messagePlaceholder: '예: 신월동 다세대주택 베란다 확장·근생빌라 양성화 문의',
    nearbySlugs: ['gangseo-gu', 'guro-gu', 'yeongdeungpo-gu', 'bucheon-si'],
  },
  {
    slug: 'gangseo-gu',
    name: '강서구',
    fullName: '서울특별시 강서구',
    parentRegion: '서울특별시',
    metro: '서울',
    officeName: '강서구청',
    department: '건축과',
    lawSearchQuery: '서울특별시 강서구 주차장',
    keyDistricts: ['화곡동', '등촌동', '방화동', '공항동', '염창동', '가양동', '발산동', '마곡동'],
    housingProfile: 'urban-villa',
    localSummary:
      '강서구는 화곡·방화·등촌·공항동 일대가 서울에서 다세대·빌라·근생빌라 밀집도가 가장 높은 권역 중 하나입니다. 전세사기피해자 특례(과태료·주차장 의무 면제) 적용 가능 여부, 근생빌라 주거 입증, 빌라 공용부분 동의율과 모아타운 구역 검토가 핵심입니다.',
    commonViolations: [
      {
        type: '화곡·방화·등촌동 근생빌라(상가→주택) 양성화',
        scenario: '건축물대장상 근생 호실을 주택으로 매수·거주 중이거나 임대 중인 빌라 사례',
        keyCheck: '2023-12-31 이전 주거 사용 증빙, 전세사기피해자 매수 특례(과태료·주차 면제) 해당 여부, 주차장 기준',
      },
      {
        type: '화곡·공항동 다세대 옥탑방·베란다·필로티 증축',
        scenario: '최상층 옥상 증축, 발코니 확장, 필로티 내 창고·호실 무단 설치 사례',
        keyCheck: '세대 전용 85㎡ 기준, 공용부분 관리단 결의, 필로티 주차면 훼손 시 복구 여부 점검',
      },
      {
        type: '화곡·등촌동 다가구 원룸 방쪼개기',
        scenario: '허가 가구 수를 초과해 임대 호실을 분할한 다가구주택 사례',
        keyCheck: '다가구 660㎡ 상한, 증가 세대 주차장·방화·피난 기준 및 이행강제금 기납부 공제',
      },
    ],
    exclusionFocus: [
      '전세사기피해자 결정문을 받아 피해주택을 취득한 소유자는 특별법상 과태료와 부설주차장 추가 설치 의무가 모두 면제되므로 결정문·취득 증빙을 먼저 확인하십시오.',
      '화곡·방화·공항동 모아타운·재개발 구역 및 공항 고도제한·개발제한구역(과해·오곡·개화동) 포함 여부를 토지이음에서 확인해야 합니다.',
      '강서구 자체 완화 조례(단독 330㎡·주차장 특례) 공포 현황을 강서구청 건축과에서 확인하십시오.',
    ],
    addressPlaceholder: '예: 서울 강서구 화곡동 000-0 또는 방화동 000-0',
    messagePlaceholder: '예: 화곡동 근생빌라 호실 양성화(전세사기 특례/주차장 기준 포함) 문의',
    relatedProjectSlugs: ['gallery-39'],
    nearbySlugs: ['yangcheon-gu', 'yeongdeungpo-gu', 'mapo-gu', 'bucheon-si', 'gimpo-si', 'goyang-si'],
  },
  {
    slug: 'guro-gu',
    name: '구로구',
    fullName: '서울특별시 구로구',
    parentRegion: '서울특별시',
    metro: '서울',
    officeName: '구로구청',
    department: '건축과',
    lawSearchQuery: '서울특별시 구로구 주차장',
    keyDistricts: ['구로동', '개봉동', '고척동', '오류동', '가리봉동', '신도림동', '궁동', '항동'],
    housingProfile: 'urban-villa',
    localSummary:
      '구로구는 구로·가리봉·개봉·고척·오류동 일대 다세대·다가구·근생빌라 밀집지와 궁동·온수동 외곽 단독주택지가 공존합니다. 가리봉·구로동 노후 원룸 방쪼개기와 개봉·고척동 빌라 옥탑·베란다 증축, 외곽 개발제한구역 경계 확인이 핵심입니다.',
    commonViolations: [
      {
        type: '구로·가리봉동 다가구 원룸 방쪼개기·근생빌라',
        scenario: '구로디지털단지 인근 다가구 호실 증설 및 저층 근생 주거 전환 사례',
        keyCheck: '다가구 660㎡ 상한, 주거용 50% 이상, 주차장 추가 확보 및 소방 보강 검토',
      },
      {
        type: '개봉·고척·오류동 다세대(빌라) 베란다·옥탑 증축',
        scenario: '빌라 발코니 확장, 옥탑방 신설, 테라스 지붕 증축 사례',
        keyCheck: '세대 전용 85㎡ 기준, 공용부분 관리단 동의율 및 정북일조 심의 대응',
      },
      {
        type: '궁동·온수동 단독주택 창고·테라스 증축',
        scenario: '외곽 단독주택 마당·옥상 무단 증축 사례',
        keyCheck: '단독 165㎡ 기본 상한, 개발제한구역 지정 전후 완공 시점 확인',
      },
    ],
    exclusionFocus: [
      '가리봉·구로·개봉·오류동 모아타운 및 재개발 정비구역 해당 여부와 사업 지장 없음 확인이 필요합니다.',
      '궁동·항동·온수동 일대 개발제한구역 및 도시계획시설 부지 포함 여부를 토지이음에서 확인하십시오.',
      '구로구 자체 완화 조례(단독 330㎡·주차장 특례) 공포 여부를 구로구청 건축과에서 확인해야 합니다.',
    ],
    addressPlaceholder: '예: 서울 구로구 개봉동 000-0 또는 구로동 000-0',
    messagePlaceholder: '예: 구로동 다가구주택 방쪼개기·옥탑 증축 양성화 문의',
    relatedProjectSlugs: ['gallery-36'],
    nearbySlugs: ['geumcheon-gu', 'yangcheon-gu', 'yeongdeungpo-gu', 'gwangmyeong-si', 'bucheon-si'],
  },
  {
    slug: 'geumcheon-gu',
    name: '금천구',
    fullName: '서울특별시 금천구',
    parentRegion: '서울특별시',
    metro: '서울',
    officeName: '금천구청',
    department: '건축과',
    lawSearchQuery: '서울특별시 금천구 주차장',
    keyDistricts: ['독산동', '시흥동', '가산동'],
    housingProfile: 'urban-villa',
    localSummary:
      '금천구는 독산동·시흥동 일대 다세대·다가구·단독주택 밀집지와 가산동 준공업지역 인근 원룸·근생빌라가 특징입니다. 시흥·독산동 모아타운 추진 구역 예외 검토, 근생빌라 주차장·주거 입증, 노후 주택의 항공사진 완공 증빙이 실무 핵심입니다.',
    commonViolations: [
      {
        type: '독산·시흥동 다세대·다가구 옥탑·베란다 증축',
        scenario: '저층 주거지 빌라·구옥의 옥탑방 신설, 발코니 확장, 창고 증축 사례',
        keyCheck: '세대 전용 85㎡·다가구 660㎡ 상한, 공용부분 관리단 결의 및 일조 심의',
      },
      {
        type: '가산·독산동 원룸 방쪼개기·근생빌라',
        scenario: '가산디지털단지 인근 근생 호실 주거 전환 및 다가구 호실 분할 사례',
        keyCheck: '2023년 말 이전 주거 증빙, 전체 주거용 50% 이상, 부설주차장·소방 기준',
      },
      {
        type: '시흥동 구릉지 단독·다가구 구옥 증축',
        scenario: '관악산 인접 경사지 노후 주택의 무단 증축 사례',
        keyCheck: '단독 165㎡ 기본 상한, 보전산지·도시계획시설 부지 제외 여부 확인',
      },
    ],
    exclusionFocus: [
      '시흥동·독산동 모아타운 및 신속통합기획 구역은 정비구역 지정 여부와 사업 지장 없음 확인이 우선입니다.',
      '가산동 준공업지역 상가·공장 복합 건물은 주거용 50% 이상 요건 충족 여부를 실측으로 정확히 계산해야 합니다.',
      '금천구 자체 완화 조례 공포 현황을 금천구청 건축과에서 확인하십시오.',
    ],
    addressPlaceholder: '예: 서울 금천구 독산동 000-0 또는 시흥동 000-0',
    messagePlaceholder: '예: 독산동 다가구주택 옥탑방·근생 호실 양성화 문의',
    nearbySlugs: ['guro-gu', 'gwanak-gu', 'gwangmyeong-si', 'anyang-si'],
  },
  {
    slug: 'yeongdeungpo-gu',
    name: '영등포구',
    fullName: '서울특별시 영등포구',
    parentRegion: '서울특별시',
    metro: '서울',
    officeName: '영등포구청',
    department: '건축과',
    lawSearchQuery: '서울특별시 영등포구 주차장',
    keyDistricts: ['신길동', '대림동', '당산동', '양평동', '영등포동', '도림동', '문래동'],
    housingProfile: 'urban-villa',
    localSummary:
      '영등포구는 신길·대림·도림·양평·당산동 일대에 다세대·다가구·근생빌라가 밀집해 있고, 신길뉴타운·대림·도림동 일대 정비구역이 넓게 맞물려 있습니다. 근생빌라·방쪼개기 주차장 검토와 준공업지역(문래·양평동) 주거 비율(50%) 확인이 중요합니다.',
    commonViolations: [
      {
        type: '신길·대림·도림동 다세대·다가구·근생빌라',
        scenario: '저층 근생 주거 전환, 원룸 방쪼개기, 빌라 베란다·옥탑방 무단 증축 사례',
        keyCheck: '2023-12-31 이전 주거 증빙, 세대 85㎡·다가구 660㎡ 상한, 부설주차장 기준',
      },
      {
        type: '당산·양평·문래동 상가주택·다가구 증축',
        scenario: '1층 점포·공장 위 주거층 옥탑·발코니 확장 사례',
        keyCheck: '건물 전체 연면적 중 실제 주거용 면적 50% 이상 충족 여부 정밀 계산',
      },
      {
        type: '신길·대림·도림동 정비구역 인근 구옥 증축',
        scenario: '재개발·모아타운 추진 구역 내 노후 주택 무단 증축 사례',
        keyCheck: '정비구역 지정 여부·사업 지장 없음 인정 가능성 및 감정평가 영향 검토',
      },
    ],
    exclusionFocus: [
      '신길·대림·도림·영등포동 재개발·모아타운 구역은 정비구역 예외 인정 여부를 사전 확인해야 합니다.',
      '영등포구 자체 완화 조례(단독 330㎡·주차장 특례) 공포 현황을 영등포구청 건축과에서 확인하십시오.',
      '을지건축은 신길동 근린생활시설 등 영등포구 설계 실적을 보유하고 있습니다.',
    ],
    addressPlaceholder: '예: 서울 영등포구 신길동 000-0 또는 대림동 000-0',
    messagePlaceholder: '예: 대림동 다가구주택 방쪼개기·근생빌라 양성화 가능 여부 문의',
    relatedProjectSlugs: ['gallery-59'],
    nearbySlugs: ['dongjak-gu', 'guro-gu', 'yangcheon-gu', 'mapo-gu', 'gangseo-gu'],
  },
  {
    slug: 'dongjak-gu',
    name: '동작구',
    fullName: '서울특별시 동작구',
    parentRegion: '서울특별시',
    metro: '서울',
    officeName: '동작구청',
    department: '건축과',
    lawSearchQuery: '서울특별시 동작구 주차장',
    keyDistricts: ['사당동', '상도동', '신대방동', '노량진동', '흑석동', '대방동', '본동'],
    housingProfile: 'redevelopment-old',
    localSummary:
      '동작구는 사당·상도·신대방·노량진동 일대 구릉지 다세대·다가구·근생빌라가 밀집해 있고, 노량진·흑석뉴타운과 사당·상도동 모아타운·재개발 추진지가 활발합니다. 대학가·고시촌 원룸 방쪼개기와 구릉지 경계·일조 심의, 정비구역 예외 검토가 핵심입니다.',
    commonViolations: [
      {
        type: '상도·노량진·사당동 원룸 다가구 방쪼개기·근생빌라',
        scenario: '숭실대·중앙대·노량진 인근 다가구 가구 증설 및 근생 호실 주거 사용',
        keyCheck: '다가구 660㎡ 상한, 주거용 50% 이상, 증가 가구 주차장·소방 보강 검토',
      },
      {
        type: '사당·상도·신대방동 구릉지 다세대 옥탑·베란다 증축',
        scenario: '경사지 빌라의 최상층 옥탑방, 테라스 지붕, 베란다 확장 사례',
        keyCheck: '세대 전용 85㎡ 상한, 공용부분 관리단 동의율 및 경사지 일조·경계 심의',
      },
      {
        type: '노량진·흑석·상도동 정비구역 내 노후 주택',
        scenario: '정비사업 추진 구역 안의 노후 다가구·단독주택 무단 증축 사례',
        keyCheck: '정비구역 사업 지장 없음 확인 및 입주권·감정평가 영향 사전 점검',
      },
    ],
    exclusionFocus: [
      '노량진·흑석 재정비촉진구역 및 사당·상도동 모아타운·재개발 구역은 사업 지장 여부를 먼저 확인해야 합니다.',
      '동작구 자체 완화 조례(단독 330㎡·주차장 특례) 공포 현황을 동작구청 건축과에서 확인하십시오.',
      '구릉지 노후 빌라는 인접 대지 경계 침범이나 옹벽·구조 안전 보완이 건축위원회 심의 핵심 쟁점입니다.',
    ],
    addressPlaceholder: '예: 서울 동작구 상도동 000-0 또는 사당동 000-0',
    messagePlaceholder: '예: 상도동 다가구주택 옥탑방 증축·방쪼개기 양성화 문의',
    relatedProjectSlugs: ['gallery-35', 'gallery-12'],
    nearbySlugs: ['gwanak-gu', 'seocho-gu', 'yeongdeungpo-gu', 'yongsan-gu'],
  },
  {
    slug: 'gwanak-gu',
    name: '관악구',
    fullName: '서울특별시 관악구',
    parentRegion: '서울특별시',
    metro: '서울',
    officeName: '관악구청',
    department: '건축과',
    lawSearchQuery: '서울특별시 관악구 주차장',
    keyDistricts: ['신림동', '봉천동(청룡·행운·낙성대·은천·인헌)', '남현동', '대학동', '서원동', '미성동'],
    housingProfile: 'urban-villa',
    localSummary:
      '관악구는 신림동·봉천동·대학동·남현동 일대에 다가구 원룸, 다세대주택, 근생빌라가 밀집한 서울 대표 위반건축물 상담 수요 지역입니다. 방쪼개기·근생빌라 주차장 기준, 전세사기피해자 특례 해당 여부, 신림·봉천 재개발·모아타운 구역 예외 확인이 핵심입니다.',
    commonViolations: [
      {
        type: '신림·대학·봉천동 원룸 다가구 방쪼개기',
        scenario: '서울대·신림역 인근 다가구주택 가구 수 증설 및 옥탑방 원룸 증축 사례',
        keyCheck: '다가구 660㎡ 상한, 증가 세대 주차장·방화·피난 기준, 2027년 가중 대비 총액 비교',
      },
      {
        type: '봉천·신림·남현동 근생빌라(상가→주택)',
        scenario: '1~2층·반지하 근린생활시설을 주택으로 개조해 사용 중인 다세대·다가구 사례',
        keyCheck: '2023-12-31 이전 주거 사용 증빙, 부설주차장 기준, 전세사기피해자 면제 특례 확인',
      },
      {
        type: '신림·미성·은천동 구릉지 다세대 베란다·옥탑 증축',
        scenario: '경사지 빌라 발코니 확장·옥탑 증축으로 위반건축물 표기가 등재된 사례',
        keyCheck: '세대 전용 85㎡ 기준, 공용부분 관리단 결의 및 이웃 정북일조 심의 대응',
      },
    ],
    exclusionFocus: [
      '신림재정비촉진구역 및 봉천·신림·난곡 모아타운·재개발 구역은 정비구역 지정·사업 지장 없음 확인이 필수입니다.',
      '관악산 인접 남현·대학·삼성동 필지는 개발제한구역·보전산지·도시계획시설 부지 여부를 토지이음에서 확인하십시오.',
      '관악구 자체 완화 조례(단독 330㎡·주차장 특례) 공포 현황을 관악구청 건축과에서 확인해야 합니다.',
    ],
    addressPlaceholder: '예: 서울 관악구 신림동 000-0 또는 봉천동 000-0',
    messagePlaceholder: '예: 신림동 다가구 원룸 방쪼개기·옥탑방 양성화 가능 여부 문의',
    nearbySlugs: ['dongjak-gu', 'seocho-gu', 'geumcheon-gu', 'anyang-si', 'gwangmyeong-si'],
  },

  // =========================================================================
  // 2. 경기도 (31개 전 시·군 — 양평군, 화성시, 고양시 및 전 시·군 완비)
  // =========================================================================
  {
    slug: 'yangpyeong-gun',
    name: '양평군',
    fullName: '경기도 양평군',
    parentRegion: '경기도',
    metro: '경기',
    officeName: '양평군청',
    department: '허가과 · 건축과',
    verifiedOrdinance: {
      title: '양평군 특정건축물 정리에 관한 특별조치 조례(조례 제3262호, 2026-12-30 공포)',
      summary:
        '단독주택 양성화 적용 기준을 연면적 330㎡ 이하로 확대하고, 특정건축물 양성화 시 부설주차장 설치 의무를 면제하며 지원센터 설치 근거를 마련한 조례입니다.',
      href: 'https://www.law.go.kr/자치법규/양평군특정건축물정리에관한특별조치조례',
      checkedAt: '2027-01-02',
      detachedMaxSqm: 330,
      parkingRelief: 'exempt',
    },
    lawSearchQuery: '경기도 양평군 특정건축물',
    keyDistricts: ['양평읍', '양서면', '서종면', '옥천면', '용문면', '강하면', '강상면', '개군면', '지평면'],
    housingProfile: 'rural-detached',
    localSummary:
      '양평군은 양서·서종·옥천·강하·강상·용문면과 양평읍 일대에 전원주택과 단독주택이 밀집해 있어, 데크·썬룸·창고·다락 무단 증축 상담이 매우 많은 지역입니다. 특히 2026년 12월 30일 「양평군 특정건축물 정리에 관한 특별조치 조례(제3262호)」가 공포되어 단독주택 연면적 330㎡ 이하 확대와 부설주차장 설치 의무 면제 특례가 적용되며, 상수원보호구역·보전산지·개발제한구역 판정과 건폐율 여유 필지의 일반 추인허가 비교가 핵심입니다.',
    commonViolations: [
      {
        type: '양서·서종·옥천·강하면 전원주택 썬룸·데크 지붕 확장',
        scenario: '사용승인 후 테라스·데크에 유리·판넬 지붕과 벽체를 설치해 거실·온실로 증축한 사례',
        keyCheck: '양평군 조례 제3262호 적용(무단 증축 포함 연면적 330㎡ 이하) 및 건폐율 여유 시 일반 추인 비교',
      },
      {
        type: '양평읍·용문·강상면 단독주택 창고·차고·다락 무단 증축',
        scenario: '마당 조립식 창고·보일러실 신설, 2층 다락방 층고 상향·주거 개조로 항공사진 단속된 사례',
        keyCheck: '2023년 12월 31일 이전 완공 시계열 항공사진 증빙, 대지 경계 이격·정화조 용량 검토',
      },
      {
        type: '농막·근생·창고 허가 건물의 주거 무단 사용',
        scenario: '창고·근린생활시설로 허가받은 뒤 주택으로 개조해 실거주 중인 비도시지역 사례',
        keyCheck: '양평군 조례 주차장 면제 적용 여부, 주거용 50% 이상·2023년 말 이전 주거 증빙(전기·수도·전입) 확보',
      },
    ],
    exclusionFocus: [
      '「양평군 특정건축물 정리에 관한 특별조치 조례(제3262호, 2026-12-30 공포)」로 단독주택 연면적 330㎡ 이하 확대와 부설주차장 설치 의무 면제 특례가 시행 중입니다.',
      '양서·서종·강하·옥천면 등은 팔당 상수원보호구역·자연보전권역·보전산지·개발제한구역·접도구역이 넓게 분포하므로 토지이음(eum.go.kr)에서 특별법 제외구역 해당 여부를 필지별로 반드시 확인해야 합니다.',
      '계획관리지역·보전관리지역 단독주택 중 건폐율(20~40%) 여유가 남아 있다면, 과태료 5회분이 부과되는 특별법보다 일반 추인(증축 신고·허가)이 비용과 속도 면에서 훨씬 유리할 수 있습니다.',
    ],
    customFaq: [
      {
        question: '양평군 전원주택 데크에 썬룸(유리 지붕·창호)을 달아 단속되었는데 양성화할 수 있습니까?',
        answer:
          '2023년 12월 31일 이전에 완공되었고 제외구역(보전산지·접도구역 등)이 아니며, 양평군 조례 제3262호 기준(썬룸 면적 합산 연면적 330㎡ 이하)을 충족하면 특별법 신고 대상이 됩니다. 다만 대지 건폐율 여유가 남아 있다면 과태료 부담이 적은 일반 추인(증축 신고)이 가능한지 먼저 비교하는 것이 유리합니다.',
      },
      {
        question: '양평군 단독주택이 210㎡인데 330㎡까지 양성화가 됩니까?',
        answer:
          '네. 2026년 12월 30일 공포된 양평군 특정건축물 정리에 관한 특별조치 조례(제3262호) 제2조로 단독주택 적용 기준이 연면적 330㎡ 이하로 확대되었고 제4조로 부설주차장 설치 의무도 면제됩니다. 다만 보전산지·접도구역 등 제외구역과 일반 추인 유불리를 함께 검토하십시오.',
      },
      {
        question: '양평군 상수원보호구역·수변구역이나 보전산지 안의 전원주택도 양성화 대상입니까?',
        answer:
          '보전산지, 접도구역, 상습재해구역, 환경정비구역 등은 법 제3조 제2항에 따라 특별법 적용에서 제외됩니다. 개발제한구역은 구역 지정 전 건축분에 한해 예외가 있으며, 팔당 상수원·수변 관련 규제는 개별 필지의 토지이용계획확인원과 양평군청 협의를 통해 적용 가능 여부를 정확히 가려야 합니다.',
      },
    ],
    addressPlaceholder: '예: 경기 양평군 양서면 ○○리 000-0 또는 서종면 ○○리',
    messagePlaceholder: '예: 양평군 단독주택(약 140㎡) 데크 썬룸·창고 약 20㎡ 무단 증축 — 추인 vs 특별법 양성화 문의',
    relatedProjectSlugs: ['gallery-84', 'yeoju-logistics-center-91'],
    relatedPostSlugs: [
      'retroactive-building-permit',
      'legalization-completion-date-proof',
      'violation-legalization-tax-ordinance',
      'balcony-attic-piloti-area-exclusion',
    ],
    nearbySlugs: ['gwangju-si-gyeonggi', 'namyangju-si', 'yeoju-si', 'gapyeong-gun', 'chuncheon-si', 'hanam-si'],
    featured: true,
  },
  {
    slug: 'hwaseong-si',
    name: '화성시',
    fullName: '경기도 화성시',
    parentRegion: '경기도',
    metro: '경기',
    officeName: '화성특례시청',
    department: '건축정책과 · 허가민원과',
    lawSearchQuery: '경기도 화성시 특정건축물',
    keyDistricts: ['동탄(이주자택지·청계·영천·목동)', '향남읍', '봉담읍', '남양읍', '병점동', '진안동', '반월동', '비봉면', '매송면', '송산면'],
    housingProfile: 'suburban-newtown',
    localSummary:
      '화성시는 동탄신도시 이주자택지 점포겸용 단독·상가주택, 병점·진안·봉담·향남의 다세대·다가구 밀집지, 남양·비봉·매송·송산면의 전원주택·도농복합 필지가 공존하는 전국 최대 규모 기초지자체 중 하나입니다. 동탄 상가주택의 주거 비율(50%)·방쪼개기, 도농복합 단독주택의 165㎡/330㎡ 기준, 지구단위계획·개발제한구역 확인이 핵심입니다.',
    commonViolations: [
      {
        type: '동탄 이주자택지·향남·봉담 점포겸용 상가주택 방쪼개기·다락 확장',
        scenario: '1층 상가 위 2~4층 다가구·단독주택에서 가구 수를 늘리거나 다락·발코니를 확장한 사례',
        keyCheck: '1층 상가를 포함한 건물 전체 연면적 중 실제 주거용 50% 이상, 다가구 660㎡ 상한, 주차장·지구단위계획 확인',
      },
      {
        type: '병점·진안·반월동 다세대·다가구 옥탑·근생빌라',
        scenario: '구도심·역세권 빌라 베란다 확장, 옥탑방 증축, 근생 호실 주거 전환 사례',
        keyCheck: '세대 전용 85㎡·다가구 660㎡ 기준, 2023년 말 이전 주거 증빙 및 부설주차장 기준 확인',
      },
      {
        type: '남양읍·비봉·매송·송산면 단독·전원주택 증축',
        scenario: '전원주택지·농촌 주택의 데크 지붕·썬룸·조립식 창고 무단 증축 사례',
        keyCheck: '단독 165㎡ 기본 상한(화성시 조례 확대 여부), 개발제한구역(매송·비봉 일부)·보전산지·일반 추인 비교',
      },
    ],
    exclusionFocus: [
      '동탄1·2신도시 등 택지개발지구 이주자택지는 지구단위계획(가구 수·층수·용도 제한)과 상가 비중(주거 50% 이상) 충족 여부를 반드시 먼저 검토해야 합니다.',
      '매송·비봉·봉담 일부 필지의 개발제한구역, 화성 서부 읍·면의 보전산지·접도구역·군사시설보호구역 해당 여부를 토지이음에서 확인하십시오.',
      '을지건축은 화성시 남양읍 전원주택단지 설계 실적을 보유하고 있으며, 화성시 필지별 추인허가와 특별법 양성화 유불리를 함께 비교 검토합니다.',
    ],
    customFaq: [
      {
        question: '화성 동탄 이주자택지 점포겸용 주택(상가주택)에서 방쪼개기나 다락 확장을 양성화할 수 있습니까?',
        answer:
          '2023년 12월 31일 이전 완공되었고, 1층 상가를 포함한 건물 전체 연면적 중 실제 주거용 면적이 50% 이상이며 다가구 연면적 660㎡(단독은 165㎡·조례 시 최대 330㎡) 이하라면 검토 대상이 됩니다. 다만 방쪼개기는 증가 가구분 주차장 확보와 피난·소방 기준, 택지개발지구 지구단위계획 저촉 여부를 함께 확인해야 합니다.',
      },
      {
        question: '화성시 남양읍·봉담읍 전원주택 창고나 테라스 증축은 특별법과 일반 추인 중 무엇이 유리합니까?',
        answer:
          '대지에 건폐율·용적률 여유가 남아 있고 현행 건축 기준(이격거리·정화조·도로)을 맞출 수 있다면, 이행강제금 5회분 과태료가 붙는 특별법보다 일반 추인(증축 신고·허가)이 비용 면에서 유리한 경우가 많습니다. 대지 조건과 위반 면적을 먼저 검토해 유리한 경로를 선택해야 합니다.',
      },
    ],
    addressPlaceholder: '예: 경기 화성시 동탄 ○○동 또는 향남읍·남양읍 000-0',
    messagePlaceholder: '예: 동탄 상가주택 다락·방쪼개기 또는 남양읍 단독주택 창고 증축 양성화 문의',
    relatedProjectSlugs: ['gallery-90', 'gallery-87'],
    relatedPostSlugs: [
      'legalization-examples',
      'balcony-attic-piloti-area-exclusion',
      'shop-villa-legalization-parking',
      'retroactive-building-permit',
    ],
    nearbySlugs: ['suwon-si', 'osan-si', 'pyeongtaek-si', 'yongin-si', 'ansan-si', 'siheung-si'],
    featured: true,
  },
  {
    slug: 'goyang-si',
    name: '고양시',
    fullName: '경기도 고양시',
    parentRegion: '경기도',
    metro: '경기',
    officeName: '고양특례시청',
    department: '건축정책과 · 각 구청(덕양·일산동·일산서) 건축과',
    lawSearchQuery: '경기도 고양시 특정건축물',
    keyDistricts: ['일산동구(정발산·마두·풍동·식사)', '일산서구(대화·주엽·일산·탄현)', '덕양구(화정·행신·원당·능곡·삼송·지축·고양동)'],
    housingProfile: 'suburban-newtown',
    localSummary:
      '고양시는 일산동·서구(정발산·마두·대화·주엽)의 단독·점포겸용 주택단지와 풍동·탄현·일산동 빌라, 덕양구(화정·행신·원당·능곡·삼송·고양동)의 구도심 다가구·개발제한구역 인접지가 뚜렷하게 나뉩니다. 구청별(덕양구·일산동구·일산서구) 관할 건축과 확인, 일산 점포주택의 주거 비율 50%·방쪼개기, 덕양구 그린벨트·군사시설보호구역·정비구역 예외 검토가 핵심입니다.',
    commonViolations: [
      {
        type: '일산 정발산·마두·대화·주엽동 점포주택·단독주택 증축·방쪼개기',
        scenario: '1기 신도시 단독·점포주택지의 다락·발코니 확장, 가구 수 증설, 외부 창고 증축 사례',
        keyCheck: '주거용 50% 이상, 단독 165㎡(조례 확대 시 최대 330㎡)·다가구 660㎡ 상한 및 증가 가구 주차장 기준',
      },
      {
        type: '덕양구 화정·행신·원당·능곡동 다세대·다가구·근생빌라',
        scenario: '구도심 빌라 옥탑방·베란다 증축, 근생 호실 주거 전환, 원룸 방쪼개기 사례',
        keyCheck: '세대 전용 85㎡ 상한, 2023-12-31 이전 주거 증빙, 원당·능곡 재정비촉진구역 예외 인정 여부',
      },
      {
        type: '고양동·관산·벽제·삼송 외곽 단독주택·개발제한구역 인접 필지',
        scenario: '외곽 단독·전원주택의 썬룸·창고·테라스 무단 증축으로 단속된 사례',
        keyCheck: '개발제한구역·군사시설보호구역 지정 전후 완공 시점 확인 및 시계열 항공사진 증빙',
      },
    ],
    exclusionFocus: [
      '고양시는 덕양구·일산동구·일산서구 3개 구청이 건축 인허가를 분담하므로, 관할 구청 건축과에서 시정명령 이력과 고양시 자체 완화 조례(단독 330㎡·주차장 특례) 제정 현황을 확인해야 합니다.',
      '덕양구 외곽·강매·화전·고양동·관산동 등은 개발제한구역(그린벨트)과 군사시설 보호구역이 넓게 분포해 구역 지정 이전 완공 여부 확인이 필수입니다.',
      '원당·능곡 재정비촉진구역 등 정비구역 내 위반건축물은 사업 지장 없음 인정 가능성과 감정평가 영향을 함께 점검해야 합니다.',
    ],
    customFaq: [
      {
        question: '고양시 일산 정발산동·마두동 단독·점포주택의 옥탑·다락 증축도 양성화 대상입니까?',
        answer:
          '2023년 12월 31일 이전 완공되었고 전체 연면적 중 주거용이 50% 이상이며 면적 상한(단독 기본 165㎡·조례 확대 시 최대 330㎡, 다가구 660㎡)을 충족하면 신고 대상이 됩니다. 일산 단독주택지는 165㎡를 초과하는 필지가 많으므로 고양시 확대 조례 제정 여부와 다가구·단독 용도 구분을 먼저 확인해야 합니다.',
      },
      {
        question: '고양시 덕양구 개발제한구역(그린벨트)이나 군사시설 보호구역 안의 주택도 신청할 수 있습니까?',
        answer:
          '개발제한구역과 군사시설 보호구역은 원칙적으로 특별법 적용에서 제외되지만, 법 제3조 제2항에 따라 해당 구역으로 지정되기 전에 건축·증축된 건축물은 예외적으로 신고할 수 있습니다. 토지이용계획확인원과 구역 지정 시점, 항공사진을 대조해 정확히 판별해야 합니다.',
      },
    ],
    addressPlaceholder: '예: 경기 고양시 일산동구 정발산동 000-0 또는 덕양구 행신동 000-0',
    messagePlaceholder: '예: 일산 점포주택 다락 확장 또는 덕양구 빌라 옥탑방 양성화 가능 여부 문의',
    relatedProjectSlugs: ['gallery-58', 'gallery-39'],
    relatedPostSlugs: [
      'legalization-examples',
      'redevelopment-violation-legalization-guide',
      'violation-legalization-tax-ordinance',
      'legalization-completion-date-proof',
    ],
    nearbySlugs: ['paju-si', 'gimpo-si', 'eunpyeong-gu', 'mapo-gu', 'gangseo-gu', 'yangju-si'],
    featured: true,
  },
  {
    slug: 'suwon-si',
    name: '수원시',
    fullName: '경기도 수원시',
    parentRegion: '경기도',
    metro: '경기',
    officeName: '수원특례시청',
    department: '건축과 · 4개 구청(장안·권선·팔달·영통) 건축과',
    lawSearchQuery: '경기도 수원시 특정건축물',
    keyDistricts: ['인계동', '매탄동', '세류동', '권선동', '영화동', '조원동', '우만동', '원천동', '광교 이주자택지'],
    housingProfile: 'urban-villa',
    localSummary:
      '수원시는 팔달·장안·권선구 구도심 다세대·다가구·근생빌라 밀집지와 영통·광교 이주자택지 상가주택이 공존합니다. 대학가(아주대·성균관대·경기대) 원룸 방쪼개기, 세류·매교·영화동 구옥 증축, 광교 점포주택 주거비율 50% 판정이 주요 상담 분야입니다.',
    commonViolations: [
      {
        type: '우만·매탄·율전·세류동 다가구 원룸 방쪼개기·근생빌라',
        scenario: '대학가·역세권 다가구주택 가구 증설 및 1~2층 근생 호실 주거 전환 사례',
        keyCheck: '다가구 660㎡ 상한, 주거용 50% 이상, 증가 가구 부설주차장·소방 보강 확인',
      },
      {
        type: '영화·조원·권선동 다세대(빌라) 옥탑·베란다 증축',
        scenario: '구도심 빌라의 발코니 확장·옥탑방 신설로 위반건축물 표기가 등재된 사례',
        keyCheck: '세대 전용 85㎡ 기준, 공용부분 관리단 동의율 및 일조·구조 심의 대비',
      },
      {
        type: '광교·호매실 점포겸용 주택 다락·테라스 확장',
        scenario: '택지개발지구 상가주택의 다락 개조, 테라스 지붕 설치, 가구 분할 사례',
        keyCheck: '상가 포함 전체 연면적 대비 주거용 50% 이상 및 지구단위계획 검토',
      },
    ],
    exclusionFocus: [
      '수원시 4개 구청(장안·권선·팔달·영통) 건축과에서 수원시 자체 완화 조례 제정 여부와 시정명령 이력을 확인하십시오.',
      '팔달·장안구 재개발·정비구역과 화성 성곽 주변 역사문화환경 보존지역 해당 여부를 토지이음으로 선확인해야 합니다.',
      '세류·권선동 비행안전구역(군사시설) 인접 필지는 제외 예외(지정 전 건축) 여부를 점검해야 합니다.',
    ],
    addressPlaceholder: '예: 경기 수원시 팔달구 인계동 000-0 또는 권선구 세류동 000-0',
    messagePlaceholder: '예: 수원 매탄동 다가구 원룸 방쪼개기·옥탑 증축 양성화 문의',
    relatedProjectSlugs: ['gallery-69'],
    nearbySlugs: ['yongin-si', 'hwaseong-si', 'osan-si', 'anyang-si', 'gunpo-si', 'uiwang-si'],
  },
  {
    slug: 'yongin-si',
    name: '용인시',
    fullName: '경기도 용인시',
    parentRegion: '경기도',
    metro: '경기',
    officeName: '용인특례시청',
    department: '건축과 · 3개 구청(처인·기흥·수지) 건축허가과',
    lawSearchQuery: '경기도 용인시 특정건축물',
    keyDistricts: ['수지구(죽전·풍덕천·동천·고기동)', '기흥구(보정·신갈·동백·구갈·보라)', '처인구(김량장·역북·모현·포곡·양지)'],
    housingProfile: 'suburban-newtown',
    localSummary:
      '용인시는 수지·기흥구(동천·고기·동백·보정동)의 타운하우스·단독·점포주택과 처인구(모현·포곡·양지·원삼면) 전원주택·농촌주택, 신갈·김량장동 구도심 빌라가 넓게 혼재합니다. 타운하우스 테라스·썬룸 증축, 처인구 단독주택 165㎡/330㎡ 기준과 보전산지·수변규제 확인이 핵심입니다.',
    commonViolations: [
      {
        type: '동천·고기·동백·보정동 타운하우스·단독주택 썬룸·테라스 증축',
        scenario: '단독·타운하우스 마당 데크에 지붕·창호를 설치하거나 다락을 확장한 사례',
        keyCheck: '단독 165㎡ 기본 상한(용인시 확대 조례 여부), 지구단위계획 및 일반 추인 가능성 비교',
      },
      {
        type: '신갈·구갈·김량장·역북동 다가구·다세대·근생빌라',
        scenario: '구도심·대학가 원룸 방쪼개기, 옥탑 증축, 근생 호실 주거 사용 사례',
        keyCheck: '다세대 85㎡·다가구 660㎡ 상한, 2023년 말 이전 주거 증빙 및 부설주차장 기준',
      },
      {
        type: '처인구 모현·포곡·양지·이동읍 전원주택 창고·증축',
        scenario: '비도시지역 단독주택의 조립식 창고·차고·방 무단 증축 사례',
        keyCheck: '보전산지·자연보전권역·접도구역 제외 여부 및 건폐율 여유 시 일반 추인 검토',
      },
    ],
    exclusionFocus: [
      '용인시는 처인·기흥·수지 3개 구청별로 인허가 창구가 나뉘며, 용인시 자체 완화 조례(단독 330㎡·주차장 특례) 공포 여부를 먼저 확인해야 합니다.',
      '고기동·동천동·처인구 외곽 필지는 보전산지·개발제한구역·수변 규제·도시계획시설 부지 해당 여부를 토지이음에서 선확인하십시오.',
      '단독주택 연면적이 165㎡를 초과하고 건폐율 여유가 있다면 특별법보다 일반 추인(증축 신고·허가)이 가능한지 건축사와 먼저 비교하십시오.',
    ],
    addressPlaceholder: '예: 경기 용인시 기흥구 동백동 000-0 또는 처인구 모현읍',
    messagePlaceholder: '예: 용인 수지구 타운하우스 테라스 썬룸 증축 양성화·추인 비교 문의',
    nearbySlugs: ['seongnam-si', 'suwon-si', 'hwaseong-si', 'gwangju-si-gyeonggi', 'icheon-si', 'osan-si', 'anseong-si'],
  },
  {
    slug: 'seongnam-si',
    name: '성남시',
    fullName: '경기도 성남시',
    parentRegion: '경기도',
    metro: '경기',
    officeName: '성남시청',
    department: '건축과 · 3개 구청(수정·중원·분당) 건축과',
    verifiedOrdinance: {
      title: '성남시 특정건축물 정리에 관한 특별조치 조례(조례 제4463호, 2026-12-28 공포)',
      summary:
        '단독주택 양성화 적용 기준을 연면적 330㎡ 이하로 확대하고, 근생빌라·방쪼개기 부설주차장 산정 주차대수를 1/2로 일률 완화한 조례입니다.',
      href: 'https://www.law.go.kr/자치법규/성남시특정건축물정리에관한특별조치조례',
      checkedAt: '2027-01-02',
      detachedMaxSqm: 330,
      parkingRelief: 'half',
    },
    lawSearchQuery: '경기도 성남시 특정건축물',
    keyDistricts: ['수정구(태평·수진·신흥·산성·위례)', '중원구(성남·상대원·금광·은행)', '분당구(판교·운중·서현·정자·야탑·대장동)'],
    housingProfile: 'redevelopment-old',
    localSummary:
      '성남시는 수정·중원구 구도심의 경사지 노후 다가구·다세대 밀집지와 분당·판교·운중·대장동의 고급 단독·점포겸용 주택지가 뚜렷하게 대비됩니다. 2026년 12월 28일 「성남시 특정건축물 정리에 관한 특별조치 조례(제4463호)」가 공포되어 단독주택 330㎡ 이하 확대와 부설주차장 대수 1/2 완화가 시행 중이며, 수정·중원구 재개발 정비구역 예외 및 판교·분당 주거 비율(50%) 판정이 핵심입니다.',
    commonViolations: [
      {
        type: '수정·중원구(태평·수진·상대원·은행동) 노후 다가구·빌라 증축',
        scenario: '경사지 구옥의 옥탑방·베란다 무단 증축 및 원룸 방쪼개기·근생빌라 사례',
        keyCheck: '성남시 조례 제4463호 부설주차장 1/2 완화 적용, 재개발 정비구역 지장 없음 확인, 경계·일조 심의',
      },
      {
        type: '판교·서판교·분당 점포겸용 상가주택 방쪼개기·다락 확장',
        scenario: '1층 상가 위 주택층의 다락 개조·발코니 확장·가구 분할 사례',
        keyCheck: '전체 연면적 중 주거용 50% 이상 충족 여부, 지구단위계획 및 완화 주차장 기준 적용',
      },
      {
        type: '운중·대장·고등·신촌동 단독주택 썬룸·창고 증축',
        scenario: '단독주택 마당 데크 지붕·창고 증축 및 개발제한구역 인접지 위반 사례',
        keyCheck: '성남시 조례 제4463호 단독 330㎡ 이하 적용, 개발제한구역·비행안전구역 제외 예외 검토',
      },
    ],
    exclusionFocus: [
      '「성남시 특정건축물 정리에 관한 특별조치 조례(제4463호, 2026-12-28 공포)」로 단독주택 연면적 330㎡ 이하 확대와 근생빌라·방쪼개기 부설주차장 산정 대수 1/2 완화가 적용됩니다.',
      '수정·중원구 재개발·재건축 정비구역은 사업 지장 없음 인정 여부와 감정평가·분양권 영향을 먼저 확인해야 합니다.',
      '서울공항 인접 수정구·분당 일부 지역은 군사시설 보호구역·개발제한구역 지정 전후 완공 시점을 확인하십시오.',
    ],
    addressPlaceholder: '예: 경기 성남시 수정구 태평동 000-0 또는 분당구 판교동 000-0',
    messagePlaceholder: '예: 성남 중원구 다가구주택 옥탑방 증축 또는 판교 점포주택 양성화 문의',
    relatedProjectSlugs: ['gallery-7'],
    nearbySlugs: ['gangnam-gu', 'seocho-gu', 'songpa-gu', 'gwacheon-si', 'hanam-si', 'gwangju-si-gyeonggi', 'yongin-si'],
  },
  {
    slug: 'bucheon-si',
    name: '부천시',
    fullName: '경기도 부천시',
    parentRegion: '경기도',
    metro: '경기',
    officeName: '부천시청',
    department: '건축허가과 · 3개 구청(원미·소사·오정) 환경건축과',
    verifiedOrdinance: {
      title: '부천시 특정건축물 정리에 관한 특별조치 조례(조례 제4385호, 2026-12-21 공포)',
      summary:
        '단독주택 양성화 적용 기준을 연면적 330㎡ 이하로 확대하고, 근생빌라·방쪼개기 부설주차장 설치비용의 50%를 감액하는 조례입니다.',
      href: 'https://www.law.go.kr/자치법규/부천시특정건축물정리에관한특별조치조례',
      checkedAt: '2027-01-02',
      detachedMaxSqm: 330,
      parkingRelief: 'cost-half',
    },
    lawSearchQuery: '경기도 부천시 특정건축물',
    keyDistricts: ['원미구(심곡·역곡·중동·상동·원미·춘의)', '소사구(소사본·괴안·송내·범박·옥길)', '오정구(원종·고강·여월·오정)'],
    housingProfile: 'urban-villa',
    localSummary:
      '부천시는 심곡·원미·역곡·소사본·원종·고강동 일대가 수도권에서 다세대·빌라·근생빌라 밀집도가 가장 높은 대표 지역입니다. 2026년 12월 21일 「부천시 특정건축물 정리에 관한 특별조치 조례(제4385호)」가 공포되어 단독주택 330㎡ 확대와 부설주차장 설치비용 50% 감액이 적용되며, 전세사기피해자 특례 확인과 미니뉴타운·소규모정비 구역 예외 검토가 실무 핵심입니다.',
    commonViolations: [
      {
        type: '심곡·원종·고강·소사본동 다세대(빌라) 옥탑·베란다 증축',
        scenario: '고밀 빌라 단지의 발코니 샤시 확장, 최상층 옥탑방, 필로티 창고 증축 사례',
        keyCheck: '세대 전용 85㎡ 기준, 집합건물 공용부분 관리단 결의 및 이웃 일조·주차면 점검',
      },
      {
        type: '역곡·송내·원미동 근생빌라·방쪼개기',
        scenario: '저층 근린생활시설을 주택으로 개조했거나 다가구 호실을 늘린 사례',
        keyCheck: '부천시 조례 제4385호 주차장 설치비용 50% 감액, 2023-12-31 이전 주거 증빙, 전세사기피해자 특례 확인',
      },
      {
        type: '옥길·범박·상동 점포·단독주택 테라스·다락 증축',
        scenario: '택지지구 단독·점포주택의 다락 확장 및 마당 지붕 설치 사례',
        keyCheck: '부천시 조례 제4385호 단독 330㎡ 이하 적용, 주거용 50% 이상 비율 및 지구단위계획 검토',
      },
    ],
    exclusionFocus: [
      '「부천시 특정건축물 정리에 관한 특별조치 조례(제4385호, 2026-12-21 공포)」로 단독주택 330㎡ 확대 및 근생빌라·방쪼개기 부설주차장 설치비용 50% 감액이 시행 중입니다.',
      '부천 구도심 가로주택정비·미니뉴타운 추진 구역 및 대장·고강 일대 개발제한구역·공항 고도제한 구역을 선확인해야 합니다.',
      '다세대 공용부분 증축은 집합건물법상 동의율 확보가 관건이므로 착수 전 관리단 협의 가능성을 점검하십시오.',
    ],
    addressPlaceholder: '예: 경기 부천시 원미구 심곡동 000-0 또는 오정구 원종동 000-0',
    messagePlaceholder: '예: 부천 심곡동 근생빌라 주거 전환 호실 양성화 가능 여부 문의',
    nearbySlugs: ['gangseo-gu', 'yangcheon-gu', 'guro-gu', 'gwangmyeong-si', 'siheung-si', 'bupyeong-gu', 'gyeyang-gu'],
  },
  {
    slug: 'ansan-si',
    name: '안산시',
    fullName: '경기도 안산시',
    parentRegion: '경기도',
    metro: '경기',
    officeName: '안산시청',
    department: '건축디자인과 · 2개 구청(상록·단원) 건축과',
    lawSearchQuery: '경기도 안산시 특정건축물',
    keyDistricts: ['상록구(본오·사동·이동·일동·월피·부곡·반월)', '단원구(원곡·선부·와동·고잔·초지·대부도)'],
    housingProfile: 'urban-villa',
    localSummary:
      '안산시는 본오·사동·이동·와동·원곡·선부동 일대 다가구·다세대 밀집지와 대부도·반월동 외곽 단독·전원주택지가 공존합니다. 공단 배후지 다가구 원룸 방쪼개기, 빌라 발코니·옥탑 증축, 대부도·반월동 전원주택의 개발제한구역·단독 면적 기준 확인이 핵심입니다.',
    commonViolations: [
      {
        type: '본오·사동·원곡·와동 다가구 원룸 방쪼개기·근생빌라',
        scenario: '반월·시화공단 배후 원룸 다가구의 가구 수 증설 및 근생 호실 주거 전환 사례',
        keyCheck: '다가구 660㎡ 상한, 주거용 50% 이상, 증가 가구 주차장·소방 보강 확인',
      },
      {
        type: '선부·월피·일동 다세대(빌라) 옥탑·베란다 증축',
        scenario: '저층 빌라의 발코니 확장 및 최상층 옥탑방 무단 증축 사례',
        keyCheck: '세대 전용 85㎡ 기준, 공용부분 관리단 동의율 및 정북일조 심의 대응',
      },
      {
        type: '대부도·반월·수암동 단독·전원주택 데크·창고 증축',
        scenario: '전원주택 썬룸·데크 지붕·부속 창고 무단 증축 사례',
        keyCheck: '단독 165㎡ 기본 상한(조례 확대 여부), 개발제한구역·보전산지 제외 여부 확인',
      },
    ],
    exclusionFocus: [
      '안산시 상록구·단원구 건축과에서 안산시 자체 완화 조례(단독 330㎡·주차장 특례) 공포 여부를 확인하십시오.',
      '대부도·반월·건건·수암동 외곽 필지는 개발제한구역·보전산지·농업진흥구역 포함 여부를 토지이음에서 점검해야 합니다.',
      '다가구 방쪼개기 영리 가중 대상이라면 2027년 2월 반복·가중 부과 시행 전 특별법 정리 유불리를 비교하십시오.',
    ],
    addressPlaceholder: '예: 경기 안산시 상록구 본오동 000-0 또는 단원구 와동 000-0',
    messagePlaceholder: '예: 안산 본오동 다가구주택 방쪼개기·옥탑방 양성화 문의',
    nearbySlugs: ['siheung-si', 'gunpo-si', 'hwaseong-si', 'suwon-si', 'anyang-si', 'ongjin-gun'],
  },
  {
    slug: 'anyang-si',
    name: '안양시',
    fullName: '경기도 안양시',
    parentRegion: '경기도',
    metro: '경기',
    officeName: '안양시청',
    department: '건축과 · 2개 구청(만안·동안) 건축과',
    lawSearchQuery: '경기도 안양시 특정건축물',
    keyDistricts: ['만안구(안양동·박달동·석수동)', '동안구(호계동·비산동·관양동·평촌·부흥동)'],
    housingProfile: 'urban-villa',
    localSummary:
      '안양시는 만안구(안양·박달·석수동) 구도심 다세대·다가구 밀집지와 동안구(관양·비산·호계동) 빌라·점포주택지가 넓게 형성되어 있습니다. 안양·박달·석수동 구옥의 옥탑·베란다 증축, 근생빌라 주차장 검토, 재개발·모아타운 및 석수·관양동 외곽 그린벨트 확인이 핵심입니다.',
    commonViolations: [
      {
        type: '안양·박달·석수동 다세대·다가구 옥탑·베란다 증축',
        scenario: '구도심 빌라·다가구의 발코니 샤시 확장, 옥탑방 신설, 창고 무단 증축 사례',
        keyCheck: '세대 전용 85㎡·다가구 660㎡ 상한, 공용부분 동의율 및 일조·경계 심의',
      },
      {
        type: '관양·비산·호계동 근생빌라·방쪼개기',
        scenario: '인덕원·범계 인근 다가구 가구 수 증설 및 저층 근생 호실 주거 사용 사례',
        keyCheck: '2023-12-31 이전 주거 사용 증빙, 부설주차장 기준, 피난·방화 보강 확인',
      },
      {
        type: '평촌·관양동 점포·단독주택 다락·테라스 확장',
        scenario: '택지지구 단독·점포주택 다락 개조 및 테라스 지붕 설치 사례',
        keyCheck: '주거용 50% 이상 비율, 단독 165㎡ 기본 상한(안양시 조례 여부) 확인',
      },
    ],
    exclusionFocus: [
      '만안구·동안구 재개발·소규모주택정비 구역은 사업 지장 없음 확인과 입주권 영향을 먼저 점검해야 합니다.',
      '석수·박달·관양동 관악산·수리산 인접 필지는 개발제한구역·보전산지·군사시설보호구역 여부를 토지이음에서 확인하십시오.',
      '안양시 자체 완화 조례(단독 330㎡·주차장 특례) 공포 현황을 만안·동안구청 건축과에서 확인해야 합니다.',
    ],
    addressPlaceholder: '예: 경기 안양시 만안구 안양동 000-0 또는 동안구 관양동 000-0',
    messagePlaceholder: '예: 안양 박달동 빌라 옥탑방·베란다 확장 양성화 가능 여부 문의',
    nearbySlugs: ['gunpo-si', 'uiwang-si', 'gwacheon-si', 'gwangmyeong-si', 'geumcheon-gu', 'gwanak-gu', 'suwon-si'],
  },
  {
    slug: 'namyangju-si',
    name: '남양주시',
    fullName: '경기도 남양주시',
    parentRegion: '경기도',
    metro: '경기',
    officeName: '남양주시청',
    department: '건축과 · 건축관리과',
    lawSearchQuery: '경기도 남양주시 특정건축물',
    keyDistricts: ['와부읍(덕소)', '화도읍(마석)', '진접읍', '오남읍', '별내동·별내면', '다산동', '호평·평내동', '퇴계원읍', '조안면'],
    housingProfile: 'suburban-newtown',
    localSummary:
      '남양주시는 별내·다산신도시 점포겸용 주택, 와부(덕소)·화도(마석)·진접·오남·퇴계원의 다세대·다가구 밀집지, 조안·수동·화도 외곽 전원주택이 넓게 퍼져 있습니다. 신도시 상가주택 주거비율(50%)과 외곽 전원주택의 개발제한구역·상수원보호구역·단독 165㎡/330㎡ 기준 확인이 핵심입니다.',
    commonViolations: [
      {
        type: '별내·다산신도시 점포겸용 상가주택 방쪼개기·다락 확장',
        scenario: '이주자택지·점포주택에서 다락·테라스를 확장하거나 임대 호실을 늘린 사례',
        keyCheck: '1층 상가 포함 전체 연면적 중 주거용 50% 이상, 다가구 660㎡ 상한, 지구단위계획 검토',
      },
      {
        type: '덕소·마석·진접·오남·퇴계원 다세대·다가구·근생빌라',
        scenario: '빌라 발코니·옥탑 증축, 근생 호실 주거 전환, 원룸 방쪼개기 사례',
        keyCheck: '세대 전용 85㎡ 기준, 2023년 말 이전 주거 증빙 및 부설주차장 기준 확인',
      },
      {
        type: '조안·수동·화도·별내면 전원주택 썬룸·창고 증축',
        scenario: '전원주택 데크 지붕·썬룸·별동 창고 무단 증축으로 항공사진 단속된 사례',
        keyCheck: '단독 165㎡ 기본 상한(조례 확대 여부), 개발제한구역·상수원·보전산지 제외 여부 확인',
      },
    ],
    exclusionFocus: [
      '조안면·와부읍·별내면·퇴계원 일대는 개발제한구역(그린벨트)과 팔당 상수원보호구역·보전산지 비중이 높으므로 토지이용계획 확인이 최우선입니다.',
      '남양주시 자체 완화 조례(단독 330㎡·주차장 특례) 공포 현황을 남양주시청 건축과에서 확인하십시오.',
      '을지건축은 남양주 덕소 공동주택 등 인근 설계 실적을 보유하고 있습니다.',
    ],
    addressPlaceholder: '예: 경기 남양주시 화도읍 000-0 또는 별내동 000-0',
    messagePlaceholder: '예: 남양주 별내 점포주택 또는 화도읍 전원주택 썬룸 증축 양성화 문의',
    relatedProjectSlugs: ['gallery-24'],
    nearbySlugs: ['guri-si', 'hanam-si', 'yangpyeong-gun', 'gapyeong-gun', 'uijeongbu-si', 'jungnang-gu', 'nowon-gu'],
  },
  {
    slug: 'pyeongtaek-si',
    name: '평택시',
    fullName: '경기도 평택시',
    parentRegion: '경기도',
    metro: '경기',
    officeName: '평택시청',
    department: '건축허가과 · 송탄·안중출장소 건축녹지과',
    verifiedOrdinance: {
      title: '평택시 특정건축물 정리에 관한 특별조치 조례(조례 제2690호, 2026-11-16 공포)',
      summary:
        '단독주택 양성화 적용 기준을 연면적 330㎡ 이하로 확대하고 특정건축물 지원센터 근거를 마련한 조례입니다(부설주차장 별도 완화 조항 없음).',
      href: 'https://www.law.go.kr/자치법규/평택시특정건축물정리에관한특별조치조례',
      checkedAt: '2027-01-02',
      detachedMaxSqm: 330,
      parkingRelief: 'none',
    },
    lawSearchQuery: '경기도 평택시 특정건축물',
    keyDistricts: ['고덕동(고덕신도시)', '비전동', '합정동', '세교동', '서정동(송탄)', '지산동', '팽성읍', '안중읍', '포승읍'],
    housingProfile: 'suburban-newtown',
    localSummary:
      '평택시는 고덕신도시·소사벌·청북 이주자택지 상가주택, 송탄·비전·안중·포승·팽성읍 다가구·원룸 밀집지, 외곽 농촌·전원주택이 혼재합니다. 2026년 11월 16일 「평택시 특정건축물 정리에 관한 특별조치 조례(제2690호)」가 공포되어 단독주택 330㎡ 이하 확대가 적용되며, 점포주택 주거비율 50% 판정과 미군기지 주변 군사시설보호구역 예외 확인이 중요합니다.',
    commonViolations: [
      {
        type: '고덕·소사벌·포승·안중 점포주택·다가구 방쪼개기',
        scenario: '산단·신도시 배후 다가구·상가주택의 가구 수 증설 및 다락·발코니 확장 사례',
        keyCheck: '주거용 50% 이상, 다가구 660㎡ 상한, 현행 평택시 주차장 조례 기준·소방 검토',
      },
      {
        type: '송탄(서정·지산)·비전·합정동 구도심 빌라·근생빌라',
        scenario: '다세대 옥탑·베란다 증축 및 저층 근린생활시설의 주거 사용 사례',
        keyCheck: '세대 전용 85㎡ 기준, 2023-12-31 이전 주거 증빙, 공용부분 관리단 결의',
      },
      {
        type: '팽성·진위·서탄·현덕면 단독·전원주택 창고·테라스 증축',
        scenario: '농촌·전원주택 마당 창고·차고·데크 지붕 무단 증축 사례',
        keyCheck: '평택시 조례 제2690호 단독 330㎡ 이하 적용, 군사시설보호구역 확인 및 일반 추인 비교',
      },
    ],
    exclusionFocus: [
      '「평택시 특정건축물 정리에 관한 특별조치 조례(제2690호, 2026-11-16 공포)」로 단독주택 연면적 330㎡ 이하가 적용됩니다. 다만 부설주차장 별도 완화 조항은 없으므로 근생빌라·방쪼개기는 평택시 주차장 조례를 확인해야 합니다.',
      '평택시는 본청·송탄출장소·안중출장소로 관할이 나뉘므로 소재지 담당 부서에서 시정명령 이력과 군사시설보호구역(비행안전구역) 협의 여부를 확인하십시오.',
      '비도시지역 단독주택은 건폐율 여유가 있는 경우가 많아 일반 추인(증축 신고) 가능성을 먼저 비교하는 것이 유리합니다.',
    ],
    addressPlaceholder: '예: 경기 평택시 고덕동 000-0 또는 팽성읍 ○○리',
    messagePlaceholder: '예: 평택 고덕 이주자택지 상가주택 다락·방쪼개기 양성화 문의',
    nearbySlugs: ['hwaseong-si', 'osan-si', 'anseong-si', 'cheonan-si', 'yongin-si'],
  },
  {
    slug: 'siheung-si',
    name: '시흥시',
    fullName: '경기도 시흥시',
    parentRegion: '경기도',
    metro: '경기',
    officeName: '시흥시청',
    department: '건축과',
    lawSearchQuery: '경기도 시흥시 특정건축물',
    keyDistricts: ['정왕동', '신천동', '대야동', '은행동', '매화동', '목감동', '배곧동', '능곡동', '과림동'],
    housingProfile: 'suburban-newtown',
    localSummary:
      '시흥시는 정왕동 공단 배후 다가구·원룸 밀집지, 신천·대야·은행동 구도심 다세대·빌라, 목감·배곧·은계 점포주택과 과림·매화동 개발제한구역 인접지가 혼재합니다. 정왕동 원룸 방쪼개기 주차장 검토와 외곽 그린벨트 지정 전후 완공 시점 확인이 핵심입니다.',
    commonViolations: [
      {
        type: '정왕동 다가구 원룸 방쪼개기·근생빌라',
        scenario: '시화산단 배후 원룸 건물의 가구 수 증설, 옥탑방 증축, 근생 주거 전환 사례',
        keyCheck: '다가구 660㎡ 상한, 주거용 50% 이상, 증가 가구 주차장·소방 보강 확인',
      },
      {
        type: '신천·대야·은행동 다세대(빌라) 옥탑·베란다 증축',
        scenario: '구도심 빌라의 발코니 샤시 확장 및 옥탑방 무단 증축 사례',
        keyCheck: '세대 전용 85㎡ 기준, 공용부분 관리단 동의율 및 일조·경계 심의',
      },
      {
        type: '목감·은계·매화·과림동 단독·점포주택 증축',
        scenario: '택지지구 점포주택 다락 확장 및 외곽 단독주택 창고·테라스 증축 사례',
        keyCheck: '단독 165㎡ 기본 상한, 개발제한구역 지정 전후 건축 시점 확인',
      },
    ],
    exclusionFocus: [
      '시흥시는 개발제한구역(그린벨트) 면적 비중이 높으므로, 과림·매화·안현·무지내동 등 외곽 필지는 지정 전 건축 예외 여부를 먼저 확인해야 합니다.',
      '시흥시 자체 완화 조례(단독 330㎡·주차장 특례) 공포 현황을 시흥시청 건축과에서 확인하십시오.',
      '정왕동 다가구주택은 지구단위계획상 가구 수 기준과 주차장 확보 비용을 사전에 계산해 유지 대비 유불리를 비교해야 합니다.',
    ],
    addressPlaceholder: '예: 경기 시흥시 정왕동 000-0 또는 신천동 000-0',
    messagePlaceholder: '예: 시흥 정왕동 다가구 원룸 방쪼개기 양성화 가능 여부 문의',
    nearbySlugs: ['ansan-si', 'bucheon-si', 'gwangmyeong-si', 'namdong-gu', 'yeonsu-gu', 'hwaseong-si'],
  },
  {
    slug: 'paju-si',
    name: '파주시',
    fullName: '경기도 파주시',
    parentRegion: '경기도',
    metro: '경기',
    officeName: '파주시청',
    department: '건축디자인과 · 허가총괄과',
    verifiedOrdinance: {
      title: '파주시 특정건축물 정리에 관한 특별조치 조례(조례 제2467호, 2026-12-28 공포)',
      summary:
        '단독주택 양성화 적용 기준을 연면적 330㎡ 이하로 확대하고, 근생빌라·방쪼개기 부설주차장 설치기준을 법정 대수의 최대 1/2까지 완화(비용 납부 갈음 가능)한 조례입니다.',
      href: 'https://www.law.go.kr/자치법규/파주시특정건축물정리에관한특별조치조례',
      checkedAt: '2027-01-02',
      detachedMaxSqm: 330,
      parkingRelief: 'half',
    },
    lawSearchQuery: '경기도 파주시 특정건축물',
    keyDistricts: ['운정(야당·동패·목동·와동)', '금촌동', '문산읍', '조리읍', '탄현면', '교하동', '파주읍', '광탄면'],
    housingProfile: 'suburban-newtown',
    localSummary:
      '파주시는 운정신도시·야당동 일대 신축 빌라·타운하우스·점포주택과 금촌·문산 구도심 다가구, 탄현·조리·광탄면 전원주택이 넓게 분포합니다. 2026년 12월 28일 「파주시 특정건축물 정리에 관한 특별조치 조례(제2467호)」가 공포되어 단독주택 330㎡ 확대와 부설주차장 1/2 완화가 적용되며, 접경지역 군사시설보호구역·보전산지 확인이 핵심입니다.',
    commonViolations: [
      {
        type: '야당동·운정·교하 빌라·타운하우스 테라스·복층·다락 확장',
        scenario: '다세대·타운하우스 테라스 지붕 설치, 다락층 주거 확장, 근생빌라 전환 사례',
        keyCheck: '파주시 조례 제2467호 단독 330㎡·주차장 1/2 완화 적용, 세대 전용 85㎡ 상한 및 공용부분 결의',
      },
      {
        type: '금촌·문산·조리읍 다세대·다가구 방쪼개기·옥탑 증축',
        scenario: '구도심·산단 배후 다가구 원룸 증설 및 발코니·옥탑 무단 증축 사례',
        keyCheck: '다가구 660㎡ 기준, 2023-12-31 이전 완공 입증, 완화된 부설주차장·소방 기준 검토',
      },
      {
        type: '탄현·광탄·법원·적성면 전원주택 썬룸·창고 증축',
        scenario: '전원주택 마당 창고·데크 지붕·보일러실 무단 증축 사례',
        keyCheck: '군사시설보호구역·보전산지·접도구역 제외 기준 확인 및 일반 추인 가능성 비교',
      },
    ],
    exclusionFocus: [
      '「파주시 특정건축물 정리에 관한 특별조치 조례(제2467호, 2026-12-28 공포)」로 단독주택 330㎡ 확대와 부설주차장 법정 대수 최대 1/2 완화(비용 납부 갈음)가 시행 중입니다.',
      '파주시는 군사시설 보호구역(통제·제한보호구역) 분포가 넓으므로, 구역 지정 이전 건축 여부와 군 협의 요건을 토지이음에서 먼저 확인해야 합니다.',
      '비도시지역 단독주택은 건폐율 여유가 있는 경우 일반 추인(증축 신고·허가)이 특별법보다 유리한지 함께 비교해야 합니다.',
    ],
    addressPlaceholder: '예: 경기 파주시 야당동 000-0 또는 조리읍 ○○리',
    messagePlaceholder: '예: 파주 야당동 빌라 테라스·복층 확장 양성화 가능 여부 문의',
    relatedProjectSlugs: ['gallery-32'],
    nearbySlugs: ['goyang-si', 'yangju-si', 'yeoncheon-gun', 'gimpo-si', 'ganghwa-gun'],
  },
  {
    slug: 'uijeongbu-si',
    name: '의정부시',
    fullName: '경기도 의정부시',
    parentRegion: '경기도',
    metro: '경기',
    officeName: '의정부시청',
    department: '건축과',
    lawSearchQuery: '경기도 의정부시 특정건축물',
    keyDistricts: ['의정부동', '가능동', '호원동', '신곡동', '용현동', '민락동', '금오동', '녹양동', '장암동'],
    housingProfile: 'urban-villa',
    localSummary:
      '의정부시는 가능·의정부·호원·신곡동 구도심 다세대·다가구 밀집지와 민락·고산지구 점포주택, 장암·호원동 개발제한구역 인접지가 공존합니다. 구도심 빌라 옥탑·베란다 증축, 근생빌라 주차장 검토, 외곽 개발제한구역·군사시설보호구역 확인이 핵심입니다.',
    commonViolations: [
      {
        type: '가능·의정부·호원동 다세대·다가구 옥탑·베란다 증축',
        scenario: '구도심 저층 빌라·다가구의 옥탑방 증축, 발코니 확장, 방쪼개기 사례',
        keyCheck: '세대 전용 85㎡·다가구 660㎡ 상한, 공용부분 관리단 결의 및 일조 심의',
      },
      {
        type: '의정부·신곡·금오동 근생빌라·원룸 전환',
        scenario: '역세권 저층 근린생활시설을 주택으로 개조해 사용 중인 사례',
        keyCheck: '2023년 말 이전 주거 사용 증빙, 부설주차장 기준, 피난·방화 보강 확인',
      },
      {
        type: '민락·고산·장암동 점포·단독주택 증축',
        scenario: '택지지구 상가주택 다락·테라스 확장 및 외곽 단독주택 창고 증축 사례',
        keyCheck: '주거용 50% 이상, 단독 165㎡ 기본 상한, 개발제한구역 지정 전후 완공 시점 확인',
      },
    ],
    exclusionFocus: [
      '장암·호원·산곡·고산동 외곽 필지는 개발제한구역(그린벨트)과 군사시설 보호구역 포함 여부를 토지이음에서 확인하십시오.',
      '의정부동·가능동 일대 재개발·소규모정비 구역은 사업 지장 없음 확인이 선행되어야 합니다.',
      '의정부시 자체 완화 조례(단독 330㎡·주차장 특례) 공포 현황을 의정부시청 건축과에서 확인해야 합니다.',
    ],
    addressPlaceholder: '예: 경기 의정부시 가능동 000-0 또는 호원동 000-0',
    messagePlaceholder: '예: 의정부 가능동 다세대주택 옥탑방 증축 양성화 문의',
    relatedProjectSlugs: ['gallery-81'],
    nearbySlugs: ['yangju-si', 'dongducheon-si', 'dobong-gu', 'nowon-gu', 'namyangju-si', 'pocheon-si'],
  },
  {
    slug: 'gimpo-si',
    name: '김포시',
    fullName: '경기도 김포시',
    parentRegion: '경기도',
    metro: '경기',
    officeName: '김포시청',
    department: '건축과',
    lawSearchQuery: '경기도 김포시 특정건축물',
    keyDistricts: ['장기동', '구래동', '운양동', '마산동', '사우동', '풍무동', '고촌읍', '양촌읍', '통진읍', '대곶면'],
    housingProfile: 'suburban-newtown',
    localSummary:
      '김포시는 한강신도시(운양·장기·마산·구래동) 단독·점포겸용 주택단지와 사우·풍무동 다세대, 고촌·양촌·통진·대곶면 도농복합 전원주택이 넓게 분포합니다. 한강신도시 단독주택의 썬룸·테라스·다락 증축과 고촌·통진 일대 개발제한구역·군사시설보호구역 확인이 핵심입니다.',
    commonViolations: [
      {
        type: '운양·장기·마산동 한강신도시 단독·점포주택 증축',
        scenario: '단독·점포주택 마당 데크 지붕·썬룸 설치, 다락방 확장, 가구 분할 사례',
        keyCheck: '단독 165㎡ 기본 상한(김포시 조례 확대 여부), 주거용 50% 이상, 지구단위계획 검토',
      },
      {
        type: '사우·풍무·구래동 다세대·다가구·근생빌라',
        scenario: '구도심 빌라 발코니·옥탑 증축 및 근생 호실 주거 전환 사례',
        keyCheck: '세대 전용 85㎡·다가구 660㎡ 기준, 2023-12-31 이전 주거 증빙 및 주차장 기준',
      },
      {
        type: '고촌·양촌·통진·대곶면 전원·농촌 주택 창고 증축',
        scenario: '비도시지역 단독주택의 부속 창고·차고·테라스 무단 증축 사례',
        keyCheck: '개발제한구역(고촌)·군사시설보호구역·보전산지 제외 여부 및 일반 추인 가능성 비교',
      },
    ],
    exclusionFocus: [
      '고촌읍 일대 개발제한구역과 북부 읍·면(통진·하성·월곶·대곶) 군사시설 보호구역·보전산지 해당 여부를 토지이음에서 확인하십시오.',
      '김포시 자체 완화 조례(단독 330㎡·주차장 특례) 공포 현황을 김포시청 건축과에서 확인해야 합니다.',
      '한강신도시 단독주택지는 지구단위계획(건폐율·용적률·가구 수)을 함께 점검해야 보완을 줄일 수 있습니다.',
    ],
    addressPlaceholder: '예: 경기 김포시 장기동 000-0 또는 고촌읍 ○○리',
    messagePlaceholder: '예: 김포 운양동 단독주택 썬룸·창고 증축 양성화 문의',
    nearbySlugs: ['goyang-si', 'gangseo-gu', 'seo-gu-incheon', 'gyeyang-gu', 'ganghwa-gun', 'paju-si'],
  },
  {
    slug: 'gwangju-si-gyeonggi',
    name: '광주시(경기)',
    fullName: '경기도 광주시',
    parentRegion: '경기도',
    metro: '경기',
    officeName: '광주시청',
    department: '건축과 · 허가과',
    lawSearchQuery: '경기도 광주시 특정건축물',
    keyDistricts: ['오포(신현·능평·문형·추자)', '태전동', '경안동', '송정동', '초월읍', '곤지암읍', '퇴촌면', '남종면'],
    housingProfile: 'rural-detached',
    localSummary:
      '경기도 광주시는 오포(신현·능평동)·태전동 일대에 다세대 빌라·타운하우스가 집중되어 있고, 초월·곤지암·퇴촌·남종면에는 전원주택과 단독주택이 밀집해 있습니다. 오포 빌라·타운하우스의 테라스·복층 확장과 퇴촌·남종 일대 상수원보호구역·개발제한구역·보전산지 확인이 핵심입니다.',
    commonViolations: [
      {
        type: '오포(신현·능평)·태전동 빌라·타운하우스 테라스·복층 확장',
        scenario: '테라스 지붕·썬룸 설치, 다락 복층 주거 확장, 필로티 창고 증축 사례',
        keyCheck: '세대 전용 85㎡·단독 165㎡(조례 확대 시 최대 330㎡) 상한 및 공용부분 결의',
      },
      {
        type: '퇴촌·초월·곤지암·남종면 전원주택 데크·창고 증축',
        scenario: '단독주택 마당 데크 지붕·썬룸·조립식 창고 무단 증축 사례',
        keyCheck: '상수원·수변·보전산지·개발제한구역 제외 여부 확인 및 일반 추인 가능성 비교',
      },
      {
        type: '경안·송정동 구도심 다가구·근생빌라',
        scenario: '구도심 근생 호실 주거 전환 및 다가구 원룸 방쪼개기 사례',
        keyCheck: '2023년 말 이전 주거 증빙, 다가구 660㎡ 상한, 부설주차장·소방 기준 검토',
      },
    ],
    exclusionFocus: [
      '경기도 광주시는 팔당 상수원보호구역·특별대책지역·자연보전권역·개발제한구역·보전산지가 넓게 분포하므로 필지별 제외구역 확인이 최우선입니다.',
      '광주시 자체 완화 조례(단독 330㎡·주차장 특례) 공포 현황을 광주시청 건축과·허가과에서 확인하십시오.',
      '을지건축은 퇴촌면 도수리 건축 설계 실적을 보유해 경기 광주 인허가·자연보전권역 특성을 잘 이해하고 있습니다.',
    ],
    addressPlaceholder: '예: 경기 광주시 신현동 000-0 또는 퇴촌면 ○○리',
    messagePlaceholder: '예: 경기 광주 오포 타운하우스 테라스 썬룸 또는 퇴촌 단독주택 증축 양성화 문의',
    relatedProjectSlugs: ['gallery-84'],
    nearbySlugs: ['seongnam-si', 'hanam-si', 'yangpyeong-gun', 'yongin-si', 'icheon-si'],
  },
  {
    slug: 'hanam-si',
    name: '하남시',
    fullName: '경기도 하남시',
    parentRegion: '경기도',
    metro: '경기',
    officeName: '하남시청',
    department: '건축과',
    lawSearchQuery: '경기도 하남시 특정건축물',
    keyDistricts: ['덕풍동', '신장동', '미사(망월·풍산)', '감일동', '위례(학암동)', '감북동', '초이동', '춘궁동'],
    housingProfile: 'suburban-newtown',
    localSummary:
      '하남시는 덕풍·신장동 구도심 다세대·다가구 밀집지, 미사·감일·위례지구 점포겸용 주택, 감북·초이·춘궁동 개발제한구역(그린벨트) 인접 단독주택이 혼재합니다. 미사·위례 상가주택 주거비율(50%)과 개발제한구역 지정 전후 건축 시점 확인이 핵심입니다.',
    commonViolations: [
      {
        type: '미사·위례·감일 점포겸용 상가주택 다락·방쪼개기',
        scenario: '택지지구 상가주택의 다락 확장, 테라스 지붕, 가구 수 증설 사례',
        keyCheck: '1층 상가 포함 전체 연면적 대비 주거용 50% 이상, 다가구 660㎡, 지구단위계획 검토',
      },
      {
        type: '덕풍·신장동 구도심 다세대·다가구·근생빌라',
        scenario: '구도심 빌라 발코니·옥탑 증축 및 근린생활시설 주거 사용 사례',
        keyCheck: '세대 전용 85㎡ 기준, 2023년 말 이전 주거 증빙, 공용부분 관리단 동의율',
      },
      {
        type: '감북·초이·춘궁·천현동 외곽 단독주택 증축',
        scenario: '개발제한구역 인접 단독주택의 창고·테라스·방 무단 증축 사례',
        keyCheck: '개발제한구역 지정 전후 완공 시점 확인, 단독 165㎡ 상한(하남시 조례 여부)',
      },
    ],
    exclusionFocus: [
      '하남시는 개발제한구역(그린벨트) 비중이 매우 높으므로 외곽 동 지역 필지는 구역 지정 이전 완공 여부 확인이 필수입니다.',
      '하남시 자체 완화 조례(단독 330㎡·주차장 특례) 공포 현황을 하남시청 건축과에서 확인하십시오.',
      '강남·송파·강동과 인접해 시가표준액이 높은 편이므로 이행강제금 5회분 과태료와 유지 누적액을 비교해야 합니다.',
    ],
    addressPlaceholder: '예: 경기 하남시 덕풍동 000-0 또는 망월동 000-0',
    messagePlaceholder: '예: 하남 미사 점포주택 다락 확장 또는 덕풍동 빌라 옥탑 양성화 문의',
    nearbySlugs: ['gangdong-gu', 'songpa-gu', 'guri-si', 'seongnam-si', 'gwangju-si-gyeonggi', 'namyangju-si'],
  },
  {
    slug: 'gwangmyeong-si',
    name: '광명시',
    fullName: '경기도 광명시',
    parentRegion: '경기도',
    metro: '경기',
    officeName: '광명시청',
    department: '건축과',
    lawSearchQuery: '경기도 광명시 특정건축물',
    keyDistricts: ['광명동', '철산동', '하안동', '소하동', '일직동', '학온동'],
    housingProfile: 'redevelopment-old',
    localSummary:
      '광명시는 광명동·철산동 구도심 노후 다가구·다세대 및 뉴타운 정비구역과 소하·일직동 단독·점포주택, 학온동 개발제한구역이 공존합니다. 광명뉴타운 정비구역 예외 검토, 소하동 점포주택 주거비율 50%, 빌라 옥탑·베란다 증축이 주요 상담 대상입니다.',
    commonViolations: [
      {
        type: '광명·철산·하안동 다세대·다가구 옥탑·베란다 증축',
        scenario: '구도심 빌라·다가구의 발코니 확장, 옥탑방 신설, 근생 호실 주거 전환 사례',
        keyCheck: '세대 전용 85㎡·다가구 660㎡ 상한, 정비구역 사업 지장 없음 확인 및 공용부분 결의',
      },
      {
        type: '소하·일직동 점포겸용 주택 다락·테라스 확장',
        scenario: '택지지구 상가주택의 다락 개조·발코니 확장·가구 분할 사례',
        keyCheck: '주거용 50% 이상, 단독 165㎡(조례 확대 시 최대 330㎡) 및 주차장 기준 확인',
      },
      {
        type: '학온동·노온사동 외곽 단독주택 창고·증축',
        scenario: '개발제한구역 인접 단독주택의 부속 창고·테라스 무단 증축 사례',
        keyCheck: '개발제한구역 지정 전후 건축 시점 확인 및 시계열 항공사진 입증',
      },
    ],
    exclusionFocus: [
      '광명재정비촉진구역 등 정비구역 및 공공주택지구 추진 필지는 사업 지장 여부와 제외 구역 해당 여부를 선확인하십시오.',
      '학온·노온사·가학동 일대 개발제한구역 해당 여부를 토지이음에서 확인해야 합니다.',
      '광명시 자체 완화 조례(단독 330㎡·주차장 특례) 공포 현황을 광명시청 건축과에서 확인하십시오.',
    ],
    addressPlaceholder: '예: 경기 광명시 광명동 000-0 또는 소하동 000-0',
    messagePlaceholder: '예: 광명 소하동 상가주택 또는 광명동 빌라 옥탑방 양성화 문의',
    nearbySlugs: ['guro-gu', 'geumcheon-gu', 'anyang-si', 'siheung-si', 'bucheon-si'],
  },
  {
    slug: 'gunpo-si',
    name: '군포시',
    fullName: '경기도 군포시',
    parentRegion: '경기도',
    metro: '경기',
    officeName: '군포시청',
    department: '건축과',
    lawSearchQuery: '경기도 군포시 특정건축물',
    keyDistricts: ['당동', '당정동', '금정동', '산본동', '부곡동', '대야미동', '송정동'],
    housingProfile: 'urban-villa',
    localSummary:
      '군포시는 금정·당동·산본 구도심 다세대·다가구 밀집지와 부곡·송정지구 단독·점포주택, 대야미·속달동 개발제한구역이 공존합니다. 금정·당동 구도심 빌라·근생빌라와 재개발 추진지 예외, 부곡·송정 점포주택 주거비율 확인이 핵심입니다.',
    commonViolations: [
      {
        type: '금정·당동·당정동 다세대·다가구·근생빌라',
        scenario: '구도심 빌라 옥탑방·베란다 증축, 근생 호실 주거 전환, 원룸 방쪼개기 사례',
        keyCheck: '세대 전용 85㎡·다가구 660㎡ 상한, 2023년 말 이전 주거 증빙 및 부설주차장 기준',
      },
      {
        type: '산본·부곡·송정동 점포·단독주택 다락·테라스 확장',
        scenario: '단독·점포주택의 다락 확장, 테라스 지붕, 마당 창고 무단 증축 사례',
        keyCheck: '단독 165㎡ 기본 상한(군포시 조례 여부), 주거용 50% 이상, 지구단위계획 확인',
      },
      {
        type: '대야미·속달동 외곽 단독주택 증축',
        scenario: '수리산 인접 단독주택의 창고·데크 지붕 무단 증축 사례',
        keyCheck: '개발제한구역·보전산지 지정 전후 완공 시점 및 항공사진 입증',
      },
    ],
    exclusionFocus: [
      '금정·당동·산본 일대 재개발·소규모정비 구역은 사업 지장 없음 확인이 필요합니다.',
      '대야미·속달·도마교동 일대 개발제한구역 및 보전산지 포함 여부를 토지이음에서 확인하십시오.',
      '군포시 자체 완화 조례(단독 330㎡·주차장 특례) 공포 현황을 군포시청 건축과에서 확인해야 합니다.',
    ],
    addressPlaceholder: '예: 경기 군포시 당동 000-0 또는 산본동 000-0',
    messagePlaceholder: '예: 군포 금정동 다세대주택 옥탑방·근생빌라 양성화 문의',
    nearbySlugs: ['anyang-si', 'uiwang-si', 'ansan-si', 'suwon-si'],
  },
  {
    slug: 'osan-si',
    name: '오산시',
    fullName: '경기도 오산시',
    parentRegion: '경기도',
    metro: '경기',
    officeName: '오산시청',
    department: '건축과',
    lawSearchQuery: '경기도 오산시 특정건축물',
    keyDistricts: ['오산동', '원동', '궐동', '세교동', '수청동', '갈곶동', '가장동', '부산동'],
    housingProfile: 'suburban-newtown',
    localSummary:
      '오산시는 오산·원동·궐동 구도심 다가구·다세대 밀집지와 세교1·2신도시 이주자택지 점포겸용 주택이 주요 축을 이룹니다. 궐동·원동 원룸 다가구 방쪼개기와 세교지구 상가주택 주거비율(50%)·다락 확장 검토가 핵심입니다.',
    commonViolations: [
      {
        type: '궐동·원동·오산동 다가구 원룸 방쪼개기·근생빌라',
        scenario: '구도심·대학가 원룸 건물의 가구 수 증설 및 근생 호실 주거 전환 사례',
        keyCheck: '다가구 660㎡ 상한, 주거용 50% 이상, 증가 가구 주차장·소방 보강 확인',
      },
      {
        type: '세교·수청·금암동 점포겸용 상가주택 다락·테라스 확장',
        scenario: '택지지구 상가주택의 다락 개조·발코니 확장·가구 분할 사례',
        keyCheck: '상가 포함 전체 연면적 대비 주거용 50% 이상 및 지구단위계획 검토',
      },
      {
        type: '갈곶·가장·부산동 단독·다가구 옥탑·창고 증축',
        scenario: '노후 주택 옥탑방·마당 창고 무단 증축 사례',
        keyCheck: '단독 165㎡ 기본 상한(오산시 조례 여부) 및 일반 추인 가능성 비교',
      },
    ],
    exclusionFocus: [
      '오산시 자체 완화 조례(단독 330㎡·주차장 특례) 공포 현황을 오산시청 건축과에서 확인하십시오.',
      '세교지구 이주자택지는 지구단위계획상 가구 수·층수 제한과 주차장 기준을 함께 점검해야 합니다.',
      '비도시·외곽 필지는 보전산지·접도구역·도시계획시설 부지 여부를 토지이음으로 선확인하십시오.',
    ],
    addressPlaceholder: '예: 경기 오산시 궐동 000-0 또는 세교동 000-0',
    messagePlaceholder: '예: 오산 세교 상가주택 또는 궐동 다가구주택 양성화 문의',
    nearbySlugs: ['hwaseong-si', 'suwon-si', 'pyeongtaek-si', 'yongin-si'],
  },
  {
    slug: 'icheon-si',
    name: '이천시',
    fullName: '경기도 이천시',
    parentRegion: '경기도',
    metro: '경기',
    officeName: '이천시청',
    department: '건축과 · 허가과',
    verifiedOrdinance: {
      title: '이천시 특정건축물 정리에 관한 조례(조례 제2422호, 2026-11-06 공포)',
      summary:
        '단독주택 양성화 적용 기준을 연면적 330㎡ 이하로 확대하고, 특정건축물 양성화 시 부설주차장 설치비용을 최대 50%까지 감액할 수 있도록 정한 조례입니다.',
      href: 'https://www.law.go.kr/자치법규/이천시특정건축물정리에관한조례',
      checkedAt: '2027-01-02',
      detachedMaxSqm: 330,
      parkingRelief: 'cost-half',
    },
    lawSearchQuery: '경기도 이천시 특정건축물',
    keyDistricts: ['창전동', '중리동', '관고동', '부발읍', '마장면', '백사면', '신둔면', '호법면', '장호원읍'],
    housingProfile: 'rural-detached',
    localSummary:
      '이천시는 부발읍·창전·중리동 일대 산단 배후 다가구·빌라와 신둔·백사·마장·호법면 전원주택·농촌 단독주택이 넓게 분포합니다. 2026년 11월 6일 「이천시 특정건축물 정리에 관한 조례(제2422호)」가 선제 공포되어 단독주택 330㎡ 확대와 부설주차장 설치비용 최대 50% 감액이 적용되며, 건폐율 여유 필지의 일반 추인허가 비교가 핵심입니다.',
    commonViolations: [
      {
        type: '신둔·백사·마장·호법면 전원·단독주택 데크·창고 증축',
        scenario: '마당 조립식 창고, 테라스 썬룸, 다락 무단 증축으로 항공사진 단속된 사례',
        keyCheck: '이천시 조례 제2422호 단독 330㎡ 이하 적용, 건폐율 여유 시 일반 추인허가 비교',
      },
      {
        type: '부발읍·창전·중리동 다가구 원룸 방쪼개기·근생빌라',
        scenario: '하이닉스 등 산단 배후 다가구 가구 수 증설 및 근생 호실 주거 전환 사례',
        keyCheck: '이천시 조례 부설주차장 설치비용 최대 50% 감액, 다가구 660㎡ 상한, 소방 기준 확인',
      },
      {
        type: '관고·장호원읍 노후 단독·다세대 옥탑·베란다 증축',
        scenario: '구도심 주택 발코니 확장·옥탑방 증축 사례',
        keyCheck: '2023년 말 이전 완공 입증, 세대 전용 85㎡ 기준 및 공용부분 동의율',
      },
    ],
    exclusionFocus: [
      '「이천시 특정건축물 정리에 관한 조례(제2422호, 2026-11-06 공포)」로 단독주택 330㎡ 이하 확대와 부설주차장 설치비용 최대 50% 감액이 시행 중입니다.',
      '이천시 비도시지역 단독주택은 자연보전권역·보전산지·농업진흥구역·접도구역 해당 여부를 토지이음에서 확인해야 합니다.',
      '건폐율 여유가 남은 단독주택 필지는 과태료 5회분이 붙는 특별법보다 일반 추인(증축 신고)이 유리할 수 있습니다.',
    ],
    addressPlaceholder: '예: 경기 이천시 부발읍 ○○리 또는 신둔면 ○○리',
    messagePlaceholder: '예: 이천 신둔면 단독주택 창고·썬룸 증축 양성화·추인 문의',
    nearbySlugs: ['yeoju-si', 'gwangju-si-gyeonggi', 'yongin-si', 'anseong-si', 'yangpyeong-gun'],
  },
  {
    slug: 'yeoju-si',
    name: '여주시',
    fullName: '경기도 여주시',
    parentRegion: '경기도',
    metro: '경기',
    officeName: '여주시청',
    department: '건축과 · 허가과',
    lawSearchQuery: '경기도 여주시 특정건축물',
    keyDistricts: ['오학동', '홍문동', '창동', '가남읍', '점동면', '능서면(세종대왕면)', '강천면', '흥천면', '금사면', '대신면'],
    housingProfile: 'rural-detached',
    localSummary:
      '여주시는 남한강변 금사·강천·대신·점동·흥천면과 오학·가남 일대에 전원주택과 단독·농촌주택이 널리 분포합니다. 단독주택 썬룸·데크·창고 무단 증축의 165㎡/330㎡ 면적 기준, 수변·보전산지 제외구역 확인, 건폐율 여유 필지의 일반 추인허가 비교가 핵심입니다.',
    commonViolations: [
      {
        type: '금사·강천·대신·세종대왕면 전원주택 썬룸·데크·창고 증축',
        scenario: '남한강변 전원주택 테라스 지붕·썬룸 설치 및 별동 조립식 창고 증축 사례',
        keyCheck: '단독 165㎡ 기본 상한(여주시 확대 조례 여부), 수변·보전산지 확인 및 일반 추인 비교',
      },
      {
        type: '오학·홍문·가남읍 다가구·다세대 베란다·옥탑 증축',
        scenario: '시가지 빌라·다가구 발코니 확장, 옥탑 증축, 근생 호실 주거 사용 사례',
        keyCheck: '세대 전용 85㎡·다가구 660㎡ 기준, 2023년 말 이전 완공·주거 증빙 확보',
      },
      {
        type: '농촌·전원지역 창고·근생 건물 주거 전환',
        scenario: '창고·근린생활시설 허가 건물을 주택으로 개조해 거주 중인 사례',
        keyCheck: '주거용 50% 이상, 2023-12-31 이전 주거 사용 자료, 정화조·대지 권리 확인',
      },
    ],
    exclusionFocus: [
      '여주시 남한강변·외곽 필지는 상수원·수변 규제, 보전산지, 접도구역, 문화재 보호구역 해당 여부를 토지이음에서 먼저 확인해야 합니다.',
      '여주시 자체 완화 조례(단독 330㎡·주차장 특례) 공포 현황을 여주시청 건축과·허가과에서 확인하십시오.',
      '을지건축은 여주시 강천면 등 다수의 여주 건축 설계 실적을 보유하고 있어 현지 인허가 절차에 밝습니다.',
    ],
    addressPlaceholder: '예: 경기 여주시 강천면 ○○리 또는 오학동 000-0',
    messagePlaceholder: '예: 여주 전원주택 데크 썬룸·창고 무단 증축 양성화 및 추인 비교 문의',
    relatedProjectSlugs: ['yeoju-logistics-center-91', 'gallery-74'],
    nearbySlugs: ['yangpyeong-gun', 'icheon-si', 'gwangju-si-gyeonggi'],
  },
  {
    slug: 'yangju-si',
    name: '양주시',
    fullName: '경기도 양주시',
    parentRegion: '경기도',
    metro: '경기',
    officeName: '양주시청',
    department: '건축과 · 허가과',
    lawSearchQuery: '경기도 양주시 특정건축물',
    keyDistricts: ['옥정동', '회정동', '덕계동', '덕정동', '고읍동', '백석읍', '장흥면', '광적면', '남면', '은현면'],
    housingProfile: 'suburban-newtown',
    localSummary:
      '양주시는 옥정·회천·고읍지구 점포겸용 주택, 덕계·덕정동 다세대·다가구, 장흥·백석·광적면 전원주택과 개발제한구역 인접 필지가 혼재합니다. 신도시 상가주택 주거비율 50% 판정과 장흥·백석면 전원주택의 그린벨트·군사시설보호구역·단독 165㎡ 기준 확인이 핵심입니다.',
    commonViolations: [
      {
        type: '옥정·고읍·덕계동 점포주택·다가구 다락·방쪼개기',
        scenario: '택지지구 상가주택의 다락·발코니 확장 및 임대 가구 증설 사례',
        keyCheck: '1층 상가 포함 전체 연면적 대비 주거용 50% 이상, 다가구 660㎡, 지구단위계획 확인',
      },
      {
        type: '덕정·덕계·백석읍 다세대·근생빌라',
        scenario: '구도심 빌라 옥탑·베란다 증축 및 근생 호실 주거 사용 사례',
        keyCheck: '세대 전용 85㎡ 기준, 2023-12-31 이전 주거 증빙 및 부설주차장 기준',
      },
      {
        type: '장흥면·광적면·남면 전원주택 썬룸·창고 증축',
        scenario: '단독·전원주택 테라스 지붕·조립식 창고 무단 증축 사례',
        keyCheck: '단독 165㎡ 기본 상한(양주시 조례 여부), 개발제한구역(장흥)·군사시설보호구역 확인',
      },
    ],
    exclusionFocus: [
      '장흥면 일대 개발제한구역과 북부 읍·면 군사시설 보호구역·보전산지 포함 여부를 토지이음에서 확인해야 합니다.',
      '양주시 자체 완화 조례(단독 330㎡·주차장 특례) 공포 현황을 양주시청 건축과·허가과에서 확인하십시오.',
      '을지건축은 양주시 덕계동 근생 및 도시형생활주택 설계 실적을 보유하고 있습니다.',
    ],
    addressPlaceholder: '예: 경기 양주시 덕계동 000-0 또는 장흥면 ○○리',
    messagePlaceholder: '예: 양주 옥정 점포주택 또는 장흥면 단독주택 증축 양성화 문의',
    relatedProjectSlugs: ['gallery-85'],
    nearbySlugs: ['uijeongbu-si', 'dongducheon-si', 'yeoncheon-gun', 'paju-si', 'goyang-si', 'pocheon-si', 'dobong-gu'],
  },
  {
    slug: 'gapyeong-gun',
    name: '가평군',
    fullName: '경기도 가평군',
    parentRegion: '경기도',
    metro: '경기',
    officeName: '가평군청',
    department: '허가민원과 · 건축과',
    lawSearchQuery: '경기도 가평군 특정건축물',
    keyDistricts: ['설악면', '청평면', '가평읍', '상면', '조종면', '북면'],
    housingProfile: 'rural-detached',
    localSummary:
      '가평군은 설악·청평·상면·조종·북면과 가평읍 일대에 전원주택과 단독·펜션형 건축물이 밀집해 있어, 데크·썬룸·창고·다락 무단 증축 문의가 꾸준히 이어지는 지역입니다. 단독주택 165㎡/330㎡ 상한, 상수원·수변·보전산지 제외구역 판정, 그리고 숙박(펜션) vs 순수 주거용 구분이 핵심입니다.',
    commonViolations: [
      {
        type: '설악·청평·상면 전원주택 썬룸·데크 지붕·창고 증축',
        scenario: '북한강·계곡 인근 단독주택 테라스 지붕·온실·조립식 창고 무단 증축 사례',
        keyCheck: '단독 165㎡ 기본 상한(가평군 확대 조례 여부), 보전산지·수변 규제 및 일반 추인 비교',
      },
      {
        type: '농어촌 민박·펜션 겸용 주택의 주거 비율 및 용도 판정',
        scenario: '단독주택에 객실·바비큐장·창고를 증축해 위반건축물 통지를 받은 사례',
        keyCheck: '숙박시설은 특별법 제외 대상이므로 실제 주거용 50% 이상·단독주택 요건 충족 여부 판별',
      },
      {
        type: '가평읍·청평면 노후 단독·다가구 옥탑·발코니 증축',
        scenario: '구도심 주택의 방·다용도실 무단 증축으로 매매·대출이 막힌 사례',
        keyCheck: '2023년 12월 31일 이전 완공 시계열 항공사진 입증 및 대지 경계·이격거리 검토',
      },
    ],
    exclusionFocus: [
      '가평군은 보전산지, 자연보전권역, 수변·상수원 규제, 군사시설 보호구역 비중이 높으므로 필지별 토지이용계획 확인이 필수입니다.',
      '단독주택 연면적이 165㎡를 넘는 경우 가평군 자체 330㎡ 확대 조례 제정 여부를 가평군청 허가민원과에서 확인하십시오.',
      '비도시지역 단독주택은 건폐율 여유가 남아 있는 필지가 많아 일반 추인(증축 신고·허가) 가능성을 먼저 비교하는 편이 경제적입니다.',
    ],
    addressPlaceholder: '예: 경기 가평군 설악면 ○○리 또는 청평면 ○○리',
    messagePlaceholder: '예: 가평 설악면 전원주택 데크 썬룸·창고 증축 양성화·추인 비교 문의',
    nearbySlugs: ['yangpyeong-gun', 'namyangju-si', 'pocheon-si', 'chuncheon-si'],
  },
  {
    slug: 'pocheon-si',
    name: '포천시',
    fullName: '경기도 포천시',
    parentRegion: '경기도',
    metro: '경기',
    officeName: '포천시청',
    department: '건축과 · 허가담당관',
    lawSearchQuery: '경기도 포천시 특정건축물',
    keyDistricts: ['소흘읍(송우리)', '선단동', '신읍동', '가산면', '내촌면', '일동면', '이동면', '영북면', '군내면'],
    housingProfile: 'rural-detached',
    localSummary:
      '포천시는 소흘읍(송우리)·선단·신읍동 다세대·다가구 밀집지와 내촌·가산·일동·이동면 전원주택·농촌 단독주택이 혼재합니다. 전원주택 창고·테라스 증축의 단독 165㎡/330㎡ 기준 및 일반 추인 비교, 군사시설보호구역·보전산지 확인이 실무 핵심입니다.',
    commonViolations: [
      {
        type: '내촌·일동·이동·가산면 단독·전원주택 창고·썬룸 증축',
        scenario: '전원주택·농촌주택 마당 조립식 창고, 데크 지붕, 차고 무단 증축 사례',
        keyCheck: '단독 165㎡ 기본 상한(포천시 확대 조례 여부), 군사시설보호구역·보전산지 확인, 일반 추인 비교',
      },
      {
        type: '소흘읍(송우리)·선단·신읍동 다세대·다가구·근생빌라',
        scenario: '시가지 빌라 발코니·옥탑 증축, 근생 호실 주거 사용, 원룸 방쪼개기 사례',
        keyCheck: '세대 전용 85㎡·다가구 660㎡ 상한, 2023-12-31 이전 주거 증빙 및 주차장 기준',
      },
      {
        type: '공장·창고 부속 비주거 건물의 주거 사용 판별',
        scenario: '공장·창고 허가 건물 일부를 숙소·주택으로 개조해 단속된 사례',
        keyCheck: '전체 연면적 중 주거용 50% 이상 및 주택 유형 요건 충족 여부 선판별',
      },
    ],
    exclusionFocus: [
      '포천시는 군사시설 보호구역과 보전산지·접도구역 분포가 넓으므로 토지이음에서 제외구역 및 지정 전 건축 예외를 먼저 확인해야 합니다.',
      '포천시 자체 완화 조례(단독 330㎡·주차장 특례) 공포 현황을 포천시청 건축과·허가담당관에서 확인하십시오.',
      '건폐율 여유가 남은 비도시 단독주택은 과태료 5회분이 드는 특별법보다 일반 추인(증축 신고)이 훨씬 유리할 수 있습니다.',
    ],
    addressPlaceholder: '예: 경기 포천시 소흘읍 ○○리 또는 내촌면 ○○리',
    messagePlaceholder: '예: 포천 전원주택 조립식 창고·테라스 증축 양성화·추인 문의',
    nearbySlugs: ['yangju-si', 'dongducheon-si', 'yeoncheon-gun', 'uijeongbu-si', 'namyangju-si', 'gapyeong-gun'],
  },
  {
    slug: 'guri-si',
    name: '구리시',
    fullName: '경기도 구리시',
    parentRegion: '경기도',
    metro: '경기',
    officeName: '구리시청',
    department: '건축과',
    lawSearchQuery: '경기도 구리시 특정건축물',
    keyDistricts: ['수택동', '교문동', '인창동', '갈매동', '토평동', '아천동', '사노동'],
    housingProfile: 'urban-villa',
    localSummary:
      '구리시는 서울 중랑·광진·강동구와 맞닿아 수택·교문·인창동 일대에 다세대·다가구 밀집 주거지가 형성되어 있고, 갈매지구 단독·점포주택과 토평·아천·사노동 개발제한구역이 공존합니다. 구도심 빌라 옥탑·근생빌라 주차장 검토, 수택동 재개발 정비구역 예외, 외곽 그린벨트 지정 전후 건축 시점 확인이 실무 핵심입니다.',
    commonViolations: [
      {
        type: '수택·교문·인창동 다세대(빌라)·다가구 옥탑·베란다 증축',
        scenario: '구도심 저층 빌라의 발코니 샤시 확장, 옥탑방 신설, 근생 호실 주거 전환 사례',
        keyCheck: '세대 전용 85㎡·다가구 660㎡ 상한, 공용부분 관리단 동의율 및 수택 재개발 구역 예외 확인',
      },
      {
        type: '갈매지구 점포겸용 상가주택 다락·테라스 확장',
        scenario: '택지개발지구 단독·점포주택에서 다락을 주거로 확장하거나 가구를 분할한 사례',
        keyCheck: '1층 상가 포함 전체 연면적 대비 주거용 50% 이상, 지구단위계획 및 증가 가구 주차장 기준',
      },
      {
        type: '토평·아천·사노동 개발제한구역 인접 단독주택 증축',
        scenario: '한강변·그린벨트 인접 구옥의 마당 창고·보일러실·테라스 무단 증축 사례',
        keyCheck: '개발제한구역 지정 이전 건축 예외 여부, 단독 165㎡ 기본 상한 및 시계열 항공사진 입증',
      },
    ],
    exclusionFocus: [
      '수택·교문·인창동 일대 재개발·재정비촉진구역은 구리시청이 사업에 지장이 없다고 인정해야 예외적으로 양성화 신고가 가능합니다.',
      '토평·아천·사노·동구동 외곽은 개발제한구역(그린벨트) 비중이 높으므로 토지이음에서 지정 전 건축 예외를 선확인해야 합니다.',
      '구리시 자체 완화 조례(단독 330㎡·주차장 특례) 공포 현황을 구리시청 건축과에서 확인하십시오.',
    ],
    customFaq: [
      {
        question: '구리시 수택동 재개발 추진 구역의 빌라 옥탑방도 특별법 양성화를 신청할 수 있습니까?',
        answer:
          '정비구역 지정 전이라면 신청할 수 있고, 이미 정비구역으로 지정된 상태라면 구리시청이 정비사업에 지장이 없다고 인정하는 예외에 해당해야 합니다. 추진 단계와 감정평가·입주권 영향을 착수 전에 함께 검토하십시오.',
      },
    ],
    addressPlaceholder: '예: 경기 구리시 수택동 000-0 또는 교문동 000-0',
    messagePlaceholder: '예: 구리 수택동 다세대 옥탑방 증축 또는 갈매동 점포주택 양성화 문의',
    nearbySlugs: ['namyangju-si', 'hanam-si', 'jungnang-gu', 'gangdong-gu', 'gwangjin-gu'],
  },
  {
    slug: 'uiwang-si',
    name: '의왕시',
    fullName: '경기도 의왕시',
    parentRegion: '경기도',
    metro: '경기',
    officeName: '의왕시청',
    department: '건축과',
    lawSearchQuery: '경기도 의왕시 특정건축물',
    keyDistricts: ['오전동', '내손동', '포일동', '청계동', '고천동', '부곡동(삼동·이동)', '학의동(백운호수)'],
    housingProfile: 'suburban-newtown',
    localSummary:
      '의왕시는 전체 시 면적에서 개발제한구역(그린벨트) 비중이 매우 높은 도시로, 오전·내손·부곡동 구도심 다세대·다가구와 백운밸리·포일·청계동 단독·타운하우스, 외곽 개발제한구역 단독주택이 혼재합니다. 필지별 그린벨트 지정 전 건축 예외 확인, 오전·내손 재개발 구역 지장 여부, 단독 165㎡ 기본 상한 점검이 핵심입니다.',
    commonViolations: [
      {
        type: '청계·포일·학의·월암동 단독·타운하우스 썬룸·창고 증축',
        scenario: '단독·타운하우스 테라스 지붕·썬룸 설치 및 개발제한구역 인접 부속 창고 무단 증축 사례',
        keyCheck: '개발제한구역 지정 전후 완공 시점 확인, 단독 165㎡ 기본 상한(조례 여부) 및 일반 추인 비교',
      },
      {
        type: '오전·내손·고천·부곡동 구도심 다세대·다가구·근생빌라',
        scenario: '구도심 빌라 발코니 확장·옥탑방 신설, 근린생활시설 호실 주거 전환 사례',
        keyCheck: '세대 전용 85㎡·다가구 660㎡ 상한, 정비구역 예외 확인 및 공용부분 관리단 결의',
      },
      {
        type: '백운밸리·장안지구 점포겸용 상가주택 다락·가구 분할',
        scenario: '신규 택지지구 상가주택의 다락 주거 개조 및 임대 가구 증설 사례',
        keyCheck: '1층 상가 포함 전체 연면적 대비 주거용 50% 이상, 지구단위계획 및 주차장 기준 확인',
      },
    ],
    exclusionFocus: [
      '의왕시는 개발제한구역(그린벨트)과 공공주택지구·도시개발구역 비중이 높아 토지이음에서 제외구역 및 지정 전 건축 예외를 가장 먼저 확인해야 합니다.',
      '오전·내손·부곡동 일대 재개발·재건축 정비구역은 의왕시청 건축과에서 사업 지장 없음 인정 여부를 사전 확인하십시오.',
      '의왕시 자체 완화 조례(단독 330㎡·주차장 특례) 공포 현황을 의왕시청 건축과 및 국가법령정보센터에서 확인해야 합니다.',
    ],
    customFaq: [
      {
        question: '의왕시 학의동·청계동 개발제한구역 안 단독주택에 2015년 창고를 붙였는데 양성화가 됩니까?',
        answer:
          '개발제한구역은 구역으로 지정되기 이전에 건축·대수선된 부분에 한해 특별법 예외가 적용됩니다. 개발제한구역 지정 이후(2015년 등)에 무단 증축한 부분이라면 특별법 적용이 어렵므로 개발제한구역법상 이축·행위허가 또는 원상복구 가능성을 따로 검토해야 합니다.',
      },
    ],
    addressPlaceholder: '예: 경기 의왕시 오전동 000-0 또는 내손동 000-0',
    messagePlaceholder: '예: 의왕 내손동 빌라 옥탑방 또는 청계동 단독주택 증축 양성화 문의',
    nearbySlugs: ['anyang-si', 'gunpo-si', 'gwacheon-si', 'suwon-si', 'seongnam-si'],
  },
  {
    slug: 'anseong-si',
    name: '안성시',
    fullName: '경기도 안성시',
    parentRegion: '경기도',
    metro: '경기',
    officeName: '안성시청',
    department: '건축과 · 허가과',
    lawSearchQuery: '경기도 안성시 특정건축물',
    keyDistricts: ['공도읍', '대덕면', '안성동(석정·옥산·아양)', '원곡면', '양성면', '일죽면', '미양면', '보개면'],
    housingProfile: 'rural-detached',
    localSummary:
      '안성시는 공도읍·대덕면·아양지구 일대 산단·대학 배후 다가구·다세대 밀집지와 원곡·양성·보개·일죽·미양면 등 넓은 농촌·전원주택 권역으로 구성됩니다. 비도시지역 전원·농촌 단독주택의 165㎡ 기본 상한 및 건폐율 여유 필지 일반 추인 비교, 공도·대덕 원룸 다가구 방쪼개기 주차장 검토가 핵심입니다.',
    commonViolations: [
      {
        type: '원곡·양성·보개·일죽면 전원·농촌 단독주택 창고·썬룸 증축',
        scenario: '마당 조립식 창고·차고 신설, 데크 썬룸 확장, 보일러실 무단 증축으로 단속된 사례',
        keyCheck: '단독 165㎡ 기본 상한(안성시 확대 조례 여부), 보전산지·농업진흥구역 확인 및 일반 추인 비교',
      },
      {
        type: '공도읍·대덕면·석정동 다가구 원룸 방쪼개기·근생빌라',
        scenario: '대학·산단 배후 다가구 가구 수 증설 및 저층 근생 호실 주거 사용 사례',
        keyCheck: '다가구 660㎡ 상한, 주거용 50% 이상, 2023-12-31 이전 주거 증빙 및 부설주차장 기준',
      },
      {
        type: '농막·창고·축사 부속 건물의 주거 무단 사용 및 무허가 구옥',
        scenario: '비주거 허가 건물을 주택으로 개조했거나 오래된 농촌 구옥이 대장에 미등재된 사례',
        keyCheck: '2023년 말 이전 완공·주거 증빙(항공사진·재산세·공공요금) 및 대지 권리 확보 여부',
      },
    ],
    exclusionFocus: [
      '안성시 비도시지역 단독주택은 보전산지, 농업진흥구역, 접도구역, 상수원 규제 해당 여부를 토지이음에서 먼저 확인해야 합니다.',
      '안성시 자체 완화 조례(단독 330㎡·주차장 특례) 공포 현황을 안성시청 건축과·허가과에서 확인하십시오.',
      '계획관리지역 등 건폐율 여유가 남은 단독주택은 과태료 5회분이 드는 특별법보다 일반 추인(증축 신고)이 훨씬 유리한 경우가 많습니다.',
    ],
    customFaq: [
      {
        question: '안성시 공도읍·원곡면 단독주택에 붙인 15㎡ 조립식 창고는 특별법과 일반 추인 중 어느 쪽이 쌉니까?',
        answer:
          '대지 건폐율·이격거리 등 현행 건축 기준에 여유가 있다면 과태료 5회분이 부과되는 특별법보다 보통 이행강제금 1회분으로 정리하는 일반 추인(증축 신고)이 훨씬 저렴합니다. 먼저 건축물대장과 건폐율 여유부터 검토해 보십시오.',
      },
    ],
    addressPlaceholder: '예: 경기 안성시 공도읍 ○○리 또는 원곡면 ○○리',
    messagePlaceholder: '예: 안성 원곡면 단독주택 창고·썬룸 증축 또는 공도읍 다가구 양성화 문의',
    nearbySlugs: ['pyeongtaek-si', 'yongin-si', 'icheon-si', 'cheonan-si', 'osan-si'],
  },
  {
    slug: 'gwacheon-si',
    name: '과천시',
    fullName: '경기도 과천시',
    parentRegion: '경기도',
    metro: '경기',
    officeName: '과천시청',
    department: '건축과',
    lawSearchQuery: '경기도 과천시 특정건축물',
    keyDistricts: ['문원동', '중앙동', '별양동', '부림동', '갈현동(지식정보타운)', '주암동', '과천동', '막계동'],
    housingProfile: 'high-value-mixed',
    localSummary:
      '과천시는 서울 서초구와 맞닿아 시가표준액과 지가가 매우 높아 이행강제금 1회분 부담이 큰 지역입니다. 문원동 단독·다가구 주거지의 옥탑·베란다·다락 증축 및 방쪼개기, 갈현동 지식정보타운 단독·점포주택, 그리고 주암·과천·막계동 개발제한구역(그린벨트) 지정 전후 완공 시점 확인이 실무 핵심입니다.',
    commonViolations: [
      {
        type: '문원동·부림동 단독·다가구 옥탑·베란다·방쪼개기',
        scenario: '고급 단독·다가구주택의 발코니 확장, 다락 주거 개조, 임대 가구 수 증설 사례',
        keyCheck: '단독 165㎡·다가구 660㎡ 상한, 높은 시가표준액 기준 5년 유지 대비 양성화·추인 총비용 비교',
      },
      {
        type: '문원·별양·중앙동 근생빌라·상가주택 주거 전환',
        scenario: '1~2층 근린생활시설을 주택으로 개조했거나 상가주택 면적 비율이 경계에 걸린 사례',
        keyCheck: '전체 연면적 중 주거용 50% 이상, 2023년 말 이전 주거 증빙 및 부설주차장 설치비용 비교',
      },
      {
        type: '주암·과천·막계동 개발제한구역 인접 단독주택 증축',
        scenario: '그린벨트·자연녹지 내 오래된 단독주택의 창고·테라스·방 무단 증축 사례',
        keyCheck: '개발제한구역 지정 이전 건축 예외 여부와 공공주택지구(과천과천지구 등) 제외 구역 확인',
      },
    ],
    exclusionFocus: [
      '과천시는 개발제한구역과 공공주택지구(과천과천·주암지구) 비중이 높으므로 토지이음에서 제외구역 및 지정 전 건축 예외를 선확인해야 합니다.',
      '과천시 자체 완화 조례(단독 330㎡·주차장 특례) 공포 현황을 과천시청 건축과에서 확인하고, 용적률 여유가 있는 단독주택은 일반 추인(1회분)을 우선 비교하십시오.',
      '을지건축은 과천지식정보타운 대형 건축 설계 실적을 보유하고 있어 과천시 인허가·지구단위계획 실무에 밝습니다.',
    ],
    customFaq: [
      {
        question: '과천시 문원동 단독주택(200㎡) 증축은 과천시 조례가 없을 때 어떻게 정리합니까?',
        answer:
          '과천시에 단독주택 330㎡ 확대 조례가 공포되지 않은 상태에서는 165㎡ 초과 단독주택이 특별법 대상에서 제외됩니다. 다만 문원동 단독주택 필지 중 건폐율·용적률과 정북일조 여유가 있다면 과태료 5회분 대신 보통 이행강제금 1회분으로 정리하는 일반 추인허가가 가능할 수 있으므로 현장 실측부터 검토하십시오.',
      },
    ],
    addressPlaceholder: '예: 경기 과천시 문원동 000-0 또는 갈현동 000-0',
    messagePlaceholder: '예: 과천 문원동 단독·다가구주택 증축 양성화·일반 추인 비교 문의',
    nearbySlugs: ['seocho-gu', 'anyang-si', 'uiwang-si', 'seongnam-si', 'gwanak-gu'],
  },
  {
    slug: 'dongducheon-si',
    name: '동두천시',
    fullName: '경기도 동두천시',
    parentRegion: '경기도',
    metro: '경기',
    officeName: '동두천시청',
    department: '건축과',
    lawSearchQuery: '경기도 동두천시 특정건축물',
    keyDistricts: ['지행동', '생연동', '중앙동', '보산동', '송내동', '소요동', '상패동', '불현동'],
    housingProfile: 'redevelopment-old',
    localSummary:
      '동두천시는 생연·중앙·보산동 구도심 노후 단독·다가구 밀집지와 지행·송내동 신시가지 다세대·상가주택, 소요·상패·탑동 외곽 산지·군사보호 인접 주택지가 공존합니다. 구옥의 2023년 12월 31일 이전 완공 시계열 항공사진 입증, 군사시설보호구역·보전산지 제외 예외, 대지 경계·맹지 소방 협의가 핵심입니다.',
    commonViolations: [
      {
        type: '생연·중앙·보산동 노후 단독·다가구 옥탑·창고·방 증축',
        scenario: '구도심 구옥 마당이나 옥상에 방·화장실·보일러실·창고를 무단 증축한 사례',
        keyCheck: '2023-12-31 이전 완공 항공사진·재산세 입증, 단독 165㎡·다가구 660㎡ 상한 및 경계 침범 점검',
      },
      {
        type: '지행·송내·불현동 다세대·다가구 베란다 확장·근생빌라',
        scenario: '발코니 샤시 확장, 최상층 옥탑 증축, 근린생활시설 호실 주거 사용 사례',
        keyCheck: '세대 전용 85㎡ 상한, 공용부분 관리단 동의율 및 부설주차장 기준 확인',
      },
      {
        type: '소요·상패·탑동 외곽 단독·전원주택 증축',
        scenario: '산지·군사시설 인접 단독주택의 데크 지붕·창고 무단 증축 사례',
        keyCheck: '군사시설보호구역·보전산지·접도구역 제외 여부 및 건폐율 여유 시 일반 추인 비교',
      },
    ],
    exclusionFocus: [
      '동두천시는 군사시설 보호구역(미군 공여지·주변 보호구역)과 보전산지 비중이 높으므로 토지이음에서 제외구역 및 지정 전 건축 예외를 먼저 확인해야 합니다.',
      '생연·중앙동 구도심 노후 구옥은 좁은 골목 맹지 여부(소방서 협의 특례)와 인접 대지 경계 침범 여부를 건축사 실측으로 선확인하십시오.',
      '동두천시 자체 완화 조례(단독 330㎡·주차장 특례) 공포 현황을 동두천시청 건축과에서 확인하십시오.',
    ],
    customFaq: [
      {
        question: '동두천시 생연동 오래된 구옥이 건축물대장 면적보다 넓은데 단속된 적이 없어도 신청합니까?',
        answer:
          '단속 이력이 없는 미등재 위반건축물도 2023년 12월 31일 이전 완공을 항공사진·재산세 과세내역 등으로 입증하면 신청할 수 있습니다. 다만 미단속 건물이 반려되면 위반 사실이 구청에 인지될 수 있으므로 접수 전 건축사와 완공 입증·경계 침범 여부를 먼저 검증하십시오.',
      },
    ],
    addressPlaceholder: '예: 경기 동두천시 지행동 000-0 또는 생연동 000-0',
    messagePlaceholder: '예: 동두천 생연동 구옥 단독주택 증축 또는 지행동 빌라 양성화 문의',
    nearbySlugs: ['yangju-si', 'pocheon-si', 'yeoncheon-gun', 'uijeongbu-si'],
  },
  {
    slug: 'yeoncheon-gun',
    name: '연천군',
    fullName: '경기도 연천군',
    parentRegion: '경기도',
    metro: '경기',
    officeName: '연천군청',
    department: '건축과',
    lawSearchQuery: '경기도 연천군 특정건축물',
    keyDistricts: ['전곡읍', '연천읍', '청산면', '군남면', '미산면', '백학면', '왕징면', '신서면', '장남면'],
    housingProfile: 'rural-detached',
    localSummary:
      '연천군은 전곡읍·연천읍 시가지 단독·다가구 주택과 청산·군남·미산·백학면 등 임진강·한탄강변 농촌·전원주택이 널리 분포한 접경지역입니다. 군사시설보호구역(통제·제한보호구역)과 보전산지·농업진흥구역 제외 예외 판별, 단독주택 165㎡ 기본 상한, 그리고 건폐율 여유가 큰 비도시지역 필지의 일반 추인허가 비교가 핵심입니다.',
    commonViolations: [
      {
        type: '청산·군남·미산·백학면 농촌·전원주택 창고·썬룸 증축',
        scenario: '단독주택 마당 조립식 창고, 보일러실, 테라스 지붕·썬룸 무단 증축 사례',
        keyCheck: '단독 165㎡ 기본 상한(연천군 조례 여부), 군사시설보호구역·보전산지 확인 및 일반 추인 비교',
      },
      {
        type: '전곡읍·연천읍 시가지 노후 단독·다가구·근생빌라',
        scenario: '구도심 주택 옥탑방·베란다 증축, 근생 호실 주거 전환, 원룸 방쪼개기 사례',
        keyCheck: '다가구 660㎡·다세대 85㎡ 기준, 2023년 말 이전 완공·주거 증빙 및 주차장 기준',
      },
      {
        type: '비도시지역 대장 미등재 무허가 농촌 구옥 정리',
        scenario: '과거 허가·신고 없이 지어 건축물대장이 없는 단독주택을 양성화하려는 사례',
        keyCheck: '2006년 5월 이전 비도시 무허가 주택 포함 완공 입증, 대지 소유권·사용승낙서 확보',
      },
    ],
    exclusionFocus: [
      '연천군은 접경지역으로 군사시설 보호구역(통제·제한보호구역), 보전산지, 농업진흥구역, 하천구역 분포가 넓으므로 토지이음에서 제외구역 및 지정 전 건축 예외를 최우선 확인해야 합니다.',
      '연천군청 건축과(031-839-2402)에서 연천군 자체 완화 조례(단독 330㎡·주차장 특례) 공포 현황과 군 협의 절차를 확인하십시오.',
      '비도시지역 단독주택 중 건폐율 여유가 남아 있다면 과태료 5회분이 드는 특별법보다 일반 추인(증축 신고)이 비용과 절차 면에서 유리할 수 있습니다.',
    ],
    customFaq: [
      {
        question: '연천군 전곡읍·군남면 군사시설 보호구역 내 단독주택도 양성화 신청이 가능합니까?',
        answer:
          '군사시설 보호구역은 원칙적으로 제외 대상이나, 구역 지정 이전에 건축·대수선된 주택이거나 관계 군 부대 협의 등 법령상 예외 요건에 해당하면 검토가 가능합니다. 연천군청 건축과(031-839-2402)와 토지이음에서 필지별 규제와 지정일을 먼저 확인하십시오.',
      },
    ],
    addressPlaceholder: '예: 경기 연천군 전곡읍 ○○리 또는 청산면 ○○리',
    messagePlaceholder: '예: 연천군 단독주택 창고·테라스 증축 양성화 및 일반 추인 비교 문의',
    nearbySlugs: ['pocheon-si', 'dongducheon-si', 'paju-si', 'yangju-si'],
  },

  // =========================================================================
  // 3. 인천광역시 (10개 전 군·구 완비)
  // =========================================================================
  {
    slug: 'bupyeong-gu',
    name: '인천 부평구',
    fullName: '인천광역시 부평구',
    parentRegion: '인천광역시',
    metro: '인천',
    officeName: '부평구청',
    department: '건축과',
    lawSearchQuery: '인천광역시 부평구 특정건축물',
    keyDistricts: ['부평동', '십정동', '부개동', '산곡동', '청천동', '갈산동', '삼산동', '일신동'],
    housingProfile: 'urban-villa',
    localSummary:
      '인천 부평구는 부평·십정·부개·산곡·청천동 일대에 다세대·빌라·다가구주택이 촘촘히 밀집해 있으며, 노후 빌라의 발코니·옥탑 증축과 근생빌라 주거 전환 수요가 높습니다. 공용부분 관리단 결의, 부설주차장 기준, 재개발 정비구역 예외 검토가 핵심입니다.',
    commonViolations: [
      {
        type: '부평·십정·산곡·부개동 다세대(빌라) 옥탑·베란다 증축',
        scenario: '구도심 빌라의 발코니 샤시 확장, 최상층 옥탑방, 테라스 지붕 증축 사례',
        keyCheck: '세대 전용 85㎡ 기준, 공용부분 관리단 결의서 및 이웃 일조·구조 심의',
      },
      {
        type: '부평·청천·갈산동 근생빌라·방쪼개기',
        scenario: '1~2층 근생 호실 주거 전환 및 다가구 원룸 가구 증설 사례',
        keyCheck: '2023-12-31 이전 주거 증빙, 부설주차장 기준, 전세사기피해자 면제 특례 확인',
      },
      {
        type: '십정·산곡·청천동 재개발·정비구역 인근 구옥 증축',
        scenario: '노후 단독·다가구 주택 증축분이 정비사업 구역에 걸쳐 있는 사례',
        keyCheck: '정비구역 지정 여부·사업 지장 없음 인정 가능성 및 항공사진 완공 입증',
      },
    ],
    exclusionFocus: [
      '인천광역시·부평구 자체 완화 조례(단독 330㎡·주차장 특례) 공포 현황을 부평구청 건축과에서 확인하십시오.',
      '십정·산곡·부평·청천동 재개발·소규모정비 구역은 사업 지장 없음 확인이 선행되어야 합니다.',
      '전세사기피해자 결정문을 받아 피해주택을 취득한 경우에는 과태료와 주차장 추가 의무가 면제됩니다.',
    ],
    addressPlaceholder: '예: 인천 부평구 부평동 000-0 또는 산곡동 000-0',
    messagePlaceholder: '예: 인천 부평구 빌라 발코니 확장·근생빌라 양성화 문의',
    nearbySlugs: ['gyeyang-gu', 'namdong-gu', 'michuhol-gu', 'dong-gu-incheon', 'seo-gu-incheon', 'bucheon-si'],
  },
  {
    slug: 'namdong-gu',
    name: '인천 남동구',
    fullName: '인천광역시 남동구',
    parentRegion: '인천광역시',
    metro: '인천',
    officeName: '남동구청',
    department: '건축과',
    lawSearchQuery: '인천광역시 남동구 특정건축물',
    keyDistricts: ['간석동', '구월동', '만수동', '남촌동', '논현동', '서창동', '도림동', '운연동'],
    housingProfile: 'urban-villa',
    localSummary:
      '인천 남동구는 간석·구월·만수동 일대 다세대·다가구 밀집지와 논현·서창지구 점포주택, 운연·도림·수산동 개발제한구역 인접지가 공존합니다. 간석·만수동 빌라·근생빌라 주차장 기준과 전세사기피해자 특례, 외곽 그린벨트 확인이 핵심입니다.',
    commonViolations: [
      {
        type: '간석·구월·만수동 다세대(빌라)·근생빌라',
        scenario: '발코니·옥탑 무단 증축, 근린생활시설 주거 전환, 원룸 방쪼개기 사례',
        keyCheck: '세대 전용 85㎡·다가구 660㎡ 기준, 2023년 말 이전 주거 증빙 및 주차장 기준',
      },
      {
        type: '논현·서창·구월 점포겸용 상가주택 다락·가구 분할',
        scenario: '택지지구 상가주택의 다락 확장 및 임대 호실 증설 사례',
        keyCheck: '전체 연면적 중 주거용 50% 이상, 지구단위계획 및 증가 가구 주차장 기준',
      },
      {
        type: '운연·도림·장수동 외곽 단독주택 창고·테라스 증축',
        scenario: '개발제한구역 인접 단독주택의 무단 증축 사례',
        keyCheck: '단독 165㎡ 기본 상한, 개발제한구역 지정 전후 완공 시점 확인',
      },
    ],
    exclusionFocus: [
      '간석·구월·만수동 정비구역 및 전세사기피해자 특례(과태료·주차장 면제) 해당 여부를 먼저 확인하십시오.',
      '운연·도림·장수·서창 외곽 필지는 개발제한구역 포함 여부를 토지이음에서 확인해야 합니다.',
      '인천시·남동구 자체 완화 조례 공포 현황을 남동구청 건축과에서 확인하십시오.',
    ],
    addressPlaceholder: '예: 인천 남동구 간석동 000-0 또는 만수동 000-0',
    messagePlaceholder: '예: 인천 간석동 근생빌라·옥탑방 양성화 가능 여부 문의',
    nearbySlugs: ['yeonsu-gu', 'bupyeong-gu', 'michuhol-gu', 'siheung-si', 'bucheon-si'],
  },
  {
    slug: 'michuhol-gu',
    name: '인천 미추홀구',
    fullName: '인천광역시 미추홀구',
    parentRegion: '인천광역시',
    metro: '인천',
    officeName: '미추홀구청',
    department: '건축과',
    lawSearchQuery: '인천광역시 미추홀구 특정건축물',
    keyDistricts: ['주안동', '숭의동', '도화동', '용현동', '학익동', '문학동', '관교동'],
    housingProfile: 'urban-villa',
    localSummary:
      '인천 미추홀구는 주안·숭의·도화·용현·학익동 일대 다세대·빌라·근생빌라 밀집지로, 위반건축물 양성화와 전세사기피해자 특례(과태료·주차장 의무 면제) 상담 수요가 특히 높은 지역입니다. 근생빌라 주거 증빙, 공용부분 동의율, 정비구역 예외 검토가 핵심입니다.',
    commonViolations: [
      {
        type: '주안·숭의·도화동 근생빌라 및 전세사기 피해주택',
        scenario: '근린생활시설 호실을 주택으로 개조해 실거주·취득한 빌라 사례',
        keyCheck: '2023-12-31 이전 주거 사용 증빙, 전세사기피해자 매수 특례(과태료·주차 면제) 확인',
      },
      {
        type: '용현·학익·주안동 다세대(빌라) 베란다·옥탑 증축',
        scenario: '최상층 옥탑방 신설, 발코니 확장, 필로티 창고 설치 사례',
        keyCheck: '세대 전용 85㎡ 기준, 공용부분 관리단 결의 및 필로티 주차 기능 훼손 여부',
      },
      {
        type: '주안·도화·숭의동 구도심 다가구 방쪼개기',
        scenario: '인하대·주안역 인근 다가구 원룸 가구 수 증설 사례',
        keyCheck: '다가구 660㎡ 상한, 증가 가구 주차장·소방 보강 및 정비구역 예외 확인',
      },
    ],
    exclusionFocus: [
      '전세사기피해자 결정문을 받아 피해주택을 매수한 소유자는 특별법상 과태료와 주차장 추가 설치 의무가 면제되므로 요건을 우선 확인하십시오.',
      '주안·숭의·도화·용현동 재개발·정비구역 지정 여부와 사업 지장 없음 확인이 필요합니다.',
      '인천시·미추홀구 자체 완화 조례(단독 330㎡·주차장 특례) 공포 현황을 미추홀구청 건축과에서 확인하십시오.',
    ],
    addressPlaceholder: '예: 인천 미추홀구 주안동 000-0 또는 숭의동 000-0',
    messagePlaceholder: '예: 미추홀구 주안동 근생빌라(전세사기 특례 여부 포함) 양성화 문의',
    nearbySlugs: ['namdong-gu', 'yeonsu-gu', 'jung-gu-incheon', 'dong-gu-incheon', 'bupyeong-gu', 'seo-gu-incheon'],
  },
  {
    slug: 'seo-gu-incheon',
    name: '인천 서구',
    fullName: '인천광역시 서구',
    parentRegion: '인천광역시',
    metro: '인천',
    officeName: '인천 서구청',
    department: '건축과',
    lawSearchQuery: '인천광역시 서구 특정건축물',
    keyDistricts: ['검단(당하·원당·마전·불로·왕길)', '청라동', '석남동', '가정동', '신현동', '연희동', '가좌동'],
    housingProfile: 'suburban-newtown',
    localSummary:
      '인천 서구는 석남·가정·가좌·신현동 구도심 다세대·다가구 밀집지, 청라·검단신도시 단독·점포주택, 검단 외곽 전원·농촌 주택이 공존합니다. 구도심 빌라 옥탑·근생빌라와 청라·검단 점포주택의 주거비율(50%)·지구단위계획 확인이 핵심입니다.',
    commonViolations: [
      {
        type: '석남·가정·가좌·마전동 다세대·다가구·근생빌라',
        scenario: '구도심 빌라 발코니·옥탑 증축, 근생 호실 주거 사용, 원룸 방쪼개기 사례',
        keyCheck: '세대 전용 85㎡·다가구 660㎡ 기준, 2023년 말 이전 주거 증빙 및 주차장 기준',
      },
      {
        type: '청라·검단·원당 점포겸용·단독주택 다락·테라스 확장',
        scenario: '택지지구 단독·점포주택의 썬룸·테라스 지붕·다락 확장 사례',
        keyCheck: '단독 165㎡ 기본 상한(조례 확대 여부), 주거용 50% 이상, 지구단위계획 확인',
      },
      {
        type: '검단 외곽(불로·왕길·오류동) 단독주택 창고 증축',
        scenario: '외곽 단독주택 마당 조립식 창고·차고 무단 증축 사례',
        keyCheck: '개발제한구역·보전산지·도시계획시설 부지 여부 및 일반 추인 가능성 비교',
      },
    ],
    exclusionFocus: [
      '인천시·서구 자체 완화 조례(단독 330㎡·주차장 특례) 공포 현황을 서구청 건축과에서 확인하십시오.',
      '석남·가좌·가정동 정비구역 및 검단 외곽 개발제한구역·도시개발구역 해당 여부를 토지이음에서 확인해야 합니다.',
      '청라·검단 단독주택지는 지구단위계획 저촉 여부와 일반 추인 가능성을 함께 비교하십시오.',
    ],
    addressPlaceholder: '예: 인천 서구 석남동 000-0 또는 당하동 000-0',
    messagePlaceholder: '예: 인천 서구 청라 단독주택 썬룸 또는 석남동 빌라 양성화 문의',
    nearbySlugs: ['gyeyang-gu', 'bupyeong-gu', 'dong-gu-incheon', 'jung-gu-incheon', 'michuhol-gu', 'gimpo-si', 'ganghwa-gun'],
  },
  {
    slug: 'ganghwa-gun',
    name: '인천 강화군',
    fullName: '인천광역시 강화군',
    parentRegion: '인천광역시',
    metro: '인천',
    officeName: '강화군청',
    department: '건축허가과',
    lawSearchQuery: '인천광역시 강화군 특정건축물',
    keyDistricts: ['강화읍', '길상면', '화도면', '선원면', '불은면', '양도면', '내가면', '교동면', '삼산면'],
    housingProfile: 'rural-detached',
    localSummary:
      '인천 강화군은 길상·화도·선원·불은·내가면 일대에 전원주택과 세컨드하우스, 농촌 단독주택이 밀집해 데크·썬룸·창고 증축 상담이 잦은 지역입니다. 단독주택 165㎡/330㎡ 상한, 군사시설보호구역·문화재·보전산지 제외구역 확인, 일반 추인허가 비교가 핵심입니다.',
    commonViolations: [
      {
        type: '길상·화도·선원·불은면 전원주택 썬룸·데크 지붕·창고 증축',
        scenario: '전원주택 테라스 지붕·유리벽(썬룸) 설치 및 별동 조립식 창고 무단 증축 사례',
        keyCheck: '단독 165㎡ 기본 상한(조례 확대 여부), 건폐율 여유 시 일반 추인 신고 가능성 비교',
      },
      {
        type: '농막·창고·근생 허가 건물의 주거 무단 개조',
        scenario: '비주거 용도 건물을 상시 주거용으로 개조해 단속된 사례',
        keyCheck: '2023-12-31 이전 주거 사용 객관적 증빙 및 주거용 50% 이상 판정',
      },
      {
        type: '강화읍·외곽 농촌 구옥 방·보일러실 증축',
        scenario: '오래된 농촌 단독주택의 부속실·화장실·다용도실 무단 증축 사례',
        keyCheck: '시계열 항공사진 완공 시점 입증, 대지 권리(지상권·사용승낙) 및 도로 접도 확인',
      },
    ],
    exclusionFocus: [
      '강화군은 군사시설 보호구역, 문화재 역사문화환경 보존지역, 보전산지, 접도구역 분포가 넓으므로 토지이음에서 제외구역 및 지정 전 건축 예외를 선확인해야 합니다.',
      '강화군청 건축허가과에서 인천시·강화군 단독주택 330㎡ 확대 조례 제정 현황을 확인하십시오.',
      '건폐율 여유가 남은 단독주택 필지는 과태료 5회분이 드는 특별법보다 일반 추인(증축 신고)이 비용 면에서 유리한 경우가 많습니다.',
    ],
    addressPlaceholder: '예: 인천 강화군 길상면 ○○리 또는 화도면 ○○리',
    messagePlaceholder: '예: 강화군 전원주택 데크 썬룸·창고 증축 양성화 및 일반 추인 비교 문의',
    nearbySlugs: ['gimpo-si', 'seo-gu-incheon', 'ongjin-gun', 'paju-si'],
  },
  {
    slug: 'yeonsu-gu',
    name: '인천 연수구',
    fullName: '인천광역시 연수구',
    parentRegion: '인천광역시',
    metro: '인천',
    officeName: '연수구청',
    department: '건축과',
    lawSearchQuery: '인천광역시 연수구 특정건축물',
    keyDistricts: ['옥련동', '청학동', '연수동', '선학동', '동춘동', '송도동(송도국제도시)'],
    housingProfile: 'suburban-newtown',
    localSummary:
      '인천 연수구는 옥련·청학·연수·선학·동춘동 원도심의 다세대·다가구·단독주택 밀집지와 송도국제도시 단독·점포겸용 주택지가 뚜렷하게 구분됩니다. 원도심 빌라 옥탑·베란다 확장과 근생빌라 주차장 검토, 송도 단독주택 썬룸·다락 확장의 지구단위계획 및 관할(연수구청·인천경제자유구역청) 구분 확인이 실무 핵심입니다.',
    commonViolations: [
      {
        type: '옥련·청학·연수·선학동 원도심 빌라·다가구·근생빌라',
        scenario: '저층 다세대 발코니·옥탑 증축, 다가구 원룸 방쪼개기, 근생 호실 주거 전환 사례',
        keyCheck: '세대 전용 85㎡·다가구 660㎡ 기준, 2023년 말 이전 주거 증빙 및 부설주차장 기준 확인',
      },
      {
        type: '송도동·동춘동 단독·점포겸용 주택 썬룸·다락 확장',
        scenario: '단독주택 마당 데크 지붕·썬룸 설치, 다락 주거 개조, 가구 분할 사례',
        keyCheck: '단독 165㎡ 기본 상한(연수구 조례 여부), 주거용 50% 이상 및 지구단위계획 검토',
      },
      {
        type: '청학·옥련동 경사지 구옥 경계·일조 위반 증축',
        scenario: '문학산·청량산 인접 노후 단독·다세대주택의 외벽 확장·창고 증축 사례',
        keyCheck: '보전산지·도시계획시설 부지 제외 확인, 인접 대지 경계 침범 및 일조 심의 대비',
      },
    ],
    exclusionFocus: [
      '연수구청 건축과(032-749-8602)에서 인천시 합동 시민 맞춤형 상담센터 일정과 연수구 자체 완화 조례 공포 현황을 확인하십시오.',
      '송도국제도시 등 경제자유구역 내 필지는 관할 기관(인천경제자유구역청)과 지구단위계획상 가구 수·건폐율 기준을 선확인해야 합니다.',
      '옥련·청학·연수동 원도심 재개발·소규모정비 추진 구역은 사업 지장 없음 인정 여부를 먼저 점검하십시오.',
    ],
    customFaq: [
      {
        question: '인천 연수구 청학동·옥련동 다세대주택 베란다 확장은 양성화할 때 주차장이 더 필요합니까?',
        answer:
          '단순 베란다·옥탑방 무단 증축은 특별조치법상 부설주차장 추가 설치 의무가 붙지 않습니다. 다만 세대 전용면적(확장 포함) 85㎡ 이하와 이웃 정북일조·공용부분 결의 요건을 확인해야 하며, 연수구청 건축과(032-749-8602)에서 세부 서류를 안내받을 수 있습니다.',
      },
    ],
    addressPlaceholder: '예: 인천 연수구 옥련동 000-0 또는 청학동 000-0',
    messagePlaceholder: '예: 인천 연수구 청학동 빌라 베란다 확장 또는 송도 단독주택 썬룸 양성화 문의',
    nearbySlugs: ['namdong-gu', 'michuhol-gu', 'jung-gu-incheon', 'ongjin-gun', 'siheung-si'],
  },
  {
    slug: 'gyeyang-gu',
    name: '인천 계양구',
    fullName: '인천광역시 계양구',
    parentRegion: '인천광역시',
    metro: '인천',
    officeName: '계양구청',
    department: '건축과',
    lawSearchQuery: '인천광역시 계양구 특정건축물',
    keyDistricts: ['계산동', '작전동', '효성동', '임학동', '박촌동', '병방동', '용종동', '계양동(귤현·장기·동양)'],
    housingProfile: 'urban-villa',
    localSummary:
      '인천 계양구는 계산·작전·효성·임학·병방동 일대 다세대·빌라·다가구 밀집지와 계양산·귤현·장기·갈현동 개발제한구역(그린벨트) 인접 단독주택지가 공존합니다. 원도심 빌라의 발코니·옥탑 증축과 근생빌라 주차장 검토, 효성·작전 재개발 정비구역 예외, 외곽 그린벨트 지정 전 건축 확인이 핵심입니다.',
    commonViolations: [
      {
        type: '계산·작전·효성·임학동 다세대(빌라) 옥탑·베란다 증축',
        scenario: '구도심 빌라의 발코니 샤시 확장, 최상층 옥탑방 신설, 필로티 창고 설치 사례',
        keyCheck: '세대 전용 85㎡ 기준, 집합건물 공용부분 관리단 결의 및 일조·구조 심의',
      },
      {
        type: '작전·병방·계산동 근생빌라·다가구 방쪼개기',
        scenario: '1~2층 근생 호실 주거 전환 및 역세권 다가구 원룸 가구 수 증설 사례',
        keyCheck: '2023-12-31 이전 주거 증빙, 부설주차장 기준, 전세사기피해자 면제 특례 해당 여부',
      },
      {
        type: '귤현·장기·박촌·계양동 외곽 단독주택 창고·테라스 증축',
        scenario: '개발제한구역·계양산 인접 단독주택의 창고·데크 지붕 무단 증축 사례',
        keyCheck: '개발제한구역 지정 전후 완공 시점, 김포공항 고도제한 및 단독 165㎡ 상한 확인',
      },
    ],
    exclusionFocus: [
      '계양구청 건축과(032-450-5593)에서 인천시 합동 시민 맞춤형 상담센터 예약 및 계양구 자체 완화 조례 공포 현황을 확인하십시오.',
      '귤현·장기·상야·하야동 등 계양구 북·동부 개발제한구역과 계양테크노밸리·공공주택지구 제외 구역을 토지이음에서 선확인해야 합니다.',
      '효성·작전·계산동 재개발·소규모정비 구역은 사업 지장 없음 확인과 감정평가 영향을 함께 점검하십시오.',
    ],
    customFaq: [
      {
        question: '인천 계양구 계산동·작전동 근생빌라는 2023년 이전 주거 사용을 무엇으로 증명합니까?',
        answer:
          '근생빌라는 외관 변화가 없어 항공사진만으로 입증이 어려우므로, 2023년 12월 31일 이전 주택용 전기·도시가스·상수도 요금 고지서, 인터넷·IPTV 설치확인서, 전입세대열람내역과 확정일자 임대차계약서를 복수로 묶어 계양구청 건축과(032-450-5593) 접수에 대비해야 합니다.',
      },
    ],
    addressPlaceholder: '예: 인천 계양구 계산동 000-0 또는 작전동 000-0',
    messagePlaceholder: '예: 인천 계양구 작전동 빌라 옥탑방·근생빌라 양성화 문의',
    nearbySlugs: ['bupyeong-gu', 'seo-gu-incheon', 'bucheon-si', 'gimpo-si', 'gangseo-gu'],
  },
  {
    slug: 'jung-gu-incheon',
    name: '인천 중구',
    fullName: '인천광역시 중구',
    parentRegion: '인천광역시',
    metro: '인천',
    officeName: '인천 중구청',
    department: '주택건축과 (영종경제청 영종관리과 병행)',
    lawSearchQuery: '인천광역시 중구 특정건축물',
    keyDistricts: ['신포동', '동인천(인현·경동·전동)', '도원·율목동', '연안·신흥동', '운서동', '영종동(하늘도시)', '용유·무의동'],
    housingProfile: 'redevelopment-old',
    localSummary:
      '인천 중구는 개항장·신포·동인천·도원·신흥동 원도심의 노후 구옥·상가주택 밀집지와 영종국제도시(운서·중산·운남동)·용유·무의도의 단독·점포겸용·전원주택 권역으로 크게 나뉩니다. 원도심 문화재·정비구역 예외와 영종·용유 지역 관할(중구청 vs 인천경제자유구역청 영종관리과)·공항권 규제 확인이 핵심입니다.',
    commonViolations: [
      {
        type: '신포·동인천·도원·신흥동 구도심 구옥 옥탑·창고 증축',
        scenario: '오래된 조적·목조 단독·다가구 주택의 방·화장실·창고 무단 증축 사례',
        keyCheck: '2023-12-31 이전 완공 시계열 항공사진 입증, 문화재·정비구역 예외 및 맹지 소방 협의',
      },
      {
        type: '영종하늘도시·운서동 점포겸용 상가주택 다락·방쪼개기',
        scenario: '이주자택지·점포주택의 다락 주거 개조 및 임대 원룸 가구 수 증설 사례',
        keyCheck: '1층 상가 포함 주거용 50% 이상, 다가구 660㎡ 상한, IFEZ 영종관리과 지구단위계획 확인',
      },
      {
        type: '용유·을왕·무의동 해안 단독·전원주택 테라스·창고 증축',
        scenario: '해안·비도시지역 단독주택의 썬룸·데크 지붕·부속 창고 무단 증축 사례',
        keyCheck: '단독 165㎡ 기본 상한, 펜션 등 비주거 제외 판별, 보전산지·군사보호 확인 및 일반 추인 비교',
      },
    ],
    exclusionFocus: [
      '인천 중구는 원도심(중구청 주택건축과 032-760-7481)과 영종국제도시(인천경제자유구역청 영종관리과)로 건축 관할이 나뉘므로 지번별 관할 기관을 먼저 확인해야 합니다.',
      '개항장·동인천 일대 역사문화환경 보존지역·정비구역과 용유·무의도 보전산지·개발제한구역·공항 소음/고도제한 구역을 토지이음에서 점검하십시오.',
      '인천 중구 자체 완화 조례(단독 330㎡·주차장 특례) 공포 현황과 인천시 합동 상담센터 일정을 착수 전 확인하십시오.',
    ],
    customFaq: [
      {
        question: '인천 영종국제도시(운서동·중산동) 점포주택 양성화는 중구청과 경제자유구역청 중 어디로 접수합니까?',
        answer:
          '영종국제도시 경제자유구역 안의 필지는 인천경제자유구역청 영종관리과가, 원도심(신포·동인천·신흥·연안동 등)과 경제자유구역 외 필지는 인천 중구청 주택건축과(032-760-7481)가 관할합니다. 세움터 접수 전 토지이용계획에서 관할 기관을 먼저 확인하십시오.',
      },
    ],
    addressPlaceholder: '예: 인천 중구 신흥동 000-0 또는 운서동 000-0',
    messagePlaceholder: '예: 인천 영종도 점포주택 다락 확장 또는 동인천 구옥 증축 양성화 문의',
    nearbySlugs: ['dong-gu-incheon', 'michuhol-gu', 'yeonsu-gu', 'seo-gu-incheon', 'ongjin-gun'],
  },
  {
    slug: 'dong-gu-incheon',
    name: '인천 동구',
    fullName: '인천광역시 동구',
    parentRegion: '인천광역시',
    metro: '인천',
    officeName: '인천 동구청',
    department: '건축과',
    lawSearchQuery: '인천광역시 동구 특정건축물',
    keyDistricts: ['송현동', '화수동', '만석동', '송림동', '금창동', '화평동', '창영동'],
    housingProfile: 'redevelopment-old',
    localSummary:
      '인천 동구는 송현·화수·만석·송림·금창·창영동 일대에 1970~90년대 노후 단독주택과 소규모 다세대·다가구주택이 밀집한 대표 원도심입니다. 구옥의 2023년 12월 31일 이전 완공 입증, 다수의 재개발·주거환경개선 정비구역 사업 지장 없음 예외 확인, 좁은 골목 맹지의 소방 협의 특례와 경계 침범 점검이 핵심입니다.',
    commonViolations: [
      {
        type: '송현·송림·화수동 구옥 단독·다가구 옥탑·부속실 증축',
        scenario: '노후 슬래브·조적 주택의 옥상 방, 마당 화장실·보일러실·창고 무단 증축 사례',
        keyCheck: '2023-12-31 이전 완공 시계열 항공사진·재산세 입증, 대지 경계 침범 및 맹지 소방 협의',
      },
      {
        type: '만석·송림·금창동 재개발·정비구역 내 위반건축물',
        scenario: '재개발·가로주택정비·주거환경개선 구역 안에 위치한 단독·다가구 위반 사례',
        keyCheck: '정비구역 지정 여부·사업 지장 없음 인정 가능성 및 감정평가 기준일(사업시행인가) 검토',
      },
      {
        type: '화평·창영·송림동 다세대·근생빌라 용도 전환',
        scenario: '구도심 저층 근린생활시설을 주택으로 개조해 실거주·임대 중인 사례',
        keyCheck: '세대 전용 85㎡·주거용 50% 이상 충족, 2023년 말 이전 주거 증빙 및 주차장 기준',
      },
    ],
    exclusionFocus: [
      '인천 동구청 건축과(032-770-6632)에서 인천시 합동 시민 맞춤형 상담센터 일정과 송림·금송·화수 등 정비구역 사업 지장 여부를 사전 확인하십시오.',
      '구도심 좁은 골목 맹지 구옥은 시행령 제7조(30m 내 4m 도로·20m 내 소화전 등 소방서 협의 특례)와 옆집 대지 경계 침범 여부를 실측으로 먼저 확인해야 합니다.',
      '인천 동구 자체 완화 조례(단독 330㎡·주차장 특례) 공포 현황을 동구청 건축과에서 확인하십시오.',
    ],
    customFaq: [
      {
        question: '인천 동구 송림동·화수동 좁은 골목 구옥(도로 폭 2m 미만)도 특별법 양성화가 됩니까?',
        answer:
          '현황도로가 좁거나 도로에 접하지 않은 맹지 구옥이라도, 특별법 시행령 제7조에 따라 30m 안에 너비 4m 이상 도로가 있거나 20m 안에 소화전이 있는 등 관할 소방서 협의로 소방에 지장이 없다고 인정되면 양성화 대상이 될 수 있습니다. 인천 동구청 건축과(032-770-6632)와 건축사 실측으로 먼저 확인하십시오.',
      },
    ],
    addressPlaceholder: '예: 인천 동구 송림동 000-0 또는 송현동 000-0',
    messagePlaceholder: '예: 인천 동구 송림동 구옥 단독주택 증축·정비구역 양성화 문의',
    nearbySlugs: ['jung-gu-incheon', 'michuhol-gu', 'seo-gu-incheon', 'bupyeong-gu'],
  },
  {
    slug: 'ongjin-gun',
    name: '인천 옹진군',
    fullName: '인천광역시 옹진군',
    parentRegion: '인천광역시',
    metro: '인천',
    officeName: '옹진군청',
    department: '건축허가과',
    lawSearchQuery: '인천광역시 옹진군 특정건축물',
    keyDistricts: ['영흥면(선재·내리·외리)', '북도면(신도·시도·모도)', '덕적면', '자월면', '백령면', '연평면', '대청면'],
    housingProfile: 'rural-detached',
    localSummary:
      '인천 옹진군은 영흥면(영흥도·선재도)과 북도면(신도·시도·모도), 덕적·자월·백령면 등 도서 지역에 전원주택·세컨드하우스·농어촌 단독주택이 넓게 분포합니다. 해안·도서 주택의 썬룸·데크·창고 증축에 대한 단독 165㎡ 기본 상한, 펜션·숙박시설 제외 판별, 군사시설보호구역·보전산지 확인 및 일반 추인 비교가 핵심입니다.',
    commonViolations: [
      {
        type: '영흥·선재·북도면 전원·단독주택 썬룸·데크 지붕·창고 증축',
        scenario: '바닷가 단독·세컨드하우스 테라스 지붕·유리벽(썬룸)·조립식 창고 무단 증축 사례',
        keyCheck: '단독 165㎡ 기본 상한(옹진군 조례 여부), 건폐율 여유 시 일반 추인 신고 가능성 비교',
      },
      {
        type: '민박·펜션 겸용 주택의 주거용 비율 및 대상 판별',
        scenario: '단독주택이나 근생·숙박 겸용 건물에 객실·바비큐장·창고를 늘려 단속된 사례',
        keyCheck: '숙박시설은 특별법 제외이므로 건축물대장 용도와 실제 주거용 50% 이상 요건 선판별',
      },
      {
        type: '도서 지역 노후 농어촌 무허가 구옥·부속실 증축',
        scenario: '과거 허가 없이 짓거나 증축해 대장과 다른 농어촌 단독주택 사례',
        keyCheck: '시계열 항공사진·재산세 완공 입증, 대지 소유권·사용승낙서 및 해안 접도·보전산지 확인',
      },
    ],
    exclusionFocus: [
      '옹진군은 서해5도·도서 접경지역 특성상 군사시설 보호구역, 보전산지, 자연공원·해안 규제, 접도구역 분포가 넓으므로 토지이음에서 제외구역 및 지정 전 건축 예외를 선확인해야 합니다.',
      '옹진군청 건축허가과(032-899-2811)에서 인천시 합동 상담센터 안내와 옹진군 자체 완화 조례(단독 330㎡·주차장 특례) 공포 현황을 확인하십시오.',
      '비도시지역 단독주택 중 건폐율 여유가 남아 있다면 과태료 5회분이 드는 특별법보다 일반 추인(증축 신고)이 비용 면에서 유리할 수 있습니다.',
    ],
    customFaq: [
      {
        question: '인천 옹진군 영흥도·선재도에서 펜션으로 운영하는 건물도 특별법으로 양성화할 수 있습니까?',
        answer:
          '숙박시설(펜션) 등 비주거 건축물은 특별조치법 적용 대상에서 제외됩니다. 다만 건축물대장상 단독주택으로 실제 주거용 면적이 50% 이상이고 2023년 12월 31일 이전 완공 및 면적 상한(기본 165㎡)을 충족한다면 검토가 가능하므로, 옹진군청 건축허가과(032-899-2811)와 건축사를 통해 용도와 추인 가능성을 먼저 확인하십시오.',
      },
    ],
    addressPlaceholder: '예: 인천 옹진군 영흥면 ○○리 또는 북도면 ○○리',
    messagePlaceholder: '예: 옹진군 영흥도 단독주택 썬룸·창고 증축 양성화·일반 추인 문의',
    nearbySlugs: ['jung-gu-incheon', 'ganghwa-gun', 'yeonsu-gu', 'ansan-si'],
  },

  // =========================================================================
  // 4. 지방 주요 광역시 · 특별자치시 · 거점 시 (12개 지역)
  // =========================================================================
  {
    slug: 'busan',
    name: '부산광역시',
    fullName: '부산광역시',
    parentRegion: '대한민국',
    metro: '지방 주요 권역',
    officeName: '부산광역시 관할 구청·군청',
    department: '각 구·군 건축과',
    lawSearchQuery: '부산광역시 특정건축물',
    keyDistricts: ['해운대구', '수영구', '부산진구', '동래구', '연제구', '남구', '사하구', '금정구', '기장군'],
    housingProfile: 'redevelopment-old',
    localSummary:
      '부산광역시는 부산진·동래·남·사하·금정구 구도심 경사지 단독·다가구·다세대 밀집지와 수영·해운대 근생빌라, 기장군 전원주택지가 공존합니다. 산복도로·구릉지 구옥의 경계·일조 심의, 재개발 정비구역 예외, 관할 구·군별 조례 확인이 핵심입니다.',
    commonViolations: [
      {
        type: '부산진·남·동래·사하구 구릉지 다가구·다세대 옥탑·베란다 증축',
        scenario: '경사지 노후 주택의 옥탑방·발코니·계단실 무단 증축 사례',
        keyCheck: '세대 전용 85㎡·다가구 660㎡ 기준, 경사지 정북일조·인접 경계 침범 및 항공사진 입증',
      },
      {
        type: '해운대·수영·연제·금정구 근생빌라·원룸 방쪼개기',
        scenario: '역세권·대학가 근생 호실 주거 전환 및 다가구 가구 수 증설 사례',
        keyCheck: '2023-12-31 이전 주거 증빙, 부설주차장 기준, 피난·소방 보강 범위 확인',
      },
      {
        type: '기장군·강서구 단독·전원주택 썬룸·창고 증축',
        scenario: '외곽 전원주택 마당 데크 지붕·조립식 창고 무단 증축 사례',
        keyCheck: '단독 165㎡ 기본 상한(부산시·구군 조례 확대 여부), 개발제한구역·보전산지 확인',
      },
    ],
    exclusionFocus: [
      '부산시 주요 재개발·재건축 정비구역과 도시계획시설 부지 해당 여부를 토지이음에서 먼저 확인해야 합니다.',
      '부산광역시 및 관할 구·군 건축과에서 단독주택 330㎡ 확대 조례와 부설주차장 특례 조례 공포 현황을 확인하십시오.',
      '구릉지 구옥은 옹벽·구조 안전과 인접 대지 경계·일조 침해 여부가 건축위원회 심의 핵심 보완 포인트입니다.',
    ],
    addressPlaceholder: '예: 부산 수영구 광안동 000-0 또는 부산진구 전포동 000-0',
    messagePlaceholder: '예: 부산 다가구주택 옥탑방 증축·근생빌라 양성화 가능 여부 문의',
    nearbySlugs: ['ulsan', 'changwon-si', 'daegu', 'jeju'],
  },
  {
    slug: 'daegu',
    name: '대구광역시',
    fullName: '대구광역시',
    parentRegion: '대한민국',
    metro: '지방 주요 권역',
    officeName: '대구광역시 관할 구청·군청',
    department: '각 구·군 건축과',
    lawSearchQuery: '대구광역시 특정건축물',
    keyDistricts: ['수성구', '달서구', '북구', '동구', '남구', '중구', '서구', '달성군', '군위군'],
    housingProfile: 'urban-villa',
    localSummary:
      '대구광역시는 달서·북·남·동·수성구 일대 다가구(원룸)·다세대 밀집지와 달성군·동구 팔공산 일대 전원주택지가 뚜렷하게 형성되어 있습니다. 특히 대학가·산단 배후 다가구 원룸 방쪼개기와 옥탑방 증축, 달성군 단독주택 165㎡/330㎡ 기준 확인이 핵심입니다.',
    commonViolations: [
      {
        type: '달서·북·남·동구 다가구(원룸) 방쪼개기·옥탑 증축',
        scenario: '경북대·영남대 인근 및 주거지 다가구주택의 가구 수 증설·옥탑방 증축 사례',
        keyCheck: '다가구 660㎡ 상한, 주거용 50% 이상, 증가 가구 주차장·소방 기준 검토',
      },
      {
        type: '수성·중·서구 상가주택·근생빌라 주거 전환',
        scenario: '1~2층 근린생활시설을 주택으로 사용하거나 발코니를 확장한 사례',
        keyCheck: '2023년 말 이전 주거 증빙, 세대 전용 85㎡ 기준 및 1가구 2주택 세금 점검',
      },
      {
        type: '달성군·군위군·팔공산 일대 전원·단독주택 증축',
        scenario: '단독주택 테라스 지붕·썬룸·창고 무단 증축 사례',
        keyCheck: '단독 165㎡ 기본 상한(대구시 조례 확대 여부), 개발제한구역·보전산지·일반 추인 비교',
      },
    ],
    exclusionFocus: [
      '대구시 및 관할 구·군 건축과에서 단독주택 330㎡ 확대 조례와 주차장 특례 조례 제정 현황을 확인하십시오.',
      '동구·달성군 외곽 개발제한구역과 비행안전구역(군사시설), 구도심 정비구역 해당 여부를 토지이음에서 점검해야 합니다.',
      '다가구 원룸 방쪼개기는 2027년 2월 반복·가중 부과 시행 전 특별법 정리 유불리를 계산해 두는 것이 유리합니다.',
    ],
    addressPlaceholder: '예: 대구 수성구 범어동 000-0 또는 달서구 성당동 000-0',
    messagePlaceholder: '예: 대구 다가구주택 방쪼개기·옥탑 증축 양성화 가능 여부 문의',
    relatedProjectSlugs: ['gallery-28'],
    nearbySlugs: ['busan', 'ulsan', 'changwon-si', 'daejeon'],
  },
  {
    slug: 'daejeon',
    name: '대전광역시',
    fullName: '대전광역시',
    parentRegion: '대한민국',
    metro: '지방 주요 권역',
    officeName: '대전광역시 관할 구청',
    department: '각 구(서·유성·중·동·대덕) 건축과',
    lawSearchQuery: '대전광역시 특정건축물',
    keyDistricts: ['서구(갈마·괴정·탄방·월평)', '유성구(봉명·궁동·노은·도안)', '중구(오류·태평·유천)', '동구(용전·자양)', '대덕구(송촌·법동)'],
    housingProfile: 'urban-villa',
    localSummary:
      '대전광역시는 서구(갈마·괴정·월평동)와 유성구(궁동·봉명동)·동구(자양·용전동) 대학가·시가지 다가구 원룸 밀집지, 도안·노은지구 점포주택, 외곽 개발제한구역 인접 단독주택이 특징입니다. 다가구 방쪼개기 주차장 기준과 점포주택 주거비율 50% 판정이 핵심입니다.',
    commonViolations: [
      {
        type: '갈마·괴정·궁동·자양동 다가구 원룸 방쪼개기·옥탑 증축',
        scenario: '충남대·우송대·둔산 배후 원룸 건물의 가구 수 증설 및 옥탑방 증축 사례',
        keyCheck: '다가구 660㎡ 상한, 증가 가구 주차장·소방 보강 및 2023년 말 이전 완공 입증',
      },
      {
        type: '도안·노은·관저지구 점포겸용 상가주택 다락·발코니 확장',
        scenario: '택지지구 상가주택의 다락 개조 및 테라스 지붕 설치 사례',
        keyCheck: '상가 포함 전체 연면적 중 주거용 50% 이상 및 지구단위계획 확인',
      },
      {
        type: '유성·동구·대덕구 외곽 단독주택 창고·썬룸 증축',
        scenario: '외곽 단독·전원주택의 마당 창고·데크 지붕 무단 증축 사례',
        keyCheck: '단독 165㎡ 기본 상한(대전시 조례 확대 여부), 개발제한구역 지정 전후 완공 시점 확인',
      },
    ],
    exclusionFocus: [
      '대전시 5개 구청 건축과에서 대전시 자체 완화 조례(단독 330㎡·주차장 특례) 공포 현황을 확인하십시오.',
      '유성·동구·대덕구 외곽 개발제한구역과 중구·동구 재개발 정비구역 해당 여부를 토지이음에서 선확인해야 합니다.',
      '다가구·근생빌라는 이행강제금 기납부 횟수에 따른 과태료 공제와 주차장 비용을 합산해 예산표를 작성해야 합니다.',
    ],
    addressPlaceholder: '예: 대전 서구 갈마동 000-0 또는 유성구 봉명동 000-0',
    messagePlaceholder: '예: 대전 갈마동 다가구주택 방쪼개기·옥탑방 양성화 문의',
    relatedProjectSlugs: ['gallery-70'],
    nearbySlugs: ['sejong', 'cheongju-si', 'cheonan-si', 'jeonju-si'],
  },
  {
    slug: 'gwangju-metro',
    name: '광주광역시',
    fullName: '광주광역시',
    parentRegion: '대한민국',
    metro: '지방 주요 권역',
    officeName: '광주광역시 관할 구청',
    department: '각 구(북·광산·서·남·동) 건축과',
    lawSearchQuery: '광주광역시 특정건축물',
    keyDistricts: ['북구(용봉·전남대·운암·두암)', '광산구(첨단·수완·월곡·송정)', '서구(상무·화정·풍암)', '남구(봉선·주월)', '동구(계림·산수)'],
    housingProfile: 'urban-villa',
    localSummary:
      '광주광역시는 북구(용봉·두암·운암동)·동구·서구 구도심 다가구·단독주택과 광산구(수완·첨단·월곡동) 점포주택·원룸 밀집지가 공존합니다. 대학가·산단 배후 다가구 방쪼개기와 수완·상무 점포주택 주거비율(50%), 광산·동구 외곽 개발제한구역 확인이 핵심입니다.',
    commonViolations: [
      {
        type: '용봉·월곡·화정·주월동 다가구 원룸 방쪼개기·옥탑 증축',
        scenario: '전남대·조선대·하남산단 인근 다가구 가구 수 증설 및 옥탑방 증축 사례',
        keyCheck: '다가구 660㎡ 상한, 주거용 50% 이상, 증가 가구 주차장·소방 보강 확인',
      },
      {
        type: '수완·첨단·상무지구 점포겸용 주택 다락·테라스 확장',
        scenario: '택지지구 상가주택의 다락 개조·발코니 확장·가구 분할 사례',
        keyCheck: '상가 포함 전체 연면적 대비 주거용 50% 이상, 단독 165㎡(조례 시 최대 330㎡) 확인',
      },
      {
        type: '동구·북구·광산구 구옥 및 외곽 단독주택 증축',
        scenario: '노후 주택 창고·방 증축 및 정비구역·개발제한구역 인접지 위반 사례',
        keyCheck: '정비구역 사업 지장 없음 확인 및 개발제한구역 지정 전후 건축 시점 확인',
      },
    ],
    exclusionFocus: [
      '광주광역시 5개 구청 건축과에서 광주시 자체 완화 조례(단독 330㎡·주차장 특례) 공포 현황을 확인하십시오.',
      '광산구 비행안전구역(군사시설), 외곽 개발제한구역, 구도심 재개발 정비구역 여부를 토지이음에서 점검해야 합니다.',
      '단독주택 증축 필지 중 건폐율 여유가 있다면 일반 추인허가와 특별법 과태료를 먼저 비교하십시오.',
    ],
    addressPlaceholder: '예: 광주 북구 용봉동 000-0 또는 광산구 수완동 000-0',
    messagePlaceholder: '예: 광주 북구 다가구주택 옥탑방 증축·방쪼개기 양성화 문의',
    nearbySlugs: ['jeonju-si', 'daejeon', 'jeju'],
  },
  {
    slug: 'ulsan',
    name: '울산광역시',
    fullName: '울산광역시',
    parentRegion: '대한민국',
    metro: '지방 주요 권역',
    officeName: '울산광역시 관할 구청·군청',
    department: '각 구·군(남·중·동·북·울주) 건축과',
    lawSearchQuery: '울산광역시 특정건축물',
    keyDistricts: ['남구(삼산·달동·신정·무거)', '중구(성남·우정·태화)', '북구(화봉·호계·매곡)', '동구(전하·방어)', '울주군(범서·언양·온산)'],
    housingProfile: 'suburban-newtown',
    localSummary:
      '울산광역시는 남구(달동·신정·무거동)·동구·북구 산업단지 배후 다가구·원룸 밀집지와 울주군(범서·언양·삼남읍) 전원·단독주택지가 넓게 형성되어 있습니다. 다가구 원룸 방쪼개기 주차장 기준과 울주군 전원주택 썬룸·창고 증축의 165㎡/330㎡ 기준 확인이 핵심입니다.',
    commonViolations: [
      {
        type: '달동·무거·방어·호계동 다가구 원룸 방쪼개기·근생빌라',
        scenario: '대학가·산단 배후 다가구 가구 수 증설, 옥탑방 증축, 근생 호실 주거 전환 사례',
        keyCheck: '다가구 660㎡ 상한, 주거용 50% 이상, 증가 가구 주차장·소방 보강 확인',
      },
      {
        type: '신정·태화·우정동 다세대·단독 구옥 발코니·옥탑 증축',
        scenario: '구도심 주택의 베란다 확장, 옥탑방·창고 무단 증축 사례',
        keyCheck: '세대 전용 85㎡ 기준, 2023년 말 이전 완공 입증, 공용부분 관리단 결의',
      },
      {
        type: '울주군 범서·언양·상북면 전원주택 썬룸·창고 증축',
        scenario: '단독·전원주택 테라스 지붕·조립식 창고 무단 증축 사례',
        keyCheck: '단독 165㎡ 기본 상한(울산시 조례 확대 여부), 개발제한구역·보전산지 및 일반 추인 비교',
      },
    ],
    exclusionFocus: [
      '울산시 및 각 구·군 건축과에서 단독주택 330㎡ 확대 조례와 부설주차장 특례 조례 공포 현황을 확인하십시오.',
      '울주군·북구·중구 외곽 개발제한구역과 보전산지·접도구역 해당 여부를 토지이음에서 점검해야 합니다.',
      '비도시지역 단독주택은 건폐율 여유가 남아 있다면 일반 추인(증축 신고) 가능성을 함께 비교하십시오.',
    ],
    addressPlaceholder: '예: 울산 남구 무거동 000-0 또는 울주군 범서읍 ○○리',
    messagePlaceholder: '예: 울산 남구 다가구 원룸 또는 울주군 전원주택 증축 양성화 문의',
    nearbySlugs: ['busan', 'daegu', 'changwon-si'],
  },
  {
    slug: 'sejong',
    name: '세종특별자치시',
    fullName: '세종특별자치시',
    parentRegion: '대한민국',
    metro: '지방 주요 권역',
    officeName: '세종특별자치시청',
    department: '건축과',
    lawSearchQuery: '세종특별자치시 특정건축물',
    keyDistricts: ['조치원읍', '고운동', '아름동', '보람동', '반곡동', '장군면', '연서면', '금남면', '부강면'],
    housingProfile: 'suburban-newtown',
    localSummary:
      '세종특별자치시는 신도시(고운·아름·보람·반곡동) 단독·점포겸용 주택단지와 조치원읍 구도심 다가구·다세대, 장군·금남·연서면 전원·농촌 주택이 공존합니다. 행복도시 단독·점포주택의 지구단위계획·다락 확장, 장군·금남면 전원주택 썬룸·창고 증축 및 그린벨트 확인이 핵심입니다.',
    commonViolations: [
      {
        type: '고운·아름·보람·반곡동 단독·점포주택 썬룸·다락·테라스 증축',
        scenario: '신도시 단독·점포주택의 테라스 지붕·썬룸 설치, 다락방 주거 확장 사례',
        keyCheck: '단독 165㎡ 기본 상한(세종시 조례 확대 여부), 주거용 50% 이상, 지구단위계획 확인',
      },
      {
        type: '조치원읍 대학가·구도심 다가구 방쪼개기·옥탑 증축',
        scenario: '고려대·홍익대 세종캠퍼스 인근 다가구 원룸 증설 및 근생 호실 주거 전환 사례',
        keyCheck: '다가구 660㎡ 상한, 2023년 말 이전 주거 증빙, 증가 가구 주차장·소방 기준',
      },
      {
        type: '장군·금남·연서·부강면 전원주택 창고·데크 증축',
        scenario: '전원·농촌 단독주택 마당 조립식 창고·데크 지붕 무단 증축 사례',
        keyCheck: '개발제한구역(금남·부강 일부)·보전산지 확인 및 건폐율 여유 시 일반 추인 비교',
      },
    ],
    exclusionFocus: [
      '행복도시 예정지역 내 단독·점포주택은 지구단위계획상 가구 수·건폐율·용적률 기준을 함께 검토해야 합니다.',
      '금남·부강·연기면 일부 개발제한구역과 보전산지·접도구역 해당 여부를 토지이음에서 확인하십시오.',
      '세종시청 건축과에서 세종시 자체 완화 조례(단독 330㎡·주차장 특례) 공포 현황을 확인해야 합니다.',
    ],
    addressPlaceholder: '예: 세종 고운동 000-0 또는 조치원읍 ○○리',
    messagePlaceholder: '예: 세종 단독주택 썬룸·테라스 증축 또는 조치원 다가구 양성화 문의',
    relatedProjectSlugs: ['gallery-23'],
    nearbySlugs: ['daejeon', 'cheongju-si', 'cheonan-si'],
  },
  {
    slug: 'jeju',
    name: '제주특별자치도',
    fullName: '제주특별자치도',
    parentRegion: '대한민국',
    metro: '지방 주요 권역',
    officeName: '제주시청 · 서귀포시청',
    department: '제주시 건축과 · 서귀포시 건축과',
    lawSearchQuery: '제주특별자치도 특정건축물',
    keyDistricts: ['제주시(노형·연동·이도·아라·애월·조천·한림)', '서귀포시(대정·안덕·표선·성산·남원·중문)'],
    housingProfile: 'rural-detached',
    localSummary:
      '제주특별자치도는 노형·연동·이도·아라동 시가지 다세대·다가구와 애월·조천·한림·대정·안덕·표선·성산 일대 단독·타운하우스·전원주택이 넓게 분포합니다. 제주 전원주택·타운하우스의 창고·썬룸·데크 증축, 단독 165㎡/330㎡ 조례 기준, 그리고 숙박(펜션·민박)과 주거용 구분이 핵심입니다.',
    commonViolations: [
      {
        type: '애월·조천·한림·안덕·표선 단독·타운하우스 썬룸·창고 증축',
        scenario: '단독·타운하우스 마당 데크 지붕, 바람막이 썬룸, 외부 창고 무단 증축 사례',
        keyCheck: '단독 165㎡ 기본 상한(제주도 조례 확대 여부), 보전산지·절대/상대보전지역 확인 및 일반 추인 비교',
      },
      {
        type: '제주시 노형·연동·이도동 다세대·다가구·근생빌라',
        scenario: '시가지 빌라 발코니·옥탑 증축, 근생 호실 주거 전환, 원룸 방쪼개기 사례',
        keyCheck: '세대 전용 85㎡·다가구 660㎡ 기준, 2023-12-31 이전 주거 증빙 및 부설주차장 기준',
      },
      {
        type: '농어촌민박·독채펜션형 주택의 주거용 50% 판정',
        scenario: '단독주택에 바비큐장·객실·창고를 증축해 위반 통지를 받은 사례',
        keyCheck: '순수 숙박시설은 제외되므로 건축물대장 용도와 실제 주거용 50% 이상 여부 선판별',
      },
    ],
    exclusionFocus: [
      '제주특별자치도는 제주특별법에 따른 절대·상대·관리보전지역, 보전산지, 지하수자원보전지구 등 고유 규제를 토지이음에서 반드시 확인해야 합니다.',
      '제주시청·서귀포시청 건축과에서 제주특별자치도 자체 완화 조례(단독 330㎡·주차장 특례) 공포 현황을 확인하십시오.',
      '을지건축은 제주 노형동 근생 설계 실적을 보유하고 있으며, 제주 필지별 일반 추인 가능성까지 함께 비교 검토합니다.',
    ],
    addressPlaceholder: '예: 제주 제주시 애월읍 ○○리 또는 서귀포시 안덕면 ○○리',
    messagePlaceholder: '예: 제주 단독주택 썬룸·창고 증축 양성화 및 일반 추인 비교 문의',
    relatedProjectSlugs: ['gallery-76'],
    nearbySlugs: ['busan', 'gwangju-metro', 'changwon-si'],
  },
  {
    slug: 'cheongju-si',
    name: '청주시',
    fullName: '충청북도 청주시',
    parentRegion: '충청북도',
    metro: '지방 주요 권역',
    officeName: '청주시청',
    department: '건축디자인과 · 4개 구청(상당·서원·흥덕·청원) 건축과',
    lawSearchQuery: '충청북도 청주시 특정건축물',
    keyDistricts: ['흥덕구(복대·봉명·가경·오송)', '서원구(사창·모충·분평·산남)', '청원구(율량·오창·내덕)', '상당구(용암·금천·남일)'],
    housingProfile: 'suburban-newtown',
    localSummary:
      '청주시는 복대·사창·봉명·율량동 대학가·시가지 다가구 원룸 밀집지와 오송·오창·동남·방서지구 점포주택, 상당·청원구 외곽 전원주택이 공존합니다. 원룸 다가구 방쪼개기 주차장 검토, 점포주택 주거비율(50%), 외곽 단독주택의 165㎡/330㎡ 기준 확인이 핵심입니다.',
    commonViolations: [
      {
        type: '사창·복대·봉명·오창 다가구 원룸 방쪼개기·옥탑 증축',
        scenario: '충북대·청주대·산단 배후 원룸 건물의 가구 수 증설 및 옥탑방 증축 사례',
        keyCheck: '다가구 660㎡ 상한, 주거용 50% 이상, 증가 가구 주차장·소방 보강 확인',
      },
      {
        type: '오송·율량·산남·동남지구 점포겸용 상가주택 다락 확장',
        scenario: '택지지구 상가주택의 다락 개조·발코니 확장·가구 분할 사례',
        keyCheck: '상가 포함 전체 연면적 대비 주거용 50% 이상 및 지구단위계획 검토',
      },
      {
        type: '상당·청원구 외곽 단독·전원주택 창고·썬룸 증축',
        scenario: '외곽 단독주택 마당 조립식 창고·데크 지붕 무단 증축 사례',
        keyCheck: '단독 165㎡ 기본 상한(청주시 조례 확대 여부), 보전산지·상수원(대청호) 규제 및 일반 추인 비교',
      },
    ],
    exclusionFocus: [
      '청주시 4개 구청 건축과에서 청주시 자체 완화 조례(단독 330㎡·주차장 특례) 공포 현황을 확인하십시오.',
      '상당구 문의·남일 일대 대청호 상수원·개발제한구역 및 청원구 비행안전구역 해당 여부를 토지이음에서 점검해야 합니다.',
      '비도시지역 단독주택은 건폐율 여유가 남아 있는 경우 일반 추인(증축 신고) 가능성을 먼저 비교하십시오.',
    ],
    addressPlaceholder: '예: 충북 청주시 흥덕구 복대동 000-0 또는 청원구 오창읍',
    messagePlaceholder: '예: 청주 다가구 원룸 방쪼개기 또는 오송 점포주택 양성화 문의',
    nearbySlugs: ['sejong', 'daejeon', 'cheonan-si'],
  },
  {
    slug: 'cheonan-si',
    name: '천안시',
    fullName: '충청남도 천안시',
    parentRegion: '충청남도',
    metro: '지방 주요 권역',
    officeName: '천안시청',
    department: '건축과 · 2개 구청(동남·서북) 건축과',
    lawSearchQuery: '충청남도 천안시 특정건축물',
    keyDistricts: ['서북구(두정·성정·쌍용·백석·불당·직산·성환)', '동남구(신부·안서·청당·목천·병천·광덕)'],
    housingProfile: 'suburban-newtown',
    localSummary:
      '천안시는 두정·성정·신부·안서동 대학가·산단 배후 다가구 원룸 밀집지와 불당·백석·청당지구 점포주택, 목천·광덕·성환 일대 전원·단독주택이 넓게 분포합니다. 두정·성정동 다가구 방쪼개기 주차장 검토와 불당 점포주택 주거비율(50%), 목천·광덕 단독주택 추인 비교가 핵심입니다.',
    commonViolations: [
      {
        type: '두정·성정·신부·안서동 다가구 원룸 방쪼개기·근생빌라',
        scenario: '대학가·산단 배후 다가구 가구 수 증설, 옥탑방 증축, 근생 호실 주거 전환 사례',
        keyCheck: '다가구 660㎡ 상한, 주거용 50% 이상, 증가 가구 주차장·소방 보강 확인',
      },
      {
        type: '불당·백석·청당지구 점포겸용 상가주택 다락·발코니 확장',
        scenario: '택지지구 상가주택의 다락 개조·테라스 지붕·가구 분할 사례',
        keyCheck: '상가 포함 전체 연면적 대비 주거용 50% 이상 및 지구단위계획 검토',
      },
      {
        type: '목천·광덕·직산·성환 단독·전원주택 창고·썬룸 증축',
        scenario: '외곽 단독·전원주택 마당 창고·데크 지붕 무단 증축 사례',
        keyCheck: '단독 165㎡ 기본 상한(천안시 조례 확대 여부), 보전산지·접도구역 확인 및 일반 추인 비교',
      },
    ],
    exclusionFocus: [
      '천안시 동남구·서북구 건축과에서 천안시 자체 완화 조례(단독 330㎡·주차장 특례) 공포 현황을 확인하십시오.',
      '목천·광덕·병천면 등 외곽 필지는 보전산지·접도구역·도시계획시설 부지 여부를 토지이음에서 점검해야 합니다.',
      '두정·성정동 다가구 방쪼개기는 2027년 2월 반복·가중 부과 시행 전 특별법 정리 유불리를 시뮬레이션하십시오.',
    ],
    addressPlaceholder: '예: 충남 천안시 서북구 두정동 000-0 또는 동남구 목천읍',
    messagePlaceholder: '예: 천안 두정동 다가구 원룸 또는 불당 상가주택 양성화 문의',
    nearbySlugs: ['pyeongtaek-si', 'anseong-si', 'sejong', 'cheongju-si', 'daejeon'],
  },
  {
    slug: 'jeonju-si',
    name: '전주시',
    fullName: '전북특별자치도 전주시',
    parentRegion: '전북특별자치도',
    metro: '지방 주요 권역',
    officeName: '전주시청',
    department: '건축과 · 2개 구청(완산·덕진) 건축과',
    lawSearchQuery: '전북특별자치도 전주시 특정건축물',
    keyDistricts: ['완산구(효자·서신·중화산·평화·삼천·풍남)', '덕진구(금암·덕진·송천·인후·우아·혁신·만성)'],
    housingProfile: 'urban-villa',
    localSummary:
      '전주시는 덕진·금암·효자·서신·인후동 일대 대학가·시가지 다가구·단독주택과 혁신·만성·에코시티 점포주택, 풍남동 한옥지구 인접 구옥이 공존합니다. 다가구 원룸 방쪼개기와 노후 주택 옥탑·창고 증축, 한옥보존·정비구역 규제 확인이 핵심입니다.',
    commonViolations: [
      {
        type: '덕진·금암·효자·인후동 다가구 원룸 방쪼개기·옥탑 증축',
        scenario: '전북대·전주대 인근 다가구주택 가구 수 증설 및 옥탑방·발코니 증축 사례',
        keyCheck: '다가구 660㎡ 상한, 주거용 50% 이상, 증가 가구 주차장·소방 기준 검토',
      },
      {
        type: '혁신·만성·효천지구 점포겸용 주택 다락·테라스 확장',
        scenario: '택지지구 상가주택의 다락 개조 및 테라스 지붕 설치 사례',
        keyCheck: '상가 포함 전체 연면적 대비 주거용 50% 이상, 단독 165㎡(조례 시 최대 330㎡) 확인',
      },
      {
        type: '중화산·평화·우아동 구도심 단독·다세대 증축',
        scenario: '노후 주택 마당 창고·방 무단 증축 및 근생 호실 주거 전환 사례',
        keyCheck: '2023년 말 이전 완공 입증, 대지 경계·일조 심의 및 일반 추인 가능성 비교',
      },
    ],
    exclusionFocus: [
      '전주시 완산구·덕진구 건축과에서 전주시 자체 완화 조례(단독 330㎡·주차장 특례) 공포 현황을 확인하십시오.',
      '풍남동 한옥지구·문화재 보호구역 및 구도심 재개발 정비구역 해당 여부를 토지이음에서 점검해야 합니다.',
      '단독주택 증축 필지는 건폐율 여유가 있다면 일반 추인(증축 신고) 가능성을 먼저 비교하십시오.',
    ],
    addressPlaceholder: '예: 전북 전주시 완산구 효자동 000-0 또는 덕진구 금암동 000-0',
    messagePlaceholder: '예: 전주 덕진구 다가구주택 옥탑방·방쪼개기 양성화 문의',
    nearbySlugs: ['gwangju-metro', 'daejeon', 'sejong'],
  },
  {
    slug: 'changwon-si',
    name: '창원시',
    fullName: '경상남도 창원시',
    parentRegion: '경상남도',
    metro: '지방 주요 권역',
    officeName: '창원특례시청',
    department: '건축경관과 · 5개 구청(의창·성산·마산합포·마산회원·진해) 건축허가과',
    lawSearchQuery: '경상남도 창원시 특정건축물',
    keyDistricts: ['의창구(명서·팔용·봉곡·북면)', '성산구(상남·사파·중앙·가음정)', '마산합포구', '마산회원구', '진해구'],
    housingProfile: 'suburban-newtown',
    localSummary:
      '창원시는 의창구(명서·봉곡·팔용동) 단독·점포겸용 주택지, 마산합포·회원구와 진해구 구도심 노후 다가구·다세대, 북면·동읍 전원주택지가 넓게 분포합니다. 의창구 계획도시 단독·점포주택의 증축·방쪼개기와 마산·진해 구도심 구옥·군사시설보호구역 확인이 핵심입니다.',
    commonViolations: [
      {
        type: '의창구(명서·봉곡·팔용)·성산구 단독·점포주택 방쪼개기·증축',
        scenario: '단독·상가주택의 다락·옥탑 증축, 가구 수 증설, 근생 호실 주거 전환 사례',
        keyCheck: '주거용 50% 이상, 단독 165㎡(조례 확대 시 최대 330㎡)·다가구 660㎡ 상한, 지구단위계획 확인',
      },
      {
        type: '마산합포·회원구·진해구 구도심 다세대·다가구 옥탑·베란다 증축',
        scenario: '구릉지·구도심 노후 주택의 옥탑방·발코니·창고 무단 증축 사례',
        keyCheck: '2023년 말 이전 완공 입증, 세대 전용 85㎡ 기준, 경계·일조·정비구역 확인',
      },
      {
        type: '북면·동읍·대산면 전원·농촌 단독주택 썬룸·창고 증축',
        scenario: '외곽 단독주택 테라스 지붕·조립식 창고 무단 증축 사례',
        keyCheck: '개발제한구역·보전산지·접도구역 제외 여부 및 일반 추인 가능성 비교',
      },
    ],
    exclusionFocus: [
      '창원시 5개 구청 건축허가과에서 창원시 자체 완화 조례(단독 330㎡·주차장 특례) 공포 현황을 확인하십시오.',
      '진해구 군사시설 보호구역, 외곽 개발제한구역, 마산 구도심 정비구역 해당 여부를 토지이음에서 점검해야 합니다.',
      '의창구 단독·점포주택지는 지구단위계획상 가구 수·주차장 기준을 함께 검토해야 보완을 줄일 수 있습니다.',
    ],
    addressPlaceholder: '예: 경남 창원시 의창구 명서동 000-0 또는 진해구 ○○동',
    messagePlaceholder: '예: 창원 의창구 단독·점포주택 증축·방쪼개기 양성화 문의',
    nearbySlugs: ['busan', 'ulsan', 'daegu'],
  },
  {
    slug: 'chuncheon-si',
    name: '춘천시',
    fullName: '강원특별자치도 춘천시',
    parentRegion: '강원특별자치도',
    metro: '지방 주요 권역',
    officeName: '춘천시청',
    department: '건축과',
    lawSearchQuery: '강원특별자치도 춘천시 특정건축물',
    keyDistricts: ['퇴계동', '석사동', '효자동', '후평동', '온의동', '신북읍', '동면', '동내면', '서면', '남산면'],
    housingProfile: 'rural-detached',
    localSummary:
      '춘천시는 효자·석사·후평동 대학가 원룸 다가구와 동면·동내·신북·서면·남산면 전원주택·단독주택지가 공존합니다. 외곽 전원주택의 데크·썬룸·창고 무단 증축 시 단독 165㎡/330㎡ 상한·상수원·보전산지 확인과 대학가 다가구 방쪼개기 주차장 검토가 핵심입니다.',
    commonViolations: [
      {
        type: '동면·동내·신북·서면·남산면 전원주택 썬룸·창고 증축',
        scenario: '전원주택 테라스 지붕·썬룸 설치 및 마당 조립식 창고 무단 증축 사례',
        keyCheck: '단독 165㎡ 기본 상한(춘천시 조례 확대 여부), 보전산지·수변 규제 및 일반 추인 비교',
      },
      {
        type: '효자·석사·후평동 대학가 다가구 원룸 방쪼개기·옥탑 증축',
        scenario: '강원대·한림대 인근 다가구 가구 수 증설 및 근생 호실 주거 전환 사례',
        keyCheck: '다가구 660㎡ 상한, 주거용 50% 이상, 증가 가구 주차장·소방 보강 확인',
      },
      {
        type: '퇴계·온의동 점포·단독주택 다락·발코니 확장',
        scenario: '택지지구 단독·점포주택의 다락 개조 및 테라스 확장 사례',
        keyCheck: '2023년 말 이전 완공 입증, 지구단위계획 및 주차장 기준 확인',
      },
    ],
    exclusionFocus: [
      '춘천시 외곽 호수·강변 필지는 상수원·수변 규제, 보전산지, 접도구역, 군사시설 보호구역 해당 여부를 토지이음에서 확인해야 합니다.',
      '춘천시청 건축과에서 춘천시 자체 완화 조례(단독 330㎡·주차장 특례) 공포 현황을 확인하십시오.',
      '비도시지역 단독주택 중 건폐율 여유가 남은 필지는 과태료 5회분이 드는 특별법보다 일반 추인(증축 신고)이 유리할 수 있습니다.',
    ],
    addressPlaceholder: '예: 강원 춘천시 동면 ○○리 또는 효자동 000-0',
    messagePlaceholder: '예: 춘천 전원주택 데크 썬룸·창고 증축 또는 효자동 다가구 양성화 문의',
    relatedProjectSlugs: ['gallery-86'],
    nearbySlugs: ['gapyeong-gun', 'yangpyeong-gun', 'namyangju-si'],
  },
];

export const legalizationRegions: LegalizationRegion[] = rawLegalizationRegions.map((region) => {
  const extra = regionEnrichmentBySlug[region.slug];
  if (!extra) return region;
  const mergedFaq =
    extra.customFaq && extra.customFaq.length > 0
      ? [...(region.customFaq ?? []), ...extra.customFaq]
      : region.customFaq;
  return {
    ...region,
    updatedAt: extra.updatedAt ?? region.updatedAt,
    officePhone: extra.officePhone ?? region.officePhone,
    officeNoticeUrl: extra.officeNoticeUrl ?? region.officeNoticeUrl,
    localReference: extra.localReference ?? region.localReference,
    relatedProjectSlugs: extra.relatedProjectSlugs ?? region.relatedProjectSlugs,
    relatedPostSlugs: extra.relatedPostSlugs ?? region.relatedPostSlugs,
    customFaq: mergedFaq,
  };
});

export const LATEST_REGION_UPDATED_AT: string =
  legalizationRegions
    .map((region) => getRegionUpdatedAt(region))
    .sort()
    .at(-1) ?? REGION_UPDATED_AT;

export const findRegion = (slug: string | undefined): LegalizationRegion | undefined =>
  slug ? legalizationRegions.find((region) => region.slug === slug) : undefined;

export const getRegionsByMetro = (metro: MetroGroup): LegalizationRegion[] =>
  legalizationRegions.filter((region) => region.metro === metro);

export const featuredRegions: LegalizationRegion[] = legalizationRegions.filter((region) => region.featured);

/** 지역별 맞춤형 FAQ(지역 고유 customFaq + 지역 위반·조례·프로필 기반 실무 FAQ) 조합을 반환한다. */
export const getRegionFaqs = (region: LegalizationRegion): RegionFaqItem[] => {
  const custom = region.customFaq ?? [];
  const primaryViolation = region.commonViolations[0];
  const conciseDistricts = formatConciseDistricts(region.keyDistricts, 3);
  const phoneNote = region.officePhone ? `(${region.officePhone})` : '';
  const ord = region.verifiedOrdinance;

  const violationFaq: RegionFaqItem = {
    question: `${region.name}의 ${primaryViolation.type} 사례도 특별조치법으로 양성화할 수 있습니까?`,
    answer: `네, 2023년 12월 31일 이전 사실상 완공되고 건물 전체 연면적의 50% 이상을 주거용으로 사용한다면 특별법 신고 검토 대상입니다(${primaryViolation.scenario}). ${region.name} 실무에서는 특히 ${primaryViolation.keyCheck} 여부를 먼저 확인한 뒤 건축사 실측 도서·현장조사서를 세움터로 ${region.officeName}에 제출해 30일 이내 건축위원회 심의를 통과해야 합니다.`,
  };

  const ordinanceFaq: RegionFaqItem = {
    question: `${region.name}(${conciseDistricts} 등)에서 양성화 신고 전 ${region.officeName} 조례와 제외구역은 무엇을 먼저 확인해야 합니까?`,
    answer: ord
      ? `${ord.title} — ${ord.summary} 아울러 ${region.exclusionFocus[1] ?? region.exclusionFocus[0]}`
      : `${region.exclusionFocus[0]} 또한 단독주택 330㎡ 확대 조례와 부설주차장 특례 조례는 지자체별 공포 시점이 다르므로 착수 전 ${region.officeName} ${region.department}${phoneNote} 및 국가법령정보센터에서 최신 기준을 확인해야 합니다.`,
  };

  const profileFaqByType: Record<HousingProfile, RegionFaqItem> = {
    'rural-detached': {
      question: `${region.name} 단독·전원주택이 165㎡를 넘으면 양성화가 불가능합니까?`,
      answer:
        ord?.detachedMaxSqm === 330
          ? `${region.name}에서는 ${ord.title}가 공포·시행되어 무단 증축 포함 연면적 330㎡ 이하 단독주택까지 특별법 신고 대상에 포함됩니다. 다만 제외구역(보전산지·접도구역 등) 확인과 함께, 건폐율 여유가 남아 있다면 과태료 부담이 적은 일반 추인(증축 신고·허가)과 총비용을 비교해 보십시오.`
          : `법률 기본 기준은 무단 증축을 포함한 연면적 165㎡ 이하이며, 165㎡ 초과 330㎡ 이하는 관할 지자체가 자체 조례로 상한을 확대한 경우에만 신고할 수 있습니다. 착수 전 ${region.officeName} ${region.department}${phoneNote}에서 확대 조례 제정 현황을 확인하고, 건폐율 여유가 남아 있다면 현행 건축법상 일반 추인(증축 신고·허가) 가능성도 함께 비교해 보십시오.`,
    },
    'redevelopment-old': {
      question: `${region.name} 재개발·정비구역이나 노후 구옥의 위반건축물도 양성화 신청이 가능합니까?`,
      answer: `정비구역·도시개발구역은 원칙적으로 제외되지만 ${region.officeName}이 해당 정비사업에 지장이 없다고 인정하면 예외적으로 신고할 수 있습니다. 다만 구옥의 2023년 12월 31일 이전 완공 시계열 항공사진 증빙과 재개발 감정평가·입주권 영향을 착수 전에 반드시 함께 점검해야 합니다.`,
    },
    'suburban-newtown': {
      question: `${region.name} 점포겸용 상가주택이나 신도시 단독주택은 어떤 면적·용도 기준이 적용됩니까?`,
      answer: `1층 상가를 포함한 건물 전체 연면적의 50% 이상을 실제로 주거용으로 써야 하며, 다가구주택은 660㎡ 이하·단독주택은 ${
        ord?.detachedMaxSqm === 330 ? `${ord.title}에 따라 330㎡ 이하` : '165㎡ 이하(관할 조례 확대 시 최대 330㎡)'
      }가 상한입니다. 택지개발지구·이주자택지 필지는 ${region.officeName}의 지구단위계획상 가구 수·주차장 기준을 함께 확인해야 합니다.`,
    },
    'urban-villa': {
      question: `${region.name} 다세대(빌라) 옥탑·베란다 증축이나 근생빌라 양성화 시 가장 많이 보완되는 항목은 무엇입니까?`,
      answer: `다세대주택은 무단 증축 포함 세대 전용면적 85㎡ 이하 충족 여부와 옥상·외벽 등 공용부분 변경 시 집합건물 관리단 결의서 확보가 핵심입니다. 근생빌라·방쪼개기는 2023년 말 이전 주거 사용 증빙과 ${
        ord?.parkingRelief && ord.parkingRelief !== 'none'
          ? `${ord.title}에 따른 주차장 특례 적용 여부`
          : `${region.officeName} 부설주차장 설치(또는 비용 납부·조례 면제) 기준`
      }를 사전에 확인해야 합니다.`,
    },
    'high-value-mixed': {
      question: `${region.name}처럼 시가표준액이 높은 지역의 근생빌라·다가구는 이행강제금과 양성화 과태료를 어떻게 비교해야 합니까?`,
      answer: `특별법 과태료는 이행강제금 5회분에서 현 소유자 기납부 금액을 공제해 1회 납부로 반복 부과를 종료합니다. 2027년 2월 12일 이후 최초 시정명령 건부터는 반복·가중 부과가 강화되므로, ${region.officeName} 부설주차장 비용·설계비와 5년 유지 누적 이행강제금을 먼저 비교해 결정하는 것이 유리합니다.`,
    },
  };

  const unreportedFaq: RegionFaqItem = {
    question: `${region.name}에서 단속된 적이 없는 위반건축물도 2028년 6월 16일까지 양성화를 신청할 수 있습니까?`,
    answer: `가능합니다. 국토교통부 업무처리 가이드상 시정명령이나 단속 이력이 없었던 미등재 위반건축물이라도 2023년 12월 31일 이전 사실상 완공·주거 사용 사실을 항공사진·재산세·공공요금 고지서 등으로 증명하면 2026년 12월 17일부터 2028년 6월 16일까지 ${region.officeName}에 세움터로 신고할 수 있습니다. 다만 기납부 이행강제금이 없어 과태료 5회분이 부과됩니다.`,
  };

  const remoteConsultFaq: RegionFaqItem = {
    question: `강남구 삼성동 소재 을지건축에서 ${region.name} 현장도 양성화 설계·세움터 신고가 가능합니까?`,
    answer: `가능합니다. 건축사 현장 실측·설계도서 작성 및 세움터 전자신고는 ${region.fullName} 관할 ${region.officeName}을 포함해 전국 지자체 인허가가 가능합니다. 지번과 위반 현황을 알려주시면 건축물대장과 토지이용계획을 사전 검토해 특별법 대상 여부와 일반 추인 가능성을 안내해 드립니다.`,
  };

  const dynamicPool = [violationFaq, ordinanceFaq, profileFaqByType[region.housingProfile], unreportedFaq, remoteConsultFaq];
  const merged: RegionFaqItem[] = [];
  const seenQuestions = new Set<string>();
  for (const item of [...custom, ...dynamicPool]) {
    if (seenQuestions.has(item.question)) continue;
    seenQuestions.add(item.question);
    merged.push(item);
    if (merged.length >= 5) break;
  }

  return merged;
};

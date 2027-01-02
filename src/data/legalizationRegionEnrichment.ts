// 전국 78개 지역별 1차 공식 확인 정보(관할 연락처·공식 안내·조례 확인일),
// 지역 참고 특성(주차장·지원센터·과태료 계산기 기본 프리셋), 지역 맞춤 설계 사례·가이드·고유 FAQ 보강 데이터.
// 원칙: 미확인 전화번호·조례 번호·통계 수치는 기재하지 않고, 2027-01-02 기준 1차 공식 출처(.go.kr·law.go.kr)에서
// 직접 확인한 정보와 공식 확인 경로만 수록한다.

import type { RegionFaqItem } from './legalizationRegions';

export type CalculatorViolationId =
  | 'no-permit'
  | 'far-over'
  | 'bcr-over'
  | 'no-report'
  | 'use-change'
  | 'major-repair';

export interface RegionLocalReference {
  /** 관할 부설주차장·특례 조례 참고 안내 (1차 확인 기준) */
  parkingNote: string;
  /** 관할 구청·시청·군청 전담 상담 또는 확인 경로 (1차 확인 내용만 기재) */
  supportNote: string;
  /** 이행강제금·과태료 계산기 기본 시가표준액 프리셋 (원/㎡, 시뮬레이션 참고값) */
  defaultUnitPrice: number;
  /** 계산기 기본 위반 유형 ID */
  defaultViolationId: CalculatorViolationId;
  /** 계산기 기본 위반 면적 (㎡) */
  defaultAreaSqm: number;
}

export interface RegionEnrichment {
  /** 지역별 개별 최종 확인·수정일 (YYYY-MM-DD) */
  updatedAt?: string;
  /** 1차 공식 출처에서 확인된 관할 건축과·상담센터 연락처 */
  officePhone?: string;
  /** 1차 공식 출처에서 확인된 관할 공지·안내 URL (200 OK 확인) */
  officeNoticeUrl?: string;
  /** 지역 참고 특성 및 계산기 프리셋 */
  localReference: RegionLocalReference;
  /** 지역·인접 권역 을지건축 설계 사례 슬러그 (Projects_Data.ts 기준) */
  relatedProjectSlugs?: string[];
  /** 지역 맥락 맞춤 심화 가이드 슬러그 (posts 기준, 4편) */
  relatedPostSlugs?: string[];
  /** 지역 고유 추가 FAQ (중복 금지, 마크다운 링크 금지) */
  customFaq?: RegionFaqItem[];
}

export const regionEnrichmentBySlug: Record<string, RegionEnrichment> = {
  // =========================================================================
  // 1. 서울특별시 (25개 전 자치구)
  // =========================================================================
  'gangnam-gu': {
    updatedAt: '2027-01-02',
    officePhone: '02-3423-5073',
    officeNoticeUrl: 'https://www.gangnam.go.kr/board/B_000031/1075732/view.do?mid=ID01_0313',
    localReference: {
      parkingNote:
        '2027-01-02 기준 국가법령정보센터상 강남구 자체 주차장 면제·단독 330㎡ 확대 조례 미확인. 근생빌라·방쪼개기는 부설주차장 설치 또는 강남구 주차장 조례 제25조 설치비용 납부 기준을 적용합니다.',
      supportNote:
        '강남구청 건축민원지원센터(02-3423-5073)에서 AI 자가진단 및 건축사 무료 상담을 운영 중입니다. 상담 이후 실제 승인은 건축사 실측·세움터 신고와 강남구 건축위원회 심의로 결정됩니다.',
      defaultUnitPrice: 900000,
      defaultViolationId: 'no-permit',
      defaultAreaSqm: 25,
    },
    relatedProjectSlugs: ['gallery-42', 'gallery-47'],
    relatedPostSlugs: [
      'gangnam-violation-building-legalization',
      'gangnam-violation-cost-comparison',
      'shop-villa-legalization-parking',
      'violation-legalization-tax-ordinance',
    ],
  },
  'jongno-gu': {
    updatedAt: '2027-01-02',
    localReference: {
      parkingNote:
        '서울특별시 종로구 부설주차장 설치 특례에 관한 조례(제1855호, 2026-12-18 공포) 시행으로 2028-06-16까지 신고하는 특정건축물(근생빌라·방쪼개기)의 부설주차장 설치 의무가 면제됩니다.',
      supportNote:
        '종로구청 건축과·특정건축물 지원센터에서 조례 제1855호 적용 대상과 역사문화환경·자연경관·정비구역 규제 저촉 여부를 함께 확인하십시오.',
      defaultUnitPrice: 600000,
      defaultViolationId: 'use-change',
      defaultAreaSqm: 45,
    },
    relatedProjectSlugs: ['gallery-60', 'gallery-83'],
    relatedPostSlugs: [
      'violation-legalization-tax-ordinance',
      'shop-villa-legalization-parking',
      'redevelopment-violation-legalization-guide',
      'legalization-completion-date-proof',
    ],
  },
  'seocho-gu': {
    updatedAt: '2027-01-02',
    officePhone: '02-2155-6842',
    localReference: {
      parkingNote:
        '2027-01-02 기준 국가법령정보센터상 서초구 자체 완화 조례 미확인. 방배·양재·서초동 근생빌라·방쪼개기는 부설주차장 확보 또는 설치비용 부담과 원상복구 비용을 먼저 비교해야 합니다.',
      supportNote:
        '서초구청 건축과(본관 4층 서리풀 건축바로세움센터, 02-2155-6842)에서 특정건축물 양성화·추인 가능 여부 사전 상담을 운영 중입니다.',
      defaultUnitPrice: 900000,
      defaultViolationId: 'no-permit',
      defaultAreaSqm: 25,
    },
    relatedProjectSlugs: ['gallery-62', 'gallery-2'],
    relatedPostSlugs: [
      'gangnam-violation-cost-comparison',
      'retroactive-building-permit',
      'shop-villa-legalization-parking',
      'violation-legalization-tax-ordinance',
    ],
    customFaq: [
      {
        question: '서초구 서리풀 건축바로세움센터 상담 전에 어떤 서류를 준비하면 좋습니까?',
        answer:
          '서초구청 건축과 서리풀 건축바로세움센터(02-2155-6842) 방문이나 건축사 사전 검토 전에는 건축물대장(표제부·전유부), 시정명령서·이행강제금 고지서, 위반 부위 현장 사진을 챙기시면 면적 상한과 추인·양성화 갈래를 훨씬 정확하게 확인할 수 있습니다.',
      },
    ],
  },
  'songpa-gu': {
    updatedAt: '2027-01-02',
    localReference: {
      parkingNote:
        '2027-01-02 기준 국가법령정보센터상 송파구 자체 주차장 면제·단독 330㎡ 조례 미확인. 석촌·삼전·방이·송파동 근생빌라·다가구는 주차장 확보 가능 여부를 착수 전 확인해야 합니다.',
      supportNote:
        '송파구청 건축과에서 시정명령 이력과 최신 조례 제정 동향을 확인하고, 백제고분군 등 문화재 보존영향 구역은 토지이음으로 선확인하십시오.',
      defaultUnitPrice: 900000,
      defaultViolationId: 'major-repair',
      defaultAreaSqm: 30,
    },
    relatedProjectSlugs: ['gallery-38', 'gallery-42'],
    relatedPostSlugs: [
      'shop-villa-legalization-parking',
      'villa-common-area-legalization-consent',
      'penalty-or-legalization',
      'violation-legalization-tax-ordinance',
    ],
    customFaq: [
      {
        question: '송파구 석촌·삼전·방이동 다가구 원룸 방쪼개기도 특별법으로 정리할 수 있습니까?',
        answer:
          '2023년 12월 31일 이전 완공되고 건물 전체 연면적이 660㎡ 이하이며 주거용 비율이 50% 이상이면 검토 대상입니다. 다만 벽체 증설로 가구 수를 늘린 방쪼개기는 증가 가구분 주차장 확보(또는 비용 납부)와 세대 간 방화·피난 기준을 함께 충족해야 합니다.',
      },
    ],
  },
  'gangdong-gu': {
    updatedAt: '2027-01-02',
    localReference: {
      parkingNote:
        '2027-01-02 기준 강동구 자체 완화 조례 미확인. 천호·성내·길동·암사동 근생빌라와 다가구 방쪼개기는 부설주차장 기준과 과태료(5회분 차액)를 합산해 총예산을 검토해야 합니다.',
      supportNote:
        '강동구청은 위반건축물 양성화 상담센터를 주 3회(화·수·목) 확대 운영하고 전담 양성화 전문위원회를 구성해 심의 속도를 높이고 있습니다(강동구청 공식 안내 기준).',
      defaultUnitPrice: 600000,
      defaultViolationId: 'no-permit',
      defaultAreaSqm: 20,
    },
    relatedProjectSlugs: ['gallery-38', 'gallery-89'],
    relatedPostSlugs: [
      'villa-common-area-legalization-consent',
      'legalization-completion-date-proof',
      'redevelopment-violation-legalization-guide',
      'legalization-cost',
    ],
    customFaq: [
      {
        question: '강동구 천호·성내·길동 다세대 빌라 최상층 베란다 확장은 양성화 심의 기간이 얼마나 걸립니까?',
        answer:
          '특별조치법상 세움터 신고 접수 후 30일 이내 건축위원회 심의를 거치도록 규정되어 있으며, 강동구청은 전담 양성화 전문위원회를 운영해 심의를 신속히 처리하고 있습니다. 다만 다세대 공용부분 결의서나 정북일조 검토 자료가 누락되면 보완 기간이 추가됩니다.',
      },
    ],
  },
  'jung-gu-seoul': {
    updatedAt: '2027-01-02',
    officePhone: '02-3396-5803',
    localReference: {
      parkingNote:
        '2027-01-02 기준 중구 자체 주차장 면제 조례 미확인. 신당·황학·청구·장충동 구도심 상가주택은 주거용 연면적 50% 이상 판정과 주차장 기준을 우선 확인해야 합니다.',
      supportNote:
        '서울 중구청 건축과(02-3396-5803~4)에서 특정건축물 양성화 상담 및 시정명령·이행강제금 이력을 확인할 수 있습니다.',
      defaultUnitPrice: 600000,
      defaultViolationId: 'use-change',
      defaultAreaSqm: 35,
    },
    relatedProjectSlugs: ['gallery-83', 'gallery-60'],
    relatedPostSlugs: [
      'redevelopment-violation-legalization-guide',
      'legalization-completion-date-proof',
      'retroactive-building-permit',
      'narrow-road-blind-land-building-permit',
    ],
    customFaq: [
      {
        question: '서울 중구 신당·광희·장충동 상가주택은 1~2층이 상가인데 특별법 신청이 가능합니까?',
        answer:
          '무단 증축 면적을 포함한 건물 전체 연면적의 50% 이상을 2023년 12월 31일 당시 실제로 주거용으로 썼다면 신청 대상이 됩니다. 반대로 상가 면적이 절반을 넘으면 특별법에서 제외되므로 현행 기준에 맞춘 일반 추인허가 가능성을 먼저 검토해야 합니다.',
      },
    ],
  },
  'yongsan-gu': {
    updatedAt: '2027-01-02',
    localReference: {
      parkingNote:
        '2027-01-02 기준 용산구 자체 주차장 면제 조례 미확인. 후암·해방촌·이태원·보광동 경사지 구옥은 도로 폭과 주차장 확보 여건이 까다로우므로 구청 사전 확인이 필수입니다.',
      supportNote:
        '용산구청 건축과에서 재개발 정비구역(한남뉴타운 등) 사업 지장 여부와 최신 조례 공포 현황을 확인하십시오.',
      defaultUnitPrice: 900000,
      defaultViolationId: 'no-permit',
      defaultAreaSqm: 25,
    },
    relatedProjectSlugs: ['gallery-83', 'gallery-62'],
    relatedPostSlugs: [
      'redevelopment-violation-legalization-guide',
      'slope-site-retaining-wall-soil-survey',
      'violation-legalization-tax-ordinance',
      'legalization-completion-date-proof',
    ],
    customFaq: [
      {
        question: '용산구 한남·보광·후암동 재개발 추진 구역의 구옥 옥탑방도 양성화하면 감정평가에 유리합니까?',
        answer:
          '재개발 감정평가는 원칙적으로 사업시행계획인가 고시일 기준 건축물대장상 합법 면적만 인정합니다. 다만 이미 정비구역으로 지정된 경우에는 용산구청이 정비사업에 지장이 없다고 인정해야 예외적으로 양성화 신고가 가능하므로 사업 단계와 조합 정관을 먼저 확인해야 합니다.',
      },
    ],
  },
  'seongdong-gu': {
    updatedAt: '2027-01-02',
    localReference: {
      parkingNote:
        '2027-01-02 기준 성동구 자체 완화 조례 미확인. 성수·금호·옥수·행당동 근생빌라와 상가주택은 높은 시가표준액을 반영해 이행강제금 5년 누적액과 양성화 총비용을 비교해야 합니다.',
      supportNote:
        '성동구청 건축과에서 성수전략정비구역·재개발 추진지 해당 여부와 자체 조례 제정 계획을 확인하십시오.',
      defaultUnitPrice: 900000,
      defaultViolationId: 'use-change',
      defaultAreaSqm: 35,
    },
    relatedProjectSlugs: ['gallery-25', 'gallery-26'],
    relatedPostSlugs: [
      'redevelopment-violation-legalization-guide',
      'penalty-or-legalization',
      'shop-villa-legalization-parking',
      'violation-legalization-tax-ordinance',
    ],
    customFaq: [
      {
        question: '성동구 성수동·마장동 노후 상가주택 2~3층을 주택으로 개조했는데 양성화할 수 있습니까?',
        answer:
          '2023년 12월 31일 이전부터 실제 주거용으로 사용했고 건물 전체 연면적의 50% 이상이 주거용이라면 검토 대상입니다. 다만 상가 비율이 50%를 넘거나 준공업지역 내 비주거 근생 건물이라면 특별법이 아닌 일반 용도변경·추인 절차로 접근해야 합니다.',
      },
    ],
  },
  'gwangjin-gu': {
    updatedAt: '2027-01-02',
    localReference: {
      parkingNote:
        '2027-01-02 기준 광진구 자체 주차장 면제 조례 미확인. 화양·자양·구의·중곡동 대학가 원룸 다가구·근생빌라는 증가 가구 주차장 기준을 최우선으로 따져야 합니다.',
      supportNote:
        '광진구청 건축과에서 화양·자양 일대 지구단위계획 및 모아타운 추진 구역 해당 여부를 함께 확인하십시오.',
      defaultUnitPrice: 600000,
      defaultViolationId: 'major-repair',
      defaultAreaSqm: 30,
    },
    relatedProjectSlugs: ['gallery-1', 'gallery-43'],
    relatedPostSlugs: [
      'shop-villa-legalization-parking',
      'villa-common-area-legalization-consent',
      'floor-area-ratio-calculator',
      'penalty-or-legalization',
    ],
    customFaq: [
      {
        question: '광진구 화양·자양·중곡동 대학가 원룸 건물 방쪼개기도 특별법 대상에 해당합니까?',
        answer:
          '2023년 12월 31일 이전 공사 완료 및 건물 연면적 660㎡ 이하 다가구주택이라면 신고 검토가 가능합니다. 다만 세대·가구 수를 늘린 대수선은 부설주차장 추가 설치(또는 비용 납부)와 경계벽 방화·피난 기준 충족이 필수입니다.',
      },
    ],
  },
  'dongdaemun-gu': {
    updatedAt: '2027-01-02',
    localReference: {
      parkingNote:
        '2027-01-02 기준 동대문구 자체 완화 조례 미확인. 이문·휘경·회기·장안동 대학가 원룸과 다세대는 주차장 기준 및 재개발 구역 예외 여부를 확인하십시오.',
      supportNote:
        '동대문구청 건축과에서 이문·휘경·청량리 일대 재정비촉진구역 지장 여부와 시정명령 이력을 확인하십시오.',
      defaultUnitPrice: 600000,
      defaultViolationId: 'major-repair',
      defaultAreaSqm: 25,
    },
    relatedProjectSlugs: ['gallery-25', 'gallery-43'],
    relatedPostSlugs: [
      'redevelopment-violation-legalization-guide',
      'shop-villa-legalization-parking',
      'narrow-road-blind-land-building-permit',
      'violation-corrective-order-penalty-timeline',
    ],
    customFaq: [
      {
        question: '동대문구 회기·이문·휘경동 대학가 다가구주택 옥탑방 증축은 주차장을 늘려야 합니까?',
        answer:
          '단순 옥탑방·베란다 무단 증축은 특별조치법상 부설주차장 추가 설치 의무가 붙지 않습니다. 다만 옥탑방 면적을 더해 건물 전체 연면적이 660㎡를 넘지 않아야 하며, 방쪼개기나 근생 전환이 함께 있다면 주차장 기준을 별도로 검토해야 합니다.',
      },
    ],
  },
  'jungnang-gu': {
    updatedAt: '2027-01-02',
    localReference: {
      parkingNote:
        '2027-01-02 기준 중랑구 자체 완화 조례 미확인. 면목·상봉·중화·망우동 다세대·근생빌라는 주차장 설치비용과 전세사기피해자 면제 특례 해당 여부를 함께 점검하십시오.',
      supportNote:
        '중랑구청 건축과에서 모아타운(면목·중화 등) 구역 지정 현황과 최신 조례 제정 계획을 확인하십시오.',
      defaultUnitPrice: 600000,
      defaultViolationId: 'no-permit',
      defaultAreaSqm: 20,
    },
    relatedProjectSlugs: ['gallery-31', 'gallery-22'],
    relatedPostSlugs: [
      'villa-common-area-legalization-consent',
      'small-scale-redevelopment-old-newtown',
      'rooftop-balcony-legalization',
      'legalization-completion-date-proof',
    ],
    customFaq: [
      {
        question: '중랑구 면목동 모아타운 추진 구역 내 빌라도 특별법 양성화 신청이 가능합니까?',
        answer:
          '모아타운(소규모주택정비 관리지역)이나 재개발 추진 구역은 정비구역 지정 전이라면 신고가 가능하고, 지정 후라면 관할 구청이 사업에 지장이 없다고 인정하는 예외에 해당해야 합니다. 추진 단계에 따라 유불리가 다르므로 토지이용계획과 구청 협의를 선행하십시오.',
      },
    ],
  },
  'seongbuk-gu': {
    updatedAt: '2027-01-02',
    localReference: {
      parkingNote:
        '2027-01-02 기준 성북구 자체 주차장 면제 조례 미확인. 정릉·길음·장위·안암동 구릉지 노후 주택과 대학가 원룸은 맹지 소방 협의 및 주차장 기준 확인이 핵심입니다.',
      supportNote:
        '성북구청 건축과에서 현장 방문형 사전 컨설팅·안내 및 장위·정릉 일대 정비구역 예외 적용 여부를 확인할 수 있습니다.',
      defaultUnitPrice: 600000,
      defaultViolationId: 'no-permit',
      defaultAreaSqm: 20,
    },
    relatedProjectSlugs: ['gallery-60', 'gallery-31'],
    relatedPostSlugs: [
      'redevelopment-violation-legalization-guide',
      'slope-site-retaining-wall-soil-survey',
      'legalization-completion-date-proof',
      'legalization-examples',
    ],
    customFaq: [
      {
        question: '성북구 정릉·성북·돈암동 좁은 골목(맹지) 구옥도 특별법 양성화를 신청할 수 있습니까?',
        answer:
          '도로에 2m 이상 접하지 않은 맹지 주택이라도, 시행령 제7조에 따라 30m 이내에 너비 4m 이상 도로가 있거나 20m 이내에 소화전이 있는 등 관할 소방서 협의를 거쳐 소방 활동에 지장이 없다고 인정되면 양성화 대상이 될 수 있습니다.',
      },
    ],
  },
  'gangbuk-gu': {
    updatedAt: '2027-01-02',
    localReference: {
      parkingNote:
        '2027-01-02 기준 강북구 자체 완화 조례 미확인. 미아·수유·번동·우이동 노후 다세대·단독주택은 고도지구·정비구역 여부와 공용부분 동의율 확보가 중요합니다.',
      supportNote:
        '강북구청 건축과에서 북한산 고도지구·자연경관지구 규제 및 미아·수유 재개발 구역 지장 여부를 확인하십시오.',
      defaultUnitPrice: 400000,
      defaultViolationId: 'no-permit',
      defaultAreaSqm: 20,
    },
    relatedProjectSlugs: ['gallery-31', 'gallery-60'],
    relatedPostSlugs: [
      'redevelopment-violation-legalization-guide',
      'legalization-completion-date-proof',
      'slope-site-retaining-wall-soil-survey',
      'violation-building-removal-release',
    ],
    customFaq: [
      {
        question: '강북구 수유·우이동 북한산 인접 구옥의 마당 창고·보일러실 증축도 양성화 대상입니까?',
        answer:
          '2023년 12월 31일 이전 완공되고 본건 주택과 합산한 연면적이 단독 165㎡(다가구 660㎡) 이하이며 보전산지·공원시설 부지 등 제외구역에 걸리지 않으면 검토 대상입니다. 먼저 토지이음에서 보전산지·개발제한구역 저촉 여부를 확인하십시오.',
      },
    ],
  },
  'dobong-gu': {
    updatedAt: '2027-01-02',
    localReference: {
      parkingNote:
        '2027-01-02 기준 도봉구 자체 완화 조례 미확인. 쌍문·방학·창동·도봉동 저층 빌라·다가구는 발코니·옥탑 증축과 근생빌라 주차장 기준 확인이 필요합니다.',
      supportNote:
        '도봉구청 건축과에서 시정명령·이행강제금 이력과 도봉산 인접 개발제한구역·정비구역 해당 여부를 확인하십시오.',
      defaultUnitPrice: 400000,
      defaultViolationId: 'no-permit',
      defaultAreaSqm: 18,
    },
    relatedProjectSlugs: ['gallery-31', 'gallery-81'],
    relatedPostSlugs: [
      'rooftop-balcony-legalization',
      'villa-common-area-legalization-consent',
      'legalization-cost',
      'violation-corrective-order-penalty-timeline',
    ],
    customFaq: [
      {
        question: '도봉구 쌍문·방학동 다세대주택에서 1층 세대만 85㎡ 이하이고 4층은 초과이면 1층은 신청할 수 있습니까?',
        answer:
          '1층 세대의 위반이 1층 전유부분에 국한된다면 85㎡를 넘는 4층 세대만 제외되고, 전용면적(무단 증축 포함)이 85㎡ 이하인 1층 세대는 별도로 양성화를 신고할 수 있습니다.',
      },
    ],
  },
  'nowon-gu': {
    updatedAt: '2027-01-02',
    localReference: {
      parkingNote:
        '2027-01-02 기준 노원구 자체 완화 조례 미확인. 공릉·상계·중계·월계동 다가구·빌라는 대학가 원룸 방쪼개기 주차장 기준과 상계뉴타운 정비구역 예외 확인이 핵심입니다.',
      supportNote:
        '노원구청 건축과에서 상계·백사마을 등 정비구역 사업 지장 여부와 최신 조례 공포 현황을 확인하십시오.',
      defaultUnitPrice: 600000,
      defaultViolationId: 'no-permit',
      defaultAreaSqm: 20,
    },
    relatedProjectSlugs: ['gallery-31', 'gallery-81'],
    relatedPostSlugs: [
      'villa-common-area-legalization-consent',
      'redevelopment-violation-legalization-guide',
      'penalty-or-legalization',
      'legalization-examples',
    ],
    customFaq: [
      {
        question: '노원구 공릉·월계동 저층 다세대주택 옥상 증축은 몇 세대 동의를 받아야 합니까?',
        answer:
          '옥상은 공용부분이므로 집합건물법상 관리단집회 결의는 구분소유자 및 의결권 각 2/3 이상, 집회 없이 서면·전자 결의로 갈음할 때는 각 3/4 이상(권리변동 수반 시 4/5 이상) 동의가 필요합니다.',
      },
    ],
  },
  'eunpyeong-gu': {
    updatedAt: '2027-01-02',
    localReference: {
      parkingNote:
        '2027-01-02 기준 은평구 자체 완화 조례 미확인. 갈현·불광·대조·응암·역촌·신사동 빌라 밀집지는 근생빌라 주차장 설치비용과 전세사기피해자 면제 특례 확인이 잦습니다.',
      supportNote:
        '은평구청 건축과에서 갈현·대조·불광 등 재개발·모아타운 추진지 예외 여부와 최신 조례 현황을 확인하십시오.',
      defaultUnitPrice: 600000,
      defaultViolationId: 'use-change',
      defaultAreaSqm: 40,
    },
    relatedProjectSlugs: ['gallery-58', 'gallery-30'],
    relatedPostSlugs: [
      'villa-common-area-legalization-consent',
      'shop-villa-legalization-parking',
      'violation-building-buying-lease-checklist',
      'redevelopment-violation-legalization-guide',
    ],
    customFaq: [
      {
        question: '은평구 갈현·응암·신사동 빌라가 전세사기 피해주택이면 양성화 과태료가 면제됩니까?',
        answer:
          '특정건축물법 제7조와 제9조에 따라 전세사기피해자 결정문을 받은 피해자가 해당 피해주택을 취득한 경우에는 양성화 과태료와 부설주차장 추가 설치 의무가 모두 면제됩니다. 다만 2023년 12월 31일 이전 완공 및 전용 85㎡ 이하 등 기본 요건은 충족해야 합니다.',
      },
    ],
  },
  'seodaemun-gu': {
    updatedAt: '2027-01-02',
    officePhone: '02-330-1390',
    localReference: {
      parkingNote:
        '2027-01-02 기준 서대문구 자체 완화 조례 미확인. 연희·북가좌·남가좌·홍은·홍제·신촌동 경사지 구옥과 대학가 원룸은 주차장 기준과 정북일조 심의 대비가 중요합니다.',
      supportNote:
        '서대문구청 건축과 건축정책팀(02-330-1390)에서 특정건축물 양성화 접수 안내와 북아현·가재울 등 정비구역 적용 여부를 확인할 수 있습니다.',
      defaultUnitPrice: 600000,
      defaultViolationId: 'no-permit',
      defaultAreaSqm: 22,
    },
    relatedProjectSlugs: ['gallery-58', 'gallery-30'],
    relatedPostSlugs: [
      'redevelopment-violation-legalization-guide',
      'slope-site-retaining-wall-soil-survey',
      'legalization-completion-date-proof',
      'rooftop-balcony-legalization',
    ],
    customFaq: [
      {
        question: '서대문구 연희동·홍은동 경사지 단독·다가구주택 지하층 주거 개조도 양성화가 가능합니까?',
        answer:
          '2023년 12월 31일 이전부터 실제 주거용으로 사용했고 건물 전체 연면적 상한(단독 165㎡·다가구 660㎡)과 주거용 50% 이상 기준에 맞으면 검토 대상입니다. 다만 반지하·지하층은 침수·피난·채광 등 건축위원회 안전 심의 기준을 사전에 꼼꼼히 점검해야 합니다.',
      },
    ],
  },
  'mapo-gu': {
    updatedAt: '2027-01-02',
    localReference: {
      parkingNote:
        '2027-01-02 기준 마포구 자체 완화 조례 미확인. 연남·망원·합정·서교·성산·아현동 상가주택·근생빌라는 주거용 50% 비율 판정과 주차장 비용 비교가 핵심입니다.',
      supportNote:
        '마포구청 건축과에서 홍대·연남권 상가주택의 일반 추인허가 가능성과 특별법 양성화 대상 여부를 사전에 확인하십시오.',
      defaultUnitPrice: 900000,
      defaultViolationId: 'use-change',
      defaultAreaSqm: 35,
    },
    relatedProjectSlugs: ['gallery-53', 'gallery-54'],
    relatedPostSlugs: [
      'retroactive-building-permit',
      'shop-villa-legalization-parking',
      'violation-legalization-tax-ordinance',
      'penalty-or-legalization',
    ],
    customFaq: [
      {
        question: '마포구 연남·망원·합정동 상가주택에서 1층 카페를 뒤로 늘렸는데 특별법으로 양성화됩니까?',
        answer:
          '위반 부위가 1층 상가이더라도, 무단 증축 면적을 포함한 건물 전체 연면적의 50% 이상이 주거용이고 다가구 660㎡(단독 165㎡) 이하이면 특별법 신고 대상이 될 수 있습니다. 반대로 상가가 절반을 넘으면 현행 기준에 맞춘 일반 추인허가로 풀어야 합니다.',
      },
    ],
  },
  'yangcheon-gu': {
    updatedAt: '2027-01-02',
    localReference: {
      parkingNote:
        '2027-01-02 기준 양천구 자체 완화 조례 미확인. 신월·신정·목동 빌라 밀집지는 김포공항 고도제한 구역 여부와 다세대 공용부분 결의 요건을 먼저 확인해야 합니다.',
      supportNote:
        '양천구청 건축과에서 신월·신정동 모아타운·재개발 추진지 예외 여부와 최신 조례 공포 일정을 확인하십시오.',
      defaultUnitPrice: 600000,
      defaultViolationId: 'no-permit',
      defaultAreaSqm: 20,
    },
    relatedProjectSlugs: ['gallery-39', 'gallery-36'],
    relatedPostSlugs: [
      'villa-common-area-legalization-consent',
      'rooftop-balcony-legalization',
      'violation-building-buying-lease-checklist',
      'legalization-cost',
    ],
    customFaq: [
      {
        question: '양천구 신월동·신정동 빌라 최상층 베란다 확장이 정북일조 기준을 넘겼는데 양성화가 됩니까?',
        answer:
          '정북일조 높이 제한을 넘긴 베란다·옥탑방도 특별법 신고 대상 자체는 해당합니다. 다만 건축위원회 심의에서 북측 이웃집의 채광 침해 정도가 중대하다고 판단되면 보완·반려될 수 있으므로 건축사 현장조사서와 일조 검토 도면을 충실히 준비해야 합니다.',
      },
    ],
  },
  'gangseo-gu': {
    updatedAt: '2027-01-02',
    localReference: {
      parkingNote:
        '2027-01-02 기준 강서구 자체 완화 조례 미확인. 화곡·방화·등촌·공항동 다세대·근생빌라는 전세사기피해자 특례(과태료·주차장 면제) 해당 여부를 최우선으로 점검해야 합니다.',
      supportNote:
        '강서구청 건축과에서 화곡·방화동 모아타운·신속통합기획 구역 지장 여부와 전세사기피해자 면제 절차를 확인하십시오.',
      defaultUnitPrice: 600000,
      defaultViolationId: 'use-change',
      defaultAreaSqm: 45,
    },
    relatedProjectSlugs: ['gallery-39', 'gallery-36'],
    relatedPostSlugs: [
      'violation-building-buying-lease-checklist',
      'shop-villa-legalization-parking',
      'villa-common-area-legalization-consent',
      'legalization-completion-date-proof',
    ],
    customFaq: [
      {
        question: '강서구 화곡동 근생빌라를 매수·임차하려는데 양성화가 끝날 때까지 전세대출이 막힙니까?',
        answer:
          '건축물대장상 용도가 근린생활시설이거나 위반건축물 표기가 남아 있으면 양성화 접수만으로는 전세자금대출과 보증보험 가입이 거절되는 경우가 많습니다. 사용승인 완료 및 대장 정리 시점과 금융기관·HUG·HF 심사 기준을 계약 전 반드시 확인해야 합니다.',
      },
    ],
  },
  'guro-gu': {
    updatedAt: '2027-01-02',
    localReference: {
      parkingNote:
        '2027-01-02 기준 구로구 자체 완화 조례 미확인. 구로·가리봉·개봉·오류·고척동 다가구·다세대는 산단 배후 방쪼개기 주차장 기준과 일반 추인(일부 철거 후 추인) 비교가 중요합니다.',
      supportNote:
        '구로구청 건축과에서 가리봉·고척 등 정비구역 예외 여부와 현행 기준 적합 시 일반 추인 처리 기준을 확인하십시오.',
      defaultUnitPrice: 600000,
      defaultViolationId: 'major-repair',
      defaultAreaSqm: 25,
    },
    relatedProjectSlugs: ['gallery-36', 'gallery-33'],
    relatedPostSlugs: [
      'retroactive-building-permit',
      'shop-villa-legalization-parking',
      'violation-corrective-order-penalty-timeline',
      'penalty-or-legalization',
    ],
    customFaq: [
      {
        question: '구로구 개봉·고척·구로동 다가구주택이 기준 면적을 약간 넘으면 일부 철거 후 특별법 신청이 됩니까?',
        answer:
          '특별법은 2023년 12월 31일 당시 면적으로 판정하므로, 지금 일부를 철거해 660㎡ 이하로 줄여도 특별법 대상이 되지 않습니다. 대신 초과 부분을 정리해 현행 건축법 기준에 맞출 수 있다면 일반 추인허가·신고 경로를 검토해야 합니다.',
      },
    ],
  },
  'geumcheon-gu': {
    updatedAt: '2027-01-02',
    officePhone: '02-2627-1633',
    localReference: {
      parkingNote:
        '2027-01-02 기준 금천구 자체 완화 조례 미확인. 독산·시흥·가산동 다가구·다세대와 근생빌라는 가산디지털단지 배후 방쪼개기 주차장 확보와 영리 가중 여부를 먼저 점검해야 합니다.',
      supportNote:
        '금천구청 건축과(02-2627-1633)에서 특정건축물 양성화 접수 기준과 시흥·독산동 모아타운·재개발 구역 지장 여부를 확인할 수 있습니다.',
      defaultUnitPrice: 600000,
      defaultViolationId: 'major-repair',
      defaultAreaSqm: 25,
    },
    relatedProjectSlugs: ['gallery-36', 'gallery-33'],
    relatedPostSlugs: [
      'violation-corrective-order-penalty-timeline',
      'shop-villa-legalization-parking',
      'penalty-or-legalization',
      'legalization-cost',
    ],
    customFaq: [
      {
        question: '금천구 독산·가산동 원룸 다가구주택에 영리 목적 50% 가중이 붙으면 특별법 과태료도 올라갑니까?',
        answer:
          '특별법 과태료는 건축법상 산정된 이행강제금 5회분(현 소유자 기납부분 공제)을 기준으로 합니다. 영리·상습 가중 해당 여부와 2027년 2월 12일 이전 시정명령 여부에 따라 산정액이 크게 달라지므로 금천구청 건축과(02-2627-1633)에서 부과 산정 내역을 먼저 확인해야 합니다.',
      },
    ],
  },
  'yeongdeungpo-gu': {
    updatedAt: '2027-01-02',
    officePhone: '02-2670-3694',
    localReference: {
      parkingNote:
        '2027-01-02 기준 영등포구 자체 완화 조례 미확인. 신길·대림·도림·영등포·양평동 다세대·다가구는 준공업지역 주거비율 50% 확인과 근생빌라 주차장 검토가 핵심입니다.',
      supportNote:
        '영등포구청 건축과(02-2670-3694)에서 특정건축물 양성화 문의와 신길뉴타운·도림동 재개발 구역 예외 여부를 확인할 수 있습니다.',
      defaultUnitPrice: 600000,
      defaultViolationId: 'use-change',
      defaultAreaSqm: 35,
    },
    relatedProjectSlugs: ['gallery-59', 'gallery-33'],
    relatedPostSlugs: [
      'shop-villa-legalization-parking',
      'redevelopment-violation-legalization-guide',
      'violation-legalization-tax-ordinance',
      'legalization-examples',
    ],
    customFaq: [
      {
        question: '영등포구 양평동·문래동 준공업지역 안의 근생·주택 복합건물도 특별법 양성화가 됩니까?',
        answer:
          '준공업지역이라는 이유만으로 제외되지는 않으며, 2023년 12월 31일 당시 건물 전체 연면적의 50% 이상을 실제 주거용으로 쓰고 면적 상한에 맞으면 검토 대상입니다. 영등포구청 건축과(02-2670-3694)와 건축사를 통해 용도·주차장 기준을 확인하십시오.',
      },
    ],
  },
  'dongjak-gu': {
    updatedAt: '2027-01-02',
    localReference: {
      parkingNote:
        '2027-01-02 기준 동작구 자체 완화 조례 미확인. 사당·상도·노량진·흑석·신대방동 경사지 다가구·빌라는 정비구역 예외와 이웃 일조·경계 침범 검토가 중요합니다.',
      supportNote:
        '동작구청 건축과에서 노량진·흑석·상도 일대 재개발·모아타운 사업 지장 여부와 최신 조례 현황을 확인하십시오.',
      defaultUnitPrice: 600000,
      defaultViolationId: 'no-permit',
      defaultAreaSqm: 22,
    },
    relatedProjectSlugs: ['gallery-35', 'gallery-12'],
    relatedPostSlugs: [
      'redevelopment-violation-legalization-guide',
      'villa-common-area-legalization-consent',
      'slope-site-retaining-wall-soil-survey',
      'legalization-completion-date-proof',
    ],
    customFaq: [
      {
        question: '동작구 상도·사당동 경사지 다가구주택이 옆집 경계를 일부 넘겼는데 양성화가 가능합니까?',
        answer:
          '타인 대지를 침범한 상태에서는 자기 소유 또는 사용승낙 대지 요건을 충족하지 못해 양성화가 불가합니다. LX 경계복원측량으로 침범 면적을 먼저 확정한 뒤 이웃 토지 사용승낙·매입 또는 침범부 정리 방안을 선택해야 합니다.',
      },
    ],
  },
  'gwanak-gu': {
    updatedAt: '2027-01-02',
    localReference: {
      parkingNote:
        '2027-01-02 기준 관악구 자체 주차장 면제 조례 미확인. 신림·봉천·남현·낙성대동 대학가 원룸 다가구·근생빌라는 증가 가구 주차장 기준과 소방 보강비 산정이 핵심입니다.',
      supportNote:
        '관악구청은 관악건축사회와 협약을 맺고 특정건축물 양성화 전문상담센터를 운영해 주민의 절차·서류 검토를 지원하고 있습니다.',
      defaultUnitPrice: 600000,
      defaultViolationId: 'major-repair',
      defaultAreaSqm: 30,
    },
    relatedProjectSlugs: ['gallery-12', 'gallery-35'],
    relatedPostSlugs: [
      'shop-villa-legalization-parking',
      'penalty-or-legalization',
      'violation-corrective-order-penalty-timeline',
      'violation-building-buying-lease-checklist',
    ],
    customFaq: [
      {
        question: '관악구 신림·봉천동 다가구 원룸 건물에서 이행강제금을 이미 5회 완납했으면 무료로 양성화됩니까?',
        answer:
          '현 소유자가 이행강제금을 5회 이상 부과받아 모두 냈고 이후 추가 위반이 없다면 특별법 과태료는 0원입니다. 다만 건축사 현장조사·설계도서 작성 비용과, 방쪼개기·근생빌라에 해당하는 경우 주차장·소방 보강 비용은 별도로 발생합니다.',
      },
    ],
  },

  // =========================================================================
  // 2. 경기도 (31개 전 시·군)
  // =========================================================================
  'yangpyeong-gun': {
    updatedAt: '2027-01-02',
    localReference: {
      parkingNote:
        '양평군 특정건축물 정리에 관한 특별조치 조례(제3262호, 2026-12-30 공포) 시행으로 단독주택 연면적 상한이 330㎡ 이하로 확대되고, 특정건축물 양성화 시 부설주차장 설치 의무가 면제됩니다.',
      supportNote:
        '양평군청 허가과·건축과(특정건축물 지원센터 근거 마련)에서 조례 제3262호 적용 요건과 팔당 상수원·수변·보전산지·개발제한구역 해당 여부를 확인하십시오.',
      defaultUnitPrice: 400000,
      defaultViolationId: 'no-report',
      defaultAreaSqm: 25,
    },
    relatedProjectSlugs: ['gallery-84', 'yeoju-logistics-center-91'],
    relatedPostSlugs: [
      'retroactive-building-permit',
      'legalization-completion-date-proof',
      'farm-hut-rural-shelter',
      'balcony-attic-piloti-area-exclusion',
    ],
  },
  'hwaseong-si': {
    updatedAt: '2027-01-02',
    localReference: {
      parkingNote:
        '2027-01-02 기준 국가법령정보센터상 화성시 자체 조례 공포 미확인(입법 추진 동향 수시 확인 필요). 동탄·향남·봉담·남양 점포주택과 전원주택은 단독 165㎡ 기본 상한 및 지구단위계획을 함께 점검하십시오.',
      supportNote:
        '화성특례시청은 특별법 시행에 맞춰 특정건축물 지원센터를 운영 중입니다. 동탄·서부권 출장소 및 건축정책과에서 시정명령 이력과 조례 진행 현황을 확인하십시오.',
      defaultUnitPrice: 600000,
      defaultViolationId: 'no-permit',
      defaultAreaSqm: 25,
    },
    relatedProjectSlugs: ['gallery-90', 'gallery-87'],
    relatedPostSlugs: [
      'shop-house-parking-circulation-planning',
      'balcony-attic-piloti-area-exclusion',
      'legalization-examples',
      'retroactive-building-permit',
    ],
  },
  'goyang-si': {
    updatedAt: '2027-01-02',
    officePhone: '031-8075-3134',
    localReference: {
      parkingNote:
        '2027-01-02 기준 국가법령정보센터상 고양시 자체 완화 조례 미확인. 일산·덕양 점포겸용 주택과 원당·능곡 구도심 빌라는 구청별 주차장 기준과 지구단위계획을 사전 확인해야 합니다.',
      supportNote:
        '고양특례시청 건축정책과(031-8075-3134) 및 3개 구청(덕양·일산동·일산서구) 건축과에서 접수 기준과 개발제한구역·군사시설보호구역 저촉 여부를 안내받을 수 있습니다.',
      defaultUnitPrice: 600000,
      defaultViolationId: 'no-permit',
      defaultAreaSqm: 25,
    },
    relatedProjectSlugs: ['gallery-58', 'gallery-39'],
    relatedPostSlugs: [
      'shop-house-parking-circulation-planning',
      'balcony-attic-piloti-area-exclusion',
      'redevelopment-violation-legalization-guide',
      'penalty-or-legalization',
    ],
  },
  'suwon-si': {
    updatedAt: '2027-01-02',
    officePhone: '031-5191-3517',
    localReference: {
      parkingNote:
        '2027-01-02 기준 국가법령정보센터상 수원시 자체 완화 조례 미확인. 팔달·권선·장안·영통구 다가구 원룸 방쪼개기와 광교 점포주택은 구청별 주차장 기준 확인이 필요합니다.',
      supportNote:
        '수원특례시청 통합민원실 건축사 무료 상담실(사전예약 031-5191-3517)과 4개 구청 건축과에서 양성화 대상 여부 및 접수 서류를 안내합니다.',
      defaultUnitPrice: 600000,
      defaultViolationId: 'major-repair',
      defaultAreaSqm: 28,
    },
    relatedProjectSlugs: ['gallery-69', 'gallery-90'],
    relatedPostSlugs: [
      'shop-villa-legalization-parking',
      'penalty-or-legalization',
      'violation-corrective-order-penalty-timeline',
      'redevelopment-violation-legalization-guide',
    ],
    customFaq: [
      {
        question: '수원시에서 구청별로 양성화 접수 창구가 다릅니까?',
        answer:
          '네. 수원시는 건물 소재지에 따라 장안·권선·팔달·영통 4개 구청 건축과에서 세움터 신고 및 건축위원회 심의를 담당합니다. 착수 전 수원시청 건축사 무료 상담실(031-5191-3517)이나 건축사 사무소에서 사전 검토를 받을 수 있습니다.',
      },
    ],
  },
  'yongin-si': {
    updatedAt: '2027-01-02',
    localReference: {
      parkingNote:
        '용인특례시의회가 단독주택 330㎡ 확대 및 부설주차장 완화 조례안을 의결(2026-12-22)했으며, 실제 접수 시점에는 용인시청·3개 구청(처인·기흥·수지) 건축과에서 최종 공포·시행일을 확인하십시오.',
      supportNote:
        '용인특례시 3개 구청(처인·기흥·수지) 건축과에서 처인구 전원주택 보전산지 여부와 수지·기흥 점포주택 지구단위계획 기준을 확인하십시오.',
      defaultUnitPrice: 600000,
      defaultViolationId: 'no-report',
      defaultAreaSqm: 25,
    },
    relatedProjectSlugs: ['gallery-7', 'gallery-90'],
    relatedPostSlugs: [
      'retroactive-building-permit',
      'balcony-attic-piloti-area-exclusion',
      'legalization-completion-date-proof',
      'detached-house-remodeling-permit-guide',
    ],
    customFaq: [
      {
        question: '용인시 처인구 전원주택(연면적 240㎡) 썬룸 증축도 특별법 대상이 됩니까?',
        answer:
          '용인시의 단독주택 330㎡ 확대 조례가 최종 공포·시행되면 연면적 330㎡ 이하 단독주택까지 특별법 신고 대상에 포함됩니다. 착수 전 관할 구청 건축과에서 조례 공포일과 보전산지·접도구역 제외 여부, 그리고 건폐율 여유 시 일반 추인 유불리를 함께 확인하십시오.',
      },
    ],
  },
  'seongnam-si': {
    updatedAt: '2027-01-02',
    localReference: {
      parkingNote:
        '성남시 특정건축물 정리에 관한 특별조치 조례(제4463호, 2026-12-28 공포) 시행으로 단독주택 연면적 330㎡ 이하까지 확대되고, 근생빌라·방쪼개기 부설주차장 산정 주차대수가 1/2로 완화됩니다.',
      supportNote:
        '성남시 3개 구청(수정·중원·분당) 건축과에서 조례 제4463호 적용, 수정·중원구 정비구역 사업 지장 여부, 판교·분당 지구단위계획 기준을 확인하십시오.',
      defaultUnitPrice: 900000,
      defaultViolationId: 'use-change',
      defaultAreaSqm: 35,
    },
    relatedProjectSlugs: ['gallery-7', 'gallery-2'],
    relatedPostSlugs: [
      'redevelopment-violation-legalization-guide',
      'shop-villa-legalization-parking',
      'slope-site-retaining-wall-soil-survey',
      'violation-legalization-tax-ordinance',
    ],
    customFaq: [
      {
        question: '성남시 수정·중원구 근생빌라나 방쪼개기는 주차장 기준이 얼마나 완화됩니까?',
        answer:
          '2026년 12월 28일 공포된 성남시 특정건축물 정리에 관한 특별조치 조례(제4463호) 제4조에 따라, 세대·가구 수를 늘린 대수선이나 근린생활시설 주거 전환 건축물은 부설주차장 산정 주차대수의 1/2로 완화 적용됩니다.',
      },
      {
        question: '분당·판교 단독주택 연면적이 280㎡인데 성남시 조례로 양성화 신청이 가능합니까?',
        answer:
          '성남시 조례 제4463호 제3조로 단독주택 적용 범위가 연면적 330㎡ 이하까지 확대되어 2023년 12월 31일 이전 완공 및 제외구역 요건을 충족하면 특별법 신고 검토가 가능합니다. 다만 건폐율·용적률 여유가 있는 필지는 일반 추인허가와 비용을 비교해 보십시오.',
      },
    ],
  },
  'bucheon-si': {
    updatedAt: '2027-01-02',
    localReference: {
      parkingNote:
        '부천시 특정건축물 정리에 관한 특별조치 조례(제4385호, 2026-12-21 공포) 시행으로 단독주택 330㎡ 이하 확대 및 근생빌라·방쪼개기 부설주차장 설치비용 50% 감액이 적용됩니다.',
      supportNote:
        '부천시 3개 구청(원미·소사·오정) 환경건축과에서 조례 제4385호 주차장 설치비용 50% 감액 산정과 미니뉴타운·소규모정비 구역 해당 여부를 확인하십시오.',
      defaultUnitPrice: 600000,
      defaultViolationId: 'use-change',
      defaultAreaSqm: 40,
    },
    relatedProjectSlugs: ['gallery-36', 'gallery-39'],
    relatedPostSlugs: [
      'shop-villa-legalization-parking',
      'villa-common-area-legalization-consent',
      'violation-building-buying-lease-checklist',
      'legalization-cost',
    ],
    customFaq: [
      {
        question: '부천시 심곡동·원종동 근생빌라는 부천시 조례로 주차장 비용을 얼마나 줄일 수 있습니까?',
        answer:
          '2026년 12월 21일 공포된 부천시 특정건축물 정리에 관한 특별조치 조례(제4385호)에 따라, 근생빌라·방쪼개기 양성화 시 부설주차장 설치비용의 50% 감액이 적용됩니다. 전세사기피해자 피해주택 취득자는 법령상 과태료와 주차장 의무가 전액 면제됩니다.',
      },
    ],
  },
  'ansan-si': {
    updatedAt: '2027-01-02',
    localReference: {
      parkingNote:
        '2027-01-02 기준 국가법령정보센터상 안산시 자체 완화 조례 미확인. 본오·사동·원곡·와동 다가구 원룸과 대부도 전원주택은 구청별 주차장·그린벨트 기준 확인이 우선입니다.',
      supportNote:
        '안산시 상록구청·단원구청 건축과에서 시정명령 이력과 대부도·반월동 개발제한구역·보전산지 저촉 여부를 확인하십시오.',
      defaultUnitPrice: 600000,
      defaultViolationId: 'major-repair',
      defaultAreaSqm: 28,
    },
    relatedProjectSlugs: ['gallery-90', 'gallery-87'],
    relatedPostSlugs: [
      'shop-villa-legalization-parking',
      'penalty-or-legalization',
      'legalization-completion-date-proof',
      'violation-corrective-order-penalty-timeline',
    ],
    customFaq: [
      {
        question: '안산시 대부도 전원주택 마당 데크·창고 증축도 특별법 양성화를 신청할 수 있습니까?',
        answer:
          '2023년 12월 31일 이전 완공되고 연면적 상한(기본 165㎡, 조례 확대 시 최대 330㎡)을 충족하며 보전산지·접도구역 등 제외구역이 아니면 신청 가능합니다. 비도시지역 대부도 필지는 건폐율 여유가 남아 일반 추인허가가 더 저렴한지도 함께 비교해 보십시오.',
      },
    ],
  },
  'anyang-si': {
    updatedAt: '2027-01-02',
    officePhone: '031-8045-3561',
    localReference: {
      parkingNote:
        '2027-01-02 기준 국가법령정보센터상 안양시 자체 완화 조례 미확인. 만안구 구도심 빌라·다가구와 동안구 관양·인덕원 단독·점포주택은 구청별 주차장 기준을 사전 확인해야 합니다.',
      supportNote:
        '안양시 만안구청 건축과(031-8045-3561~3563)와 동안구청 건축과(031-8045-4302~4303)에서 양성화 대상 여부 및 정비구역 예외를 안내받을 수 있습니다.',
      defaultUnitPrice: 600000,
      defaultViolationId: 'no-permit',
      defaultAreaSqm: 22,
    },
    relatedProjectSlugs: ['gallery-2', 'gallery-75'],
    relatedPostSlugs: [
      'villa-common-area-legalization-consent',
      'redevelopment-violation-legalization-guide',
      'rooftop-balcony-legalization',
      'legalization-cost',
    ],
    customFaq: [
      {
        question: '안양시 만안구 박달·안양동 빌라와 동안구 관양동 주택은 어느 구청에 문의해야 합니까?',
        answer:
          '건물 소재지 관할 구청 건축과로 문의·접수합니다. 만안구 소재 건물은 만안구청 건축과(031-8045-3561), 동안구 소재 건물은 동안구청 건축과(031-8045-4302)에서 시정명령 이력과 심의 기준을 확인할 수 있습니다.',
      },
    ],
  },
  'namyangju-si': {
    updatedAt: '2027-01-02',
    localReference: {
      parkingNote:
        '2027-01-02 기준 국가법령정보센터상 남양주시 자체 조례 공포 미확인. 다산·별내 점포주택과 화도·조안·수동면 전원주택은 단독 165㎡ 기본 상한 및 개발제한구역 예외 확인이 우선입니다.',
      supportNote:
        '남양주시청 건축과·허가부서에서 조안·와부·별내면 일대 개발제한구역 및 상수원보호구역 저촉 여부를 필지별로 확인하십시오.',
      defaultUnitPrice: 600000,
      defaultViolationId: 'no-report',
      defaultAreaSqm: 25,
    },
    relatedProjectSlugs: ['gallery-24', 'gallery-84'],
    relatedPostSlugs: [
      'retroactive-building-permit',
      'legalization-completion-date-proof',
      'shop-house-parking-circulation-planning',
      'farm-hut-rural-shelter',
    ],
    customFaq: [
      {
        question: '남양주시 조안면·와부읍 개발제한구역 내 단독주택 창고 증축도 양성화할 수 있습니까?',
        answer:
          '개발제한구역은 특별법 제3조 제2항에 따라 원칙적으로 제외되지만, 개발제한구역으로 지정되기 이전에 건축·대수선된 부분에 한해 예외적으로 허용됩니다. 지정 이후 무단 증축분이라면 특별법 적용이 어렵습니다.',
      },
    ],
  },
  'pyeongtaek-si': {
    updatedAt: '2027-01-02',
    localReference: {
      parkingNote:
        '평택시 특정건축물 정리에 관한 특별조치 조례(제2690호, 2026-11-16 공포) 시행으로 단독주택 연면적 상한이 330㎡ 이하로 확대되었습니다. 부설주차장 별도 완화 조항은 없으므로 근생빌라·방쪼개기는 평택시 주차장 조례를 적용합니다.',
      supportNote:
        '평택시청 건축허가과 및 송탄·안중출장소 건축녹지과(조례 제2690호 지원센터 근거 마련)에서 관할 구역별 접수 및 군사시설보호구역 협의를 안내합니다.',
      defaultUnitPrice: 600000,
      defaultViolationId: 'no-report',
      defaultAreaSqm: 25,
    },
    relatedProjectSlugs: ['gallery-90', 'gallery-87'],
    relatedPostSlugs: [
      'shop-house-parking-circulation-planning',
      'shop-villa-legalization-parking',
      'retroactive-building-permit',
      'penalty-or-legalization',
    ],
    customFaq: [
      {
        question: '평택시 조례(제2690호)로 단독주택 330㎡ 확대와 함께 근생빌라 주차장도 면제됩니까?',
        answer:
          '2026년 11월 16일 공포된 평택시 특정건축물 정리에 관한 특별조치 조례(제2690호)는 단독주택 적용 기준을 연면적 330㎡ 이하로 확대하고 지원센터 설치 근거를 두었으나, 부설주차장 완화·면제 규정은 포함되어 있지 않아 근생빌라·방쪼개기는 현행 평택시 주차장 조례 기준이 적용됩니다.',
      },
    ],
  },
  'siheung-si': {
    updatedAt: '2027-01-02',
    localReference: {
      parkingNote:
        '2027-01-02 기준 국가법령정보센터상 시흥시 자체 완화 조례 미확인. 정왕동 다가구 원룸 방쪼개기는 지구단위계획 가구 수 제한과 주차장 설치비용을 먼저 확인해야 합니다.',
      supportNote:
        '시흥시청 건축과에서 과림·매화·안현동 등 개발제한구역 지정 전후 건축 시점과 정왕동 다가구 심의 기준을 확인하십시오.',
      defaultUnitPrice: 600000,
      defaultViolationId: 'major-repair',
      defaultAreaSqm: 30,
    },
    relatedProjectSlugs: ['gallery-36', 'gallery-90'],
    relatedPostSlugs: [
      'shop-villa-legalization-parking',
      'penalty-or-legalization',
      'legalization-examples',
      'violation-corrective-order-penalty-timeline',
    ],
    customFaq: [
      {
        question: '시흥시 정왕동 원룸 다가구주택은 주차장 확보가 안 될 때 비용 납부로 대체할 수 있습니까?',
        answer:
          '특별법 제7조에 따라 현장 설치가 곤란한 경우 관할 지자체의 설치비용 납부 절차를 통해 갈음할 수 있는지 확인해야 합니다. 시흥시청 건축과에서 부족 주차 대수와 대당 산정 단가를 먼저 확인한 뒤 원상복구 비용과 비교하십시오.',
      },
    ],
  },
  'paju-si': {
    updatedAt: '2027-01-02',
    localReference: {
      parkingNote:
        '파주시 특정건축물 정리에 관한 특별조치 조례(제2467호, 2026-12-28 공포) 시행으로 단독주택 연면적 330㎡ 이하 확대 및 근생빌라·방쪼개기 부설주차장 설치기준 최대 1/2 완화(비용 납부 갈음 가능)가 적용됩니다.',
      supportNote:
        '파주시청 건축디자인과·허가총괄과에서 조례 제2467호 적용 요건과 군사시설보호구역(통제·제한보호구역) 협의 여부를 확인하십시오.',
      defaultUnitPrice: 600000,
      defaultViolationId: 'use-change',
      defaultAreaSqm: 30,
    },
    relatedProjectSlugs: ['gallery-32', 'gallery-85'],
    relatedPostSlugs: [
      'shop-villa-legalization-parking',
      'balcony-attic-piloti-area-exclusion',
      'legalization-completion-date-proof',
      'retroactive-building-permit',
    ],
    customFaq: [
      {
        question: '파주시 야당동·금촌동 근생빌라나 타운하우스는 파주시 조례(제2467호)로 어떤 혜택을 받습니까?',
        answer:
          '2026년 12월 28일 공포된 파주시 특정건축물 정리에 관한 특별조치 조례(제2467호)에 따라 단독주택은 연면적 330㎡ 이하까지 확대되고, 근생빌라·방쪼개기 부설주차장 설치기준은 법정 대수의 최대 1/2까지 완화되며 완화된 부족분은 설치비용 납부로 갈음할 수 있습니다.',
      },
    ],
  },
  'uijeongbu-si': {
    updatedAt: '2027-01-02',
    localReference: {
      parkingNote:
        '2027-01-02 기준 국가법령정보센터상 의정부시 자체 완화 조례 미확인. 가능·의정부·호원·신곡동 구도심 빌라와 다가구는 주차장 기준 및 정비구역 예외를 사전 점검해야 합니다.',
      supportNote:
        '의정부시청 건축과에서 가능·장암·자일동 일대 개발제한구역 및 군사시설보호구역 지정 전후 건축 시점을 확인하십시오.',
      defaultUnitPrice: 600000,
      defaultViolationId: 'no-permit',
      defaultAreaSqm: 20,
    },
    relatedProjectSlugs: ['gallery-81', 'gallery-85'],
    relatedPostSlugs: [
      'villa-common-area-legalization-consent',
      'redevelopment-violation-legalization-guide',
      'rooftop-balcony-legalization',
      'legalization-cost',
    ],
    customFaq: [
      {
        question: '의정부시 가능동·신곡동 다세대주택 옥탑방 증축 시 이웃 일조권 동의서가 꼭 필요합니까?',
        answer:
          '법령상 이웃 동의서가 절대 요건은 아니지만, 건축위원회가 북측 이웃집 채광 피해를 중점 심의하므로 일조 영향 검토 도면과 가능하면 인접 소유자 확인서를 함께 준비할 때 보완·반려 위험을 크게 줄일 수 있습니다.',
      },
    ],
  },
  'gimpo-si': {
    updatedAt: '2027-01-02',
    localReference: {
      parkingNote:
        '2027-01-02 기준 국가법령정보센터상 김포시 자체 완화 조례 미확인. 한강신도시 점포주택과 통진·양촌·대곶면 전원·단독주택은 군사시설보호구역 및 주거비율 50% 확인이 핵심입니다.',
      supportNote:
        '김포시청 건축과에서 한강신도시 지구단위계획 및 북부권(통진·하성·월곶면) 군사시설보호구역 협의 여부를 확인하십시오.',
      defaultUnitPrice: 600000,
      defaultViolationId: 'no-report',
      defaultAreaSqm: 25,
    },
    relatedProjectSlugs: ['gallery-39', 'gallery-32'],
    relatedPostSlugs: [
      'shop-house-parking-circulation-planning',
      'balcony-attic-piloti-area-exclusion',
      'retroactive-building-permit',
      'legalization-examples',
    ],
    customFaq: [
      {
        question: '김포시 한강신도시(장기·운양·구래동) 점포주택 다락을 주거로 개조했는데 양성화가 됩니까?',
        answer:
          '2023년 12월 31일 이전 완공되고 1층 상가를 포함한 건물 전체 연면적의 50% 이상이 주거용이며 다가구 660㎡(단독 165㎡) 이하이면 검토 대상입니다. 다만 택지개발지구 지구단위계획상 가구 수·층수 기준을 함께 확인해야 합니다.',
      },
    ],
  },
  'gwangju-si-gyeonggi': {
    updatedAt: '2027-01-02',
    localReference: {
      parkingNote:
        '2027-01-02 기준 국가법령정보센터상 경기 광주시 자체 완화 조례 미확인. 오포·능평·신현동 신축 빌라 밀집지는 근생빌라 주차장과 공용부분 동의율, 퇴촌·남종면은 상수원·보전산지 확인이 필수입니다.',
      supportNote:
        '경기 광주시청 건축과·허가부서에서 팔당 상수원보호구역·수변구역 및 오포권 빌라 주차장 기준을 확인하십시오.',
      defaultUnitPrice: 600000,
      defaultViolationId: 'no-permit',
      defaultAreaSqm: 22,
    },
    relatedProjectSlugs: ['gallery-84', 'gallery-7'],
    relatedPostSlugs: [
      'villa-common-area-legalization-consent',
      'retroactive-building-permit',
      'farm-hut-rural-shelter',
      'legalization-completion-date-proof',
    ],
    customFaq: [
      {
        question: '경기 광주시 오포·능평·신현동 타운하우스나 빌라 테라스 지붕 증축도 양성화 대상입니까?',
        answer:
          '2023년 12월 31일 이전 완공되고 다세대는 세대 전용 85㎡ 이하, 단독은 165㎡ 이하(조례 확대 시 330㎡)이며 보전산지·접도구역에 걸리지 않으면 검토 대상입니다. 다세대 공용 테라스·옥상 변경이라면 관리단 결의서를 함께 준비해야 합니다.',
      },
    ],
  },
  'hanam-si': {
    updatedAt: '2027-01-02',
    officePhone: '031-790-5203',
    localReference: {
      parkingNote:
        '2027-01-02 기준 국가법령정보센터상 하남시 자체 완화 조례 미확인. 미사·위례·감일 점포주택은 주거용 50% 비율과 지구단위계획, 외곽 단독주택은 개발제한구역 지정 전후 건축 여부 확인이 핵심입니다.',
      supportNote:
        '하남시청 건축과(031-790-5203)에서 특정건축물 양성화 접수 기준과 개발제한구역 지정 이전 건축 예외 해당 여부를 확인할 수 있습니다.',
      defaultUnitPrice: 600000,
      defaultViolationId: 'no-permit',
      defaultAreaSqm: 25,
    },
    relatedProjectSlugs: ['gallery-38', 'gallery-89'],
    relatedPostSlugs: [
      'shop-house-parking-circulation-planning',
      'balcony-attic-piloti-area-exclusion',
      'violation-legalization-tax-ordinance',
      'penalty-or-legalization',
    ],
    customFaq: [
      {
        question: '하남시 개발제한구역(춘궁·감이·초이동 등) 안의 단독주택 무단 증축도 양성화가 가능합니까?',
        answer:
          '개발제한구역은 원칙적으로 제외 대상이며, 구역 지정 이전에 건축·대수선된 경우에 한해 예외가 인정됩니다. 하남시청 건축과(031-790-5203)와 토지이음에서 지정일과 시계열 항공사진을 먼저 대조해 보십시오.',
      },
    ],
  },
  'gwangmyeong-si': {
    updatedAt: '2027-01-02',
    officeNoticeUrl: 'https://news.gm.go.kr/bbs/view.html?idxno=9209&sc_category=',
    localReference: {
      parkingNote:
        '2027-01-02 기준 국가법령정보센터상 광명시 자체 주차장 면제 조례 미확인. 광명·철산동 빌라와 소하동 점포주택은 광명뉴타운 정비구역 예외 및 학온동 개발제한구역 확인이 우선입니다.',
      supportNote:
        '광명시는 지역 건축사회와 연계해 현장 실측 무료 지원 및 설계비 20~30% 할인 지원 제도를 운영 중입니다(2026-12-17 광명시 공식 보도자료 기준).',
      defaultUnitPrice: 600000,
      defaultViolationId: 'no-permit',
      defaultAreaSqm: 20,
    },
    relatedProjectSlugs: ['gallery-36', 'gallery-2'],
    relatedPostSlugs: [
      'legalization-cost',
      'redevelopment-violation-legalization-guide',
      'villa-common-area-legalization-consent',
      'legalization-completion-date-proof',
    ],
    customFaq: [
      {
        question: '광명시에서 양성화 설계비 할인이나 무료 현장 실측 지원을 받을 수 있습니까?',
        answer:
          '광명시는 2026년 12월 17일 보도자료를 통해 지역 건축사회와 협력해 현장 실측 무료 및 설계비 20~30% 할인 지원 계획을 안내했습니다. 지원 대상과 신청 절차는 광명시청 건축과에 사전 확인하시기 바랍니다.',
      },
    ],
  },
  'gunpo-si': {
    updatedAt: '2027-01-02',
    localReference: {
      parkingNote:
        '2027-01-02 기준 국가법령정보센터상 군포시 자체 완화 조례 미확인. 금정·당동 구도심 빌라·근생빌라는 주차장 설치비용과 재개발 추진 구역 예외 여부를 함께 검토해야 합니다.',
      supportNote:
        '군포시청 건축과에서 금정·산본 일대 정비구역 지장 여부와 대야미·속달동 개발제한구역 저촉 여부를 확인하십시오.',
      defaultUnitPrice: 600000,
      defaultViolationId: 'use-change',
      defaultAreaSqm: 30,
    },
    relatedProjectSlugs: ['gallery-2', 'gallery-69'],
    relatedPostSlugs: [
      'shop-villa-legalization-parking',
      'villa-common-area-legalization-consent',
      'redevelopment-violation-legalization-guide',
      'penalty-or-legalization',
    ],
    customFaq: [
      {
        question: '군포시 금정·당동 다세대주택 근생빌라를 양성화하면 1가구 2주택이 됩니까?',
        answer:
          '네. 근린생활시설을 양성화해 정식 주택으로 사용승인을 받으면 건축물대장상 주택 수에 포함됩니다. 이미 다른 주택을 보유하고 있다면 양도세 비과세·종부세 영향을 세무사와 사전에 계산해 보아야 합니다.',
      },
    ],
  },
  'osan-si': {
    updatedAt: '2027-01-02',
    localReference: {
      parkingNote:
        '2027-01-02 기준 국가법령정보센터상 오산시 자체 완화 조례 미확인. 궐동·원동 대학가 다가구 방쪼개기와 세교신도시 점포주택은 주차장 확보 기준과 주거비율 50% 판정이 핵심입니다.',
      supportNote:
        '오산시청 건축과에서 세교지구 지구단위계획 가구 수 기준과 시정명령·이행강제금 부과 이력을 확인하십시오.',
      defaultUnitPrice: 600000,
      defaultViolationId: 'major-repair',
      defaultAreaSqm: 25,
    },
    relatedProjectSlugs: ['gallery-90', 'gallery-69'],
    relatedPostSlugs: [
      'shop-house-parking-circulation-planning',
      'shop-villa-legalization-parking',
      'penalty-or-legalization',
      'legalization-examples',
    ],
    customFaq: [
      {
        question: '오산시 세교지구 이주자택지 상가주택의 1층 상가가 넓어도 양성화가 됩니까?',
        answer:
          '1층 상가 면적이 2~4층 주택(무단 증축·다락 확장 포함) 면적보다 넓어 주거용 비율이 전체 연면적의 50% 미만이면 특별법 대상에서 제외됩니다. 먼저 층별 실측 면적 비율부터 확인하십시오.',
      },
    ],
  },
  'icheon-si': {
    updatedAt: '2027-01-02',
    localReference: {
      parkingNote:
        '이천시 특정건축물 정리에 관한 조례(제2422호, 2026-11-06 공포) 시행으로 단독주택 연면적 330㎡ 이하 확대 및 부설주차장 설치비용 최대 50% 감액이 적용됩니다.',
      supportNote:
        '이천시청 건축과·허가과에서 조례 제2422호 부설주차장 설치비용 감액 산정과 신둔·백사·마장면 보전산지·농업진흥구역 저촉 여부를 확인하십시오.',
      defaultUnitPrice: 400000,
      defaultViolationId: 'no-report',
      defaultAreaSqm: 25,
    },
    relatedProjectSlugs: ['yeoju-logistics-center-91', 'gallery-74'],
    relatedPostSlugs: [
      'retroactive-building-permit',
      'shop-villa-legalization-parking',
      'farm-hut-rural-shelter',
      'legalization-completion-date-proof',
    ],
    customFaq: [
      {
        question: '이천시 조례(제2422호)로 단독주택 330㎡와 부발읍 근생빌라 주차장 감면이 모두 적용됩니까?',
        answer:
          '네. 2026년 11월 6일 공포된 이천시 특정건축물 정리에 관한 조례(제2422호)에 따라 단독주택은 연면적 330㎡ 이하까지 확대되고, 부설주차장 설치비용은 최대 50%까지 감액할 수 있는 근거가 마련되어 있습니다.',
      },
    ],
  },
  'yeoju-si': {
    updatedAt: '2027-01-02',
    localReference: {
      parkingNote:
        '2027-01-02 기준 국가법령정보센터상 여주시 자체 완화 조례 미확인. 강천·금사·대신면 등 전원주택은 단독 165㎡ 기본 상한과 건폐율 여유 필지의 일반 추인허가 비교가 핵심입니다.',
      supportNote:
        '여주시청 건축과·허가과에서 남한강 수변구역·보전산지·접도구역 제외 여부와 최신 조례 공포 현황을 확인하십시오.',
      defaultUnitPrice: 400000,
      defaultViolationId: 'no-report',
      defaultAreaSqm: 25,
    },
    relatedProjectSlugs: ['yeoju-logistics-center-91', 'gallery-74'],
    relatedPostSlugs: [
      'retroactive-building-permit',
      'farm-hut-rural-shelter',
      'legalization-completion-date-proof',
      'detached-house-remodeling-permit-guide',
    ],
    customFaq: [
      {
        question: '여주시 강천면·금사면 계획관리지역 단독주택 20㎡ 창고 증축은 특별법과 일반 추인 중 무엇이 유리합니까?',
        answer:
          '계획관리지역 단독주택은 건폐율(40%) 여유가 남아 있는 경우가 많아, 과태료 5회분이 부과되는 특별법보다 보통 이행강제금 1회분으로 정리하는 일반 추인(증축 신고)이 총비용 면에서 훨씬 저렴한 사례가 많습니다.',
      },
    ],
  },
  'yangju-si': {
    updatedAt: '2027-01-02',
    localReference: {
      parkingNote:
        '2027-01-02 기준 국가법령정보센터상 양주시 자체 완화 조례 미확인. 옥정·회천 점포주택과 장흥·백석·광적면 전원주택은 군사시설보호구역·개발제한구역 확인이 선행되어야 합니다.',
      supportNote:
        '양주시청 건축과·허가부서에서 옥정신도시 지구단위계획과 장흥·백석면 개발제한구역·보전산지 저촉 여부를 확인하십시오.',
      defaultUnitPrice: 400000,
      defaultViolationId: 'no-report',
      defaultAreaSqm: 25,
    },
    relatedProjectSlugs: ['gallery-85', 'gallery-81'],
    relatedPostSlugs: [
      'retroactive-building-permit',
      'balcony-attic-piloti-area-exclusion',
      'legalization-completion-date-proof',
      'legalization-cost',
    ],
    customFaq: [
      {
        question: '양주시 장흥면·백석읍 계곡 인접 단독주택의 데크 지붕 증축도 양성화가 가능합니까?',
        answer:
          '2023년 12월 31일 이전 완공되고 연면적 165㎡ 이하(조례 확대 시 최대 330㎡)이며 개발제한구역·보전산지·하천구역 등 제외구역에 저촉되지 않아야 합니다. 토지이음에서 제외구역과 하천 점용 여부를 먼저 확인하십시오.',
      },
    ],
  },
  'gapyeong-gun': {
    updatedAt: '2027-01-02',
    localReference: {
      parkingNote:
        '가평군은 특정건축물 조례안 입법 절차를 추진 중이므로(2027-01-02 기준 law.go.kr 최종 공포 확인 필요), 청평·설악·상면·조종면 165~330㎡ 단독·전원주택은 군청 공포일을 확인한 뒤 접수하십시오.',
      supportNote:
        '가평군청 허가민원과·건축과에서 조례 공포 현황과 상수원·수변·보전산지 제외구역 및 일반 추인(1회 부과) 가능성을 함께 확인하십시오.',
      defaultUnitPrice: 400000,
      defaultViolationId: 'no-report',
      defaultAreaSqm: 25,
    },
    relatedProjectSlugs: ['gallery-84', 'gallery-86'],
    relatedPostSlugs: [
      'retroactive-building-permit',
      'farm-hut-rural-shelter',
      'legalization-completion-date-proof',
      'violation-building-removal-release',
    ],
    customFaq: [
      {
        question: '가평군 청평·설악면 펜션이나 숙박시설로 쓰는 건물도 특별법 양성화가 됩니까?',
        answer:
          '아니요. 특별법은 건물 연면적의 50% 이상을 실제 주거용(주택)으로 사용하는 건축물만 대상입니다. 펜션·숙박시설·카페 등 비주거 건물은 특별법에서 제외되므로 현행 기준에 맞춘 일반 추인허가나 원상복구로 검토해야 합니다.',
      },
    ],
  },
  'pocheon-si': {
    updatedAt: '2027-01-02',
    officePhone: '031-538-2410',
    localReference: {
      parkingNote:
        '2027-01-02 기준 국가법령정보센터상 포천시 자체 완화 조례 미확인. 소흘읍·신읍동 다가구·빌라와 내촌·가산·일동면 전원·단독주택은 군사시설보호구역 및 보전산지 확인이 우선입니다.',
      supportNote:
        '포천시청 허가2과 건축허가2팀(031-538-2410)에서 특정건축물 양성화 접수 기준과 군사시설보호구역 협의 여부를 안내받을 수 있습니다.',
      defaultUnitPrice: 400000,
      defaultViolationId: 'no-report',
      defaultAreaSqm: 25,
    },
    relatedProjectSlugs: ['gallery-85', 'gallery-81'],
    relatedPostSlugs: [
      'retroactive-building-permit',
      'farm-hut-rural-shelter',
      'legalization-completion-date-proof',
      'legalization-examples',
    ],
    customFaq: [
      {
        question: '포천시 군사시설 보호구역 안에 있는 오래된 농촌 단독주택도 양성화 신고가 가능합니까?',
        answer:
          '군사시설 보호구역은 원칙적으로 제외 대상이지만, 구역으로 지정되기 이전에 건축·대수선된 건축물이거나 관계 행정기관 협의를 거치는 예외 사유에 해당하면 검토할 수 있습니다. 포천시청 허가2과(031-538-2410)와 토지이음에서 구역 지정일을 먼저 확인하십시오.',
      },
    ],
  },
  'guri-si': {
    updatedAt: '2027-01-02',
    localReference: {
      parkingNote:
        '2027-01-02 기준 국가법령정보센터상 구리시 자체 완화 조례 미확인. 수택·교문·인창동 빌라·다가구와 갈매지구 점포주택은 부설주차장 기준과 개발제한구역 저촉 여부를 먼저 점검해야 합니다.',
      supportNote:
        '구리시청 건축과에서 수택동 재개발 정비구역 사업 지장 여부와 토평·아천·사노동 일대 개발제한구역 예외를 확인하십시오.',
      defaultUnitPrice: 600000,
      defaultViolationId: 'no-permit',
      defaultAreaSqm: 20,
    },
    relatedProjectSlugs: ['gallery-24', 'gallery-38'],
    relatedPostSlugs: [
      'villa-common-area-legalization-consent',
      'redevelopment-violation-legalization-guide',
      'shop-villa-legalization-parking',
      'penalty-or-legalization',
    ],
  },
  'uiwang-si': {
    updatedAt: '2027-01-02',
    localReference: {
      parkingNote:
        '2027-01-02 기준 국가법령정보센터상 의왕시 자체 완화 조례 미확인. 시 면적의 상당 부분이 개발제한구역이므로 청계·포일·백운·월암동 필지는 그린벨트 지정 전 건축 여부 확인이 최우선입니다.',
      supportNote:
        '의왕시청 건축과에서 오전·내손·부곡동 정비구역 예외 여부와 개발제한구역 지정 전후 항공사진 판독 기준을 확인하십시오.',
      defaultUnitPrice: 600000,
      defaultViolationId: 'no-permit',
      defaultAreaSqm: 22,
    },
    relatedProjectSlugs: ['gallery-2', 'gallery-69'],
    relatedPostSlugs: [
      'redevelopment-violation-legalization-guide',
      'legalization-completion-date-proof',
      'balcony-attic-piloti-area-exclusion',
      'retroactive-building-permit',
    ],
  },
  'anseong-si': {
    updatedAt: '2027-01-02',
    localReference: {
      parkingNote:
        '2027-01-02 기준 국가법령정보센터상 안성시 자체 완화 조례 미확인. 공도읍·대덕면 원룸 다가구는 주차장 확보 기준을, 양성·원곡·일죽면 전원·단독주택은 165㎡ 상한과 일반 추인 비교를 우선 검토하십시오.',
      supportNote:
        '안성시청 건축과에서 비도시지역 보전산지·농업진흥구역·접도구역 제외 여부와 단독 330㎡ 조례 제정 동향을 확인하십시오.',
      defaultUnitPrice: 400000,
      defaultViolationId: 'no-report',
      defaultAreaSqm: 25,
    },
    relatedProjectSlugs: ['yeoju-logistics-center-91', 'gallery-90'],
    relatedPostSlugs: [
      'retroactive-building-permit',
      'farm-hut-rural-shelter',
      'legalization-completion-date-proof',
      'legalization-cost',
    ],
  },
  'gwacheon-si': {
    updatedAt: '2027-01-02',
    localReference: {
      parkingNote:
        '2027-01-02 기준 국가법령정보센터상 과천시 자체 완화 조례 미확인. 문원동·중앙·별양동은 높은 시가표준액 때문에 이행강제금 부담이 크고, 주암·과천·막계동은 개발제한구역 지정 전후 건축 여부 확인이 필수입니다.',
      supportNote:
        '과천시청 건축과에서 문원동 단독·다가구 165㎡/660㎡ 기준 및 과천지식정보타운·공공주택지구 인접 제외구역을 확인하십시오.',
      defaultUnitPrice: 900000,
      defaultViolationId: 'no-permit',
      defaultAreaSqm: 25,
    },
    relatedProjectSlugs: ['gallery-2', 'gallery-75'],
    relatedPostSlugs: [
      'gangnam-violation-cost-comparison',
      'violation-legalization-tax-ordinance',
      'retroactive-building-permit',
      'penalty-or-legalization',
    ],
  },
  'dongducheon-si': {
    updatedAt: '2027-01-02',
    localReference: {
      parkingNote:
        '2027-01-02 기준 국가법령정보센터상 동두천시 자체 완화 조례 미확인. 생연·중앙·보산동 구옥은 2023년 말 이전 완공 입증과 경계 침범 확인을, 소요·상패동 외곽은 군사시설보호구역·보전산지 확인을 우선해야 합니다.',
      supportNote:
        '동두천시청 건축과에서 구도심 정비사업 지장 여부와 군사시설보호구역 협의 절차를 확인하십시오.',
      defaultUnitPrice: 400000,
      defaultViolationId: 'no-permit',
      defaultAreaSqm: 20,
    },
    relatedProjectSlugs: ['gallery-85', 'gallery-81'],
    relatedPostSlugs: [
      'legalization-completion-date-proof',
      'narrow-road-blind-land-building-permit',
      'redevelopment-violation-legalization-guide',
      'violation-building-removal-release',
    ],
  },
  'yeoncheon-gun': {
    updatedAt: '2027-01-02',
    officePhone: '031-839-2402',
    localReference: {
      parkingNote:
        '2027-01-02 기준 국가법령정보센터상 연천군 자체 완화 조례 미확인. 접경지역 특성상 군사시설보호구역·보전산지·농업진흥구역 제외 예외 확인과 건폐율 여유 필지의 일반 추인 비교가 핵심입니다.',
      supportNote:
        '연천군청 건축과 공동주택팀(031-839-2402)에서 특정건축물 양성화 접수 기준과 군사시설보호구역 협의 요건을 안내받을 수 있습니다.',
      defaultUnitPrice: 400000,
      defaultViolationId: 'no-report',
      defaultAreaSqm: 25,
    },
    relatedProjectSlugs: ['gallery-85', 'gallery-32'],
    relatedPostSlugs: [
      'retroactive-building-permit',
      'farm-hut-rural-shelter',
      'legalization-completion-date-proof',
      'legalization-examples',
    ],
  },

  // =========================================================================
  // 3. 인천광역시 (10개 전 군·구)
  // =========================================================================
  'bupyeong-gu': {
    updatedAt: '2027-01-02',
    localReference: {
      parkingNote:
        '2027-01-02 기준 국가법령정보센터상 부평구 자체 완화 조례 미확인. 부평·부개·십정·산곡·청천동 빌라 밀집지는 근생빌라 주차장 기준과 집합건물 공용부분 동의율 확보가 핵심입니다.',
      supportNote:
        '인천시는 10개 군·구청 건축과와 협력해 특정건축물 양성화 시민 맞춤형 상담센터(2026-12-14~2027-03-05, 첫째·셋째 주 순환 운영)를 운영 중입니다. 관할 부평구청 건축과에 사전 예약 후 방문하십시오.',
      defaultUnitPrice: 600000,
      defaultViolationId: 'use-change',
      defaultAreaSqm: 38,
    },
    relatedProjectSlugs: ['gallery-36', 'gallery-39'],
    relatedPostSlugs: [
      'villa-common-area-legalization-consent',
      'shop-villa-legalization-parking',
      'violation-building-buying-lease-checklist',
      'redevelopment-violation-legalization-guide',
    ],
    customFaq: [
      {
        question: '인천 부평구 시민 맞춤형 양성화 상담센터는 어떻게 이용합니까?',
        answer:
          '인천광역시가 10개 군·구와 합동 운영하는 시민 맞춤형 상담센터(2026년 12월 14일~2027년 3월 5일 시범운영, 매월 첫째·셋째 주 오후 1~5시)는 관할 부평구청 건축과에 사전 전화 예약 후 건축물대장·시정명령서·현장 사진을 지참해 방문하시면 됩니다.',
      },
    ],
  },
  'namdong-gu': {
    updatedAt: '2027-01-02',
    officePhone: '032-453-2770',
    localReference: {
      parkingNote:
        '2027-01-02 기준 국가법령정보센터상 남동구 자체 완화 조례 미확인. 구월·간석·만수·논현동 빌라·근생빌라는 주차장 설치비용과 전세사기피해자 특례 해당 여부를 함께 검토해야 합니다.',
      supportNote:
        '남동구청 건축허가과(032-453-2770)에서 인천시 시민 맞춤형 상담센터 예약 및 수산·남촌·운연동 개발제한구역 저촉 여부를 확인할 수 있습니다.',
      defaultUnitPrice: 600000,
      defaultViolationId: 'no-permit',
      defaultAreaSqm: 22,
    },
    relatedProjectSlugs: ['gallery-36', 'gallery-90'],
    relatedPostSlugs: [
      'villa-common-area-legalization-consent',
      'shop-villa-legalization-parking',
      'penalty-or-legalization',
      'legalization-cost',
    ],
    customFaq: [
      {
        question: '인천 남동구 간석·구월동 빌라 최상층 옥탑방 증축 시 공용부분 동의는 어떻게 받습니까?',
        answer:
          '옥상은 구분소유자 공용부분이므로 집합건물법상 관리단집회 결의(2/3 이상) 또는 집회 갈음 서면·전자 결의(3/4 이상, 권리변동 수반 시 4/5 이상)가 필요합니다. 착수 전 남동구청 건축허가과(032-453-2770)에서 요구 서식을 확인하십시오.',
      },
    ],
  },
  'michuhol-gu': {
    updatedAt: '2027-01-02',
    officePhone: '032-880-4450',
    localReference: {
      parkingNote:
        '2027-01-02 기준 국가법령정보센터상 미추홀구 자체 완화 조례 미확인. 주안·숭의·도화·용현·학익동 빌라·근생빌라는 전세사기피해자 피해주택 취득 시 과태료·주차장 전액 면제 특례 확인이 특히 중요합니다.',
      supportNote:
        '미추홀구청 건축과(032-880-4450)에서 인천시 합동 시민 맞춤형 상담센터 일정과 전세사기피해자 양성화 특례 적용 서류를 안내받을 수 있습니다.',
      defaultUnitPrice: 600000,
      defaultViolationId: 'use-change',
      defaultAreaSqm: 42,
    },
    relatedProjectSlugs: ['gallery-36', 'gallery-59'],
    relatedPostSlugs: [
      'violation-building-buying-lease-checklist',
      'shop-villa-legalization-parking',
      'villa-common-area-legalization-consent',
      'violation-corrective-order-penalty-timeline',
    ],
    customFaq: [
      {
        question: '인천 미추홀구 전세사기 피해주택(근생빌라)을 경매로 낙찰받았는데 과태료와 주차장이 면제됩니까?',
        answer:
          '전세사기피해자등 결정문을 받은 피해자가 해당 피해주택을 취득한 경우, 특별법 제7조·제9조에 따라 양성화 과태료와 부설주차장 추가 설치 의무가 모두 면제됩니다. 미추홀구청 건축과(032-880-4450)에서 결정문 제출 및 기본 면적·완공일 요건을 확인하십시오.',
      },
    ],
  },
  'seo-gu-incheon': {
    updatedAt: '2027-01-02',
    officePhone: '032-560-4722',
    localReference: {
      parkingNote:
        '2027-01-02 기준 국가법령정보센터상 인천 서구 자체 완화 조례 미확인. 석남·가정·가좌동 원도심 빌라와 청라·검단 점포주택은 관할(서구청·검단·경제자유구역청 청라관리과) 구분 확인이 필요합니다.',
      supportNote:
        '인천 서구청 건축과(032-560-4722~4725) 및 청라국제도시(인천경제자유구역청 청라관리과)에서 관할별 양성화 접수와 상담센터 예약을 안내합니다.',
      defaultUnitPrice: 600000,
      defaultViolationId: 'no-permit',
      defaultAreaSqm: 25,
    },
    relatedProjectSlugs: ['gallery-39', 'gallery-32'],
    relatedPostSlugs: [
      'shop-house-parking-circulation-planning',
      'balcony-attic-piloti-area-exclusion',
      'villa-common-area-legalization-consent',
      'legalization-examples',
    ],
    customFaq: [
      {
        question: '인천 청라국제도시 점포주택은 서구청과 인천경제자유구역청 중 어디에 양성화를 신청합니까?',
        answer:
          '경제자유구역(청라) 내 건축 행정은 인천경제자유구역청 청라관리과가 담당하며, 일반 서구 원도심(석남·가정·가좌·연희동 등)은 서구청 건축과(032-560-4722)가 담당합니다. 착수 전 지번 기준 관할 기관을 먼저 확인하십시오.',
      },
    ],
  },
  'ganghwa-gun': {
    updatedAt: '2027-01-02',
    officePhone: '032-930-3551',
    localReference: {
      parkingNote:
        '2027-01-02 기준 국가법령정보센터상 강화군 자체 완화 조례 미확인. 전원·농촌 단독주택은 165㎡ 기본 상한과 군사시설보호구역·문화재·보전산지 확인 및 일반 추인 비교가 필수입니다.',
      supportNote:
        '강화군청 건축허가과(032-930-3551)에서 특정건축물 양성화 상담 및 군사시설보호구역·보전산지 제외 예외 여부를 안내받을 수 있습니다.',
      defaultUnitPrice: 400000,
      defaultViolationId: 'no-report',
      defaultAreaSqm: 25,
    },
    relatedProjectSlugs: ['gallery-32', 'gallery-86'],
    relatedPostSlugs: [
      'retroactive-building-permit',
      'farm-hut-rural-shelter',
      'legalization-completion-date-proof',
      'detached-house-remodeling-permit-guide',
    ],
    customFaq: [
      {
        question: '인천 강화군 비도시지역에 2006년 이전 허가 없이 지은 단독주택(대장 없음)도 양성화됩니까?',
        answer:
          '국토교통부 업무처리 가이드상 2006년 5월 이전 비도시지역 200㎡ 미만·3층 미만 무허가·미등재 주택도 연면적 165㎡ 이하(조례 시 최대 330㎡) 및 제외구역 요건을 충족하면 특별법 대상에 포함됩니다. 강화군청 건축허가과(032-930-3551)에서 완공 입증 자료를 확인하십시오.',
      },
    ],
  },
  'yeonsu-gu': {
    updatedAt: '2027-01-02',
    officePhone: '032-749-8602',
    localReference: {
      parkingNote:
        '2027-01-02 기준 국가법령정보센터상 연수구 자체 완화 조례 미확인. 옥련·청학·연수·선학동 원도심 빌라·다가구와 송도동 단독·점포주택은 관할(연수구청 vs IFEZ) 및 지구단위계획 확인이 필요합니다.',
      supportNote:
        '연수구청 건축과(032-749-8602~8605)에서 원도심 양성화 상담센터 예약과 연수구 조례 제정 동향을 안내받을 수 있습니다.',
      defaultUnitPrice: 600000,
      defaultViolationId: 'no-permit',
      defaultAreaSqm: 24,
    },
    relatedProjectSlugs: ['gallery-90', 'gallery-36'],
    relatedPostSlugs: [
      'shop-house-parking-circulation-planning',
      'villa-common-area-legalization-consent',
      'balcony-attic-piloti-area-exclusion',
      'penalty-or-legalization',
    ],
  },
  'gyeyang-gu': {
    updatedAt: '2027-01-02',
    officePhone: '032-450-5593',
    localReference: {
      parkingNote:
        '2027-01-02 기준 국가법령정보센터상 계양구 자체 완화 조례 미확인. 계산·작전·효성·임학동 빌라·근생빌라는 주차장 설치비용과 공용부분 결의, 계양산·귤현·장기동 외곽은 개발제한구역 확인이 핵심입니다.',
      supportNote:
        '계양구청 건축과(032-450-5593~5595)에서 인천시 합동 상담센터 이용 및 계양테크노밸리·재개발 구역 지장 여부를 확인할 수 있습니다.',
      defaultUnitPrice: 600000,
      defaultViolationId: 'use-change',
      defaultAreaSqm: 35,
    },
    relatedProjectSlugs: ['gallery-39', 'gallery-36'],
    relatedPostSlugs: [
      'villa-common-area-legalization-consent',
      'shop-villa-legalization-parking',
      'redevelopment-violation-legalization-guide',
      'legalization-completion-date-proof',
    ],
  },
  'jung-gu-incheon': {
    updatedAt: '2027-01-02',
    officePhone: '032-760-7481',
    localReference: {
      parkingNote:
        '2027-01-02 기준 국가법령정보센터상 인천 중구 자체 완화 조례 미확인. 개항장·신포·동인천 구옥은 문화재·정비구역 확인이, 영종·운서·용유동 점포주택·단독은 IFEZ 영종관리과 관할 및 주거비율 50% 확인이 중요합니다.',
      supportNote:
        '인천 중구청 주택건축과(032-760-7481~7483) 및 영종국제도시(인천경제자유구역청 영종관리과)에서 관할별 양성화 접수와 상담센터 일정을 안내합니다.',
      defaultUnitPrice: 600000,
      defaultViolationId: 'no-permit',
      defaultAreaSqm: 24,
    },
    relatedProjectSlugs: ['gallery-39', 'gallery-59'],
    relatedPostSlugs: [
      'redevelopment-violation-legalization-guide',
      'shop-house-parking-circulation-planning',
      'legalization-completion-date-proof',
      'retroactive-building-permit',
    ],
  },
  'dong-gu-incheon': {
    updatedAt: '2027-01-02',
    officePhone: '032-770-6632',
    localReference: {
      parkingNote:
        '2027-01-02 기준 국가법령정보센터상 인천 동구 자체 완화 조례 미확인. 송현·화수·만석·송림·금창동 노후 단독·다가구는 재개발·주거환경개선 정비구역 예외와 맹지 소방 협의 확인이 핵심입니다.',
      supportNote:
        '인천 동구청 건축과(032-770-6632~6635)에서 인천시 합동 상담센터 안내와 구도심 정비구역 사업 지장 여부를 확인할 수 있습니다.',
      defaultUnitPrice: 400000,
      defaultViolationId: 'no-permit',
      defaultAreaSqm: 18,
    },
    relatedProjectSlugs: ['gallery-59', 'gallery-36'],
    relatedPostSlugs: [
      'redevelopment-violation-legalization-guide',
      'narrow-road-blind-land-building-permit',
      'legalization-completion-date-proof',
      'violation-building-removal-release',
    ],
  },
  'ongjin-gun': {
    updatedAt: '2027-01-02',
    officePhone: '032-899-2811',
    localReference: {
      parkingNote:
        '2027-01-02 기준 국가법령정보센터상 옹진군 자체 완화 조례 미확인. 영흥·북도·덕적·자월·백령면 도서·해안 주택은 비주거 펜션 제외 판별, 군사시설보호구역·보전산지 확인 및 일반 추인 비교가 필수입니다.',
      supportNote:
        '옹진군청 건축허가과(032-899-2811~2817)에서 도서 지역 특정건축물 양성화 접수 및 군사시설보호구역·해안 규제 확인을 안내받을 수 있습니다.',
      defaultUnitPrice: 400000,
      defaultViolationId: 'no-report',
      defaultAreaSqm: 24,
    },
    relatedProjectSlugs: ['gallery-90', 'gallery-86'],
    relatedPostSlugs: [
      'retroactive-building-permit',
      'farm-hut-rural-shelter',
      'legalization-completion-date-proof',
      'legalization-examples',
    ],
  },

  // =========================================================================
  // 4. 지방 주요 권역 (12개 광역시·거점)
  // =========================================================================
  busan: {
    updatedAt: '2027-01-01',
    localReference: {
      parkingNote:
        '부산은 16개 구·군별로 조례 제정 현황과 주차장 설치비용이 다릅니다. 경사지 구옥·산복도로 주택은 대지 경계·옹벽 안전과 구별 주차장 조례를 사전 확인하십시오.',
      supportNote:
        '소재지 관할 부산 16개 구·군청 건축과에서 재개발 정비구역 예외 및 자체 조례 공포 현황을 확인하십시오.',
      defaultUnitPrice: 600000,
      defaultViolationId: 'no-permit',
      defaultAreaSqm: 22,
    },
    relatedProjectSlugs: ['gallery-28', 'gallery-76'],
    relatedPostSlugs: [
      'redevelopment-violation-legalization-guide',
      'slope-site-retaining-wall-soil-survey',
      'legalization-completion-date-proof',
      'penalty-or-legalization',
    ],
  },
  daegu: {
    updatedAt: '2027-01-01',
    localReference: {
      parkingNote:
        '대구는 9개 구·군별로 자체 조례 공포 시점이 다릅니다. 수성·달서·북·동구 다가구 원룸 방쪼개기와 단독주택 증축은 관할 구·군 주차장 기준을 확인하십시오.',
      supportNote:
        '소재지 관할 대구 9개 구·군청 건축과에서 시정명령 이력과 단독 330㎡·주차장 특례 조례 여부를 확인하십시오.',
      defaultUnitPrice: 600000,
      defaultViolationId: 'major-repair',
      defaultAreaSqm: 25,
    },
    relatedProjectSlugs: ['gallery-28', 'gallery-70'],
    relatedPostSlugs: [
      'shop-villa-legalization-parking',
      'villa-common-area-legalization-consent',
      'penalty-or-legalization',
      'legalization-cost',
    ],
  },
  daejeon: {
    updatedAt: '2027-01-01',
    localReference: {
      parkingNote:
        '대전은 5개 자치구(유성·서·중·동·대덕구)별로 주차장 기준과 조례 제정 현황이 다릅니다. 대학가 원룸 다가구와 도안·노은 점포주택은 주거비율 50% 확인이 우선입니다.',
      supportNote:
        '소재지 관할 대전 5개 구청 건축과에서 정비구역 예외 및 자체 완화 조례 공포 현황을 확인하십시오.',
      defaultUnitPrice: 600000,
      defaultViolationId: 'major-repair',
      defaultAreaSqm: 25,
    },
    relatedProjectSlugs: ['gallery-70', 'gallery-23'],
    relatedPostSlugs: [
      'shop-villa-legalization-parking',
      'shop-house-parking-circulation-planning',
      'redevelopment-violation-legalization-guide',
      'legalization-examples',
    ],
  },
  'gwangju-metro': {
    updatedAt: '2027-01-01',
    localReference: {
      parkingNote:
        '광주광역시는 5개 자치구별로 조례와 주차장 설치비용 기준이 다릅니다. 북구·광산구·서구 다가구·빌라와 외곽 단독주택은 구청 건축과 사전 확인이 필요합니다.',
      supportNote:
        '소재지 관할 광주광역시 5개 구청 건축과에서 재개발 구역 예외 및 자체 완화 조례 현황을 확인하십시오.',
      defaultUnitPrice: 400000,
      defaultViolationId: 'no-permit',
      defaultAreaSqm: 22,
    },
    relatedProjectSlugs: ['gallery-68', 'gallery-73'],
    relatedPostSlugs: [
      'villa-common-area-legalization-consent',
      'rooftop-balcony-legalization',
      'legalization-completion-date-proof',
      'violation-corrective-order-penalty-timeline',
    ],
  },
  ulsan: {
    updatedAt: '2027-01-01',
    localReference: {
      parkingNote:
        '울산은 5개 구·군(남·중·동·북구·울주군)별로 조례가 다르며, 남구·동구 다가구 원룸과 울주군 전원주택은 165㎡/330㎡ 기준과 주차장 기준을 구분해 확인해야 합니다.',
      supportNote:
        '소재지 관할 울산 5개 구·군청 건축과에서 개발제한구역·보전산지 저촉 여부와 조례 공포 현황을 확인하십시오.',
      defaultUnitPrice: 600000,
      defaultViolationId: 'major-repair',
      defaultAreaSqm: 25,
    },
    relatedProjectSlugs: ['gallery-28', 'gallery-69'],
    relatedPostSlugs: [
      'shop-villa-legalization-parking',
      'retroactive-building-permit',
      'penalty-or-legalization',
      'legalization-cost',
    ],
  },
  sejong: {
    updatedAt: '2027-01-01',
    localReference: {
      parkingNote:
        '세종시는 행복도시 단독·점포주택 지구단위계획 기준과 조치원·면 지역 농촌·전원주택 165㎡/330㎡ 기준이 뚜렷이 나뉩니다.',
      supportNote:
        '세종특별자치시청 건축과에서 세종시 자체 특정건축물 조례 공포 여부와 행복도시 지구단위계획 기준을 확인하십시오.',
      defaultUnitPrice: 600000,
      defaultViolationId: 'no-report',
      defaultAreaSqm: 25,
    },
    relatedProjectSlugs: ['gallery-23', 'gallery-70'],
    relatedPostSlugs: [
      'shop-house-parking-circulation-planning',
      'balcony-attic-piloti-area-exclusion',
      'retroactive-building-permit',
      'legalization-examples',
    ],
  },
  jeju: {
    updatedAt: '2027-01-01',
    localReference: {
      parkingNote:
        '제주도는 애월·조천·한림·서귀포 단독·타운하우스와 농어촌민박·펜션 혼재 사례가 많아 주거용 50% 이상 판별과 단독 165㎡/330㎡ 조례 확인이 핵심입니다.',
      supportNote:
        '제주시청·서귀포시청 건축과에서 제주특별자치도 자체 조례 공포 여부와 보전산지·절대보전지역 저촉 여부를 확인하십시오.',
      defaultUnitPrice: 600000,
      defaultViolationId: 'no-report',
      defaultAreaSqm: 25,
    },
    relatedProjectSlugs: ['gallery-76', 'gallery-86'],
    relatedPostSlugs: [
      'retroactive-building-permit',
      'farm-hut-rural-shelter',
      'legalization-completion-date-proof',
      'detached-house-remodeling-permit-guide',
    ],
  },
  'cheongju-si': {
    updatedAt: '2027-01-01',
    localReference: {
      parkingNote:
        '청주시는 4개 구(상당·서원·흥덕·청원)별로 관할이 나뉘며, 오창·오송·복대동 다가구 원룸 방쪼개기 주차장 기준과 외곽 전원주택 165㎡/330㎡ 기준 확인이 핵심입니다.',
      supportNote:
        '청주시 4개 구청 건축과에서 청주시 자체 특정건축물 조례 공포 현황과 시정명령 이력을 확인하십시오.',
      defaultUnitPrice: 400000,
      defaultViolationId: 'major-repair',
      defaultAreaSqm: 25,
    },
    relatedProjectSlugs: ['gallery-23', 'gallery-70'],
    relatedPostSlugs: [
      'shop-villa-legalization-parking',
      'shop-house-parking-circulation-planning',
      'retroactive-building-permit',
      'penalty-or-legalization',
    ],
  },
  'cheonan-si': {
    updatedAt: '2027-01-01',
    localReference: {
      parkingNote:
        '천안시는 서북·동남 2개 구청 관할로, 두정·성정·신부동 다가구 원룸 방쪼개기 주차장 기준과 불당·청수 점포주택 주거비율 50% 확인이 중요합니다.',
      supportNote:
        '천안시 서북구청·동남구청 건축과에서 천안시 자체 조례 공포 현황과 원룸 밀집지 주차장 설치비용 기준을 확인하십시오.',
      defaultUnitPrice: 400000,
      defaultViolationId: 'major-repair',
      defaultAreaSqm: 28,
    },
    relatedProjectSlugs: ['gallery-23', 'gallery-90'],
    relatedPostSlugs: [
      'shop-villa-legalization-parking',
      'penalty-or-legalization',
      'shop-house-parking-circulation-planning',
      'legalization-cost',
    ],
  },
  'jeonju-si': {
    updatedAt: '2027-01-01',
    localReference: {
      parkingNote:
        '전주시는 완산·덕진 2개 구청 관할로, 구도심·한옥마을 인접 구옥의 문화재·지구단위 규제와 혁신·에코시티 점포주택 주거비율 50% 확인이 핵심입니다.',
      supportNote:
        '전주시 완산구청·덕진구청 건축과에서 전주시 자체 완화 조례 공포 현황과 정비구역 예외 여부를 확인하십시오.',
      defaultUnitPrice: 400000,
      defaultViolationId: 'no-permit',
      defaultAreaSqm: 22,
    },
    relatedProjectSlugs: ['gallery-73', 'gallery-77'],
    relatedPostSlugs: [
      'redevelopment-violation-legalization-guide',
      'legalization-completion-date-proof',
      'rooftop-balcony-legalization',
      'legalization-examples',
    ],
  },
  'changwon-si': {
    updatedAt: '2027-01-01',
    localReference: {
      parkingNote:
        '창원시는 5개 구(의창·성산·마산합포·마산회원·진해)별로 주거 형태가 달라, 의창·성산 단독·상가주택과 마산·진해 구도심 구옥·군사보호구역을 구분해 확인해야 합니다.',
      supportNote:
        '창원특례시 5개 구청 건축허가과에서 창원시 자체 조례 공포 여부와 개발제한구역·군사시설보호구역 저촉 여부를 확인하십시오.',
      defaultUnitPrice: 400000,
      defaultViolationId: 'no-permit',
      defaultAreaSqm: 24,
    },
    relatedProjectSlugs: ['gallery-28', 'gallery-73'],
    relatedPostSlugs: [
      'redevelopment-violation-legalization-guide',
      'shop-house-parking-circulation-planning',
      'retroactive-building-permit',
      'penalty-or-legalization',
    ],
  },
  'chuncheon-si': {
    updatedAt: '2027-01-01',
    localReference: {
      parkingNote:
        '춘천시는 동면·신북·남산·서면 전원·단독주택의 165㎡/330㎡ 기준 및 일반 추인 비교와 효자·석사동 대학가 다가구 주차장 검토가 핵심입니다.',
      supportNote:
        '춘천시청 건축과에서 의암호·소양강 수변·보전산지 제외 여부와 춘천시 자체 완화 조례 공포 현황을 확인하십시오.',
      defaultUnitPrice: 400000,
      defaultViolationId: 'no-report',
      defaultAreaSqm: 25,
    },
    relatedProjectSlugs: ['gallery-86', 'gallery-61'],
    relatedPostSlugs: [
      'retroactive-building-permit',
      'farm-hut-rural-shelter',
      'legalization-completion-date-proof',
      'detached-house-remodeling-permit-guide',
    ],
  },
};

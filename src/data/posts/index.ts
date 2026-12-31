import type { PostBar, PostMeta } from './types.ts';

export type { PostMeta } from './types.ts';

// 제목, 설명, 사진만 둔다. 모든 화면에서 불러오는 파일이라 본문은 bodies.ts에 따로 있다.

/** 1㎡당 시가표준액 60만 원, 허가 없이 20㎡ 증축한 예시. 1회분 600만 원. 목록 카드와 본문에서 함께 쓴다. */
export const legalizationCostBars: PostBar[] = [
  { label: '추인, 보통 1회분', value: '600만 원', percent: 20 },
  { label: '특별법, 이미 2회 냄', value: '1,800만 원', percent: 60 },
  { label: '특별법, 낸 적 없음', value: '3,000만 원', percent: 100 },
];

/** 1㎡당 시가표준액 60만 원, 20㎡를 위반한 상가의 이행강제금 1회분. 목록 카드와 본문에서 함께 쓴다. */
export const retroactivePermitBars: PostBar[] = [
  { label: '용도만 바꿈', value: '120만 원', percent: 20 },
  { label: '신고 없이 늘림', value: '420만 원', percent: 70 },
  { label: '허가 없이 늘림', value: '600만 원', percent: 100 },
];

/** 서울에서 처음 숙박시설이 된 건물 수, 해마다 1~11월. 목록 카드와 본문에서 함께 쓴다. */
export const hostelTrendBars: PostBar[] = [
  { label: '2024년', value: '11곳', percent: 9 },
  { label: '2025년', value: '40곳', percent: 34 },
  { label: '2026년', value: '117곳', percent: 100 },
];

/** 2026년 1~11월 서울 기존건물 숙박 전환·수선(용도변경·증축·대수선, 신축 제외) 229곳의 연면적 분포. 목록 카드와 본문에서 함께 쓴다. */
export const seoulLodgingSizeBars: PostBar[] = [
  { label: '1,000㎡ 미만(소형)', value: '161곳 (70%)', percent: 100 },
  { label: '1,000~3,000㎡', value: '42곳 (18%)', percent: 26 },
  { label: '3,000㎡ 이상(중·대형)', value: '26곳 (11%)', percent: 16 },
];

/** 서울 제2종일반주거지역 200㎡ 땅의 기존 4층 상가(지상 480㎡, 용적률 240%) 선택지별 지상 연면적. 목록 카드와 본문에서 함께 쓴다. */
export const oldBuildingAreaBars: PostBar[] = [
  { label: '기본 기준 신축 (200%)', value: '400㎡', percent: 80 },
  { label: '대수선 유지 (240%)', value: '480㎡', percent: 96 },
  { label: '한시 완화 신축 (250%)', value: '500㎡', percent: 100 },
];

/** 서울 제1종일반주거지역(조례 용적률 150%, 법정 상한 200%) 기준. 목록 카드와 본문에서 함께 쓴다. */
export const buildingAgreementBars: PostBar[] = [
  { label: '기본 용적률', value: '150%', percent: 75 },
  { label: '협정 20% 완화', value: '180%', percent: 90 },
  { label: '국토계획법 상한', value: '200%', percent: 100 },
];

/** 1㎡당 시가표준액 60만 원, 허가 없이 20㎡ 증축(1회분 600만 원)을 시정한 시점별 이행강제금. 목록 카드와 본문에서 함께 쓴다. */
export const violationReleaseBars: PostBar[] = [
  { label: '부과 전 원상복구', value: '0원', percent: 0 },
  { label: '1회 부과 뒤 복구', value: '600만 원', percent: 33 },
  { label: '3회 부과 뒤 복구', value: '1,800만 원', percent: 100 },
];

/** 서울 업무시설 1,000㎡(2단 기계식 10대)를 철거할 때 필요한 자주식 주차 대수. 목록 카드와 본문에서 함께 쓴다. */
export const mechanicalParkingBars: PostBar[] = [
  { label: '철거 전, 기계식', value: '10대', percent: 100 },
  { label: '조례 1/2 완화 후', value: '5대', percent: 50 },
  { label: '2.5m 폭, 현장 4대만 가능', value: '4대(1대 부족)', percent: 40 },
];

/** 기존 건물에 엘리베이터를 설치할 때 건축면적·바닥면적 산입 여부. 목록 카드와 본문에서 함께 쓴다. */
export const elevatorAreaBars: PostBar[] = [
  { label: '장애인용 승강로', value: '면적 제외', percent: 0 },
  { label: '앞쪽 승강장', value: '면적 산입', percent: 100 },
  { label: '일반 승강로', value: '면적 산입', percent: 100 },
];

/** 건물 철거 전 확인하는 연면적 기준(500㎡ 기준 비율). 목록 카드와 본문에서 함께 쓴다. */
export const demolitionThresholdBars: PostBar[] = [
  { label: '상가 기관석면조사', value: '50㎡ 이상', percent: 10 },
  { label: '주택 기관석면조사', value: '200㎡ 이상', percent: 40 },
  { label: '해체허가(연면적)', value: '500㎡ 이상', percent: 100 },
];

/** 오피스텔 복도 유효너비 기준. 목록 카드와 본문에서 함께 쓴다. */
export const servicedResidenceCorridorBars: PostBar[] = [
  { label: '편복도(한쪽 거실)', value: '1.2m 이상', percent: 67 },
  { label: '생숙 완화 특례(양쪽 거실)', value: '1.5m 이상', percent: 83 },
  { label: '일반 오피스텔(양쪽 거실)', value: '1.8m 이상', percent: 100 },
];

/** 신축 총예산 구성 예시(순수 시공비 100 기준 부대비용 비중 비교). 목록 카드와 본문에서 함께 쓴다. */
export const designFeeCostBars: PostBar[] = [
  { label: '설계·협력설계·감리비', value: '약 7~12%', percent: 35 },
  { label: '측량·지반·인입·취득세 등 부대비', value: '약 15~20%', percent: 65 },
  { label: '순수 시공비 외 합계(예비비 포함)', value: '약 20~30%', percent: 100 },
];

/** 카페·일반음식점 용도변경 시 면적별 핵심 규제 기준(300㎡ 기준 비율). 목록 카드와 본문에서 함께 쓴다. */
export const cafeConversionThresholdBars: PostBar[] = [
  { label: '장애인편의시설(매개시설)', value: '50㎡ 이상', percent: 17 },
  { label: '다중이용업소(지하 / 지상2층+)', value: '66㎡ / 100㎡', percent: 33 },
  { label: '1종→2종 근생 · 편의시설 확대', value: '300㎡ 이상', percent: 100 },
];

/** 건축 공사감리 유형별 주요 면적 기준(5,000㎡ 기준 비율). 목록 카드와 본문에서 함께 쓴다. */
export const supervisionThresholdBars: PostBar[] = [
  { label: '직영 시공 제한 · 지정감리 경계', value: '200㎡', percent: 10 },
  { label: '연속 5개 층 이상 상주감리', value: '3,000㎡', percent: 60 },
  { label: '일반 건축물 상주감리', value: '5,000㎡', percent: 100 },
];

/** 국내 AI 건축 규모검토 주요 서비스의 단건·구독 진입 가격대(랜드북 Pro 월 25.9만 원 기준 비율). 목록 카드와 본문에서 함께 쓴다. */
export const aiArchitecturePricingBars: PostBar[] = [
  { label: '플렉시티 스탠다드 (단건)', value: '19,800원', percent: 8 },
  { label: '밸류맵 AI (단건 DWG)', value: '약 5만 원', percent: 19 },
  { label: '랜드북 Plus / Pro (월)', value: '8.9~25.9만 원', percent: 100 },
];

/** 국토교통부 시행령 입법예고안(2026-11-27) 기준 최초 부과 이후 연차별 이행강제금 가중 비율. 목록 카드와 본문에서 함께 쓴다. */
export const buildingAct2027Bars: PostBar[] = [
  { label: '다음 해 (1년 차)', value: '+10% 가중', percent: 20 },
  { label: '2년 차', value: '+20% 가중', percent: 40 },
  { label: '3년 차부터', value: '+50% 가중', percent: 100 },
];

/** 건축주 직영 시공 제한 연면적 기준 변천(건설산업기본법 제41조, 2018년 6월 개정 전·후). 목록 카드와 본문에서 함께 쓴다. */
export const constructionDeliveryBars: PostBar[] = [
  { label: '현행 직영 한도(전 용도)', value: '200㎡ 이하', percent: 30 },
  { label: '옛 비주거 기준(2018년 폐지)', value: '495㎡ 이하', percent: 75 },
  { label: '옛 주거 기준(2018년 폐지)', value: '661㎡ 이하', percent: 100 },
];

/** 용도별 바닥 설계 활하중(Live Load) 비교(20 kN/㎡ 기준 비율). 목록 카드와 본문에서 함께 쓴다. */
export const dataCenterLoadBars: PostBar[] = [
  { label: '일반 오피스 (사무실)', value: '2.5~3.0 kN/㎡', percent: 15 },
  { label: '일반 물류창고 · 전산실', value: '10~15 kN/㎡', percent: 70 },
  { label: 'AI 고밀도 랙 · UPS · 배터리실', value: '15~20 kN/㎡+', percent: 100 },
];

/** 공공건축 발주 전 필수 절차 및 설계공모 의무 기준(설계비 추정가격 5억 원 기준 비율). 목록 카드와 본문에서 함께 쓴다. */
export const publicArchitectureThresholdBars: PostBar[] = [
  { label: '공공건축심의(건축기획)', value: '5천만 원 이상', percent: 10 },
  { label: '사전검토 · 설계공모 우선 적용', value: '1억 원 이상', percent: 20 },
  { label: '공모 미적용 시 중앙건축위 심의', value: '5억 원 이상', percent: 100 },
];

/** 서울 4층 노후 꼬마빌딩(연면적 450㎡, 현 시세 40억 원) 밸류애드(총 투입 46.6억 원) 전후 자산가치 비교 예시(Cap Rate 3.0% 가정). 목록 카드와 본문에서 함께 쓴다. */
export const smallBuildingValueAddBars: PostBar[] = [
  { label: '리모델링 전 자산가치', value: '40.0억 원', percent: 73 },
  { label: '총 투입원가 (매입+공사·부대)', value: '46.6억 원', percent: 85 },
  { label: '밸류애드 후 환산가치 (Cap 3.0%)', value: '54.6억 원', percent: 100 },
];

/** 제로에너지건축물(ZEB)·녹색건축 인증별 용적률·높이 최대 완화 비율(최대 15% 한도 기준). 목록 카드와 본문에서 함께 쓴다. */
export const greenRemodelingZebBars: PostBar[] = [
  { label: '녹색건축 최우수 (G-SEED)', value: '최대 6% 완화', percent: 40 },
  { label: 'ZEB 5등급 (자립률 20%+)', value: '최대 11% 완화', percent: 73 },
  { label: 'ZEB 1·플러스·중첩 상한', value: '최대 15% 완화', percent: 100 },
];

/** 병의원 개원·용도변경 시 주요 면적 기준(600㎡ 기준 비율). 목록 카드와 본문에서 함께 쓴다. */
export const clinicHospitalThresholdBars: PostBar[] = [
  { label: '의료시설 직통계단 2개소(층)', value: '200㎡ 이상', percent: 33 },
  { label: '의원 장애인편의 확대·설계 의무', value: '500㎡ 이상', percent: 83 },
  { label: '병원급 전층 스프링클러', value: '600㎡ 이상', percent: 100 },
];

/** 제3종일반주거지역(서울 조례 기본 250%, 국토계획법 법정 상한 300%) 기준 정비방식별 용적률 상한 비교. 목록 카드와 본문에서 함께 쓴다. */
export const smallScaleRedevelopmentBars: PostBar[] = [
  { label: '개별 신축 (서울 3종 기본)', value: '250%', percent: 56 },
  { label: '소규모정비 특례 (법정상한 120%)', value: '360%', percent: 80 },
  { label: '노후계획도시 특례 (법정상한 150%)', value: '450%', percent: 100 },
];

/** 시니어 시설(데이케어센터·요양시설) 인허가 시 핵심 면적 기준(600㎡ 기준 비율). 목록 카드와 본문에서 함께 쓴다. */
export const seniorFacilityThresholdBars: PostBar[] = [
  { label: '주·야간보호 최소 전용면적', value: '90㎡ 이상', percent: 15 },
  { label: '3층 이상 직통계단 2개소', value: '200㎡ 이상', percent: 33 },
  { label: '간이·정식 스프링클러(이용)', value: '300 / 600㎡', percent: 100 },
];

/** 2026년 12월 시행 위반건축물 양성화 시 유형별 추가 요건·검토 범위 비교. 목록 카드와 본문에서 함께 쓴다. */
export const redevelopmentLegalizationBars: PostBar[] = [
  { label: '베란다·옥탑방 (증축 면적만)', value: '과태료·설계비', percent: 35 },
  { label: '근생빌라 (호실 전체·최초 포함)', value: '+ 주차장·소방', percent: 75 },
  { label: '정비구역 내 근생빌라', value: '+ 구청·조합 확인', percent: 100 },
];

/** 용도변경 유형별 비용이 커지는 단계 비교. 목록 카드와 본문에서 함께 쓴다. */
export const buildingUseChangeCostBars: PostBar[] = [
  { label: '같은 시설군 (기재내용 변경)', value: '도면·접수 중심', percent: 25 },
  { label: '신고·허가 (500㎡ 미만·무공사)', value: '사용승인 생략', percent: 55 },
  { label: '주차·소방·구조·하수도 동반', value: '공사비·부담금 추가', percent: 100 },
];

/** 목록에 나오는 순서 */
export const posts: PostMeta[] = [
  {
    slug: 'building-use-change-cost',
    title: '용도변경 비용, 왜 건물마다 다를까요: 5가지 비용 항목과 주차·소방·계약 전 체크리스트',
    seoTitle: '용도변경 비용 항목별 정리: 도면·구조·소방·주차·하수도 부담금과 계약 전 체크리스트',
    description:
      '용도변경 비용이 건물마다 크게 달라지는 이유를 도면·실측, 구조 검토, 소방·피난 공사, 주차장 확보, 하수도 원인자부담금 5가지 항목으로 정리했습니다. 사용승인 5년·1,000㎡ 미만 주차장 면제 조건과 예외, 임대차 계약 전 체크리스트와 견적 질문까지 확인하세요.',
    category: '용도변경·대수선',
    publishedAt: '2026-12-31',
    updatedAt: '2026-12-31',
    lawCheckedAt: '2026-12-31',
    bars: buildingUseChangeCostBars,
  },
  {
    slug: 'redevelopment-violation-legalization-guide',
    title: '위반건축물 양성화 핵심 정리: 4가지 통과 조건과 재개발 입주권·감정평가 기준',
    seoTitle: '위반건축물 양성화 4가지 조건과 재개발 구역 입주권·감정평가·계약 체크리스트',
    description:
      '12년 만에 시행된 위반건축물 양성화(2026.12.17~2028.06.16)의 4가지 통과 조건, 근생빌라 추가 비용, 재개발 구역 지정 전·후 예외와 입주권·감정평가 기준, 소유자·매수자 체크리스트를 핵심만 간결하게 정리했습니다.',
    category: '위반건축물',
    publishedAt: '2026-12-30',
    updatedAt: '2026-12-30',
    lawCheckedAt: '2026-12-30',
    bars: redevelopmentLegalizationBars,
  },
  {
    slug: 'senior-residence-daycare-guide',
    title: '시니어 레지던스(노인복지주택)·데이케어센터·요양시설 건축 기준과 용도변경 체크리스트',
    seoTitle: '시니어 레지던스·데이케어센터·요양시설 건축 기준과 용도변경 5대 관문',
    description:
      '노인복지주택(시니어 레지던스), 노인요양시설·공동생활가정, 주·야간보호(데이케어센터)의 건축법 용도와 소유권·사용권 제도 변화, 기존 상가·주택 용도변경 5대 관문(복합건축 금지·스프링클러·직통계단·장애인편의시설·무장애 리모델링)을 정리했습니다.',
    category: '용도변경·대수선',
    publishedAt: '2026-12-30',
    updatedAt: '2026-12-30',
    lawCheckedAt: '2026-12-30',
    bars: seniorFacilityThresholdBars,
  },
  {
    slug: 'small-scale-redevelopment-old-newtown',
    title: '소규모주택정비사업(가로주택·자율주택·모아타운)과 노후계획도시 특별법 비교: 노후 필지·단지 소유자가 볼 기준',
    seoTitle: '소규모주택정비사업(가로주택·자율주택·모아타운) vs 노후계획도시 특별법 비교',
    description:
      '2026년 개정 소규모주택정비법 4가지 유형(자율주택·가로주택·소규모재건축·소규모재개발) 비교표, 서울시 모아타운 용적률·종상향·사업성 보정계수와 갈등 변수, 노후계획도시 특별법(1기 신도시) 안전진단 면제·용적률 150%·공공기여 기준과 소유자 의사결정 비교표를 정리했습니다.',
    category: '건축 규모',
    publishedAt: '2026-12-30',
    updatedAt: '2026-12-30',
    lawCheckedAt: '2026-12-30',
    bars: smallScaleRedevelopmentBars,
  },
  {
    slug: 'clinic-hospital-building-conversion',
    title: '의원·병원(클리닉) 개원·입점 건축 기준과 용도변경: 제1종 근생과 의료시설 차이부터 소방·주차·장애인편의시설까지',
    seoTitle: '의원·병원 개원 건축 기준과 용도변경: 1종 근생·의료시설·소방·주차·장애인편의시설',
    description:
      '피부과·성형외과·치과·한의원·내과·정형외과·동물병원 개원 및 메디컬 임차인 유치를 위한 제1종 근린생활시설과 의료시설 구분, 용도변경·기재내용 변경, 2025년 개정 장애인편의시설, 입원실 소방, 부설주차장·정화조, 방사선 차폐·바닥 하중 체크리스트를 정리했습니다.',
    category: '용도변경·대수선',
    publishedAt: '2026-12-30',
    updatedAt: '2026-12-30',
    lawCheckedAt: '2026-12-30',
    bars: clinicHospitalThresholdBars,
  },
  {
    slug: 'green-remodeling-zeb-guide',
    title: '그린리모델링 지원 조건과 민간 건축물 ZEB(제로에너지건축물) 의무화 기준: 신축·리모델링 설계 시 달라지는 것',
    seoTitle: '그린리모델링 지원 조건·민간 ZEB 5등급 의무화 기준과 용적률 완화·취득세 감면',
    description:
      '2025년 통합된 ZEB 6단계 등급과 공공 4등급·민간 1,000㎡ 이상 ZEB 5등급 수준 의무화 기준, 단열·창호·설비·신재생 설계 변화, 용적률·높이 최대 15% 완화와 취득세 감면, 2026년 재개된 민간 그린리모델링 이자지원과 공공 2.0 실무를 정리했습니다.',
    category: '건축 규모',
    publishedAt: '2026-12-30',
    updatedAt: '2026-12-30',
    lawCheckedAt: '2026-12-30',
    bars: greenRemodelingZebBars,
  },
  {
    slug: 'small-building-value-add-remodeling',
    title: '도심 꼬마빌딩·노후 상가 밸류애드 리모델링: 파사드 변경·대수선·용도변경 인허가와 수익성 검토',
    seoTitle: '꼬마빌딩 밸류애드 리모델링: 파사드 대수선·용도변경 인허가와 NOI 수익성 검토',
    description:
      '고공사비와 비주거 PF 규제 속에 신축 대신 꼬마빌딩·노후 상가를 고치는 밸류애드 리모델링 실무를 정리했습니다. 외벽 마감재 30㎡ 대수선·방화 기준, 4대 핵심 작업별 인허가·비용 변수, NOI·Cap Rate 수익성 시뮬레이션과 설계·인테리어·CM 연계 점검표를 담았습니다.',
    category: '용도변경·대수선',
    publishedAt: '2026-12-30',
    updatedAt: '2026-12-30',
    lawCheckedAt: '2026-12-30',
    bars: smallBuildingValueAddBars,
  },
  {
    slug: 'public-architecture-renewal-competition',
    title: '공공건축 설계공모·건축기획과 노후 공공시설 리뉴얼: 의무 대상, 발주 절차, 대가 기준 정리',
    seoTitle: '공공건축 설계공모·건축기획·사전검토와 노후 공공시설 리뉴얼 대가 기준',
    description:
      '설계비 추정가격 5천만 원·1억 원·5억 원 기준 공공건축 건축기획·AURI 사전검토·공공건축심의 절차, 일반·2단계·제안·지명 설계공모 비교, 국토부 공공발주 설계대가 요율(리모델링 1.5배·ZEB·BIM·BF 가산)과 노후 공공시설 리뉴얼 체크리스트를 정리했습니다.',
    category: '설계비·계약',
    publishedAt: '2026-12-30',
    updatedAt: '2026-12-30',
    lawCheckedAt: '2026-12-30',
    bars: publicArchitectureThresholdBars,
  },
  {
    slug: 'data-center-building-permit-guide',
    title: 'AI 데이터센터 건축허가와 입지 기준: 용도지역·전력계통영향평가·구조·냉각 설비 체크리스트',
    seoTitle: 'AI 데이터센터 건축허가·입지 기준, 전력계통영향평가·활하중·냉각·용도변경 비교',
    description:
      '방송통신시설(데이터센터) 용도지역 허용 범위, 10MW 이상 전력계통영향평가(2026년 11월 정식 고시 수도권 75점)와 비수도권 특례, AI 고밀도 랙 바닥 활하중·층고·수랭·액침냉각·배터리실 방화구획, 기존 공장·물류창고·오피스 전환 비교를 정리했습니다.',
    category: '창고·숙박',
    publishedAt: '2026-12-30',
    updatedAt: '2026-12-30',
    lawCheckedAt: '2026-12-30',
    bars: dataCenterLoadBars,
  },
  {
    slug: 'construction-delivery-turnkey-cm-guide',
    title: '건축 발주 방식 비교: 설계·시공 분리 vs 턴키(일괄) vs CM(건설사업관리)·자체개발, 언제 무엇이 유리한가',
    seoTitle: '건축 발주 방식 비교: 설계·시공 분리 vs 턴키 vs CM·마스터리스 선택 기준',
    description:
      '고공사비 시대에 사옥·꼬마빌딩 신축이나 리모델링을 추진할 때 설계·시공 분리, 민간 턴키, CM(건설사업관리)·사전 VE, 운영사 협업(마스터리스) 4가지 방식을 비교하고 건설산업기본법 제41조 직영 제한(200㎡), 감리 독립성, 2026년 민간 표준도급계약서 체크리스트를 정리했습니다.',
    category: '설계비·계약',
    publishedAt: '2026-12-30',
    updatedAt: '2026-12-30',
    lawCheckedAt: '2026-12-30',
    bars: constructionDeliveryBars,
  },
  {
    slug: 'ai-architecture-feasibility-tools-comparison',
    title: 'AI 건축 규모검토·설계 프로그램 비교: 플렉시티·랜드북·빌드잇·해외 툴까지 흐름·가격·대상 정리',
    seoTitle: 'AI 건축 규모검토·설계 프로그램 비교: 플렉시티·랜드북·빌드잇·TestFit 흐름·가격·ICP',
    description:
      '플렉시티(Flexity), 랜드북, 빌드잇, 밸류맵 AI, 하우빌드, 짓다와 TestFit·Zenerate·Autodesk Forma·Snaptrude 등 국내외 AI 건축 프로그램의 작업 흐름(규모검토→사업성→CAD/BIM), 요금제, 편의성, 핵심 고객(ICP)과 건축사 실무 관점의 한계를 정리했습니다.',
    category: '건축 규모',
    publishedAt: '2026-12-30',
    updatedAt: '2026-12-30',
    lawCheckedAt: '2026-12-30',
    bars: aiArchitecturePricingBars,
  },
  {
    slug: 'architect-design-fee-contract-checklist',
    title: '건축 설계비 포함·별도 항목과 계약 전 체크리스트 (협력설계·실시설계·특약)',
    seoTitle: '건축 설계비 포함·별도 항목과 계약 체크리스트(협력설계·실시설계)',
    description:
      '단독·상가주택 설계비에 구조·토목·기계·전기·소방 협력설계비가 포함인지 별도인지, 허가용 도면과 실시설계 도면의 차이, 수정 횟수·CAD(DWG) 저작권·중도해지 특약 체크리스트를 법령 기준으로 정리했습니다.',
    category: '설계비·계약',
    publishedAt: '2026-12-30',
    updatedAt: '2026-12-30',
    lawCheckedAt: '2026-12-30',
    bars: designFeeCostBars,
  },
  {
    slug: 'house-to-cafe-restaurant-conversion',
    title: '단독주택·상가 카페·음식점 용도변경 5대 관문 (주차·정화조·장애인편의시설·소방)',
    seoTitle: '단독주택·상가 카페·음식점 용도변경 5대 관문과 50㎡·100㎡ 기준',
    description:
      '단독주택이나 1층 사무실을 카페(휴게음식점)·일반음식점으로 용도변경할 때 꼭 걸리는 부설주차장(5년·1,000㎡ 예외), 정화조·그리스트랩, 장애인편의시설(50㎡/300㎡), 다중이용업소 소방(66㎡/100㎡), 배기덕트 기준을 정리했습니다.',
    category: '용도변경·대수선',
    publishedAt: '2026-12-30',
    updatedAt: '2026-12-30',
    lawCheckedAt: '2026-12-30',
    bars: cafeConversionThresholdBars,
  },
  {
    slug: 'construction-supervision-types-guide',
    title: '건축 공사감리 종류와 대상 기준: 비상주·상주·허가권자 지정감리, 설계의도 구현',
    seoTitle: '건축 공사감리 종류·대상 자가진단(비상주·상주·허가권자 지정감리)',
    description:
      '용도·연면적·층수·직영 여부에 따라 비상주감리, 허가권자 지정감리, 상주감리 대상을 바로 확인하는 자가진단기와 설계자 감리 가능 예외, 설계의도 구현 계약, 감리비 산정, 착공 후 체크리스트를 정리했습니다.',
    category: '공사감리',
    publishedAt: '2026-12-30',
    updatedAt: '2026-12-30',
    lawCheckedAt: '2026-12-30',
    bars: supervisionThresholdBars,
  },
  {
    slug: 'building-act-changes-2027',
    title: '2027년 달라지는 건축법: 2월 위반건축물 단속부터 8월 방화 기준까지',
    seoTitle: '2027년 달라지는 건축법, 시행일별 개정 핵심 정리',
    description:
      '2027년 2월 12일 위반건축물 연 1회 조사와 이행강제금 가중, 4월 외벽 마감재, 8월 내화채움구조 개정 일정을 정리했습니다. 2026년 11월 이미 시행된 다가구 4층·일조 완화도 함께 구분했습니다.',
    category: '건축 법령',
    publishedAt: '2026-12-30',
    updatedAt: '2026-12-30',
    lawCheckedAt: '2026-12-30',
    bars: buildingAct2027Bars,
  },
  {
    slug: 'feasibility-study-before-buying-land',
    title: '토지 매입·사옥 신축 전 ‘가설계(규모검토)’로 무엇을 확인하나요 (항목·준비물·절차)',
    seoTitle: '토지 매입·사옥 신축 전 가설계(규모검토) 항목·준비물·절차',
    description:
      '토지 계약 전 가설계(규모검토)로 확인하는 용도지역·지구단위계획, 도로·가각전제, 2026년 개정 정북일조, 주차·지하층, 코어 전용률, 철거 조건과 비용 구조·준비물을 정리했습니다.',
    category: '건축 규모',
    publishedAt: '2026-12-30',
    updatedAt: '2026-12-30',
    image: {
      src: '/project_img/optimized/38-790.webp',
      width: 790,
      height: 790,
      alt: '지하 1층, 지상 6층 규모의 강동구 길동 사옥 조감도',
      caption: '강동구 길동 사옥(2022) 조감도. 지하 1층, 지상 6층, 연면적 3,000㎡.',
    },
  },
  {
    slug: 'old-building-remodel-vs-rebuild',
    title: '노후 꼬마빌딩, 신축할까 리모델링할까: 기존 용적률 초과 건물 판단법',
    seoTitle: '노후 꼬마빌딩 신축 vs 리모델링(대수선·증축), 기존 용적률 초과 판단법',
    description:
      '과거 기준으로 지어 현행 용적률을 넘긴 노후 상가·꼬마빌딩은 신축하면 면적이 오히려 줄 수 있습니다. 건축물대장 확인법, 대수선·증축·신축 비교표, 서울 4층 건물 시뮬레이션, 사전 검토 항목을 정리했습니다.',
    category: '용도변경·대수선',
    publishedAt: '2026-12-30',
    updatedAt: '2026-12-30',
    bars: oldBuildingAreaBars,
  },
  {
    slug: 'sunlight-setback-2026',
    title: '일조권 사선제한 완화: 높이 17m까지는 5m만 띄웁니다',
    seoTitle: '일조권 사선제한 완화, 2026년 11월 바뀐 정북일조 기준·계산기',
    description:
      '2026년 11월 12일부터 높이 10m 초과 17m 이하 부분은 북쪽 대지경계선에서 5m만 띄우면 됩니다. 종전 기준과의 차이, 정북일조 이격거리 계산기, 적용 시점, 실무 체크리스트를 정리했습니다.',
    category: '건축 규모',
    publishedAt: '2026-12-26',
    updatedAt: '2026-12-30',
    lawCheckedAt: '2026-12-30',
    image: {
      src: '/project_img/optimized/62-790.webp',
      width: 790,
      height: 790,
      alt: '위층이 뒤로 물러난 반포동 도시형원룸 조감도',
      caption: '반포동 도시형원룸(2011) 조감도. 꼭대기 층이 사선으로 깎여 있습니다.',
    },
  },
  {
    slug: 'building-agreement-narrow-lot',
    title: '좁은 땅·맹지, 협정건축·맞벽건축으로 신축하는 조건과 완화 혜택',
    seoTitle: '협정건축·맞벽건축 차이와 완화 혜택, 좁은 땅·맹지 신축 조건',
    description:
      '좁은 땅이나 맹지도 이웃 필지와 건축협정을 맺으면 도로 접도, 건폐율, 지하층, 주차장을 통합 적용받고 최대 20% 완화 혜택을 검토할 수 있습니다. 맞벽건축과의 차이, 가능 구역, 절차, 20년 폐지 제한을 정리했습니다.',
    category: '건축 규모',
    publishedAt: '2026-12-30',
    updatedAt: '2026-12-30',
    bars: buildingAgreementBars,
  },
  {
    slug: 'multi-household-housing-types',
    title: '다가구주택과 다세대주택 차이, 2026년 11월 바뀐 기준',
    seoTitle: '다가구주택 다세대주택 차이, 1,000㎡·4개 층 새 기준',
    description:
      '2026년 11월 12일부터 다가구주택은 4개 층, 1,000㎡ 미만까지 지을 수 있습니다. 다세대주택, 연립주택, 도시형 생활주택과의 차이와 서울 주차 기준을 비교했습니다.',
    category: '주택',
    publishedAt: '2026-12-26',
    updatedAt: '2026-12-26',
    image: {
      src: '/post_img/yeonhui-multi-household.webp',
      width: 790,
      height: 441,
      alt: '지상 4층 규모의 연희동 다가구주택 조감도',
      caption: '연희동 다가구주택(2019) 조감도. 지하 1층, 지상 4층.',
    },
  },
  {
    slug: 'legalization-examples',
    title: '양성화 가능한 건축물 사례 9가지, 안 되는 사례 3가지',
    seoTitle: '불법건축물(위반건축물) 양성화 가능한 건축물 사례 12가지',
    description:
      '옥탑방, 베란다, 근생빌라, 방쪼개기, 맹지, 경계 침범, 무허가 주택을 양성화할 수 있는지 그림과 면적 계산으로 보여 줍니다. 신고할 수 없는 사례 3가지도 함께 정리했습니다.',
    category: '위반건축물',
    publishedAt: '2026-12-30',
    updatedAt: '2026-12-30',
    bars: [
      { label: '신고 가능', value: '4가지', percent: 80 },
      { label: '조건 확인', value: '5가지', percent: 100 },
      { label: '신고 불가', value: '3가지', percent: 60 },
    ],
  },
  {
    slug: 'violation-building-removal-release',
    title: '양성화도 추인도 안 될 때: 원상복구 후 위반건축물 표기 해제 절차',
    seoTitle: '위반건축물 원상복구(철거) 후 건축물대장 표기 해제·말소 절차',
    description:
      '특별법 양성화와 추인이 모두 어려운 위반건축물을 원상복구(철거)하고 건축물대장의 위반건축물 표기를 해제(말소)하는 절차입니다. 위반 유형별 철거 범위, 제출 서류, 이행강제금 처리, 임대차·매매 분쟁 시 확인할 점을 정리했습니다.',
    category: '위반건축물',
    publishedAt: '2026-12-30',
    updatedAt: '2026-12-30',
    bars: violationReleaseBars,
  },
  {
    slug: 'retroactive-building-permit',
    title: '허가 없이 늘린 상가, 나중에 허가받을 수 있을까 (추인)',
    seoTitle: '추인허가 뜻과 절차, 허가 없이 늘린 상가 정리하기',
    description:
      '허가 없이 늘리거나 용도를 바꾼 상가를 뒤늦게 허가받는 추인의 뜻과 조건입니다. 지금 기준에 맞는지 보는 법, 진행 순서, 이행강제금과 벌금, 안 될 때의 방법을 정리했습니다.',
    category: '위반건축물',
    publishedAt: '2026-12-27',
    updatedAt: '2026-12-27',
    bars: retroactivePermitBars,
  },
  {
    slug: 'legalization-cost',
    title: '위반건축물 양성화 비용, 설계비보다 과태료를 먼저 보세요',
    seoTitle: '불법건축물(위반건축물) 양성화 비용: 설계비·과태료·견적 체크리스트 6가지',
    description:
      '공개된 불법건축물 양성화 설계비는 200만~500만 원이며 구청 신고 수수료는 없습니다. 여기에 이행강제금 5회분까지 과태료가 붙을 수 있습니다. 상황별 계산 예시, 견적 전 준비 서류와 물어볼 6가지 체크리스트를 정리했습니다.',
    category: '위반건축물',
    publishedAt: '2026-12-26',
    updatedAt: '2026-12-31',
    lawCheckedAt: '2026-12-31',
    bars: legalizationCostBars,
  },
  {
    slug: 'rooftop-balcony-legalization',
    title: '옥탑방과 베란다 확장도 양성화할 수 있을까',
    seoTitle: '옥탑방·베란다 확장 양성화 조건과 면적 계산',
    description:
      '허가 없이 올린 옥탑방, 지붕과 창을 단 베란다, 빌라 옥상 증축을 양성화할 수 있는 조건입니다. 늘린 면적을 어떻게 더하는지 다가구·다세대주택 예시로 계산했습니다.',
    category: '위반건축물',
    publishedAt: '2026-12-26',
    updatedAt: '2026-12-27',
    bars: [
      { label: '다세대, 한 세대', value: '85㎡까지', percent: 13 },
      { label: '단독주택', value: '165㎡까지', percent: 25 },
      { label: '다가구주택', value: '660㎡까지', percent: 100 },
    ],
  },
  {
    slug: 'shop-villa-legalization-parking',
    title: '근생빌라 양성화, 주차장 자리가 없을 때',
    seoTitle: '근생빌라 양성화 조건과 주차장 면제 조례',
    description:
      '근생빌라를 양성화하려면 주차장을 설치하거나 비용을 내야 합니다. 의무가 면제되는 경우, 서울 종로구와 강남구 조례, 주차장 말고도 맞춰야 할 조건을 정리했습니다.',
    category: '위반건축물',
    publishedAt: '2026-12-26',
    updatedAt: '2026-12-27',
    bars: [
      { label: '옥탑방 증축', value: '주차장 의무 없음', percent: 0 },
      { label: '방쪼개기', value: '의무 있음', percent: 100 },
      { label: '근생빌라', value: '의무 있음', percent: 100 },
    ],
  },
  {
    slug: 'penalty-or-legalization',
    title: '이행강제금을 계속 낼까, 양성화할까',
    seoTitle: '이행강제금 계속 낼까 양성화할까, 금액 비교',
    description:
      '양성화 과태료는 이행강제금 5회분까지이고 한 번으로 끝납니다. 부과 이력별 과태료와 그대로 둘 때 쌓이는 금액을 비교하고, 추인이나 철거가 나은 경우도 정리했습니다.',
    category: '위반건축물',
    publishedAt: '2026-12-26',
    updatedAt: '2026-12-27',
    bars: [
      { label: '양성화 과태료, 한 번', value: '1,500만 원', percent: 25 },
      { label: '그대로 5년, 연 2회', value: '3,000만 원', percent: 50 },
      { label: '그대로 10년, 연 2회', value: '6,000만 원', percent: 100 },
    ],
  },
  {
    slug: 'building-penalty-charge',
    title: '이행강제금 계산 방법과 2027년 2월부터 달라지는 점',
    seoTitle: '이행강제금 계산 방법, 부과 횟수와 2027년 개정',
    description:
      '위반건축물 이행강제금은 시가표준액의 50%에 위반면적과 위반별 비율을 곱해 계산합니다. 부과 횟수, 감경 사유, 2027년 2월 12일부터 바뀌는 내용을 정리했습니다.',
    category: '위반건축물',
    publishedAt: '2026-12-26',
    updatedAt: '2026-12-30',
  },
  {
    slug: 'mechanical-parking-removal',
    title: '노후 빌딩 기계식주차장 철거하고 자주식으로 바꾸는 조건과 절차',
    seoTitle: '기계식주차장 철거 조건과 자주식 전환 절차, 주차대수 1/2 완화',
    description:
      '설치 후 5년이 지나 노후·고장으로 못 쓰는 기계식주차장은 신고를 거쳐 철거하고 자주식으로 바꿀 수 있습니다. 지자체 조례의 2분의 1 완화 기준, 10대 규모 2단 기계식 계산 예시, 2.5m 주차구획 규격과 진행 절차를 정리했습니다.',
    category: '용도변경·대수선',
    publishedAt: '2026-12-30',
    updatedAt: '2026-12-30',
    bars: mechanicalParkingBars,
  },
  {
    slug: 'existing-building-elevator',
    title: '기존 건물에 엘리베이터 설치할 때: 외부 증축 vs 내부 계단실, 인허가와 기준',
    seoTitle: '기존 건물 엘리베이터 설치, 외부 증축·내부 계단실 인허가와 기준',
    description:
      '3~5층 상가·근린생활시설·다가구주택에 엘리베이터를 새로 설치할 때 외부 증축과 내부 설치의 차이, 증축·대수선 인허가 기준, 장애인용 승강기 면적 제외 특례와 주의점, 진행 순서와 비용 항목을 정리했습니다.',
    category: '용도변경·대수선',
    publishedAt: '2026-12-30',
    updatedAt: '2026-12-30',
    bars: elevatorAreaBars,
  },
  {
    slug: 'building-use-change',
    title: '건물 용도변경, 허가와 신고는 어떻게 다를까',
    seoTitle: '건물 용도변경 허가·신고 차이, 절차와 비용 항목',
    description:
      '지금 용도와 바꿀 용도를 고르면 허가인지 신고인지 알 수 있습니다. 시설군 표, 주차장 추가 기준, 용도변경 절차와 비용이 생기는 항목을 정리했습니다.',
    category: '용도변경·대수선',
    publishedAt: '2026-12-26',
    updatedAt: '2026-12-26',
    image: {
      src: '/project_img/optimized/42-790.webp',
      width: 790,
      height: 790,
      alt: '지상 6층 규모의 논현동 사옥 조감도',
      caption: '논현동 폼이공사옥(2015) 조감도. 업무시설은 8번 주거업무시설군에 속합니다.',
    },
  },
  {
    slug: 'floor-area-ratio-calculator',
    title: '건폐율과 용적률 계산: 내 땅에 얼마나 지을 수 있을까',
    seoTitle: '건폐율·용적률 계산기와 서울 용도지역별 기준',
    description:
      '대지면적과 용도지역을 넣으면 건축면적과 지상 연면적의 한도가 나옵니다. 서울 용도지역별 건폐율·용적률 표와 2028년 5월까지의 용적률 완화도 함께 정리했습니다.',
    category: '건축 규모',
    publishedAt: '2026-12-26',
    updatedAt: '2026-12-26',
    image: {
      src: '/project_img/optimized/60-790.webp',
      width: 790,
      height: 790,
      alt: '도로 모퉁이 땅에 계획한 창신동 근린생활시설 및 다가구 모형',
      caption: '종로구 창신동 근린생활시설 및 다가구(2017) 규모 검토 모형.',
    },
  },
  {
    slug: 'neighborhood-facility-types',
    title: '1종 근린생활시설과 2종 근린생활시설의 차이',
    seoTitle: '1종·2종 근린생활시설 차이와 업종별 면적 기준',
    description:
      '카페, 음식점, 의원, 학원, 사무실이 1종인지 2종인지 업종과 면적으로 정리했습니다. 근린생활시설을 원룸이나 주택으로 쓰면 생기는 문제도 설명합니다.',
    category: '용도변경·대수선',
    publishedAt: '2026-12-26',
    updatedAt: '2026-12-26',
    image: {
      src: '/project_img/optimized/85-790.webp',
      width: 790,
      height: 790,
      alt: '저층 상가 위에 주택을 올린 양주 덕계동 건물 조감도',
      caption: '양주시 덕계동 근생 및 도시형생활주택(2023) 조감도. 아래층이 근린생활시설입니다.',
    },
  },
  {
    slug: 'major-repair-scope',
    title: '대수선 범위와 허가·신고 기준',
    seoTitle: '대수선 범위 8가지와 허가·신고 차이',
    description:
      '내력벽, 기둥, 보, 계단, 외벽 마감재 공사가 대수선에 해당하는 기준을 정리했습니다. 허가와 신고가 갈리는 조건, 감리 대상, 인테리어 공사와의 차이도 설명합니다.',
    category: '용도변경·대수선',
    publishedAt: '2026-12-26',
    updatedAt: '2026-12-26',
    image: {
      src: '/project_img/optimized/69-790.webp',
      width: 790,
      height: 790,
      alt: '뉴수원관광호텔 리노베이션 조감도',
      caption: '뉴수원관광호텔 리노베이션(2000) 조감도. 지하 3층, 지상 8층, 11,570㎡.',
    },
  },
  {
    slug: 'building-demolition-permit-supervision',
    title: '건물 철거 전 꼭 확인할 해체허가와 해체신고 기준, 건축사 감리 절차',
    seoTitle: '건물 철거 해체허가·해체신고 기준과 건축사 상주감리 절차',
    description:
      '연면적 500㎡ 미만·높이 12m 미만·지상·지하 3개 층 이하 등 해체신고와 해체허가 기준, 해체계획서 심의, 허가권자 지정 상주감리, 석면 조사와 건축물대장 말소까지 정리했습니다.',
    category: '용도변경·대수선',
    publishedAt: '2026-12-30',
    updatedAt: '2026-12-30',
    bars: demolitionThresholdBars,
  },
  {
    slug: 'warehouse-building-permit',
    title: '물류창고 건축허가: 땅을 사기 전에 확인할 것',
    seoTitle: '물류창고 건축허가 조건, 용도지역·도로·소방 기준',
    description:
      '물류창고를 지을 수 있는 용도지역, 진입도로 너비, 방화구획과 스프링클러, 주차 기준을 여주 물류센터(49,664㎡) 실제 설계 수치와 함께 정리했습니다.',
    category: '창고·숙박',
    publishedAt: '2026-12-26',
    updatedAt: '2026-12-26',
    image: {
      src: '/project_img/optimized/91-790.webp',
      width: 790,
      height: 593,
      alt: '준공한 여주시 강천면 걸은리 물류센터',
      caption: '여주시 강천면 걸은리 물류센터. 2026년 6월 사용승인을 받았습니다.',
    },
  },
  {
    slug: 'serviced-residence-officetel-conversion',
    title: '생활형숙박시설(생숙) 오피스텔 용도변경: 2027년 말 유예 종료 전 확인할 4가지 관문',
    seoTitle: '생활형숙박시설 오피스텔 용도변경, 2027년 말 유예 전 4가지 관문',
    description:
      '2025년 9월 말까지 신청한 생활형숙박시설의 이행강제금 부과 유예가 2027년 말 끝납니다. 지구단위계획, 복도폭 완화 특례, 부설주차장, 소유자 동의의 4가지 관문과 숙박업 영업신고 비교, 건축사 사전 타당성 검토 항목을 정리했습니다.',
    category: '창고·숙박',
    publishedAt: '2026-12-30',
    updatedAt: '2026-12-30',
    bars: servicedResidenceCorridorBars,
  },
  {
    slug: 'seoul-lodging-remodeling-financing',
    title: '서울 숙박시설 리모델링·호스텔 전환, 어떤 자금으로 고치고 비용은 어디에 드나요',
    seoTitle: '서울 호스텔·호텔 리모델링 자금 구조, 관광기금·대출·공사비 정리',
    description:
      '2026년 서울 기존건물 숙박 전환·수선 허가 229곳의 규모 분포를 바탕으로 개인 건물주·운영사·펀드별 자금 출처와 관광진흥개발기금·금융권 대출 조건, 소방·주차·하수도원인자부담금 등 비용 구조를 정리했습니다.',
    category: '창고·숙박',
    publishedAt: '2026-12-30',
    updatedAt: '2026-12-30',
    bars: seoulLodgingSizeBars,
  },
  {
    slug: 'seoul-hostel-conversion-data',
    title: '서울에서 호스텔로 바뀐 건물, 허가 기록 117곳을 세어 봤습니다',
    seoTitle: '호스텔 용도변경 통계, 서울 117곳의 면적과 이전 용도',
    description:
      '2026년 1~11월 서울에서 처음 숙박시설이 된 건물 117곳의 면적, 위치, 이전 용도를 허가 기록으로 집계했습니다. 면적이 300㎡ 바로 아래에 몰린 모습과 그 면적에서 달라지는 소방 기준도 정리했습니다.',
    category: '창고·숙박',
    publishedAt: '2026-12-28',
    updatedAt: '2026-12-28',
    bars: hostelTrendBars,
  },
  {
    slug: 'hostel-hotel-conversion',
    title: '호스텔과 관광호텔 차이, 건물을 바꾸기 전에 볼 것',
    seoTitle: '호스텔 호텔 차이와 용도변경 조건',
    description:
      '호스텔, 소형호텔, 관광호텔의 객실 수와 시설 기준을 비교했습니다. 근린생활시설이나 사무실을 숙박시설로 바꿀 때 확인할 용도지역, 도로, 학교 거리, 소방 기준도 정리했습니다.',
    category: '창고·숙박',
    publishedAt: '2026-12-26',
    updatedAt: '2026-12-26',
    image: {
      src: '/project_img/optimized/81-790.webp',
      width: 790,
      height: 790,
      alt: '지상 26층 규모의 의정부역 생활형숙박시설 조감도',
      caption: '의정부역 생활형숙박시설(2022) 조감도. 지하 2층, 지상 26층, 266실.',
    },
  },
  {
    slug: 'farm-hut-rural-shelter',
    title: '농막과 농촌체류형 쉼터 차이, 설치 조건과 신고',
    seoTitle: '농막과 체류형 쉼터 차이, 면적·조건·신고 방법',
    description:
      '농막은 20㎡ 이하 창고이고 잠을 잘 수 없습니다. 농촌체류형 쉼터는 33㎡ 이하 임시숙소입니다. 땅 크기, 도로, 신고 조건과 농지전용 부담금 계산을 정리했습니다.',
    category: '주택',
    publishedAt: '2026-12-26',
    updatedAt: '2026-12-26',
    image: {
      src: '/project_img/optimized/87-790.webp',
      width: 790,
      height: 790,
      alt: '산기슭에 단독주택이 줄지어 선 화성시 남양읍 전원주택단지 조감도',
      caption: '화성시 남양읍 전원주택단지 조감도. 농지에 집을 지으려면 농지전용을 거쳐야 합니다.',
    },
  },
];

export const postPath = (post: PostMeta) => `/blog/${post.slug}`;

export const findPost = (slug: string | undefined): PostMeta | undefined =>
  posts.find((post) => post.slug === slug);

import type { PostBar, PostMeta } from './types.ts';

export type { PostMeta } from './types.ts';

// 아래 비교 수치는 본문의 PostBars에서 사용한다. 글 본문은 bodies.ts에서 불러온다.

/** 1㎡당 시가표준액 60만 원, 허가 없이 20㎡ 증축한 예시. 1회분 600만 원. */
export const legalizationCostBars: PostBar[] = [
  { label: '추인, 보통 1회분', value: '600만 원', percent: 20 },
  { label: '특별법, 이미 2회 냄', value: '1,800만 원', percent: 60 },
  { label: '특별법, 낸 적 없음', value: '3,000만 원', percent: 100 },
];

/** 1㎡당 시가표준액 60만 원, 20㎡를 위반한 상가의 이행강제금 1회분. */
export const retroactivePermitBars: PostBar[] = [
  { label: '용도만 바꿈', value: '120만 원', percent: 20 },
  { label: '신고 없이 늘림', value: '420만 원', percent: 70 },
  { label: '허가 없이 늘림', value: '600만 원', percent: 100 },
];

/** 서울에서 처음 숙박시설이 된 건물 수, 해마다 1~11월. */
export const hostelTrendBars: PostBar[] = [
  { label: '2024년', value: '11곳', percent: 9 },
  { label: '2025년', value: '40곳', percent: 34 },
  { label: '2026년', value: '117곳', percent: 100 },
];

/** 2026년 1~11월 서울 기존건물 숙박 전환·수선(용도변경·증축·대수선, 신축 제외) 229곳의 연면적 분포. */
export const seoulLodgingSizeBars: PostBar[] = [
  { label: '1,000㎡ 미만(소형)', value: '161곳 (70%)', percent: 100 },
  { label: '1,000~3,000㎡', value: '42곳 (18%)', percent: 26 },
  { label: '3,000㎡ 이상(중·대형)', value: '26곳 (11%)', percent: 16 },
];

/** 서울 제2종일반주거지역 200㎡ 땅의 기존 4층 상가(지상 480㎡, 용적률 240%) 선택지별 지상 연면적. */
export const oldBuildingAreaBars: PostBar[] = [
  { label: '기본 기준 신축 (200%)', value: '400㎡', percent: 80 },
  { label: '대수선 유지 (240%)', value: '480㎡', percent: 96 },
  { label: '한시 완화 신축 (250%)', value: '500㎡', percent: 100 },
];

/** 서울 제1종일반주거지역(조례 용적률 150%, 법정 상한 200%) 기준. */
export const buildingAgreementBars: PostBar[] = [
  { label: '기본 용적률', value: '150%', percent: 75 },
  { label: '협정 20% 완화', value: '180%', percent: 90 },
  { label: '국토계획법 상한', value: '200%', percent: 100 },
];

/** 1㎡당 시가표준액 60만 원, 허가 없이 20㎡ 증축(1회분 600만 원)을 시정한 시점별 이행강제금. */
export const violationReleaseBars: PostBar[] = [
  { label: '부과 전 원상복구', value: '0원', percent: 0 },
  { label: '1회 부과 뒤 복구', value: '600만 원', percent: 33 },
  { label: '3회 부과 뒤 복구', value: '1,800만 원', percent: 100 },
];

/** 서울 업무시설 1,000㎡(2단 기계식 10대)를 철거할 때 필요한 자주식 주차 대수. */
export const mechanicalParkingBars: PostBar[] = [
  { label: '철거 전, 기계식', value: '10대', percent: 100 },
  { label: '조례 1/2 완화 후', value: '5대', percent: 50 },
  { label: '2.5m 폭, 현장 4대만 가능', value: '4대(1대 부족)', percent: 40 },
];

/** 기존 건물에 엘리베이터를 설치할 때 건축면적·바닥면적 산입 여부. */
export const elevatorAreaBars: PostBar[] = [
  { label: '장애인용 승강로', value: '면적 제외', percent: 0 },
  { label: '앞쪽 승강장', value: '면적 산입', percent: 100 },
  { label: '일반 승강로', value: '면적 산입', percent: 100 },
];

/** 건물 철거 전 확인하는 연면적 기준(500㎡ 기준 비율). */
export const demolitionThresholdBars: PostBar[] = [
  { label: '상가 기관석면조사', value: '50㎡ 이상', percent: 10 },
  { label: '주택 기관석면조사', value: '200㎡ 이상', percent: 40 },
  { label: '해체허가(연면적)', value: '500㎡ 이상', percent: 100 },
];

/** 오피스텔 복도 유효너비 기준. */
export const servicedResidenceCorridorBars: PostBar[] = [
  { label: '편복도(한쪽 거실)', value: '1.2m 이상', percent: 67 },
  { label: '생숙 완화 특례(양쪽 거실)', value: '1.5m 이상', percent: 83 },
  { label: '일반 오피스텔(양쪽 거실)', value: '1.8m 이상', percent: 100 },
];

/** 신축 총예산 구성 예시(순수 시공비 100 기준 부대비용 비중 비교). */
export const designFeeCostBars: PostBar[] = [
  { label: '설계·협력설계·감리비', value: '약 7~12%', percent: 35 },
  { label: '측량·지반·인입·취득세 등 부대비', value: '약 15~20%', percent: 65 },
  { label: '순수 시공비 외 합계(예비비 포함)', value: '약 20~30%', percent: 100 },
];

/** 카페·일반음식점 용도변경 시 면적별 핵심 규제 기준(300㎡ 기준 비율). */
export const cafeConversionThresholdBars: PostBar[] = [
  { label: '장애인편의시설(매개시설)', value: '50㎡ 이상', percent: 17 },
  { label: '다중이용업소(지하 / 지상2층+)', value: '66㎡ / 100㎡', percent: 33 },
  { label: '1종→2종 근생 · 편의시설 확대', value: '300㎡ 이상', percent: 100 },
];

/** 건축 공사감리 유형별 주요 면적 기준(5,000㎡ 기준 비율). */
export const supervisionThresholdBars: PostBar[] = [
  { label: '직영 시공 제한 · 지정감리 경계', value: '200㎡', percent: 10 },
  { label: '연속 5개 층 이상 상주감리', value: '3,000㎡', percent: 60 },
  { label: '일반 건축물 상주감리', value: '5,000㎡', percent: 100 },
];

/** 국내 AI 건축 규모검토 주요 서비스의 단건·구독 진입 가격대(랜드북 Pro 월 25.9만 원 기준 비율). */
export const aiArchitecturePricingBars: PostBar[] = [
  { label: '플렉시티 스탠다드 (단건)', value: '19,800원', percent: 8 },
  { label: '밸류맵 AI (단건 DWG)', value: '약 5만 원', percent: 19 },
  { label: '랜드북 Plus / Pro (월)', value: '8.9~25.9만 원', percent: 100 },
];

/** 국토교통부 시행령 입법예고안(2026-11-27) 기준 최초 부과 이후 연차별 이행강제금 가중 비율. */
export const buildingAct2027Bars: PostBar[] = [
  { label: '다음 해 (1년 차)', value: '+10% 가중', percent: 20 },
  { label: '2년 차', value: '+20% 가중', percent: 40 },
  { label: '3년 차부터', value: '+50% 가중', percent: 100 },
];

/** 건축주 직영 시공 제한 연면적 기준 변천(건설산업기본법 제41조, 2018년 6월 개정 전·후). */
export const constructionDeliveryBars: PostBar[] = [
  { label: '현행 직영 한도(전 용도)', value: '200㎡ 이하', percent: 30 },
  { label: '옛 비주거 기준(2018년 폐지)', value: '495㎡ 이하', percent: 75 },
  { label: '옛 주거 기준(2018년 폐지)', value: '661㎡ 이하', percent: 100 },
];

/** 용도별 바닥 설계 활하중(Live Load) 비교(20 kN/㎡ 기준 비율). */
export const dataCenterLoadBars: PostBar[] = [
  { label: '일반 오피스 (사무실)', value: '2.5~3.0 kN/㎡', percent: 15 },
  { label: '일반 물류창고 · 전산실', value: '10~15 kN/㎡', percent: 70 },
  { label: 'AI 고밀도 랙 · UPS · 배터리실', value: '15~20 kN/㎡+', percent: 100 },
];

/** 공공건축 발주 전 필수 절차 및 설계공모 의무 기준(설계비 추정가격 5억 원 기준 비율). */
export const publicArchitectureThresholdBars: PostBar[] = [
  { label: '공공건축심의(건축기획)', value: '5천만 원 이상', percent: 10 },
  { label: '사전검토 · 설계공모 우선 적용', value: '1억 원 이상', percent: 20 },
  { label: '공모 미적용 시 중앙건축위 심의', value: '5억 원 이상', percent: 100 },
];

/** 서울 4층 노후 꼬마빌딩(연면적 450㎡, 현 시세 40억 원) 밸류애드(총 투입 46.6억 원) 전후 자산가치 비교 예시(Cap Rate 3.0% 가정). */
export const smallBuildingValueAddBars: PostBar[] = [
  { label: '리모델링 전 자산가치', value: '40.0억 원', percent: 73 },
  { label: '총 투입원가 (매입+공사·부대)', value: '46.6억 원', percent: 85 },
  { label: '밸류애드 후 환산가치 (Cap 3.0%)', value: '54.6억 원', percent: 100 },
];

/** 제로에너지건축물(ZEB)·녹색건축 인증별 용적률·높이 최대 완화 비율(최대 15% 한도 기준). */
export const greenRemodelingZebBars: PostBar[] = [
  { label: '녹색건축 최우수 (G-SEED)', value: '최대 6% 완화', percent: 40 },
  { label: 'ZEB 5등급 (자립률 20%+)', value: '최대 11% 완화', percent: 73 },
  { label: 'ZEB 1·플러스·중첩 상한', value: '최대 15% 완화', percent: 100 },
];

/** 병의원 개원·용도변경 시 주요 면적 기준(600㎡ 기준 비율). */
export const clinicHospitalThresholdBars: PostBar[] = [
  { label: '의료시설 직통계단 2개소(층)', value: '200㎡ 이상', percent: 33 },
  { label: '의원 장애인편의 확대·설계 의무', value: '500㎡ 이상', percent: 83 },
  { label: '병원급 전층 스프링클러', value: '600㎡ 이상', percent: 100 },
];

/** 제3종일반주거지역(서울 조례 기본 250%, 국토계획법 법정 상한 300%) 기준 정비방식별 용적률 상한 비교. */
export const smallScaleRedevelopmentBars: PostBar[] = [
  { label: '개별 신축 (서울 3종 기본)', value: '250%', percent: 56 },
  { label: '소규모정비 특례 (법정상한 120%)', value: '360%', percent: 80 },
  { label: '노후계획도시 특례 (법정상한 150%)', value: '450%', percent: 100 },
];

/** 시니어 시설(데이케어센터·요양시설) 인허가 시 핵심 면적 기준(600㎡ 기준 비율). */
export const seniorFacilityThresholdBars: PostBar[] = [
  { label: '주·야간보호 최소 전용면적', value: '90㎡ 이상', percent: 15 },
  { label: '3층 이상 직통계단 2개소', value: '200㎡ 이상', percent: 33 },
  { label: '간이·정식 스프링클러(이용)', value: '300 / 600㎡', percent: 100 },
];

/** 2026년 12월 시행 위반건축물 양성화 시 유형별 추가 요건·검토 범위 비교. */
export const redevelopmentLegalizationBars: PostBar[] = [
  { label: '베란다·옥탑방 (증축 면적만)', value: '과태료·설계비', percent: 35 },
  { label: '근생빌라 (호실 전체·최초 포함)', value: '+ 주차장·소방', percent: 75 },
  { label: '정비구역 내 근생빌라', value: '+ 구청·조합 확인', percent: 100 },
];

/** 용도변경 유형별 비용이 커지는 단계 비교. */
export const buildingUseChangeCostBars: PostBar[] = [
  { label: '같은 시설군 (기재내용 변경)', value: '도면·접수 중심', percent: 25 },
  { label: '신고·허가 (500㎡ 미만·무공사)', value: '사용승인 생략', percent: 55 },
  { label: '주차·소방·구조·하수도 동반', value: '공사비·부담금 추가', percent: 100 },
];

/** 목록에 나오는 순서 */
export const posts: PostMeta[] = [
  {
    slug: 'hostel-vs-gosiwon-conversion-profitability',
    title: '고시원보다 수익 높다는 호스텔, 실제 운영자가 후회하는 이유: 월 3% 수익률 계산·객실 평면·인허가 체크리스트',
    cardTitle: '호스텔 vs 고시원 수익률과 용도변경 함정',
    seoTitle: '호스텔 vs 고시원 수익률·투자금 역산(월 3% 기준)과 용도변경·인허가·객실 평면 설계 체크리스트',
    description:
      '고시원보다 돈을 잘 번다는 말만 듣고 권리금 3억 호스텔을 인수하거나 50평 건물을 용도변경했다가 후회하는 이유를 숫자와 건축법으로 정리했습니다. 월 3% 수익률 역산 공식, 25평 권리금 매물 vs 50평 2실·4실 평면 비교, 2022년 개정 서울 고시원 조례의 되돌릴 수 없는 함정, 계약 전 인허가 6대 점검표까지 확인하세요.',
    category: '창고·숙박',
    publishedAt: '2027-01-02',
    updatedAt: '2027-01-02',
    lawCheckedAt: '2027-01-02',
  },
  {
    slug: 'gangnam-violation-cost-comparison',
    title: '강남구 위반건축물 5종 비용 비교: 뜯는 게 쌀까, 과태료 내고 양성화·추인하는 게 이득일까?',
    cardTitle: '강남구 위반건축물 5종 비용 비교',
    seoTitle: '강남구 위반건축물 5종 비용 비교: 원상복구 vs 양성화·추인허가·이행강제금 실계산',
    description:
      '강남구 6개 동 건축물대장 17,694동 표본과 단속 분포를 익명화한 가상 케이스 5종(다가구·단독 165~330㎡·근생빌라·다세대·꼬마빌딩)으로 2026년 시가표준액, 설계비, 강남구 주차장 설치비용, 원상복구비, 2027년 2월 개정 이행강제금을 비교했습니다.',
    category: '위반건축물',
    publishedAt: '2027-01-02',
    updatedAt: '2027-01-02',
    lawCheckedAt: '2027-01-02',
  },
  {
    slug: 'building-use-change-documents-procedure',
    title: '건축물 용도변경 필요 서류·행정 절차·처리기간 총정리: 세움터 접수부터 사용승인·건축물대장 전환까지',
    cardTitle: '용도변경 필요 서류와 행정 절차 총정리',
    seoTitle: '건축물 용도변경 필요 서류·행정 절차·처리기간(건축법 제19조·시행규칙 제12조의2·세움터)',
    description:
      '건축물 용도변경 허가·신고·건축물대장 기재내용 변경별 신청 서식(별지 제1호의4·제6호·제15호), 변경 후 평면도·방화·설비 도서, 임차인 소유자 동의 서류, 세움터 6단계 행정 절차와 법정 처리기간(5일·7일·15~50일), 사용승인 생략 기준을 법적 근거와 함께 정리했습니다.',
    category: '용도변경·대수선',
    publishedAt: '2027-01-02',
    updatedAt: '2027-01-02',
    lawCheckedAt: '2027-01-02',
  },
  {
    slug: 'legalization-completion-date-proof',
    title: '2023년 12월 31일 이전 완공·주거사용 입증 실무 가이드: 항공사진·재산세·공공요금·건축사 현장조사서',
    cardTitle: '2023년 말 이전 완공·주거사용 입증 방법',
    seoTitle: '위반건축물 양성화 2023년 12월 31일 이전 완공·주거사용 입증(항공사진·재산세·공공요금·현장조사서)',
    description:
      '특정건축물 양성화(2026.12.17~2028.06.16)의 첫 관문인 2023년 12월 31일 이전 완공·주거사용 입증 방법을 정리했습니다. 국토정보플랫폼 시계열 항공사진, 재산세 과세내역, 전기·가스·수도 고지서, 공사계약서·이체내역, 근생빌라 주거사용 입증과 건축사 현장조사서 실무 기준까지 확인하세요.',
    category: '위반건축물',
    publishedAt: '2027-01-01',
    updatedAt: '2027-01-01',
    lawCheckedAt: '2027-01-01',
  },
  {
    slug: 'villa-common-area-legalization-consent',
    title: '다세대·빌라 집합건물 옥탑방·베란다·공용부분 양성화 동의율과 이웃 일조·경계 분쟁 대응',
    cardTitle: '빌라 공용부분 양성화 동의율과 일조·경계 분쟁',
    seoTitle: '다세대·빌라 공용부분(옥탑방·베란다) 양성화 집합건물법 동의율(2/3·3/4·4/5)과 일조·경계 분쟁',
    description:
      '다세대주택(빌라) 옥탑방·베란다·필로티 등 전용부분과 공용부분 구분, 85㎡ 면적 안분 합산 규칙, 현행 집합건물법 관리단 결의 정족수(집회 2/3·서면 3/4·권리변동 4/5), 인접 대지 경계 침범·민법 0.5m 이격·이웃 일조권 건축위원회 심의 보완 포인트를 정리했습니다.',
    category: '위반건축물',
    publishedAt: '2027-01-01',
    updatedAt: '2027-01-01',
    lawCheckedAt: '2027-01-01',
  },
  {
    slug: 'violation-corrective-order-penalty-timeline',
    title: '위반건축물 적발·시정명령 대응 타임라인: 의견제출·이행강제금 감경·분납·유예·매수인 승계',
    cardTitle: '위반건축물 적발·시정명령 대응 타임라인',
    seoTitle: '위반건축물 적발·시정명령 대응 타임라인: 의견제출·이행강제금 감경·분납·유예·매수인 승계·계산기',
    description:
      '위반건축물 적발부터 사전통지·의견제출, 시정명령·대장 표기, 문서 계고, 이행강제금 부과·강제징수까지 6단계 타임라인을 정리했습니다. 60㎡ 이하 1/2 부과, 소유권 변경·임차인·30㎡ 이하 75% 감경, 분할납부·유예, 매수인 승계, 특별법 양성화 전환 시점과 이행강제금 계산기까지 한 번에 확인하세요.',
    category: '위반건축물',
    publishedAt: '2027-01-01',
    updatedAt: '2027-01-01',
    lawCheckedAt: '2027-01-01',
  },
  {
    slug: 'violation-legalization-tax-ordinance',
    title: '불법건축물(위반건축물) 양성화 후 세금 변화(1가구 2주택·종부세·취득세)와 서울시 자치구 조례 확인 기준',
    cardTitle: '양성화 후 세금 변화와 서울시 자치구 조례',
    seoTitle: '위반건축물 양성화 후 세금(근생빌라 1가구 2주택·양도세·종부세·취득세)과 서울 자치구 조례',
    description:
      '근생빌라·무단증축 위반건축물을 양성화할 때 바뀌는 주택 수(1가구 2주택), 양도소득세, 종합부동산세, 취득세 정산 구조와 특정건축물 특별조치법의 지자체 위임 조례(단독 330㎡ 확대, 종로구 제1855호 부설주차장 특례) 확인 방법을 정리했습니다.',
    category: '위반건축물',
    publishedAt: '2027-01-01',
    updatedAt: '2027-01-01',
    lawCheckedAt: '2027-01-01',
  },
  {
    slug: 'development-permit-guide',
    title: '개발행위허가 대상과 용도지역별 면적 기준(5천·1만·3만㎡): 토지 형질변경·연접개발·건축허가 의제처리',
    cardTitle: '개발행위허가 대상·면적 기준과 의제처리',
    seoTitle: '개발행위허가 대상·용도지역별 면적 기준(5천·1만·3만㎡)·연접개발·건축허가 의제처리',
    description:
      '국토계획법 제56조 개발행위허가 5대 대상과 경미한 행위, 시행령 제55조 용도지역별 토지 형질변경 최대 면적(5,000㎡·10,000㎡·30,000㎡ 미만), 연접개발 제한, 건축허가 시 의제처리 순서와 토지 매입 전 체크리스트를 정리했습니다.',
    category: '건축 법령',
    publishedAt: '2027-01-01',
    updatedAt: '2027-01-01',
    lawCheckedAt: '2027-01-01',
    image: {
      src: '/project_img/optimized/74-790.webp',
      width: 790,
      height: 790,
      alt: '2022 여주시 물류창고 신축공사 조감도',
      caption: '을지건축의 2022 여주시 물류창고(51,117㎡) 설계 사례. 비도시지역 부지는 개발행위허가·진입도로 검토가 선행됩니다.',
    },
  },
  {
    slug: 'balcony-attic-piloti-area-exclusion',
    title: '다락·발코니·필로티·옥탑 바닥면적 제외 기준과 가중평균높이 계산기',
    cardTitle: '다락·발코니·필로티 면적 제외 기준',
    seoTitle: '다락·발코니·필로티·옥탑 바닥면적 제외 기준(시행령 제119조)과 계산기',
    description:
      '건축법 시행령 제119조에 따른 다락(평지붕 1.5m·경사지붕 1.8m 가중평균높이), 발코니(외벽 길이×1.5m 공제), 필로티(공중통행·주차 전용), 옥탑(건축면적 1/8·사업계획승인 공동주택 1/6) 바닥면적·층수 제외 기준과 위반건축물 주의점을 계산기와 함께 정리했습니다.',
    category: '건축 규모',
    publishedAt: '2026-12-31',
    updatedAt: '2026-12-31',
    lawCheckedAt: '2026-12-31',
    image: {
      src: '/post_img/covers/balcony-attic-piloti-area-exclusion.webp',
      width: 716,
      height: 537,
      alt: '박공지붕 아래 다락과 발코니, 필로티 주차장을 드러낸 주택 단면 모형',
      caption: '지붕 아래부터 기둥 사이까지 바닥면적을 따로 검토할 공간을 한눈에 보여 줍니다. (AI 생성 이미지)',
    },
  },
  {
    slug: 'mixed-use-house-capital-gains-tax-design',
    title: '상가주택(겸용주택) 양도세와 건축설계: 주택·상가 면적 비율, 공용면적 귀속, 다가구 4개 층 주의점',
    cardTitle: '상가주택 양도세와 주택·상가 면적 설계',
    seoTitle: '상가주택(겸용주택) 양도세 12억 초과 안분 기준과 주택·상가 면적 설계 체크리스트',
    description:
      '소득세법 시행령 제154조·제160조에 따른 겸용주택 12억 이하 전체 비과세 vs 12억 초과 주택·상가 안분 과세 기준, 계단실·옥탑·지하 공용면적의 귀속 원칙, 2026년 11월 개정 다가구주택 4개 층·1,000㎡ 미만 기준과의 연계 설계 포인트를 정리했습니다.',
    category: '주택',
    publishedAt: '2026-12-31',
    updatedAt: '2026-12-31',
    lawCheckedAt: '2026-12-31',
    image: {
      src: '/post_img/covers/mixed-use-house-capital-gains-tax-design.webp',
      width: 716,
      height: 537,
      alt: '모퉁이 점포 위로 두 개 층에 주거 공간을 배치한 상가주택 모형',
      caption: '저층 상가와 위층 주택이 한 건물에 들어선 예시입니다. (AI 생성 이미지)',
    },
  },
  {
    slug: 'academy-use-change-500sqm-checklist',
    title: '학원 용도변경 500㎡ 기준과 개원 체크리스트: 2종 근생 vs 교육연구시설, 직통계단·복도·장애인편의시설',
    cardTitle: '학원 용도변경 500㎡ 기준과 체크리스트',
    seoTitle: '학원 용도변경 500㎡ 기준: 2종 근생 vs 교육연구시설·직통계단·복도·장애인편의시설',
    description:
      '같은 건물 내 학원 바닥면적 합계 500㎡ 미만(제2종 근린생활시설)과 500㎡ 이상(교육연구시설) 구분, 공용면적 합산 기준, 3층 이상 거실 200㎡ 직통계단 2개소, 복도 유효너비, 장애인편의시설, 교육지원청 학원 등록과 임대차 계약 전 체크리스트를 정리했습니다.',
    category: '용도변경·대수선',
    publishedAt: '2026-12-31',
    updatedAt: '2026-12-31',
    lawCheckedAt: '2026-12-31',
    image: {
      src: '/post_img/covers/academy-use-change-500sqm-checklist.webp',
      width: 716,
      height: 537,
      alt: '교탁과 칠판을 향해 책상을 배치한 학원 강의실 모형',
      caption: '상가 내부를 강의실로 바꾼 모습을 가정했습니다. (AI 생성 이미지)',
    },
  },
  {
    slug: 'narrow-road-blind-land-building-permit',
    title: '4m 미만 좁은 도로·맹지 건축허가 기준: 막다른 도로 너비, 현황도로 지정, 건축선 후퇴와 해결 방법',
    cardTitle: '좁은 도로·맹지 건축허가와 현황도로',
    seoTitle: '좁은 도로·맹지 건축허가 기준: 막다른 도로 너비·현황도로·건축선 후퇴·건축협정',
    description:
      '건축법 제44조(4m 도로 2m 접도), 시행령 제3조의3(막다른 도로 길이별 2m·3m·6m/4m 너비), 제45조(현황도로 지정과 이해관계인 동의 예외·대법원 2017두50843 취지), 제46조(4m 미만 도로 중심선 후퇴 및 대지면적 제외)와 맹지 해결 대안을 정리했습니다.',
    category: '건축 규모',
    publishedAt: '2026-12-31',
    updatedAt: '2026-12-31',
    lawCheckedAt: '2026-12-31',
    image: {
      src: '/post_img/covers/narrow-road-blind-land-building-permit.webp',
      width: 716,
      height: 537,
      alt: '건물이 밀집한 골목 끝에 나무색 주택이 있는 모형',
      caption: '골목에서 대지로 이어지는 진입 경로를 위에서 본 모습입니다. (AI 생성 이미지)',
    },
  },
  {
    slug: 'building-approval-final-inspection-checklist',
    title: '건축물 사용승인(준공) 특검 절차와 보완 톱10, D-30 체크리스트',
    cardTitle: '사용승인(준공) 특검 절차와 보완 톱10',
    seoTitle: '건축물 사용승인(준공) 업무대행(특검) 절차·보완 톱10·경미한 설계변경·D-30 체크리스트',
    description:
      '건축법 제22조 사용승인, 제27조 현장조사·검사 업무대행(준공 특검), 제16조 경미한 설계변경 일괄신고 범위(바닥면적 50㎡·연면적 10%·높이·위치 1m)와 현장에서 가장 많이 지적되는 준공 보완 톱10, D-30 준비 체크리스트를 정리했습니다.',
    category: '공사감리',
    publishedAt: '2026-12-31',
    updatedAt: '2026-12-31',
    lawCheckedAt: '2026-12-31',
    image: {
      src: '/project_img/optimized/43-790.webp',
      width: 790,
      height: 790,
      alt: '거리에서 올려다본 군자역 상업시설의 유리 외벽',
      caption: '을지건축의 군자역 상업시설(2012). 지하 1층, 지상 11층 규모입니다.',
    },
  },
  {
    slug: 'seismic-structural-engineer-requirements',
    title: '내진설계 대상과 건축구조기술사 협력 의무: 2층·200㎡ 기준부터 3층 필로티·수직증축 보강까지',
    cardTitle: '내진설계 대상과 구조기술사 협력 의무',
    seoTitle: '내진설계 대상과 건축구조기술사 협력 의무 기준(3층 필로티·6층·수직증축)',
    description:
      '건축법 제48조·시행령 제32조에 따른 구조안전 확인·내진설계 대상(2층 이상·200㎡ 이상·목구조 3층·500㎡·모든 주택)과 시행령 제91조의3 건축구조기술사 협력 의무(6층 이상·특수구조·다중이용·3층 이상 필로티), 기존 건물 수직증축 구조안전진단·내진보강 비용 변수를 정리했습니다.',
    category: '건축 규모',
    publishedAt: '2026-12-31',
    updatedAt: '2026-12-31',
    lawCheckedAt: '2026-12-31',
    image: {
      src: '/post_img/covers/seismic-structural-engineer-requirements.webp',
      width: 716,
      height: 537,
      alt: '콘크리트 골조에 검은색 X자 가새를 설치한 구조 모형',
      caption: '기둥과 보 사이에 대각선 보강재를 둔 예시입니다. (AI 생성 이미지)',
    },
  },
  {
    slug: 'building-permit-vs-notification-seumter',
    title: '건축허가 vs 건축신고 차이: 세움터 접수·처리기간·설계·감리·착공신고와 건축심의 보완 포인트',
    cardTitle: '건축허가와 건축신고의 차이와 절차',
    seoTitle: '건축허가 vs 건축신고 기준·절차 비교(세움터·처리기간·설계·감리·건축심의)',
    description:
      '건축법 제11조 건축허가와 제14조 건축신고(85㎡ 이내 증·개·재축, 비도시 200㎡·3층 미만, 100㎡ 이하 신축, 소규모 대수선)의 기준과 세움터 접수·처리기간·건축사 설계·공사감리·착공신고 차이, 건축위원회·경관심의 단골 보완 포인트를 정리했습니다.',
    category: '건축 법령',
    publishedAt: '2026-12-31',
    updatedAt: '2026-12-31',
    lawCheckedAt: '2026-12-31',
    image: {
      src: '/post_img/covers/building-permit-vs-notification-seumter.webp',
      width: 716,
      height: 537,
      alt: '도면과 서류 위에 놓인 건물 모형과 나무 도장',
      caption: '건축허가와 신고를 위해 도면과 서류를 준비하는 과정을 표현했습니다. (AI 생성 이미지)',
    },
  },
  {
    slug: 'shop-house-parking-circulation-planning',
    title: '상가주택 주차대수 계산과 1층 상가 설계·동선 분리: 층고·전기·배기덕트부터 소음·냄새 차단까지',
    cardTitle: '상가주택 주차 계산과 1층 상가 설계',
    seoTitle: '상가주택 복합용도 주차대수 합산 계산과 1층 카페·음식점 설계·동선 분리',
    description:
      '주차장법 시행령 별표 1과 서울시 주차장 조례 기준 복합용도 상가주택(근생 134㎡당 1대 + 다가구·다세대) 주차대수 합산·소수점 계산과 1층 상가 면적별 비교표, 카페·음식점 임대를 고려한 층고·전기·그리스트랩·배기덕트 스펙과 상가·주거 동선 분리 계획을 정리했습니다.',
    category: '주택',
    publishedAt: '2026-12-31',
    updatedAt: '2026-12-31',
    lawCheckedAt: '2026-12-31',
    image: {
      src: '/post_img/covers/shop-house-parking-circulation-planning.webp',
      width: 716,
      height: 537,
      alt: '상가 출입구와 주차 구획 세 면, 계단실을 위에서 본 모형',
      caption: '상가주택 1층의 보행 동선과 차량 진입 공간을 함께 살펴보는 예시입니다. (AI 생성 이미지)',
    },
  },
  {
    slug: 'rc-exterior-insulation-thermal-bridge-condensation',
    title: '철근콘크리트(RC) 외단열과 열교·결로 차단 디테일: 중부2지역 열관류율·TDR 기준과 평지붕 이중 방수',
    cardTitle: 'RC 외단열·열교·결로 차단과 평지붕 방수',
    seoTitle: 'RC 외단열 vs 내단열·중단열 비교, 열교 차단·결로 방지 TDR과 평지붕 역전지붕 방수',
    description:
      '철근콘크리트(RC) 외단열·내단열·중단열 비교, 중부2지역 열관류율과 결로 방지 설계기준(지역Ⅱ TDR), 기초·발코니·파라펫·창호·화스너 5대 열교 취약 부위 차단 디테일, 평지붕 외단열(역전지붕 vs 정지붕)·구배·2단 드레인 이중 방수 체크리스트를 정리했습니다.',
    category: '건축 규모',
    publishedAt: '2026-12-31',
    updatedAt: '2026-12-31',
    lawCheckedAt: '2026-12-31',
    image: {
      src: '/post_img/covers/rc-exterior-insulation-thermal-bridge-condensation.webp',
      width: 716,
      height: 537,
      alt: '평지붕 가장자리의 단열재와 방수층을 드러낸 단면 모형',
      caption: '외벽과 지붕이 만나는 모서리를 확대한 개념도입니다. (AI 생성 이미지)',
    },
  },
  {
    slug: 'design-ve-cost-reduction-without-quality-loss',
    title: '시공사 견적이 예산을 15~25% 넘었을 때: 품질을 지키는 설계 VE 공사비 절감 실무',
    cardTitle: '견적이 예산을 넘었을 때, 설계 VE 실무',
    seoTitle: '설계 VE 공사비 절감 실무: 지하·구조·창호·외장·설비 조정과 절대 줄이면 안 되는 4대 항목',
    description:
      '실시설계 완료 후 시공사 견적이 목표 예산보다 15~25% 초과했을 때 건물 품질과 법규 성능을 유지하며 공사비를 조정하는 설계 VE(건설기술 진흥법 시행령 제75조) 실무를 정리했습니다. 5대 절감 레버 비교표, 도급·직영 입찰 시 물량산출서 범위, 절대 줄이면 안 되는 4대 항목(방수·단열·구조·배수) 체크리스트까지 확인하세요.',
    category: '설계비·계약',
    publishedAt: '2026-12-31',
    updatedAt: '2026-12-31',
    lawCheckedAt: '2026-12-31',
    image: {
      src: '/post_img/covers/design-ve-cost-reduction-without-quality-loss.webp',
      width: 716,
      height: 537,
      alt: '주택 모형 주변에 놓인 석재와 나무 마감재 견본, 계산기',
      caption: '마감재를 바꿨을 때 공사비와 품질이 어떻게 달라질지 비교하는 모습입니다. (AI 생성 이미지)',
    },
  },
  {
    slug: 'construction-loan-progress-documents',
    title: '건축자금·기성고 대출 단계별 필수 서류: 착공 심사부터 기성 청구·담보전환까지',
    cardTitle: '건축자금·기성고 대출 단계별 필수 서류',
    seoTitle: '건축자금(기성고 대출) 단계별 필수 서류와 집행 지연 5대 원인·계약 전 체크리스트',
    description:
      '신축·리모델링 건축자금(시설자금·기성고 대출)을 받을 때 건축사·시공사·감리자가 준비해야 하는 착공 심사, 기성고 청구, 준공·담보전환 단계별 필수 서류를 정리했습니다. 자금 집행 지연 5가지 원인과 금융기관 사전 심사 체크리스트까지 확인하세요.',
    category: '설계비·계약',
    publishedAt: '2026-12-31',
    updatedAt: '2026-12-31',
    lawCheckedAt: '2026-12-31',
    image: {
      src: '/post_img/covers/construction-loan-progress-documents.webp',
      width: 716,
      height: 537,
      alt: '공정표 위에 놓인 골조 공사 현장 모형과 동전',
      caption: '공사 진행 단계에 따라 필요한 자금을 표현했습니다. (AI 생성 이미지)',
    },
  },
  {
    slug: 'design-contract-termination-copyright-dispute',
    title: '건축설계 계약 중도해지 기성 정산, 도면 저작권, 오류·지연 책임 분담 기준',
    cardTitle: '설계 중도해지·저작권·오류 책임 분담',
    seoTitle: '건축설계 계약 중도해지 기성고 정산·도면 저작권·설계자·시공사·감리자 책임 분담',
    description:
      '건축설계 계약 중도해지 시 단계별 기성고 정산 기준(민법 제673조·제689조·설계표준계약서), 저작권법 제4조 건축저작물 이용 허락과 2차 변경 동의 범위, 실시설계 오류·인허가 지연 시 설계자·시공사·감리자 책임 분담과 분쟁 예방 증빙 체크리스트를 정리했습니다.',
    category: '설계비·계약',
    publishedAt: '2026-12-31',
    updatedAt: '2026-12-31',
    lawCheckedAt: '2026-12-31',
    image: {
      src: '/post_img/covers/design-contract-termination-copyright-dispute.webp',
      width: 716,
      height: 537,
      alt: '두 쪽으로 나뉜 주택 모형과 설계도, 만년필',
      caption: '도면과 모형을 나누어 설계 계약이 중간에 끝난 상황을 표현했습니다. (AI 생성 이미지)',
    },
  },
  {
    slug: 'slope-site-retaining-wall-soil-survey',
    title: '경사지 건축 지표면 가중평균(3m 기준), 옹벽 축조신고(2m), 지반조사·인입비 체크리스트',
    cardTitle: '경사지 지표면·옹벽·지반조사 체크리스트',
    seoTitle: '경사지 건축 지표면 3m 가중평균·옹벽 2m 신고·보링 지반조사·기반시설 인입비 일정표',
    description:
      '경사지 건축 시 건축법 시행령 제119조 제2항(고저차 3m 초과 시 지표면 가중평균 산정과 지하층·층수 효과), 높이 2m 초과 옹벽 축조신고와 개발행위허가, 보링·평판재하시험 적정 시점, 도심 외곽·전원주택지 상수도·오수·전기·가스·통신 인입비 사전 조사 일정표를 정리했습니다.',
    category: '건축 규모',
    publishedAt: '2026-12-31',
    updatedAt: '2026-12-31',
    lawCheckedAt: '2026-12-31',
    image: {
      src: '/post_img/covers/slope-site-retaining-wall-soil-survey.webp',
      width: 716,
      height: 537,
      alt: '층층이 쌓은 지형 위에 주택과 계단식 옹벽을 배치한 모형',
      caption: '경사지에서 대지 높이에 따라 옹벽을 여러 단으로 나눈 예시입니다. (AI 생성 이미지)',
    },
  },
  {
    slug: 'gangnam-violation-building-legalization',
    title: '강남구 위반건축물(불법건축물) 양성화 절차: 구청 자가진단 다음 단계와 조례·주차장 체크리스트',
    cardTitle: '강남구 위반건축물 양성화 절차와 조례',
    seoTitle: '강남구 불법건축물(위반건축물) 양성화 절차·조례·근생빌라 주차장 체크리스트',
    description:
      '강남구 소재 불법건축물(위반건축물) 소유자가 강남구청 AI 자가진단·건축사 상담을 받은 뒤 실제로 진행하는 양성화 절차, 기본 적용 기준(2023-12-31 완공·단독 165㎡·다가구 660㎡·다세대 85㎡), 강남구 자체 조례·근생빌라 주차장 확인 포인트와 삼성동 종합건축사사무소 실측·건축위원회 심의 점검표를 정리했습니다.',
    category: '위반건축물',
    publishedAt: '2026-12-31',
    updatedAt: '2027-01-01',
    lawCheckedAt: '2027-01-01',
    image: {
      src: '/post_img/covers/gangnam-violation-building-legalization.webp',
      width: 716,
      height: 537,
      alt: '돋보기로 벽돌 건물의 옥상 증축부를 살펴보는 그림',
      caption: '옥상에 추가한 공간을 확인하는 가상의 장면입니다. (AI 생성 이미지)',
    },
  },
  {
    slug: 'building-extension-permit-vs-notification',
    title: '건물·단독주택 증축, 허가일까 신고일까: 85㎡·1/10 기준과 4대 사전 검토·비용 항목',
    cardTitle: '건물·단독주택 증축, 허가일까 신고일까?',
    seoTitle: '건물·단독주택 증축 허가 vs 신고 기준(85㎡·1/10), 일조·주차·비용 항목 정리',
    description:
      '바닥면적 합계 85㎡ 이내 증축 신고 기준과 3층 이상 건물의 연면적 1/10 제한(300㎡ 건물 30㎡ vs 40㎡ 예시), 높이 3m 이하 증축, 건폐율·용적률·2026년 개정 정북일조·주차장·구조 안전 4대 검토와 증축 비용 항목을 정리했습니다.',
    category: '용도변경·대수선',
    publishedAt: '2026-12-31',
    updatedAt: '2026-12-31',
    lawCheckedAt: '2026-12-31',
    image: {
      src: '/post_img/covers/building-extension-permit-vs-notification.webp',
      width: 716,
      height: 537,
      alt: '기존 흰색 주택 옆에 낮은 목조 공간을 덧붙인 모형',
      caption: '기존 집의 한쪽 벽을 따라 실내 공간을 넓힌 수평 증축 예시입니다. (AI 생성 이미지)',
    },
  },
  {
    slug: 'detached-house-remodeling-permit-guide',
    title: '단독주택·구옥 리모델링, 신고 없이 되는 공사와 대수선·증축·신축 판단 기준',
    cardTitle: '단독주택·구옥 리모델링, 신고할 공사는?',
    seoTitle: '단독주택·구옥(노후주택) 리모델링 인허가: 무신고 인테리어·대수선·증축·신축 비교',
    description:
      '단독주택·구옥(노후주택) 리모델링에서 신고 없이 가능한 인테리어 공사, 연면적 200㎡·3층 미만 대수선 신고와 허가 기준, 방·옥탑·발코니 증축, 고칠지(리모델링) 허물고 새로 지을지(신축) 판단표와 착수 전 체크리스트를 정리했습니다.',
    category: '주택',
    publishedAt: '2026-12-31',
    updatedAt: '2026-12-31',
    lawCheckedAt: '2026-12-31',
    image: {
      src: '/project_img/optimized/63-790.webp',
      width: 790,
      height: 790,
      alt: '마당을 향해 박공지붕과 창이 이어지는 대천 단독주택 외관',
      caption: '을지건축의 대천 주택(2005) 준공 사진입니다. 지붕과 외벽 구성을 보여 줍니다.',
    },
  },
  {
    slug: 'use-change-without-architect-self-filing',
    title: '용도변경, 건축사 없이 직접 신고할 수 있나요: 법적 기준과 세움터 셀프 신청 시 막히는 4곳',
    cardTitle: '용도변경, 건축사 없이 신고할 수 있나요?',
    seoTitle: '용도변경 건축사 없이 직접 신고(셀프 신청) 기준과 세움터 반려 4대 원인',
    description:
      '건축법 제19조·제23조상 허가 대상 500㎡ 이상만 건축사 설계 의무인 용도변경의 셀프 신청 가능 범위와, 세움터 직접 접수 시 자주 막히는 도면 부재·위반건축물·부설주차장 예외·소방·장애인편의시설·정화조 보완 4가지를 정리했습니다.',
    category: '용도변경·대수선',
    publishedAt: '2026-12-31',
    updatedAt: '2026-12-31',
    lawCheckedAt: '2026-12-31',
    image: {
      src: '/post_img/covers/use-change-without-architect-self-filing.webp',
      width: 716,
      height: 537,
      alt: '점포 모형 옆 노트북 화면에 열린 평면도',
      caption: '직접 용도변경을 신청하기 전에 도면을 검토하는 모습입니다. (AI 생성 이미지)',
    },
  },
  {
    slug: 'violation-building-buying-lease-checklist',
    title: '위반건축물(불법건축물) 매매·전세 계약 전 체크리스트: 이행강제금·대출·보증·특약 기준',
    cardTitle: '위반건축물 매매·전세 계약 전 체크리스트',
    seoTitle: '위반건축물(불법건축물) 매매·전세·월세 계약 전 체크리스트와 특약 기준',
    description:
      '위반건축물(불법건축물) 표기가 있거나 현황이 건축물대장과 다른 주택·근생빌라·상가를 매매·전세·월세로 계약하기 전 확인할 대장·미등재 증축, 이행강제금 승계와 2027년 2월 개정, 은행·HUG·HF 확인 사항, 전세사기피해자 특례와 계약서 특약을 정리했습니다.',
    category: '위반건축물',
    publishedAt: '2026-12-31',
    updatedAt: '2026-12-31',
    lawCheckedAt: '2026-12-31',
    image: {
      src: '/post_img/covers/violation-building-buying-lease-checklist.webp',
      width: 716,
      height: 537,
      alt: '평면도 위에 놓인 건물 모형과 열쇠, 돋보기',
      caption: '매매나 임대차 계약 전에 도면과 현장을 대조하는 과정을 표현했습니다. (AI 생성 이미지)',
    },
  },
  {
    slug: 'building-use-change-cost',
    title: '용도변경 비용·서울 하수도 원인자부담금 계산기와 잔금 전 매매 용도변경 체크리스트',
    cardTitle: '용도변경 비용과 하수도 원인자부담금 계산기',
    seoTitle: '용도변경 비용·서울 하수도 원인자부담금 계산기(2026 단가)·잔금 전 매매 세금 타임라인',
    description:
      '용도변경 5가지 비용 항목과 서울 4개 하수처리구역 원인자부담금 계산기(공고 제2026-481호 기준), 2026년 서울 용도변경 3,687건(강남구 1위) 집계, 잔금 전 주택→상가 용도변경 시 매도인 양도세·매수인 취득세·인허가 기간 함정을 정리했습니다.',
    category: '용도변경·대수선',
    publishedAt: '2026-12-31',
    updatedAt: '2027-01-01',
    lawCheckedAt: '2027-01-01',
    image: {
      src: '/post_img/covers/building-use-change-cost.webp',
      width: 716,
      height: 537,
      alt: '주차장과 카페, 사무실을 층별로 분리해 보여 주는 건물 모형',
      caption: '같은 건물이라도 층별로 쓰임이 다르면 필요한 공사가 달라집니다. (AI 생성 이미지)',
    },
  },
  {
    slug: 'redevelopment-violation-legalization-guide',
    title: '위반건축물 양성화 핵심 정리: 4가지 통과 조건과 재개발 입주권·감정평가 기준',
    cardTitle: '위반건축물 양성화 조건과 재개발 입주권',
    seoTitle: '위반건축물 양성화 4가지 조건과 재개발 구역 입주권·감정평가·계약 체크리스트',
    description:
      '12년 만에 시행된 위반건축물 양성화(2026.12.17~2028.06.16)의 4가지 통과 조건, 근생빌라 추가 비용, 재개발 구역 지정 전·후 예외와 입주권·감정평가 기준, 소유자·매수자 체크리스트를 핵심만 간결하게 정리했습니다.',
    category: '위반건축물',
    publishedAt: '2026-12-30',
    updatedAt: '2026-12-30',
    lawCheckedAt: '2026-12-30',
    image: {
      src: '/post_img/covers/redevelopment-violation-legalization-guide.webp',
      width: 716,
      height: 537,
      alt: '저층 주택가에서 한 건물의 옥상 증축부를 나무색으로 표시한 모형',
      caption: '재개발 구역의 주택과 옥상 증축부를 함께 살펴보는 예시입니다. (AI 생성 이미지)',
    },
  },
  {
    slug: 'senior-residence-daycare-guide',
    title: '시니어 레지던스(노인복지주택)·데이케어센터·요양시설 건축 기준과 용도변경 체크리스트',
    cardTitle: '시니어 주거·돌봄 시설의 건축 기준',
    seoTitle: '시니어 레지던스·데이케어센터·요양시설 건축 기준과 용도변경 5대 관문',
    description:
      '노인복지주택(시니어 레지던스), 노인요양시설·공동생활가정, 주·야간보호(데이케어센터)의 건축법 용도와 소유권·사용권 제도 변화, 기존 상가·주택 용도변경 5대 관문(복합건축 금지·스프링클러·직통계단·장애인편의시설·무장애 리모델링)을 정리했습니다.',
    category: '용도변경·대수선',
    publishedAt: '2026-12-30',
    updatedAt: '2026-12-30',
    lawCheckedAt: '2026-12-30',
    image: {
      src: '/post_img/covers/senior-residence-daycare-guide.webp',
      width: 716,
      height: 537,
      alt: '중정 옆 경사로를 따라 침실과 공동 식당을 배치한 노인 주거시설 모형',
      caption: '침실에서 공용 공간과 정원으로 이어지는 이동 경로를 보여 줍니다. (AI 생성 이미지)',
    },
  },
  {
    slug: 'small-scale-redevelopment-old-newtown',
    title: '소규모주택정비사업(가로주택·자율주택·모아타운)과 노후계획도시 특별법 비교: 노후 필지·단지 소유자가 볼 기준',
    cardTitle: '소규모주택정비와 노후계획도시 정비의 차이',
    seoTitle: '소규모주택정비사업(가로주택·자율주택·모아타운) vs 노후계획도시 특별법 비교',
    description:
      '2026년 개정 소규모주택정비법 4가지 유형(자율주택·가로주택·소규모재건축·소규모재개발) 비교표, 서울시 모아타운 용적률·종상향·사업성 보정계수와 갈등 변수, 노후계획도시 특별법(1기 신도시) 안전진단 면제·용적률 150%·공공기여 기준과 소유자 의사결정 비교표를 정리했습니다.',
    category: '건축 규모',
    publishedAt: '2026-12-30',
    updatedAt: '2026-12-30',
    lawCheckedAt: '2026-12-30',
    image: {
      src: '/project_img/optimized/29-790.webp',
      width: 790,
      height: 790,
      alt: '언덕을 따라 주거동을 배치한 홍은제6구역 재건축 조감도',
      caption: '을지건축의 홍은제6주택 재건축정비사업(2007). 경사지 주거단지 배치 예시입니다.',
    },
  },
  {
    slug: 'clinic-hospital-building-conversion',
    title: '의원·병원(클리닉) 개원·입점 건축 기준과 용도변경: 제1종 근생과 의료시설 차이부터 소방·주차·장애인편의시설까지',
    cardTitle: '의원과 병원, 개원 전 확인할 건축 기준',
    seoTitle: '의원·병원 개원 건축 기준과 용도변경: 1종 근생·의료시설·소방·주차·장애인편의시설',
    description:
      '피부과·성형외과·치과·한의원·내과·정형외과·동물병원 개원 및 메디컬 임차인 유치를 위한 제1종 근린생활시설과 의료시설 구분, 용도변경·기재내용 변경, 2025년 개정 장애인편의시설, 입원실 소방, 부설주차장·정화조, 방사선 차폐·바닥 하중 체크리스트를 정리했습니다.',
    category: '용도변경·대수선',
    publishedAt: '2026-12-30',
    updatedAt: '2026-12-30',
    lawCheckedAt: '2026-12-30',
    image: {
      src: '/post_img/covers/clinic-hospital-building-conversion.webp',
      width: 716,
      height: 537,
      alt: '대기실과 접수대 옆에 진료실 두 곳을 배치한 의원 모형',
      caption: '접수부터 대기, 진료까지 환자가 이동하는 공간을 위에서 본 모습입니다. (AI 생성 이미지)',
    },
  },
  {
    slug: 'green-remodeling-zeb-guide',
    title: '그린리모델링 지원 조건과 민간 건축물 ZEB(제로에너지건축물) 의무화 기준: 신축·리모델링 설계 시 달라지는 것',
    cardTitle: '그린리모델링 지원과 ZEB 의무 기준',
    seoTitle: '그린리모델링 지원 조건·민간 ZEB 5등급 의무화 기준과 용적률 완화·취득세 감면',
    description:
      '2025년 통합된 ZEB 6단계 등급과 공공 4등급·민간 1,000㎡ 이상 ZEB 5등급 수준 의무화 기준, 단열·창호·설비·신재생 설계 변화, 용적률·높이 최대 15% 완화와 취득세 감면, 2026년 재개된 민간 그린리모델링 이자지원과 공공 2.0 실무를 정리했습니다.',
    category: '건축 규모',
    publishedAt: '2026-12-30',
    updatedAt: '2026-12-31',
    lawCheckedAt: '2026-12-31',
    image: {
      src: '/post_img/covers/green-remodeling-zeb-guide.webp',
      width: 716,
      height: 537,
      alt: '옥상 태양광 패널과 외부 차양, 벽체 단면을 드러낸 건물 모형',
      caption: '태양광 설비와 차양, 단열재를 함께 계획한 예시입니다. (AI 생성 이미지)',
    },
  },
  {
    slug: 'small-building-value-add-remodeling',
    title: '도심 꼬마빌딩·노후 상가 밸류애드 리모델링: 파사드 변경·대수선·용도변경 인허가와 수익성 검토',
    cardTitle: '꼬마빌딩 리모델링, 외관부터 수익성까지',
    seoTitle: '꼬마빌딩 밸류애드 리모델링: 파사드 대수선·용도변경 인허가와 NOI 수익성 검토',
    description:
      '고공사비와 비주거 PF 규제 속에 신축 대신 꼬마빌딩·노후 상가를 고치는 밸류애드 리모델링 실무를 정리했습니다. 외벽 마감재 30㎡ 대수선·방화 기준, 4대 핵심 작업별 인허가·비용 변수, NOI·Cap Rate 수익성 시뮬레이션과 설계·인테리어·CM 연계 점검표를 담았습니다.',
    category: '용도변경·대수선',
    publishedAt: '2026-12-30',
    updatedAt: '2026-12-30',
    lawCheckedAt: '2026-12-30',
    image: {
      src: '/project_img/optimized/41-790.webp',
      width: 790,
      height: 790,
      alt: '석재 벽과 세로로 긴 유리창이 만나는 다솔인스트루먼트 사옥 외관',
      caption: '을지건축의 다솔인스트루먼트 사옥(2017). 외벽 재료와 창 배치를 살펴볼 수 있습니다.',
    },
  },
  {
    slug: 'public-architecture-renewal-competition',
    title: '공공건축 설계공모·건축기획과 노후 공공시설 리뉴얼: 의무 대상, 발주 절차, 대가 기준 정리',
    cardTitle: '공공건축 기획부터 설계공모까지',
    seoTitle: '공공건축 설계공모·건축기획·사전검토와 노후 공공시설 리뉴얼 대가 기준',
    description:
      '설계비 추정가격 5천만 원·1억 원·5억 원 기준 공공건축 건축기획·AURI 사전검토·공공건축심의 절차, 일반·2단계·제안·지명 설계공모 비교, 국토부 공공발주 설계대가 요율(리모델링 1.5배·ZEB·BIM·BF 가산)과 노후 공공시설 리뉴얼 체크리스트를 정리했습니다.',
    category: '설계비·계약',
    publishedAt: '2026-12-30',
    updatedAt: '2026-12-30',
    lawCheckedAt: '2026-12-30',
    image: {
      src: '/project_img/optimized/73-790.webp',
      width: 790,
      height: 790,
      alt: '넓은 광장 너머에서 본 김제문화예술회관 조감도',
      caption: '을지건축의 김제문화예술회관(2004) 설계안입니다.',
    },
  },
  {
    slug: 'data-center-building-permit-guide',
    title: 'AI 데이터센터 건축허가와 입지 기준: 용도지역·전력계통영향평가·구조·냉각 설비 체크리스트',
    cardTitle: 'AI 데이터센터 입지와 건축허가',
    seoTitle: 'AI 데이터센터 건축허가·입지 기준, 전력계통영향평가·활하중·냉각·용도변경 비교',
    description:
      '방송통신시설(데이터센터) 용도지역 허용 범위, 10MW 이상 전력계통영향평가(2026년 11월 정식 고시 수도권 75점)와 비수도권 특례, AI 고밀도 랙 바닥 활하중·층고·수랭·액침냉각·배터리실 방화구획, 기존 공장·물류창고·오피스 전환 비교를 정리했습니다.',
    category: '창고·숙박',
    publishedAt: '2026-12-30',
    updatedAt: '2026-12-30',
    lawCheckedAt: '2026-12-30',
    image: {
      src: '/post_img/covers/data-center-building-permit-guide.webp',
      width: 716,
      height: 537,
      alt: '서버 랙과 전선 통로, 지붕 위 냉각 장치를 보여 주는 데이터센터 모형',
      caption: '서버실 위로 전력 공급과 냉각에 필요한 설비가 이어집니다. (AI 생성 이미지)',
    },
  },
  {
    slug: 'construction-delivery-turnkey-cm-guide',
    title: '건축 발주 방식 비교: 설계·시공 분리 vs 턴키(일괄) vs CM(건설사업관리)·자체개발, 언제 무엇이 유리한가',
    cardTitle: '분리 발주와 턴키, 어떤 방식이 맞을까요?',
    seoTitle: '건축 발주 방식 비교: 설계·시공 분리 vs 턴키 vs CM·마스터리스 선택 기준',
    description:
      '고공사비 시대에 사옥·꼬마빌딩 신축이나 리모델링을 추진할 때 설계·시공 분리, 민간 턴키, CM(건설사업관리)·사전 VE, 운영사 협업(마스터리스) 4가지 방식을 비교하고 건설산업기본법 제41조 직영 제한(200㎡), 감리 독립성, 2026년 민간 표준도급계약서 체크리스트를 정리했습니다.',
    category: '설계비·계약',
    publishedAt: '2026-12-30',
    updatedAt: '2026-12-30',
    lawCheckedAt: '2026-12-30',
    image: {
      src: '/post_img/covers/construction-delivery-turnkey-cm-guide.webp',
      width: 716,
      height: 537,
      alt: '두 사람이 도면 위에서 건물 모형을 주고받는 모습',
      caption: '설계와 시공을 누구에게 어떻게 맡길지 결정하는 과정을 표현했습니다. (AI 생성 이미지)',
    },
  },
  {
    slug: 'ai-architecture-feasibility-tools-comparison',
    title: 'AI 건축 규모검토·설계 프로그램 비교: 플렉시티·랜드북·빌드잇·해외 툴까지 흐름·가격·대상 정리',
    cardTitle: 'AI 건축 도구로 규모 검토하기',
    seoTitle: 'AI 건축 규모검토·설계 프로그램 비교: 플렉시티·랜드북·빌드잇·TestFit 흐름·가격·ICP',
    description:
      '플렉시티(Flexity), 랜드북, 빌드잇, 밸류맵 AI, 하우빌드, 짓다와 TestFit·Zenerate·Autodesk Forma·Snaptrude 등 국내외 AI 건축 프로그램의 작업 흐름(규모검토→사업성→CAD/BIM), 요금제, 편의성, 핵심 고객(ICP)과 건축사 실무 관점의 한계를 정리했습니다.',
    category: '건축 규모',
    publishedAt: '2026-12-30',
    updatedAt: '2027-01-02',
    lawCheckedAt: '2027-01-02',
    image: {
      src: '/project_img/optimized/5-790.webp',
      width: 790,
      height: 790,
      alt: '주변 건물을 회색으로 표시한 화양동 주거시설의 입체 모형',
      caption: '을지건축의 화양동 도시형생활주택·오피스텔(2019). 건물 규모를 검토하는 모형 예시입니다.',
    },
  },
  {
    slug: 'architect-design-fee-contract-checklist',
    title: '건축 설계비 포함·별도 항목과 계약 전 체크리스트 (협력설계·실시설계·특약)',
    cardTitle: '건축 설계비, 계약에 어디까지 포함될까요?',
    seoTitle: '건축 설계비 포함·별도 항목과 계약 체크리스트(협력설계·실시설계)',
    description:
      '단독·상가주택 설계비에 구조·토목·기계·전기·소방 협력설계비가 포함인지 별도인지, 허가용 도면과 실시설계 도면의 차이, 수정 횟수·CAD(DWG) 저작권·중도해지 특약 체크리스트를 법령 기준으로 정리했습니다.',
    category: '설계비·계약',
    publishedAt: '2026-12-30',
    updatedAt: '2026-12-30',
    lawCheckedAt: '2026-12-30',
    image: {
      src: '/post_img/covers/architect-design-fee-contract-checklist.webp',
      width: 716,
      height: 537,
      alt: '평면도 위에 놓인 주택 모형과 축척자, 연필',
      caption: '계약 전 단계별로 제공받을 도면과 모형의 범위를 확인하세요. (AI 생성 이미지)',
    },
  },
  {
    slug: 'house-to-cafe-restaurant-conversion',
    title: '단독주택·상가 카페·음식점 용도변경 5대 관문 (주차·정화조·장애인편의시설·소방)',
    cardTitle: '주택을 카페로 바꿀 때 확인할 다섯 가지',
    seoTitle: '단독주택·상가 카페·음식점 용도변경 5대 관문과 50㎡·100㎡ 기준',
    description:
      '단독주택이나 1층 사무실을 카페(휴게음식점)·일반음식점으로 용도변경할 때 꼭 걸리는 부설주차장(5년·1,000㎡ 예외), 정화조·그리스트랩, 장애인편의시설(50㎡/300㎡), 다중이용업소 소방(66㎡/100㎡), 배기덕트 기준을 정리했습니다.',
    category: '용도변경·대수선',
    publishedAt: '2026-12-30',
    updatedAt: '2026-12-30',
    lawCheckedAt: '2026-12-30',
    image: {
      src: '/post_img/covers/house-to-cafe-restaurant-conversion.webp',
      width: 716,
      height: 537,
      alt: '테라스와 야외 좌석을 둔 박공지붕 주택형 카페 모형',
      caption: '주택의 마당과 실내를 카페로 바꾼 모습을 가정했습니다. (AI 생성 이미지)',
    },
  },
  {
    slug: 'construction-supervision-types-guide',
    title: '건축 공사감리 종류와 대상 기준: 비상주·상주·허가권자 지정감리, 설계의도 구현',
    cardTitle: '공사감리의 종류와 감리자 지정 기준',
    seoTitle: '건축 공사감리 종류·대상 자가진단(비상주·상주·허가권자 지정감리)',
    description:
      '용도·연면적·층수·직영 여부에 따라 비상주감리, 허가권자 지정감리, 상주감리 대상을 바로 확인하는 자가진단기와 설계자 감리 가능 예외, 설계의도 구현 계약, 감리비 산정, 착공 후 체크리스트를 정리했습니다.',
    category: '공사감리',
    publishedAt: '2026-12-30',
    updatedAt: '2026-12-30',
    lawCheckedAt: '2026-12-30',
    image: {
      src: '/post_img/covers/construction-supervision-types-guide.webp',
      width: 716,
      height: 537,
      alt: '타워크레인 아래 기둥과 바닥을 시공하는 골조 공사 모형',
      caption: '철근과 거푸집, 동바리가 보이는 골조 공사 단계입니다. (AI 생성 이미지)',
    },
  },
  {
    slug: 'building-act-changes-2027',
    title: '2027년 달라지는 건축법: 2월 위반건축물 단속부터 8월 방화 기준까지',
    cardTitle: '2027년 달라지는 건축법과 방화 기준',
    seoTitle: '2027년 달라지는 건축법, 시행일별 개정 핵심 정리',
    description:
      '2027년 2월 12일 위반건축물 연 1회 조사와 이행강제금 가중, 4월 외벽 마감재, 8월 내화채움구조 개정 일정을 정리했습니다. 2026년 11월 이미 시행된 다가구 4층·일조 완화도 함께 구분했습니다.',
    category: '건축 법령',
    publishedAt: '2026-12-30',
    updatedAt: '2027-01-02',
    lawCheckedAt: '2027-01-02',
    image: {
      src: '/post_img/covers/building-act-changes-2027.webp',
      width: 716,
      height: 537,
      alt: '계단실과 사무 공간 사이의 벽을 강조한 건물 단면 그림',
      caption: '층별 공간과 계단실의 경계를 강조한 개념도입니다. (AI 생성 이미지)',
    },
  },
  {
    slug: 'feasibility-study-before-buying-land',
    title: '토지 매입·사옥 신축 전 ‘가설계(규모검토)’로 무엇을 확인하나요 (항목·준비물·절차)',
    cardTitle: '땅을 사기 전, 가설계로 확인할 것',
    seoTitle: '토지 매입·사옥 신축 전 가설계(규모검토) 항목·준비물·절차',
    description:
      '토지 계약 전 가설계(규모검토)로 확인하는 용도지역·지구단위계획, 도로·가각전제, 2026년 개정 정북일조, 주차·지하층, 코어 전용률, 철거 조건과 비용 구조·준비물을 정리했습니다.',
    category: '건축 규모',
    publishedAt: '2026-12-30',
    updatedAt: '2026-12-31',
    lawCheckedAt: '2026-12-31',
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
    cardTitle: '노후 꼬마빌딩, 신축할까 고쳐 쓸까?',
    seoTitle: '노후 꼬마빌딩 신축 vs 리모델링(대수선·증축), 기존 용적률 초과 판단법',
    description:
      '과거 기준으로 지어 현행 용적률을 넘긴 노후 상가·꼬마빌딩은 신축하면 면적이 오히려 줄 수 있습니다. 건축물대장 확인법, 대수선·증축·신축 비교표, 서울 4층 건물 시뮬레이션, 사전 검토 항목을 정리했습니다.',
    category: '용도변경·대수선',
    publishedAt: '2026-12-30',
    updatedAt: '2026-12-31',
    lawCheckedAt: '2026-12-31',
    image: {
      src: '/project_img/optimized/59-790.webp',
      width: 790,
      height: 790,
      alt: '띠 모양 창이 층마다 이어지는 신길동 근린생활시설 외관',
      caption: '을지건축의 신길동 근린생활시설(2019). 도심 상가의 층별 구성을 보여 줍니다.',
    },
  },
  {
    slug: 'sunlight-setback-2026',
    title: '일조권 사선제한 완화: 높이 17m까지는 5m만 띄웁니다',
    cardTitle: '일조권 사선제한, 얼마나 띄워야 할까요?',
    seoTitle: '일조권 사선제한 완화, 2026년 11월 바뀐 정북일조 기준·계산기·50평 시뮬레이션',
    description:
      '2026년 11월 12일부터 높이 10m 초과 17m 이하 부분은 북쪽 대지경계선에서 5m만 띄우면 됩니다. 정북일조 이격거리 계산기, 서울 50평·70평 대지 4·5층 면적 증가 비교, 적용 시점과 실무 체크리스트를 정리했습니다.',
    category: '건축 규모',
    publishedAt: '2026-12-26',
    updatedAt: '2027-01-01',
    lawCheckedAt: '2027-01-01',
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
    cardTitle: '좁은 땅과 맹지, 협정건축으로 풀 수 있을까?',
    seoTitle: '협정건축·맞벽건축 차이와 완화 혜택, 좁은 땅·맹지 신축 조건',
    description:
      '좁은 땅이나 맹지도 이웃 필지와 건축협정을 맺으면 도로 접도, 건폐율, 지하층, 주차장을 통합 적용받고 최대 20% 완화 혜택을 검토할 수 있습니다. 맞벽건축과의 차이, 가능 구역, 절차, 20년 폐지 제한을 정리했습니다.',
    category: '건축 규모',
    publishedAt: '2026-12-30',
    updatedAt: '2027-01-02',
    lawCheckedAt: '2027-01-02',
    image: {
      src: '/project_img/optimized/83-790.webp',
      width: 790,
      height: 790,
      alt: '이웃 건물 사이에 들어선 광희동 주택과 근린생활시설 입면',
      caption: '을지건축의 광희동 단독주택 및 근린생활시설(2023). 도심 필지의 배치 참고용입니다.',
    },
  },
  {
    slug: 'multi-household-housing-types',
    title: '다가구주택과 다세대주택 차이, 2026년 11월 바뀐 기준',
    cardTitle: '다가구주택과 다세대주택의 차이',
    seoTitle: '다가구주택 다세대주택 차이, 1,000㎡·4개 층 새 기준',
    description:
      '2026년 11월 12일부터 다가구주택은 4개 층, 1,000㎡ 미만까지 지을 수 있습니다. 다세대주택, 연립주택, 도시형 생활주택과의 차이와 서울 주차 기준을 비교했습니다.',
    category: '주택',
    publishedAt: '2026-12-26',
    updatedAt: '2026-12-31',
    lawCheckedAt: '2026-12-31',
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
    cardTitle: '그림으로 보는 양성화 사례 12가지',
    seoTitle: '불법건축물(위반건축물) 양성화 가능한 건축물 사례 12가지',
    description:
      '옥탑방, 베란다, 근생빌라, 방쪼개기, 맹지, 경계 침범, 무허가 주택을 양성화할 수 있는지 그림과 면적 계산으로 보여 줍니다. 신고할 수 없는 사례 3가지도 함께 정리했습니다.',
    category: '위반건축물',
    publishedAt: '2026-12-30',
    updatedAt: '2027-01-02',
    lawCheckedAt: '2027-01-02',
    image: {
      src: '/post_img/covers/legalization-examples.webp',
      width: 716,
      height: 537,
      alt: '옥탑과 발코니, 건물 옆 증축부를 각각 강조한 세 채의 주택 그림',
      caption: '건물에서 어느 부분이 늘어났는지 위치별로 구분했습니다. (AI 생성 이미지)',
    },
  },
  {
    slug: 'violation-building-removal-release',
    title: '양성화도 추인도 안 될 때: 원상복구 후 위반건축물 표기 해제 절차',
    cardTitle: '원상복구 후 위반건축물 표기 지우는 법',
    seoTitle: '위반건축물 원상복구(철거) 후 건축물대장 표기 해제·말소 절차',
    description:
      '특별법 양성화와 추인이 모두 어려운 위반건축물을 원상복구(철거)하고 건축물대장의 위반건축물 표기를 해제(말소)하는 절차입니다. 위반 유형별 철거 범위, 제출 서류, 이행강제금 처리, 임대차·매매 분쟁 시 확인할 점을 정리했습니다.',
    category: '위반건축물',
    publishedAt: '2026-12-30',
    updatedAt: '2027-01-02',
    lawCheckedAt: '2027-01-02',
    image: {
      src: '/post_img/covers/violation-building-removal-release.webp',
      width: 716,
      height: 537,
      alt: '빈 옥상 위에 철거한 방의 윤곽을 점선으로 그린 그림',
      caption: '옥상 증축부를 철거하고 비워 둔 모습을 표현했습니다. (AI 생성 이미지)',
    },
  },
  {
    slug: 'retroactive-building-permit',
    title: '허가 없이 늘린 상가, 나중에 허가받을 수 있을까 (추인)',
    cardTitle: '허가 없이 늘린 상가, 추인받을 수 있을까?',
    seoTitle: '추인허가 뜻과 절차, 허가 없이 늘린 상가 정리하기',
    description:
      '허가 없이 늘리거나 용도를 바꾼 상가를 뒤늦게 허가받는 추인의 뜻과 조건입니다. 지금 기준에 맞는지 보는 법, 진행 순서, 이행강제금과 벌금, 안 될 때의 방법을 정리했습니다.',
    category: '위반건축물',
    publishedAt: '2026-12-27',
    updatedAt: '2027-01-02',
    lawCheckedAt: '2027-01-02',
    image: {
      src: '/post_img/covers/retroactive-building-permit.webp',
      width: 716,
      height: 537,
      alt: '기존 상점 옆에 목재와 유리로 공간을 덧붙인 모형',
      caption: '상점 옆으로 영업 공간을 넓힌 예시입니다. (AI 생성 이미지)',
    },
  },
  {
    slug: 'legalization-cost',
    title: '위반건축물 양성화 비용, 설계비보다 과태료를 먼저 보세요',
    cardTitle: '양성화 비용, 설계비보다 과태료부터',
    seoTitle: '불법건축물(위반건축물) 양성화 비용: 설계비·과태료 계산기·견적 체크리스트 6가지',
    description:
      '공개된 불법건축물 양성화 설계비는 200만~500만 원이며 구청 신고 수수료는 없습니다. 여기에 이행강제금 5회분까지 과태료가 붙을 수 있습니다. 과태료 계산기, 상황별 비교 예시, 견적 전 준비 서류와 물어볼 6가지 체크리스트를 정리했습니다.',
    category: '위반건축물',
    publishedAt: '2026-12-26',
    updatedAt: '2027-01-01',
    lawCheckedAt: '2027-01-01',
    image: {
      src: '/post_img/covers/legalization-cost.webp',
      width: 716,
      height: 537,
      alt: '주택 모형과 여러 묶음의 동전이 놓인 평면도',
      caption: '양성화에 드는 설계비와 과태료를 상징하는 그림입니다. (AI 생성 이미지)',
    },
  },
  {
    slug: 'rooftop-balcony-legalization',
    title: '옥탑방과 베란다 확장도 양성화할 수 있을까',
    cardTitle: '옥탑방과 베란다 확장도 양성화될까요?',
    seoTitle: '옥탑방·베란다 확장 양성화 조건과 면적 계산',
    description:
      '허가 없이 올린 옥탑방, 지붕과 창을 단 베란다, 빌라 옥상 증축을 양성화할 수 있는 조건입니다. 늘린 면적을 어떻게 더하는지 다가구·다세대주택 예시로 계산했습니다.',
    category: '위반건축물',
    publishedAt: '2026-12-26',
    updatedAt: '2027-01-02',
    lawCheckedAt: '2027-01-02',
    image: {
      src: '/post_img/covers/rooftop-balcony-legalization.webp',
      width: 716,
      height: 537,
      alt: '평지붕 위에 유리창과 금속 지붕을 덧댄 옥탑방 모형',
      caption: '옥상 일부를 실내 공간으로 바꾼 예시입니다. (AI 생성 이미지)',
    },
  },
  {
    slug: 'shop-villa-legalization-parking',
    title: '근생빌라 양성화, 주차장 자리가 없을 때',
    cardTitle: '근생빌라 양성화, 주차장이 부족하다면?',
    seoTitle: '근생빌라 양성화 조건과 주차장 면제 조례',
    description:
      '근생빌라를 양성화하려면 주차장을 설치하거나 비용을 내야 합니다. 의무가 면제되는 경우, 서울 종로구와 강남구 조례, 주차장 말고도 맞춰야 할 조건을 정리했습니다.',
    category: '위반건축물',
    publishedAt: '2026-12-26',
    updatedAt: '2027-01-02',
    lawCheckedAt: '2027-01-02',
    image: {
      src: '/post_img/covers/shop-villa-legalization-parking.webp',
      width: 716,
      height: 537,
      alt: '주차된 차량 세 대 옆에 추가 주차 구획을 빗금으로 그린 평면도',
      caption: '주차 한 면과 차량이 드나들 통로를 함께 검토하는 개념도입니다. (AI 생성 이미지)',
    },
  },
  {
    slug: 'penalty-or-legalization',
    title: '이행강제금을 계속 낼까, 양성화할까 (이행강제금·양성화 과태료 계산기)',
    cardTitle: '이행강제금을 계속 낼까, 양성화할까?',
    seoTitle: '이행강제금 계속 낼까 양성화할까: 이행강제금·양성화 과태료 계산기와 금액 비교',
    description:
      '양성화 과태료는 이행강제금 5회분까지이고 한 번으로 끝납니다. 시가표준액·위반면적·위반유형·기납부 횟수별 이행강제금·양성화 과태료 계산기와 2027년 2월 개정 가중 누적액 비교, 추인·철거가 나은 경우를 정리했습니다.',
    category: '위반건축물',
    publishedAt: '2026-12-26',
    updatedAt: '2027-01-02',
    lawCheckedAt: '2027-01-02',
    image: {
      src: '/post_img/covers/penalty-or-legalization.webp',
      width: 716,
      height: 537,
      alt: '양팔저울 양쪽에 놓인 주택 모형과 동전',
      caption: '두 선택에 따르는 비용을 저울에 빗댔습니다. (AI 생성 이미지)',
    },
  },
  {
    slug: 'building-penalty-charge',
    title: '이행강제금 계산 방법과 2027년 2월부터 달라지는 점',
    cardTitle: '이행강제금 계산법과 2027년 변경 사항',
    seoTitle: '이행강제금 계산 방법, 부과 횟수와 2027년 개정',
    description:
      '위반건축물 이행강제금은 시가표준액의 50%에 위반면적과 위반별 비율을 곱해 계산합니다. 부과 횟수, 감경 사유, 2027년 2월 12일부터 바뀌는 내용을 정리했습니다.',
    category: '위반건축물',
    publishedAt: '2026-12-26',
    updatedAt: '2026-12-31',
    lawCheckedAt: '2026-12-31',
    image: {
      src: '/post_img/covers/building-penalty-charge.webp',
      width: 716,
      height: 537,
      alt: '주택 모형 옆 증축부에 측정 도구를 댄 모습',
      caption: '이행강제금 계산에 필요한 위반 면적을 재는 과정을 표현했습니다. (AI 생성 이미지)',
    },
  },
  {
    slug: 'mechanical-parking-removal',
    title: '노후 빌딩 기계식주차장 철거하고 자주식으로 바꾸는 조건과 절차',
    cardTitle: '기계식주차장을 자주식으로 바꾸는 조건',
    seoTitle: '기계식주차장 철거 조건과 자주식 전환 절차, 주차대수 1/2 완화',
    description:
      '설치 후 5년이 지나 노후·고장으로 못 쓰는 기계식주차장은 신고를 거쳐 철거하고 자주식으로 바꿀 수 있습니다. 지자체 조례의 2분의 1 완화 기준, 10대 규모 2단 기계식 계산 예시, 2.5m 주차구획 규격과 진행 절차를 정리했습니다.',
    category: '용도변경·대수선',
    publishedAt: '2026-12-30',
    updatedAt: '2027-01-02',
    lawCheckedAt: '2027-01-02',
    image: {
      src: '/post_img/covers/mechanical-parking-removal.webp',
      width: 716,
      height: 537,
      alt: '두 대의 승용차를 위아래로 주차한 기계식 주차 설비 모형',
      caption: '위아래로 두 대를 세우는 2단 기계식 주차장 예시입니다. (AI 생성 이미지)',
    },
  },
  {
    slug: 'existing-building-elevator',
    title: '기존 건물에 엘리베이터 설치할 때: 외부 증축 vs 내부 계단실, 인허가와 기준',
    cardTitle: '기존 건물에 엘리베이터를 설치하려면?',
    seoTitle: '기존 건물 엘리베이터 설치, 외부 증축·내부 계단실 인허가와 기준',
    description:
      '3~5층 상가·근린생활시설·다가구주택에 엘리베이터를 새로 설치할 때 외부 증축과 내부 설치의 차이, 증축·대수선 인허가 기준, 장애인용 승강기 면적 제외 특례와 주의점, 진행 순서와 비용 항목을 정리했습니다.',
    category: '용도변경·대수선',
    publishedAt: '2026-12-30',
    updatedAt: '2027-01-02',
    lawCheckedAt: '2027-01-02',
    image: {
      src: '/post_img/covers/existing-building-elevator.webp',
      width: 716,
      height: 537,
      alt: '벽돌 건물 바깥에 유리 승강로와 연결 통로를 붙인 모형',
      caption: '기존 건물 외벽에 승강로를 덧붙이는 방식입니다. (AI 생성 이미지)',
    },
  },
  {
    slug: 'building-use-change',
    title: '건물 용도변경, 허가와 신고는 어떻게 다를까',
    cardTitle: '용도변경 허가와 신고의 차이',
    seoTitle: '건물 용도변경 허가·신고 차이, 절차와 비용 항목',
    description:
      '지금 용도와 바꿀 용도를 고르면 허가인지 신고인지 알 수 있습니다. 시설군 표, 주차장 추가 기준, 용도변경 절차와 비용이 생기는 항목을 정리했습니다.',
    category: '용도변경·대수선',
    publishedAt: '2026-12-26',
    updatedAt: '2027-01-02',
    lawCheckedAt: '2027-01-02',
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
    cardTitle: '건폐율과 용적률, 내 땅에 얼마나 지을까?',
    seoTitle: '건폐율·용적률 계산기와 서울 용도지역별 한시 완화(2026 광진구 실데이터)',
    description:
      '대지면적과 용도지역을 넣으면 건축면적과 지상 연면적 한도가 나옵니다. 서울 용도지역별 건폐율·용적률 표, 2028년 5월 한시 완화, 2026년 광진구 제2종일반주거 신축 60건 중 35건(58.3%)의 완화 활용 집계를 함께 정리했습니다.',
    category: '건축 규모',
    publishedAt: '2026-12-26',
    updatedAt: '2027-01-01',
    lawCheckedAt: '2027-01-01',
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
    cardTitle: '1종과 2종 근린생활시설의 차이',
    seoTitle: '1종·2종 근린생활시설 차이와 업종별 면적 기준',
    description:
      '카페, 음식점, 의원, 학원, 사무실이 1종인지 2종인지 업종과 면적으로 정리했습니다. 근린생활시설을 원룸이나 주택으로 쓰면 생기는 문제도 설명합니다.',
    category: '용도변경·대수선',
    publishedAt: '2026-12-26',
    updatedAt: '2026-12-31',
    lawCheckedAt: '2026-12-31',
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
    cardTitle: '대수선의 범위와 허가·신고 기준',
    seoTitle: '대수선 범위 8가지와 허가·신고 차이',
    description:
      '내력벽, 기둥, 보, 계단, 외벽 마감재 공사가 대수선에 해당하는 기준을 정리했습니다. 허가와 신고가 갈리는 조건, 감리 대상, 인테리어 공사와의 차이도 설명합니다.',
    category: '용도변경·대수선',
    publishedAt: '2026-12-26',
    updatedAt: '2026-12-31',
    lawCheckedAt: '2026-12-31',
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
    cardTitle: '건물 철거 전 해체허가와 신고 기준',
    seoTitle: '건물 철거 해체허가·해체신고 기준과 건축사 상주감리 절차',
    description:
      '연면적 500㎡ 미만·높이 12m 미만·지상·지하 3개 층 이하 등 해체신고와 해체허가 기준, 해체계획서 심의, 허가권자 지정 상주감리, 석면 조사와 건축물대장 말소까지 정리했습니다.',
    category: '용도변경·대수선',
    publishedAt: '2026-12-30',
    updatedAt: '2027-01-02',
    lawCheckedAt: '2027-01-02',
    image: {
      src: '/post_img/covers/building-demolition-permit-supervision.webp',
      width: 716,
      height: 537,
      alt: '일부 벽체가 남은 철거 현장과 굴착기 모형',
      caption: '건물 일부를 해체한 현장을 표현했습니다. (AI 생성 이미지)',
    },
  },
  {
    slug: 'warehouse-building-permit',
    title: '물류창고 건축허가: 땅을 사기 전에 확인할 것',
    cardTitle: '물류창고 부지 매입 전 확인할 것',
    seoTitle: '물류창고 건축허가 조건, 용도지역·도로·소방 기준',
    description:
      '물류창고를 지을 수 있는 용도지역, 진입도로 너비, 방화구획과 스프링클러, 주차 기준을 여주 물류센터(49,664㎡) 실제 설계 수치와 함께 정리했습니다.',
    category: '창고·숙박',
    publishedAt: '2026-12-26',
    updatedAt: '2026-12-31',
    lawCheckedAt: '2026-12-31',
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
    cardTitle: '생활형숙박시설을 오피스텔로 바꾸려면?',
    seoTitle: '생활형숙박시설 오피스텔 용도변경, 2027년 말 유예 전 4가지 관문',
    description:
      '2025년 9월 말까지 신청한 생활형숙박시설의 이행강제금 부과 유예가 2027년 말 끝납니다. 지구단위계획, 복도폭 완화 특례, 부설주차장, 소유자 동의의 4가지 관문과 숙박업 영업신고 비교, 건축사 사전 타당성 검토 항목을 정리했습니다.',
    category: '창고·숙박',
    publishedAt: '2026-12-30',
    updatedAt: '2027-01-02',
    lawCheckedAt: '2027-01-02',
    image: {
      src: '/project_img/optimized/22-790.webp',
      width: 790,
      height: 790,
      alt: '저층 상가와 상부 주거 공간으로 구성된 화양동 복합건물 외관',
      caption: '을지건축의 화양동 오피스텔·도시형생활주택·근린생활시설(2021) 신축 사례입니다.',
    },
  },
  {
    slug: 'seoul-lodging-remodeling-financing',
    title: '서울 숙박시설 리모델링·호스텔 전환, 어떤 자금으로 고치고 비용은 어디에 드나요',
    cardTitle: '호스텔 리모델링 비용과 자금 마련',
    seoTitle: '서울 호스텔·호텔 리모델링 자금 구조, 관광기금·대출·공사비 정리',
    description:
      '2026년 서울 기존건물 숙박 전환·수선 허가 229곳의 규모 분포를 바탕으로 개인 건물주·운영사·펀드별 자금 출처와 관광진흥개발기금·금융권 대출 조건, 소방·주차·하수도원인자부담금 등 비용 구조를 정리했습니다.',
    category: '창고·숙박',
    publishedAt: '2026-12-30',
    updatedAt: '2027-01-02',
    lawCheckedAt: '2027-01-02',
    image: {
      src: '/post_img/covers/seoul-lodging-remodeling-financing.webp',
      width: 716,
      height: 537,
      alt: '이층 침대가 놓인 객실과 공용 거실을 복도로 연결한 호스텔 모형',
      caption: '기존 건물에 객실과 공용 공간을 나누어 배치한 예시입니다. (AI 생성 이미지)',
    },
  },
  {
    slug: 'seoul-hostel-conversion-data',
    title: '서울에서 호스텔로 바뀐 건물, 허가 기록 117곳을 세어 봤습니다',
    cardTitle: '서울에서 호스텔로 바뀐 건물 117곳',
    seoTitle: '호스텔 용도변경 통계, 서울 117곳의 면적과 이전 용도',
    description:
      '2026년 1~11월 서울에서 처음 숙박시설이 된 건물 117곳의 면적, 위치, 이전 용도를 허가 기록으로 집계했습니다. 면적이 300㎡ 바로 아래에 몰린 모습과 그 면적에서 달라지는 소방 기준도 정리했습니다.',
    category: '창고·숙박',
    publishedAt: '2026-12-28',
    updatedAt: '2027-01-02',
    lawCheckedAt: '2027-01-02',
    image: {
      src: '/post_img/covers/seoul-hostel-conversion-data.webp',
      width: 716,
      height: 537,
      alt: '강과 다리 주변의 건물에 핀을 꽂은 도시 모형',
      caption: '숙박시설 전환 현황을 표현한 개념도입니다. 핀은 실제 허가 위치와 무관합니다. (AI 생성 이미지)',
    },
  },
  {
    slug: 'hostel-hotel-conversion',
    title: '호스텔과 관광호텔 차이, 건물을 바꾸기 전에 볼 것',
    cardTitle: '호스텔과 관광호텔의 차이',
    seoTitle: '호스텔 호텔 차이와 용도변경 조건',
    description:
      '호스텔, 소형호텔, 관광호텔의 객실 수와 시설 기준을 비교했습니다. 근린생활시설이나 사무실을 숙박시설로 바꿀 때 확인할 용도지역, 도로, 학교 거리, 소방 기준도 정리했습니다.',
    category: '창고·숙박',
    publishedAt: '2026-12-26',
    updatedAt: '2026-12-31',
    lawCheckedAt: '2026-12-31',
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
    cardTitle: '농막과 농촌체류형 쉼터의 차이',
    seoTitle: '농막과 체류형 쉼터 차이, 면적·조건·신고 방법',
    description:
      '농막은 20㎡ 이하 창고이고 잠을 잘 수 없습니다. 농촌체류형 쉼터는 33㎡ 이하 임시숙소입니다. 땅 크기, 도로, 신고 조건과 농지전용 부담금 계산을 정리했습니다.',
    category: '주택',
    publishedAt: '2026-12-26',
    updatedAt: '2026-12-31',
    lawCheckedAt: '2026-12-31',
    image: {
      src: '/project_img/optimized/87-790.webp',
      width: 790,
      height: 790,
      alt: '산기슭에 단독주택이 줄지어 선 화성시 남양읍 전원주택단지 조감도',
      caption: '화성시 남양읍 전원주택단지 조감도. 농지에 집을 지으려면 농지전용을 거쳐야 합니다.',
    },
  },
];

// 전용 커버가 없는 새 글의 목록과 공유 카드에만 주제별 이미지를 쓴다.
const categoryCovers: Record<string, string> = {
  '건축 규모': 'floor-area-ratio-calculator',
  '건축 법령': 'building-act-changes-2027',
  '공사감리': 'construction-supervision-types-guide',
  '위반건축물': 'legalization-examples',
  '용도변경·대수선': 'building-use-change-cost',
  '주택': 'multi-household-housing-types',
  '창고·숙박': 'seoul-lodging-remodeling-financing',
};

export const postCover = (post: PostMeta) =>
  post.image ?? findPost(categoryCovers[post.category])?.image ?? {
    src: '/post_img/covers/architect-design-fee-contract-checklist.webp',
    width: 716,
    height: 537,
    alt: '도면과 주택 모형이 놓인 작업대',
  };

export const postPath = (post: PostMeta) => `/blog/${post.slug}`;

export const findPost = (slug: string | undefined): PostMeta | undefined =>
  posts.find((post) => post.slug === slug);

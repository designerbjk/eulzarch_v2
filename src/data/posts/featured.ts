import type { PostMeta } from './types.ts';

/** Total number of guides in src/data/posts/index.ts (verified during prerender). */
export const TOTAL_POST_COUNT = 68;

/** Latest 6 guides displayed on the homepage without loading the full archive metadata. */
export const featuredPosts: PostMeta[] = [
  {
    slug: 'gangnam-yeoksam-rooftop-legalization-simulation',
    title: '강남구 역삼동 다가구주택 옥탑방 무단증축(38㎡) 양성화 사전검토 시뮬레이션: 비용·정북일조·구조·심의 체크리스트',
    cardTitle: '강남구 다가구 옥탑 무단증축 양성화 시뮬레이션',
    seoTitle: '강남구 역삼동 다가구주택 옥탑방 무단증축 양성화 비용 계산·정북일조·현장조사서 시뮬레이션',
    description:
      '강남구 제2종일반주거지역 다가구주택(연면적 398㎡) 옥탑방·계단실 38㎡ 무단증축을 가정한 비식별 사전검토 시뮬레이션. 특별법 과태료(5회분) vs 조건부 추인 vs 2027-02-12 개정 이행강제금 5년 누적 비용 비교, Before/After 단면·일조 다이어그램과 강남구 건축위원회 심의·현장조사서 체크리스트를 정리했습니다.',
    category: '위반건축물',
    publishedAt: '2027-01-02',
    updatedAt: '2027-01-02',
    lawCheckedAt: '2027-01-02',
    image: {
      src: '/post_img/covers/gangnam-yeoksam-rooftop-legalization-simulation.webp',
      width: 960,
      height: 720,
      alt: '강남구 역삼동 다가구주택 옥탑 38㎡ 무단증축 Before와 특별법 양성화 심의 보완안 After를 비교한 단면·정북일조 검토 다이어그램',
      caption: '강남구 역삼동 제2종일반주거지역 다가구주택 옥탑 무단증축(38㎡) 비식별 시뮬레이션 단면·일조 검토안입니다.',
    },
  },
  {
    slug: 'hostel-vs-gosiwon-conversion-profitability',
    title: '고시원보다 잘 번다는 호스텔, 막상 해보고 후회하는 이유: 월 3% 수익 계산과 평면·인허가 기준',
    cardTitle: '호스텔 vs 고시원 수익률과 용도변경 함정',
    seoTitle: '호스텔 vs 고시원 수익률·투자금 역산(월 3% 기준)과 용도변경·인허가·객실 평면 설계 기준',
    description:
      '고시원보다 수익이 낫다는 말에 호스텔을 인수하거나 상가·고시원을 용도변경했다가 기대에 못 미치는 경우를 숫자와 법규로 따져 봤습니다. 월 3% 수익률 역산, 25평 권리금 매물과 직접 조성 비교, 50평 2실·4실 평면 차이, 2022년 개정 서울 고시원 조례와 계약 전 점검 항목을 정리했습니다.',
    category: '창고·숙박',
    publishedAt: '2027-01-02',
    updatedAt: '2027-01-02',
    lawCheckedAt: '2027-01-02',
    image: {
      src: '/post_img/covers/hostel-vs-gosiwon-conversion-profitability.webp',
      width: 716,
      height: 537,
      alt: '좁은 복도에 소형 1인실이 늘어선 고시원 평면 모형과 객실·공용 라운지를 갖춘 호스텔 평면 모형을 나란히 비교한 모습',
      caption: '같은 면적에서도 고시원과 호스텔은 객실 크기와 복도·공용 공간 구성이 크게 다릅니다. (AI 생성 이미지)',
    },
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
    image: {
      src: '/post_img/covers/gangnam-violation-cost-comparison.webp',
      width: 716,
      height: 537,
      alt: '옥탑·발코니·측면 증축부를 표시한 다섯 종류의 도심 건물 모형과 그 앞에 높이가 다르게 쌓인 동전',
      caption: '주택·근생빌라·꼬마빌딩 등 건물 유형에 따라 양성화·원상복구·이행강제금 부담이 달라집니다. (AI 생성 이미지)',
    },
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
    image: {
      src: '/post_img/covers/building-use-change-documents-procedure.webp',
      width: 716,
      height: 537,
      alt: '순서대로 정리된 평면도와 서류철 위에 놓인 3층 근린생활시설 모형과 제도용 펜',
      caption: '용도변경 접수 전 도면과 서류를 단계별로 준비하는 과정을 표현했습니다. (AI 생성 이미지)',
    },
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
    image: {
      src: '/post_img/covers/legalization-completion-date-proof.webp',
      width: 716,
      height: 537,
      alt: '시간대별 항공사진 세 장에 나타난 옥상 증축부와 그 옆의 황동 확대경, 나무 자',
      caption: '시계열 항공사진 등으로 2023년 말 이전 완공 사실을 확인하는 모습을 표현했습니다. (AI 생성 이미지)',
    },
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
    image: {
      src: '/post_img/covers/villa-common-area-legalization-consent.webp',
      width: 716,
      height: 537,
      alt: '옥탑과 현관, 발코니를 나무색으로 표시한 다세대주택 모형과 이웃 건물 경계, 앞마당에 모인 입주민 모형',
      caption: '다세대·빌라 공용부분 양성화 시 구분소유자 동의와 인접 경계·일조 검토를 표현했습니다. (AI 생성 이미지)',
    },
  },
];

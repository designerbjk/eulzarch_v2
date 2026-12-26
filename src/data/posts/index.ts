import type { PostMeta } from './types.ts';

export type { PostMeta } from './types.ts';

// 제목, 설명, 사진만 둔다. 모든 화면에서 불러오는 파일이라 본문은 bodies.ts에 따로 있다.

/** 목록에 나오는 순서 */
export const posts: PostMeta[] = [
  {
    slug: 'sunlight-setback-2026',
    title: '일조권 사선제한 완화: 높이 17m까지는 5m만 띄웁니다',
    seoTitle: '일조권 사선제한 완화, 2026년 11월 바뀐 정북일조 기준',
    description:
      '2026년 11월 12일부터 높이 10m 초과 17m 이하 부분은 북쪽 대지경계선에서 5m만 띄우면 됩니다. 종전 기준과의 차이, 적용 시점, 적용되지 않는 땅을 정리했습니다.',
    category: '건축 규모',
    publishedAt: '2026-12-26',
    updatedAt: '2026-12-26',
    image: {
      src: '/project_img/optimized/62-790.webp',
      width: 790,
      height: 790,
      alt: '위층이 뒤로 물러난 반포동 도시형원룸 조감도',
      caption: '반포동 도시형원룸(2011) 조감도. 꼭대기 층이 사선으로 깎여 있습니다.',
    },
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
    slug: 'building-penalty-charge',
    title: '이행강제금 계산 방법과 2027년 2월부터 달라지는 점',
    seoTitle: '이행강제금 계산 방법, 부과 횟수와 2027년 개정',
    description:
      '위반건축물 이행강제금은 시가표준액의 50%에 위반면적과 위반별 비율을 곱해 계산합니다. 1년 2회 부과, 감경 사유, 2027년 2월 12일부터 바뀌는 내용을 정리했습니다.',
    category: '위반건축물',
    publishedAt: '2026-12-26',
    updatedAt: '2026-12-26',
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

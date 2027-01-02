import type { PostImage, PostMeta } from './types.ts';

// 전용 커버가 없는 새 글의 목록과 공유 카드에만 주제별 이미지를 쓴다.
const categoryCoverImages: Record<string, PostImage> = {
  '건축 규모': {
    src: '/project_img/optimized/60-790.webp',
    width: 790,
    height: 790,
    alt: '도로 모퉁이 땅에 계획한 창신동 근린생활시설 및 다가구 모형',
    caption: '종로구 창신동 근린생활시설 및 다가구(2017) 규모 검토 모형.',
  },
  '건축 법령': {
    src: '/post_img/covers/building-act-changes-2027.webp',
    width: 716,
    height: 537,
    alt: '계단실과 사무 공간 사이의 벽을 강조한 건물 단면 그림',
    caption: '층별 공간과 계단실의 경계를 강조한 개념도입니다. (AI 생성 이미지)',
  },
  공사감리: {
    src: '/post_img/covers/construction-supervision-types-guide.webp',
    width: 716,
    height: 537,
    alt: '타워크레인 아래 기둥과 바닥을 시공하는 골조 공사 모형',
    caption: '철근과 거푸집, 동바리가 보이는 골조 공사 단계입니다. (AI 생성 이미지)',
  },
  위반건축물: {
    src: '/post_img/covers/legalization-examples.webp',
    width: 716,
    height: 537,
    alt: '옥탑과 발코니, 건물 옆 증축부를 각각 강조한 세 채의 주택 그림',
    caption: '건물에서 어느 부분이 늘어났는지 위치별로 구분했습니다. (AI 생성 이미지)',
  },
  '용도변경·대수선': {
    src: '/post_img/covers/building-use-change-cost.webp',
    width: 716,
    height: 537,
    alt: '주차장과 카페, 사무실을 층별로 분리해 보여 주는 건물 모형',
    caption: '같은 건물이라도 층별로 쓰임이 다르면 필요한 공사가 달라집니다. (AI 생성 이미지)',
  },
  주택: {
    src: '/post_img/yeonhui-multi-household.webp',
    width: 790,
    height: 441,
    alt: '지상 4층 규모의 연희동 다가구주택 조감도',
    caption: '연희동 다가구주택(2019) 조감도. 지하 1층, 지상 4층.',
  },
  '창고·숙박': {
    src: '/post_img/covers/seoul-lodging-remodeling-financing.webp',
    width: 716,
    height: 537,
    alt: '이층 침대가 놓인 객실과 공용 거실을 복도로 연결한 호스텔 모형',
    caption: '기존 건물에 객실과 공용 공간을 나누어 배치한 예시입니다. (AI 생성 이미지)',
  },
};

const defaultCoverImage: PostImage = {
  src: '/post_img/covers/architect-design-fee-contract-checklist.webp',
  width: 716,
  height: 537,
  alt: '도면과 주택 모형이 놓인 작업대',
  caption: '',
};

export const postCover = (post: PostMeta): PostImage =>
  post.image ?? categoryCoverImages[post.category] ?? defaultCoverImage;

export const postPath = (post: PostMeta) => `/blog/${post.slug}`;

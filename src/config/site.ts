export interface PrincipalArchitect {
  /** JSON-LD Person 엔티티 @id */
  id?: string;
  name: string;
  title: string;
  /** 건축사 자격등록번호 등 공식 확인된 번호가 확정되면 입력 (미확인 정보 추측 입력 금지) */
  licenseNo?: string;
  /** 대표자·감수자 전문 분야 (JSON-LD Person.knowsAbout 및 회사소개 노출) */
  knowsAbout?: string[];
  /** 공식 확인된 소속·역할 중심의 간결한 소개 */
  description?: string;
}

export interface SiteConfig {
  url: string;
  organizationId: string;
  websiteId: string;
  companyName: string;
  address: string;
  /** 도로명 주소 */
  roadAddress?: string;
  phone: string;
  phoneHref: string;
  fax: string;
  email: string;
  logoPath: string;
  ogImagePath: string;
  blogUrl: string;
  /** 법인 설립 연도 (공개 기업정보 기준 1998년 11월 11일) */
  foundingYear?: number;
  /** 법인 설립일 (ISO 8601, Schema.org Organization.foundingDate용) */
  foundingDate?: string;
  /** 프로젝트 아카이브 시작 연도 (TimelineSection / Projects_Data 기준 1985년~) */
  archiveStartYear?: number;
  /** 회사 핵심 전문 분야 (Organization.knowsAbout 및 회사소개 신뢰 정보) */
  specialties?: string[];
  /** 카카오톡 채널 상담 URL. 값을 넣으면 상담 안내·간편 상담 폼과 조직 sameAs에 자동 반영됩니다. */
  kakaoChannelUrl?: string;
  /** 구글 비즈니스 프로필 URL. 값을 넣으면 조직 JSON-LD sameAs에 자동 반영됩니다. */
  googleBusinessProfileUrl?: string;
  /** 네이버 플레이스 URL. 값을 넣으면 조직 JSON-LD sameAs에 자동 반영됩니다. */
  naverPlaceUrl?: string;
  /** 유튜브 채널 URL. 값을 넣으면 조직 JSON-LD sameAs에 자동 반영됩니다. */
  youtubeUrl?: string;
  /** 대표자·감수자 정보. 값을 넣으면 회사소개, 블로그 감수 정보 박스, JSON-LD Person에 자동 반영됩니다. */
  principalArchitect?: PrincipalArchitect;
}

export const site: SiteConfig = {
  url: 'https://eulzarch.com',
  organizationId: 'https://eulzarch.com/#organization',
  websiteId: 'https://eulzarch.com/#website',
  companyName: '을지엔지니어링 종합건축사사무소',
  address: '서울시 강남구 삼성동 10-9 도안빌딩 2층전관',
  roadAddress: '서울특별시 강남구 선릉로120길 13, 2층 (삼성동, 도안빌딩)',
  phone: '02-511-8194',
  phoneHref: 'tel:02-511-8194',
  fax: '02-547-8395',
  email: 'eulz8194@naver.com',
  logoPath: '/logo/logo.svg',
  ogImagePath: '/og-image.jpg',
  blogUrl: 'https://blog.naver.com/eulzarch',
  foundingYear: 1998,
  foundingDate: '1998-11-11',
  archiveStartYear: 1985,
  specialties: [
    '위반건축물 양성화·추인',
    '건축설계·기획설계',
    '공사감리',
    '용도변경·대수선·리노베이션',
    '지구단위계획·규모검토',
    '부동산 개발 컨설팅',
  ],
  principalArchitect: {
    id: 'https://eulzarch.com/company#principal-architect',
    name: '황건',
    title: '대표이사',
    // licenseNo: '공식 확인된 자격등록번호가 확정된 경우에만 입력 (추측 입력 금지)',
    knowsAbout: [
      '건축설계',
      '공사감리',
      '위반건축물 양성화',
      '용도변경·대수선 인허가',
      '건축법규·규모검토',
      '지구단위계획',
      '부동산 개발 컨설팅',
    ],
    description:
      '서울 강남구 삼성동 소재 (주)을지엔지니어링 종합건축사사무소 대표이사로서 건축설계·공사감리·용도변경·위반건축물 양성화 등 실무 가이드의 최종 검토 및 감수를 총괄합니다.',
  },
};

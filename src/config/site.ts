export interface PrincipalArchitect {
  name: string;
  title: string;
  licenseNo?: string;
}

export interface SiteConfig {
  url: string;
  organizationId: string;
  websiteId: string;
  companyName: string;
  address: string;
  phone: string;
  phoneHref: string;
  fax: string;
  email: string;
  logoPath: string;
  ogImagePath: string;
  blogUrl: string;
  /** 카카오톡 채널 상담 URL. 값을 넣으면 상담 안내·간편 상담 폼과 조직 sameAs에 자동 반영됩니다. */
  kakaoChannelUrl?: string;
  /** 구글 비즈니스 프로필 URL. 값을 넣으면 조직 JSON-LD sameAs에 자동 반영됩니다. */
  googleBusinessProfileUrl?: string;
  /** 네이버 플레이스 URL. 값을 넣으면 조직 JSON-LD sameAs에 자동 반영됩니다. */
  naverPlaceUrl?: string;
  /** 유튜브 채널 URL. 값을 넣으면 조직 JSON-LD sameAs에 자동 반영됩니다. */
  youtubeUrl?: string;
  /** 대표 건축사·감수자 정보. 값을 넣으면 블로그 감수 정보 박스와 Article JSON-LD author(Person)에 자동 반영됩니다. */
  principalArchitect?: PrincipalArchitect;
}

export const site: SiteConfig = {
  url: 'https://eulzarch.com',
  organizationId: 'https://eulzarch.com/#organization',
  websiteId: 'https://eulzarch.com/#website',
  companyName: '을지엔지니어링 종합건축사사무소',
  address: '서울시 강남구 삼성동 10-9 도안빌딩 2층전관',
  phone: '02-511-8194',
  phoneHref: 'tel:02-511-8194',
  fax: '02-547-8395',
  email: 'eulz8194@naver.com',
  logoPath: '/logo/logo.svg',
  ogImagePath: '/og-image.jpg',
  blogUrl: 'https://blog.naver.com/eulzarch',
};

/** 문단 안 링크는 [글자](/경로) 또는 [글자](https://주소)로 쓴다. */
export type Block =
  | { type: 'p'; text: string }
  | { type: 'list'; items: string[]; ordered?: boolean }
  | { type: 'table'; caption: string; headers: string[]; rows: string[][] }
  | { type: 'bars'; bars: PostBar[] }
  | { type: 'tool'; tool: 'setback' | 'floorArea' | 'useChange' | 'penaltyRates' };

export interface PostSection {
  title: string;
  blocks: Block[];
}

/** percent는 막대 길이(0~100) */
export interface PostBar {
  label: string;
  value: string;
  percent: number;
}

export interface PostImage {
  src: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
}

/** 목록, 검색 제목, 사이트맵에 쓰는 정보 */
export interface PostMeta {
  slug: string;
  /** 본문 제목(h1)과 목록 제목 */
  title: string;
  /** 검색 결과에 나오는 제목. 회사 이름은 자동으로 붙는다. */
  seoTitle: string;
  description: string;
  category: string;
  publishedAt: string;
  updatedAt: string;
  /** 사진이 없는 글의 목록 막대그림 */
  bars?: PostBar[];
  /** 없으면 목록에 bars가, bars도 없으면 이행강제금 막대그림이 나온다. */
  image?: PostImage;
}

export interface PostBody {
  lead: string;
  sections: PostSection[];
  /** 구조화 데이터에도 그대로 들어가므로 링크를 넣지 않는다. */
  faq: Array<{ question: string; answer: string }>;
  sources: Array<{ label: string; href: string }>;
  /** Projects_Data의 slug */
  projects?: string[];
  related: string[];
}

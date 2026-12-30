/** 문단 안 링크는 [글자](/경로) 또는 [글자](https://주소)로 쓴다. */
export type Block =
  | { type: 'p'; text: string }
  | { type: 'list'; items: string[]; ordered?: boolean }
  | { type: 'table'; caption: string; headers: string[]; rows: string[][] }
  | { type: 'bars'; bars: PostBar[] }
  | { type: 'caseIndex'; cases: CaseStudy[] }
  | { type: 'case'; item: CaseStudy }
  | { type: 'tool'; tool: 'setback' | 'floorArea' | 'useChange' | 'penaltyRates' };

/** yes: 기준에 맞음, check: 조건을 더 맞춰야 함, no: 신고 대상이 아님 */
export type CaseVerdict = 'yes' | 'check' | 'no';

/** 건물 단면의 한 층. 위층부터 적는다. width는 전체 너비(100)에 대한 비율이다. */
export interface CaseFloor {
  label: string;
  use: 'home' | 'shop' | 'parking';
  width?: number;
  /** 허가 없이 늘리거나 바꾼 부분이면 빗금을 넣는다. */
  violation?: boolean;
  /** 층 옆에 허가 없이 붙인 부분. 두 줄로 적는다. */
  added?: { label: [string, string]; width: number };
}

export type CaseDrawing =
  | { type: 'floors'; floors: CaseFloor[] }
  | { type: 'split' }
  | { type: 'noRoad' }
  | { type: 'boundary' }
  | { type: 'house' };

export interface CaseStudy {
  /** 글 안에서 바로 가는 주소(#id) */
  id: string;
  title: string;
  verdict: CaseVerdict;
  drawing: CaseDrawing;
  /** 그림을 못 보는 사람에게 읽어 줄 설명 */
  drawingAlt: string;
  situation: string;
  /** fits가 없으면 맞는지 따로 확인해야 하는 항목이다. */
  sums: Array<{ label: string; value: string; rule: string; fits?: boolean }>;
  reason: string;
  nextTitle: string;
  next: string[];
}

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

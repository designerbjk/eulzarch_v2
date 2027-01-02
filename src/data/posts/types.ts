/** 문단 안 링크는 [글자](/경로) 또는 [글자](https://주소)로 쓴다. */
export interface LawCitationItem {
  statute: string;
  summary: string;
  href?: string;
}

export interface ChecklistItem {
  label: string;
  detail: string;
  badge?: string;
}

export type Block =
  | { type: 'p'; text: string }
  | { type: 'list'; items: string[]; ordered?: boolean }
  | { type: 'table'; caption: string; headers: string[]; rows: string[][] }
  | { type: 'bars'; bars: PostBar[] }
  | { type: 'caseIndex'; cases: CaseStudy[] }
  | { type: 'case'; item: CaseStudy }
  | { type: 'lawBox'; title: string; checkedAt?: string; items: LawCitationItem[]; note?: string }
  | { type: 'checklist'; title: string; items: ChecklistItem[] }
  | { type: 'image'; src: string; width: number; height: number; alt: string; caption?: string }
  | {
      type: 'tool';
      tool:
        | 'setback'
        | 'sunlightCalc'
        | 'floorArea'
        | 'useChange'
        | 'penaltyRates'
        | 'supervision'
        | 'atticBalcony'
        | 'zebChecker'
        | 'sewerageFee'
        | 'legalizationPenalty';
    };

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
  /** 본문 제목(h1) */
  title: string;
  /** 목록과 공유 이미지에 쓰는 짧은 제목 */
  cardTitle?: string;
  /** 검색 결과에 나오는 제목. 회사 이름은 자동으로 붙는다. */
  seoTitle: string;
  description: string;
  category: string;
  publishedAt: string;
  updatedAt: string;
  /** 법령·조례 확인 기준일(YYYY-MM-DD). 생략하면 updatedAt을 쓴다. */
  lawCheckedAt?: string;
  /** 이전 글 형식과 호환하기 위한 수치. 목록에서는 사용하지 않는다. */
  bars?: PostBar[];
  image?: PostImage;
}

export interface PostSummary {
  title?: string;
  points: string[];
}

export interface PostHowTo {
  name: string;
  description: string;
  /** ISO 8601 duration (예: P14D, P30D) */
  totalTime?: string;
  steps: Array<{ name: string; text: string }>;
}

export interface PostBody {
  lead: string;
  /** 본문 상단 결론 선행(TL;DR) 요약 박스 */
  summary?: PostSummary;
  /** 절차형 가이드의 HowTo JSON-LD 구조화 데이터 */
  howTo?: PostHowTo;
  sections: PostSection[];
  /** 구조화 데이터에도 그대로 들어가므로 링크를 넣지 않는다. */
  faq: Array<{ question: string; answer: string }>;
  sources: Array<{ label: string; href: string }>;
  /** Projects_Data의 slug */
  projects?: string[];
  related: string[];
}

# 위반건축물 양성화 상담 홈 소식·SEO: 실행 계획

## Goal
홈페이지에 ‘양성화상담 환영’ 소식형 상담 배너를 추가하고, 즉시 전화 및 문의 전환을 제공한다. 정보는 제공 기사에 근거하되 개별 대상·절차 확인이 필요한 상담 안내로 제한하며, 홈의 SEO·구조화 데이터 기반을 함께 보강한다.

## Background
- 홈은 `src/pages/HomePage.tsx:11-21`에서 `MainVisualSection → ProjectSection → WhatBannerSection → AboutSection → ContactSection` 순으로 섹션을 구성한다. 새 소식은 별도 라우트가 아니라 홈 섹션으로 배치할 수 있다.
- `src/sections/WhatBannerSection.tsx:4-40`은 중앙 정렬 메시지와 CTA를 갖는 파란색 배너이며, 기존 다운로드 CTA와 인접해 상담 CTA를 두는 패턴이 맞다. `src/sections/ProjectSection.tsx:50-94`는 카드 목록+MORE, `src/sections/AboutSection.tsx:112-183`는 이미지+설명+CTA 패턴을 제공한다.
- `src/sections/ContactSection.tsx:47-101`은 `#contact` 앵커, 전화 링크 `tel:02-511-8194`, 문의 폼을 제공한다. 독립 문의 경로는 `src/pages/Contact.tsx:4-8`, `src/App.tsx:25-43`에 있다.
- `index.html:2-12`에는 공통 title·description·keywords만 있으며 OG, canonical, JSON-LD가 없다. `src/components/Layout.tsx:5-16`은 모든 페이지가 공유하는 구조화 데이터 삽입 지점이며, `src/main.tsx:1-13`과 `src/App.tsx:25-43`은 페이지별 메타 확장 지점이다.
- 사이트 전화 CTA는 `src/components/Footer.tsx:27`, `src/sections/ContactSection.tsx:61`에 이미 같은 번호로 존재한다. 기존 홈·SEO 구성의 출발점은 커밋 `455bb50`이다.
- 제공 기사(https://www.ancnews.kr/news/articleView.html?idxno=20691)는 2026년 12월 17일 시행 예정인 한시적 제도, 적용 대상·세부 절차의 확인 필요성을 다룬다. 배너는 자동 승인 또는 적용을 보장하지 않아야 한다.
- Google은 visible content와 일치하는 Organization 구조화 데이터를 권장하며, Service JSON-LD는 리치 결과 또는 노출을 보장하지 않는다. https://developers.google.com/search/docs/appearance/structured-data/organization / https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data

## Approach

별도 라우트를 만들거나 기존 `WhatBannerSection`에 내용을 섞지 않는다. 홈의 `MainVisualSection` 직후에 독립 `RegularizationConsultationSection`을 배치해 시의성 있는 상담 정보를 먼저 보이고, 기존 회사소개 배너의 책임은 유지한다.

배너는 자체 제작한 건축 도면·체크리스트 그래픽과 텍스트를 2열(모바일 1열)로 구성한다. 제목은 `양성화상담 환영`, 보조 라벨은 `2026년 제도 안내`로 두며, 2026년 12월 17일 시행 예정이라는 기사 기반 안내, 개별 대상·절차 확인 필요, 법률 자문 아님·적용/승인 비보장·최종 법령/관할기관 확인 필요를 visible text로 명시한다. ANC 원문은 새 창으로 여는 출처 링크로 제공한다.

전환은 `tel:02-511-8194` 전화 CTA와 `#contact` 이동 CTA를 함께 제공한다. 배너는 접수 완료를 약속하지 않고 `문의 방법 보기`로 표현한다. 현재 문의 폼은 실제 API 전송이 없으므로, 백엔드가 확인되지 않으면 성공 alert를 제거하고 전화·이메일 대체 경로와 준비 중 상태를 명시한다.

SEO는 이번 홈 변경에 한정한다. `index.html`에 홈의 정적 title·description·canonical·OG/Twitter 기본 태그를 두고, `Organization` JSON-LD는 공통 레이아웃에, visible 서비스 설명과 일치하는 `Service` JSON-LD는 홈에만 둔다. 모든 라우트의 런타임 메타 관리와 프로젝트 상세 SEO는 별도 작업으로 분리한다. canonical·구조화 데이터의 운영 도메인과 회사 정보는 실제 배포 전 검증된 값만 사용한다.

## Work Items

### 1. 배포 전 사실값·문의 전환 기준 확정

**Goal:** 배너를 공개하기 전에 회사 정보, 제도 문안, 그리고 실제 제출되지 않는 문의 폼의 사용자 안내를 확정한다.

**Done when:** 운영 custom domain, 법인명, 주소, 전화, 이메일과 기사 시행일·한시적 제도 표현을 확인한다. 확인되지 않은 우편번호·서비스 지역·가격·평가·공식 소셜 계정은 schema에서 제외한다. 이번 범위에는 문의 API 연결을 포함하지 않으며, `ContactSection`은 성공 alert 대신 ‘온라인 문의 준비 중’ 상태와 전화·이메일 대체 경로를 제공하기로 확정한다. 이 대체 안내가 적용되기 전에는 `#contact` CTA를 포함한 배너를 배포하지 않는다.

**Key files:** `src/sections/ContactSection.tsx`, `src/components/Header.tsx`, `src/components/Footer.tsx`, `wrangler.jsonc`

**Dependencies:** 없음

**Size:** S

### 2. 공유 사실값과 상담 소식 섹션 추가

**Goal:** 중복된 회사 정보를 한 곳에서 관리하고, 홈에 브랜드 일관성을 가진 자체 그래픽 상담 배너를 만든다.

**Done when:** 신규 `src/config/site.ts`가 회사명·전화·이메일·주소·운영 origin·로고·공유 이미지 경로를 제공하고, Header·Footer·ContactSection·배너가 이를 사용한다. 신규 `src/sections/RegularizationConsultationSection.tsx`는 `section`/`aria-labelledby`, 의미 있는 heading, 1200×630 자체 그래픽, 대체 텍스트, 출처 링크, 법률/승인 비보장 주의문을 제공한다. 기사 원본 사진·외부 이미지·제3자 로고는 사용하지 않는다.

**Key files:** 신규 `src/config/site.ts`, 신규 `src/sections/RegularizationConsultationSection.tsx`, 신규 `public/images/regularization-consultation.png`, `src/components/Header.tsx`, `src/components/Footer.tsx`, `src/sections/ContactSection.tsx`

**Dependencies:** Work Item 1

**Size:** M

### 3. 홈 배치와 상담 전환 흐름 연결

**Goal:** 메인 비주얼 바로 다음에 소식을 노출하고 전화·문의 경로를 정확하게 연결한다.

**Done when:** `HomePage`가 `MainVisualSection` 다음에 새 섹션을 렌더링하고, 전화 CTA는 표시 번호를 포함한 `tel:02-511-8194` 링크로 동작하며, 보조 CTA는 `#contact`로 이동한다. ContactSection은 sticky header에 가리지 않도록 scroll margin을 갖고 양성화 상담도 가능한 문의 영역임을 안내한다. Work Item 1에서 확정한 준비 중 상태와 대체 경로가 이미 적용되어 있어야 한다.

**Key files:** `src/pages/HomePage.tsx`, `src/sections/RegularizationConsultationSection.tsx`, `src/sections/ContactSection.tsx`

**Dependencies:** Work Item 2

**Size:** S

### 4. 홈 메타데이터와 구조화 데이터 추가

**Goal:** 홈 상담 콘텐츠를 과장 없이 검색·공유 가능한 형태로 설명한다.

**Done when:** `index.html`은 홈의 title·description·canonical·OG/Twitter·robots 기본 태그와 절대 운영 URL 기반 공유 이미지를 제공하며 keywords는 제거한다. 신규 `StructuredData`는 안전하게 JSON-LD를 직렬화하고, Layout에는 Organization, HomePage에는 visible text와 일치하는 Service만 렌더링한다. Service의 URL은 실제 `#regularization-consultation` 앵커와 일치하며, route-level runtime meta·404 meta·프로젝트 상세 메타는 이번 범위에서 변경하지 않는다.

**Key files:** 신규 `src/components/StructuredData.tsx`, `src/components/Layout.tsx`, `src/pages/HomePage.tsx`, `index.html`, `src/config/site.ts`

**Dependencies:** Work Items 1–3

**Size:** S

### 5. 반응형·접근성·검색·배포 검증

**Goal:** 배너와 SEO 변경이 실제 전환, 접근성, 운영 환경에서 신뢰할 수 있게 동작함을 확인한다.

**Done when:** 320px·768px·1280px에서 CTA overflow 없이 읽히고, 키보드 탐색·focus-visible·색 대비·200% 확대·reduced motion·이미지 실패 상태를 확인한다. 모바일에서 전화 링크와 `#contact` 이동을 확인하고, 홈의 title/canonical/OG/robots와 Organization·Service JSON-LD를 검사한다. Google Rich Results Test와 Schema Markup Validator로 JSON-LD를 검증하고, `pnpm run lint`, `pnpm run build`, Cloudflare Pages 미리보기의 홈 직접 진입과 anchor 이동을 통과한다. 운영 배포 후 canonical이 preview 도메인이 아닌 운영 도메인을 가리키는지 재확인하고 2026년 12월 17일 전후 문안 재검토를 운영 체크리스트에 등록한다.

**Key files:** `package.json`, `wrangler.jsonc`, Work Items 2–4의 변경 파일

**Dependencies:** Work Items 1–4

**Size:** M

## Risks and Boundaries

- 이 작업은 상담 배너·전환·SEO의 추가이며 신규 문의 백엔드나 법률 자문 서비스 구현은 포함하지 않는다.
- 운영 도메인이 확정되기 전에는 canonical과 JSON-LD의 URL을 추정해 배포하지 않는다.
- SPA의 런타임 메타는 서버 렌더링/프리렌더링을 대체하지 않는다. 비-JavaScript 검색 색인이 요구되면 별도 SEO 인프라 작업으로 분리한다.
- 시행일 전후 기사·법령·관할기관 공고를 다시 확인하지 않으면 문구가 노후화될 수 있다. 배너와 Service JSON-LD는 함께 롤백해야 한다.

## Open Questions

없음. Work Item 1에서 운영 도메인 및 회사 사실값을 확인하지 못하면, 해당 값을 추정하지 않고 canonical·Organization·Service의 배포를 보류한다.

## References
- ANC 뉴스: https://www.ancnews.kr/news/articleView.html?idxno=20691
- Google Organization structured data: https://developers.google.com/search/docs/appearance/structured-data/organization
- Google structured data introduction: https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data

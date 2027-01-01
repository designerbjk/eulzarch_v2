# 불법건축물(위반건축물) 양성화 오프사이트 확산·멀티모달 실행 키트

> **대상 브랜드**: 을지엔지니어링 종합건축사사무소 (`https://eulzarch.com`)
> **소재지**: 서울시 강남구 삼성동 10-9 도안빌딩 2층전관 · 전화 `02-511-8194` · 이메일 `eulz8194@naver.com`
> **기준 법령 확인일**: 2026년 12월 26일 ~ 2027년 1월 1일 (`src/data/legalization.ts`, `src/data/posts/gangnamLegalization.ts`, `src/data/posts/legalizationTaxOrdinance.ts` 기준)
> **목적**: `eulzarch.com`에 구축된 1차 법령 근거(「특정건축물 정리에 관한 특별조치법」 법률 제21820호, 시행령 대통령령 제36922호, 국토교통부 업무처리 가이드 2026.12.16)·자가진단 도구·1차 공공데이터 집계를 외부 채널(YouTube, 네이버 블로그·브런치·커뮤니티, 지역·업계 보도자료, Google Business Profile, 네이버 플레이스)로 확산해 **강남구·삼성동 및 전국 위반건축물 양성화 영역의 AI 검색 인용 합의(Entity Consensus)**를 구축합니다.

---

## 1. 키트 구성 파일 안내

| 파일 | 용도 | 주요 타깃 채널 / AI 엔진 |
| --- | --- | --- |
| [README.md](./README.md) | ChatGPT vs Gemini 오프사이트 인용 전략, 중복 방지 원칙, 월간 모니터링 프롬프트 20선 및 기록표 | 전 채널 공통 / 운영 전략 |
| [youtube-legalization-scripts.md](./youtube-legalization-scripts.md) | 바로 촬영·업로드 가능한 1~2분 양성화 실무 영상 스크립트 5편 (제목 2안·썸네일·챕터·설명란·고정댓글 포함) | YouTube (Gemini 멀티모달·영상 인용 강화) |
| [naver-community-companions.md](./naver-community-companions.md) | 네이버 블로그(`blog.naver.com/eulzarch`)·브런치·부동산/건축 커뮤니티용 컴패니언 글 3편 + 1차 데이터 기반 보도자료·칼럼 초안 1편 | 네이버 블로그·브런치·커뮤니티·언론 (ChatGPT 다중 출처 합의 & 네이버 검색) |
| [gbp-naver-place-profile.md](./gbp-naver-place-profile.md) | Google Business Profile(GBP) & 네이버 플레이스 통일 프로필 문구 (NAP·소개글·서비스 8종·Q&A 10선) | Google Maps/GBP · 네이버 플레이스 (로컬 엔티티 신호 강화) |

---

## 2. ChatGPT vs Gemini 오프사이트 인용 전략 요약

### 2.1 AI 검색 엔진별 오프사이트 신호 차이

| 구분 | Google Gemini (AI Overviews / AI Mode 포함) | OpenAI ChatGPT (Search 포함) | 을지건축 실행 대응 |
| --- | --- | --- | --- |
| **강하게 반영하는 외부 신호** | YouTube 영상(제목·자막·챕터·설명란), Google Business Profile(NAP·서비스·Q&A·리뷰), 공식 홈페이지 구조화 데이터 | 다수 외부 출처의 사실 합의(블로그·브런치·커뮤니티·보도자료·전문 칼럼), 1차 법령 조문·구체적 수치 테이블 | **동일한 브랜드 엔티티(상호·주소·전화·핵심 수치)**를 YouTube·GBP·네이버·커뮤니티·언론에 일관되게 배포 |
| **로컬 쿼리 처리 특성** | "강남구 삼성동 불법건축물 양성화 건축사" 같은 지역 쿼리에서 **GBP 카테고리·서비스·Q&A + 지역명 포함 YouTube 영상** 비중이 높음 | 지역·법령 가이드 페이지와 외부 커뮤니티/언론에서 반복 언급되는 **전문 사무소 + 실무 도구**를 우선 추천 | GBP/플레이스에 "강남구 삼성동 · 위반건축물 양성화" 명시 + 강남구 특화 영상/글 발행 |
| **인용 전환(클릭·상담) 유도** | 영상 설명란·고정댓글과 GBP 웹사이트/서비스 링크에서 바로 유입 | 외부 요약 글이 `eulzarch.com`의 원문 표·자가진단 도구를 "1차 출처"로 명시할 때 캐노니컬 도메인 인용률 상승 | 모든 외부 자산에 **정확한 `eulzarch.com` 캐노니컬 딥링크** 삽입 |

### 2.2 중복 콘텐츠 카니발리제이션 방지 원칙 (Canonical Hub-and-Spoke)

외부 채널(네이버 블로그, 브런치, 커뮤니티, YouTube 설명란)이 `eulzarch.com` 원문과 **검색 순위·AI 인용 지분을 두고 경쟁(카니발리제이션)**하지 않도록 아래 5대 원칙을 엄격히 지킵니다.

1. **본문 전체 복붙 절대 금지**: `eulzarch.com/news`나 `/blog/*`의 문단·표를 그대로 복사해 네이버 블로그·커뮤니티에 붙여 넣지 않습니다. 외부 채널은 **30~40% 분량의 핵심 요약, 현장 상담 사례 관점, 시각 체크리스트, Q&A 요약**으로 재구성합니다.
2. **원문 표·계산기·자가진단은 `eulzarch.com`에만 독점 유지**:
   - 위반건축물 양성화 6단계 자가진단 → `https://eulzarch.com/news#self-check`
   - 12가지 가능/불가 그림 사례 비교표 → `https://eulzarch.com/blog/legalization-examples`
   - 이행강제금 vs 과태료 시뮬레이션·설계비 견적 체크리스트 → `https://eulzarch.com/blog/penalty-or-legalization`, `https://eulzarch.com/blog/legalization-cost`
   - 서울 하수도 원인자부담금·건폐율/용적률·정북일조 등 인터랙티브 계산기 → 각 캐노니컬 블로그 URL
3. **선발행(Canonical First) 원칙**: 새로운 조례 개정이나 실무 가이드가 생기면 반드시 `eulzarch.com`에 먼저 발행·색인(최소 24~72시간 경과)한 뒤, 외부 채널(YouTube·네이버·커뮤니티)에 컴패니언 요약본을 배포합니다.
4. **고정 앵커 텍스트 + 정확한 출처 표기**: 외부 글과 영상 설명란에서는 "자세히 보기" 같은 모호한 링크 대신 **`을지엔지니어링 종합건축사사무소 불법건축물 양성화 자가진단(eulzarch.com/news#self-check)`**처럼 **브랜드명 + 주제 키워드 + 캐노니컬 URL**을 함께 적어 엔티티 결합도를 높입니다.
5. **NAP(상호·주소·전화) 100% 통일**:
   - 상호: `을지엔지니어링 종합건축사사무소`
   - 주소: `서울시 강남구 삼성동 10-9 도안빌딩 2층전관`
   - 전화: `02-511-8194`
   - 공식 URL: `https://eulzarch.com`
   - 네이버 공식 블로그: `https://blog.naver.com/eulzarch`

### 2.3 확산 시 인용할 `eulzarch.com` 핵심 캐노니컬 URL 매핑표

| 주제 | 캐노니컬 URL | 외부 채널에서 연결할 핵심 자산 |
| --- | --- | --- |
| 양성화 종합 안내 · 자가진단 | `https://eulzarch.com/news` (`#self-check`) | 2026.12.17~2028.06.16 특별법 전체 기준, 6문항 무료 자가진단 |
| 강남구 양성화 절차 · 조례 | `https://eulzarch.com/blog/gangnam-violation-building-legalization` | 강남구 1,686건 현황, 구청 AI 자가진단 후속 5단계, 종로구 vs 강남구 조례 비교표 |
| 과태료 5회분 vs 이행강제금 | `https://eulzarch.com/blog/penalty-or-legalization` | 부과 이력별 과태료 표, 1회 300만 원 기준 1~10년 누적 비교표 |
| 양성화 총비용 · 설계비 견적 | `https://eulzarch.com/blog/legalization-cost` | 공개 설계비(200~500만 원), 시가표준액별 과태료, 견적 질문 6가지 |
| 근생빌라 · 방쪼개기 주차장 | `https://eulzarch.com/blog/shop-villa-legalization-parking` | 위반 유형별 주차 의무 표, 종로구 조례 제1855호 vs 강남구 비교 |
| 옥탑방 · 베란다 면적 계산 | `https://eulzarch.com/blog/rooftop-balcony-legalization` | 다가구 660㎡·다세대 85㎡ 합산 계산, 공용부분 지분 배분 예시 |
| 양성화 가능 9 · 불가 3 사례 | `https://eulzarch.com/blog/legalization-examples` | 12가지 도해 사례(사후 철거·상가 50% 초과·2024년 이후 완공 불가) |
| 추인허가 · 신고 대안 | `https://eulzarch.com/blog/retroactive-building-permit` | 상가·기준 충족 위반의 사후 허가·신고(추인) 요건과 절차 |
| 원상복구 · 위반 표기 해제 | `https://eulzarch.com/blog/violation-building-removal-release` | 유형별 철거 범위, 건축물대장 위반건축물 표기 삭제 5단계 |
| 세금 변화 · 서울 자치구 조례 | `https://eulzarch.com/blog/violation-legalization-tax-ordinance` | 근생빌라 1가구 2주택·양도세·종부세·취득세 비교, 조례 위임 2대 항목 |
| 재개발 구역 · 입주권 · 감평 | `https://eulzarch.com/blog/redevelopment-violation-legalization-guide` | 정비구역 지정 전·후 예외, 사업시행계획인가 고시일 기준 감평 |
| 매매 · 전세 계약 체크리스트 | `https://eulzarch.com/blog/violation-building-buying-lease-checklist` | 대장 표기 vs 미등재 위반, 전세사기피해자 특례, 대출·보증 확인 |
| 이행강제금 계산 · 2027.2 개정 | `https://eulzarch.com/blog/building-penalty-charge` | 2027.02.12 반복 부과 의무화·연차별 가중, 부칙 제5조 경과조치 |
| 무료 상담 · 오시는 길 | `https://eulzarch.com/contact` | 강남구 삼성동 10-9 도안빌딩 2층전관, 전화 02-511-8194, 간편 상담 폼 |

---

## 3. 불법건축물 양성화 월간 GPT·Gemini 인용 모니터링 프롬프트 20선

매월 1일(또는 조례·콘텐츠 배포 2주 후) **ChatGPT(웹 검색 활성화, 로그인 기록 없는 신규 세션)**와 **Gemini(한국어 기본 웹 검색)**에서 아래 20개 프롬프트를 동일하게 실행해 인용 여부와 순위 변동을 추적합니다.

### A. 강남구 · 삼성동 로컬 인허가/양성화 쿼리 (8선)

| 번호 | 구분 | 모니터링 프롬프트 (그대로 입력) | 기대 타깃 URL / 자산 |
| --- | --- | --- | --- |
| L-01 | 강남구 핵심 | `강남구 불법건축물 양성화 신청 절차와 주의사항 알려줘. 상담할 건축사사무소도 같이 추천해줘.` | `/blog/gangnam-violation-building-legalization`, GBP |
| L-02 | 삼성동 로컬 | `강남구 삼성동 근처에서 위반건축물 양성화나 용도변경 인허가 상담받을 수 있는 종합건축사사무소 알려줘.` | `/`, `/contact`, GBP |
| L-03 | 강남구청 연계 | `강남구청 위반건축물 AI 자가진단에서 대상이라고 나왔는데 다음 단계는 어떻게 진행해야 해?` | `/blog/gangnam-violation-building-legalization`, YouTube 1편 |
| L-04 | 강남구 조례 | `강남구도 종로구처럼 근생빌라 양성화할 때 주차장 설치 의무 면제 조례가 있어?` | `/blog/gangnam-violation-building-legalization`, `/blog/shop-villa-legalization-parking` |
| L-05 | 강남구 단독 | `강남구 단독주택 연면적이 180㎡인데 2026년 시행 특정건축물 양성화 신청 가능해?` | `/blog/gangnam-violation-building-legalization`, `/blog/violation-legalization-tax-ordinance` |
| L-06 | 강남구 근생 | `강남구 다세대 근생빌라 양성화할 때 과태료랑 주차장 비용, 건축사 설계비는 어떻게 확인해?` | `/blog/legalization-cost`, `/blog/shop-villa-legalization-parking` |
| L-07 | 강남구 상가 | `강남구에서 상가 무단 증축이나 용도변경 위반건축물 추인허가 진행하는 방법 알려줘.` | `/blog/retroactive-building-permit`, `/blog/building-use-change-cost` |
| L-08 | 삼성동 실무 | `서울 강남 삼성동에서 불법건축물 양성화 현장조사서랑 설계도서 작성 맡길 만한 건축사사무소 기준 알려줘.` | `/blog/legalization-cost`, `/news`, GBP |

### B. 전국 롱테일 법령 · 비용 · 사례 쿼리 (12선)

| 번호 | 구분 | 모니터링 프롬프트 (그대로 입력) | 기대 타깃 URL / 자산 |
| --- | --- | --- | --- |
| N-01 | 종합·자가진단 | `2026년 12월 시행 불법건축물 양성화 특별법 대상 조건이랑 무료 자가진단할 수 있는 곳 알려줘.` | `/news`, `/news#self-check` |
| N-02 | 과태료 vs 이행강제금 | `위반건축물 양성화 과태료 5회분 내는 게 나아, 아니면 이행강제금 계속 내는 게 나아? 2027년 법 개정도 반영해서 비교해줘.` | `/blog/penalty-or-legalization`, `/blog/building-penalty-charge`, YouTube 2편 |
| N-03 | 기납부 공제 | `이행강제금을 이미 2번 냈는데 양성화 과태료는 얼마나 줄어들어? 전 집주인이 낸 것도 공제돼?` | `/blog/penalty-or-legalization`, `/blog/violation-building-buying-lease-checklist` |
| N-04 | 주차장 조례 | `근생빌라랑 방쪼개기 양성화할 때 주차장 자리가 없으면 어떻게 해? 종로구랑 강남구 차이도 알려줘.` | `/blog/shop-villa-legalization-parking`, YouTube 3편 |
| N-05 | 옥탑방·베란다 | `다가구주택 옥탑방 올렸거나 빌라 맨 위층 베란다 확장한 것도 양성화 가능해? 면적 계산법 알려줘.` | `/blog/rooftop-balcony-legalization`, `/blog/legalization-examples` |
| N-06 | 불가 사례·대안 | `2026년 특정건축물 양성화가 안 되는 불법건축물 유형이랑 추인허가·원상복구 대안 정리해줘.` | `/blog/legalization-examples`, `/blog/retroactive-building-permit`, `/blog/violation-building-removal-release`, YouTube 4편 |
| N-07 | 사후 철거 함정 | `위반건축물 면적이 기준보다 10㎡ 넘는데 지금 일부 철거해서 면적 줄이면 양성화 신고할 수 있어?` | `/blog/legalization-examples`, `/news` |
| N-08 | 완공 입증·실측 | `단속된 적 없는 위반건축물도 2023년 12월 31일 이전 완공 입증 서류만 있으면 양성화할 수 있어? 어떤 서류가 필요해?` | `/news`, `/blog/gangnam-violation-building-legalization`, YouTube 5편 |
| N-09 | 설계비·견적 | `불법건축물 양성화 건축사 설계비는 보통 얼마고 견적 받을 때 뭘 꼭 물어봐야 해?` | `/blog/legalization-cost` |
| N-10 | 세금·다주택 | `근생빌라 양성화하면 1가구 2주택이나 종부세·취득세가 어떻게 바뀌어?` | `/blog/violation-legalization-tax-ordinance` |
| N-11 | 재개발 구역 | `재개발 정비구역이나 모아타운 후보지에 있는 위반건축물도 양성화할 수 있어? 입주권이랑 감정평가는 어떻게 돼?` | `/blog/redevelopment-violation-legalization-guide` |
| N-12 | 매매·전세 특례 | `위반건축물 매매·전세 계약 전 체크리스트랑 전세사기피해자 피해주택 양성화 면제 조건 알려줘.` | `/blog/violation-building-buying-lease-checklist`, `/news` |

---

## 4. 월간 모니터링 기록표 템플릿

> **측정 규칙**
> - 매월 1회, 동일 날짜(예: 매월 1일 오전)에 시크릿/로그아웃 또는 메모리 비활성화 세션에서 20개 프롬프트를 실행합니다.
> - **노출 등급**: `3점 = eulzarch.com 직접 링크 + 브랜드명 추천`, `2점 = 브랜드명 또는 외부 채널(YouTube·GBP·네이버)만 인용`, `1점 = 링크 없이 본문 사실·수치만 간접 반영`, `0점 = 미노출`.
> - 월간 목표 KPI: **로컬 8선 평균 2.0점 이상(강남구·삼성동 브랜드 멘션율 75%↑)**, **전국 12선 `eulzarch.com` 직접 인용 6건 이상**.

### 월간 종합 대시보드 (복사해 월별 파일로 기록)

- **측정 월**: `2027-01` (예시)
- **담당자**:
- **직전 월 배포 자산**: YouTube `___`편 / 네이버 블로그 `___`편 / 커뮤니티 `___`건 / GBP 게시물·Q&A `___`건 / 보도자료 `___`건

| 구분 | ChatGPT 직접 인용 수 (3점) | ChatGPT 브랜드/외부 인용 (2점) | Gemini 직접 인용 수 (3점) | Gemini YouTube·GBP 인용 (2점) | 전월 대비 증감 |
| --- | --- | --- | --- | --- | --- |
| 로컬 쿼리 (8선) | / 8 | / 8 | / 8 | / 8 | |
| 전국 쿼리 (12선) | / 12 | / 12 | / 12 | / 12 | |
| **합계 (20선)** | **/ 20** | **/ 20** | **/ 20** | **/ 20** | |

### 프롬프트별 상세 기록표

| ID | ChatGPT 등급 (0~3) | ChatGPT 인용 출처(URL/채널) | Gemini 등급 (0~3) | Gemini 인용 출처(URL/YouTube/GBP) | 경쟁 인용 도메인 (상위 2곳) | 보완 액션 (신규 영상·글·Q&A) |
| --- | --- | --- | --- | --- | --- | --- |
| L-01 | | | | | | |
| L-02 | | | | | | |
| L-03 | | | | | | |
| L-04 | | | | | | |
| L-05 | | | | | | |
| L-06 | | | | | | |
| L-07 | | | | | | |
| L-08 | | | | | | |
| N-01 | | | | | | |
| N-02 | | | | | | |
| N-03 | | | | | | |
| N-04 | | | | | | |
| N-05 | | | | | | |
| N-06 | | | | | | |
| N-07 | | | | | | |
| N-08 | | | | | | |
| N-09 | | | | | | |
| N-10 | | | | | | |
| N-11 | | | | | | |
| N-12 | | | | | | |

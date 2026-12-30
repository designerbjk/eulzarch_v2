# `eulzarch.com` 블로그 GEO · 롱테일 콘텐츠 90일 실행 백로그

> **작성 기준일**: 2026년 12월 30일  
> **근거 데이터**: ChatGPT·Gemini 건축 설계 롱테일 FAQ 85선 및 실측 인용 웹사이트 111개 분석  
> **현황**: 기존 24편 + 1차 실행 신규 3편(총 27편), 인터랙티브 도구 5종(정북일조 계산기, 공사감리 자가진단기, 건폐율·용적률 계산기, 용도변경 확인기, 위반건축물 양성화 자가진단) 반영 완료.

---

## 1. 85선 대비 현황 커버리지 요약 (총 27편 기준)

| 카테고리 (85선) | 현재 커버 상태 | 대표 기존·신규 글 | 핵심 미커버 갭 |
| :--- | :---: | :--- | :--- |
| 1. 대지·토지·접도/도로 (10) | 부분 (3/10) | `feasibility-study-before-buying-land`, `building-agreement-narrow-lot` | 2m 협소도로·건축법 제45조 현황도로 예외, 경사지 옹벽·지반조사, 기반시설 인입비 |
| 2. 설계비·계약·분쟁 (10) | 핵심 착수 (5/10) | **`architect-design-fee-contract-checklist`** (신규) | 설계 중도해지·도면 오류 손해배상, 인허가 지연 책임, 플랫폼 비교 |
| 3. 법규·일조권·용적률 (10) | 강함 (6/10) | **`sunlight-setback-2026`** (업그레이드+계산기), `floor-area-ratio-calculator` | **다락·발코니·필로티·옥탑 면적 제외 기준**, 건축허가 vs 신고, 내진·구조기술사 의무 |
| 4. 주택 유형별 특화 (10) | 보통 (4/10) | `multi-household-housing-types`, `farm-hut-rural-shelter`, `mechanical-parking-removal` | 상가주택 주차 합산·동선 분리, 협소주택 RC vs 목구조, 1층 상가 설비 스펙 |
| 5. 리모델링·증축·대수선 (9) | 매우 강함 (8/9) | `old-building-remodel-vs-rebuild`, `existing-building-elevator`, `major-repair-scope`, 양성화 6편 | 수직증축 구조진단, 반지하 근생 전환, 필로티 주차장 용도전환 한계 |
| 6. 용도변경·특수시설 (9) | 확대 중 (5/9) | **`house-to-cafe-restaurant-conversion`** (신규), `building-use-change`, `warehouse-building-permit`, `hostel-hotel-conversion`, `serviced-residence-officetel-conversion` | **의원·치과·동물병원(1종/의료)**, **학원 직통계단 2개소**, 노유자(어린이집·주간보호) |
| 7. 친환경·ZEB·패시브·결로 (8) | **미커버 (0/8)** | — | **민간 ZEB 5등급 의무화(1,000㎡+)·에너지절약계획서(500㎡+)**, 외단열 열교·결로, 평지붕 방수 |
| 8. 감리·시공·VE·준공 (8) | 핵심 착수 (4/8) | **`construction-supervision-types-guide`** (신규+자가진단기), `building-demolition-permit-supervision` | **사용승인(준공) 특검 체크리스트**, 실시설계 후 예산 20% 초과 VE, 경미한 변경신고 |
| 9. 세무·금융·사업성 (5) | **미커버 (0/5)** | — | **상가주택 12억 초과 겸용주택 양도세 면적 설계**, 건축자금 기성고 대출 설계도서 |
| 10. 실무·BIM·AI 툴 (6) | **미커버 (0/6)** | — | 소규모 사무소 BIM·협력설계 간섭 검토 체크포인트 (B2B·브랜드 권위용) |

---

## 2. 90일 우선순위 실행 백로그 (3개 웨이브 · 15편 + 위젯 2종)

모든 신규 글은 `src/data/posts/types.ts`에 도입한 **6단 GEO 표준**(`summary` 결론 선행 박스 + `lawBox` 1차 법령·조문 출처 + 비교표 + `checklist` 체크리스트/특약 + 하단 `FAQPage` JSON-LD + `lawCheckedAt` 법령 확인 기준일)을 기본 적용합니다.

### Wave 1 (1~30일): 상업·수익형 문의 전환 직결 롱테일 (5편 + 도구 1종)

| 순위 | 목표 슬러그(안) | 대응 FAQ | 타깃 인용 포인트 (ChatGPT + Gemini) | 연계 도구 / 도해 |
| :---: | :--- | :--- | :--- | :--- |
| 1 | `balcony-attic-piloti-area-exclusion` | FAQ-023, 024, 028 | 건축법 시행령 제119조(다락 1.5m/1.8m, 발코니 외벽×1.5m, 필로티 주차, 옥탑 1/8·1/6 제외) | **다락 가중평균높이·발코니 공제 단면 SVG + 계산기** |
| 2 | `mixed-use-house-capital-gains-tax-design` | FAQ-075, 078 | 소득세법 시행령 제154조·제160조, 국세청 12억 초과 겸용주택 안분 사례, 계단실·지하 공용면적 귀속 + 다가구 3개층 초과 주의 | 주택·상가 면적 비율 시뮬레이션 표 |
| 3 | `clinic-academy-use-change-checklist` | FAQ-053, 054 | 건축법 시행령 별표 1(500㎡ 경계), 직통계단 2개소(시행령 제34조), 복도폭, 장애인편의시설, 유해업소 거리 | 의원·학원 입점 전 계약 체크리스트 |
| 4 | `narrow-road-blind-land-building-permit` | FAQ-001, 002, 007 | 건축법 제44조·제45조(현황도로 지정 예외)·제46조(건축선 후퇴), 막다른 도로 길이별 너비(2m/3m/6m), 대법원 2017두50843 판례 | 막다른 도로·건축선 후퇴 단면 SVG |
| 5 | `building-approval-final-inspection-checklist` | FAQ-071, 073 | 건축법 제22조(사용승인)·제16조(경미한 변경신고), 주차선·조경·방화문 필증·단열재 시험성적서·특검 보완 톱10 | 준공 전 D-30 체크리스트 |

### Wave 2 (31~60일): 친환경·구조·신축 실무 권위 확보 (5편 + 도구 1종)

| 순위 | 목표 슬러그(안) | 대응 FAQ | 타깃 인용 포인트 (ChatGPT + Gemini) | 연계 도구 / 도해 |
| :---: | :--- | :--- | :--- | :--- |
| 6 | `zeb-grade5-energy-plan-requirements` | FAQ-059, 064 | 녹색건축물 조성 지원법·건축물 에너지절약설계기준, 민간 ZEB 5등급(1,000㎡+)·에너지절약계획서(500㎡+)·200㎡ 단열 기준, 용적률·취득세 인센티브 | **연면적·용도별 에너지/ZEB 의무 판정기** |
| 7 | `seismic-structural-engineer-requirements` | FAQ-029, 043 | 건축법 제48조·시행령 제32조·제91조의3(2층·200㎡ 구조안전확인서, 3층 필로티·특수구조 기술사 협력, 수직증축 구조진단) | 구조기술사 협력 의무 판정표 |
| 8 | `building-permit-vs-notification-seumter` | FAQ-025, 026 | 건축법 제11조·제14조(연면적 200㎡ 미만·3층 미만 등), 세움터 처리기간·감리·건축사 선임 차이, 건축·경관심의 보완 포인트 | 허가 vs 신고 비교표 |
| 9 | `shop-house-parking-circulation-planning` | FAQ-031, 036, 038 | 주차장법 시행령 별표 1(복합용도 합산), 1층 카페·음식점 대비 층고·하중·전기 승압·샤프트, 상가-주거 출입 동선·소음 분리 | 상가주택 1층 면적별 주차대수 비교표 |
| 10 | `rc-exterior-insulation-thermal-bridge-condensation` | FAQ-060, 061, 066 | PHIKO 열관류율·표면온도(12.6℃) 기준, 기초·발코니·화스너 열교 디테일, 평지붕 외단열 구배·드레인 방수 | 외단열·열교 차단 단면 SVG |

### Wave 3 (61~90일): 분쟁·VE·금융·기존 포스트 6단 GEO 고도화 (5편 + 기존 글 일괄 업그레이드)

| 순위 | 목표 슬러그(안) | 대응 FAQ | 타깃 인용 포인트 (ChatGPT + Gemini) | 비고 |
| :---: | :--- | :--- | :--- | :--- |
| 11 | `design-ve-cost-reduction-without-quality-loss` | FAQ-070, 072 | CODIL 건축설계 VE 기준, 구조 경간·창호 규격화·마감재 대체로 20% 예산 초과 조정, 직영공사 물량산출서 범위 | VE 절감 항목 비교표 |
| 12 | `construction-loan-progress-documents` | FAQ-076 | 은행 기성고 대출 필수 설계도서(구조계산서·시방서·수량산출서), 감리자 기성고 확인서 발급과 자금 집행 지연 방지 | 대출 단계별 서류 체크리스트 |
| 13 | `design-contract-termination-copyright-dispute` | FAQ-015, 016, 017 | 대법원 건축설계도면 저작권 판례, 중도해지 기성고 정산, 실시설계 오류·누락 시 건축사 vs 시공사 책임 분담 | 분쟁 대응 증빙 체크리스트 |
| 14 | `slope-site-retaining-wall-soil-survey` | FAQ-004, 009, 010 | 건축법 시행령 제119조(경사지 지표면 가중평균), 옹벽 허가·토목설계·보링 조사 시점, 외곽 기반시설 인입비 | 착수 전 조사 일정표 |
| 15 | `existing-24-posts-geo-upgrade` | 기존 상위 트래픽 10편 | `floor-area-ratio-calculator`, `building-use-change`, `major-repair-scope`, `feasibility-study-before-buying-land`, `old-building-remodel-vs-rebuild`, `multi-household-housing-types` 등 기존 핵심 글에 `summary` + `lawBox` + `checklist` 순차 보강 | 기존 글 인용률 즉시 제고 |

---

## 3. 운영 · 측정 루틴 (월간 GEO 점검)

1. **법령 확인 기준일(`lawCheckedAt`) 분기 점검**: `건축법`, `시행령`, `서울특별시 건축 조례`, `주차장 조례` 개정 시 해당 글의 `lawCheckedAt`과 `lawBox`를 갱신하고 재빌드해 `sitemap.xml` `<lastmod>`와 `llms.txt`를 자동 동기화합니다.
2. **인용 모니터링 프롬프트 10종 월간 테스트**: ChatGPT(웹검색)와 Gemini에서 본 백로그 핵심 질문 10개를 월 1회 프로빙해 `eulzarch.com` 인용 여부, 인용 URL(글 vs 계산기), 경쟁 인용 도메인 변화를 기록합니다.
3. **공유 이미지(`post-images`) 유지**: 대표 사진(`image`)을 추가하는 글은 `pnpm run post-images`로 1200×630 OG 이미지를 함께 생성합니다.

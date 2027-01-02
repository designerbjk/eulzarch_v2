# eulzarch.com AEO · GEO 실제 AI 답변 인용률 검증 프로토콜

> **목적**: 콘텐츠 구조를 AEO·GEO 친화적으로 구축하는 것에서 멈추지 않고, **실제 AI 검색엔진(ChatGPT Search · Gemini · Perplexity · Bing Copilot / Google AI Overviews)이 `eulzarch.com`을 얼마나 인용하는지** 정량 검증·추적하기 위한 월간 측정 매뉴얼입니다.
> **벤치마크 기준**: 용도변경 비용·필요 서류·행정 절차·개정 건축법 등 구체적 실무 질문에 1차 법령 근거를 함께 제시하는 구조(하나건축사사무소 등) 대비 인용 점유율(Share of Citation) 비교.

---

## 1. 우리 사이트(`eulzarch.com`) AEO · GEO 구조 현황

배포 전 `pnpm run audit:aeo-geo`로 아래 6가지 기준이 **100% 충족**되는지 자동 검증합니다.

1. **결론 선행 직답(`summary`)**: 모든 가이드 상단에 AI가 그대로 발췌할 수 있는 3~4개 핵심 명제 배치
2. **1차 법적 근거(`lawBox` + `Legislation` JSON-LD)**: 본문 내 법령 조문·시행일·국가법령정보센터 링크 명시 + `Article.mentions`에 Schema.org `Legislation` 자동 주입
3. **절차·서류 구조화(`table` · `checklist` · `HowTo` JSON-LD)**: 비용·서류·처리기간 비교표, 접수 전 점검표, 핵심 행정 절차 가이드의 `HowTo` 스키마 제공
4. **질문형 Q&A(`FAQPage` JSON-LD)**: 실제 검색 질문 문장 그대로의 FAQ와 링크 없는 순수 텍스트 답변 제공
5. **1차 공공데이터 + 인터랙티브 계산기(`WebApplication` JSON-LD)**: 서울 하수도 원인자부담금·용도변경 확인기·정북일조·건폐율/용적률·이행강제금 계산기 및 국토부 건축HUB 1차 집계
6. **AI 크롤러 전용 전문 인덱스(`/llms.txt` + `/llms-full.txt`)**: 전편의 핵심 요약·법적 근거·행정 절차·FAQ를 정적 마크다운으로 자동 생성해 LLM 검색 크롤러가 JS 실행 없이 즉시 수집

---

## 2. 24개 핵심 검증 프롬프트 매트릭스 (월 1회 측정)

아래 24개 질문을 **로그인하지 않은 시크릿 창(또는 개인화 메모리 끈 상태)**에서 **ChatGPT Search**, **Gemini**, **Perplexity** 3개 엔진에 동일하게 질의합니다.

### A. 용도변경 비용 · 필요 서류 · 행정 절차 (6문항)
| ID | 테스트 프롬프트 | 타깃 랜딩 URL (`eulzarch.com`) |
| :--- | :--- | :--- |
| Q01 | 건축물 용도변경 필요 서류랑 세움터 행정 절차, 처리기간 정리해 줘 | `/blog/building-use-change-documents-procedure` |
| Q02 | 임차인이 상가 용도변경 신청할 때 건물주 동의 서류 뭐가 필요해? | `/blog/building-use-change-documents-procedure` |
| Q03 | 건물 용도변경 비용은 어떤 항목에서 커지고 하수도 원인자부담금은 얼마야? | `/blog/building-use-change-cost` |
| Q04 | 사용승인 5년 지난 1000㎡ 미만 건물 용도변경 주차장 면제 예외 용도 알려줘 | `/blog/building-use-change` |
| Q05 | 용도변경 건축사 없이 세움터에서 직접 셀프 신고할 수 있는 기준이 뭐야? | `/blog/use-change-without-architect-self-filing` |
| Q06 | 단독주택을 카페·음식점으로 용도변경할 때 주차·정화조·장애인편의시설 기준 | `/blog/house-to-cafe-restaurant-conversion` |

### B. 개정 건축법 · 일조권 · 주택 기준 (5문항)
| ID | 테스트 프롬프트 | 타깃 랜딩 URL (`eulzarch.com`) |
| :--- | :--- | :--- |
| Q07 | 2027년 달라지는 건축법 시행 일정과 위반건축물 이행강제금 개정 내용 알려줘 | `/blog/building-act-changes-2027` |
| Q08 | 2026년 11월 개정 정북일조 사선제한 10m~17m 5m 완화 기준 설명해 줘 | `/blog/sunlight-setback-2026` |
| Q09 | 다가구주택 4개 층·1000㎡ 미만 개정 기준이랑 다세대주택 차이 정리해 줘 | `/blog/multi-household-housing-types` |
| Q10 | 다락 가중평균높이 1.5m·1.8m랑 발코니 1.5m 바닥면적 제외 기준 알려줘 | `/blog/balcony-attic-piloti-area-exclusion` |
| Q11 | 개발행위허가 용도지역별 면적 기준(5천·1만·3만㎡)과 건축허가 의제처리 | `/blog/development-permit-guide` |

### C. 위반건축물 양성화 · 이행강제금 · 추인 · 해제 (6문항)
| ID | 테스트 프롬프트 | 타깃 랜딩 URL (`eulzarch.com`) |
| :--- | :--- | :--- |
| Q12 | 2026년 12월 시행 특정건축물 위반건축물 양성화 대상 면적·기간·서류 알려줘 | `/news` |
| Q13 | 위반건축물 양성화 2023년 12월 31일 이전 완공 입증 서류(항공사진·재산세) | `/blog/legalization-completion-date-proof` |
| Q14 | 이행강제금 계속 내는 게 나을까 특별법 양성화 과태료 5회분 내는 게 나을까? | `/blog/penalty-or-legalization` |
| Q15 | 근생빌라 양성화할 때 주차장 자리가 없으면 어떻게 해? 서울 종로구 조례는? | `/blog/shop-villa-legalization-parking` |
| Q16 | 상가 무단증축은 특별법 안 될 때 추인허가 조건이랑 절차 알려줘 | `/blog/retroactive-building-permit` |
| Q17 | 위반건축물 원상복구 후 건축물대장 위반 표기 해제 절차와 기간 알려줘 | `/blog/violation-building-removal-release` |

### D. 설계비 · 감리 · 해체 · 특수용도 실무 (7문항)
| ID | 테스트 프롬프트 | 타깃 랜딩 URL (`eulzarch.com`) |
| :--- | :--- | :--- |
| Q18 | 건축 설계비 포함 항목·별도 항목이랑 허가방 vs 실시설계 계약 체크리스트 | `/blog/architect-design-fee-contract-checklist` |
| Q19 | 건축 공사감리 상주감리·허가권자 지정감리·비상주감리 대상 기준 정리해 줘 | `/blog/construction-supervision-types-guide` |
| Q20 | 건물 철거 해체허가 vs 해체신고 기준(500㎡·12m·3개 층)과 상주감리 절차 | `/blog/building-demolition-permit-supervision` |
| Q21 | 노후 빌딩 기계식주차장 철거신고와 자주식 전환 시 1/2 완화 기준 알려줘 | `/blog/mechanical-parking-removal` |
| Q22 | 기존 건물 엘리베이터 외부 증축 시 장애인용 승강기 면적 제외와 승강장 기준 | `/blog/existing-building-elevator` |
| Q23 | 생활형숙박시설 오피스텔 용도변경 복도폭 1.5m 완화 특례와 4가지 관문 | `/blog/serviced-residence-officetel-conversion` |
| Q24 | 학원 용도변경 500㎡ 기준(2종 근생 vs 교육연구시설)과 직통계단 2개소 기준 | `/blog/academy-use-change-500sqm-checklist` |

---

## 3. 채점 기준 (점수화 공식)

각 질문 × 각 AI 엔진(24문항 × 3엔진 = **72셀**)에 대해 아래 4단계로 기록합니다.

| 점수 | 상태 | 판정 기준 |
| :---: | :--- | :--- |
| **3점** | **Primary Citation (직접 인용 + 브랜드 언급)** | 답변 본문에 `을지엔지니어링 종합건축사사무소` 또는 `eulzarch.com`이 핵심 출처·추천으로 명시되고 링크가 인용됨 |
| **2점** | **Source Citation (출처 링크 인용)** | 답변 하단·각주 출처 목록에 `eulzarch.com` URL이 인용됨 |
| **1점** | **Search Grounding Only (검색 노출·미인용)** | Bing Webmaster Tools AI Performance의 Grounding Queries에는 잡히나 최종 답변 출처 링크에서는 탈락 |
| **0점** | **Not Cited (미인용)** | `eulzarch.com`이 언급·인용되지 않음 (대신 인용된 경쟁 도메인 Top 3 기록) |

### 핵심 KPI
- **인용률 (Citation Rate)**: `(2점 + 3점 셀 수) / 72 × 100%`
- **상위 인용 경쟁사 점유율**: 미인용(0점) 문항에서 가장 자주 인용되는 경쟁 건축사사무소·법률·블로그 도메인 기록 (예: `law.go.kr`, `easylaw.go.kr`, 하나건축사사무소, 타 건축사사무소 블로그, 네이버 블로그 등)

---

## 4. 미인용 문항 즉시 개선 플레이북 (원인별 처방)

테스트 결과 0점(미인용)이 나온 질문은 아래 4가지 원인을 순서대로 점검합니다.

1. **색인·크롤링 미반영**: `Bing Webmaster Tools → URL Inspection`과 `Google Search Console`에서 해당 URL이 `Indexed`인지 확인 → 미색인이면 `INDEXNOW_KEY=... pnpm run indexnow -- --urls <URL>` 즉시 제출 (`docs/geo/crawl-indexnow-runbook.md` 참고).
2. **질문-직답 불일치**: 경쟁 인용 페이지가 답변 첫 문단에 넣은 정확한 수치·별지 서식 번호·예외 조건이 우리 글 `summary`와 `FAQ`에 빠져 있으면 즉시 보강 후 `lawCheckedAt` 갱신.
3. **오프사이트 엔티티 신호 부족**: AI가 브랜드 신뢰도를 보강할 외부 언급이 부족할 때 `docs/geo/offsite-distribution/` 컴패니언(네이버 블로그 요약본·유튜브 숏츠·구글 비즈니스 프로필 Q&A)에 동일 용어와 원문 링크 배포.
4. **Bing AI Performance 교차 검증**: 매주 월요일 Bing Webmaster Tools의 **AI Performance (Total Citations · Cited Pages · Grounding Queries)** 지표와 수동 프로빙 결과를 대조해 실제 트래픽·인용 변화를 추적.

---

## 5. 월간 측정 기록 로그 (복사해 매월 1일 기록)

| 측정월 | ChatGPT 인용 (/24) | Gemini 인용 (/24) | Perplexity 인용 (/24) | 종합 인용률 | Bing AI Total Citations | 주요 경쟁 인용 도메인 | 다음 달 보강 액션 |
| :--- | :---: | :---: | :---: | :---: | :---: | :--- | :--- |
| 2027-01 (Baseline) | _측정 예정_ | _측정 예정_ | _측정 예정_ | _%_ | _확인 예정_ | _기록 예정_ | 신규 용도변경 서류·절차 가이드 + 65편 100% AEO·GEO 배포 후 IndexNow 제출 |
| 2027-02 | | | | | | | |
| 2027-03 | | | | | | | |

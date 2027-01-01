# eulzarch.com AI 크롤러 접근성 & IndexNow 색인 운영 런북

`eulzarch.com`은 Cloudflare Pages(`eulzarch-v2`) 위에 빌드 시 정적 HTML을 프리렌더링(`scripts/prerender.mjs`)하여 `sitemap.xml`, `rss.xml`, `llms.txt`, `robots.txt`와 함께 배포합니다.  
ChatGPT Search는 **Bing 인덱스**와 **OpenAI 실시간 크롤러(`OAI-SearchBot`, `ChatGPT-User`)**에 강하게 의존하므로, 아래 4단계를 배포 및 정기 운영 루틴으로 관리합니다.

---

## 1. Cloudflare Pages / DNS에서 AI 크롤러 차단 해제 확인법

`public/robots.txt`에서 AI 크롤러를 허용하더라도 Cloudflare 보안 계층이 403 또는 Managed Challenge를 반환하면 검색·AI 인용이 중단됩니다. Cloudflare 대시보드(`eulzarch.com` 존 기준)에서 아래 항목을 반드시 확인하세요.

### 1-1. AI Crawl Control (구 AI Bots / Scrape Shield)
1. Cloudflare Dashboard → **`eulzarch.com`** → **AI Crawl Control** (또는 **Security → Bots**)으로 이동합니다.
2. **Block AI Scrapers and Crawlers / Block AI Bots / Pay Per Crawl** 전역 차단 옵션이 **OFF(비활성)** 인지 확인합니다.
3. **Managed `robots.txt` (Cloudflare가 `robots.txt`를 자동 생성·덮어쓰기)** 옵션이 **OFF**인지 확인합니다.  
   - 이 옵션이 켜져 있으면 저장소의 `public/robots.txt` 대신 Cloudflare 차단 규칙이 덮어씌워질 수 있습니다.
4. 크롤러별 상태(Metrics / Crawlers 목록)에서 아래 주요 검색·AI 크롤러가 **Allow** 상태이고 403/429 차단율이 0%인지 확인합니다:
   - OpenAI: `OAI-SearchBot`, `ChatGPT-User`, `GPTBot`
   - Anthropic: `Claude-SearchBot`, `Claude-User`, `ClaudeBot`
   - Perplexity: `PerplexityBot`, `Perplexity-User`
   - Search / Platform: `Googlebot`, `Google-Extended`, `Bingbot`, `Yeti`, `Applebot`, `Applebot-Extended`

### 1-2. Bot Fight Mode / Super Bot Fight Mode
1. **Security → Bots** 메뉴로 이동합니다.
2. **Free 플랜 (`Bot Fight Mode`)**:
   - `Bot Fight Mode`가 켜져 있으면 일부 신규 AI 크롤러나 IndexNow 키 검증 요청(`https://eulzarch.com/<key>.txt`)에 JS Challenge가 걸릴 수 있습니다.
   - `Security → Events`에서 `OAI-SearchBot`, `ChatGPT-User`, `Claude-SearchBot`, `PerplexityBot`, `Bingbot`에 **Challenge / Block** 로그가 잡히면 `Bot Fight Mode`를 **OFF**로 전환하거나 WAF Custom Rule 예외를 설정합니다.
3. **Pro / Business 플랜 (`Super Bot Fight Mode`)**:
   - **Verified bots**: 반드시 **Allow**
   - **Definitely automated**: **Allow** 또는 **Log** (AI 검색 봇 및 IndexNow 검증 요청이 차단되지 않도록 검증 필요)
   - **Static resource protection**: **OFF** (`.txt`, `.xml` 정적 파일 보호가 켜져 있으면 `robots.txt`, `sitemap.xml`, `llms.txt`, `<key>.txt`가 차단될 수 있음)

### 1-3. WAF 규칙 (Custom Rules / Managed Rules)
1. **Security → WAF → Custom rules**에서 아래 사항을 점검합니다:
   - **해외 IP/국가 차단 금지**: OpenAI(`OAI-SearchBot`, `ChatGPT-User`), Microsoft(`Bingbot`), Anthropic, Perplexity 크롤러는 주로 미국(US)·유럽(EU) 데이터센터 IP를 사용합니다. 한국 외 국가 일괄 차단 규칙이 있으면 즉시 해제하거나 검색·AI 크롤러를 예외 처리하세요.
   - **크롤러·핵심 색인 파일 Skip 규칙 권장**:
     - Expression 예시:
       ```text
       (cf.client.bot) or
       (http.request.uri.path in {"/robots.txt" "/sitemap.xml" "/rss.xml" "/llms.txt" "/news"}) or
       (http.user_agent contains "OAI-SearchBot") or
       (http.user_agent contains "ChatGPT-User") or
       (http.user_agent contains "Claude-SearchBot") or
       (http.user_agent contains "ClaudeBot") or
       (http.user_agent contains "PerplexityBot")
       ```
     - Action: **Skip** (필요 시 Super Bot Fight Mode / Rate Limiting / Managed Rules 중 오탐 항목 선택)
2. **Security → Events**에서 최근 24시간 필터를 걸고 `Action = Block` 또는 `Managed Challenge` 로그에 위 User-Agent가 없는지 주기적으로 확인합니다.

### 1-4. Cloudflare Pages 도메인 및 헤더 확인
- `public/_headers`는 `*.pages.dev` 프리뷰·기본 도메인에만 `X-Robots-Tag: noindex`를 부여하며, 프로덕션 커스텀 도메인(`https://eulzarch.com`)에는 `noindex`를 붙이지 않습니다.
- `www.eulzarch.com` → `https://eulzarch.com` 301 리디렉션이 유지되는지 확인해 캐노니컬 분산을 방지합니다.

---

## 2. IndexNow 키 발급 · 배치 · 배포 후 실행 절차

`scripts/submit-indexnow.mjs`는 `https://api.indexnow.org/indexnow`로 JSON POST 요청을 보내며, 이 엔드포인트는 **Bing(ChatGPT Search), Naver, Yandex, Seznam** 등 IndexNow 참여 검색엔진 전체에 URL 변경을 자동 전파합니다.

### 2-1. 최초 1회 키 발급 및 검증 파일 배치
1. 32자리 16진수 키를 생성합니다(IndexNow 규격: 8~128자 영숫자·하이픈).
   ```bash
   KEY=$(openssl rand -hex 16)
   echo "$KEY"
   ```
2. `public/<KEY>.txt` 파일을 생성합니다. 파일 본문에는 **키 문자열 1줄만** 들어가야 합니다(BOM·여분 텍스트 금지).
   ```bash
   printf '%s\n' "$KEY" > "public/${KEY}.txt"
   ```
3. 키 파일이 포함된 상태로 빌드·배포합니다. (`public/<KEY>.txt`는 Vite 빌드 시 `dist/<KEY>.txt`로 자동 복사됩니다.)
   ```bash
   pnpm run build
   pnpm run deploy
   ```
4. 프로덕션 도메인에서 검증 파일이 HTTP 200으로 키 문자열과 정확히 일치하게 내려오는지 확인합니다.
   ```bash
   curl -fsS "https://eulzarch.com/${KEY}.txt"
   ```
5. 로컬 셸 환경변수(또는 CI/CD 비밀 변수)에 `INDEXNOW_KEY`를 저장합니다. (`.env.local` 등 Git 추적 제외 파일에 보관 권장)

### 2-2. 배포 후 실행 명령어

| 상황 | 실행 명령어 |
| --- | --- |
| API 호출 없이 `dist/sitemap.xml` 파싱·페이로드 전체 점검 | `pnpm run indexnow:dry` |
| 기본 제출 (최근 14일 `lastmod` 기준) | `INDEXNOW_KEY="$KEY" pnpm run indexnow` |
| `/news` 및 양성화·위반건축물 가이드 우선 포함 제출 | `INDEXNOW_KEY="$KEY" pnpm run indexnow -- --prioritize-legalization` |
| 특정 날짜 이후 수정 URL 제출 | `INDEXNOW_KEY="$KEY" pnpm run indexnow -- --since 2026-12-20 --prioritize-legalization` |
| 최근 N일 기준 제출 (예: 7일) | `INDEXNOW_KEY="$KEY" pnpm run indexnow -- --days 7` |
| 전체 URL 일괄 제출 (최초 1회 또는 대규모 개편 시) | `INDEXNOW_KEY="$KEY" pnpm run indexnow -- --all --prioritize-legalization` |
| 특정 URL만 즉시 푸시 | `INDEXNOW_KEY="$KEY" pnpm run indexnow -- --urls https://eulzarch.com/news,/blog/legalization-cost` |

> **참고**: IndexNow 프로토콜은 1회 POST당 최대 10,000개 URL을 허용합니다. `scripts/submit-indexnow.mjs`는 URL 수가 이를 초과하거나 `--batch-size N`을 지정한 경우 자동으로 배치를 분할해 순차 전송합니다.

### 2-3. IndexNow 응답 코드 해석

| HTTP 상태 | 의미 | 조치 |
| --- | --- | --- |
| `200 OK` | 정상 접수 완료 | 추가 조치 불필요 |
| `202 Accepted` | URL 접수 완료, 키 검증 대기 중 | 수 분 뒤 Bing Webmaster Tools → IndexNow 탭에서 수신 확인 |
| `400 Bad Request` | JSON 형식 오류 | `--dry-run`으로 페이로드 형식 확인 |
| `403 Forbidden` | 키 불일치 또는 `https://eulzarch.com/<KEY>.txt` 접근 불가 | 키 파일 배포 여부 및 Cloudflare WAF/Bot 차단 여부 확인 |
| `422 Unprocessable Entity` | `urlList` 도메인 불일치 또는 키 스키마 오류 | 모든 URL이 `https://eulzarch.com/...`인지 확인 |
| `429 Too Many Requests` | 과도한 반복 제출(Rate Limit) | 동일 URL 반복 전송을 멈추고 시간 간격을 두고 재시도 |

---

## 3. Bing Webmaster Tools · Google Search Console 점검 루틴

### 3-1. Bing Webmaster Tools (ChatGPT Search 핵심 인덱스)
1. **초기 설정**:
   - `https://eulzarch.com` 속성 등록 및 소유권 인증 (GSC 연동 또는 DNS TXT 레코드).
   - **Sitemaps**에 `https://eulzarch.com/sitemap.xml` 제출.
2. **IndexNow 수신 확인**:
   - **IndexNow** 메뉴에서 최근 제출 배치 수, 접수된 URL 목록, 키 유효성 오류 여부를 확인합니다.
3. **URL Inspection (핵심 페이지 실시간 확인)**:
   - `/news`, `/blog/legalization-cost`, `/blog/violation-legalization-tax-ordinance`, `/blog/gangnam-violation-building-legalization`, `/blog/building-use-change-cost` 등 핵심 URL을 검사해 **Indexed** 상태 및 캐노니컬 일치를 확인합니다.
4. **AI Performance Report (AI 인용·근거 질의 추적)**:
   - 좌측 **AI Performance** 리포트에서 아래 3개 지표를 주간·월간 추세로 점검합니다:
     - **Total Citations**: Bing AI / Copilot / ChatGPT Search 생태계에서 인용된 총 횟수
     - **Cited Pages**: 인용이 집중되는 URL(`/news`, 양성화 가이드, 1차 공공데이터 리포트 등)과 미인용 페이지 파악
     - **Grounding Queries**: AI가 답변 근거를 찾을 때 `eulzarch.com`을 호출한 실제 검색 질의어 → 미충족 질문은 FAQ·신규 가이드 주제로 반영
5. **Crawl Control & Site Explorer**:
   - `4xx`/`5xx` 크롤 오류, robots.txt 차단 경고, 리디렉션 루프 여부를 확인합니다.

### 3-2. Google Search Console
1. **Sitemaps**: `https://eulzarch.com/sitemap.xml` 처리 상태(`성공`) 및 발견된 URL 수 확인.
2. **페이지 색인 생성 (Indexing → Pages)**:
   - `크롤링됨 - 현재 색인 생성되지 않음`, `발견됨 - 현재 색인 생성되지 않음`, `적절한 표준 태그가 포함된 대체 페이지` 항목에 `/news`나 신규 블로그 글이 빠지지 않았는지 확인.
3. **URL 검사**: 신규·대규모 수정 페이지 배포 후 수동 색인 생성 요청.
4. **실적 (Performance)**: 위반건축물 양성화·용도변경·하수도 원인자부담금·일조권 사선제한 핵심 쿼리의 노출수·클릭수·CTR 점검.

### 3-3. Naver Search Advisor (보조 점검)
- IndexNow를 통해 URL 업데이트가 자동 전달되므로, **네이버 서치어드바이저**에 `https://eulzarch.com` 소유권 확인 + `sitemap.xml`·`rss.xml` 제출을 병행하고 `Yeti` 수집 오류를 월 1회 확인합니다.

### 3-4. 정기 운영 주기 요약

| 주기 | 점검 항목 |
| --- | --- |
| **배포 직후** | `pnpm run build` → 배포 → `curl` 200 OK 확인 → `INDEXNOW_KEY=... pnpm run indexnow -- --prioritize-legalization` |
| **주간 (매주 월요일)** | Bing Webmaster Tools (`IndexNow` 수신 현황 + `AI Performance` Citations/Grounding Queries), Cloudflare `Security Events` 봇 차단 여부 |
| **월간 (매월 1일)** | GSC 색인 누락 점검, Bing `Site Explorer` 크롤 오류, Naver Search Advisor `Yeti` 수집 상태, `llms.txt`·`sitemap.xml` 최신화 확인 |

---

## 4. `curl` 크롤러 접근성 검증 명령어 모음

배포 직후 또는 Cloudflare 규칙 변경 직후 아래 명령어로 주요 AI·검색 크롤러 User-Agent에서 **200 OK**, **`noindex` 미포함**, **Cloudflare Challenge 미발생**, **정적 프리렌더 HTML 본문 포함** 여부를 검증합니다.

### 4-1. 핵심 엔드포인트 × 주요 봇 User-Agent 일괄 상태 코드 확인
```bash
for ua in \
  "OAI-SearchBot/1.0; +https://openai.com/searchbot" \
  "Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko); compatible; ChatGPT-User/1.0; +https://openai.com/bot" \
  "Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko); compatible; Claude-SearchBot/1.0; +https://www.anthropic.com" \
  "Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko); compatible; ClaudeBot/1.0; +claudebot@anthropic.com" \
  "Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko); compatible; PerplexityBot/1.0; +https://perplexity.ai/perplexitybot" \
  "Mozilla/5.0 (compatible; bingbot/2.0; +http://www.bing.com/bingbot.htm)" \
  "Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)" \
  "Mozilla/5.0 (compatible; Yeti/1.1; +https://naver.me/spd)"; do
  echo "=== UA: ${ua} ==="
  for path in /robots.txt /sitemap.xml /llms.txt /news; do
    code=$(curl -sS -o /dev/null -w "%{http_code}" -A "${ua}" "https://eulzarch.com${path}")
    printf "  %-14s -> HTTP %s\n" "${path}" "${code}"
  done
done
```
- 기대 결과: 모든 조합에서 `HTTP 200` 출력. (`403`, `429`, `503`이 나오면 섹션 1의 Cloudflare 설정 즉시 점검)

### 4-2. 응답 헤더 점검 (`x-robots-tag`, `cf-mitigated`, `content-type`)
```bash
for path in /robots.txt /sitemap.xml /llms.txt /news; do
  echo "=== HEAD https://eulzarch.com${path} (ChatGPT-User) ==="
  curl -sS -I \
    -A "Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko); compatible; ChatGPT-User/1.0; +https://openai.com/bot" \
    "https://eulzarch.com${path}" \
    | grep -iE "^(HTTP/|content-type:|x-robots-tag:|cf-mitigated:|cache-control:|location:)"
done
```
- 기대 결과:
  - `HTTP/2 200` (리디렉션 없음)
  - `x-robots-tag: noindex`가 **없어야 함**
  - `cf-mitigated: challenge`가 **없어야 함**

### 4-3. `robots.txt` · `sitemap.xml` · `llms.txt` 핵심 내용 확인
```bash
# robots.txt에 ChatGPT-User, OAI-SearchBot, Claude-SearchBot 등 허용 규칙 확인
curl -fsS -A "OAI-SearchBot/1.0" https://eulzarch.com/robots.txt

# sitemap.xml에 /news 및 <lastmod> 포함 여부 확인
curl -fsS -A "bingbot/2.0" https://eulzarch.com/sitemap.xml | grep -E "eulzarch\.com/news|<lastmod>" | head -n 10

# llms.txt 상단 요약 및 핵심 페이지 목록 확인
curl -fsS -A "ChatGPT-User/1.0" https://eulzarch.com/llms.txt | head -n 30
```

### 4-4. `/news` 정적 프리렌더 HTML 본문 검증 (JS 미실행 크롤러 기준)
```bash
curl -fsS \
  -A "Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko); compatible; ChatGPT-User/1.0; +https://openai.com/bot" \
  https://eulzarch.com/news \
  | grep -oE '(<title>[^<]+</title>|<link rel="canonical"[^>]+>|data-prerender-path="[^"]+"|특정건축물|양성화)' \
  | head -n 10
```
- 기대 결과: `<title>불법건축물(위반건축물) 양성화 ...`, `<link rel="canonical" href="https://eulzarch.com/news">`, `data-prerender-path="/news"`, 그리고 본문 키워드(`특정건축물`, `양성화`)가 JS 실행 없이 정적 HTML에서 바로 추출되어야 합니다.

### 4-5. IndexNow 키 파일 접근 검증
```bash
# <KEY>를 실제 발급한 키로 치환
curl -fsS -i -A "Mozilla/5.0 (compatible; bingbot/2.0; +http://www.bing.com/bingbot.htm)" \
  "https://eulzarch.com/<KEY>.txt"
```
- 기대 결과: `HTTP/2 200`, `content-type: text/plain`, 본문에 `<KEY>` 문자열 1줄만 출력.

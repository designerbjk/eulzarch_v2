import type { CaseStudy, PostBody } from './types';

// 특정건축물 정리에 관한 특별조치법(제21820호), 시행령(제36922호), 국토교통부 업무처리 가이드(2026-12-16) 기준.
// 사례는 을지가 처리한 건물이 아니라 가이드의 판단 기준에 숫자를 넣은 예다. 괄호는 가이드 쪽수와 적용 사례 번호.
// 완료한 실제 사례가 생기면 여기에 섞지 말고 따로 글을 쓴다.

const guideUrl = 'https://www.taebaek.go.kr/www/selectBbsNttView.do?key=351&bbsNo=24&nttNo=188793';
const TOTAL = '건물 전체 면적';
const HOME_RATIO = '집으로 쓰는 비율';
const CHECK_FIRST = '먼저 확인할 것';
const OTHER_WAY = '다른 방법';

// 21쪽 13번(옥탑방으로 5개 층), 8쪽(다가구 연면적)
const rooftop: CaseStudy = {
  id: 'rooftop',
  title: '옥탑방을 올린 다가구주택',
  verdict: 'yes',
  drawing: {
    type: 'floors',
    floors: [
      { label: '옥탑방 45㎡', use: 'home', width: 56, violation: true },
      { label: '4층 집 140㎡', use: 'home' },
      { label: '3층 집 140㎡', use: 'home' },
      { label: '2층 집 140㎡', use: 'home' },
      { label: '1층 상가 140㎡', use: 'shop' },
    ],
  },
  drawingAlt: '1층은 상가, 2층부터 4층까지는 집으로 층마다 140㎡이고, 옥상에 허가 없이 올린 45㎡ 옥탑방이 있는 건물의 단면',
  situation: '1층은 상가, 2~4층은 집이고 층마다 140㎡입니다. 2018년에 45㎡짜리 옥탑방을 허가 없이 올렸습니다.',
  sums: [
    { label: TOTAL, value: '140 × 4 + 45 = 605㎡', rule: '다가구주택은 660㎡ 이하', fits: true },
    { label: HOME_RATIO, value: '465 ÷ 605 = 76.9%', rule: '50% 이상', fits: true },
  ],
  reason:
    '옥탑방까지 더해도 두 기준에 모두 맞습니다. 옥탑방 때문에 집으로 쓰는 층이 5개 층이 되어 다가구주택의 층수 기준을 넘은 건물도 국토교통부 가이드는 대상으로 봅니다.',
  nextTitle: CHECK_FIRST,
  next: [
    '건물이 옥탑방 무게를 견디는지, 북쪽 이웃집 햇빛을 크게 가리지 않는지 확인합니다.',
    '옥탑방 크기별 계산은 [옥탑방·베란다 양성화](/blog/rooftop-balcony-legalization)에 있습니다.',
  ],
};

// 18쪽 1번
const halfHome: CaseStudy = {
  id: 'half-home',
  title: '1층 상가가 2층 집보다 넓은 단독주택',
  verdict: 'yes',
  drawing: {
    type: 'floors',
    floors: [
      { label: '옥탑방 25㎡', use: 'home', width: 56, violation: true },
      { label: '2층 집 60㎡', use: 'home', width: 78 },
      { label: '1층 상가 80㎡', use: 'shop' },
    ],
  },
  drawingAlt: '1층은 상가 80㎡, 2층은 집 60㎡이고, 옥상에 허가 없이 올린 25㎡ 옥탑방이 있는 건물의 단면',
  situation: '서류로는 상가가 더 넓습니다. 옥상에 25㎡짜리 방을 허가 없이 올려 집으로 쓰고 있습니다.',
  sums: [
    { label: TOTAL, value: '80 + 60 + 25 = 165㎡', rule: '단독주택은 165㎡ 이하', fits: true },
    { label: HOME_RATIO, value: '85 ÷ 165 = 51.5%', rule: '50% 이상', fits: true },
  ],
  reason:
    '집이 절반을 넘는지 따질 때 허가 없이 늘린 방도 집으로 셉니다. 옥탑방을 빼면 42.9%지만, 2023년 12월 31일 당시 실제 면적으로 계산하므로 대상이 됩니다.',
  nextTitle: CHECK_FIRST,
  next: ['실측 면적이 165㎡를 조금이라도 넘으면, 330㎡까지 허용하는 조례가 있는 지역에서만 신고할 수 있습니다.'],
};

// 18쪽 2번, 8쪽 예2, 19쪽 5번(건폐율)
const shopExtension: CaseStudy = {
  id: 'shop-extension',
  title: '1층 가게를 뒤로 늘린 다가구주택',
  verdict: 'yes',
  drawing: {
    type: 'floors',
    floors: [
      { label: '4층 집 150㎡', use: 'home', width: 72 },
      { label: '3층 집 150㎡', use: 'home', width: 72 },
      { label: '2층 집 150㎡', use: 'home', width: 72 },
      { label: '1층 상가 150㎡', use: 'shop', width: 72, added: { label: ['주방', '30㎡'], width: 28 } },
    ],
  },
  drawingAlt: '1층 상가와 2층부터 4층까지의 집이 층마다 150㎡이고, 1층 뒤쪽에 허가 없이 붙인 30㎡ 주방이 있는 건물의 단면',
  situation: '1층 상가와 2~4층 집이 층마다 150㎡입니다. 가게 뒤쪽에 30㎡짜리 주방을 허가 없이 붙였습니다.',
  sums: [
    { label: TOTAL, value: '150 × 4 + 30 = 630㎡', rule: '다가구주택은 660㎡ 이하', fits: true },
    { label: HOME_RATIO, value: '450 ÷ 630 = 71.4%', rule: '50% 이상', fits: true },
  ],
  reason:
    '위반한 곳이 상가여도 신고할 수 있습니다. 건물 전체가 면적과 주거 비율 기준에 맞으면 상가에서 어긴 부분도 함께 정리됩니다.',
  nextTitle: CHECK_FIRST,
  next: ['뒤로 늘리면서 건폐율을 넘은 경우도 대상입니다. 다만 옆 땅의 경계를 넘었다면 [옆집 땅을 넘어간 방](#boundary) 사례를 함께 보십시오.'],
};

// 20쪽 9번, 8쪽(일부 세대만 85㎡ 초과)
const balcony: CaseStudy = {
  id: 'balcony',
  title: '베란다에 지붕과 창을 단 빌라 맨 위층',
  verdict: 'check',
  drawing: {
    type: 'floors',
    floors: [
      { label: '4층 집 68㎡', use: 'home', width: 66, added: { label: ['베란다', '14㎡'], width: 34 } },
      { label: '3층 집', use: 'home' },
      { label: '2층 집', use: 'home' },
      { label: '1층 주차장', use: 'parking' },
    ],
  },
  drawingAlt: '맨 위층인 4층 집 68㎡ 옆 베란다 14㎡에 허가 없이 지붕과 창을 단 빌라의 단면',
  situation: '다세대주택 맨 위층 세대입니다. 2015년에 북쪽 베란다 14㎡에 지붕과 창을 달아 방으로 쓰고 있습니다.',
  sums: [
    { label: '세대 전용면적', value: '68 + 14 = 82㎡', rule: '다세대주택은 세대마다 85㎡ 이하', fits: true },
    { label: '북쪽 이웃의 햇빛', value: '건축위원회가 심의', rule: '크게 가리지 않을 것' },
  ],
  reason:
    '면적은 맞습니다. 맨 위층을 넓히면 일조 기준을 어기기 쉬운데, 어겼더라도 신고할 수 있습니다. 다만 이웃집 햇빛을 크게 가리면 승인받지 못합니다.',
  nextTitle: CHECK_FIRST,
  next: [
    '일조 기준을 얼마나 벗어났는지 건축사가 실측해 비교합니다.',
    '같은 건물의 다른 세대가 85㎡를 넘어도, 85㎡ 이하인 우리 세대는 신고할 수 있습니다.',
  ],
};

// 20쪽 11번, 9쪽(증빙), 법 제3조 제1항 제3호, 제6조 제1항 제3호, 제7조
const shopVilla: CaseStudy = {
  id: 'shop-villa',
  title: '사무소로 허가받아 집으로 쓰는 근생빌라',
  verdict: 'check',
  drawing: {
    type: 'floors',
    floors: [
      { label: '4층 집', use: 'home' },
      { label: '3층 집', use: 'home' },
      { label: '2층 사무소 → 집 59㎡', use: 'home', violation: true },
      { label: '1층 주차장', use: 'parking' },
    ],
  },
  drawingAlt: '1층은 주차장, 3층과 4층은 집이고, 사무소로 허가받은 2층 59㎡를 집으로 쓰는 빌라의 단면',
  situation: '건축물대장에는 2층이 사무소로 적혀 있지만 2019년부터 집으로 쓰고 있습니다.',
  sums: [
    { label: '호실 전용면적', value: '59㎡', rule: '세대마다 85㎡ 이하', fits: true },
    { label: '집으로 쓰기 시작한 때', value: '2019년', rule: '2023년 12월 31일 이전', fits: true },
    { label: '안전과 주차장', value: '현장과 조례 확인', rule: '피난·방화·소방 기준과 주차장 의무' },
  ],
  reason:
    '신고할 수 있지만 증축보다 조건이 많습니다. 피난·방화·소방 기준을 맞춰야 하고, 주차장을 설치하거나 설치 비용을 내야 합니다.',
  nextTitle: CHECK_FIRST,
  next: [
    '언제부터 집으로 썼는지 공공요금 고지서나 인터넷 설치 기록으로 증명합니다.',
    '주차장 의무를 줄이거나 없앤 조례가 있는지 구청에 묻습니다. 서울 종로구는 면제했습니다. 자세한 내용은 [근생빌라 양성화](/blog/shop-villa-legalization-parking)에 있습니다.',
  ],
};

// 20쪽 10번, 22쪽 20번
const splitRooms: CaseStudy = {
  id: 'split-rooms',
  title: '벽을 세워 가구 수를 늘린 원룸 건물(방쪼개기)',
  verdict: 'check',
  drawing: { type: 'split' },
  drawingAlt: '한 층에 2가구로 허가받은 평면과, 벽을 더 세워 4가구로 나눈 지금 평면을 비교한 그림',
  situation: '3층짜리 다가구주택입니다. 층마다 2가구로 허가받았는데, 2층과 3층에 벽을 세워 4가구씩으로 나눴습니다. 2016년에 공사했습니다.',
  sums: [
    { label: TOTAL, value: '160 × 3 = 480㎡', rule: '다가구주택은 660㎡ 이하', fits: true },
    { label: '안전과 주차장', value: '6가구 → 10가구', rule: '피난·방화·소방 기준과 주차장 의무' },
  ],
  reason:
    '면적이 그대로여도 가구 사이의 벽을 새로 세우는 공사는 허가나 신고가 필요한 대수선입니다. 근생빌라처럼 안전 기준을 맞추고 주차장을 설치하거나 비용을 내야 합니다.',
  nextTitle: CHECK_FIRST,
  next: [
    '지금 기준으로 주차장이 몇 대 더 필요한지 구청에 묻습니다.',
    '벽을 세운 것이 아니라 건물을 늘려서 가구가 늘었다면 주차장 의무가 붙지 않습니다.',
  ],
};

// 21쪽 15번, 15쪽, 시행령 제7조
const noRoad: CaseStudy = {
  id: 'no-road',
  title: '도로에 닿지 않은 땅(맹지)의 집',
  verdict: 'check',
  drawing: { type: 'noRoad' },
  drawingAlt: '너비 5m 도로에서 22m 떨어져 있고 남의 땅에 둘러싸인 단독주택의 배치. 집 90㎡ 옆에 허가 없이 붙인 방 20㎡가 있습니다.',
  situation: '90㎡ 단독주택에 20㎡짜리 방을 2012년에 허가 없이 붙였습니다. 땅이 도로에 닿지 않고, 집에서 22m 떨어진 곳에 너비 5m 도로가 있습니다.',
  sums: [
    { label: TOTAL, value: '90 + 20 = 110㎡', rule: '단독주택은 165㎡ 이하', fits: true },
    { label: '가까운 도로', value: '22m 거리, 너비 5m', rule: '30m 안에 너비 4m 이상 도로. 소방서 협의 필요' },
  ],
  reason:
    '집을 지으려면 원래 땅이 도로에 2m 이상 닿아야 합니다. 특별법에서는 구청이 소방서와 협의해 소방에 지장이 없다고 인정하면 이 기준을 적용하지 않을 수 있습니다.',
  nextTitle: CHECK_FIRST,
  next: [
    '30m 안에 도로가 없어도 20m 안에 소화전이 있거나, 땅이 공원이나 하천처럼 건물을 지을 수 없는 빈터에 닿아 있으면 인정받을 수 있습니다.',
    '양성화해도 남의 땅을 지나다닐 권리가 생기지는 않습니다.',
  ],
};

// 21쪽 16번, 13쪽, 법 제6조 제1항 제1호
const boundary: CaseStudy = {
  id: 'boundary',
  title: '옆집 땅을 넘어간 방',
  verdict: 'check',
  drawing: { type: 'boundary' },
  drawingAlt: '집 88㎡에 허가 없이 붙인 방 6㎡ 가운데 2㎡가 경계선을 넘어 옆집 땅에 있는 배치',
  situation: '88㎡ 단독주택에 6㎡짜리 방을 2010년에 허가 없이 붙였습니다. 측량해 보니 2㎡가 옆집 땅에 있습니다.',
  sums: [
    { label: TOTAL, value: '88 + 6 = 94㎡', rule: '단독주택은 165㎡ 이하', fits: true },
    { label: '넘어간 땅', value: '2㎡', rule: '소유권이나 사용 승낙을 증명' },
  ],
  reason:
    '넘어간 땅을 쓸 권리를 증명하면 신고할 수 있습니다. 옆집의 사용 승낙을 받거나, 그 부분을 사서 땅을 나누는 방법이 있습니다. 증명하지 못하면 승인받지 못합니다.',
  nextTitle: CHECK_FIRST,
  next: [
    '땅을 나눈다면 남은 옆집 땅도 건축법 기준에 맞아야 합니다.',
    '넘어간 곳이 나라나 지방자치단체 땅이면 처분이 제한된 땅인지 관리 기관에 확인합니다.',
  ],
};

// 22쪽 17번·18번, 시행령 제6조 제2항
const unregistered: CaseStudy = {
  id: 'unregistered',
  title: '허가 없이 지어 건축물대장이 없는 집',
  verdict: 'yes',
  drawing: { type: 'house' },
  drawingAlt: '건물 전체를 허가 없이 지은 96㎡ 단독주택',
  situation: '1998년에 지은 단독주택입니다. 허가나 신고를 한 적이 없어 건축물대장이 없습니다.',
  sums: [
    { label: TOTAL, value: '96㎡', rule: '단독주택은 165㎡ 이하', fits: true },
    { label: '완공한 때', value: '1998년', rule: '2023년 12월 31일 이전', fits: true },
  ],
  reason:
    '일부를 늘린 집뿐 아니라 처음부터 허가 없이 지은 집도 대상입니다. 2006년 5월 이전에는 도시지역 밖에서 200㎡ 미만, 3층 미만인 집을 허가나 신고 없이 지을 수 있었는데, 그런 집이 대장에 없는 경우도 가이드는 대상으로 봅니다.',
  nextTitle: CHECK_FIRST,
  next: [
    '항공사진이나 재산세 고지서로 완공한 때를 증명하고, 건물 전체의 도면을 새로 그려야 합니다.',
    '개발제한구역, 보전산지처럼 제외되는 땅인지 [토지이음](https://www.eum.go.kr)에서 확인합니다.',
  ],
};

// 19쪽 8번, 8쪽
const demolishedLater: CaseStudy = {
  id: 'demolished-later',
  title: '면적을 넘긴 뒤 일부를 철거한 다가구주택',
  verdict: 'no',
  drawing: {
    type: 'floors',
    floors: [
      { label: '옥탑방 30㎡', use: 'home', width: 56, violation: true },
      { label: '4층 집 160㎡', use: 'home' },
      { label: '3층 집 160㎡', use: 'home' },
      { label: '2층 집 160㎡', use: 'home' },
      { label: '1층 상가 160㎡', use: 'shop' },
    ],
  },
  drawingAlt: '1층 상가와 2층부터 4층까지의 집이 층마다 160㎡이고, 2023년 말 당시 옥상에 허가 없이 올린 30㎡ 옥탑방이 있던 건물의 단면',
  situation: '층마다 160㎡인 4층 건물에 2020년 30㎡짜리 옥탑방을 올렸습니다. 기준을 넘는 것을 알고 2026년에 10㎡를 뜯어 660㎡로 맞췄습니다.',
  sums: [
    { label: '2023년 12월 31일 면적', value: '160 × 4 + 30 = 670㎡', rule: '다가구주택은 660㎡ 이하', fits: false },
  ],
  reason: '지금 면적이 아니라 2023년 12월 31일 당시 면적으로 판단합니다. 그 뒤에 줄여도 신고 대상이 되지 않습니다.',
  nextTitle: OTHER_WAY,
  next: ['남은 옥탑방이 지금 건축 기준에 맞는지 보고, 맞으면 뒤늦게 허가받는 [추인](/blog/retroactive-building-permit)을 검토합니다.'],
};

// 6쪽 예
const mostlyShop: CaseStudy = {
  id: 'mostly-shop',
  title: '집보다 상가가 넓은 건물',
  verdict: 'no',
  drawing: {
    type: 'floors',
    floors: [
      { label: '4층 집 100㎡', use: 'home', width: 66, added: { label: ['방', '20㎡'], width: 20 } },
      { label: '3층 집 120㎡', use: 'home', width: 86 },
      { label: '2층 상가 150㎡', use: 'shop' },
      { label: '1층 상가 150㎡', use: 'shop' },
    ],
  },
  drawingAlt: '1층과 2층은 상가 150㎡씩, 3층은 집 120㎡, 4층은 집 100㎡에 허가 없이 늘린 방 20㎡가 붙은 건물의 단면',
  situation: '1~2층은 상가이고 3~4층은 집입니다. 4층에 20㎡짜리 방을 2017년에 허가 없이 늘렸습니다.',
  sums: [
    { label: HOME_RATIO, value: '240 ÷ 540 = 44.4%', rule: '50% 이상', fits: false },
  ],
  reason:
    '늘린 방까지 더해도 집이 건물의 절반이 안 됩니다. 다만 서류에 상가로 적혀 있어도 2023년 12월 31일 당시 실제로 집으로 쓰던 층이 있으면 그 면적은 집으로 셉니다.',
  nextTitle: OTHER_WAY,
  next: ['상가가 더 넓은 건물은 [추인](/blog/retroactive-building-permit)이 되는지부터 봅니다. 추인은 신고 기한이 따로 없습니다.'],
};

// 법 제3조 제1항, 9쪽 5
const builtLater: CaseStudy = {
  id: 'built-later',
  title: '2024년에 올린 옥탑방',
  verdict: 'no',
  drawing: {
    type: 'floors',
    floors: [
      { label: '옥탑방 20㎡', use: 'home', width: 56, violation: true },
      { label: '3층 집 100㎡', use: 'home' },
      { label: '2층 집 100㎡', use: 'home' },
      { label: '1층 집 100㎡', use: 'home' },
    ],
  },
  drawingAlt: '1층부터 3층까지 층마다 집 100㎡이고, 2024년에 허가 없이 올린 20㎡ 옥탑방이 있는 다가구주택의 단면',
  situation: '전체 300㎡인 다가구주택에 2024년 3월 20㎡짜리 옥탑방을 허가 없이 올렸습니다.',
  sums: [
    { label: TOTAL, value: '300 + 20 = 320㎡', rule: '다가구주택은 660㎡ 이하', fits: true },
    { label: '완공한 때', value: '2024년 3월', rule: '2023년 12월 31일 이전', fits: false },
  ],
  reason: '면적이 작아도 2024년 이후에 완공했다면 대상이 아닙니다. 언제 완공했는지 분명하지 않을 때도 대상이 아닌 것으로 봅니다.',
  nextTitle: OTHER_WAY,
  next: [
    '지금 건축 기준에 맞으면 [추인](/blog/retroactive-building-permit)을, 맞지 않으면 철거를 검토합니다.',
    '2023년 이전에 어긴 부분이 따로 있다면 두 부분을 어떻게 정리할지 구청에 먼저 묻습니다.',
  ],
};

const extended = [rooftop, halfHome, shopExtension, balcony];
const converted = [shopVilla, splitRooms];
const land = [noRoad, boundary, unregistered];
const rejected = [demolishedLater, mostlyShop, builtLater];
const toBlocks = (cases: CaseStudy[]) => cases.map((item) => ({ type: 'case' as const, item }));

export const legalizationCases: PostBody = {
  lead: '흔히 불법건축물이라고 부르는 위반건축물도 조건이 맞으면 2028년 6월 16일까지 신고해 양성화할 수 있습니다. 자주 묻는 건물 12가지를 그림과 면적 계산으로 비교했습니다. 4가지는 신고할 수 있고, 5가지는 조건을 더 맞춰야 하며, 3가지는 신고할 수 없습니다.',
  summary: {
    title: '위반건축물 양성화 가능·불가 12사례 핵심 요약',
    points: [
      '기본 통과 조건은 ① 2023년 12월 31일 이전 사실상 완공, ② 건물 전체 연면적의 50% 이상 주거용, ③ 무단 증축 포함 단독 165㎡(조례 최대 330㎡)·다가구 660㎡·다세대 세대당 전용 85㎡ 이하입니다.',
      '옥탑방 증축, 베란다 지붕·창 확장, 상가주택 1층 일부 증축(주거 50% 이상 유지)은 신고 가능하나 건축위원회 구조·방화·일조 심의를 통과해야 합니다.',
      '근생빌라(상가→주택)와 방쪼개기(무단 세대수 증가)는 주차장 설치(또는 비용 납부·지자체 조례 면제)와 피난·방화 기준을 추가로 맞춰야 합니다.',
      '2024년 이후 완공, 상가 면적이 50%를 초과하는 건물, 지금 일부를 철거해 면적 기준을 맞추려는 경우는 특별법 신고가 불가하며 추인 또는 원상복구로 풀어야 합니다.',
    ],
  },
  sections: [
    {
      title: '내 건물과 비슷한 사례 찾기',
      blocks: [
        { type: 'caseIndex', cases: [...extended, ...converted, ...land, ...rejected] },
        {
          type: 'p',
          text: '실제 건물이 아니라 국토교통부 업무처리 가이드의 판단 기준에 숫자를 넣어 만든 예입니다. 신고 대상이어도 구조안전, 방화, 일조 등을 건축위원회가 심의한 뒤에 승인되므로, 비슷한 건물이라고 결과가 같지는 않습니다.',
        },
      ],
    },
    { title: '집이나 상가를 늘린 건물', blocks: toBlocks(extended) },
    { title: '용도나 가구 수를 바꾼 건물', blocks: toBlocks(converted) },
    { title: '땅이나 서류에 문제가 있는 집', blocks: toBlocks(land) },
    { title: '신고할 수 없는 건물', blocks: toBlocks(rejected) },
    {
      title: '내 건물은 이 순서로 봅니다',
      blocks: [
        {
          type: 'list',
          ordered: true,
          items: [
            '언제 완공했는지: 어긴 부분이 2023년 12월 31일 이전에 끝났는지 봅니다.',
            '전체 면적: 허가 없이 늘린 부분까지 더합니다. 단독주택은 165㎡, 다가구주택은 660㎡, 다세대주택은 세대마다 85㎡까지입니다.',
            '집의 비율: 실제로 집으로 쓰는 면적이 절반 이상인지 봅니다.',
            '어긴 내용: 상가를 집으로 쓰거나 벽을 세워 가구를 늘렸다면 주차장과 안전 기준이 더 붙습니다.',
            '땅: 제외되는 구역인지, 도로에 닿는지, 옆 땅을 넘지 않았는지 봅니다.',
          ],
        },
        {
          type: 'p',
          text: '[양성화 자가진단](/news)에서 질문에 답하면 대상인지 바로 볼 수 있고, 관할 지자체별 330㎡ 조례·주차장 면제([종로구](/legalization/jongno-gu)·[양평군](/legalization/yangpyeong-gun))·전원/신도시 제외구역([화성시](/legalization/hwaseong-si)) 확인 포인트는 [전국 지역별 양성화 안내](/legalization)에서 확인하실 수 있습니다. 내는 돈은 [양성화 비용](/blog/legalization-cost)에 정리했습니다.',
        },
        {
          type: 'checklist',
          title: '양성화 대상 판정 5단계 자가 점검표',
          items: [
            {
              badge: '단계 1',
              label: '2023년 12월 31일 이전 사실상 완공·주거사용 여부 확인',
              detail:
                '2024년 이후 증축·개조했거나 완공 시점을 항공사진·재산세·공공요금 등으로 입증하지 못하면 특별법 대상에서 제외됩니다.',
            },
            {
              badge: '단계 2',
              label: '무단 증축 포함 전체 면적 한도 확인 (철거 전 원상태 기준)',
              detail:
                '단독주택 165㎡(조례 330㎡), 다가구주택 660㎡, 다세대주택 세대당 전용 85㎡ 이하인지 2023년 말 당시 면적으로 합산합니다.',
            },
            {
              badge: '단계 3',
              label: '주거용 면적 50% 이상 여부 확인',
              detail:
                '서류상 상가라도 2023년 말 당시 실제 주거용으로 쓴 면적을 포함해 건물 전체의 절반 이상이어야 합니다. 상가가 절반을 넘으면 추인을 검토합니다.',
            },
            {
              badge: '단계 4',
              label: '근생빌라·방쪼개기 추가 요건(주차장·피난·방화) 확인',
              detail:
                '증축과 달리 상가→주택 전환과 벽체 증설 방쪼개기는 신고 시점 기준 주차장 설치(또는 비용 납부·조례 면제)와 피난·방화 기준을 충족해야 합니다.',
            },
            {
              badge: '단계 5',
              label: '제외 구역·맹지 소방 협의·대지 경계 침범 여부 확인',
              detail:
                '토지이음에서 개발제한구역·보전산지·도시계획시설 부지 등 제외 구역을 확인하고, 맹지나 경계 침범 시 소방서 협의·사용승낙 가능성을 먼저 검토합니다.',
            },
          ],
        },
        {
          type: 'lawBox',
          title: '1차 법령 · 조문 근거',
          checkedAt: '2027-01-02',
          items: [
            {
              statute: '특정건축물 정리에 관한 특별조치법 제2조·제3조·제6조·제7조',
              summary:
                '적용 대상 주거용 특정건축물 면적·완공 기준, 제외 구역, 근생빌라·방쪼개기 주차장·소방 특례, 건축위원회 심의·사용승인 절차를 규정합니다.',
              href: 'https://www.law.go.kr/법령/특정건축물정리에관한특별조치법',
            },
            {
              statute: '특정건축물 정리에 관한 특별조치법 시행령 제6조·제7조',
              summary:
                '건축물대장 미등재 무허가 주택의 처리와 맹지(도로 미접도) 건축물의 소방서 협의 특례 요건(30m 내 4m 도로, 20m 내 소화전 등)을 정합니다.',
              href: 'https://www.law.go.kr/법령/특정건축물정리에관한특별조치법시행령',
            },
          ],
          note: '12개 사례의 세부 판정 기준은 국토교통부 업무처리 가이드(2026-12-16)에 근거하며, 최종 승인 여부는 관할 건축위원회 심의 결과에 따릅니다.',
        },
      ],
    },
  ],
  faq: [
    {
      question: '건폐율이나 용적률을 넘은 집도 신고할 수 있습니까?',
      answer:
        '신고할 수 있습니다. 국토교통부 가이드는 건폐율, 용적률, 주차장, 정화조 기준을 함께 어긴 집도 적용 대상으로 봅니다. 다만 건축법이 아닌 다른 법을 어긴 부분까지 합법이 되지는 않습니다.',
    },
    {
      question: '건축물대장에 다가구주택이라고 적혀 있지 않은 오래된 집은 165㎡까지만 됩니까?',
      answer:
        '아닙니다. 다가구주택이라는 분류가 생기기 전에 지은 집은 대장에 그렇게 적혀 있지 않을 수 있습니다. 쓰임새와 구조가 지금의 다가구주택과 같으면 다가구주택으로 보아 660㎡까지 신고할 수 있습니다.',
    },
    {
      question: '도시형 생활주택도 신고할 수 있습니까?',
      answer:
        '다세대주택에 해당하고 세대마다 전용면적이 85㎡ 이하면 신고할 수 있습니다. 층수와 면적 때문에 연립주택이나 아파트로 분류되는 도시형 생활주택은 대상이 아닙니다.',
    },
    {
      question: '예전에 양성화를 받은 집도 다시 신고할 수 있습니까?',
      answer:
        '예전 특별법으로 사용승인을 받은 뒤 소유자가 바뀌지 않았다면 신고할 수 없습니다. 그 뒤에 집을 산 사람은 다른 조건에 맞으면 신고할 수 있습니다.',
    },
    {
      question: '전 주인이 이행강제금을 내지 않았는데 신고할 수 있습니까?',
      answer: '지금 소유자에게 부과된 이행강제금을 밀리지 않았다면 신고할 수 있습니다. 전 소유자가 밀린 것은 신고를 막지 않습니다.',
    },
  ],
  sources: [
    { label: '특정건축물 정리에 관한 특별조치법 제2조·제3조·제6조·제7조', href: 'https://www.law.go.kr/법령/특정건축물정리에관한특별조치법' },
    { label: '특정건축물 정리에 관한 특별조치법 시행령 제6조·제7조', href: 'https://www.law.go.kr/법령/특정건축물정리에관한특별조치법시행령' },
    { label: '국토교통부 업무처리 가이드 6쪽, 8~10쪽, 13~16쪽, 18~23쪽, 태백시 게시본', href: guideUrl },
  ],
  related: ['rooftop-balcony-legalization', 'shop-villa-legalization-parking', 'retroactive-building-permit'],
};

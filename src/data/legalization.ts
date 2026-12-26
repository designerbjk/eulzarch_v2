// 「특정건축물 정리에 관한 특별조치법」 안내와 자가진단에 쓰는 내용.
// 근거: 법률 제21820호, 시행령 제36922호, 국토교통부 업무처리 가이드(2026-12-16).
// 조례는 자주 바뀌므로 고칠 때 updatedAt도 함께 바꾼다.

export const legalization = {
  publishedAt: '2026-07-10',
  updatedAt: '2026-12-26',
  updatedAtLabel: '2026년 12월 26일',
} as const;

export const legalizationSources = {
  act: 'https://www.law.go.kr/법령/특정건축물정리에관한특별조치법',
  decree: 'https://www.law.go.kr/법령/특정건축물정리에관한특별조치법시행령',
  buildingAct: 'https://www.law.go.kr/법령/건축법/제80조',
  press: 'https://www.molit.go.kr/USR/NEWS/m_71/dtl.jsp?id=95092678',
  guide: 'https://www.taebaek.go.kr/www/selectBbsNttView.do?key=351&bbsNo=24&nttNo=188793',
  gangnam: 'https://www.gangnam.go.kr/board/B_000031/1075732/view.do?mid=ID01_0313',
  jongno: 'https://www.law.go.kr/자치법규/서울특별시종로구부설주차장설치특례에관한조례',
} as const;

export interface Finding {
  /** block: 신고 대상이 아닐 가능성이 높음, check: 추가 확인이 필요함 */
  level: 'block' | 'check';
  text: string;
  basis: string;
}

export interface CheckOption {
  value: string;
  label: string;
  /** 없으면 조건에 맞는 답이다. */
  finding?: Finding;
}

export interface CheckQuestion {
  id: string;
  title: string;
  help: string;
  options: CheckOption[];
}

export type Answers = Partial<Record<string, string>>;

const block = (text: string, basis: string): Finding => ({ level: 'block', text, basis });
const check = (text: string, basis: string): Finding => ({ level: 'check', text, basis });

const UNKNOWN_LABEL = '잘 모르겠음';

const areaUnknown: CheckOption = {
  value: 'unknown',
  label: UNKNOWN_LABEL,
  finding: check(
    '건축물대장의 면적에 무단으로 늘린 부분을 실측해 더해야 합니다.',
    '법 제3조 제1항',
  ),
};

const areaHelp = '무단으로 늘린 면적까지 더합니다. 그 뒤에 일부를 철거했다면 철거하기 전 면적으로 답해 주십시오.';

const areaQuestions: Record<string, CheckQuestion> = {
  multi: {
    id: 'area',
    title: '2023년 12월 31일 당시 해당 세대의 전용면적은 얼마였습니까?',
    help: areaHelp,
    options: [
      { value: 'within', label: '85㎡ 이하' },
      {
        value: 'over',
        label: '85㎡ 초과',
        finding: block(
          '기준일에 85㎡를 넘은 세대는 신고할 수 없으며, 나중에 일부를 철거해도 마찬가지입니다. 85㎡ 이하인 다른 세대는 그 세대의 위반을 신고할 수 있습니다.',
          '법 제3조 제1항 제1호, 국토교통부 가이드 8쪽·19쪽',
        ),
      },
      areaUnknown,
    ],
  },
  multiFamily: {
    id: 'area',
    title: '2023년 12월 31일 당시 건물 전체의 연면적은 얼마였습니까?',
    help: `${areaHelp} 상가로 쓰는 층도 포함합니다.`,
    options: [
      { value: 'within', label: '660㎡ 이하' },
      {
        value: 'over',
        label: '660㎡ 초과',
        finding: block(
          '다가구주택은 기준일에 연면적 660㎡ 이하여야 합니다. 나중에 일부를 철거해 면적을 맞춰도 신고할 수 없습니다.',
          '법 제3조 제1항 제2호, 국토교통부 가이드 8쪽·19쪽',
        ),
      },
      areaUnknown,
    ],
  },
  single: {
    id: 'area',
    title: '2023년 12월 31일 당시 건물 전체의 연면적은 얼마였습니까?',
    help: `${areaHelp} 상가로 쓰는 층도 포함합니다.`,
    options: [
      { value: 'within', label: '165㎡ 이하' },
      {
        value: 'ordinance',
        label: '165㎡ 초과 330㎡ 이하',
        finding: check(
          `조례로 허용한 지역에서만 신고할 수 있습니다. 서울에서는 ${legalization.updatedAtLabel} 현재 이 면적을 허용한 조례를 확인하지 못했습니다.`,
          '법 제3조 제1항 제2호, 부칙 제4조',
        ),
      },
      {
        value: 'over',
        label: '330㎡ 초과',
        finding: block(
          '단독주택은 조례가 있는 지역에서도 연면적 330㎡까지만 신고할 수 있습니다.',
          '법 제3조 제1항 제2호',
        ),
      },
      areaUnknown,
    ],
  },
};

const typeQuestion: CheckQuestion = {
  id: 'type',
  title: '어떤 건물입니까?',
  help: '대개 세대마다 등기가 따로 있으면 다세대주택, 건물 전체가 하나의 등기이면 다가구주택입니다. 상가로 허가받은 곳을 집으로 쓴다면 실제 형태에 가까운 것을 골라 주십시오.',
  options: [
    { value: 'multi', label: '다세대주택(빌라)' },
    { value: 'multiFamily', label: '다가구주택(원룸 건물 등)' },
    { value: 'single', label: '단독주택' },
    {
      value: 'other',
      label: '아파트·연립주택, 상가·사무실 건물',
      finding: block(
        '이 법은 다세대주택, 다가구주택, 단독주택에 적용됩니다. 다른 건물은 건축법의 일반 절차로 정리할 수 있는지 따로 검토해야 합니다.',
        '법 제3조 제1항',
      ),
    },
    {
      value: 'unknown',
      label: UNKNOWN_LABEL,
      finding: check('건축물대장에서 주용도를 확인해야 기준 면적이 정해집니다.', '법 제3조 제1항'),
    },
  ],
};

const completionQuestion: CheckQuestion = {
  id: 'completion',
  title: '허가나 신고 없이 짓거나 고친 부분은 언제 완공되었습니까?',
  help: '항공사진, 재산세 고지서, 공사 계약서와 대금 영수증 등으로 시점을 증명합니다.',
  options: [
    { value: 'before', label: '2023년 12월 31일 이전' },
    {
      value: 'mixed',
      label: '2024년 이후 공사한 부분도 있음',
      finding: check(
        '2023년 12월 31일 당시 완공된 건축물이 대상이므로, 그 뒤에 공사한 부분을 어떻게 정리할지 먼저 확인해야 합니다.',
        '법 제3조 제1항',
      ),
    },
    {
      value: 'after',
      label: '모두 2024년 이후',
      finding: block('2023년 12월 31일 당시 사실상 완공된 건축물만 신고할 수 있습니다.', '법 제3조 제1항'),
    },
    {
      value: 'unknown',
      label: UNKNOWN_LABEL,
      finding: check(
        '완공 시점이 불분명하면 대상이 아닌 것으로 판단하므로, 시점을 보여 주는 자료를 먼저 찾아야 합니다.',
        '국토교통부 가이드 9쪽',
      ),
    },
  ],
};

const residentialQuestion: CheckQuestion = {
  id: 'residential',
  title: '건물 전체 면적 중 집으로 쓰는 부분이 절반 이상입니까?',
  help: '서류에 주택으로 적혀 있지 않아도 실제로 집으로 쓰면 주거용으로 봅니다. 무단으로 늘린 부분도 포함합니다.',
  options: [
    { value: 'half', label: '절반 이상' },
    {
      value: 'less',
      label: '절반 미만',
      finding: block('건물 연면적의 50% 이상이 주거용이어야 합니다.', '법 제2조 제1항 제2호'),
    },
    {
      value: 'unknown',
      label: UNKNOWN_LABEL,
      finding: check('층별 용도와 면적을 확인해 주거용 비율을 계산해야 합니다.', '법 제2조 제1항 제2호'),
    },
  ],
};

const safetyAndParking =
  '피난·방화·소방 기준을 맞춰야 하고, 주차장도 설치하거나 설치 비용을 내야 합니다. 조례로 주차장 의무를 줄이거나 없앤 지역도 있습니다.';
const shopEvidence = '근생빌라는 2023년 12월 31일 이전부터 집으로 썼다는 자료가 필요합니다.';

const changeQuestion: CheckQuestion = {
  id: 'change',
  title: '다음 중 해당하는 것이 있습니까?',
  help: '근생빌라와 방쪼개기는 신고할 수 있지만, 안전과 주차장 기준이 더 붙습니다.',
  options: [
    { value: 'none', label: '해당 없음' },
    {
      value: 'shop',
      label: '상가(근린생활시설)로 허가받은 곳을 집으로 사용',
      finding: check(`${shopEvidence} 또 ${safetyAndParking}`, '법 제3조 제1항 제3호, 제6조 제1항 제3호, 제7조'),
    },
    {
      value: 'split',
      label: '벽을 고쳐 세대나 가구 수를 늘림(방쪼개기)',
      finding: check(`방쪼개기는 ${safetyAndParking}`, '법 제6조 제1항 제3호, 제7조'),
    },
    {
      value: 'both',
      label: '둘 다 해당',
      finding: check(`${shopEvidence} 또 ${safetyAndParking}`, '법 제3조 제1항 제3호, 제6조 제1항 제3호, 제7조'),
    },
    {
      value: 'unknown',
      label: UNKNOWN_LABEL,
      finding: check(
        '건축물대장의 용도와 세대·가구 수를 현재 상태와 비교해야 합니다. 해당하면 피난·소방·주차장 기준이 더 붙습니다.',
        '법 제6조 제1항 제3호, 제7조',
      ),
    },
  ],
};

const zoneQuestion: CheckQuestion = {
  id: 'zone',
  title: '건물이 있는 땅이 다음 구역에 속합니까?',
  help: '토지이음(eum.go.kr)에서 주소로 토지이용계획을 조회하면 알 수 있습니다.',
  options: [
    { value: 'none', label: '해당 없음' },
    {
      value: 'redevelopment',
      label: '재개발·재건축 정비구역, 도시개발구역',
      finding: check(
        '정비구역과 도시개발구역은 원칙적으로 제외되지만, 해당 사업에 지장이 없다고 인정되면 신고할 수 있습니다.',
        '법 제3조 제2항 제5호·제6호',
      ),
    },
    {
      value: 'restricted',
      label: '개발제한구역, 군사시설 보호구역',
      finding: check(
        '개발제한구역과 군사시설 보호구역은 원칙적으로 제외되지만, 구역으로 지정되기 전에 짓거나 고친 건축물은 신고할 수 있습니다.',
        '법 제3조 제2항 제2호·제3호',
      ),
    },
    {
      value: 'excluded',
      label: '도시계획시설 부지, 접도구역, 보전산지, 상습재해구역, 환경정비구역',
      finding: block('이 구역의 건축물은 신고 대상에서 제외됩니다.', '법 제3조 제2항'),
    },
    {
      value: 'unknown',
      label: UNKNOWN_LABEL,
      finding: check('제외 구역에 속하는지 토지이용계획을 먼저 확인해야 합니다.', '법 제3조 제2항'),
    },
  ],
};

/** 면적 기준은 건물 종류에 따라 다르다. 종류를 모르거나 대상이 아니면 묻지 않는다. */
export const getAreaQuestion = (type: string | undefined): CheckQuestion | undefined =>
  type ? areaQuestions[type] : undefined;

export const getCheckQuestions = (answers: Answers): CheckQuestion[] => {
  const areaQuestion = getAreaQuestion(answers.type);
  return [
    typeQuestion,
    completionQuestion,
    ...(areaQuestion ? [areaQuestion] : []),
    residentialQuestion,
    changeQuestion,
    zoneQuestion,
  ];
};

export type Verdict = 'likely' | 'check' | 'hard';

export interface CheckResult {
  verdict: Verdict;
  findings: Finding[];
}

/** 모든 질문에 답하기 전에는 undefined를 돌려준다. */
export const evaluateAnswers = (answers: Answers): CheckResult | undefined => {
  const selected = getCheckQuestions(answers).map((question) =>
    question.options.find((option) => option.value === answers[question.id]),
  );
  if (selected.some((option) => !option)) return undefined;

  const findings = selected.flatMap((option) => (option?.finding ? [option.finding] : []));
  const blocks = findings.filter((finding) => finding.level === 'block');
  const checks = findings.filter((finding) => finding.level === 'check');

  if (blocks.length > 0) return { verdict: 'hard', findings: [...blocks, ...checks] };
  return { verdict: checks.length > 0 ? 'check' : 'likely', findings: checks };
};

export const legalizationFaq: Array<{ question: string; answer: string }> = [
  {
    question: '단속된 적이 없는 건물도 신고할 수 있습니까?',
    answer:
      '신고할 수 있습니다. 다만 2023년 12월 31일 이전에 사실상 완공되었다는 것을 항공사진, 재산세 고지서, 공사 계약서 같은 자료로 증명해야 합니다.',
  },
  {
    question: '옥탑방을 올려 다가구주택이 5개 층이 되었습니다. 신고할 수 있습니까?',
    answer:
      '국토교통부 가이드는 이 경우도 적용 대상으로 봅니다. 옥탑방을 더한 건물 전체 연면적이 660㎡ 이하여야 하고, 구조안전과 이웃의 일조 피해는 건축위원회가 심의합니다.',
  },
  {
    question: '면적이 기준을 조금 넘습니다. 일부를 철거하면 됩니까?',
    answer:
      '안 됩니다. 2023년 12월 31일 당시 면적으로 판단하므로, 그 뒤에 일부를 철거해 기준에 맞춰도 신고 대상이 되지 않습니다.',
  },
  {
    question: '다세대주택에서 한 세대만 85㎡를 넘으면 건물 전체가 안 됩니까?',
    answer:
      '85㎡를 넘은 세대만 제외되고 나머지 세대는 신고할 수 있습니다. 다만 옥상 같은 공용부분을 늘려 여러 세대가 함께 쓴다면, 늘린 면적을 지분대로 나눠 더했을 때 모든 세대가 85㎡ 이하여야 합니다.',
  },
  {
    question: '근생빌라도 신고할 수 있습니까?',
    answer:
      '2023년 12월 31일 이전부터 집으로 썼다면 신고할 수 있습니다. 피난·방화·소방 기준을 맞춰야 하고 주차장을 설치하거나 비용을 내야 합니다. 서울 종로구는 조례로 이 주차장 의무를 면제했습니다.',
  },
  {
    question: '신고하지 않고 이행강제금을 계속 내면 어떻게 됩니까?',
    answer:
      '이행강제금은 위반을 시정할 때까지 반복해서 부과될 수 있습니다. 2027년 2월 12일부터는 반복 부과가 의무가 되고, 처음 부과한 다음 해부터 금액도 가중됩니다. 그 전에 시정명령을 받은 위반에는 종전 규정이 적용됩니다.',
  },
  {
    question: '신고하면 반드시 승인됩니까?',
    answer:
      '아닙니다. 신고 대상에 해당해도 대지 권리, 도로, 구조안전, 방화, 일조 등을 검토하고 건축위원회 심의를 거쳐야 사용승인을 받을 수 있습니다.',
  },
];

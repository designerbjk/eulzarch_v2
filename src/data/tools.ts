export interface InteractiveTool {
  title: string;
  description: string;
  to: string;
}

export const interactiveTools: InteractiveTool[] = [
  {
    title: '2026 개정 정북일조 이격거리 계산기',
    description: '높이 10~17m 5m 완화 적용 시 북측 이격거리와 상층부 깊이 비교',
    to: '/blog/sunlight-setback-2026#sunlight-calculator',
  },
  {
    title: '건축 공사감리 대상 자가진단기',
    description: '상주감리·허가권자 지정감리·비상주감리 및 설계자 감리 가능 여부 판정',
    to: '/blog/construction-supervision-types-guide#supervision-checker',
  },
  {
    title: '건폐율·용적률 계산기',
    description: '서울 용도지역별 건축면적·지상 연면적 및 한시 완화 한도 계산',
    to: '/blog/floor-area-ratio-calculator',
  },
  {
    title: '건물 용도변경 허가·신고 확인기',
    description: '9개 시설군 기준 허가·신고·건축물대장 변경 신청 여부 확인',
    to: '/blog/building-use-change',
  },
  {
    title: '다락·발코니 면적 제외 계산기',
    description: '다락 가중평균높이(1.5m/1.8m) 및 발코니 1.5m 공제·산입 면적 계산',
    to: '/blog/balcony-attic-piloti-area-exclusion#attic-balcony-calculator',
  },
  {
    title: '에너지절약·ZEB 의무 판정기',
    description: '연면적·용도·공공/민간별 에너지절약계획서 및 ZEB 등급 의무 판정',
    to: '/blog/green-remodeling-zeb-guide#zeb-energy-checker',
  },
  {
    title: '서울 하수도 원인자부담금 계산기',
    description: '용도변경 전·후 업종과 면적으로 10톤 초과 여부와 서울 4개 처리구역 예상 부담금 계산',
    to: '/blog/building-use-change-cost#sewerage-fee-calculator',
  },
  {
    title: '위반건축물 이행강제금·양성화 과태료 계산기',
    description: '시가표준액·위반면적·유형·기납부 횟수로 1회 이행강제금, 특별법 과태료, 2027년 가중 누적액 비교',
    to: '/blog/penalty-or-legalization#legalization-penalty-calculator',
  },
  {
    title: '위반건축물 양성화 자가진단 · 사례 케이스 생성',
    description: '특정건축물 특별조치법(2026.12.17 시행) 신고 대상 여부 점검 및 익명 진단 케이스 리포트 생성',
    to: '/cases',
  },
  {
    title: '위반건축물 양성화 자가진단',
    description: '특정건축물 특별조치법(2026.12.17 시행) 신고 대상 여부 점검',
    to: '/news#self-check',
  },
];

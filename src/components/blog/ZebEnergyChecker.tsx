import React, { useState } from 'react';
import { fieldClass, toolClass } from '../styles';

type OwnerType = 'private' | 'public';
type BuildingUse =
  | 'generalNonResidential'
  | 'multiFamily30Plus'
  | 'smallResidential'
  | 'singleHouse'
  | 'unconditionedStorage';
type WorkType = 'newOrSeparateAnnex' | 'existingExtension' | 'majorRepairOnly';

interface ZebEvaluation {
  verdictLabel: string;
  certificationDuty: string;
  coreStandard: string;
  incentiveNote: string;
  summary: string;
  warnings: string[];
  statutes: string[];
}

const parsePositive = (text: string): number | undefined => {
  const value = Number(text.replace(/,/g, ''));
  return text.trim() !== '' && Number.isFinite(value) && value > 0 ? value : undefined;
};

const evaluateZebRequirement = (
  area: number,
  owner: OwnerType,
  use: BuildingUse,
  workType: WorkType,
): ZebEvaluation => {
  const warnings: string[] = [];

  // 1. 대수선 단독
  if (workType === 'majorRepairOnly') {
    warnings.push(
      '외벽 마감재·단열재를 30㎡ 이상 변경하는 대수선은 건축법령상 지역별 단열 기준과 현행 방화 마감재 기준을 충족해야 합니다.',
    );
    warnings.push(
      '사용승인 후 10년 이상 경과한 기존 민간 건축물이라면 착공 전 그린리모델링 이자지원 사업 적용 가능 여부를 함께 검토할 수 있습니다.',
    );
    return {
      verdictLabel: '에너지절약계획서 제출 면제 (기본 부위별 단열 기준 준수)',
      certificationDuty: '의무 없음 (대수선 단독 행위)',
      coreStandard: '지역별 부위 열관류율(단열) 및 방화 마감 기준 준수',
      incentiveNote: '민간 그린리모델링 이자지원 검토 가능 (준공 10년 이상·착공 전 신청)',
      summary:
        '대수선만 단독으로 진행하는 경우에는 녹색건축물 조성 지원법상 에너지절약계획서 제출과 ZEB 의무 대상에서 제외됩니다. 다만 교체·보강하는 외벽·창호·지붕 부위는 현행 건축물의 에너지절약설계기준상 열관류율 기준을 맞춰야 합니다.',
      warnings,
      statutes: ['녹색건축물 조성 지원법 시행령 제10조', '건축물의 에너지절약설계기준'],
    };
  }

  // 2. 단독주택 또는 비냉난방 창고·공장
  if (use === 'singleHouse' || use === 'unconditionedStorage') {
    if (use === 'unconditionedStorage') {
      warnings.push(
        '창고·공장 안에 냉난방 설비를 설치하는 사무동·부속공간 연면적이 500㎡ 이상이면 해당 냉난방 구역은 에너지절약계획서 제출 대상에 포함될 수 있습니다.',
      );
    } else {
      warnings.push(
        '단독주택은 에너지절약계획서 제출 의무는 없지만, 건축허가·신고 시 중부2지역 등 대지 소재 지역별 외벽·지붕·바닥·창호 열관류율 기준은 준수해야 합니다.',
      );
    }
    return {
      verdictLabel: '에너지절약계획서 제출 면제 (기본 부위별 단열 기준 준수)',
      certificationDuty: '의무 없음 (법령상 제출 제외 용도)',
      coreStandard:
        use === 'singleHouse'
          ? '지역별 부위 열관류율 기준 충족 (단독주택 제출 면제)'
          : '비냉난방 구역 제출 면제 (냉난방 부속공간 별도 확인)',
      incentiveNote: '자발적 ZEB 인증 시 지방세특례제한법상 취득세 감면 요건 확인 가능',
      summary:
        use === 'singleHouse'
          ? '단독주택(다가구주택 제외 여부 확인 필요: 단독주택 중 다가구주택은 연면적·지자체 기준에 따라 에너지절약계획서 대상에 해당할 수 있음)은 원칙적으로 에너지절약계획서 제출 대상에서 제외됩니다. 기본 단열 기준만 맞춰 설계하면 됩니다.'
          : '냉난방 설비를 설치하지 않는 창고·공장·축사·작물재배사 등은 에너지절약계획서 제출과 ZEB 의무 대상에서 제외됩니다. 단, 내부에 냉난방 사무실이 함께 들어가면 그 면적은 따로 따져야 합니다.',
      warnings,
      statutes: ['녹색건축물 조성 지원법 시행령 제10조', '건축물의 에너지절약설계기준'],
    };
  }

  // 3. 기존 건물 증축 (별동 증축 제외)
  if (workType === 'existingExtension') {
    if (area < 500) {
      return {
        verdictLabel: '에너지절약계획서 제출 면제 (기본 부위별 단열 기준 준수)',
        certificationDuty: '의무 없음 (증축 면적 500㎡ 미만)',
        coreStandard: '증축 부위 현행 열관류율(단열)·창호 기준 준수',
        incentiveNote: '기존 동 리모델링 병행 시 그린리모델링 지원 여부 별도 검토',
        summary:
          '기존 건물에 덧붙여 증축하는 부분의 바닥면적 합계가 500㎡ 미만이면 에너지절약계획서 제출 의무가 없습니다. 다만 새로 증축하는 외벽·지붕·창호는 현행 지역별 단열 기준을 만족해야 합니다.',
        warnings: [
          '주차장·기계실 면적을 제외한 증축 연면적 기준으로 500㎡ 미만 여부를 확인해야 하며, 별동으로 새로 짓는 증축은 ‘신축·별동 증축’으로 선택해 판정하십시오.',
        ],
        statutes: ['녹색건축물 조성 지원법 시행령 제10조', '건축물의 에너지절약설계기준'],
      };
    }

    warnings.push(
      '기존 건물 증축은 증축분 연면적 500㎡ 이상이면 의무사항을 적용하며, 기존 연면적의 50% 이상이면서 2,000㎡ 이상 증축할 때 에너지성능지표(EPI) 점수 기준까지 함께 적용됩니다.',
    );
    warnings.push(
      '별도의 독립 동(별동)으로 증축하는 경우라면 신축과 같은 기준(공공 ZEB 정식 인증, 민간 1,000㎡ 이상 ZEB 5등급 수준)이 적용되므로 공사 유형을 ‘신축·별동 증축’으로 바꿔 확인하십시오.',
    );

    return {
      verdictLabel: '기존 건물 증축 에너지절약계획서 제출 의무',
      certificationDuty:
        owner === 'public'
          ? '기존 동 증축은 별동 여부·증축 규모에 따라 ZEB 의무 여부 확인 필요'
          : '정식 ZEB 인증 비의무 (증축분 에너지절약계획서 제출)',
      coreStandard: '증축분 500㎡ 이상 의무사항 적용 (기존의 50% 이상 & 2,000㎡ 이상 시 EPI 포함)',
      incentiveNote: '증축·리모델링 시 단열·창호 보강 범위와 방화구획을 함께 검토',
      summary:
        '기존 건축물의 증축 바닥면적 합계가 500㎡ 이상이므로 에너지절약계획서를 제출해야 합니다. 기존 연면적의 50% 미만 또는 2,000㎡ 미만 증축이면 의무사항 중심으로 검토하고, 그 이상 대규모 증축이면 EPI 기준까지 맞춰야 합니다.',
      warnings,
      statutes: ['녹색건축물 조성 지원법 시행령 제10조', '건축물의 에너지절약설계기준'],
    };
  }

  // 4. 신축·별동 증축 — 공공 부문
  if (owner === 'public') {
    if (use === 'multiFamily30Plus') {
      warnings.push(
        '공공 공동주택 30세대 이상은 ZEB 5등급 이상 정식 인증 의무가 유지됩니다. 사업계획승인 단계 예비인증과 준공 단계 본인증을 모두 거쳐야 합니다.',
      );
      return {
        verdictLabel: 'ZEB 5등급 이상 정식 인증 의무 (공공 공동주택 30세대 이상)',
        certificationDuty: '의무 (예비인증 + 준공 시 본인증)',
        coreStandard: '에너지자립률 20% 이상 또는 1차 에너지소요량 주거 90kWh/㎡·년 미만 + BEMS·원격검침',
        incentiveNote: '의무 인증 대상은 2027년 취득세 감면 개편 시 제외 대상 여부 확인 필요',
        summary:
          '공공기관이 신축하는 30세대 이상 공동주택은 녹색건축물 조성 지원법 시행령에 따라 제로에너지건축물(ZEB) 5등급 이상 정식 인증을 취득해야 합니다. 설계 단계 예비인증과 사용승인 전 본인증 일정(각 50일 안팎)을 공정에 반영해야 합니다.',
        warnings,
        statutes: [
          '녹색건축물 조성 지원법 제17조',
          '녹색건축물 조성 지원법 시행령 제12조 · 별표 1',
        ],
      };
    }

    if (area >= 1000) {
      warnings.push(
        '교육연구·업무·문화집회·노유자·의료 등 시행령상 17개 주요 용도 공공건축물(1,000㎡ 이상)은 2025년 1월 1일부터 ZEB 4등급 이상 정식 인증이 의무입니다. 17개 용도 외 특수 목적·기능상 곤란한 시설은 공동부령 예외 규정에 따른 등급 완화 가능 여부를 확인하십시오.',
      );
      warnings.push(
        '옥상 태양광 면적이 부족한 도심 필지는 입면형 태양광(BIPV)·지열·연료전지 조합을 기획·기본설계 단계에서 확정해야 본인증 탈락을 막을 수 있습니다.',
      );
      return {
        verdictLabel: 'ZEB 4등급 이상 정식 인증 의무 (공공 1,000㎡ 이상·17개 주요 용도)',
        certificationDuty: '의무 (예비인증 + 준공 시 본인증)',
        coreStandard:
          use === 'smallResidential'
            ? '에너지자립률 40% 이상 또는 1차 에너지소요량 주거 70kWh/㎡·년 미만 + BEMS·원격검침'
            : '에너지자립률 40% 이상 또는 1차 에너지소요량 비주거 90kWh/㎡·년 미만 + BEMS·원격검침',
        incentiveNote: '건축기준 완화(최대 12~15%) 검토 가능, 2027년 의무인증 취득세 감면 제외 주의',
        summary:
          '연면적 1,000㎡ 이상 17개 주요 용도 공공건축물의 신축·별동 증축에 해당하므로 2025년 1월 시행 기준에 따라 ZEB 4등급 이상 정식 인증이 의무입니다. BEMS 또는 원격검침계량기 설치와 예비·본인증 처리기간(비주거 60일·주거 50일, 보완 별도)을 일정에 넣어야 합니다.',
        warnings,
        statutes: [
          '녹색건축물 조성 지원법 제17조',
          '녹색건축물 조성 지원법 시행령 제12조 (대통령령 제35081호)',
        ],
      };
    }

    if (area >= 500) {
      warnings.push(
        '주차장·기계실 면적을 제외한 연면적이 1,000㎡에 근접하면 ZEB 4등급(17개 주요 용도) 경계에 걸리므로 계획설계에서 면적을 정확히 관리해야 합니다.',
      );
      return {
        verdictLabel: 'ZEB 5등급 이상 정식 인증 의무 (공공 500㎡ 이상 ~ 1,000㎡ 미만)',
        certificationDuty: '의무 (예비인증 + 준공 시 본인증)',
        coreStandard:
          use === 'smallResidential'
            ? '에너지자립률 20% 이상 또는 1차 에너지소요량 주거 90kWh/㎡·년 미만 + BEMS·원격검침'
            : '에너지자립률 20% 이상 또는 1차 에너지소요량 비주거 130kWh/㎡·년 미만 + BEMS·원격검침',
        incentiveNote: 'ZEB 5등급 기준 용적률·높이 최대 11% 완화 검토 가능 (G-SEED 중첩 시 최대 15%)',
        summary:
          '연면적 500㎡ 이상 1,000㎡ 미만 공공건축물의 신축·별동 증축은 ZEB 5등급 이상 정식 인증 의무 대상입니다. 에너지절약계획서와 별개로 한국에너지공단 ZEB 인증시스템에서 예비인증과 본인증을 모두 완료해야 합니다.',
        warnings,
        statutes: [
          '녹색건축물 조성 지원법 제17조',
          '녹색건축물 조성 지원법 시행령 제12조 · 별표 1',
        ],
      };
    }

    return {
      verdictLabel: '에너지절약계획서 제출 면제 (기본 부위별 단열 기준 준수)',
      certificationDuty: '법정 의무 없음 (500㎡ 미만)',
      coreStandard: '지역별 부위 열관류율(단열)·창호 기준 준수',
      incentiveNote: '발주 기관 자체 녹색건축 지침이나 지자체 조례상 추가 기준 확인 필요',
      summary:
        '연면적 500㎡ 미만 소규모 공공건축물은 법정 ZEB 의무인증 및 에너지절약계획서 제출 대상에서 제외됩니다. 다만 기본 단열 기준은 준수해야 하며 발주 기관 내부 지침상 친환경·태양광 조건이 붙는지 확인해야 합니다.',
      warnings: ['주차장·기계실 면적 제외 여부와 지자체 녹색건축물 설계기준 적용 여부를 허가 전 확인하십시오.'],
      statutes: ['녹색건축물 조성 지원법 시행령 제10조 · 제12조'],
    };
  }

  // 5. 신축·별동 증축 — 민간 부문
  if (use === 'multiFamily30Plus') {
    warnings.push(
      '정식 ZEB 인증서 발급 자체가 의무는 아니며, 사업계획승인 시 ZEB 5등급 수준으로 강화된 「에너지절약형 친환경주택 건설기준」(2025.06.30 시행)을 충족해야 합니다.',
    );
    warnings.push(
      '자발적으로 ZEB 정식 인증을 받으면 용적률·높이 최대 11~15% 완화와 취득세 감면(2027년 이후 자발적 인증 대상 20~30% 개편), 주택도시기금 대출한도 상향 등을 검토할 수 있습니다.',
    );
    return {
      verdictLabel: 'ZEB 5등급 수준 친환경주택 건설기준 적용 (민간 공동주택 30세대 이상)',
      certificationDuty: '정식 인증 비의무 (ZEB 5등급 수준 설계기준 의무 · 자발적 인증 선택)',
      coreStandard:
        '성능기준 100kWh/㎡·년 미만 또는 강화 시방기준 (기밀 1등급 창·강재문, 조명 6W/㎡ 이하, 신재생 50점, 전열교환기)',
      incentiveNote: '자발적 ZEB 인증 시 용적률·높이 완화(11~15%) 및 취득세 감면 검토',
      summary:
        '30세대 이상 민간 공동주택(사업계획승인 대상)은 2025년 6월 30일부터 ZEB 5등급 수준으로 강화된 친환경주택 건설기준을 따라야 합니다. 성능기준(연간 1차 에너지소요량 100kWh/㎡·년 미만) 또는 강화된 시방기준 가운데 유리한 방식을 택해 설계합니다.',
      warnings,
      statutes: [
        '주택법 제15조',
        '에너지절약형 친환경주택 건설기준 (2025.06.30 시행)',
        '건축물의 에너지절약설계기준 별표 9',
      ],
    };
  }

  if (area >= 1000) {
    warnings.push(
      '주차장·기계실 면적을 제외한 주거·비주거별 연면적이 1,000㎡를 넘는지 먼저 확인하십시오. 980㎡와 1,020㎡는 8개 핵심 항목 및 신재생 설치 의무 여부가 갈립니다.',
    );
    warnings.push(
      '시방기준 8개 항목을 일일이 맞추기 어려운 특수 입면·커튼월 사옥은 시뮬레이션으로 1차 에너지소요량 150kWh/㎡·년 미만(성능기준)을 입증하는 트랙을 선택할 수 있습니다.',
    );
    warnings.push(
      '자발적으로 ZEB 예비인증을 받으면 에너지절약계획 설계검토서 제출을 면제받되 사용승인 시 본인증 취득이 필수이며, 용적률·높이 완화(11~15%)와 취득세 감면을 함께 검토할 수 있습니다.',
    );
    return {
      verdictLabel: 'ZEB 5등급 수준 에너지절약설계기준 적용 (민간 1,000㎡ 이상)',
      certificationDuty: '정식 인증 비의무 (ZEB 5등급 수준 설계기준 의무 · 자발적 인증 선택)',
      coreStandard:
        'EPI 민간 65점 이상 + 8개 핵심 항목·신재생 설치 의무, 또는 성능기준 150kWh/㎡·년 미만',
      incentiveNote: '자발적 ZEB 인증 시 용적률·높이 최대 11~15% 완화 및 취득세 감면 검토',
      summary:
        '연면적 1,000㎡ 이상 민간 건축물은 2025년 12월 31일 시행된 국토교통부고시 제2025-738호에 따라 ZEB 5등급 수준의 강화된 에너지절약설계기준을 충족해야 합니다. 정식 ZEB 인증 취득은 강제가 아니지만, 외피·고효율 설비·신재생에너지(태양광·지열·연료전지 등) 공간을 계획설계 단계부터 확보해야 합니다.',
      warnings,
      statutes: [
        '녹색건축물 조성 지원법 제15조 · 시행령 제10조',
        '건축물의 에너지절약설계기준 (국토교통부고시 제2025-738호, 2025.12.31 시행)',
      ],
    };
  }

  if (area >= 500) {
    warnings.push(
      '연면적 산정 시 주차장·기계실 면적을 제외하며, 주거와 비주거 복합 건축물(상가주택 등)은 용도별로 각각 면적을 따집니다. 1,000㎡에 근접한다면 8개 핵심 항목·신재생 의무 경계에 걸리지 않도록 규모를 정밀 검토하십시오.',
    );
    warnings.push(
      '서울특별시 등 일부 지자체는 조례(녹색건축물 설계기준)로 법령보다 강화된 신재생·단열 기준을 별도 요구할 수 있으므로 허가 전 지자체 기준을 확인해야 합니다.',
    );
    return {
      verdictLabel: '에너지절약계획서 제출 의무 (EPI 65점 이상)',
      certificationDuty: '정식 인증 비의무 (에너지절약계획서 제출 대상)',
      coreStandard: '의무사항 준수 + 민간 EPI 65점 이상 (또는 성능기준 200kWh/㎡·년 미만)',
      incentiveNote: '자발적 ZEB 인증 취득 시 용적률·높이 완화(최대 11~15%) 및 취득세 감면 검토',
      summary:
        '연면적 500㎡ 이상 1,000㎡ 미만 민간 건축물은 ZEB 5등급 수준 강화 기준(1,000㎡ 이상) 대상은 아니지만, 건축허가 시 에너지절약계획서를 제출해 의무사항과 에너지성능지표(EPI) 65점 이상을 충족해야 합니다.',
      warnings,
      statutes: [
        '녹색건축물 조성 지원법 시행령 제10조',
        '건축물의 에너지절약설계기준 (국토교통부고시 제2025-738호)',
      ],
    };
  }

  return {
    verdictLabel: '에너지절약계획서 제출 면제 (기본 부위별 단열 기준 준수)',
    certificationDuty: '의무 없음 (연면적 500㎡ 미만)',
    coreStandard: '중부2지역 등 지역별 외벽·지붕·바닥·창호 열관류율 기준 준수',
    incentiveNote: '필요 시 자발적 ZEB 인증을 통해 세제 혜택 요건 검토 가능',
    summary:
      '연면적 500㎡ 미만 민간 건축물은 에너지절약계획서 제출 및 ZEB 의무 대상에서 제외됩니다. 다만 건축허가·신고 도서 작성 시 「건축물의 에너지절약설계기준」 별표 1의 지역별 부위 열관류율(단열) 기준은 반드시 맞춰야 합니다.',
    warnings: [
      '주차장·기계실 면적을 제외한 연면적이 500㎡를 넘지 않는지 확인하고, 향후 증축 계획이 있다면 누적 면적 기준을 함께 고려하십시오.',
    ],
    statutes: [
      '녹색건축물 조성 지원법 시행령 제10조',
      '건축물의 에너지절약설계기준 별표 1',
    ],
  };
};

const ZebEnergyChecker: React.FC = () => {
  const [areaText, setAreaText] = useState('1200');
  const [owner, setOwner] = useState<OwnerType>('private');
  const [use, setUse] = useState<BuildingUse>('generalNonResidential');
  const [workType, setWorkType] = useState<WorkType>('newOrSeparateAnnex');

  const area = parsePositive(areaText) ?? 0;
  const result = area > 0 ? evaluateZebRequirement(area, owner, use, workType) : undefined;

  return (
    <div id="zeb-energy-checker" className={`${toolClass} scroll-mt-24`}>
      <p className="text-sm font-semibold text-ink">ZEB · 에너지절약계획서 의무 대상 판정기</p>
      <p className="mt-1 text-sm leading-6 text-graphite">
        연면적, 건축 주체, 건축물 용도, 공사 유형을 입력하면 공공 ZEB 4·5등급 정식 인증, 민간 ZEB 5등급 수준 설계기준, 에너지절약계획서(EPI 65점) 제출 및 면제 여부를 바로 확인합니다.
      </p>

      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <label className="block text-sm font-semibold text-ink">
          연면적 합계(㎡) (기존 건물 증축 시 증축 면적)
          <input
            type="text"
            inputMode="decimal"
            value={areaText}
            onChange={(event) => setAreaText(event.target.value)}
            className={fieldClass}
          />
        </label>
        <label className="block text-sm font-semibold text-ink">
          건축 주체
          <select
            value={owner}
            onChange={(event) => setOwner(event.target.value as OwnerType)}
            className={fieldClass}
          >
            <option value="private">민간 (개인·법인·조합)</option>
            <option value="public">공공 (국가·지자체·공공기관)</option>
          </select>
        </label>
        <label className="block text-sm font-semibold text-ink">
          건축물 용도
          <select
            value={use}
            onChange={(event) => setUse(event.target.value as BuildingUse)}
            className={fieldClass}
          >
            <option value="generalNonResidential">일반 비주거 · 근린생활시설 · 업무시설 등</option>
            <option value="multiFamily30Plus">공동주택 30세대 이상 (사업계획승인 대상)</option>
            <option value="smallResidential">소규모 공동주택 · 다가구주택 (30세대 미만)</option>
            <option value="singleHouse">단독주택 (1가구 거주)</option>
            <option value="unconditionedStorage">비냉난방 창고 · 공장</option>
          </select>
        </label>
        <label className="block text-sm font-semibold text-ink">
          공사 유형
          <select
            value={workType}
            onChange={(event) => setWorkType(event.target.value as WorkType)}
            className={fieldClass}
          >
            <option value="newOrSeparateAnnex">신축 · 별동 증축</option>
            <option value="existingExtension">기존 건물 증축 (기존 동 증축)</option>
            <option value="majorRepairOnly">대수선 단독</option>
          </select>
        </label>
      </div>

      {result ? (
        <div aria-live="polite" className="mt-5 border-l-4 border-ink bg-mist p-4 sm:p-5">
          <p className="text-xs font-semibold uppercase tracking-wide text-graphite">판정 결과</p>
          <p className="mt-1 text-xl font-semibold text-ink">{result.verdictLabel}</p>
          <p className="mt-2 leading-7 text-ink">{result.summary}</p>

          <dl className="mt-4 grid gap-3 border-t border-line pt-4 text-sm sm:grid-cols-2">
            <div>
              <dt className="font-semibold text-graphite">정식 ZEB 인증 의무</dt>
              <dd className="mt-1 font-semibold text-ink">{result.certificationDuty}</dd>
            </div>
            <div>
              <dt className="font-semibold text-graphite">핵심 성능 · 제출 기준</dt>
              <dd className="mt-1 font-semibold text-ink">{result.coreStandard}</dd>
            </div>
            <div className="sm:col-span-2">
              <dt className="font-semibold text-graphite">인센티브 · 실무 검토 포인트</dt>
              <dd className="mt-1 font-semibold text-ink">{result.incentiveNote}</dd>
            </div>
          </dl>

          {result.warnings.length > 0 && (
            <ul className="mt-4 list-disc space-y-1.5 border-t border-line pl-5 pt-3 text-sm leading-6 text-ink">
              {result.warnings.map((warning) => (
                <li key={warning}>{warning}</li>
              ))}
            </ul>
          )}

          <p className="mt-3 text-xs text-graphite">
            적용 법령: {result.statutes.join(', ')} (주차장·기계실 제외 면적 산정 및 지자체 녹색건축물 설계기준은 허가 전 최종 확인 필요).
          </p>
        </div>
      ) : (
        <div aria-live="polite" className="mt-5 bg-mist p-4 text-sm text-graphite">
          연면적에 0보다 큰 숫자를 입력하면 ZEB 및 에너지절약계획서 적용 기준을 판정합니다.
        </div>
      )}
    </div>
  );
};

export default ZebEnergyChecker;

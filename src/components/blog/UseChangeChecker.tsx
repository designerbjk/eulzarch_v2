import React, { useState } from 'react';
import { fieldClass, toolClass } from './styles';

interface BuildingUse {
  id: string;
  label: string;
  /** 건축법 제19조제4항 시설군 번호 */
  group: number;
  /** 건축법 시행령 별표 1의 호 번호 */
  item: number;
  /** 시행령 제14조제4항 단서: 이 용도로 바꿀 때는 같은 호라도 대장 변경을 신청한다. */
  needsRegisterChange?: boolean;
}

const uses: BuildingUse[] = [
  { id: 'house', label: '단독주택·다가구주택', group: 8, item: 1 },
  { id: 'multi', label: '다세대·연립주택, 아파트', group: 8, item: 2 },
  { id: 'office', label: '업무시설(사무실 건물·오피스텔)', group: 8, item: 14 },
  { id: 'shop1', label: '1종 근생: 소매점·카페·미용실', group: 7, item: 3 },
  { id: 'clinic', label: '1종 근생: 의원·치과·한의원', group: 7, item: 3, needsRegisterChange: true },
  { id: 'shop2', label: '2종 근생: 음식점·사무소·헬스장', group: 7, item: 4 },
  { id: 'academy', label: '2종 근생: 학원·PC방·노래연습장', group: 7, item: 4, needsRegisterChange: true },
  { id: 'hospital', label: '의료시설(병원)', group: 6, item: 9 },
  { id: 'education', label: '교육연구시설(학교·연구소·큰 학원)', group: 6, item: 10 },
  { id: 'care', label: '노유자시설(어린이집·요양시설)', group: 6, item: 11 },
  { id: 'retail', label: '판매시설', group: 5, item: 7 },
  { id: 'sports', label: '운동시설', group: 5, item: 13 },
  { id: 'lodging', label: '숙박시설(호텔·호스텔·모텔)', group: 5, item: 15 },
  { id: 'gosiwon', label: '고시원(500㎡ 미만)', group: 5, item: 4 },
  { id: 'religion', label: '종교시설', group: 4, item: 6 },
  { id: 'assembly', label: '문화·집회시설', group: 4, item: 5 },
  { id: 'factory', label: '공장', group: 2, item: 17 },
  { id: 'warehouse', label: '창고시설', group: 2, item: 18 },
  { id: 'car', label: '자동차 관련 시설', group: 1, item: 20 },
];

const findUse = (id: string) => uses.find((use) => use.id === id) ?? uses[0];

const getProcedure = (from: BuildingUse, to: BuildingUse): { title: string; reason: string } => {
  if (to.group < from.group) {
    return { title: '용도변경 허가', reason: `${from.group}번에서 번호가 작은 ${to.group}번 시설군으로 바뀝니다.` };
  }
  if (to.group > from.group) {
    return { title: '용도변경 신고', reason: `${from.group}번에서 번호가 큰 ${to.group}번 시설군으로 바뀝니다.` };
  }

  const bothNeighborhood = from.group === 7;
  if (to.needsRegisterChange) {
    return {
      title: '건축물대장 기재내용 변경 신청',
      reason: `같은 ${to.group}번 시설군이지만 이 업종으로 바꿀 때는 신청해야 합니다.`,
    };
  }
  if (from.item === to.item || bothNeighborhood) {
    return {
      title: '건축법의 용도변경 절차 없음',
      reason: bothNeighborhood
        ? '1종과 2종 근린생활시설 사이의 변경입니다. 용도지역 제한은 따로 확인해야 합니다.'
        : '같은 용도로 분류됩니다.',
    };
  }
  return { title: '건축물대장 기재내용 변경 신청', reason: `같은 ${to.group}번 시설군 안의 변경입니다.` };
};

const UseSelect: React.FC<{ label: string; value: string; onChange: (id: string) => void }> = ({ label, value, onChange }) => (
  <label className="block text-sm font-semibold text-slate-800">
    {label}
    <select value={value} onChange={(event) => onChange(event.target.value)} className={fieldClass}>
      {uses.map((use) => (
        <option key={use.id} value={use.id}>{use.label}</option>
      ))}
    </select>
  </label>
);

const UseChangeChecker: React.FC = () => {
  const [fromId, setFromId] = useState('office');
  const [toId, setToId] = useState('lodging');
  const { title, reason } = getProcedure(findUse(fromId), findUse(toId));

  return (
    <div className={toolClass}>
      <div className="grid gap-4 sm:grid-cols-2">
        <UseSelect label="지금 용도" value={fromId} onChange={setFromId} />
        <UseSelect label="바꿀 용도" value={toId} onChange={setToId} />
      </div>
      <div aria-live="polite" className="mt-5 rounded-md bg-slate-100 p-4">
        <p className="text-xl font-bold text-slate-900">{title}</p>
        <p className="mt-1 leading-7 text-slate-700">{reason}</p>
      </div>
    </div>
  );
};

export default UseChangeChecker;

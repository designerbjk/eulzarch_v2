import React from 'react';
import { secondaryButtonClass } from '../components/styles';
import { companyProfileUrl } from '../data/services';

const divisions = [
  { head: '소장', teams: ['설계/감리 사업본부', '건축설계1팀', '건축설계2팀', '인테리어 리모델링팀'] },
  {
    head: '관리본부',
    teams: ['지구단위 계획팀', '해외사업부', '경영지원팀', '금융지원팀', '사업타당성 조사 및 마케팅지원팀'],
  },
];

const boxClass = 'border border-ink px-6 py-4 text-center font-semibold';

const OrganizationChart: React.FC = () => (
  <div className="mt-10">
    <div className="relative mx-auto flex max-w-xl flex-col items-center gap-3 sm:block">
      <p className={`${boxClass} mx-auto w-56 bg-ink text-white`}>대표이사</p>
      <p className="w-56 border border-dashed border-graphite px-6 py-4 text-center text-graphite sm:absolute sm:right-0 sm:top-0 sm:w-36">
        관련자문단
      </p>
    </div>
    <div aria-hidden="true" className="mx-auto h-8 w-px bg-ink" />
    <div className="grid border-t border-ink sm:grid-cols-2 sm:gap-x-10">
      {divisions.map(({ head, teams }) => (
        <div key={head} className="pt-6">
          <h3 className={boxClass}>{head}</h3>
          <ul>
            {teams.map((team) => <li key={team} className="border-b border-line py-3.5 text-center leading-7">{team}</li>)}
          </ul>
        </div>
      ))}
    </div>
  </div>
);

const Company: React.FC = () => (
  <div className="shell pb-24 pt-10 md:pt-16">
    <section className="grid gap-8 lg:grid-cols-12 lg:gap-10">
      <h1 className="page-title lg:col-span-5">고객만족과 고객감동을 위하여 정성을 다하겠습니다</h1>
      <div className="lg:col-span-6 lg:col-start-7">
        <h2 className="text-lg font-semibold">CEO 인사말</h2>
        <div className="mt-5 max-w-[42rem] space-y-5 text-lg leading-8">
          <p>
            부동산 개발 컨설팅 및 건축설계 감리전문회사로서 건축계획, 설계, 기술분야에서 풍부한 경험을 가진 고급 전문인력과
            D.BASE된 첨단 CAD의 과학적인 프로세스를 통하여 최적공간 창조 및 신기술 개발과 합리적이고 미래지향적인 사고로 건축토탈
            시스템을 구축하였습니다.
          </p>
          <p>건축주와의 만족스런 만남을 위하여 항상 최선을 다하며, 믿음의 기업정신으로 일할 것을 약속드립니다.</p>
          <p>정직과 신뢰로 함께하겠습니다.</p>
        </div>
        <p className="mt-8 leading-7 text-graphite">(주) 을지엔지니어링 종합건축사사무소 임직원 일동</p>
        <a href={companyProfileUrl} target="_blank" rel="noopener noreferrer" className={`mt-8 ${secondaryButtonClass}`}>
          회사소개서 받기 (새 창)
        </a>
      </div>
    </section>

    <section aria-labelledby="organization-title" className="mt-20 border-t border-line pt-12 md:mt-28">
      <h2 id="organization-title" className="section-title">조직도</h2>
      <p className="mt-3 text-graphite">구성원의 성취감과 자부심으로 성장하는 건축전문집단</p>
      <OrganizationChart />
    </section>
  </div>
);

export default Company;

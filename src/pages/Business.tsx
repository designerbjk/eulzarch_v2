import React from 'react';
import { services } from '../data/services';

const steps = [
  { title: '기획설계', items: ['고객요구사항 검토', '부지조사 및 분석평가', '건축법규 검토', '규모산정', '사업수지분석, 검토', '용역계약'] },
  { title: '계획설계', items: ['세부일정 작성', '건축관련 지침작성', '부지활용 계획', '설계기초안 검토'] },
  {
    title: '기본설계',
    items: ['주요디자인 결정', '주요 시스템 결정', '주요자재 선정', 'CAD모델링', '견적서 검토', '도시계획, 건축, 문화재 등 관련 심의신청'],
  },
  { title: '실시설계', items: ['공사용 도면작성', '시방서 작성', '내역서 작성(물량, 단가)', '공사비 산출', '건축허가신청', '착공신고'] },
  { title: '공사감리', items: ['공정관리', '법정감리', '상주감리', '설계변경 검토/승인', '기성검토', '사용검사'] },
  { title: '유지관리', items: ['시설운영계획', '입주계획', '유지관리 계획', '개보수, 증축 및 용도변경 상담'] },
];

const Business: React.FC = () => (
  <div className="pb-24 pt-10 md:pt-16">
    <div className="shell">
      <h1 className="page-title">업무내용</h1>
      <p className="mt-4 max-w-2xl text-lg leading-8 text-graphite">
        사업타당성 조사부터 설계, 감리, 준공 뒤 유지관리까지 맡습니다.
      </p>
      <dl className="mt-10 border-b border-line md:mt-14">
        {services.map(({ title, items }) => (
          <div key={title} className="grid gap-3 border-t border-line py-6 md:grid-cols-12 md:gap-10 md:py-8">
            <dt className="text-xl font-semibold md:col-span-4 md:text-2xl">{title}</dt>
            <dd className="md:col-span-8">
              <ul className="grid grid-cols-2 gap-x-6 gap-y-2 leading-7 sm:grid-cols-3">
                {items.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </dd>
          </div>
        ))}
      </dl>
    </div>

    <section aria-labelledby="process-title" className="mt-20 bg-mist py-16 md:mt-28 md:py-24">
      <div className="shell">
        <h2 id="process-title" className="section-title">업무수행과정</h2>
        <ol className="mt-10 grid gap-x-5 gap-y-12 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
          {steps.map(({ title, items }, index) => (
            <li key={title} className="border-t-2 border-ink pt-4">
              <h3 className="flex items-baseline gap-3 text-xl font-semibold">
                <span className="tabular-nums text-graphite">{index + 1}</span>
                {title}
              </h3>
              <ul className="mt-4 space-y-1.5 text-[15px] leading-6 text-graphite">
                {items.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    </section>
  </div>
);

export default Business;

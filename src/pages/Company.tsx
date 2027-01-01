import React, { useEffect } from 'react';
import { Link, useLocation } from 'react-router';
import StructuredData from '../components/StructuredData';
import { linkClass, secondaryButtonClass } from '../components/styles';
import { site } from '../config/site';
import { projectDisplays } from '../data/projectDisplay';
import { projects_data } from '../data/Projects_Data';
import { companyProfileUrl } from '../data/services';

const divisions = [
  { head: '소장', teams: ['설계/감리 사업본부', '건축설계1팀', '건축설계2팀', '인테리어 리모델링팀'] },
  {
    head: '관리본부',
    teams: ['지구단위 계획팀', '해외사업부', '경영지원팀', '금융지원팀', '사업타당성 조사 및 마케팅지원팀'],
  },
];

const practiceUnits = [
  {
    title: '위반건축물 양성화 · 추인',
    unit: '설계/감리 사업본부',
    description:
      '특정건축물 특별조치법 대상 판정, 현황조사서·설계도서 작성, 건축위원회 심의 및 사용승인 절차와 이행강제금 대응 방안을 검토합니다.',
    link: { to: '/news', label: '위반건축물 양성화 안내' },
  },
  {
    title: '건축설계 · 기획설계',
    unit: '건축설계1·2팀 · 지구단위 계획팀',
    description:
      '물류센터, 사옥, 공동주택, 근린생활시설, 숙박·종교시설의 사업타당성·규모검토부터 기본·실시설계 및 건축허가까지 수행합니다.',
    link: { to: '/business', label: '업무내용·수행과정' },
  },
  {
    title: '공사감리',
    unit: '설계/감리 사업본부',
    description:
      '상주감리·비상주감리·허가권자 지정감리 대상 검토와 시공·공정 관리, 설계변경 검토, 사용승인 단계 감리 업무를 수행합니다.',
    link: { to: '/blog/construction-supervision-types-guide', label: '공사감리 대상 안내' },
  },
  {
    title: '용도변경 · 대수선 · 리노베이션',
    unit: '설계/감리 사업본부 · 인테리어 리모델링팀',
    description:
      '건축물 시설군별 용도변경 허가·신고, 부설주차장·소방·하수도 원인자부담금 검토 및 기존 건축물 대수선·리모델링을 지원합니다.',
    link: { to: '/blog/building-use-change-cost', label: '용도변경 절차·비용 안내' },
  },
];

const editorialPrinciples = [
  {
    step: '01',
    title: '1차 공식 출처 기준 작성',
    description:
      '국가법령정보센터(law.go.kr), 지자체 자치법규, 건축행정시스템 세움터, 토지이음 등 1차 공식 법령·행정 자료를 직접 확인해 정리합니다.',
  },
  {
    step: '02',
    title: '법령 확인 기준일 명시',
    description:
      '모든 실무 가이드에 법령 확인 기준일과 최초 작성일을 표시하며, 시행령·조례 개정이나 단가 고시 변경 시 본문과 계산 기준을 갱신합니다.',
  },
  {
    step: '03',
    title: '실무 본부 검토 · 대표자 감수',
    description:
      '인허가·설계·감리 실무 담당 본부가 현장 사례와 도면 기준을 정리하고, 대표이사가 법령 해석과 실무 적용 가능성을 최종 감수합니다.',
  },
  {
    step: '04',
    title: '개별 필지 검토 경계 고지',
    description:
      '공개 가이드는 건축주의 이해를 돕기 위한 일반 안내이며, 실제 허가·양성화 여부는 건축물대장·토지이용계획 확인과 관할 허가권자 협의 기준에 따릅니다.',
  },
];

const datedYears = projectDisplays
  .map((item) => item.year)
  .filter((year): year is number => year !== undefined);
const archiveStartYear = site.archiveStartYear ?? (datedYears.length > 0 ? Math.min(...datedYears) : 1985);
const archiveLatestYear = datedYears.length > 0 ? Math.max(...datedYears) : 2026;
const datedProjectCount = datedYears.length;
const totalProjectCount = projects_data.length;

const principal = site.principalArchitect;
const principalId = principal ? (principal.id ?? `${site.url}/company#principal-architect`) : undefined;
const companyUrl = `${site.url}/company`;

const companyStructuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'AboutPage',
      '@id': `${companyUrl}#webpage`,
      url: companyUrl,
      name: `회사소개 · ${site.companyName}`,
      description:
        '서울 강남구 삼성동 소재 (주)을지엔지니어링 종합건축사사무소의 대표이사 소개, 조직 구성, 1985년부터 축적된 건축설계 사례 및 법령 가이드 감수 원칙을 안내합니다.',
      inLanguage: 'ko',
      isPartOf: { '@id': site.websiteId },
      about: { '@id': site.organizationId },
      mainEntity: { '@id': site.organizationId },
    },
    {
      '@type': ['Organization', 'ProfessionalService'],
      '@id': site.organizationId,
      name: site.companyName,
      url: `${site.url}/`,
      logo: `${site.url}${site.logoPath}`,
      image: `${site.url}${site.ogImagePath}`,
      telephone: site.phone,
      faxNumber: site.fax,
      email: site.email,
      ...(site.foundingDate ? { foundingDate: site.foundingDate } : {}),
      address: {
        '@type': 'PostalAddress',
        streetAddress: '선릉로120길 13, 2층 (삼성동, 도안빌딩)',
        addressLocality: '강남구',
        addressRegion: '서울특별시',
        addressCountry: 'KR',
      },
      areaServed: [
        { '@type': 'AdministrativeArea', name: '서울특별시 강남구' },
        { '@type': 'AdministrativeArea', name: '서울특별시' },
        { '@type': 'Country', name: '대한민국' },
      ],
      ...(site.specialties?.length ? { knowsAbout: site.specialties } : {}),
      ...(principalId ? { employee: { '@id': principalId } } : {}),
      department: [
        { '@type': 'Organization', name: '설계/감리 사업본부' },
        { '@type': 'Organization', name: '관리본부' },
      ],
    },
    ...(principal && principalId
      ? [
          {
            '@type': 'Person',
            '@id': principalId,
            name: principal.name,
            jobTitle: principal.title,
            url: `${companyUrl}#leadership`,
            ...(principal.description ? { description: principal.description } : {}),
            ...(principal.licenseNo ? { identifier: principal.licenseNo } : {}),
            ...(principal.knowsAbout?.length ? { knowsAbout: principal.knowsAbout } : {}),
            worksFor: { '@id': site.organizationId },
          },
        ]
      : []),
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: '홈', item: `${site.url}/` },
        { '@type': 'ListItem', position: 2, name: '회사소개', item: companyUrl },
      ],
    },
  ],
};

const boxClass = 'border border-ink px-6 py-4 text-center font-semibold';

const OrganizationChart: React.FC = () => (
  <div className="mt-10">
    <div className="relative mx-auto flex max-w-xl flex-col items-center gap-3 sm:block">
      <p className={`${boxClass} mx-auto w-56 bg-ink text-white`}>
        {principal ? `${principal.title} ${principal.name}` : '대표이사'}
      </p>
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

const Company: React.FC = () => {
  const { hash } = useLocation();

  useEffect(() => {
    if (!hash) return;
    document.getElementById(hash.slice(1))?.scrollIntoView();
  }, [hash]);

  return (
  <div className="shell pb-24 pt-10 md:pt-16">
    <StructuredData data={companyStructuredData} />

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
        <p className="mt-8 leading-7 text-graphite">
          (주) 을지엔지니어링 종합건축사사무소{' '}
          {principal ? `${principal.title} ${principal.name} · 임직원 일동` : '임직원 일동'}
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href={companyProfileUrl} target="_blank" rel="noopener noreferrer" className={secondaryButtonClass}>
            회사소개서 받기 (새 창)
          </a>
          <Link to="/contact" className={secondaryButtonClass}>
            오시는 길 · 상담 문의
          </Link>
        </div>
      </div>
    </section>

    <section aria-labelledby="trust-facts-title" className="mt-20 border-t border-line pt-12 md:mt-28">
      <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div>
          <h2 id="trust-facts-title" className="section-title">회사 개요 · 핵심 신뢰 정보</h2>
          <p className="mt-3 text-graphite">
            서울 강남구 삼성동에 기반을 두고 {archiveStartYear}년부터 축적한 설계 실적과 인허가 실무 경험을 바탕으로 상담합니다.
          </p>
        </div>
        <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold text-ink">
          <Link to="/project/gallery" className={linkClass}>건축설계사례 전체</Link>
          <Link to="/#timeline" className={linkClass}>{archiveStartYear}–{archiveLatestYear} 연표 보기</Link>
        </div>
      </div>

      <dl className="mt-10 grid border-y border-line sm:grid-cols-2 lg:grid-cols-4">
        <div className="border-b border-line py-6 sm:pr-6 lg:border-b-0 lg:border-r">
          <dt className="text-sm text-graphite">소재지</dt>
          <dd className="mt-2 text-xl font-semibold text-ink">서울 강남구 삼성동</dd>
          <dd className="mt-2 text-sm leading-6 text-graphite">
            {site.roadAddress ?? site.address}
          </dd>
        </div>
        <div className="border-b border-line py-6 sm:pl-6 lg:border-b-0 lg:border-r lg:px-6">
          <dt className="text-sm text-graphite">법인 설립 · 아카이브</dt>
          <dd className="mt-2 text-xl font-semibold tabular-nums text-ink">
            {site.foundingYear ? `${site.foundingYear}년 법인 설립` : `${archiveStartYear}–${archiveLatestYear}`}
          </dd>
          <dd className="mt-2 text-sm leading-6 text-graphite">
            공개 프로젝트 연표 {archiveStartYear}년–{archiveLatestYear}년 (법인 설립 1998년 11월)
          </dd>
        </div>
        <div className="border-b border-line py-6 sm:border-b-0 sm:pr-6 lg:border-r lg:px-6">
          <dt className="text-sm text-graphite">축적 프로젝트 사례</dt>
          <dd className="mt-2 text-xl font-semibold tabular-nums text-ink">공개 {totalProjectCount}건</dd>
          <dd className="mt-2 text-sm leading-6 text-graphite">
            연도 기록 사례 {datedProjectCount}건 · 물류·사옥·공동주택·근생·종교·리노베이션
          </dd>
        </div>
        <div className="py-6 sm:pl-6">
          <dt className="text-sm text-graphite">대표자 · 감수 총괄</dt>
          <dd className="mt-2 text-xl font-semibold text-ink">
            {principal ? `${principal.name} ${principal.title}` : site.companyName}
          </dd>
          <dd className="mt-2 text-sm leading-6 text-graphite">
            {principal?.licenseNo
              ? `${principal.licenseNo} · 전화 ${site.phone}`
              : `전화 ${site.phone} · 이메일 ${site.email}`}
          </dd>
        </div>
      </dl>
    </section>

    {principal && (
      <section
        id="leadership"
        aria-labelledby="leadership-title"
        className="mt-20 scroll-mt-24 border-t border-line pt-12 md:mt-28"
      >
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <h2 id="leadership-title" className="section-title">대표자 · 감수 책임</h2>
            <p className="mt-4 text-2xl font-semibold text-ink">
              {principal.name} <span className="text-lg font-normal text-graphite">{principal.title}</span>
            </p>
            <p className="mt-1 text-sm text-graphite">
              (주) {site.companyName}
              {principal.licenseNo && ` · ${principal.licenseNo}`}
            </p>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            {principal.description && (
              <p className="max-w-[42rem] text-lg leading-8 text-ink">{principal.description}</p>
            )}
            {principal.knowsAbout && principal.knowsAbout.length > 0 && (
              <div className="mt-6">
                <h3 className="text-sm font-semibold text-graphite">주요 검토 · 감수 분야</h3>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {principal.knowsAbout.map((topic) => (
                    <li
                      key={topic}
                      className="border border-line bg-mist px-3 py-1.5 text-sm font-medium text-ink"
                    >
                      {topic}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </section>
    )}

    <section aria-labelledby="practice-areas-title" className="mt-20 border-t border-line pt-12 md:mt-28">
      <h2 id="practice-areas-title" className="section-title">전문 본부 · 핵심 수행 분야</h2>
      <p className="mt-3 max-w-3xl text-graphite">
        강남구 삼성동 본사의 설계/감리 사업본부와 관리본부가 위반건축물 양성화부터 신축 설계·공사감리·용도변경 인허가까지 분업 협업합니다.
      </p>
      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {practiceUnits.map(({ title, unit, description, link }) => (
          <div key={title} className="flex flex-col justify-between border border-line bg-white p-6">
            <div>
              <p className="text-xs font-semibold tracking-wide text-graphite">{unit}</p>
              <h3 className="mt-2 text-xl font-semibold text-ink">{title}</h3>
              <p className="mt-3 leading-7 text-graphite">{description}</p>
            </div>
            <p className="mt-5 text-sm font-semibold text-ink">
              <Link to={link.to} className={linkClass}>{link.label}</Link>
            </p>
          </div>
        ))}
      </div>
    </section>

    <section aria-labelledby="organization-title" className="mt-20 border-t border-line pt-12 md:mt-28">
      <h2 id="organization-title" className="section-title">조직도</h2>
      <p className="mt-3 text-graphite">구성원의 성취감과 자부심으로 성장하는 건축전문집단</p>
      <OrganizationChart />
    </section>

    <section
      id="editorial-standards"
      aria-labelledby="editorial-standards-title"
      className="mt-20 scroll-mt-24 border border-line border-t-2 border-t-ink bg-mist p-6 md:mt-28 md:p-10"
    >
      <div className="max-w-3xl">
        <h2 id="editorial-standards-title" className="section-title">법령 가이드 작성 · 감수 원칙</h2>
        <p className="mt-3 leading-7 text-graphite">
          건축법령과 위반건축물 양성화, 용도변경 인허가는 재산권과 직결되는 분야입니다. {site.companyName}의 모든 공개 가이드는 아래 기준에 따라 작성·검토합니다.
        </p>
      </div>
      <ol className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {editorialPrinciples.map(({ step, title, description }) => (
          <li key={step} className="border-t border-ink/30 pt-4">
            <p className="text-sm font-semibold tabular-nums text-graphite">{step}</p>
            <h3 className="mt-2 text-base font-semibold text-ink">{title}</h3>
            <p className="mt-2 text-sm leading-6 text-graphite">{description}</p>
          </li>
        ))}
      </ol>
      <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 border-t border-line pt-5 text-sm font-semibold text-ink">
        <Link to="/blog" className={linkClass}>건축 실무 가이드 전체</Link>
        <Link to="/news" className={linkClass}>위반건축물 양성화 안내</Link>
        <Link to="/contact" className={linkClass}>필지·건물 무료 사전 검토 문의</Link>
      </div>
    </section>
  </div>
  );
};

export default Company;

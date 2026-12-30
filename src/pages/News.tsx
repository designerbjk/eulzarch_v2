import React from 'react';
import { Link } from 'react-router';
import { Phone } from 'lucide-react';
import LegalizationSelfCheck from '../components/LegalizationSelfCheck';
import StructuredData from '../components/StructuredData';
import { site } from '../config/site';
import { legalization, legalizationFaq, legalizationSources } from '../data/legalization';

const pageUrl = `${site.url}/news`;

const articleStructuredData = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: '불법건축물(위반건축물) 양성화: 대상, 비용, 신고 방법',
  description:
    '2026년 12월 17일 시행된 특정건축물 정리에 관한 특별조치법의 신고 대상, 과태료, 서류와 절차를 정리한 안내입니다.',
  url: pageUrl,
  mainEntityOfPage: pageUrl,
  image: `${site.url}${site.ogImagePath}`,
  inLanguage: 'ko',
  datePublished: legalization.publishedAt,
  dateModified: legalization.updatedAt,
  author: { '@type': 'Organization', '@id': site.organizationId, name: site.companyName },
  publisher: { '@type': 'Organization', '@id': site.organizationId, name: site.companyName },
};

const faqStructuredData = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: legalizationFaq.map(({ question, answer }) => ({
    '@type': 'Question',
    name: question,
    acceptedAnswer: { '@type': 'Answer', text: answer },
  })),
};

const linkClass =
  'font-medium text-ink underline underline-offset-4 hover:text-ink';

const SourceLink: React.FC<React.PropsWithChildren<{ href: string }>> = ({ href, children }) => (
  <a href={href} target="_blank" rel="noopener noreferrer" className={linkClass}>
    {children} (새 창)
  </a>
);

const Section: React.FC<React.PropsWithChildren<{ id: string; title: string }>> = ({ id, title, children }) => (
  <section aria-labelledby={id} className="mt-12">
    <h2 id={id} className="text-2xl font-semibold text-ink">{title}</h2>
    {children}
  </section>
);

interface FactTableProps {
  caption: string;
  headers: [string, string];
  rows: Array<[string, string]>;
}

const FactTable: React.FC<FactTableProps> = ({ caption, headers, rows }) => (
  <table className="mt-5 w-full border-collapse text-left leading-7 text-ink">
    <caption className="visually-hidden">{caption}</caption>
    <thead>
      <tr className="border-b-2 border-graphite text-sm text-graphite">
        {headers.map((header) => (
          <th key={header} scope="col" className="py-2 pr-4 font-semibold">{header}</th>
        ))}
      </tr>
    </thead>
    <tbody>
      {rows.map(([name, value]) => (
        <tr key={name} className="border-b border-line align-top">
          <th scope="row" className="w-2/5 py-3 pr-4 font-semibold text-ink">{name}</th>
          <td className="py-3">{value}</td>
        </tr>
      ))}
    </tbody>
  </table>
);

const listClass = 'mt-5 list-disc space-y-2 pl-5 leading-7 text-ink';

const News: React.FC = () => (
  <div className="py-10 md:py-16">
    <StructuredData data={articleStructuredData} />
    <StructuredData data={faqStructuredData} />
    <article className="mx-auto max-w-[52rem] px-5 [overflow-wrap:anywhere] [text-wrap:pretty]">
      <p className="text-sm font-semibold text-ink">양성화 안내</p>
      <h1 className="mt-3 text-3xl font-semibold leading-tight text-ink sm:text-4xl">
        불법건축물(위반건축물) 양성화: 대상, 비용, 신고 방법
      </h1>
      <p className="mt-5 text-lg leading-8 text-ink">
        흔히 불법건축물이라고 부르는 건물을 법에서는 위반건축물이라고 합니다. 허가나 신고 없이 짓거나 고친 소규모 주택을 합법으로 정리할 수 있는 「특정건축물 정리에 관한 특별조치법」이{' '}
        <time dateTime="2026-12-17">2026년 12월 17일</time> 시행되었습니다. 2023년 12월 31일 당시 완공된 주거용 건축물이
        대상이며, 신고는 <time dateTime="2028-06-16">2028년 6월 16일</time>까지 할 수 있습니다.
      </p>
      <p className="mt-4 text-sm text-graphite">
        {site.companyName} · 최종 수정 <time dateTime={legalization.updatedAt}>{legalization.updatedAtLabel}</time>
      </p>

      <LegalizationSelfCheck />

      <Section id="news-target-title" title="신고 대상">
        <p className="mt-4 leading-7 text-ink">
          2023년 12월 31일 당시 사실상 완공되었고, 건물 연면적의 50% 이상을 집으로 쓰는 건축물이어야 합니다. 면적에는
          무단으로 늘린 부분도 포함합니다.
        </p>
        <FactTable
          caption="건물 종류별 신고 대상 면적"
          headers={['건물 종류', '면적 기준']}
          rows={[
            ['다세대주택', '세대당 전용면적 85㎡ 이하'],
            ['다가구주택', '건물 전체 연면적 660㎡ 이하'],
            ['단독주택', '연면적 165㎡ 이하. 조례가 있는 지역은 330㎡ 이하'],
            ['근생빌라', '위 기준에 맞고, 2023년 12월 31일 이전부터 집으로 쓴 경우'],
          ]}
        />
        <p className="mt-5 leading-7 text-ink">
          도시계획시설 부지, 접도구역, 보전산지, 상습재해구역, 환경정비구역의 건축물은 제외됩니다. 개발제한구역, 군사시설
          보호구역, 도시개발구역, 정비구역도 원칙적으로 제외되지만 예외가 있습니다.
        </p>
        <p className="mt-4 leading-7 text-ink">
          내 건물과 비슷한 경우를 찾으려면 <Link to="/blog/legalization-examples" className={linkClass}>양성화 가능한 건축물 사례 12가지</Link>를
          보십시오. 면적 계산은 <Link to="/blog/rooftop-balcony-legalization" className={linkClass}>옥탑방·베란다 양성화</Link>, 주차장
          문제는 <Link to="/blog/shop-villa-legalization-parking" className={linkClass}>근생빌라 양성화</Link>, 금액 비교는{' '}
          <Link to="/blog/penalty-or-legalization" className={linkClass}>이행강제금과 양성화 비교</Link>에 예시와 함께
          정리했습니다.
        </p>
      </Section>

      <Section id="news-cost-title" title="과태료와 비용">
        <p className="mt-4 leading-7 text-ink">
          승인을 받으려면 이행강제금 5회분에 해당하는 과태료를 내야 합니다. 현재 소유자에게 이미 부과된 이행강제금이
          있으면 금액이 달라집니다.
        </p>
        <FactTable
          caption="이행강제금 부과 이력별 과태료"
          headers={['이행강제금 부과 이력', '내야 할 과태료']}
          rows={[
            ['없음', '이행강제금 5회분'],
            ['1~4회', '5회분에서 이미 낸 금액을 뺀 금액'],
            ['5회 이상', '없음'],
            ['부과된 뒤 추가 위반이 있음', '이행강제금 5회분'],
          ]}
        />
        <ul className={listClass}>
          <li>체납한 이행강제금이나 과태료가 있어도 1년 안에 모두 내는 조건으로 승인받을 수 있습니다.</li>
          <li>전세사기피해자가 매수한 피해주택은 과태료와 주차장 추가 설치 의무가 면제됩니다.</li>
          <li>
            건축사의 현장조사와 도면 작성 비용은 별도이며, 건물 상태에 따라 보강 공사비가 들 수 있습니다. 금액은{' '}
            <Link to="/blog/legalization-cost" className={linkClass}>양성화 비용</Link>에 정리했습니다.
          </li>
          <li>근생빌라와 방쪼개기는 주차장을 설치하거나 설치 비용을 내야 합니다.</li>
        </ul>
      </Section>

      <Section id="news-process-title" title="신고 절차와 서류">
        <ol className="mt-5 list-decimal space-y-2 pl-5 leading-7 text-ink">
          <li>건축물대장과 현재 상태를 비교해 신고 대상인지 확인합니다.</li>
          <li>건축사가 현장을 조사해 설계도서와 현장조사서를 작성합니다.</li>
          <li>관할 구청이나 시청, 또는 건축행정시스템 세움터로 신고합니다.</li>
          <li>건축위원회가 구조안전, 방화, 일조 등을 심의합니다.</li>
          <li>기준에 맞으면 신고한 날부터 30일 안에 사용승인서를 받습니다.</li>
        </ol>
        <h3 className="mt-7 text-lg font-semibold text-ink">준비할 서류</h3>
        <ul className={listClass}>
          <li>특정건축물 신고서</li>
          <li>건축사가 작성한 설계도서(배치도, 평면도, 입면도, 단면도)와 현장조사서</li>
          <li>대지의 소유권이나 사용권을 증명하는 서류</li>
          <li>2023년 12월 31일 이전 완공을 보여 주는 자료(항공사진, 재산세 고지서, 공사 계약서 등)</li>
        </ul>
      </Section>

      <Section id="news-seoul-title" title="강남구와 종로구에서 확인할 점">
        <ul className={listClass}>
          <li>
            강남구는 예상 이행강제금까지 볼 수 있는 자가진단과 건축사 상담을 운영합니다. 문의는 강남구 건축민원지원센터{' '}
            <a href="tel:02-3423-5073" className={linkClass}>02-3423-5073</a>입니다.{' '}
            <SourceLink href={legalizationSources.gangnam}>강남구 안내</SourceLink>
          </li>
          <li>
            종로구는 근생빌라와 방쪼개기의 주차장 설치 의무를 면제하는 조례를 2026년 12월 18일 공포했습니다.{' '}
            <SourceLink href={legalizationSources.jongno}>종로구 조례</SourceLink>
          </li>
        </ul>
        <p className="mt-4 text-sm leading-6 text-graphite">
          {legalization.updatedAtLabel}에 확인한 내용입니다. 조례는 바뀔 수 있으므로 신고 전에 관할 구청에 확인해 주십시오.
        </p>
      </Section>

      <Section id="news-faq-title" title="자주 묻는 질문">
        <div className="mt-5 divide-y divide-line border-y border-line">
          {legalizationFaq.map(({ question, answer }) => (
            <div key={question} className="py-5">
              <h3 className="text-lg font-semibold leading-7 text-ink">{question}</h3>
              <p className="mt-2 leading-7 text-ink">{answer}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section id="news-contact-title" title="상담 안내">
        <p className="mt-4 leading-7 text-ink">
          상담은 무료입니다. 건축물 현황을 바탕으로 신고 대상인지, 어떤 절차와 서류가 필요한지 상담해 드립니다. 이 안내와 상담은 법률 자문이나
          승인 보장이 아니며, 최종 판단은 관할기관이 합니다.
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <a href={site.phoneHref} className="inline-flex min-h-11 items-center justify-center gap-2 bg-ink px-5 py-3 font-semibold text-white transition hover:bg-graphite">
            <Phone aria-hidden="true" size={18} />
            전화 상담 {site.phone}
          </a>
          <Link to="/contact" className="inline-flex min-h-11 items-center justify-center border border-ink bg-white px-5 py-3 font-semibold text-ink transition hover:bg-mist">
            이메일·오시는 길
          </Link>
        </div>
      </Section>

      <Section id="news-source-title" title="근거 자료">
        <ul className={listClass}>
          <li><SourceLink href={legalizationSources.act}>특정건축물 정리에 관한 특별조치법(법률 제21820호)</SourceLink></li>
          <li><SourceLink href={legalizationSources.decree}>같은 법 시행령(대통령령 제36922호)</SourceLink></li>
          <li><SourceLink href={legalizationSources.guide}>국토교통부 업무처리 가이드, 태백시 게시본</SourceLink></li>
          <li><SourceLink href={legalizationSources.press}>국토교통부 보도자료(2026년 12월 1일)</SourceLink></li>
          <li><SourceLink href={legalizationSources.buildingAct}>건축법 제80조(이행강제금)</SourceLink></li>
        </ul>
      </Section>
    </article>
  </div>
);

export default News;

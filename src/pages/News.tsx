import React from 'react';
import { Link } from 'react-router';
import { Calculator, Phone } from 'lucide-react';
import LegalizationSelfCheck from '../components/LegalizationSelfCheck';
import StructuredData from '../components/StructuredData';
import { cardLinkClass } from '../components/styles';
import { site } from '../config/site';
import { legalization, legalizationFaq, legalizationSources } from '../data/legalization';
import {
  featuredRegions,
  findRegion,
  legalizationRegions,
  regionPath,
  type LegalizationRegion,
} from '../data/legalizationRegions';
import { findPost, postPath } from '../data/posts';

const pageUrl = `${site.url}/news`;
const organization = { '@type': 'Organization', '@id': site.organizationId, name: site.companyName };

const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Article',
      headline: '불법건축물(위반건축물) 양성화: 대상, 비용, 신고 방법',
      description:
        '2026년 12월 17일 시행된 특정건축물 정리에 관한 특별조치법의 신고 대상, 과태료, 서류와 절차, 자가진단기, 주제별 심화 가이드를 총정리한 허브입니다.',
      url: pageUrl,
      mainEntityOfPage: pageUrl,
      image: `${site.url}${site.ogImagePath}`,
      inLanguage: 'ko',
      datePublished: legalization.publishedAt,
      dateModified: legalization.updatedAt,
      author: organization,
      publisher: organization,
      citation: Object.values(legalizationSources),
    },
    {
      '@type': 'FAQPage',
      mainEntity: legalizationFaq.map(({ question, answer }) => ({
        '@type': 'Question',
        name: question,
        acceptedAnswer: { '@type': 'Answer', text: answer },
      })),
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: '홈', item: `${site.url}/` },
        { '@type': 'ListItem', position: 2, name: '불법건축물(위반건축물) 양성화 안내', item: pageUrl },
      ],
    },
    {
      '@type': 'WebApplication',
      name: '위반건축물 양성화 자가진단기',
      description:
        '특정건축물 정리에 관한 특별조치법(2026.12.17~2028.06.16) 기준으로 건물 유형, 2023년 12월 31일 완공 시점, 면적 상한, 주거용 비율, 근생빌라·방쪼개기 여부, 제외구역을 점검해 신고 대상 여부를 판정합니다.',
      url: `${pageUrl}#self-check`,
      applicationCategory: 'UtilitiesApplication',
      operatingSystem: 'All',
      inLanguage: 'ko',
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'KRW' },
      publisher: organization,
    },
  ],
};

interface HubGroup {
  id: string;
  title: string;
  description: string;
  slugs: string[];
}

const legalizationHubGroups: HubGroup[] = [
  {
    id: 'hub-eligibility',
    title: '1. 대상 판정 · 사례 · 완공 시점 입증',
    description: '우리 집이 특별법 적용 대상인지, 2023년 12월 31일 이전 완공·주거사용을 어떻게 증명하는지 확인합니다.',
    slugs: [
      'legalization-examples',
      'legalization-completion-date-proof',
      'rooftop-balcony-legalization',
      'villa-common-area-legalization-consent',
    ],
  },
  {
    id: 'hub-types-regions',
    title: '2. 근생빌라 · 강남구 · 재개발 구역 심화',
    description: '주차장 의무와 자치구 조례, 강남구 실무 절차, 재개발 입주권·감정평가 쟁점을 정리했습니다.',
    slugs: [
      'shop-villa-legalization-parking',
      'gangnam-violation-building-legalization',
      'redevelopment-violation-legalization-guide',
      'violation-legalization-tax-ordinance',
    ],
  },
  {
    id: 'hub-penalty-cost',
    title: '3. 과태료 · 이행강제금 · 시정명령 대응',
    description: '이행강제금과 양성화 과태료를 직접 계산하고, 적발·계고·감경·분납·2027년 2월 개정 대응법을 확인합니다.',
    slugs: [
      'penalty-or-legalization',
      'legalization-cost',
      'building-penalty-charge',
      'violation-corrective-order-penalty-timeline',
      'building-act-changes-2027',
    ],
  },
  {
    id: 'hub-alternatives',
    title: '4. 매매·전세 계약 · 추인 · 원상복구 대안',
    description: '위반건축물 거래 전 특약과 대출·보증 점검, 특별법 외 일반 추인허가와 원상복구 표기 해제 절차입니다.',
    slugs: [
      'violation-building-buying-lease-checklist',
      'retroactive-building-permit',
      'violation-building-removal-release',
    ],
  },
];

const quickRegionalDirectory: Array<{ metro: string; subtitle: string; slugs: string[] }> = [
  {
    metro: '서울 주요 자치구',
    subtitle: '25개 전 자치구 중 상담·조례 문의 상위권',
    slugs: [
      'gangnam-gu',
      'jongno-gu',
      'seocho-gu',
      'songpa-gu',
      'gangdong-gu',
      'yongsan-gu',
      'mapo-gu',
      'gwanak-gu',
      'gangseo-gu',
      'seongbuk-gu',
    ],
  },
  {
    metro: '경기도 주요 시·군',
    subtitle: '31개 전 시·군 완비 · 특례 조례 공포 지역 포함',
    slugs: [
      'yangpyeong-gun',
      'seongnam-si',
      'bucheon-si',
      'paju-si',
      'icheon-si',
      'pyeongtaek-si',
      'hwaseong-si',
      'goyang-si',
      'suwon-si',
      'yongin-si',
      'gwangmyeong-si',
      'gwacheon-si',
    ],
  },
  {
    metro: '인천광역시 주요 군·구',
    subtitle: '10개 전 군·구 완비 · 시민 맞춤형 상담센터 운영',
    slugs: [
      'michuhol-gu',
      'bupyeong-gu',
      'namdong-gu',
      'seo-gu-incheon',
      'yeonsu-gu',
      'gyeyang-gu',
      'ganghwa-gun',
    ],
  },
  {
    metro: '지방 주요 권역',
    subtitle: '광역시 · 특별자치시 · 거점 시',
    slugs: ['busan', 'daegu', 'daejeon', 'sejong', 'jeju', 'cheonan-si'],
  },
];

const linkClass =
  'font-medium text-ink underline underline-offset-4 hover:text-ink';

const SourceLink: React.FC<React.PropsWithChildren<{ href: string }>> = ({ href, children }) => (
  <a href={href} target="_blank" rel="noopener noreferrer" className={linkClass}>
    {children} (새 창)
  </a>
);

const Section: React.FC<React.PropsWithChildren<{ id: string; title: string }>> = ({ id, title, children }) => (
  <section aria-labelledby={id} className="mt-12">
    <h2 id={id} className="scroll-mt-24 text-2xl font-semibold text-ink">{title}</h2>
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
    <StructuredData data={structuredData} />
    <article className="mx-auto max-w-[52rem] px-5 [overflow-wrap:anywhere] [text-wrap:pretty]">
      <p className="text-sm font-semibold text-ink">양성화 안내 · 종합 허브</p>
      <h1 className="mt-3 text-3xl font-semibold leading-tight text-ink sm:text-4xl">
        불법건축물(위반건축물) 양성화: 대상, 비용, 신고 방법
      </h1>
      <p className="mt-5 text-lg leading-8 text-ink">
        흔히 불법건축물이라고 부르는 건물을 법에서는 위반건축물이라고 합니다. 허가나 신고 없이 짓거나 고친 소규모 주택을 합법으로 정리할 수 있는 「특정건축물 정리에 관한 특별조치법」이{' '}
        <time dateTime="2026-12-17">2026년 12월 17일</time> 시행되었습니다. 2023년 12월 31일 당시 완공된 주거용 건축물이
        대상이며, 신고는 <time dateTime="2028-06-16">2028년 6월 16일</time>까지 할 수 있습니다.
      </p>
      <p className="mt-4 text-sm text-graphite">
        {site.companyName} · 법령 확인 기준일 <time dateTime={legalization.updatedAt}>{legalization.updatedAtLabel}</time>
      </p>

      <aside aria-labelledby="news-tldr-title" className="mt-8 border-l-4 border-ink bg-mist p-5 sm:p-6">
        <h2 id="news-tldr-title" className="text-base font-semibold text-ink">
          핵심 결론 요약
        </h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-[15px] leading-7 text-ink sm:text-base">
          <li>
            <strong>신고 기간·대상:</strong> 2026년 12월 17일~2028년 6월 16일(18개월). 2023년 12월 31일 이전 완공, 연면적 50% 이상 주거용, 무단 증축 포함 다세대 전용 85㎡·다가구 660㎡·단독 165㎡(조례 최대 330㎡) 이하가 대상입니다.
          </li>
          <li>
            <strong>과태료·비용:</strong> 이행강제금 5회분에서 현 소유자가 이미 낸 금액을 뺀 과태료 1회 납부로 반복 부과가 종료됩니다(5회 이상 완납·추가 위반 없음 시 과태료 0원). 건축사 설계·현장조사비와 근생빌라·방쪼개기 주차장·소방 보강비는 별도입니다.
          </li>
          <li>
            <strong>2027년 2월 12일 개정 유의:</strong> 2027년 2월 12일 이후 최초 시정명령 건부터는 위반건축물 연 1회 이상 조사, 이행강제금 반복 부과 의무화 및 연차별 가중이 시행됩니다.
          </li>
          <li>
            <strong>먼저 확인할 도구·사례:</strong> 아래 <a href="#self-check" className={linkClass}>양성화 자가진단기</a>로 대상 여부를 점검해 익명 케이스를 만들거나,{' '}
            <Link to="/cases" className={linkClass}>양성화 사례 케이스(/cases)</Link>에서 유형·지역별 실제 진단 사례와 1~5차 특별법 연혁을,{' '}
            <Link to="/blog/penalty-or-legalization#legalization-penalty-calculator" className={linkClass}>이행강제금·양성화 과태료 계산기</Link>에서 유지 대비 총부담을 비교하십시오.
          </li>
        </ul>
      </aside>

      <LegalizationSelfCheck />

      <aside
        aria-label="이행강제금·양성화 과태료 계산기 바로가기"
        className="mt-8 border border-line bg-white p-5 sm:flex sm:items-center sm:justify-between sm:gap-6 sm:p-6"
      >
        <div className="min-w-0">
          <p className="text-xs font-semibold tracking-wide text-graphite">인터랙티브 계산 도구</p>
          <p className="mt-1 text-base font-semibold leading-6 text-ink">
            내 건물 1회 이행강제금과 특별법 양성화 과태료, 지금 바로 계산해 보세요
          </p>
          <p className="mt-1 text-sm leading-6 text-graphite">
            시가표준액·위반면적·위반유형(증축·근생빌라·방쪼개기)·기납부 횟수·2027년 가중을 넣어 5년 유지 누적액과 비교할 수 있습니다.
          </p>
        </div>
        <div className="mt-4 shrink-0 sm:mt-0">
          <Link
            to="/blog/penalty-or-legalization#legalization-penalty-calculator"
            className="inline-flex min-h-11 items-center justify-center gap-2 bg-ink px-5 py-3 text-sm font-semibold text-white transition hover:bg-graphite"
          >
            <Calculator aria-hidden="true" size={17} />
            과태료 계산기 열기
          </Link>
        </div>
      </aside>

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
          내 건물과 비슷한 경우를 찾으려면 <Link to="/blog/legalization-examples" className={linkClass}>양성화 가능한 건축물 사례 12가지</Link>를,
          항공사진·재산세·공공요금 증빙은 <Link to="/blog/legalization-completion-date-proof" className={linkClass}>2023년 말 이전 완공·주거사용 입증 가이드</Link>를
          보십시오. 빌라 공용부분 동의율은 <Link to="/blog/villa-common-area-legalization-consent" className={linkClass}>빌라 공용부분 동의율과 일조·경계 분쟁</Link>,
          주차장 문제는 <Link to="/blog/shop-villa-legalization-parking" className={linkClass}>근생빌라 양성화</Link>,
          금액 비교는 <Link to="/blog/penalty-or-legalization" className={linkClass}>이행강제금과 양성화 비교</Link>에 예시와 함께 정리했습니다.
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
            건축사의 현장조사와 도면 작성 비용은 별도이며, 건물 상태에 따라 보강 공사비가 들 수 있습니다. 금액과 계산기는{' '}
            <Link to="/blog/legalization-cost" className={linkClass}>양성화 비용</Link>과{' '}
            <Link to="/blog/penalty-or-legalization#legalization-penalty-calculator" className={linkClass}>이행강제금·양성화 과태료 계산기</Link>에 정리했습니다.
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
          <li>대지의 소유권이나 사용권을 증명하는 서류(집합건물 공용부분 변경 시 관리단 결의서)</li>
          <li>2023년 12월 31일 이전 완공을 보여 주는 자료(항공사진, 재산세 고지서, 전기·가스·수도 고지서, 공사 계약서 등)</li>
        </ul>
      </Section>

      <Section id="news-seoul-title" title="강남구와 종로구에서 확인할 점">
        <ul className={listClass}>
          <li>
            강남구는 예상 이행강제금까지 볼 수 있는 자가진단과 건축사 상담을 운영합니다. 문의는 강남구 건축민원지원센터{' '}
            <a href="tel:02-3423-5073" className={linkClass}>02-3423-5073</a>이며, 강남구 관할 요약·자가진단은{' '}
            <Link to="/legalization/gangnam-gu" className={linkClass}>강남구 양성화 지역 허브</Link>에서, 구청 AI 자가진단 이후 세움터 신고·심의 실무는{' '}
            <Link to="/blog/gangnam-violation-building-legalization" className={linkClass}>강남구청 AI 자가진단 다음 단계 실무 절차</Link>에서, 5종 비용 비교는{' '}
            <Link to="/blog/gangnam-violation-cost-comparison" className={linkClass}>강남구 위반건축물 5종 비용 비교</Link>에서 확인하실 수 있습니다.{' '}
            <SourceLink href={legalizationSources.gangnam}>강남구 안내</SourceLink>
          </li>
          <li>
            종로구는 근생빌라와 방쪼개기의 주차장 설치 의무를 면제하는 조례를 2026년 12월 18일 공포했습니다.{' '}
            <Link to="/legalization/jongno-gu" className={linkClass}>종로구 양성화 안내</Link>에서 자가진단 연동 결과를 확인하세요.{' '}
            <SourceLink href={legalizationSources.jongno}>종로구 조례</SourceLink>
          </li>
          <li>
            양성화 후 주택 수(1가구 2주택)·양도세·종부세·취득세 변화와 서울 자치구 조례 확인법은{' '}
            <Link to="/blog/violation-legalization-tax-ordinance" className={linkClass}>양성화 후 세금 변화와 서울시 자치구 조례</Link>에서 확인할 수 있습니다.
          </li>
        </ul>
        <p className="mt-4 text-sm leading-6 text-graphite">
          {legalization.updatedAtLabel}에 확인한 내용입니다. 조례는 바뀔 수 있으므로 신고 전에 관할 구청에 확인해 주십시오.
        </p>
      </Section>

      <Section id="news-regions-title" title={`전국 지역별 불법건축물 양성화 안내 (${legalizationRegions.length}개 지역)`}>
        <p className="mt-4 leading-7 text-ink">
          단독주택 330㎡ 확대 조례, 근생빌라 부설주차장 특례 조례, 개발제한구역·보전산지·정비구역 등 제외구역 쟁점은 관할 시·군·구마다 다릅니다.
          서울 25개 전 자치구, 경기도 31개 전 시·군, 인천 10개 전 군·구 및 지방 주요 거점 {legalizationRegions.length}개 개별 페이지에서 관할 지자체 확인 포인트를 바로 확인하십시오.
        </p>
        <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {featuredRegions.map((region) => (
            <li key={region.slug} className="border border-line bg-white p-4 transition hover:border-ink">
              <Link to={regionPath(region)} className={`block font-semibold leading-6 text-ink ${cardLinkClass}`}>
                {region.name} 불법건축물 양성화
              </Link>
              <p className="mt-1 text-xs text-graphite">
                {region.officeName} · {region.keyDistricts.slice(0, 3).join('·')}
                {region.verifiedOrdinance ? ' · 특례 조례 시행' : ''}
              </p>
            </li>
          ))}
        </ul>

        <div className="mt-7 space-y-5 border-t border-line pt-6">
          <h3 className="text-base font-semibold text-ink">권역별 주요 지역 빠른 바로가기</h3>
          <div className="grid gap-5 sm:grid-cols-2">
            {quickRegionalDirectory.map((group) => {
              const items: LegalizationRegion[] = group.slugs.flatMap((slug) => {
                const found = findRegion(slug);
                return found ? [found] : [];
              });
              return (
                <div key={group.metro} className="border border-line bg-mist/40 p-4">
                  <p className="text-sm font-semibold text-ink">{group.metro}</p>
                  <p className="mt-0.5 text-xs text-graphite">{group.subtitle}</p>
                  <ul className="mt-3 flex flex-wrap gap-1.5">
                    {items.map((region) => (
                      <li key={region.slug}>
                        <Link
                          to={regionPath(region)}
                          className="inline-flex items-center gap-1 border border-line bg-white px-2.5 py-1 text-xs font-medium text-ink transition hover:border-ink hover:bg-mist"
                        >
                          <span>{region.name}</span>
                          {region.verifiedOrdinance && (
                            <span className="bg-ink px-1 py-0.5 text-[10px] font-semibold text-white">조례</span>
                          )}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>

        <div className="mt-5">
          <Link
            to="/legalization"
            className="inline-flex min-h-11 items-center justify-center border border-ink bg-white px-5 py-2.5 text-sm font-semibold text-ink transition hover:bg-mist"
          >
            전국 {legalizationRegions.length}개 지역 전체 목록 보기 →
          </Link>
        </div>
      </Section>

      <Section id="news-hub-title" title="양성화 심화 가이드 주제별 허브">
        <p className="mt-4 leading-7 text-ink">
          위반건축물 유형, 완공 입증, 공용부분 동의율, 시정명령·이행강제금 대응, 강남구·재개발·세금·매매·원상복구까지 실무 쟁점별 가이드를 한곳에 모았습니다.
        </p>
        <div className="mt-6 space-y-8">
          {legalizationHubGroups.map((group) => {
            const items = group.slugs.flatMap((slug) => findPost(slug) ?? []);
            return (
              <div key={group.id} aria-labelledby={group.id}>
                <h3 id={group.id} className="text-lg font-semibold text-ink">
                  {group.title}
                </h3>
                <p className="mt-1 text-sm leading-6 text-graphite">{group.description}</p>
                <ul className="mt-3 grid gap-3 sm:grid-cols-2">
                  {items.map((post) => (
                    <li key={post.slug} className="border border-line bg-white p-4 transition hover:border-ink">
                      <Link to={postPath(post)} className={`block font-semibold leading-6 text-ink ${cardLinkClass}`}>
                        {post.cardTitle ?? post.title}
                      </Link>
                      <p className="mt-1.5 line-clamp-2 text-sm leading-6 text-graphite">
                        {post.description}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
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
          건축물 현황과 지번을 바탕으로 신고 대상인지, 어떤 절차와 서류가 필요한지 검토해 안내해 드립니다. 이 안내와 상담은 법률 자문이나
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

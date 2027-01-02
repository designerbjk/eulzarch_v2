import React, { useEffect } from 'react';
import { Link, useLocation, useParams } from 'react-router';
import { Calculator, ExternalLink, MapPin, Phone } from 'lucide-react';
import ConsultationForm from '../components/ConsultationForm';
import LegalizationSelfCheck from '../components/LegalizationSelfCheck';
import StructuredData from '../components/StructuredData';
import { cardLinkClass, linkClass, primaryButtonClass, secondaryButtonClass } from '../components/styles';
import { site } from '../config/site';
import { legalizationSources } from '../data/legalization';
import {
  buildOrdinanceSearchUrl,
  buildRegionMetaDescription,
  findRegion,
  formatKoreanDate,
  getRegionFaqs,
  getRegionUpdatedAt,
  housingProfileMeta,
  REGION_PUBLISHED_AT,
  regionPath,
  type LegalizationRegion,
} from '../data/legalizationRegions';
import { findPost, postPath } from '../data/posts';
import { projects_data } from '../data/Projects_Data';

const toIntlKoreanPhone = (phone: string) =>
  phone.startsWith('0') ? `+82-${phone.slice(1)}` : phone;

const buildStructuredData = (region: LegalizationRegion) => {
  const url = `${site.url}${regionPath(region)}`;
  const faqs = getRegionFaqs(region);
  const pageDescription = buildRegionMetaDescription(region);
  const regionUpdatedAt = getRegionUpdatedAt(region);
  const regionShareImage = `${site.url}/legalization_img/og/${region.slug}.jpg`;
  const organization = {
    '@type': 'Organization',
    '@id': site.organizationId,
    name: site.companyName,
    url: `${site.url}/`,
  };
  const principal = site.principalArchitect;
  const principalRef = principal
    ? {
        '@type': 'Person',
        '@id': principal.id ?? `${site.url}/company#principal-architect`,
        name: principal.name,
        jobTitle: principal.title,
        worksFor: { '@id': site.organizationId },
      }
    : undefined;
  const areaServed =
    region.parentRegion === '대한민국'
      ? {
          '@type': 'AdministrativeArea',
          name: region.fullName,
          containedInPlace: { '@type': 'Country', name: '대한민국' },
        }
      : {
          '@type': 'AdministrativeArea',
          name: region.fullName,
          containedInPlace: {
            '@type': 'AdministrativeArea',
            name: region.parentRegion,
            containedInPlace: { '@type': 'Country', name: '대한민국' },
          },
        };
  const legislationMentions = [
    {
      '@type': 'Legislation',
      name: '특정건축물 정리에 관한 특별조치법(법률 제21820호)',
      url: legalizationSources.act,
      inLanguage: 'ko',
    },
    {
      '@type': 'Legislation',
      name: '특정건축물 정리에 관한 특별조치법 시행령(대통령령 제36922호)',
      url: legalizationSources.decree,
      inLanguage: 'ko',
    },
    {
      '@type': 'Legislation',
      name: '건축법 제80조(이행강제금)',
      url: legalizationSources.buildingAct,
      inLanguage: 'ko',
    },
    ...(region.verifiedOrdinance
      ? [
          {
            '@type': 'Legislation',
            name: region.verifiedOrdinance.title,
            description: region.verifiedOrdinance.summary,
            url: region.verifiedOrdinance.href,
            inLanguage: 'ko',
          },
        ]
      : []),
  ];

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${url}#webpage`,
        url,
        name: `${region.name} 불법건축물(위반건축물) 양성화 대상·조례·절차 안내 | ${site.companyName}`,
        description: pageDescription,
        inLanguage: 'ko',
        datePublished: REGION_PUBLISHED_AT,
        dateModified: regionUpdatedAt,
        primaryImageOfPage: regionShareImage,
        isPartOf: { '@id': site.websiteId },
        breadcrumb: { '@id': `${url}#breadcrumb` },
        mainEntity: { '@id': `${url}#service` },
        about: { '@id': `${url}#service` },
        mentions: legislationMentions,
        ...(principalRef ? { reviewedBy: principalRef } : {}),
      },
      {
        '@type': 'Service',
        '@id': `${url}#service`,
        name: `${region.name} 불법건축물(위반건축물) 양성화 상담 및 설계·신고`,
        alternateName: [
          `${region.name} 불법건축물 양성화`,
          `${region.name} 위반건축물 양성화`,
          `${region.fullName} 특정건축물 양성화`,
        ],
        serviceType: '위반건축물(불법건축물) 양성화 사전 검토·설계·세움터 신고',
        category: '특정건축물 정리에 관한 특별조치법 양성화·건축 인허가',
        description: region.localSummary,
        url,
        areaServed,
        provider: organization,
        offers: {
          '@type': 'Offer',
          name: `${region.name} 위반건축물 양성화 사전 검토 상담`,
          url: `${url}#region-contact`,
          availability: 'https://schema.org/InStock',
          validThrough: '2028-06-16',
        },
        availableChannel: {
          '@type': 'ServiceChannel',
          serviceUrl: `${url}#region-contact`,
          servicePhone: {
            '@type': 'ContactPoint',
            telephone: toIntlKoreanPhone(site.phone),
            contactType: 'customer service',
            areaServed: 'KR',
            availableLanguage: ['Korean'],
          },
        },
      },
      {
        '@type': 'FAQPage',
        '@id': `${url}#faq`,
        inLanguage: 'ko',
        isPartOf: { '@id': `${url}#webpage` },
        mainEntity: faqs.map(({ question, answer }) => ({
          '@type': 'Question',
          name: question,
          acceptedAnswer: { '@type': 'Answer', text: answer },
        })),
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${url}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: '홈', item: `${site.url}/` },
          { '@type': 'ListItem', position: 2, name: '양성화 종합 허브', item: `${site.url}/news` },
          { '@type': 'ListItem', position: 3, name: '지역별 양성화 안내', item: `${site.url}/legalization` },
          { '@type': 'ListItem', position: 4, name: `${region.name} 불법건축물 양성화`, item: url },
        ],
      },
    ],
  };
};

const Section: React.FC<React.PropsWithChildren<{ id: string; title: string }>> = ({ id, title, children }) => (
  <section aria-labelledby={id} className="mt-12">
    <h2 id={id} className="scroll-mt-24 text-2xl font-semibold text-ink">
      {title}
    </h2>
    {children}
  </section>
);

const LegalizationRegionLanding: React.FC = () => {
  const { regionSlug } = useParams();
  const { hash } = useLocation();
  const region = findRegion(regionSlug);

  useEffect(() => {
    if (!hash) return;
    const target = document.getElementById(hash.slice(1));
    target?.scrollIntoView();
  }, [hash, regionSlug]);

  if (!region) {
    return (
      <div className="shell min-h-[40vh] px-4 py-16 text-center text-ink">
        <h1 className="text-2xl font-semibold">요청하신 지역 안내 페이지를 찾을 수 없습니다</h1>
        <p className="mt-3 text-graphite">
          전국 지역별 불법건축물(위반건축물) 양성화 목록에서 관할 시·군·구를 선택해 주세요.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link to="/legalization" className={primaryButtonClass}>
            지역별 양성화 목록 보기
          </Link>
          <Link to="/news" className={secondaryButtonClass}>
            양성화 종합 허브
          </Link>
        </div>
      </div>
    );
  }

  const profile = housingProfileMeta[region.housingProfile];
  const faqs = getRegionFaqs(region);
  const ordinanceSearchUrl = buildOrdinanceSearchUrl(region.lawSearchQuery);
  const regionUpdatedAt = getRegionUpdatedAt(region);
  const regionUpdatedAtLabel = formatKoreanDate(regionUpdatedAt);

  const postSlugs = region.relatedPostSlugs ?? profile.defaultPosts;
  const relatedPosts = postSlugs.flatMap((slug) => findPost(slug) ?? []);

  const relatedProjects = (region.relatedProjectSlugs ?? []).flatMap((slug) =>
    projects_data.filter((project) => project.slug === slug),
  );

  const nearbyRegions = region.nearbySlugs.flatMap((slug) => {
    const found = findRegion(slug);
    return found ? [found] : [];
  });

  return (
    <div className="py-10 md:py-16">
      <StructuredData data={buildStructuredData(region)} />
      <article className="mx-auto max-w-[52rem] px-5 [overflow-wrap:anywhere] [text-wrap:pretty]">
        <nav aria-label="현재 위치" className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-graphite">
          <Link to="/" className={cardLinkClass}>홈</Link>
          <span aria-hidden="true">/</span>
          <Link to="/news" className={cardLinkClass}>양성화 종합 허브</Link>
          <span aria-hidden="true">/</span>
          <Link to="/legalization" className={cardLinkClass}>지역별 양성화 안내</Link>
          <span aria-hidden="true">/</span>
          <span className="font-semibold text-ink">{region.name} 불법건축물 양성화</span>
        </nav>

        <h1 className="mt-3 text-3xl font-semibold leading-tight text-ink sm:text-4xl">
          {region.name} 불법건축물(위반건축물) 양성화: 대상, 조례, 절차 안내
        </h1>

        <p className="mt-5 text-lg leading-8 text-ink">{region.localSummary}</p>

        <p className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-graphite">
          <span className="inline-flex items-center gap-1 font-medium text-ink">
            <MapPin aria-hidden="true" size={15} />
            관할: {region.officeName} ({region.department})
          </span>
          <span aria-hidden="true">·</span>
          <span>
            법령 확인 기준일 <time dateTime={regionUpdatedAt}>{regionUpdatedAtLabel}</time>
          </span>
        </p>

        {/* 핵심 요약 (TL;DR) */}
        <aside aria-labelledby="region-tldr-title" className="mt-8 border-l-4 border-ink bg-mist p-5 sm:p-6">
          <h2 id="region-tldr-title" className="text-base font-semibold text-ink">
            {region.name} 양성화 핵심 결론 요약
          </h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-[15px] leading-7 text-ink sm:text-base">
            <li>
              <strong>{region.name} 주요 상담 지역 · 유형:</strong> {region.keyDistricts.join(', ')} 일대 ({profile.label}).{' '}
              대표 상담 유형은 {region.commonViolations[0].type} 등입니다.
            </li>
            <li>
              <strong>{region.officeName} 조례 · 제외구역 포인트:</strong>{' '}
              {region.verifiedOrdinance
                ? `${region.verifiedOrdinance.title} — ${region.verifiedOrdinance.summary}`
                : `${region.exclusionFocus[0]}`}
            </li>
            <li>
              <strong>특별법 신고 기간 · 대상 시점:</strong>{' '}
              <time dateTime="2026-12-17">2026년 12월 17일</time> ~ <time dateTime="2028-06-16">2028년 6월 16일</time>(18개월).
              2023년 12월 31일 당시 완공·연면적 50% 이상 주거용, 다세대 85㎡·다가구 660㎡·단독 165㎡(조례 최대 330㎡) 이하가 대상입니다.
            </li>
            <li>
              <strong>전국 공통 기준 · 서류 총정리:</strong> 법령 원문, 과태료 감경·분납, 준비 서류 체크리스트는{' '}
              <Link to="/news" className={linkClass}>불법건축물 양성화 종합 허브(/news)</Link>에서 한눈에 확인하실 수 있습니다.
            </li>
          </ul>
          <div className="mt-5 flex flex-wrap gap-3">
            <a href="#region-contact" className={`${primaryButtonClass} min-h-11 px-5 py-2.5 text-sm`}>
              {region.name} 지번 사전 검토 문의
            </a>
            <a href="#self-check" className={`${secondaryButtonClass} min-h-11 bg-white px-5 py-2.5 text-sm`}>
              자가진단 바로가기
            </a>
            <a href={site.phoneHref} className={`${secondaryButtonClass} min-h-11 gap-1.5 bg-white px-5 py-2.5 text-sm tabular-nums`}>
              <Phone aria-hidden="true" size={16} />
              {site.phone}
            </a>
          </div>
        </aside>

        {/* 섹션 1: 지역 다발 위반 유형 */}
        <Section id="region-violations" title={`1. ${region.name} 주요 위반건축물 유형과 검토 기준`}>
          <p className="mt-4 leading-7 text-ink">
            {region.fullName}({region.keyDistricts.slice(0, 6).join('·')} 등)은 <strong>{profile.label}</strong> 특성이 뚜렷해
            아래 세 가지 유형의 양성화·추인 상담이 가장 많습니다.
          </p>

          <div className="mt-5 space-y-4">
            {region.commonViolations.map((item, index) => (
              <div key={item.type} className="border border-line bg-white p-5">
                <p className="text-xs font-semibold text-graphite">대표 유형 {index + 1}</p>
                <h3 className="mt-1 text-lg font-semibold text-ink">{item.type}</h3>
                <p className="mt-2 text-sm leading-6 text-graphite">{item.scenario}</p>
                <p className="mt-2 border-t border-line pt-2 text-sm leading-6 text-ink">
                  <strong>필수 확인 사항:</strong> {item.keyCheck}
                </p>
              </div>
            ))}
          </div>

          <table className="mt-6 w-full border-collapse text-left text-sm leading-6 text-ink sm:text-base">
            <caption className="visually-hidden">{region.name} 건물 종류별 특별법 적용 면적 상한</caption>
            <thead>
              <tr className="border-b-2 border-graphite text-sm text-graphite">
                <th scope="col" className="py-2 pr-4 font-semibold">건물 유형</th>
                <th scope="col" className="py-2 pr-4 font-semibold">면적 상한 (2023-12-31 기준)</th>
                <th scope="col" className="py-2 font-semibold">비고</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-line align-top">
                <th scope="row" className="py-3 pr-4 font-semibold">다세대주택(빌라)</th>
                <td className="py-3 pr-4">세대당 전용면적 85㎡ 이하</td>
                <td className="py-3">옥상 등 공용부분 증축 시 관리단 결의 필요</td>
              </tr>
              <tr className="border-b border-line align-top">
                <th scope="row" className="py-3 pr-4 font-semibold">다가구주택(원룸·상가주택)</th>
                <td className="py-3 pr-4">건물 전체 연면적 660㎡ 이하</td>
                <td className="py-3">상가 면적 포함·전체 연면적의 50% 이상 주거용</td>
              </tr>
              <tr className="border-b border-line align-top">
                <th scope="row" className="py-3 pr-4 font-semibold">단독주택 · 전원주택</th>
                <td className="py-3 pr-4">연면적 165㎡ 이하 (조례 시 최대 330㎡)</td>
                <td className="py-3">건폐율 여유 시 일반 추인허가와 비용 비교 권장</td>
              </tr>
              <tr className="border-b border-line align-top">
                <th scope="row" className="py-3 pr-4 font-semibold">근생빌라 · 방쪼개기</th>
                <td className="py-3 pr-4">위 유형별 면적 상한 + 2023년 말 이전 주거 증빙</td>
                <td className="py-3">부설주차장 추가 설치(또는 비용·조례 면제)·소방 보강</td>
              </tr>
            </tbody>
          </table>
        </Section>

        {/* 섹션 2: 관할 지자체 조례 & 제외구역 */}
        <Section id="region-ordinance" title={`2. ${region.officeName} 조례 · 제외구역 확인 포인트`}>
          {region.verifiedOrdinance ? (
            <div className="mt-4 border-l-4 border-ink bg-mist p-5">
              <p className="text-xs font-semibold text-graphite">공식 확인된 관할 특례 조례</p>
              <p className="mt-1 font-semibold text-ink">{region.verifiedOrdinance.title}</p>
              <p className="mt-2 text-sm leading-6 text-ink">{region.verifiedOrdinance.summary}</p>
              <p className="mt-3 text-sm">
                <a
                  href={region.verifiedOrdinance.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                >
                  국가법령정보센터 조례 원문 보기 (새 창)
                </a>
              </p>
            </div>
          ) : (
            <p className="mt-4 leading-7 text-ink">
              특별조치법은 ① 단독주택 면적 상한 확대(165㎡ → 최대 330㎡)와 ② 근생빌라·방쪼개기 부설주차장 설치 의무 완화·면제를
              지자체 조례에 위임했습니다. 조례는 지방의회 일정에 따라 수시로 제정·개정되므로, 신고 전{' '}
              <strong>{region.officeName} {region.department}</strong>와 국가법령정보센터에서 최신 공포 현황을 확인하는 것이 안전합니다.
            </p>
          )}

          <ul className="mt-5 list-disc space-y-2.5 pl-5 leading-7 text-ink">
            {region.exclusionFocus.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>

          <div className="mt-6 border border-line bg-white p-5">
            <h3 className="text-base font-semibold text-ink">{region.officeName} 확인 창구 및 공식 조회 링크</h3>
            <dl className="mt-3 grid gap-3 text-sm sm:grid-cols-2">
              <div>
                <dt className="text-graphite">관할 허가권자</dt>
                <dd className="mt-0.5 font-semibold text-ink">{region.officeName} ({region.department})</dd>
              </div>
              {region.officePhone && (
                <div>
                  <dt className="text-graphite">관할 안내 창구</dt>
                  <dd className="mt-0.5 font-semibold tabular-nums text-ink">
                    <a href={`tel:${region.officePhone.replace(/[^0-9]/g, '')}`} className={linkClass}>
                      {region.officePhone}
                    </a>
                  </dd>
                </div>
              )}
              {region.localReference && (
                <>
                  <div className="sm:col-span-2">
                    <dt className="text-graphite">조례 · 부설주차장 확인 참고</dt>
                    <dd className="mt-0.5 leading-6 text-ink">{region.localReference.parkingNote}</dd>
                  </div>
                  <div className="sm:col-span-2">
                    <dt className="text-graphite">지자체 상담 · 확인 안내</dt>
                    <dd className="mt-0.5 leading-6 text-ink">{region.localReference.supportNote}</dd>
                  </div>
                </>
              )}
            </dl>
            <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 border-t border-line pt-4 text-sm font-medium text-ink">
              <a
                href={ordinanceSearchUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-1 ${linkClass}`}
              >
                {region.name} 자치법규 검색(law.go.kr)
                <ExternalLink aria-hidden="true" size={14} />
              </a>
              <a
                href="https://www.eum.go.kr"
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-1 ${linkClass}`}
              >
                토지이음 제외구역 조회
                <ExternalLink aria-hidden="true" size={14} />
              </a>
              <a
                href="https://cloud.eais.go.kr"
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-1 ${linkClass}`}
              >
                세움터 건축물대장·신고
                <ExternalLink aria-hidden="true" size={14} />
              </a>
              {region.officeNoticeUrl && (
                <a
                  href={region.officeNoticeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-1 ${linkClass}`}
                >
                  {region.officeName} 공식 안내
                  <ExternalLink aria-hidden="true" size={14} />
                </a>
              )}
            </div>
          </div>

          {region.slug === 'gangnam-gu' && (
            <div className="mt-6 border border-line bg-mist/70 p-5">
              <h3 className="text-base font-semibold text-ink">강남구 양성화 심화 가이드 역할별 바로가기</h3>
              <p className="mt-1.5 text-sm leading-6 text-graphite">
                이 페이지(강남구 지역 허브)에서 자가진단과 관할 창구를 확인하신 뒤, 필요한 실무 심화 가이드를 이어서 보실 수 있습니다.
              </p>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-6 text-ink">
                <li>
                  <strong>세움터 신고 · 건축위원회 심의 실무 절차:</strong>{' '}
                  <Link to="/blog/gangnam-violation-building-legalization" className={linkClass}>
                    강남구청 AI 자가진단 다음 단계 — 설계도서·세움터 신고·심의 체크리스트
                  </Link>
                </li>
                <li>
                  <strong>이행강제금 vs 양성화 vs 추인 vs 철거 5종 비용 비교:</strong>{' '}
                  <Link to="/blog/gangnam-violation-cost-comparison" className={linkClass}>
                    강남구 위반건축물 5종 비용 비교(원상복구 vs 양성화·추인 실계산)
                  </Link>
                </li>
              </ul>
            </div>
          )}
        </Section>

        {/* 섹션 3: 진행 절차 및 비용 구조 */}
        <Section id="region-process" title={`3. ${region.name} 양성화 진행 절차와 비용 구조`}>
          <ol className="mt-5 list-decimal space-y-2.5 pl-5 leading-7 text-ink">
            <li>
              <strong>건축물대장·토지이용계획 사전 검토:</strong> 지번으로 대장 용도·위반 이력·제외구역과 일반 추인허가 가능성을 먼저 비교합니다.
            </li>
            <li>
              <strong>건축사 현장 실측 및 도서 작성:</strong> 현장을 실측해 구조안전·피난·방화·일조 침해 여부를 점검하고 설계도서와 현장조사서를 작성합니다.
            </li>
            <li>
              <strong>세움터 전자신고 ({region.officeName} 접수):</strong> 특정건축물 신고서, 설계도서, 현장조사서, 대지 권리 및 2023-12-31 이전 완공 증빙을 접수합니다.
            </li>
            <li>
              <strong>건축위원회 심의 (접수 후 30일 이내):</strong> 구조안전·방화·일조·주차장 기준을 심의하고 보완 사항에 대응합니다.
            </li>
            <li>
              <strong>과태료 납부 및 사용승인·대장 정리:</strong> 이행강제금 5회분에서 현 소유자 기납부분을 공제한 과태료를 납부하면 사용승인서가 발급되고 위반건축물 표기가 해제됩니다.
            </li>
          </ol>

          <aside
            aria-label="이행강제금·양성화 과태료 계산기 바로가기"
            className="mt-6 border border-line bg-mist p-5 sm:flex sm:items-center sm:justify-between sm:gap-6 sm:p-6"
          >
            <div className="min-w-0">
              <p className="text-xs font-semibold tracking-wide text-graphite">비용 시뮬레이션</p>
              <p className="mt-1 text-base font-semibold leading-6 text-ink">
                {region.name} 내 건물 이행강제금과 특별법 과태료, 바로 비교해 보세요
              </p>
              <p className="mt-1 text-sm leading-6 text-graphite">
                시가표준액·위반면적·기납부 횟수·2027년 2월 반복·가중 부과를 넣어 5년 유지 대비 양성화 총부담을 계산합니다.
              </p>
            </div>
            <div className="mt-4 shrink-0 sm:mt-0">
              <Link
                to={`/blog/penalty-or-legalization?region=${region.slug}#legalization-penalty-calculator`}
                className={`${primaryButtonClass} min-h-11 px-5 py-2.5 text-sm`}
              >
                <Calculator aria-hidden="true" size={17} />
                {region.name} 프리셋 계산기 열기
              </Link>
            </div>
          </aside>
        </Section>

        {/* 인터랙티브 자가진단기 */}
        <LegalizationSelfCheck key={region.slug} region={region} />

        {/* 섹션 4: 지역 맞춤 FAQ */}
        <Section id="region-faq" title={`${region.name} 불법건축물 양성화 자주 묻는 질문`}>
          <div className="mt-5 divide-y divide-line border-y border-line">
            {faqs.map(({ question, answer }) => (
              <div key={question} className="py-5">
                <h3 className="text-lg font-semibold leading-7 text-ink">{question}</h3>
                <p className="mt-2 leading-7 text-ink">{answer}</p>
              </div>
            ))}
          </div>
        </Section>

        {/* 을지건축 지역·인근 설계 사례 */}
        {relatedProjects.length > 0 && (
          <Section id="region-projects" title={`을지건축 ${region.name} · 인근 설계 실적`}>
            <p className="mt-3 text-sm leading-6 text-graphite">
              {site.companyName}가 {region.name} 및 인접 권역에서 수행한 주요 건축설계 사례입니다.
            </p>
            <ul className="mt-5 grid gap-4 sm:grid-cols-2">
              {relatedProjects.map((project) => (
                <li key={project.id} className="relative overflow-hidden border border-line bg-white">
                  <img
                    src={`/project_img/optimized/${project.id}-640.webp`}
                    alt={project.title}
                    width={640}
                    height={480}
                    loading="lazy"
                    decoding="async"
                    className="aspect-[4/3] w-full object-cover"
                  />
                  <div className="p-4">
                    <h3 className="font-semibold leading-6 text-ink">
                      <Link to={`/project/gallery/${project.slug}`} className={`${cardLinkClass} after:absolute after:inset-0`}>
                        {project.title}
                      </Link>
                    </h3>
                    {project.description && <p className="mt-1 text-sm text-graphite">{project.description}</p>}
                  </div>
                </li>
              ))}
            </ul>
          </Section>
        )}

        {/* 관련 심화 가이드 */}
        {relatedPosts.length > 0 && (
          <Section id="region-guides" title={`${region.name} 소유자가 함께 볼 심화 가이드`}>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {relatedPosts.map((post) => (
                <li key={post.slug} className="border border-line bg-white p-4 transition hover:border-ink">
                  <Link to={postPath(post)} className={`block font-semibold leading-6 text-ink ${cardLinkClass}`}>
                    {post.cardTitle ?? post.title}
                  </Link>
                  <p className="mt-1.5 line-clamp-2 text-sm leading-6 text-graphite">{post.description}</p>
                </li>
              ))}
            </ul>
          </Section>
        )}

        {/* 지역 맞춤 사전 검토 문의 폼 */}
        <Section id="region-contact" title={`${region.name} 불법건축물 양성화 사전 검토 문의`}>
          <p className="mt-4 leading-7 text-ink">
            {region.fullName} 소재 건물의 지번과 위반 현황을 알려주시면 건축물대장과 토지이용계획을 확인해 특별조치법 대상 여부,
            일반 추인 가능성, 예상 절차와 준비 서류를 안내해 드립니다. 상담은 법률 자문이나 승인 보장이 아니며 최종 판단은{' '}
            {region.officeName} 심의 결과에 따릅니다.
          </p>
          <div className="mt-6">
            <ConsultationForm
              key={region.slug}
              defaultCategory="위반건축물"
              contextTitle={`${region.fullName} 불법건축물(위반건축물) 양성화 안내`}
              idPrefix={`region-${region.slug}`}
              addressPlaceholder={region.addressPlaceholder}
              messagePlaceholder={region.messagePlaceholder}
            />
          </div>
        </Section>

        {/* 인근 지역 내부 링크 메쉬 */}
        {nearbyRegions.length > 0 && (
          <Section id="region-nearby" title="인근 지역 불법건축물 양성화 안내">
            <ul className="mt-4 flex flex-wrap gap-2.5">
              {nearbyRegions.map((nearby) => (
                <li key={nearby.slug}>
                  <Link
                    to={regionPath(nearby)}
                    className="inline-flex min-h-10 items-center border border-line bg-white px-4 py-2 text-sm font-medium text-ink transition hover:border-ink hover:bg-mist"
                  >
                    {nearby.name} 불법건축물 양성화
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm text-graphite">
              <Link to="/legalization" className={linkClass}>전국 지역별 양성화 안내 전체 보기</Link>
              <span className="mx-2" aria-hidden="true">·</span>
              <Link to="/news" className={linkClass}>불법건축물 양성화 종합 허브(/news)</Link>
            </p>
          </Section>
        )}

        {/* 근거 법령 */}
        <Section id="region-sources" title="근거 법령 및 공식 출처">
          <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-6 text-ink">
            <li>
              <a href={legalizationSources.act} target="_blank" rel="noopener noreferrer" className={linkClass}>
                특정건축물 정리에 관한 특별조치법(법률 제21820호) (새 창)
              </a>
            </li>
            <li>
              <a href={legalizationSources.decree} target="_blank" rel="noopener noreferrer" className={linkClass}>
                특정건축물 정리에 관한 특별조치법 시행령(대통령령 제36922호) (새 창)
              </a>
            </li>
            <li>
              <a href={legalizationSources.buildingAct} target="_blank" rel="noopener noreferrer" className={linkClass}>
                건축법 제80조(이행강제금) (새 창)
              </a>
            </li>
            <li>
              <a href={ordinanceSearchUrl} target="_blank" rel="noopener noreferrer" className={linkClass}>
                국가법령정보센터 {region.name} 자치법규 검색 (새 창)
              </a>
            </li>
          </ul>
        </Section>

        {/* 작성 · 감수 정보 (E-E-A-T) */}
        <aside
          aria-labelledby="region-editorial-title"
          className="mt-12 border border-line border-t-2 border-t-ink bg-mist/60 p-5 sm:p-6"
        >
          <h2 id="region-editorial-title" className="text-base font-semibold text-ink">
            작성 · 감수 정보
          </h2>
          <dl className="mt-4 grid gap-x-8 gap-y-3 text-sm sm:grid-cols-2">
            <div>
              <dt className="text-graphite">작성 사무소</dt>
              <dd className="mt-0.5 font-semibold text-ink">
                <Link to="/company" className={cardLinkClass}>{site.companyName}</Link>
              </dd>
            </div>
            {site.principalArchitect && (
              <div>
                <dt className="text-graphite">대표 감수</dt>
                <dd className="mt-0.5 font-semibold text-ink">
                  <Link to="/company#leadership" className={cardLinkClass}>
                    {site.principalArchitect.name} · {site.principalArchitect.title}
                  </Link>
                </dd>
              </div>
            )}
            <div>
              <dt className="text-graphite">관할 인허가 대상</dt>
              <dd className="mt-0.5 text-ink">{region.fullName} ({region.officeName})</dd>
            </div>
            <div>
              <dt className="text-graphite">법령 확인 기준일</dt>
              <dd className="mt-0.5 text-ink">
                <time dateTime={regionUpdatedAt}>{regionUpdatedAtLabel}</time>
              </dd>
            </div>
          </dl>
          <p className="mt-4 border-t border-line pt-4 text-xs leading-5 text-graphite">
            국가법령정보센터·세움터·토지이음·지자체 자치법규 등 1차 공식 출처를 기준으로 정리했으며, 개별 필지 승인 여부는{' '}
            {region.officeName} 건축위원회 심의 결과에 따릅니다.
          </p>
        </aside>
      </article>
    </div>
  );
};

export default LegalizationRegionLanding;

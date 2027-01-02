import React, { useMemo, useState } from 'react';
import { Link } from 'react-router';
import { Calculator, MapPin, Phone, Search } from 'lucide-react';
import StructuredData from '../components/StructuredData';
import { cardLinkClass, fieldClass, linkClass, primaryButtonClass, secondaryButtonClass } from '../components/styles';
import { site } from '../config/site';
import {
  featuredRegions,
  formatKoreanDate,
  housingProfileMeta,
  LATEST_REGION_UPDATED_AT,
  legalizationRegions,
  metroGroups,
  REGION_PUBLISHED_AT,
  regionPath,
  type MetroGroup,
} from '../data/legalizationRegions';

const pageUrl = `${site.url}/legalization`;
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

const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'CollectionPage',
      '@id': `${pageUrl}#webpage`,
      url: pageUrl,
      name: `전국 지역별 불법건축물(위반건축물) 양성화 안내 | ${site.companyName}`,
      description: `서울 25개 전 자치구, 경기도 31개 전 시·군, 인천 10개 전 군·구 및 전국 주요 광역시·거점 ${legalizationRegions.length}개 지역별 불법건축물(위반건축물) 양성화 대상·조례·절차 안내 디렉토리입니다.`,
      inLanguage: 'ko',
      datePublished: REGION_PUBLISHED_AT,
      dateModified: LATEST_REGION_UPDATED_AT,
      primaryImageOfPage: `${site.url}${site.ogImagePath}`,
      isPartOf: { '@id': site.websiteId },
      breadcrumb: { '@id': `${pageUrl}#breadcrumb` },
      about: { '@id': site.organizationId },
      ...(principalRef ? { reviewedBy: principalRef } : {}),
      mainEntity: {
        '@type': 'ItemList',
        name: '전국 지역별 불법건축물(위반건축물) 양성화 안내 목록',
        numberOfItems: legalizationRegions.length,
        itemListElement: legalizationRegions.map((region, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          name: `${region.name} 불법건축물(위반건축물) 양성화`,
          url: `${site.url}${regionPath(region)}`,
        })),
      },
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${pageUrl}#breadcrumb`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: '홈', item: `${site.url}/` },
        { '@type': 'ListItem', position: 2, name: '양성화 종합 허브', item: `${site.url}/news` },
        { '@type': 'ListItem', position: 3, name: '지역별 양성화 안내', item: pageUrl },
      ],
    },
  ],
};

const LegalizationRegions: React.FC = () => {
  const [selectedMetro, setSelectedMetro] = useState<'전체' | MetroGroup>('전체');
  const [query, setQuery] = useState('');

  const trimmedQuery = query.trim().toLowerCase();

  const filteredRegions = useMemo(() => {
    return legalizationRegions.filter((region) => {
      if (selectedMetro !== '전체' && region.metro !== selectedMetro) return false;
      if (!trimmedQuery) return true;
      const haystack = [
        region.name,
        region.fullName,
        region.officeName,
        ...region.keyDistricts,
        housingProfileMeta[region.housingProfile].label,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(trimmedQuery);
    });
  }, [selectedMetro, trimmedQuery]);

  const groupedToRender: MetroGroup[] =
    selectedMetro === '전체' ? metroGroups : [selectedMetro];

  return (
    <div className="py-10 md:py-16">
      <StructuredData data={structuredData} />
      <div className="shell">
        <header className="max-w-4xl">
          <nav aria-label="현재 위치" className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-graphite">
            <Link to="/" className={cardLinkClass}>홈</Link>
            <span aria-hidden="true">/</span>
            <Link to="/news" className={cardLinkClass}>양성화 종합 허브</Link>
            <span aria-hidden="true">/</span>
            <span className="font-semibold text-ink">지역별 양성화 안내</span>
          </nav>
          <h1 className="mt-3 text-3xl font-semibold leading-tight text-ink sm:text-4xl">
            전국 지역별 불법건축물(위반건축물) 양성화 안내
          </h1>
          <p className="mt-4 text-lg leading-8 text-ink">
            「특정건축물 정리에 관한 특별조치법」(2026년 12월 17일 시행, 신고 기한 2028년 6월 16일)은 전국 공통 법률이지만,
            단독주택 면적 확대(165㎡→최대 330㎡)·근생빌라 부설주차장 면제 조례와 제외구역(개발제한구역·보전산지·정비구역)은
            관할 시·군·구마다 다릅니다. 서울 25개 전 자치구, 경기도 31개 전 시·군, 인천 10개 전 군·구 및 전국 주요 거점 {legalizationRegions.length}개 지역의 양성화 기준과
            절차를 지역별로 정리했습니다.
          </p>
          <p className="mt-3 text-sm text-graphite">
            {site.companyName} · 법령 확인 기준일 <time dateTime={LATEST_REGION_UPDATED_AT}>{formatKoreanDate(LATEST_REGION_UPDATED_AT)}</time>
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <Link to="/cases#case-check" className={primaryButtonClass}>
              자가진단으로 내 케이스 만들기
            </Link>
            <Link to="/cases" className={secondaryButtonClass}>
              양성화 사례 케이스 보기
            </Link>
            <Link to="/blog/penalty-or-legalization#legalization-penalty-calculator" className={`${secondaryButtonClass} gap-2`}>
              <Calculator aria-hidden="true" size={18} />
              이행강제금·과태료 계산기
            </Link>
            <a href={site.phoneHref} className={`${secondaryButtonClass} gap-2 tabular-nums`}>
              <Phone aria-hidden="true" size={18} />
              전화 문의 {site.phone}
            </a>
          </div>
        </header>

        <section aria-labelledby="featured-regions-title" className="mt-12 border-t-2 border-ink pt-8">
          <h2 id="featured-regions-title" className="text-xl font-semibold text-ink">
            주요 상담 지역 바로가기
          </h2>
          <p className="mt-2 text-sm leading-6 text-graphite">
            상담 문의가 많은 핵심 지역과 주차장 특례 조례 선제 시행 지역을 먼저 모아 두었습니다.
          </p>
          <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {featuredRegions.map((region) => (
              <li
                key={region.slug}
                className="relative flex flex-col justify-between border border-line bg-mist/60 p-4 transition hover:border-ink hover:bg-white"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs font-semibold text-graphite">
                    <span>{region.metro}</span>
                    {region.verifiedOrdinance && (
                      <span className="bg-ink px-1.5 py-0.5 text-[11px] text-white">특례 조례 시행</span>
                    )}
                  </div>
                  <h3 className="mt-2 text-base font-semibold text-ink">
                    <Link to={regionPath(region)} className={`${cardLinkClass} after:absolute after:inset-0`}>
                      {region.name} 불법건축물 양성화
                    </Link>
                  </h3>
                  <p className="mt-1.5 line-clamp-2 text-xs leading-5 text-graphite">
                    {region.keyDistricts.slice(0, 4).join(' · ')}
                  </p>
                </div>
                <p className="mt-3 text-xs font-semibold text-ink">{region.officeName} →</p>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="region-directory-title" className="mt-12 border-t border-line pt-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <h2 id="region-directory-title" className="text-2xl font-semibold text-ink">
                권역별 전체 지역 ({filteredRegions.length}곳)
              </h2>
              <p className="mt-1 text-sm text-graphite">
                시·군·구 이름이나 동·읍·면(예: 양서면, 동탄, 일산, 역삼동)으로 바로 찾을 수 있습니다.
              </p>
            </div>

            <div className="w-full md:w-80">
              <label htmlFor="region-search-input" className="visually-hidden">
                지역명 또는 동·읍·면 검색
              </label>
              <div className="relative">
                <Search
                  aria-hidden="true"
                  size={18}
                  className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-graphite"
                />
                <input
                  id="region-search-input"
                  type="search"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="지역명 또는 동·읍·면 검색 (예: 양평, 동탄, 일산)"
                  className={`${fieldClass} mt-0 pl-10`}
                />
              </div>
            </div>
          </div>

          <div role="tablist" aria-label="권역 필터" className="mt-5 flex flex-wrap gap-2">
            {(['전체', ...metroGroups] as const).map((group) => {
              const count =
                group === '전체'
                  ? legalizationRegions.length
                  : legalizationRegions.filter((region) => region.metro === group).length;
              const active = selectedMetro === group;
              return (
                <button
                  key={group}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedMetro(group)}
                  className={`min-h-10 border px-4 py-2 text-sm font-semibold transition ${
                    active
                      ? 'border-ink bg-ink text-white'
                      : 'border-line bg-white text-ink hover:border-ink'
                  }`}
                >
                  {group} <span className="ml-1 tabular-nums opacity-80">({count})</span>
                </button>
              );
            })}
          </div>

          {filteredRegions.length === 0 ? (
            <div className="mt-8 border border-line bg-mist p-8 text-center">
              <p className="font-semibold text-ink">
                “{query.trim()}”에 해당하는 지역 페이지를 찾지 못했습니다.
              </p>
              <p className="mt-2 text-sm leading-6 text-graphite">
                목록에 없는 시·군·구라도 전국 어디서나 세움터 전자신고 및 사전 검토 상담이 가능합니다.
              </p>
              <div className="mt-4 flex flex-wrap justify-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setQuery('');
                    setSelectedMetro('전체');
                  }}
                  className={secondaryButtonClass}
                >
                  전체 지역 보기
                </button>
                <Link to="/contact" className={primaryButtonClass}>
                  지번으로 사전 검토 문의
                </Link>
              </div>
            </div>
          ) : (
            <div className="mt-8 space-y-12">
              {groupedToRender.map((metro) => {
                const items = filteredRegions.filter((region) => region.metro === metro);
                if (items.length === 0) return null;

                return (
                  <div key={metro}>
                    <h3 className="flex items-baseline justify-between border-b-2 border-ink pb-2 text-xl font-semibold text-ink">
                      <span>{metro}</span>
                      <span className="text-sm font-normal tabular-nums text-graphite">{items.length}개 지역</span>
                    </h3>
                    <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                      {items.map((region) => (
                        <li
                          key={region.slug}
                          className="relative flex flex-col justify-between border border-line bg-white p-5 transition hover:border-ink"
                        >
                          <div>
                            <div className="flex items-center justify-between gap-2 text-xs text-graphite">
                              <span className="inline-flex items-center gap-1 font-medium">
                                <MapPin aria-hidden="true" size={14} />
                                {region.fullName}
                              </span>
                              {region.verifiedOrdinance && (
                                <span className="bg-ink px-1.5 py-0.5 text-[11px] font-semibold text-white">
                                  조례 특례
                                </span>
                              )}
                            </div>
                            <h4 className="mt-2 text-lg font-semibold leading-6 text-ink">
                              <Link to={regionPath(region)} className={`${cardLinkClass} after:absolute after:inset-0`}>
                                {region.name} 불법건축물 양성화
                              </Link>
                            </h4>
                            <p className="mt-1.5 text-xs font-medium text-graphite">
                              {housingProfileMeta[region.housingProfile].label}
                            </p>
                            <p className="mt-2 line-clamp-2 text-sm leading-6 text-graphite">
                              주요 상담 지역: {region.keyDistricts.slice(0, 5).join(', ')}
                            </p>
                          </div>
                          <p className="mt-4 border-t border-line pt-3 text-xs text-graphite">
                            관할: <span className="font-medium text-ink">{region.officeName}</span> ({region.department})
                          </p>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          )}
        </section>

        <aside className="mt-14 border border-ink bg-mist p-6 sm:p-8">
          <h2 className="text-xl font-semibold text-ink">목록에 없는 시·군·구 건물도 상담이 가능합니다</h2>
          <p className="mt-3 max-w-3xl leading-7 text-ink">
            {site.companyName}는 서울 강남구 삼성동에 위치해 있으며, 전국 건축물대장·토지이용계획 사전 검토와
            현장 실측·설계도서 작성·세움터 전자신고를 수행합니다. 지번과 현황을 알려주시면 특별조치법 대상 여부와
            일반 추인허가 유불리를 함께 비교해 드립니다.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link to="/contact" className={primaryButtonClass}>
              사전 검토 문의하기
            </Link>
            <Link to="/news" className={secondaryButtonClass}>
              양성화 종합 허브(/news) 보기
            </Link>
          </div>
          <p className="mt-4 text-xs leading-5 text-graphite">
            자세한 법령 조문과 심화 주제별 가이드는 <Link to="/news" className={linkClass}>불법건축물(위반건축물) 양성화 종합 허브</Link>에서
            확인하실 수 있습니다.
          </p>
        </aside>
      </div>
    </div>
  );
};

export default LegalizationRegions;

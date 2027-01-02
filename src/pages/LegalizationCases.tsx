import React, { useEffect, useMemo, useState, useSyncExternalStore } from 'react';
import { Link, useLocation, useSearchParams } from 'react-router';
import { Calculator, ChevronLeft, ChevronRight, FilePlus2, MapPin, Phone, Search } from 'lucide-react';
import LegalizationSelfCheck from '../components/LegalizationSelfCheck';
import StructuredData from '../components/StructuredData';
import { cardLinkClass, fieldClass, linkClass, primaryButtonClass, secondaryButtonClass } from '../components/styles';
import { site } from '../config/site';
import type { Verdict } from '../data/legalization';
import {
  buildCaseLocationLabel,
  buildCaseTitle,
  buildingTypeLabels,
  casePath,
  CASES_UPDATED_AT,
  formatRelativeKoreanTime,
  isValidViolationType,
  legalizationHistory,
  legalizationHistoryTakeaways,
  sampleCases,
  verdictDisplay,
  violationTypes,
  type LegalizationCase,
  type ViolationTypeId,
} from '../data/legalizationCases';
import { findRegion, regionPath } from '../data/legalizationRegions';
import { fetchAllCases } from '../lib/casesApi';

const PAGE_SIZE = 15;
const pageUrl = `${site.url}/cases`;
const emptySubscribe = () => () => {};
const clientSnapshotNow = typeof window !== 'undefined' ? Date.now() : null;
const getClientNow = () => clientSnapshotNow;
const getServerNow = () => null;

const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'CollectionPage',
      '@id': `${pageUrl}#webpage`,
      url: pageUrl,
      name: `양성화 사례 케이스 — 실시간 자가진단 현황과 특별법 연혁 | ${site.companyName}`,
      description:
        '위반건축물(불법건축물) 양성화 자가진단 케이스와 1981년부터 2026년 5차 특정건축물 특별조치법(법률 제21820호) 연혁을 확인하고 내 건물의 익명 진단 케이스를 바로 만들어 보세요.',
      inLanguage: 'ko',
      dateModified: CASES_UPDATED_AT,
      isPartOf: { '@id': site.websiteId },
      breadcrumb: { '@id': `${pageUrl}#breadcrumb` },
      about: { '@id': site.organizationId },
      mainEntity: {
        '@type': 'ItemList',
        name: '위반건축물 양성화 진단 사례 케이스 목록',
        numberOfItems: sampleCases.length,
        itemListElement: sampleCases.map((item, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          name: `케이스 #${item.id} ${buildCaseTitle(item)}`,
          url: `${site.url}${casePath(item.id)}`,
        })),
      },
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${pageUrl}#breadcrumb`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: '홈', item: `${site.url}/` },
        { '@type': 'ListItem', position: 2, name: '양성화 종합 허브', item: `${site.url}/news` },
        { '@type': 'ListItem', position: 3, name: '양성화 사례 케이스', item: pageUrl },
      ],
    },
  ],
};

const LegalizationCases: React.FC = () => {
  const { hash } = useLocation();
  const [searchParams, setSearchParams] = useSearchParams();
  const [cases, setCases] = useState<LegalizationCase[]>(sampleCases);
  const nowMs = useSyncExternalStore(emptySubscribe, getClientNow, getServerNow);
  const [checkerOverride, setCheckerOverride] = useState<boolean | null>(null);
  const showChecker = checkerOverride ?? hash === '#case-check';
  const [query, setQuery] = useState<string>('');
  const [page, setPage] = useState<number>(1);

  const rawType = searchParams.get('type') ?? 'all';
  const selectedType: 'all' | ViolationTypeId = isValidViolationType(rawType) ? rawType : 'all';
  const selectedRegion = searchParams.get('region') ?? 'all';
  const rawVerdict = searchParams.get('verdict') ?? 'all';
  const selectedVerdict: 'all' | Verdict =
    rawVerdict === 'likely' || rawVerdict === 'check' || rawVerdict === 'hard' ? rawVerdict : 'all';

  useEffect(() => {
    let active = true;
    void fetchAllCases().then((loaded) => {
      if (active) setCases(loaded);
    });
    return () => {
      active = false;
    };
  }, []);

  const updateFilter = (key: 'type' | 'region' | 'verdict', value: string) => {
    const next = new URLSearchParams(searchParams);
    if (value === 'all') next.delete(key);
    else next.set(key, value);
    setSearchParams(next, { replace: true });
    setPage(1);
  };

  const regionChips = useMemo(() => {
    const map = new Map<string, { slug: string; name: string; count: number }>();
    for (const item of cases) {
      const existing = map.get(item.regionSlug);
      if (existing) {
        existing.count += 1;
      } else {
        map.set(item.regionSlug, { slug: item.regionSlug, name: item.regionName, count: 1 });
      }
    }
    return Array.from(map.values()).sort((a, b) => b.count - a.count || a.name.localeCompare(b.name, 'ko'));
  }, [cases]);

  const violationCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const item of cases) {
      counts[item.violationType] = (counts[item.violationType] ?? 0) + 1;
    }
    return counts;
  }, [cases]);

  const trimmedQuery = query.trim().toLowerCase();

  const filteredCases = useMemo(() => {
    return cases.filter((item) => {
      if (selectedType !== 'all' && item.violationType !== selectedType) return false;
      if (selectedRegion !== 'all' && item.regionSlug !== selectedRegion) return false;
      if (selectedVerdict !== 'all' && item.verdict !== selectedVerdict) return false;
      if (!trimmedQuery) return true;
      const haystack = [
        `#${item.id}`,
        buildCaseTitle(item),
        buildCaseLocationLabel(item),
        item.scaleNote ?? '',
        buildingTypeLabels[item.answers.type ?? 'unknown'] ?? '',
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(trimmedQuery);
    });
  }, [cases, selectedType, selectedRegion, selectedVerdict, trimmedQuery]);

  const totalPages = Math.max(1, Math.ceil(filteredCases.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const pagedCases = filteredCases.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

  const userCaseCount = cases.filter((item) => item.source === 'user').length;
  const activeRegionMeta = selectedRegion !== 'all' ? findRegion(selectedRegion) : undefined;

  const openChecker = () => {
    setCheckerOverride(true);
    window.setTimeout(() => {
      document.getElementById('case-check')?.scrollIntoView({ behavior: 'smooth' });
    }, 50);
  };

  return (
    <div className="py-10 md:py-16">
      <StructuredData data={structuredData} />
      <div className="shell">
        {/* 상단 헤더 */}
        <header className="max-w-4xl">
          <nav aria-label="현재 위치" className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-graphite">
            <Link to="/" className={cardLinkClass}>홈</Link>
            <span aria-hidden="true">/</span>
            <Link to="/news" className={cardLinkClass}>양성화 종합 허브</Link>
            <span aria-hidden="true">/</span>
            <span className="font-semibold text-ink">양성화 사례 케이스</span>
          </nav>

          <h1 className="mt-3 text-3xl font-semibold leading-tight text-ink sm:text-4xl">
            양성화 사례 케이스
          </h1>
          <p className="mt-4 text-lg leading-8 text-ink">
            방문자가 직접 자가진단해 생성한 위반건축물(불법건축물) 양성화 케이스와 대표 진단 사례, 그리고 1981년부터
            이어진 5차례 양성화 특별조치법 연혁을 한곳에서 확인할 수 있습니다. 내 건물 조건을 체크하면 지번·연락처 없이
            맞춤 익명 케이스 리포트가 바로 만들어집니다.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <button type="button" onClick={openChecker} className={primaryButtonClass}>
              <FilePlus2 aria-hidden="true" size={18} />
              내 건물 체크하고 케이스 만들기
            </button>
            <Link
              to="/blog/penalty-or-legalization#legalization-penalty-calculator"
              className={`${secondaryButtonClass} gap-2`}
            >
              <Calculator aria-hidden="true" size={18} />
              이행강제금·과태료 계산기
            </Link>
            <Link to="/legalization" className={`${secondaryButtonClass} gap-2`}>
              <MapPin aria-hidden="true" size={18} />
              전국 78개 지역별 안내
            </Link>
          </div>
        </header>

        {/* 자가진단 → 케이스 생성 패널 */}
        <section aria-label="자가진단으로 내 양성화 케이스 만들기" className="mt-10 border border-ink bg-white p-5 sm:p-7">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-graphite">
                실시간 자가진단 · 익명 케이스 자동 생성
              </p>
              <h2 className="mt-1 text-xl font-semibold text-ink">
                우리 건물도 양성화 대상일까? 30초 체크로 내 케이스 만들기
              </h2>
              <p className="mt-1 text-sm leading-6 text-graphite">
                관할 지역(78개 지역 조례 특례 자동 반영), 위반 유형, 6개 법령 요건을 체크하면 판정 결과와 전용 케이스 리포트가 즉시 생성됩니다.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setCheckerOverride(!showChecker)}
              aria-expanded={showChecker}
              aria-controls="case-check-panel"
              className={showChecker ? secondaryButtonClass : primaryButtonClass}
            >
              {showChecker ? '진단 창 접기' : '지금 바로 체크하기'}
            </button>
          </div>

          <div id="case-check-panel" className={showChecker ? 'mt-4 block' : 'hidden'}>
            <LegalizationSelfCheck
              sectionId="case-check"
              heading="내 건물 양성화 자가진단 · 케이스 만들기"
              onCaseCreated={(created) => {
                setCases((current) => [created, ...current.filter((item) => item.id !== created.id)]);
              }}
            />
          </div>
        </section>

        {/* 위반 유형별 사례 필터 */}
        <section aria-labelledby="cases-by-type-title" className="mt-12">
          <h2 id="cases-by-type-title" className="text-xl font-semibold text-ink">
            위반 유형별 사례
          </h2>
          <div className="mt-4 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
            <button
              type="button"
              onClick={() => updateFilter('type', 'all')}
              className={`flex items-center justify-between border px-4 py-3 text-left text-sm font-semibold transition ${
                selectedType === 'all'
                  ? 'border-ink bg-ink text-white'
                  : 'border-line bg-white text-ink hover:border-ink'
              }`}
            >
              <span>전체 위반 유형</span>
              <span className="tabular-nums opacity-80">{cases.length}건</span>
            </button>
            {violationTypes.map((type) => {
              const count = violationCounts[type.id] ?? 0;
              const active = selectedType === type.id;
              return (
                <button
                  key={type.id}
                  type="button"
                  onClick={() => updateFilter('type', type.id)}
                  className={`flex items-center justify-between border px-4 py-3 text-left text-sm font-semibold transition ${
                    active
                      ? 'border-ink bg-ink text-white'
                      : 'border-line bg-white text-ink hover:border-ink'
                  }`}
                >
                  <span className="truncate pr-2">{type.shortLabel}</span>
                  <span className="shrink-0 tabular-nums opacity-80">{count}건</span>
                </button>
              );
            })}
          </div>
        </section>

        {/* 지역별 사례 필터 */}
        <section aria-labelledby="cases-by-region-title" className="mt-10">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 id="cases-by-region-title" className="text-xl font-semibold text-ink">
              지역별 사례
            </h2>
            <Link to="/legalization" className="text-sm text-graphite underline underline-offset-4 hover:text-ink">
              전국 78개 시·군·구 조례·절차 보기 →
            </Link>
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => updateFilter('region', 'all')}
              className={`border px-3 py-1.5 text-xs font-semibold transition ${
                selectedRegion === 'all'
                  ? 'border-ink bg-ink text-white'
                  : 'border-line bg-white text-ink hover:border-ink'
              }`}
            >
              전체 지역
            </button>
            {regionChips.map((chip) => {
              const active = selectedRegion === chip.slug;
              return (
                <button
                  key={chip.slug}
                  type="button"
                  onClick={() => updateFilter('region', chip.slug)}
                  className={`border px-3 py-1.5 text-xs font-semibold transition ${
                    active
                      ? 'border-ink bg-ink text-white'
                      : 'border-line bg-white text-ink hover:border-ink'
                  }`}
                >
                  {chip.name} <span className="tabular-nums opacity-75">({chip.count})</span>
                </button>
              );
            })}
          </div>

          {activeRegionMeta && (
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border border-line bg-mist/60 px-4 py-3 text-sm">
              <span className="text-ink">
                <strong>{activeRegionMeta.fullName}</strong> 관할 조례·제외구역·담당 부서 상세 안내도 함께 확인하실 수 있습니다.
              </span>
              <Link to={regionPath(activeRegionMeta)} className="font-semibold text-ink underline underline-offset-4">
                {activeRegionMeta.name} 양성화 안내 페이지 →
              </Link>
            </div>
          )}
        </section>

        {/* 실시간 진단 케이스 목록 */}
        <section aria-labelledby="live-cases-title" className="mt-12 border-t-2 border-ink pt-8">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <div className="flex items-center gap-2.5">
                <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-600" />
                </span>
                <h2 id="live-cases-title" className="text-2xl font-semibold text-ink">
                  실시간 진단 케이스{' '}
                  <span className="text-base font-normal tabular-nums text-graphite">
                    (전체 {cases.length}건 · 대표 샘플 {sampleCases.length}건
                    {userCaseCount > 0 ? ` · 사용자 접수 ${userCaseCount}건` : ''})
                  </span>
                </h2>
              </div>
              <p className="mt-1 text-sm text-graphite">
                케이스를 누르면 법률 제21820호 요건별 검토 결과, 관할 지자체 조례 반영 여부, 절차·과태료 가이드를 자세히 볼 수 있습니다.
              </p>
            </div>

            <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
              <div className="flex flex-wrap gap-1.5" role="group" aria-label="판정 결과 필터">
                {(
                  [
                    ['all', '전체 판정'],
                    ['likely', '가능성 높음'],
                    ['check', '확인 필요'],
                    ['hard', '신고 어려움'],
                  ] as const
                ).map(([value, label]) => (
                  <button
                    key={value}
                    type="button"
                    onClick={() => updateFilter('verdict', value)}
                    className={`min-h-9 border px-3 py-1 text-xs font-semibold transition ${
                      selectedVerdict === value
                        ? 'border-ink bg-ink text-white'
                        : 'border-line bg-white text-ink hover:border-ink'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>

              <div className="relative w-full sm:w-56">
                <label htmlFor="case-search-input" className="visually-hidden">
                  지역·동·유형 검색
                </label>
                <Search
                  aria-hidden="true"
                  size={16}
                  className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-graphite"
                />
                <input
                  id="case-search-input"
                  type="search"
                  value={query}
                  onChange={(event) => {
                    setQuery(event.target.value);
                    setPage(1);
                  }}
                  placeholder="동·유형·번호 검색"
                  className={`${fieldClass} mt-0 min-h-9 pl-9 text-sm`}
                />
              </div>
            </div>
          </div>

          {pagedCases.length === 0 ? (
            <div className="mt-6 border border-line bg-mist p-8 text-center">
              <p className="font-semibold text-ink">선택한 조건에 맞는 진단 케이스가 아직 없습니다.</p>
              <p className="mt-2 text-sm text-graphite">
                내 건물 조건으로 첫 번째 케이스를 만들어 보시거나 필터를 초기화해 주세요.
              </p>
              <div className="mt-4 flex flex-wrap justify-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setSearchParams({}, { replace: true });
                    setQuery('');
                    setPage(1);
                  }}
                  className={secondaryButtonClass}
                >
                  필터 초기화
                </button>
                <button type="button" onClick={openChecker} className={primaryButtonClass}>
                  첫 번째 케이스 만들기
                </button>
              </div>
            </div>
          ) : (
            <div className="mt-5 divide-y divide-line overflow-hidden border border-line bg-white">
              {pagedCases.map((item) => {
                const verdictInfo = verdictDisplay[item.verdict];
                const buildingLabel = buildingTypeLabels[item.answers.type ?? 'unknown'] ?? '주거용 건축물';
                const dateLabel = nowMs ? formatRelativeKoreanTime(item.createdAt, nowMs) : item.createdAt.slice(0, 10);

                return (
                  <Link
                    key={item.id}
                    to={casePath(item.id)}
                    className="flex flex-wrap items-center gap-x-3 gap-y-1.5 px-4 py-3.5 transition hover:bg-mist/60"
                  >
                    <span className="w-12 shrink-0 text-xs font-semibold tabular-nums text-graphite">
                      #{item.id}
                    </span>
                    <span className="min-w-0 flex-1 text-sm font-semibold text-ink sm:text-[15px]">
                      {buildCaseTitle(item)}
                      <span className="ml-2 hidden text-xs font-normal text-graphite md:inline">
                        · {buildingLabel}
                      </span>
                    </span>
                    {item.source === 'sample' ? (
                      <span className="border border-line bg-mist px-2 py-0.5 text-[11px] font-medium text-graphite">
                        대표 사례
                      </span>
                    ) : (
                      <span className="border border-ink/30 bg-white px-2 py-0.5 text-[11px] font-semibold text-ink">
                        실시간 진단
                      </span>
                    )}
                    <span className={`px-2 py-0.5 text-[11px] font-semibold ${verdictInfo.badgeClass}`}>
                      {verdictInfo.label}
                    </span>
                    <span className="w-20 text-right text-xs tabular-nums text-graphite">
                      {dateLabel}
                    </span>
                  </Link>
                );
              })}
            </div>
          )}

          {totalPages > 1 && (
            <nav aria-label="케이스 페이지 이동" className="mt-5 flex items-center justify-center gap-4 text-sm">
              <button
                type="button"
                disabled={currentPage <= 1}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                className="inline-flex min-h-9 items-center gap-1 border border-line px-3 py-1.5 font-semibold text-ink transition hover:border-ink disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ChevronLeft aria-hidden="true" size={16} />
                이전
              </button>
              <span className="tabular-nums text-graphite">
                <strong className="text-ink">{currentPage}</strong> / {totalPages} 쪽
              </span>
              <button
                type="button"
                disabled={currentPage >= totalPages}
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                className="inline-flex min-h-9 items-center gap-1 border border-line px-3 py-1.5 font-semibold text-ink transition hover:border-ink disabled:cursor-not-allowed disabled:opacity-40"
              >
                다음
                <ChevronRight aria-hidden="true" size={16} />
              </button>
            </nav>
          )}
        </section>

        {/* 양성화 연혁 — 1981년부터 5차례 */}
        <section aria-labelledby="legalization-history-title" className="mt-16 border-t-2 border-ink pt-10">
          <p className="text-sm font-semibold text-graphite">양성화 연혁 · 1981 ~ 2028</p>
          <h2 id="legalization-history-title" className="mt-2 text-2xl font-semibold text-ink sm:text-3xl">
            1981년부터 이어진 5차례 양성화 특별조치법 연혁
          </h2>
          <p className="mt-3 max-w-3xl leading-7 text-ink">
            대한민국에서는 약 10~12년 주기로 소규모 주거용 위반건축물을 합법화하는 한시 특별조치법이 시행되어 왔습니다.
            12년 만에 제정된 5차 특별법(법률 제21820호)은{' '}
            <strong>2026년 12월 17일 시행되어 2028년 6월 16일까지 18개월간</strong> 접수 중입니다.
          </p>

          <ol className="mt-8 space-y-5">
            {legalizationHistory.map((entry, idx) => (
              <li
                key={entry.round}
                className={`border p-5 sm:p-6 ${
                  entry.isCurrent ? 'border-2 border-ink bg-mist/60' : 'border-line bg-white'
                }`}
              >
                <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
                  <span className="bg-ink px-2 py-0.5 tabular-nums text-white">{idx + 1}차</span>
                  <span className="text-ink">{entry.round}</span>
                  <span className="text-graphite">· {entry.period} ({entry.duration})</span>
                </div>
                <h3 className="mt-2 text-lg font-semibold text-ink">{entry.headline}</h3>
                <p className="mt-0.5 text-xs text-graphite">{entry.lawTitle}</p>
                <dl className="mt-4 grid gap-3 text-sm leading-6 sm:grid-cols-3">
                  <div>
                    <dt className="font-semibold text-ink">적용 대상</dt>
                    <dd className="mt-1 text-graphite">{entry.target}</dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-ink">시행 배경</dt>
                    <dd className="mt-1 text-graphite">{entry.background}</dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-ink">주요 성과 · 핵심</dt>
                    <dd className="mt-1 text-graphite">{entry.outcome}</dd>
                  </div>
                </dl>
              </li>
            ))}
          </ol>

          {/* 1~5차 시행 비교표 */}
          <div className="mt-10 overflow-x-auto">
            <h3 className="text-lg font-semibold text-ink">역대 양성화 특별법 비교</h3>
            <table className="mt-3 w-full min-w-[34rem] border-collapse text-left text-sm leading-6 text-ink">
              <thead>
                <tr className="border-b-2 border-graphite text-graphite">
                  <th scope="col" className="py-2.5 pr-4 font-semibold">구분</th>
                  <th scope="col" className="py-2.5 pr-4 font-semibold">시행 기간</th>
                  <th scope="col" className="py-2.5 pr-4 font-semibold">완공 기준일</th>
                  <th scope="col" className="py-2.5 font-semibold">한시 기간</th>
                </tr>
              </thead>
              <tbody>
                {legalizationHistory.map((entry) => (
                  <tr
                    key={entry.round}
                    className={`border-b border-line ${entry.isCurrent ? 'bg-mist/70 font-semibold' : ''}`}
                  >
                    <th scope="row" className="py-3 pr-4 text-ink">{entry.round}</th>
                    <td className="py-3 pr-4 tabular-nums">{entry.period}</td>
                    <td className="py-3 pr-4 tabular-nums">{entry.cutoffDate}</td>
                    <td className="py-3">{entry.duration}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* 핵심 포인트 4가지 */}
          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {legalizationHistoryTakeaways.map((point) => (
              <div key={point.title} className="border border-line bg-white p-5">
                <h3 className="text-base font-semibold text-ink">{point.title}</h3>
                <p className="mt-2 text-sm leading-6 text-graphite">{point.body}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 하단 상담 CTA */}
        <aside className="mt-14 border border-ink bg-ink p-6 text-white sm:p-8">
          <h2 className="text-xl font-semibold sm:text-2xl">
            내 건물도 양성화할 수 있는지 바로 확인해 보세요
          </h2>
          <p className="mt-3 max-w-3xl text-sm leading-7 text-white/80 sm:text-base">
            자가진단 케이스 생성과 건축사 사전 검토 단계는 관할 지자체에 노출되지 않습니다. 건축물대장과 현황을 기준으로
            특별법 신고, 일반 추인허가, 일부 원상복구 중 총부담이 가장 적은 전략을 검토해 안내해 드립니다.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={openChecker}
              className="inline-flex min-h-11 items-center justify-center gap-2 bg-white px-5 py-3 text-sm font-semibold text-ink transition hover:bg-mist"
            >
              <FilePlus2 aria-hidden="true" size={17} />
              30초 자가진단 · 케이스 만들기
            </button>
            <a
              href={site.phoneHref}
              className="inline-flex min-h-11 items-center justify-center gap-2 border border-white/50 px-5 py-3 text-sm font-semibold tabular-nums text-white transition hover:border-white"
            >
              <Phone aria-hidden="true" size={17} />
              전화 상담 {site.phone}
            </a>
            <Link
              to="/news"
              className="inline-flex min-h-11 items-center justify-center border border-white/50 px-5 py-3 text-sm font-semibold text-white transition hover:border-white"
            >
              양성화 종합 허브(/news)
            </Link>
          </div>
          <p className="mt-4 text-xs leading-5 text-white/70">
            자세한 법령 원문과 체크리스트는{' '}
            <Link to="/news" className={`${linkClass} text-white`}>양성화 안내 허브</Link>에서 확인하실 수 있습니다.
          </p>
        </aside>
      </div>
    </div>
  );
};

export default LegalizationCases;

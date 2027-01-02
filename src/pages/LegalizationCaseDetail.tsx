import React, { useEffect, useMemo, useState, useSyncExternalStore } from 'react';
import { Link, useParams, useSearchParams } from 'react-router';
import {
  AlertTriangle,
  ArrowRight,
  Calculator,
  CheckCircle2,
  FilePlus2,
  MapPin,
  Phone,
  XCircle,
} from 'lucide-react';
import StructuredData from '../components/StructuredData';
import { cardLinkClass, linkClass, primaryButtonClass, secondaryButtonClass } from '../components/styles';
import { site } from '../config/site';
import {
  buildCaseReport,
  buildCaseTitle,
  buildingTypeLabels,
  casePath,
  findSampleCase,
  formatRelativeKoreanTime,
  sampleCases,
  verdictDisplay,
  type LegalizationCase,
  type RequirementStatus,
} from '../data/legalizationCases';
import { findRegion, regionPath } from '../data/legalizationRegions';
import { fetchAllCases, fetchCaseById } from '../lib/casesApi';
import { applyRouteMeta, titleSuffix } from '../seo/clientRouteMeta';

const statusBadge: Record<
  RequirementStatus,
  { label: string; className: string; icon: React.ReactNode }
> = {
  pass: {
    label: '충족',
    className: 'bg-emerald-50 text-emerald-800 border border-emerald-700/30',
    icon: <CheckCircle2 aria-hidden="true" size={14} />,
  },
  check: {
    label: '확인 필요',
    className: 'bg-amber-50 text-amber-800 border border-amber-700/30',
    icon: <AlertTriangle aria-hidden="true" size={14} />,
  },
  fail: {
    label: '미충족',
    className: 'bg-red-50 text-red-800 border border-red-700/30',
    icon: <XCircle aria-hidden="true" size={14} />,
  },
};

const emptySubscribe = () => () => {};
const clientSnapshotNow = typeof window !== 'undefined' ? Date.now() : null;
const getClientNow = () => clientSnapshotNow;
const getServerNow = () => null;

const LegalizationCaseDetail: React.FC = () => {
  const { caseId } = useParams<{ caseId: string }>();
  const [searchParams] = useSearchParams();
  const numericId = caseId && /^\d+$/.test(caseId) ? Number(caseId) : NaN;
  const justCreated = searchParams.get('created') === '1';

  const initialSample = Number.isFinite(numericId) ? findSampleCase(numericId) : undefined;
  const [fetchedCase, setFetchedCase] = useState<{
    id: number;
    item: LegalizationCase | undefined;
  } | null>(null);
  const [allCases, setAllCases] = useState<LegalizationCase[]>(sampleCases);
  const nowMs = useSyncExternalStore(emptySubscribe, getClientNow, getServerNow);

  const caseItem = initialSample ?? (fetchedCase?.id === numericId ? fetchedCase.item : undefined);
  const loading = !initialSample && Number.isFinite(numericId) && fetchedCase?.id !== numericId;

  useEffect(() => {
    let active = true;

    if (Number.isFinite(numericId) && !initialSample) {
      void fetchCaseById(numericId).then((loaded) => {
        if (!active) return;
        setFetchedCase({ id: numericId, item: loaded });
      });
    }

    void fetchAllCases().then((loaded) => {
      if (active) setAllCases(loaded);
    });

    return () => {
      active = false;
    };
  }, [numericId, initialSample]);

  const regionData = useMemo(
    () => (caseItem ? findRegion(caseItem.regionSlug) : undefined),
    [caseItem],
  );

  const report = useMemo(() => {
    if (!caseItem) return undefined;
    return buildCaseReport(
      caseItem,
      regionData
        ? {
            slug: regionData.slug,
            name: regionData.name,
            officeName: regionData.officeName,
            department: regionData.department,
            officePhone: regionData.officePhone,
            verifiedOrdinance: regionData.verifiedOrdinance,
          }
        : undefined,
    );
  }, [caseItem, regionData]);

  // 동적 사용자 생성 케이스(#101+)의 <title>·meta 동기화
  useEffect(() => {
    if (!caseItem || !report) return;
    const canonicalUrl = `${site.url}${casePath(caseItem.id)}`;
    applyRouteMeta({
      title: `케이스 #${caseItem.id} ${report.title}${titleSuffix}`,
      description: `${report.locationLabel} ${report.buildingTypeLabel} ${report.violation.label} 양성화 자가진단 결과(${report.verdictInfo.label}). 특정건축물 특별조치법(법률 제21820호) 기준 요건 검토와 절차·과태료 안내.`,
      canonicalUrl,
    });
  }, [caseItem, report]);

  const relatedCases = useMemo(() => {
    if (!caseItem) return [];
    const others = allCases.filter((item) => item.id !== caseItem.id);
    const sameViolation = others.filter((item) => item.violationType === caseItem.violationType);
    const sameRegion = others.filter(
      (item) => item.regionSlug === caseItem.regionSlug && item.violationType !== caseItem.violationType,
    );
    const rest = others.filter(
      (item) => item.violationType !== caseItem.violationType && item.regionSlug !== caseItem.regionSlug,
    );
    return [...sameViolation, ...sameRegion, ...rest].slice(0, 6);
  }, [allCases, caseItem]);

  if (loading) {
    return (
      <div className="shell min-h-[50vh] py-16 text-center text-graphite" role="status" aria-live="polite">
        진단 케이스를 불러오는 중입니다…
      </div>
    );
  }

  if (!caseItem || !report) {
    return (
      <div className="shell py-16 text-center">
        <h1 className="text-2xl font-semibold text-ink">진단 케이스를 찾을 수 없습니다</h1>
        <p className="mt-3 text-sm leading-6 text-graphite">
          요청하신 케이스 번호가 존재하지 않거나 삭제되었습니다. 전체 케이스 목록에서 다른 사례를 확인하거나 내 건물을 직접 진단해 보세요.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link to="/cases" className={primaryButtonClass}>
            양성화 사례 케이스 목록 보기
          </Link>
          <Link to="/cases#case-check" className={secondaryButtonClass}>
            내 건물 자가진단 하기
          </Link>
        </div>
      </div>
    );
  }

  const pageUrl = `${site.url}${casePath(caseItem.id)}`;
  const dateLabel = nowMs ? formatRelativeKoreanTime(caseItem.createdAt, nowMs) : caseItem.createdAt.slice(0, 10);

  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        headline: `케이스 #${caseItem.id} ${report.title}`,
        description: report.situationNarrative,
        url: pageUrl,
        mainEntityOfPage: pageUrl,
        inLanguage: 'ko',
        datePublished: caseItem.createdAt.slice(0, 10),
        dateModified: caseItem.createdAt.slice(0, 10),
        author: { '@type': 'Organization', '@id': site.organizationId, name: site.companyName },
        publisher: { '@type': 'Organization', '@id': site.organizationId, name: site.companyName },
      },
      {
        '@type': 'FAQPage',
        mainEntity: report.violation.faq.map(({ question, answer }) => ({
          '@type': 'Question',
          name: question,
          acceptedAnswer: { '@type': 'Answer', text: answer },
        })),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: '홈', item: `${site.url}/` },
          { '@type': 'ListItem', position: 2, name: '양성화 사례 케이스', item: `${site.url}/cases` },
          { '@type': 'ListItem', position: 3, name: `케이스 #${caseItem.id}`, item: pageUrl },
        ],
      },
    ],
  };

  return (
    <div className="py-10 md:py-16">
      <StructuredData data={structuredData} />
      <article className="mx-auto max-w-[54rem] px-5 [overflow-wrap:anywhere] [text-wrap:pretty]">
        {/* 현재 위치 */}
        <nav aria-label="현재 위치" className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-graphite">
          <Link to="/" className={cardLinkClass}>홈</Link>
          <span aria-hidden="true">/</span>
          <Link to="/cases" className={cardLinkClass}>양성화 사례 케이스</Link>
          <span aria-hidden="true">/</span>
          <span className="font-semibold text-ink">케이스 #{caseItem.id}</span>
        </nav>

        {/* 방금 생성 완료 배너 */}
        {justCreated && (
          <div
            role="status"
            className="mt-5 flex flex-wrap items-center justify-between gap-3 border border-emerald-700 bg-emerald-50 px-4 py-3 text-sm text-emerald-900"
          >
            <span className="inline-flex items-center gap-2 font-semibold">
              <CheckCircle2 aria-hidden="true" size={18} />
              케이스 #{caseItem.id}이 생성되어 사례 목록에 등록되었습니다.
            </span>
            <Link to="/cases" className="font-semibold underline underline-offset-4">
              전체 케이스 목록 보기 →
            </Link>
          </div>
        )}

        {/* 케이스 헤더 */}
        <header className="mt-5 border-b-2 border-ink pb-6">
          <div className="flex flex-wrap items-center gap-2">
            <span className="bg-ink px-2.5 py-1 text-xs font-semibold tabular-nums text-white">
              케이스 #{caseItem.id}
            </span>
            <span className={`px-2.5 py-1 text-xs font-semibold ${report.verdictInfo.badgeClass}`}>
              {report.verdictInfo.label}
            </span>
            <span className="border border-line bg-mist px-2.5 py-1 text-xs font-medium text-graphite">
              {caseItem.source === 'sample' ? '대표 진단 사례' : '실시간 자가진단'}
            </span>
          </div>

          <h1 className="mt-3 text-2xl font-semibold leading-tight text-ink sm:text-3xl">
            {report.title}
          </h1>
          <p className="mt-2 text-sm text-graphite">
            {report.locationLabel} · {report.violation.label} · 접수 {dateLabel}
          </p>
        </header>

        {/* 1. 이 건물의 상황 */}
        <section aria-labelledby="case-situation-title" className="mt-8">
          <h2 id="case-situation-title" className="text-xl font-semibold text-ink">
            이 건물의 상황
          </h2>

          <dl className="mt-4 grid border-t border-line sm:grid-cols-2">
            {report.situationFacts.map((fact) => (
              <div key={fact.label} className="border-b border-line py-3 pr-4">
                <dt className="text-xs font-semibold text-graphite">{fact.label}</dt>
                <dd className="mt-1 text-sm font-medium leading-6 text-ink">{fact.value}</dd>
              </div>
            ))}
          </dl>

          <p className="mt-5 leading-7 text-ink">{report.situationNarrative}</p>
        </section>

        {/* 2. 특별법(법률 제21820호) 요건 검토 결과 */}
        <section aria-labelledby="case-diagnosis-title" className="mt-12 border-t border-line pt-8">
          <h2 id="case-diagnosis-title" className="text-xl font-semibold text-ink">
            양성화 진단 — 특별법(법률 제21820호) 요건 검토 결과
          </h2>

          <div className={`mt-4 border p-4 sm:p-5 ${report.verdictInfo.panelClass}`}>
            <p className="text-xs font-semibold text-ink">종합 사전 판정</p>
            <p className="mt-1 text-xl font-semibold text-ink">{report.verdictInfo.label}</p>
            <p className="mt-2 text-sm leading-6 text-ink sm:text-base">{report.diagnosticCommentary}</p>
          </div>

          <div className="mt-5 divide-y divide-line border border-line bg-white">
            {report.requirementRows.map((row) => {
              const badge = statusBadge[row.status];
              return (
                <div
                  key={row.label}
                  className="flex flex-col gap-2 px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-ink">
                      {row.label}{' '}
                      <span className="font-normal text-xs text-graphite">({row.basis})</span>
                    </p>
                    <p className="mt-0.5 text-sm text-graphite">{row.detail}</p>
                  </div>
                  <span
                    className={`inline-flex w-fit shrink-0 items-center gap-1 px-2.5 py-1 text-xs font-semibold ${badge.className}`}
                  >
                    {badge.icon}
                    {badge.label}
                  </span>
                </div>
              );
            })}
          </div>

          {report.findings.length > 0 && (
            <div className="mt-5 border border-line bg-mist/60 p-4 sm:p-5">
              <h3 className="text-sm font-semibold text-ink">항목별 핵심 확인 사항</h3>
              <ul className="mt-3 list-disc space-y-2.5 pl-5 text-sm leading-6 text-ink">
                {report.findings.map((finding) => (
                  <li key={`${finding.text}${finding.basis}`}>
                    {finding.text}
                    <span className="block text-xs text-graphite">근거: {finding.basis}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {regionData && (
            <div className="mt-5 border border-ink/30 bg-white p-4 sm:p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink">
                  <MapPin aria-hidden="true" size={16} />
                  관할 지자체 안내: {regionData.officeName} ({regionData.department}
                  {regionData.officePhone ? `, ${regionData.officePhone}` : ''})
                </p>
                <Link
                  to={regionPath(regionData)}
                  className="text-xs font-semibold text-ink underline underline-offset-4"
                >
                  {regionData.name} 양성화 상세 가이드 →
                </Link>
              </div>
              {regionData.verifiedOrdinance ? (
                <p className="mt-2 text-sm leading-6 text-graphite">
                  <strong className="text-ink">{regionData.verifiedOrdinance.title}</strong>:{' '}
                  {regionData.verifiedOrdinance.summary}
                </p>
              ) : (
                <p className="mt-2 text-sm leading-6 text-graphite">
                  {regionData.localSummary}
                </p>
              )}
            </div>
          )}
        </section>

        {/* 3. 위반 유형별 적용 요건 · 절차 · 비용 구성 */}
        <section aria-labelledby="case-type-guide-title" className="mt-12 border-t border-line pt-8">
          <h2 id="case-type-guide-title" className="text-xl font-semibold text-ink">
            {report.violation.label} — 적용 요건 · 절차 · 비용 구성
          </h2>
          <p className="mt-3 leading-7 text-ink">{report.violation.summary}</p>

          <h3 className="mt-6 text-base font-semibold text-ink">특별법(법률 제21820호) 핵심 체크포인트</h3>
          <ul className="mt-3 space-y-2.5 text-sm leading-6 text-ink">
            {report.violation.requirements.map((req) => (
              <li key={req} className="flex items-start gap-2.5">
                <CheckCircle2 aria-hidden="true" size={16} className="mt-1 shrink-0 text-ink" />
                <span>{req}</span>
              </li>
            ))}
          </ul>

          <h3 className="mt-8 text-base font-semibold text-ink">양성화 5단계 절차</h3>
          <ol className="mt-3 space-y-3">
            {report.procedureSteps.map((step) => (
              <li key={step.step} className="border border-line bg-white p-4">
                <p className="text-sm font-semibold text-ink">
                  <span className="mr-2 inline-block bg-ink px-1.5 py-0.5 text-xs text-white">
                    {step.step}
                  </span>
                  {step.title}
                </p>
                <p className="mt-1.5 text-sm leading-6 text-graphite">{step.detail}</p>
              </li>
            ))}
          </ol>

          <h3 className="mt-8 text-base font-semibold text-ink">과태료 · 진행 비용 구성</h3>
          <div className="mt-3 space-y-3 border border-line bg-mist/50 p-4 sm:p-5 text-sm leading-6 text-ink">
            <p>
              <strong>과태료 판정 요약:</strong> {report.penaltyGuidance}
            </p>
            <p>
              <strong>설계·현장조사 및 보강 비용:</strong> 건축사의 현장 실측·설계도서(배치·평면·입면·단면도)·현장조사서
              작성 비용과 구조·방화·소방·주차장 보강 비용이 건물 규모와 위반 내용에 따라 별도로 발생합니다.
            </p>
            <div className="pt-1">
              <Link
                to="/blog/penalty-or-legalization#legalization-penalty-calculator"
                className="inline-flex items-center gap-1.5 font-semibold text-ink underline underline-offset-4"
              >
                <Calculator aria-hidden="true" size={15} />
                이행강제금·양성화 과태료 계산기로 예상 금액 계산하기 →
              </Link>
            </div>
          </div>

          {/* 자주 묻는 질문 */}
          <h3 className="mt-8 text-base font-semibold text-ink">자주 묻는 질문</h3>
          <div className="mt-3 divide-y divide-line border-y border-line">
            {report.violation.faq.map(({ question, answer }) => (
              <div key={question} className="py-4">
                <h4 className="text-base font-semibold text-ink">{question}</h4>
                <p className="mt-1.5 text-sm leading-6 text-graphite">{answer}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 4. 비슷한 사례 */}
        {relatedCases.length > 0 && (
          <section aria-labelledby="similar-cases-title" className="mt-12 border-t border-line pt-8">
            <h2 id="similar-cases-title" className="text-xl font-semibold text-ink">
              비슷한 양성화 진단 사례
            </h2>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {relatedCases.map((other) => {
                const otherVerdict = verdictDisplay[other.verdict];
                const otherBuilding = buildingTypeLabels[other.answers.type ?? 'unknown'] ?? '주거용';
                return (
                  <li key={other.id} className="border border-line bg-white p-4 transition hover:border-ink">
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span className="font-semibold tabular-nums text-graphite">케이스 #{other.id}</span>
                      <span className="text-graphite">· {otherBuilding}</span>
                      <span className={`px-1.5 py-0.5 text-[11px] font-semibold ${otherVerdict.badgeClass}`}>
                        {otherVerdict.shortLabel}
                      </span>
                    </div>
                    <Link
                      to={casePath(other.id)}
                      className={`mt-2 block text-sm font-semibold leading-6 text-ink ${cardLinkClass}`}
                    >
                      {buildCaseTitle(other)}
                    </Link>
                  </li>
                );
              })}
            </ul>

            <div className="mt-5 flex flex-wrap gap-3 text-sm">
              <Link
                to={`/cases?type=${caseItem.violationType}`}
                className="inline-flex items-center gap-1.5 border border-line bg-white px-4 py-2 font-semibold text-ink transition hover:border-ink"
              >
                {report.violation.shortLabel} 사례 모아보기
                <ArrowRight aria-hidden="true" size={15} />
              </Link>
              <Link
                to={`/cases?region=${caseItem.regionSlug}`}
                className="inline-flex items-center gap-1.5 border border-line bg-white px-4 py-2 font-semibold text-ink transition hover:border-ink"
              >
                {caseItem.regionName} 사례 모아보기
                <ArrowRight aria-hidden="true" size={15} />
              </Link>
            </div>
          </section>
        )}

        {/* 5. CTA 및 면책 문구 */}
        <aside className="mt-12 border border-ink bg-mist p-6 sm:p-7">
          <h2 className="text-xl font-semibold text-ink">내 건물도 비슷한 상황이라면?</h2>
          <p className="mt-2 text-sm leading-6 text-ink sm:text-base">
            30초 자가진단으로 내 건물 조건에 맞는 익명 진단 케이스를 바로 만들어 보시거나, 건축물대장·지번 기준
            건축사 사전 검토를 받아 보세요. 사전 검토 단계는 관할 관청에 노출되지 않습니다.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link to="/cases#case-check" className={primaryButtonClass}>
              <FilePlus2 aria-hidden="true" size={18} />
              내 건물 자가진단 · 케이스 만들기
            </Link>
            <a href={site.phoneHref} className={`${secondaryButtonClass} gap-2 tabular-nums`}>
              <Phone aria-hidden="true" size={18} />
              전화 상담 {site.phone}
            </a>
            <Link to="/contact" className={secondaryButtonClass}>
              지번·대장 사전 검토 문의
            </Link>
          </div>
          <p className="mt-5 text-xs leading-5 text-graphite">
            ※ 본 케이스의 진단 내용은 자가진단 입력 항목과 공개 법령·조례 기준의 사전 검토 결과이며, 법률 자문이나
            승인 보장이 아닙니다. 최종 사용승인 여부는 건축물대장·현장 실측 및 관할 지자체 건축위원회 심의로 확정됩니다.{' '}
            <Link to="/news" className={linkClass}>양성화 종합 허브 보기</Link>
          </p>
        </aside>
      </article>
    </div>
  );
};

export default LegalizationCaseDetail;

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { ArrowRight, CheckCircle2, FilePlus2, Phone } from 'lucide-react';
import { site } from '../config/site';
import {
  evaluateAnswers,
  getAreaQuestion,
  getCheckQuestions,
  type Answers,
  type CheckQuestion,
  type RegionCheckContext,
  type Verdict,
} from '../data/legalization';
import {
  casePath,
  penaltyHistoryLabels,
  violationTypes,
  type LegalizationCase,
  type PenaltyHistoryId,
  type ViolationTypeId,
} from '../data/legalizationCases';
import {
  findRegion,
  getRegionsByMetro,
  metroGroups,
  type LegalizationRegion,
} from '../data/legalizationRegions';
import { createCase } from '../lib/casesApi';
import { fieldClass } from './styles';

const DEFAULT_SECTION_ID = 'self-check';

const verdictContent: Record<Verdict, { title: string; summary: string; className: string }> = {
  likely: {
    title: '양성화 가능성 높음',
    summary: '답하신 내용은 신고 대상 조건에 맞습니다. 승인 여부는 구조안전, 방화, 일조 등을 심의해 결정됩니다.',
    className: 'border-emerald-700 bg-emerald-50',
  },
  check: {
    title: '추가 확인 필요',
    summary: '신고할 수 있는지 판단하려면 아래 내용을 먼저 확인해야 합니다.',
    className: 'border-amber-600 bg-amber-50',
  },
  hard: {
    title: '신고가 어려움',
    summary: '답하신 내용으로는 이 법의 신고 대상이 아닐 가능성이 높습니다.',
    className: 'border-red-700 bg-red-50',
  },
};

const toRegionDisplayName = (region: LegalizationRegion): string => {
  if (region.metro === '서울') return `서울 ${region.name}`;
  if (region.metro === '경기') return `경기 ${region.name}`;
  if (region.metro === '인천') return `인천 ${region.name}`;
  return region.name;
};

const toRegionCheckContext = (region: LegalizationRegion): RegionCheckContext => ({
  slug: region.slug,
  name: region.name,
  officeName: region.officeName,
  department: region.department,
  officePhone: region.officePhone,
  verifiedOrdinance: region.verifiedOrdinance,
});

interface QuestionFieldProps {
  sectionId: string;
  number: number;
  question: CheckQuestion;
  value: string | undefined;
  onSelect: (value: string) => void;
}

const QuestionField: React.FC<QuestionFieldProps> = ({
  sectionId,
  number,
  question,
  value,
  onSelect,
}) => {
  const helpId = `${sectionId}-${question.id}-help`;

  return (
    <fieldset aria-describedby={helpId} className="border-t border-line pt-6">
      <legend className="float-left mb-1 w-full text-lg font-semibold leading-7 text-ink">
        {number}. {question.title}
      </legend>
      <p id={helpId} className="clear-both text-sm leading-6 text-graphite">{question.help}</p>
      <div className="mt-3 flex flex-col gap-2 sm:flex-row sm:flex-wrap">
        {question.options.map((option) => (
          <label
            key={option.value}
            className="flex min-h-11 cursor-pointer items-center gap-3 border border-line bg-white px-4 py-2 leading-6 text-ink transition hover:border-ink has-[:checked]:border-ink has-[:checked]:bg-mist has-[:checked]:font-semibold has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2"
          >
            <input
              type="radio"
              name={`${sectionId}-${question.id}`}
              value={option.value}
              checked={value === option.value}
              onChange={() => onSelect(option.value)}
              className="h-4 w-4 shrink-0 accent-ink focus:outline-none"
            />
            {option.label}
          </label>
        ))}
      </div>
    </fieldset>
  );
};

interface LegalizationSelfCheckProps {
  regionName?: string;
  region?: RegionCheckContext;
  sectionId?: string;
  heading?: string;
  onCaseCreated?: (created: LegalizationCase) => void;
  navigateOnCreate?: boolean;
}

const LegalizationSelfCheck: React.FC<LegalizationSelfCheckProps> = ({
  regionName,
  region,
  sectionId = DEFAULT_SECTION_ID,
  heading,
  onCaseCreated,
  navigateOnCreate = true,
}) => {
  const navigate = useNavigate();
  const sectionRef = useRef<HTMLElement | null>(null);
  const hasSyncedEarlyInputs = useRef(false);

  const [selectedRegionSlug, setSelectedRegionSlug] = useState<string>(region?.slug ?? 'gangnam-gu');
  const [dong, setDong] = useState<string>('');
  const [violationType, setViolationType] = useState<ViolationTypeId>('veranda');
  const [answers, setAnswers] = useState<Answers>({});
  const [penaltyHistory, setPenaltyHistory] = useState<PenaltyHistoryId>('unknown');
  const [scaleNote, setScaleNote] = useState<string>('');
  const [submitState, setSubmitState] = useState<'idle' | 'submitting' | 'created' | 'error'>('idle');
  const [submitError, setSubmitError] = useState<string>('');
  const [createdCase, setCreatedCase] = useState<LegalizationCase | null>(null);

  const selectedRegionData = useMemo(
    () => (region ? (region.slug ? findRegion(region.slug) : undefined) : findRegion(selectedRegionSlug)),
    [region, selectedRegionSlug],
  );

  const activeRegion: RegionCheckContext | undefined = useMemo(() => {
    if (region) return region;
    if (selectedRegionData) return toRegionCheckContext(selectedRegionData);
    return undefined;
  }, [region, selectedRegionData]);

  const displayRegionName = region?.name ?? regionName;

  // The home page links here with a hash; client-side navigation does not scroll by itself.
  useEffect(() => {
    if (window.location.hash === `#${sectionId}`) sectionRef.current?.scrollIntoView();
  }, [sectionId]);

  // The page is prerendered, so visitors can choose an answer before React starts.
  const handleSectionRef = useCallback(
    (node: HTMLElement | null) => {
      sectionRef.current = node;
      if (!node || hasSyncedEarlyInputs.current) return;
      hasSyncedEarlyInputs.current = true;

      const checked = node.querySelectorAll<HTMLInputElement>(
        `input[type="radio"][name^="${sectionId}-"]:checked`,
      );
      if (checked.length === 0) return;

      const early: Answers = {};
      checked.forEach((input) => {
        const key = input.name.slice(sectionId.length + 1);
        if (key !== 'violationType') {
          early[key] = input.value;
        }
      });
      if (Object.keys(early).length > 0) {
        setAnswers((current) => ({ ...early, ...current }));
      }
    },
    [sectionId],
  );

  const questions = getCheckQuestions(answers, activeRegion);
  const answeredCount = questions.filter((question) => answers[question.id]).length;
  const result = evaluateAnswers(answers, activeRegion);
  const verdict = result && verdictContent[result.verdict];

  const handleViolationTypeChange = (nextType: ViolationTypeId) => {
    setViolationType(nextType);
    setSubmitState('idle');
    setCreatedCase(null);
    // 근생빌라·방쪼개기를 고르면 해당 강화 요건 항목을 자동 제안(아직 미선택 상태일 때만)
    setAnswers((current) => {
      if (current.change) return current;
      if (nextType === 'shop-residential') return { ...current, change: 'shop' };
      if (nextType === 'room-split') return { ...current, change: 'split' };
      return current;
    });
  };

  const select = (id: string, value: string) => {
    setSubmitState('idle');
    setCreatedCase(null);
    setAnswers((current) => {
      const next = { ...current, [id]: value };
      if (
        id === 'type' &&
        getAreaQuestion(value, activeRegion)?.title !== getAreaQuestion(current.type, activeRegion)?.title
      ) {
        delete next.area;
      }
      return next;
    });
  };

  const restart = () => {
    setAnswers({});
    setDong('');
    setScaleNote('');
    setPenaltyHistory('unknown');
    setSubmitState('idle');
    setSubmitError('');
    setCreatedCase(null);
    sectionRef.current?.scrollIntoView();
  };

  const handleCreateCase = async () => {
    if (!result || submitState === 'submitting') return;
    setSubmitState('submitting');
    setSubmitError('');

    const resolvedSlug = region?.slug ?? (selectedRegionData ? selectedRegionData.slug : 'other');
    const resolvedRegionName = selectedRegionData
      ? toRegionDisplayName(selectedRegionData)
      : region?.name ?? regionName ?? '전국(기타 지역)';

    try {
      const { caseItem } = await createCase(
        {
          regionSlug: resolvedSlug,
          regionName: resolvedRegionName,
          dong: dong.trim() || undefined,
          violationType,
          answers,
          penaltyHistory,
          scaleNote: scaleNote.trim() || undefined,
        },
        activeRegion,
      );

      setCreatedCase(caseItem);
      setSubmitState('created');
      onCaseCreated?.(caseItem);

      if (navigateOnCreate) {
        navigate(`${casePath(caseItem.id)}?created=1`);
      }
    } catch (error) {
      setSubmitState('error');
      setSubmitError(
        error instanceof Error ? error.message : '케이스 등록 중 오류가 발생했습니다. 다시 시도해 주세요.',
      );
    }
  };

  return (
    <section
      ref={handleSectionRef}
      id={sectionId}
      aria-labelledby={`${sectionId}-title`}
      className="mt-10 scroll-mt-24 border-t-2 border-ink pt-6 sm:pt-8"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2 id={`${sectionId}-title`} className="text-2xl font-semibold text-ink">
          {heading ??
            (displayRegionName
              ? `${displayRegionName} 우리 집도 신고할 수 있을까?`
              : '우리 집도 신고할 수 있을까?')}
        </h2>
        <Link to="/cases" className="text-sm font-semibold text-ink underline underline-offset-4 hover:text-graphite">
          다른 진단 사례 보기 →
        </Link>
      </div>
      <p className="mt-3 leading-7 text-ink">
        질문에 답하면 특별조치법(법률 제21820호) 신고 대상 여부를 바로 확인할 수 있습니다. 원하시면 진단 완료 후
        지번·연락처 없이 <strong>익명 양성화 케이스 리포트</strong>를 생성해 사례 목록에 공유할 수 있습니다.
      </p>

      {/* 관할 지역 선택 및 조례 특례 자동 연동 */}
      <div className="mt-6 border border-line bg-mist/50 p-4 sm:p-5">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor={`${sectionId}-region`} className="block text-sm font-semibold text-ink">
              관할 지역 (시·군·구)
            </label>
            {region ? (
              <p className="mt-2 flex min-h-11 items-center border border-line bg-white px-3 py-2 text-sm font-semibold text-ink">
                {selectedRegionData ? toRegionDisplayName(selectedRegionData) : region.name} ({region.officeName})
              </p>
            ) : (
              <select
                id={`${sectionId}-region`}
                value={selectedRegionSlug}
                onChange={(event) => {
                  setSelectedRegionSlug(event.target.value);
                  setSubmitState('idle');
                  setCreatedCase(null);
                }}
                className={fieldClass}
              >
                {metroGroups.map((metro) => (
                  <optgroup key={metro} label={metro}>
                    {getRegionsByMetro(metro).map((item) => (
                      <option key={item.slug} value={item.slug}>
                        {toRegionDisplayName(item)}
                        {item.verifiedOrdinance ? ' (특례 조례)' : ''}
                      </option>
                    ))}
                  </optgroup>
                ))}
                <option value="other">그 외 전국 시·군·구</option>
              </select>
            )}
          </div>

          <div>
            <label htmlFor={`${sectionId}-dong`} className="block text-sm font-semibold text-ink">
              동·읍·면 <span className="font-normal text-graphite">(선택 · 지번 제외)</span>
            </label>
            <input
              id={`${sectionId}-dong`}
              type="text"
              maxLength={20}
              value={dong}
              onChange={(event) => setDong(event.target.value)}
              placeholder="예: 역삼동, 연남동, 양서면"
              className={fieldClass}
            />
          </div>
        </div>

        {activeRegion && (
          <div className="mt-3 border-t border-line pt-3 text-sm leading-6 text-ink">
            {activeRegion.verifiedOrdinance ? (
              <>
                <span className="mr-2 inline-block bg-ink px-2 py-0.5 text-xs font-semibold text-white">
                  {activeRegion.name} 조례 특례 반영
                </span>
                <strong>{activeRegion.verifiedOrdinance.title}</strong> 기준이 아래 면적·주차장 판정에 자동 반영됩니다.
              </>
            ) : (
              <>
                <strong>
                  {activeRegion.officeName} ({activeRegion.department}
                  {activeRegion.officePhone ? `, ${activeRegion.officePhone}` : ''})
                </strong>{' '}
                관할 기준으로 판정합니다. 단독 330㎡ 확대·부설주차장 완화 조례는 착수 전 관할 부서 최신 공포 현황을 함께 확인하십시오.
              </>
            )}
          </div>
        )}
      </div>

      {/* 주요 위반 유형 선택 */}
      <fieldset className="mt-6 border-t border-line pt-6">
        <legend className="float-left mb-1 w-full text-lg font-semibold leading-7 text-ink">
          주요 위반 유형을 골라 주십시오
        </legend>
        <p className="clear-both text-sm leading-6 text-graphite">
          가장 가까운 유형을 고르시면 생성되는 진단 케이스에 유형별 심의 포인트와 절차·FAQ가 맞춤 반영됩니다.
        </p>
        <div className="mt-3 grid gap-2 sm:grid-cols-2">
          {violationTypes.map((item) => (
            <label
              key={item.id}
              className="flex min-h-11 cursor-pointer items-center gap-3 border border-line bg-white px-3.5 py-2 text-sm leading-6 text-ink transition hover:border-ink has-[:checked]:border-ink has-[:checked]:bg-mist has-[:checked]:font-semibold"
            >
              <input
                type="radio"
                name={`${sectionId}-violationType`}
                value={item.id}
                checked={violationType === item.id}
                onChange={() => handleViolationTypeChange(item.id)}
                className="h-4 w-4 shrink-0 accent-ink focus:outline-none"
              />
              <span>{item.label}</span>
            </label>
          ))}
        </div>
      </fieldset>

      {/* 법령 요건 6문항 */}
      <div className="mt-6 space-y-7">
        {questions.map((question, index) => (
          <QuestionField
            key={question.id}
            sectionId={sectionId}
            number={index + 1}
            question={question}
            value={answers[question.id]}
            onSelect={(value) => select(question.id, value)}
          />
        ))}
      </div>

      {/* 자가진단 결과 & 익명 케이스 생성 */}
      <div
        className={`mt-8 border p-5 sm:p-6 ${verdict ? verdict.className : 'border-line bg-mist'}`}
      >
        <div role="status">
          {verdict ? (
            <>
              <p className="text-sm font-semibold text-ink">자가진단 결과</p>
              <p className="mt-1 text-2xl font-semibold text-ink">{verdict.title}</p>
              <p className="mt-2 leading-7 text-ink">{verdict.summary}</p>
            </>
          ) : (
            <p className="leading-7 text-ink">
              {answeredCount === 0
                ? '위 질문에 모두 답하시면 여기에 판정 결과와 익명 케이스 생성 버튼이 나타납니다.'
                : `${questions.length}개 중 ${answeredCount}개에 답하셨습니다. 모두 답하시면 결과가 나옵니다.`}
            </p>
          )}
        </div>

        {result && result.findings.length > 0 && (
          <ul className="mt-4 list-disc space-y-3 pl-5 leading-7 text-ink">
            {result.findings.map((finding) => (
              <li key={`${finding.text}${finding.basis}`}>
                {finding.text}
                <span className="block text-sm text-graphite">근거: {finding.basis}</span>
              </li>
            ))}
          </ul>
        )}

        {result && (
          <>
            {/* 익명 케이스 등록 옵션 박스 */}
            <div className="mt-6 border border-ink/25 bg-white p-4 sm:p-5">
              <div className="flex items-start gap-2.5">
                <FilePlus2 aria-hidden="true" size={20} className="mt-0.5 shrink-0 text-ink" />
                <div>
                  <h3 className="text-base font-semibold text-ink">
                    이 진단 결과로 익명 양성화 케이스 만들기
                  </h3>
                  <p className="mt-1 text-sm leading-6 text-graphite">
                    케이스를 생성하면 법률 제21820호 요건별 검토표, 유형별 절차·과태료 안내, 비슷한 사례 비교까지 담긴 전용 리포트 페이지가 바로 만들어집니다.
                  </p>
                </div>
              </div>

              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <div>
                  <label htmlFor={`${sectionId}-penalty`} className="block text-xs font-semibold text-ink">
                    이행강제금 부과 이력 (선택)
                  </label>
                  <select
                    id={`${sectionId}-penalty`}
                    value={penaltyHistory}
                    onChange={(event) => setPenaltyHistory(event.target.value as PenaltyHistoryId)}
                    className={`${fieldClass} mt-1 text-sm`}
                  >
                    {(Object.entries(penaltyHistoryLabels) as Array<[PenaltyHistoryId, string]>).map(
                      ([value, label]) => (
                        <option key={value} value={value}>
                          {label}
                        </option>
                      ),
                    )}
                  </select>
                </div>

                <div>
                  <label htmlFor={`${sectionId}-scale`} className="block text-xs font-semibold text-ink">
                    건물 규모·현황 메모 (선택 · 개인정보 제외)
                  </label>
                  <input
                    id={`${sectionId}-scale`}
                    type="text"
                    maxLength={90}
                    value={scaleNote}
                    onChange={(event) => setScaleNote(event.target.value)}
                    placeholder="예: 지상 4층 빌라, 옥상 약 15㎡ 패널 증축"
                    className={`${fieldClass} mt-1 text-sm`}
                  />
                </div>
              </div>

              <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center">
                <button
                  type="button"
                  onClick={handleCreateCase}
                  disabled={submitState === 'submitting'}
                  className="inline-flex min-h-11 items-center justify-center gap-2 bg-ink px-5 py-3 text-sm font-semibold text-white transition hover:bg-graphite disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {submitState === 'submitting' ? (
                    '케이스 리포트 생성 중…'
                  ) : (
                    <>
                      익명 진단 케이스 등록 & 상세 리포트 보기
                      <ArrowRight aria-hidden="true" size={16} />
                    </>
                  )}
                </button>
                <p className="text-xs leading-5 text-graphite">
                  지번·호수·전화번호 등 개인식별정보는 저장되지 않으며, 관할 관청에 노출되지 않습니다.
                </p>
              </div>

              {submitState === 'error' && submitError && (
                <p role="alert" className="mt-3 text-sm font-semibold text-red-700">
                  {submitError}
                </p>
              )}

              {submitState === 'created' && createdCase && (
                <div
                  role="status"
                  className="mt-4 flex flex-wrap items-center justify-between gap-3 border border-emerald-700/30 bg-emerald-50 px-4 py-3 text-sm text-emerald-900"
                >
                  <span className="inline-flex items-center gap-2 font-semibold">
                    <CheckCircle2 aria-hidden="true" size={17} />
                    케이스 #{createdCase.id}이 생성되었습니다.
                  </span>
                  <Link
                    to={casePath(createdCase.id)}
                    className="font-semibold underline underline-offset-4 hover:text-ink"
                  >
                    케이스 #{createdCase.id} 상세 리포트 열기 →
                  </Link>
                </div>
              )}
            </div>

            <p className="mt-5 text-sm leading-6 text-ink">
              이 결과는 참고용이며 승인을 보장하지 않습니다. 상담하실 때 건축물대장과 이행강제금 고지서가 있으면 더 정확히 안내해 드릴 수 있습니다.
            </p>
            <div className="mt-4 flex flex-col gap-3 sm:flex-row">
              <a
                href={site.phoneHref}
                className="inline-flex min-h-11 items-center justify-center gap-2 bg-ink px-5 py-3 font-semibold text-white transition hover:bg-graphite"
              >
                <Phone aria-hidden="true" size={18} />
                전화 상담 {site.phone}
              </a>
              <button
                type="button"
                onClick={restart}
                className="inline-flex min-h-11 items-center justify-center border border-ink bg-white px-5 py-3 font-semibold text-ink transition hover:bg-mist"
              >
                처음부터 다시 하기
              </button>
            </div>
          </>
        )}
      </div>
    </section>
  );
};

export default LegalizationSelfCheck;

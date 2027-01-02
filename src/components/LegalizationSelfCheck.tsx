import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Phone } from 'lucide-react';
import { site } from '../config/site';
import {
  evaluateAnswers,
  getAreaQuestion,
  getCheckQuestions,
  type Answers,
  type CheckQuestion,
  type Verdict,
} from '../data/legalization';

const SECTION_ID = 'self-check';

const verdictContent: Record<Verdict, { title: string; summary: string; className: string }> = {
  likely: {
    title: '가능성 있음',
    summary: '답하신 내용은 신고 대상 조건에 맞습니다. 승인 여부는 구조안전, 방화, 일조 등을 심의해 결정됩니다.',
    className: 'border-emerald-700 bg-emerald-50',
  },
  check: {
    title: '확인 필요',
    summary: '신고할 수 있는지 판단하려면 아래 내용을 먼저 확인해야 합니다.',
    className: 'border-amber-600 bg-amber-50',
  },
  hard: {
    title: '신고가 어려움',
    summary: '답하신 내용으로는 이 법의 신고 대상이 아닐 가능성이 높습니다.',
    className: 'border-red-700 bg-red-50',
  },
};

interface QuestionFieldProps {
  number: number;
  question: CheckQuestion;
  value: string | undefined;
  onSelect: (value: string) => void;
}

const QuestionField: React.FC<QuestionFieldProps> = ({ number, question, value, onSelect }) => {
  const helpId = `${SECTION_ID}-${question.id}-help`;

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
              name={`${SECTION_ID}-${question.id}`}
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
}

const LegalizationSelfCheck: React.FC<LegalizationSelfCheckProps> = ({ regionName }) => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const hasSyncedEarlyInputs = useRef(false);
  const [answers, setAnswers] = useState<Answers>({});

  // The home page links here with a hash; client-side navigation does not scroll by itself.
  useEffect(() => {
    if (window.location.hash === `#${SECTION_ID}`) sectionRef.current?.scrollIntoView();
  }, []);

  // The page is prerendered, so visitors can choose an answer before React starts.
  // Reading checked inputs inside a callback ref syncs them once on attach without
  // causing a hydration mismatch or calling setState synchronously inside useEffect.
  const handleSectionRef = useCallback((node: HTMLElement | null) => {
    sectionRef.current = node;
    if (!node || hasSyncedEarlyInputs.current) return;
    hasSyncedEarlyInputs.current = true;

    const checked = node.querySelectorAll<HTMLInputElement>('input[type="radio"]:checked');
    if (checked.length === 0) return;

    const early: Answers = {};
    checked.forEach((input) => {
      early[input.name.slice(SECTION_ID.length + 1)] = input.value;
    });
    setAnswers((current) => ({ ...early, ...current }));
  }, []);

  const questions = getCheckQuestions(answers);
  const answeredCount = questions.filter((question) => answers[question.id]).length;
  const result = evaluateAnswers(answers);
  const verdict = result && verdictContent[result.verdict];

  const select = (id: string, value: string) =>
    setAnswers((current) => {
      const next = { ...current, [id]: value };
      // The size limits differ by housing type, so an earlier size answer no longer applies.
      if (id === 'type' && getAreaQuestion(value) !== getAreaQuestion(current.type)) delete next.area;
      return next;
    });

  const restart = () => {
    setAnswers({});
    sectionRef.current?.scrollIntoView();
  };

  return (
    <section
      ref={handleSectionRef}
      id={SECTION_ID}
      aria-labelledby={`${SECTION_ID}-title`}
      className="mt-10 scroll-mt-24 border-t-2 border-ink pt-6 sm:pt-8"
    >
      <h2 id={`${SECTION_ID}-title`} className="text-2xl font-semibold text-ink">
        {regionName ? `${regionName} 우리 집도 신고할 수 있을까?` : '우리 집도 신고할 수 있을까?'}
      </h2>
      <p className="mt-3 leading-7 text-ink">
        질문에 답하면 신고 대상인지 바로 확인할 수 있습니다. 답변은 저장되거나 전송되지 않습니다.
      </p>

      <div className="mt-6 space-y-7">
        {questions.map((question, index) => (
          <QuestionField
            key={question.id}
            number={index + 1}
            question={question}
            value={answers[question.id]}
            onSelect={(value) => select(question.id, value)}
          />
        ))}
      </div>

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
                ? '질문에 모두 답하시면 여기에 결과가 나옵니다.'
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
            <p className="mt-5 text-sm leading-6 text-ink">
              이 결과는 참고용이며 승인을 보장하지 않습니다. 상담하실 때 건축물대장과 이행강제금 고지서가 있으면 더 정확히 안내해 드릴 수 있습니다.
            </p>
            <div className="mt-4 flex flex-col gap-3 sm:flex-row">
              <a
                href={site.phoneHref}
                className={`inline-flex min-h-11 items-center justify-center gap-2 bg-ink px-5 py-3 font-semibold text-white transition hover:bg-graphite`}
              >
                <Phone aria-hidden="true" size={18} />
                전화 상담 {site.phone}
              </a>
              <button
                type="button"
                onClick={restart}
                className={`inline-flex min-h-11 items-center justify-center border border-ink bg-white px-5 py-3 font-semibold text-ink transition hover:bg-mist`}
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

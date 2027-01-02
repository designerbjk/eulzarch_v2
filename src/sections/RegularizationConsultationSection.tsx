import React from 'react';
import { Link } from 'react-router';
import { site } from '../config/site';

const RegularizationConsultationSection: React.FC = () => (
  <section
    id="regularization-consultation"
    aria-labelledby="regularization-consultation-title"
    className="scroll-mt-20 bg-ink py-14 text-white md:py-20"
  >
    <div className="shell grid gap-8 lg:grid-cols-12 lg:gap-10">
      <div className="lg:col-span-5">
        <h2 id="regularization-consultation-title" className="section-title">위반건축물 양성화 상담</h2>
        <p className="mt-4 text-lg leading-8 text-white/75">
          신고 기한 <time dateTime="2028-06-16" className="whitespace-nowrap font-semibold text-white">2028년 6월 16일</time>
        </p>
      </div>
      <div className="lg:col-span-7">
        <p className="max-w-[44rem] text-lg leading-8">
          소규모 주거용 위반건축물을 합법으로 정리할 수 있는 특별조치법이 <time dateTime="2026-12-17">2026년 12월 17일</time> 시행되었습니다.
          적용 대상과 절차는 건축물 현황 및 관계 법령에 따라 달라질 수 있으므로 개별 확인이 필요합니다.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
          <Link
            to="/cases#case-check"
            className="inline-flex min-h-12 items-center justify-center bg-white px-6 py-3 font-semibold text-ink transition-colors hover:bg-line"
          >
            자가진단으로 내 케이스 만들기
          </Link>
          <Link
            to="/cases"
            className="inline-flex min-h-12 items-center justify-center border border-white/50 px-6 py-3 font-semibold transition-colors hover:border-white"
          >
            실시간 양성화 진단 사례
          </Link>
          <Link
            to="/legalization"
            className="inline-flex min-h-12 items-center justify-center border border-white/50 px-6 py-3 font-semibold transition-colors hover:border-white"
          >
            전국 지역별 양성화 안내
          </Link>
          <a
            href={site.phoneHref}
            className="inline-flex min-h-12 items-center justify-center border border-white/50 px-6 py-3 font-semibold tabular-nums transition-colors hover:border-white"
          >
            전화 상담 {site.phone}
          </a>
        </div>
        <p className="mt-8 max-w-[44rem] text-sm leading-6 text-white/70">
          상담은 대상 여부, 양성화 가능 여부 또는 승인을 보장하지 않습니다. 법률 자문이 아니며, 적용 가능성과 승인 여부는 최종 법령 및
          관할기관 확인이 필요합니다.{' '}
          <a
            href="https://www.law.go.kr/법령/특정건축물정리에관한특별조치법"
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-4 hover:text-white"
          >
            특별조치법 원문 보기 (새 창)
          </a>
        </p>
      </div>
    </div>
  </section>
);

export default RegularizationConsultationSection;

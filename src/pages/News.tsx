import React from 'react';
import { Link } from 'react-router';
import { Phone } from 'lucide-react';
import { site } from '../config/site';

const News: React.FC = () => (
  <main className="bg-slate-50 py-12 sm:py-16">
    <article className="container mx-auto max-w-4xl px-4">
      <p className="text-sm font-bold tracking-wide text-blue-700">NEWS</p>
      <h1 className="mt-3 text-3xl font-bold leading-tight text-slate-900 sm:text-4xl">위반건축물 양성화 상담 안내</h1>
      <p className="mt-5 text-lg leading-8 text-slate-700">
        위반건축물 정비를 위한 한시적 제도 시행이 예정되어 있어, 대상 여부와 진행 절차에 관한 상담을 안내드립니다.
      </p>

      <section className="mt-10 rounded-2xl bg-white p-6 shadow-sm sm:p-8" aria-labelledby="news-details-title">
        <h2 id="news-details-title" className="text-2xl font-bold text-slate-900">상담 내용</h2>
        <ul className="mt-5 list-disc space-y-3 pl-5 leading-7 text-slate-700">
          <li>건축물 현황을 바탕으로 한 적용 대상 검토</li>
          <li>양성화 가능성 및 예상 절차 안내</li>
          <li>관할기관 확인이 필요한 사항과 준비 서류 안내</li>
        </ul>
      </section>

      <section className="mt-6 rounded-2xl border border-blue-100 bg-blue-50 p-6 sm:p-8" aria-labelledby="news-notice-title">
        <h2 id="news-notice-title" className="text-2xl font-bold text-slate-900">안내 사항</h2>
        <p className="mt-4 leading-7 text-slate-700">
          관련 보도에 따르면 제도는 2026년 12월 17일 시행 예정입니다. 실제 적용 대상, 절차와 승인 여부는 건축물 현황, 관계 법령 및 관할기관 판단에 따라 달라질 수 있습니다.
        </p>
        <p className="mt-3 leading-7 text-slate-700">
          본 안내와 상담은 법률 자문이나 승인 보장을 의미하지 않으며, 최종 사항은 관계 법령 및 관할기관을 통해 확인해야 합니다.
        </p>
      </section>

      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <a href={site.phoneHref} className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-blue-800 px-5 py-3 font-semibold text-white transition hover:bg-blue-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2">
          <Phone aria-hidden="true" size={18} />
          전화 상담 {site.phone}
        </a>
        <Link to="/contact" className="inline-flex min-h-11 items-center justify-center rounded-md border border-blue-800 bg-white px-5 py-3 font-semibold text-blue-800 transition hover:bg-blue-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2">
          문의 남기기
        </Link>
      </div>

      <a href="https://www.ancnews.kr/news/articleView.html?idxno=20691" target="_blank" rel="noopener noreferrer" className="mt-8 inline-flex font-medium text-blue-800 underline underline-offset-4 hover:text-blue-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2">
        관련 기사 보기 · ANC뉴스 (새 창)
      </a>
    </article>
  </main>
);

export default News;

import React from 'react';
import { Phone } from 'lucide-react';
import { Link } from 'react-router';
import { site } from '../config/site';

const RegularizationConsultationSection: React.FC = () => (
  <section
    id="regularization-consultation"
    aria-labelledby="regularization-consultation-title"
    className="scroll-mt-24 bg-slate-100 py-12 sm:py-16"
  >
    <div className="container mx-auto px-4">
      <div className="grid items-center gap-8 overflow-hidden rounded-2xl bg-gradient-to-br from-slate-100 to-blue-50 p-6 shadow-lg sm:p-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12 lg:p-12">
        <div>
          <p className="mb-3 text-sm font-bold tracking-wide text-blue-700">건축 소식 · 양성화상담 환영</p>
          <h2 id="regularization-consultation-title" className="text-2xl font-bold leading-tight text-slate-900 sm:text-3xl">
            위반건축물 양성화 상담을 안내드립니다
          </h2>
          <p className="mt-5 text-base leading-7 text-slate-700">
            소규모 주거용 위반건축물을 합법으로 정리할 수 있는 특별조치법이 <time dateTime="2026-12-17">2026년 12월 17일</time> 시행되었습니다. 신고는 <time dateTime="2028-06-16">2028년 6월 16일</time>까지 할 수 있습니다.
          </p>
          <p className="mt-3 text-base leading-7 text-slate-700">
            적용 대상과 절차는 건축물 현황 및 관계 법령에 따라 달라질 수 있으므로 개별 확인이 필요합니다.
          </p>
          <Link to="/news#self-check" className="mt-5 inline-flex items-center font-semibold text-blue-800 underline underline-offset-4 transition hover:text-blue-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2">
            우리 집도 신고할 수 있는지 자가진단하기
          </Link>
          <div className="mt-6 rounded-lg border border-slate-200 bg-white/80 p-4 text-sm leading-6 text-slate-700">
            <p>상담은 대상 여부, 양성화 가능 여부 또는 승인을 보장하지 않습니다.</p>
            <p className="mt-2">법률 자문이 아니며, 적용 가능성과 승인 여부는 최종 법령 및 관할기관 확인이 필요합니다.</p>
          </div>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a href={site.phoneHref} className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-blue-800 px-5 py-3 text-center font-semibold text-white transition hover:bg-blue-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2">
              <Phone aria-hidden="true" size={18} />
              전화 상담 {site.phone}
            </a>
            <a href="#contact" className="inline-flex min-h-11 items-center justify-center rounded-md border border-blue-800 bg-white px-5 py-3 text-center font-semibold text-blue-800 transition hover:bg-blue-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2">
              문의 남기기
            </a>
          </div>
          <p className="mt-6 text-sm text-slate-600">
            <a href="https://www.law.go.kr/법령/특정건축물정리에관한특별조치법" target="_blank" rel="noopener noreferrer" className="font-medium text-blue-800 underline underline-offset-2 hover:text-blue-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2">
              특별조치법 원문 보기 · 국가법령정보센터 (새 창)
            </a>
          </p>
        </div>
        <figure className="order-first lg:order-none">
          <img
            src="/images/regularization-consultation.webp"
            alt="건축 도면과 체크리스트를 표현한 위반건축물 양성화 상담 안내 그래픽"
            width={1200}
            height={630}
            loading="lazy"
            decoding="async"
            className="h-auto w-full rounded-xl"
          />
        </figure>
      </div>
    </div>
  </section>
);

export default RegularizationConsultationSection;

import React from 'react';
import { Link } from 'react-router';
import { linkClass } from '../components/styles';
import { companyProfileUrl, services } from '../data/services';

const AboutSection: React.FC = () => (
  <section id="about" aria-labelledby="about-title" className="bg-mist py-16 md:py-28">
    <div className="shell grid gap-10 lg:grid-cols-12">
      <div className="lg:col-span-4">
        <h2 id="about-title" className="section-title">하는 일</h2>
        <p className="mt-5 max-w-md leading-7 text-graphite">
          부동산 개발 컨설팅과 건축설계, 감리를 전문으로 합니다. 건축계획, 설계, 기술 분야에서 경험을 쌓은 전문 인력이 함께 일합니다.
        </p>
        <ul className="mt-6 space-y-3">
          <li><Link to="/business" className={linkClass}>업무내용과 진행 과정</Link></li>
          <li><Link to="/company" className={linkClass}>회사소개</Link></li>
          <li><a href={companyProfileUrl} target="_blank" rel="noopener noreferrer" className={linkClass}>회사소개서 받기 (새 창)</a></li>
        </ul>
      </div>
      <dl className="lg:col-span-8">
        {services.map(({ title, items }) => (
          <div key={title} className="grid gap-2 border-t border-ink/25 py-5 sm:grid-cols-[14rem_1fr] sm:gap-6">
            <dt className="text-lg font-semibold">{title}</dt>
            <dd className="leading-7 text-graphite">{items.join(', ')}</dd>
          </div>
        ))}
      </dl>
    </div>
  </section>
);

export default AboutSection;

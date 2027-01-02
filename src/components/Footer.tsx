import React from 'react';
import { Link } from 'react-router';
import { site } from '../config/site';

const Footer: React.FC = () => (
  <footer id="footer" className="border-t border-line bg-white py-12 text-sm leading-6 text-graphite">
    <div className="shell flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
      <div>
        <img
          src={site.logoPath}
          alt={`${site.companyName} 하단 로고`}
          width={153}
          height={116}
          loading="lazy"
          decoding="async"
          className="-ml-1 h-14 w-auto"
        />
        <p className="mt-4 font-semibold text-ink">{site.companyName}</p>
        <p>부동산 개발 시행사</p>
        <p className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs">
          <Link to="/news" className="hover:text-ink hover:underline">양성화 종합 허브</Link>
          <Link to="/cases" className="hover:text-ink hover:underline">양성화 사례 케이스</Link>
          <Link to="/legalization" className="hover:text-ink hover:underline">전국 지역별 양성화 안내</Link>
          <Link to="/blog" className="hover:text-ink hover:underline">건축 실무 가이드</Link>
        </p>
      </div>
      <div className="md:text-right">
        <p>{site.address}</p>
        <p>
          전화 <a href={site.phoneHref} className="tabular-nums hover:text-ink hover:underline">{site.phone}</a>
          <span className="ml-4">팩스 <span className="tabular-nums">{site.fax}</span></span>
        </p>
        <p><a href={`mailto:${site.email}`} className="hover:text-ink hover:underline">{site.email}</a></p>
        <p className="mt-4">© EULJI ALL RIGHT RESERVED {site.companyName}</p>
      </div>
    </div>
  </footer>
);

export default Footer;

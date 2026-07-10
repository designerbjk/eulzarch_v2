import React from 'react';
import { site } from '../config/site';
// import { Link } from 'react-router-dom'; // Link might not be needed if no internal nav here

const Footer: React.FC = () => {
  // Basic Tailwind classes are used for demonstration.
  return (
    <footer id="footer" className="bg-gray-800 text-gray-300 py-8">
      <div className="inner container mx-auto px-4">
        <div className="flex flex-wrap justify-between items-center">
          <div className="logo mb-4 md:mb-0 flex items-center">
            <figure>
              <img
                src={site.logoPath}
                alt={`${site.companyName} 하단 로고`}
                width={153}
                height={116}
                loading="lazy"
                decoding="async"
                className="h-16 w-auto filter invert"
              />
            </figure>
            <div className="ml-4 pl-4 border-l border-gray-500">
              <div className="flex flex-col">
                <span className="text-sm font-medium text-gray-200">엔지니어링 종합건축사사무소</span>
                <span className="text-xs text-gray-400">부동산 개발 시행사</span>
              </div>
            </div>
          </div>
          <div className="address text-sm mb-4 md:mb-0">
            <ul className="mb-2">
              <li>회사명 : {site.companyName}</li>
              <li>주소 : {site.address}</li>
            </ul>
            <ul className="mb-2">
              <li>전화번호 : <a href={site.phoneHref} className="hover:text-white">{site.phone}</a></li>
              <li>팩스번호 : 02-547-8395</li>
            </ul>
            <p>© EULJI ALL RIGHT RESERVED {site.companyName}</p>
          </div>
          
        </div>
      </div>
    </footer>
  );
};

export default Footer;

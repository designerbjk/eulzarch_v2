import React from 'react';
import { Link } from 'react-router';
import StructuredData from '../components/StructuredData';
import { linkClass } from '../components/styles';
import { site } from '../config/site';
import ContactSection from '../sections/ContactSection';

const contactPageUrl = `${site.url}/contact`;

const contactStructuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'ContactPage',
      '@id': `${contactPageUrl}#webpage`,
      url: contactPageUrl,
      name: `오시는 길·문의 | ${site.companyName}`,
      description:
        '서울시 강남구 삼성동 10-9 도안빌딩 2층전관 을지엔지니어링 종합건축사사무소 위치·방문 상담 및 무료 사전 검토 안내. 위반건축물(불법건축물) 양성화, 건축설계·인허가, 용도변경·대수선, 공사감리 문의를 받습니다.',
      inLanguage: 'ko',
      isPartOf: { '@id': site.websiteId },
      about: { '@id': site.organizationId },
      mainEntity: {
        '@type': ['Organization', 'LocalBusiness', 'ProfessionalService'],
        '@id': site.organizationId,
        name: site.companyName,
        alternateName: ['을지엔지니어링', '(주)을지엔지니어링 종합건축사사무소'],
        telephone: site.phone,
        faxNumber: site.fax,
        email: site.email,
        address: {
          '@type': 'PostalAddress',
          streetAddress: '삼성동 10-9 도안빌딩 2층전관',
          addressLocality: '강남구',
          addressRegion: '서울특별시',
          addressCountry: 'KR',
        },
        geo: {
          '@type': 'GeoCoordinates',
          latitude: 37.514017,
          longitude: 127.043428,
        },
        contactPoint: [
          {
            '@type': 'ContactPoint',
            telephone: site.phone,
            email: site.email,
            contactType: '위반건축물 양성화·건축인허가 무료 사전 검토 상담',
            areaServed: [
              { '@type': 'AdministrativeArea', name: '삼성동' },
              { '@type': 'AdministrativeArea', name: '강남구' },
              { '@type': 'City', name: '서울특별시' },
              { '@type': 'Country', name: '대한민국' },
            ],
            availableLanguage: ['Korean'],
          },
        ],
      },
      relatedLink: [
        `${site.url}/news`,
        `${site.url}/blog/gangnam-violation-building-legalization`,
        `${site.url}/business`,
      ],
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: '홈', item: `${site.url}/` },
        { '@type': 'ListItem', position: 2, name: '오시는 길·문의', item: contactPageUrl },
      ],
    },
  ],
};

const Contact: React.FC = () => {
  return (
    <div>
      <StructuredData data={contactStructuredData} />
      <ContactSection titleAs="h1" />

      <section
        aria-labelledby="contact-pre-review-title"
        className="border-t border-line bg-mist/60 py-14 md:py-20"
      >
        <div className="shell">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <h2 id="contact-pre-review-title" className="section-title">
                강남구 삼성동 방문 · 무료 사전 검토 안내
              </h2>
              <p className="mt-4 leading-7 text-graphite">
                {site.companyName}는 강남구 삼성동 10-9 도안빌딩 2층전관에 위치해 있으며, 강남구·서울특별시 및 전국 필지를 대상으로 위반건축물 양성화와 건축 인허가 무료 사전 검토 상담을 진행합니다.
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:col-span-8">
              <div className="border border-line bg-white p-6">
                <h3 className="text-lg font-semibold text-ink">사무소 위치 및 방문 상담</h3>
                <dl className="mt-4 space-y-3 text-sm leading-6">
                  <div>
                    <dt className="text-graphite">주소</dt>
                    <dd className="font-semibold text-ink">{site.address}</dd>
                  </div>
                  <div>
                    <dt className="text-graphite">대표 전화 / 팩스</dt>
                    <dd className="tabular-nums text-ink">
                      <a href={site.phoneHref} className={linkClass}>{site.phone}</a> · 팩스 {site.fax}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-graphite">이메일</dt>
                    <dd className="text-ink">
                      <a href={`mailto:${site.email}`} className={linkClass}>{site.email}</a>
                    </dd>
                  </div>
                </dl>
                <p className="mt-4 border-t border-line pt-4 text-sm leading-6 text-graphite">
                  방문 전 전화나 위 간편 상담 양식으로 건물 주소(지번)를 먼저 알려 주시면 건축물대장과 토지이용계획을 미리 확인한 뒤 상담해 드립니다.
                </p>
              </div>

              <div className="border border-line bg-white p-6">
                <h3 className="text-lg font-semibold text-ink">위반건축물 양성화 · 건축인허가 무료 사전 검토</h3>
                <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-6 text-ink">
                  <li>
                    <strong>위반건축물(불법건축물) 양성화</strong>: 특정건축물 정리에 관한 특별조치법(신고 기한 2028년 6월 16일) 대상 여부, 면적·주차장·구청 조례 확인, 추인허가 비교 및 세움터 신고 절차 안내
                  </li>
                  <li>
                    <strong>건축설계 · 인허가 · 용도변경 · 공사감리</strong>: 신축·증축·대수선·용도변경 가능 여부, 건폐율·용적률·일조권·하수도 원인자부담금 검토
                  </li>
                </ul>
                <p className="mt-4 text-xs leading-5 text-graphite">
                  초기 대상 여부 및 법규 사전 검토 상담은 무료입니다. 현장 실측·설계도서 작성·세움터 신고 대행은 별도 협의하며, 최종 승인 여부는 관할 허가권자(구청) 심의 기준에 따릅니다.
                </p>
                <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 border-t border-line pt-4 text-sm font-semibold text-ink">
                  <Link to="/news" className={linkClass}>양성화 대상·자가진단 안내</Link>
                  <Link to="/blog/gangnam-violation-building-legalization" className={linkClass}>강남구 양성화 절차·조례 체크리스트</Link>
                  <Link to="/business" className={linkClass}>업무내용·설계·감리 과정</Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;

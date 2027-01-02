import React, { useEffect, useRef } from 'react';
import { Outlet, useLocation, useNavigationType } from 'react-router';
import Header from './Header';
import Footer from './Footer';
import StructuredData from './StructuredData';
import { site } from '../config/site';
import { applyRouteMeta, normalizePath, notFoundMeta, resolveRouteMeta } from '../seo/clientRouteMeta';

const officeAddress = {
  '@type': 'PostalAddress',
  streetAddress: '삼성동 10-9 도안빌딩 2층전관',
  addressLocality: '강남구',
  addressRegion: '서울특별시',
  addressCountry: 'KR',
};

// src/sections/ContactSection.tsx Google Maps 임베드 좌표 기준 (서울 강남구 삼성동 10-9 도안빌딩)
const officeGeo = {
  '@type': 'GeoCoordinates',
  latitude: 37.514017,
  longitude: 127.043428,
};

const serviceAreaServed = [
  {
    '@type': 'AdministrativeArea',
    name: '삼성동',
    containedInPlace: {
      '@type': 'AdministrativeArea',
      name: '강남구',
      containedInPlace: {
        '@type': 'City',
        name: '서울특별시',
      },
    },
  },
  {
    '@type': 'AdministrativeArea',
    name: '강남구',
    containedInPlace: {
      '@type': 'City',
      name: '서울특별시',
    },
  },
  {
    '@type': 'City',
    name: '서울특별시',
    containedInPlace: {
      '@type': 'Country',
      name: '대한민국',
    },
  },
  {
    '@type': 'Country',
    name: '대한민국',
  },
];

const sameAsUrls = Array.from(
  new Set(
    [
      site.blogUrl,
      site.kakaoChannelUrl,
      site.googleBusinessProfileUrl,
      site.naverPlaceUrl,
      site.youtubeUrl,
    ]
      .map((url) => url?.trim())
      .filter((url): url is string => Boolean(url)),
  ),
);

const siteStructuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': ['Organization', 'LocalBusiness', 'ProfessionalService'],
      '@id': site.organizationId,
      name: site.companyName,
      alternateName: ['을지엔지니어링', '(주)을지엔지니어링 종합건축사사무소'],
      description:
        '서울 강남구 삼성동 소재 종합건축사사무소. 위반건축물(불법건축물) 양성화 사전 검토·설계·세움터 신고, 건축설계·인허가, 용도변경·대수선, 공사감리 및 부동산 개발 컨설팅을 수행합니다.',
      url: `${site.url}/`,
      logo: `${site.url}${site.logoPath}`,
      image: `${site.url}${site.ogImagePath}`,
      telephone: site.phone,
      faxNumber: site.fax,
      email: site.email,
      address: officeAddress,
      geo: officeGeo,
      hasMap: 'https://www.google.com/maps/search/?api=1&query=37.514017,127.043428',
      areaServed: serviceAreaServed,
      contactPoint: {
        '@type': 'ContactPoint',
        telephone: site.phone,
        email: site.email,
        contactType: 'customer service',
        areaServed: 'KR',
        availableLanguage: ['Korean'],
      },
      knowsAbout: [
        '위반건축물(불법건축물) 양성화',
        '특정건축물 정리에 관한 특별조치법',
        '건축허가·건축신고·추인허가',
        '용도변경·대수선·증축',
        '건축설계',
        '공사감리',
        '부동산 개발 컨설팅',
        '강남구 건축 인허가 및 위반건축물 정리',
      ],
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: '을지엔지니어링 종합건축사사무소 주요 건축 서비스',
        itemListElement: [
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: '위반건축물(불법건축물) 양성화 사전 검토·설계·세움터 신고',
              serviceType: '위반건축물(불법건축물) 양성화 상담 및 설계·신고',
              description:
                '특정건축물 정리에 관한 특별조치법 적용 대상 사전 검토, 건축사 현장 실측·설계도서·현장조사서 작성, 세움터 신고 및 건축위원회 심의 대응.',
              url: `${site.url}/news`,
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: '건축설계·인허가',
              serviceType: '건축설계 및 건축허가·신고',
              description:
                '공동주택, 근린생활시설, 업무시설, 물류센터, 종교시설, 단독·다가구주택 기획·계획·기본·실시설계 및 건축 인허가.',
              url: `${site.url}/business`,
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: '공사감리',
              serviceType: '건축 공사감리',
              description:
                '착공부터 사용승인까지 설계도서 적합성 확인, 품질·안전 관리, 상주·비상주 공사감리 수행.',
              url: `${site.url}/business`,
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: '용도변경·대수선·증축 인허가',
              serviceType: '용도변경 및 대수선·리모델링 설계·인허가',
              description:
                '시설군 간 용도변경 허가·신고, 대수선·증축·리노베이션, 주차장·소방·하수도 원인자부담금 검토.',
              url: `${site.url}/business`,
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: '부동산 개발 컨설팅 및 사업타당성 조사',
              serviceType: '부동산 개발 컨설팅',
              description:
                '필지별 건폐율·용적률·일조권 법규 검토, 건축 가능 규모 분석, 마스터플랜 및 사업타당성 조사.',
              url: `${site.url}/business`,
            },
          },
        ],
      },
      ...(sameAsUrls.length > 0 ? { sameAs: sameAsUrls } : {}),
    },
    {
      '@type': 'WebSite',
      '@id': site.websiteId,
      url: `${site.url}/`,
      name: site.companyName,
      inLanguage: 'ko',
      publisher: { '@id': site.organizationId },
      potentialAction: {
        '@type': 'SearchAction',
        target: {
          '@type': 'EntryPoint',
          urlTemplate: `${site.url}/blog?q={search_term_string}`,
        },
        'query-input': 'required name=search_term_string',
      },
    },
  ],
};

const Layout: React.FC = () => {
  const { pathname, hash } = useLocation();
  const navigationType = useNavigationType();
  const isInitialLoad = useRef(true);

  useEffect(() => {
    const normalized = normalizePath(pathname);
    if (isInitialLoad.current) {
      isInitialLoad.current = false;
      const prerenderPath = document.getElementById('root')?.dataset.prerenderPath;
      if (prerenderPath && normalizePath(prerenderPath) === normalized) {
        return;
      }
    }

    let cancelled = false;
    void resolveRouteMeta(pathname)
      .then((meta) => {
        if (!cancelled) applyRouteMeta(meta);
      })
      .catch(() => {
        if (!cancelled) applyRouteMeta(notFoundMeta);
      });
    return () => {
      cancelled = true;
    };
  }, [pathname]);

  // Open a newly clicked page at its top. Back/forward (POP) and #links keep their own position.
  useEffect(() => {
    if (navigationType !== 'POP' && !hash) window.scrollTo(0, 0);
  }, [pathname, hash, navigationType]);

  return (
    <>
      <StructuredData data={siteStructuredData} />
      <Header />
      <main id="container">
        <Outlet />
      </main>
      <Footer />
    </>
  );
};

export default Layout;

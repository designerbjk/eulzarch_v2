import React, { useEffect } from 'react';
import { Outlet, useLocation, useNavigationType } from 'react-router';
import Header from './Header';
import Footer from './Footer';
import StructuredData from './StructuredData';
import { site } from '../config/site';
import { applyRouteMeta, getRouteMeta } from '../seo/routeMeta';

const siteStructuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': ['Organization', 'ProfessionalService'],
      '@id': site.organizationId,
      name: site.companyName,
      url: `${site.url}/`,
      logo: `${site.url}${site.logoPath}`,
      image: `${site.url}${site.ogImagePath}`,
      telephone: site.phone,
      faxNumber: site.fax,
      email: site.email,
      areaServed: 'KR',
      address: {
        '@type': 'PostalAddress',
        streetAddress: '삼성동 10-9 도안빌딩 2층전관',
        addressLocality: '강남구',
        addressRegion: '서울특별시',
        addressCountry: 'KR',
      },
      sameAs: [site.blogUrl, ...(site.kakaoChannelUrl ? [site.kakaoChannelUrl] : [])],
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

  useEffect(() => {
    applyRouteMeta(getRouteMeta(pathname));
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

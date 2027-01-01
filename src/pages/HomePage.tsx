import React from 'react';
import MainVisualSection from '../sections/MainVisualSection';
import StructuredData from '../components/StructuredData';
import DeferredSection from '../components/DeferredSection';
import { site } from '../config/site';

const RegularizationConsultationSection = React.lazy(
  () => import('../sections/RegularizationConsultationSection'),
);
const ProjectSection = React.lazy(() => import('../sections/ProjectSection'));
const BlogToolsSection = React.lazy(() => import('../sections/BlogToolsSection'));
const TimelineSection = React.lazy(() => import('../sections/TimelineSection'));
const AboutSection = React.lazy(() => import('../sections/AboutSection'));
const ContactSection = React.lazy(() => import('../sections/ContactSection'));

const serviceStructuredData = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  '@id': `${site.url}/#legalization-service`,
  name: '위반건축물(불법건축물) 양성화 상담',
  alternateName: [
    '불법건축물 양성화 상담',
    '위반건축물 양성화 설계·세움터 신고',
    '강남구 위반건축물 양성화 상담',
  ],
  serviceType: '위반건축물(불법건축물) 양성화 상담 및 설계·신고',
  category: '특정건축물 정리에 관한 특별조치법 양성화·건축 인허가',
  description:
    '소규모 주거용 위반건축물을 합법으로 정리할 수 있는 특정건축물 정리에 관한 특별조치법(2026년 12월 17일 시행, 신고 기한 2028년 6월 16일)에 따른 무료 사전 검토, 건축사 현장 실측·설계도서·현장조사서 작성, 세움터 신고 및 건축위원회 심의 대응 서비스입니다.',
  url: `${site.url}/#regularization-consultation`,
  termsOfService:
    '건물 주소 또는 지번을 바탕으로 한 초기 대상 여부·건축물대장·토지이용계획 사전 검토 상담은 무료입니다. 상담은 법률 자문이나 사용승인 보장이 아니며, 적용 가능성과 최종 승인 여부는 관계 법령 및 관할기관 심의 결과에 따릅니다.',
  areaServed: [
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
  ],
  provider: {
    '@type': ['Organization', 'LocalBusiness', 'ProfessionalService'],
    '@id': site.organizationId,
    name: site.companyName,
  },
  offers: {
    '@type': 'Offer',
    name: '위반건축물 양성화 무료 사전 검토 상담',
    price: '0',
    priceCurrency: 'KRW',
    description:
      '건물 주소나 지번을 알려 주시면 건축물대장과 토지이용계획을 확인해 특별조치법 신고 대상 여부·절차·필요 서류를 무료로 사전 검토해 드립니다. (현장 실측·설계도서 작성·세움터 신고 대행은 별도 협의)',
    url: `${site.url}/contact`,
    availability: 'https://schema.org/InStock',
    validThrough: '2028-06-16',
  },
  availableChannel: {
    '@type': 'ServiceChannel',
    serviceUrl: `${site.url}/contact`,
    servicePhone: {
      '@type': 'ContactPoint',
      telephone: site.phone,
      contactType: 'customer service',
      areaServed: 'KR',
      availableLanguage: ['Korean'],
    },
    serviceLocation: {
      '@type': 'Place',
      name: site.companyName,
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
    },
  },
  subjectOf: [
    {
      '@type': 'Article',
      name: '불법건축물(위반건축물) 양성화: 대상, 비용, 신고 방법',
      url: `${site.url}/news`,
    },
    {
      '@type': 'Article',
      name: '강남구 위반건축물(불법건축물) 양성화 절차: 구청 자가진단 다음 단계와 조례·주차장 체크리스트',
      url: `${site.url}/blog/gangnam-violation-building-legalization`,
    },
  ],
};

const HomePage: React.FC = () => {
  return (
    <>
      <StructuredData data={serviceStructuredData} />
      <MainVisualSection />
      <DeferredSection
        anchorId="regularization-consultation"
        placeholderClassName="min-h-[700px] bg-ink lg:min-h-[450px]"
      >
        <RegularizationConsultationSection />
      </DeferredSection>
      <DeferredSection
        anchorId="project"
        placeholderClassName="min-h-[2000px] sm:min-h-[1400px]"
      >
        <ProjectSection />
      </DeferredSection>
      <DeferredSection
        anchorId="blog-preview"
        placeholderClassName="min-h-[1200px] md:min-h-[950px]"
      >
        <BlogToolsSection />
      </DeferredSection>
      <DeferredSection
        anchorId="timeline"
        placeholderClassName="min-h-[1100px] md:min-h-[900px]"
      >
        <TimelineSection />
      </DeferredSection>
      <DeferredSection
        anchorId="about"
        placeholderClassName="min-h-[900px] bg-mist md:min-h-[650px]"
      >
        <AboutSection />
      </DeferredSection>
      <DeferredSection
        anchorId="contact"
        placeholderClassName="min-h-[1000px] md:min-h-[750px]"
      >
        <ContactSection />
      </DeferredSection>
    </>
  );
};

export default HomePage;

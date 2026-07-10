import React from 'react';
// Import section components once they are created
import MainVisualSection from '../sections/MainVisualSection';
import RegularizationConsultationSection from '../sections/RegularizationConsultationSection';
import ProjectSection from '../sections/ProjectSection';
import WhatBannerSection from '../sections/WhatBannerSection';
import AboutSection from '../sections/AboutSection';
import ContactSection from '../sections/ContactSection';
import StructuredData from '../components/StructuredData';

const serviceStructuredData = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: '위반건축물 양성화 상담',
  description: '관련 보도에 따르면 위반건축물 정비를 위한 한시적 제도가 2026년 12월 17일 시행 예정입니다. 적용 대상과 절차는 건축물 현황 및 관계 법령에 따라 달라질 수 있으므로 개별 확인이 필요합니다.',
  url: '#regularization-consultation',
  provider: { '@type': 'Organization', name: '을지엔지니어링 종합건축사사무소' },
};



const HomePage: React.FC = () => {
  return (
    <>
      <StructuredData data={serviceStructuredData} />
      <MainVisualSection />
      <RegularizationConsultationSection />
      <ProjectSection />
      <WhatBannerSection />
      <AboutSection />
      <ContactSection />
    </>
  );
};

export default HomePage;

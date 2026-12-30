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
  name: '위반건축물 양성화 상담',
  description: '소규모 주거용 위반건축물을 합법으로 정리할 수 있는 특별조치법이 2026년 12월 17일 시행되었습니다. 신고는 2028년 6월 16일까지이며, 적용 대상과 절차는 건축물 현황에 따라 달라 개별 확인이 필요합니다.',
  url: `${site.url}/#regularization-consultation`,
  provider: { '@type': 'Organization', '@id': site.organizationId, name: site.companyName },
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

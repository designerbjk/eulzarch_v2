import React from 'react';
import RegularizationConsultationSection from './RegularizationConsultationSection';
import ProjectSection from './ProjectSection';
import BlogToolsSection from './BlogToolsSection';
import TimelineSection from './TimelineSection';
import AboutSection from './AboutSection';
import ContactSection from './ContactSection';

/**
 * Bundled into a single lazy chunk for the homepage below-the-fold sections so
 * hydration avoids a 15-request waterfall while non-homepage routes never download it.
 */
const HomeBelowFoldSections: React.FC = () => (
  <>
    <RegularizationConsultationSection />
    <div className="below-fold below-fold-project">
      <ProjectSection />
    </div>
    <div className="below-fold below-fold-blog">
      <BlogToolsSection />
    </div>
    <div className="below-fold below-fold-timeline">
      <TimelineSection />
    </div>
    <div className="below-fold below-fold-about">
      <AboutSection />
    </div>
    <div className="below-fold below-fold-contact">
      <ContactSection />
    </div>
  </>
);

export default HomeBelowFoldSections;

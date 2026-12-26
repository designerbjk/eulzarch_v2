import React from 'react';
import { Link } from 'react-router'; // Changed to react-router-dom
import ProjectCard from '../components/ProjectCard';
import { projects_data } from '../data/Projects_Data';

const featuredProjects = [
  { slug: 'gallery-86', imageSrc: '/images/1.jpg', type: '신축' },
  { slug: 'gallery-22', imageSrc: '/images/2.jpg', type: '신축' },
  { slug: 'gallery-85', imageSrc: '/images/3.png', type: '근린생활시설, 도시형생활주택(단지형연립주택)' },
  { slug: 'gallery-3', imageSrc: '/images/4.jpg', type: '대한예수교 장로회' },
].flatMap(({ slug, ...card }) => {
  const project = projects_data.find((item) => item.slug === slug);
  return project ? [{ ...card, project }] : [];
});

const ProjectSection: React.FC = () => {
  // Function to handle click on the More button
  const handleMoreClick = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <section id="project" aria-labelledby="project-title" className="pt-6 pb-10 md:pt-4 lg:pt-8 bg-gray-50">
      <div className="container mx-auto px-4">
        <div
          className="sec-tit mb-8 text-center md:text-left"
          data-aos="fade-right"
          data-aos-offset="300"
          data-aos-duration="1000"
          data-aos-easing="ease-in-sine"
        >
          {/* Decorative span, can be styled with Tailwind or CSS */}
          <span className="block w-10 h-1 bg-blue-600 mb-2 mx-auto md:mx-0"></span>
          <div className="h3-tit">
            <h3 id="project-title" className="text-3xl font-bold text-gray-800">PROJECT</h3>
            <p className="text-gray-600">(주)을지와 500개 이상의 업체가 함께 했습니다.</p>
          </div>
        </div>
        <div className="inner">
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProjects.map((card) => (
              <ProjectCard
                key={card.project.id}
                {...card}
                aosData={{ animation: "fade-up" }}
              />
            ))}
          </ul>
        </div>
        <div className="more-btn text-center mt-8">
          <Link
            to="/project/gallery"
            className="inline-block px-6 py-3 bg-blue-600 text-white font-semibold rounded-md hover:bg-blue-700 transition-colors"
            onClick={handleMoreClick}
          >
            MORE <span className="visually-hidden"> 프로젝트 더보기</span>
            {/* Decorative div/span, can be styled or removed */}
            {/* <div><span></span></div> */}
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ProjectSection;
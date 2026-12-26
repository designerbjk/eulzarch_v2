import React from 'react';
import { Link } from 'react-router';
import { linkClass } from '../components/styles';
import { categoryToSlug } from '../data/Projects_Data';
import { getProjectPhotos, projectCategories, projectDisplays } from '../data/projectDisplay';

/** 용도별 대표 사진: [사례 번호, 사진 순서] */
const covers: Record<(typeof projectCategories)[number], [string, number]> = {
  '산업시설/기타': ['74', 1],
  '주상복합/공동주택': ['24', 0],
  '일반상업분야/업무시설': ['41', 0],
  종교시설: ['10', 0],
  인테리어: ['80', 0],
};

const ProjectSection: React.FC = () => (
  <section id="project" aria-labelledby="project-title" className="scroll-mt-20 pt-16 md:pt-28">
    <div className="shell">
      <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-3">
        <h2 id="project-title" className="section-title">용도별 설계사례</h2>
        <Link to="/project/gallery" className={linkClass}>전체 {projectDisplays.length}건 보기</Link>
      </div>
      <ul className="mt-8 grid gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-6">
        {projectCategories.map((category, index) => {
          const [projectId, photoIndex] = covers[category];
          const photo = getProjectPhotos(projectId)[photoIndex];
          const count = projectDisplays.filter(({ project }) => project.category === category).length;

          return (
            <li key={category} className={index < 2 ? 'lg:col-span-3' : 'lg:col-span-2'}>
              <Link to={`/project/gallery?type=${categoryToSlug[category]}`} className="group block">
                <img
                  src={photo.src}
                  srcSet={photo.srcSet}
                  sizes={index < 2 ? '(min-width: 640px) 48vw, 100vw' : '(min-width: 1024px) 32vw, (min-width: 640px) 48vw, 100vw'}
                  width={photo.width}
                  height={photo.height}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  className={`w-full bg-mist object-cover ${index < 2 ? 'aspect-[3/2]' : 'aspect-[4/3]'}`}
                />
                <span className="mt-4 flex items-baseline justify-between gap-4 text-lg">
                  <span className="font-semibold group-hover:underline group-hover:decoration-1 group-hover:underline-offset-4">{category}</span>
                  <span className="shrink-0 tabular-nums text-graphite">{count}건</span>
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  </section>
);

export default ProjectSection;

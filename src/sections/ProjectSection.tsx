import React from 'react';
import { Link } from 'react-router';
import { linkClass } from '../components/styles';
import { categoryToSlug } from '../data/Projects_Data';
import { projectCategories, projectDisplays } from '../data/projectDisplay';

/** 용도별 대표 사진: public/project_covers/{id}-{400,720,1080}.{avif,webp} */
const covers: Record<(typeof projectCategories)[number], { id: string; width: number; height: number }> = {
  '산업시설/기타': { id: '74', width: 1230, height: 868 },
  '주상복합/공동주택': { id: '24', width: 1230, height: 870 },
  '일반상업분야/업무시설': { id: '41', width: 1230, height: 867 },
  종교시설: { id: '10', width: 1230, height: 868 },
  인테리어: { id: '80', width: 1230, height: 922 },
};

const coverSrcSet = (id: string, ext: 'avif' | 'webp') =>
  `/project_covers/${id}-400.${ext} 400w, /project_covers/${id}-720.${ext} 720w, /project_covers/${id}-1080.${ext} 1080w`;

const ProjectSection: React.FC = () => (
  <section id="project" aria-labelledby="project-title" className="scroll-mt-20 pt-16 md:pt-28">
    <div className="shell">
      <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-3">
        <h2 id="project-title" className="section-title">용도별 설계사례</h2>
        <Link to="/project/gallery" className={linkClass}>전체 {projectDisplays.length}건 보기</Link>
      </div>
      <ul className="mt-8 grid gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-6">
        {projectCategories.map((category, index) => {
          const cover = covers[category];
          const count = projectDisplays.filter(({ project }) => project.category === category).length;
          const sizes =
            index < 2
              ? '(min-width: 640px) 48vw, calc(100vw - 40px)'
              : '(min-width: 1024px) 32vw, (min-width: 640px) 48vw, calc(100vw - 40px)';

          return (
            <li key={category} className={index < 2 ? 'lg:col-span-3' : 'lg:col-span-2'}>
              <Link to={`/project/gallery?type=${categoryToSlug[category]}`} className="group block">
                <picture className="block">
                  <source type="image/avif" srcSet={coverSrcSet(cover.id, 'avif')} sizes={sizes} />
                  <img
                    src={`/project_covers/${cover.id}-1080.webp`}
                    srcSet={coverSrcSet(cover.id, 'webp')}
                    sizes={sizes}
                    width={cover.width}
                    height={cover.height}
                    alt=""
                    loading="lazy"
                    fetchPriority="low"
                    decoding="async"
                    className={`w-full bg-mist object-cover ${index < 2 ? 'aspect-[3/2]' : 'aspect-[4/3]'}`}
                  />
                </picture>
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

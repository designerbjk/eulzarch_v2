import React, { useState } from 'react';
import { Link } from 'react-router';
import { projectDisplays, type ProjectDisplay } from '../data/projectDisplay';

const periods: Array<[number, number]> = [
  [2020, 2026],
  [2015, 2019],
  [2010, 2014],
  [2005, 2009],
  [2000, 2004],
  [1985, 1999],
];

const dated = projectDisplays
  .filter((item): item is ProjectDisplay & { year: number } => item.year !== undefined)
  .sort((left, right) => right.year - left.year);

/** 연도가 적힌 사례 전체를 작은 사진으로 늘어놓은 연표. */
const TimelineSection: React.FC = () => {
  const [pointed, setPointed] = useState<ProjectDisplay | null>(null);

  return (
    <section id="timeline" aria-labelledby="timeline-title" className="py-16 md:py-28">
      <div className="shell">
        <h2 id="timeline-title" className="section-title">1985년부터 2026년까지</h2>
        <p className="mt-3 min-h-7 leading-7 text-graphite">
          {pointed ? `${pointed.year} ${pointed.name}` : `연도가 기록된 사례 ${dated.length}건입니다. 사진을 누르면 상세 내용을 볼 수 있습니다.`}
        </p>
        <div className="mt-8 border-b border-line" onMouseLeave={() => setPointed(null)}>
          {periods.map(([from, to]) => {
            const works = dated.filter(({ year }) => year >= from && year <= to);

            return (
              <div key={from} className="grid gap-3 border-t border-line py-4 md:grid-cols-[10rem_1fr] md:gap-6">
                <h3 className="flex items-baseline gap-3 tabular-nums md:block">
                  <span className="font-semibold">{from}–{to}</span>
                  <span className="text-sm text-graphite md:mt-1 md:block">{works.length}건</span>
                </h3>
                <ul className="flex flex-wrap gap-1">
                  {works.map((work) => (
                    <li key={work.project.id}>
                      <Link
                        to={work.path}
                        onMouseEnter={() => setPointed(work)}
                        onFocus={() => setPointed(work)}
                        onBlur={() => setPointed(null)}
                        className="block"
                      >
                        <img
                          src={`/project_img/optimized/${work.project.id}-96.webp`}
                          srcSet={`/project_img/optimized/${work.project.id}-96.webp 96w, /project_img/optimized/${work.project.id}-144.webp 144w, /project_img/optimized/${work.project.id}-320.webp 320w`}
                          sizes="(min-width: 768px) 72px, 52px"
                          alt={`${work.year} ${work.name}`}
                          width={96}
                          height={96}
                          loading="lazy"
                          fetchPriority="low"
                          decoding="async"
                          className="h-[52px] w-[52px] bg-mist object-cover transition-opacity hover:opacity-70 md:h-[72px] md:w-[72px]"
                        />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default TimelineSection;

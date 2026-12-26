import { useState, useSyncExternalStore } from 'react';
import { Link, useSearchParams } from 'react-router';
import { LayoutGrid, List } from 'lucide-react';
import { categoryToSlug } from '../data/Projects_Data';
import { projectCategories, projectDisplays, thumbnailSrcSet } from '../data/projectDisplay';

const filters = [
  { label: '전체', slug: 'all', count: projectDisplays.length },
  ...projectCategories.map((category) => ({
    label: category,
    slug: categoryToSlug[category],
    count: projectDisplays.filter(({ project }) => project.category === category).length,
  })),
];

const noSubscription = () => () => {};

export const ProjectGallery = () => {
  const [searchParams] = useSearchParams();
  const [view, setView] = useState<'photos' | 'list'>('photos');
  // The prerendered HTML always lists every project, so ?type= applies only after hydration.
  const isHydrated = useSyncExternalStore(noSubscription, () => true, () => false);

  const requestedType = isHydrated ? searchParams.get('type') : null;
  const currentFilter = filters.find(({ slug }) => slug === requestedType) ?? filters[0];
  const works = projectDisplays.filter(
    ({ project }) => currentFilter.slug === 'all' || project.category === currentFilter.label,
  );

  return (
    <div className="shell pb-24 pt-10 md:pt-16">
      <h1 className="page-title">설계사례</h1>
      <p className="mt-4 leading-7 text-graphite">(주)을지와 500개 이상의 업체가 함께 했습니다.</p>

      <div className="mt-10 flex flex-wrap items-end justify-between gap-x-8 gap-y-4 border-b border-line pb-4">
        <nav aria-label="용도별 보기">
          <ul className="flex flex-wrap gap-x-6 gap-y-1">
            {filters.map(({ label, slug, count }) => {
              const isCurrent = slug === currentFilter.slug;
              return (
                <li key={slug}>
                  <Link
                    to={slug === 'all' ? '/project/gallery' : `/project/gallery?type=${slug}`}
                    replace
                    preventScrollReset
                    aria-current={isCurrent ? 'true' : undefined}
                    className={`inline-flex min-h-11 items-center gap-1.5 hover:text-ink ${isCurrent ? 'font-semibold text-ink' : 'text-graphite'}`}
                  >
                    <span className={isCurrent ? 'underline decoration-2 underline-offset-8' : ''}>{label}</span>
                    <span className="text-sm font-normal tabular-nums">{count}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
        <div role="group" aria-label="보기 방식" className="flex">
          {([['photos', '사진', LayoutGrid], ['list', '목록', List]] as const).map(([id, label, Icon]) => (
            <button
              key={id}
              type="button"
              aria-pressed={view === id}
              onClick={() => setView(id)}
              className={`inline-flex min-h-11 items-center gap-2 px-3 text-[15px] ${view === id ? 'font-semibold text-ink' : 'text-graphite hover:text-ink'}`}
            >
              <Icon aria-hidden="true" size={18} strokeWidth={view === id ? 2.25 : 1.75} />
              {label}
            </button>
          ))}
        </div>
      </div>

      {view === 'photos' ? (
        <ul className="mt-8 grid grid-cols-2 gap-x-4 gap-y-9 md:grid-cols-3 md:gap-x-5 md:gap-y-12 xl:grid-cols-4">
          {works.map(({ project, year, name, size, path }, index) => (
            <li key={project.id}>
              <Link to={path} className="group block">
                <img
                  src={project.imageUrl}
                  srcSet={thumbnailSrcSet(project.id)}
                  sizes="(min-width: 1280px) 370px, (min-width: 768px) 32vw, 48vw"
                  alt=""
                  width={790}
                  height={790}
                  loading={index < 4 ? 'eager' : 'lazy'}
                  fetchPriority={index === 0 ? 'high' : 'auto'}
                  decoding="async"
                  className="aspect-square w-full bg-mist object-cover"
                />
                <h2 className="mt-3 font-semibold leading-6 group-hover:underline group-hover:decoration-1 group-hover:underline-offset-4 md:text-lg md:leading-7">{name}</h2>
                <p className="mt-1 text-sm leading-6 text-graphite">
                  {[year, size].filter(Boolean).join(' · ')}
                </p>
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <ul className="mt-2">
          {works.map(({ project, year, name, size, path }) => (
            <li key={project.id} className="border-b border-line">
              <Link to={path} className="group grid grid-cols-[3.5rem_1fr] gap-x-4 py-3 leading-7 hover:bg-mist md:grid-cols-[5rem_1fr_13rem_22rem] md:gap-x-6">
                <span className="tabular-nums text-graphite">{year}</span>
                <span className="font-semibold">{name}</span>
                <span className="col-start-2 text-sm leading-7 text-graphite md:col-start-auto">{project.category}</span>
                <span className="col-start-2 text-sm leading-7 text-graphite md:col-start-auto">{size}</span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

import React from 'react';
import { Link, useParams } from 'react-router';
import { postPath } from '../data/posts';
import { categoryToSlug } from '../data/Projects_Data';
import { projectDisplays, thumbnailSrcSet, type ProjectDisplay } from '../data/projectDisplay';
import { getProjectPhotos } from '../data/projectPhotos';
import { getProjectPosts } from '../data/projectPosts';
import { linkClass, primaryButtonClass, secondaryButtonClass } from './styles';

const NeighborLink: React.FC<{ item?: ProjectDisplay; label: string; align?: 'right' }> = ({ item, label, align }) =>
  item ? (
    <Link to={item.path} className={`group block ${align === 'right' ? 'sm:text-right' : ''}`}>
      <span className="text-sm text-graphite">{label}</span>
      <span className="mt-1 block font-semibold leading-7 group-hover:underline group-hover:decoration-1 group-hover:underline-offset-4">{item.name}</span>
    </Link>
  ) : (
    <span />
  );

const ProjectDetails: React.FC = () => {
  const { projectSlug } = useParams<{ projectSlug: string }>();
  const index = projectDisplays.findIndex(({ project }) => project.slug === projectSlug);
  const display = projectDisplays[index];

  if (!display) {
    return (
      <div className="shell min-h-[50vh] py-20">
        <h1 className="page-title">프로젝트를 찾을 수 없습니다</h1>
        <p className="mt-4 text-graphite">요청하신 프로젝트가 존재하지 않거나 이동되었습니다.</p>
        <Link to="/project/gallery" className={`mt-8 ${primaryButtonClass}`}>설계사례 목록</Link>
      </div>
    );
  }

  const { project, name, year, size } = display;
  const { details, category } = project;
  const [cover, ...photos] = getProjectPhotos(project.id);
  const specifications = details?.specifications ?? [
    ...(year ? [{ label: '연도', value: String(year) }] : []),
    ...(size ? [{ label: '규모', value: size }] : []),
  ];

  return (
    <article className="shell pb-20 pt-8 md:pt-12">
      <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
        <header className="lg:sticky lg:top-28 lg:col-span-4 lg:self-start">
          <p className="text-[15px]">
            <Link to={`/project/gallery?type=${categoryToSlug[category]}`} className={linkClass}>{category}</Link>
          </p>
          <h1 className="mt-4 text-balance text-[1.75rem] font-semibold leading-[1.35] tracking-[-0.02em] md:text-4xl md:leading-[1.3]">{name}</h1>

          {specifications.length > 0 && (
            <dl className="mt-8 border-t border-ink">
              {specifications.map(({ label, value }) => (
                <div key={label} className="grid grid-cols-[6.5rem_1fr] gap-4 border-b border-line py-2.5 text-[15px] leading-7">
                  <dt className="text-graphite">{label}</dt>
                  <dd className="tabular-nums">{value}</dd>
                </div>
              ))}
            </dl>
          )}

          {details?.document && (
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={details.document.url}
                target="_blank"
                rel="noreferrer"
                aria-label={`${details.document.label} PDF 새 탭에서 보기`}
                className={primaryButtonClass}
              >
                설계개요 PDF 보기
              </a>
              <a
                href={details.document.url}
                download
                aria-label={`${details.document.label} PDF 다운로드`}
                className={secondaryButtonClass}
              >
                다운로드
              </a>
            </div>
          )}
        </header>

        <div className="space-y-5 lg:col-span-8">
          {cover ? (
            <img
              src={cover.src}
              srcSet={cover.srcSet}
              sizes="(min-width: 1024px) 64vw, 100vw"
              alt={`${project.title} 전경`}
              width={cover.width}
              height={cover.height}
              fetchPriority="high"
              decoding="async"
              className="mx-auto h-auto max-h-[88svh] w-auto max-w-full bg-mist lg:mx-0"
            />
          ) : (
            <img
              src={project.imageUrl}
              srcSet={thumbnailSrcSet(project.id)}
              sizes="(min-width: 1024px) 64vw, 100vw"
              alt={`${project.title} 전경`}
              width={790}
              height={790}
              fetchPriority="high"
              decoding="async"
              className="h-auto w-full bg-mist"
            />
          )}

          {details?.videoUrl && (
            <video controls preload="metadata" className="w-full bg-black" aria-label={`${project.title} 영상`}>
              <source src={details.videoUrl} />
              브라우저에서 영상을 재생할 수 없습니다.
            </video>
          )}

          {photos.length > 0 && (
            <div className="gap-x-5 md:columns-2">
              {photos.map((photo, photoIndex) => (
                <img
                  key={photo.src}
                  src={photo.src}
                  srcSet={photo.srcSet}
                  sizes="(min-width: 1024px) 32vw, (min-width: 768px) 48vw, 100vw"
                  width={photo.width}
                  height={photo.height}
                  alt={`${project.title} 상세 사진 ${photoIndex + 2}`}
                  loading="lazy"
                  decoding="async"
                  className="mb-5 h-auto w-full break-inside-avoid bg-mist"
                />
              ))}
            </div>
          )}
        </div>
      </div>

      <section aria-labelledby="project-posts-title" className="mt-16 border-t border-line pt-8">
        <h2 id="project-posts-title" className="text-2xl font-semibold">함께 볼 안내 글</h2>
        <ul className="mt-6 grid gap-8 md:grid-cols-3">
          {getProjectPosts(project).map((post) => (
            <li key={post.slug}>
              <h3 className="text-balance text-lg font-semibold leading-7">
                <Link to={postPath(post)} className={linkClass}>{post.title}</Link>
              </h3>
              <p className="mt-2 leading-7 text-graphite">{post.description}</p>
            </li>
          ))}
        </ul>
      </section>

      <nav aria-label="다른 설계사례" className="mt-16 grid gap-6 border-t border-line pt-8 sm:grid-cols-[1fr_auto_1fr] sm:items-start">
        <NeighborLink item={projectDisplays[index - 1]} label="이전 사례" />
        <Link to="/project/gallery" className={`order-last sm:order-none ${linkClass}`}>설계사례 목록</Link>
        <NeighborLink item={projectDisplays[index + 1]} label="다음 사례" align="right" />
      </nav>
    </article>
  );
};

export default ProjectDetails;

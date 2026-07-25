import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router';
import { projects_data } from '../data/Projects_Data';

interface ResponsiveImageSource {
  src: string;
  width: number;
}

interface ProjectImage {
  altIndex: number;
  width: number;
  height: number;
  sources: ResponsiveImageSource[];
}

interface ProjectImageManifest {
  images: ProjectImage[];
}

const INITIAL_IMAGE_COUNT = 4;
const IMAGE_BATCH_SIZE = 6;

const ProjectDetails: React.FC = () => {
  const { projectSlug } = useParams<{ projectSlug: string }>();
  const project = projects_data.find((item) => item.slug === projectSlug);
  const [images, setImages] = useState<ProjectImage[]>([]);
  const [visibleImageCount, setVisibleImageCount] = useState(INITIAL_IMAGE_COUNT);
  const [loadingImages, setLoadingImages] = useState(Boolean(project));

  useEffect(() => {
    const controller = new AbortController();

    if (!project) {
      setImages([]);
      setLoadingImages(false);
      return () => controller.abort();
    }

    setImages([]);
    setVisibleImageCount(INITIAL_IMAGE_COUNT);
    setLoadingImages(true);

    fetch(`/sub_images/${project.id}/manifest.json`, { signal: controller.signal })
      .then((response) => {
        if (response.status === 404) return { images: [] };
        if (!response.ok) throw new Error(`Image manifest request failed: ${response.status}`);

        return response.json() as Promise<ProjectImageManifest>;
      })
      .then((manifest) => {
        setImages(manifest.images);
      })
      .catch((error: unknown) => {
        if (controller.signal.aborted) return;
        console.error('프로젝트 이미지를 불러오지 못했습니다.', error);
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setLoadingImages(false);
        }
      });

    return () => controller.abort();
  }, [project]);

  if (!project) {
    return (
      <div className="container mx-auto min-h-[40vh] px-4 py-16 text-center">
        <h1 className="mb-4 text-2xl font-bold text-gray-900">프로젝트를 찾을 수 없습니다</h1>
        <p className="text-gray-600">요청하신 프로젝트가 존재하지 않거나 이동되었습니다.</p>
        <Link
          to="/project/gallery"
          className="mt-6 inline-flex rounded-md bg-blue-700 px-5 py-3 font-semibold text-white transition hover:bg-blue-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2"
        >
          프로젝트 목록으로
        </Link>
      </div>
    );
  }

  return (
    <article className="bg-gray-50 pb-16">
      <header className="bg-white">
        <div className="container mx-auto px-4 pb-8 pt-10 md:pb-12 md:pt-14">
          <p className="mb-3 text-sm font-semibold tracking-wide text-blue-700">{project.category}</p>
          <h1 className="max-w-5xl break-keep text-3xl font-bold leading-tight text-gray-900 md:text-5xl">
            {project.title}
          </h1>
          {project.description && (
            <p className="mt-4 text-base text-gray-600 md:text-lg">{project.description}</p>
          )}
        </div>
      </header>

      <div className="container mx-auto space-y-12 px-4 py-8 md:space-y-16 md:py-12">
        {project.imageUrl && (
          <figure className="overflow-hidden rounded-xl bg-gray-200 shadow-sm">
            <img
              src={project.imageUrl}
              srcSet={[
                `/project_img/optimized/${project.id}-320.webp 320w`,
                `/project_img/optimized/${project.id}-640.webp 640w`,
                `/project_img/optimized/${project.id}-790.webp 790w`,
              ].join(', ')}
              sizes="(min-width: 1280px) 1216px, calc(100vw - 2rem)"
              alt={`${project.title} 전경`}
              width="790"
              height="593"
              fetchPriority="high"
              decoding="async"
              className="aspect-[4/3] w-full object-cover md:max-h-[760px]"
            />
          </figure>
        )}

        {project.details && (
          <section aria-labelledby="project-overview-heading">
            <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <h2 id="project-overview-heading" className="text-2xl font-bold text-gray-900 md:text-3xl">
                프로젝트 개요
              </h2>
              {project.details.document && (
                <div className="flex flex-wrap gap-3">
                  <a
                    href={project.details.document.url}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`${project.details.document.label} PDF 새 탭에서 보기`}
                    className="inline-flex rounded-md border border-blue-700 px-4 py-2 text-sm font-semibold text-blue-700 transition hover:bg-blue-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2"
                  >
                    설계개요 PDF 보기
                  </a>
                  <a
                    href={project.details.document.url}
                    download
                    aria-label={`${project.details.document.label} PDF 다운로드`}
                    className="inline-flex rounded-md bg-blue-700 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2"
                  >
                    PDF 다운로드
                  </a>
                </div>
              )}
            </div>

            <dl className="grid gap-px overflow-hidden rounded-xl border border-gray-200 bg-gray-200 sm:grid-cols-2">
              {project.details.specifications.map((specification) => (
                <div
                  key={specification.label}
                  className="bg-white px-5 py-4 md:px-6 md:py-5"
                >
                  <dt className="mb-1 text-sm font-semibold text-blue-700">{specification.label}</dt>
                  <dd className="break-keep text-base leading-relaxed text-gray-800">{specification.value}</dd>
                </div>
              ))}
            </dl>
          </section>
        )}

        {project.details?.videoUrl && (
          <section aria-labelledby="project-video-heading">
            <h2 id="project-video-heading" className="mb-6 text-2xl font-bold text-gray-900 md:text-3xl">
              프로젝트 영상
            </h2>
            <video controls preload="metadata" className="w-full rounded-xl bg-black">
              <source src={project.details.videoUrl} />
              브라우저에서 영상을 재생할 수 없습니다.
            </video>
          </section>
        )}

        <section aria-labelledby="project-gallery-heading">
          <h2 id="project-gallery-heading" className="mb-6 text-2xl font-bold text-gray-900 md:text-3xl">
            프로젝트 사진
          </h2>
          {loadingImages ? (
            <p role="status" className="rounded-xl bg-white px-5 py-8 text-center text-gray-500">
              사진을 불러오는 중입니다…
            </p>
          ) : images.length > 0 ? (
            <>
              <div className="columns-1 gap-x-6 md:columns-2">
                {images.slice(0, visibleImageCount).map((image) => {
                  const fallbackSource = image.sources.at(-1);
                  if (!fallbackSource) return null;

                  return (
                    <figure
                      key={fallbackSource.src}
                      className="mb-6 break-inside-avoid-column overflow-hidden rounded-xl bg-gray-200 shadow-sm"
                    >
                      <img
                        src={fallbackSource.src}
                        srcSet={image.sources
                          .map((source) => `${source.src} ${source.width}w`)
                          .join(', ')}
                        sizes="(min-width: 768px) calc(50vw - 2.5rem), calc(100vw - 2rem)"
                        width={image.width}
                        height={image.height}
                        alt={`${project.title} 상세 사진 ${image.altIndex}`}
                        loading="lazy"
                        decoding="async"
                        className="block h-auto w-full"
                      />
                    </figure>
                  );
                })}
              </div>
              {visibleImageCount < images.length && (
                <div className="mt-2 text-center">
                  <button
                    type="button"
                    onClick={() => {
                      setVisibleImageCount((count) => Math.min(count + IMAGE_BATCH_SIZE, images.length));
                    }}
                    className="rounded-md border border-blue-700 bg-white px-6 py-3 font-semibold text-blue-700 transition hover:bg-blue-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2"
                  >
                    더 많은 사진 보기 ({Math.min(IMAGE_BATCH_SIZE, images.length - visibleImageCount)}장)
                  </button>
                </div>
              )}
            </>
          ) : (
            <p className="rounded-xl bg-white px-5 py-8 text-center text-gray-500">
              등록된 상세 사진이 없습니다.
            </p>
          )}
        </section>

        <nav aria-label="프로젝트 상세 탐색" className="border-t border-gray-300 pt-8">
          <Link
            to="/project/gallery"
            className="inline-flex items-center font-semibold text-blue-700 transition hover:text-blue-900 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-4"
          >
            <span aria-hidden="true" className="mr-2">←</span>
            프로젝트 목록으로 돌아가기
          </Link>
        </nav>
      </div>
    </article>
  );
};

export default ProjectDetails;

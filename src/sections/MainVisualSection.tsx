import React, { useState } from 'react';
import { Link } from 'react-router';

interface HeroWork {
  id: string;
  slug: string;
  use: string;
  name: string;
  year: number;
  image: {
    src: string;
    srcSet: string;
    avifSrcSet?: string;
    width: number;
    height: number;
  };
}

const HERO_SIZES =
  '(min-width: 1024px) 64vw, (min-width: 768px) calc((100vw - 80px) * 0.6), (min-width: 640px) calc((100vw - 40px) * 0.6), calc((100vw - 40px) * 0.86)';

/** 첫 화면의 대표 작품. 주 번들에 프로젝트 전체 데이터(Projects_Data·projectImages)를 끌어오지 않도록 직접 정의한다. */
const works: HeroWork[] = [
  {
    id: '86',
    slug: 'gallery-86',
    use: '문화',
    name: '류경희 아트갤러리하우스',
    year: 2018,
    image: {
      src: '/hero/gallery-86-1154.webp',
      srcSet:
        '/hero/gallery-86-400.webp 400w, /hero/gallery-86-640.webp 640w, /hero/gallery-86-800.webp 800w, /hero/gallery-86-1154.webp 1154w',
      avifSrcSet:
        '/hero/gallery-86-400.avif 400w, /hero/gallery-86-640.avif 640w, /hero/gallery-86-800.avif 800w, /hero/gallery-86-1154.avif 1154w',
      width: 1154,
      height: 1113,
    },
  },
  {
    id: '91',
    slug: 'yeoju-logistics-center-91',
    use: '물류',
    name: '여주 걸은리 물류센터',
    year: 2026,
    image: {
      src: '/sub_images/91/image_1-1280.webp',
      srcSet: '/sub_images/91/image_1-640.webp 640w, /sub_images/91/image_1-1280.webp 1280w',
      width: 1280,
      height: 960,
    },
  },
  {
    id: '7',
    slug: 'gallery-7',
    use: '근생',
    name: '대장동 자동차관련시설',
    year: 2022,
    image: {
      src: '/sub_images/7/image_1-745.webp',
      srcSet: '/sub_images/7/image_1-640.webp 640w, /sub_images/7/image_1-745.webp 745w',
      width: 745,
      height: 640,
    },
  },
  {
    id: '3',
    slug: 'gallery-3',
    use: '종교',
    name: '와동제일교회',
    year: 2010,
    image: {
      src: '/sub_images/3/image_1-1230.webp',
      srcSet: '/sub_images/3/image_1-640.webp 640w, /sub_images/3/image_1-1230.webp 1230w',
      width: 1230,
      height: 868,
    },
  },
  {
    id: '44',
    slug: 'gallery-44',
    use: '숙박',
    name: '임페리얼펠리스호텔 세부리조트',
    year: 2010,
    image: {
      src: '/sub_images/44/image_1-1230.webp',
      srcSet: '/sub_images/44/image_1-640.webp 640w, /sub_images/44/image_1-1230.webp 1230w',
      width: 1230,
      height: 923,
    },
  },
  {
    id: '65',
    slug: 'gallery-65',
    use: '연구',
    name: '삼성종합기술원',
    year: 1988,
    image: {
      src: '/sub_images/65/image_2-729.webp',
      srcSet: '/sub_images/65/image_2-640.webp 640w, /sub_images/65/image_2-729.webp 729w',
      width: 729,
      height: 583,
    },
  },
];

const MainVisualSection: React.FC = () => {
  const [active, setActive] = useState(0);
  // Desktop mounts only the hovered/focused slide on demand; mobile touch/scroll reveals all carousel slides.
  const [loadedSlides, setLoadedSlides] = useState<number[]>([0]);
  const [showAll, setShowAll] = useState(false);

  const ensureSlideLoaded = (index: number) => {
    setLoadedSlides((prev) => (prev.includes(index) ? prev : [...prev, index]));
  };

  const revealAll = () => {
    if (!showAll) setShowAll(true);
  };

  return (
    <section
      id="main-visual"
      aria-labelledby="main-visual-title"
      className="relative lg:flex lg:h-[calc(100svh-72px)] lg:max-h-[860px] lg:min-h-[620px] lg:flex-col"
    >
      <div className="px-5 pb-8 pt-10 md:px-10 lg:w-[36%] lg:pb-0 lg:pl-[max(2.5rem,calc((100vw-1600px)/2+2.5rem))] lg:pr-8 lg:pt-14">
        <h2
          id="main-visual-title"
          className="text-[2rem] font-semibold leading-[1.3] tracking-[-0.025em] md:text-[2.75rem] lg:text-[clamp(2rem,2.9vw,3rem)]"
        >
          물류센터부터
          <br />
          교회, 사옥, 호텔까지
          <br />
          설계하고 감리합니다
        </h2>
        <p className="mt-5 max-w-md leading-7 text-graphite">
          1985년 전시관부터 2026년 여주 물류센터까지, 을지의 건축설계 사례 87건을 볼 수 있습니다.
        </p>
      </div>

      {/* Phones swipe through the photos. On wide screens the same list becomes an index
          on the left, and the photo of the pointed row fills the right side. */}
      <ol
        onTouchStart={revealAll}
        onScroll={revealAll}
        className="flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 pb-8 [scrollbar-width:none] md:px-10 lg:mt-auto lg:block lg:w-[36%] lg:overflow-visible lg:pb-10 lg:pl-[max(2.5rem,calc((100vw-1600px)/2+2.5rem))] lg:pr-8"
      >
        {works.map((work, index) => (
          <li key={work.id} className="w-[86%] shrink-0 snap-center sm:w-[60%] lg:w-auto">
            <Link
              to={`/project/gallery/${work.slug}`}
              onMouseEnter={() => {
                ensureSlideLoaded(index);
                setActive(index);
              }}
              onFocus={() => {
                ensureSlideLoaded(index);
                setActive(index);
              }}
              className="block"
            >
              <span
                className={`block aspect-[4/3] overflow-hidden bg-mist transition-opacity duration-300 lg:absolute lg:inset-y-0 lg:right-0 lg:aspect-auto lg:w-[64%] ${
                  index === active ? 'lg:opacity-100' : 'lg:pointer-events-none lg:opacity-0'
                }`}
              >
                {(index === 0 || showAll || loadedSlides.includes(index)) && (
                  work.image.avifSrcSet ? (
                    <picture className="block h-full w-full">
                      <source type="image/avif" srcSet={work.image.avifSrcSet} sizes={HERO_SIZES} />
                      <img
                        src={work.image.src}
                        srcSet={work.image.srcSet}
                        sizes={HERO_SIZES}
                        width={work.image.width}
                        height={work.image.height}
                        alt={`${work.year}년 ${work.name}`}
                        loading="eager"
                        fetchPriority="high"
                        decoding="async"
                        className="h-full w-full object-cover"
                      />
                    </picture>
                  ) : (
                    <img
                      src={work.image.src}
                      srcSet={work.image.srcSet}
                      sizes={HERO_SIZES}
                      width={work.image.width}
                      height={work.image.height}
                      alt={`${work.year}년 ${work.name}`}
                      loading="lazy"
                      fetchPriority="auto"
                      decoding="async"
                      className="h-full w-full object-cover"
                    />
                  )
                )}
              </span>
              <span
                className={`flex items-baseline gap-4 border-b py-3 text-[15px] transition-colors lg:border-t lg:border-b-0 ${
                  index === active ? 'border-ink text-ink lg:font-semibold' : 'border-line text-ink lg:text-graphite'
                }`}
              >
                <span className="w-9 shrink-0 text-sm">{work.use}</span>
                <span className="min-w-0 flex-1">{work.name}</span>
                <span className="shrink-0 text-sm tabular-nums">{work.year}</span>
              </span>
            </Link>
          </li>
        ))}
      </ol>
    </section>
  );
};

export default MainVisualSection;

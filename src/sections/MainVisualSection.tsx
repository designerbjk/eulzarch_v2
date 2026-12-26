import React, { useEffect, useState } from 'react';
import { Link } from 'react-router';
import { getProjectPhotos } from '../data/projectDisplay';

/** 첫 화면의 대표 작품. 사진 번호는 상세 페이지의 사진 순서와 같다(0부터). */
const works = [
  { id: '86', photo: 1, slug: 'gallery-86', use: '문화', name: '류경희 아트갤러리하우스', year: 2018 },
  { id: '91', photo: 0, slug: 'yeoju-logistics-center-91', use: '물류', name: '여주 걸은리 물류센터', year: 2026 },
  { id: '7', photo: 0, slug: 'gallery-7', use: '근생', name: '대장동 자동차관련시설', year: 2022 },
  { id: '3', photo: 0, slug: 'gallery-3', use: '종교', name: '와동제일교회', year: 2010 },
  { id: '44', photo: 0, slug: 'gallery-44', use: '숙박', name: '임페리얼펠리스호텔 세부리조트', year: 2010 },
  { id: '65', photo: 1, slug: 'gallery-65', use: '연구', name: '삼성종합기술원', year: 1988 },
].map((work) => ({ ...work, image: getProjectPhotos(work.id)[work.photo] }));

/** The first photo decides how fast the page appears, so it has its own sizes (preloaded in index.html). */
works[0].image = {
  ...works[0].image,
  src: '/hero/gallery-86-1154.webp',
  srcSet: '/hero/gallery-86-480.webp 480w, /hero/gallery-86-800.webp 800w, /hero/gallery-86-1154.webp 1154w',
};

const MainVisualSection: React.FC = () => {
  const [active, setActive] = useState(0);
  // The other photos wait until the page has loaded, so they never delay the first one.
  const [showAll, setShowAll] = useState(false);

  useEffect(() => {
    const show = () => setShowAll(true);
    if (document.readyState === 'complete') {
      const timer = window.setTimeout(show, 0);
      return () => window.clearTimeout(timer);
    }
    window.addEventListener('load', show, { once: true });
    return () => window.removeEventListener('load', show);
  }, []);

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
      <ol className="flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 pb-8 [scrollbar-width:none] md:px-10 lg:mt-auto lg:block lg:w-[36%] lg:overflow-visible lg:pb-10 lg:pl-[max(2.5rem,calc((100vw-1600px)/2+2.5rem))] lg:pr-8">
        {works.map((work, index) => (
          <li key={work.id} className="w-[86%] shrink-0 snap-center sm:w-[60%] lg:w-auto">
            <Link
              to={`/project/gallery/${work.slug}`}
              onMouseEnter={() => setActive(index)}
              onFocus={() => setActive(index)}
              className="block"
            >
              <span
                className={`block aspect-[4/3] overflow-hidden bg-mist transition-opacity duration-300 lg:absolute lg:inset-y-0 lg:right-0 lg:aspect-auto lg:w-[64%] ${
                  index === active ? 'lg:opacity-100' : 'lg:pointer-events-none lg:opacity-0'
                }`}
              >
                {(index === 0 || showAll) && (
                  <img
                    src={work.image.src}
                    srcSet={work.image.srcSet}
                    sizes="(min-width: 1024px) 64vw, (min-width: 640px) 60vw, 86vw"
                    width={work.image.width}
                    height={work.image.height}
                    alt={`${work.year}년 ${work.name}`}
                    loading={index === 0 ? 'eager' : 'lazy'}
                    fetchPriority={index === 0 ? 'high' : 'auto'}
                    decoding="async"
                    className="h-full w-full object-cover"
                  />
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

import React from 'react';

const heroSrcSet = [
  '/slider/photo1-mobile.webp 640w',
  '/slider/photo1-tablet.webp 960w',
  '/slider/photo1-desktop.webp 1200w',
].join(', ');

const MainVisualSection: React.FC = () => (
  <section
    id="main-visual"
    aria-labelledby="main-visual-title"
    className="relative h-[400px] overflow-hidden sm:h-[550px] md:h-[700px]"
  >
    <picture className="absolute inset-0 block h-full w-full">
      <source
        type="image/webp"
        srcSet={heroSrcSet}
        sizes="100vw"
      />
      <img
        src="/slider/photo1-desktop.webp"
        alt="현대적인 고층 건축물 외관"
        width={1200}
        height={800}
        srcSet={heroSrcSet}
        sizes="100vw"
        fetchPriority="high"
        loading="eager"
        decoding="async"
        className="h-full w-full object-cover"
      />
    </picture>

    <div className="mvtxt mvtxt2 absolute inset-0 flex flex-col items-center justify-start bg-black/50 p-4 pt-16 text-center text-white sm:p-6 sm:pt-24 md:p-10 md:pt-32 lg:p-12 lg:pt-40">
      <h2 id="main-visual-title" className="mb-2 max-w-5xl text-2xl font-bold sm:mb-4 sm:text-3xl md:mb-6 md:text-5xl lg:mb-8 lg:text-6xl">
        혁신적인 아이디어와 전문성으로
        <br />
        꿈을 현실로 이끄는 건축의 선두주자입니다
      </h2>
      <p className="max-w-6xl px-4 text-sm sm:px-8 sm:text-base md:px-16 md:text-xl lg:px-24 lg:text-2xl">
        풍부한 경험과 열정으로 건축의 미래를 선도합니다.
        <br />
        혁신적인 디자인과 높은 품질의 건축물을 제공하여
        <br />
        도시의 아름다움과 기능성을 높이는 가치를 창출합니다.
      </p>
    </div>
  </section>
);

export default MainVisualSection;

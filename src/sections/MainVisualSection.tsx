import React, { useState } from 'react';
import Slider from 'react-slick';
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const MainVisualSection: React.FC = () => {
  const [loadedSlideIndexes, setLoadedSlideIndexes] = useState(() => new Set([0]));
  // Data for slides - in a real app, this might come from an API or props
  const slides = [
    {
      imgSrc: "/slider/photo1.webp",
      altText: "현대적인 고층 건축물 외관",
      title: "혁신적인 아이디어와 전문성으로 <br>꿈을 현실로 이끄는 건축의 선두주자입니다",
      description: "풍부한 경험과 열정으로 건축의 미래를 선도합니다.<br>혁신적인 디자인과 높은 품질의 건축물을 제공하여<br>도시의 아름다움과 기능성을 높이는 가치를 창출합니다.",
      textClass: "mvtxt2"
    },
    {
      imgSrc: "/slider/photo2.webp",
      altText: "현대적인 건축물 외관",
      title: "건축의 가치를 높여드립니다",
      description: "부동산 개발 컨설팅 및 건축설계 감리전문회사로서 건축계획, 설계, 기술분야에서<br>풍부한 경험을 보유하고 있습니다. 건축주와의 만족스런 만남을 위하여 항상 최선을 다하며,<br>믿음의 기업정신으로 일 할 것을 약속드립니다.",
      textClass: "mvtxt"
    },
    {
      imgSrc: "/slider/photo3.webp",
      altText: "현대적인 건축물 디자인",
      title: "최고의 건축 솔루션을 제공합니다",
      description: "최신 기술과 트렌드를 접목한 혁신적인 건축 설계로<br>고객의 비전을 실현합니다. 지속 가능한 미래를 위한<br>스마트한 건축 솔루션을 제공합니다.",
      textClass: "mvtxt"
    }
  ];

  // Slider settings for react-slick
  const settings = {
    dots: true,
    beforeChange: (_current: number, next: number) => {
      setLoadedSlideIndexes((loaded) => {
        if (loaded.has(next)) return loaded;
        return new Set(loaded).add(next);
      });
    },
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: true,
    autoplay: true,
    autoplaySpeed: 4000,
    pauseOnHover: true,
    adaptiveHeight: true,
  };

  return (
    <section 
      id="main-visual" 
      aria-label="메인 비주얼 슬라이더" 
      className="relative h-[400px] sm:h-[550px] md:h-[700px] overflow-hidden"
    >
      <Slider {...settings} className="mvsw h-full">
        {slides.map((slide, index) => (
          <div key={index} className="h-full relative">
            <a href="#!" className="block w-full h-full relative">
              <figure className="w-full h-full">
                <img
                  src={loadedSlideIndexes.has(index) ? slide.imgSrc : undefined}
                  alt={slide.altText}
                  width={1200}
                  height={index === 2 ? 803 : 800}
                  loading={index === 0 ? 'eager' : 'lazy'}
                  fetchPriority={index === 0 ? 'high' : 'auto'}
                  className="w-full h-full max-w-full max-h-full object-cover"
                />
              </figure>
              <div
                className={`mvtxt absolute inset-0 flex flex-col items-center justify-start pt-16 sm:pt-24 md:pt-32 lg:pt-40 text-center text-white p-4 sm:p-6 md:p-10 lg:p-12 bg-black bg-opacity-50 ${slide.textClass}`}
              >
                <h2 className="text-2xl sm:text-3xl md:text-5xl lg:text-6xl font-bold mb-2 sm:mb-4 md:mb-6 lg:mb-8 max-w-5xl" dangerouslySetInnerHTML={{ __html: slide.title }} />
                <p className="text-sm sm:text-base md:text-xl lg:text-2xl px-4 sm:px-8 md:px-16 lg:px-24 max-w-6xl" dangerouslySetInnerHTML={{ __html: slide.description }} />
              </div>
            </a>
          </div>
        ))}
      </Slider>
    </section>
  );
};

export default MainVisualSection;
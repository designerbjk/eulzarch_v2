import { useState } from 'react';
import { Play } from 'lucide-react';

interface Video {
  title: string;
  url: string;
}

const videos: Video[] = [
  {
    title: '강남구 세곡동 "다래가"',
    url: 'https://youtu.be/h-ovbFMWd5Q'
  },
  {
    title: '평창 금당마을 전원주택단지',
    url: 'https://youtu.be/WQaXeasbWM4'
  },
  {
    title: '평창 유경아트갤러리',
    url: 'https://youtu.be/6JgzFWobNg4'
  },
  {
    title: '여주시 강천면 걸은리 물류센터',
    url: 'https://www.youtube.com/watch?v=FYiJ7ZTyAMg'
  }
];

const ProjectMovie = () => {
  const [currentVideo, setCurrentVideo] = useState(videos[0]);

  const getYouTubeEmbedUrl = (url: string) => {
    const parsedUrl = new URL(url);
    const videoId = parsedUrl.hostname === 'youtu.be'
      ? parsedUrl.pathname.slice(1)
      : parsedUrl.searchParams.get('v');

    return `https://www.youtube.com/embed/${videoId}`;
  };

  return (
    <div className="shell pb-24 pt-10 md:pt-16">
      <h1 className="page-title">홍보영상</h1>
      <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:gap-10">
        <iframe
          src={getYouTubeEmbedUrl(currentVideo.url)}
          title={currentVideo.title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="aspect-video w-full bg-ink lg:col-span-8"
        />
        <ul className="border-t border-line lg:col-span-4">
          {videos.map((video) => {
            const isCurrent = currentVideo.url === video.url;
            return (
              <li key={video.url} className="border-b border-line">
                <button
                  type="button"
                  aria-pressed={isCurrent}
                  onClick={() => setCurrentVideo(video)}
                  className={`flex w-full items-center gap-3 py-4 text-left text-lg leading-7 hover:text-ink ${isCurrent ? 'font-semibold text-ink' : 'text-graphite'}`}
                >
                  <Play aria-hidden="true" size={16} className={`shrink-0 ${isCurrent ? 'fill-ink' : ''}`} />
                  {video.title}
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
};

export default ProjectMovie;

import React, { useId } from 'react';
import type { CaseDrawing as Drawing, CaseFloor } from '../../data/posts/types';

const WIDTH = 280;
const HEIGHT = 228;
const GROUND = 214;
const FLOOR_HEIGHT = 42;

const useFill: Record<CaseFloor['use'], string> = {
  home: 'fill-white',
  shop: 'fill-mist',
  parking: 'fill-line',
};

/** 13px 글자의 대략적인 너비. 빗금 위 글자 뒤에 흰 바탕을 깔 때 쓴다. */
const textWidth = (text: string) =>
  [...text].reduce((sum, char) => sum + (/[가-힣㎡→]/.test(char) ? 13 : char === ' ' ? 4 : 8), 0);

interface BoxProps {
  x: number;
  y: number;
  width: number;
  height: number;
  lines: string[];
  fill?: string;
  /** 빗금 무늬 id. 있으면 허가 없이 늘리거나 바꾼 부분이다. */
  hatch?: string;
}

const Box: React.FC<BoxProps> = ({ x, y, width, height, lines, fill = 'fill-white', hatch }) => (
  <g>
    <rect x={x} y={y} width={width} height={height} className={`stroke-ink ${fill}`} strokeWidth={1.5} />
    {hatch && <rect x={x} y={y} width={width} height={height} fill={`url(#${hatch})`} className="stroke-ink" strokeWidth={2.5} />}
    {hatch && lines.length > 0 && (
      <rect
        x={x + width / 2 - Math.max(...lines.map(textWidth)) / 2 - 3}
        y={y + height / 2 - lines.length * 8.5}
        width={Math.max(...lines.map(textWidth)) + 6}
        height={lines.length * 17}
        className="fill-white"
      />
    )}
    {lines.map((line, index) => (
      <text key={line} x={x + width / 2} y={y + height / 2 + 5 + (index - (lines.length - 1) / 2) * 16} textAnchor="middle" className="fill-ink">
        {line}
      </text>
    ))}
  </g>
);

const Ground: React.FC = () => <line x1={8} y1={GROUND} x2={WIDTH - 8} y2={GROUND} className="stroke-ink" strokeWidth={3} />;

const Floors: React.FC<{ floors: CaseFloor[]; hatch: string }> = ({ floors, hatch }) => {
  const left = 30;
  const full = WIDTH - left * 2;
  const height = FLOOR_HEIGHT;

  return (
    <>
      {floors.map(({ label, use, width = 100, violation, added }, index) => {
        const y = GROUND - (floors.length - index) * height;
        const mainWidth = (full * width) / 100;
        return (
          <React.Fragment key={label}>
            <Box x={left} y={y} width={mainWidth} height={height} lines={[label]} fill={useFill[use]} hatch={violation ? hatch : undefined} />
            {added && (
              <Box x={left + mainWidth} y={y} width={(full * added.width) / 100} height={height} lines={added.label} hatch={hatch} />
            )}
          </React.Fragment>
        );
      })}
      <Ground />
    </>
  );
};

/** 한 층의 허가 도면과 지금 상태 */
const Split: React.FC = () => (
  <>
    <text x={10} y={22} className="fill-ink">허가 도면: 한 층에 2가구</text>
    <Box x={10} y={32} width={130} height={62} lines={['1호']} />
    <Box x={140} y={32} width={130} height={62} lines={['2호']} />
    <text x={10} y={128} className="fill-ink">지금: 한 층에 4가구</text>
    {['1호', '2호', '3호', '4호'].map((name, index) => (
      <Box key={name} x={10 + index * 65} y={138} width={65} height={62} lines={[name]} />
    ))}
    {[75, 205].map((x) => (
      <line key={x} x1={x} y1={138} x2={x} y2={200} className="stroke-ink" strokeWidth={8} />
    ))}
    <text x={WIDTH / 2} y={222} textAnchor="middle" className="fill-ink">굵은 선은 새로 세운 벽</text>
  </>
);

const NoRoad: React.FC<{ hatch: string }> = ({ hatch }) => (
  <>
    <rect x={8} y={10} width={264} height={34} className="fill-line" />
    <text x={WIDTH / 2} y={32} textAnchor="middle" className="fill-ink">도로 (너비 5m)</text>
    <rect x={8} y={44} width={264} height={170} className="fill-mist stroke-graphite" strokeWidth={1} />
    <text x={52} y={86} textAnchor="middle" className="fill-ink">남의 땅</text>
    <rect x={34} y={122} width={212} height={84} className="fill-white stroke-graphite" strokeWidth={1.5} strokeDasharray="6 4" />
    <Box x={56} y={138} width={106} height={52} lines={['집 90㎡']} />
    <Box x={162} y={138} width={62} height={52} lines={['방', '20㎡']} hatch={hatch} />
    <line x1={120} y1={44} x2={120} y2={138} className="stroke-ink" strokeWidth={1.5} />
    <line x1={114} y1={45} x2={126} y2={45} className="stroke-ink" strokeWidth={2} />
    <line x1={114} y1={137} x2={126} y2={137} className="stroke-ink" strokeWidth={2} />
    <text x={130} y={86} className="fill-ink">22m</text>
  </>
);

const Boundary: React.FC<{ hatch: string }> = ({ hatch }) => (
  <>
    <rect x={8} y={24} width={164} height={180} className="fill-white stroke-graphite" strokeWidth={1} />
    <rect x={172} y={24} width={100} height={180} className="fill-mist stroke-graphite" strokeWidth={1} />
    <text x={20} y={48} className="fill-ink">우리 땅</text>
    <text x={260} y={48} textAnchor="end" className="fill-ink">옆집 땅</text>
    <Box x={18} y={82} width={94} height={92} lines={['집 88㎡']} />
    <Box x={112} y={104} width={60} height={48} lines={['방 6㎡']} hatch={hatch} />
    <Box x={172} y={104} width={30} height={48} lines={[]} hatch={hatch} />
    <line x1={172} y1={14} x2={172} y2={214} className="stroke-ink" strokeWidth={2} strokeDasharray="7 5" />
    <text x={208} y={133} className="fill-ink">2㎡ 넘음</text>
  </>
);

const House: React.FC<{ hatch: string }> = ({ hatch }) => (
  <>
    <polygon points="46,104 140,44 234,104" fill={`url(#${hatch})`} className="stroke-ink" strokeWidth={2.5} strokeLinejoin="round" />
    <Box x={62} y={104} width={156} height={GROUND - 104} lines={['집 96㎡', '건축물대장 없음']} hatch={hatch} />
    <Ground />
  </>
);

const renderDrawing = (drawing: Drawing, hatch: string) => {
  switch (drawing.type) {
    case 'floors':
      return <Floors floors={drawing.floors} hatch={hatch} />;
    case 'split':
      return <Split />;
    case 'noRoad':
      return <NoRoad hatch={hatch} />;
    case 'boundary':
      return <Boundary hatch={hatch} />;
    case 'house':
      return <House hatch={hatch} />;
  }
};

const CaseDrawing: React.FC<{ drawing: Drawing; alt: string }> = ({ drawing, alt }) => {
  const hatch = useId();
  // 층수가 적은 건물은 위쪽 빈 곳을 잘라낸다.
  const top = drawing.type === 'floors' ? GROUND - drawing.floors.length * FLOOR_HEIGHT - 6 : 0;

  return (
    <figure>
      <svg viewBox={`0 ${top} ${WIDTH} ${HEIGHT - top}`} role="img" aria-label={alt} className="mx-auto block w-full max-w-xs text-[13px] font-medium">
        <defs>
          <pattern id={hatch} width={7} height={7} patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <line x1={0} y1={0} x2={0} y2={7} className="stroke-ink" strokeWidth={2} />
          </pattern>
        </defs>
        {renderDrawing(drawing, hatch)}
      </svg>
      {drawing.type !== 'split' && (
        <figcaption className="mt-2 text-center text-sm text-graphite">빗금은 허가 없이 짓거나 바꾼 부분</figcaption>
      )}
    </figure>
  );
};

export default CaseDrawing;

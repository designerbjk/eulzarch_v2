import React from 'react';
import { toolClass } from './styles';

// 1m = 14px. 왼쪽 세로선이 북쪽 대지경계선이고, 오른쪽이 건물이다.
const SCALE = 14;
const LEFT = 44;
const GROUND = 330;
const MAX_HEIGHT = 21;
const MAX_DISTANCE = 19;

const x = (metres: number) => LEFT + metres * SCALE;
const y = (metres: number) => GROUND - metres * SCALE;
const points = (list: Array<[number, number]>) => list.map(([d, h]) => `${x(d)},${y(h)}`).join(' ');

const SetbackDiagram: React.FC = () => (
  <figure className={toolClass}>
    <svg
      viewBox="0 0 340 372"
      role="img"
      aria-label="북쪽 대지경계선에서 건물까지 띄우는 거리. 높이 10m까지 1.5m, 17m까지 5m, 그 위는 높이의 절반입니다. 10m에서 17m 사이에 새로 지을 수 있는 부분이 표시되어 있습니다."
      className="mx-auto block w-full max-w-md text-[12px] font-medium"
    >
      <polygon
        points={points([
          [1.5, 0], [1.5, 10], [5, 10], [5, 17], [8.5, 17], [MAX_HEIGHT / 2, MAX_HEIGHT],
          [MAX_DISTANCE, MAX_HEIGHT], [MAX_DISTANCE, 0],
        ])}
        className="fill-slate-200 stroke-slate-600"
        strokeWidth={1.5}
      />
      <polygon points={points([[5, 10], [5, 17], [8.5, 17]])} className="fill-amber-400 stroke-amber-700" strokeWidth={1.5} />

      <line x1={x(0)} y1={y(MAX_HEIGHT + 1.4)} x2={x(0)} y2={GROUND} className="stroke-red-700" strokeWidth={2} strokeDasharray="6 4" />
      <line x1={8} y1={GROUND} x2={332} y2={GROUND} className="stroke-slate-900" strokeWidth={2} />

      {[10, 17].map((height) => (
        <g key={height}>
          <line x1={x(0) - 5} y1={y(height)} x2={x(0) + 5} y2={y(height)} className="stroke-slate-900" />
          <text x={x(0) - 9} y={y(height) + 4} textAnchor="end" className="fill-slate-900">{height}m</text>
        </g>
      ))}

      <g className="stroke-blue-800" strokeWidth={1.5}>
        <line x1={x(0)} y1={y(5)} x2={x(1.5)} y2={y(5)} />
        <line x1={x(0)} y1={y(13.5)} x2={x(5)} y2={y(13.5)} />
        <line x1={x(0)} y1={y(20)} x2={x(10)} y2={y(20)} />
      </g>
      <g className="fill-blue-900">
        <text x={x(1.5) + 6} y={y(5) + 4}>1.5m</text>
        <text x={x(2.5)} y={y(13.5) - 6} textAnchor="middle">5m</text>
        <text x={x(5)} y={y(20) - 6} textAnchor="middle">높이의 절반</text>
      </g>

      <text x={x(9.4)} y={y(14.6)} className="fill-amber-900 font-bold">새로 지을 수 있는 부분</text>
      <line x1={x(9.2)} y1={y(14.9)} x2={x(6.2)} y2={y(15.6)} className="stroke-amber-900" />
      <text x={x(11)} y={y(6)} textAnchor="middle" className="fill-slate-700">건물</text>
      <text x={x(0) - 36} y={GROUND + 20} className="fill-red-800">북쪽 대지경계선</text>
    </svg>
  </figure>
);

export default SetbackDiagram;

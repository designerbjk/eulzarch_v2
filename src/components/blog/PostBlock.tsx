import React from 'react';
import type { Block } from '../../data/posts/types';
import AtticBalconyCalculator from './AtticBalconyCalculator';
import { CaseBlock, CaseIndex } from './CaseStudy';
import FloorAreaCalculator from './FloorAreaCalculator';
import LegalizationPenaltyCalculator from './LegalizationPenaltyCalculator';
import PenaltyRates from './PenaltyRates';
import PostBars from './PostBars';
import RichText from './RichText';
import SetbackDiagram from './SetbackDiagram';
import SewerageFeeCalculator from './SewerageFeeCalculator';
import SunlightSetbackCalculator from './SunlightSetbackCalculator';
import SupervisionChecker from './SupervisionChecker';
import { linkClass, toolClass } from '../styles';
import UseChangeChecker from './UseChangeChecker';
import ZebEnergyChecker from './ZebEnergyChecker';

const PostTable: React.FC<Extract<Block, { type: 'table' }>> = ({ caption, headers, rows }) => (
  <div className="mt-5 overflow-x-auto" tabIndex={0} role="region" aria-label={caption}>
    <table className="w-full border-collapse text-left text-[15px] [overflow-wrap:normal] leading-6 text-ink sm:text-base sm:leading-7">
      <caption className="visually-hidden">{caption}</caption>
      <thead>
        <tr className="border-b-2 border-graphite text-sm text-graphite">
          {headers.map((header) => (
            <th key={header} scope="col" className="py-2 pr-3 align-bottom font-semibold sm:pr-4">{header}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map(([name, ...cells]) => (
          <tr key={name} className="border-b border-line align-top">
            <th scope="row" className={`py-3 pr-3 font-semibold text-ink sm:pr-4 ${headers.length > 2 ? '' : 'w-2/5'}`}><RichText text={name} /></th>
            {cells.map((cell, index) => (
              <td key={headers[index + 1]} className="py-3 pr-3 sm:pr-4"><RichText text={cell} /></td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

const PostLawBox: React.FC<Extract<Block, { type: 'lawBox' }>> = ({ title, checkedAt, items, note }) => (
  <aside
    aria-label={title}
    className="mt-5 border border-line border-t-2 border-t-ink bg-white p-4 sm:p-6"
  >
    <div className="flex flex-wrap items-baseline justify-between gap-2">
      <h3 className="text-base font-semibold text-ink">{title}</h3>
      {checkedAt && (
        <span className="text-xs font-medium text-graphite">
          법령 확인 기준일 <time dateTime={checkedAt}>{checkedAt.replace(/-/g, '.')}</time>
        </span>
      )}
    </div>
    <dl className="mt-4 divide-y divide-line border-t border-line">
      {items.map((item) => (
        <div key={item.statute} className="py-3">
          <dt className="text-sm font-semibold text-ink">
            {item.href ? (
              <a href={item.href} target="_blank" rel="noopener noreferrer" className={linkClass}>
                {item.statute} (새 창)
              </a>
            ) : (
              item.statute
            )}
          </dt>
          <dd className="mt-1 text-sm leading-6 text-ink">
            <RichText text={item.summary} />
          </dd>
        </div>
      ))}
    </dl>
    {note && <p className="mt-3 text-xs leading-5 text-graphite">{note}</p>}
  </aside>
);

const PostChecklist: React.FC<Extract<Block, { type: 'checklist' }>> = ({ title, items }) => (
  <div role="region" aria-label={title} className="mt-5 border border-line bg-mist/60 p-4 sm:p-6">
    <h3 className="text-base font-semibold text-ink">{title}</h3>
    <ol className="mt-4 divide-y divide-line border-t border-line">
      {items.map((item, index) => (
        <li key={item.label} className="py-3.5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex h-6 min-w-6 items-center justify-center bg-ink px-1.5 text-xs font-semibold text-white">
              {item.badge ?? `${index + 1}`}
            </span>
            <span className="font-semibold text-ink">{item.label}</span>
          </div>
          <p className="mt-1.5 text-[15px] leading-7 text-ink sm:text-base">
            <RichText text={item.detail} />
          </p>
        </li>
      ))}
    </ol>
  </div>
);

const PostTool: React.FC<Extract<Block, { type: 'tool' }>> = ({ tool }) => {
  switch (tool) {
    case 'setback':
      return <SetbackDiagram />;
    case 'sunlightCalc':
      return <SunlightSetbackCalculator />;
    case 'floorArea':
      return <FloorAreaCalculator />;
    case 'useChange':
      return <UseChangeChecker />;
    case 'penaltyRates':
      return <PenaltyRates className={toolClass} />;
    case 'supervision':
      return <SupervisionChecker />;
    case 'atticBalcony':
      return <AtticBalconyCalculator />;
    case 'zebChecker':
      return <ZebEnergyChecker />;
    case 'sewerageFee':
      return <SewerageFeeCalculator />;
    case 'legalizationPenalty':
      return <LegalizationPenaltyCalculator />;
  }
};

const PostBlock: React.FC<{ block: Block }> = ({ block }) => {
  switch (block.type) {
    case 'p':
      return <p className="mt-4 leading-8 text-ink"><RichText text={block.text} /></p>;
    case 'list': {
      const List = block.ordered ? 'ol' : 'ul';
      return (
        <List className={`mt-5 space-y-2 pl-5 leading-7 text-ink ${block.ordered ? 'list-decimal' : 'list-disc'}`}>
          {block.items.map((item) => <li key={item}><RichText text={item} /></li>)}
        </List>
      );
    }
    case 'table':
      return <PostTable {...block} />;
    case 'bars':
      return <div className={toolClass}><PostBars bars={block.bars} /></div>;
    case 'caseIndex':
      return <CaseIndex cases={block.cases} />;
    case 'case':
      return <CaseBlock item={block.item} />;
    case 'lawBox':
      return <PostLawBox {...block} />;
    case 'checklist':
      return <PostChecklist {...block} />;
    case 'image':
      return (
        <figure className="mt-6 border border-line bg-white p-2 sm:p-3">
          <a
            href={block.src}
            target="_blank"
            rel="noopener noreferrer"
            className="block focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
            aria-label={`${block.alt} (새 창에서 크게 보기)`}
          >
            <img
              src={block.src}
              alt={block.alt}
              width={block.width}
              height={block.height}
              loading="lazy"
              decoding="async"
              className="h-auto w-full object-contain"
            />
          </a>
          {block.caption && (
            <figcaption className="mt-2 px-1 text-sm leading-6 text-graphite">
              {block.caption} <span className="text-xs">(이미지를 누르면 크게 볼 수 있습니다)</span>
            </figcaption>
          )}
        </figure>
      );
    case 'tool':
      return <PostTool {...block} />;
  }
};

export default PostBlock;

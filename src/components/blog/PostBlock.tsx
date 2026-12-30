import React from 'react';
import type { Block } from '../../data/posts/types';
import { CaseBlock, CaseIndex } from './CaseStudy';
import FloorAreaCalculator from './FloorAreaCalculator';
import PenaltyRates from './PenaltyRates';
import PostBars from './PostBars';
import RichText from './RichText';
import SetbackDiagram from './SetbackDiagram';
import { toolClass } from '../styles';
import UseChangeChecker from './UseChangeChecker';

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

const PostTool: React.FC<Extract<Block, { type: 'tool' }>> = ({ tool }) => {
  switch (tool) {
    case 'setback':
      return <SetbackDiagram />;
    case 'floorArea':
      return <FloorAreaCalculator />;
    case 'useChange':
      return <UseChangeChecker />;
    case 'penaltyRates':
      return <PenaltyRates className={toolClass} />;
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
    case 'tool':
      return <PostTool {...block} />;
  }
};

export default PostBlock;

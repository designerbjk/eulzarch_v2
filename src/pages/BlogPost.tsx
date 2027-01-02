import React, { useEffect } from 'react';
import { Link, useLocation, useParams } from 'react-router';
import { ChevronDown, MessageCircle, Phone } from 'lucide-react';
import ConsultationForm from '../components/ConsultationForm';
import PostBlock from '../components/blog/PostBlock';
import PostCard from '../components/blog/PostCard';
import RichText from '../components/blog/RichText';
import { cardLinkClass, linkClass, primaryButtonClass, secondaryButtonClass } from '../components/styles';
import StructuredData from '../components/StructuredData';
import { site } from '../config/site';
import { findPost, postPath, type PostMeta } from '../data/posts';
import { postBodies } from '../data/posts/bodies';
import type { PostBody } from '../data/posts/types';
import { projects_data } from '../data/Projects_Data';

const toolSchemaMeta: Record<string, { name: string; description: string }> = {
  sunlightCalc: {
    name: '2026 개정 정북일조 이격거리 계산기',
    description: '건축법 제61조 10~17m 5m 완화 적용 시 북측 대지경계선 이격거리와 상층부 유효 깊이를 비교 계산합니다.',
  },
  floorArea: {
    name: '건폐율·용적률 계산기',
    description: '서울 용도지역별 건폐율·용적률과 2028년 5월 한시 완화 지상 연면적 한도를 계산합니다.',
  },
  useChange: {
    name: '건물 용도변경 허가·신고 확인기',
    description: '건축법 제19조 9개 시설군 기준으로 허가·신고·건축물대장 기재내용 변경 여부를 판정합니다.',
  },
  supervision: {
    name: '건축 공사감리 대상 자가진단기',
    description: '연면적·층수·용도·시공 방식에 따라 상주감리·허가권자 지정감리·비상주감리 대상을 판정합니다.',
  },
  atticBalcony: {
    name: '다락·발코니 면적 제외 계산기',
    description: '건축법 시행령 제119조 기준 다락 가중평균높이(1.5m/1.8m)와 발코니 1.5m 공제·산입 면적을 계산합니다.',
  },
  zebChecker: {
    name: '에너지절약·ZEB 의무 판정기',
    description: '연면적·용도·공공/민간 구분에 따른 에너지절약계획서 제출 및 ZEB 등급 의무 여부를 판정합니다.',
  },
  sewerageFee: {
    name: '서울 하수도 원인자부담금 계산기',
    description: '환경부 고시 오수발생량 원단위와 서울특별시 공고 제2026-481호 처리구역별 단가로 용도변경 시 10톤 초과 여부와 예상 원인자부담금을 계산합니다.',
  },
  legalizationPenalty: {
    name: '위반건축물 이행강제금 · 양성화 과태료 계산기',
    description: '건축법 제80조·시행령 별표 15와 특정건축물 정리에 관한 특별조치법 제9조 기준으로 1회 이행강제금, 특별법 양성화 과태료(5회분 차액), 2027년 2월 12일 개정 가중을 반영한 유지 기간별 누적 이행강제금을 비교 계산합니다.',
  },
};

const getStructuredData = (post: PostMeta, body: PostBody) => {
  const url = `${site.url}${postPath(post)}`;
  const webPageId = `${url}#webpage`;
  const organization = {
    '@type': 'Organization',
    '@id': site.organizationId,
    name: site.companyName,
    url: `${site.url}/`,
  };
  const principal = site.principalArchitect;
  const principalId = principal ? (principal.id ?? `${site.url}/company#principal-architect`) : undefined;
  const personAuthor = principal
    ? {
        '@type': 'Person',
        '@id': principalId,
        name: principal.name,
        jobTitle: principal.title,
        url: `${site.url}/company#leadership`,
        ...(principal.description ? { description: principal.description } : {}),
        ...(principal.licenseNo ? { identifier: principal.licenseNo } : {}),
        ...(principal.knowsAbout?.length ? { knowsAbout: principal.knowsAbout } : {}),
        worksFor: organization,
      }
    : undefined;
  const personRef = principal && principalId
    ? {
        '@type': 'Person',
        '@id': principalId,
        name: principal.name,
        jobTitle: principal.title,
        worksFor: { '@id': site.organizationId },
      }
    : undefined;

  const embeddedToolKey = body.sections
    .flatMap((section) => section.blocks)
    .find((block) => block.type === 'tool' && block.tool in toolSchemaMeta);
  const toolInfo = embeddedToolKey && embeddedToolKey.type === 'tool' ? toolSchemaMeta[embeddedToolKey.tool] : undefined;

  const lawMentions = body.sections
    .flatMap((section) => section.blocks)
    .flatMap((block) => (block.type === 'lawBox' ? block.items : []))
    .map((item) => ({
      '@type': 'Legislation',
      name: item.statute,
      description: item.summary,
      inLanguage: 'ko',
      ...(item.href ? { url: item.href } : {}),
    }));

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': webPageId,
        url,
        name: post.title,
        inLanguage: 'ko',
        isPartOf: { '@id': site.websiteId },
        ...(personRef ? { reviewedBy: personRef } : {}),
      },
      {
        '@type': 'Article',
        headline: post.title,
        description: post.description,
        articleSection: post.category,
        url,
        mainEntityOfPage: { '@id': webPageId },
        image: `${site.url}/post_img/og/${post.slug}.jpg`,
        inLanguage: 'ko',
        datePublished: post.publishedAt,
        dateModified: post.lawCheckedAt ?? post.updatedAt,
        author: personAuthor ?? organization,
        ...(personRef ? { editor: personRef } : {}),
        publisher: organization,
        citation: body.sources.map(({ href }) => href),
        ...(lawMentions.length > 0 ? { mentions: lawMentions } : {}),
      },
      {
        '@type': 'FAQPage',
        mainEntity: body.faq.map(({ question, answer }) => ({
          '@type': 'Question',
          name: question,
          acceptedAnswer: { '@type': 'Answer', text: answer },
        })),
      },
      ...(body.howTo
        ? [
            {
              '@type': 'HowTo',
              name: body.howTo.name,
              description: body.howTo.description,
              inLanguage: 'ko',
              ...(body.howTo.totalTime ? { totalTime: body.howTo.totalTime } : {}),
              step: body.howTo.steps.map((step, index) => ({
                '@type': 'HowToStep',
                position: index + 1,
                name: step.name,
                text: step.text,
              })),
            },
          ]
        : []),
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: '홈', item: `${site.url}/` },
          { '@type': 'ListItem', position: 2, name: '블로그', item: `${site.url}/blog` },
          { '@type': 'ListItem', position: 3, name: post.title, item: url },
        ],
      },
      ...(toolInfo
        ? [
            {
              '@type': 'WebApplication',
              name: toolInfo.name,
              description: toolInfo.description,
              url,
              applicationCategory: 'UtilitiesApplication',
              operatingSystem: 'All',
              inLanguage: 'ko',
              offers: { '@type': 'Offer', price: '0', priceCurrency: 'KRW' },
              publisher: organization,
            },
          ]
        : []),
    ],
  };
};

const formatDate = (date: string) => {
  const [year, month, day] = date.split('-').map(Number);
  return `${year}년 ${month}월 ${day}일`;
};

const getMidCtaHeadline = (category: string): string => {
  switch (category) {
    case '위반건축물':
      return '위반건축물 양성화·추인 가능 여부, 필지 기준으로 먼저 확인해 보세요';
    case '용도변경·대수선':
      return '우리 건물의 용도변경·대수선 가능 여부와 주차·소방 조건이 궁금하신가요?';
    case '건축 규모':
      return '매입 예정 토지나 보유 필지의 건축 가능 규모를 무료로 검토해 드립니다';
    case '설계비·계약':
      return '프로젝트 규모별 설계 범위·협력설계·발주 방식을 함께 검토해 드립니다';
    case '공사감리':
      return '착공 전 공사감리 대상 판정과 감리 계약 범위 확인이 필요하신가요?';
    case '창고·숙박':
      return '부지 입지 검토나 기존 건물의 숙박·물류·특수용도 전환을 검토 중이신가요?';
    case '주택':
      return '보유 필지의 다가구·다세대·단독주택 신축 규모가 궁금하신가요?';
    default:
      return '개정 건축 법령이 내 건물·필지에 어떻게 적용되는지 확인해 드립니다';
  }
};

const getDivisionLabel = (category: string): string => {
  switch (category) {
    case '건축 규모':
    case '주택':
    case '창고·숙박':
      return '설계/감리 사업본부 · 지구단위 계획팀';
    case '용도변경·대수선':
      return '설계/감리 사업본부 · 인테리어 리모델링팀';
    default:
      return '설계/감리 사업본부';
  }
};

const Section: React.FC<React.PropsWithChildren<{ id: string; title: string }>> = ({ id, title, children }) => (
  <section aria-labelledby={id} className="mt-12">
    <h2 id={id} className="scroll-mt-24 text-2xl font-semibold text-ink">{title}</h2>
    {children}
  </section>
);

const BlogPost: React.FC = () => {
  const { postSlug } = useParams();
  const { hash } = useLocation();
  const post = findPost(postSlug);

  useEffect(() => {
    if (!hash) return;
    const target = document.getElementById(hash.slice(1));
    target?.scrollIntoView();
  }, [hash, postSlug]);

  const body = post && postBodies[post.slug];

  if (!post || !body) {
    return (
      <div className="shell min-h-[40vh] px-4 py-16 text-center text-ink">
        <h1 className="text-2xl font-semibold">글을 찾을 수 없습니다</h1>
        <Link to="/blog" className={`mt-6 inline-block ${linkClass}`}>블로그 목록</Link>
      </div>
    );
  }

  const projects = (body.projects ?? []).flatMap((slug) => projects_data.filter((project) => project.slug === slug));
  const relatedPosts = body.related.flatMap((slug) => findPost(slug) ?? []);
  const checkedDate = post.lawCheckedAt ?? post.updatedAt;
  const midCtaAfterIndex = body.sections.length >= 3 ? Math.floor(body.sections.length / 2) - 1 : -1;

  const tocItems: Array<{ id: string; label: string }> = [
    ...body.sections.map((section, index) => ({
      id: `section-${index + 1}`,
      label: section.title,
    })),
    { id: 'faq', label: '자주 묻는 질문' },
    ...(projects.length > 0 ? [{ id: 'projects', label: '관련 설계 사례' }] : []),
    { id: 'contact', label: '상담 안내' },
  ];

  return (
    <div className="py-10 md:py-16">
      <StructuredData data={getStructuredData(post, body)} />
      <article className="mx-auto max-w-[52rem] px-5 [overflow-wrap:anywhere] [text-wrap:pretty]">
        <p className="text-sm font-semibold text-ink">
          <Link to="/blog" className={cardLinkClass}>BLOG</Link> · {post.category}
        </p>
        <h1 className="mt-3 text-3xl font-semibold leading-tight text-ink sm:text-4xl">{post.title}</h1>
        <p className="mt-5 text-lg leading-8 text-ink"><RichText text={body.lead} /></p>
        <p className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-graphite">
          <Link to="/company" className={cardLinkClass}>{site.companyName}</Link>
          {site.principalArchitect && (
            <>
              <span aria-hidden="true">·</span>
              <span>
                감수{' '}
                <Link to="/company#leadership" className={`font-medium text-ink ${cardLinkClass}`}>
                  {site.principalArchitect.name} {site.principalArchitect.title}
                </Link>
              </span>
            </>
          )}
          <span aria-hidden="true">·</span>
          <span>
            법령 확인 기준일{' '}
            <time dateTime={checkedDate}>
              {formatDate(checkedDate)}
            </time>
          </span>
          {post.publishedAt !== checkedDate && (
            <>
              <span aria-hidden="true">·</span>
              <span>
                작성 <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
              </span>
            </>
          )}
        </p>

        {post.image && (
          <figure className="mt-8">
            <img
              src={post.image.src}
              alt={post.image.alt}
              width={post.image.width}
              height={post.image.height}
              decoding="async"
              className="mx-auto max-h-[36rem] w-full object-contain"
            />
            <figcaption className="mt-2 text-sm leading-6 text-graphite">{post.image.caption}</figcaption>
          </figure>
        )}

        {body.summary && (
          <aside aria-labelledby="tldr-title" className="mt-8 border-l-4 border-ink bg-mist p-5 sm:p-6">
            <h2 id="tldr-title" className="text-base font-semibold text-ink">
              {body.summary.title ?? '핵심 결론 요약'}
            </h2>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-[15px] leading-7 text-ink sm:text-base">
              {body.summary.points.map((point) => (
                <li key={point}>
                  <RichText text={point} />
                </li>
              ))}
            </ul>
          </aside>
        )}

        <nav aria-labelledby="toc-title" className="mt-6">
          <details open className="group border border-line bg-white">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-3.5 text-sm font-semibold text-ink sm:px-6 [&::-webkit-details-marker]:hidden">
              <span id="toc-title">
                이 글의 목차 <span className="ml-1 font-normal tabular-nums text-graphite">({tocItems.length})</span>
              </span>
              <ChevronDown
                aria-hidden="true"
                size={18}
                className="shrink-0 text-graphite transition-transform group-open:rotate-180"
              />
            </summary>
            <ol className="grid gap-x-6 gap-y-2 border-t border-line px-5 py-4 text-sm leading-6 text-ink sm:grid-cols-2 sm:px-6">
              {tocItems.map((item, index) => (
                <li key={item.id} className="flex items-baseline gap-2.5">
                  <span className="shrink-0 font-semibold tabular-nums text-graphite">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <a href={`#${item.id}`} className={cardLinkClass}>
                    {item.label}
                  </a>
                </li>
              ))}
            </ol>
          </details>
        </nav>

        {body.sections.map((section, index) => (
          <React.Fragment key={section.title}>
            <Section id={`section-${index + 1}`} title={section.title}>
              {section.blocks.map((block, blockIndex) => <PostBlock key={blockIndex} block={block} />)}
            </Section>

            {index === midCtaAfterIndex && (
              <aside
                aria-label="필지·건물 무료 상담 안내"
                className="mt-10 border border-ink/20 bg-mist p-5 sm:flex sm:items-center sm:justify-between sm:gap-6 sm:p-6"
              >
                <div className="min-w-0">
                  <p className="text-xs font-semibold tracking-wide text-graphite">
                    {post.category} · 무료 사전 검토
                  </p>
                  <p className="mt-1 text-base font-semibold leading-6 text-ink">
                    {getMidCtaHeadline(post.category)}
                  </p>
                  <p className="mt-1 text-sm leading-6 text-graphite">
                    지번이나 건물 주소를 알려주시면 건축물대장과 토지이용계획을 확인해 무료로 안내해 드립니다.
                  </p>
                </div>
                <div className="mt-4 flex shrink-0 flex-wrap gap-2.5 sm:mt-0 sm:flex-col">
                  <a href="#contact" className={`${primaryButtonClass} min-h-10 px-4 py-2 text-sm`}>
                    간편 상담 작성
                  </a>
                  <a href={site.phoneHref} className={`${secondaryButtonClass} min-h-10 gap-1.5 bg-white px-4 py-2 text-sm`}>
                    <Phone aria-hidden="true" size={16} />
                    {site.phone}
                  </a>
                  {site.kakaoChannelUrl && (
                    <a
                      href={site.kakaoChannelUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`${secondaryButtonClass} min-h-10 gap-1.5 bg-white px-4 py-2 text-sm`}
                    >
                      <MessageCircle aria-hidden="true" size={16} />
                      카카오톡 상담
                    </a>
                  )}
                </div>
              </aside>
            )}
          </React.Fragment>
        ))}

        <Section id="faq" title="자주 묻는 질문">
          <div className="mt-5 divide-y divide-line border-y border-line">
            {body.faq.map(({ question, answer }) => (
              <div key={question} className="py-5">
                <h3 className="text-lg font-semibold leading-7 text-ink">{question}</h3>
                <p className="mt-2 leading-7 text-ink"><RichText text={answer} /></p>
              </div>
            ))}
          </div>
        </Section>

        {projects.length > 0 && (
          <Section id="projects" title="관련 설계 사례">
            <ul className="mt-5 grid gap-4 sm:grid-cols-3">
              {projects.map((project) => (
                <li key={project.id} className="relative overflow-hidden border border-line bg-white">
                  <img
                    src={`/project_img/optimized/${project.id}-640.webp`}
                    alt=""
                    width={640}
                    height={480}
                    loading="lazy"
                    decoding="async"
                    className="aspect-[4/3] w-full object-cover"
                  />
                  <div className="p-4">
                    <h3 className="font-semibold leading-6 text-ink">
                      <Link to={`/project/gallery/${project.slug}`} className={`${cardLinkClass} after:absolute after:inset-0`}>{project.title}</Link>
                    </h3>
                    {project.description && <p className="mt-1 text-sm text-graphite">{project.description}</p>}
                  </div>
                </li>
              ))}
            </ul>
          </Section>
        )}

        <Section id="contact" title="상담 안내">
          <p className="mt-4 leading-8 text-ink">
            상담은 무료입니다. 건물 주소나 땅의 지번을 알려 주시면 건축물대장과 토지이용계획을 확인하고 상담해 드립니다. 이
            글은 일반적인 안내이며 법률 자문이 아닙니다. 조례와 허가 조건은 지역마다 다르고, 최종 판단은 관할기관이 합니다.
          </p>
          <div className="mt-6">
            <ConsultationForm
              key={post.slug}
              defaultCategory={post.category}
              contextTitle={post.title}
              idPrefix="post-contact"
            />
          </div>
          <p className="mt-4 text-sm text-graphite">
            사무소 방문 위치와 지도는 <Link to="/contact" className={linkClass}>오시는 길·문의 페이지</Link>에서 확인하실 수 있습니다.
          </p>
        </Section>

        <Section id="sources" title="근거 자료">
          <ul className="mt-5 list-disc space-y-2 pl-5 leading-7 text-ink">
            {body.sources.map(({ label, href }) => (
              <li key={label}>
                <a href={href} target="_blank" rel="noopener noreferrer" className={linkClass}>{label} (새 창)</a>
              </li>
            ))}
          </ul>
        </Section>

        <aside
          aria-labelledby="editorial-info-title"
          className="mt-12 border border-line border-t-2 border-t-ink bg-mist/60 p-5 sm:p-6"
        >
          <h2 id="editorial-info-title" className="text-base font-semibold text-ink">
            작성 · 감수 정보
          </h2>
          <dl className="mt-4 grid gap-x-8 gap-y-3 text-sm sm:grid-cols-2">
            <div>
              <dt className="text-graphite">작성 사무소</dt>
              <dd className="mt-0.5 font-semibold text-ink">
                <Link to="/company" className={cardLinkClass}>{site.companyName}</Link>
              </dd>
            </div>
            <div>
              <dt className="text-graphite">담당 본부</dt>
              <dd className="mt-0.5 font-semibold text-ink">{getDivisionLabel(post.category)}</dd>
            </div>
            {site.principalArchitect && (
              <div className="sm:col-span-2">
                <dt className="text-graphite">
                  {site.principalArchitect.licenseNo ? '감수 건축사' : '대표 감수'}
                </dt>
                <dd className="mt-0.5 font-semibold text-ink">
                  <Link to="/company#leadership" className={cardLinkClass}>
                    {site.principalArchitect.name} · {site.principalArchitect.title}
                  </Link>
                  {site.principalArchitect.licenseNo && ` (${site.principalArchitect.licenseNo})`}
                </dd>
                {site.principalArchitect.description && (
                  <dd className="mt-1 text-xs leading-5 text-graphite">
                    {site.principalArchitect.description}
                  </dd>
                )}
              </div>
            )}
            <div>
              <dt className="text-graphite">소재지</dt>
              <dd className="mt-0.5 text-ink">{site.roadAddress ?? site.address}</dd>
            </div>
            <div>
              <dt className="text-graphite">법령 확인 기준일</dt>
              <dd className="mt-0.5 text-ink">
                <time dateTime={checkedDate}>{formatDate(checkedDate)}</time>
                {post.publishedAt !== checkedDate && (
                  <span className="ml-2 text-graphite">
                    (최초 작성 <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>)
                  </span>
                )}
              </dd>
            </div>
          </dl>
          <p className="mt-4 border-t border-line pt-4 text-xs leading-5 text-graphite">
            국가법령정보센터·지자체 자치법규·세움터 등 1차 공식 출처를 기준으로 작성·검토했습니다. 개별 필지 인허가는 관할 허가권자 협의 기준에 따라 달라질 수 있습니다.
          </p>
          <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold text-ink">
            <Link to="/company" className={linkClass}>회사소개</Link>
            <Link to="/company#editorial-standards" className={linkClass}>작성·감수 원칙</Link>
            <Link to="/business" className={linkClass}>업무내용·진행 과정</Link>
            <Link to="/project/gallery" className={linkClass}>건축설계사례</Link>
          </div>
        </aside>

        <Section id="related" title="함께 볼 글">
          <ul className="mt-5 grid gap-4 sm:grid-cols-3">
            {relatedPosts.map((related) => <PostCard key={related.slug} post={related} heading="h3" />)}
          </ul>
        </Section>
      </article>
    </div>
  );
};

export default BlogPost;

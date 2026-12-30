import React, { useEffect } from 'react';
import { Link, useLocation, useParams } from 'react-router';
import { Phone } from 'lucide-react';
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

const getStructuredData = (post: PostMeta, body: PostBody) => {
  const url = `${site.url}${postPath(post)}`;
  const organization = { '@type': 'Organization', '@id': site.organizationId, name: site.companyName };

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        headline: post.title,
        description: post.description,
        articleSection: post.category,
        url,
        mainEntityOfPage: url,
        image: `${site.url}${post.image?.src ?? site.ogImagePath}`,
        inLanguage: 'ko',
        datePublished: post.publishedAt,
        dateModified: post.lawCheckedAt ?? post.updatedAt,
        author: organization,
        publisher: organization,
        citation: body.sources.map(({ href }) => href),
      },
      {
        '@type': 'FAQPage',
        mainEntity: body.faq.map(({ question, answer }) => ({
          '@type': 'Question',
          name: question,
          acceptedAnswer: { '@type': 'Answer', text: answer },
        })),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: '홈', item: `${site.url}/` },
          { '@type': 'ListItem', position: 2, name: '블로그', item: `${site.url}/blog` },
          { '@type': 'ListItem', position: 3, name: post.title, item: url },
        ],
      },
    ],
  };
};

const formatDate = (date: string) => {
  const [year, month, day] = date.split('-').map(Number);
  return `${year}년 ${month}월 ${day}일`;
};

const Section: React.FC<React.PropsWithChildren<{ id: string; title: string }>> = ({ id, title, children }) => (
  <section aria-labelledby={id} className="mt-12">
    <h2 id={id} className="text-2xl font-semibold text-ink">{title}</h2>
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
          <span>{site.companyName}</span>
          <span aria-hidden="true">·</span>
          <span>
            법령 확인 기준일{' '}
            <time dateTime={post.lawCheckedAt ?? post.updatedAt}>
              {formatDate(post.lawCheckedAt ?? post.updatedAt)}
            </time>
          </span>
          {post.publishedAt !== (post.lawCheckedAt ?? post.updatedAt) && (
            <>
              <span aria-hidden="true">·</span>
              <span>
                작성 <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
              </span>
            </>
          )}
        </p>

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

        {post.image && (
          <figure className="mt-8">
            <img
              src={post.image.src}
              alt={post.image.alt}
              width={post.image.width}
              height={post.image.height}
              decoding="async"
              className="max-h-[30rem] w-full object-cover"
            />
            <figcaption className="mt-2 text-sm text-graphite">{post.image.caption}</figcaption>
          </figure>
        )}

        {body.sections.map((section, index) => (
          <Section key={section.title} id={`section-${index + 1}`} title={section.title}>
            {section.blocks.map((block, blockIndex) => <PostBlock key={blockIndex} block={block} />)}
          </Section>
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
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <a href={site.phoneHref} className={primaryButtonClass}>
              <Phone aria-hidden="true" size={18} />
              전화 상담 {site.phone}
            </a>
            <Link to="/contact" className={secondaryButtonClass}>이메일·오시는 길</Link>
          </div>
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

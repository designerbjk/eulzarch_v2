import React from 'react';
import { Link, useParams } from 'react-router';
import { Phone } from 'lucide-react';
import PostBlock from '../components/blog/PostBlock';
import PostCard from '../components/blog/PostCard';
import RichText from '../components/blog/RichText';
import { cardLinkClass, linkClass, primaryButtonClass, secondaryButtonClass } from '../components/blog/styles';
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
        url,
        mainEntityOfPage: url,
        image: `${site.url}${post.image?.src ?? site.ogImagePath}`,
        inLanguage: 'ko',
        datePublished: post.publishedAt,
        dateModified: post.updatedAt,
        author: organization,
        publisher: organization,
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
          { '@type': 'ListItem', position: 1, name: '블로그', item: `${site.url}/blog` },
          { '@type': 'ListItem', position: 2, name: post.title, item: url },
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
    <h2 id={id} className="text-2xl font-bold text-slate-900">{title}</h2>
    {children}
  </section>
);

const BlogPost: React.FC = () => {
  const post = findPost(useParams().postSlug);

  const body = post && postBodies[post.slug];

  if (!post || !body) {
    return (
      <div className="container mx-auto min-h-[40vh] px-4 py-16 text-center text-slate-700">
        <h1 className="text-2xl font-bold">글을 찾을 수 없습니다</h1>
        <Link to="/blog" className={`mt-6 inline-block ${linkClass}`}>블로그 목록</Link>
      </div>
    );
  }

  const projects = (body.projects ?? []).flatMap((slug) => projects_data.filter((project) => project.slug === slug));
  const relatedPosts = body.related.flatMap((slug) => findPost(slug) ?? []);

  return (
    <div className="bg-slate-50 py-12 sm:py-16">
      <StructuredData data={getStructuredData(post, body)} />
      <article className="container mx-auto max-w-4xl break-keep px-4 [overflow-wrap:anywhere] [text-wrap:pretty]">
        <p className="text-sm font-bold tracking-wide text-blue-700">
          <Link to="/blog" className={cardLinkClass}>BLOG</Link> · {post.category}
        </p>
        <h1 className="mt-3 text-3xl font-bold leading-tight text-slate-900 sm:text-4xl">{post.title}</h1>
        <p className="mt-5 text-lg leading-8 text-slate-700"><RichText text={body.lead} /></p>
        <p className="mt-4 text-sm text-slate-600">
          {site.companyName} · 최종 수정 <time dateTime={post.updatedAt}>{formatDate(post.updatedAt)}</time>
        </p>

        {post.image && (
          <figure className="mt-8">
            <img
              src={post.image.src}
              alt={post.image.alt}
              width={post.image.width}
              height={post.image.height}
              decoding="async"
              className="max-h-[30rem] w-full rounded-lg object-cover"
            />
            <figcaption className="mt-2 text-sm text-slate-600">{post.image.caption}</figcaption>
          </figure>
        )}

        {body.sections.map((section, index) => (
          <Section key={section.title} id={`section-${index + 1}`} title={section.title}>
            {section.blocks.map((block, blockIndex) => <PostBlock key={blockIndex} block={block} />)}
          </Section>
        ))}

        <Section id="faq" title="자주 묻는 질문">
          <div className="mt-5 divide-y divide-slate-200 border-y border-slate-200">
            {body.faq.map(({ question, answer }) => (
              <div key={question} className="py-5">
                <h3 className="text-lg font-bold leading-7 text-slate-900">{question}</h3>
                <p className="mt-2 leading-7 text-slate-700"><RichText text={answer} /></p>
              </div>
            ))}
          </div>
        </Section>

        {projects.length > 0 && (
          <Section id="projects" title="관련 설계 사례">
            <ul className="mt-5 grid gap-4 sm:grid-cols-3">
              {projects.map((project) => (
                <li key={project.id} className="relative overflow-hidden rounded-lg border border-slate-200 bg-white transition hover:shadow-lg">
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
                    <h3 className="font-bold leading-6 text-slate-900">
                      <Link to={`/project/gallery/${project.slug}`} className={`${cardLinkClass} after:absolute after:inset-0`}>{project.title}</Link>
                    </h3>
                    {project.description && <p className="mt-1 text-sm text-slate-600">{project.description}</p>}
                  </div>
                </li>
              ))}
            </ul>
          </Section>
        )}

        <Section id="contact" title="상담 안내">
          <p className="mt-4 leading-8 text-slate-700">
            건물 주소나 땅의 지번을 알려 주시면 건축물대장과 토지이용계획을 확인하고 상담해 드립니다. 이 글은 일반적인
            안내이며 법률 자문이 아닙니다. 조례와 허가 조건은 지역마다 다르고, 최종 판단은 관할기관이 합니다.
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
          <ul className="mt-5 list-disc space-y-2 pl-5 leading-7 text-slate-700">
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

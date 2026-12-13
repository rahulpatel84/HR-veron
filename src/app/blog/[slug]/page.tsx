import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import BlogCover from '@/components/blog/BlogCover';
import Inline, { stripInline } from '@/components/blog/Inline';
import { PostCard } from '@/components/blog/BlogIndex';
import { CheckIcon } from '@/components/ui';
import { author, formatDate, getPost, posts, sortedPosts, type Block, type Post } from '@/data/blog';
import { business, services } from '@/data/business';

export const dynamicParams = false;

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  const url = `${business.url}/blog/${post.slug}/`;
  return {
    title: `${post.title} | Small Steps HR`,
    description: post.excerpt,
    authors: [{ name: author.name }],
    keywords: post.tags,
    alternates: { canonical: url },
    openGraph: { title: post.title, description: post.excerpt, type: 'article', url, publishedTime: post.date, authors: [author.name], tags: post.tags },
    twitter: { card: 'summary_large_image', title: post.title, description: post.excerpt },
  };
}

function CtaCard({ post }: { post: Post }) {
  const service = services.find((s) => s.id === post.service);
  return (
    <aside className="not-prose relative my-12 overflow-hidden rounded-[1.75rem] bg-[#3F4925] p-8 text-white sm:p-10">
      <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-[#567359] opacity-50 blur-3xl" aria-hidden />
      <div className="relative">
        <div className="flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-sm font-semibold text-[#3F4925]">HS</span>
          <div className="text-sm text-[#E8F5E8]/80">A note from Hannah</div>
        </div>
        <h3 className="mt-5 text-2xl font-semibold tracking-tight sm:text-3xl">{post.cta.title}</h3>
        <p className="mt-3 max-w-xl leading-relaxed text-[#E8F5E8]/85">{post.cta.body}</p>
        <div className="mt-7 flex flex-col gap-3 sm:flex-row">
          <a
            href={business.contact.booking}
            target="_blank"
            rel="noopener noreferrer"
            className="btn inline-flex items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#3F4925] transition hover:bg-[#E8F5E8]"
          >
            Book a free 30-minute call →
          </a>
          {service && (
            <Link
              href={`/services/#${service.id}`}
              className="btn inline-flex items-center justify-center rounded-full border border-white/25 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              {service.title}
            </Link>
          )}
        </div>
      </div>
    </aside>
  );
}

function renderBlock(block: Block, i: number, post: Post) {
  switch (block.type) {
    case 'p':
      return <p key={i}><Inline text={block.text} /></p>;
    case 'h2':
      return <h2 key={i}>{block.text}</h2>;
    case 'ul':
      return (
        <ul key={i}>
          {block.items.map((it) => <li key={it}><Inline text={it} /></li>)}
        </ul>
      );
    case 'quote':
      return (
        <blockquote key={i} className="my-10 border-l-2 border-[#3F4925] pl-6 text-xl font-medium leading-relaxed text-[#3F4925]">
          &ldquo;{block.text}&rdquo;
        </blockquote>
      );
    case 'callout':
      return (
        <div key={i} className="my-8 rounded-2xl border border-[#3F4925]/15 bg-[#F7FBF6] p-6">
          <div className="text-sm font-semibold text-[#3F4925]">{block.title}</div>
          <p className="mt-2 text-[15px] leading-relaxed text-gray-700"><Inline text={block.text} /></p>
        </div>
      );
    case 'steps':
      return (
        <ol key={i} className="my-8 space-y-3">
          {block.items.map((s, n) => (
            <li key={s.title} className="flex gap-4 rounded-2xl border border-gray-200 bg-white p-5">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#E8F5E8] text-sm font-semibold text-[#3F4925]">{n + 1}</span>
              <div>
                <div className="font-semibold text-gray-900">{s.title}</div>
                <p className="mt-1 text-[15px] leading-relaxed text-gray-600"><Inline text={s.text} /></p>
              </div>
            </li>
          ))}
        </ol>
      );
    case 'cta':
      return <CtaCard key={i} post={post} />;
  }
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const url = `${business.url}/blog/${post.slug}/`;
  const related = sortedPosts.filter((p) => p.slug !== post.slug && p.category === post.category).concat(sortedPosts.filter((p) => p.slug !== post.slug && p.category !== post.category)).slice(0, 3);
  const headings = post.body.filter((b): b is Extract<Block, { type: 'h2' }> => b.type === 'h2');

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    dateModified: post.date,
    author: { '@type': 'Person', name: author.name, jobTitle: author.role, url: `${business.url}/about/` },
    publisher: { '@type': 'Organization', name: business.name, url: business.url, logo: { '@type': 'ImageObject', url: `${business.url}/Small_Steps_HR_logo.png` } },
    mainEntityOfPage: url,
    url,
    keywords: post.tags.join(', '),
    articleSection: post.category,
    inLanguage: 'en-GB',
    wordCount: post.body.reduce((n, b) => n + JSON.stringify(b).split(/\s+/).length, 0),
    citation: post.sources.map((s) => s.url),
    abstract: stripInline(post.excerpt),
  };

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} />

      <article>
        <header className="relative overflow-hidden border-b border-gray-100">
          <div className="relative mx-auto max-w-7xl px-4 pb-10 pt-10 sm:px-6 lg:px-8 lg:pt-14">
            <nav className="flex items-center gap-2 text-sm text-gray-500" aria-label="Breadcrumb">
              <Link href="/blog/" className="hover:text-[#3F4925]">Insights</Link>
              <span>/</span>
              <span className="text-[#3F4925]">{post.category}</span>
            </nav>
            <h1 className="animate-fade-up mt-5 max-w-4xl text-3xl font-semibold leading-[1.12] tracking-tight text-gray-900 sm:text-4xl lg:text-5xl">{post.title}</h1>
            <p className="mt-5 max-w-3xl text-lg leading-relaxed text-gray-600">{post.excerpt}</p>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-gray-500">
              <Link href="/about/" className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#3F4925] text-xs font-semibold text-white">HS</span>
                <span>
                  <span className="block font-semibold text-gray-900">{author.name}</span>
                  <span className="text-xs">{author.role}</span>
                </span>
              </Link>
              <span>
                <time dateTime={post.date}>{formatDate(post.date)}</time> · {post.readMinutes} min read
              </span>
            </div>
          </div>
          <div className="relative mx-auto max-w-7xl px-4 pb-12 sm:px-6 lg:px-8">
            <div className="aspect-[16/8] overflow-hidden lg:aspect-[21/9] rounded-[2rem] shadow-xl shadow-[#3F4925]/10">
              <BlogCover post={post} size="lg" />
            </div>
          </div>
        </header>

        <div className="mx-auto grid max-w-7xl gap-12 px-4 py-14 sm:px-6 lg:grid-cols-[minmax(0,1fr)_280px] lg:px-8">
          <div className="max-w-3xl space-y-5 text-[17px] leading-[1.75] text-gray-700 [&_a:not(.btn)]:font-medium [&_a:not(.btn)]:text-[#3F4925] [&_a:not(.btn)]:underline-offset-2 [&_a:not(.btn):hover]:underline [&_h2]:!mt-12 [&_h2]:text-2xl [&_h2]:font-semibold [&_h2]:tracking-tight [&_h2]:text-gray-900 [&_li]:pl-1 [&_strong]:font-semibold [&_strong]:text-gray-900 [&>ul]:list-disc [&>ul]:space-y-2 [&>ul]:pl-6 [&>ul]:marker:text-[#567359]">
            {post.body.map((b, i) => renderBlock(b, i, post))}

            <p className="!mt-10 rounded-xl bg-gray-50 p-4 text-sm leading-relaxed text-gray-500">
              This article is general guidance based on the position at the date of publication and isn’t legal advice. Every situation is different — if you’re unsure, get in touch.
            </p>

            <section className="!mt-10 border-t border-gray-100 pt-8">
              <h2 className="!mt-0 !text-base">Sources</h2>
              <ul className="mt-3 space-y-2 text-sm">
                {post.sources.map((s) => (
                  <li key={s.url} className="flex gap-2">
                    <span className="mt-1 text-[#567359]"><CheckIcon className="h-3.5 w-3.5" /></span>
                    <a href={s.url} target="_blank" rel="noopener noreferrer">{s.label}</a>
                  </li>
                ))}
              </ul>
            </section>

            <div className="!mt-8 flex flex-wrap gap-2">
              {post.tags.map((t) => (
                <span key={t} className="rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-600">{t}</span>
              ))}
            </div>
          </div>

          <aside className="hidden lg:block">
            <div className="sticky top-28 space-y-6">
              {headings.length > 0 && (
                <div>
                  <div className="text-xs font-semibold uppercase tracking-[0.18em] text-[#567359]">In this article</div>
                  <ul className="mt-4 space-y-2 border-l border-gray-200 text-sm">
                    {headings.map((h) => (
                      <li key={h.text} className="-ml-px border-l border-transparent pl-4 text-gray-600">{h.text}</li>
                    ))}
                  </ul>
                </div>
              )}
              <div className="rounded-2xl border border-gray-200 p-5">
                <div className="text-sm font-semibold text-gray-900">Need help with this?</div>
                <p className="mt-1 text-sm text-gray-600">Free, confidential 30-minute call with Hannah.</p>
                <a
                  href={business.contact.booking}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 block rounded-full bg-[#3F4925] py-2.5 text-center text-sm font-semibold text-white transition hover:bg-[#2D3518]"
                >
                  Book a call
                </a>
              </div>
            </div>
          </aside>
        </div>
      </article>

      <section className="bg-[#FAFAF7] py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between gap-4">
            <h2 className="text-2xl font-semibold tracking-tight text-gray-900 sm:text-3xl">Keep reading</h2>
            <Link href="/blog/" className="text-sm font-semibold text-[#3F4925]">All articles →</Link>
          </div>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((p) => <PostCard key={p.slug} post={p} />)}
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}

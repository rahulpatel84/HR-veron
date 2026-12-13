'use client';

import Link from 'next/link';
import { useState } from 'react';
import BlogCover from './BlogCover';
import { author, formatDate, type Post } from '@/data/blog';

export function PostCard({ post }: { post: Post }) {
  return (
    <Link
      href={`/blog/${post.slug}/`}
      className="group flex flex-col overflow-hidden rounded-[1.75rem] border border-gray-200 bg-white transition hover:-translate-y-1 hover:border-[#3F4925]/25 hover:shadow-xl hover:shadow-[#3F4925]/5"
    >
      <div className="aspect-[16/9]">
        <BlogCover post={post} size="sm" />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <div className="text-xs font-medium text-gray-500">
          {formatDate(post.date)} · {post.readMinutes} min read
        </div>
        <h3 className="mt-2 text-lg font-semibold leading-snug tracking-tight text-gray-900 group-hover:text-[#3F4925]">{post.title}</h3>
        <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-gray-600">{post.excerpt}</p>
        <span className="mt-auto pt-5 text-sm font-semibold text-[#3F4925]">
          Read article <span className="inline-block transition group-hover:translate-x-0.5">→</span>
        </span>
      </div>
    </Link>
  );
}

export default function BlogIndex({ posts, categories }: { posts: Post[]; categories: string[] }) {
  const [active, setActive] = useState<string>('All');
  const [featured, ...rest] = posts;
  const filtered = active === 'All' ? rest : posts.filter((p) => p.category === active);

  return (
    <>
      {active === 'All' && featured && (
        <Link
          href={`/blog/${featured.slug}/`}
          className="group grid overflow-hidden rounded-[2rem] border border-gray-200 bg-white transition hover:shadow-2xl hover:shadow-[#3F4925]/10 lg:grid-cols-[1.15fr_1fr]"
        >
          <div className="aspect-[16/10] lg:aspect-auto lg:min-h-[380px]">
            <BlogCover post={featured} size="lg" />
          </div>
          <div className="flex flex-col justify-center p-8 sm:p-10 lg:p-12">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#567359]">
              <span className="rounded-full bg-[#E8F5E8] px-2.5 py-1 text-[#3F4925]">Latest</span>
              {featured.category}
            </div>
            <h2 className="mt-4 text-2xl font-semibold leading-tight tracking-tight text-gray-900 group-hover:text-[#3F4925] sm:text-3xl">{featured.title}</h2>
            <p className="mt-4 leading-relaxed text-gray-600">{featured.excerpt}</p>
            <div className="mt-8 flex items-center gap-3 text-sm text-gray-500">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#3F4925] text-xs font-semibold text-white">HS</span>
              <span>
                <span className="font-semibold text-gray-900">{author.name}</span> · {formatDate(featured.date)} · {featured.readMinutes} min
              </span>
            </div>
          </div>
        </Link>
      )}

      <div className="mt-14 flex flex-wrap items-center justify-between gap-4">
        <h2 className="text-2xl font-semibold tracking-tight text-gray-900">{active === 'All' ? 'More articles' : active}</h2>
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter by category">
          {['All', ...categories].map((c) => (
            <button
              key={c}
              role="tab"
              aria-selected={active === c}
              onClick={() => setActive(c)}
              className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                active === c ? 'bg-[#3F4925] text-white' : 'border border-gray-200 bg-white text-gray-700 hover:border-[#3F4925] hover:text-[#3F4925]'
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((p) => (
          <PostCard key={p.slug} post={p} />
        ))}
      </div>
    </>
  );
}

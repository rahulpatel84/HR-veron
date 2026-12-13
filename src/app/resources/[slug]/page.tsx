import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { CheckIcon, CtaBand } from '@/components/ui';
import ResourceBlocks from '@/components/resources/ResourceBlocks';
import ResourceCard, { CoverMockup, DownloadButton, DownloadIcon } from '@/components/resources/ResourceCard';
import { getResource, pageCount, pdfFileName, pdfPath, resources, sortedResources } from '@/data/resources';
import { business, services } from '@/data/business';
import { formatDate } from '@/data/blog';

export const dynamicParams = false;

export function generateStaticParams() {
  return resources.map((r) => ({ slug: r.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const r = getResource(slug);
  if (!r) return {};
  const url = `${business.url}/resources/${r.slug}/`;
  return {
    title: `${r.title} (Free ${r.kind}) | Small Steps HR`,
    description: r.summary,
    alternates: { canonical: url },
    openGraph: { title: `${r.title}: free ${r.kind.toLowerCase()}`, description: r.summary, type: 'article', url, publishedTime: r.date },
    twitter: { card: 'summary_large_image', title: r.title, description: r.summary },
  };
}

export default async function ResourcePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const r = getResource(slug);
  if (!r) notFound();

  const url = `${business.url}/resources/${r.slug}/`;
  const service = services.find((s) => s.id === r.service);
  const others = sortedResources.filter((x) => x.slug !== r.slug).slice(0, 4);
  const pages = pageCount(r);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Report',
    name: r.title,
    alternativeHeadline: r.subtitle,
    description: r.summary,
    url,
    datePublished: r.date,
    inLanguage: 'en-GB',
    isAccessibleForFree: true,
    numberOfPages: pages,
    author: { '@type': 'Person', name: business.founder.name, url: `${business.url}/about/` },
    publisher: { '@type': 'Organization', name: business.name, url: business.url },
    encoding: { '@type': 'MediaObject', contentUrl: `${business.url}${pdfPath(r)}`, encodingFormat: 'application/pdf' },
    citation: r.sources.map((s) => s.url),
  };

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} />

      {/* Hero */}
      <header className="relative overflow-hidden border-b border-gray-100 bg-gradient-to-b from-[#F7FBF6] to-white">
        <div className="absolute -right-32 -top-32 h-[460px] w-[460px] rounded-full bg-[#E8F5E8] opacity-80 blur-3xl" aria-hidden />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 pb-16 pt-10 sm:px-6 lg:grid-cols-[1.2fr_1fr] lg:gap-20 lg:px-8 lg:pb-24 lg:pt-14">
          <div>
            <nav className="flex items-center gap-2 text-sm text-gray-500" aria-label="Breadcrumb">
              <Link href="/resources/" className="hover:text-[#3F4925]">Resources</Link>
              <span>/</span>
              <span className="text-[#3F4925]">{r.kind}</span>
            </nav>
            <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-[#3F4925]/15 bg-white px-3 py-1.5 text-xs font-semibold text-[#3F4925] shadow-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-[#3F4925]" />
              Free {r.kind.toLowerCase()} · {r.edition}
            </div>
            <h1 className="animate-fade-up mt-5 text-4xl font-semibold leading-[1.08] tracking-tight text-gray-900 sm:text-5xl">{r.title}</h1>
            <p className="mt-4 text-xl leading-snug text-[#3F4925]">{r.subtitle}</p>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-gray-600">{r.summary}</p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <DownloadButton resource={r} size="lg" />
              <a href="#read" className="inline-flex items-center justify-center rounded-full border border-gray-300 bg-white px-7 py-4 text-base font-semibold text-gray-800 transition hover:border-[#3F4925] hover:text-[#3F4925]">
                Read online
              </a>
            </div>
            <dl className="mt-8 flex flex-wrap gap-x-8 gap-y-3 text-sm">
              {[
                ['Format', 'PDF'],
                ['Length', `${pages} pages`],
                ['Published', formatDate(r.date)],
                ['Price', 'Free, no sign-up'],
              ].map(([k, v]) => (
                <div key={k}>
                  <dt className="text-gray-500">{k}</dt>
                  <dd className="font-semibold text-gray-900">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="mx-auto w-full max-w-[380px]">
            <CoverMockup resource={r} className="rotate-2 transition duration-500 hover:rotate-0" />
          </div>
        </div>
      </header>

      {/* Key stats */}
      <section className="border-b border-gray-100 py-14">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 sm:grid-cols-3 sm:px-6 lg:px-8">
          {r.keyStats.map((s) => (
            <div key={s.label} className="border-l-2 border-[#3F4925] pl-5">
              <div className="text-4xl font-semibold tracking-tight text-[#3F4925]">{s.value}</div>
              <p className="mt-2 text-sm leading-relaxed text-gray-600">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Inside */}
      <section className="py-16 lg:py-20">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[1fr_1.3fr] lg:px-8">
          <div>
            <div className="text-xs font-semibold uppercase tracking-[0.18em] text-[#567359]">What you’ll learn</div>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-gray-900">Inside this {r.kind.toLowerCase()}</h2>
            <p className="mt-3 text-gray-600">Written for: {r.audience}.</p>
            <ul className="mt-8 space-y-4">
              {r.highlights.map((h) => (
                <li key={h} className="flex gap-3">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#E8F5E8] text-[#3F4925]"><CheckIcon className="h-3.5 w-3.5" /></span>
                  <span className="text-gray-800">{h}</span>
                </li>
              ))}
            </ul>
          </div>
          <ol className="divide-y divide-gray-100 rounded-[1.75rem] border border-gray-200 bg-white">
            {r.chapters.map((c, i) => (
              <li key={c.title}>
                <a href={`#ch-${i + 1}`} className="flex items-start gap-5 p-5 transition hover:bg-[#F7FBF6] sm:p-6">
                  <span className="text-sm font-semibold tabular-nums text-[#567359]">{String(i + 1).padStart(2, '0')}</span>
                  <span>
                    <span className="block font-semibold text-gray-900">{c.title}</span>
                    <span className="mt-1 block text-sm text-gray-600">{c.summary}</span>
                  </span>
                </a>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Read online */}
      <section id="read" className="scroll-mt-24 border-t border-gray-100 bg-[#FAFAF7] py-16 lg:py-20">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[minmax(0,1fr)_280px] lg:px-8">
          <div className="min-w-0">
            <div className="text-xs font-semibold uppercase tracking-[0.18em] text-[#567359]">Read online</div>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-gray-900">The full {r.kind.toLowerCase()}</h2>
            <div className="mt-10 space-y-10">
              {r.chapters.map((c, i) => (
                <article key={c.title} id={`ch-${i + 1}`} className="scroll-mt-24 rounded-[1.75rem] bg-white p-6 ring-1 ring-gray-200 sm:p-10">
                  <div className="text-sm font-semibold text-[#567359]">Chapter {i + 1}</div>
                  <h3 className="mt-1 text-2xl font-semibold tracking-tight text-gray-900">{c.title}</h3>
                  <p className="mt-2 text-gray-500">{c.summary}</p>
                  <div className="mt-6 space-y-5 text-[16px] [&_strong]:font-semibold [&_strong]:text-gray-900">
                    <ResourceBlocks blocks={c.blocks} />
                  </div>
                </article>
              ))}
            </div>

            <div className="mt-10 rounded-[1.75rem] bg-white p-6 ring-1 ring-gray-200 sm:p-10">
              <h3 className="text-lg font-semibold text-gray-900">Sources</h3>
              <ul className="mt-4 space-y-2 text-sm">
                {r.sources.map((s) => (
                  <li key={s.url} className="flex gap-2">
                    <span className="mt-1 text-[#567359]"><CheckIcon className="h-3.5 w-3.5" /></span>
                    <a href={s.url} target="_blank" rel="noopener noreferrer" className="font-medium text-[#3F4925] hover:underline">{s.label}</a>
                  </li>
                ))}
              </ul>
              <p className="mt-6 rounded-xl bg-gray-50 p-4 text-sm leading-relaxed text-gray-500">
                This {r.kind.toLowerCase()} is general guidance based on the position in {r.edition} and isn’t legal advice. Several 2027 measures depend on regulations still being finalised, so dates may change.
              </p>
            </div>
          </div>

          <aside className="hidden lg:block">
            <div className="sticky top-28 space-y-6">
              <div className="rounded-[1.5rem] bg-white p-5 ring-1 ring-gray-200">
                <div className="mx-auto w-28"><CoverMockup resource={r} /></div>
                <div className="mt-5 text-center text-sm font-semibold text-gray-900">Take it with you</div>
                <p className="mt-1 text-center text-xs text-gray-500">{pages}-page PDF · free</p>
                <a
                  href={pdfPath(r)}
                  download={pdfFileName(r)}
                  className="mt-4 flex items-center justify-center gap-2 rounded-full bg-[#3F4925] py-2.5 text-sm font-semibold text-white transition hover:bg-[#2D3518]"
                >
                  <DownloadIcon /> Download PDF
                </a>
              </div>
              <div className="rounded-[1.5rem] bg-[#3F4925] p-5 text-white">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-xs font-semibold text-[#3F4925]">HS</span>
                  <div>
                    <div className="text-sm font-semibold">{business.founder.name}</div>
                    <div className="text-xs text-[#E8F5E8]/75">{business.founder.role}</div>
                  </div>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-[#E8F5E8]/85">I can help you put this into practice. Book a free, confidential 30-minute call.</p>
                <a href={business.contact.booking} target="_blank" rel="noopener noreferrer" className="mt-4 block rounded-full bg-white py-2.5 text-center text-sm font-semibold text-[#3F4925] transition hover:bg-[#E8F5E8]">
                  Book a call
                </a>
                {service && (
                  <Link href={`/services/#${service.id}`} className="mt-2 block text-center text-xs font-medium text-[#E8F5E8]/80 hover:text-white">
                    Related: {service.title} →
                  </Link>
                )}
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* Download band */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center justify-between gap-6 rounded-[2rem] border border-gray-200 p-8 sm:flex-row sm:p-10">
            <div className="flex items-center gap-6">
              <div className="hidden w-20 shrink-0 sm:block"><CoverMockup resource={r} /></div>
              <div>
                <h2 className="text-2xl font-semibold tracking-tight text-gray-900">Get the designed PDF</h2>
                <p className="mt-1 text-gray-600">Print it, share it with your managers, or keep it for later. Free, no email needed.</p>
              </div>
            </div>
            <DownloadButton resource={r} size="lg" className="shrink-0" />
          </div>
        </div>
      </section>

      {/* More resources */}
      <section className="bg-[#FAFAF7] py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between gap-4">
            <h2 className="text-2xl font-semibold tracking-tight text-gray-900 sm:text-3xl">More free resources</h2>
            <Link href="/resources/" className="text-sm font-semibold text-[#3F4925]">All resources →</Link>
          </div>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {others.map((o) => <ResourceCard key={o.slug} resource={o} />)}
          </div>
        </div>
      </section>

      <div className="pt-16">
        <CtaBand title="I can help you with that." body="Book a free 30-minute call and we’ll turn this guide into a plan for your business." />
      </div>
      <Footer />
    </div>
  );
}

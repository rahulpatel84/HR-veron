import type { Metadata } from 'next';
import Link from 'next/link';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { CheckIcon, CtaBand, PageHero } from '@/components/ui';
import ResourceCard, { CoverMockup, DownloadButton } from '@/components/resources/ResourceCard';
import { pageCount, sortedResources } from '@/data/resources';
import { business } from '@/data/business';

export const metadata: Metadata = {
  title: 'Free HR Whitepapers & Guides for UK SMEs | Small Steps HR',
  description:
    'Free downloadable HR whitepapers and guides for UK small businesses: The State of HR in the Age of AI, the Employment Rights Act implementation guide, an AI policy toolkit, a first-hire playbook and an absence benchmark.',
  alternates: { canonical: `${business.url}/resources/` },
  openGraph: { title: 'Free HR whitepapers & guides - Small Steps HR', type: 'website', url: `${business.url}/resources/` },
};

export default function ResourcesPage() {
  const [featured, ...rest] = sortedResources;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Small Steps HR resources & whitepapers',
    url: `${business.url}/resources/`,
    hasPart: sortedResources.map((r) => ({
      '@type': 'Report',
      name: r.title,
      alternativeHeadline: r.subtitle,
      url: `${business.url}/resources/${r.slug}/`,
      datePublished: r.date,
      author: { '@type': 'Person', name: business.founder.name },
      isAccessibleForFree: true,
    })),
  };

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} />
      <PageHero
        eyebrow="Resources & whitepapers"
        title={
          <>
            Free HR guides,
            <br />
            <span className="gradient-text">built for growing teams.</span>
          </>
        }
        intro="Research-backed whitepapers, toolkits and playbooks for UK startups and SMEs, written by Hannah in plain English. Download them free, no sign-up needed."
      >
        <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-gray-600">
          {[`${sortedResources.length} free downloads`, 'No email required', 'Updated for 2027 law changes'].map((t) => (
            <span key={t} className="inline-flex items-center gap-2">
              <span className="text-[#567359]"><CheckIcon /></span>
              {t}
            </span>
          ))}
        </div>
      </PageHero>

      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Featured */}
          <div className="relative overflow-hidden rounded-[2rem] bg-[#F7FBF6] ring-1 ring-[#3F4925]/10">
            <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[#E8F5E8] blur-3xl" aria-hidden />
            <div className="relative grid items-center gap-10 p-8 sm:p-12 lg:grid-cols-[1fr_1.15fr] lg:gap-16 lg:p-16">
              <Link href={`/resources/${featured.slug}/`} className="mx-auto w-full max-w-[320px] lg:max-w-[360px]" aria-label={featured.title}>
                <CoverMockup resource={featured} className="-rotate-2 transition duration-500 hover:rotate-0" />
              </Link>
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#567359]">
                  <span className="rounded-full bg-[#3F4925] px-2.5 py-1 text-white">New</span>
                  Flagship {featured.kind.toLowerCase()} · {pageCount(featured)} pages
                </div>
                <h2 className="mt-4 text-3xl font-semibold leading-tight tracking-tight text-gray-900 sm:text-4xl">{featured.title}</h2>
                <p className="mt-2 text-lg text-[#3F4925]">{featured.subtitle}</p>
                <p className="mt-5 leading-relaxed text-gray-600">{featured.summary}</p>
                <div className="mt-6 grid gap-3 sm:grid-cols-3">
                  {featured.keyStats.map((s) => (
                    <div key={s.label} className="rounded-2xl bg-white p-4 ring-1 ring-gray-200">
                      <div className="text-2xl font-semibold tracking-tight text-[#3F4925]">{s.value}</div>
                      <div className="mt-1 text-xs leading-snug text-gray-600">{s.label}</div>
                    </div>
                  ))}
                </div>
                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <DownloadButton resource={featured} size="lg" />
                  <Link href={`/resources/${featured.slug}/`} className="text-sm font-semibold text-[#3F4925] hover:underline">
                    Preview what’s inside →
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Library */}
          <div className="mt-16 flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="text-2xl font-semibold tracking-tight text-gray-900 sm:text-3xl">The library</h2>
              <p className="mt-2 text-gray-600">Practical guides you can act on this week.</p>
            </div>
            <Link href="/blog/" className="text-sm font-semibold text-[#3F4925] hover:underline">Prefer short reads? Visit the blog →</Link>
          </div>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {rest.map((r) => <ResourceCard key={r.slug} resource={r} />)}
          </div>
        </div>
      </section>

      <CtaBand title="Want this applied to your business?" body="Book a free 30-minute call and I’ll tell you which of these changes matter most for your team, and what to do first." />
      <Footer />
    </div>
  );
}

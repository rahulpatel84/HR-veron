import Link from 'next/link';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import ServiceIcon from '@/components/ServiceIcon';
import { CheckIcon, CtaBand, Eyebrow, PageHero } from '@/components/ui';
import { business, services } from '@/data/business';

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <PageHero
        eyebrow="Services"
        title={
          <>
            Every part of HR,
            <br />
            <span className="gradient-text">sized for your business.</span>
          </>
        }
        intro="From your first employment contract to a full people strategy — practical, compliant HR support for UK startups and SMEs, delivered by an experienced consultant."
      >
        <div className="mt-8 flex flex-wrap gap-2">
          {services.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              className="rounded-full border border-gray-200 bg-white px-4 py-2 text-sm font-medium text-gray-700 transition hover:border-[#3F4925] hover:text-[#3F4925]"
            >
              {s.title}
            </a>
          ))}
        </div>
      </PageHero>

      <section className="py-20 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[240px_1fr] lg:px-8">
          {/* Sticky in-page nav */}
          <aside className="hidden lg:block">
            <nav className="sticky top-28 space-y-1" aria-label="Services">
              <Eyebrow>On this page</Eyebrow>
              <ul className="mt-4 space-y-1 border-l border-gray-200">
                {services.map((s) => (
                  <li key={s.id}>
                    <a href={`#${s.id}`} className="-ml-px block border-l border-transparent py-1.5 pl-4 text-sm text-gray-600 transition hover:border-[#3F4925] hover:text-[#3F4925]">
                      {s.title}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </aside>

          <div className="space-y-6">
            {services.map((s, i) => (
              <article
                key={s.id}
                id={s.id}
                className="scroll-mt-28 overflow-hidden rounded-[1.75rem] border border-gray-200 bg-white transition-shadow hover:shadow-xl hover:shadow-[#3F4925]/5"
              >
                <div className="grid gap-0 md:grid-cols-[1fr_1.15fr]">
                  <div className={`flex flex-col p-8 sm:p-10 ${i % 2 === 0 ? 'bg-[#F7FBF6]' : 'bg-[#FAFAF7]'}`}>
                    <div className="flex items-center justify-between">
                      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#3F4925] text-white shadow-lg shadow-[#3F4925]/20">
                        <ServiceIcon id={s.id} className="h-7 w-7" />
                      </div>
                      <span className="font-mono text-sm font-semibold text-[#567359]/70">{String(i + 1).padStart(2, '0')}</span>
                    </div>
                    <h2 className="mt-8 text-2xl font-semibold tracking-tight text-gray-900 sm:text-3xl">{s.title}</h2>
                    <p className="mt-3 leading-relaxed text-gray-600">{s.description}</p>
                    <div className="mt-auto flex flex-wrap gap-3 pt-8">
                      <a
                        href={business.contact.booking}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rounded-full bg-[#3F4925] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#2D3518]"
                      >
                        Discuss this →
                      </a>
                      <Link href="/pricing" className="rounded-full border border-gray-200 bg-white px-5 py-2.5 text-sm font-semibold text-gray-900 transition hover:border-[#3F4925] hover:text-[#3F4925]">
                        Pricing
                      </Link>
                    </div>
                  </div>
                  <div className="p-8 sm:p-10">
                    <Eyebrow>What&apos;s included</Eyebrow>
                    <ul className="mt-5 grid gap-3 sm:grid-cols-2 md:grid-cols-1 xl:grid-cols-2">
                      {s.features.map((f) => (
                        <li key={f} className="flex items-start gap-3 rounded-xl border border-gray-100 bg-white p-3.5 text-sm font-medium text-gray-700">
                          <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#E8F5E8] text-[#3F4925]">
                            <CheckIcon className="h-3 w-3" />
                          </span>
                          {f}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Not sure where to start */}
      <section className="pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-4 md:grid-cols-3">
            {[
              ['Just need a document?', 'Contracts from £250 and policies from £58 — no retainer needed.', '/pricing', 'One-off prices'],
              ['Need ongoing support?', 'Monthly pillars from £350, sized to your headcount.', '/pricing', 'Compare pillars'],
              ['Got a live issue?', 'Grievance, disciplinary or restructure on the go? Get help quickly.', '/contact', 'Get in touch'],
            ].map(([t, b, href, cta]) => (
              <Link key={t} href={href} className="group rounded-3xl border border-gray-200 p-7 transition hover:-translate-y-1 hover:border-[#3F4925]/30 hover:shadow-lg">
                <h3 className="text-lg font-semibold text-gray-900">{t}</h3>
                <p className="mt-2 text-sm text-gray-600">{b}</p>
                <span className="mt-5 inline-block text-sm font-semibold text-[#3F4925]">
                  {cta} <span className="inline-block transition group-hover:translate-x-0.5">→</span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBand title="Not sure which service you need?" body="Tell Hannah what's going on and she'll point you to the right support — in a free 30-minute call." />
      <Footer />
    </div>
  );
}

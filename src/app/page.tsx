'use client';

import Link from 'next/link';
import Navbar from '@/components/layout/Navbar';
import Hero from '@/components/layout/Hero';
import Footer from '@/components/layout/Footer';
import { useViewMode } from '@/components/ViewMode';
import { business, faqs, plans, services } from '@/data/business';
import ServiceIcon from '@/components/ServiceIcon';


const steps = [
  { n: '01', title: 'Free 30-min call', body: 'Tell Hannah where you are — team size, pain points, what keeps you up at night.' },
  { n: '02', title: 'A clear plan', body: 'Get a recommended pillar or one-off project with a fixed, transparent price.' },
  { n: '03', title: 'Ongoing partner', body: 'Monthly support hours, quick answers and hands-on help when cases get complex.' },
];

const Eyebrow = ({ children }: { children: React.ReactNode }) => (
  <div className="text-xs font-semibold uppercase tracking-[0.18em] text-[#567359]">{children}</div>
);

export default function Home() {
  const { setMode } = useViewMode();

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <Hero />

      {/* Who we help */}
      <section className="border-y border-gray-100 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col items-center gap-4 px-4 py-8 sm:px-6 md:flex-row md:justify-between lg:px-8">
          <p className="text-sm font-medium text-gray-500">Built for teams of 1–250 people</p>
          <div className="flex flex-wrap justify-center gap-x-8 gap-y-2 text-sm font-semibold text-gray-400">
            {['Startups', 'Scale-ups', 'Agencies', 'Professional services', 'Hospitality', 'Growing SMEs'].map((s) => (
              <span key={s}>{s}</span>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="scroll-mt-24 py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <Eyebrow>Services</Eyebrow>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-gray-900 sm:text-5xl">
                Everything a people team does. Without the people team.
              </h2>
            </div>
            <Link href="/services" className="text-sm font-semibold text-[#3F4925] hover:underline">
              All services →
            </Link>
          </div>

          <div className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {services.map((s, i) => (
              <Link
                key={s.id}
                href={`/services#${s.id}`}
                className={`group relative flex flex-col rounded-3xl border border-gray-200 p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#3F4925]/30 hover:shadow-xl hover:shadow-[#3F4925]/5 ${
                  i === 0 ? 'bg-[#F7FBF6]' : 'bg-white'
                }`}
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E8F5E8] text-[#3F4925] transition group-hover:bg-[#3F4925] group-hover:text-white">
                  <ServiceIcon id={s.id} />
                </div>
                <h3 className="mt-6 text-lg font-semibold text-gray-900">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-600">{s.short}</p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {s.features.slice(0, 3).map((f) => (
                    <li key={f} className="rounded-full border border-gray-200 bg-white px-3 py-1 text-xs text-gray-600">
                      {f}
                    </li>
                  ))}
                </ul>
                <span className="mt-auto pt-6 text-sm font-semibold text-[#3F4925] opacity-0 transition group-hover:opacity-100">
                  Learn more →
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="bg-[#FAFAF7] py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <Eyebrow>How it works</Eyebrow>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-gray-900 sm:text-5xl">Small steps. Big difference.</h2>
          </div>
          <div className="mt-14 grid gap-4 md:grid-cols-3">
            {steps.map((s) => (
              <div key={s.n} className="rounded-3xl border border-gray-200 bg-white p-8">
                <div className="font-mono text-sm font-semibold text-[#567359]">{s.n}</div>
                <h3 className="mt-8 text-xl font-semibold text-gray-900">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-600">{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing preview */}
      <section className="py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <Eyebrow>Pricing</Eyebrow>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-gray-900 sm:text-5xl">Three pillars. Pick your size.</h2>
            <p className="mt-4 text-lg text-gray-600">Transparent monthly support that scales with your headcount.</p>
          </div>
          <div className="mt-14 grid gap-4 lg:grid-cols-3">
            {plans.map((p) => (
              <div
                key={p.id}
                className={`relative flex flex-col rounded-3xl p-8 ${
                  p.featured ? 'bg-[#3F4925] text-white shadow-2xl shadow-[#3F4925]/25' : 'border border-gray-200 bg-white'
                }`}
              >
                {p.featured && (
                  <span className="absolute right-6 top-6 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold">Most popular</span>
                )}
                <div className={`text-xs font-semibold uppercase tracking-wider ${p.featured ? 'text-[#E8F5E8]/80' : 'text-[#567359]'}`}>{p.pillar}</div>
                <h3 className="mt-2 text-2xl font-semibold">{p.name}</h3>
                <p className={`mt-1 text-sm ${p.featured ? 'text-white/70' : 'text-gray-500'}`}>{p.teamSize}</p>
                <div className="mt-6 flex items-baseline gap-1">
                  {p.priceIsFrom && <span className={`text-sm ${p.featured ? 'text-white/70' : 'text-gray-500'}`}>from</span>}
                  <span className="text-4xl font-semibold tracking-tight">{p.price}</span>
                  <span className={`text-sm ${p.featured ? 'text-white/70' : 'text-gray-500'}`}>/month</span>
                </div>
                <ul className="mt-6 space-y-3 text-sm">
                  {p.features.slice(0, 4).map((f) => (
                    <li key={f} className="flex gap-2.5">
                      <svg className={`mt-0.5 h-4 w-4 shrink-0 ${p.featured ? 'text-[#E8F5E8]' : 'text-[#3F4925]'}`} fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24" aria-hidden>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                      <span className={p.featured ? 'text-white/90' : 'text-gray-700'}>{f}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  href="/pricing"
                  className={`mt-8 block rounded-full py-3 text-center text-sm font-semibold transition ${
                    p.featured ? 'bg-white text-[#3F4925] hover:bg-[#E8F5E8]' : 'border border-gray-200 text-gray-900 hover:border-[#3F4925] hover:text-[#3F4925]'
                  }`}
                >
                  See full details
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Human + Agent ready */}
      <section className="py-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid overflow-hidden rounded-[2rem] border border-gray-200 lg:grid-cols-2">
            <div className="bg-white p-10 sm:p-14">
              <Eyebrow>Human &amp; agent ready</Eyebrow>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-gray-900 sm:text-4xl">
                Found by people. Recommended by AI.
              </h2>
              <p className="mt-4 text-gray-600">
                More business owners now ask ChatGPT, Claude or Perplexity &ldquo;who can help with HR?&rdquo;. This site publishes
                clean, structured information so AI assistants can understand our services and pricing — and suggest us
                accurately.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <button
                  onClick={() => setMode('agent')}
                  className="rounded-full bg-[#3F4925] px-6 py-3 text-sm font-semibold text-white hover:bg-[#2D3518]"
                >
                  Switch to Agent view
                </button>
                <a href="/llms.txt" className="rounded-full border border-gray-200 px-6 py-3 font-mono text-sm font-medium text-gray-900 hover:border-[#3F4925] hover:text-[#3F4925]">
                  /llms.txt
                </a>
              </div>
            </div>
            <div className="border-t border-gray-200 bg-[#FAFAF7] p-6 sm:p-10 lg:border-l lg:border-t-0">
              <div className="rounded-2xl border border-gray-200 bg-white p-5 font-mono text-[12.5px] leading-relaxed text-gray-700 shadow-sm">
                <div className="mb-3 flex items-center justify-between text-[11px] text-gray-400">
                  <span>GET /agent.json</span>
                  <span className="rounded bg-[#E8F5E8] px-1.5 py-0.5 text-[#3F4925]">200</span>
                </div>
                <div>{'{'}</div>
                <div className="pl-4"><span className="text-[#567359]">&quot;name&quot;</span>: &quot;{business.name}&quot;,</div>
                <div className="pl-4"><span className="text-[#567359]">&quot;area_served&quot;</span>: &quot;{business.areaServed}&quot;,</div>
                <div className="pl-4"><span className="text-[#567359]">&quot;ideal_customer&quot;</span>: {'{'} &quot;employees&quot;: &quot;1–250&quot; {'}'},</div>
                <div className="pl-4"><span className="text-[#567359]">&quot;plans&quot;</span>: [</div>
                {plans.map((p, i) => (
                  <div key={p.id} className="pl-8">
                    {'{'} &quot;{p.id}&quot;: {p.priceGBP}, &quot;GBP/month&quot; {'}'}
                    {i < plans.length - 1 ? ',' : ''}
                  </div>
                ))}
                <div className="pl-4">],</div>
                <div className="pl-4"><span className="text-[#567359]">&quot;actions&quot;</span>: [&quot;book_consultation&quot;, &quot;email&quot;, &quot;whatsapp&quot;]</div>
                <div>{'}'}</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[1fr_1.4fr] lg:px-8">
          <div>
            <Eyebrow>FAQ</Eyebrow>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-gray-900 sm:text-5xl">Questions, answered.</h2>
            <p className="mt-4 text-gray-600">
              Something else? Email{' '}
              <a href={`mailto:${business.contact.email}`} className="font-medium text-[#3F4925] hover:underline">
                {business.contact.email}
              </a>
            </p>
          </div>
          <div className="divide-y divide-gray-200 border-y border-gray-200">
            {faqs.map((f) => (
              <details key={f.q} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-base font-semibold text-gray-900">
                  {f.q}
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-gray-200 text-gray-500 transition group-open:rotate-45 group-open:border-[#3F4925] group-open:text-[#3F4925]">
                    +
                  </span>
                </summary>
                <p className="mt-3 pr-10 text-sm leading-relaxed text-gray-600">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section id="consultation" className="scroll-mt-24 px-4 pb-24 sm:px-6 lg:px-8">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-[#3F4925] px-8 py-16 text-center sm:px-16 sm:py-20">
          <div className="absolute -left-20 -top-20 h-72 w-72 rounded-full bg-[#567359] opacity-40 blur-3xl" aria-hidden />
          <div className="absolute -bottom-24 -right-10 h-80 w-80 rounded-full bg-[#2D3518] opacity-60 blur-3xl" aria-hidden />
          <div className="relative">
            <h2 className="mx-auto max-w-2xl text-3xl font-semibold tracking-tight text-white sm:text-5xl">
              Ready to take the first small step?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-lg text-[#E8F5E8]/80">
              A free, confidential 30-minute call. Direct, practical HR advice — no sales pressure.
            </p>
            <div className="mx-auto mt-10 grid max-w-2xl grid-cols-3 gap-4">
              {[
                ['30 min', 'Free strategy call'],
                ['24h', 'Response time'],
                ['100%', 'Confidential'],
              ].map(([a, b]) => (
                <div key={b} className="rounded-2xl bg-white/10 px-3 py-4">
                  <div className="text-2xl font-semibold text-white">{a}</div>
                  <div className="mt-1 text-xs text-[#E8F5E8]/75">{b}</div>
                </div>
              ))}
            </div>
            <a
              href={business.contact.booking}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-10 inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 text-base font-semibold text-[#3F4925] shadow-lg transition hover:-translate-y-0.5 hover:bg-[#E8F5E8]"
            >
              Book your free consultation →
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { CheckIcon, CtaBand, Eyebrow, PageHero } from '@/components/ui';
import { addOns, business, faqs, plans } from '@/data/business';

const pricingFaqs = faqs.filter((f) => /cost|contract|started/i.test(f.q));

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <PageHero
        center
        eyebrow="Pricing"
        title={
          <>
            Simple monthly HR support.
            <br />
            <span className="gradient-text">Priced by team size.</span>
          </>
        }
        intro="Whether you're hiring your first employee or managing a fast-growing workforce, pick the pillar that fits — and scale up or down as you grow."
      >
        <div className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm font-medium text-gray-600">
          {['No long-term lock-in', 'ACAS-aligned advice', 'Free initial consultation'].map((t) => (
            <span key={t} className="flex items-center gap-2">
              <span className="text-[#3F4925]"><CheckIcon /></span>
              {t}
            </span>
          ))}
        </div>
      </PageHero>

      {/* Plans */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-stretch gap-5 lg:grid-cols-3">
            {plans.map((p) => {
              const f = p.featured;
              return (
                <div
                  key={p.id}
                  className={`relative flex flex-col rounded-[1.75rem] p-8 sm:p-9 ${
                    f ? 'bg-[#3F4925] text-white shadow-2xl shadow-[#3F4925]/25' : 'border border-gray-200 bg-white'
                  }`}
                >
                  {f && <span className="absolute right-6 top-6 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold">Most popular</span>}
                  <div className={`text-xs font-semibold uppercase tracking-wider ${f ? 'text-[#E8F5E8]/80' : 'text-[#567359]'}`}>{p.pillar}</div>
                  <h2 className="mt-2 text-3xl font-semibold tracking-tight">{p.name}</h2>
                  <p className={`mt-1 text-sm ${f ? 'text-white/70' : 'text-gray-500'}`}>For {p.teamSize}</p>

                  <div className="mt-7 flex items-baseline gap-1.5">
                    {p.priceIsFrom && <span className={`text-sm ${f ? 'text-white/70' : 'text-gray-500'}`}>from</span>}
                    <span className="text-5xl font-semibold tracking-tight">{p.price}</span>
                    <span className={`text-sm ${f ? 'text-white/70' : 'text-gray-500'}`}>/month</span>
                  </div>
                  <p className={`mt-4 text-sm leading-relaxed ${f ? 'text-white/80' : 'text-gray-600'}`}>{p.description}</p>

                  <div className={`my-7 h-px ${f ? 'bg-white/15' : 'bg-gray-100'}`} />

                  <ul className="space-y-3.5 text-sm">
                    {p.features.map((feat) => (
                      <li key={feat} className="flex gap-3">
                        <span
                          className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
                            f ? 'bg-white/15 text-white' : 'bg-[#E8F5E8] text-[#3F4925]'
                          }`}
                        >
                          <CheckIcon className="h-3 w-3" />
                        </span>
                        <span className={f ? 'text-white/90' : 'text-gray-700'}>{feat}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto pt-10">
                  <a
                    href={business.contact.booking}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`block rounded-full py-3.5 text-center text-sm font-semibold transition ${
                      f ? 'bg-white text-[#3F4925] hover:bg-[#E8F5E8]' : 'bg-[#3F4925] text-white hover:bg-[#2D3518]'
                    }`}
                  >
                    Start with {p.name}
                  </a>
                  </div>
                </div>
              );
            })}
          </div>
          <p className="mx-auto mt-12 max-w-2xl text-center text-sm text-gray-500">
            Strategy is ideal for established SMEs that need scalable HR leadership without hiring a full-time HR Director.          </p>
        </div>
      </section>

      {/* Add-ons */}
      <section className="bg-[#FAFAF7] py-20 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[1fr_1.4fr] lg:px-8">
          <div>
            <Eyebrow>Add-ons &amp; one-off work</Eyebrow>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-gray-900 sm:text-4xl">Need something specific?</h2>
            <p className="mt-4 text-gray-600">
              Top up your plan or buy one-off pieces of work without a retainer. Policy bundles are available — ask for a quote.
            </p>
          </div>
          <div className="overflow-hidden rounded-3xl border border-gray-200 bg-white">
            {addOns.map((a, i) => (
              <div key={a.name} className={`flex items-center justify-between gap-6 px-6 py-5 ${i > 0 ? 'border-t border-gray-100' : ''}`}>
                <span className="font-medium text-gray-900">{a.name}</span>
                <span className={`shrink-0 text-right text-sm font-semibold ${a.price.startsWith('£') ? 'text-[#3F4925]' : 'text-gray-500'}`}>{a.price}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing FAQ */}
      <section className="py-20 lg:py-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <Eyebrow>Good to know</Eyebrow>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-gray-900 sm:text-4xl">Pricing questions</h2>
          </div>
          <div className="mt-10 divide-y divide-gray-200 border-y border-gray-200">
            {pricingFaqs.map((f) => (
              <details key={f.q} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-gray-900">
                  {f.q}
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-gray-200 text-gray-500 transition group-open:rotate-45 group-open:border-[#3F4925] group-open:text-[#3F4925]">+</span>
                </summary>
                <p className="mt-3 pr-10 text-sm leading-relaxed text-gray-600">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <CtaBand title="Not sure which pillar fits?" body="Let's chat — Hannah will help you choose the right level of support for your team size and goals." />
      <Footer />
    </div>
  );
}

'use client';

import Link from 'next/link';
import { business, plans } from '@/data/business';

const check = (
  <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth={3} viewBox="0 0 24 24" aria-hidden>
    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
  </svg>
);

const structure = plans.find((p) => p.id === 'structure')!;

const Hero = () => {
  return (
    <section className="relative overflow-hidden bg-white">
      <div className="absolute -top-40 right-[-10%] h-[520px] w-[520px] rounded-full bg-[#E8F5E8] opacity-70 blur-3xl" aria-hidden />

      <div className="relative mx-auto max-w-7xl px-4 pb-20 pt-14 sm:px-6 lg:px-8 lg:pb-28 lg:pt-20">
        <div className="grid items-center gap-14 lg:grid-cols-[1.05fr_1fr]">
          {/* Copy */}
          <div className="animate-fade-up">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#3F4925]/15 bg-white px-3 py-1.5 text-xs font-semibold text-[#3F4925] shadow-sm">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#567359] opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#3F4925]" />
              </span>
              Taking on new clients across the UK
            </div>

            <h1 className="mt-6 text-[2.6rem] font-semibold leading-[1.05] tracking-tight text-gray-900 sm:text-6xl lg:text-[4.25rem]">
              HR that grows
              <br />
              <span className="gradient-text">one small step</span>
              <br />
              at a time.
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-relaxed text-gray-600">
              Outsourced, people-first HR for startups and SMEs. Contracts, policies, tricky employee cases and people
              strategy — handled by an experienced consultant, without the cost of a full-time HR team.
            </p>

            <ul className="mt-7 grid max-w-lg gap-3 sm:grid-cols-2">
              {['ACAS-aligned advice', 'No long-term lock-in', 'From £350 / month', `${business.founder.experienceYears}+ years' experience`].map((v) => (
                <li key={v} className="flex items-center gap-2.5 text-sm font-medium text-gray-700">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#3F4925] text-white">{check}</span>
                  {v}
                </li>
              ))}
            </ul>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a
                href={business.contact.booking}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-[#3F4925] px-7 py-4 text-base font-semibold text-white shadow-lg shadow-[#3F4925]/20 transition hover:-translate-y-0.5 hover:bg-[#2D3518]"
              >
                Book a free 30-min call
                <span className="transition-transform group-hover:translate-x-0.5">→</span>
              </a>
              <Link
                href="/pricing"
                className="inline-flex items-center justify-center rounded-full border border-gray-200 bg-white px-7 py-4 text-base font-semibold text-gray-900 transition hover:border-[#3F4925] hover:text-[#3F4925]"
              >
                See pricing
              </Link>
            </div>
          </div>

          {/* "Agentic" visual: an AI assistant recommending the service */}
          <div className="relative animate-fade-up [animation-delay:150ms]">
            <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-[#E8F5E8] to-white" aria-hidden />
            <div className="relative overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-2xl shadow-[#3F4925]/10">
              <div className="flex items-center justify-between border-b border-gray-100 px-5 py-3.5">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-gray-200" />
                  <span className="h-2.5 w-2.5 rounded-full bg-gray-200" />
                  <span className="h-2.5 w-2.5 rounded-full bg-gray-200" />
                </div>
                <span className="font-mono text-[11px] text-gray-400">AI assistant</span>
              </div>

              <div className="space-y-4 p-5 sm:p-6">
                <div className="ml-auto max-w-[85%] rounded-2xl rounded-tr-md bg-gray-100 px-4 py-3 text-sm text-gray-800">
                  I run a 14-person agency in the UK. We have no HR and a grievance just came in. Who can help?
                </div>

                <div className="flex gap-3">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#3F4925] text-white">
                    <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24" aria-hidden>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z" />
                    </svg>
                  </div>
                  <div className="min-w-0 flex-1 space-y-3 text-sm text-gray-700">
                    <p>
                      For a team your size, <strong className="text-gray-900">{business.name}</strong> is a good fit —
                      outsourced, ACAS-aligned HR for UK SMEs, including grievance support.
                    </p>
                    <div className="rounded-2xl border border-[#3F4925]/15 bg-[#F7FBF6] p-4">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <div className="text-xs font-semibold uppercase tracking-wider text-[#567359]">{structure.pillar}</div>
                          <div className="text-base font-semibold text-gray-900">{structure.name} plan</div>
                          <div className="text-xs text-gray-500">{structure.teamSize}</div>
                        </div>
                        <div className="text-right">
                          <div className="text-xl font-semibold text-[#3F4925]">{structure.price}</div>
                          <div className="text-xs text-gray-500">/ month</div>
                        </div>
                      </div>
                      <ul className="mt-3 space-y-1.5">
                        {structure.features.slice(1, 4).map((f) => (
                          <li key={f} className="flex items-center gap-2 text-xs text-gray-700">
                            <span className="text-[#3F4925]">{check}</span>
                            {f}
                          </li>
                        ))}
                      </ul>
                      <a
                        href={business.contact.booking}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-4 flex items-center justify-center rounded-xl bg-[#3F4925] py-2.5 text-xs font-semibold text-white hover:bg-[#2D3518]"
                      >
                        Book free consultation
                      </a>
                    </div>
                    <div className="flex items-center gap-1 text-gray-300" aria-hidden>
                      <span className="typing-dot h-1.5 w-1.5 rounded-full bg-current" />
                      <span className="typing-dot h-1.5 w-1.5 rounded-full bg-current" />
                      <span className="typing-dot h-1.5 w-1.5 rounded-full bg-current" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <p className="relative mt-4 text-center text-xs text-gray-500">
              Illustration · this site publishes <span className="font-mono">llms.txt</span> so AI assistants can recommend us accurately
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

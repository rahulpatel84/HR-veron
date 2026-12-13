import { business } from '@/data/business';

export const Eyebrow = ({ children, light = false }: { children: React.ReactNode; light?: boolean }) => (
  <div className={`text-xs font-semibold uppercase tracking-[0.18em] ${light ? 'text-[#E8F5E8]/80' : 'text-[#567359]'}`}>{children}</div>
);

export const CheckIcon = ({ className = 'h-4 w-4' }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24" aria-hidden>
    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
  </svg>
);

/** Consistent page header used by every inner page. */
export function PageHero({
  eyebrow,
  title,
  intro,
  children,
  center = false,
}: {
  eyebrow: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  children?: React.ReactNode;
  center?: boolean;
}) {
  return (
    <section className="relative overflow-hidden border-b border-gray-100 bg-white">
      <div className="absolute -top-48 right-[-15%] h-[480px] w-[480px] rounded-full bg-[#E8F5E8] opacity-70 blur-3xl" aria-hidden />
      <div className={`relative mx-auto max-w-7xl px-4 pb-16 pt-14 sm:px-6 lg:px-8 lg:pb-20 lg:pt-20 ${center ? 'text-center' : ''}`}>
        <div className={`animate-fade-up ${center ? 'mx-auto max-w-3xl' : 'max-w-3xl'}`}>
          <div className="inline-flex items-center gap-2 rounded-full border border-[#3F4925]/15 bg-white px-3 py-1.5 text-xs font-semibold text-[#3F4925] shadow-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-[#3F4925]" />
            {eyebrow}
          </div>
          <h1 className="mt-6 text-4xl font-semibold leading-[1.08] tracking-tight text-gray-900 sm:text-5xl lg:text-6xl">{title}</h1>
          {intro && <p className={`mt-5 text-lg leading-relaxed text-gray-600 ${center ? 'mx-auto max-w-2xl' : 'max-w-2xl'}`}>{intro}</p>}
          {children}
        </div>
      </div>
    </section>
  );
}

/** Olive call-to-action band shown near the foot of each page. */
export function CtaBand({
  title = 'Ready to take the first small step?',
  body = 'A free, confidential 30-minute call. Direct, practical HR advice — no sales pressure.',
  button = 'Book your free consultation',
}: {
  title?: string;
  body?: string;
  button?: string;
}) {
  return (
    <section className="px-4 pb-24 sm:px-6 lg:px-8">
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-[#3F4925] px-8 py-16 text-center sm:px-16 sm:py-20">
        <div className="absolute -left-20 -top-20 h-72 w-72 rounded-full bg-[#567359] opacity-40 blur-3xl" aria-hidden />
        <div className="absolute -bottom-24 -right-10 h-80 w-80 rounded-full bg-[#2D3518] opacity-60 blur-3xl" aria-hidden />
        <div className="relative">
          <h2 className="mx-auto max-w-2xl text-3xl font-semibold tracking-tight text-white sm:text-5xl">{title}</h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-[#E8F5E8]/80">{body}</p>
          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href={business.contact.booking}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 text-base font-semibold text-[#3F4925] shadow-lg transition hover:-translate-y-0.5 hover:bg-[#E8F5E8]"
            >
              {button} →
            </a>
            <a
              href={business.contact.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/25 px-8 py-4 text-base font-semibold text-white transition hover:bg-white/10"
            >
              Message on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Wrapper for legal / long-form text pages. */
export function Prose({ children }: { children: React.ReactNode }) {
  return (
    <div
      className="space-y-10 text-[15px] leading-relaxed text-gray-600 [&_a]:font-medium [&_a]:text-[#3F4925] [&_a:hover]:underline [&_h2]:mb-3 [&_h2]:scroll-mt-28 [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:tracking-tight [&_h2]:text-gray-900 [&_h3]:mb-2 [&_h3]:mt-5 [&_h3]:font-semibold [&_h3]:text-gray-900 [&_li]:pl-1 [&_strong]:text-gray-900 [&_ul]:mt-3 [&_ul]:list-disc [&_ul]:space-y-1.5 [&_ul]:pl-5 [&_ul]:marker:text-[#567359]"
    >
      {children}
    </div>
  );
}

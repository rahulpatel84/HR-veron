import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import ResourceCover from '@/components/resources/ResourceCover';
import ResourceBlocks from '@/components/resources/ResourceBlocks';
import { DownloadIcon } from '@/components/resources/ResourceCard';
import { CheckIcon } from '@/components/ui';
import { getResource, pdfFileName, pdfPath, resources } from '@/data/resources';
import { business, services } from '@/data/business';

export const dynamicParams = false;

export function generateStaticParams() {
  return resources.map((r) => ({ slug: r.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const r = getResource(slug);
  if (!r) return {};
  return {
    title: `${r.title} — printable edition | Small Steps HR`,
    robots: { index: false, follow: true },
    alternates: { canonical: `${business.url}/resources/${r.slug}/` },
  };
}

/**
 * Print-ready A4 document. Used to generate the downloadable PDF
 * (npm run pdfs) and viewable on screen as a paged preview.
 */
export default async function ResourceDocument({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const r = getResource(slug);
  if (!r) notFound();
  const service = services.find((s) => s.id === r.service);
  const footerTitle = `Small Steps HR  ·  ${r.title}`.replace(/["\\]/g, '');

  const css = `
    @page { size: A4; margin: 18mm 18mm 20mm;
      @bottom-left { content: "${footerTitle}"; font: 500 7.5pt system-ui, sans-serif; color: #9CA3AF; }
      @bottom-right { content: counter(page); font: 600 8pt system-ui, sans-serif; color: #3F4925; }
    }
    @page full { margin: 0; @bottom-left { content: none; } @bottom-right { content: none; } }
    .sheet-full { page: full; }
    @media print {
      .doc-body { background: #fff !important; padding: 0 !important; }
      .sheet { box-shadow: none !important; margin: 0 !important; width: auto !important; min-height: 0 !important; padding: 0 !important; border-radius: 0 !important; }
      .sheet-full { width: 210mm !important; height: 297mm !important; overflow: hidden; }
      .sheet + .sheet { break-before: page; }
      .chapter { break-before: page; }
      .avoid { break-inside: avoid; }
      h2, h3 { break-after: avoid; }
    }
  `;

  return (
    <div className="doc-body min-h-screen bg-[#ECEEE8] py-10 print:py-0">
      <style dangerouslySetInnerHTML={{ __html: css }} />

      {/* Screen-only toolbar */}
      <div className="sticky top-0 z-10 mx-auto mb-8 flex max-w-[210mm] items-center justify-between rounded-full bg-white/90 px-5 py-3 shadow-sm backdrop-blur print:hidden">
        <Link href={`/resources/${r.slug}/`} className="text-sm font-medium text-gray-600 hover:text-[#3F4925]">← Back to overview</Link>
        <a href={pdfPath(r)} download={pdfFileName(r)} className="inline-flex items-center gap-2 rounded-full bg-[#3F4925] px-4 py-2 text-sm font-semibold text-white hover:bg-[#2D3518]">
          <DownloadIcon /> Download PDF
        </a>
      </div>

      {/* Cover */}
      <section className="sheet sheet-full mx-auto w-[210mm] max-w-full shadow-xl">
        <ResourceCover resource={r} className="!aspect-auto h-full min-h-[297mm] print:min-h-0" />
      </section>

      {/* Contents */}
      <section className="sheet mx-auto mt-8 min-h-[297mm] w-[210mm] max-w-full bg-white p-[18mm] shadow-xl">
        <div className="text-[9pt] font-semibold uppercase tracking-[0.2em] text-[#567359]">{r.kind} · {r.edition}</div>
        <h1 className="mt-3 text-[26pt] font-semibold leading-[1.08] tracking-tight text-gray-900">{r.title}</h1>
        <p className="mt-3 text-[12pt] leading-snug text-[#3F4925]">{r.subtitle}</p>
        <p className="mt-6 text-[10.5pt] leading-[1.7] text-gray-700">{r.summary}</p>

        <div className="mt-8 grid grid-cols-3 gap-3">
          {r.keyStats.map((s) => (
            <div key={s.label} className="avoid rounded-xl bg-[#F7FBF6] p-4 ring-1 ring-[#3F4925]/10">
              <div className="text-[18pt] font-semibold tracking-tight text-[#3F4925]">{s.value}</div>
              <div className="mt-1 text-[8pt] leading-snug text-gray-600">{s.label}</div>
            </div>
          ))}
        </div>

        <h2 className="mt-10 text-[9pt] font-semibold uppercase tracking-[0.2em] text-[#567359]">Contents</h2>
        <ol className="mt-3 divide-y divide-gray-100 border-y border-gray-100">
          {r.chapters.map((c, i) => (
            <li key={c.title} className="flex items-baseline gap-4 py-3">
              <span className="w-7 text-[10pt] font-semibold tabular-nums text-[#567359]">{String(i + 1).padStart(2, '0')}</span>
              <span className="flex-1">
                <span className="block text-[11pt] font-semibold text-gray-900">{c.title}</span>
                <span className="block text-[9pt] text-gray-500">{c.summary}</span>
              </span>
            </li>
          ))}
          <li className="flex items-baseline gap-4 py-3">
            <span className="w-7 text-[10pt] font-semibold text-[#567359]">—</span>
            <span className="text-[11pt] font-semibold text-gray-900">Sources & about the author</span>
          </li>
        </ol>

      </section>

      {/* Chapters */}
      {r.chapters.map((c, i) => (
        <section key={c.title} className="sheet chapter mx-auto mt-8 min-h-[297mm] w-[210mm] max-w-full bg-white p-[18mm] shadow-xl">
          <div className="avoid flex items-end gap-5 border-b-2 border-[#3F4925] pb-5">
            <span className="text-[40pt] font-semibold leading-none tracking-tight text-[#E1EDDC]">{String(i + 1).padStart(2, '0')}</span>
            <div className="pb-1">
              <h2 className="text-[19pt] font-semibold leading-tight tracking-tight text-gray-900">{c.title}</h2>
              <p className="mt-1 text-[10pt] text-[#567359]">{c.summary}</p>
            </div>
          </div>
          <div className="mt-6 space-y-4 text-[10pt] [&_strong]:font-semibold [&_strong]:text-gray-900 [&_table]:min-w-0 [&_table]:text-[8.5pt] [&_td]:px-3 [&_td]:py-2 [&_th]:px-3 [&_th]:py-2">
            <ResourceBlocks blocks={c.blocks} />
          </div>
        </section>
      ))}

      {/* Sources */}
      <section className="sheet chapter mx-auto mt-8 min-h-[297mm] w-[210mm] max-w-full bg-white p-[18mm] shadow-xl">
        <h2 className="border-b-2 border-[#3F4925] pb-4 text-[19pt] font-semibold tracking-tight text-gray-900">Sources</h2>
        <ol className="mt-5 space-y-3 text-[9pt] leading-snug">
          {r.sources.map((s, i) => (
            <li key={s.url} className="flex gap-3">
              <span className="w-5 font-semibold text-[#567359]">{i + 1}.</span>
              <span>
                <span className="block font-medium text-gray-900">{s.label}</span>
                <a href={s.url} className="break-all text-[#567359]">{s.url}</a>
              </span>
            </li>
          ))}
        </ol>
        <div className="avoid mt-10 flex items-center gap-4 rounded-xl border border-gray-200 p-4">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#3F4925] text-[10pt] font-semibold text-white">HS</span>
          <p className="text-[9pt] leading-relaxed text-gray-600">
            <strong className="text-gray-900">{business.founder.name}</strong> is the founder of {business.name}, with {business.founder.experienceYears}+ years’ experience helping UK startups and SMEs build fair, compliant and people-first workplaces. Written for {r.audience.toLowerCase()}.
          </p>
        </div>
        <p className="mt-8 rounded-xl bg-gray-50 p-4 text-[8.5pt] leading-relaxed text-gray-500">
          This {r.kind.toLowerCase()} is general guidance based on the position in {r.edition} and is not legal advice. Several 2027 measures depend on regulations still being finalised, so dates may change. © {new Date(r.date).getFullYear()} {business.name}. You’re welcome to share this document unchanged with credit.
        </p>
      </section>

      {/* Back cover */}
      <section className="sheet sheet-full mx-auto mt-8 w-[210mm] max-w-full shadow-xl">
        <div className="relative flex h-full min-h-[297mm] flex-col justify-between overflow-hidden bg-[#3F4925] p-[18mm] text-white print:min-h-0">
          <div className="absolute -right-24 -top-24 h-96 w-96 rounded-full bg-[#567359] opacity-50 blur-3xl" aria-hidden />
          <div className="absolute -bottom-32 -left-20 h-96 w-96 rounded-full bg-[#2D3518] opacity-70 blur-3xl" aria-hidden />
          <div className="relative text-[9pt] font-semibold uppercase tracking-[0.32em]">Small Steps <span className="text-[#C9E2C0]">|</span> HR</div>
          <div className="relative">
            <div className="text-[9pt] font-semibold uppercase tracking-[0.2em] text-[#C9E2C0]">A note from Hannah</div>
            <h2 className="mt-4 text-[34pt] font-semibold leading-[1.05] tracking-tight">I can help you<br />with that.</h2>
            <p className="mt-5 max-w-[130mm] text-[11pt] leading-relaxed text-[#E8F5E8]/85">
              Reading a guide is the first small step. If you’d like help applying it to your business, whether that’s {service ? service.title.toLowerCase() : 'HR support'}, a policy review or a one-off question, book a free, confidential 30-minute call. Practical advice, no sales pressure.
            </p>
            <ul className="mt-8 space-y-2 text-[10.5pt]">
              {[
                ['Book a free call', business.contact.booking.replace('https://', '')],
                ['Email', business.contact.email],
                ['Phone', business.contact.phoneDisplay],
                ['Web', business.url.replace('https://', '')],
              ].map(([k, v]) => (
                <li key={k} className="flex gap-3">
                  <span className="mt-[3px] text-[#C9E2C0]"><CheckIcon className="h-3.5 w-3.5" /></span>
                  <span><span className="text-[#E8F5E8]/70">{k}:</span> <span className="font-semibold">{v}</span></span>
                </li>
              ))}
            </ul>
          </div>
          <div className="relative flex items-end justify-between border-t border-white/15 pt-5 text-[8.5pt] text-[#E8F5E8]/70">
            <span>Flexible, people-first HR support for UK small and medium-sized businesses.</span>
            <span>{r.edition}</span>
          </div>
        </div>
      </section>
    </div>
  );
}

import Inline from '@/components/blog/Inline';
import { CheckIcon } from '@/components/ui';
import type { RBlock } from '@/data/resources';

/** Renders whitepaper content blocks. Shared by the web "read online" view and the print/PDF document. */
export default function ResourceBlocks({ blocks }: { blocks: RBlock[] }) {
  return (
    <>
      {blocks.map((b, i) => {
        switch (b.type) {
          case 'p':
            return <p key={i} className="leading-[1.75] text-gray-700"><Inline text={b.text} /></p>;
          case 'h3':
            return <h3 key={i} className="!mt-8 break-after-avoid text-lg font-semibold tracking-tight text-gray-900">{b.text}</h3>;
          case 'ul':
            return (
              <ul key={i} className="list-disc space-y-2 pl-6 leading-relaxed text-gray-700 marker:text-[#567359]">
                {b.items.map((it) => <li key={it} className="pl-1"><Inline text={it} /></li>)}
              </ul>
            );
          case 'checklist':
            return (
              <ul key={i} className="space-y-2.5">
                {b.items.map((it) => (
                  <li key={it} className="flex break-inside-avoid gap-3 leading-relaxed text-gray-700">
                    <span className="mt-[3px] flex h-5 w-5 shrink-0 items-center justify-center rounded-md border border-[#3F4925]/25 bg-[#F7FBF6] text-[#3F4925]">
                      <CheckIcon className="h-3 w-3" />
                    </span>
                    <span><Inline text={it} /></span>
                  </li>
                ))}
              </ul>
            );
          case 'stats':
            return (
              <div key={i} className={`grid break-inside-avoid gap-3 ${b.items.length === 4 ? 'grid-cols-2 sm:grid-cols-4' : 'sm:grid-cols-3'}`}>
                {b.items.map((s) => (
                  <div key={s.label} className="rounded-2xl bg-[#F7FBF6] p-5 ring-1 ring-[#3F4925]/10">
                    <div className="text-3xl font-semibold tracking-tight text-[#3F4925]">{s.value}</div>
                    <div className="mt-1.5 text-sm leading-snug text-gray-600">{s.label}</div>
                  </div>
                ))}
              </div>
            );
          case 'callout':
            return (
              <div key={i} className="break-inside-avoid rounded-2xl border-l-4 border-[#3F4925] bg-[#F7FBF6] p-5">
                <div className="text-sm font-semibold text-[#3F4925]">{b.title}</div>
                <p className="mt-1.5 text-[15px] leading-relaxed text-gray-700"><Inline text={b.text} /></p>
              </div>
            );
          case 'quote':
            return (
              <blockquote key={i} className="break-inside-avoid border-l-2 border-[#3F4925] pl-5 text-lg font-medium leading-relaxed text-[#3F4925]">
                &ldquo;{b.text}&rdquo;
              </blockquote>
            );
          case 'table':
            return (
              <div key={i} className="overflow-x-auto rounded-2xl border border-gray-200">
                <table className="w-full min-w-[520px] border-collapse text-left text-sm">
                  <thead className="bg-[#3F4925] text-white">
                    <tr>{b.head.map((h) => <th key={h} className="px-4 py-3 font-semibold">{h}</th>)}</tr>
                  </thead>
                  <tbody>
                    {b.rows.map((r, ri) => (
                      <tr key={ri} className={`break-inside-avoid ${ri % 2 ? 'bg-[#FAFAF7]' : 'bg-white'}`}>
                        {r.map((c, ci) => (
                          <td key={ci} className={`border-t border-gray-100 px-4 py-3 align-top leading-snug ${ci === 0 ? 'font-medium text-gray-900' : 'text-gray-600'}`}>
                            <Inline text={c} />
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );
        }
      })}
    </>
  );
}

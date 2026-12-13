import Link from 'next/link';
import ResourceCover from './ResourceCover';
import { pageCount, pdfFileName, pdfPath, type Resource } from '@/data/resources';

export const DownloadIcon = ({ className = 'h-4 w-4' }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24" aria-hidden>
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v12m0 0l-4.5-4.5M12 15l4.5-4.5M4.5 17.25v1.5A2.25 2.25 0 006.75 21h10.5a2.25 2.25 0 002.25-2.25v-1.5" />
  </svg>
);

export function DownloadButton({ resource, size = 'md', className = '' }: { resource: Resource; size?: 'md' | 'lg'; className?: string }) {
  const pad = size === 'lg' ? 'px-7 py-4 text-base' : 'px-5 py-2.5 text-sm';
  return (
    <a
      href={pdfPath(resource)}
      download={pdfFileName(resource)}
      className={`inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#3F4925] font-semibold text-white shadow-lg shadow-[#3F4925]/20 transition hover:-translate-y-0.5 hover:bg-[#2D3518] ${pad} ${className}`}
    >
      <DownloadIcon className={size === 'lg' ? 'h-5 w-5' : 'h-4 w-4'} />
      Free download
    </a>
  );
}

/** Book-like cover with page edge and soft shadow. */
export function CoverMockup({ resource, className = '' }: { resource: Resource; className?: string }) {
  return (
    <div className={`relative ${className}`}>
      <div className="absolute inset-0 translate-x-[5%] translate-y-[3%] rounded-r-lg rounded-l-sm bg-white shadow-md ring-1 ring-gray-200" aria-hidden />
      <div className="absolute inset-0 translate-x-[2.5%] translate-y-[1.5%] rounded-r-lg rounded-l-sm bg-gray-50 ring-1 ring-gray-200" aria-hidden />
      <div className="relative overflow-hidden rounded-r-lg rounded-l-sm shadow-2xl shadow-[#2D3518]/30">
        <ResourceCover resource={resource} />
        <div className="pointer-events-none absolute inset-y-0 left-0 w-[4%] bg-gradient-to-r from-black/25 to-transparent" aria-hidden />
      </div>
    </div>
  );
}

export default function ResourceCard({ resource }: { resource: Resource }) {
  const href = `/resources/${resource.slug}/`;
  return (
    <article className="group flex flex-col overflow-hidden rounded-[1.75rem] border border-gray-200 bg-white transition hover:-translate-y-1 hover:border-[#3F4925]/25 hover:shadow-xl hover:shadow-[#3F4925]/5">
      <Link href={href} className="relative flex items-center justify-center overflow-hidden bg-[#F7FBF6] px-10 pb-8 pt-10" aria-label={resource.title}>
        <div className="absolute -bottom-20 left-1/2 h-48 w-48 -translate-x-1/2 rounded-full bg-[#E8F5E8] blur-2xl" aria-hidden />
        <CoverMockup resource={resource} className="w-[56%] transition duration-500 group-hover:-rotate-1 group-hover:scale-[1.03]" />
      </Link>
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center gap-2 text-xs font-medium text-gray-500">
          <span className="rounded-full bg-[#E8F5E8] px-2.5 py-0.5 font-semibold text-[#3F4925]">{resource.kind}</span>
          <span>{pageCount(resource)} pages · PDF</span>
        </div>
        <h3 className="mt-3 text-lg font-semibold leading-snug tracking-tight text-gray-900">
          <Link href={href} className="hover:text-[#3F4925]">{resource.title}</Link>
        </h3>
        <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-gray-600">{resource.subtitle}</p>
        <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-3 pt-6">
          <DownloadButton resource={resource} />
          <Link href={href} className="whitespace-nowrap text-sm font-semibold text-[#3F4925] hover:underline">
            Preview →
          </Link>
        </div>
      </div>
    </article>
  );
}

import type { CoverIcon, Post } from '@/data/blog';

const icons: Record<CoverIcon, string> = {
  heart: 'M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z',
  sprout: 'M12 21v-8.25M12 12.75c0-3.728 3.022-6.75 6.75-6.75H19.5v.75c0 3.728-3.022 6.75-6.75 6.75H12zm0 0c0-3.314-2.686-6-6-6H5.25v.75c0 3.314 2.686 6 6 6H12',
  spark: 'M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456z',
  search: 'M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z',
  megaphone: 'M10.34 15.84c-.688-.06-1.386-.09-2.09-.09H7.5a4.5 4.5 0 110-9h.75c.704 0 1.402-.03 2.09-.09m0 9.18c.253.962.584 1.892.985 2.783.247.55.06 1.21-.463 1.511l-.657.38c-.551.318-1.26.117-1.527-.461a20.845 20.845 0 01-1.44-4.282m3.102.069a18.03 18.03 0 01-.59-4.59c0-1.586.205-3.124.59-4.59m0 9.18a23.848 23.848 0 018.835 2.535M10.34 6.66a23.847 23.847 0 008.835-2.535m0 0A23.74 23.74 0 0018.795 3m.38 1.125a23.91 23.91 0 011.014 5.395m-1.014 8.855c-.118.38-.245.754-.38 1.125m.38-1.125a23.91 23.91 0 001.014-5.395m0-3.46c.495.413.811 1.035.811 1.73 0 .695-.316 1.317-.811 1.73m0-3.46a24.347 24.347 0 010 3.46',
  calendar: 'M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5m-9-6h.008v.008H12v-.008zM12 15h.008v.008H12V15zm0 2.25h.008v.008H12v-.008zM9.75 15h.008v.008H9.75V15zm0 2.25h.008v.008H9.75v-.008zM7.5 15h.008v.008H7.5V15zm0 2.25h.008v.008H7.5v-.008zm6.75-4.5h.008v.008h-.008v-.008zm0 2.25h.008v.008h-.008V15zm0 2.25h.008v.008h-.008v-.008zm2.25-4.5h.008v.008H16.5v-.008zm0 2.25h.008v.008H16.5V15z',
  pound: 'M14.121 7.629A3 3 0 009.017 9.43c-.023.212-.002.425.028.636l.506 3.541a4.5 4.5 0 01-.43 2.65L9 16.5l1.539-.513a2.25 2.25 0 011.422 0l.655.218a2.25 2.25 0 001.718-.122L15 15.75M8.25 12H12m9 0a9 9 0 11-18 0 9 9 0 0118 0z',
  chart: 'M2.25 18L9 11.25l4.306 4.307a11.95 11.95 0 015.814-5.519l2.74-1.22m0 0l-5.94-2.28m5.94 2.28l-2.28 5.941',
  inbox: 'M2.25 13.5h3.86a2.25 2.25 0 012.012 1.244l.256.512a2.25 2.25 0 002.013 1.244h3.218a2.25 2.25 0 002.013-1.244l.256-.512a2.25 2.25 0 012.013-1.244h3.859m-19.5.338V18a2.25 2.25 0 002.25 2.25h15A2.25 2.25 0 0021.75 18v-4.162c0-.224-.034-.447-.1-.661L19.24 5.338a2.25 2.25 0 00-2.15-1.588H6.911a2.25 2.25 0 00-2.15 1.588L2.35 13.177a2.25 2.25 0 00-.1.661z',
  shield: 'M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z',
};

const tones = {
  olive: { bg: 'from-[#3F4925] via-[#4B5A2E] to-[#2D3518]', blob: 'bg-[#567359]', text: 'text-white', chip: 'bg-white/15 text-white', panel: 'bg-white/10 ring-1 ring-white/15' },
  forest: { bg: 'from-[#2D3518] via-[#3F4925] to-[#567359]', blob: 'bg-[#E8F5E8]', text: 'text-white', chip: 'bg-white/15 text-white', panel: 'bg-white/10 ring-1 ring-white/15' },
  sage: { bg: 'from-[#567359] via-[#6B8A6E] to-[#3F4925]', blob: 'bg-[#E8F5E8]', text: 'text-white', chip: 'bg-white/20 text-white', panel: 'bg-white/10 ring-1 ring-white/20' },
  mint: { bg: 'from-[#E8F5E8] via-[#F7FBF6] to-[#D5EAD5]', blob: 'bg-[#567359]', text: 'text-[#3F4925]', chip: 'bg-[#3F4925]/10 text-[#3F4925]', panel: 'bg-white/60 ring-1 ring-[#3F4925]/10' },
};

/** Branded illustration used as the article image (or a real photo if cover.src is set). */
export default function BlogCover({ post, size = 'md', className = '' }: { post: Post; size?: 'sm' | 'md' | 'lg'; className?: string }) {
  const t = tones[post.cover.tone];
  const iconSize = size === 'lg' ? 'h-28 w-28 sm:h-36 sm:w-36' : size === 'md' ? 'h-20 w-20' : 'h-14 w-14';

  if (post.cover.src) {
    return (
      <img src={post.cover.src} alt={post.cover.alt} className={`h-full w-full object-cover ${className}`} />
    );
  }

  return (
    <div role="img" aria-label={post.cover.alt} className={`relative h-full w-full overflow-hidden bg-gradient-to-br ${t.bg} ${className}`}>
      <div className={`absolute -right-10 -top-10 h-48 w-48 rounded-full ${t.blob} opacity-30 blur-2xl`} aria-hidden />
      <div className={`absolute -bottom-16 -left-10 h-56 w-56 rounded-full ${t.blob} opacity-20 blur-3xl`} aria-hidden />
      <svg className="absolute inset-0 h-full w-full opacity-[0.12]" aria-hidden>
        <defs>
          <pattern id={`dots-${post.slug}`} width="22" height="22" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="1.2" fill="currentColor" className={t.text} />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#dots-${post.slug})`} />
      </svg>
      <div className={`absolute right-[8%] top-1/2 -translate-y-1/2 rounded-[2rem] p-6 ${t.panel} ${t.text}`}>
        <svg className={iconSize} fill="none" stroke="currentColor" strokeWidth={1.1} viewBox="0 0 24 24" aria-hidden>
          <path strokeLinecap="round" strokeLinejoin="round" d={icons[post.cover.icon]} />
        </svg>
      </div>
      <span className={`absolute left-5 top-5 rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-wider ${t.chip}`}>{post.category}</span>
    </div>
  );
}

import type { Resource, ResourceTone } from '@/data/resources';

const tones: Record<ResourceTone, { bg: string; fg: string; muted: string; accent: string; line: string; chip: string }> = {
  olive: { bg: 'linear-gradient(160deg,#4B5A2E 0%,#3F4925 45%,#2D3518 100%)', fg: '#FFFFFF', muted: 'rgba(232,245,232,0.78)', accent: '#C9E2C0', line: 'rgba(255,255,255,0.18)', chip: 'rgba(255,255,255,0.12)' },
  forest: { bg: 'linear-gradient(160deg,#3F4925 0%,#2D3518 55%,#1F2611 100%)', fg: '#FFFFFF', muted: 'rgba(232,245,232,0.75)', accent: '#A9CBA0', line: 'rgba(255,255,255,0.16)', chip: 'rgba(255,255,255,0.10)' },
  sage: { bg: 'linear-gradient(160deg,#6B8A6E 0%,#567359 50%,#3F5A42 100%)', fg: '#FFFFFF', muted: 'rgba(255,255,255,0.8)', accent: '#E8F5E8', line: 'rgba(255,255,255,0.22)', chip: 'rgba(255,255,255,0.14)' },
  mint: { bg: 'linear-gradient(160deg,#F7FBF6 0%,#E8F5E8 55%,#D3E8D1 100%)', fg: '#2D3518', muted: 'rgba(45,53,24,0.72)', accent: '#567359', line: 'rgba(63,73,37,0.18)', chip: 'rgba(63,73,37,0.08)' },
  ink: { bg: 'linear-gradient(160deg,#2A3320 0%,#1C2215 60%,#12160D 100%)', fg: '#FFFFFF', muted: 'rgba(232,245,232,0.72)', accent: '#B5D6A7', line: 'rgba(255,255,255,0.14)', chip: 'rgba(255,255,255,0.08)' },
};

function Motif({ kind, color }: { kind: Resource['motif']; color: string }) {
  const common = { fill: 'none', stroke: color, strokeWidth: 1.2 } as const;
  switch (kind) {
    case 'rings':
      return (
        <g {...common}>
          {[90, 70, 50, 30].map((r) => <circle key={r} cx="100" cy="100" r={r} opacity={0.25 + (90 - r) / 120} />)}
          <circle cx="100" cy="100" r="8" fill={color} stroke="none" />
          {[0, 60, 120, 180, 240, 300].map((a) => {
            const x = 100 + 70 * Math.cos((a * Math.PI) / 180);
            const y = 100 + 70 * Math.sin((a * Math.PI) / 180);
            return <g key={a}><line x1="100" y1="100" x2={x} y2={y} opacity={0.4} /><circle cx={x} cy={y} r="4.5" fill={color} stroke="none" /></g>;
          })}
        </g>
      );
    case 'timeline':
      return (
        <g {...common}>
          <line x1="20" y1="100" x2="180" y2="100" />
          {[30, 62, 94, 126, 158].map((x, i) => (
            <g key={x}>
              <line x1={x} y1="100" x2={x} y2={i % 2 ? 140 : 60} opacity={0.6} />
              <rect x={x - 14} y={i % 2 ? 140 : 40} width="28" height="20" rx="5" opacity={0.8} />
              <circle cx={x} cy="100" r="5" fill={color} stroke="none" />
            </g>
          ))}
        </g>
      );
    case 'shield':
      return (
        <g {...common}>
          <path d="M100 22 L164 46 V98 C164 140 136 168 100 180 C64 168 36 140 36 98 V46 Z" />
          <path d="M100 42 L148 60 V98 C148 130 128 152 100 162 C72 152 52 130 52 98 V60 Z" opacity={0.5} />
          <path d="M78 100 L94 116 L124 84" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" />
        </g>
      );
    case 'steps':
      return (
        <g {...common}>
          {[0, 1, 2, 3, 4].map((i) => (
            <rect key={i} x={24 + i * 30} y={150 - i * 26} width="30" height={26 + i * 26} rx="4" opacity={0.35 + i * 0.15} />
          ))}
          <circle cx="160" cy="34" r="8" fill={color} stroke="none" />
          <path d="M30 140 Q90 120 156 40" strokeDasharray="4 5" />
        </g>
      );
    case 'pulse':
      return (
        <g {...common}>
          <path d="M10 110 H60 L72 80 L88 150 L104 50 L120 128 L132 110 H190" strokeWidth={2.5} strokeLinejoin="round" strokeLinecap="round" />
          {[40, 70, 100].map((r) => <circle key={r} cx="104" cy="100" r={r} opacity={0.18} />)}
        </g>
      );
  }
}

/**
 * Portrait (A4 ratio) designed cover. Scales with its container via cqw units,
 * so the same component works for cards, landing pages and the PDF.
 */
export default function ResourceCover({ resource, className = '' }: { resource: Resource; className?: string }) {
  const t = tones[resource.tone];
  const long = resource.title.length > 34;
  return (
    <div
      className={`relative aspect-[210/297] w-full overflow-hidden [container-type:inline-size] ${className}`}
      style={{ background: t.bg, color: t.fg }}
      role="img"
      aria-label={`Cover of “${resource.title}”, a free ${resource.kind.toLowerCase()} from Small Steps HR`}
    >
      {/* dotted texture */}
      <svg className="absolute inset-0 h-full w-full" aria-hidden>
        <defs>
          <pattern id={`cv-dots-${resource.slug}`} width="14" height="14" patternUnits="userSpaceOnUse">
            <circle cx="1.5" cy="1.5" r="0.9" fill={t.line} />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#cv-dots-${resource.slug})`} />
      </svg>
      <div className="absolute -right-[20%] top-[14%] h-[58cqw] w-[58cqw] rounded-full opacity-40 blur-[10cqw]" style={{ background: t.accent }} aria-hidden />

      {/* motif */}
      <svg viewBox="0 0 200 200" className={`absolute right-[-6%] ${long ? 'top-[11%] w-[62cqw]' : 'top-[16%] w-[72cqw]'}`} aria-hidden>
        <Motif kind={resource.motif} color={t.accent} />
      </svg>

      {/* top bar */}
      <div className="absolute inset-x-[7cqw] top-[7cqw] flex items-center justify-between">
        <span className="text-[3.1cqw] font-semibold uppercase tracking-[0.32em]">Small Steps <span style={{ color: t.accent }}>|</span> HR</span>
        <span className="rounded-full px-[2.6cqw] py-[1cqw] text-[2.6cqw] font-semibold uppercase tracking-[0.14em]" style={{ background: t.chip }}>
          {resource.kind}
        </span>
      </div>

      {/* title block */}
      <div className="absolute inset-x-[7cqw] bottom-[8cqw]">
        <div className="text-[2.8cqw] font-semibold uppercase tracking-[0.2em]" style={{ color: t.accent }}>{resource.edition}</div>
        <div className={`mt-[2.5cqw] font-semibold ${long ? 'text-[7cqw]' : 'text-[8.6cqw]'}`} style={{ lineHeight: 1.04, letterSpacing: '-0.02em' }}>{resource.title}</div>
        <div className="mt-[3cqw] max-w-[88%] text-[3.4cqw] leading-[1.35]" style={{ color: t.muted }}>{resource.subtitle}</div>
        <div className="mt-[5cqw] flex items-center justify-between border-t pt-[3cqw] text-[2.7cqw]" style={{ borderColor: t.line, color: t.muted }}>
          <span>By Hannah Sanford</span>
          <span>smallsteps-hr.co.uk</span>
        </div>
      </div>
    </div>
  );
}

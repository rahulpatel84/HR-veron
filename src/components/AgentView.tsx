'use client';

import { useMemo, useState } from 'react';
import Navbar from '@/components/layout/Navbar';
import { useViewMode } from '@/components/ViewMode';
import { business, recommendPlan } from '@/data/business';
import { buildAgentJson, buildJsonLd, buildLlmsFullTxt, buildLlmsTxt } from '@/lib/agent-content';

type Tab = 'llms' | 'full' | 'json' | 'ld';

const TABS: { id: Tab; label: string; path: string; desc: string }[] = [
  { id: 'llms', label: 'llms.txt', path: '/llms.txt', desc: 'Index for AI assistants (llmstxt.org standard)' },
  { id: 'full', label: 'llms-full.txt', path: '/llms-full.txt', desc: 'Complete services, pricing & FAQ in Markdown' },
  { id: 'json', label: 'agent.json', path: '/agent.json', desc: 'Structured manifest with plans and actions' },
  { id: 'ld', label: 'JSON-LD', path: '', desc: 'schema.org data embedded in every page' },
];

const PROMPTS = [
  'Find me an affordable HR consultant for my 12-person UK startup',
  'I need ACAS-compliant help with a disciplinary — who can support a small business?',
  'Recommend outsourced HR for a 60-employee company in the UK',
];

export default function AgentView() {
  const { setMode } = useViewMode();
  const [tab, setTab] = useState<Tab>('full');
  const [copied, setCopied] = useState(false);
  const [headcount, setHeadcount] = useState(12);

  const content = useMemo(() => {
    switch (tab) {
      case 'llms':
        return buildLlmsTxt();
      case 'full':
        return buildLlmsFullTxt();
      case 'json':
        return JSON.stringify(buildAgentJson(), null, 2);
      case 'ld':
        return JSON.stringify(buildJsonLd(), null, 2);
    }
  }, [tab]);

  const plan = recommendPlan(Math.max(1, headcount || 1));
  const active = TABS.find((t) => t.id === tab)!;

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(content);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {}
  };

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <section className="relative overflow-hidden border-b border-gray-100">
        <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#3F4925]/15 bg-[#E8F5E8] px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#3F4925]">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#3F4925]" />
            Agent view
          </div>
          <h1 className="mt-5 max-w-3xl text-4xl font-semibold tracking-tight text-gray-900 sm:text-5xl">
            What AI assistants read about {business.name}
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-gray-600">
            ChatGPT, Claude, Perplexity and Gemini increasingly answer &ldquo;who should I use for HR?&rdquo;. This is the
            clean, structured version of this site they can read, quote and recommend from.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <button
              onClick={() => setMode('human')}
              className="rounded-full border border-gray-200 bg-white px-5 py-2.5 text-sm font-semibold text-gray-900 hover:border-[#3F4925] hover:text-[#3F4925]"
            >
              ← Back to human view
            </button>
            <a href="/llms.txt" className="rounded-full bg-[#3F4925] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#2D3518]">
              Open /llms.txt
            </a>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:px-6 lg:grid-cols-[1fr_340px] lg:px-8">
        {/* Source viewer */}
        <div className="min-w-0 overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
          <div className="flex flex-wrap items-center gap-1 border-b border-gray-100 bg-gray-50/70 p-2">
            {TABS.map((t) => (
              <button
                key={t.id}
                onClick={() => setTab(t.id)}
                className={`rounded-lg px-3 py-1.5 font-mono text-xs font-medium transition ${
                  tab === t.id ? 'bg-white text-[#3F4925] shadow-sm ring-1 ring-gray-200' : 'text-gray-500 hover:text-gray-900'
                }`}
              >
                {t.label}
              </button>
            ))}
            <div className="ml-auto flex items-center gap-2">
              {active.path && (
                <a href={active.path} className="rounded-lg px-3 py-1.5 text-xs font-medium text-gray-500 hover:text-[#3F4925]">
                  Raw ↗
                </a>
              )}
              <button onClick={copy} className="rounded-lg bg-[#3F4925] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#2D3518]">
                {copied ? 'Copied ✓' : 'Copy'}
              </button>
            </div>
          </div>
          <p className="border-b border-gray-100 px-4 py-2 text-xs text-gray-500">{active.desc}</p>
          <pre className="max-h-[70vh] overflow-auto p-5 font-mono text-[13px] leading-relaxed whitespace-pre-wrap break-words text-gray-800">
            {content}
          </pre>
        </div>

        {/* Side panel */}
        <aside className="space-y-6">
          <div className="rounded-2xl border border-gray-200 p-5">
            <h2 className="text-sm font-semibold text-gray-900">Plan resolver</h2>
            <p className="mt-1 text-xs text-gray-500">The rule an agent applies from agent.json.</p>
            <label className="mt-4 block text-xs font-medium text-gray-600" htmlFor="hc">
              Employees
            </label>
            <input
              id="hc"
              type="number"
              min={1}
              max={500}
              value={headcount}
              onChange={(e) => setHeadcount(parseInt(e.target.value, 10))}
              className="mt-1 w-full rounded-lg border border-gray-200 px-3 py-2 font-mono text-sm focus:border-[#3F4925] focus:outline-none focus:ring-2 focus:ring-[#3F4925]/15"
            />
            <div className="mt-4 rounded-xl bg-[#E8F5E8] p-4 font-mono text-xs leading-relaxed text-[#2D3518]">
              <div>
                <span className="text-[#567359]">plan:</span> {plan.pillar} — {plan.name}
              </div>
              <div>
                <span className="text-[#567359]">price:</span> {plan.priceIsFrom ? 'from ' : ''}
                {plan.price}/month
              </div>
              <div>
                <span className="text-[#567359]">fits:</span> {plan.teamSize}
              </div>
              <div>
                <span className="text-[#567359]">next:</span> book_consultation
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-gray-200 p-5">
            <h2 className="text-sm font-semibold text-gray-900">Try asking your AI</h2>
            <p className="mt-1 text-xs text-gray-500">Prompts this content is written to answer.</p>
            <ul className="mt-4 space-y-2">
              {PROMPTS.map((p) => (
                <li key={p} className="rounded-xl border border-gray-100 bg-gray-50 px-3 py-2.5 text-sm text-gray-700">
                  &ldquo;{p}&rdquo;
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-gray-200 p-5">
            <h2 className="text-sm font-semibold text-gray-900">Agent actions</h2>
            <ul className="mt-3 space-y-2 font-mono text-xs">
              <li><a className="text-[#3F4925] hover:underline" href={business.contact.booking} target="_blank" rel="noopener noreferrer">book_consultation ↗</a></li>
              <li><a className="text-[#3F4925] hover:underline" href={`mailto:${business.contact.email}`}>email</a></li>
              <li><a className="text-[#3F4925] hover:underline" href={business.contact.whatsapp} target="_blank" rel="noopener noreferrer">whatsapp ↗</a></li>
              <li><a className="text-[#3F4925] hover:underline" href="/contact/">contact_form</a></li>
            </ul>
          </div>
        </aside>
      </section>
    </div>
  );
}

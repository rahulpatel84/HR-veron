#!/usr/bin/env node
/**
 * Generates the downloadable whitepaper PDFs in public/resources/ from the
 * print-ready pages at /resources/<slug>/document/.
 *
 * Usage:
 *   1. Start the site:   npm run dev   (or serve the static build)
 *   2. Run:              npm run pdfs  [-- http://localhost:3001]
 *
 * Uses a local Google Chrome / Chromium in headless mode (set CHROME_PATH to override).
 * Re-run whenever you edit src/data/resources.ts.
 */
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const base = (process.argv[2] || process.env.SITE_URL || 'http://localhost:3001').replace(/\/$/, '');
const outDir = join(root, 'public', 'resources');

const candidates = [
  process.env.CHROME_PATH,
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/Applications/Chromium.app/Contents/MacOS/Chromium',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
  '/usr/bin/chromium-browser',
].filter(Boolean);
const chrome = candidates.find((p) => existsSync(p));
if (!chrome) {
  console.error('Could not find Chrome. Set CHROME_PATH to your Chrome/Chromium binary.');
  process.exit(1);
}

const source = readFileSync(join(root, 'src', 'data', 'resources.ts'), 'utf8');
const slugs = [...source.matchAll(/^\s{4}slug: '([^']+)'/gm)].map((m) => m[1]);
if (!slugs.length) {
  console.error('No resources found in src/data/resources.ts');
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });

const pageCounts = {};
for (const slug of slugs) {
  const url = `${base}/resources/${slug}/document/`;
  const out = join(outDir, `${slug}.pdf`);
  process.stdout.write(`→ ${slug} … `);
  execFileSync(
    chrome,
    [
      '--headless=new',
      '--disable-gpu',
      '--no-first-run',
      '--hide-scrollbars',
      '--no-pdf-header-footer',
      '--run-all-compositor-stages-before-draw',
      '--virtual-time-budget=8000',
      `--print-to-pdf=${out}`,
      url,
    ],
    { stdio: 'ignore', timeout: 120000 },
  );
  const pages = (readFileSync(out, 'latin1').match(/\/Type\s*\/Page[^s]/g) || []).length;
  pageCounts[slug] = pages;
  console.log(`${pages} pages, ${(statSync(out).size / 1024).toFixed(0)} KB`);
}
writeFileSync(join(root, 'src', 'data', 'resource-pages.json'), JSON.stringify(pageCounts, null, 2) + '\n');
console.log(`\nDone: ${slugs.length} PDFs in public/resources/`);

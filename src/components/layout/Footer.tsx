'use client';

import Link from 'next/link';
import Image from 'next/image';
import { business, services } from '@/data/business';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const linkCls = 'text-sm text-gray-600 transition-colors hover:text-[#3F4925]';

  return (
    <footer className="border-t border-gray-100 bg-white text-gray-700">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_auto]">
          <div className="space-y-5">
            <Image src="/Small_Steps_HR_logo.png" alt="Small Steps HR" width={200} height={200} className="h-16 w-auto object-contain" />
            <p className="max-w-sm text-sm leading-relaxed text-gray-600">{business.tagline}</p>
            <a
              href={business.founder.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 text-gray-600 transition hover:border-[#3F4925] hover:text-[#3F4925]"
            >
              <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden>
                <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.784 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
              </svg>
            </a>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-gray-900">Services</h3>
            <ul className="mt-4 space-y-3">
              {services.map((s) => (
                <li key={s.id}>
                  <Link href={`/services#${s.id}`} className={linkCls}>
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-gray-900">Company</h3>
            <ul className="mt-4 space-y-3">
              <li><Link href="/about" className={linkCls}>About Hannah</Link></li>
              <li><Link href="/pricing" className={linkCls}>Pricing</Link></li>
              <li><Link href="/resources" className={linkCls}>Free resources</Link></li>
              <li><Link href="/blog" className={linkCls}>Blog</Link></li>
              <li><Link href="/contact" className={linkCls}>Contact</Link></li>
            </ul>
            <h3 className="mt-8 text-sm font-semibold text-gray-900">For AI agents</h3>
            <ul className="mt-4 space-y-3 font-mono">
              <li><a href="/llms.txt" className={linkCls}>llms.txt</a></li>
              <li><a href="/llms-full.txt" className={linkCls}>llms-full.txt</a></li>
              <li><a href="/agent.json" className={linkCls}>agent.json</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-gray-900">Get in touch</h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li><a href={`tel:${business.contact.phoneE164}`} className={linkCls}>{business.contact.phoneDisplay}</a></li>
              <li><a href={`mailto:${business.contact.email}`} className={`${linkCls} whitespace-nowrap`}>{business.contact.email}</a></li>
            </ul>
            <a
              href={business.contact.booking}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex rounded-full bg-[#3F4925] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#2D3518]"
            >
              Book consultation
            </a>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-gray-100 pt-8 sm:flex-row">
          <p className="text-sm text-gray-500">© {currentYear} {business.name}. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="/privacy" className={linkCls}>Privacy</Link>
            <Link href="/terms" className={linkCls}>Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

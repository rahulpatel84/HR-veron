import Image from 'next/image';
import { Metadata } from 'next';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { CtaBand, Eyebrow, PageHero } from '@/components/ui';
import { business } from '@/data/business';

export const metadata: Metadata = {
  title: 'About Hannah - Small Steps HR Consultant',
  description:
    'Meet Hannah, a strategic HR consultant dedicated to helping small and medium-sized businesses transform their human capital and achieve sustainable growth.',
  openGraph: {
    title: 'About Hannah - Small Steps HR',
    description: 'Strategic HR consultant helping businesses grow through people-focused solutions',
    type: 'profile',
    url: 'https://smallsteps-hr.co.uk/about',
  },
  alternates: { canonical: 'https://smallsteps-hr.co.uk/about' },
  robots: { index: true, follow: true },
};

const values = [
  { title: 'Practical, not theoretical', body: 'Advice you can act on this week — clear next steps, plain English, no jargon.' },
  { title: 'People and business, together', body: 'Good HR protects the company and treats people fairly. You shouldn’t have to choose.' },
  { title: 'Right-sized support', body: 'Only the HR you need now, with room to grow. No bloated packages or long lock-ins.' },
  { title: 'Calm in the tricky moments', body: 'Grievances, disciplinaries and restructures handled carefully, compliantly and confidentially.' },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <PageHero
        eyebrow="About"
        title={
          <>
            Hi, I&apos;m Hannah.
            <br />
            <span className="gradient-text">Your HR partner.</span>
          </>
        }
        intro={`I founded ${business.name} to give growing businesses the kind of HR support usually reserved for big companies — strategic, compliant and genuinely human, without the full-time cost.`}
      />

      {/* Story */}
      <section className="py-20 lg:py-24">
        <div className="mx-auto grid max-w-7xl items-start gap-14 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
          <div className="lg:sticky lg:top-28">
            <div className="relative overflow-hidden rounded-[2rem] border border-gray-200 bg-gradient-to-br from-[#F7FBF6] to-[#E8F5E8] p-10">
              <div className="flex aspect-[4/3] items-center justify-center">
                <Image src="/Small_Steps_HR_logo.png" alt="Small Steps HR" width={260} height={260} className="h-auto w-56 object-contain" />
              </div>
              <div className="mt-6 grid grid-cols-2 gap-3">
                <div className="rounded-2xl bg-white p-4">
                  <div className="text-3xl font-semibold tracking-tight text-[#3F4925]">{business.founder.experienceYears}+</div>
                  <div className="mt-1 text-xs text-gray-500">Years in HR</div>
                </div>
                <div className="rounded-2xl bg-white p-4">
                  <div className="text-3xl font-semibold tracking-tight text-[#3F4925]">1–250</div>
                  <div className="mt-1 text-xs text-gray-500">Team sizes supported</div>
                </div>
              </div>
            </div>
            <a
              href={business.founder.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 flex items-center justify-between rounded-2xl border border-gray-200 px-5 py-4 text-sm font-semibold text-gray-900 transition hover:border-[#3F4925] hover:text-[#3F4925]"
            >
              Connect with Hannah on LinkedIn
              <span>↗</span>
            </a>
          </div>

          <div>
            <Eyebrow>My story</Eyebrow>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-gray-900 sm:text-4xl">HR that helps businesses and people thrive.</h2>
            <div className="mt-6 space-y-5 text-lg leading-relaxed text-gray-600">
              <p>
                With over <strong className="font-semibold text-gray-900">{business.founder.experienceYears} years</strong> of HR experience, I&apos;ve
                dedicated my career to helping businesses look after their most valuable asset: their people.
              </p>
              <p>
                My approach is simple. Strategic HR isn&apos;t just policies and procedures — it&apos;s about creating environments where people and
                businesses can thrive together.
              </p>
              <p>
                From startups to established SMEs, I&apos;ve worked across diverse industries, bringing a fresh, pragmatic perspective to HR
                challenges. My mission is to make HR accessible, strategic and genuinely impactful for growing businesses.
              </p>
            </div>
            <blockquote className="mt-10 border-l-2 border-[#3F4925] pl-6 text-xl font-medium leading-relaxed text-[#3F4925]">
              &ldquo;Let&apos;s take your business&apos;s human potential to the next level — one small step at a time.&rdquo;
            </blockquote>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-[#FAFAF7] py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <Eyebrow>How I work</Eyebrow>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-gray-900 sm:text-5xl">What you can expect.</h2>
          </div>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v, i) => (
              <div key={v.title} className="rounded-3xl border border-gray-200 bg-white p-7">
                <div className="font-mono text-sm font-semibold text-[#567359]">{String(i + 1).padStart(2, '0')}</div>
                <h3 className="mt-8 text-lg font-semibold text-gray-900">{v.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-600">{v.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="pt-24" />
      <CtaBand title="Let's talk about your team." body="Book a free, no-pressure 30-minute call and tell me what's going on." />
      <Footer />
    </div>
  );
}

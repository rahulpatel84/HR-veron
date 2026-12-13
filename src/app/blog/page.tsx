import type { Metadata } from 'next';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { CtaBand, PageHero } from '@/components/ui';
import BlogIndex from '@/components/blog/BlogIndex';
import { categories, sortedPosts } from '@/data/blog';
import { business } from '@/data/business';

export const metadata: Metadata = {
  title: 'HR Insights Blog - UK Employment Law, AI & Hiring | Small Steps HR',
  description:
    'Practical HR insights for UK startups and SMEs from Hannah Sanford: Employment Rights Act changes, AI at work, recruitment and pay — with clear next steps.',
  alternates: { canonical: `${business.url}/blog/` },
  openGraph: { title: 'HR Insights - Small Steps HR', type: 'website', url: `${business.url}/blog/` },
};

export default function BlogPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <PageHero
        eyebrow="Insights"
        title={
          <>
            HR news, explained.
            <br />
            <span className="gradient-text">With clear next steps.</span>
          </>
        }
        intro="What’s changing in UK employment law, AI and hiring — and what it actually means for your small business. Written by Hannah."
      />
      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <BlogIndex posts={sortedPosts} categories={categories} />
        </div>
      </section>
      <CtaBand title="Got a question about any of this?" body="Book a free 30-minute call and I’ll tell you what it means for your team — in plain English." />
      <Footer />
    </div>
  );
}

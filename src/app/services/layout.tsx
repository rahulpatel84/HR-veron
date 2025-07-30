import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'HR Services - Comprehensive Solutions for SMEs',
  description: 'Explore our range of HR services including talent acquisition, performance management, compliance, and strategic HR consulting tailored for small and medium-sized businesses.',
  openGraph: {
    title: 'Small Steps HR - Our Services',
    description: 'Comprehensive HR solutions to help your business grow',
    type: 'website',
    url: 'https://smallsteps-hr.co.uk/services'
  },
  alternates: {
    canonical: 'https://smallsteps-hr.co.uk/services'
  },
  robots: {
    index: true,
    follow: true
  }
};

export default function ServicesLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children;
}
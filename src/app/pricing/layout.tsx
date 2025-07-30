import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Pricing - Flexible HR Support for SMEs',
  description: 'Transparent, flexible HR consulting packages tailored to businesses of all sizes. Find the perfect HR support solution for your company\'s growth and success.',
  openGraph: {
    title: 'Small Steps HR - Pricing',
    description: 'Flexible HR support packages for growing businesses',
    type: 'website',
    url: 'https://smallsteps-hr.co.uk/pricing'
  },
  alternates: {
    canonical: 'https://smallsteps-hr.co.uk/pricing'
  },
  robots: {
    index: true,
    follow: true
  }
};

export default function PricingLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children;
}
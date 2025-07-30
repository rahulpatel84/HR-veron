import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Contact - Book Your HR Consultation',
  description: 'Get in touch with Small Steps HR. Schedule a free consultation to discuss your HR challenges and discover tailored solutions for your business.',
  openGraph: {
    title: 'Small Steps HR - Contact Us',
    description: 'Schedule a free HR consultation today',
    type: 'website',
    url: 'https://smallsteps-hr.co.uk/contact'
  },
  alternates: {
    canonical: 'https://smallsteps-hr.co.uk/contact'
  },
  robots: {
    index: true,
    follow: true
  }
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children;
}
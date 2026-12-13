import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import LayoutClient from './layout-client'
import { buildJsonLd } from '@/lib/agent-content'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })
const jsonLd = JSON.stringify(buildJsonLd()).replace(/</g, '\\u003c')

export const metadata: Metadata = {
  metadataBase: new URL('https://smallsteps-hr.co.uk'),
  title: {
    default: 'Small Steps HR - Strategic HR Consulting for Growing Businesses',
    template: '%s | Small Steps HR'
  },
  description: 'Transforming businesses through strategic HR solutions. We help companies build high-performance teams and optimize their human capital for sustainable growth.',
  keywords: [
    'HR consulting', 
    'human resources', 
    'talent acquisition', 
    'performance management', 
    'compliance', 
    'workforce optimization', 
    'SME HR support'
  ],
  authors: [{ name: 'Hannah', url: 'https://smallsteps-hr.co.uk' }],
  creator: 'Hannah - Small Steps HR',
  publisher: 'Small Steps HR',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1
    }
  },
  openGraph: {
    type: 'website',
    locale: 'en_GB',
    url: 'https://smallsteps-hr.co.uk',
    title: 'Small Steps HR - Strategic HR Consulting for Growing Businesses',
    description: 'Transforming businesses through strategic HR solutions. We help companies build high-performance teams and optimize their human capital for sustainable growth.',
    siteName: 'Small Steps HR',
    images: [
      {
        url: '/Small_Steps_HR_logo.png',
        width: 1200,
        height: 630,
        alt: 'Small Steps HR Logo'
      }
    ]
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Small Steps HR - Strategic HR Consulting for Growing Businesses',
    description: 'Transforming businesses through strategic HR solutions. We help companies build high-performance teams and optimize their human capital for sustainable growth.',
    creator: '@hannah_smallstepshr',
    images: ['/Small_Steps_HR_logo.png']
  },
  verification: {
    google: 'your-google-site-verification-code',
    other: {
      'msvalidate.01': 'your-bing-site-verification-code'
    }
  },
  alternates: {
    canonical: 'https://smallsteps-hr.co.uk',
    types: {
      'text/plain': [
        { url: '/llms.txt', title: 'llms.txt' },
        { url: '/llms-full.txt', title: 'llms-full.txt' }
      ],
      'application/json': [{ url: '/agent.json', title: 'Agent manifest' }]
    }
  },
  icons: {
    icon: '/favicon.png',
    shortcut: '/favicon.png',
    apple: '/favicon.png'
  }
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en-GB" className={inter.variable}>
      <body className={inter.className}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />
        <LayoutClient>{children}</LayoutClient>
      </body>
    </html>
  )
}
import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'LoanBridge - Get Loans. Earn Interest — Lend & Borrow Directly',
  description: 'Directly connect with lenders or borrowers and negotiate loan interest rates that suit you. Secure, verified peer-to-peer lending platform.',
  keywords: 'peer-to-peer lending, loans, borrowing, lending, interest rates, student loans, personal loans, direct lending',
  authors: [{ name: 'LoanBridge' }],
  creator: 'LoanBridge',
  publisher: 'LoanBridge',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://loanbridge.com'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'LoanBridge - Get Loans. Earn Interest — Lend & Borrow Directly',
    description: 'Directly connect with lenders or borrowers and negotiate loan interest rates that suit you. Secure, verified peer-to-peer lending platform.',
    url: 'https://loanbridge.com',
    siteName: 'LoanBridge',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'LoanBridge - Peer-to-Peer Lending Platform',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'LoanBridge - Get Loans. Earn Interest — Lend & Borrow Directly',
    description: 'Directly connect with lenders or borrowers and negotiate loan interest rates that suit you.',
    images: ['/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'your-google-verification-code',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <meta name="theme-color" content="#007BFF" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body className={inter.className}>
        {children}
      </body>
    </html>
  )
} 
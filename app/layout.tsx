import type { Metadata } from 'next'
import { Poppins } from 'next/font/google'
import { Analytics } from '@vercel/analytics/react'
import { AuthLayout } from './layouts/AuthLayout'
import { SpeedInsights } from '@vercel/speed-insights/next'
import I18nProvider from '@/components/I18nProvider'
import './globals.css'

const poppins = Poppins({ 
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-poppins',
  display: "swap",
  fallback: ["system-ui", "arial"],
})

export const metadata: Metadata = {
  title: {
    default: 'SupportPilot - Platform to Build AI Agents That Take Action',
    template: '%s | SupportPilot'
  },
  description: 'SupportPilot is a professional platform to build AI agents that take action. Automate business processes with intelligent, actionable AI agents.',
  keywords: [
    'AI agents',
    'actionable AI',
    'AI customer service',
    'chatbot',
    'customer support automation',
    'business automation',
    'customer experience',
    'SupportPilot'
  ],
  authors: [{ name: 'SupportPilot Team' }],
  creator: 'SupportPilot',
  publisher: 'SupportPilot',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://supportpilot.cc'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://supportpilot.cc',
    title: 'SupportPilot - Platform to Build AI Agents That Take Action',
    description: 'SupportPilot is a platform to build AI agents that take action. Automate business processes with intelligent, actionable AI agents.',
    siteName: 'SupportPilot',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'SupportPilot - Platform to Build AI Agents That Take Action',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SupportPilot - Platform to Build AI Agents That Take Action',
    description: 'SupportPilot is a platform to build AI agents that take action. Automate business processes with intelligent, actionable AI agents.',
    images: ['/og-image.png'],
    creator: '@supportpilot',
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
    yandex: 'your-yandex-verification-code',
    yahoo: 'your-yahoo-verification-code',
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
        {/* Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "SoftwareApplication",
              "name": "SupportPilot",
              "description": "Platform to Build AI Agents That Take Action",
              "url": "https://supportpilot.cc",
              "applicationCategory": "BusinessApplication",
              "operatingSystem": "Web",
              "offers": {
                "@type": "Offer",
                "price": "0",
                "priceCurrency": "USD",
                "description": "Free trial available"
              },
              "creator": {
                "@type": "Organization",
                "name": "SupportPilot",
                "url": "https://supportpilot.cc"
              },
              "featureList": [
                "Build Custom AI Agents that Take Action",
                "Automated chatbot responses",
                "Actionable AI integration",
                "Real-time customer support",
                "Business automation",
                "Custom AI Agents"
              ]
            })
          }}
        />
        
        {/* Additional SEO Meta Tags */}
        <meta name="theme-color" content="#2563eb" />
        <meta name="msapplication-TileColor" content="#2563eb" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <meta name="apple-mobile-web-app-title" content="SupportPilot" />
        
        {/* Preconnect to external domains */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://ecom-copilot-chat-web-widget.vercel.app" />
        
        {/* Favicon */}
        <link rel="icon" href="/SupportPilot_icon.ico" />
        <link rel="apple-touch-icon" sizes="180x180" href="/SupportPilot_icon.ico" />
        <link rel="manifest" href="/site.webmanifest" />
      </head>
      <body className={poppins.className}>
        <I18nProvider>
          <AuthLayout>
            {children}
          </AuthLayout>
        </I18nProvider>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  )
}
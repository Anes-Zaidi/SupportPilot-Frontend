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
    default: 'EcomCopilot - Build Custom AI-Copilots for customer service',
    template: '%s | EcomCopilot'
  },
  description: 'Build Custom AI-Copilots for customer service. EcomCopilot provides intelligent customer support solutions for e-commerce businesses.',
  keywords: [
    'AI customer service',
    'chatbot',
    'customer support automation',
    'e-commerce AI',
    'customer service platform',
    'AI assistant',
    'automated support',
    'business automation',
    'customer experience',
    'AI copilot'
  ],
  authors: [{ name: 'EcomCopilot Team' }],
  creator: 'EcomCopilot',
  publisher: 'EcomCopilot',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://ecomcopilot.net'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://ecomcopilot.net',
    title: 'EcomCopilot - Build Custom AI-Copilots for customer service',
    description: 'Automate your customer service with AI-powered chatbots. Join thousands of businesses using EcomCopilot for intelligent customer support.',
    siteName: 'EcomCopilot',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'EcomCopilot - Build Custom AI-Copilots for customer service',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'EcomCopilot - Build Custom AI-Copilots for customer service',
    description: 'Automate your customer service with AI-powered chatbots. Join thousands of businesses using EcomCopilot.',
    images: ['/og-image.png'],
    creator: '@ecomcopilot',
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
              "name": "EcomCopilot",
              "description": "Build Custom AI-Copilots for customer service",
              "url": "https://ecomcopilot.net",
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
                "name": "EcomCopilot",
                "url": "https://ecomcopilot.net"
              },
              "featureList": [
                "Build Custom AI-Copilots for customer service",
                "Automated chatbot responses",
                "E-commerce integration",
                "Real-time customer support",
                "Business automation",
                "Custom AI-Copilots"
              ]
            })
          }}
        />
        
        {/* Additional SEO Meta Tags */}
        <meta name="theme-color" content="#2563eb" />
        <meta name="msapplication-TileColor" content="#2563eb" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <meta name="apple-mobile-web-app-title" content="EcomCopilot" />
        
        {/* Preconnect to external domains */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://ecom-copilot-chat-web-widget.vercel.app" />
        
        {/* Favicon */}
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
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
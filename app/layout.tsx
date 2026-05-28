import type { Metadata, Viewport } from 'next'
import { Inter, Playfair_Display } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'
import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'
import { WhatsAppButton } from '@/components/whatsapp-button'

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap'
})

const playfair = Playfair_Display({ 
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap'
})

export const metadata: Metadata = {
  metadataBase: new URL('https://mbalicustomfurniture.co.za'),
  title: {
    default: 'Mbali Custom Furniture & Interiors | Premium Custom Furniture in KwaMhlanga, Mpumalanga',
    template: '%s | Mbali Custom Furniture & Interiors'
  },
  description: 'Custom-made luxury furniture for stylish modern homes. Premium headboards, couches, wardrobes, TV stands & bedroom packages. Serving KwaMhlanga, Mpumalanga, Pretoria, Centurion, Midrand & Johannesburg.',
  keywords: [
    'custom furniture KwaMhlanga',
    'upholstered headboards Mpumalanga',
    'custom headboards Pretoria',
    'luxury furniture South Africa',
    'custom couches Gauteng',
    'bedroom furniture Mpumalanga',
    'bespoke furniture South Africa',
    'custom wardrobes Pretoria',
    'TV stands KwaMhlanga',
    'furniture maker Mpumalanga'
  ],
  authors: [{ name: 'Mbali Custom Furniture & Interiors' }],
  creator: 'Mbali Custom Furniture & Interiors',
  publisher: 'Mbali Custom Furniture & Interiors',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: 'website',
    locale: 'en_ZA',
    url: 'https://mbalicustomfurniture.co.za',
    siteName: 'Mbali Custom Furniture & Interiors',
    title: 'Mbali Custom Furniture & Interiors | Premium Custom Furniture',
    description: 'Custom-made luxury furniture for stylish modern homes. Premium headboards, couches, wardrobes & more. Serving Mpumalanga & Gauteng.',
    images: [
      {
        url: '/images/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Mbali Custom Furniture & Interiors - Premium Custom Furniture',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Mbali Custom Furniture & Interiors | Premium Custom Furniture',
    description: 'Custom-made luxury furniture for stylish modern homes. Serving Mpumalanga & Gauteng.',
    images: ['/images/og-image.jpg'],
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
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/icon.svg', type: 'image/svg+xml' },
    ],
    apple: '/apple-touch-icon.png',
  },
  manifest: '/site.webmanifest',
}

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#B8960C' },
    { media: '(prefers-color-scheme: dark)', color: '#1a1a1a' },
  ],
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`} data-scroll-behavior="smooth">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'FurnitureStore',
              name: 'Mbali Custom Furniture & Interiors',
              description: 'Premium custom-made furniture for stylish modern homes. Specializing in headboards, couches, wardrobes, TV stands and complete bedroom packages.',
              url: 'https://mbalicustomfurniture.co.za',
              logo: 'https://mbalicustomfurniture.co.za/images/logo.png',
              image: 'https://mbalicustomfurniture.co.za/images/og-image.jpg',
              telephone: '+27762094654',
              email: 'info@mbalicustomfurniture.co.za',
              address: {
                '@type': 'PostalAddress',
                streetAddress: 'KwaMhlanga',
                addressLocality: 'KwaMhlanga',
                addressRegion: 'Mpumalanga',
                postalCode: '1022',
                addressCountry: 'ZA'
              },
              geo: {
                '@type': 'GeoCoordinates',
                latitude: -25.4306,
                longitude: 28.6939
              },
              areaServed: [
                'KwaMhlanga',
                'Siyabuswa',
                'Bronkhorstspruit',
                'Cullinan',
                'Mamelodi',
                'Pretoria',
                'Centurion',
                'Midrand',
                'Johannesburg',
                'Mpumalanga',
                'Gauteng'
              ],
              priceRange: '$$',
              openingHoursSpecification: [
                {
                  '@type': 'OpeningHoursSpecification',
                  dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
                  opens: '08:00',
                  closes: '17:00'
                },
                {
                  '@type': 'OpeningHoursSpecification',
                  dayOfWeek: 'Saturday',
                  opens: '09:00',
                  closes: '14:00'
                }
              ],
              sameAs: [
                'https://www.facebook.com/mbalicustomfurniture',
                'https://www.instagram.com/mbalicustomfurniture'
              ]
            })
          }}
        />
      </head>
      <body className="font-sans antialiased min-h-screen flex flex-col">
        <Header />
        <main className="flex-1">
          {children}
        </main>
        <Footer />
        <WhatsAppButton />
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}

import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import GoogleAnalytics from '@/components/GoogleAnalytics';
import './globals.css';

import { SEO_CONFIG } from '@/config/seo';
import { getMetadataAlternates } from '@/lib/seo-utils';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin', 'latin-ext'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin', 'latin-ext'],
});

export const metadata: Metadata = {
  title: {
    template: '%s',
    default: SEO_CONFIG.defaultTitle,
  },
  description: SEO_CONFIG.defaultDescription,
  metadataBase: new URL(SEO_CONFIG.baseUrl),
  alternates: getMetadataAlternates('/'),
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: '48x48', type: 'image/x-icon' },
      { url: '/favicon.svg', sizes: 'any', type: 'image/svg+xml' },
    ],
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
    shortcut: '/favicon.ico',
  },
  openGraph: {
    title: SEO_CONFIG.defaultTitle,
    description: SEO_CONFIG.defaultDescription,
    url: SEO_CONFIG.baseUrl,
    siteName: SEO_CONFIG.siteName,
    locale: SEO_CONFIG.locale,
    type: 'website',
    images: [
      {
        url: `${SEO_CONFIG.baseUrl}/og-image.jpg`,
        width: 1200,
        height: 630,
        alt: `${SEO_CONFIG.siteName} - Ankara Sepetli Vinç Kiralama`,
        type: 'image/jpeg',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: SEO_CONFIG.defaultTitle,
    description: SEO_CONFIG.defaultDescription,
    images: [`${SEO_CONFIG.baseUrl}/og-image.jpg`],
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  name: 'ASV Ankara Sepetli Vinç Kiralama',
  image: `${SEO_CONFIG.baseUrl}/og-image.jpg`,
  description: SEO_CONFIG.defaultDescription,
  '@id': `${SEO_CONFIG.baseUrl}/#business`,
  url: SEO_CONFIG.baseUrl,
  telephone: '+905516066878',
  hasMap: 'https://maps.app.goo.gl/Lan3WcJZBdS5fsyp6',
  sameAs: ['https://maps.app.goo.gl/Lan3WcJZBdS5fsyp6'],
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Ostim Organize Sanayi Bölgesi',
    addressLocality: 'Yenimahalle',
    addressRegion: 'Ankara',
    addressCountry: 'TR',
  },
  areaServed: {
    '@type': 'City',
    name: 'Ankara',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased font-sans text-gray-900`}
      >
        {children}
        {process.env.NODE_ENV === 'production' && process.env.NEXT_PUBLIC_GA_ID && (
          <GoogleAnalytics GA_MEASUREMENT_ID={process.env.NEXT_PUBLIC_GA_ID} />
        )}
      </body>
    </html>
  );
}

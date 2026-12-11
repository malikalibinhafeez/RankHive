// lib/metadata.ts
import type { Metadata } from 'next';

export const siteConfig = {
  name: 'RankHive',
  url: 'https://rankhive.website',
  description: 'Practical guide to software houses in Lahore, covering local tech hubs, AI engineering, custom ERP tools, internships, and search visibility.',
  logo: '/images/rankhive-logo.png',
  phone: '+92 306 1878484',
  email: 'malikalibinhafeez@gmail.com',
  address: {
    street: 'Near UVAS Hostels',
    city: 'Lahore',
    province: 'Punjab',
    country: 'Pakistan',
    postal: '54000',
  },
  social: {
    facebook: 'https://facebook.com/rankhive',
    twitter: 'https://twitter.com/rankhive',
    linkedin: 'https://linkedin.com/company/rankhive',
    instagram: 'https://instagram.com/rankhive',
    youtube: 'https://youtube.com/@rankhive',
  },
  businessHours: [
    { day: 'Monday – Friday', hours: '9:00 AM – 6:00 PM PKT' },
    { day: 'Saturday', hours: '10:00 AM – 3:00 PM PKT' },
    { day: 'Sunday', hours: 'Closed' },
  ],
};

export const defaultMetadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: 'How Software Houses in Lahore Drive Digital Growth (2026)',
    template: '%s | RankHive',
  },
  description: siteConfig.description,
  keywords: [
    'software houses in lahore',
    'software companies in lahore',
    'Lahore software houses',
    'software houses in Johar Town Lahore',
    'software houses in Gulberg Lahore',
    'Arfa Software Technology Park',
    'AI software houses in lahore',
    'IT internships in Lahore',
    'PSEB registered software houses',
  ],
  authors: [{ name: 'RankHive', url: siteConfig.url }],
  creator: 'RankHive',
  publisher: 'RankHive',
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
  openGraph: {
    type: 'website',
    locale: 'en_PK',
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: 'How Software Houses in Lahore Drive Digital Growth (2026)',
    description: siteConfig.description,
    images: [
      {
        url: '/images/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'How Software Houses in Lahore Drive Digital Growth',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'How Software Houses in Lahore Drive Digital Growth (2026)',
    description: siteConfig.description,
    images: ['/images/og-image.jpg'],
    creator: '@rankhive',
    site: '@rankhive',
  },
  icons: {
    icon: [
      { url: '/favicon.ico' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
    ],
    shortcut: '/favicon.ico',
    apple: '/apple-touch-icon.png',
  },
  manifest: '/manifest.json',
  alternates: {
    canonical: siteConfig.url,
  },
};

export function createPageMetadata(
  title: string,
  description: string,
  path: string,
  keywords?: string[],
  imageUrl?: string
): Metadata {
  const url = `${siteConfig.url}${path}`;
  const image = imageUrl || '/images/og-image.jpg';

  return {
    title,
    description,
    keywords: keywords || [],
    alternates: {
      canonical: url,
    },
    openGraph: {
      title,
      description,
      url,
      images: [{ url: image, width: 1200, height: 630, alt: title }],
    },
    twitter: {
      title,
      description,
      images: [image],
    },
  };
}

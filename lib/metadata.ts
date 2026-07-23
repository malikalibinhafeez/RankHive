// lib/metadata.ts
import type { Metadata } from 'next';

export const siteConfig = {
  name: 'RankHive',
  url: 'https://www.rankhive.com',
  description: 'RankHive is the leading software house in Lahore offering expert local SEO services, Google Business Profile optimization, and digital marketing solutions to help businesses dominate local search results.',
  logo: '/images/rankhive-logo.png',
  phone: '+92 306 1878484',
  email: 'binhafeez@gmail.com',
  address: {
    street: 'Near UVAS Hostels',
    city: 'Lahore',
    province: 'Punjab',
    country: 'Pakistan',
    postal: '54000',
  },
  social: {
    // facebook: 'https://facebook.com/rankhive',
    // twitter: 'https://twitter.com/rankhive',
    // linkedin: 'https://linkedin.com/company/rankhive',
    // instagram: 'https://instagram.com/rankhive',
    // youtube: 'https://youtube.com/@rankhive',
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
    default: 'Software House in Lahore | RankHive — #1 Local SEO Agency',
    template: '%s | RankHive — Software House in Lahore',
  },
  description: siteConfig.description,
  keywords: [
    'Software House in Lahore',
    'Local SEO Services in Lahore',
    'SEO Expert in Lahore',
    'SEO Agency in Lahore',
    'Local SEO in Lahore',
    'RankHive',
    'Google Business Profile Optimization Lahore',
    'Google Maps Ranking Lahore',
    'Digital Marketing Lahore',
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
    title: 'Software House in Lahore | RankHive — #1 Local SEO Agency',
    description: siteConfig.description,
    images: [
      {
        url: '/images/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'RankHive — Software House in Lahore | Local SEO Agency',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Software House in Lahore | RankHive — #1 Local SEO Agency',
    description: siteConfig.description,
    images: ['/images/og-image.jpg'],
    creator: '@rankhive',
    site: '@rankhive',
  },
  icons: {
    icon: '/favicon.ico',
    shortcut: '/favicon-16x16.png',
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

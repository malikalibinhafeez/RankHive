// lib/metadata.ts
import type { Metadata } from 'next';

export const siteConfig = {
  name: 'RankHive',
  url: 'https://rankhive.website',
  description: 'RankHive offers affordable SEO services, website design and content writing for businesses in Lahore, Pakistan and worldwide. Get a free SEO audit today.',
  logo: '/rankhive-logo.png',
  phone: '+92 326 0222584',
  email: 'malikalibinhafeez@gmail.com',
  address: {
    street: 'Near UVAS Hostels',
    city: 'Lahore',
    province: 'Punjab',
    country: 'Pakistan',
    postal: '54000',
  },
  // Social profiles removed 2026-12-14: previous URLs belonged to other companies.
  // Add Malik's real profile URLs here when available; schema sameAs picks them up.
  social: {
    facebook: 'https://www.facebook.com/profile.php?id=61597532792235',
    instagram: 'https://instagram.com/rankhive.website',
    google: 'https://share.google/Ow4U3O6HQDe9w6g5D',
  },
  businessHours: [
    { day: 'Monday – Sunday', hours: 'Open 24 Hours' },
  ],
};

export const defaultMetadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: 'SEO Agency in Lahore | Affordable SEO Services | RankHive',
    template: '%s | RankHive',
  },
  description: siteConfig.description,
  keywords: [
    'seo agency in lahore',
    'seo in lahore',
    'affordable seo services',
    'seo services in lahore',
    'best seo services in lahore',
    'affordable seo services in lahore',
    'local seo services in lahore',
    'website design pakistan',
    'content writing services',
    'seo company in lahore',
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
    title: 'SEO Agency in Lahore | Affordable SEO Services | RankHive',
    description: siteConfig.description,
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'RankHive — SEO Agency in Lahore, Affordable SEO Services',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SEO Agency in Lahore | Affordable SEO Services | RankHive',
    description: siteConfig.description,
    images: ['/og-image.jpg'],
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
  const image = imageUrl || '/og-image.jpg';

  return {
    // Titles already ending in '| RankHive' must not get the layout
    // template suffix appended again ('... | RankHive | RankHive').
    title: title.endsWith('| RankHive') ? { absolute: title } : title,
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

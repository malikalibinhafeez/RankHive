// lib/schema.ts
import { siteConfig } from './metadata';

export function organizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': ['Organization', 'LocalBusiness', 'ProfessionalService'],
    name: 'RankHive',
    alternateName: 'RankHive Digital Studio',
    description:
      'RankHive provides affordable SEO services, website design and content writing for businesses in Lahore, Pakistan and worldwide.',
    url: siteConfig.url,
    logo: `${siteConfig.url}/rankhive-logo.png`,
    image: `${siteConfig.url}/og-image.jpg`,
    telephone: siteConfig.phone,
    email: siteConfig.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: siteConfig.address.street,
      addressLocality: siteConfig.address.city,
      addressRegion: siteConfig.address.province,
      postalCode: siteConfig.address.postal,
      addressCountry: 'PK',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 31.5204,
      longitude: 74.3587,
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
        opens: '00:00',
        closes: '23:59',
      },
    ],
    priceRange: '$$',
    currenciesAccepted: 'PKR, USD',
    paymentAccepted: 'Bank Transfer, JazzCash, EasyPaisa',
    areaServed: {
      '@type': 'City',
      name: 'Lahore',
      containedInPlace: {
        '@type': 'Country',
        name: 'Pakistan',
      },
    },
    founder: {
      '@type': 'Person',
      name: 'Ali Bin Hafeez',
      jobTitle: 'Founder',
      image: `${siteConfig.url}/ali-bin-hafeez.svg`,
      url: `${siteConfig.url}/about`,
    },
    sameAs: Object.values(siteConfig.social),
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'SEO Services',
      itemListElement: [
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Local SEO Services in Lahore' } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Google Business Profile Optimization' } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Google Maps Ranking' } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Technical SEO' } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'On-Page SEO' } },
      ],
    },
  };
}

export function webSiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'RankHive',
    url: siteConfig.url,
    description: 'Affordable SEO services, website design and content writing from Lahore, Pakistan — serving clients worldwide.',
    publisher: {
      '@type': 'Organization',
      name: 'RankHive',
    },
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: `${siteConfig.url}/blog?q={search_term_string}`,
      },
      'query-input': 'required name=search_term_string',
    },
  };
}

export function breadcrumbSchema(items: { name: string; url?: string; href?: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: `${siteConfig.url}${item.url || item.href}`,
    })),
  };
}

export function faqSchema(faqs: { question: string; answer: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}

export function serviceSchema(service: {
  name: string;
  description: string;
  url: string;
  price?: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.name,
    description: service.description,
    url: `${siteConfig.url}${service.url}`,
    provider: {
      '@type': 'Organization',
      name: 'RankHive',
      url: siteConfig.url,
    },
    areaServed: {
      '@type': 'City',
      name: 'Lahore',
    },
    ...(service.price && {
      offers: {
        '@type': 'Offer',
        price: service.price,
        priceCurrency: 'PKR',
      },
    }),
  };
}

export function blogPostingSchema(post: {
  title: string;
  description: string;
  slug: string;
  publishedAt: string;
  updatedAt: string;
  author: string;
  image?: string;
  readingTime: number;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.description,
    url: `${siteConfig.url}/blog/${post.slug}`,
    datePublished: post.publishedAt,
    dateModified: post.updatedAt,
    author: {
      '@type': 'Person',
      name: post.author,
    },
    publisher: {
      '@type': 'Organization',
      name: 'RankHive',
      logo: {
        '@type': 'ImageObject',
        url: `${siteConfig.url}/rankhive-logo.png`,
      },
    },
    image: post.image
      ? `${siteConfig.url}${post.image}`
      : `${siteConfig.url}/og-image.jpg`,
    timeRequired: `PT${post.readingTime}M`,
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `${siteConfig.url}/blog/${post.slug}`,
    },
  };
}

export function founderSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'Ali Bin Hafeez',
    jobTitle: 'Founder of RankHive',
    description:
      'Ali Bin Hafeez is the founder of RankHive, an affordable SEO agency in Lahore, Pakistan. He has 2 years of SEO experience, with his strongest background in web design and software development.',
    image: `${siteConfig.url}/ali-bin-hafeez.svg`,
    url: `${siteConfig.url}/about`,
    telephone: siteConfig.phone,
    email: siteConfig.email,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Lahore',
      addressRegion: 'Punjab',
      addressCountry: 'PK',
    },
    knowsAbout: ['SEO', 'Local SEO', 'Web Design', 'Software Development', 'Content Writing'],
    worksFor: {
      '@type': 'Organization',
      name: 'RankHive',
      url: siteConfig.url,
    },
  };
}

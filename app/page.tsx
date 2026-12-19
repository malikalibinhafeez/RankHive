import type { Metadata } from 'next';
import HeroSection from '@/components/home/HeroSection';
import TrustSection from '@/components/home/TrustSection';
import WhyChooseUs from '@/components/home/WhyChooseUs';
import OurProcess from '@/components/home/OurProcess';
import ServicesSection from '@/components/home/ServicesSection';
import WhoWeHelp from '@/components/home/WhoWeHelp';
import FAQSection from '@/components/home/FAQSection';
import FinalCTA from '@/components/home/FinalCTA';
import { faqSchema } from '@/lib/schema';

export const metadata: Metadata = {
  title: { absolute: 'SEO Agency in Lahore | Affordable SEO Services - RankHive' },
  description: 'SEO agency in Lahore offering affordable SEO services, local SEO and web design. Free SEO audit.',
  alternates: { canonical: 'https://rankhive.website/' },
  openGraph: {
    title: 'SEO Agency in Lahore | Affordable SEO Services - RankHive',
    description: 'SEO agency in Lahore offering affordable SEO services, local SEO and web design. Free SEO audit.',
    url: 'https://rankhive.website/',
  },
  twitter: {
    title: 'SEO Agency in Lahore | Affordable SEO Services - RankHive',
    description: 'SEO agency in Lahore offering affordable SEO services, local SEO and web design. Free SEO audit.',
  },
};

export default function Home() {
  const homeFaqs = [
    {
      question: 'How much do SEO services in Lahore cost?',
      answer: 'Cost depends on your website size, competition and goals, so we quote after the free audit. Our aim is affordable monthly plans that small businesses can sustain. You approve the price before any work starts.',
    },
    {
      question: 'How long does SEO take to show results?',
      answer: 'SEO is gradual, and timelines depend on your starting point and competition. Some local improvements, like profile fixes, can help quickly. Ranking growth usually builds over months of steady work.',
    },
    {
      question: 'Do you guarantee first position on Google?',
      answer: 'No, and you should be careful with any agency that does. Google decides rankings, not agencies. We guarantee honest work, clear reporting and methods that follow Google guidelines.',
    },
    {
      question: 'Can you help if I do not have a website?',
      answer: 'Yes, we can design a fast, mobile friendly website for your business first. We can also set up and optimize your Google Business Profile so local customers can find you. Both can start together.',
    },
    {
      question: 'Do you work with clients outside Lahore?',
      answer: 'Yes, we work with businesses across Pakistan and with foreign clients. Communication and reporting happen online, and we are open 24/7. Your location does not limit the quality of the work.',
    },
    {
      question: 'What do I get in the free SEO audit?',
      answer: 'We review your site, your Google listing and where you rank today. Then we list the problems worth fixing first. There is no obligation to buy anything after the audit.',
    },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(homeFaqs)) }}
      />
      <HeroSection />
      <TrustSection />
      <ServicesSection />
      <WhyChooseUs />
      <OurProcess />
      <WhoWeHelp />
      <FAQSection />
      <FinalCTA />
    </>
  );
}

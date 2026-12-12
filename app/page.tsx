import HeroSection from '@/components/home/HeroSection';
import TrustSection from '@/components/home/TrustSection';
import WhyChooseUs from '@/components/home/WhyChooseUs';
import OurProcess from '@/components/home/OurProcess';
import ServicesSection from '@/components/home/ServicesSection';
import FAQSection from '@/components/home/FAQSection';
import FinalCTA from '@/components/home/FinalCTA';
import { faqSchema } from '@/lib/schema';

export default function Home() {
  const homeFaqs = [
    {
      question: 'How much do your SEO services cost?',
      answer: 'Our affordable SEO packages are priced for small businesses in Lahore and Pakistan, and cost far less than US or UK agencies for international clients. Contact us for a free audit and a quote matched to your goals — no long-term contract required.',
    },
    {
      question: 'Do you work with clients outside Pakistan?',
      answer: 'Yes. We serve clients worldwide with the same SEO, website design and content writing services, with clear English reporting and flexible time-zone communication.',
    },
    {
      question: 'How long does SEO take to show results?',
      answer: 'Most businesses see early movement in 4–8 weeks and meaningful growth in 3–6 months, depending on competition and your website\'s starting point. We share progress every month so you can see exactly what is happening.',
    },
    {
      question: 'Do you also design websites and write content?',
      answer: 'Yes — website design and SEO content writing are core services at RankHive, so your site, content and rankings are handled by one team.',
    },
    {
      question: 'What do you need from me to get started?',
      answer: 'Just your website URL and your goals. We start with a free SEO audit and send you a clear plan before you commit to anything.',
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
      <WhyChooseUs />
      <OurProcess />
      <ServicesSection />
      <FAQSection />
      <FinalCTA />
    </>
  );
}

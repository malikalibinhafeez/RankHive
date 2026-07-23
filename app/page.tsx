import HeroSection from '@/components/home/HeroSection';
import TrustSection from '@/components/home/TrustSection';
import WhyChooseUs from '@/components/home/WhyChooseUs';
import OurProcess from '@/components/home/OurProcess';
import ServicesSection from '@/components/home/ServicesSection';
import CaseStudySection from '@/components/home/CaseStudySection';
import Testimonials from '@/components/home/Testimonials';
import PricingPreview from '@/components/home/PricingPreview';
import FAQSection from '@/components/home/FAQSection';
import LatestBlogs from '@/components/home/LatestBlogs';
import FinalCTA from '@/components/home/FinalCTA';
import { faqSchema } from '@/lib/schema';
import Script from 'next/script';

export default function Home() {
  const homeFaqs = [
    {
      question: 'How long does Local SEO take to show results in Lahore?',
      answer: 'While every business and industry is different, our clients typically see measurable improvements in Google Maps and local search rankings within 60 to 90 days. For highly competitive niches, it may take 4 to 6 months to reach the top 3 positions. We focus on building a sustainable foundation that continues to grow month over month.',
    },
    {
      question: 'Do I really need a Software House in Lahore for SEO?',
      answer: 'Yes. Local SEO requires deep understanding of the local market, competition, and search behavior. A local software house like RankHive understands the nuances of the Lahore market, has existing relationships with local directories for citation building, and can create content that genuinely resonates with a Pakistani audience.',
    },
    {
      question: 'What makes your SEO services different from other agencies?',
      answer: 'Three things: Transparency, exclusivity, and results. We provide detailed monthly reports so you know exactly where your money goes. We only work with one client per industry per location (we won\'t work with your direct competitor). And we focus entirely on metrics that matter: rankings, traffic, leads, and revenue — not just vanity metrics.',
    }
  ];

  return (
    <>
      <Script
        id="faq-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(homeFaqs)) }}
      />
      <HeroSection />
      <TrustSection />
      <WhyChooseUs />
      <OurProcess />
      <ServicesSection />
      <CaseStudySection />
      <Testimonials />
      <PricingPreview />
      <FAQSection />
      <LatestBlogs />
      <FinalCTA />
    </>
  );
}

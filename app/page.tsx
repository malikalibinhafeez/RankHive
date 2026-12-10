import HeroSection from '@/components/home/HeroSection';
import TrustSection from '@/components/home/TrustSection';
import WhyChooseUs from '@/components/home/WhyChooseUs';
import OurProcess from '@/components/home/OurProcess';
import ServicesSection from '@/components/home/ServicesSection';
import CaseStudySection from '@/components/home/CaseStudySection';
import Testimonials from '@/components/home/Testimonials';
import FAQSection from '@/components/home/FAQSection';
import FinalCTA from '@/components/home/FinalCTA';
import { faqSchema } from '@/lib/schema';

export default function Home() {
  const homeFaqs = [
    {
      question: 'What do software houses in Lahore specialize in?',
      answer: 'Software houses in Lahore build web platforms, mobile apps, AI workflows, custom ERP tools, and local search setups for residential and commercial clients.',
    },
    {
      question: 'How do I verify a software house in Lahore before hiring?',
      answer: 'Check official registration through PSEB, review live portfolio links, confirm who writes the code, and ask for a clear written scope before paying a deposit.',
    },
    {
      question: 'Why do students look for internships in Johar Town and Gulberg?',
      answer: 'Both neighborhoods sit near major universities and commercial roads, making daily commutes easier for fresh graduates seeking mentored coding and QA internships.',
    },
    {
      question: 'What should small businesses prepare before contacting a tech team?',
      answer: 'Write down your core goal, key features, target audience, and timeline so developers and SEO specialists can propose a realistic plan.',
    },
    {
      question: 'How does RankHive support local businesses in Lahore?',
      answer: 'RankHive helps local organizations organize technical SEO, site speed, and structured pages so families and buyers can find accurate services online.',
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
      <CaseStudySection />
      <Testimonials />
      <FAQSection />
      <FinalCTA />
    </>
  );
}

import Image from 'next/image';
import Link from 'next/link';
import { createPageMetadata } from '@/lib/metadata';
import { breadcrumbSchema } from '@/lib/schema';
import Breadcrumb from '@/components/layout/Breadcrumb';
import FinalCTA from '@/components/home/FinalCTA';
import { Target, Eye, Heart, CheckCircle2 } from 'lucide-react';
import Script from 'next/script';

export const metadata = createPageMetadata(
  'About RankHive | Top Software House & SEO Agency in Lahore',
  'Learn about RankHive, Lahore\'s leading software house and local SEO agency. Discover our mission, vision, values, and why businesses choose us for digital growth.',
  '/about',
  ['About RankHive', 'Software House in Lahore', 'SEO Agency in Lahore']
);

const values = [
  {
    icon: Target,
    title: 'Mission',
    description: 'To empower local businesses in Lahore with data-driven SEO strategies that deliver measurable growth, higher visibility, and undeniable ROI.',
  },
  {
    icon: Eye,
    title: 'Vision',
    description: 'To be the undisputed leader in local search optimization across Pakistan, setting the standard for transparency and excellence in digital marketing.',
  },
  {
    icon: Heart,
    title: 'Values',
    description: 'Total transparency, relentless pursuit of results, deep local market understanding, and a commitment to white-hat, sustainable SEO practices.',
  },
];

export default function AboutPage() {
  const breadcrumbs = [
    { name: 'About Us', href: '/about' },
  ];

  return (
    <>
      <Script
        id="breadcrumb-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema(breadcrumbs)) }}
      />

      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-[#0A0A0A] border-b border-white/5 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gold/5 blur-[120px] pointer-events-none" />
        <div className="container-max relative z-10">
          <div className="mb-8">
            <Breadcrumb items={breadcrumbs} />
          </div>
          <div className="max-w-3xl">
            <h1 className="heading-xl text-white mb-6">
              The Story Behind <span className="gold-text">RankHive</span>
            </h1>
            <p className="text-xl text-muted leading-relaxed">
              We are a dedicated software house in Lahore focused on one singular goal: 
              making local businesses dominate their market through expert search engine optimization.
            </p>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="section-padding bg-[#0D0D0D]">
        <div className="container-max">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="section-label mb-6 inline-flex">Our Story</span>
              <h2 className="heading-lg text-white mb-6">
                Born in Lahore, Built for <span className="gold-text">Local Growth</span>
              </h2>
              <div className="prose-dark max-w-none">
                <p>
                  RankHive began with a simple observation: local businesses in Lahore were struggling 
                  to compete online against massive corporations with deep pockets. 
                </p>
                <p>
                  We saw incredible local restaurants, talented law firms, and expert medical clinics 
                  remaining invisible on Google Maps simply because they didn't understand the technical 
                  complexities of local SEO. As a team of passionate developers and marketers, we knew 
                  we could change that.
                </p>
                <p>
                  Today, RankHive is recognized as a leading software house in Lahore specializing exclusively 
                  in search engine optimization and digital marketing. We've helped over 200 local businesses 
                  claim their rightful spot at the top of Google search results, driving thousands of new 
                  customers through their doors.
                </p>
                <p>
                  We don't just build websites; we build ranking machines engineered to generate real revenue.
                </p>
              </div>
            </div>
            <div className="relative">
              <div className="absolute inset-0 bg-gold/10 rounded-3xl blur-2xl transform rotate-3 scale-105" />
              <div className="relative aspect-square sm:aspect-[4/3] rounded-3xl overflow-hidden border border-white/10 bg-[#1A1A1A]">
                <div className="absolute inset-0 bg-hero-gradient opacity-50 mix-blend-overlay" />
                <div className="absolute inset-0 flex items-center justify-center p-12 text-center">
                  <div>
                    <div className="text-5xl font-display font-bold text-gold mb-4">5+ Years</div>
                    <div className="text-xl text-white font-semibold">of empowering Lahore businesses</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission Vision Values */}
      <section className="section-padding bg-[#0A0A0A] border-y border-white/5">
        <div className="container-max">
          <div className="grid md:grid-cols-3 gap-8">
            {values.map((item) => (
              <div key={item.title} className="glass-card p-10 text-center hover:border-gold/30 hover:-translate-y-2 transition-all duration-300">
                <div className="w-16 h-16 rounded-2xl bg-gold/10 border border-gold/20 flex items-center justify-center mx-auto mb-6">
                  <item.icon className="w-8 h-8 text-gold" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">{item.title}</h3>
                <p className="text-muted leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Businesses Choose Us */}
      <section className="section-padding bg-[#0D0D0D]">
        <div className="container-max">
          <div className="text-center mb-16">
            <h2 className="heading-lg text-white mb-4">
              Why Lahore Businesses <span className="gold-text">Choose Us</span>
            </h2>
          </div>
          
          <div className="max-w-4xl mx-auto grid sm:grid-cols-2 gap-x-12 gap-y-8">
            {[
              'Exclusivity: We only work with one client per industry per area.',
              'Transparency: Clear, jargon-free monthly reporting on real ROI.',
              'Local Expertise: Deep understanding of the Lahore digital landscape.',
              'White-Hat Only: Sustainable strategies with zero penalty risk.',
              'Full-Service: Everything from technical SEO to content creation.',
              'No Lock-In: Month-to-month agreements based on performance.',
            ].map((reason, idx) => (
              <div key={idx} className="flex items-start gap-4 p-4 glass-card">
                <CheckCircle2 className="w-6 h-6 text-gold shrink-0 mt-0.5" />
                <p className="text-muted text-sm leading-relaxed">{reason}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FinalCTA />
    </>
  );
}

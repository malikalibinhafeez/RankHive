'use client';

import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Dr. Kamran Mirza',
    role: 'Owner, Mirza Dental Clinic',
    location: 'DHA Phase 5, Lahore',
    rating: 5,
    content: 'RankHive transformed our online presence completely. Within 4 months, we went from invisible on Google Maps to ranking #2 for "dentist in DHA Lahore." We now have 34 appointments booking per month from Google alone. Absolutely worth every rupee.',
    metric: '+425% Revenue',
  },
  {
    name: 'Advocate Sana Sheikh',
    role: 'Senior Partner, Sheikh & Associates',
    location: 'Gulberg, Lahore',
    rating: 5,
    content: 'I was skeptical about SEO, but RankHive\'s team was so transparent and professional. They explained everything clearly, set realistic expectations, and then exceeded them. We\'re now the top-ranked law firm in Lahore on Google Maps. Game-changing.',
    metric: '#1 on Google Maps',
  },
  {
    name: 'Rashid Hussain',
    role: 'Director, Lahore Kitchen Restaurant',
    location: 'Model Town, Lahore',
    rating: 5,
    content: 'We\'ve been open for 8 years but never got customers from Google. RankHive changed that in 3 months. Now our weekends are fully booked with a waitlist, and we\'ve had to hire 3 more staff. The ROI from their Local SEO service is unlike anything else.',
    metric: 'Fully booked weekends',
  },
  {
    name: 'Amna Farooq',
    role: 'CEO, Creative Hub Designs',
    location: 'Johar Town, Lahore',
    rating: 5,
    content: 'As a software and design agency competing in Lahore, we needed to stand out. RankHive\'s technical SEO and content strategy pushed us onto page 1 for our target keywords. The monthly reports are clear and show exactly what\'s happening. Highly recommend.',
    metric: 'Page 1 Rankings',
  },
  {
    name: 'Tariq Mahmood',
    role: 'Director, Premier Real Estate',
    location: 'Bahria Town, Lahore',
    rating: 5,
    content: 'Real estate in Lahore is incredibly competitive online. RankHive\'s Local SEO strategy and citation building gave us the edge we needed. We now rank for 15+ local real estate keywords and generate 20+ qualified leads per month from organic search.',
    metric: '20+ leads/month',
  },
  {
    name: 'Faiza Aslam',
    role: 'Owner, The Beauty Bar',
    location: 'Defence, Lahore',
    rating: 5,
    content: 'RankHive helped us rank #1 on Google Maps for "beauty salon in Defence Lahore." Since then, our call volume tripled and we had to expand our team. Their team is responsive, professional, and genuinely invested in our success. Couldn\'t be happier.',
    metric: '3x More Calls',
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="section-padding">
      <div className="container-max">
        <div className="text-center mb-16">
          <span className="section-label mb-6 inline-flex">Client Reviews</span>
          <h2 className="heading-lg text-white mb-4">
            What Our Clients Say About{' '}
            <span className="gold-text">RankHive</span>
          </h2>
          <p className="text-muted text-lg max-w-2xl mx-auto">
            Real testimonials from real Lahore business owners who have experienced the RankHive difference.
          </p>
          {/* Rating badge */}
          <div className="inline-flex items-center gap-2 mt-4 px-5 py-2.5 bg-gold/10 border border-gold/30 rounded-full">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 text-gold" fill="#F4B400" />
              ))}
            </div>
            <span className="text-gold font-bold text-sm">4.9/5</span>
            <span className="text-muted text-sm">from 80+ reviews</span>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="glass-card p-8 hover:border-gold/30 hover:-translate-y-1 transition-all duration-300 group relative"
            >
              {/* Quote icon */}
              <Quote className="absolute top-6 right-6 w-8 h-8 text-gold/10 group-hover:text-gold/20 transition-colors" />

              {/* Stars */}
              <div className="flex mb-4">
                {[...Array(t.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 text-gold" fill="#F4B400" />
                ))}
              </div>

              {/* Content */}
              <p className="text-muted text-sm leading-relaxed mb-6 relative z-10">
                &ldquo;{t.content}&rdquo;
              </p>

              {/* Result badge */}
              <div className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-green-500/10 border border-green-500/20 rounded-full mb-5">
                <span className="w-1.5 h-1.5 rounded-full bg-green-400" />
                <span className="text-green-400 text-xs font-semibold">{t.metric}</span>
              </div>

              {/* Author */}
              <div className="flex items-center gap-3 border-t border-white/5 pt-5">
                <div className="w-10 h-10 rounded-full bg-gold/20 flex items-center justify-center text-gold font-bold text-sm shrink-0">
                  {t.name.charAt(0)}
                </div>
                <div>
                  <div className="text-white font-semibold text-sm">{t.name}</div>
                  <div className="text-muted text-xs">{t.role}</div>
                  <div className="text-gold/90 text-xs font-medium">{t.location}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

import Link from 'next/link';
import { ArrowRight, MapPin, Shield, Cpu, GraduationCap } from 'lucide-react';
import HeroParticles from './HeroParticles';

const badges = [
  { icon: MapPin, text: 'Lahore Tech Hubs' },
  { icon: Cpu, text: 'AI & Modern Stacks' },
  { icon: GraduationCap, text: 'Student Friendly' },
  { icon: Shield, text: 'Transparent Standards' },
];

export default function HeroSection() {
  return (
    <section
      id="hero"
      className="relative min-h-[85vh] flex items-center overflow-hidden"
      style={{ background: 'radial-gradient(ellipse at 50% 0%, rgba(244,180,0,0.08) 0%, #0A0A0A 60%)' }}
    >
      <HeroParticles />

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-16 w-full text-center">
        <span className="section-label mb-6 inline-flex">Lahore Tech Overview</span>

        <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight tracking-tight mb-6">
          How <span className="gold-text">Software Houses in Lahore</span> Drive Digital Growth
        </h1>

        <h2 className="text-xl font-semibold text-white mb-3">What software houses in Lahore build</h2>
        <p className="text-base sm:text-lg text-muted max-w-3xl mx-auto mb-6 leading-relaxed">
          Software houses in Lahore build web platforms, mobile apps, AI workflows, and custom business systems for local and international clients. Across Arfa Software Technology Park, Gulberg, and Johar Town, these teams help families, students, and businesses turn ideas into reliable software.
        </p>

        <h3 className="text-lg font-semibold text-white mb-2">What shapes Lahore tech teams today</h3>
        <p className="text-sm sm:text-base text-muted max-w-2xl mx-auto mb-8 leading-relaxed">
          Current demand around Lahore software houses focuses on AI automation, Python and JavaScript stacks, practical ERP billing tools, and fresh graduate internships. Picking the right team depends on verified registration and clear communication.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-10">
          <Link href="/contact" id="hero-cta-primary" className="btn-primary text-base px-8 py-4">
            Start a Conversation
            <ArrowRight className="w-5 h-5" />
          </Link>
          <Link href="/services" id="hero-cta-secondary" className="btn-secondary text-base px-8 py-4">
            Explore Services
          </Link>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3">
          {badges.map((badge) => (
            <div
              key={badge.text}
              className="flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-full text-xs sm:text-sm text-muted"
            >
              <badge.icon className="w-4 h-4 text-gold" />
              <span>{badge.text}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { ArrowRight, Star, MapPin, TrendingUp, Shield } from 'lucide-react';

const stats = [
  { value: '200+', label: 'Businesses Ranked' },
  { value: '340%', label: 'Avg. Traffic Growth' },
  { value: '5+', label: 'Years Experience' },
  { value: '98%', label: 'Client Retention' },
];

const badges = [
  { icon: Star, text: '5-Star Rated Agency' },
  { icon: MapPin, text: 'Based in Lahore, Pakistan' },
  { icon: TrendingUp, text: 'Proven ROI Results' },
  { icon: Shield, text: 'White-Hat SEO Only' },
];

export default function HeroSection() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;

    const particles: { x: number; y: number; size: number; speedX: number; speedY: number; opacity: number }[] = [];
    for (let i = 0; i < 60; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: Math.random() * 1.5 + 0.5,
        speedX: (Math.random() - 0.5) * 0.3,
        speedY: (Math.random() - 0.5) * 0.3,
        opacity: Math.random() * 0.5 + 0.1,
      });
    }

    let animId: number;
    function animate() {
      if (!ctx || !canvas) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        p.x += p.speedX;
        p.y += p.speedY;
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(244, 180, 0, ${p.opacity})`;
        ctx.fill();
      });
      animId = requestAnimationFrame(animate);
    }
    animate();
    return () => cancelAnimationFrame(animId);
  }, []);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden"
      style={{ background: 'radial-gradient(ellipse at 50% 0%, rgba(244,180,0,0.08) 0%, #0A0A0A 60%)' }}
    >
      {/* Particle Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none opacity-60" />

      {/* Grid overlay */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: 'linear-gradient(rgba(244,180,0,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(244,180,0,0.3) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />

      {/* Glow orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gold/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-gold/3 rounded-full blur-[80px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-20 w-full">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div className="flex items-center justify-center gap-2 mb-8">
            <span className="section-label">
              🏆 #1 Software House in Lahore
            </span>
          </div>

          {/* H1 */}
          <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-tight tracking-tight mb-6">
            Leading{' '}
            <span className="relative inline-block">
              <span className="gold-text">Software House</span>
              <span className="absolute -bottom-2 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-gold to-transparent opacity-60" />
            </span>{' '}
            <br className="hidden sm:block" />
            in Lahore
          </h1>

          <p className="text-lg sm:text-xl text-muted max-w-2xl mx-auto mb-10 leading-relaxed">
            RankHive delivers expert{' '}
            <strong className="text-white">Local SEO Services in Lahore</strong> that drive real customers,
            rank your business on Google Maps, and grow your revenue — measurably and sustainably.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <Link href="/contact" id="hero-cta-primary" className="btn-primary text-base px-8 py-4 animate-pulse-gold">
              Get Free SEO Audit
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link href="/services" id="hero-cta-secondary" className="btn-secondary text-base px-8 py-4">
              Explore Services
            </Link>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 max-w-3xl mx-auto mb-12">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="stat-number text-4xl lg:text-5xl mb-1">{stat.value}</div>
                <div className="text-muted text-xs sm:text-sm">{stat.label}</div>
              </div>
            ))}
          </div>

          {/* Trust Badges */}
          <div className="flex flex-wrap items-center justify-center gap-4">
            {badges.map((badge) => (
              <div
                key={badge.text}
                className="flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-full text-sm text-muted"
              >
                <badge.icon className="w-4 h-4 text-gold" />
                <span>{badge.text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent pointer-events-none" />
    </section>
  );
}

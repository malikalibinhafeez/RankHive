import Link from 'next/link';
import { MapPin, Phone, Mail, Facebook, Twitter, Linkedin, Instagram, Youtube, Zap, ArrowRight } from 'lucide-react';
import { siteConfig } from '@/lib/metadata';

const footerLinks = {
  quickLinks: [
    { name: 'Home', href: '/' },
    { name: 'About Us', href: '/about' },
    { name: 'Services', href: '/services' },
    { name: 'Blog', href: '/blog' },
    { name: 'Contact', href: '/contact' },
    { name: 'Privacy Policy', href: '/privacy-policy' },
    { name: 'Terms & Conditions', href: '/terms-and-conditions' },
  ],
  services: [
    { name: 'Local SEO Services in Lahore', href: '/services/local-seo-services-lahore' },
    { name: 'Google Business Profile Optimization', href: '/services/google-business-profile-optimization' },
    { name: 'Google Maps Ranking', href: '/services/google-maps-ranking' },
    { name: 'Citation Building', href: '/services/citation-building' },
    { name: 'SEO Audit', href: '/services/seo-audit' },
    { name: 'Technical SEO', href: '/services/technical-seo' },
    { name: 'Keyword Research', href: '/services/keyword-research' },
    { name: 'On-Page SEO', href: '/services/on-page-seo' },
    { name: 'Content Optimization', href: '/services/content-optimization' },
  ],
  recentBlogs: [
    { name: 'Software House in Lahore', href: '/blog/software-house-in-lahore' },
    { name: 'How Local SEO Helps Small Businesses', href: '/blog/how-local-seo-helps-small-businesses' },
    { name: 'Google Business Profile Guide', href: '/blog/google-business-profile-optimization-guide' },
    { name: 'How to Rank on Google Maps', href: '/blog/how-to-rank-on-google-maps' },
    { name: 'Best Local SEO Strategies', href: '/blog/best-local-seo-strategies-lahore' },
  ],
};

const socialLinks = [
  { icon: Facebook, href: siteConfig.social.facebook, label: 'Facebook' },
  { icon: Twitter, href: siteConfig.social.twitter, label: 'Twitter' },
  { icon: Linkedin, href: siteConfig.social.linkedin, label: 'LinkedIn' },
  { icon: Instagram, href: siteConfig.social.instagram, label: 'Instagram' },
  { icon: Youtube, href: siteConfig.social.youtube, label: 'YouTube' },
];

export default function Footer() {
  return (
    <footer className="bg-[#080808] border-t border-white/5">
      {/* CTA Strip */}
      <div className="border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="text-2xl font-bold text-white font-display">
                Ready to Dominate Search in <span className="text-gold">Lahore</span>?
              </h3>
              <p className="text-muted mt-1 text-sm">Get a free SEO audit from Pakistan&apos;s leading software house in Lahore.</p>
            </div>
            <Link
              href="/contact"
              className="btn-primary shrink-0"
            >
              Get Free SEO Audit <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-gold rounded-xl flex items-center justify-center shadow-gold">
                <Zap className="w-6 h-6 text-black" fill="black" />
              </div>
              <div>
                <span className="text-xl font-bold text-white font-display">
                  Rank<span className="text-gold">Hive</span>
                </span>
                <p className="text-xs text-muted -mt-0.5">Software House in Lahore</p>
              </div>
            </Link>
            <p className="text-muted text-sm leading-relaxed mb-6">
              RankHive is the leading software house in Lahore offering expert Local SEO Services in Lahore,
              Google Business Profile optimization, and digital marketing solutions that deliver measurable results.
            </p>
            {/* Contact Info */}
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-gold mt-0.5 shrink-0" />
                <span className="text-muted text-sm">
                  {siteConfig.address.street}, {siteConfig.address.city}, {siteConfig.address.province}, Pakistan
                </span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-gold shrink-0" />
                <a href={`tel:${siteConfig.phone}`} className="text-muted text-sm hover:text-gold transition-colors">
                  {siteConfig.phone}
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-gold shrink-0" />
                <a href={`mailto:${siteConfig.email}`} className="text-muted text-sm hover:text-gold transition-colors">
                  {siteConfig.email}
                </a>
              </div>
            </div>
            {/* Social */}
            <div className="flex items-center gap-3 mt-6">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="w-9 h-9 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-muted hover:text-gold hover:border-gold/30 hover:bg-gold/10 transition-all duration-200"
                >
                  <social.icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-6 text-sm uppercase tracking-wider">Quick Links</h4>
            <ul className="space-y-3">
              {footerLinks.quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-muted text-sm hover:text-gold transition-colors flex items-center gap-2 group"
                  >
                    <span className="w-1 h-1 rounded-full bg-gold/50 group-hover:bg-gold transition-colors" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-semibold mb-6 text-sm uppercase tracking-wider">Our Services</h4>
            <ul className="space-y-3">
              {footerLinks.services.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-muted text-sm hover:text-gold transition-colors flex items-center gap-2 group"
                  >
                    <span className="w-1 h-1 rounded-full bg-gold/50 group-hover:bg-gold transition-colors" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Blog Links + Hours */}
          <div>
            <h4 className="text-white font-semibold mb-6 text-sm uppercase tracking-wider">Latest Articles</h4>
            <ul className="space-y-3 mb-8">
              {footerLinks.recentBlogs.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-muted text-sm hover:text-gold transition-colors flex items-center gap-2 group"
                  >
                    <span className="w-1 h-1 rounded-full bg-gold/50 group-hover:bg-gold transition-colors" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
            <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Business Hours</h4>
            <div className="space-y-2">
              {siteConfig.businessHours.map((hours) => (
                <div key={hours.day} className="flex justify-between text-xs">
                  <span className="text-muted">{hours.day}</span>
                  <span className={hours.hours === 'Closed' ? 'text-red-400' : 'text-gold'}>{hours.hours}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-muted text-xs text-center sm:text-left">
              © {new Date().getFullYear()} RankHive — Leading Software House in Lahore. All rights reserved.
            </p>
            <div className="flex items-center gap-6">
              <Link href="/privacy-policy" className="text-muted text-xs hover:text-gold transition-colors">
                Privacy Policy
              </Link>
              <Link href="/terms-and-conditions" className="text-muted text-xs hover:text-gold transition-colors">
                Terms & Conditions
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

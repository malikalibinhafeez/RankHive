'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, ChevronDown, Zap } from 'lucide-react';
import { cn } from '@/lib/utils';

const navigation = [
  { name: 'Home', href: '/' },
  { name: 'About', href: '/about' },
  {
    name: 'Services',
    href: '/services',
    children: [
      { name: 'Local SEO Services', href: '/services/local-seo-services-lahore' },
      { name: 'Google Business Profile', href: '/services/google-business-profile-optimization' },
      { name: 'Google Maps Ranking', href: '/services/google-maps-ranking' },
      { name: 'Citation Building', href: '/services/citation-building' },
      { name: 'SEO Audit', href: '/services/seo-audit' },
      { name: 'Technical SEO', href: '/services/technical-seo' },
      { name: 'Keyword Research', href: '/services/keyword-research' },
      { name: 'On-Page SEO', href: '/services/on-page-seo' },
      { name: 'Content Optimization', href: '/services/content-optimization' },
    ],
  },
  { name: 'Products', href: '/products' },
  { name: 'Free Tools', href: '/tools' },
  { name: 'Blog', href: '/blog' },
  { name: 'Contact', href: '/contact' },
];

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
    setServicesOpen(false);
  }, [pathname]);

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        scrolled
          ? 'bg-black/90 backdrop-blur-xl border-b border-white/10 shadow-xl'
          : 'bg-transparent'
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 bg-gold rounded-xl flex items-center justify-center shadow-gold group-hover:scale-110 transition-transform duration-200">
              <Zap className="w-6 h-6 text-black" fill="black" />
            </div>
            <div>
              <span className="text-xl font-bold text-white font-display tracking-tight">
                Rank<span className="text-gold">Hive</span>
              </span>
              <p className="text-xs text-muted -mt-0.5 hidden sm:block">Lahore Tech &amp; SEO Guide</p>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {navigation.map((item) =>
              item.children ? (
                <div key={item.name} className="relative group">
                  <button
                    className={cn(
                      'flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200',
                      pathname.startsWith('/services')
                        ? 'text-gold bg-gold/10'
                        : 'text-muted hover:text-white hover:bg-white/5'
                    )}
                  >
                    {item.name}
                    <ChevronDown className="w-4 h-4 transition-transform duration-200 group-hover:rotate-180" />
                  </button>
                  <div className="absolute top-full left-1/2 -translate-x-1/2 pt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                    <div className="w-64 bg-[#111111] border border-white/10 rounded-2xl shadow-2xl overflow-hidden p-2">
                      {item.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          className={cn(
                            'block px-4 py-2.5 text-sm rounded-xl transition-all duration-200',
                            pathname === child.href
                              ? 'text-gold bg-gold/10'
                              : 'text-muted hover:text-white hover:bg-white/5'
                          )}
                        >
                          {child.name}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <Link
                  key={item.name}
                  href={item.href}
                  className={cn(
                    'px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200',
                    pathname === item.href
                      ? 'text-gold bg-gold/10'
                      : 'text-muted hover:text-white hover:bg-white/5'
                  )}
                >
                  {item.name}
                </Link>
              )
            )}
          </nav>

          {/* CTA Button */}
          <div className="hidden lg:flex items-center gap-4">
            <Link href="/contact" className="btn-primary text-sm px-6 py-3">
              Free SEO Audit
            </Link>
          </div>

          {/* Mobile Toggle */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2 rounded-xl text-muted hover:text-white hover:bg-white/5 transition-all"
            aria-label="Toggle navigation"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={cn(
          'lg:hidden overflow-hidden transition-all duration-300',
          isOpen ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0'
        )}
      >
        <div className="bg-black/95 backdrop-blur-xl border-t border-white/10 px-4 py-6 space-y-1">
          {navigation.map((item) =>
            item.children ? (
              <div key={item.name}>
                <button
                  onClick={() => setServicesOpen(!servicesOpen)}
                  className="w-full flex items-center justify-between px-4 py-3 text-muted hover:text-white rounded-xl hover:bg-white/5 transition-all text-sm font-medium"
                >
                  {item.name}
                  <ChevronDown className={cn('w-4 h-4 transition-transform', servicesOpen && 'rotate-180')} />
                </button>
                {servicesOpen && (
                  <div className="pl-4 mt-1 space-y-1 border-l border-white/10 ml-4">
                    {item.children.map((child) => (
                      <Link
                        key={child.href}
                        href={child.href}
                        className="block px-4 py-2.5 text-sm text-muted hover:text-gold transition-colors"
                      >
                        {child.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <Link
                key={item.name}
                href={item.href}
                className={cn(
                  'block px-4 py-3 text-sm font-medium rounded-xl transition-all',
                  pathname === item.href ? 'text-gold bg-gold/10' : 'text-muted hover:text-white hover:bg-white/5'
                )}
              >
                {item.name}
              </Link>
            )
          )}
          <div className="pt-4 border-t border-white/10">
            <Link href="/contact" className="btn-primary w-full justify-center text-sm py-3">
              Free SEO Audit
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}

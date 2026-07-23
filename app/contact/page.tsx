import { createPageMetadata } from '@/lib/metadata';
import { breadcrumbSchema } from '@/lib/schema';
import Breadcrumb from '@/components/layout/Breadcrumb';
import ContactForm from '@/components/contact/ContactForm';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import Script from 'next/script';

export const metadata = createPageMetadata(
  'Contact RankHive | Best SEO Agency in Lahore',
  'Ready to dominate local search in Lahore? Contact RankHive today for a free SEO audit and consultation. Let\'s discuss your digital marketing goals.',
  '/contact',
  ['Contact SEO Agency Lahore', 'Hire Local SEO Expert Lahore', 'RankHive Contact']
);

export default function ContactPage() {
  const breadcrumbs = [
    { name: 'Contact', href: '/contact' },
  ];

  return (
    <>
      <Script
        id="breadcrumb-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema(breadcrumbs)) }}
      />

      <section className="pt-32 pb-20 bg-[#0A0A0A] border-b border-white/5 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gold/5 blur-[120px] pointer-events-none" />
        <div className="container-max relative z-10">
          <div className="mb-8">
            <Breadcrumb items={breadcrumbs} />
          </div>
          <div className="max-w-3xl">
            <h1 className="heading-xl text-white mb-6">
              Let's Grow Your <span className="gold-text">Business</span>
            </h1>
            <p className="text-xl text-muted leading-relaxed">
              Whether you need a free SEO audit, want to discuss a custom digital marketing strategy, or just have a question — our experts in Lahore are here to help.
            </p>
          </div>
        </div>
      </section>

      <section className="section-padding bg-[#0D0D0D]">
        <div className="container-max">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-24">
            
            {/* Contact Info */}
            <div>
              <h2 className="text-3xl font-bold text-white mb-8">Get In Touch</h2>
              
              <div className="space-y-8 mb-12">
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gold/10 border border-gold/20 flex items-center justify-center shrink-0">
                    <MapPin className="w-6 h-6 text-gold" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white mb-1">Our Office</h3>
                    <p className="text-muted leading-relaxed">
                      Near UVAS Hostels<br />
                      Lahore, Punjab 54000<br />
                      Pakistan
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gold/10 border border-gold/20 flex items-center justify-center shrink-0">
                    <Phone className="w-6 h-6 text-gold" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white mb-1">Phone</h3>
                    <p className="text-muted leading-relaxed">
                      <a href="tel:+923061878484" className="hover:text-gold transition-colors">+92-306-1878484</a>
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gold/10 border border-gold/20 flex items-center justify-center shrink-0">
                    <Mail className="w-6 h-6 text-gold" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white mb-1">Email</h3>
                    <p className="text-muted leading-relaxed">
                      <a href="mailto:malikalibinhafeez@gmail.com" className="hover:text-gold transition-colors">malikalibinhafeez@gmail.com</a>
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gold/10 border border-gold/20 flex items-center justify-center shrink-0">
                    <Clock className="w-6 h-6 text-gold" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white mb-1">Business Hours</h3>
                    <p className="text-muted leading-relaxed">
                      Monday - Friday: 9:00 AM - 6:00 PM<br />
                      Saturday: 10:00 AM - 3:00 PM<br />
                      Sunday: Closed
                    </p>
                  </div>
                </div>
              </div>

              {/* Map Placeholder */}
              <div className="w-full h-64 rounded-2xl bg-[#1A1A1A] border border-white/10 overflow-hidden relative group">
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1588668214407-6ea9a6d8c272?auto=format&fit=crop&q=80&w=1000')] bg-cover bg-center opacity-40 mix-blend-luminosity group-hover:opacity-60 transition-opacity duration-500" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="bg-black/80 backdrop-blur-md px-6 py-3 rounded-xl border border-white/10 text-sm font-semibold text-white">
                    Near UVAS Hostels, Lahore
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div>
              <ContactForm />
            </div>

          </div>
        </div>
      </section>
    </>
  );
}

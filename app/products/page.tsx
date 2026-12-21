import Link from 'next/link';
import { createPageMetadata } from '@/lib/metadata';
import { breadcrumbSchema } from '@/lib/schema';
import Breadcrumb from '@/components/layout/Breadcrumb';
import FinalCTA from '@/components/home/FinalCTA';
import { ArrowRight, Bike, FileText, FileType, Star, Type } from 'lucide-react';

export const metadata = createPageMetadata(
  'Products by RankHive | Free Tools by RankHive',
  'Free products built by RankHive: the RideDistance rider app plus free tools for PDF to Word conversion, meta length checks, llms.txt files and Google review links.',
  '/products',
  ['rankhive products', 'ridedistance app', 'free rider app pakistan']
);

const products = [
  {
    name: 'RideDistance',
    href: '/products/ridedistance',
    badge: 'Free',
    icon: Bike,
    description:
      'An Android app for inDrive bike riders in Pakistan. When a ride offer appears, RideDistance shows the pickup distance, ride distance, total distance, fare, and Rs per km — right on the offer screen, so you can decide before you accept.',
  },
  {
    name: 'Meta Title and Description Length Checker',
    href: '/tools/meta-title-description-preview',
    badge: 'Free tool',
    icon: Type,
    description:
      'Check title tag pixel width and meta description length before you publish, with a live desktop and mobile Google search result preview.',
  },
  {
    name: 'llms.txt File Generator',
    href: '/tools/llms-txt-generator',
    badge: 'Free tool',
    icon: FileText,
    description:
      'Create llms.txt online free, with no sign-up. Add your key pages, then copy or download the file for AI tools to read.',
  },
  {
    name: 'PDF to Word Free Converter',
    href: '/tools/pdf-to-word-converter',
    badge: 'Free tool',
    icon: FileType,
    description:
      'Convert PDF to Word online for free, right in your browser. No upload, no sign-up, no watermark. Download an editable DOCX file in seconds.',
  },
  {
    name: 'Direct Google Review Link Generator',
    href: '/tools/google-review-link-generator',
    badge: 'Free tool',
    icon: Star,
    description:
      'Turn your Google Place ID into a one-tap writereview link. Share it on WhatsApp, receipts and invoices to collect honest reviews.',
  },
];

export default function ProductsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbSchema([
              { name: 'Home', href: '/' },
              { name: 'Products', href: '/products' },
            ])
          ),
        }}
      />
      <section className="pt-32 pb-12 bg-[#0A0A0A] border-b border-white/5">
        <div className="container-max max-w-5xl">
          <Breadcrumb items={[{ name: 'Products', href: '/products' }]} />
          <h1 className="text-4xl md:text-5xl font-bold text-white mt-6 mb-4">
            Products by <span className="text-gold">RankHive</span>
          </h1>
          <p className="text-muted text-lg max-w-3xl">
            Alongside our SEO services, we build free tools for the people around us.
            Every product here is made by RankHive and free to use.
          </p>
        </div>
      </section>

      <section className="section-padding bg-[#0D0D0D]">
        <div className="container-max max-w-5xl">
          <div className="grid md:grid-cols-2 gap-6">
            {products.map((product) => (
              <Link
                key={product.href}
                href={product.href}
                className="group block rounded-2xl border border-white/10 bg-[#111111] p-8 hover:border-gold/50 transition-colors"
              >
                <div className="flex items-start justify-between mb-6">
                  <div className="flex h-16 w-16 items-center justify-center bg-gold text-black [clip-path:polygon(50%_0%,100%_25%,100%_75%,50%_100%,0%_75%,0%_25%)]">
                    <product.icon className="w-8 h-8" />
                  </div>
                  <span className="rounded-full bg-gold px-3 py-1 text-xs font-bold uppercase tracking-wide text-black">
                    {product.badge}
                  </span>
                </div>
                <h2 className="text-2xl font-bold text-white group-hover:text-gold transition-colors mb-3">
                  {product.name}
                </h2>
                <p className="text-muted mb-6">{product.description}</p>
                <span className="inline-flex items-center gap-2 text-sm font-semibold text-gold">
                  View product <ArrowRight className="w-4 h-4" />
                </span>
              </Link>
            ))}
          </div>
          <p className="text-muted text-sm mt-10">
            More products and tools are on the way. Have an idea for a free tool your community
            needs? <Link href="/contact" className="text-gold hover:underline">Talk to RankHive</Link>.
          </p>
        </div>
      </section>
      <FinalCTA />
    </>
  );
}

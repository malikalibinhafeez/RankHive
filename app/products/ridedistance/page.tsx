import Link from 'next/link';
import { createPageMetadata } from '@/lib/metadata';
import { breadcrumbSchema, faqSchema } from '@/lib/schema';
import Breadcrumb from '@/components/layout/Breadcrumb';
import FinalCTA from '@/components/home/FinalCTA';
import { Bike, Download, MapPin, Route, Wallet, Gauge, ShieldCheck, RefreshCw } from 'lucide-react';

const DOWNLOAD_URL =
  'https://github.com/malikalibinhafeez/RideDistance/releases/latest/download/RideDistance-arm64.apk';

export const metadata = createPageMetadata(
  'RideDistance App — Free inDrive Rider Helper by RankHive',
  'RideDistance is a free Android app by RankHive for inDrive bike riders in Pakistan. See pickup, ride, total distance, fare and Rs/km on the offer screen before you accept.',
  '/products/ridedistance',
  ['ridedistance', 'indrive rider app', 'rs per km calculator', 'free rider app pakistan', 'rankhive app']
);

const faqs = [
  {
    question: 'Is RideDistance really free?',
    answer:
      'Yes. RideDistance is a free project by RankHive. There is no login, no subscription, and no payment needed to use it.',
  },
  {
    question: 'Which phones does it work on?',
    answer:
      'RideDistance is an Android app built for arm64 phones, which covers almost all modern Android phones in Pakistan, including Xiaomi, Samsung, Infinix, Tecno, Vivo and Oppo devices.',
  },
  {
    question: 'How do updates work?',
    answer:
      'The app checks for new versions itself. When an update is available, you will see it inside the app and can update with one tap — nobody needs to send you a file again.',
  },
  {
    question: 'Does RideDistance accept or reject rides for me?',
    answer:
      'No. RideDistance only reads the offer screen and shows you the numbers. It never taps, accepts, or rejects anything in inDrive. The decision is always yours.',
  },
  {
    question: 'Is RideDistance made by inDrive?',
    answer:
      'No. RideDistance is an independent free project by RankHive and is not affiliated with inDrive.',
  },
];

const features = [
  {
    icon: MapPin,
    title: 'Pickup distance',
    body: 'How far the passenger is from you, read straight from the offer screen.',
  },
  {
    icon: Route,
    title: 'Ride and total distance',
    body: 'The trip distance from pickup to drop-off, plus the full total you will actually ride.',
  },
  {
    icon: Wallet,
    title: 'Fare, clearly shown',
    body: 'The exact fare on the accept button — not the higher counter-offer chips.',
  },
  {
    icon: Gauge,
    title: 'Rs per km with a colour cue',
    body: 'The number that decides if a ride is worth it. Green means a good rate, yellow is average, red is low — visible on the bubble before you even open the panel.',
  },
];

const steps = [
  {
    title: 'Download and install',
    body: 'Tap the download button below. If Play Protect warns you, tap More details, then Install anyway.',
  },
  {
    title: 'Turn it on once',
    body: 'Open RideDistance, tap Start Overlay and allow the overlay permission. Then turn on RideDistance auto-detect in Accessibility settings. If it is greyed out, go to App info, tap the three dots, choose Allow restricted settings, then turn it on.',
  },
  {
    title: 'Open inDrive and ride',
    body: 'When an offer appears, the bubble shows your Rs/km. Tap the bubble to see pickup, ride, total and fare. Minimize sends it back to the bubble; the cross hides it completely.',
  },
];

export default function RideDistancePage() {
  const softwareSchema = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'RideDistance',
    operatingSystem: 'Android',
    applicationCategory: 'UtilitiesApplication',
    url: 'https://rankhive.website/products/ridedistance',
    downloadUrl: DOWNLOAD_URL,
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'PKR',
    },
    author: {
      '@type': 'Organization',
      name: 'RankHive',
      url: 'https://rankhive.website',
    },
    description:
      'Free Android app by RankHive for inDrive bike riders in Pakistan. Shows pickup, ride, total distance, fare and Rs per km on the offer screen.',
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            softwareSchema,
            breadcrumbSchema([
              { name: 'Home', href: '/' },
              { name: 'Products', href: '/products' },
              { name: 'RideDistance', href: '/products/ridedistance' },
            ]),
            faqSchema(faqs),
          ]),
        }}
      />

      <section className="pt-32 pb-16 bg-[#0A0A0A] border-b border-white/5">
        <div className="container-max max-w-5xl">
          <Breadcrumb
            items={[
              { name: 'Products', href: '/products' },
              { name: 'RideDistance', href: '/products/ridedistance' },
            ]}
          />
          <div className="flex flex-col md:flex-row md:items-center gap-8 mt-8">
            <div className="flex h-28 w-28 shrink-0 items-center justify-center bg-gold text-black [clip-path:polygon(50%_0%,100%_25%,100%_75%,50%_100%,0%_75%,0%_25%)]">
              <Bike className="w-14 h-14" />
            </div>
            <div>
              <span className="rounded-full bg-gold px-3 py-1 text-xs font-bold uppercase tracking-wide text-black">
                Free by RankHive
              </span>
              <h1 className="text-4xl md:text-5xl font-bold text-white mt-4 mb-4">
                RideDistance
              </h1>
              <p className="text-muted text-lg max-w-2xl">
                A free Android app for inDrive bike riders in Pakistan. See the pickup
                distance, ride distance, total, fare and Rs per km right on the offer
                screen — before you accept.
              </p>
              <a
                href={DOWNLOAD_URL}
                className="btn-primary inline-flex items-center gap-2 mt-8 px-8 py-4 text-base"
              >
                <Download className="w-5 h-5" /> Download free for Android
              </a>
              <p className="text-muted text-sm mt-3">
                Small download (about 2 MB). Works on most Android phones.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-[#0D0D0D]">
        <div className="container-max max-w-5xl">
          <h2 className="text-3xl font-bold text-white mb-4">What RideDistance shows you</h2>
          <p className="text-muted max-w-3xl mb-10">
            inDrive shows the fare, but the full picture — how far you ride to the
            passenger, how long the trip is, and what you earn per kilometre — takes
            guesswork. RideDistance reads the offer screen and puts those numbers in a
            small floating bubble and panel, including on courier offers.
          </p>
          <div className="grid md:grid-cols-2 gap-6">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="rounded-2xl border border-white/10 bg-[#111111] p-7"
              >
                <feature.icon className="w-8 h-8 text-gold mb-4" />
                <h3 className="text-xl font-semibold text-white mb-2">{feature.title}</h3>
                <p className="text-muted">{feature.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-[#0A0A0A]">
        <div className="container-max max-w-5xl">
          <h2 className="text-3xl font-bold text-white mb-10">How it works</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {steps.map((step, index) => (
              <div key={step.title} className="rounded-2xl border border-white/10 bg-[#111111] p-7">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gold font-bold text-black mb-4">
                  {index + 1}
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">{step.title}</h3>
                <p className="text-muted text-sm">{step.body}</p>
              </div>
            ))}
          </div>

          <div className="grid md:grid-cols-2 gap-6 mt-6">
            <div className="rounded-2xl border border-white/10 bg-[#111111] p-7">
              <ShieldCheck className="w-8 h-8 text-gold mb-4" />
              <h3 className="text-xl font-semibold text-white mb-2">Private by design</h3>
              <p className="text-muted">
                RideDistance only reads the inDrive offer screen to show distances. It
                never taps, accepts, or rejects anything. The map distance is read from
                a screenshot taken on your phone only — it is never stored or uploaded.
                No login, no location tracking, no account.
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-[#111111] p-7">
              <RefreshCw className="w-8 h-8 text-gold mb-4" />
              <h3 className="text-xl font-semibold text-white mb-2">Updates inside the app</h3>
              <p className="text-muted">
                When a new version is ready, the app tells you and updates with one tap.
                Download once from this page and you always have the latest version.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-[#0D0D0D]">
        <div className="container-max max-w-4xl">
          <h2 className="text-3xl font-bold text-white mb-8">Frequently asked questions</h2>
          <div className="space-y-4">
            {faqs.map((faq) => (
              <div key={faq.question} className="rounded-2xl border border-white/10 bg-[#111111] p-6">
                <h3 className="text-lg font-semibold text-white mb-2">{faq.question}</h3>
                <p className="text-muted">{faq.answer}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <a
              href={DOWNLOAD_URL}
              className="btn-primary inline-flex items-center gap-2 px-8 py-4 text-base"
            >
              <Download className="w-5 h-5" /> Download RideDistance free
            </a>
            <p className="text-muted text-sm mt-4">
              RideDistance is a free project by{' '}
              <Link href="/" className="text-gold hover:underline">RankHive</Link>, an SEO
              agency in Lahore. Not affiliated with inDrive.
            </p>
          </div>
        </div>
      </section>
      <FinalCTA />
    </>
  );
}

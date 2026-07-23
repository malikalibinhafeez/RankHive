import { createPageMetadata } from '@/lib/metadata';

export const metadata = createPageMetadata(
  'Terms & Conditions | RankHive',
  'Terms and conditions for using RankHive services.',
  '/terms-and-conditions'
);

export default function TermsAndConditions() {
  return (
    <div className="pt-32 pb-20 bg-[#0A0A0A] min-h-screen">
      <div className="container-max max-w-3xl">
        <h1 className="heading-lg text-white mb-8">Terms & Conditions</h1>
        
        <div className="prose-dark max-w-none">
          <p>Last updated: January 1, 2026</p>

          <h2>1. Agreement to Terms</h2>
          <p>
            By accessing our website and using our SEO services, you agree to be bound by these Terms and Conditions. 
            If you disagree with any part of these terms, you may not access our services.
          </p>

          <h2>2. Services</h2>
          <p>
            RankHive provides search engine optimization (SEO), digital marketing, and web development services. 
            While we implement proven, white-hat strategies, we do not guarantee specific search engine rankings 
            as algorithms are beyond our control.
          </p>

          <h2>3. Client Responsibilities</h2>
          <p>
            To deliver our services effectively, clients must provide necessary access to websites, hosting accounts, 
            Google Business Profiles, and other relevant platforms. Delays in providing access or approving content 
            may impact campaign timelines and results.
          </p>

          <h2>4. Payment Terms</h2>
          <p>
            All services are billed on a month-to-month basis unless otherwise specified in a custom agreement. 
            Payments are due at the beginning of each billing cycle.
          </p>

          <h2>5. Limitation of Liability</h2>
          <p>
            RankHive shall not be liable for any indirect, incidental, special, consequential, or punitive damages 
            resulting from your use of our services or any changes made by search engines to their algorithms.
          </p>
        </div>
      </div>
    </div>
  );
}

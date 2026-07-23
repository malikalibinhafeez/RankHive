import { createPageMetadata } from '@/lib/metadata';

export const metadata = createPageMetadata(
  'Privacy Policy | RankHive',
  'Privacy Policy for RankHive. Learn how we collect, use, and protect your personal data.',
  '/privacy-policy'
);

export default function PrivacyPolicy() {
  return (
    <div className="pt-32 pb-20 bg-[#0A0A0A] min-h-screen">
      <div className="container-max max-w-3xl">
        <h1 className="heading-lg text-white mb-8">Privacy Policy</h1>
        
        <div className="prose-dark max-w-none">
          <p>Last updated: January 1, 2026</p>

          <h2>1. Introduction</h2>
          <p>
            Welcome to RankHive. We respect your privacy and are committed to protecting your personal data. 
            This privacy policy explains how we collect, use, and safeguard your information when you visit our website 
            or use our services in Lahore, Pakistan.
          </p>

          <h2>2. Information We Collect</h2>
          <p>We may collect, use, store, and transfer different kinds of personal data about you, including:</p>
          <ul>
            <li><strong>Identity Data:</strong> First name, last name, company name.</li>
            <li><strong>Contact Data:</strong> Email address, phone number, physical address.</li>
            <li><strong>Technical Data:</strong> IP address, browser type, time zone setting, location data.</li>
            <li><strong>Usage Data:</strong> Information about how you use our website and services.</li>
          </ul>

          <h2>3. How We Use Your Data</h2>
          <p>We use your personal data for the following purposes:</p>
          <ul>
            <li>To provide and manage our local SEO and digital marketing services.</li>
            <li>To communicate with you regarding your account, audits, or inquiries.</li>
            <li>To improve our website, services, and marketing efforts.</li>
            <li>To comply with legal obligations.</li>
          </ul>

          <h2>4. Data Security</h2>
          <p>
            We have implemented appropriate security measures to prevent your personal data from being accidentally lost, 
            used, or accessed in an unauthorized way. We limit access to your personal data to those employees and 
            partners who have a business need to know.
          </p>

          <h2>5. Contact Us</h2>
          <p>
            If you have any questions about this privacy policy or our privacy practices, please contact us at:
            <br /><br />
            <strong>RankHive</strong><br />
            123 Main Boulevard, DHA Phase 5<br />
            Lahore, Pakistan<br />
            Email: privacy@rankhive.com
          </p>
        </div>
      </div>
    </div>
  );
}

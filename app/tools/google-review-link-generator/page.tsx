import { createPageMetadata } from '@/lib/metadata';
import ToolPageShell from '@/components/tools/ToolPageShell';
import ReviewLinkTool from './ReviewLinkTool';

export const metadata = createPageMetadata(
  'Google Review Link Generator (Free) — Direct Review Link',
  'Free Google review link generator. Paste your Place ID and get a direct link that opens your Google review form in one tap. Perfect for WhatsApp and receipts.',
  '/tools/google-review-link-generator',
  ['google review link generator', 'google review link', 'place id review link', 'get more google reviews']
);

export default function ReviewLinkPage() {
  return (
    <ToolPageShell
      slug="google-review-link-generator"
      name="Google Review Link Generator"
      h1="Google Review Link Generator"
      intro="Turn your Google Place ID into a direct review link. Customers tap the link and land straight on your Google review form — no searching for your business, no extra steps, more reviews."
      description="Free Google review link generator that creates a direct writereview link from your Google Place ID."
      howTo={[
        'Find your Place ID with Google\'s official Place ID Finder linked in the tool.',
        'Paste the Place ID (it usually starts with ChIJ) into the box.',
        'Copy your generated review link and test it once yourself.',
        'Share it on WhatsApp, receipts, invoices, your website and social profiles, and ask happy customers to tap it.',
      ]}
      faqs={[
        {
          question: 'What is a Google Place ID?',
          answer: 'A Place ID is Google\'s unique identifier for your business location. It usually starts with ChIJ. You can find yours free with Google\'s official Place ID Finder linked in the tool above.',
        },
        {
          question: 'Is it allowed to ask customers for reviews with a link?',
          answer: 'Yes. Asking happy customers to leave an honest review is allowed. What Google prohibits is paying for reviews or only asking customers you expect to be positive. Share the same link with everyone.',
        },
        {
          question: 'Where should I share my review link?',
          answer: 'WhatsApp messages after a job, printed receipts, invoices, your website contact page, email signatures and social media profiles all work well. The easier it is to tap, the more reviews you get.',
        },
        {
          question: 'Is my data stored anywhere?',
          answer: 'No. The link is generated entirely in your browser. Nothing you type is sent to RankHive or any server.',
        },
      ]}
    >
      <ReviewLinkTool />
    </ToolPageShell>
  );
}

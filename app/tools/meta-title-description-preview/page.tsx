import { createPageMetadata } from '@/lib/metadata';
import ToolPageShell from '@/components/tools/ToolPageShell';
import MetaPreviewTool from './MetaPreviewTool';

export const metadata = createPageMetadata(
  'Meta Title & Description Preview Checker (Free SERP Tool)',
  'Free meta title and description preview checker. See your Google search result on desktop and mobile with character and pixel-width limits before you publish.',
  '/tools/meta-title-description-preview',
  ['meta title preview', 'meta description checker', 'serp preview tool', 'title tag length checker', 'meta description length']
);

export default function MetaPreviewPage() {
  return (
    <ToolPageShell
      slug="meta-title-description-preview"
      name="Meta Title & Description Preview Checker"
      h1="Meta Title & Description Preview Checker"
      intro="Type your title, description and URL to see exactly how your page will appear in Google search results — on desktop and mobile — with live character and pixel-width counters so nothing gets cut off."
      description="Free meta title and description preview checker with desktop and mobile Google SERP previews and pixel-width limits."
      howTo={[
        'Enter your meta title and watch the pixel counter — keep it under about 580px (roughly 50–60 characters).',
        'Enter your meta description and keep it under about 990px (roughly 140–160 characters).',
        'Add your page URL to preview the breadcrumb-style link Google shows.',
        'Check both desktop and mobile previews, shorten anything marked too long, then paste the final text into your website.',
      ]}
      faqs={[
        {
          question: 'How long should a meta title be?',
          answer: 'Google cuts titles off by pixel width, not characters. Keep your title under about 580 pixels, which is roughly 50–60 characters for most titles. Put your main keyword and benefit early, in case the end is trimmed.',
        },
        {
          question: 'How long should a meta description be?',
          answer: 'Aim for about 140–160 characters, under roughly 990 pixels on desktop. Include your main keyword, a clear benefit and a call to action such as "Get a free audit".',
        },
        {
          question: 'Will Google always show my exact title and description?',
          answer: 'Not always. Google sometimes rewrites titles and descriptions to match the search. Staying within the pixel limits and matching search intent gives your exact text the best chance of being shown.',
        },
        {
          question: 'Is my data stored anywhere?',
          answer: 'No. This tool runs entirely in your browser. Nothing you type is sent to RankHive or any server.',
        },
      ]}
    >
      <MetaPreviewTool />
    </ToolPageShell>
  );
}

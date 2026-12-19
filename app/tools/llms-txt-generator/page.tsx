import { createPageMetadata } from '@/lib/metadata';
import ToolPageShell from '@/components/tools/ToolPageShell';
import LlmsTxtTool from './LlmsTxtTool';

export const metadata = createPageMetadata(
  'llms.txt Generator (Free) — Create Your llms.txt File',
  'Free llms.txt generator. Create a valid llms.txt file in seconds so AI tools like ChatGPT and Perplexity can understand and cite your website correctly.',
  '/tools/llms-txt-generator',
  ['llms txt generator', 'llms.txt generator', 'create llms.txt', 'llms txt file']
);

export default function LlmsTxtPage() {
  return (
    <ToolPageShell
      slug="llms-txt-generator"
      name="llms.txt Generator"
      h1="llms.txt Generator"
      intro="Create a valid llms.txt file for your website in seconds. This simple markdown file helps AI tools like ChatGPT, Perplexity and Google AI understand what your site is about and which pages matter most."
      description="Free llms.txt generator that creates a valid llms.txt markdown file with copy and download buttons."
      howTo={[
        'Enter your website or business name and a one-line summary of what you do.',
        'Add optional details such as location, hours and contact information.',
        'List your most important pages with full URLs and a short note for each.',
        'Copy or download the generated file and upload it to your website root as llms.txt, so it opens at yourdomain.com/llms.txt.',
      ]}
      faqs={[
        {
          question: 'What is an llms.txt file?',
          answer: 'llms.txt is a simple markdown file placed at the root of a website. It gives AI language models a clean summary of the site and links to its most important pages, similar to how robots.txt guides search crawlers.',
        },
        {
          question: 'Where do I put the llms.txt file?',
          answer: 'Upload it to the root folder of your website so it is reachable at yourdomain.com/llms.txt. On WordPress you can use a file manager plugin or your hosting file manager; on Next.js, place it in the public folder.',
        },
        {
          question: 'Does llms.txt help SEO or AI search visibility?',
          answer: 'It is a new standard and not a Google ranking factor by itself. But it makes your key pages easier for AI tools to find and cite accurately, which supports visibility in AI answers.',
        },
        {
          question: 'Is my data stored anywhere?',
          answer: 'No. The file is generated entirely in your browser. Nothing you type is sent to RankHive or any server.',
        },
      ]}
    >
      <LlmsTxtTool />
    </ToolPageShell>
  );
}

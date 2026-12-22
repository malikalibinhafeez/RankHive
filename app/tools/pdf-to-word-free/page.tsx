import { createPageMetadata } from '@/lib/metadata';
import ToolPageShell from '@/components/tools/ToolPageShell';
import PdfToWordTool from './PdfToWordTool';

export const metadata = createPageMetadata(
  'PDF to Word Free - Convert PDF to Word Online',
  'PDF to word free: convert PDF to Word online for free in your browser. No upload, no sign-up, no watermark. Get an editable DOCX file in seconds.',
  '/tools/pdf-to-word-free',
  [
    'pdf to word free',
    'convert pdf to word free online converter',
    'convert pdf to word online for free',
    'change a pdf to word for free',
    'pdf to ms word converter free',
    'convert pdf to word doc for free',
    'pdf to word converter free download',
  ]
);

export default function PdfToWordPage() {
  return (
    <ToolPageShell
      slug="pdf-to-word-free"
      name="PDF to Word Free Converter"
      h1="PDF to Word Free"
      intro="This pdf to word free converter turns a PDF into an editable Word file. Drop your file above and download a DOCX you can open in Word or Google Docs. It is free, with no sign-up and no watermark."
      description="PDF to word free converter. Convert PDF to Word online for free in your browser, with no upload, no sign-up and no watermark."
      howTo={[
        'Click the box above, or drag your PDF file onto it.',
        'Press Convert to Word and wait a few seconds while your browser reads the text. Nothing is uploaded.',
        'When the file is ready, press Download Word file. Nothing downloads until you press it.',
        'Open the DOCX in Word or Google Docs and check the layout.',
        'Fix any headings or spacing that moved, then save your copy.',
      ]}
      sections={[
        {
          heading: 'Convert PDF to word free online converter: how it works',
          body: 'This convert pdf to word free online converter reads the real text inside your PDF. It then writes that text into a new Word document for you.\n\nThe reading happens in your own browser tab. Your file is never sent to a server. That is the main reason this tool is safe for private documents.\n\nHeadings are guessed from font size. Bigger lines become Word headings. Bullet and numbered lists stay as lists, bold text and font sizes stay, normal lines join into paragraphs, and each PDF page starts a new Word page. Simple tables become real Word tables, two-column pages are read in column order, images are carried into the Word file, and repeated page headers and footers move to the Word header and footer.\n\nYou get editable text you can rewrite, copy and restyle. You do not get an exact copy of the original design.',
        },
        {
          heading: 'Why convert pdf to word online for free?',
          body: 'People convert pdf to word online for free when the text needs editing. A PDF is made for reading, not for changing words.\n\nCommon reasons are simple. You need to fix a typo in a report. You want to reuse text from an old proposal. A teacher sends a PDF worksheet you must fill in.\n\nCopying text by hand is slow and breaks lines. This tool does the copying in seconds. Then you edit the Word file like any normal document.',
        },
        {
          heading: 'Is your file private?',
          body: 'Yes. Your PDF stays on your own device from start to finish. There is no upload step at all.\n\nMany free converters ask you to upload your file first. That means a copy of your document sits on their server. Contracts, invoices and personal papers should not travel like that.\n\nHere, closing the tab ends everything. Nothing is stored, and there is no account to create. That also makes this a true convert pdf to word free no trial tool, with no card and no email wall.',
        },
        {
          heading: 'What this pdf to ms word converter free tool keeps, and what it does not',
          body: 'This pdf to ms word converter free tool keeps your words, headings, paragraphs and lists. It keeps bold text, page breaks and simple column alignment too, so the structure stays clear.\n\nIt does not keep the exact layout. Complex tables and exact fonts are not copied; most text colours and underlines are kept, and some images may move or be skipped. Complex layouts will need a tidy-up in Word.\n\nScanned pages are the biggest limit. A scan is a picture, not text. This tool has no OCR, so it will tell you plainly instead of giving you an empty file.\n\nIf your PDF was made from a Word file, results are usually clean. Reports, letters, essays and simple documents work best.',
        },
        {
          heading: 'How to change a pdf to word for free, step by step',
          body: 'To change a pdf to word for free, start with the box at the top of this page. Click it and pick your PDF, or drag the file onto it.\n\n1. Choose a PDF that contains real text, not a scan.\n2. Drop it on the box above and wait for the download.\n3. Open the DOCX file in Word, Google Docs or LibreOffice.\n4. Check headings, lists and page breaks.\n5. Save the edited copy with a new name.\n\nIf nothing downloads, your PDF may be password protected. Remove the password first. Then convert the unlocked copy.\n\nVery large files can be slow on a phone. A computer handles long documents better. Split a huge PDF into parts if your browser struggles.',
        },
        {
          heading: 'Convert pdf to word doc for free on phone or computer',
          body: 'You can convert pdf to word doc for free on a phone, tablet or computer. The tool runs in modern browsers like Chrome, Edge, Safari and Firefox.\n\nOn a phone, tap the box and pick the PDF from your files. Press Download Word file and the DOCX saves to your usual download folder. Open it with the Word app or Google Docs.\n\nThere is no file count limit set by us. Your browser memory is the real limit. Short and medium documents convert without trouble.\n\nWhile you are here, our other [free tools](https://rankhive.website/products) run in the browser too. The [meta title checker](https://rankhive.website/tools/meta-title-description-preview) helps before you publish a page.',
        },
        {
          heading: 'Tips for a cleaner Word file',
          body: 'A clean PDF gives a clean Word file. Text-based PDFs convert far better than scans or photos of pages.\n\nCheck the result before you share it. Look at headings first, then lists and numbers. Tables often need rebuilding by hand.\n\nKeep the original PDF as your reference copy. Edit only the Word version. That way you can always compare the two.\n\nIf you publish content for a business, our [content writing services](https://rankhive.website/services/content-writing-services) page explains how we help. Clean documents make that work easier.',
        },
        {
          heading: 'Next steps',
          body: 'Drop your PDF in the box above and download your editable Word file. It takes seconds, costs nothing, and your file never leaves your device.\n\nIf the text comes out messy, check whether the PDF is a scan. A text-based PDF will convert cleanly here.',
        },
      ]}
      faqs={[
        {
          question: 'Is this pdf to word free converter really free?',
          answer:
            'Yes. It is free with no sign-up, no watermark and no trial. Your file converts in your browser, then you press Download Word file to save the DOCX.',
        },
        {
          question: 'Is my PDF uploaded to a server?',
          answer:
            'No. The file is read inside your browser tab and never sent anywhere. Closing the tab removes everything.',
        },
        {
          question: 'Can it convert scanned PDFs?',
          answer:
            'No. Scanned pages are images, and this tool does not include OCR. It will tell you when no readable text is found instead of giving an empty file.',
        },
        {
          question: 'Will the Word file look exactly like the PDF?',
          answer:
            'No. You get editable text with headings, paragraphs, lists, simple tables, images and page breaks kept as close as possible. Exact layout, complex tables and exact fonts are not copied, so check and tidy the file after download.',
        },
        {
          question: 'Is there a pdf to word converter free download?',
          answer:
            'You do not need to download any software. This converter runs in your browser, and the converted Word file downloads free to your device.',
        },
        {
          question: 'What can I open the DOCX file with?',
          answer:
            'Microsoft Word, Google Docs, LibreOffice and WPS all open DOCX files. The format works on Windows, Mac, Android and iPhone.',
        },
        {
          question: 'Why did my password protected PDF fail?',
          answer:
            'A locked PDF cannot be read by the browser. Remove the password with the tool that created it, then convert the unlocked copy here.',
        },
      ]}
    >
      <PdfToWordTool />
    </ToolPageShell>
  );
}

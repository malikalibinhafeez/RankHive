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
  ],
  '/tools/pdf-to-word-free/opengraph-image'
);

export default function PdfToWordPage() {
  return (
    <ToolPageShell
      slug="pdf-to-word-free"
      name="PDF to Word Free Converter"
      h1="PDF to Word Free"
      intro="Convert a PDF to an editable Word file without uploading it anywhere. This free browser-based converter needs no sign-up, adds no watermark, and lets you download the DOCX only when you press the button."
      description="PDF to word free converter. Convert PDF to Word online for free in your browser, with no upload, no sign-up and no watermark."
      privacyNote="Free tool by RankHive. Everything runs in your browser, so your file never leaves your device."
      moreToolsHeading="More free tools by RankHive"
      applicationCategory="UtilitiesApplication"
      howTo={[
        'Click the box above, or drag your PDF file onto it.',
        'Check the file name, size and page count, then press Convert to Word.',
        'Wait while your browser reads each page. Nothing is uploaded.',
        'When the file is ready, press Download Word file. Nothing downloads until you press it.',
        'Open the DOCX in Word or Google Docs and check the layout before you share it.',
      ]}
      sections={[
        {
          heading: 'How this private PDF to Word converter works',
          body: 'The converter reads the real text inside your PDF and writes it into a new Word document. All of that work happens in your browser tab.\n\nYour file is never sent to a server. That makes the tool safer for contracts, resumes, invoices and personal papers. After the page has loaded, conversion can even work with Wi-Fi turned off.\n\nHeadings are detected from font size and weight. Lists stay as Word lists. Simple and merged-cell tables become real tables. Bold, italic, underline, text colour, images, page breaks and repeated headers and footers are kept where the PDF makes them readable. Two-column pages are read down the left column first, then down the right column.\n\nYou get editable text that you can rewrite, copy and restyle. You do not get an exact copy of the original design.',
        },
        {
          heading: 'Why people convert PDF files to Word',
          body: 'A PDF is made for reading. A Word file is made for editing.\n\nYou may need to fix a typo in a report. You may want to reuse text from an old proposal. A teacher may send a worksheet that you must complete.\n\nCopying by hand is slow and often breaks lines. This tool extracts the text in seconds, then you edit the DOCX like a normal document.',
        },
        {
          heading: 'No upload means your document stays private',
          body: 'Yes, your PDF stays on your own device from start to finish. There is no upload step and no account to create.\n\nMany free converters ask for the file first. A copy then sits on their server, at least for a while. Private documents should not travel without a clear reason.\n\nHere, closing the tab ends the session. Nothing is stored by RankHive, and there is no email wall, card request or trial limit.',
        },
        {
          heading: 'What the Word file keeps, and what it cannot keep',
          body: 'The DOCX keeps your words, headings, paragraphs and lists. It also keeps simple tables, images, page breaks and much of the original structure.\n\nExact layout is different. Complex tables, exact fonts and some image positions may move. A short tidy-up in Word is normal.\n\nScanned pages are the biggest limit. A scan is a picture, not readable text. This tool has no OCR, so it tells you plainly instead of giving you an empty file.\n\nReports, letters, essays, forms and other text-based documents usually convert best.',
        },
        {
          heading: 'Convert a PDF to Word in five steps',
          body: 'Start with a PDF that contains real text, not a scan. Then use the converter at the top of this page.\n\n1. Choose or drop one PDF, or up to 10 PDFs for batch conversion.\n2. Check each file name, size and page count.\n3. Press Convert and watch the page progress for each file.\n4. Press Download Word file beside each converted file. Nothing downloads automatically.\n5. Open the DOCX and check headings, lists, tables and page breaks.\n\nIf conversion fails, the PDF may be password protected. Remove the password first, then convert the unlocked copy.\n\nVery large files can be slow on a phone. A computer handles long documents better. Split a huge PDF into parts if your browser struggles.',
        },
        {
          heading: 'Use it on a phone, tablet or computer',
          body: 'The tool runs in modern browsers such as Chrome, Edge, Safari and Firefox. No software download or installation is needed.\n\nOn a phone, tap the box and choose the PDF from your files. After conversion, press Download Word file and open the DOCX in Word, Google Docs or LibreOffice.\n\nYou can queue up to 10 PDFs at once and download each Word file separately. Your browser memory is still the real limit, so short and medium documents work best.\n\nOur other [free tools](https://rankhive.website/products) also run in the browser. The [meta title checker](https://rankhive.website/tools/meta-title-description-preview) is useful before you publish a web page.',
        },
        {
          heading: 'Tips for a cleaner result',
          body: 'A clean, text-based PDF gives the cleanest Word file. Scans and photos of pages need OCR before this tool can help.\n\nCheck headings first after download. Then check lists, numbers and tables. Keep the original PDF as your reference copy and edit only the Word version.\n\nIf you publish content for a business, our [content writing services](https://rankhive.website/services/content-writing-services) page explains how RankHive can help. Clean source documents make that work easier.',
        },
        {
          heading: 'Next steps',
          body: 'Choose your PDF above and press Convert to Word. Your file stays on your device, and the editable DOCX downloads only when you press Download Word file.\n\nIf the result is empty or messy, check whether the PDF is a scan. A text-based PDF should convert cleanly here.',
        },
      ]}
      faqs={[
        {
          question: 'Is this PDF to Word converter really free?',
          answer:
            'Yes. It is free with no sign-up, no watermark and no trial. Convert in your browser, then press Download Word file to save the DOCX.',
        },
        {
          question: 'Is my PDF uploaded to a server?',
          answer:
            'No. The file is read inside your browser tab and never sent anywhere. Closing the tab removes the working copy from the page.',
        },
        {
          question: 'Can it work offline after the page loads?',
          answer:
            'Yes, in most modern browsers. Once the page and converter code have loaded, you can turn off Wi-Fi and still convert a PDF already on your device.',
        },
        {
          question: 'Can it convert scanned PDFs?',
          answer:
            'No. Scanned pages are images, and this tool does not include OCR. It tells you when no readable text is found instead of giving an empty file.',
        },
        {
          question: 'Will the Word file look exactly like the PDF?',
          answer:
            'No. You get editable text with headings, paragraphs, lists, tables, images and page breaks kept as close as possible. Exact layout and exact fonts are not copied, so check the file after download.',
        },
        {
          question: 'Do I need to download converter software?',
          answer:
            'No. The converter runs in your browser. Only the converted Word file downloads, and it downloads free with no watermark.',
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

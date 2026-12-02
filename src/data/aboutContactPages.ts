import { SitePageDocument } from '../types';

export const ABOUT_PAGE: SitePageDocument = {
  id: 'about',
  slug: '/about',
  navLabel: 'About Us',
  badge: '100% Client-Side Document Engineering',
  title: 'About Smart PDF Studio',
  subtitle:
    'Learn how Smart PDF Studio delivers over 74 fast, private, browser-based PDF, image, and document utilities without ever uploading your confidential files to external cloud servers.',
  metaTitle: 'About Smart PDF Studio – Private Browser-Based PDF & Document Tools',
  metaDescription:
    'Discover Smart PDF Studio: 74+ free browser-based PDF, image, and document utilities engineered for zero-upload privacy, 10 languages, and instant local speed.',
  edition: 'November 2026',
  highlights: [
    '74+ Specialized Document & Image Tools',
    'Zero Server Uploads — Local Browser RAM Execution',
    '10 Global Languages Including RTL Support',
    'Free Access Without Mandatory Registration or Paywalls',
  ],
  sections: [
    {
      id: 'about-mission',
      title: '1. Our Mission and Founding Purpose',
      paragraphs: [
        'Smart PDF Studio was founded on a straightforward engineering conviction: everyday people, students, small businesses, and enterprise professionals should never have to surrender control of their confidential contracts, tax statements, medical records, or identification scans simply to merge two PDFs or compress an oversized image.',
        'Traditional online document websites require visitors to upload sensitive files to remote servers located in unknown jurisdictions, wait in shared processing queues, tolerate intrusive watermarks, or purchase expensive monthly subscriptions for basic utilities.',
        'Our mission is to replace cloud-upload friction with modern, standards-compliant WebAssembly and HTML5 browser computation so that every document operation runs directly on the device you already own.',
      ],
      bullets: [
        'Eliminate mandatory server uploads for routine PDF, image, and office document workflows.',
        'Deliver desktop-class conversion, organization, editing, and security utilities inside any modern web browser.',
        'Keep essential productivity software genuinely accessible across desktop, tablet, and smartphone viewports.',
        'Respect user attention with clean typography, keyboard-first navigation, and transparent privacy disclosures.',
        'Support multilingual communities around the world with authentic interface localization.',
      ],
    },
    {
      id: 'about-privacy-architecture',
      title: '2. Zero-Upload Client-Side Architecture',
      paragraphs: [
        'When you select or drag a file into Smart PDF Studio, your browser reads the binary data exclusively inside local memory via standard FileReader and ArrayBuffer Web APIs.',
        'No document bytes, page thumbnails, OCR text layers, signatures, or passwords are transmitted over the network to any Smart PDF Studio backend database or third-party processing cluster.',
        'You can independently verify this behavior at any time by opening your browser Developer Tools Network inspector while merging, splitting, signing, or compressing documents.',
      ],
      callout: {
        title: 'How Local Processing Protects Sensitive Files',
        tone: 'emerald',
        lines: [
          'Files remain inside volatile browser memory and are released immediately when you close the tab or reset the workspace.',
          'Digital signatures, redactions, and PDF password protection execute locally using WebCrypto and pdf-lib primitives.',
          'Batch image compression and format conversion render directly on local HTML5 Canvas graphics contexts.',
          'Because files never travel across the internet, processing speed scales with your device CPU rather than upload bandwidth.',
        ],
      },
      bullets: [
        'Instant startup with zero upload wait time even for multi-page high-resolution PDFs.',
        'Zero risk of server-side storage breaches, forgotten temporary buckets, or unauthorized human review.',
        'Consistent performance on restricted corporate networks, campus Wi-Fi, or metered mobile connections.',
        'Automatic memory cleanup whenever you switch tools or return to the homepage.',
      ],
    },
    {
      id: 'about-tool-suite',
      title: '3. Comprehensive 74+ Tool Ecosystem',
      paragraphs: [
        'Smart PDF Studio organizes more than 74 purpose-built document, image, security, and creative utilities into clear workflow categories so visitors can complete multi-step jobs without switching websites.',
        'Built-in Tool Chaining allows you to take the output file from one utility—such as Merge PDF—and send it straight into Compress PDF, Watermark PDF, Page Numbers, or Protect PDF with a single click.',
      ],
      table: {
        caption: 'Overview of Core Functional Categories in Smart PDF Studio',
        headers: ['Category', 'Core Capabilities', 'Representative Tools'],
        rows: [
          ['Organize PDF', 'Page merging, splitting, extraction, reordering, cropping, rotation', 'Merge PDF, Split PDF, Extract Pages, Delete Pages, Rotate PDF'],
          ['Convert Documents', 'Bidirectional conversion across PDF, Office, HTML, Markdown, CSV', 'PDF to Word, Word to PDF, PDF to Excel, HTML to PDF, PDF to PDF/A'],
          ['Edit & Annotate', 'Text overlays, signatures, watermarks, headers, footers, metadata', 'Edit PDF, Sign PDF, Watermark PDF, Page Numbers, Inspect PDF'],
          ['Security & Privacy', 'AES/standard password locks, unlocking, visual redaction, cleanup', 'Protect PDF, Unlock PDF, Redact PDF, Clean Metadata'],
          ['Image Studio', 'Compression, resizing, cropping, filters, background removal, OCR', 'Image Compressor, PNG to JPG, WebP Converter, Photo ID Maker'],
          ['Document Creators', 'Structured business invoices, resumes, certificates, QR & barcodes', 'Invoice Maker, Resume Builder, Certificate Maker, QR Code Maker'],
        ],
      },
      bullets: [
        'Before-and-After Interactive Comparison Slider lets you visually inspect compression quality before downloading.',
        'Side-by-Side PDF Reader and Diff Inspector help verify contracts and manuscript revisions page by page.',
        'Quick Favorites and Recent Tools strip remembers your preferred local tools inside browser storage for faster access.',
        'Global Command Palette shortcut (Ctrl+K or Cmd+K) jumps immediately to any of the 74 tools by keyword.',
      ],
    },
    {
      id: 'about-technology',
      title: '4. Open Web Standards and Performance Engineering',
      paragraphs: [
        'Every utility inside Smart PDF Studio is engineered around audited open-source browser libraries and native web platform capabilities rather than proprietary black-box plugins.',
        'Heavy rendering and processing bundles are code-split and loaded asynchronously only when needed, keeping the homepage lightweight and responsive across budget smartphones and enterprise workstations alike.',
      ],
      bullets: [
        'Vector PDF manipulation and structural assembly powered by pure TypeScript pdf-lib workflows.',
        'High-DPI page rasterization, interactive thumbnails, and text extraction driven by Mozilla PDF.js workers.',
        'Client-side Optical Character Recognition (OCR) powered by Tesseract WebAssembly models.',
        'Spreadsheet, presentation, and DOCX parsing executed directly in browser memory via SheetJS and JSZip.',
        'QR codes, vector barcodes, Markdown rendering, and HTML-to-canvas snapshots processed client-side.',
        'Accessible dark slate theme and high-contrast daytime mode calibrated for long editing sessions.',
      ],
    },
    {
      id: 'about-languages',
      title: '5. Multilingual Accessibility and Global Design',
      paragraphs: [
        'Document tasks span borders, classrooms, and international teams. Smart PDF Studio provides full interface localization across 10 major world languages so non-English speakers can navigate legal, business, and educational workflows comfortably.',
        'Our typography system and layout engine automatically adapt spacing, directional alignment, and Right-to-Left (RTL) reading flow whenever Arabic is selected.',
      ],
      table: {
        caption: 'Supported Interface Languages and Script Directions',
        headers: ['Language', 'Native Label', 'Script Direction'],
        rows: [
          ['English', 'English', 'Left-to-Right (LTR)'],
          ['Hindi', 'हिन्दी', 'Left-to-Right (LTR)'],
          ['Spanish', 'Español', 'Left-to-Right (LTR)'],
          ['French', 'Français', 'Left-to-Right (LTR)'],
          ['German', 'Deutsch', 'Left-to-Right (LTR)'],
          ['Portuguese', 'Português', 'Left-to-Right (LTR)'],
          ['Russian', 'Русский', 'Left-to-Right (LTR)'],
          ['Arabic', 'العربية', 'Right-to-Left (RTL)'],
          ['Chinese (Simplified)', '中文', 'Left-to-Right (LTR)'],
          ['Japanese', '日本語', 'Left-to-Right (LTR)'],
        ],
      },
      bullets: [
        'All tool names, descriptions, category cards, and workspace controls adapt dynamically on language selection.',
        'Language preferences are stored locally on your browser so return visits stay in your chosen language.',
        'Keyboard-accessible buttons, clear focus rings, and readable font scales support assistive workflows.',
      ],
    },
    {
      id: 'about-sustainability',
      title: '6. Free Access Model and Advertising Transparency',
      paragraphs: [
        'Smart PDF Studio believes high-quality document tools should remain free and open without daily two-file limits, forced email sign-ups, or surprise checkout screens after you finish editing a document.',
        'To fund ongoing domain infrastructure, static edge hosting, software engineering, and maintenance without charging subscription fees, Smart PDF Studio may display clearly labeled contextual advertisements such as Google AdSense placements.',
        'Advertising partners never receive access to the files you process inside our tools, because your files never leave your own browser memory.',
      ],
      bullets: [
        'No account creation, credit card requirement, or hidden paywall locks on any core tool.',
        'No artificial branding watermarks stamped onto merged, converted, or compressed output files.',
        'Clear separation between editorial utility content, interactive workspaces, and sponsored advertisements.',
        'Strict adherence to Google Publisher Policies, GDPR privacy principles, and CCPA transparency notices.',
      ],
    },
    {
      id: 'about-editorial-standards',
      title: '7. Quality Assurance, Reliability, and Security Standards',
      paragraphs: [
        'Before any utility update is published to Smart PDF Studio, our engineering workflow runs strict TypeScript compilation checks, code linting diagnostics, output binary validation, and cross-tool chaining verification.',
        'Tool workspaces are protected by React Error Boundaries so that even a corrupted external PDF file cannot crash the wider application or prevent you from returning cleanly to the homepage.',
      ],
      bullets: [
        'Strict mime-type and magic-byte awareness prevents mismatched or malformed file inputs from stalling execution.',
        'Deterministic workspace state cleanup resets stale previews whenever you move between different utilities.',
        'Responsive grid and mobile touch targets tested for both compact smartphone screens and widescreen monitors.',
        'Continuous review of user bug reports to refine complex conversion heuristics such as table extraction and OCR spacing.',
      ],
    },
    {
      id: 'about-roadmap',
      title: '8. Who Uses Smart PDF Studio Every Day',
      paragraphs: [
        'Because Smart PDF Studio combines rapid startup with confidential client-side execution, our suite serves diverse everyday workflows across education, small commerce, freelance services, and home administration.',
      ],
      bullets: [
        'Students and researchers merging lecture slides, compressing thesis attachments, and extracting citations.',
        'Job applicants building structured resumes, sizing passport ID photos, and combining supporting certificates.',
        'Freelancers and small merchants issuing clean client invoices, signing quotes, and watermarking draft proofs.',
        'Legal, accounting, and HR reviewers redacting sensitive numbers, comparing contract revisions, and locking payroll PDFs.',
        'Web creators optimizing PNG/WebP assets, generating vector QR codes, and converting HTML or Markdown documentation.',
      ],
    },
    {
      id: 'about-trust-compliance',
      title: '9. Google Publisher Standards and Independent Verification',
      paragraphs: [
        'Smart PDF Studio is structured to meet rigorous search engine indexing guidelines and advertising publisher policies. Every public document route features unique canonical titles, clean semantic HTML hierarchy, transparent legal ownership disclosures, and direct editorial accountability.',
        'Organizations auditing client-side tools before approving workplace usage can inspect our complete Privacy Policy, Terms and Conditions, Website Disclaimer, and Cookie Policy from the persistent footer navigation on any screen.',
      ],
      bullets: [
        'Clean, crawlable routes (/about, /contact, /privacy-policy, /terms-and-conditions, /disclaimer, /cookie-policy) listed inside sitemap.xml.',
        'No deceptive download buttons, misleading pop-ups, or interstitial barriers blocking access to free tools.',
        'Clearly structured navigation breadcrumbs and Search-Engine-friendly metadata descriptors across pages.',
      ],
    },
    {
      id: 'about-contact-bridge',
      title: '10. Transparency, Governance, and How to Reach Us',
      paragraphs: [
        'Open communication is essential for trustworthy web software. Smart PDF Studio maintains dedicated public pages covering our Privacy Policy, Terms and Conditions, Legal Disclaimer, Cookie Policy, and direct Contact channels.',
        'If you discover a rendering bug with a specific PDF specification, wish to suggest a new document utility, or need compliance documentation for your organization, our team welcomes your message.',
      ],
      bullets: [
        'General support and technical bug reports: smartpdfstudio2026@gmail.com',
        'Privacy, GDPR, and CCPA inquiries: smartpdfstudio2026@gmail.com',
        'Legal, copyright, and DMCA notices: smartpdfstudio2026@gmail.com',
        'Responsible security vulnerability disclosures: smartpdfstudio2026@gmail.com',
      ],
    },
  ],
  faqs: [
    {
      question: 'Are my PDFs or images ever uploaded to Smart PDF Studio servers?',
      answer:
        'No. All 74+ utilities process files locally inside your web browser using JavaScript, HTML5 Canvas, and WebAssembly memory. Your documents never travel to our servers.',
    },
    {
      question: 'Why does Smart PDF Studio offer so many tools for free?',
      answer:
        'Because document processing uses your own browser CPU rather than expensive cloud compute servers, our hosting overhead stays low and can be supported responsibly by non-intrusive advertising.',
    },
    {
      question: 'Do I need to install desktop software or browser extensions?',
      answer:
        'No installation or extension is required. Smart PDF Studio works directly inside Chrome, Edge, Firefox, Safari, and modern mobile browsers.',
    },
    {
      question: 'Can I chain multiple PDF edits together in one workflow?',
      answer:
        'Yes. After any tool generates a result file, you can pass it directly to another utility—such as Compress, Watermark, Sign, or Protect—from the completion panel.',
    },
    {
      question: 'How does Smart PDF Studio handle broken or encrypted input files?',
      answer:
        'Each tool workspace is isolated inside an error boundary with helpful status alerts. If a PDF is owner-locked or corrupted, you can return safely or use our Unlock PDF tool if you own the password.',
    },
    {
      question: 'Is there a limit on daily file count or page count?',
      answer:
        'We do not enforce artificial daily quotas or sign-up gates. Practical limits depend solely on the available RAM and CPU of your device.',
    },
    {
      question: 'Which languages are supported by the interface?',
      answer:
        'The platform supports English, Hindi, Spanish, French, German, Portuguese, Russian, Arabic (full RTL layout), Simplified Chinese, and Japanese.',
    },
    {
      question: 'Who should I contact for partnership, media, or compliance questions?',
      answer:
        'Visit our Contact Us page or write directly to smartpdfstudio2026@gmail.com and include clear context so our team can reply.',
    },
  ],
};

export const CONTACT_PAGE: SitePageDocument = {
  id: 'contact',
  slug: '/contact',
  navLabel: 'Contact Us',
  badge: 'Support, Feedback & Compliance Desk',
  title: 'Contact Smart PDF Studio',
  subtitle:
    'Reach our engineering, privacy, accessibility, and legal teams for technical troubleshooting, feature suggestions, copyright notices, or advertising inquiries.',
  metaTitle: 'Contact Smart PDF Studio – Support, Feedback & Legal Inquiries',
  metaDescription:
    'Contact Smart PDF Studio for technical support, bug reports, feature requests, GDPR/CCPA privacy questions, DMCA notices, or partnership inquiries.',
  edition: 'November 2026',
  highlights: [
    'Dedicated Email Channels for Support, Privacy & Legal',
    'Interactive Support Request Form Below',
    '24–48 Business-Hour General Triage Target',
    'Zero Sensitive File Upload Required for Bug Reports',
  ],
  sections: [
    {
      id: 'contact-overview',
      title: '1. How to Connect With Our Team',
      paragraphs: [
        'We appreciate feedback from every student, freelancer, developer, and organization relying on Smart PDF Studio. Whether you encountered an edge-case document formatting quirk, want to request a brand-new converter, or need formal privacy verification, we aim to respond promptly and transparently.',
        'Please use the interactive Contact Form on this page or write directly to the appropriate functional email address listed in the directory below so your message routes straight to the specialist team handling that topic.',
        'Clear subject lines and non-sensitive diagnostic descriptions allow our engineers and compliance officers to investigate accurately without unnecessary follow-up back-and-forth.',
      ],
      bullets: [
        'Every inquiry submitted through the on-page form or direct email is reviewed by a human team member.',
        'Do not attach confidential financial, medical, or government identification documents when asking for tool support.',
        'Provide your browser name, operating system, and specific tool name whenever reporting a technical glitch.',
        'Include exact URLs or dates when contacting us regarding advertising placements or legal compliance.',
      ],
    },
    {
      id: 'contact-directory',
      title: '2. Official Communication Channels and Response SLAs',
      paragraphs: [
        'Using the right departmental email ensures faster resolution, especially for time-sensitive security disclosures, GDPR/CCPA privacy requests, and DMCA copyright matters.',
        'All official Smart PDF Studio mailboxes are monitored Monday through Friday during standard business hours, with priority escalation for security and copyright takedowns.',
      ],
      table: {
        caption: 'Smart PDF Studio Contact Directory & Target Response Windows',
        headers: ['Department', 'Direct Address', 'Best Used For', 'Target Response'],
        rows: [
          ['General & Technical Support', 'smartpdfstudio2026@gmail.com', 'Tool errors, layout bugs, conversion questions, how-to help', '24–48 business hours'],
          ['Privacy & Data Protection', 'smartpdfstudio2026@gmail.com', 'GDPR, CCPA/CPRA, cookie consent, AdSense privacy inquiries', 'Within 72 hours'],
          ['Legal & DMCA Compliance', 'smartpdfstudio2026@gmail.com', 'Terms questions, trademark inquiries, DMCA takedown notices', '2–3 business days'],
          ['Security Disclosure Desk', 'smartpdfstudio2026@gmail.com', 'Responsible disclosure of XSS, dependency, or CSP issues', 'Within 24 hours'],
          ['Partnerships & Accessibility', 'smartpdfstudio2026@gmail.com', 'Educational licensing, press kits, WCAG accessibility feedback', '3–5 business days'],
        ],
      },
      bullets: [
        'Response timelines exclude major public holidays and weekends, though urgent security reports are prioritized continuously.',
        'We correspond primarily in English and Hindi, and accept international inquiries translated into English for clarity.',
        'Please allow up to three business days during major browser release cycles before sending duplicate follow-up emails.',
      ],
    },
    {
      id: 'contact-bug-checklist',
      title: '3. Effective Bug Report Checklist (Protect Your Privacy)',
      paragraphs: [
        'Because Smart PDF Studio executes all document processing locally on your device without server telemetry logs, we cannot see what happened on your screen unless you describe the symptoms clearly.',
        'Following this brief checklist helps our engineers reproduce and resolve browser-specific rendering bugs rapidly without ever asking for your private files.',
      ],
      callout: {
        title: 'Important: Never Send Confidential Personal Documents',
        tone: 'amber',
        lines: [
          'For your own safety, never attach bank statements, tax returns, passports, contracts, or medical PDFs to support emails.',
          'If a layout issue only occurs on one file, create a sanitized sample PDF using dummy text or describe the PDF producer (e.g., Chrome Print, Word, AutoCAD).',
          'Our engineers can usually diagnose tool failures strictly from the exact tool name, browser version, and error notice displayed.',
        ],
      },
      numbered: [
        'State the exact Tool Name (for example: "Compress PDF", "PDF to Word", or "Sign PDF") and interface language selected.',
        'Specify your device type, operating system (Windows 11, macOS, Android, iOS), and browser version (Chrome, Safari, Firefox, Edge).',
        'Share the approximate file size, page count, and source of the PDF (scanned image PDF vs. digitally generated text PDF).',
        'Copy any exact error alert message shown inside the tool workspace.',
        'Describe the expected outcome versus what actually appeared in the downloaded file or preview.',
      ],
    },
    {
      id: 'contact-troubleshooting',
      title: '4. Quick Self-Check Before Writing Support',
      paragraphs: [
        'Many occasional browser freezes or blank previews trace back to local memory limits, aggressive privacy extensions blocking WebAssembly workers, or encrypted owner-locked PDF files.',
        'Testing these quick steps often resolves workspace hiccups immediately without waiting for an email reply.',
      ],
      bullets: [
        'Confirm your browser is updated to a current stable release supporting WebAssembly, Canvas, and modern ES modules.',
        'Disable strict script blockers momentarily if PDF rasterization or OCR language packs fail to load.',
        'For massive multi-hundred-page scans exceeding 150 MB, split the PDF into smaller batches inside Split PDF before compressing or converting.',
        'Verify an input PDF is not password-encrypted; unlock authorized files first using our Unlock PDF utility.',
        'Check available free RAM if mobile tabs reload unexpectedly while processing high-resolution PNG batches.',
      ],
    },
    {
      id: 'contact-feature-requests',
      title: '5. Requesting New Tools and Workflow Enhancements',
      paragraphs: [
        'Many of our 74+ utilities—including Tool Chaining, Before-and-After Preview, and Batch ZIP Packaging—originated from real community requests.',
        'When proposing a new PDF, image, OCR, or creator utility, tell us which manual task consumes the most time in your daily work and what file formats you typically convert between.',
      ],
      bullets: [
        'Describe the exact input file format(s) and desired output file format(s).',
        'Mention critical options you expect (for example: DPI presets, custom margins, page ranges, or batch processing).',
        'Tell us whether keyboard shortcuts or drag-and-drop multi-file support matter most for your workflow.',
        'Note any industry standards such as PDF/A archival, A4/Letter sizing, or ISO passport photo templates.',
      ],
    },
    {
      id: 'contact-privacy-rights',
      title: '6. Submitting Privacy, GDPR, and CCPA Inquiries',
      paragraphs: [
        'Smart PDF Studio does not collect user accounts or store processed documents on backend servers. Consequently, we hold virtually zero personal document records.',
        'However, if you have questions regarding third-party advertising cookies served via Google AdSense, local browser storage management, or statutory rights under GDPR or CCPA/CPRA, please contact smartpdfstudio2026@gmail.com.',
      ],
      bullets: [
        'Include "Privacy Rights Request" in your email subject line along with your country or state of residence.',
        'Note whether your inquiry concerns browser storage, newsletter opt-out, or third-party AdSense cookie personalization.',
        'Remember you can also clear local preferences instantly inside your own browser Settings > Site Data.',
        'Personalized AdSense ad preferences can be adjusted directly through Google Ads Settings at adssettings.google.com.',
      ],
    },
    {
      id: 'contact-legal-dmca',
      title: '7. Copyright, Trademark, and DMCA Notices',
      paragraphs: [
        'Smart PDF Studio respects the intellectual property rights of software authors, open-source maintainers, publishers, and brand owners worldwide.',
        'Because users process local files strictly inside their own devices, Smart PDF Studio does not host user-uploaded files on public servers. Nevertheless, if you believe any static website asset, text, icon, or reference on Smart PDF Studio infringes a valid copyright or trademark, please notify smartpdfstudio2026@gmail.com.',
      ],
      bullets: [
        'Identify the copyrighted work or trademark claimed to have been infringed with verifiable ownership details.',
        'Provide the exact URL or component description where the material appears on Smart PDF Studio.',
        'Include your full legal name, organization, return email address, and daytime phone number.',
        'Provide a good-faith statement that the disputed use is not authorized by the owner, its agent, or the law.',
        'Include a signed declaration (electronic signature acceptable) under penalty of perjury that the notice is accurate.',
      ],
    },
    {
      id: 'contact-security',
      title: '8. Responsible Security Vulnerability Reporting',
      paragraphs: [
        'Independent security researchers help keep client-side web applications safe for everyone. If you identify a cross-site scripting vector, unsafe HTML/SVG sanitization behavior in a converter, dependency vulnerability, or HTTP header concern, report it privately to smartpdfstudio2026@gmail.com.',
      ],
      bullets: [
        'Provide clear reproduction steps or a minimal proof-of-concept payload without testing against real third-party users.',
        'Avoid automated high-volume traffic scanning or denial-of-service probes against static hosting endpoints.',
        'Allow reasonable remediation time so our engineering team can validate, patch, and deploy a fix before public disclosure.',
      ],
    },
    {
      id: 'contact-accessibility',
      title: '9. Accessibility and Browser Compatibility Feedback',
      paragraphs: [
        'We continuously test Smart PDF Studio with keyboard navigation, dark/light contrast pairs, screen magnification, and responsive mobile layouts.',
        'If a button label, modal dialog, dropdown menu, or color contrast element creates a barrier when using a screen reader, voice control, or keyboard-only workflow, let us know via smartpdfstudio2026@gmail.com with "Accessibility" in the subject line.',
      ],
      bullets: [
        'Tell us which assistive technology (NVDA, JAWS, VoiceOver, TalkBack) and browser you were using.',
        'Specify the exact page route or tool workspace where focus order or labeling fell short.',
        'Suggest improvements to help us align ever closer with WCAG 2.1 Level AA standards.',
      ],
    },
    {
      id: 'contact-business',
      title: '10. Media, Educational, and Advertising Inquiries',
      paragraphs: [
        'Schools, universities, non-profits, technology reviewers, and prospective advertising partners wishing to feature Smart PDF Studio or verify publisher ownership for AdSense and Search Console integrations may write to smartpdfstudio2026@gmail.com.',
        'We welcome institutional citations, classroom resource directory listings, and constructive ad-quality feedback from publishers and readers.',
      ],
      bullets: [
        'Journalists and educators may reference or link to any public tool or guide page without requesting prior permission.',
        'We do not accept sponsored guest posts containing deceptive download links, malware bundles, or unrelated promotions.',
        'All external brand reviews must accurately represent our zero-upload client-side architecture.',
      ],
    },
    {
      id: 'contact-governance',
      title: '11. Service Ownership, Transparency, and Mailing Verification',
      paragraphs: [
        'Smart PDF Studio maintains clear public authorship, responsive customer communication, and auditable policy records across every page of our domain so Google Search Console reviewers, advertising quality evaluators, and enterprise IT security teams can confirm legitimacy quickly.',
        'If your organization requires vendor security confirmation explaining that no customer PDF data touches remote infrastructure, email smartpdfstudio2026@gmail.com with your organization domain and questionnaire reference.',
      ],
      bullets: [
        'Primary publisher brand: Smart PDF Studio | Public web platform for client-side document workflows.',
        'Official support, compliance, and privacy mailboxes are staffed directly without automated endless bots.',
        'All legal disclosures (/privacy-policy, /terms-and-conditions, /disclaimer, /cookie-policy) remain linked in our footer.',
      ],
    },
  ],
  faqs: [
    {
      question: 'Does the interactive Contact Form send my uploaded PDFs anywhere?',
      answer:
        'No. The Contact Form on this page only handles text fields (your name, email, category, and message) and has no document file upload field.',
    },
    {
      question: 'How fast will I get a reply after contacting support?',
      answer:
        'General support messages and bug reports typically receive an engineering response within 24 to 48 business hours. Security issues are reviewed within 24 hours.',
    },
    {
      question: 'Can your team recover a PDF I processed yesterday?',
      answer:
        'No. Because all processing happens strictly inside your browser memory without server storage, we never receive or retain copies of your files.',
    },
    {
      question: 'Why did my downloaded Word or Excel conversion look slightly different from the original PDF?',
      answer:
        'Complex scanned PDFs or multi-column tables use heuristic layout reconstruction in the browser. Send us the browser/tool details (without private data) and we will look into improving that parser.',
    },
    {
      question: 'Where should I report broken ads or misleading ad banners?',
      answer:
        'Please write to smartpdfstudio2026@gmail.com with "Ad Quality Report" in the subject, noting the ad topic or screenshot description so we can block undesirable ad categories in Google AdSense.',
    },
    {
      question: 'Can I request Smart PDF Studio in another language?',
      answer:
        'Yes! Use the Contact Form and choose "Feature Request" to tell us which language you would like added next alongside our current 10 languages.',
    },
    {
      question: 'Do I need a paid support contract before reporting a bug?',
      answer:
        'Never. Free users, students, and business teams all receive open access to our bug report and support desk.',
    },
    {
      question: 'Can educators share Smart PDF Studio links inside classroom portals?',
      answer:
        'Yes! Teachers and universities are encouraged to bookmark or link directly to our homepage and individual tool guides without licensing paperwork.',
    },
  ],
};

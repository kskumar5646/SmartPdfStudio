import { SitePageDocument } from '../types';

export const PRIVACY_POLICY_PAGE: SitePageDocument = {
  id: 'privacy-policy',
  slug: '/privacy-policy',
  navLabel: 'Privacy Policy',
  badge: 'GDPR, CCPA & Google AdSense Compliant',
  title: 'Privacy Policy',
  subtitle:
    'Transparent disclosure of Smart PDF Studio’s zero-upload local browser architecture, minimal client storage, Google AdSense advertising cookies, and your global privacy rights.',
  metaTitle: 'Privacy Policy – Smart PDF Studio',
  metaDescription:
    'Read the Smart PDF Studio Privacy Policy: local zero-upload PDF processing, browser storage disclosures, Google AdSense cookie notices, and GDPR/CCPA rights.',
  edition: 'November 2026',
  highlights: [
    'Zero File Uploads to External Servers',
    'Google AdSense & Third-Party Ad Cookie Disclosures',
    'Full GDPR (EEA/UK) & CCPA/CPRA Rights Coverage',
    'Direct Opt-Out Links & Zero Account Profiling',
  ],
  sections: [
    {
      id: 'privacy-scope',
      title: '1. Introduction and Scope of This Privacy Policy',
      paragraphs: [
        'Welcome to Smart PDF Studio. Your privacy and document confidentiality are foundational to how our web application is architected. This Privacy Policy explains what information Smart PDF Studio accesses, what data never leaves your personal device, how third-party advertising partners such as Google AdSense operate, and what rights you hold under international data protection frameworks.',
        'By accessing or using Smart PDF Studio, you acknowledge the practices described in this Privacy Policy. Because our 74+ PDF, image, and document utilities operate client-side inside your web browser, we collect substantially less user information than traditional cloud document converters.',
      ],
      bullets: [
        'Applies to all routes and interactive tool workspaces on Smart PDF Studio.',
        'Covers both desktop and mobile web browsers accessing our tools.',
        'Applies equally to visitors browsing tool pages or contacting support voluntarily.',
        'Reviewed periodically to remain aligned with evolving privacy laws and Google Publisher Policies.',
      ],
    },
    {
      id: 'privacy-zero-upload',
      title: '2. Zero-Upload File Processing Guarantee',
      paragraphs: [
        'Unlike conventional online PDF websites, Smart PDF Studio does not upload, transmit, mirror, or archive the files you open inside any tool workspace. Every merge, split, compression, OCR scan, signature, encryption, watermark, format conversion, and document generation task runs locally in your device RAM.',
        'We have no backend file-processing database, no temporary cloud storage bucket holding user PDFs, and no mechanism for Smart PDF Studio staff to inspect or retrieve documents you process.',
      ],
      callout: {
        title: 'Strict Local-Only Document Lifecycle',
        tone: 'emerald',
        lines: [
          'Input PDFs, DOCX spreadsheets, images, and passwords stay exclusively inside browser ArrayBuffers and HTML5 Canvas memory.',
          'Output downloads are generated directly in-memory via Blob URLs (blob:) and saved straight to your device Downloads folder.',
          'Closing the browser tab, switching tools, or refreshing the page immediately releases in-memory document references.',
          'Neither Smart PDF Studio nor third-party ad networks can read text, metadata, or images inside your local documents.',
        ],
      },
      bullets: [
        'Applies to confidential financial statements, legal agreements, tax returns, resumes, and passport photographs.',
        'Applies to password-protected PDF unlocking and locking through Protect PDF and Unlock PDF.',
        'Applies to optical character recognition (OCR) processed via client-side Tesseract WebAssembly models.',
        'Applies to client-side creators such as Invoice Maker, Certificate Maker, and Resume Builder.',
      ],
    },
    {
      id: 'privacy-info-collected',
      title: '3. Information Stored Locally vs. Information Voluntarily Shared',
      paragraphs: [
        'Smart PDF Studio does not require account registration, login credentials, or payment profiles. We categorize minimal technical and voluntary data clearly below so you know exactly how each item works.',
      ],
      table: {
        caption: 'Summary of Technical Storage and Voluntary Contact Data',
        headers: ['Data Category', 'Where Stored', 'Purpose & Retention', 'Shared With Third Parties?'],
        rows: [
          ['User Document Files', 'Device Volatile RAM Only', 'Active editing inside open tool workspace; cleared on exit/reset', 'Never uploaded or shared'],
          ['Interface Preferences', 'Browser localStorage', 'Remembers language (smart_pdf_lang) and theme (smart_pdf_theme)', 'No; device-local only'],
          ['Tool Shortcuts', 'Browser localStorage', 'Remembers Favorites & Recent Tools strip locally for convenience', 'No; device-local only'],
          ['Tab Continuity ID', 'Browser sessionStorage', 'Keeps current tool workspace active when switching browser tabs', 'No; deleted on tab close'],
          ['Voluntary Support Emails', 'Support Mailbox', 'Used solely to answer bug reports, DMCA, or feedback you send us', 'Only if required by law'],
        ],
      },
      bullets: [
        'We do not collect Social Security numbers, government ID numbers, banking card numbers, or biometric templates.',
        'Footer newsletter or Contact Form inquiries are strictly optional and used only to respond to your request.',
        'Standard web server access logs managed by our hosting edge may record brief IP addresses, HTTP status codes, and user-agent headers solely for DDoS mitigation and uptime security.',
      ],
    },
    {
      id: 'privacy-adsense',
      title: '4. Google AdSense, DoubleClick DART Cookies & Third-Party Advertising',
      paragraphs: [
        'To provide over 74 free PDF and image tools without subscription fees or file quotas, Smart PDF Studio participates in third-party advertising networks including Google AdSense.',
        'Third-party vendors, including Google, use cookies to serve ads based on a user’s prior visits to Smart PDF Studio or other websites across the Internet.',
        'Google’s use of advertising cookies enables it and its partners to serve personalized or contextual advertisements to visitors based on browsing history and aggregated interest signals.',
      ],
      callout: {
        title: 'Your Right to Opt Out of Personalized Advertising',
        tone: 'info',
        lines: [
          'Users may opt out of personalized advertising by visiting Google Ads Settings: https://adssettings.google.com',
          'Users may also opt out of third-party vendor cookie usage via the Digital Advertising Alliance: https://www.aboutads.info/choices/',
          'European Economic Area and UK visitors can manage vendor preferences via Your Online Choices: https://www.youronlinechoices.eu/',
          'Opting out does not break any Smart PDF Studio tool; you will simply receive non-personalized contextual advertisements instead.',
        ],
      },
      bullets: [
        'Smart PDF Studio does not control individual cookies dropped directly by Google AdSense or certified Google ad-tech partners.',
        'Advertising partners never obtain access to filenames, document content, or OCR output processed inside local tool workspaces.',
        'We do not allow third-party advertisers to execute unauthorized file-access scripts inside our tool engine.',
        'Review Google’s official partner privacy terms at: https://policies.google.com/technologies/partner-sites',
      ],
    },
    {
      id: 'privacy-analytics-logs',
      title: '5. Standard Server Logs and Aggregated Diagnostics',
      paragraphs: [
        'When any browser requests static HTML, JavaScript bundles, stylesheets, or font assets from our web hosting provider, standard HTTP server infrastructure temporarily processes routine technical connection signals.',
        'These operational logs exist strictly for reliability engineering, bot defense, and bandwidth integrity across global edge servers.',
      ],
      bullets: [
        'Internet Protocol (IP) address routed at the edge CDN for transport delivery and abuse rate-limiting.',
        'Browser family, viewport category, and operating system headers used to serve compatible assets.',
        'Referring URL path and timestamp of static page visits (such as /about or /privacy-policy).',
        'This infrastructure telemetry is never linked to files you edit inside client-side tools.',
      ],
    },
    {
      id: 'privacy-gdpr',
      title: '6. Legal Bases and User Rights Under GDPR (EEA & UK)',
      paragraphs: [
        'If you reside in the European Economic Area (EEA) or the United Kingdom (UK), the General Data Protection Regulation (GDPR) grants specific rights regarding any personal data processed through hosting logs, consent banners, or voluntary support emails.',
        'We process limited communication or consent data under clear legal bases: (a) Consent for optional advertising cookies where required, (b) Legitimate Interests in keeping our free static platform secure and abuse-free, and (c) Performance of Requested Communication when answering your support emails.',
      ],
      bullets: [
        'Right of Access: Request confirmation of whether we hold any voluntary correspondence associated with your email address.',
        'Right to Rectification: Ask us to correct inaccurate contact details in prior support correspondence.',
        'Right to Erasure ("Right to Be Forgotten"): Request deletion of support emails or mailing list entries.',
        'Right to Restrict or Object to Processing: Object to non-essential analytics or personalized advertising cookies.',
        'Right to Data Portability & Consent Withdrawal: Withdraw ad consent at any time via Google Ads Settings or browser cookie controls.',
        'Right to Lodge a Complaint: You retain the right to contact your local Data Protection Authority.',
      ],
    },
    {
      id: 'privacy-ccpa',
      title: '7. California Privacy Rights Under CCPA and CPRA',
      paragraphs: [
        'Under the California Consumer Privacy Act (CCPA) as amended by the California Privacy Rights Act (CPRA), California residents possess dedicated transparency and opt-out rights regarding personal information and cross-context behavioral advertising.',
        'Smart PDF Studio does not sell personal email lists, document files, or contact profiles for monetary compensation. However, automated third-party ad cookies used to serve personalized Google AdSense ads may fall under statutory definitions of "sharing" for cross-context advertising.',
      ],
      bullets: [
        'Right to Know: You may request categories of personal information collected or disclosed over the past 12 months.',
        'Right to Delete: Request removal of voluntary support emails sent directly to our team.',
        'Right to Opt-Out of Sharing/Targeted Advertising: Disable personalized ads via https://adssettings.google.com or https://www.aboutads.info/choices/.',
        'Right to Non-Discrimination: Exercising privacy choices will never degrade access to any of our 74+ PDF tools.',
        'We honor valid Global Privacy Control (GPC) browser signals where supported by advertising partners.',
      ],
    },
    {
      id: 'privacy-international-transfers',
      title: '8. International Data Transfers and Edge Delivery',
      paragraphs: [
        'Static website assets for Smart PDF Studio may be cached and served via globally distributed Content Delivery Networks (CDNs) so visitors in Asia, Europe, the Americas, and Africa experience low-latency page loads.',
        'Third-party advertising partners such as Google may process advertising cookies across international data centers under approved transfer mechanisms such as Standard Contractual Clauses (SCCs). Meanwhile, your actual PDFs and images remain physically inside your device browser memory.',
      ],
      bullets: [
        'Document files undergo zero cross-border transfer because they never upload to any remote server.',
        'Voluntary support correspondence is retained strictly inside protected support mailboxes and deleted upon user request.',
        'You can inspect Google’s international data transfer framework inside Google’s public Privacy Policy.',
      ],
    },
    {
      id: 'privacy-children',
      title: '9. Children’s Privacy (COPPA & Teen Protection)',
      paragraphs: [
        'Smart PDF Studio does not knowingly collect personally identifiable information from children under the age of 13 (or under age 16 in applicable EEA member states). Our utilities are general-purpose productivity tools suitable for academic and adult office tasks without account sign-up.',
        'If a parent or guardian believes a child has voluntarily submitted personal contact information via our Contact Form or email, please contact smartpdfstudio2026@gmail.com so we can purge that correspondence promptly.',
      ],
      bullets: [
        'No user profiles, public comment boards, or chat rooms exist on Smart PDF Studio.',
        'Young students using school devices never need to provide an email address or name to merge or convert homework PDFs.',
      ],
    },
    {
      id: 'privacy-security-retention',
      title: '10. Data Security, External Links, and Policy Updates',
      paragraphs: [
        'Smart PDF Studio is delivered exclusively over encrypted HTTPS/TLS connections to protect website code integrity during transit. Because user files remain in local browser memory, client-side confidentiality also benefits directly from your operating system lock screen and antivirus protection.',
        'Our pages may contain outbound reference links (for example, to Google Ads Settings or software standards bodies). We are not responsible for the privacy practices of external websites once you leave Smart PDF Studio.',
        'We may update this Privacy Policy periodically to reflect new tools, regulatory guidance, or advertising partner requirements. The month and year shown at the top indicate the current edition.',
      ],
      bullets: [
        'Verify privacy inquiries or deletion requests anytime at: smartpdfstudio2026@gmail.com',
        'General questions regarding site privacy architecture: smartpdfstudio2026@gmail.com',
        'Material policy updates take effect immediately upon publication on /privacy-policy.',
      ],
    },
  ],
  faqs: [
    {
      question: 'Can Smart PDF Studio read passwords I type into Protect PDF or Unlock PDF?',
      answer:
        'No. Password inputs remain exclusively inside browser JavaScript memory for local PDF processing and are never logged, transmitted, or stored.',
    },
    {
      question: 'Does clearing my browser site data delete anything important?',
      answer:
        'Clearing site data only resets your theme choice, interface language, and Favorites/Recent Tools shortcuts. It cannot delete files saved to your Downloads folder.',
    },
    {
      question: 'Will opting out of personalized Google AdSense cookies lock any tools?',
      answer:
        'No. All 74+ PDF, image, and creator tools remain completely free and unlocked even if you turn off personalized ads or block third-party cookies.',
    },
    {
      question: 'How do I exercise GDPR or CCPA deletion rights?',
      answer:
        'Send an email to smartpdfstudio2026@gmail.com from the email address you previously used to contact us, and we will verify and delete any support threads promptly.',
    },
    {
      question: 'Why are fonts requested from Google Fonts in index.html?',
      answer:
        'Google Fonts stylesheets deliver crisp typography (Inter, Plus Jakarta Sans, JetBrains Mono) over Google’s CDN without reading your files or workspace inputs.',
    },
    {
      question: 'Does Smart PDF Studio sell email addresses submitted through the footer update form?',
      answer:
        'No. Smart PDF Studio never sells, rents, or brokers visitor email addresses to data aggregators or external marketing lists.',
    },
  ],
};

export const TERMS_CONDITIONS_PAGE: SitePageDocument = {
  id: 'terms-and-conditions',
  slug: '/terms-and-conditions',
  navLabel: 'Terms & Conditions',
  badge: 'User Agreement & Service Rules',
  title: 'Terms and Conditions',
  subtitle:
    'Legal agreement governing access to Smart PDF Studio, acceptable use standards, intellectual property rights, third-party advertising disclosures, and liability limitations.',
  metaTitle: 'Terms and Conditions – Smart PDF Studio',
  metaDescription:
    'Review the Terms and Conditions of Smart PDF Studio covering permitted tool usage, prohibited activities, intellectual property, warranties, and liability limits.',
  edition: 'November 2026',
  highlights: [
    'Free Personal, Academic & Commercial Utility License',
    '100% Ownership Retained Over Your Own Files',
    'Clear Acceptable Use & Anti-Abuse Standards',
    'Standard "AS IS" Software Warranty & Liability Cap',
  ],
  sections: [
    {
      id: 'terms-acceptance',
      title: '1. Acceptance of These Terms',
      paragraphs: [
        'These Terms and Conditions ("Terms") form a binding legal agreement between you ("User", "you") and Smart PDF Studio ("we", "us", "our") governing your access to and use of the Smart PDF Studio website, interactive PDF and image utilities, documentation pages, and related services (collectively, the "Service").',
        'By loading any page or executing any tool on Smart PDF Studio, you confirm that you have read, understood, and agreed to comply with these Terms as well as our Privacy Policy, Disclaimer, and Cookie Policy. If you do not agree with any provision, please discontinue using the Service immediately.',
      ],
      bullets: [
        'Applies to individual visitors, students, freelancers, corporate teams, and automated crawlers.',
        'You represent that you are legally capable of entering into binding online terms in your jurisdiction.',
        'If using Smart PDF Studio on behalf of an employer or organization, you represent authority to bind that entity.',
      ],
    },
    {
      id: 'terms-service-description',
      title: '2. Description of the Service and Client-Side Execution',
      paragraphs: [
        'Smart PDF Studio provides a suite of 74+ browser-based utilities for PDF organization, document conversion, visual annotation, OCR text extraction, password protection, image optimization, and structured document creation.',
        'Because tools run inside your local browser environment, performance, file-size capacity, and rendering fidelity depend partly on your browser engine, device memory (RAM), CPU speed, and operating system fonts.',
      ],
      bullets: [
        'We reserve the right to add, refine, reorganize, temporarily suspend, or retire specific utilities at any time.',
        'Features are provided free of mandatory user accounts without guaranteed uptime SLAs.',
        'Output files generated in your browser should always be reviewed before official submission or archiving.',
        'No remote server queues are offered; large batch jobs run strictly within your browser memory limits.',
      ],
    },
    {
      id: 'terms-license-scope',
      title: '3. Limited License and Authorized Usage',
      paragraphs: [
        'Subject to your ongoing compliance with these Terms, Smart PDF Studio grants you a non-exclusive, non-transferable, revocable, royalty-free right to access and run the interactive web utilities directly in a standard web browser for lawful personal, educational, non-profit, or commercial productivity tasks.',
        'This license strictly governs access to our hosted web application and does not transfer title to source stylesheets, brand icons, proprietary layout code, or underlying third-party libraries beyond their respective open-source permissions.',
      ],
      bullets: [
        'Teachers and students may access Smart PDF Studio freely inside school computer labs and university portals.',
        'Businesses and freelancers may create invoices, compress deliverables, and organize contracts without per-seat fees.',
        'No right is granted to resell access to Smart PDF Studio tools behind a paid proxy or subscription paywall.',
      ],
    },
    {
      id: 'terms-acceptable-use',
      title: '4. Permitted Use and Strictly Prohibited Conduct',
      paragraphs: [
        'You may use Smart PDF Studio for lawful personal, academic, creative, non-profit, or internal business productivity workflows. You agree not to misuse the Service, interfere with infrastructure delivery, or leverage any utility for unlawful activities.',
      ],
      callout: {
        title: 'Strict Prohibition Against Fraud & Document Tampering',
        tone: 'amber',
        lines: [
          'You may never use Edit PDF, Sign PDF, Certificate Maker, Invoice Maker, or Redact PDF to forge official government records, bank statements, academic transcripts, or financial instruments.',
          'Unlock PDF is intended strictly for files you legally own or are expressly authorized to decrypt.',
          'Any fraudulent, deceptive, or illegal document manipulation remains solely the legal responsibility of the user.',
        ],
      },
      bullets: [
        'Do not distribute malware, malicious JavaScript payloads, or weaponized PDF streams through shared copies or bug reports.',
        'Do not run abusive automated scrapers, credential stuffers, or denial-of-service floods against our static hosting servers.',
        'Do not clone, mirror, rebrand, or iframe Smart PDF Studio commercially while stripping attribution or injecting deceptive ad wrappers.',
        'Do not bypass, block via deceptive overlays, or click-fraud Google AdSense placements.',
        'Do not use OCR or conversion tools to infringe third-party copyrighted books, paid exams, or confidential licensed works.',
      ],
    },
    {
      id: 'terms-ownership',
      title: '5. User Content Ownership and Intellectual Property',
      paragraphs: [
        'Smart PDF Studio claims zero ownership, license, or editorial rights over any document, image, invoice, resume, signature, or text file you process inside our browser workspaces. Since files never leave your device, we never possess copies of your work.',
        'Conversely, the Smart PDF Studio website design, custom visual layouts, brand marks, compiled TypeScript application logic, icon sets, and original documentation pages belong to Smart PDF Studio and its respective open-source library licensors.',
      ],
      table: {
        caption: 'Rights Allocation Between Users and Smart PDF Studio',
        headers: ['Asset Category', 'Owner', 'Permitted Handling'],
        rows: [
          ['Input PDFs, Images, DOCX & CSVs', 'You / Original Rights Holder', '100% private in browser RAM; zero claims by us'],
          ['Generated Invoices, Resumes & Outputs', 'You', 'Unrestricted personal or commercial export without watermarks'],
          ['Smart PDF Studio UI, Copy & Branding', 'Smart PDF Studio', 'Protected by copyright & trademark rules; no unauthorized cloning'],
          ['Bundled Open-Source Engines', 'Respective Maintainers (MIT/Apache)', 'Governed by their public open-source software licenses'],
        ],
      },
      bullets: [
        'Feedback or feature suggestions voluntarily emailed to us may be used to improve the platform without financial obligation.',
        'All trademarks mentioned for file format compatibility (PDF, Word, Excel, PowerPoint, Chrome, Safari) belong to their respective owners.',
      ],
    },
    {
      id: 'terms-ads-links',
      title: '6. Advertising Placements and Third-Party Links',
      paragraphs: [
        'Smart PDF Studio relies on third-party advertising programs such as Google AdSense to remain free for everyone. Advertisements displayed on the website are selected and delivered automatically by third-party networks and do not imply endorsement by Smart PDF Studio.',
        'Pages may include links to external resources such as Google Privacy portals, opt-out registries, or standards references. We do not control external sites and assume no liability for their availability, security, or accuracy.',
      ],
      bullets: [
        'Any transaction or correspondence between you and an external advertiser occurs strictly between you and that advertiser.',
        'Report inappropriate or misleading ads promptly via smartpdfstudio2026@gmail.com.',
        'Google AdSense ad visibility must never be manipulated through incentivized clicks or automated scripts.',
      ],
    },
    {
      id: 'terms-warranties',
      title: '7. Disclaimer of Warranties ("AS IS" and "AS AVAILABLE")',
      paragraphs: [
        'To the fullest extent permitted by applicable law, Smart PDF Studio and all 74+ browser utilities are provided strictly on an "AS IS", "AS AVAILABLE", and "WITH ALL FAULTS" basis without warranties of any kind, whether express, implied, statutory, or arising from trade usage.',
        'We do not warrant that conversions will be 100% pixel-identical across every obscure font encoding, that client-side OCR will recognize every handwritten character, or that the website will operate uninterrupted on outdated browsers.',
      ],
      bullets: [
        'Expressly disclaims implied warranties of merchantability, fitness for a particular purpose, title, and non-infringement.',
        'You remain solely responsible for maintaining backups of original files before editing, splitting, compressing, or encrypting.',
        'Verify critical legal, accounting, engineering, or submission PDFs visually before deleting original source copies.',
      ],
    },
    {
      id: 'terms-liability',
      title: '8. Limitation of Liability',
      paragraphs: [
        'To the maximum extent allowed under applicable law, in no event shall Smart PDF Studio, its developers, contributors, hosting providers, or affiliates be liable for any indirect, incidental, special, consequential, exemplary, or punitive damages—including loss of profits, lost business revenue, missed filing deadlines, corrupted source documents, or reputational harm—arising from or connected with your use of the Service.',
        'Because Smart PDF Studio is offered free of charge, our total cumulative liability for any claim arising out of or relating to these Terms or the Service shall not exceed USD $50.00 (fifty US dollars) or the minimum non-waivable statutory amount required by law.',
      ],
      bullets: [
        'Applies regardless of whether a claim is framed in contract, tort, negligence, strict liability, or warranty.',
        'Some jurisdictions restrict exclusion of certain consumer warranties or liability limits; in those locations, limits apply to the broadest permitted extent.',
      ],
    },
    {
      id: 'terms-indemnification',
      title: '9. Indemnification and Termination of Access',
      paragraphs: [
        'You agree to defend, indemnify, and hold harmless Smart PDF Studio and its operators from any third-party claims, damages, liabilities, regulatory fines, or reasonable legal fees arising out of: (a) documents or content you process, sign, publish, or distribute; (b) your violation of these Terms; or (c) your infringement of any copyright, trademark, confidentiality obligation, or privacy right.',
        'We reserve the right to restrict or block abusive IP addresses, automated scrapers, or bad-faith actors violating infrastructure limits without prior notice.',
      ],
      bullets: [
        'Includes unauthorized decryption, fraudulent certificate/invoice generation, or copyright infringement committed by a user.',
        'We reserve the right to assume exclusive control of any defense subject to indemnification by you.',
        'Provisions governing ownership, warranties, liability caps, indemnification, and governing law survive termination.',
      ],
    },
    {
      id: 'terms-changes-law',
      title: '10. Modifications, Severability, Governing Law, and Contact',
      paragraphs: [
        'We may revise these Terms periodically as tools evolve or legal standards change. Continued use of Smart PDF Studio after updated Terms are posted constitutes acceptance of the revised Terms.',
        'If any section of these Terms is judged invalid or unenforceable by a court of competent jurisdiction, that clause will be enforced to the maximum permissible extent while all remaining provisions remain fully effective.',
        'These Terms are governed by general principles of applicable commercial and cyber law without giving effect to conflicting choice-of-law provisions. Direct all formal legal correspondence or DMCA notices to smartpdfstudio2026@gmail.com.',
      ],
      bullets: [
        'No waiver of any breach constitutes a continuing waiver of future breaches.',
        'Section headings exist strictly for readability and carry no separate contractual expansion.',
        'Official Legal, DMCA & Support Desk: smartpdfstudio2026@gmail.com',
      ],
    },
    {
      id: 'terms-force-majeure',
      title: '11. Force Majeure, Assignment, and Open-Source Notices',
      paragraphs: [
        'Neither Smart PDF Studio nor its hosting partners shall be held liable for any interruption, latency, or failure resulting from causes beyond reasonable engineering control—including underwater fiber disruptions, upstream cloud CDN outages, browser vendor deprecations, natural disasters, power failures, or regulatory actions.',
        'You may not assign or transfer any obligation under these Terms without written consent, whereas Smart PDF Studio may assign its rights freely in connection with infrastructure restructuring or domain stewardship changes.',
      ],
      bullets: [
        'Client-side PDF, OCR, QR, barcode, and office libraries incorporate open-source packages licensed under permissive MIT and Apache 2.0 terms.',
        'No right is granted to misrepresent open-source attribution notices or claim proprietary authorship over community packages.',
        'These Terms alongside our Privacy Policy, Disclaimer, and Cookie Policy constitute the entire understanding governing your visit.',
      ],
    },
  ],
  faqs: [
    {
      question: 'May I use Smart PDF Studio free of charge for office or client work?',
      answer:
        'Yes. Freelancers, businesses, teachers, and students may freely use all browser tools for personal, academic, and legitimate commercial workflows.',
    },
    {
      question: 'Do output documents carry hidden Smart PDF Studio usage restrictions?',
      answer:
        'No. Once your browser generates a merged PDF, compressed image, invoice, or QR code, you own the output file completely without royalties or watermarks.',
    },
    {
      question: 'Why should I always keep a backup of my original PDF before running tools?',
      answer:
        'Although client-side tools generate new download files rather than overwriting disk files automatically, keeping source backups prevents accidental replacement if you save over an existing filename.',
    },
    {
      question: 'Does Smart PDF Studio tolerate automated scraping of tools?',
      answer:
        'Search engine indexing crawlers (such as Googlebot) are welcomed under robots.txt, while abusive bandwidth scraping or automated DoS traffic is prohibited.',
    },
    {
      question: 'Where do I send formal legal notices or copyright inquiries?',
      answer:
        'Write directly to smartpdfstudio2026@gmail.com with detailed identification and verifiable contact information.',
    },
    {
      question: 'What happens if I violate the prohibited fraud or tampering rules?',
      answer:
        'Smart PDF Studio cooperates with lawful subpoenas and blocks abusive automated hosts while holding users solely accountable for unlawful document manipulation.',
    },
  ],
};

export const DISCLAIMER_PAGE: SitePageDocument = {
  id: 'disclaimer',
  slug: '/disclaimer',
  navLabel: 'Disclaimer',
  badge: 'Utility Accuracy, Professional Advice & Compliance Notice',
  title: 'Website & Tool Disclaimer',
  subtitle:
    'Important legal, technical, security, and advertising disclaimers clarifying the scope and limitations of Smart PDF Studio’s client-side document utilities.',
  metaTitle: 'Disclaimer – Smart PDF Studio',
  metaDescription:
    'Read the Smart PDF Studio Disclaimer covering no legal/financial/tax advice, OCR & conversion accuracy limits, portal acceptance, and AdSense disclosures.',
  edition: 'November 2026',
  highlights: [
    'General Productivity Utility Only — Not Professional Advice',
    'Client-Side Conversion & OCR Accuracy Considerations',
    'User Responsibility for Official Portal Compliance',
    'Clear Separation Between Tools and AdSense Ads',
  ],
  sections: [
    {
      id: 'disclaimer-general',
      title: '1. General Information and Productivity Tool Disclaimer',
      paragraphs: [
        'All browser tools, creator templates, educational guides, calculators, and technical documentation published on Smart PDF Studio are provided strictly for general productivity, educational, and informational convenience.',
        'While we take considerable care to engineer reliable client-side PDF, image, and conversion workflows, Smart PDF Studio makes no representation or guarantee that every automated processing result is error-free, complete, legally binding in every jurisdiction, or suited to mission-critical compliance environments.',
        'Every visitor assumes full discretion when relying upon processed output files for academic submissions, billing records, or regulatory correspondence.',
      ],
      bullets: [
        'Always review every page of an output PDF, Word, Excel, or image file before emailing, printing, or uploading externally.',
        'Do not delete irreplaceable source archives until you have verified downloaded output files open cleanly.',
        'Tool behavior may vary slightly across browser versions, mobile RAM constraints, and non-standard PDF producers.',
      ],
    },
    {
      id: 'disclaimer-professional-advice',
      title: '2. No Legal, Financial, Tax, Accounting, or Medical Advice',
      paragraphs: [
        'Smart PDF Studio is a software utility provider—not a law firm, certified public accountancy practice, tax consultancy, HR agency, or healthcare institution. Nothing generated by our tools or written on our website constitutes formal legal, tax, financial, regulatory, or medical advice.',
        'Structured outputs such as invoices, resumes, and appreciation certificates offer generic visual formatting only and must be reviewed against local statutory standards before distribution.',
      ],
      table: {
        caption: 'Scope Clarification for Document Creator & Security Tools',
        headers: ['Tool Area', 'What It Provides', 'Professional Verification Required'],
        rows: [
          ['Invoice Maker', 'Formatted PDF invoice layout with basic line-item totals', 'Verify GST/VAT/Sales tax rates and statutory billing rules with an accountant'],
          ['Resume Builder', 'Clean structured CV PDF layout and visual typography', 'Tailor career accuracy and truthfulness to your actual qualifications'],
          ['Certificate Maker', 'Visual event or course appreciation certificate template', 'Does not imply accreditation, licensing, or government recognition'],
          ['Sign PDF', 'Visual handwritten/drawn/typed graphical signature overlay', 'Confirm electronic signature statute rules (eIDAS, ESIGN, IT Act) for high-stakes deeds'],
          ['Protect / Redact PDF', 'Client-side password locking and visual block redaction', 'Audit confidential legal disclosures independently before courtroom filing'],
        ],
      },
      bullets: [
        'Consult a licensed attorney, tax advisor, or compliance officer before relying on generated templates for regulated filings.',
        'Electronic signature overlays placed inside Sign PDF do not include third-party Certificate Authority (CA) timestamp tokens or government Aadhaar/DSC smart-card signing.',
      ],
    },
    {
      id: 'disclaimer-technical-accuracy',
      title: '3. Client-Side Conversion, Compression, and OCR Accuracy',
      paragraphs: [
        'PDF documents originate from thousands of disparate authoring engines—ranging from vector desktop publishing tools to low-resolution flatbed scanners. Converting complex multi-column layouts or scanned photos entirely inside browser memory involves best-effort heuristics.',
        'Variations in embedded non-standard fonts, rotated vector glyphs, transparent layers, or scanned camera angles can subtly influence output positioning or recognized characters.',
      ],
      callout: {
        title: 'Understanding Browser Processing Trade-Offs',
        tone: 'info',
        lines: [
          'PDF-to-Word, PDF-to-Excel, and PDF-to-PPT conversions reconstruct logical paragraphs, tables, and slides heuristically; intricate magazine layouts or embedded custom fonts may shift slightly.',
          'Client-side OCR (PDF OCR & Image OCR) relies on image clarity, lighting contrast, and font legibility; faded scans or cursive handwriting can produce character recognition errors.',
          'Aggressive PDF compression or Image compression trades fine visual texture for smaller megabyte size; always use our Before/After Comparison preview.',
          'PDF/A archival formatting prepares clean structural compliance locally, though official long-term validation depends on target institutional validators such as veraPDF.',
        ],
      },
      bullets: [
        'Verify numeric values, decimal points, dates, and tax tables carefully after running OCR or PDF-to-Excel extraction.',
        'Re-check rotated or cropped engineering blueprints to verify scale marks remain unaltered.',
        'Inspect grayscale or compressed medical/scientific imagery to confirm diagnostic clarity is not unintentionally degraded.',
      ],
    },
    {
      id: 'disclaimer-browser-performance',
      title: '4. Device Memory, Hardware Limits, and File Corruption Caveats',
      paragraphs: [
        'Because Smart PDF Studio protects privacy by executing code solely inside your browser tab instead of remote server clusters, maximum workload speed depends directly on your hardware memory and operating system.',
        'Opening hundreds of ultra-high-resolution uncompressed images or malformed legacy PDFs simultaneously on an entry-level mobile phone can cause your browser tab to pause or run out of heap memory.',
      ],
      bullets: [
        'Close unused memory-heavy browser tabs before running batch conversions on large documents.',
        'Split multi-hundred-page PDFs into smaller chapters when performing full-page OCR or high-DPI image rendering.',
        'Damaged PDF cross-reference tables created by third-party scanners may require running Repair PDF before editing.',
      ],
    },
    {
      id: 'disclaimer-portals',
      title: '5. No Guarantee of Government, University, or Third-Party Portal Acceptance',
      paragraphs: [
        'Many visitors use Smart PDF Studio tools such as Compress PDF, Photo ID Maker, Merge PDF, or PDF Size Reducer before submitting applications to passport offices, visa portals, tax agencies, court e-filing systems, or university admission portals.',
        'Because external portals update pixel dimensions, DPI limits, maximum kilobyte thresholds, color profiles, and encryption policies independently without notice, Smart PDF Studio cannot guarantee acceptance by any third-party portal.',
      ],
      bullets: [
        'Always cross-check exact KB limits, pixel dimensions (width x height), and color space rules listed on the target portal.',
        'Allow extra time before filing deadlines so you can adjust DPI or compression presets if needed.',
        'Many government portals prohibit password-protected PDFs; ensure files remain unlocked unless specifically requested.',
      ],
    },
    {
      id: 'disclaimer-security-limitations',
      title: '6. Security, Password Recovery, and Redaction Caveats',
      paragraphs: [
        'Our client-side security tools are designed to protect everyday privacy responsibly. However, no software utility eliminates broader endpoint risks on the computer or phone you use.',
      ],
      bullets: [
        'Smart PDF Studio does not store passwords you assign in Protect PDF; if you lose your password, we cannot recover your file.',
        'Standard browser PDF encryption strength is subject to password complexity—avoid short dictionary words for sensitive records.',
        'Always inspect downloaded redacted PDFs visually and confirm sensitive text cannot be selected or copied before sharing.',
        'Public library computers, shared internet cafes, or malware-infected devices may retain files inside your OS Downloads folder after you exit the browser—clear local downloads on shared hardware.',
      ],
    },
    {
      id: 'disclaimer-copyright-user',
      title: '7. User Responsibility for Copyright and Authorization',
      paragraphs: [
        'You alone bear full legal responsibility for ensuring that you hold valid ownership, license, or written authorization to edit, merge, split, decrypt, OCR, watermark, or convert any document processed through Smart PDF Studio.',
        'Providing tools such as Unlock PDF or Watermark PDF does not authorize bypassing digital rights management (DRM) or stripping third-party copyright notices unlawfully.',
      ],
      bullets: [
        'Use Unlock PDF strictly on files for which you already know and enter the authorized password.',
        'Do not process confidential trade secrets on devices prohibited by your employer IT policy without approval.',
        'Respect publisher copyright terms when converting, extracting images from, or redistributing protected e-books.',
      ],
    },
    {
      id: 'disclaimer-advertising',
      title: '8. Third-Party Advertising and External Links Disclaimer',
      paragraphs: [
        'Smart PDF Studio displays contextual advertisements served through Google AdSense to keep our platform free. The appearance of any banner, product, software download ad, or service advertisement on Smart PDF Studio does not constitute a recommendation, endorsement, audit, or warranty by our team.',
        'External links to opt-out pages, educational references, or partner standards belong solely to their respective publishers and may change independently.',
      ],
      bullets: [
        'Exercise standard caution before purchasing products or entering personal credentials on any external advertised site.',
        'AdSense ads are automatically rendered by Google’s ad delivery network and dynamically match regional policies.',
        'Never mistake a third-party advertisement banner for a Smart PDF Studio software installer.',
      ],
    },
    {
      id: 'disclaimer-changes-contact',
      title: '9. Errors, Omissions, Updates, and Contact',
      paragraphs: [
        'Although we strive for accuracy across all help descriptions and legal pages, occasional typographical errors or outdated references may appear. We reserve the right to modify tools, copy, and this Disclaimer at any time without prior announcement.',
        'If you notice inaccurate tool guidance or wish to clarify a technical limitation before an important filing, write to smartpdfstudio2026@gmail.com.',
      ],
      bullets: [
        'Technical questions & accuracy feedback: smartpdfstudio2026@gmail.com',
        'Legal & compliance correspondence: smartpdfstudio2026@gmail.com',
      ],
    },
    {
      id: 'disclaimer-third-party-trademarks',
      title: '10. Trademarks, Fair Reference, and Open Standards Notice',
      paragraphs: [
        'References throughout Smart PDF Studio to Adobe PDF, Microsoft Word, Excel, PowerPoint, Google Chrome, Mozilla Firefox, Apple Safari, and similar software ecosystems exist exclusively for descriptive file-compatibility guidance.',
        'Smart PDF Studio is an independent browser utility platform and is not affiliated with, sponsored by, endorsed by, or officially certified by Adobe Inc., Microsoft Corporation, Google LLC, or Apple Inc.',
      ],
      bullets: [
        'All third-party product names, logos, and document format extensions remain the property of their respective trademark owners.',
        'Compatibility descriptors (such as "PDF to Word" or "Excel to PDF") describe local file-structure transformation rather than official vendor plugins.',
        'PDF/A archival hints follow published ISO 19005 concepts as best-effort client formatting without institutional lab certification.',
      ],
    },
    {
      id: 'disclaimer-jurisdictional',
      title: '11. Regional Regulatory Caveat and Safe Archiving Guidance',
      paragraphs: [
        'Statutory record-keeping rules for invoices, tax filings, medical consent forms, and academic transcripts differ significantly across India (IT Act 2000 & GST rules), the European Union (eIDAS & GDPR), the United States (ESIGN & IRS recordkeeping), and Asia-Pacific jurisdictions.',
        'Whenever retaining converted PDF/A archives or compressed scans for long-term statutory audits, store an untouched checksum copy of the original document alongside your compressed distribution copy.',
      ],
      bullets: [
        'Verify whether local authorities accept grayscale scans or mandate full 300-DPI color reproductions.',
        'Check that multi-page merged PDFs preserve chronological order and full signature blocks prior to dispatch.',
      ],
    },
  ],
  faqs: [
    {
      question: 'Is a signature created in Sign PDF legally valid everywhere?',
      answer:
        'Simple electronic signature drawings are accepted for many routine commercial forms, but property deeds, notarized affidavits, and statutory government filings often require government-issued PKI digital certificates.',
    },
    {
      question: 'What if I forget the password I added using Protect PDF?',
      answer:
        'We cannot reset or bypass forgotten passwords because your password and file are never sent to our servers.',
    },
    {
      question: 'Does Smart PDF Studio guarantee 100% accuracy in PDF OCR?',
      answer:
        'OCR accuracy depends heavily on scan DPI, skew angle, lighting contrast, and typeface clarity. Always proofread extracted numbers and names manually.',
    },
    {
      question: 'Are Google AdSense banners reviewed or endorsed by Smart PDF Studio?',
      answer:
        'No. Ads are served programmatically by Google AdSense. If you encounter a misleading ad, contact smartpdfstudio2026@gmail.com so we can filter that advertiser category.',
    },
    {
      question: 'Should I use Photo ID Maker without checking my government portal specifications?',
      answer:
        'No. Always check the official passport or exam portal’s exact pixel dimensions, background color, and KB limit alongside our preset templates.',
    },
    {
      question: 'Why did my Word or Excel table shift columns after PDF conversion?',
      answer:
        'PDF pages store visual coordinates rather than semantic spreadsheet cells; browser reconstruction estimates column boundaries heuristically so manual review is always recommended.',
    },
  ],
};

export const COOKIE_POLICY_PAGE: SitePageDocument = {
  id: 'cookie-policy',
  slug: '/cookie-policy',
  navLabel: 'Cookie Policy',
  badge: 'Browser Storage & AdSense Cookie Transparency',
  title: 'Cookie Policy',
  subtitle:
    'Detailed explanation of cookies, localStorage, and sessionStorage used by Smart PDF Studio and advertising partners like Google AdSense—plus step-by-step browser controls.',
  metaTitle: 'Cookie Policy – Smart PDF Studio',
  metaDescription:
    'Understand how Smart PDF Studio uses essential browser localStorage/sessionStorage and Google AdSense cookies, and learn how to manage or opt out in your browser.',
  edition: 'November 2026',
  highlights: [
    'Clear Distinction: Local Storage vs. Ad Cookies',
    'Zero Cross-Site Document Tracking',
    'Complete Google AdSense & DART Cookie Table',
    'Browser-by-Browser Disable & Opt-Out Guide',
  ],
  sections: [
    {
      id: 'cookie-what-are',
      title: '1. What Are Cookies, localStorage, and sessionStorage?',
      paragraphs: [
        'Modern web applications use small browser storage mechanisms to remember user preferences, preserve active workspace continuity, and support third-party advertising partners. This Cookie Policy explains how Smart PDF Studio uses both local web storage and HTTP cookies.',
        'Cookies are tiny text files placed by websites or partner networks in your browser directory and exchanged during HTTP requests. By contrast, HTML5 localStorage and sessionStorage stay strictly inside your browser without being attached automatically to background network requests.',
        'Understanding the boundary between device-local UI preferences and third-party advertising cookies helps you customize privacy controls without unnecessarily breaking everyday tool convenience.',
      ],
      bullets: [
        'First-Party Storage: Controlled directly by Smart PDF Studio to remember language, theme, favorites, and open tab state.',
        'Third-Party Cookies: Set by external service providers—primarily Google AdSense—when advertising units render.',
        'Session Data: Automatically wiped when your browser tab closes (used for tab-switch tool continuity).',
        'Persistent Data: Remains until you clear browsing site data or until the cookie reaches its configured expiry date.',
      ],
    },
    {
      id: 'cookie-how-we-use',
      title: '2. Strictly Functional Browser Storage Used by Smart PDF Studio',
      paragraphs: [
        'Smart PDF Studio does not set intrusive first-party tracking cookies or login session tokens. Instead, our core application uses a minimal set of strictly functional localStorage and sessionStorage keys purely to make your workflow smoother.',
        'Removing or blocking these keys never uploads files or locks features; it simply reverts your display preferences to factory defaults on future visits.',
      ],
      table: {
        caption: 'First-Party Browser Storage Keys Managed by Smart PDF Studio',
        headers: ['Storage Key', 'Storage Type', 'Purpose', 'Duration'],
        rows: [
          ['smart_pdf_lang', 'localStorage', 'Remembers your selected interface language (10 languages)', 'Until cleared'],
          ['smart_pdf_theme', 'localStorage', 'Remembers Light or Dark Slate theme selection', 'Until cleared'],
          ['smart_pdf_favorites', 'localStorage', 'Stores IDs of tools you starred in Favorites quick access', 'Until cleared'],
          ['smart_pdf_recents', 'localStorage', 'Stores up to 6 recently opened tool IDs locally', 'Until cleared'],
          ['smart_pdf_tab_tool_id', 'sessionStorage', 'Preserves active tool workspace when switching Chrome tabs', 'Current tab session'],
          ['smart_pdf_tab_hidden', 'sessionStorage', 'Detects background tab suspension vs. manual reload', 'Current tab session'],
        ],
      },
      bullets: [
        'None of these keys ever store filenames, document contents, signatures, OCR text, or passwords.',
        'You can inspect or clear these keys anytime under Browser Developer Tools > Application > Storage.',
      ],
    },
    {
      id: 'cookie-adsense',
      title: '3. Third-Party Advertising Cookies (Google AdSense)',
      paragraphs: [
        'Smart PDF Studio partners with Google AdSense to help keep our 74+ utilities free for everyone. When Google AdSense displays advertisements, Google and its certified third-party ad vendors may place or read cookies on your browser.',
        'Google uses advertising cookies (historically associated with DoubleClick / DART technology) to limit repetitive ad impressions, detect invalid click fraud, measure broad campaign performance, and display ads relevant to your general web interests.',
      ],
      table: {
        caption: 'Common Third-Party Advertising & Consent Cookies (Google AdSense)',
        headers: ['Cookie / Identifier', 'Provider', 'Category', 'Typical Function'],
        rows: [
          ['IDE / DSID', 'Google DoubleClick', 'Advertising', 'Delivers relevant ads, caps impression frequency, measures conversions'],
          ['__gads / __gpi', 'Google AdSense', 'Advertising', 'Measures ad interactions and prevents duplicate banner bursts'],
          ['NID', 'Google', 'Preferences / Ads', 'Stores ad customization settings and basic Google service preferences'],
          ['CONSENT / SOCS', 'Google', 'Compliance', 'Records regional cookie consent status for EEA/UK visitors'],
        ],
      },
      callout: {
        title: 'Direct Personalized Ad Opt-Out Links',
        tone: 'info',
        lines: [
          'Adjust or turn off personalized Google ads: https://adssettings.google.com',
          'Opt out of participating DAA advertising networks: https://www.aboutads.info/choices/',
          'Manage NAI network opt-outs (US): https://optout.networkadvertising.org/',
          'Manage EDAA preferences (EU/UK): https://www.youronlinechoices.eu/',
        ],
      },
    },
    {
      id: 'cookie-categories',
      title: '4. Cookie Classification Summary and Consent Mechanics',
      paragraphs: [
        'Under modern privacy frameworks, cookies and storage technologies are grouped into clear functional categories so visitors know which keys support baseline usability versus optional ad personalization.',
      ],
      bullets: [
        'Strictly Necessary / Functional Storage: Covers smart_pdf_lang, smart_pdf_theme, and tab continuity state; keeps interface layout consistent during active work.',
        'Preference / Personalization Storage: Covers your locally saved Favorites and Recent Tools strip inside your own browser.',
        'Advertising & Frequency-Capping Cookies: Managed exclusively by Google AdSense and authorized partners to fund free public access.',
        'Zero First-Party Behavioral Tracking: Smart PDF Studio runs zero cross-site retargeting pixels of its own.',
      ],
    },
    {
      id: 'cookie-external-resources',
      title: '5. Fonts, Static CDN Delivery, and Third-Party Scripts',
      paragraphs: [
        'Smart PDF Studio loads UI web fonts from Google Fonts to render clean, legible Latin, Devanagari, Arabic, CJK, and Cyrillic characters across pages. Standard CDN asset requests do not track what documents you process locally.',
        'We do not embed invasive social-media surveillance pixels, session-replay screen recorders, or crypto-mining scripts anywhere inside Smart PDF Studio.',
      ],
      bullets: [
        'Tool bundles (pdf-lib, PDF.js, Tesseract.js, SheetJS) run purely as client-side JavaScript modules.',
        'No remote analytics script ever captures form fields inside Invoice Maker, Resume Builder, or Protect PDF.',
        'Edge CDN security headers prevent unauthorized third-party scripts from reading workspace DOM content.',
      ],
    },
    {
      id: 'cookie-manage-browsers',
      title: '6. How to Block, Manage, or Delete Cookies in Your Browser',
      paragraphs: [
        'You hold full control over cookies and site storage through your web browser privacy settings. Follow the instructions below for the most popular desktop and mobile browsers.',
      ],
      numbered: [
        'Google Chrome (Desktop & Android): Open Settings > Privacy and security > Third-party cookies (or Site settings > Cookies and site data) to block third-party cookies or clear site data.',
        'Apple Safari (macOS & iOS): Open Settings / Preferences > Privacy, enable "Prevent cross-site tracking", or tap Advanced > Website Data to remove stored entries.',
        'Mozilla Firefox: Open Settings > Privacy & Security > Enhanced Tracking Protection and choose Strict or Custom to block third-party tracking cookies and isolate site data.',
        'Microsoft Edge: Open Settings > Cookies and site permissions > Manage and delete cookies and site data to disable third-party cookies or purge storage on browser exit.',
        'Incognito / Private Windows: Launching Smart PDF Studio inside a Private or Incognito window automatically discards session data and temporary cookies once closed.',
      ],
      bullets: [
        'Blocking third-party cookies may cause non-personalized general ads to replace tailored ads, while all 74+ PDF tools continue functioning normally.',
        'Blocking all first-party localStorage entirely only resets your theme, language, and favorites back to defaults on your next visit.',
      ],
    },
    {
      id: 'cookie-regional-consent',
      title: '7. Regional Consent Standards (EEA, UK, Switzerland, California)',
      paragraphs: [
        'Visitors located in regions governed by the ePrivacy Directive, GDPR, UK GDPR, or CCPA/CPRA receive additional rights over non-essential advertising cookies.',
        'Where required by law or certified Google Consent Management Platform (CMP) rules, non-essential personalized ad cookies are subject to your consent choice or opt-out signal.',
      ],
      bullets: [
        'EEA/UK visitors may choose non-personalized contextual ads whenever presented with a regional consent dialog.',
        'California visitors may opt out of cross-context advertising "sharing" via Google Ads Settings or DAA portals.',
        'Consent choices do not affect essential functional storage keys required for language or active tab recovery.',
      ],
    },
    {
      id: 'cookie-dnt-gpc',
      title: '8. Do Not Track (DNT) and Global Privacy Control (GPC)',
      paragraphs: [
        'Some modern browsers transmit Do Not Track (DNT) or Global Privacy Control (GPC) HTTP/DOM signals indicating a preference against targeted cross-site advertising.',
        'Smart PDF Studio supports minimal data architecture by default and respects applicable browser-level third-party cookie restrictions as well as recognized ad-network opt-out standards.',
      ],
      bullets: [
        'Our own first-party application collects zero behavioral profiling histories across external websites.',
        'Enabling strict third-party cookie blocking alongside GPC provides layered privacy protection during daily browsing.',
      ],
    },
    {
      id: 'cookie-updates-contact',
      title: '9. Policy Revisions and Questions About Cookies',
      paragraphs: [
        'We review this Cookie Policy whenever we add new storage keys, refine advertising integrations, or update compliance practices. Any revisions reflect the current month and year shown at the top of /cookie-policy.',
        'If you have questions about any storage key, Google AdSense cookie notice, or privacy preference, reach out directly to smartpdfstudio2026@gmail.com.',
      ],
      bullets: [
        'Privacy & Cookie Desk: smartpdfstudio2026@gmail.com',
        'General Technical Support: smartpdfstudio2026@gmail.com',
        'Related Disclosures: Review our Privacy Policy (/privacy-policy) and Terms & Conditions (/terms-and-conditions).',
      ],
    },
    {
      id: 'cookie-storage-comparison',
      title: '10. Technical Comparison: HTTP Cookies vs. Local Browser Storage',
      paragraphs: [
        'Because privacy-conscious visitors frequently audit network payloads before processing confidential documents, this engineering summary clarifies how browser persistence differs technically across cookies, localStorage, and sessionStorage.',
        'Understanding these distinctions confirms why keeping UI preferences locally never transmits document binaries across HTTP headers.',
      ],
      table: {
        caption: 'Technical Behavior of Browser Storage Mechanisms',
        headers: ['Mechanism', 'Sent With Every HTTP Request?', 'Cross-Site Access?', 'Cleared When'],
        rows: [
          ['First-Party localStorage', 'Never transmitted automatically', 'Isolated to Smart PDF Studio origin', 'User clears browser site data'],
          ['First-Party sessionStorage', 'Never transmitted automatically', 'Isolated to single active tab', 'User closes the browser tab'],
          ['Third-Party Ad Cookies', 'Sent to Google Ad domain endpoints', 'Governed by browser cookie rules', 'Cookie expiry or user opt-out/clear'],
          ['In-Memory File Buffers', 'Never transmitted anywhere', 'Isolated strictly to open JS heap', 'Immediate tool reset or tab close'],
        ],
      },
      bullets: [
        'You can verify at any time via DevTools > Network and Application tabs that uploaded PDF filenames never enter HTTP cookies.',
        'Mobile browsers on Android and iOS allow per-site storage deletion without signing you out of unrelated web accounts.',
      ],
    },
  ],
  faqs: [
    {
      question: 'Does Smart PDF Studio still work if I block all third-party cookies?',
      answer:
        'Yes! All 74+ PDF, image, and document creator tools run 100% locally in JavaScript and do not depend on third-party advertising cookies.',
    },
    {
      question: 'What happens if I disable localStorage in my browser?',
      answer:
        'Tools still process files smoothly, though your language choice, Dark Mode toggle, Favorites, and Recent Tools strip will reset to default when you reopen the site.',
    },
    {
      question: 'Are Google AdSense cookies able to read files inside Merge PDF or Compress PDF?',
      answer:
        'Never. Ad scripts cannot inspect files opened in browser memory via local file inputs or canvas buffers.',
    },
    {
      question: 'How do I remove every trace of Smart PDF Studio storage from a shared computer?',
      answer:
        'Clear your browser site data for Smart PDF Studio, delete downloaded output files from the OS Downloads folder, or use an Incognito window.',
    },
    {
      question: 'Where can I ask technical questions about browser storage keys?',
      answer:
        'Write to smartpdfstudio2026@gmail.com or use our Contact Us page and mention Cookie Policy Inquiry.',
    },
    {
      question: 'Do incognito or private browsing tabs break Favorites or Theme toggles during an active session?',
      answer:
        'No. Favorites, language selection, and Dark Mode continue working smoothly while the incognito window remains open and automatically clear upon closing.',
    },
  ],
};

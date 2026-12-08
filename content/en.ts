import type { Content } from "./types";

// Every fact below comes from cv.md. Keep titles and dates exactly as written there.
export const en: Content = {
  meta: {
    title: "Achref Ben Mehrez · Full-Stack Engineer",
    description:
      "Full-stack engineer in Tunis. 4+ years and 15+ production platforms for healthcare, data, travel, finance and hospitality clients, including RealSmile, the clear-aligner platform used by 3,000 doctors.",
  },
  ui: {
    skip: "Skip to content",
    nav: { work: "Work", experience: "Experience", skills: "Skills", contact: "Contact" },
    themeToggle: "Toggle dark mode",
    languageName: "English",
    switchTo: "Version française",
    downloadCv: "Download CV (PDF)",
    contactMe: "Get in touch",
    sections: {
      work: "Selected work",
      experience: "Experience",
      skills: "Skills",
      education: "Education",
      languages: "Languages",
      contact: "Contact",
    },
    readCase: "Read case study",
    more: "Show {n} more",
    cv: "CV",
    caseLabels: {
      problem: "The problem",
      built: "What I built",
      role: "My role",
      stack: "Stack",
      outcomes: "Outcomes",
      flow: "How it works",
      visit: "Visit site",
      back: "All work",
      next: "Next case study",
      product: "Inside the product",
    },
    contactLead: "Open to full-stack engineering roles. Email is the fastest way to reach me.",
    basedIn: "Based in",
    stackLabel: "Builds with",
    footer: "Built with Next.js, statically generated.",
  },
  hero: {
    role: "Full-Stack Engineer · Web, Mobile, AI & DevOps",
    summary: [
      "Full-stack engineer with 4+ years and 15+ production platforms delivered for healthcare, data, travel, finance and hospitality clients.",
      "I architected and built RealSmile, the clear-aligner treatment platform used by 3,000 doctors across France, Tunisia, Morocco, Algeria and other European countries.",
    ],
    focus: ["TypeScript", "Next.js", "Node.js", "Laravel", "Python", "Flutter", "DevOps"],
  },
  cases: {
    realsmile: {
      slug: "realsmile",
      images: [
        { src: "/work/realsmile-cases.webp", alt: "RealSmile case list: patients, dentist and treatment status from incomplete submission through approval, fabrication and shipping.", width: 632, height: 578, caption: "Every case moves through one pipeline: submission, plan design, approval, fabrication, shipping (test data)." },
        { src: "/work/realsmile-invoices.webp", alt: "Invoice list with amounts, remaining balance and statuses paid, partially paid and unpaid.", width: 990, height: 625, title: "Invoicing and partial payments", caption: "Approval triggers the invoice; clinics can pay in several instalments and the remaining balance is tracked per invoice." },
        { src: "/work/realsmile-app-future-smile.webp", alt: "Patient app screen AI Future Smile: take a guided selfie and preview how your smile could look after treatment, with Start button.", width: 438, height: 830, title: "AI Future Smile (Flutter app)", caption: "A guided selfie becomes a before-and-after simulation that clinics use to win patients." },
        { src: "/work/realsmile-app-booking.webp", alt: "Patient app booking flow, step 2 of 4: appointment summary, date picker and available time slots.", width: 438, height: 830, title: "Booking", caption: "Patients book in-person or online consultations with their dentist from the app." },
      ],
      name: "RealSmile",
      tagline: "Clear-aligner treatment platform",
      context: "Trends Digital",
      url: "https://realsmile.app",
      stack: ["Next.js", "Node.js", "Prisma", "MySQL", "Redis", "Socket.io", "Flutter", "Google Cloud"],
      summary:
        "The platform 3,000 doctors, their labs and their patients use to run clear-aligner treatments, from the first scan to shipping.",
      problem:
        "Dentists needed one place to run aligner treatments end to end, shared with lab technicians, admins, finance, sales and patients.",
      built: [
        "The platform dentists use to run aligner treatments: the dentist submits a patient case (3D mouth scans, photos, prescription), lab technicians and admins design the treatment, the dentist approves the 3D plan or requests changes, and approval automatically triggers invoicing and aligner fabrication through to shipping.",
        "Invoicing, partial payments, credit notes and automated debt-collection reminders.",
        "The Flutter patient app: AI Future Smile turns a selfie into a before-and-after simulation that clinics use to win patients, and a guided eight-view teeth scan with on-device AI (TensorFlow Lite) and voice guidance lets dentists monitor treatment remotely, alongside chat, video consultations and booking.",
        "Real-time chat and video calls (Socket.io, Redis, Agora), with rotating refresh tokens, per-device sessions users can revoke, audit logs and rate limiting.",
        "Releases automated with GitHub Actions: every change is tested and checked against the database, then deployed to Google Cloud with health checks and automatic rollback. Daily backups with restore tests, alerting and centralised logging, plus Grafana dashboards and Prometheus alerts.",
      ],
      role: "Lead Engineer & IT Team Lead at Trends Digital. Architected and built the platform.",
      outcomes: [
        "Used by 3,000 doctors across France, Tunisia, Morocco, Algeria and other European countries.",
        "5,000 patients and almost 8,000 cases.",
        "8 user roles, 3 languages and 5 currencies.",
        "Updates reach clinics without downtime.",
      ],
      flow: [
        "Dentist submits a case: 3D mouth scans, photos, prescription",
        "Lab technicians and admins design the treatment",
        "Dentist approves the 3D plan or requests changes",
        "Approval triggers invoicing and aligner fabrication",
        "Aligners ship",
      ],
    },
    bookndish: {
      slug: "bookndish",
      images: [
        { src: "/work/bookndish-kitchen.webp", alt: "Kitchen display: open orders from the till, QR, phone, WhatsApp and delivery, with station tags, seats, courses and timers, one flagged as running long.", width: 1440, height: 900, caption: "Real-time kitchen display: every order source on one screen, with timers per ticket (demo data)." },
        { src: "/work/bookndish-floor.webp", alt: "Floor plan of the dining room and terrace with table statuses, and a side panel of upcoming reservations and the waiting list.", width: 1440, height: 742, title: "Floor plan and reservations", caption: "Live table status across zones, with upcoming bookings and the waiting list next to the plan." },
        { src: "/work/bookndish-pos.webp", alt: "Point of sale for table T10: menu categories and dishes, seat and course selection, the new round with coupon field and a send-to-kitchen button.", width: 1440, height: 790, title: "Point of sale", caption: "Rounds by seat and course, coupons, and items held on the bill before they go to the kitchen." },
        { src: "/work/bookndish-qr.webp", alt: "Guest phone view: QR order basket with three dishes and a Place order button.", width: 720, height: 900, title: "QR ordering", caption: "Guests order from their own phone at the table." },
        { src: "/work/bookndish-inventory.webp", alt: "Inventory screen: stock value, tracked ingredients, items needing attention, stock levels with par values and a list of recent stock movements.", width: 1440, height: 900, title: "Inventory", caption: "Stock levels come from a movement ledger: every delivery, sale, transfer and count." },
      ],
      name: "BookNDish",
      tagline: "Restaurant operations SaaS",
      context: "Founder",
      url: "https://bookndish.com",
      stack: ["Laravel", "Vue 3", "Inertia", "PostgreSQL", "Redis", "WebSockets", "Docker"],
      summary:
        "A live multi-tenant product that runs a restaurant's ordering, reservations, payments and kitchen in one system.",
      problem:
        "Restaurants juggle paper menus, phone orders and a separate till.",
      built: [
        "One system to replace them: QR ordering, reservations, pay-at-table, point of sale, real-time kitchen display, delivery, inventory and loyalty.",
        "The money side with Stripe (including card terminals) and regional gateways, split bills, refunds and till sessions.",
        "AI menu and invoice scanning, plus adapters for delivery, accounting and hotel systems.",
        "Production-grade DevOps: a GitHub Actions pipeline runs static analysis, the full test suite, payment end-to-end journeys and a performance budget, then ships a Docker image with a pre-deploy database backup, health checks and automatic rollback.",
      ],
      role: "Founder. Designed and built single-handedly.",
      outcomes: [
        "In use at 4 venues.",
        "Live at bookndish.com, in 9 languages.",
        "Every release is safe to ship.",
      ],
      flow: [
        "Static analysis",
        "Full test suite",
        "Payment end-to-end journeys",
        "Performance budget",
        "Docker image, pre-deploy database backup",
        "Health checks, automatic rollback",
      ],
    },
    "invoice-processing": {
      slug: "invoice-processing",
      images: [
        { src: "/work/invoice-review.webp", alt: "Invoice review screen: the supplier invoice on the left, the fields that were read on the right (tax ID, number, dates, totals, VAT, stamp duty) and a green check that the totals add up.", width: 1176, height: 1180, caption: "Review: the invoice next to what was read, with totals and tax checked before approval (demo data)." },
        { src: "/work/invoice-duplicate.webp", alt: "A scanned invoice flagged as a copy of another document, with the read fields boxed on the scan and uncertain fields marked Check.", width: 1300, height: 680, title: "Duplicate flagging", caption: "A document that looks like a copy of another is flagged before anyone approves it, and every field the reader is unsure of is marked for a check." },
        { src: "/work/invoice-entry.webp", alt: "Proposed journal entry for the invoice: purchases, deductible VAT and supplier accounts with debit and credit columns, marked as balanced.", width: 1176, height: 860, title: "Ready-to-post entries", caption: "Each invoice becomes a balanced journal entry on the client's accounts, ready for the accounting software." },
        { src: "/work/invoice-exports.webp", alt: "Exports screen: client and period selection, and buttons to download FEC, Sage 100, Cegid, Ciel, Odoo, CSV and a VAT summary.", width: 700, height: 570, title: "Exports", caption: "Approved documents export per client and period to the accounting software, without posting the same entry twice." },
      ],
      name: "Invoice Processing Platform",
      tagline: "Accounts-payable automation",
      context: "Personal project",
      stack: ["FastAPI", "Celery", "PaddleOCR", "Next.js", "PostgreSQL", "Redis", "Docker"],
      summary:
        "A multi-tenant platform that reads invoices, checks them and exports ready-to-post entries for accounting firms.",
      problem: "Accounting firms type invoices in by hand.",
      built: [
        "A multi-tenant platform that reads scanned and electronic invoices (Factur-X, UBL/Peppol), validates totals and tax, flags duplicates, routes them for approval and exports ready-to-post entries for Sage, Cegid, Odoo, QuickBooks and Xero.",
        "An append-only audit log for every action.",
        "A 7-service Docker stack with automatic HTTPS, automated tests on every push, nightly end-to-end runs, a hardened server image, nightly backups with tested restores and Sentry monitoring.",
      ],
      role: "Built single-handedly.",
      outcomes: [
        "98% field accuracy on a 46-page benchmark.",
        "Reading time cut from 25–33 s to 5.5 s per page on plain CPU.",
        "Throughput of about 20 pages per minute.",
      ],
      flow: [
        "Read scanned or electronic invoice",
        "Validate totals and tax",
        "Flag duplicates",
        "Route for approval",
        "Export to Sage, Cegid, Odoo, QuickBooks or Xero",
      ],
    },
    smilediag: {
      slug: "smilediag",
      images: [
        { src: "/work/smilediag-plan.webp", alt: "SmileDiag planning studio: 3D upper arch with attachments, tooth chart, aligner plan summary and staging timeline.", width: 1600, height: 900, caption: "Planning studio: 28 aligners staged on a timeline, with per-tooth controls (test case)." },
        { src: "/work/smilediag-segmentation.webp", alt: "Upper arch scan with each tooth segmented in its own colour and labelled with its FDI number.", width: 640, height: 540, title: "Neural tooth segmentation", caption: "The raw mouth scan is split into individual teeth and gum, and each tooth is numbered." },
        { src: "/work/smilediag-compare.webp", alt: "Comparison screen: SmileDiag stage models checked against the platform's stage files, with a ±1 mm deviation heatmap on the arch and per-stage and per-tooth tables marked compliant.", width: 1500, height: 780, title: "Checked against RealSmile", caption: "Stage models exported by SmileDiag are compared with the platform's files, stage by stage and tooth by tooth." },
      ],
      name: "SmileDiag",
      tagline: "3D orthodontic planning SaaS",
      context: "Trends Digital · first customer: RealSmile",
      stack: ["Python", "FastAPI", "PyTorch", "Next.js", "Three.js", "PostgreSQL", "Docker"],
      summary:
        "A planning studio that turns a raw mouth scan into a fabrication-ready aligner plan.",
      problem:
        "A raw mouth scan has to become a fabrication-ready aligner plan, and dentists need to review it without leaving their platform.",
      built: [
        "A planning studio: neural tooth segmentation, automatic setup and staging of tooth movements, collision and bite analysis, then trimlines and print-ready exports.",
        "Integration with the RealSmile workflow through shared logins, case data and plan versions, so dentists request changes and approve plans without leaving the platform.",
        "A Windows desktop edition (PySide6, VTK).",
        "Deployment on a Linux server with Docker Compose (HTTPS proxy, API, CPU and GPU workers, scheduler, database), firewall, health-check monitoring and nightly off-site backups.",
      ],
      role: "Lead Engineer & IT Team Lead at Trends Digital. Built the planning studio and its deployment.",
      outcomes: [
        "Dentists approve plans without leaving RealSmile.",
        "The service recovers without manual work.",
      ],
      flow: [
        "Raw mouth scan",
        "Neural tooth segmentation",
        "Automatic setup and staging",
        "Collision and bite analysis",
        "Trimlines and print-ready exports",
      ],
    },
    umrahdeals: {
      slug: "umrahdeals",
      name: "UmrahDeals",
      tagline: "Umrah travel platform and visa automation",
      context: "Trends Digital",
      stack: ["Next.js", "Node.js", "Prisma", "MySQL", "Puppeteer", "Socket.io", "OpenAI", "Flutter"],
      summary:
        "The platform travel agencies use to sell and run Umrah trips, with the visa paperwork automated.",
      problem:
        "Travel agencies entered traveller, contract and package data into the Saudi Nusuk portal by hand.",
      built: [
        "The platform agencies use to sell and run Umrah trips: packages with Makkah and Madinah hotel stays, bookings with online payments, bed-level room assignment and visa documents, with traveller self-booking.",
        "Visa automation: AI passport reading fills traveller records, and a Puppeteer agent with a Chrome extension enters contracts, hotel agreements and packages into the Nusuk portal with live progress.",
      ],
      role: "Lead Engineer & IT Team Lead at Trends Digital. Created the platform.",
      outcomes: ["Manual data entry into Nusuk replaced by automation."],
      flow: [
        "AI reads the passport",
        "Traveller record filled",
        "Puppeteer agent enters contracts, hotel agreements and packages into Nusuk",
        "Live progress for the agency",
      ],
    },
    dgtec: {
      slug: "dgtec",
      name: "DGTEC / IT-BAFA",
      tagline: "Online store for enterprise servers and storage",
      context: "Freelance",
      period: "Oct 2022 – Oct 2023",
      stack: ["Laravel", "Livewire", "MySQL", "JavaScript"],
      summary:
        "The online store that lets companies configure and buy enterprise servers and storage.",
      problem: "Companies needed to configure and buy enterprise servers and storage online.",
      built: [
        "The online store: catalogue search, quotations, a NAS configurator (bays, capacity, drive type, brand), checkout and order management.",
        "The IT-BAFA company website, built on WordPress with custom JavaScript and CSS.",
      ],
      role: "Joined as an intern and was retained as a freelancer.",
      outcomes: ["Retained as a freelancer after the internship."],
      flow: ["Catalogue search", "NAS configurator", "Quotation", "Checkout", "Order management"],
      images: [
        {
          src: "/work/dgtec.webp",
          alt: "DGTEC store home page: search bar, storage and server categories, and a banner for preconfigured NAS units.",
          width: 1351,
          height: 642,
          caption: "DGTEC store, home page.",
        },
        {
          src: "/work/itbafa-site.webp",
          alt: "IT-BAFA website home page with the headline “Votre Partenaire Idéal Pour Tous Vos Besoins IT”.",
          width: 1348,
          height: 644,
          caption: "IT-BAFA company website (WordPress).",
        },
      ],
    },
  },
  experience: [
    {
      employer: "Trends Digital",
      location: "Tunis, Tunisia",
      title: "Lead Engineer & IT Team Lead",
      dates: "Aug 2024 – Present",
      points: [
        "Lead the agency's development team across its client portfolio: choose stacks, set architecture and API contracts, review pull requests, mentor 3 developers and own delivery from scoping to production and operations.",
        "RealSmile: architected and built the clear-aligner platform used by 3,000 doctors, with 5,000 patients and almost 8,000 cases.",
        "SmileDiag: a planning studio that turns a raw mouth scan into a fabrication-ready aligner plan (Python, FastAPI, PyTorch, Three.js).",
        "Data360: a workspace where business teams connect their sources (Salesforce, Odoo, Dynamics, Sage, Google Drive), check data quality and publish Snowflake models, reports and dashboards without engineering help (Next.js, TypeScript, Prisma, PostgreSQL, Snowflake).",
        "UmrahDeals: the platform travel agencies use to sell and run Umrah trips, with AI passport reading and a Puppeteer agent that replaced manual visa data entry.",
        "Delivered Oxfam's gender-equality e-learning platform, a patient-records and booking platform for Clinique la Rose (Fastify, Prisma) and DataSafe, a cloud file-sharing and backup-monitoring service with failure alerts.",
      ],
    },
    {
      employer: "Trends Digital",
      location: "Tunis, Tunisia · Engineering Capstone",
      title: "Software Engineer",
      dates: "Dec 2023 – Jun 2024",
      points: [
        "Built RevoluAI, a multi-tenant AI content SaaS used by real users (text, image, video, voice and custom chatbots) with Stripe subscriptions and team workspaces, and AiGraphy, a Flutter AI photo-editing app with face swap, background removal and automated moderation (Laravel, Flask, Flutter).",
        "RevoluAI custom chatbots: retrieval-augmented generation (RAG) over users' own documents, tool-calling agents, prompt design and answer evaluation, on OpenAI, Claude and Gemini models.",
      ],
    },
    {
      employer: "Freelance (Upwork & direct clients)",
      location: "Remote",
      title: "Freelance Full-Stack Developer",
      dates: "2022 – Present",
      points: [
        "SkyWings (2025 – 2026): took a flight school's requirements, refined them with the client and built its platform alone from scratch, in three languages (PHP, CodeIgniter): course enrolment, online event payments, seat and attendance tracking and a recruiting Kanban board.",
        "Compta-Air (2025 – 2026): created solo a three-language marketplace where companies hire vetted accountants (Laravel, Docker): service requests, expert proposals, and milestone sign-off that pays the expert's wallet and issues a signed PDF invoice.",
        "Multi-organization e-learning SaaS (2025): set up and operated the AWS infrastructure of a quiz platform sold to schools and universities.",
        "DGTEC / IT-BAFA (Oct 2022 – Oct 2023): online store for enterprise servers and storage (Laravel, Livewire).",
        "Design-to-code automation (2023): a Python tool that pulls screens from the Figma API and scaffolds a React Native (Expo) project.",
        "Estateably & TestBox (2022): web forms, address autocomplete and checkout on Estateably's estate-administration platform, then TestBox's software-comparison site.",
        "Lumious and Upwork clients (2022 – 2023): Stripe checkout and an API behind a multi-step form; rehired by a second client.",
      ],
    },
    {
      employer: "Internships",
      location: "Tunis, Tunisia",
      title: "Software Engineering Intern",
      dates: "2021 – 2023",
      points: [
        "Medianet (2023): internal ERP for planning projects and following team workload, kept in sync with Odoo (React, Node.js).",
        "CNI, National Computing Centre (2021): e-learning platform for public-sector staff training (Laravel).",
      ],
    },
  ],
  skills: [
    { group: "Languages", items: ["TypeScript", "JavaScript", "PHP", "Python", "Dart", "SQL", "Bash"] },
    {
      group: "Frontend & Mobile",
      items: ["React", "Next.js", "Vue 3", "Tailwind CSS", "Three.js / React Three Fiber", "Flutter", "React Native (Expo)"],
    },
    {
      group: "Backend",
      items: ["Node.js", "Express", "Fastify", "Laravel", "Livewire", "CodeIgniter", "FastAPI", "Celery", "REST / OpenAPI", "Socket.io"],
    },
    {
      group: "Data",
      items: ["PostgreSQL", "MySQL / MariaDB", "MongoDB", "Redis", "Prisma", "SQLAlchemy", "Supabase", "Snowflake", "SQL Server"],
    },
    {
      group: "DevOps & Cloud",
      items: [
        "Docker", "Docker Compose", "GitHub Actions (CI/CD)", "GitLab CI/CD", "Linux",
        "Google Cloud (Compute Engine, Cloud Storage, Cloud Logging)", "Vercel", "Cloudflare",
        "Nginx", "Caddy", "Prometheus", "Grafana", "Datadog", "Sentry",
      ],
    },
    {
      group: "AWS",
      items: [
        "EC2", "Auto Scaling", "ELB", "VPC", "Route 53", "CloudFront", "S3", "EFS", "Lambda",
        "API Gateway", "RDS", "Aurora", "DynamoDB", "SQS", "MQ", "IAM", "Secrets Manager", "KMS", "CloudWatch",
      ],
    },
    {
      group: "AI & 3D",
      items: ["OpenAI", "Claude", "Gemini", "RAG", "LLM agents (tool calling)", "Prompt design", "LLM evaluation", "PyTorch", "TensorFlow Lite", "OCR (PaddleOCR)", "3D mesh processing", "Puppeteer"],
    },
    { group: "AI-assisted development", items: ["Claude Code", "Codex"] },
    {
      group: "Quality & Security",
      items: ["Jest", "Vitest", "Pest", "pytest", "Playwright", "JWT / OAuth", "2FA", "Rate limiting", "Audit logging", "Stripe", "PayPal"],
    },
  ],
  education: [
    { degree: "Engineering Degree, Software Architecture", school: "ESPRIT, Tunis", dates: "2021 – 2024" },
    { degree: "Bachelor's Degree, Computer Science", school: "ISI, University of Tunis El Manar", dates: "2018 – 2021" },
  ],
  languages: [
    { name: "Arabic", level: "Native" },
    { name: "English", level: "C1" },
    { name: "French", level: "B2" },
    { name: "Spanish", level: "A2" },
    { name: "German", level: "A1" },
  ],
};

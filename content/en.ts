import type { Content } from "./types";

// Every fact below comes from cv.md. Keep titles and dates exactly as written there.
export const en: Content = {
  meta: {
    title: "Achref Ben Mehrez · Full-Stack Engineer",
    description:
      "Full-stack engineer in Tunis with 4+ years building and running production software for healthcare, travel, finance and hospitality, including RealSmile, used by 3,000 doctors, and BookNDish, a restaurant SaaS I founded.",
  },
  ui: {
    skip: "Skip to content",
    nav: { work: "Work", experience: "Experience", skills: "Skills", contact: "Contact" },
    themeToggle: "Toggle dark mode",
    languageName: "English",
    switchTo: "Version française",
    downloadCv: "Download CV (PDF)",
    downloadAiCv: "AI Engineer CV (PDF)",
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
    projectCount: "{n} projects, each with its own case study.",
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
      apps: "Links",
      back: "All work",
      next: "Next case study",
      product: "Inside the product",
    },
    contactLead: "Open to full-stack and applied AI engineering roles. Email is the fastest way to reach me.",
    footer: "Built with Next.js, statically generated.",
  },
  hero: {
    role: "Full-Stack Engineer · TypeScript, React, Node.js, Laravel, Python",
    summary: [
      "Full-stack engineer with 4+ years of experience designing, building and running web and mobile platforms in healthcare, finance, travel and hospitality, from architecture, data modeling and API design to interfaces, payments, integrations, cloud deployment, security and monitoring.",
      "I turn business requirements and slow manual processes into scalable products. This work has scaled a healthcare platform to 3,000 doctors, reached 98% field accuracy in AI document extraction, and cut manual data entry from an hour or more to a couple of minutes.",
    ],
    focus: ["TypeScript", "React", "Node.js", "Laravel", "Python", "Flutter", "LLMs", "DevOps"],
    now: {
      label: "Right now",
      items: [
        "Applied AI & Full-Stack Engineer at Trends Company, mentoring 3 developers",
        "RealSmile: 3,000 doctors, 5,000 patients, almost 8,000 cases",
        "Founder of BookNDish, used by multiple venues",
        "Tunis, Tunisia · English C1 · French B2",
      ],
    },
  },
  cases: {
    realsmile: {
      slug: "realsmile",
      images: [
        { src: "/work/realsmile-plan.webp", alt: "RealSmile 3D treatment plan: the upper and lower arches with attachments at stage 36 of 36, a stage timeline, a per-tooth movement table and a tooth chart with the largest movements highlighted. Patient details are blurred.", width: 1672, height: 941, caption: "The dentist reviews the 3D treatment plan stage by stage: 36 aligners over about 16.6 months, with each tooth's movement in millimetres and degrees (patient details blurred)." },
        { src: "/work/realsmile-compare.webp", alt: "Before and after split view of the 3D plan, with an editing panel for one tooth: mesial, buccal, extrusion, angulation, rotation and torque steps, and a warning that the change creates an overlap between teeth 21 and 22.", width: 1672, height: 941, title: "Compare and edit the plan", caption: "A before/after slider on the 3D model, and per-tooth edits that are checked for collisions as they are made." },
        { src: "/work/realsmile-ipr.webp", alt: "3D plan with interproximal reduction values between teeth and a staging chart showing, per tooth, at which aligner each movement happens.", width: 1672, height: 941, title: "IPR and staging", caption: "Where and how much enamel to reduce between teeth, and a chart of which aligner moves which tooth." },
        { src: "/work/realsmile-tracking.webp", alt: "Treatment tracking list: for each patient, a row of numbered aligners coloured by status, scans waiting for review and a QR codes button. Patient and doctor names are blurred.", width: 1672, height: 941, title: "Treatment tracking", caption: "Each patient's aligner series at a glance, with remote scans waiting for the dentist's review (names blurred)." },
        { src: "/work/realsmile-ai.webp", alt: "RealSmile AI page: upload one smile photo, with good and bad photo examples, then create or select the patient.", width: 1440, height: 900, title: "RealSmile AI on the web", caption: "One smile photo starts the simulation, with guidance on what makes a usable photo." },
        { src: "/work/realsmile-invoices.webp", alt: "Invoice list with amounts, remaining balance and statuses paid, partially paid and unpaid.", width: 990, height: 625, title: "Invoicing and partial payments", caption: "Approval triggers the invoice; clinics can pay in several instalments and the remaining balance is tracked per invoice." },
        { src: "/work/realsmile-app-future-smile.webp", alt: "Patient app screen AI Future Smile: take a guided selfie and preview how your smile could look after treatment, with Start button.", width: 438, height: 830, title: "AI Future Smile (Flutter app)", caption: "A guided selfie becomes a before-and-after simulation that clinics use to win patients." },
        { src: "/work/realsmile-app-booking.webp", alt: "Patient app booking flow, step 2 of 4: appointment summary, date picker and available time slots.", width: 438, height: 830, title: "Booking", caption: "Patients book in-person or online consultations with their dentist from the app." },
        { src: "/work/realsmile-cases.webp", alt: "RealSmile case list: patients, dentist and treatment status from incomplete submission through approval, fabrication and shipping.", width: 632, height: 578, title: "One pipeline for every case", caption: "Every case moves through one pipeline: submission, plan design, approval, fabrication, shipping (test data)." },
      ],
      name: "RealSmile",
      tagline: "Clear-aligner treatment platform",
      context: "Trends Company",
      url: "https://realsmile.app",
      links: [
        { group: "Realsmile (admin)", label: "Google Play", url: "https://play.google.com/store/apps/details?id=fr.realsmileapp.app" },
        { group: "Realsmile (admin)", label: "App Store", url: "https://apps.apple.com/tn/app/realsmile/id6504677228" },
        { group: "My RealSmile (doctors & patients)", label: "Google Play", url: "https://play.google.com/store/apps/details?id=com.realsmile.dental" },
        { group: "My RealSmile (doctors & patients)", label: "App Store", url: "https://apps.apple.com/ca/app/my-realsmile/id6746574057" },
      ],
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
        "Releases automated with GitHub Actions: every change is tested and checked against the database, then deployed to Google Cloud with health checks and automatic rollback. Daily backups with restore tests, alerting and centralised logging.",
        "Operations: Grafana dashboards and Prometheus alerts, server hardening (firewall, fail2ban, rate limiting).",
      ],
      role: "Applied AI & Full-Stack Engineer at Trends Company. Architected and built the platform.",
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
      period: "2026 – Present",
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
        "Used by multiple venues.",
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
        {"src":"/work/awraqo-bank.webp","alt":"Bank screen: import a bank file, payments matched to documents, lines still to process and a balance check against the books (demo data).","width":1440,"height":900,"title":"Bank statement matching","caption":"Bank lines matched to documents; what is left unmatched is flagged (demo data)."},
        {"src":"/work/awraqo-deadlines.webp","alt":"Tax deadlines for November 2026: monthly filings and withholding-tax certificates per client, with mark-as-done buttons.","width":1440,"height":900,"title":"Tax deadlines","caption":"Monthly filings and withholding-tax certificates, client by client."},
        {"src":"/work/awraqo-exports.webp","alt":"Exports screen: accounting entries for a period, VAT summary, bank journal and withholding-tax certificates in the format imported by TEJ.","width":1440,"height":900,"title":"Exports and certificates","caption":"Entries, VAT summary and withholding-tax certificates ready for the accounting software and TEJ."},
      ],
      name: "Awraqo",
      tagline: "AI invoice processing for accounting firms",
      links: [{ label: "Public demo on GitHub (synthetic data)", url: "https://github.com/achrefbenmehrez/invoice-pipeline-demo" }],
      context: "Freelance",
      period: "2026 – Present",
      stack: ["FastAPI", "Celery", "PaddleOCR", "Next.js", "PostgreSQL", "Redis", "Docker"],
      summary:
        "A multi-tenant platform that reads invoices, checks them, matches bank statements and exports ready-to-post entries for accounting firms.",
      problem: "Accounting firms type invoices in by hand.",
      built: [
        "A multi-tenant platform that reads scanned and electronic invoices (Factur-X, UBL/Peppol), validates totals and tax, flags duplicates, routes them for approval and exports ready-to-post entries for Sage, Cegid, Odoo, QuickBooks and Xero.",
        "Bank statement matching, and VAT and withholding-tax certificate preparation.",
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
      context: "Trends Company · first customer: RealSmile",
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
      role: "Applied AI & Full-Stack Engineer at Trends Company. Built the planning studio and its deployment.",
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
      tagline: "AI-powered visa automation and travel platform",
      context: "Trends Company",
      stack: ["Next.js", "Node.js", "Prisma", "MySQL", "Puppeteer", "Socket.io", "OpenAI", "Flutter"],
      summary:
        "The platform travel agencies use to sell and run Umrah trips, with the visa paperwork automated.",
      problem:
        "Travel agencies entered traveller, contract and package data into the Saudi Nusuk portal by hand.",
      built: [
        "The platform agencies use to sell and run Umrah trips: packages with Makkah and Madinah hotel stays, bookings with online payments, bed-level room assignment and visa documents, with traveller self-booking.",
        "Visa automation: AI passport reading fills traveller records, and a Puppeteer agent with a Chrome extension enters contracts, hotel agreements and packages into the Nusuk portal with live progress.",
      ],
      role: "Applied AI & Full-Stack Engineer at Trends Company. Created the platform.",
      outcomes: ["Entering a traveller takes a couple of minutes instead of an hour or more.", "Manual data entry into Nusuk replaced by automation."],
      flow: [
        "AI reads the passport",
        "Traveller record filled",
        "Puppeteer agent enters contracts, hotel agreements and packages into Nusuk",
        "Live progress for the agency",
      ],
    },
    data360: {
      slug: "data360",
      name: "Data360",
      tagline: "Self-service data quality and reporting platform",
      context: "Trends Company",
      url: "https://datalab360.io",
      stack: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "Snowflake", "Vercel", "GitLab CI/CD"],
      summary:
        "A workspace where business teams connect their sources, check data quality and publish Snowflake models, reports and dashboards without engineering help.",
      problem:
        "Business teams needed engineers every time they wanted to connect a source, trust a number or publish a report.",
      built: [
        "A workspace where teams connect their sources (Salesforce, Odoo, Dynamics, Sage, Google Drive), check data quality, model the data and publish Snowflake models, reports and dashboards.",
        "Auditable, reversible changes: source-to-report lineage, impact-ranked quality issues and versioned publishing with approval and rollback.",
        "A job engine with retries and idempotent scheduling for refreshes, quality checks and report delivery, running as an auto-scaling container.",
        "Read-only Snowflake roles, alerts and cost tracking (FinOps) with budgets; GitLab CI/CD pipelines, and every push validated against a fresh database before it goes live.",
      ],
      role: "Applied AI & Full-Stack Engineer at Trends Company. Built it as part of the team.",
      outcomes: [
        "Business teams publish reports and dashboards without engineering help.",
        "Every change can be traced from source to report and rolled back.",
      ],
      flow: [
        "Connect sources: Salesforce, Odoo, Dynamics, Sage, Google Drive",
        "Check data quality, issues ranked by impact",
        "Model the data",
        "Publish Snowflake models, reports and dashboards with approval",
        "Roll back any version",
      ],
      images: [
        { src: "/work/data360-report.webp", alt: "Data360 report page: units sold over time, units sold by city, and an export panel to download the data for Excel or as CSV (demo data).", width: 1440, height: 900, caption: "A published report with its refresh status and export to Excel or CSV (demo data)." },
        { src: "/work/data360-search.webp", alt: "Search palette over the data model: entities such as Customers, Online orders and Payment methods, and fields with their descriptions.", width: 1440, height: 900, title: "Search the data model", caption: "Every entity and field is documented and searchable, so business users find the right data themselves." },
      ],
    },
    revoluai: {
      slug: "revoluai",
      name: "RevoluAI",
      tagline: "Multi-tenant AI content SaaS",
      context: "Trends Company · Internship",
      period: "Dec 2023 – Jun 2024",
      stack: ["Laravel", "Flask", "OpenAI", "Claude", "Gemini", "Stripe", "Flutter"],
      summary:
        "An AI content SaaS for text, image, video, voice and custom chatbots, with Stripe subscriptions and team workspaces, used by real users.",
      problem: "Text, image, video, voice and chatbot tools, sold as one subscription with team workspaces.",
      built: [
        "A multi-tenant SaaS for AI text, image, video and voice generation and custom chatbots, with Stripe subscriptions and team workspaces (Laravel, Flask).",
        "Custom chatbots: retrieval-augmented generation (RAG) over users' own documents, tool-calling agents, prompt design and answer evaluation, on OpenAI, Claude and Gemini models.",
        "AiGraphy, a Flutter AI photo-editing app with face swap, background removal and automated moderation.",
      ],
      role: "Software Engineering Intern at Trends Company (final-year project). Built RevoluAI and AiGraphy.",
      outcomes: ["Used by real users.", "Chatbots answer from each user's own documents."],
      flow: ["User uploads documents", "Retrieval finds the relevant passages", "Agent calls tools when needed", "Model answers", "Answers evaluated"],
    },
    skywings: {
      slug: "skywings",
      name: "SkyWings",
      tagline: "Aviation training centre website and back office",
      context: "Freelance",
      period: "2025 – 2026",
      url: "https://skywings.com.tn",
      stack: ["PHP", "CodeIgniter", "MySQL", "Stripe", "PayPal"],
      summary: "The website and back office an aviation training centre runs on, in three languages.",
      problem: "An aviation training centre needed one platform for enrolment, event payments, attendance and recruiting.",
      built: [
        "Course enrolment and online event payments (Stripe, PayPal).",
        "Seat and attendance tracking for staff.",
        "A recruiting Kanban board that moves applicants from application to interview.",
        "The public website and back office, in three languages.",
      ],
      role: "Designed and delivered solo: took the client's requirements, refined them with the client and built the platform from scratch.",
      outcomes: ["Live at skywings.com.tn: the centre runs its enrolment, events and recruiting on it."],
      flow: ["Student enrols in a course", "Pays for events online", "Staff track seats and attendance", "Recruiters move applicants to interview"],
      images: [
        { src: "/work/skywings-home.webp", alt: "SkyWings home page: headline Your Gateway to the Aviation Industry, with buttons to explore programmes and contact the school.", width: 1440, height: 802, caption: "SkyWings public website, home page." },
      ],
    },
    "compta-air": {
      slug: "compta-air",
      name: "Compta-Air",
      tagline: "Marketplace for vetted accountants",
      context: "Freelance",
      period: "2025 – 2026",
      stack: ["Laravel", "MySQL", "Docker"],
      summary: "A three-language marketplace where companies find and hire vetted accountants.",
      problem: "Companies needed a safe way to find, hire and pay vetted accountants.",
      built: [
        "Service requests posted by firms, and proposals sent by verified experts.",
        "Milestones: each milestone the client signs off pays the expert's wallet and issues a signed PDF invoice.",
        "The whole marketplace in three languages, deployed with Docker.",
      ],
      role: "Created solo.",
      outcomes: ["Experts are paid milestone by milestone, with a signed PDF invoice each time."],
      flow: ["Company posts a service request", "Verified experts send proposals", "Client signs off a milestone", "Expert's wallet is paid", "Signed PDF invoice issued"],
      images: [
        {"src":"/work/compta-air-home.webp","alt":"Compta-Air home page: find your accountant in minutes, with a search by category and a link to post a mission.","width":1440,"height":900,"caption":"Compta-Air home page."},
        {"src":"/work/compta-air-jobs.webp","alt":"Missions page: filters by category, sub-category, skills and country, and mission cards with budget and proposals.","width":1440,"height":900,"title":"Missions board","caption":"Companies' missions with budget, level and proposals received."},
        {"src":"/work/compta-air-services.webp","alt":"Services page: fixed-price accounting services offered by verified experts.","width":1440,"height":900,"title":"Services","caption":"Fixed-price services offered by verified experts."},
      ],
    },
    "finova": {
      "slug": "finova",
      "name": "Finova",
      "tagline": "Practice management for accounting firms",
      "context": "Freelance",
      "period": "2026",
      "stack": [],
      "summary": "A practice-management platform for Tunisian accounting firms: client portal, tax calendar and filings, payroll, guided year-end and a Windows scanner app.",
      "problem": "Tunisian accounting firms needed one place for their clients' documents, tax filings, payroll and year-end closing.",
      "built": [
        "A client portal where clients send their documents and follow their file.",
        "A tax calendar and filings, client by client.",
        "Payroll for the firm's clients.",
        "A guided year-end closing.",
        "A Windows scanner app that sends scanned documents straight to the platform."
      ],
      "role": "Built alone.",
      "outcomes": [
        "One platform from client documents to year-end closing."
      ],
      "flow": [
        "Client sends documents",
        "Firm checks and books them",
        "Tax filings and payroll",
        "Guided year-end closing"
      ],
      "images": [
        {
          "src": "/work/finova-dashboard.webp",
          "alt": "Finova firm dashboard: decisions to take, overdue filings and the next 30 days of tax deadlines (demo data).",
          "width": 1440,
          "height": 900,
          "caption": "The firm's dashboard: what is overdue, what to decide and the next tax deadlines (demo data)."
        },
        {
          "src": "/work/finova-month.webp",
          "alt": "Month view, client by client: documents, entries, filing and payment status for October 2026.",
          "width": 1440,
          "height": 900,
          "title": "The month, client by client",
          "caption": "Each client's month on one line: documents, entries, filing, payment."
        },
        {
          "src": "/work/finova-declarations.webp",
          "alt": "Tax filings screen: monthly filings and withholding-tax certificates per client, with a button to prepare October filings.",
          "width": 1440,
          "height": 900,
          "title": "Tax calendar and filings",
          "caption": "Monthly filings and withholding-tax certificates, prepared per client."
        },
        {
          "src": "/work/finova-annual.webp",
          "alt": "Year-end closing for a client: checks to pass, financial statements to generate and a final validation step.",
          "width": 1440,
          "height": 900,
          "title": "Guided year-end",
          "caption": "Year-end closing as a checklist: checks, statements, validation."
        },
        {
          "src": "/work/finova-client-home.webp",
          "alt": "Client portal home: balance to pay, documents in progress, file status and a progress tracker.",
          "width": 1440,
          "height": 900,
          "title": "Client portal",
          "caption": "What the client sees: what to send, what is in progress, where the file stands."
        },
        {
          "src": "/work/finova-scanner.webp",
          "alt": "Scanner page: install the Finova Scanner Windows app, connect it, scan a stack and pick the client.",
          "width": 1440,
          "height": 900,
          "title": "Windows scanner app",
          "caption": "Documents scanned at the firm land in the right client's file."
        }
      ]
    },
    "construix-ai": {
      "slug": "construix-ai",
      "name": "CONSTRUIX AI",
      "tagline": "IFC building model quality control",
      "context": "Freelance",
      "period": "2026",
      "stack": [],
      "summary": "A browser tool that checks IFC building models, with a quality score, 3D defect viewer, clash detection and an optional AI assistant.",
      "problem": "BIM teams need to find defects and clashes in IFC models before they reach the site.",
      "built": [
        "A quality score for each IFC model, broken down by check.",
        "A 3D viewer that shows where each defect is.",
        "Clash detection between two models, for example plumbing against structure.",
        "An optional AI assistant."
      ],
      "role": "Built alone.",
      "outcomes": [
        "Runs in the browser: upload a model and get its score, defects and clashes."
      ],
      "flow": [
        "Upload an IFC model",
        "Quality checks and score",
        "Defects shown in 3D",
        "Clash detection between models"
      ],
      "images": [
        {
          "src": "/work/construix-quality.webp",
          "alt": "Model overview: quality score 80.9 out of 100 with completeness, consistency, geometry, metadata and standards bars, and a list of anomalies.",
          "width": 1425,
          "height": 900,
          "caption": "Quality score for a public sample model, with each anomaly listed."
        },
        {
          "src": "/work/construix-viewer.webp",
          "alt": "3D viewer: the building model in grey with defective walls listed and their properties shown on the right.",
          "width": 1440,
          "height": 900,
          "title": "3D defect viewer",
          "caption": "Each defect is found in the 3D model, with the element's properties."
        },
        {
          "src": "/work/construix-clashes.webp",
          "alt": "Clash detection between an HVAC model and a structure model: 3 clashes listed by element pair.",
          "width": 929,
          "height": 861,
          "title": "Clash detection",
          "caption": "Two models checked against each other, clashes listed by element pair."
        },
        {
          "src": "/work/construix-requirements.webp",
          "alt": "Requirements screen: fire-safety properties checked against an IDS requirements file, with failing walls listed.",
          "width": 1440,
          "height": 900,
          "title": "Requirement checks",
          "caption": "Models checked against a requirements file, with every failing element listed."
        }
      ]
    },
    "al-arab-labs": {
      "slug": "al-arab-labs",
      "name": "Al Arab Labs",
      "tagline": "Lab test booking platform and laboratory back office",
      "context": "Freelance · team project",
      "period": "2024",
      "url": "https://saleim.co",
      "stack": [
        "PHP",
        "Lumen",
        "MySQL"
      ],
      "summary": "The lab test booking platform and laboratory back office of a network in five cities in Saudi Arabia.",
      "problem": "A laboratory network in five cities needed online booking, payments and results connected to the national health system.",
      "built": [
        "The booking platform patients use and the laboratory back office.",
        "Automatic submissions to the HESN national health system.",
        "Three payment providers.",
        "Results that can be verified by QR code."
      ],
      "role": "Built with the team.",
      "outcomes": [
        "Submissions to HESN are automatic.",
        "Results can be verified by QR code."
      ],
      "flow": [
        "Patient books a test online",
        "Pays with one of three providers",
        "Lab processes the sample",
        "Result sent to HESN",
        "QR-verifiable result"
      ],
      "images": [
        {
          "src": "/work/al-arab-labs-home.webp",
          "alt": "Al Arab Labs website home page in Arabic, with a lab test banner and service categories.",
          "width": 1440,
          "height": 900,
          "caption": "Al Arab Labs public website, home page."
        },
        {
          "src": "/work/al-arab-labs-phone.webp",
          "alt": "Al Arab Labs home page on a phone, in Arabic.",
          "width": 780,
          "height": 1688,
          "title": "On mobile",
          "caption": "The booking site on a phone, in Arabic."
        }
      ]
    },
    "ceo-it": {
      "slug": "ceo-it",
      "name": "CEO-IT",
      "tagline": "Virtual accounting firm platform",
      "context": "Freelance",
      "period": "2025",
      "stack": [],
      "summary": "A platform for a virtual accounting firm, with a client portal, salary simulator and AI accounting assistant.",
      "problem": "A virtual accounting firm needed to serve its clients entirely online.",
      "built": [
        "A client portal for monthly uploads, official documents, reminders and messages.",
        "A salary simulator, gross to net and net to gross.",
        "An AI accounting assistant.",
        "The firm's back office: projects, tasks, clients and shared files."
      ],
      "role": "Built alone.",
      "outcomes": [
        "Clients send documents and follow their file online."
      ],
      "images": [
        {
          "src": "/work/ceo-it-client-portal.webp",
          "alt": "Client portal: monthly status with documents, official documents and alerts, recent reminders and the monthly upload form (test data).",
          "width": 1440,
          "height": 900,
          "caption": "The client portal: documents, alerts and the monthly upload (test data)."
        },
        {
          "src": "/work/ceo-it-calculator.webp",
          "alt": "Salary simulator: gross monthly salary of 2,500 TND with family situation, and the resulting social contributions, tax and net salary.",
          "width": 1440,
          "height": 900,
          "title": "Salary simulator",
          "caption": "Gross to net with family situation, contributions and tax."
        },
        {
          "src": "/work/ceo-it-home.webp",
          "alt": "CEO-IT home page: Votre cabinet de comptabilité virtuel à portée de clic, with buttons to join, chat with the AI expert and access TEJ.",
          "width": 1440,
          "height": 900,
          "title": "Public site",
          "caption": "The firm's public site, with the AI expert one click away."
        }
      ]
    },
    "layeqplus": {
      "slug": "layeqplus",
      "name": "LayeqPlus",
      "tagline": "Employee health-check portal",
      "context": "Freelance · team project",
      "period": "2024",
      "stack": [
        "Laravel",
        "MySQL"
      ],
      "summary": "A portal where companies in Saudi Arabia organise health checks for their employees.",
      "problem": "Companies had to re-key employee lists and appointments into the laboratory's system.",
      "built": [
        "Employee file import for each company.",
        "Online payment.",
        "Appointments created in the laboratory system with no re-keying."
      ],
      "role": "Built with the team.",
      "outcomes": [
        "Appointments are created in the lab system with no re-keying."
      ],
      "flow": [
        "Company imports its employee file",
        "Pays online",
        "Appointments created in the lab system"
      ],
      "images": [
        {
          "src": "/work/layeqplus-home.webp",
          "alt": "LayeqPlus website home page in Arabic: periodic health checks for employees.",
          "width": 1440,
          "height": 900,
          "caption": "LayeqPlus public website, home page."
        },
        {
          "src": "/work/layeqplus-services.webp",
          "alt": "Services section: required government checks, periodic employee checks and pre-employment tests.",
          "width": 1440,
          "height": 900,
          "title": "Services",
          "caption": "Government, periodic and pre-employment checks for companies."
        },
        {
          "src": "/work/layeqplus-sectors.webp",
          "alt": "Sectors section: petrochemicals, commercial transport and food delivery, among others.",
          "width": 1440,
          "height": 900,
          "title": "Sectors",
          "caption": "Packages organised by industry."
        }
      ]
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
        {"src":"/work/dgtec-catalogue.webp","alt":"Store catalogue: storage categories, filters and NAS products with prices in TND.","width":1440,"height":900,"title":"Catalogue","caption":"Catalogue search across storage, components and services."},
        {"src":"/work/dgtec-nas.webp","alt":"NAS servers page: filters by brand and format, and NAS products from QNAP, Synology and others.","width":1440,"height":900,"title":"NAS range","caption":"NAS servers filtered by brand, format and capacity."},
      ],
    },
  },
  experience: [
    {
      employer: "Trends Company",
      location: "Tunis, Tunisia",
      title: "Applied AI & Full-Stack Engineer",
      dates: "Aug 2024 – Present",
      points: [
        "Lead the agency's development team across its client portfolio: choose stacks, set architecture and API contracts, review pull requests and mentor 3 developers.",
        "RealSmile: architected and built the clear-aligner platform 3,000 doctors use across France, other European countries, Tunisia, Morocco and Algeria, with 5,000 patients and almost 8,000 cases; 8 user roles, 3 languages, 5 currencies and a Flutter patient app.",
        "UmrahDeals: automated the visa workflow, so entering a traveller takes a couple of minutes instead of an hour or more, with AI passport reading and a Puppeteer agent for the Saudi Nusuk portal.",
        "SmileDiag: a planning studio that turns a raw mouth scan into a fabrication-ready aligner plan, with neural tooth segmentation, automatic staging, and collision and bite analysis (Python, FastAPI, PyTorch, Three.js).",
        "Data360: built with the team a workspace where business teams connect Salesforce, Odoo, Dynamics, Sage and Google Drive, check data quality and publish Snowflake models and reports without engineering help.",
        "Own delivery from scoping to production and operations, with Grafana dashboards, Prometheus alerts, server hardening and tested backups.",
        "Also delivered Oxfam's gender-equality e-learning platform, a patient-records and booking platform for Clinique la Rose (Fastify, Prisma) and DataSafe, a cloud backup-monitoring service.",
      ],
    },
    {
      employer: "Self-employed (Upwork and client projects)",
      location: "Remote",
      title: "Freelance Full-Stack Developer",
      dates: "2022 – Present",
      points: [
        "BookNDish, founder (2026 – Present): designed and built single-handedly a multi-tenant restaurant SaaS in 9 languages, used by multiple venues, that replaces paper menus, phone orders and a separate till (Laravel, Vue 3, PostgreSQL, Redis, WebSockets, Docker).",
        "Awraqo (2026 – Present): built alone an AI invoice processing platform for accounting firms, with 98% field accuracy on a 46-page benchmark and reading time cut from 25–33 s to 5.5 s per page on plain CPU (Python, FastAPI, PaddleOCR, Celery, PostgreSQL, Next.js).",
        "Finova (2026): built alone a practice-management platform for Tunisian accounting firms: client portal, tax calendar and filings, payroll, guided year-end and a Windows scanner app.",
        "CONSTRUIX AI (2026): built alone a browser tool that checks IFC building models, with a quality score, 3D defect viewer, clash detection and an optional AI assistant.",
        "SkyWings (2025 – 2026): designed and delivered solo, from the client's requirements, the website and back office an aviation training centre runs on: course enrolment, event payments (Stripe, PayPal), attendance and recruitment, in three languages (PHP, CodeIgniter).",
        "Compta-Air (2025 – 2026): created solo a three-language marketplace where companies hire vetted accountants: each milestone the client signs off pays the expert's wallet and issues a signed PDF invoice (Laravel, Docker).",
        "CEO-IT (2025): built alone a platform for a virtual accounting firm, with a client portal, salary simulator and AI accounting assistant.",
        "Multi-organization e-learning SaaS (2025): set up and operated the AWS infrastructure of a quiz platform sold to schools and universities: VPC, EC2 Auto Scaling, load balancing, Lambda, API Gateway, RDS, Aurora, DynamoDB, S3, CloudFront, SQS, IAM and CloudWatch.",
        "Al Arab Labs, Saudi Arabia (2024): built with the team the lab test booking platform and laboratory back office of a network in five cities, with automatic submissions to the HESN national health system, three payment providers and QR-verifiable results (PHP, Lumen, MySQL).",
        "LayeqPlus, Saudi Arabia (2024): built with the team a portal where companies organise employee health checks, with file import, online payment and appointments created in the lab system with no re-keying (Laravel, MySQL).",
        "Design-to-code automation (2023): a Python tool that pulls screens from the Figma API and scaffolds a React Native (Expo) project, turning manual app setup into a repeatable script.",
        "DGTEC / IT-BAFA (2022 – 2023): joined as an intern and was retained as a freelancer; built an online store for enterprise servers and storage with quotations and a product configurator (Laravel, Livewire).",
        "Estateably, TestBox and Lumious (2022 – 2023): worked inside Estateably's team on its estate-administration platform, then on TestBox's website, and connected Stripe checkout to Lumious's automated pipeline.",
      ],
      links: [
        { label: "saleim.co (Al Arab Labs)", url: "https://saleim.co" },
        { label: "skywings.com.tn", url: "https://skywings.com.tn" },
        { label: "estateably.com", url: "https://www.estateably.com" },
        { label: "testbox.com", url: "https://www.testbox.com" },
      ],
    },
    {
      employer: "Trends Company",
      location: "Tunis, Tunisia",
      title: "Software Engineering Intern (final-year project)",
      dates: "Dec 2023 – Jun 2024",
      points: [
        "Built RevoluAI, a multi-tenant AI content platform (text, image, video, voice) with team workspaces and Stripe subscriptions, used by real users (Laravel, Flask).",
        "RevoluAI chatbots: retrieval-augmented generation (RAG) over users' own documents, tool-calling agents, prompt design and answer evaluation, on OpenAI, Claude and Gemini models.",
        "Built AiGraphy, a Flutter photo-editing app with AI face swap, background removal and automated moderation.",
      ],
    },
    {
      employer: "Medianet and CNI (National Computing Centre)",
      location: "Tunis, Tunisia",
      title: "Software Engineering Intern",
      dates: "2021 – 2023",
      points: [
        "Medianet (2023): developed an internal ERP that gives managers one place to plan projects and follow team workload, synced with the company's Odoo data (React, Node.js).",
        "CNI (2021): developed an e-learning platform for public-sector staff training (Laravel).",
      ],
    },
  ],
  skills: [
    { group: "Languages", items: ["TypeScript", "JavaScript", "Python", "PHP", "SQL", "Dart", "Bash"] },
    { group: "Frontend and mobile", items: ["React", "Next.js", "Vue 3", "Inertia", "Tailwind CSS", "Three.js", "Flutter"] },
    {
      group: "Backend",
      items: ["Node.js", "Fastify", "Express", "Laravel", "Python", "FastAPI", "Celery", "REST / OpenAPI", "WebSockets (Socket.io)"],
    },
    {
      group: "Architecture and methods",
      items: ["Multi-tenant SaaS", "API contracts", "Event and job queues", "Real-time systems", "Idempotent processing", "Role-based access", "Code review", "CI/CD with automatic rollback"],
    },
    { group: "Data", items: ["PostgreSQL", "MySQL", "MongoDB", "Redis", "Snowflake", "Prisma", "SQLAlchemy", "Data quality checks", "Lineage"] },
    {
      group: "Cloud and DevOps",
      items: ["AWS", "Google Cloud", "Docker", "Docker Compose", "Linux", "GitHub Actions", "GitLab CI/CD", "Nginx", "Prometheus", "Grafana", "Sentry"],
    },
    {
      group: "Applied AI and LLMs",
      items: ["OpenAI, Claude and Gemini APIs", "Retrieval-augmented generation (RAG)", "LLM agents and tool calling", "Prompt design", "Answer evaluation"],
    },
    {
      group: "Document AI and vision",
      items: ["OCR (PaddleOCR)", "Document extraction and validation", "Neural 3D tooth segmentation", "PyTorch", "TensorFlow Lite"],
    },
    { group: "Testing and security", items: ["Jest", "Vitest", "Pest", "pytest", "Playwright", "JWT / OAuth", "2FA", "Rate limiting", "Audit logging"] },
    { group: "AI-assisted development", items: ["Claude Code", "Codex"] },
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

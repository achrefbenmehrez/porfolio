import type { Content } from "./types";

// Traduction de en.ts (source : cv.md et la version française du CV). Aucun fait ajouté.
// Les intitulés de poste restent tels qu'écrits dans cv.md.
export const fr: Content = {
  meta: {
    title: "Achref Ben Mehrez · Ingénieur full-stack",
    description:
      "Ingénieur full-stack à Tunis. 4+ ans d'expérience et 15+ plateformes livrées en production pour la santé, la data, le voyage, la finance et l'hôtellerie-restauration, dont RealSmile, la plateforme d'aligneurs utilisée par 3 000 médecins.",
  },
  ui: {
    skip: "Aller au contenu",
    nav: { work: "Projets", experience: "Expérience", skills: "Compétences", contact: "Contact" },
    themeToggle: "Activer ou désactiver le mode sombre",
    languageName: "Français",
    switchTo: "English version",
    downloadCv: "Télécharger le CV (PDF)",
    contactMe: "Me contacter",
    sections: {
      work: "Projets sélectionnés",
      experience: "Expérience",
      skills: "Compétences",
      education: "Formation",
      languages: "Langues",
      contact: "Contact",
    },
    readCase: "Lire l'étude de cas",
    more: "Voir {n} de plus",
    cv: "CV",
    caseLabels: {
      problem: "Le problème",
      built: "Ce que j'ai construit",
      role: "Mon rôle",
      stack: "Stack",
      outcomes: "Résultats",
      flow: "Fonctionnement",
      visit: "Voir le site",
      back: "Tous les projets",
      next: "Étude de cas suivante",
      product: "Dans le produit",
    },
    contactLead:
      "Ouvert aux postes d'ingénieur full-stack. L'e-mail est le moyen le plus rapide de me joindre.",
    basedIn: "Basé à",
    stackLabel: "Technologies",
    footer: "Construit avec Next.js, généré statiquement.",
  },
  hero: {
    role: "Ingénieur full-stack · Web, Mobile, IA & DevOps",
    summary: [
      "Ingénieur full-stack avec 4+ ans d'expérience et 15+ plateformes livrées en production pour des clients de la santé, de la data, du voyage, de la finance et de l'hôtellerie-restauration.",
      "J'ai conçu l'architecture et développé RealSmile, la plateforme de traitement par aligneurs utilisée par 3 000 médecins en France, en Tunisie, au Maroc, en Algérie et dans d'autres pays européens.",
    ],
    focus: ["TypeScript", "Next.js", "Node.js", "Laravel", "Python", "Flutter", "DevOps"],
  },
  cases: {
    realsmile: {
      slug: "realsmile",
      images: [
        { src: "/work/realsmile-cases.webp", alt: "Liste des cas RealSmile : patients, dentiste et statut du traitement, de la soumission incomplète à l'approbation, la fabrication et l'expédition.", width: 632, height: 578, caption: "Chaque cas suit un même parcours : soumission, conception du plan, approbation, fabrication, expédition (données de test)." },
        { src: "/work/realsmile-invoices.webp", alt: "Liste des factures avec montants, reste à payer et statuts payé, partiellement payé et non payé.", width: 990, height: 625, title: "Facturation et paiements partiels", caption: "L'approbation déclenche la facture ; les cliniques peuvent payer en plusieurs fois et le reste à payer est suivi par facture." },
        { src: "/work/realsmile-app-future-smile.webp", alt: "Écran AI Future Smile de l'application patient : selfie guidé et aperçu du sourire après traitement, avec bouton Start.", width: 438, height: 830, title: "AI Future Smile (application Flutter)", caption: "Un selfie guidé devient une simulation avant/après que les cliniques utilisent pour convaincre les patients." },
        { src: "/work/realsmile-app-booking.webp", alt: "Parcours de réservation de l'application patient, étape 2 sur 4 : récapitulatif du rendez-vous, choix de la date et créneaux disponibles.", width: 438, height: 830, title: "Prise de rendez-vous", caption: "Les patients réservent une consultation au cabinet ou en ligne avec leur dentiste depuis l'application." },
      ],
      name: "RealSmile",
      tagline: "Plateforme de traitement par aligneurs",
      context: "Trends Digital",
      url: "https://realsmile.app",
      stack: ["Next.js", "Node.js", "Prisma", "MySQL", "Redis", "Socket.io", "Flutter", "Google Cloud"],
      summary:
        "La plateforme que 3 000 médecins, leurs laboratoires et leurs patients utilisent pour mener les traitements par aligneurs, du premier scan à l'expédition.",
      problem:
        "Les dentistes avaient besoin d'un outil unique pour mener les traitements par aligneurs de bout en bout, partagé avec les techniciens de laboratoire, l'administration, la finance, les commerciaux et les patients.",
      built: [
        "La plateforme qui fait fonctionner les traitements : le dentiste soumet un cas patient (scans buccaux 3D, photos, prescription), les techniciens de laboratoire et l'administration conçoivent le traitement, le dentiste approuve le plan 3D ou demande des modifications, et l'approbation déclenche automatiquement la facturation et la fabrication des aligneurs jusqu'à l'expédition.",
        "Facturation, paiements partiels, avoirs et relances de recouvrement automatisées.",
        "L'application patient Flutter : AI Future Smile transforme un selfie en simulation avant/après que les cliniques utilisent pour convaincre les patients, et un scan dentaire guidé en huit vues, avec IA embarquée (TensorFlow Lite) et guidage vocal, permet aux dentistes de suivre le traitement à distance, en plus du chat, des consultations vidéo et de la prise de rendez-vous.",
        "Chat en temps réel et appels vidéo (Socket.io, Redis, Agora), avec refresh tokens rotatifs, sessions par appareil révocables par l'utilisateur, journaux d'audit et limitation de débit.",
        "Mises en production automatisées avec GitHub Actions : chaque changement est testé et vérifié par rapport à la base de données, puis déployé sur Google Cloud avec contrôles de santé et rollback automatique. Sauvegardes quotidiennes avec tests de restauration, alertes et journalisation centralisée, plus tableaux de bord Grafana et alertes Prometheus.",
      ],
      role: "Lead Engineer & IT Team Lead chez Trends Digital. Conception de l'architecture et développement de la plateforme.",
      outcomes: [
        "Utilisée par 3 000 médecins en France, en Tunisie, au Maroc, en Algérie et dans d'autres pays européens.",
        "5 000 patients et près de 8 000 cas.",
        "8 rôles utilisateurs, 3 langues et 5 devises.",
        "Mises à jour sans interruption pour les cliniques.",
      ],
      flow: [
        "Le dentiste soumet un cas : scans buccaux 3D, photos, prescription",
        "Le laboratoire et l'administration conçoivent le traitement",
        "Le dentiste approuve le plan 3D ou demande des modifications",
        "L'approbation déclenche la facturation et la fabrication",
        "Expédition des aligneurs",
      ],
    },
    bookndish: {
      slug: "bookndish",
      images: [
        { src: "/work/bookndish-kitchen.webp", alt: "Écran cuisine : commandes ouvertes venant de la caisse, du QR, du téléphone, de WhatsApp et de la livraison, avec postes, places, services et minuteurs, dont une en retard.", width: 1440, height: 900, caption: "Écran cuisine en temps réel : toutes les sources de commande sur un écran, avec minuteur par ticket (données de démonstration)." },
        { src: "/work/bookndish-floor.webp", alt: "Plan de salle et terrasse avec le statut des tables, et un panneau des réservations à venir et de la liste d'attente.", width: 1440, height: 742, title: "Plan de salle et réservations", caption: "Statut des tables en direct par zone, avec les réservations à venir et la liste d'attente à côté du plan." },
        { src: "/work/bookndish-pos.webp", alt: "Caisse pour la table T10 : catégories et plats, choix de la place et du service, nouvelle tournée avec code promo et bouton d'envoi en cuisine.", width: 1440, height: 790, title: "Point de vente", caption: "Tournées par place et par service, codes promo et plats mis en attente sur l'addition avant l'envoi en cuisine." },
        { src: "/work/bookndish-qr.webp", alt: "Vue mobile du client : panier de commande QR avec trois plats et un bouton « Place order ».", width: 720, height: 900, title: "Commande par QR code", caption: "Les clients commandent depuis leur propre téléphone, à table." },
        { src: "/work/bookndish-inventory.webp", alt: "Écran des stocks : valeur du stock, ingrédients suivis, articles à surveiller, niveaux de stock avec seuils et derniers mouvements.", width: 1440, height: 900, title: "Stocks", caption: "Les niveaux de stock viennent d'un registre de mouvements : chaque livraison, vente, transfert et inventaire." },
      ],
      name: "BookNDish",
      tagline: "SaaS de gestion de restaurant",
      context: "Fondateur",
      url: "https://bookndish.com",
      stack: ["Laravel", "Vue 3", "Inertia", "PostgreSQL", "Redis", "WebSockets", "Docker"],
      summary:
        "Un produit multi-tenant en production qui réunit commandes, réservations, paiements et cuisine d'un restaurant dans un seul système.",
      problem:
        "Les restaurants jonglent entre menus papier, commandes par téléphone et caisse séparée.",
      built: [
        "Un seul système pour les remplacer : commande par QR code, réservations, paiement à table, point de vente, écran cuisine en temps réel, livraison, stocks et fidélité.",
        "La partie financière avec Stripe (terminaux de carte compris) et des passerelles régionales, partage d'addition, remboursements et sessions de caisse.",
        "Lecture des menus et des factures par IA, et connecteurs vers les systèmes de livraison, de comptabilité et d'hôtellerie.",
        "Un DevOps de niveau production : un pipeline GitHub Actions exécute l'analyse statique, la suite de tests complète, les parcours de paiement de bout en bout et un budget de performance, puis livre une image Docker avec sauvegarde de la base avant déploiement, contrôles de santé et rollback automatique.",
      ],
      role: "Fondateur. Conçu et développé seul.",
      outcomes: [
        "Utilisé dans 4 établissements.",
        "En production sur bookndish.com, en 9 langues.",
        "Chaque mise en production peut être livrée sans risque.",
      ],
      flow: [
        "Analyse statique",
        "Suite de tests complète",
        "Parcours de paiement de bout en bout",
        "Budget de performance",
        "Image Docker, sauvegarde de la base avant déploiement",
        "Contrôles de santé, rollback automatique",
      ],
    },
    "invoice-processing": {
      slug: "invoice-processing",
      images: [
        { src: "/work/invoice-review.webp", alt: "Écran de vérification : la facture fournisseur à gauche, les champs lus à droite (matricule fiscal, numéro, dates, totaux, TVA, droit de timbre) et un contrôle vert de cohérence des totaux.", width: 1176, height: 1180, caption: "Vérification : la facture à côté de ce qui a été lu, totaux et TVA contrôlés avant validation (données de démonstration)." },
        { src: "/work/invoice-duplicate.webp", alt: "Une facture scannée signalée comme copie d'un autre document, avec les champs lus encadrés sur le scan et les champs incertains marqués « Check ».", width: 1300, height: 680, title: "Détection des doublons", caption: "Un document qui ressemble à la copie d'un autre est signalé avant toute validation, et chaque champ incertain est marqué à vérifier." },
        { src: "/work/invoice-entry.webp", alt: "Écriture proposée pour la facture : comptes d'achats, de TVA déductible et fournisseur, colonnes débit et crédit, écriture équilibrée.", width: 1176, height: 860, title: "Écritures prêtes à comptabiliser", caption: "Chaque facture devient une écriture équilibrée sur les comptes du client, prête pour le logiciel comptable." },
        { src: "/work/invoice-exports.webp", alt: "Écran d'export : choix du client et de la période, boutons de téléchargement FEC, Sage 100, Cegid, Ciel, Odoo, CSV et récapitulatif de TVA.", width: 700, height: 570, title: "Exports", caption: "Les documents validés s'exportent par client et par période vers le logiciel comptable, sans jamais comptabiliser deux fois la même écriture." },
      ],
      name: "Plateforme de traitement de factures",
      tagline: "Automatisation de la comptabilité fournisseurs",
      context: "Projet personnel",
      stack: ["FastAPI", "Celery", "PaddleOCR", "Next.js", "PostgreSQL", "Redis", "Docker"],
      summary:
        "Une plateforme multi-tenant qui lit les factures, les contrôle et exporte des écritures prêtes à comptabiliser pour les cabinets comptables.",
      problem: "Les cabinets comptables saisissent les factures à la main.",
      built: [
        "Une plateforme multi-tenant qui lit les factures scannées et électroniques (Factur-X, UBL/Peppol), valide les totaux et la TVA, signale les doublons, les achemine pour approbation et exporte des écritures prêtes à comptabiliser pour Sage, Cegid, Odoo, QuickBooks et Xero.",
        "Un journal d'audit en ajout seul pour chaque action.",
        "Une stack Docker de 7 services avec HTTPS automatique, tests automatisés à chaque push, exécutions de bout en bout chaque nuit, image serveur durcie, sauvegardes nocturnes avec restaurations testées et supervision Sentry.",
      ],
      role: "Développé seul.",
      outcomes: [
        "98 % d'exactitude des champs sur un benchmark de 46 pages.",
        "Temps de lecture réduit de 25–33 s à 5,5 s par page sur simple CPU.",
        "Débit d'environ 20 pages par minute.",
      ],
      flow: [
        "Lecture de la facture scannée ou électronique",
        "Validation des totaux et de la TVA",
        "Détection des doublons",
        "Circuit d'approbation",
        "Export vers Sage, Cegid, Odoo, QuickBooks ou Xero",
      ],
    },
    smilediag: {
      slug: "smilediag",
      images: [
        { src: "/work/smilediag-plan.webp", alt: "Studio de planification SmileDiag : arcade supérieure en 3D avec attachements, schéma dentaire, résumé du plan et séquencement.", width: 1600, height: 900, caption: "Studio de planification : 28 aligneurs séquencés sur une frise, avec réglages dent par dent (cas de test)." },
        { src: "/work/smilediag-segmentation.webp", alt: "Scan de l'arcade supérieure, chaque dent segmentée dans sa couleur et numérotée selon la notation FDI.", width: 640, height: 540, title: "Segmentation neuronale des dents", caption: "Le scan buccal brut est séparé en dents et gencive, et chaque dent est numérotée." },
        { src: "/work/smilediag-compare.webp", alt: "Écran de comparaison : modèles d'étape SmileDiag contrôlés par rapport aux fichiers de la plateforme, carte des écarts ±1 mm sur l'arcade et tableaux par étape et par dent marqués conformes.", width: 1500, height: 780, title: "Contrôlé face à RealSmile", caption: "Les modèles d'étape exportés par SmileDiag sont comparés aux fichiers de la plateforme, étape par étape et dent par dent." },
      ],
      name: "SmileDiag",
      tagline: "SaaS de planification orthodontique 3D",
      context: "Trends Digital · premier client : RealSmile",
      stack: ["Python", "FastAPI", "PyTorch", "Next.js", "Three.js", "PostgreSQL", "Docker"],
      summary:
        "Un studio de planification qui transforme un scan buccal brut en plan d'aligneurs prêt à fabriquer.",
      problem:
        "Un scan buccal brut doit devenir un plan d'aligneurs prêt à fabriquer, et les dentistes doivent pouvoir le valider sans quitter leur plateforme.",
      built: [
        "Un studio de planification : segmentation neuronale des dents, mise en place et séquencement automatiques des mouvements dentaires, analyse des collisions et de l'occlusion, puis lignes de découpe et exports prêts à imprimer.",
        "L'intégration au flux RealSmile avec connexions, données de cas et versions de plan partagées, pour que les dentistes demandent des modifications et approuvent les plans sans quitter la plateforme.",
        "Une édition de bureau Windows (PySide6, VTK).",
        "Le déploiement sur un serveur Linux avec Docker Compose (proxy HTTPS, API, workers CPU et GPU, planificateur, base de données), pare-feu, supervision par contrôles de santé et sauvegardes nocturnes hors site.",
      ],
      role: "Lead Engineer & IT Team Lead chez Trends Digital. Développement du studio et de son déploiement.",
      outcomes: [
        "Les dentistes approuvent les plans sans quitter RealSmile.",
        "Le service se rétablit sans intervention manuelle.",
      ],
      flow: [
        "Scan buccal brut",
        "Segmentation neuronale des dents",
        "Mise en place et séquencement automatiques",
        "Analyse des collisions et de l'occlusion",
        "Lignes de découpe et exports prêts à imprimer",
      ],
    },
    umrahdeals: {
      slug: "umrahdeals",
      name: "UmrahDeals",
      tagline: "Plateforme de voyages Omra et automatisation des visas",
      context: "Trends Digital",
      stack: ["Next.js", "Node.js", "Prisma", "MySQL", "Puppeteer", "Socket.io", "OpenAI", "Flutter"],
      summary:
        "La plateforme que les agences de voyage utilisent pour vendre et gérer les voyages Omra, avec les démarches de visa automatisées.",
      problem:
        "Les agences saisissaient à la main les voyageurs, contrats et forfaits dans le portail saoudien Nusuk.",
      built: [
        "La plateforme des agences : forfaits avec séjours hôteliers à La Mecque et Médine, réservations avec paiement en ligne, attribution des chambres au lit près et documents de visa, avec réservation autonome par les voyageurs.",
        "L'automatisation des visas : la lecture des passeports par IA remplit les fiches voyageurs, et un agent Puppeteer avec une extension Chrome saisit contrats, accords hôteliers et forfaits dans le portail Nusuk avec suivi en direct.",
      ],
      role: "Lead Engineer & IT Team Lead chez Trends Digital. Création de la plateforme.",
      outcomes: ["La saisie manuelle dans Nusuk remplacée par l'automatisation."],
      flow: [
        "L'IA lit le passeport",
        "La fiche voyageur est remplie",
        "L'agent Puppeteer saisit contrats, accords hôteliers et forfaits dans Nusuk",
        "Suivi en direct pour l'agence",
      ],
    },
    dgtec: {
      slug: "dgtec",
      name: "DGTEC / IT-BAFA",
      tagline: "Boutique en ligne de serveurs et stockage d'entreprise",
      context: "Freelance",
      period: "oct. 2022 – oct. 2023",
      stack: ["Laravel", "Livewire", "MySQL", "JavaScript"],
      summary:
        "La boutique en ligne qui permet aux entreprises de configurer et d'acheter des serveurs et du stockage d'entreprise.",
      problem:
        "Les entreprises avaient besoin de configurer et d'acheter en ligne des serveurs et du stockage d'entreprise.",
      built: [
        "La boutique en ligne : recherche dans le catalogue, devis, configurateur NAS (baies, capacité, type de disque, marque), paiement et gestion des commandes.",
        "Le site vitrine d'IT-BAFA, construit sur WordPress avec du JavaScript et du CSS personnalisés.",
      ],
      role: "Arrivé comme stagiaire puis retenu en freelance.",
      outcomes: ["Retenu en freelance après le stage."],
      flow: ["Recherche dans le catalogue", "Configurateur NAS", "Devis", "Paiement", "Gestion des commandes"],
      images: [
        {
          src: "/work/dgtec.webp",
          alt: "Page d'accueil de la boutique DGTEC : barre de recherche, catégories stockage et serveurs, bannière pour des NAS préconfigurés.",
          width: 1351,
          height: 642,
          caption: "Boutique DGTEC, page d'accueil.",
        },
        {
          src: "/work/itbafa-site.webp",
          alt: "Page d'accueil du site IT-BAFA avec le titre « Votre Partenaire Idéal Pour Tous Vos Besoins IT ».",
          width: 1348,
          height: 644,
          caption: "Site vitrine d'IT-BAFA (WordPress).",
        },
      ],
    },
  },
  experience: [
    {
      employer: "Trends Digital",
      location: "Tunis, Tunisie",
      title: "Lead Engineer & IT Team Lead",
      dates: "Août 2024 – Présent",
      points: [
        "Dirige l'équipe de développement de l'agence sur l'ensemble de son portefeuille clients : choix des stacks, définition de l'architecture et des contrats d'API, revue des pull requests, accompagnement de 3 développeurs et responsabilité de la livraison, du cadrage à la production et à l'exploitation.",
        "RealSmile : conception de l'architecture et développement de la plateforme d'aligneurs utilisée par 3 000 médecins, avec 5 000 patients et près de 8 000 cas.",
        "SmileDiag : un studio de planification qui transforme un scan buccal brut en plan d'aligneurs prêt à fabriquer (Python, FastAPI, PyTorch, Three.js).",
        "Data360 : un espace de travail où les équipes métier connectent leurs sources (Salesforce, Odoo, Dynamics, Sage, Google Drive), contrôlent la qualité des données et publient modèles Snowflake, rapports et tableaux de bord sans l'aide des ingénieurs (Next.js, TypeScript, Prisma, PostgreSQL, Snowflake).",
        "UmrahDeals : la plateforme que les agences de voyage utilisent pour vendre et gérer les séjours Omra, avec lecture des passeports par IA et un agent Puppeteer qui a remplacé la saisie manuelle des visas.",
        "Livré la plateforme e-learning d'Oxfam sur l'égalité des genres, une plateforme de dossiers patients et de prise de rendez-vous pour la Clinique la Rose (Fastify, Prisma) et DataSafe, un service cloud de partage de fichiers et de supervision des sauvegardes avec alertes en cas d'échec.",
      ],
    },
    {
      employer: "Trends Digital",
      location: "Tunis, Tunisie · Projet de fin d'études",
      title: "Software Engineer",
      dates: "Déc. 2023 – Juin 2024",
      points: [
        "Développé RevoluAI, un SaaS multi-tenant de contenu IA utilisé par de vrais utilisateurs (texte, image, vidéo, voix et chatbots personnalisés) avec abonnements Stripe et espaces d'équipe, et AiGraphy, une application Flutter de retouche photo par IA avec échange de visages, suppression d'arrière-plan et modération automatisée (Laravel, Flask, Flutter).",
        "Chatbots personnalisés RevoluAI : génération augmentée par récupération (RAG) sur les documents des utilisateurs, agents avec appel d'outils, conception des prompts et évaluation des réponses, sur les modèles OpenAI, Claude et Gemini.",
      ],
    },
    {
      employer: "Freelance (Upwork & clients directs)",
      location: "À distance",
      title: "Freelance Full-Stack Developer",
      dates: "2022 – Présent",
      points: [
        "SkyWings (2025 – 2026) : recueilli les besoins d'une école de pilotage, affinés avec le client, puis développé seul sa plateforme de zéro, en trois langues (PHP, CodeIgniter) : inscription aux formations, paiement des événements en ligne, suivi des places et des présences et tableau Kanban de recrutement.",
        "Compta-Air (2025 – 2026) : créé seul une marketplace en trois langues où les entreprises engagent des experts-comptables vérifiés (Laravel, Docker) : demandes de service, propositions des experts, et validation par jalon qui crédite le portefeuille de l'expert et émet une facture PDF signée.",
        "SaaS e-learning multi-organisations (2025) : mise en place et exploitation de l'infrastructure AWS d'une plateforme de quiz vendue aux écoles et universités.",
        "DGTEC / IT-BAFA (oct. 2022 – oct. 2023) : boutique en ligne de serveurs et de stockage d'entreprise (Laravel, Livewire).",
        "Automatisation design-vers-code (2023) : un outil Python qui récupère les écrans via l'API Figma et génère un projet React Native (Expo).",
        "Estateably & TestBox (2022) : formulaires web, autocomplétion d'adresse et paiement sur la plateforme d'administration de successions d'Estateably, puis le site de comparaison de logiciels de TestBox.",
        "Lumious et clients Upwork (2022 – 2023) : paiement Stripe et API derrière un formulaire multi-étapes ; réengagé par un second client.",
      ],
    },
    {
      employer: "Stages",
      location: "Tunis, Tunisie",
      title: "Software Engineering Intern",
      dates: "2021 – 2023",
      points: [
        "Medianet (2023) : ERP interne pour planifier les projets et suivre la charge des équipes, synchronisé avec Odoo (React, Node.js).",
        "CNI, Centre National de l'Informatique (2021) : plateforme e-learning pour la formation des agents du secteur public (Laravel).",
      ],
    },
  ],
  skills: [
    { group: "Langages", items: ["TypeScript", "JavaScript", "PHP", "Python", "Dart", "SQL", "Bash"] },
    {
      group: "Frontend & Mobile",
      items: ["React", "Next.js", "Vue 3", "Tailwind CSS", "Three.js / React Three Fiber", "Flutter", "React Native (Expo)"],
    },
    {
      group: "Backend",
      items: ["Node.js", "Express", "Fastify", "Laravel", "Livewire", "CodeIgniter", "FastAPI", "Celery", "REST / OpenAPI", "Socket.io"],
    },
    {
      group: "Données",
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
      group: "IA & 3D",
      items: ["OpenAI", "Claude", "Gemini", "RAG", "Agents LLM (appel d'outils)", "Conception de prompts", "Évaluation de LLM", "PyTorch", "TensorFlow Lite", "OCR (PaddleOCR)", "Traitement de maillages 3D", "Puppeteer"],
    },
    { group: "Développement assisté par IA", items: ["Claude Code", "Codex"] },
    {
      group: "Qualité & Sécurité",
      items: ["Jest", "Vitest", "Pest", "pytest", "Playwright", "JWT / OAuth", "2FA", "Limitation de débit", "Journaux d'audit", "Stripe", "PayPal"],
    },
  ],
  education: [
    { degree: "Diplôme d'ingénieur, Architecture logicielle", school: "ESPRIT, Tunis", dates: "2021 – 2024" },
    { degree: "Licence en informatique", school: "ISI, Université de Tunis El Manar", dates: "2018 – 2021" },
  ],
  languages: [
    { name: "Arabe", level: "Langue maternelle" },
    { name: "Anglais", level: "C1" },
    { name: "Français", level: "B2" },
    { name: "Espagnol", level: "A2" },
    { name: "Allemand", level: "A1" },
  ],
};

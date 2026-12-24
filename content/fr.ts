import type { Content } from "./types";

// Traduction de en.ts (source : cv.md et la version française du CV). Aucun fait ajouté.
// Les intitulés de poste restent tels qu'écrits dans cv.md.
export const fr: Content = {
  meta: {
    title: "Achref Ben Mehrez · Ingénieur full-stack",
    description:
      "Ingénieur full-stack à Tunis, 4+ ans à concevoir et exploiter des logiciels en production pour la santé, le voyage, la finance et l'hôtellerie-restauration, dont RealSmile, utilisée par 3 000 médecins, et BookNDish, un SaaS de restauration que j'ai fondé.",
  },
  ui: {
    skip: "Aller au contenu",
    nav: { work: "Projets", experience: "Expérience", skills: "Compétences", contact: "Contact" },
    themeToggle: "Activer ou désactiver le mode sombre",
    languageName: "Français",
    switchTo: "English version",
    downloadCv: "Télécharger le CV (PDF)",
    downloadAiCv: "CV Ingénieur IA (PDF)",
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
    projectCount: "{n} projets, chacun avec son étude de cas.",
    more: "Voir {n} de plus",
    cv: "CV",
    caseLabels: {
      problem: "Le problème",
      built: "Ce que j'ai construit",
      role: "Mon rôle",
      stack: "Stack",
      outcomes: "Résultats",
      flow: "Fonctionnement",
      apps: "Liens",
      visit: "Voir le site",
      back: "Tous les projets",
      next: "Étude de cas suivante",
      product: "Dans le produit",
    },
    contactLead:
      "Ouvert aux postes d'ingénieur full-stack et IA appliquée. L'e-mail est le moyen le plus rapide de me joindre.",
    footer: "Construit avec Next.js, généré statiquement.",
  },
  hero: {
    role: "Ingénieur full-stack · TypeScript, React, Node.js, Laravel, Python",
    summary: [
      "Ingénieur full-stack avec plus de 4 ans d'expérience dans la conception, le développement et l'exploitation de plateformes web et mobiles dans la santé, la finance, le voyage et la restauration, de l'architecture, la modélisation des données et la conception d'API aux interfaces, paiements, intégrations, déploiement cloud, sécurité et supervision.",
      "Je transforme des besoins métier et des processus manuels lents en produits évolutifs. Ce travail a permis de porter une plateforme de santé à 3 000 médecins, d'atteindre 98 % d'exactitude des champs en extraction documentaire par IA, et de ramener une saisie manuelle d'une heure ou plus à quelques minutes.",
    ],
    focus: ["TypeScript", "React", "Node.js", "Laravel", "Python", "Flutter", "LLM", "DevOps"],
    now: {
      label: "En ce moment",
      items: [
        "Ingénieur IA appliquée & Full-Stack chez Trends Company, j'accompagne 3 développeurs",
        "RealSmile : 3 000 médecins, 5 000 patients, près de 8 000 cas",
        "Fondateur de BookNDish, utilisé par plusieurs établissements",
        "Tunis, Tunisie · anglais C1 · français B2",
      ],
    },
  },
  cases: {
    realsmile: {
      slug: "realsmile",
      images: [
        { src: "/work/realsmile-plan.webp", alt: "Plan de traitement 3D RealSmile : arcades supérieure et inférieure avec taquets à l'étape 36 sur 36, frise des étapes, tableau des mouvements par dent et schéma dentaire avec les plus grands mouvements en surbrillance. Les informations patient sont floutées.", width: 1672, height: 941, caption: "Le dentiste examine le plan de traitement 3D étape par étape : 36 aligneurs sur environ 16,6 mois, avec le mouvement de chaque dent en millimètres et en degrés (informations patient floutées)." },
        { src: "/work/realsmile-compare.webp", alt: "Vue avant/après du plan 3D, avec un panneau d'édition pour une dent : pas mésial, vestibulaire, extrusion, angulation, rotation et torque, et une alerte de chevauchement entre les dents 21 et 22.", width: 1672, height: 941, title: "Comparer et modifier le plan", caption: "Un curseur avant/après sur le modèle 3D, et des modifications par dent vérifiées contre les collisions au moment où elles sont faites." },
        { src: "/work/realsmile-ipr.webp", alt: "Plan 3D avec les valeurs de réduction interproximale entre les dents et un graphique de séquencement indiquant, pour chaque dent, à quel aligneur chaque mouvement a lieu.", width: 1672, height: 941, title: "Stripping (IPR) et séquencement", caption: "Où et combien d'émail réduire entre les dents, et quel aligneur déplace quelle dent." },
        { src: "/work/realsmile-tracking.webp", alt: "Liste de suivi des traitements : pour chaque patient, une rangée d'aligneurs numérotés colorés selon leur statut, les scans à vérifier et un bouton QR codes. Les noms des patients et des docteurs sont floutés.", width: 1672, height: 941, title: "Suivi des traitements", caption: "La série d'aligneurs de chaque patient d'un coup d'œil, avec les scans à distance en attente de vérification par le dentiste (noms floutés)." },
        { src: "/work/realsmile-ai.webp", alt: "Page RealSmile AI : déposer une photo du sourire, avec des exemples de bonnes et de mauvaises photos, puis créer ou sélectionner le patient.", width: 1440, height: 900, title: "RealSmile AI sur le web", caption: "Une photo du sourire suffit à lancer la simulation, avec des conseils pour une photo exploitable." },
        { src: "/work/realsmile-invoices.webp", alt: "Liste des factures avec montants, reste à payer et statuts payé, partiellement payé et non payé.", width: 990, height: 625, title: "Facturation et paiements partiels", caption: "L'approbation déclenche la facture ; les cliniques peuvent payer en plusieurs fois et le reste à payer est suivi par facture." },
        { src: "/work/realsmile-app-future-smile.webp", alt: "Écran AI Future Smile de l'application patient : selfie guidé et aperçu du sourire après traitement, avec bouton Start.", width: 438, height: 830, title: "AI Future Smile (application Flutter)", caption: "Un selfie guidé devient une simulation avant/après que les cliniques utilisent pour convaincre les patients." },
        { src: "/work/realsmile-app-booking.webp", alt: "Parcours de réservation de l'application patient, étape 2 sur 4 : récapitulatif du rendez-vous, choix de la date et créneaux disponibles.", width: 438, height: 830, title: "Prise de rendez-vous", caption: "Les patients réservent une consultation au cabinet ou en ligne avec leur dentiste depuis l'application." },
        { src: "/work/realsmile-cases.webp", alt: "Liste des cas RealSmile : patients, dentiste et statut du traitement, de la soumission incomplète à l'approbation, la fabrication et l'expédition.", width: 632, height: 578, title: "Un seul parcours pour chaque cas", caption: "Chaque cas suit un même parcours : soumission, conception du plan, approbation, fabrication, expédition (données de test)." },
      ],
      name: "RealSmile",
      tagline: "Plateforme de traitement par aligneurs",
      context: "Trends Company",
      url: "https://realsmile.app",
      links: [
        { group: "Realsmile (administration)", label: "Google Play", url: "https://play.google.com/store/apps/details?id=fr.realsmileapp.app" },
        { group: "Realsmile (administration)", label: "App Store", url: "https://apps.apple.com/tn/app/realsmile/id6504677228" },
        { group: "My RealSmile (praticiens et patients)", label: "Google Play", url: "https://play.google.com/store/apps/details?id=com.realsmile.dental" },
        { group: "My RealSmile (praticiens et patients)", label: "App Store", url: "https://apps.apple.com/ca/app/my-realsmile/id6746574057" },
      ],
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
        "Mises en production automatisées avec GitHub Actions : chaque changement est testé et vérifié par rapport à la base de données, puis déployé sur Google Cloud avec contrôles de santé et rollback automatique. Sauvegardes quotidiennes avec tests de restauration, alertes et journalisation centralisée.",
        "Exploitation : tableaux de bord Grafana et alertes Prometheus, durcissement des serveurs (pare-feu, fail2ban, limitation de débit).",
      ],
      role: "Ingénieur IA appliquée & Full-Stack chez Trends Company. Conception de l'architecture et développement de la plateforme.",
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
      period: "2026 – Présent",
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
        "Utilisé par plusieurs établissements.",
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
        {"src":"/work/awraqo-bank.webp","alt":"Écran Banque : import du relevé, paiements rapprochés des pièces, lignes à traiter et contrôle du solde par rapport aux livres (données de démonstration).","width":1440,"height":900,"title":"Rapprochement bancaire","caption":"Les lignes bancaires rapprochées des pièces ; ce qui reste est signalé (données de démonstration)."},
        {"src":"/work/awraqo-deadlines.webp","alt":"Échéances fiscales de novembre 2026 : déclarations mensuelles et certificats de retenue à la source par client, avec boutons « Marquer fait ».","width":1440,"height":900,"title":"Échéances fiscales","caption":"Déclarations mensuelles et certificats de retenue à la source, client par client."},
        {"src":"/work/awraqo-exports.webp","alt":"Écran Exports : écritures d'une période, récapitulatif TVA, journal de banque et certificats de retenue à la source au format importé par TEJ.","width":1440,"height":900,"title":"Exports et certificats","caption":"Écritures, récapitulatif TVA et certificats de retenue prêts pour le logiciel comptable et TEJ."},
      ],
      name: "Awraqo",
      tagline: "Traitement de factures par IA pour les cabinets comptables",
      links: [{ label: "Démo publique sur GitHub (données synthétiques)", url: "https://github.com/achrefbenmehrez/invoice-pipeline-demo" }],
      context: "Freelance",
      period: "2026 – Présent",
      stack: ["FastAPI", "Celery", "PaddleOCR", "Next.js", "PostgreSQL", "Redis", "Docker"],
      summary:
        "Une plateforme multi-tenant qui lit les factures, les contrôle, rapproche les relevés bancaires et exporte des écritures prêtes à comptabiliser pour les cabinets comptables.",
      problem: "Les cabinets comptables saisissent les factures à la main.",
      built: [
        "Une plateforme multi-tenant qui lit les factures scannées et électroniques (Factur-X, UBL/Peppol), valide les totaux et la TVA, signale les doublons, les achemine pour approbation et exporte des écritures prêtes à comptabiliser pour Sage, Cegid, Odoo, QuickBooks et Xero.",
        "Rapprochement des relevés bancaires, et préparation des déclarations de TVA et des certificats de retenue à la source.",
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
      context: "Trends Company · premier client : RealSmile",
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
      role: "Ingénieur IA appliquée & Full-Stack chez Trends Company. Développement du studio et de son déploiement.",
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
      tagline: "Automatisation des visas par IA et plateforme de voyages Omra",
      context: "Trends Company",
      stack: ["Next.js", "Node.js", "Prisma", "MySQL", "Puppeteer", "Socket.io", "OpenAI", "Flutter"],
      summary:
        "La plateforme que les agences de voyage utilisent pour vendre et gérer les voyages Omra, avec les démarches de visa automatisées.",
      problem:
        "Les agences saisissaient à la main les voyageurs, contrats et forfaits dans le portail saoudien Nusuk.",
      built: [
        "La plateforme des agences : forfaits avec séjours hôteliers à La Mecque et Médine, réservations avec paiement en ligne, attribution des chambres au lit près et documents de visa, avec réservation autonome par les voyageurs.",
        "L'automatisation des visas : la lecture des passeports par IA remplit les fiches voyageurs, et un agent Puppeteer avec une extension Chrome saisit contrats, accords hôteliers et forfaits dans le portail Nusuk avec suivi en direct.",
      ],
      role: "Ingénieur IA appliquée & Full-Stack chez Trends Company. Création de la plateforme.",
      outcomes: ["La saisie d'un voyageur prend quelques minutes au lieu d'une heure ou plus.", "La saisie manuelle dans Nusuk remplacée par l'automatisation."],
      flow: [
        "L'IA lit le passeport",
        "La fiche voyageur est remplie",
        "L'agent Puppeteer saisit contrats, accords hôteliers et forfaits dans Nusuk",
        "Suivi en direct pour l'agence",
      ],
    },
    data360: {
      slug: "data360",
      name: "Data360",
      tagline: "Plateforme de qualité des données et de reporting en libre-service",
      context: "Trends Company",
      url: "https://datalab360.io",
      stack: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "Snowflake", "Vercel", "GitLab CI/CD"],
      summary:
        "Un espace de travail où les équipes métier connectent leurs sources, contrôlent la qualité des données et publient modèles Snowflake, rapports et tableaux de bord sans l'aide des ingénieurs.",
      problem:
        "Les équipes métier avaient besoin des ingénieurs pour connecter une source, se fier à un chiffre ou publier un rapport.",
      built: [
        "Un espace où les équipes connectent leurs sources (Salesforce, Odoo, Dynamics, Sage, Google Drive), contrôlent la qualité des données, les modélisent et publient modèles Snowflake, rapports et tableaux de bord.",
        "Des changements traçables et réversibles : lignage de la source au rapport, problèmes de qualité classés par impact et publication versionnée avec approbation et rollback.",
        "Un moteur de tâches avec reprises et planification idempotente pour les rafraîchissements, les contrôles qualité et l'envoi des rapports, exécuté dans un conteneur à mise à l'échelle automatique.",
        "Rôles Snowflake en lecture seule, alertes et suivi des coûts (FinOps) avec budgets ; pipelines GitLab CI/CD, et chaque push validé sur une base de données neuve avant la mise en ligne.",
      ],
      role: "Ingénieur IA appliquée & Full-Stack chez Trends Company. Développé au sein de l'équipe.",
      outcomes: [
        "Les équipes métier publient rapports et tableaux de bord sans l'aide des ingénieurs.",
        "Chaque changement est traçable de la source au rapport, et réversible.",
      ],
      flow: [
        "Connexion des sources : Salesforce, Odoo, Dynamics, Sage, Google Drive",
        "Contrôle qualité, problèmes classés par impact",
        "Modélisation des données",
        "Publication des modèles, rapports et tableaux de bord avec approbation",
        "Rollback de n'importe quelle version",
      ],
      images: [
        { src: "/work/data360-report.webp", alt: "Page de rapport Data360 : unités vendues dans le temps, unités vendues par ville et panneau d'export pour télécharger les données pour Excel ou en CSV (données de démonstration).", width: 1440, height: 900, caption: "Un rapport publié, avec son état de rafraîchissement et l'export vers Excel ou CSV (données de démonstration)." },
        { src: "/work/data360-search.webp", alt: "Palette de recherche dans le modèle de données : entités comme Customers, Online orders et Payment methods, et champs avec leur description.", width: 1440, height: 900, title: "Rechercher dans le modèle de données", caption: "Chaque entité et chaque champ est documenté et cherchable, pour que les utilisateurs métier trouvent seuls la bonne donnée." },
      ],
    },
    revoluai: {
      slug: "revoluai",
      name: "RevoluAI",
      tagline: "SaaS multi-tenant de contenu IA",
      context: "Trends Company · Stage",
      period: "Déc. 2023 – Juin 2024",
      stack: ["Laravel", "Flask", "OpenAI", "Claude", "Gemini", "Stripe", "Flutter"],
      summary:
        "Un SaaS de contenu IA pour le texte, l'image, la vidéo, la voix et les chatbots personnalisés, avec abonnements Stripe et espaces d'équipe, utilisé par de vrais utilisateurs.",
      problem: "Des outils de texte, d'image, de vidéo, de voix et de chatbots, vendus en un seul abonnement avec espaces d'équipe.",
      built: [
        "Un SaaS multi-tenant de génération de texte, d'image, de vidéo et de voix par IA et de chatbots personnalisés, avec abonnements Stripe et espaces d'équipe (Laravel, Flask).",
        "Chatbots personnalisés : génération augmentée par récupération (RAG) sur les documents des utilisateurs, agents avec appel d'outils, conception des prompts et évaluation des réponses, sur les modèles OpenAI, Claude et Gemini.",
        "AiGraphy, une application Flutter de retouche photo par IA avec échange de visages, suppression d'arrière-plan et modération automatisée.",
      ],
      role: "Stagiaire en ingénierie logicielle chez Trends Company (projet de fin d'études). Développement de RevoluAI et d'AiGraphy.",
      outcomes: ["Utilisé par de vrais utilisateurs.", "Les chatbots répondent à partir des documents de chaque utilisateur."],
      flow: ["L'utilisateur dépose ses documents", "La recherche retrouve les passages utiles", "L'agent appelle des outils si besoin", "Le modèle répond", "Les réponses sont évaluées"],
    },
    skywings: {
      slug: "skywings",
      name: "SkyWings",
      tagline: "Site web et back-office d'un centre de formation aéronautique",
      context: "Freelance",
      period: "2025 – 2026",
      url: "https://skywings.com.tn",
      stack: ["PHP", "CodeIgniter", "MySQL", "Stripe", "PayPal"],
      summary: "Le site web et le back-office sur lesquels fonctionne un centre de formation aéronautique, en trois langues.",
      problem: "Un centre de formation aéronautique avait besoin d'une seule plateforme pour les inscriptions, le paiement des événements, les présences et le recrutement.",
      built: [
        "Inscription aux formations et paiement des événements en ligne (Stripe, PayPal).",
        "Suivi des places et des présences pour le personnel.",
        "Un tableau Kanban de recrutement qui fait avancer les candidats de la candidature à l'entretien.",
        "Le site public et le back-office, en trois langues.",
      ],
      role: "Conçu et livré seul : recueil des besoins, affinés avec le client, puis développement de la plateforme de zéro.",
      outcomes: ["En ligne sur skywings.com.tn : le centre y gère ses inscriptions, ses événements et son recrutement."],
      flow: ["L'élève s'inscrit à une formation", "Il paie les événements en ligne", "Le personnel suit places et présences", "Les recruteurs font avancer les candidats"],
      images: [
        { src: "/work/skywings-home.webp", alt: "Page d'accueil SkyWings : titre Your Gateway to the Aviation Industry, avec des boutons pour découvrir les programmes et contacter l'école.", width: 1440, height: 802, caption: "Site public SkyWings, page d'accueil." },
      ],
    },
    "compta-air": {
      slug: "compta-air",
      name: "Compta-Air",
      tagline: "Marketplace d'experts-comptables vérifiés",
      context: "Freelance",
      period: "2025 – 2026",
      stack: ["Laravel", "MySQL", "Docker"],
      summary: "Une marketplace en trois langues où les entreprises trouvent et engagent des experts-comptables vérifiés.",
      problem: "Les entreprises avaient besoin d'un moyen sûr de trouver, d'engager et de payer des experts-comptables vérifiés.",
      built: [
        "Demandes de service publiées par les entreprises, et propositions envoyées par les experts vérifiés.",
        "Jalons : chaque jalon validé par le client crédite le portefeuille de l'expert et émet une facture PDF signée.",
        "Toute la marketplace en trois langues, déployée avec Docker.",
      ],
      role: "Créé seul.",
      outcomes: ["Les experts sont payés jalon par jalon, avec une facture PDF signée à chaque fois."],
      flow: ["L'entreprise publie une demande", "Les experts vérifiés envoient des propositions", "Le client valide un jalon", "Le portefeuille de l'expert est crédité", "Une facture PDF signée est émise"],
      images: [
        {"src":"/work/compta-air-home.webp","alt":"Page d'accueil Compta-Air : trouvez votre expert-comptable en quelques minutes, avec recherche par catégorie et lien pour publier une mission.","width":1440,"height":900,"caption":"Page d'accueil de Compta-Air."},
        {"src":"/work/compta-air-jobs.webp","alt":"Page Missions : filtres par catégorie, sous-catégorie, compétences et pays, et fiches de mission avec budget et propositions.","width":1440,"height":900,"title":"Tableau des missions","caption":"Les missions des entreprises avec budget, niveau et propositions reçues."},
        {"src":"/work/compta-air-services.webp","alt":"Page Prestations : prestations comptables à prix fixe proposées par des experts vérifiés.","width":1440,"height":900,"title":"Prestations","caption":"Des prestations à prix fixe proposées par des experts vérifiés."},
      ],
    },
    "finova": {
      "slug": "finova",
      "name": "Finova",
      "tagline": "Gestion de cabinet pour experts-comptables",
      "context": "Freelance",
      "period": "2026",
      "stack": [],
      "summary": "Une plateforme de gestion pour les cabinets d'expertise comptable tunisiens : portail client, calendrier et déclarations fiscales, paie, clôture annuelle guidée et une application de numérisation Windows.",
      "problem": "Les cabinets comptables tunisiens avaient besoin d'un seul outil pour les pièces de leurs clients, les déclarations, la paie et la clôture annuelle.",
      "built": [
        "Un portail où les clients envoient leurs pièces et suivent leur dossier.",
        "Un calendrier fiscal et les déclarations, client par client.",
        "La paie des clients du cabinet.",
        "Une clôture annuelle guidée.",
        "Une application de numérisation Windows qui envoie les pièces scannées directement dans la plateforme."
      ],
      "role": "Développé seul.",
      "outcomes": [
        "Une seule plateforme, des pièces du client à la clôture annuelle."
      ],
      "flow": [
        "Le client envoie ses pièces",
        "Le cabinet les contrôle et les comptabilise",
        "Déclarations et paie",
        "Clôture annuelle guidée"
      ],
      "images": [
        {
          "src": "/work/finova-dashboard.webp",
          "alt": "Tableau de bord du cabinet Finova : décisions à prendre, déclarations en retard et échéances fiscales des 30 prochains jours (données de démonstration).",
          "width": 1440,
          "height": 900,
          "caption": "Le tableau de bord du cabinet : retards, décisions et prochaines échéances (données de démonstration)."
        },
        {
          "src": "/work/finova-month.webp",
          "alt": "Vue du mois, client par client : pièces, écritures, déclaration et paiement pour octobre 2026.",
          "width": 1440,
          "height": 900,
          "title": "Le mois, client par client",
          "caption": "Le mois de chaque client sur une ligne : pièces, écritures, déclaration, paiement."
        },
        {
          "src": "/work/finova-declarations.webp",
          "alt": "Déclarations fiscales : déclarations mensuelles et certificats de retenue à la source par client, avec un bouton pour préparer les déclarations d'octobre.",
          "width": 1440,
          "height": 900,
          "title": "Calendrier et déclarations",
          "caption": "Déclarations mensuelles et certificats de retenue à la source, préparés par client."
        },
        {
          "src": "/work/finova-annual.webp",
          "alt": "Clôture de l'exercice d'un client : contrôles à passer, états financiers à générer et validation finale.",
          "width": 1440,
          "height": 900,
          "title": "Clôture annuelle guidée",
          "caption": "La clôture comme une liste : contrôles, états financiers, validation."
        },
        {
          "src": "/work/finova-client-home.webp",
          "alt": "Accueil du portail client : solde à payer, documents en cours, statut du dossier et suivi d'avancement.",
          "width": 1440,
          "height": 900,
          "title": "Portail client",
          "caption": "Ce que voit le client : quoi envoyer, ce qui est en cours, où en est le dossier."
        },
        {
          "src": "/work/finova-scanner.webp",
          "alt": "Page Scanner : installer l'application Windows Finova Scanner, la connecter, numériser une pile et choisir le client.",
          "width": 1440,
          "height": 900,
          "title": "Application de numérisation",
          "caption": "Les pièces scannées au cabinet arrivent dans le bon dossier client."
        }
      ]
    },
    "construix-ai": {
      "slug": "construix-ai",
      "name": "CONSTRUIX AI",
      "tagline": "Contrôle qualité des maquettes BIM IFC",
      "context": "Freelance",
      "period": "2026",
      "stack": [],
      "summary": "Un outil web qui contrôle les maquettes BIM IFC, avec score de qualité, visualiseur 3D des défauts, détection des conflits et un assistant IA optionnel.",
      "problem": "Les équipes BIM doivent repérer défauts et conflits dans les maquettes IFC avant qu'ils n'arrivent sur le chantier.",
      "built": [
        "Un score de qualité pour chaque maquette IFC, détaillé par contrôle.",
        "Un visualiseur 3D qui montre où se trouve chaque défaut.",
        "La détection des conflits entre deux maquettes, par exemple fluides contre structure.",
        "Un assistant IA optionnel."
      ],
      "role": "Développé seul.",
      "outcomes": [
        "Fonctionne dans le navigateur : on importe une maquette et on obtient son score, ses défauts et ses conflits."
      ],
      "flow": [
        "Import d'une maquette IFC",
        "Contrôles et score de qualité",
        "Défauts affichés en 3D",
        "Détection des conflits entre maquettes"
      ],
      "images": [
        {
          "src": "/work/construix-quality.webp",
          "alt": "Vue d'ensemble de la maquette : score de qualité de 80,9 sur 100 avec complétude, cohérence, géométrie, métadonnées et normes, et la liste des anomalies.",
          "width": 1425,
          "height": 900,
          "caption": "Score de qualité d'une maquette d'exemple publique, avec chaque anomalie listée."
        },
        {
          "src": "/work/construix-viewer.webp",
          "alt": "Visualiseur 3D : le bâtiment en gris, les murs défectueux listés et leurs propriétés à droite.",
          "width": 1440,
          "height": 900,
          "title": "Visualiseur 3D des défauts",
          "caption": "Chaque défaut retrouvé dans la maquette 3D, avec les propriétés de l'élément."
        },
        {
          "src": "/work/construix-clashes.webp",
          "alt": "Détection des conflits entre une maquette CVC et une maquette structure : 3 conflits listés par paire d'éléments.",
          "width": 929,
          "height": 861,
          "title": "Détection des conflits",
          "caption": "Deux maquettes confrontées, conflits listés par paire d'éléments."
        },
        {
          "src": "/work/construix-requirements.webp",
          "alt": "Exigences : propriétés de sécurité incendie vérifiées par rapport à un fichier d'exigences IDS, avec les murs non conformes listés.",
          "width": 1440,
          "height": 900,
          "title": "Contrôle des exigences",
          "caption": "Maquettes vérifiées par rapport à un fichier d'exigences, chaque élément non conforme listé."
        }
      ]
    },
    "al-arab-labs": {
      "slug": "al-arab-labs",
      "name": "Al Arab Labs",
      "tagline": "Réservation d'analyses et back-office laboratoire",
      "context": "Freelance · projet d'équipe",
      "period": "2024",
      "url": "https://saleim.co",
      "stack": [
        "PHP",
        "Lumen",
        "MySQL"
      ],
      "summary": "La plateforme de réservation d'analyses et le back-office laboratoire d'un réseau présent dans cinq villes d'Arabie saoudite.",
      "problem": "Un réseau de laboratoires dans cinq villes avait besoin de réservation en ligne, de paiements et de résultats reliés au système national de santé.",
      "built": [
        "La plateforme de réservation pour les patients et le back-office du laboratoire.",
        "L'envoi automatique au système national de santé HESN.",
        "Trois prestataires de paiement.",
        "Des résultats vérifiables par QR code."
      ],
      "role": "Développé avec l'équipe.",
      "outcomes": [
        "Les envois au HESN sont automatiques.",
        "Les résultats sont vérifiables par QR code."
      ],
      "flow": [
        "Le patient réserve une analyse en ligne",
        "Il paie via l'un des trois prestataires",
        "Le laboratoire traite l'échantillon",
        "Résultat envoyé au HESN",
        "Résultat vérifiable par QR code"
      ],
      "images": [
        {
          "src": "/work/al-arab-labs-home.webp",
          "alt": "Page d'accueil du site Al Arab Labs en arabe, avec une bannière d'analyses et les catégories de services.",
          "width": 1440,
          "height": 900,
          "caption": "Site public d'Al Arab Labs, page d'accueil."
        },
        {
          "src": "/work/al-arab-labs-phone.webp",
          "alt": "Page d'accueil d'Al Arab Labs sur téléphone, en arabe.",
          "width": 780,
          "height": 1688,
          "title": "Sur mobile",
          "caption": "Le site de réservation sur téléphone, en arabe."
        }
      ]
    },
    "ceo-it": {
      "slug": "ceo-it",
      "name": "CEO-IT",
      "tagline": "Plateforme de cabinet comptable virtuel",
      "context": "Freelance",
      "period": "2025",
      "stack": [],
      "summary": "Une plateforme pour un cabinet comptable virtuel, avec portail client, simulateur de salaire et assistant comptable IA.",
      "problem": "Un cabinet comptable virtuel avait besoin de servir ses clients entièrement en ligne.",
      "built": [
        "Un portail client pour les envois mensuels, les documents officiels, les rappels et les messages.",
        "Un simulateur de salaire, du brut au net et du net au brut.",
        "Un assistant comptable IA.",
        "Le back-office du cabinet : projets, tâches, clients et fichiers partagés."
      ],
      "role": "Développé seul.",
      "outcomes": [
        "Les clients envoient leurs pièces et suivent leur dossier en ligne."
      ],
      "images": [
        {
          "src": "/work/ceo-it-client-portal.webp",
          "alt": "Portail client : statut du mois avec documents, documents officiels et alertes, rappels récents et formulaire d'envoi mensuel (données de test).",
          "width": 1440,
          "height": 900,
          "caption": "Le portail client : documents, alertes et envoi mensuel (données de test)."
        },
        {
          "src": "/work/ceo-it-calculator.webp",
          "alt": "Simulateur de salaire : salaire brut mensuel de 2 500 TND avec situation familiale, et cotisations, impôt et salaire net calculés.",
          "width": 1440,
          "height": 900,
          "title": "Simulateur de salaire",
          "caption": "Du brut au net avec situation familiale, cotisations et impôt."
        },
        {
          "src": "/work/ceo-it-home.webp",
          "alt": "Page d'accueil CEO-IT : Votre cabinet de comptabilité virtuel à portée de clic, avec boutons pour rejoindre, discuter avec l'expert IA et accéder à TEJ.",
          "width": 1440,
          "height": 900,
          "title": "Site public",
          "caption": "Le site du cabinet, avec l'expert IA à un clic."
        }
      ]
    },
    "layeqplus": {
      "slug": "layeqplus",
      "name": "LayeqPlus",
      "tagline": "Portail de bilans de santé des employés",
      "context": "Freelance · projet d'équipe",
      "period": "2024",
      "stack": [
        "Laravel",
        "MySQL"
      ],
      "summary": "Un portail où les entreprises d'Arabie saoudite organisent les bilans de santé de leurs employés.",
      "problem": "Les entreprises devaient ressaisir leurs listes d'employés et les rendez-vous dans le système du laboratoire.",
      "built": [
        "L'import du fichier des employés de chaque entreprise.",
        "Le paiement en ligne.",
        "Des rendez-vous créés dans le système du laboratoire sans ressaisie."
      ],
      "role": "Développé avec l'équipe.",
      "outcomes": [
        "Les rendez-vous sont créés dans le système du laboratoire sans ressaisie."
      ],
      "flow": [
        "L'entreprise importe son fichier d'employés",
        "Elle paie en ligne",
        "Rendez-vous créés dans le système du laboratoire"
      ],
      "images": [
        {
          "src": "/work/layeqplus-home.webp",
          "alt": "Page d'accueil du site LayeqPlus en arabe : bilans de santé périodiques pour les employés.",
          "width": 1440,
          "height": 900,
          "caption": "Site public de LayeqPlus, page d'accueil."
        },
        {
          "src": "/work/layeqplus-services.webp",
          "alt": "Section services : contrôles gouvernementaux obligatoires, bilans périodiques et tests avant embauche.",
          "width": 1440,
          "height": 900,
          "title": "Services",
          "caption": "Contrôles gouvernementaux, bilans périodiques et tests avant embauche."
        },
        {
          "src": "/work/layeqplus-sectors.webp",
          "alt": "Section secteurs : pétrochimie, transport commercial et livraison de repas, entre autres.",
          "width": 1440,
          "height": 900,
          "title": "Secteurs",
          "caption": "Des offres organisées par secteur d'activité."
        }
      ]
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
        {"src":"/work/dgtec-catalogue.webp","alt":"Catalogue de la boutique : catégories de stockage, filtres et produits NAS avec prix en TND.","width":1440,"height":900,"title":"Catalogue","caption":"Recherche dans le catalogue : stockage, composants et services."},
        {"src":"/work/dgtec-nas.webp","alt":"Page serveurs NAS : filtres par marque et format, et produits NAS QNAP, Synology et autres.","width":1440,"height":900,"title":"Gamme NAS","caption":"Serveurs NAS filtrés par marque, format et capacité."},
      ],
    },
  },
  experience: [
    {
      employer: "Trends Company",
      location: "Tunis, Tunisie",
      title: "Ingénieur IA appliquée & Full-Stack",
      dates: "Août 2024 – Présent",
      points: [
        "Dirige l'équipe de développement de l'agence sur l'ensemble de son portefeuille clients : choix des stacks, architecture et contrats d'API, revue des pull requests et accompagnement de 3 développeurs.",
        "RealSmile : conception de l'architecture et développement de la plateforme d'aligneurs utilisée par 3 000 médecins en France, dans d'autres pays européens, en Tunisie, au Maroc et en Algérie, avec 5 000 patients et près de 8 000 cas ; 8 rôles, 3 langues, 5 devises et une application patient Flutter.",
        "UmrahDeals : automatisation du processus de visa, la saisie d'un voyageur passant d'une heure ou plus à quelques minutes, avec lecture des passeports par IA et un agent Puppeteer pour le portail saoudien Nusuk.",
        "SmileDiag : un studio de planification qui transforme un scan buccal brut en plan d'aligneurs prêt à fabriquer, avec segmentation neuronale des dents, séquencement automatique et analyse des collisions et de l'occlusion (Python, FastAPI, PyTorch, Three.js).",
        "Data360 : développé avec l'équipe un espace où les équipes métier connectent Salesforce, Odoo, Dynamics, Sage et Google Drive, contrôlent la qualité des données et publient modèles et rapports Snowflake sans l'aide des ingénieurs.",
        "Responsable de la livraison, du cadrage à la production et à l'exploitation, avec tableaux de bord Grafana, alertes Prometheus, durcissement des serveurs et sauvegardes testées.",
        "Également livré la plateforme e-learning d'Oxfam sur l'égalité des genres, une plateforme de dossiers patients et de prise de rendez-vous pour la Clinique la Rose (Fastify, Prisma) et DataSafe, un service cloud de supervision des sauvegardes.",
      ],
    },
    {
      employer: "Indépendant (Upwork et projets clients)",
      location: "À distance",
      title: "Développeur Full-Stack Freelance",
      dates: "2022 – Présent",
      points: [
        "BookNDish, fondateur (2026 – Présent) : conçu et développé seul un SaaS multi-tenant pour restaurants en 9 langues, utilisé par plusieurs établissements, qui remplace menus papier, commandes par téléphone et caisse séparée (Laravel, Vue 3, PostgreSQL, Redis, WebSockets, Docker).",
        "Awraqo (2026 – Présent) : développé seul une plateforme de traitement de factures par IA pour les cabinets comptables, avec 98 % d'exactitude des champs sur un benchmark de 46 pages et un temps de lecture réduit de 25–33 s à 5,5 s par page sur simple CPU (Python, FastAPI, PaddleOCR, Celery, PostgreSQL, Next.js).",
        "Finova (2026) : développé seul une plateforme de gestion pour les cabinets d'expertise comptable tunisiens : portail client, calendrier et déclarations fiscales, paie, clôture annuelle guidée et une application de numérisation Windows.",
        "CONSTRUIX AI (2026) : développé seul un outil web qui contrôle les maquettes BIM IFC, avec score de qualité, visualiseur 3D des défauts, détection des conflits et un assistant IA optionnel.",
        "SkyWings (2025 – 2026) : conçu et livré seul, à partir des besoins du client, le site web et le back-office d'un centre de formation aéronautique : inscriptions, paiement des événements (Stripe, PayPal), présences et recrutement, en trois langues (PHP, CodeIgniter).",
        "Compta-Air (2025 – 2026) : créé seul une marketplace en trois langues où les entreprises engagent des experts-comptables vérifiés : chaque jalon validé par le client crédite le portefeuille de l'expert et émet une facture PDF signée (Laravel, Docker).",
        "CEO-IT (2025) : développé seul une plateforme pour un cabinet comptable virtuel, avec portail client, simulateur de salaire et assistant comptable IA.",
        "SaaS e-learning multi-organisations (2025) : mise en place et exploitation de l'infrastructure AWS d'une plateforme de quiz vendue aux écoles et universités : VPC, EC2 Auto Scaling, répartition de charge, Lambda, API Gateway, RDS, Aurora, DynamoDB, S3, CloudFront, SQS, IAM et CloudWatch.",
        "Al Arab Labs, Arabie saoudite (2024) : développé avec l'équipe la plateforme de réservation d'analyses et le back-office laboratoire d'un réseau présent dans cinq villes, avec envoi automatique au système national de santé HESN, trois prestataires de paiement et des résultats vérifiables par QR code (PHP, Lumen, MySQL).",
        "LayeqPlus, Arabie saoudite (2024) : développé avec l'équipe un portail où les entreprises organisent les bilans de santé de leurs employés, avec import de fichiers, paiement en ligne et rendez-vous créés dans le système du laboratoire sans ressaisie (Laravel, MySQL).",
        "Automatisation design-vers-code (2023) : un outil Python qui récupère les écrans via l'API Figma et génère un projet React Native (Expo), transformant la mise en place manuelle d'une application en script reproductible.",
        "DGTEC / IT-BAFA (2022 – 2023) : arrivé comme stagiaire puis retenu en freelance ; développé une boutique en ligne de serveurs et de stockage d'entreprise avec devis et configurateur de produits (Laravel, Livewire).",
        "Estateably, TestBox et Lumious (2022 – 2023) : travaillé au sein de l'équipe d'Estateably sur sa plateforme d'administration de successions, puis sur le site de TestBox, et connecté le paiement Stripe au pipeline automatisé de Lumious.",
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
      location: "Tunis, Tunisie",
      title: "Stagiaire en ingénierie logicielle (projet de fin d'études)",
      dates: "Déc. 2023 – Juin 2024",
      points: [
        "Développé RevoluAI, une plateforme multi-tenant de contenu IA (texte, image, vidéo, voix) avec espaces d'équipe et abonnements Stripe, utilisée par de vrais utilisateurs (Laravel, Flask).",
        "Chatbots RevoluAI : génération augmentée par récupération (RAG) sur les documents des utilisateurs, agents avec appel d'outils, conception des prompts et évaluation des réponses, sur les modèles OpenAI, Claude et Gemini.",
        "Développé AiGraphy, une application Flutter de retouche photo avec échange de visages par IA, suppression d'arrière-plan et modération automatisée.",
      ],
    },
    {
      employer: "Medianet et CNI (Centre National de l'Informatique)",
      location: "Tunis, Tunisie",
      title: "Stagiaire en ingénierie logicielle",
      dates: "2021 – 2023",
      points: [
        "Medianet (2023) : développé un ERP interne qui donne aux managers un point unique pour planifier les projets et suivre la charge des équipes, synchronisé avec les données Odoo de l'entreprise (React, Node.js).",
        "CNI (2021) : développé une plateforme e-learning pour la formation des agents du secteur public (Laravel).",
      ],
    },
  ],
  skills: [
    { group: "Langages", items: ["TypeScript", "JavaScript", "Python", "PHP", "SQL", "Dart", "Bash"] },
    { group: "Frontend et mobile", items: ["React", "Next.js", "Vue 3", "Inertia", "Tailwind CSS", "Three.js", "Flutter"] },
    {
      group: "Backend",
      items: ["Node.js", "Fastify", "Express", "Laravel", "Python", "FastAPI", "Celery", "REST / OpenAPI", "WebSockets (Socket.io)"],
    },
    {
      group: "Architecture et méthodes",
      items: ["SaaS multi-tenant", "Contrats d'API", "Files d'événements et de tâches", "Systèmes temps réel", "Traitements idempotents", "Gestion des rôles et accès", "Revue de code", "CI/CD avec retour arrière automatique"],
    },
    { group: "Données", items: ["PostgreSQL", "MySQL", "MongoDB", "Redis", "Snowflake", "Prisma", "SQLAlchemy", "Contrôles de qualité des données", "Lignage"] },
    {
      group: "Cloud et DevOps",
      items: ["AWS", "Google Cloud", "Docker", "Docker Compose", "Linux", "GitHub Actions", "GitLab CI/CD", "Nginx", "Prometheus", "Grafana", "Sentry"],
    },
    {
      group: "IA appliquée et LLM",
      items: ["API OpenAI, Claude et Gemini", "Génération augmentée par récupération (RAG)", "Agents LLM et appel d'outils", "Conception de prompts", "Évaluation des réponses"],
    },
    {
      group: "IA documentaire et vision",
      items: ["OCR (PaddleOCR)", "Extraction et validation de documents", "Segmentation neuronale 3D des dents", "PyTorch", "TensorFlow Lite"],
    },
    { group: "Tests et sécurité", items: ["Jest", "Vitest", "Pest", "pytest", "Playwright", "JWT / OAuth", "2FA", "Limitation de débit", "Journaux d'audit"] },
    { group: "Développement assisté par IA", items: ["Claude Code", "Codex"] },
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

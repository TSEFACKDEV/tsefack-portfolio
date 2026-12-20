import { profile } from "@/lib/content";

export const frProfile = {
  role: "Développeur fullstack & ingénieur logiciel",
  location: "Douala, Cameroun",
  timezone: "GMT+1",
  availability: "Ouvert aux stages, missions et collaborations",
  summary:
    "Développeur fullstack et étudiant ingénieur en génie logiciel à Douala. Je développe des applications web, mobiles et des API avec TypeScript — Node.js, Express, React, Next.js et React Native — et j'ai des bases en C#/.NET, Python, Rust, Flutter, PostgreSQL et Linux.",
  email: profile.email,
  phone: profile.phone,
  phoneHref: profile.phoneHref,
  linkedin: profile.linkedin,
  github: profile.github,
  siteUrl: profile.siteUrl,
} as const;

export const frNavigation = [
  { id: "about", label: "À propos", index: "01" },
  { id: "work", label: "Projets", index: "02" },
  { id: "expertise", label: "Expertises", index: "03" },
  { id: "experience", label: "Parcours", index: "04" },
  { id: "skills", label: "Compétences", index: "05" },
  { id: "contact", label: "Contact", index: "06" },
] as const;

export type Expertise = {
  title: string;
  icon: "layers" | "server" | "terminal" | "compass" | "database" | "shield";
  description: string;
  points: string[];
};

export const expertises: Expertise[] = [
  {
    title: "Développement fullstack",
    icon: "layers",
    description:
      "Des interfaces claires et des API solides, du prototype à la mise en production, avec TypeScript comme socle quotidien.",
    points: [
      "React, Next.js, React Native, Tailwind CSS",
      "Node.js, Express, API REST, Socket.IO",
      "PostgreSQL, Prisma, et bases en ASP.NET Core / EF Core",
    ],
  },
  {
    title: "DevOps & infrastructure",
    icon: "terminal",
    description:
      "Automatiser les livraisons, conteneuriser les services et garder la production observable.",
    points: [
      "Bases solides en Docker et Linux (Ubuntu, OpenEuler)",
      "GitHub Actions, Vercel et déploiement sur VPS",
      "MQTT, WebSocket, supervision et logs",
    ],
  },
  {
    title: "Ingénierie logicielle",
    icon: "compass",
    description:
      "Une architecture lisible, testée et documentée — pensée pour durer et être reprise par une équipe.",
    points: [
      "Architecture, UML, découpage en modules",
      "Tests, revue de code, documentation technique",
      "Accessibilité web et performance",
    ],
  },
];

export type FrProject = {
  slug: string;
  title: string;
  tag: string;
  description: string;
  stack: string[];
  live?: string;
};

export const frProjects: FrProject[] = [
  {
    slug: "checkgames",
    title: "Check! Games!",
    tag: "Jeu de cartes camerounais · en ligne",
    description:
      "Jeu de cartes camerounais réédité en Flutter pour Android et le web : matchmaking mondial en un bouton, compte joueur, progression, classements, appel audio/vidéo WebRTC et tableau de bord admin. L'hôte reste autoritaire et chaque joueur ne reçoit que sa propre main.",
    stack: ["Flutter", "Dart", "Cloudflare Workers", "WebSocket", "WebRTC"],
  },
  {
    slug: "fiscam",
    title: "FiscCam",
    tag: "Gestion fiscale · PWA · en ligne",
    description:
      "PWA bilingue qui aide les commerçants camerounais à comprendre leurs obligations fiscales, suivre leurs paiements et conserver leurs justificatifs. Projet en équipe de quatre : simulateur IGS, préparation de déclaration, ventes et dépenses hors ligne, factures avec TVA, aide, annuaire et back-office de règles versionnées.",
    stack: ["Next.js", "TypeScript", "PWA", "IndexedDB", "Vitest"],
  },
  {
    slug: "faucon",
    title: "Faucon",
    tag: "Télémétrie de conteneurs · en ligne",
    description:
      "Plateforme de suivi de conteneurs en temps réel : firmware ESP32-C3, pipeline MQTT et Socket.IO, tour de contrôle Next.js, landing 3D Three.js et application Android Expo.",
    stack: ["ESP32-C3", "MQTT", "Socket.IO", "Next.js", "Expo", "Three.js"],
  },
  {
    slug: "locatcam",
    title: "LocatCam",
    tag: "Plateforme de logement étudiant",
    description:
      "API ASP.NET Core avec EF Core, authentification JWT et conteneurisation Docker, accompagnée d'une application mobile pour trouver un logement à Douala.",
    stack: ["C#", "ASP.NET Core", "EF Core", "Docker", "Flutter"],
  },
  {
    slug: "nkaplingua",
    title: "NkapLingua",
    tag: "Accessibilité financière · SAFINUM 2026",
    description:
      "Extension navigateur qui rend les interfaces financières lisibles en fulfuldé, ewondo et douala, avec un mode strict qui protège les codes PIN, OTP et les soldes.",
    stack: ["Extensions", "TypeScript", "Python", "Accessibilité"],
  },
  {
    slug: "buyandsale",
    title: "BuyAndSale",
    tag: "E-commerce",
    description:
      "Plateforme de commerce en ligne pensée pour le marché camerounais : catalogue, panier, gestion des commandes et espace d'administration.",
    stack: ["MERN", "React", "Node.js", "MongoDB"],
  },
];

export const frTimeline = [
  {
    year: "2026",
    title: "Phase nationale — Huawei ICT Competition",
    detail:
      "Qualifié pour la phase nationale, parcours Computing : écosystème openEuler, openGauss et architecture Kunpeng.",
  },
  {
    year: "2026",
    title: "Faucon — plateforme de télémétrie de conteneurs",
    detail:
      "Conception du firmware, du pipeline temps réel, de la landing 3D et des interfaces web et mobiles de suivi de conteneurs, déployée en production.",
  },
  {
    year: "2025",
    title: "Stage en conception logicielle — Maisoft",
    detail:
      "Travail en équipe agile, gestion de projet avec Trello, Git/GitHub et rédaction d'un rapport technique complet.",
  },
  {
    year: "2022 — aujourd'hui",
    title: "Diplôme d'ingénieur en génie logiciel — ENSPD",
    detail:
      "École nationale supérieure polytechnique de Douala, niveau 5 (année finale). Major de promotion en génie logiciel 3, 2024–2025.",
  },
] as const;

export type FaqItem = {
  question: string;
  answer: string;
};

export const faqPillar: FaqItem[] = [
  {
    question: "Qui est Calvin Klein Tsefack ?",
    answer:
      "Calvin Klein Tsefack est un développeur fullstack et ingénieur logiciel camerounais basé à Douala. Il est en dernière année de génie logiciel à l'École nationale supérieure polytechnique de Douala (ENSPD) et a été major de sa promotion en 2024–2025. Il conçoit des applications web, mobiles et des API, et travaille aussi sur l'infrastructure et le déploiement (DevOps).",
  },
  {
    question: "Quelles technologies maîtrise-t-il ?",
    answer:
      "Son cœur d'expertise est TypeScript : Node.js, Express, React, Next.js et React Native, avec PostgreSQL, Prisma, Tailwind CSS et Socket.IO. Il a aussi des bases en C#/.NET (ASP.NET Core, EF Core), Python/FastAPI, Rust, Flutter/Dart, Docker et Linux, ainsi que MQTT et WebRTC pour le temps réel.",
  },
  {
    question: "Travaille-t-il avec des entreprises au Cameroun et à l'étranger ?",
    answer:
      "Oui. Il collabore avec des entreprises, des écoles et des équipes produit au Cameroun, et travaille à distance avec des équipes francophones et anglophones. Le fuseau horaire du Cameroun (GMT+1) facilite la collaboration avec l'Europe et l'Afrique de l'Ouest.",
  },
  {
    question: "Comment le contacter pour un projet ou un stage ?",
    answer:
      "Par e-mail à tsefackcalvinklein@gmail.com, par téléphone au +237 653 360 437, ou via LinkedIn. Le portfolio présente aussi une sélection de projets et un CV téléchargeable.",
  },
  {
    question: "Qu'est-ce que l'informatique au Cameroun aujourd'hui ?",
    answer:
      "L'informatique camerounaise se structure autour d'écoles d'ingénieurs comme l'ENSPD et l'ENSPY, de startups à Douala et Yaoundé, de projets publics de digitalisation et d'entreprises qui internalisent leurs équipes techniques. Les besoins portent surtout sur le développement web et mobile, les API, la data, la cybersécurité et l'exploitation d'infrastructures.",
  },
];

export const faqFullstack: FaqItem[] = [
  {
    question: "Qu'est-ce qu'un développeur fullstack ?",
    answer:
      "Un développeur fullstack intervient sur toute la chaîne d'une application : l'interface utilisateur (frontend), la logique serveur et les API (backend), la base de données et souvent le déploiement. Cela réduit les allers-retours entre équipes et donne une vision cohérente du produit.",
  },
  {
    question: "Pourquoi choisir un développeur fullstack au Cameroun ?",
    answer:
      "Un développeur basé au Cameroun offre un excellent rapport qualité-prix, travaille en français et en anglais, et partage le fuseau GMT+1 avec une grande partie de l'Europe et de l'Afrique. La proximité culturelle et la connaissance du marché local sont des atouts pour les produits destinés à l'Afrique centrale.",
  },
  {
    question: "Quels types de projets accepte-t-il ?",
    answer:
      "Des sites et applications web sur mesure, des API et backends, des applications mobiles React Native ou Flutter, des tableaux de bord temps réel, des refontes de performance et d'accessibilité, ainsi que la mise en production et l'automatisation des déploiements.",
  },
  {
    question: "Comment se déroule une collaboration ?",
    answer:
      "Elle commence par un échange sur les objectifs et le périmètre, suivi d'une proposition technique et d'un découpage en étapes livrables. Le suivi se fait avec Git/GitHub, des points réguliers et une démonstration à chaque jalon. Le code, la documentation et les accès restent la propriété du client.",
  },
  {
    question: "Peut-il travailler sur une base de code existante ?",
    answer:
      "Oui. Il reprend volontiers un projet existant : audit rapide, correction des points bloquants, ajout de tests, puis évolution progressive sans réécriture inutile. La priorité est de stabiliser avant d'ajouter de nouvelles fonctionnalités.",
  },
];

export const faqDevops: FaqItem[] = [
  {
    question: "Que fait un profil DevOps au Cameroun ?",
    answer:
      "Il relie le développement et l'exploitation : automatisation des tests et des déploiements (CI/CD), conteneurisation avec Docker, configuration de serveurs Linux ou de plateformes cloud, supervision, sauvegardes et sécurisation des accès. L'objectif est de livrer plus souvent, avec moins de risques.",
  },
  {
    question: "Faut-il un gros budget pour mettre en place du DevOps ?",
    answer:
      "Non. Une petite équipe peut commencer avec GitHub Actions, Docker et un VPS correctement configuré. L'essentiel est d'automatiser les tâches répétitives, de versionner la configuration et de mettre en place des sauvegardes et des alertes simples avant d'investir dans des outils plus lourds.",
  },
  {
    question: "Quelle expérience a-t-il de l'infrastructure ?",
    answer:
      "Il a déployé Faucon en production sur un VPS Linux : CI/CD GitHub Actions, Nginx, TLS Let's Encrypt, PM2 et PostgreSQL, avec un firmware ESP32-C3, un broker MQTT et une API Express/Prisma en temps réel. Il a aussi conteneurisé l'API LocatCam avec Docker et mis en ligne plusieurs applications Next.js. Il travaille sur Linux (Ubuntu, OpenEuler) et utilise Git/GitHub Actions au quotidien.",
  },
  {
    question: "Peut-il intervenir sur un serveur existant ?",
    answer:
      "Oui : audit de la configuration, mise à jour et durcissement de base, mise en place de sauvegardes, de journaux et de déploiements automatisés, puis documentation de l'installation pour que l'équipe reste autonome.",
  },
  {
    question: "Travaille-t-il avec le cloud ou uniquement des serveurs physiques ?",
    answer:
      "Les deux. Il déploie sur Vercel et sur des VPS Linux, et connaît l'écosystème Huawei (openEuler, openGauss, Kunpeng) ainsi que Docker. Le choix dépend surtout du budget, des contraintes de souveraineté des données et des besoins de montée en charge.",
  },
];

export const frContact = {
  heading: "Un projet web, mobile ou une infrastructure à fiabiliser ?",
  body: "Décrivez le contexte et l'objectif : je réponds avec une approche claire, un périmètre réaliste et les prochaines étapes.",
  cta: "Écrire un e-mail",
} as const;


export const frBio = [
  "Je suis en dernière année de génie logiciel à l'École nationale supérieure polytechnique de Douala (niveau 5), major de ma promotion pour l'année académique 2024–2025. Mon travail se situe à l'intersection d'une ingénierie rigoureuse et d'une interface soignée : une architecture propre en dessous, une clarté calme en surface.",
  "Ma stack cœur est TypeScript, de bout en bout : Node.js et Express côté serveur, React et Next.js côté web, React Native côté mobile, avec PostgreSQL, Prisma et Socket.IO. C'est là que je suis le plus à l'aise et que je livre : Faucon (plateforme de télémétrie de conteneurs en production : firmware ESP32-C3, pipeline MQTT, tour de contrôle Next.js et application Expo), Check! Games! (jeu de cartes multijoueur en temps réel) et FiscCam (PWA fiscale construite en équipe de quatre). Avec Team ARTEMIS 237, j'ai aussi co-construit NkapLingua, une extension navigateur qui rend les interfaces financières lisibles en fulfuldé, ewondo et douala. À côté, j'ai des bases en C#/.NET, Python, Rust, Flutter/Dart, Docker et Linux, et j'apprends davantage sur les systèmes, la CI/CD et l'écosystème Huawei (openEuler, openGauss). En 2026, je me suis qualifié pour la phase nationale du Huawei ICT Competition, parcours Computing.",
  "En dehors du code, je chante en chorale, lis de la littérature technique et suis le football. J'aime un logiciel qui respecte les personnes qui l'utilisent : rapide, accessible et construit pour durer.",
] as const;

export const frStats = [
  { value: "1er", label: "de promotion, Génie logiciel 3", detail: "2024 – 2025" },
  {
    value: "80+",
    label: "dépôts publics sur GitHub",
    detail: "TypeScript d'abord · Node · React",
  },
  {
    value: "12+",
    label: "produits et déploiements livrés",
    detail: "Web, mobile et API",
  },
  { value: "2026", label: "Phase nationale Huawei ICT", detail: "Parcours Computing" },
] as const;

export const frCurrently = [
  { label: "En cours", value: "Check! Games! et FiscCam" },
  { label: "En production", value: "Faucon — télémétrie de conteneurs" },
  { label: "Diplôme", value: "Génie logiciel, dernière année (niveau 5)" },
  { label: "Apprentissage", value: "Rust, .NET et systèmes distribués" },
] as const;

export const frExperience = [
  {
    year: "2026",
    title: "Compétition — SAFINUM Innovate Challenge",
    org: "NkapLingua · Équipe ARTEMIS 237",
    type: "Compétition",
    description:
      "Extension navigateur qui traduit les interfaces financières en fulfuldé, ewondo et douala, avec un mode strict qui protège PIN, OTP et solde tant qu'aucun pack validé par un humain n'existe. Préparée avec Team ARTEMIS 237 pour le challenge de Yaoundé, 26–28 novembre 2026.",
    tags: ["Accessibilité", "Extensions web", "Python", "Langues camerounaises"],
  },
  {
    year: "2026",
    title: "Phase nationale — Huawei ICT Competition",
    org: "Huawei · Parcours Computing",
    type: "Distinction",
    description:
      "Qualifié pour la phase nationale. Découverte pratique de l'écosystème Huawei : OpenEuler, openGauss et l'architecture Kunpeng.",
    tags: ["OpenEuler", "openGauss", "Administration système", "Cloud"],
  },
  {
    year: "2026",
    title: "Faucon — Plateforme de télémétrie de conteneurs",
    org: "Projet fullstack & IoT · en production",
    type: "Projet",
    description:
      "Plateforme live de suivi de conteneurs : firmware ESP32-C3 avec journal local et capteur Hall (arrachement), API Express et Prisma avec géofences et commandes signées HMAC, tour de contrôle Next.js temps réel, landing 3D Three.js et application Android Expo.",
    tags: ["TypeScript", "Next.js", "Express", "MQTT", "Three.js", "ESP32-C3"],
  },
  {
    year: "2025",
    title: "Stage académique — Conception logicielle",
    org: "Maisoft",
    type: "Expérience",
    description:
      "Immersion dans une équipe de développement professionnelle. Méthodes Agile/Scrum, collaboration via Trello et Git/GitHub, et rédaction d'un rapport complet de stage d'ingénierie.",
    tags: ["Agile / Scrum", "Trello", "Git / GitHub", "Rédaction technique"],
  },
  {
    year: "2025",
    title: "Compétition — Hackathon Genuka",
    org: "LOKALINK · Équipe de 5",
    type: "Distinction",
    description:
      "Conception et pitch de LOKALINK, plateforme web d'économie circulaire permettant aux entrepreneurs camerounais de louer du matériel haut de gamme sous-utilisé.",
    tags: ["Design produit", "Pitch", "Économie circulaire"],
  },
  {
    year: "2024 – 2025",
    title: "Certificat Web & Mobile Development",
    org: "GetSmarter Training Center",
    type: "Formation",
    description:
      "Bootcamp fullstack intensif axé sur TypeScript et l'architecture logicielle moderne et scalable.",
    tags: ["TypeScript", "Architecture applicative", "Fullstack"],
  },
  {
    year: "2022 – aujourd'hui",
    title: "Diplôme d'ingénieur — Génie logiciel",
    org: "École nationale supérieure polytechnique de Douala",
    type: "Formation",
    description:
      "Dernière année (niveau 5). Major de promotion en génie logiciel 3 pour 2024–2025. Parcours d'excellence académique.",
    tags: ["Génie logiciel", "UML", "Algorithmique"],
  },
] as const;

export const frSkills = [
  {
    title: "Cœur TypeScript",
    icon: "code",
    level: "Expertise principale",
    items: [
      "TypeScript",
      "JavaScript",
      "Node.js",
      "Express",
      "React",
      "Next.js",
      "React Native",
      "API REST",
      "Socket.IO",
    ],
  },
  {
    title: "UI & état",
    icon: "layout",
    level: "Expertise principale",
    items: [
      "Tailwind CSS",
      "Redux Toolkit",
      "Zustand",
      "HTML5",
      "CSS3",
      "Accessibilité web",
    ],
  },
  {
    title: "Données",
    icon: "database",
    level: "Bases solides",
    items: ["PostgreSQL", "Prisma ORM", "MySQL", "MongoDB", "EF Core"],
  },
  {
    title: "Bases techniques",
    icon: "server",
    level: "Notions",
    items: ["C#", ".NET", "ASP.NET Core", "Python", "FastAPI", "Rust", "Dart", "Flutter"],
  },
  {
    title: "DevOps & systèmes",
    icon: "terminal",
    level: "Bases solides",
    items: [
      "Linux (Ubuntu, OpenEuler)",
      "Docker",
      "Git / GitHub",
      "GitHub Actions",
      "CI/CD",
      "Vercel",
      "Nginx",
      "MQTT",
      "WebRTC",
    ],
  },
  {
    title: "Pratiques",
    icon: "compass",
    level: "Notions",
    items: [
      "Agile / Scrum",
      "UML",
      "Tests unitaires (Vitest, pytest, xUnit)",
      "Rédaction technique",
    ],
  },
] as const;

export const frLanguages = [
  { name: "Français", level: "Langue maternelle", value: 100, note: "Natif" },
  { name: "Anglais", level: "Professionnel — en progression", value: 55, note: "A2 → B2" },
] as const;

export const frReferences = [
  {
    name: "Dr Maka Maka Ebenezer",
    role: "Chef du département Génie informatique, ENSPD",
    phone: "+237 697 457 789",
  },
  {
    name: "Dr Totto Philippe",
    role: "Professeur de développement web, ENSPD",
    phone: "+237 698 914 734",
  },
  {
    name: "Mr Takougang Meranda",
    role: "Expert Red Team & formateur en cybersécurité",
    phone: "+237 691 80 66 17",
  },
] as const;

export const frMarqueeItems = [
  "TypeScript",
  "Node.js",
  "Express",
  "React",
  "Next.js",
  "React Native",
  "PostgreSQL",
  "Prisma",
  "Tailwind CSS",
  "Socket.IO",
  "C#",
  ".NET",
  "Python",
  "Rust",
  "Flutter",
  "Docker",
  "Linux",
  "GitHub Actions",
  "MQTT",
  "WebRTC",
] as const;

export const frGithubExtras = [
  {
    name: "DataPipe",
    description:
      "Outil ETL en ligne de commande en Rust : sources CSV, JSON et délimitées, transformations TOML, validation de schémas et suite de tests.",
    language: "Rust",
    year: "2026",
    href: "https://github.com/TSEFACKDEV/DATAPIPE",
  },
  {
    name: "EDEN Payments",
    description:
      "Paiement mobile money construit avec Next.js, Prisma et l'API PawaPay — flux de paiement en ligne.",
    language: "TypeScript",
    year: "2026",
    href: "https://github.com/TSEFACKDEV/pawapay",
    live: "https://eden-payment.vercel.app",
  },
  {
    name: "Soutenance ENSPD",
    description:
      "Planification de soutenances et gestion documentaire pour l'ENSPD, avec NextAuth, Prisma et Cloudinary.",
    language: "TypeScript",
    year: "2026",
    href: "https://github.com/TSEFACKDEV/SOUTENANCE-ENSPD",
    live: "https://soutenance-silk.vercel.app",
  },
  {
    name: "Jojo Céramique",
    description:
      "Catalogue et vitrine commerciale pour un revendeur italien de carrelage au Cameroun.",
    language: "Next.js",
    year: "2026",
    href: "https://github.com/TSEFACKDEV/jojo-ceramique",
  },
  {
    name: "LOKALINK",
    description:
      "Plateforme d'économie circulaire née en hackathon : location de matériel professionnel sous-utilisé, API Express et client web.",
    language: "JavaScript",
    year: "2025",
    href: "https://github.com/TSEFACKDEV/lokalin_server",
  },
] as const;

export const techCameroonParagraphsFr = [
  "L'informatique camerounaise s'est structurée autour de quelques pôles solides : les écoles d'ingénieurs de Douala et de Yaoundé, les startups du numérique, les directions informatiques d'entreprises et les projets publics de digitalisation. Le secteur ne manque pas de talents ; il manque surtout de produits bien conçus, déployés et maintenus dans la durée.",
  "La formation d'ingénieur à l'ENSPD couvre l'algorithmique, les bases de données, l'architecture logicielle et la gestion de projet. Sur le terrain, cette base se confronte à d'autres réalités : connectivité variable, matériel modeste, besoins métier très concrets. C'est là que le métier devient intéressant — un logiciel qui fonctionne vraiment, sur le réseau disponible, avec les utilisateurs réels.",
  "Les besoins les plus visibles concernent le développement web et mobile, les API de paiement mobile, la gestion des données, la cybersécurité et l'exploitation d'infrastructures. Les entreprises cherchent des profils d'ingénieur informatique capables de couvrir plusieurs couches : une interface claire, un backend fiable, un déploiement automatisé. C'est précisément le rôle d'un développeur fullstack, et c'est le positionnement que j'ai choisi comme ingénieur logiciel.",
  "Travailler depuis Douala n'est plus une limite. Avec Git, GitHub Actions, Docker et des plateformes comme Vercel ou un VPS Linux, une équipe peut livrer depuis n'importe où. Le fuseau GMT+1 facilite la collaboration avec l'Europe et l'Afrique de l'Ouest, et le bilinguisme français-anglais ouvre les marchés d'Afrique centrale et anglophone.",
  "Ce portfolio en est une démonstration : un site Next.js, un studio de contenu pour publier les projets, des études de cas détaillées et une plateforme de télémétrie. D'autres projets sont disponibles sur GitHub.",
] as const;

export const frProjectOverrides: Record<
  string,
  { subtitle: string; role: string; description: string; highlights: string[]; imageAlt?: string }
> = {
  checkgames: {
    subtitle: "Le jeu de cartes camerounais, en ligne avec le monde.",
    role: "Développeur fullstack & Flutter",
    description:
      "Check! Games! — le jeu de cartes camerounais du Macabo Noir, Cœur, Biscuit et Arachide — reconstruit pour Android et le web mobile avec Flutter. Un seul bouton trouve une table de joueurs connectés partout dans le monde, et Android propose aussi une table Wi-Fi locale sans Internet. L'hôte reste autoritaire et n'envoie à chaque joueur que sa propre main. XP, défis quotidiens, collection de dos de cartes, classements mondiaux, appels audio/vidéo WebRTC et tableau de bord admin complètent le produit.",
    highlights: [
      "Android et web mobile-first depuis une seule base de code Flutter, avec table Wi-Fi locale sans Internet",
      "Matchmaking mondial automatique — aucun code de salon à partager",
      "Hôte autoritaire : les mains privées ne transitent jamais par le relais",
      "XP, défis quotidiens, collection de cartes, classements et KPI admin",
    ],
    imageAlt: "Écran de compte Check! Games!, thème table de cartes vert et or et fonctionnalités de matchmaking mondial",
  },
  fiscam: {
    subtitle: "La clarté fiscale pour les commerçants camerounais.",
    role: "Développeur fullstack · Projet en équipe",
    description:
      "PWA bilingue qui aide les commerçants camerounais à comprendre leurs obligations fiscales, suivre leurs paiements et conserver leurs justificatifs. Construite en équipe de quatre ; j'ai pris en charge le simulateur fiscal et la préparation de déclaration, les ventes et dépenses hors ligne, les factures avec TVA, l'aide guidée et l'annuaire des centres des impôts, ainsi que le back-office de règles versionnées et de supervision.",
    highlights: [
      "Simulateur IGS avec barème officiel, réductions CGA/CAC et source datée",
      "Ventes et dépenses hors ligne, factures avec TVA 19,25 %",
      "Règles fiscales versionnées et supervision dans le back-office admin",
      "58 tests Vitest intégrés à GitHub Actions",
    ],
    imageAlt: "Page d'accueil FiscCam en français, héros vert demandant combien d'impôt un commerçant doit et bouton simulateur",
  },
  buyandsale: {
    subtitle: "Une place de marché nationale, pensée pour le temps réel.",
    role: "Développeur fullstack",
    description:
      "Place de marché camerounaise à grande échelle pour acheter et vendre en temps réel. J'ai construit l'API et l'expérience de bout en bout, avec des envois de médias sécurisés et un modèle de données pensé pour évoluer.",
    highlights: [
      "API REST avec contrats typés",
      "Schéma Prisma et migrations",
      "Pipeline média Cloudinary",
    ],
    imageAlt: "Page d'accueil BuyAndSale, grand héros orange et grille de catégories de produits",
  },
  "rigo-enzo": {
    subtitle: "Un catalogue de concession qui reste à jour.",
    role: "Développeur fullstack",
    description:
      "Vitrine commerciale et catalogue dynamique pour un concessionnaire automobile, offrant à l'équipe un moyen simple de publier et gérer l'inventaire en temps réel sans toucher au code.",
    highlights: [
      "Gestion de l'inventaire en temps réel",
      "Modèle de contenu simple pour l'éditeur",
      "Pages catalogue prêtes pour le SEO",
    ],
    imageAlt: "Page d'accueil Rigo & Enzo, héros violet avec une voiture et un panneau de recherche",
  },
  faucon: {
    subtitle: "Télémétrie de conteneurs, du port au dépôt.",
    role: "Développeur fullstack & IoT",
    description:
      "Plateforme de télémétrie de conteneurs pensée pour les corridors africains. Un traceur basse consommation ESP32-C3 publie position, cap, batterie et état du capteur Hall en MQTT, conserve un journal local en zone blanche et déclenche une alerte d’arrachement. Une API Express et Prisma gère géofences, alertes, commandes signées HMAC, clés propriétaire scopées et historique ; une tour de contrôle Next.js temps réel, une landing 3D Three.js, une application Android Expo et une console admin de diagnostic complètent la chaîne.",
    highlights: [
      "Tour de contrôle Next.js temps réel : positions, cap, historique, géofences et alertes d’arrachement",
      "Traceur ESP32-C3 avec horloge GPS, journal local, capteur Hall et modes adaptatifs WORK / MOVE / STANDBY",
      "Clés API propriétaire scopées actives jusqu’à révocation et flux Socket.IO en lecture seule",
      "Déploiement VPS en production : Nginx, TLS Let’s Encrypt sur :8443, PM2 et CI/CD GitHub Actions",
      "Web bilingue FR/EN avec landing 3D Three.js et application Android Expo (v1.0.2)",
    ],
    imageAlt: "Page d’accueil Faucon de télémétrie de conteneurs avec scène 3D de port et promesse de suivi temps réel",
  },
  locatcam: {
    subtitle: "Le logement étudiant, de bout en bout.",
    role: "Développeur fullstack",
    description:
      "Plateforme de logement pour les étudiants camerounais : API .NET 10 avec jetons JWT refresh, recherche géospatiale d'annonces, messagerie et modération, accompagnée d'une application Android .NET MAUI avec favoris hors ligne. Conteneurisée avec Docker et couverte par des tests unitaires.",
    highlights: [
      "Architecture propre et EF Core",
      "Jetons JWT access + refresh",
      "Application MAUI avec mode hors ligne",
    ],
  },
  nkaplingua: {
    subtitle: "L'accessibilité financière en trois langues camerounaises.",
    role: "Développeur web & extension · Équipe ARTEMIS 237",
    description:
      "Extension navigateur qui traduit les interfaces financières numériques en fulfuldé, ewondo et douala sans modifier le site hôte et sans lire les champs sensibles. Le mode strict conserve solde, frais, PIN et OTP en français tant qu'un pack validé par un humain n'existe pas, et chaque action peut être annulée. Prépare le SAFINUM Innovate Challenge 2026 avec Team ARTEMIS 237.",
    highlights: [
      "Trois langues : fulfuldé, ewondo et douala, avec packs humains et statut explicite",
      "Fonctionne dans Chrome (Manifest V3) et Firefox sans toucher à la page source",
      "Le mode strict protège PIN, OTP, solde et frais d'une traduction automatique non validée",
      "188/188 contrôles réussis sur le site de test officiel, avec restauration complète",
    ],
    imageAlt: "Extension NkapLingua sur une interface bancaire mobile money fictive en fulfuldé",
  },
  ecotrack: {
    subtitle: "Optimiser la collecte des déchets à Douala.",
    role: "Développeur backend",
    description:
      "Projet académique encadré pour la gestion de la collecte des déchets et l'optimisation des tournées à Douala. Analyse UML complète, puis implémentation MVC propre sur la stack MERN — aujourd'hui déployée en démo en ligne.",
    highlights: [
      "Analyse et modélisation UML complètes",
      "Architecture MVC en TypeScript",
      "Logique d'optimisation des tournées",
    ],
    imageAlt: "Page d'accueil EcoTrack, héros vert de collecte des déchets et appel à signaler une décharge",
  },
  task: {
    subtitle: "Projets, personnes et échéances en une vue.",
    role: "Développeur unique",
    description:
      "Application de gestion de projet et de collaboration avec attribution dynamique des tâches et calendrier interactif des échéances. Conçue, développée et livrée de bout en bout en solo.",
    highlights: [
      "Attribution dynamique des tâches",
      "Calendrier interactif des échéances",
      "Application Next.js rendue côté serveur",
    ],
  },
  "ids-sprachschule": {
    subtitle: "La maison numérique d'un centre de langues.",
    role: "Développeur web",
    description:
      "Développement en cours de l'application web officielle d'un centre de langues allemand réputé à Yaoundé : cours, inscription et contenu institutionnel, avec une expérience bilingue.",
    highlights: [
      "Parcours de cours et d'inscription",
      "Contenu bilingue",
      "En développement actif",
    ],
    imageAlt: "Page d'accueil IDS Sprachschule, photographie plein écran d'étudiants et titre Learn German",
  },
  "dr-tchuiffon": {
    subtitle: "La recherche, rendue accessible.",
    role: "Développeur web",
    description:
      "Portfolio académique bilingue pour un chercheur universitaire de l'ENSPD, organisant cours, publications et ressources académiques dans un site accessible et sobrement élégant.",
    highlights: [
      "Structure bilingue",
      "Recherche et publications",
      "Mise en page accessible d'abord",
    ],
    imageAlt: "Page d'accueil du portfolio académique du Dr Tchuiffon Donald Raoul, portrait formel et présentation de recherche",
  },
  gestactes: {
    subtitle: "Des actes administratifs traçables de la demande à la signature.",
    role: "Développeur fullstack",
    description:
      "Parcours civique où un citoyen demande un acte administratif, un agent l'instruit, un valideur le signe, et le système l'archive avec une page de vérification publique. Le contenu des actes vit dans un dépôt GitHub privé : chaque modification laisse un commit, chaque validation passe par une pull request, et chaque acte signé porte une empreinte SHA-256.",
    highlights: [
      "Espaces par rôle pour citoyens, agents, valideurs et administrateurs",
      "Piste d'audit Git : commits, pull requests et signatures SHA-256",
      "Vérification publique par numéro de référence ou QR code",
      "Suites pytest et Vitest intégrées à GitHub Actions",
    ],
    imageAlt: "Page d'accueil publique GestActes pour les actes administratifs à Douala",
  },
};

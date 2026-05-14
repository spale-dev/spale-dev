export type EntryType = 'work' | 'education' | 'hobby';

export interface ExperienceEntry {
  id: string;
  type: EntryType;
  company: string;
  role: { en: string; nl: string };
  period: string;
  location?: string;
  description: { en: string[]; nl: string[] };
  tech?: string[];
  image?: string;
}

export const entries: ExperienceEntry[] = [
  {
    id: 'aca-group',
    type: 'work',
    company: 'ACA Group',
    role: { en: 'Solution Engineer', nl: 'Solution Engineer' },
    period: 'Feb 2025 – Present',
    location: 'Hasselt, Belgium · Hybrid',
    description: {
      en: [
        'Building and maintaining the IDEWE client portal, an enterprise platform serving 35,000+ employers and 880,000+ employees across Belgium.',
        "IDEWE is Belgium's largest external service provider for workplace prevention, covering occupational health, safety, and ergonomics.",
        'Stack: Angular frontend, Java Spring Boot backend with RESTful APIs, PostgreSQL databases across multiple integrated repositories.',
      ],
      nl: [
        'Ontwikkeling en onderhoud van het IDEWE-clientportaal, een enterprise platform voor meer dan 35.000 werkgevers en 880.000+ werknemers in België.',
        "IDEWE is België's grootste externe dienstverlener voor preventie op het werk, met diensten rond arbeidsgezondheidszorg, veiligheid en ergonomie.",
        "Stack: Angular frontend, Java Spring Boot backend met RESTful API's, PostgreSQL-databases verspreid over meerdere geïntegreerde repositories.",
      ],
    },
    tech: ['Angular', 'Java', 'Spring Boot', 'PostgreSQL', 'Git', 'GitLab'],
    image: '/images/aca.png',
  },
  {
    id: 'appfoundry',
    type: 'work',
    company: 'AppFoundry',
    role: { en: 'Full-Stack Developer (Intern)', nl: 'Full-Stack Developer (Stagiair)' },
    period: 'Feb 2024 – Jun 2024',
    location: 'Hasselt, Belgium · Hybrid',
    description: {
      en: [
        'Built an AI assistant for Glitchi (a branch within AppFoundry), trained on internal company knowledge to answer questions and provide support.',
        'The interface ran on a physical oscilloscope, which gave it a memorable retro feel.',
      ],
      nl: [
        'Bouwde een AI-assistent voor Glitchi (een tak van AppFoundry), getraind op interne bedrijfskennis om vragen te beantwoorden en ondersteuning te bieden.',
        'De interface draaide op een fysieke oscilloscoop, wat het een memorabele retro sfeer gaf.',
      ],
    },
    tech: ['AI / LLM', 'Node.js', 'Git', 'Agile'],
    image: '/images/appfoundry_logo.jpg',
  },
  {
    id: 'timeseer',
    type: 'work',
    company: 'Timeseer.AI',
    role: { en: 'Full-Stack Developer', nl: 'Full-Stack Developer' },
    period: 'Oct 2022 – Nov 2022',
    location: 'Belgium · Remote',
    description: {
      en: [
        'Designed relational database schemas for structured data storage and efficient querying.',
        'Processed raw data pipelines: cleaning, transforming, and persisting sensor readings for downstream analysis.',
      ],
      nl: [
        "Ontwierp relationele databaseschema's voor gestructureerde dataopslag en efficiënte bevraging.",
        'Verwerkte ruwe datapipelines: reiniging, transformatie en opslag van sensordata voor verdere analyse.',
      ],
    },
    tech: ['Node.js', 'MySQL', 'Git', 'GitHub'],
    image: '/images/timeseer_logo.jpg',
  },
  {
    id: 'pxl',
    type: 'education',
    company: 'Hogeschool PXL',
    role: {
      en: 'Professional Bachelor in Applied Information Technology (Application Development)',
      nl: 'Professionele Bachelor in Toegepaste Informatica (Applicatieontwikkeling)',
    },
    period: 'Sep 2021 – Jun 2024',
    location: 'Hasselt, Belgium',
    description: {
      en: ['Studied full-stack development, application architecture, Agile methodologies, and collaborative software engineering.'],
      nl: ['Studeerde full-stack development, applicatiearchitectuur, Agile-methodologieën en collaboratieve softwareprojecten.'],
    },
    image: '/images/pxl.jpg',
  },
  {
    id: 'don-bosco',
    type: 'education',
    company: 'Don Bosco Helchteren',
    role: {
      en: 'High School Diploma in Electricity and Electronics',
      nl: 'Diploma Secundair Onderwijs: Elektriciteit en Elektronica',
    },
    period: 'Sep 2019 – Jun 2021',
    location: 'Helchteren, Belgium',
    description: {
      en: ['Technical secondary education in electricity and electronics.'],
      nl: ['Technisch secundair onderwijs in elektriciteit en elektronica.'],
    },
    image: '/images/don_bosco_technisch_instituut_logo.jpg',
  },
  {
    id: 'respwn',
    type: 'hobby',
    company: 'RESPWN Expo / GameRush VZW',
    role: {
      en: 'Organizer / Marketing & Communications',
      nl: 'Organisator / Marketing & Communicatie',
    },
    period: 'May 2024 – Present',
    location: 'Genk, Belgium · Remote',
    description: {
      en: [
        'Co-organizing RESPWN Expo, a gaming event at Limburghal in Genk bringing together gamers, indie developers, esports teams, and families.',
        'Responsible for the RESPWN Expo website (Next.js + Tailwind), social media visuals (Adobe Photoshop), and online positioning.',
      ],
      nl: [
        'Co-organisator van RESPWN Expo, een gamingevenement in de Limburghal in Genk voor gamers, indie developers, esportsteams en gezinnen.',
        'Verantwoordelijk voor de RESPWN Expo-website (Next.js + Tailwind), sociale media visuals (Adobe Photoshop) en online positionering.',
      ],
    },
    tech: ['Next.js', 'Tailwind CSS', 'Adobe Photoshop'],
    image: '/images/respwn.jpg',
  },
];

export interface Certification {
  name: string;
  issuer: string;
  valid: string;
}

export const certifications: Certification[] = [
  { name: 'Gold Level: Cyber Resilience Advanced', issuer: 'Phished', valid: 'Feb 2026 – Feb 2028' },
  { name: 'Silver Level: Cyber Resilience Advanced', issuer: 'Phished', valid: 'Aug 2025 – Aug 2027' },
];

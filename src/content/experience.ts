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
  url?: string;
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
        'Meewerken aan het IDEWE-clientportaal, een enterprise platform voor meer dan 35.000 werkgevers en 880.000+ werknemers in heel België.',
        'IDEWE is de grootste externe preventiedienst van België, actief rond arbeidsgezondheidszorg, veiligheid en ergonomie.',
        "Stack: Angular frontend, Java Spring Boot backend met RESTful API's en PostgreSQL-databases verspreid over meerdere repositories.",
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
        'Bouwde een AI-assistent voor Glitchi (een tak van AppFoundry), getraind op interne bedrijfskennis om collega\'s te helpen en vragen te beantwoorden.',
        'De interface draaide op een fysieke oscilloscoop, wat het een onvergetelijke retro uitstraling gaf.',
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
        'Processed raw data pipelines: cleaning, transforming, and persisting data for downstream analysis.',
      ],
      nl: [
        "Ontwierp relationele databasestructuren voor gestructureerde dataopslag en efficiënt opvragen.",
        'Verwerkte ruwe datapipelines: van opschoning en transformatie tot opslag van data voor verdere analyse.',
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
      nl: ['Opleiding in full-stack development, applicatiearchitectuur, Agile-methodologieën en teamgericht softwareontwerp.'],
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
      nl: ['Technisch secundair onderwijs met focus op elektriciteit en elektronica.'],
    },
    image: '/images/don_bosco_technisch_instituut_logo.jpg',
  },
  {
    id: 'hairstylist-mp',
    type: 'hobby',
    company: 'Hairstylist MP',
    role: { en: 'Web Developer', nl: 'Webontwikkelaar' },
    period: 'Jul 2025 – Present',
    location: 'Belgium · Remote',
    description: {
      en: [
        'Designed and built a static marketing website for a local hair salon, covering design, development, and deployment.',
        'Ongoing maintenance and updates. Built with Astro for fast load times and simple content management.',
      ],
      nl: [
        'Een statische marketingwebsite ontworpen en gebouwd voor een lokale haarsalon, van ontwerp tot livegang.',
        'Doorlopend onderhoud en updates. Gebouwd met Astro voor snelle laadtijden en eenvoudig beheer.',
      ],
    },
    tech: ['Astro'],
    image: '/images/hairstylistmp.jpg',
    url: 'https://www.hairstylistmp.com',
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
        'Co-organisator van RESPWN Expo, een gamingevenement in de Limburghal in Genk voor gamers, indie developers, esportsteams en families.',
        'Instaan voor de RESPWN Expo-website (Next.js + Tailwind), social media-visuals (Adobe Photoshop) en online profilering.',
      ],
    },
    tech: ['Next.js', 'Tailwind CSS', 'Adobe Photoshop'],
    image: '/images/respwn.jpg',
    url: 'https://www.respwn.be',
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

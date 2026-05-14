export interface Skill {
  name: string;
  description: { en: string; nl: string };
}

export const skills: Skill[] = [
  {
    name: 'Angular',
    description: {
      en: 'Framework for building structured, interactive web applications. The standard choice for large enterprise frontends.',
      nl: 'Framework voor het bouwen van gestructureerde, interactieve webapplicaties. De standaardkeuze voor grote enterprise frontends.',
    },
  },
  {
    name: 'Java / Spring Boot',
    description: {
      en: 'Java framework for building fast, reliable server-side applications and REST APIs.',
      nl: "Java-framework voor het bouwen van snelle, betrouwbare server-side applicaties en REST API's.",
    },
  },
  {
    name: 'PostgreSQL',
    description: {
      en: 'Relational database that stores and queries structured data reliably at scale.',
      nl: 'Relationele database voor het betrouwbaar opslaan en opvragen van gestructureerde data, ook op grote schaal.',
    },
  },
  {
    name: 'Node.js',
    description: {
      en: 'JavaScript runtime for writing server-side code and building backend APIs.',
      nl: "JavaScript-runtime voor server-side code en backend API's.",
    },
  },
  {
    name: 'Git',
    description: {
      en: 'Version control that tracks every code change, so teams can collaborate safely without overwriting each other\'s work.',
      nl: 'Versiebeheer dat elke codewijziging bijhoudt, zodat teams veilig kunnen samenwerken zonder elkaars werk te overschrijven.',
    },
  },
  {
    name: 'Astro',
    description: {
      en: 'Static site framework that ships zero JavaScript by default. Used for building fast, SEO-friendly websites.',
      nl: 'Statisch site-framework dat standaard geen JavaScript naar de browser stuurt. Ideaal voor snelle, SEO-vriendelijke websites.',
    },
  },
  {
    name: 'Agile Methodologies',
    description: {
      en: 'Sprint-based way of building software in short cycles. The standard workflow in most professional dev teams.',
      nl: 'Aanpak waarbij software in korte sprints wordt gebouwd en opgeleverd. De standaard werkwijze in de meeste professionele ontwikkelteams.',
    },
  }
];

const BASE = 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons';

export const TECH_ICONS: Record<string, string | null> = {
  'Angular': `${BASE}/angular/angular-original.svg`,
  'Java': `${BASE}/java/java-original.svg`,
  'Java / Spring Boot': `${BASE}/spring/spring-original.svg`,
  'Spring Boot': `${BASE}/spring/spring-original.svg`,
  'PostgreSQL': `${BASE}/postgresql/postgresql-original.svg`,
  'MySQL': `${BASE}/mysql/mysql-original.svg`,
  'Node.js': `${BASE}/nodejs/nodejs-original.svg`,
  'Git': `${BASE}/git/git-original.svg`,
  'GitHub': `${BASE}/github/github-original.svg`,
  'GitLab': `${BASE}/gitlab/gitlab-original.svg`,
  'Astro': `${BASE}/astro/astro-original.svg`,
  'Next.js': `${BASE}/nextjs/nextjs-original.svg`,
  'Tailwind CSS': `${BASE}/tailwindcss/tailwindcss-original.svg`,
  'Adobe Photoshop': `${BASE}/photoshop/photoshop-plain.svg`,
  'RESTful APIs': null,
  'Agile': null,
  'Agile Methodologies': null,
  'AI / LLM': null,
  'AI Integration': null,
};

export function getTechIcon(name: string): string | null {
  return TECH_ICONS[name] ?? null;
}

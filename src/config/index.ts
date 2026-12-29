import type { ImageMetadata } from 'astro';
import { z } from 'zod';
import algonquinCollege from '~/assets/education/algonquin-college.png';
import uottawa from '~/assets/education/uottawa.png';
import lab2lifeSite from '~/assets/experience/lab2life-site.png';
import lab2life from '~/assets/experience/lab2life.png';
import novaSite from '~/assets/experience/nova-site.png';
import nova from '~/assets/experience/nova.png';

export const ConfigSchema = z.object({
    social: z.array(z.object({
        name: z.string(),
        icon: z.string().optional(),
        url: z.string().url(),
    }))
});

export type Config = z.infer<typeof ConfigSchema>;

export const config: Config = {
    social: [
        {
            name: 'GitHub',
            icon: 'mdi:github',
            url: 'https://github.com/onurqnel'
        },
        {
            name: 'LinkedIn',
            icon: 'mdi:linkedin',
            url: 'https://www.linkedin.com/in/onuronel13/'
        }
    ],
};

export const email = 'oonel101@uottawa.ca';

export interface Experience {
    organisation: string;
    role: string;
    type: string;
    dates: string;
    summary: string;
    logo: ImageMetadata;
    image: { src: ImageMetadata; alt: string };
}

export const experience: Experience[] = [
    {
        organisation: 'NOVA Spatial, via Riipen',
        role: 'Software Engineer',
        type: 'Full-Time Contract · Remote',
        dates: 'Jan 2026 – Aug 2026',
        summary: 'Designed and built the website and client portal for a Dolby Atmos mixing studio as its only developer. Clients upload their tracks, listen to mixes online, and leave timestamped feedback.',
        logo: nova,
        image: { src: novaSite, alt: 'NOVA Spatial website on a dark background, with a section about Spatial Tone Lock next to a photo of the mixing studio.' },
    },
    {
        organisation: 'uOttawa Lab2Life',
        role: 'Web Developer',
        type: 'Student Club · Volunteer',
        dates: 'Sep 2025 – Dec 2025',
        summary: 'Built the club’s web app, where students can join, read career articles, listen to podcasts, and find events.',
        logo: lab2life,
        image: { src: lab2lifeSite, alt: 'uOttawa Lab2Life website on a desktop screen, with its latest articles and its event calendar in front.' },
    },
];

export interface Education {
    school: string;
    award: string;
    dates: string;
    logo: ImageMetadata;
}

export const education: Education[] = [
    {
        school: 'University of Ottawa',
        award: 'BSc in Computer Science',
        dates: 'In progress',
        logo: uottawa,
    },
    {
        school: 'Algonquin College',
        award: 'Diploma in Computer Programming',
        dates: '2022 – 2024',
        logo: algonquinCollege,
    },
];

// The icons in `logos:` have their own colours, and the others take the text
// colour. Ideas without a logo, such as RAG, use a plain `mdi:` icon. `color` is
// for a logo that is too dark to see in dark mode.
export const tools = {
    'AI Agents': { icon: 'mdi:robot-outline' },
    'Tool Calling': { icon: 'mdi:wrench-outline' },
    RAG: { icon: 'mdi:text-search' },
    MCP: { icon: 'mcp' },
    'LLM Evaluation': { icon: 'mdi:clipboard-check-outline' },
    LangGraph: { icon: 'langgraph' },
    LangChain: { icon: 'logos:langchain-icon', color: 'dark:fill-white' },
    LangSmith: { icon: 'langsmith' },
    n8n: { icon: 'logos:n8n-icon' },
    FastAPI: { icon: 'logos:fastapi-icon' },
    'Node.js': { icon: 'logos:nodejs-icon' },
    'REST APIs': { icon: 'mdi:api' },
    PostgreSQL: { icon: 'logos:postgresql' },
    'Vector Databases': { icon: 'mdi:database-search-outline' },
    Pandas: { icon: 'pandas', color: 'text-[#130754] dark:text-white' },
    Python: { icon: 'logos:python' },
    TypeScript: { icon: 'logos:typescript-icon' },
    JavaScript: { icon: 'logos:javascript' },
    Java: { icon: 'logos:java' },
    SQL: { icon: 'mdi:database-outline' },
    Bash: { icon: 'logos:bash-icon' },
    React: { icon: 'logos:react' },
    'Next.js': { icon: 'logos:nextjs-icon', color: 'dark:invert' },
    'Tailwind CSS': { icon: 'logos:tailwindcss-icon' },
    'shadcn/ui': { icon: 'shadcn' },
    Docker: { icon: 'logos:docker-icon' },
    Kubernetes: { icon: 'logos:kubernetes' },
    'GitHub Actions': { icon: 'logos:github-actions' },
    Linux: { icon: 'logos:linux-tux' },
    pytest: { icon: 'pytest' },
    Playwright: { icon: 'logos:playwright' },
    Supabase: { icon: 'logos:supabase-icon' },
} satisfies Record<string, { icon: string; color?: string }>;

export type Tool = keyof typeof tools;

export const skills: { area: string; items: Tool[] }[] = [
    { area: 'AI', items: ['AI Agents', 'Tool Calling', 'RAG', 'MCP', 'LLM Evaluation', 'LangGraph', 'LangChain', 'LangSmith', 'n8n'] },
    { area: 'Backend and Data', items: ['FastAPI', 'Node.js', 'REST APIs', 'PostgreSQL', 'Supabase', 'Vector Databases', 'Pandas'] },
    { area: 'Languages', items: ['Python', 'TypeScript', 'JavaScript', 'Java', 'SQL', 'Bash'] },
    { area: 'Frontend', items: ['React', 'Next.js', 'Tailwind CSS', 'shadcn/ui'] },
    { area: 'Testing and Delivery', items: ['Docker', 'Kubernetes', 'GitHub Actions', 'Linux', 'pytest', 'Playwright'] },
];

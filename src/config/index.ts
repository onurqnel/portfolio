import type { ImageMetadata } from 'astro';
import { z } from 'zod';
import algonquinCollege from '~/assets/education/algonquin-college.png';
import uottawa from '~/assets/education/uottawa.png';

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
        },
        {
            name: 'X',
            icon: 'x',
            url: 'https://x.com/honoronel'
        }
    ],
};

// PLACEHOLDER: empty until confirmed, and the site shows a dashed placeholder
// where it goes.
export const email = '';

export interface Experience {
    organisation: string;
    role: string;
    dates: string;
    details: string[];
}

// PLACEHOLDER: replace both entries, with dates written as 'Sep 2025 – Present'.
// An empty list removes the section from the home page.
export const experience: Experience[] = [
    {
        organisation: '[Placeholder: organisation]',
        role: '[Placeholder: role]',
        dates: '[Mon YYYY – Mon YYYY]',
        details: [
            '[Placeholder: what I built or was responsible for]',
            '[Placeholder: what changed because of it]',
        ],
    },
    {
        organisation: '[Placeholder: earlier organisation]',
        role: '[Placeholder: role]',
        dates: '[Mon YYYY – Mon YYYY]',
        details: ['[Placeholder: what I built or was responsible for]'],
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
// colour. Ideas without a logo, such as RAG, use a plain `mdi:` icon.
interface Skill {
    name: string;
    icon: string;
    /** Colours for a logo that is too dark to see in dark mode. */
    color?: string;
}

export const skills: { area: string; items: Skill[] }[] = [
    {
        area: 'AI',
        items: [
            { name: 'AI Agents', icon: 'mdi:robot-outline' },
            { name: 'Tool Calling', icon: 'mdi:wrench-outline' },
            { name: 'RAG', icon: 'mdi:text-search' },
            { name: 'MCP', icon: 'mcp' },
            { name: 'LLM Evaluation', icon: 'mdi:clipboard-check-outline' },
            { name: 'LangGraph', icon: 'langgraph' },
            { name: 'LangChain', icon: 'logos:langchain-icon', color: 'dark:fill-white' },
            { name: 'LangSmith', icon: 'langsmith' },
            { name: 'n8n', icon: 'logos:n8n-icon' },
        ],
    },
    {
        area: 'Backend and Data',
        items: [
            { name: 'FastAPI', icon: 'logos:fastapi-icon' },
            { name: 'Node.js', icon: 'logos:nodejs-icon' },
            { name: 'REST APIs', icon: 'mdi:api' },
            { name: 'PostgreSQL', icon: 'logos:postgresql' },
            { name: 'Vector Databases', icon: 'mdi:database-search-outline' },
            { name: 'Pandas', icon: 'pandas', color: 'text-[#130754] dark:text-white' },
        ],
    },
    {
        area: 'Languages',
        items: [
            { name: 'Python', icon: 'logos:python' },
            { name: 'TypeScript', icon: 'logos:typescript-icon' },
            { name: 'JavaScript', icon: 'logos:javascript' },
            { name: 'Java', icon: 'logos:java' },
            { name: 'SQL', icon: 'mdi:database-outline' },
            { name: 'Bash', icon: 'logos:bash-icon' },
        ],
    },
    {
        area: 'Frontend',
        items: [
            { name: 'React', icon: 'logos:react' },
            { name: 'Next.js', icon: 'logos:nextjs-icon', color: 'dark:invert' },
            { name: 'Tailwind CSS', icon: 'logos:tailwindcss-icon' },
            { name: 'shadcn/ui', icon: 'shadcn' },
        ],
    },
    {
        area: 'Testing and Delivery',
        items: [
            { name: 'Docker', icon: 'logos:docker-icon' },
            { name: 'Kubernetes', icon: 'logos:kubernetes' },
            { name: 'GitHub Actions', icon: 'logos:github-actions' },
            { name: 'Linux', icon: 'logos:linux-tux' },
            { name: 'pytest', icon: 'pytest' },
            { name: 'Playwright', icon: 'logos:playwright' },
        ],
    },
];

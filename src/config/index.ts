import type { ImageMetadata } from 'astro';
import { z } from 'zod';
import lab2life from '~/assets/experience/lab2life.png';
import nova from '~/assets/experience/nova.png';
import deniz from '~/assets/recommendations/deniz-ozkaymak.jpg';
import mike from '~/assets/recommendations/mike-southworth.jpg';

export const ConfigSchema = z.object({
    social: z.array(z.object({
        name: z.string(),
        icon: z.string().optional(),
        url: z.string().url(),
    }))
});

export type Config = z.infer<typeof ConfigSchema>;

export const github = 'https://github.com/onurqnel';
export const linkedin = 'https://www.linkedin.com/in/onuronel13/';

export const config: Config = {
    social: [
        {
            name: 'GitHub',
            icon: 'mdi:github',
            url: github
        },
        {
            name: 'LinkedIn',
            icon: 'mdi:linkedin',
            url: linkedin
        }
    ],
};

export const email = 'oonel101@uottawa.ca';

export interface Experience {
    organisation: string;
    /** Who arranged the work, such as via Riipen. */
    via?: string;
    location: string;
    role: string;
    dates: string;
    logo: ImageMetadata;
}

export const experience: Experience[] = [
    {
        organisation: 'NOVA Spatial',
        via: 'via Riipen',
        location: 'Vancouver',
        role: 'Software Engineer',
        dates: 'Jan – Aug 2026',
        logo: nova,
    },
    {
        organisation: 'Lab2Life',
        via: 'via uOttawa',
        location: 'Ottawa',
        role: 'Software Engineer',
        dates: 'Sep – Dec 2025',
        logo: lab2life,
    },
];

// The icons in `logos:` have their own colours, and the others take the text
// colour. Ideas without a logo, such as RAG, use a plain `mdi:` icon. `color` is
// for a logo that is too dark to see in dark mode.
export const technologies: { name: string; icon: string; color?: string }[] = [
    { name: 'Python', icon: 'logos:python' },
    { name: 'TypeScript', icon: 'logos:typescript-icon' },
    { name: 'Java', icon: 'logos:java' },
    { name: 'SQL', icon: 'mdi:database-outline' },
    { name: 'React', icon: 'logos:react' },
    { name: 'Next.js', icon: 'logos:nextjs-icon', color: 'dark:invert' },
    { name: 'FastAPI', icon: 'logos:fastapi-icon' },
    { name: 'LangChain', icon: 'logos:langchain-icon', color: 'dark:fill-white' },
    { name: 'LangGraph', icon: 'langgraph' },
    { name: 'MCP', icon: 'mcp' },
    { name: 'RAG', icon: 'mdi:text-search' },
    { name: 'Evals', icon: 'mdi:clipboard-check-outline' },
    { name: 'n8n', icon: 'logos:n8n-icon' },
    { name: 'PostgreSQL', icon: 'logos:postgresql' },
    { name: 'Supabase', icon: 'logos:supabase-icon' },
    { name: 'Docker', icon: 'logos:docker-icon' },
    { name: 'Kubernetes', icon: 'logos:kubernetes' },
    { name: 'Linux', icon: 'logos:linux-tux' },
    { name: 'CI/CD', icon: 'mdi:infinity' },
];

// The year on GitHub, private work included. `levels` has one digit for each day
// from 1 January: 0 for no contributions, up to 4 for the busiest days. To show
// another year, take both from this query, where NONE is 0 and FOURTH_QUARTILE is 4:
// gh api graphql -f query='{ viewer { contributionsCollection(from: "2026-01-01T00:00:00Z", to: "2026-12-31T23:59:59Z") {
//   contributionCalendar { totalContributions weeks { contributionDays { contributionLevel } } } } } }'
export const contributions = {
    year: 2026,
    total: 2101,
    levels: '00000000000000000000000000000000000010000000000203100020043301000000000430100000000200200200110001200000213120110222020000000000000000000000100000011001000000000000010000000032400000303000100002110000000032220022201000000100000010000000100000000000011111032211000010111000121100101221111231312120000000010010010004000110100011011101111412123112100110100004024100231',
};

export interface Recommendation {
    name: string;
    title: string;
    relation: string;
    date: string;
    quote: string;
    photo: ImageMetadata;
}

// Word for word from LinkedIn.
export const recommendations: Recommendation[] = [
    {
        name: 'Mike Southworth',
        title: 'CEO at Collide Entertainment Inc',
        relation: 'Managed Onur directly',
        date: 'May 2026',
        quote: 'Onur helped us build out a new website and portal. His attention to detail, ability to self direct, and overall speed of work are very impressive. Would highly recommend him for any project.',
        photo: mike,
    },
    {
        name: 'Deniz Ozkaymak',
        title: 'Front End Lab Specialist at TechInsights',
        relation: 'Worked with Onur on the same team',
        date: 'Feb 2026',
        quote: 'I had the pleasure of working with Onur on a project where he handled the software development. He is highly skilled, solution-oriented, and reliable. His technical expertise and dedication significantly contributed to the success of the project.',
        photo: deniz,
    },
];

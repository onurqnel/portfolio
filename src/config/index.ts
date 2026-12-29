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

// PLACEHOLDER: both are empty until confirmed, and the site shows a dashed
// placeholder where each one goes. For the résumé, add the PDF to public/ and
// set '/onur-onel-resume.pdf'.
export const email = '';
export const resume = '';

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

// Every skill here is used in at least one of the public repositories.
export const skills = [
    { area: 'Languages', items: ['Python', 'TypeScript', 'JavaScript', 'Java', 'SQL'] },
    { area: 'Backend and data', items: ['FastAPI', 'Jakarta EE', 'PostgreSQL', 'MySQL', 'Prisma'] },
    { area: 'Frontend', items: ['React', 'Next.js', 'Astro', 'Tailwind CSS'] },
    { area: 'AI', items: ['LLM tool calling', 'Structured output', 'Evaluation tasks', 'n8n'] },
    { area: 'Testing and delivery', items: ['pytest', 'JUnit', 'Playwright', 'Docker', 'GitHub Actions'] },
];

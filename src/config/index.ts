import type { ImageMetadata } from 'astro';
import { z } from 'zod';
import lab2life from '~/assets/experience/lab2life.png';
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

/** The Buttondown username. While this is empty the newsletter card says that sign-up is not open. */
export const newsletter: string = '';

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

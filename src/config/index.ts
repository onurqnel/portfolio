import type { ImageMetadata } from 'astro';
import { z } from 'zod';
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

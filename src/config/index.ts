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

export const linkedin = 'https://www.linkedin.com/in/onuronel13/';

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
            url: linkedin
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
        title: 'Front End Lab Specialist at Tech Insights',
        relation: 'Worked with Onur on the same team',
        date: 'Feb 2026',
        quote: 'I had the pleasure of working with Onur on a project where he handled the software development. He is highly skilled, solution-oriented, and reliable. His technical expertise and dedication significantly contributed to the success of the project.',
        photo: deniz,
    },
];

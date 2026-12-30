import { getCollection } from 'astro:content';
import { projectId, projects, projectTag } from './projects';

export interface Section {
    id: string;
    title: string;
}

export interface NavigationLink {
    title: string;
    /** With a # it is a section of a page, not a page. */
    href: string;
    /** A short label at the end of the line, such as LIVE. */
    tag?: string;
}

/** A link on its own, or a folder of links. */
export type NavigationItem = { title: string } & (
    | { href: string; links?: undefined }
    | { links: NavigationLink[] }
);

export const getNotes = async () =>
    (await getCollection('posts')).sort((a, b) => a.data.title.localeCompare(b.data.title));

// The side menu and the previous and next links use this order.
export const getNavigation = async (): Promise<NavigationItem[]> => [
    { title: 'Home', href: '/' },
    {
        title: 'Projects',
        links: [
            { title: 'Overview', href: '/projects/' },
            ...projects.map((project) => ({
                title: project.name,
                href: `/projects/#${projectId(project)}`,
                tag: projectTag(project),
            })),
        ],
    },
    {
        title: 'Notes',
        links: [
            { title: 'Overview', href: '/posts/' },
            ...(await getNotes()).map(({ slug, data }) => ({
                title: data.title,
                href: `/posts/${slug}/`,
            })),
        ],
    },
];

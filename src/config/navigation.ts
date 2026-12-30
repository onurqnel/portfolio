import { getCollection, type CollectionEntry } from 'astro:content';
import { projectId, projects, projectTag } from './projects';

export interface NavigationLink {
    title: string;
    /** With a # it is a section of a page, not a page. */
    href: string;
    /** A short label at the end of the line, such as LIVE. */
    tag?: string;
    /** The sections of the page. They fold out below its link. */
    sections?: { title: string; href: string }[];
}

/** A link on its own, or a folder of links. */
export type NavigationItem = { title: string } & (
    | { href: string; links?: undefined }
    | { links: NavigationLink[] }
);

export const getNotes = async () =>
    (await getCollection('posts')).sort((a, b) => a.data.title.localeCompare(b.data.title));

export const getSections = async (note: CollectionEntry<'posts'>) =>
    (await note.render()).headings
        .filter(({ depth }) => depth === 2)
        .map(({ slug, text }) => ({ title: text.trim(), href: `/posts/${note.slug}/#${slug}` }));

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
            ...(await Promise.all((await getNotes()).map(async (note) => ({
                title: note.data.title,
                href: `/posts/${note.slug}/`,
                sections: await getSections(note),
            })))),
        ],
    },
];

import { getCollection } from 'astro:content';

export interface Section {
    id: string;
    title: string;
    /** A short label at the end of the line, such as LIVE. */
    tag?: string;
}

export const getNotes = async () =>
    (await getCollection('posts')).sort((a, b) => a.data.title.localeCompare(b.data.title));

// The side menu, the search and the previous and next links all use this order.
export const getNavigation = async () => [
    {
        title: 'Portfolio',
        links: [
            { title: 'Home', href: '/' },
            { title: 'Projects', href: '/projects/' },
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

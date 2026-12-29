import type { ImageMetadata } from 'astro';
import tradedss from '~/assets/projects/tradedss.png';
import leadQualifier from '~/assets/projects/lead-qualifier.png';
import codingAgent from '~/assets/projects/coding-agent.png';
import orbitAnalysis from '~/assets/projects/orbit-analysis.png';
import issueTracker from '~/assets/projects/issue-tracker.png';
import novaSpatial from '~/assets/projects/nova-spatial.png';

export interface Project {
    name: string;
    summary: string;
    problem?: string;
    work?: string;
    result: string;
    tech: string[];
    image?: { src: ImageMetadata; alt: string };
    live?: string;
    /** Client work has no public code. */
    source?: string;
}

// Client work is on the home page as experience, so it is only a project on the
// projects page.
const client: Project[] = [
    {
        name: 'NOVA Spatial',
        summary: 'Website and client portal for a studio that mixes music in Dolby Atmos.',
        problem: 'The studio works with artists remotely. It needs their audio files, and they need to hear each mix and say exactly what to change.',
        work: 'I designed and built the website and the portal as the only developer. Clients upload their tracks, listen to mixes online and leave feedback at exact points in the track.',
        result: 'It is live and takes a client from the first upload to the finished master files in one place.',
        tech: ['TypeScript', 'Next.js', 'React', 'shadcn/ui', 'Supabase'],
        image: { src: novaSpatial, alt: 'NOVA Spatial website showing the steps of a project: secure upload, interactive listening, timestamped revisions and delivery.' },
        live: 'https://nova-spatial.com',
    },
];

// The home page shows `selected`. The projects page shows `projects`.
export const selected: Project[] = [
    {
        name: 'TradeDSS',
        summary: 'Checks US stocks against written trading rules after every market close.',
        problem: 'A stock screener gives you filters. It does not follow a complete trading method or tell you why a stock was left out.',
        work: 'I designed and built the whole system: a Python pipeline that runs versioned rules, a FastAPI service, a PostgreSQL store and a React front end.',
        result: 'It is live and shows which rule stopped each stock. Every evening’s record is time-stamped and linked to the one before, so a later change would show.',
        tech: ['Python', 'FastAPI', 'PostgreSQL', 'React', 'TypeScript'],
        image: { src: tradedss, alt: 'TradeDSS home page with the headline “Every market close, stocks checked rule by rule” on a dark background.' },
        live: 'https://tradedss.com',
        source: 'https://github.com/onurqnel/tradedss',
    },
    {
        name: 'Lead Qualifier',
        summary: 'Sorts sales leads with plain rules first and an LLM only when the rules cannot decide.',
        problem: 'Inbound leads need sorting, but an LLM that emails people on its own is hard to trust.',
        work: 'I built a self-hosted n8n pipeline that asks Gemini only about ambiguous leads, saves each decision to the CRM and waits for a person before any follow-up email goes out.',
        result: 'Every record says who decided and why. An end-to-end test catches a rules update that never reached the live workflow, even when every other step is green.',
        tech: ['n8n', 'JavaScript', 'Docker', 'Gemini API', 'Attio API'],
        image: { src: leadQualifier, alt: 'n8n workflow where the last step fails in red with the message that rules.json says 1.0.0 but the live workflow wrote 0.9.0.' },
        source: 'https://github.com/onurqnel/lead-qualifier',
    },
    {
        name: 'Coding Agent',
        summary: 'A terminal agent that reads code, runs commands, edits files and checks its own edits.',
        problem: 'A language model cannot fix a bug by itself. It has to read files, run commands and find out whether its edit worked.',
        work: 'I wrote the agent loop, the tools and a language server client in Python. New errors from the language server go straight back to the model.',
        result: 'It works with any OpenAI-compatible API. I test it on 13 coding tasks with hidden checks that report pass rate, tokens, cost and time.',
        tech: ['Python', 'LLM tool calling', 'Language Server Protocol', 'pytest'],
        image: { src: codingAgent, alt: 'Diagram of the agent loop: it sends the prompt to an LLM, runs the tools the model asks for, and gets new errors back from a language server.' },
        source: 'https://github.com/onurqnel/coding-agent',
    },
    {
        name: 'Weighing the Moon',
        summary: 'Estimates the Moon’s mass from the measured position and speed of NASA’s Lunar Reconnaissance Orbiter.',
        result: 'Averaging 1,000 points over 24 hours gives 7.343 × 10²² kg, within 0.02% of the accepted value. A single snapshot is off by 1.16%.',
        tech: ['Python', 'NASA SPICE data', 'pytest'],
        image: { src: orbitAnalysis, alt: 'Line chart of the estimated Moon mass over 24 hours. The estimate swings with each orbit, and its average sits on the accepted value.' },
        source: 'https://github.com/onurqnel/orbit-analysis',
    },
];

const more: Project[] = [
    {
        name: 'SEC Filings Agent (In Progress)',
        summary: 'Will answer questions about US companies from their SEC filings and cite every claim, or say that the filings do not support an answer.',
        result: 'The specification, 15 architecture decision records and the evaluation split of 50 tuning and 100 held-out questions are done. The agent itself is still being built.',
        tech: ['Python', 'PostgreSQL', 'MCP'],
        source: 'https://github.com/onurqnel/sec-filings-agent',
    },
    {
        name: 'Issue Tracker',
        summary: 'A full-stack app to create, browse and edit issues written in Markdown.',
        result: 'The form and the API share one validation schema, and the API returns an error for each invalid field.',
        tech: ['Next.js', 'TypeScript', 'PostgreSQL', 'Prisma', 'Zod'],
        image: { src: issueTracker, alt: 'Issue list with a title, a status badge and a creation date on each row.' },
        source: 'https://github.com/onurqnel/issue-tracker',
    },
    {
        name: 'College REST API',
        summary: 'Algonquin College coursework: a secured API for students, courses, professors and clubs.',
        result: '27 endpoints across 7 resources with role-based access, covered by 57 JUnit tests that call the running API over HTTP.',
        tech: ['Java', 'Jakarta EE', 'Hibernate', 'MySQL', 'JUnit'],
        source: 'https://github.com/onurqnel/algonquin-college/tree/HEAD/projects/acme-college-rest-api',
    },
];

export const projects = [...client, ...selected, ...more];

export const projectId = ({ name }: Project) =>
    name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

export const projectTag = ({ live }: Project) => (live ? 'LIVE' : 'CODE');

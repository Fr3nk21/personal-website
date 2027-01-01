// All the text on /dev lives here. Edit this file to change the page.
import {
  siClaude, siFastapi, siJavascript, siNextdotjs, siNodedotjs, siPython, siRailway,
  siReact, siSupabase, siTailwindcss, siThreedotjs, siTypescript, siVercel, siWordpress,
} from 'simple-icons';

export const intro = {
  title: 'I turn manual work into software.',
  text: 'I build web apps and automation tools, from the interface to the database. Most of them start with a repetitive task that I want to stop doing by hand.',
};

export const projects = [
  {
    name: 'Prospect Engine',
    summary: 'An outreach tool that finds and scores potential clients, then drafts emails for me to review before they go out.',
    stack: ['Next.js', 'Supabase', 'FastAPI', 'Claude API', 'Gmail API'],
    links: [{ label: 'Visit', href: 'https://getprospectengine.com' }],
  },
  {
    name: 'Personal website',
    summary: 'This site, moved from WordPress to a custom build with a contact form and light and dark themes.',
    stack: ['Next.js', 'React', 'Tailwind CSS', 'Resend', 'Vercel'],
    links: [
      { label: 'Visit', href: '/' },
      { label: 'Code', href: 'https://github.com/Fr3nk21/personal-website' },
    ],
  },
  {
    name: 'UnFocus website',
    summary: 'A business website with service pages, local area pages and online booking.',
    stack: ['WordPress'],
    links: [{ label: 'Visit', href: 'https://unfocus.com.au' }],
  },
];

export const stack = [
  siTypescript, siJavascript, siReact, siNextdotjs, siNodedotjs, siThreedotjs, siTailwindcss,
  siPython, siFastapi, siSupabase, siVercel, siRailway, siClaude, siWordpress,
].map(({ title, path }) => ({ title, path }));

export const contact = {
  email: 'bugugnolifrancesco@gmail.com',
  github: 'https://github.com/Fr3nk21',
  linkedin: 'https://www.linkedin.com/in/francesco-bugugnoli-3325b656/',
};

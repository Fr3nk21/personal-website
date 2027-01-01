// All the text on /dev lives here. Edit this file to change the page.
import {
  siClaude, siFastapi, siJavascript, siNextdotjs, siNodedotjs, siPython, siRailway,
  siReact, siSupabase, siTailwindcss, siThreedotjs, siTypescript, siVercel, siWordpress,
} from 'simple-icons';

export const intro = {
  title: 'I build web apps and tools.',
  text: 'I was writing code before I started my video business. Now I build web apps and automation tools, many of them for problems I meet in that business.',
};

export const projects = [
  {
    name: 'Prospect Engine',
    summary: 'Finds, scores and contacts new clients for my video studio. It drafts each email, and I review it before it goes out.',
    stack: ['Next.js', 'Supabase', 'FastAPI', 'Claude API', 'Gmail API'],
    links: [{ label: 'Visit', href: 'https://getprospectengine.com' }],
  },
  {
    name: 'Personal website',
    summary: 'My portfolio, moved from WordPress to a custom build with a contact form and light and dark themes.',
    stack: ['Next.js', 'React', 'Tailwind CSS', 'Resend', 'Vercel'],
    links: [
      { label: 'Visit', href: '/' },
      { label: 'Code', href: 'https://github.com/Fr3nk21/personal-website' },
    ],
  },
  {
    name: 'UnFocus website',
    summary: 'The website of my video production studio, with services, local area pages and a booking link.',
    stack: ['WordPress'],
    links: [{ label: 'Visit', href: 'https://unfocus.com.au' }],
  },
];

export const stack = [
  siTypescript, siJavascript, siReact, siNextdotjs, siNodedotjs, siThreedotjs, siTailwindcss,
  siPython, siFastapi, siSupabase, siVercel, siRailway, siClaude, siWordpress,
].map(({ title, path }) => ({ title, path }));

export const contact = {
  email: 'hello@francescobugugnoli.com',
  github: 'https://github.com/Fr3nk21',
  linkedin: 'https://www.linkedin.com/in/francesco-bugugnoli-3325b656/',
};

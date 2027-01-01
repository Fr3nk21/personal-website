import type { Metadata } from 'next';
import Link from 'next/link';
import DevHeader from './DevHeader';
import PrivacyButton from './PrivacyButton';
import StackCarousel from './StackCarousel';
import { contact, intro, projects } from './data';

const title = 'Francesco Bugugnoli — Developer';
const description = 'Web apps and tools by Francesco Bugugnoli: projects and the stack behind them.';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/dev' },
  openGraph: { type: 'website', url: '/dev', title, description, locale: 'en_AU' },
  twitter: { card: 'summary_large_image', title, description },
};

const linkStyle = 'text-sm text-[var(--sienna)] underline-offset-4 hover:underline';

export default function DevPage() {
  return (
    <>
      <DevHeader />
      <main>
        <section className="site-section site-container">
          <p className="t-eyebrow">Francesco Bugugnoli · Developer</p>
          <h1 className="t-h2 max-w-2xl">{intro.title}</h1>
          <p className="t-body max-w-xl pt-6">{intro.text}</p>
        </section>

        <section className="site-container pb-24" aria-labelledby="projects">
          <h2 id="projects" className="t-eyebrow pb-4">Projects</h2>
          <ul className="m-0 grid list-none gap-6 p-0 md:grid-cols-3">
            {projects.map((project) => (
              <li key={project.name} className="flex flex-col gap-4 rounded-xl border border-[var(--rule)] bg-[var(--cream)] p-7">
                <h3 className="t-h3">{project.name}</h3>
                <p className="t-body">{project.summary}</p>
                <ul className="m-0 flex list-none flex-wrap gap-2 p-0">
                  {project.stack.map((item) => (
                    <li key={item} className="rounded-md border border-[var(--rule)] px-2 py-1 text-xs text-[var(--taupe)]">
                      {item}
                    </li>
                  ))}
                </ul>
                <div className="mt-auto flex gap-5 pt-2">
                  {project.links.map((link) => (
                    <Link key={link.href} href={link.href} className={linkStyle}>
                      {link.label} →
                    </Link>
                  ))}
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section className="bg-[var(--cream)] py-20" aria-labelledby="stack">
          <h2 id="stack" className="t-eyebrow pb-8 text-center">Stack</h2>
          <StackCarousel />
        </section>
      </main>

      <footer className="border-t border-[var(--rule)] py-10 pb-28 text-xs text-[var(--taupe)]">
        <div className="site-container flex flex-wrap items-center justify-between gap-4">
          <span>© {new Date().getFullYear()} Francesco Bugugnoli</span>
          <div className="flex flex-wrap items-center gap-5">
            <a href={`mailto:${contact.email}`} className="hover:text-[var(--sienna)]">Email</a>
            <a href={contact.github} className="hover:text-[var(--sienna)]">GitHub</a>
            <a href={contact.linkedin} className="hover:text-[var(--sienna)]">LinkedIn</a>
            <PrivacyButton />
          </div>
        </div>
      </footer>
    </>
  );
}

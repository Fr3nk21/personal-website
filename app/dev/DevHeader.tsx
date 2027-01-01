'use client';

import Link from 'next/link';
import { useTheme } from '../components/ThemeProvider';

export default function DevHeader() {
  const { toggleTheme } = useTheme();

  return (
    <header className="border-b border-[var(--rule)]">
      <div className="site-container flex h-[72px] items-center justify-between gap-4">
        <p className="m-0 text-sm font-medium text-[var(--ink)]">
          Francesco Bugugnoli <span className="text-[var(--sienna)]">/ dev</span>
        </p>
        <div className="flex items-center gap-4">
          <Link href="/" className="text-xs uppercase tracking-wider text-[var(--taupe)] hover:text-[var(--sienna)]">
            Main site
          </Link>
          <button onClick={toggleTheme} aria-label="Toggle colour theme" className="theme-toggle">
            <span className="toggle-icon-sun" aria-hidden="true">☀</span>
            <span className="toggle-divider" aria-hidden="true">·</span>
            <span className="toggle-icon-moon" aria-hidden="true">☾</span>
          </button>
        </div>
      </div>
    </header>
  );
}

import styles from './stack.module.css';
import { stack } from './data';

// The list is rendered twice so the loop has no visible gap.
function Logos({ copy }: { copy?: boolean }) {
  return (
    <ul className={styles.list} aria-hidden={copy || undefined}>
      {stack.map((tech) => (
        <li key={tech.title} className="flex w-24 shrink-0 flex-col items-center gap-3 text-[var(--taupe)]">
          <svg viewBox="0 0 24 24" width="36" height="36" fill="currentColor" aria-hidden="true">
            <path d={tech.path} />
          </svg>
          <span className="text-xs">{tech.title}</span>
        </li>
      ))}
    </ul>
  );
}

export default function StackCarousel() {
  return (
    <div className={styles.viewport}>
      <div className={styles.track}>
        <Logos />
        <Logos copy />
      </div>
    </div>
  );
}

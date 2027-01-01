'use client';

export default function PrivacyButton() {
  return (
    <button
      onClick={() => window.dispatchEvent(new CustomEvent('show-privacy'))}
      className="cursor-pointer underline hover:text-[var(--sienna)]"
    >
      Privacy
    </button>
  );
}

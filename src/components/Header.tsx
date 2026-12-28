import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BUSINESS_CONFIG } from '../config/business';

interface HeaderProps {
  onContactClick: () => void;
}

const NAV_LINKS = [
  { label: 'Work', href: '#work' },
  { label: 'Services', href: '#services' },
  { label: 'Process', href: '#process' },
  { label: 'Studio', href: '#studio' },
];

export function Header({ onContactClick }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleMobileContact = () => {
    setMenuOpen(false);
    onContactClick();
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--color-line)] bg-[var(--color-canvas)]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between gap-8 px-6 lg:h-[72px] lg:px-10">
        {/* Zone 1: Single-element brand wordmark */}
        <a
          href="#top"
          className="font-display shrink-0 whitespace-nowrap text-[1.45rem] font-semibold tracking-tight text-[var(--color-ink)] transition-opacity hover:opacity-75 lg:text-[1.6rem]"
        >
          {BUSINESS_CONFIG.name}
        </a>

        {/* Zone 2: Clean single-line navigation links */}
        <nav aria-label="Primary" className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="shrink-0 whitespace-nowrap text-sm font-medium text-[var(--color-ink-muted)] underline-offset-8 transition-colors hover:text-[var(--color-ink)] hover:underline"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="flex shrink-0 items-center gap-3">
          <button
            type="button"
            onClick={onContactClick}
            className="hidden shrink-0 cursor-pointer whitespace-nowrap rounded-sm bg-[var(--color-walnut)] px-5 py-2.5 text-sm font-medium text-[var(--color-surface-elevated)] transition-colors hover:bg-[var(--color-brass-dark)] md:inline-flex"
          >
            Book Consultation
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-sm border border-[var(--color-line)] text-[var(--color-ink)] transition-colors hover:bg-[var(--color-surface)] md:hidden"
          >
            {menuOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation disclosure */}
      {menuOpen && (
        <nav
          id="mobile-nav"
          aria-label="Mobile"
          className="border-t border-[var(--color-line)] bg-[var(--color-surface-elevated)] px-6 py-4 md:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="flex h-11 items-center border-b border-[var(--color-line)]/60 text-sm font-medium text-[var(--color-ink)] transition-colors hover:text-[var(--color-brass-dark)]"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={handleMobileContact}
              className="mt-3 flex h-11 w-full cursor-pointer items-center justify-center rounded-sm bg-[var(--color-walnut)] text-sm font-medium text-[var(--color-surface-elevated)] transition-colors hover:bg-[var(--color-brass-dark)]"
            >
              Book Consultation
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}

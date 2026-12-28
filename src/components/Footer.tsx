import { ArrowUpRight, MessageCircle, Phone, Send } from 'lucide-react';
import { BUSINESS_CONFIG } from '../config/business';
import { buildTelUrl, buildWhatsAppUrl } from '../utils/contact';

interface FooterProps {
  onContactClick: () => void;
}

export function Footer({ onContactClick }: FooterProps) {
  const year = new Date().getFullYear();
  const telUrl = buildTelUrl(BUSINESS_CONFIG.phoneRaw);
  const waUrl = buildWhatsAppUrl(
    BUSINESS_CONFIG.whatsappNumber,
    `Hello ${BUSINESS_CONFIG.name}, I would like to discuss an interior design project.`
  );

  return (
    <>
      <footer className="border-t border-[#2E2A25] bg-[#171614] pb-20 pt-10 text-[#CFCAC0] md:pb-10">
        <div className="mx-auto flex max-w-[1280px] flex-col justify-between gap-6 px-6 sm:flex-row sm:items-center lg:px-10">
          <div className="space-y-1">
            <p className="font-display text-xl font-semibold text-[var(--color-surface-elevated)]">
              {BUSINESS_CONFIG.name}
            </p>
            <p className="text-xs text-[#9E978B]">
              &copy; {year} {BUSINESS_CONFIG.name}. All rights reserved.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs font-medium">
            <a href="#work" className="transition-colors hover:text-white">
              Work
            </a>
            <a href="#services" className="transition-colors hover:text-white">
              Services
            </a>
            <a href="#process" className="transition-colors hover:text-white">
              Process
            </a>
            <a
              href={BUSINESS_CONFIG.googleProfileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 transition-colors hover:text-white"
            >
              Google Profile
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <a href="#top" className="text-[#9E978B] transition-colors hover:text-white">
              Back to top
            </a>
          </div>
        </div>
      </footer>

      {/* Compact mobile sticky contact bar (56px height = ~6.6% of 844px viewport) */}
      <nav
        aria-label="Quick owner contact"
        className="fixed inset-x-0 bottom-0 z-40 grid h-14 grid-cols-3 border-t border-[var(--color-line)] bg-[var(--color-surface-elevated)]/98 backdrop-blur-sm md:hidden"
      >
        <a
          href={telUrl}
          className="inline-flex items-center justify-center gap-1.5 text-xs font-semibold text-[var(--color-ink)] transition-colors hover:bg-[var(--color-surface)]"
        >
          <Phone className="h-4 w-4 text-[var(--color-brass-dark)]" aria-hidden="true" />
          Call
        </a>
        <a
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-1.5 border-x border-[var(--color-line)] bg-[var(--color-walnut)] text-xs font-semibold text-white transition-colors hover:bg-[var(--color-brass-dark)]"
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          WhatsApp
        </a>
        <button
          type="button"
          onClick={onContactClick}
          className="inline-flex cursor-pointer items-center justify-center gap-1.5 text-xs font-semibold text-[var(--color-ink)] transition-colors hover:bg-[var(--color-surface)]"
        >
          <Send className="h-4 w-4 text-[var(--color-brass-dark)]" aria-hidden="true" />
          Inquire
        </button>
      </nav>
    </>
  );
}

import { ArrowDownRight, ArrowUpRight, MessageCircle, Phone } from 'lucide-react';
import { BUSINESS_CONFIG } from '../config/business';
import { HERO_IMAGE } from '../data/content';
import { buildTelUrl, buildWhatsAppUrl } from '../utils/contact';

interface HeroProps {
  onContactClick: () => void;
}

export function Hero({ onContactClick }: HeroProps) {
  const defaultWaUrl = buildWhatsAppUrl(
    BUSINESS_CONFIG.whatsappNumber,
    `Hello ${BUSINESS_CONFIG.name}, I would like to discuss an interior design project.`
  );
  const telUrl = buildTelUrl(BUSINESS_CONFIG.phoneRaw);

  return (
    <section id="top" className="border-b border-[var(--color-line)]">
      <div className="mx-auto max-w-[1280px] px-6 pb-12 pt-7 lg:px-10 lg:pb-16 lg:pt-14">
        {/* Two-column editorial split with equal stretched height */}
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col justify-between lg:col-span-5">
            <div className="space-y-4 lg:space-y-6">
              <p className="text-sm font-medium text-[var(--color-brass-dark)]">
                Interior Design &amp; Turnkey Execution
              </p>

              <h1 className="font-display text-[clamp(2.35rem,4.7vw,4.4rem)] font-semibold leading-[1.04] tracking-[-0.015em] text-[var(--color-ink)]">
                Spaces shaped with calm proportion and lasting craft.
              </h1>

              <p className="max-w-[46ch] text-[0.95rem] leading-[1.64] text-[var(--color-ink-muted)] lg:text-base lg:leading-[1.68]">
                We design and execute bespoke residences, modular kitchens, and commercial workspaces—led directly by the studio owner from first sketch to final handover.
              </p>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3 lg:mt-10 lg:gap-6">
              <button
                type="button"
                onClick={onContactClick}
                className="inline-flex cursor-pointer items-center gap-2 whitespace-nowrap rounded-sm bg-[var(--color-walnut)] px-5 py-3 text-sm font-medium text-[var(--color-surface-elevated)] transition-colors hover:bg-[var(--color-brass-dark)] lg:px-6 lg:py-3.5"
              >
                Book Consultation
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <a
                href="#work"
                className="whitespace-nowrap border-b border-[var(--color-line-strong)] pb-1 text-sm font-medium text-[var(--color-ink)] transition-colors hover:border-[var(--color-ink)]"
              >
                View Selected Work
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="relative h-full min-h-[280px] overflow-hidden rounded-sm bg-[var(--color-surface)] sm:min-h-[380px] lg:min-h-[490px]">
              <img
                src={HERO_IMAGE.src}
                alt={HERO_IMAGE.alt}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Full-width 4-column studio overview & direct access strip */}
        <div className="mt-12 grid grid-cols-1 gap-6 border-t border-[var(--color-line)] pt-8 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4 lg:gap-8">
          <div className="space-y-1.5">
            <p className="text-xs font-medium text-[var(--color-ink-subtle)]">Approach</p>
            <p className="text-base font-semibold text-[var(--color-ink)]">End-to-End Turnkey</p>
            <p className="text-sm text-[var(--color-ink-muted)]">Design, millwork, lighting &amp; civil execution under one roof.</p>
          </div>

          <div className="space-y-1.5">
            <p className="text-xs font-medium text-[var(--color-ink-subtle)]">Typologies</p>
            <p className="text-base font-semibold text-[var(--color-ink)]">Homes &amp; Workspaces</p>
            <p className="text-sm text-[var(--color-ink-muted)]">Apartments, villas, modular kitchens, offices &amp; studios.</p>
          </div>

          <div className="space-y-1.5">
            <p className="text-xs font-medium text-[var(--color-ink-subtle)]">Direct Owner Line</p>
            <div className="flex flex-wrap items-center gap-4 pt-0.5">
              <a
                href={telUrl}
                className="inline-flex items-center gap-1.5 whitespace-nowrap text-sm font-semibold text-[var(--color-ink)] transition-colors hover:text-[var(--color-brass-dark)]"
              >
                <Phone className="h-3.5 w-3.5 text-[var(--color-brass-dark)]" aria-hidden="true" />
                Call Owner
              </a>
              <a
                href={defaultWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 whitespace-nowrap text-sm font-semibold text-[var(--color-ink)] transition-colors hover:text-[var(--color-brass-dark)]"
              >
                <MessageCircle className="h-3.5 w-3.5 text-[var(--color-brass-dark)]" aria-hidden="true" />
                WhatsApp
              </a>
            </div>
            <p className="font-mono-num text-xs text-[var(--color-ink-muted)]">{BUSINESS_CONFIG.phoneDisplay}</p>
          </div>

          <div className="space-y-1.5">
            <p className="text-xs font-medium text-[var(--color-ink-subtle)]">Google Listing</p>
            <a
              href={BUSINESS_CONFIG.googleProfileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-base font-semibold text-[var(--color-ink)] transition-colors hover:text-[var(--color-brass-dark)]"
            >
              Business Profile
              <ArrowUpRight className="h-4 w-4 text-[var(--color-brass-dark)]" aria-hidden="true" />
            </a>
            <p className="text-sm text-[var(--color-ink-muted)]">View verified location pin, photos &amp; reviews on Google.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

import { useState } from 'react';
import { ArrowDownRight, ChevronDown } from 'lucide-react';
import { CORE_SERVICES, CRAFT_IMAGE, PROCESS_STEPS } from '../data/content';

interface ServicesAndProcessProps {
  onSelectService: (spaceType: string) => void;
}

export function ServicesAndProcess({ onSelectService }: ServicesAndProcessProps) {
  const [expandedIndex, setExpandedIndex] = useState<string>('01');

  const toggleService = (index: string) => {
    setExpandedIndex((prev) => (prev === index ? '' : index));
  };

  return (
    <>
      {/* Services Section */}
      <section id="services" className="border-b border-[var(--color-line)] bg-[var(--color-surface)]/55 py-20 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-4">
              <p className="text-sm font-medium text-[var(--color-brass-dark)]">Capabilities</p>
              <h2 className="font-display text-[clamp(2.1rem,3.2vw,3rem)] font-semibold leading-[1.08] tracking-[-0.01em] text-[var(--color-ink)]">
                Thoughtful design backed by disciplined execution
              </h2>
              <p className="max-w-[38ch] text-sm leading-relaxed text-[var(--color-ink-muted)]">
                Every commission receives direct oversight from concept drawings through site carpentry, stone installation, and lighting calibration.
              </p>
            </div>

            <div className="lg:col-span-8">
              <div className="divide-y divide-[var(--color-line)] border-y border-[var(--color-line)]">
                {CORE_SERVICES.map((service) => {
                  const isOpen = expandedIndex === service.index;
                  return (
                    <div key={service.index} className="py-6">
                      <button
                        type="button"
                        onClick={() => toggleService(service.index)}
                        aria-expanded={isOpen}
                        className="flex w-full cursor-pointer items-start justify-between gap-6 text-left"
                      >
                        <div className="flex items-baseline gap-5">
                          <span className="font-mono-num shrink-0 text-sm text-[var(--color-brass-dark)]">
                            {service.index}.
                          </span>
                          <div>
                            <h3 className="font-display text-[1.55rem] font-semibold leading-snug text-[var(--color-ink)]">
                              {service.title}
                            </h3>
                            <p className="mt-0.5 text-xs text-[var(--color-ink-subtle)]">{service.scopeLabel}</p>
                          </div>
                        </div>
                        <ChevronDown
                          className={`mt-2 h-5 w-5 shrink-0 text-[var(--color-ink-muted)] transition-transform duration-200 ${
                            isOpen ? 'rotate-180 text-[var(--color-brass-dark)]' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </button>

                      {isOpen && (
                        <div className="mt-4 space-y-5 pl-10">
                          <p className="max-w-[60ch] text-sm leading-relaxed text-[var(--color-ink-muted)]">
                            {service.description}
                          </p>
                          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium text-[var(--color-ink)]">
                            {service.deliverables.map((item, idx) => (
                              <span key={item} className="inline-flex items-center gap-3">
                                {idx > 0 && (
                                  <span aria-hidden="true" className="text-[var(--color-line-strong)]">
                                    /
                                  </span>
                                )}
                                {item}
                              </span>
                            ))}
                          </div>
                          <div>
                            <button
                              type="button"
                              onClick={() => onSelectService(service.spaceTypeDefault)}
                              className="inline-flex cursor-pointer items-center gap-1.5 border-b border-[var(--color-brass)] pb-0.5 text-sm font-semibold text-[var(--color-ink)] transition-colors hover:text-[var(--color-brass-dark)]"
                            >
                              Discuss {service.title.toLowerCase()}
                              <ArrowDownRight className="h-4 w-4 text-[var(--color-brass-dark)]" aria-hidden="true" />
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Process & Studio Craftsmanship */}
      <section id="process" className="border-b border-[var(--color-line)] py-20 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="space-y-2">
              <p className="text-sm font-medium text-[var(--color-brass-dark)]">How We Work</p>
              <h2 className="font-display text-[clamp(2rem,3vw,2.85rem)] font-semibold leading-[1.1] text-[var(--color-ink)]">
                Four clear steps from brief to handover
              </h2>
            </div>
            <p className="max-w-sm text-sm text-[var(--color-ink-muted)]">
              Transparent pricing, physical sample approval, and single-point communication throughout the build.
            </p>
          </div>

          <ol className="mt-12 grid grid-cols-1 gap-8 border-t border-[var(--color-line)] pt-10 sm:grid-cols-2 lg:grid-cols-4">
            {PROCESS_STEPS.map((step) => (
              <li key={step.number} className="space-y-3">
                <span className="font-mono-num text-sm font-medium text-[var(--color-brass-dark)]">
                  {step.number}
                </span>
                <h3 className="font-display text-[1.45rem] font-semibold leading-tight text-[var(--color-ink)]">
                  {step.title}
                </h3>
                <p className="text-sm leading-relaxed text-[var(--color-ink-muted)]">{step.detail}</p>
              </li>
            ))}
          </ol>

          {/* Studio Craftsmanship Split */}
          <div
            id="studio"
            className="mt-20 grid grid-cols-1 items-stretch gap-10 border-t border-[var(--color-line)] pt-16 lg:grid-cols-12 lg:gap-14"
          >
            <div className="overflow-hidden rounded-sm bg-[var(--color-surface)] lg:col-span-6">
              <img
                src={CRAFT_IMAGE.src}
                alt={CRAFT_IMAGE.alt}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
            </div>

            <div className="flex flex-col justify-center space-y-6 lg:col-span-6">
              <p className="text-sm font-medium text-[var(--color-brass-dark)]">Material Discipline</p>
              <h2 className="font-display text-[clamp(2rem,3vw,2.85rem)] font-semibold leading-[1.1] text-[var(--color-ink)]">
                Natural stone, honest timber, and quiet lighting that age gracefully.
              </h2>
              <p className="max-w-[54ch] text-base leading-[1.7] text-[var(--color-ink-muted)]">
                Before carpentry begins, you review physical veneer grains, stone slabs, hardware weights, and fabric weaves directly in natural light—so the finished home or workspace feels cohesive down to the last cabinet pull.
              </p>

              <dl className="grid grid-cols-2 gap-6 border-t border-[var(--color-line)] pt-6 sm:grid-cols-3">
                <div>
                  <dt className="text-xs text-[var(--color-ink-subtle)]">Point of Contact</dt>
                  <dd className="mt-1 text-sm font-semibold text-[var(--color-ink)]">Direct Owner</dd>
                </div>
                <div>
                  <dt className="text-xs text-[var(--color-ink-subtle)]">Material Sign-Off</dt>
                  <dd className="mt-1 text-sm font-semibold text-[var(--color-ink)]">Physical Samples</dd>
                </div>
                <div>
                  <dt className="text-xs text-[var(--color-ink-subtle)]">Execution Model</dt>
                  <dd className="mt-1 text-sm font-semibold text-[var(--color-ink)]">Turnkey &amp; Design</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

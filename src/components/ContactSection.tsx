import { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { BUSINESS_CONFIG } from '../config/business';
import { SCOPE_OPTIONS, SPACE_TYPE_OPTIONS } from '../data/content';
import {
  buildMailtoUrl,
  buildTelUrl,
  buildWhatsAppUrl,
  formatInquirySummary,
  hasValidationErrors,
  validateInquiry,
  type InquiryFormData,
  type InquiryValidationErrors,
} from '../utils/contact';

const STORAGE_KEY = 'rci_last_inquiry_v1';

interface SavedInquiry {
  summary: string;
  name: string;
  spaceType: string;
  submittedAt: string;
}

interface ContactSectionProps {
  preselectedSpaceType: string;
  preselectedNote: string;
}

function loadSavedInquiry(): SavedInquiry | null {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as SavedInquiry;
    if (parsed && typeof parsed.summary === 'string' && typeof parsed.name === 'string') {
      return parsed;
    }
    return null;
  } catch {
    return null;
  }
}

export function ContactSection({ preselectedSpaceType, preselectedNote }: ContactSectionProps) {
  const [formData, setFormData] = useState<InquiryFormData>({
    name: '',
    phone: '',
    email: '',
    spaceType: preselectedSpaceType || SPACE_TYPE_OPTIONS[0],
    scope: SCOPE_OPTIONS[0],
    areaSqFt: '',
    notes: preselectedNote || '',
  });
  const [errors, setErrors] = useState<InquiryValidationErrors>({});
  const [savedInquiry, setSavedInquiry] = useState<SavedInquiry | null>(() => loadSavedInquiry());
  const [copiedField, setCopiedField] = useState<'phone' | 'email' | 'summary' | null>(null);

  useEffect(() => {
    if (preselectedSpaceType) {
      setFormData((prev) => ({
        ...prev,
        spaceType: preselectedSpaceType,
        notes: preselectedNote || prev.notes,
      }));
    }
  }, [preselectedSpaceType, preselectedNote]);

  const handleCopy = async (text: string, field: 'phone' | 'email' | 'summary') => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(field);
      window.setTimeout(() => {
        setCopiedField((current) => (current === field ? null : current));
      }, 2200);
    } catch {
      // Fallback copy for restricted clipboard environments
      const area = document.createElement('textarea');
      area.value = text;
      area.setAttribute('readonly', '');
      area.style.position = 'fixed';
      area.style.opacity = '0';
      document.body.appendChild(area);
      area.select();
      document.execCommand('copy');
      document.body.removeChild(area);
      setCopiedField(field);
      window.setTimeout(() => {
        setCopiedField((current) => (current === field ? null : current));
      }, 2200);
    }
  };

  const handleChange = (field: keyof InquiryFormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field as keyof InquiryValidationErrors]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validation = validateInquiry(formData);
    setErrors(validation);

    if (hasValidationErrors(validation)) {
      return;
    }

    const summary = formatInquirySummary(formData, BUSINESS_CONFIG.name);
    const entry: SavedInquiry = {
      summary,
      name: formData.name.trim(),
      spaceType: formData.spaceType,
      submittedAt: new Date().toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      }),
    };

    setSavedInquiry(entry);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(entry));
    } catch {
      // Ignore storage quota errors
    }
  };

  const handleResetInquiry = () => {
    setSavedInquiry(null);
    setErrors({});
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  };

  const telUrl = buildTelUrl(BUSINESS_CONFIG.phoneRaw);
  const directWhatsAppUrl = buildWhatsAppUrl(
    BUSINESS_CONFIG.whatsappNumber,
    `Hello ${BUSINESS_CONFIG.name}, I would like to schedule a design consultation.`
  );
  const directMailUrl = buildMailtoUrl(
    BUSINESS_CONFIG.email,
    `Interior Design Consultation — ${BUSINESS_CONFIG.name}`,
    `Hello ${BUSINESS_CONFIG.name},\n\nI would like to speak with the owner regarding an interior design project.\n\nName:\nPhone:\nCity / Location:\n`
  );

  const briefWhatsAppUrl = savedInquiry
    ? buildWhatsAppUrl(BUSINESS_CONFIG.whatsappNumber, savedInquiry.summary)
    : directWhatsAppUrl;
  const briefMailUrl = savedInquiry
    ? buildMailtoUrl(
        BUSINESS_CONFIG.email,
        `Project Inquiry: ${savedInquiry.spaceType} — ${savedInquiry.name}`,
        savedInquiry.summary
      )
    : directMailUrl;

  return (
    <section id="contact" className="bg-[var(--color-walnut)] py-20 text-[var(--color-surface-elevated)] lg:py-24">
      <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left column: Direct Owner Contact */}
          <div className="flex flex-col justify-between gap-10 lg:col-span-5">
            <div className="space-y-6">
              <p className="text-sm font-medium text-[#C8A878]">Direct Owner Contact</p>
              <h2 className="font-display text-[clamp(2.25rem,3.6vw,3.3rem)] font-semibold leading-[1.06] tracking-[-0.01em] text-[var(--color-surface-elevated)]">
                Start a conversation about your space
              </h2>
              <p className="max-w-[44ch] text-base leading-relaxed text-[#CFCAC0]">
                {BUSINESS_CONFIG.ownerGreeting}
              </p>

              {/* Primary working contact buttons */}
              <div className="grid grid-cols-1 gap-3 pt-2 sm:grid-cols-2 lg:grid-cols-1">
                <a
                  href={telUrl}
                  className="inline-flex h-12 items-center justify-between rounded-sm bg-[var(--color-surface-elevated)] px-5 text-sm font-semibold text-[var(--color-ink)] transition-colors hover:bg-[#EAE5DC]"
                >
                  <span className="inline-flex items-center gap-2.5">
                    <Phone className="h-4 w-4 text-[var(--color-brass-dark)]" aria-hidden="true" />
                    Call Owner Now
                  </span>
                  <span className="font-mono-num text-xs text-[var(--color-ink-muted)]">
                    {BUSINESS_CONFIG.phoneDisplay}
                  </span>
                </a>

                <a
                  href={directWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-12 items-center justify-between rounded-sm bg-[#8F6F42] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#7A5D36]"
                >
                  <span className="inline-flex items-center gap-2.5">
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    Message on WhatsApp
                  </span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>

                <a
                  href={directMailUrl}
                  className="inline-flex h-12 items-center justify-between rounded-sm border border-[#4A443C] px-5 text-sm font-medium text-[var(--color-surface-elevated)] transition-colors hover:border-[#8F6F42] hover:bg-[var(--color-walnut-soft)]"
                >
                  <span className="inline-flex items-center gap-2.5">
                    <Mail className="h-4 w-4 text-[#C8A878]" aria-hidden="true" />
                    Email the Studio
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-[#A9A295]" aria-hidden="true" />
                </a>
              </div>

              {/* Quick copy controls */}
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-1 text-xs text-[#CFCAC0]">
                <button
                  type="button"
                  onClick={() => handleCopy(BUSINESS_CONFIG.phoneDisplay, 'phone')}
                  className="inline-flex cursor-pointer items-center gap-1.5 transition-colors hover:text-white"
                >
                  {copiedField === 'phone' ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#C8A878]" aria-hidden="true" />
                      Phone copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      Copy phone
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => handleCopy(BUSINESS_CONFIG.email, 'email')}
                  className="inline-flex cursor-pointer items-center gap-1.5 transition-colors hover:text-white"
                >
                  {copiedField === 'email' ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#C8A878]" aria-hidden="true" />
                      Email copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      Copy email
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Studio hours & Google listing */}
            <div className="space-y-5 border-t border-[#3B3630] pt-6 text-sm">
              <div className="space-y-2">
                <p className="text-xs font-medium text-[#A9A295]">Consultation Hours</p>
                {BUSINESS_CONFIG.hours.map((row) => (
                  <div key={row.days} className="flex items-center justify-between gap-4 text-[#E6E2DA]">
                    <span>{row.days}</span>
                    <span
                      className={`text-xs text-[#CFCAC0] ${/\d/.test(row.time) ? 'font-mono-num' : 'font-sans'}`}
                    >
                      {row.time}
                    </span>
                  </div>
                ))}
              </div>

              <a
                href={BUSINESS_CONFIG.googleProfileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border-b border-[#8F6F42] pb-1 text-sm font-medium text-[#E6E2DA] transition-colors hover:text-white"
              >
                <MapPin className="h-4 w-4 text-[#C8A878]" aria-hidden="true" />
                Open Google Business Profile &amp; Directions
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right column: Consultation Inquiry Form */}
          <div className="rounded-sm bg-[var(--color-surface-elevated)] p-6 text-[var(--color-ink)] sm:p-8 lg:col-span-7 lg:p-10">
            {savedInquiry ? (
              <div className="flex h-full flex-col justify-between gap-8" data-testid="inquiry-confirmation">
                <div className="space-y-4">
                  <div className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--color-brass-dark)]">
                    <Check className="h-4 w-4" aria-hidden="true" />
                    Consultation brief ready
                  </div>
                  <h3 className="font-display text-[2rem] font-semibold leading-tight text-[var(--color-ink)]">
                    Thank you, {savedInquiry.name}.
                  </h3>
                  <p className="text-sm leading-relaxed text-[var(--color-ink-muted)]">
                    Your brief for <strong className="font-semibold text-[var(--color-ink)]">{savedInquiry.spaceType}</strong> is saved below ({savedInquiry.submittedAt}). Send it straight to the owner via WhatsApp or Email in one tap.
                  </p>

                  <pre className="whitespace-pre-wrap rounded-sm border border-[var(--color-line)] bg-[var(--color-canvas)] p-4 font-sans text-xs leading-relaxed text-[var(--color-ink)]">
                    {savedInquiry.summary}
                  </pre>
                </div>

                <div className="space-y-3">
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <a
                      href={briefWhatsAppUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-12 items-center justify-center gap-2 rounded-sm bg-[var(--color-walnut)] px-5 text-sm font-medium text-white transition-colors hover:bg-[var(--color-brass-dark)]"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      Send via WhatsApp
                    </a>
                    <a
                      href={briefMailUrl}
                      className="inline-flex h-12 items-center justify-center gap-2 rounded-sm border border-[var(--color-line-strong)] px-5 text-sm font-medium text-[var(--color-ink)] transition-colors hover:bg-[var(--color-surface)]"
                    >
                      <Mail className="h-4 w-4" aria-hidden="true" />
                      Send via Email
                    </a>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                    <button
                      type="button"
                      onClick={() => handleCopy(savedInquiry.summary, 'summary')}
                      className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-medium text-[var(--color-ink-muted)] transition-colors hover:text-[var(--color-ink)]"
                    >
                      {copiedField === 'summary' ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-[var(--color-brass-dark)]" aria-hidden="true" />
                          Summary copied
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          Copy project brief
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={handleResetInquiry}
                      className="cursor-pointer text-xs font-medium text-[var(--color-brass-dark)] underline underline-offset-4 transition-colors hover:text-[var(--color-ink)]"
                    >
                      Start a new inquiry
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                <div className="space-y-1.5">
                  <h3 className="font-display text-[1.95rem] font-semibold leading-tight text-[var(--color-ink)]">
                    Request a consultation brief
                  </h3>
                  <p className="text-sm text-[var(--color-ink-muted)]">
                    Share a few details to generate a pre-filled message for WhatsApp or Email.
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <label htmlFor="inquiry-name" className="block text-xs font-medium text-[var(--color-ink)]">
                      Full Name <span className="text-[var(--color-brass-dark)]">*</span>
                    </label>
                    <input
                      id="inquiry-name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => handleChange('name', e.target.value)}
                      placeholder="e.g. Rohan Mehta"
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'inquiry-name-error' : undefined}
                      className={`h-11 w-full rounded-sm border bg-[var(--color-canvas)] px-3.5 text-sm text-[var(--color-ink)] placeholder:text-[var(--color-ink-subtle)] focus:border-[var(--color-brass)] focus:outline-none ${
                        errors.name ? 'border-red-700' : 'border-[var(--color-line-strong)]'
                      }`}
                    />
                    {errors.name && (
                      <p id="inquiry-name-error" className="text-xs font-medium text-red-700" role="alert">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="inquiry-phone" className="block text-xs font-medium text-[var(--color-ink)]">
                      Phone / WhatsApp Number
                    </label>
                    <input
                      id="inquiry-phone"
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => handleChange('phone', e.target.value)}
                      placeholder="+91 98XXX XXXXX"
                      aria-invalid={Boolean(errors.phone)}
                      aria-describedby={errors.phone ? 'inquiry-phone-error' : undefined}
                      className={`h-11 w-full rounded-sm border bg-[var(--color-canvas)] px-3.5 text-sm text-[var(--color-ink)] placeholder:text-[var(--color-ink-subtle)] focus:border-[var(--color-brass)] focus:outline-none ${
                        errors.phone ? 'border-red-700' : 'border-[var(--color-line-strong)]'
                      }`}
                    />
                    {errors.phone && (
                      <p id="inquiry-phone-error" className="text-xs font-medium text-red-700" role="alert">
                        {errors.phone}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <label htmlFor="inquiry-email" className="block text-xs font-medium text-[var(--color-ink)]">
                      Email Address
                    </label>
                    <input
                      id="inquiry-email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => handleChange('email', e.target.value)}
                      placeholder="you@example.com"
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'inquiry-email-error' : undefined}
                      className={`h-11 w-full rounded-sm border bg-[var(--color-canvas)] px-3.5 text-sm text-[var(--color-ink)] placeholder:text-[var(--color-ink-subtle)] focus:border-[var(--color-brass)] focus:outline-none ${
                        errors.email ? 'border-red-700' : 'border-[var(--color-line-strong)]'
                      }`}
                    />
                    {errors.email && (
                      <p id="inquiry-email-error" className="text-xs font-medium text-red-700" role="alert">
                        {errors.email}
                      </p>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="inquiry-area" className="block text-xs font-medium text-[var(--color-ink)]">
                      Approximate Area (sq. ft.)
                    </label>
                    <input
                      id="inquiry-area"
                      type="text"
                      inputMode="numeric"
                      value={formData.areaSqFt}
                      onChange={(e) => handleChange('areaSqFt', e.target.value)}
                      placeholder="e.g. 1450"
                      className="font-mono-num h-11 w-full rounded-sm border border-[var(--color-line-strong)] bg-[var(--color-canvas)] px-3.5 text-sm text-[var(--color-ink)] placeholder:text-[var(--color-ink-subtle)] focus:border-[var(--color-brass)] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="inquiry-space" className="block text-xs font-medium text-[var(--color-ink)]">
                    Space Type <span className="text-[var(--color-brass-dark)]">*</span>
                  </label>
                  <select
                    id="inquiry-space"
                    value={formData.spaceType}
                    onChange={(e) => handleChange('spaceType', e.target.value)}
                    className="h-11 w-full rounded-sm border border-[var(--color-line-strong)] bg-[var(--color-canvas)] px-3.5 text-sm text-[var(--color-ink)] focus:border-[var(--color-brass)] focus:outline-none"
                  >
                    {SPACE_TYPE_OPTIONS.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>

                <fieldset className="space-y-2">
                  <legend className="text-xs font-medium text-[var(--color-ink)]">Project Scope</legend>
                  <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                    {SCOPE_OPTIONS.map((scope) => {
                      const active = formData.scope === scope;
                      return (
                        <button
                          key={scope}
                          type="button"
                          onClick={() => handleChange('scope', scope)}
                          aria-pressed={active}
                          className={`h-10 cursor-pointer whitespace-nowrap rounded-sm border px-2 text-xs font-medium transition-colors ${
                            active
                              ? 'border-[var(--color-walnut)] bg-[var(--color-walnut)] text-white'
                              : 'border-[var(--color-line)] bg-[var(--color-canvas)] text-[var(--color-ink-muted)] hover:border-[var(--color-line-strong)] hover:text-[var(--color-ink)]'
                          }`}
                        >
                          {scope}
                        </button>
                      );
                    })}
                  </div>
                </fieldset>

                <div className="space-y-1.5">
                  <label htmlFor="inquiry-notes" className="block text-xs font-medium text-[var(--color-ink)]">
                    Project Notes (Optional)
                  </label>
                  <textarea
                    id="inquiry-notes"
                    rows={3}
                    value={formData.notes}
                    onChange={(e) => handleChange('notes', e.target.value)}
                    placeholder="Share your target timeline, city/area, or finish preferences..."
                    className="w-full rounded-sm border border-[var(--color-line-strong)] bg-[var(--color-canvas)] p-3.5 text-sm text-[var(--color-ink)] placeholder:text-[var(--color-ink-subtle)] focus:border-[var(--color-brass)] focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-sm bg-[var(--color-walnut)] px-6 text-sm font-semibold text-white transition-colors hover:bg-[var(--color-brass-dark)]"
                >
                  Prepare Consultation Brief
                  <Send className="h-4 w-4" aria-hidden="true" />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

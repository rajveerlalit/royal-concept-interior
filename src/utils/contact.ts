export type SpaceCategory = 'All' | 'Living' | 'Kitchen' | 'Bedroom' | 'Workspace' | 'Dining';

export interface InquiryFormData {
  name: string;
  phone: string;
  email: string;
  spaceType: string;
  scope: string;
  areaSqFt: string;
  notes: string;
}

export interface InquiryValidationErrors {
  name?: string;
  phone?: string;
  email?: string;
  spaceType?: string;
}

export interface PortfolioProject {
  id: string;
  title: string;
  category: Exclude<SpaceCategory, 'All'>;
  summary: string;
  description: string;
  materials: string[];
  areaLabel: string;
  durationLabel: string;
  year: string;
  imageUrl: string;
  imageAlt: string;
  featured?: boolean;
  serviceMatch: string;
}

/**
 * Keeps digits and leading plus sign for safe tel: URLs.
 */
export function sanitizeTelNumber(raw: string): string {
  const trimmed = raw.trim();
  const hasPlus = trimmed.startsWith('+');
  const digits = trimmed.replace(/\D/g, '');
  return hasPlus ? `+${digits}` : digits;
}

/**
 * Keeps digits only for WhatsApp wa.me links.
 */
export function sanitizeWhatsAppNumber(raw: string): string {
  return raw.replace(/\D/g, '');
}

export function buildTelUrl(phone: string): string {
  const cleaned = sanitizeTelNumber(phone);
  return cleaned ? `tel:${cleaned}` : 'tel:';
}

export function buildWhatsAppUrl(whatsappNumber: string, message: string): string {
  const digits = sanitizeWhatsAppNumber(whatsappNumber);
  const encoded = encodeURIComponent(message.trim());
  return `https://wa.me/${digits}?text=${encoded}`;
}

export function buildMailtoUrl(email: string, subject: string, body: string): string {
  const params = new URLSearchParams({
    subject: subject.trim(),
    body: body.trim(),
  });
  return `mailto:${email.trim()}?${params.toString().replace(/\+/g, '%20')}`;
}

export function validateInquiry(data: InquiryFormData): InquiryValidationErrors {
  const errors: InquiryValidationErrors = {};
  const trimmedName = data.name.trim();
  const trimmedPhone = data.phone.trim();
  const trimmedEmail = data.email.trim();

  if (trimmedName.length < 2) {
    errors.name = 'Please enter your full name.';
  }

  const phoneDigits = trimmedPhone.replace(/\D/g, '');
  const hasValidPhone = phoneDigits.length >= 8 && phoneDigits.length <= 15;
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const hasValidEmail = trimmedEmail.length > 0 && emailPattern.test(trimmedEmail);

  if (!trimmedPhone && !trimmedEmail) {
    errors.phone = 'Please provide a phone number or email address.';
  } else if (trimmedPhone && !hasValidPhone) {
    errors.phone = 'Enter a valid phone number (8 to 15 digits).';
  }

  if (trimmedEmail && !hasValidEmail) {
    errors.email = 'Enter a valid email address.';
  }

  if (!data.spaceType.trim()) {
    errors.spaceType = 'Please choose a space type.';
  }

  return errors;
}

export function hasValidationErrors(errors: InquiryValidationErrors): boolean {
  return Object.keys(errors).length > 0;
}

export function formatInquirySummary(data: InquiryFormData, businessName: string): string {
  const lines = [
    `Hello ${businessName},`,
    '',
    'I would like to book an interior design consultation.',
    '',
    `Name: ${data.name.trim()}`,
  ];

  if (data.phone.trim()) lines.push(`Phone: ${data.phone.trim()}`);
  if (data.email.trim()) lines.push(`Email: ${data.email.trim()}`);
  if (data.spaceType.trim()) lines.push(`Space Type: ${data.spaceType.trim()}`);
  if (data.scope.trim()) lines.push(`Project Scope: ${data.scope.trim()}`);
  if (data.areaSqFt.trim()) lines.push(`Approximate Area: ${data.areaSqFt.trim()} sq. ft.`);
  if (data.notes.trim()) {
    lines.push('');
    lines.push(`Project Notes: ${data.notes.trim()}`);
  }

  return lines.join('\n');
}

export function filterProjectsByCategory(
  projects: PortfolioProject[],
  category: SpaceCategory
): PortfolioProject[] {
  if (category === 'All') return projects;
  return projects.filter((project) => project.category === category);
}

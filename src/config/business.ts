/**
 * Single source of truth for Royal Concept Interiors contact details.
 * Update phone, whatsappNumber, email, and address with the owner's exact
 * verified details from the Google Business Profile before publishing.
 */
export interface BusinessConfig {
  name: string;
  tagline: string;
  googleProfileUrl: string;
  phoneDisplay: string;
  phoneRaw: string;
  whatsappNumber: string;
  email: string;
  studioLocation: string;
  serviceArea: string;
  hours: {
    days: string;
    time: string;
  }[];
  ownerGreeting: string;
  isPlaceholderContact: boolean;
}

export const BUSINESS_CONFIG: BusinessConfig = {
  name: 'Royal Concept Interiors',
  tagline: 'Bespoke Residential, Commercial & Turnkey Design',
  googleProfileUrl: 'https://share.google/ugdy5gYs6cl7hB3OL',
  phoneDisplay: '+91 98000 00000',
  phoneRaw: '+919800000000',
  whatsappNumber: '919800000000',
  email: 'contact@royalconceptinteriors.com',
  studioLocation: 'Visit our Google Business Profile for exact directions & map pin',
  serviceArea: 'Full-home residences, luxury apartments, villas & commercial offices',
  hours: [
    { days: 'Monday – Saturday', time: '10:00 AM – 7:30 PM' },
    { days: 'Sunday', time: 'By prior appointment' },
  ],
  ownerGreeting:
    'Speak directly with the owner to discuss your floor plan, finishes, timeline, and budget—no intermediaries.',
  isPlaceholderContact: true,
};

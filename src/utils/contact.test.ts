import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildMailtoUrl,
  buildTelUrl,
  buildWhatsAppUrl,
  filterProjectsByCategory,
  formatInquirySummary,
  hasValidationErrors,
  sanitizeTelNumber,
  sanitizeWhatsAppNumber,
  validateInquiry,
  type PortfolioProject,
} from './contact';

test('sanitizes tel and whatsapp phone numbers cleanly', () => {
  assert.equal(sanitizeTelNumber('+91 98765-43210'), '+919876543210');
  assert.equal(sanitizeWhatsAppNumber('+91 98765-43210'), '919876543210');
  assert.equal(buildTelUrl('+91 98765-43210'), 'tel:+919876543210');
});

test('builds properly encoded WhatsApp and mailto URLs', () => {
  const waUrl = buildWhatsAppUrl('+91 98765 43210', 'Hello Royal Concept Interiors');
  assert.equal(waUrl, 'https://wa.me/919876543210?text=Hello%20Royal%20Concept%20Interiors');

  const mailUrl = buildMailtoUrl(
    'owner@example.com',
    'Kitchen Inquiry',
    'Hello team, I want a quote.'
  );
  assert.match(mailUrl, /^mailto:owner@example\.com\?subject=Kitchen%20Inquiry&body=Hello%20team/);
});

test('validates inquiry form inputs strictly', () => {
  const emptyErrors = validateInquiry({
    name: '',
    phone: '',
    email: '',
    spaceType: '',
    scope: 'Design & Execution',
    areaSqFt: '',
    notes: '',
  });
  assert.equal(hasValidationErrors(emptyErrors), true);
  assert.ok(emptyErrors.name);
  assert.ok(emptyErrors.phone);
  assert.ok(emptyErrors.spaceType);

  const badEmailErrors = validateInquiry({
    name: 'Asha',
    phone: '',
    email: 'not-an-email',
    spaceType: 'Bedroom Suite',
    scope: 'Consultation',
    areaSqFt: '500',
    notes: '',
  });
  assert.ok(badEmailErrors.email);

  const validErrors = validateInquiry({
    name: 'Asha Verma',
    phone: '+91 98111 22334',
    email: 'asha@example.com',
    spaceType: 'Full-Home Residential',
    scope: 'Design & Execution',
    areaSqFt: '1800',
    notes: '3BHK handover next quarter',
  });
  assert.equal(hasValidationErrors(validErrors), false);
});

test('formats inquiry summary and filters projects by category', () => {
  const summary = formatInquirySummary(
    {
      name: 'Rohan',
      phone: '9876543210',
      email: '',
      spaceType: 'Modular Kitchen & Joinery',
      scope: 'Renovation',
      areaSqFt: '280',
      notes: 'Stone island preference',
    },
    'Royal Concept Interiors'
  );
  assert.match(summary, /Hello Royal Concept Interiors/);
  assert.match(summary, /Name: Rohan/);
  assert.match(summary, /Approximate Area: 280 sq\. ft\./);

  const sampleProjects: PortfolioProject[] = [
    {
      id: '1',
      title: 'Living A',
      category: 'Living',
      summary: '',
      description: '',
      materials: [],
      areaLabel: '500 sq. ft.',
      durationLabel: '6 Weeks',
      year: '2026',
      imageUrl: '',
      imageAlt: '',
      serviceMatch: 'Full-Home Residential',
    },
    {
      id: '2',
      title: 'Kitchen B',
      category: 'Kitchen',
      summary: '',
      description: '',
      materials: [],
      areaLabel: '300 sq. ft.',
      durationLabel: '5 Weeks',
      year: '2026',
      imageUrl: '',
      imageAlt: '',
      serviceMatch: 'Modular Kitchen & Joinery',
    },
  ];

  assert.equal(filterProjectsByCategory(sampleProjects, 'All').length, 2);
  assert.equal(filterProjectsByCategory(sampleProjects, 'Kitchen').length, 1);
  assert.equal(filterProjectsByCategory(sampleProjects, 'Kitchen')[0].id, '2');
  assert.equal(filterProjectsByCategory(sampleProjects, 'Dining').length, 0);
});

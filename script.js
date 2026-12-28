/**
 * Royal Concept Interiors — Pure Vanilla JS
 * Verified Google Business Profile details (kgmid=/g/11p35zq68x)
 */

const BUSINESS = {
  name: 'Royal Concept Interiors',
  phoneDisplay: '+91 96503 04302',
  phoneRaw: '+919650304302',
  whatsappNumber: '919650304302',
  address: 'Shop No 36, Main Market, Block A, Jalpura, Noida, Uttar Pradesh 201304, India',
  googleProfileUrl: 'https://share.google/ugdy5gYs6cl7hB3OL',
};

const PROJECTS = [
  {
    id: 'travertine-kitchen',
    title: 'Travertine Monolith Kitchen',
    category: 'Kitchen',
    serviceMatch: 'Modular Kitchen & Wardrobes',
    area: '340 sq. ft.',
    duration: '6 Weeks',
    year: '2026',
    summary: 'Handleless floor-to-ceiling walnut cabinetry paired with a solid honed stone island.',
    description:
      'Engineered for clean workflow and quiet visual order. Concealed appliance garages keep daily clutter tucked away, while the mitered travertine island and brushed brass faucet ground the kitchen.',
    materials: ['Honed Travertine', 'Smoked Walnut Veneer', 'Brushed Brass', 'Warm Task LEDs'],
    image: './src/assets/images/project_kitchen_1798451462690.jpg',
    alt: 'Modern modular kitchen with solid beige travertine island, tall smoked walnut cabinets, and brushed brass tap',
  },
  {
    id: 'curved-dining',
    title: 'Curved Alcove Dining Room',
    category: 'Dining',
    serviceMatch: 'Full-Home Interiors',
    area: '380 sq. ft.',
    duration: '5 Weeks',
    year: '2025',
    summary: 'Sculpted lime plaster alcove wall framing an oval stone dining table.',
    description:
      'Soft architectural plaster curves diffuse afternoon daylight and elevate acoustics. Above, a slim linear brass chandelier anchors the table while keeping sightlines bright and open.',
    materials: ['Lime Plaster', 'Solid Travertine Table', 'Cord-Woven Walnut Chairs', 'Linear Brass'],
    image: './src/assets/images/project_dining_1798451465372.jpg',
    alt: 'Minimalist dining room with oval travertine table, walnut chairs, linear brass chandelier, and curved plaster alcove',
  },
  {
    id: 'slatted-bedroom',
    title: 'Timber Slatted Primary Suite',
    category: 'Bedroom',
    serviceMatch: 'Full-Home Interiors',
    area: '410 sq. ft.',
    duration: '5 Weeks',
    year: '2025',
    summary: 'Vertical dark walnut slats softened by boucle upholstery and recessed warm lighting.',
    description:
      'Floating bedside niches with dimmable LEDs preserve floor space while adding gentle evening depth. Crisp linen layering creates a restful contrast against the structured timber wall.',
    materials: ['Walnut Wall Slats', 'Ivory Boucle', 'Alabaster Pendant', 'Oak Flooring'],
    image: './src/assets/images/project_bedroom_1798451463310.jpg',
    alt: 'Serene master bedroom with dark vertical walnut slats, upholstered boucle bed, recessed lit niches, and pendant light',
  },
  {
    id: 'executive-studio',
    title: 'Executive Studio & Library',
    category: 'Workspace',
    serviceMatch: 'Commercial & Office',
    area: '540 sq. ft.',
    duration: '7 Weeks',
    year: '2026',
    summary: 'Focused office interior pairing steel-framed glass partitions with full-height shelving.',
    description:
      'Balances acoustic separation and natural light across the studio floor. Custom oak and matte charcoal cabinetry organizes books, drawings, and material libraries cleanly.',
    materials: ['Solid Walnut Table', 'Matte Charcoal Lacquer', 'Natural Oak Shelving', 'Steel & Glass'],
    image: './src/assets/images/project_workspace_1798451462682.jpg',
    alt: 'Executive studio office with solid walnut table, charcoal and oak library shelving, and steel-framed glass partition',
  },
  {
    id: 'alabaster-salon',
    title: 'Alabaster & Fluted Walnut Salon',
    category: 'Living',
    serviceMatch: 'Full-Home Interiors',
    area: '620 sq. ft.',
    duration: '8 Weeks',
    year: '2026',
    summary: 'Serene family living room anchored by custom fluted millwork and sheer daylight drapery.',
    description:
      'Floor-to-ceiling fluted walnut cabinetry conceals storage and media wiring without visual noise. Soft oatmeal upholstery and honed travertine keep the room calm throughout the day.',
    materials: ['Fluted Smoked Walnut', 'Mineral Plaster', 'Honed Travertine', 'Oatmeal Linen'],
    image: './src/assets/images/hero_living_space_1798451463385.jpg',
    alt: 'Spacious living room with fluted smoked walnut wall paneling, oatmeal linen sofa, and travertine coffee table',
  },
];

const STORAGE_KEY = 'rci_noida_inquiry_v2';

/* ---------- Pure Helpers (exported for Node unit tests) ---------- */

function sanitizeDigits(raw) {
  return String(raw || '').replace(/\D/g, '');
}

function buildWhatsAppUrl(phoneDigits, message) {
  const clean = sanitizeDigits(phoneDigits);
  return `https://wa.me/${clean}?text=${encodeURIComponent(String(message || '').trim())}`;
}

function buildSmsUrl(phoneRaw, message) {
  const clean = String(phoneRaw || '').replace(/[^\d+]/g, '');
  return `sms:${clean}?body=${encodeURIComponent(String(message || '').trim())}`;
}

function filterProjects(projects, category) {
  if (!category || category === 'All') return projects;
  return projects.filter((item) => item.category === category);
}

function validateInquiry(data) {
  const errors = {};
  const name = String(data.name || '').trim();
  const phoneDigits = sanitizeDigits(data.phone);

  if (name.length < 2) {
    errors.name = 'Please enter your name.';
  }
  if (phoneDigits.length < 8 || phoneDigits.length > 15) {
    errors.phone = 'Enter a valid phone number (8–15 digits).';
  }
  return errors;
}

function formatInquiryBrief(data) {
  const lines = [
    `Hello ${BUSINESS.name},`,
    '',
    'I would like to book a consultation / site visit.',
    '',
    `Name: ${String(data.name || '').trim()}`,
    `Phone: ${String(data.phone || '').trim()}`,
    `Service: ${String(data.spaceType || '').trim()}`,
    `Scope: ${String(data.scope || '').trim()}`,
  ];

  const area = String(data.area || '').trim();
  if (area) lines.push(`Approx. Area: ${area} sq. ft.`);

  const notes = String(data.notes || '').trim();
  if (notes) {
    lines.push('');
    lines.push(`Details: ${notes}`);
  }

  return lines.join('\n');
}

/* ---------- Browser DOM Wiring ---------- */

function copyText(text, buttonEl, defaultLabel, doneLabel) {
  const finish = () => {
    buttonEl.textContent = doneLabel;
    window.setTimeout(() => {
      buttonEl.textContent = defaultLabel;
    }, 2000);
  };

  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(finish).catch(() => fallbackCopy(text, finish));
  } else {
    fallbackCopy(text, finish);
  }
}

function fallbackCopy(text, onDone) {
  const textarea = document.createElement('textarea');
  textarea.value = text;
  textarea.setAttribute('readonly', '');
  textarea.style.position = 'fixed';
  textarea.style.opacity = '0';
  document.body.appendChild(textarea);
  textarea.select();
  try {
    document.execCommand('copy');
  } catch {
    // Ignore clipboard failure
  }
  document.body.removeChild(textarea);
  onDone();
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function initApp() {
  const yearEl = document.getElementById('footerYear');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  // Mobile menu toggle
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileNav = document.getElementById('mobileNav');
  if (mobileMenuBtn && mobileNav) {
    mobileMenuBtn.addEventListener('click', () => {
      const isHidden = mobileNav.hasAttribute('hidden');
      if (isHidden) {
        mobileNav.removeAttribute('hidden');
        mobileMenuBtn.setAttribute('aria-expanded', 'true');
        mobileMenuBtn.setAttribute('aria-label', 'Close navigation menu');
      } else {
        mobileNav.setAttribute('hidden', '');
        mobileMenuBtn.setAttribute('aria-expanded', 'false');
        mobileMenuBtn.setAttribute('aria-label', 'Open navigation menu');
      }
    });

    mobileNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mobileNav.setAttribute('hidden', '');
        mobileMenuBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Portfolio rendering & filtering
  const projectsGrid = document.getElementById('projectsGrid');
  const projectCount = document.getElementById('projectCount');
  const filterButtons = Array.from(document.querySelectorAll('.filter-btn'));
  const dialog = document.getElementById('projectDialog');
  let activeProject = null;

  function renderProjects(category) {
    if (!projectsGrid) return;
    const list = filterProjects(PROJECTS, category);
    if (projectCount) {
      projectCount.textContent = `Showing ${list.length} ${list.length === 1 ? 'space' : 'spaces'}`;
    }

    projectsGrid.innerHTML = list
      .map(
        (p, index) => `
      <article class="project-card${category === 'All' && index === 0 ? ' project-card-featured' : ''}">
        <button type="button" class="project-trigger" data-project-id="${escapeHtml(p.id)}" aria-label="View details for ${escapeHtml(p.title)}">
          <div class="project-thumb">
            <img src="${escapeHtml(p.image)}" alt="${escapeHtml(p.alt)}" referrerpolicy="no-referrer" />
          </div>
          <div class="project-copy">
            <div class="project-meta-line">
              <span>${escapeHtml(p.category)}</span>
              <span aria-hidden="true">·</span>
              <span class="mono-num">${escapeHtml(p.area)}</span>
              <span aria-hidden="true">·</span>
              <span class="mono-num">${escapeHtml(p.year)}</span>
            </div>
            <div class="project-title-row">
              <h3 class="project-title">${escapeHtml(p.title)}</h3>
              <span aria-hidden="true">↗</span>
            </div>
            <p class="project-summary">${escapeHtml(p.summary)}</p>
            <span class="project-action-text">Inspect materials &amp; details</span>
          </div>
        </button>
      </article>`
      )
      .join('');

    projectsGrid.querySelectorAll('.project-trigger').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-project-id');
        const found = PROJECTS.find((p) => p.id === id);
        if (found) openProjectDialog(found);
      });
    });
  }

  function openProjectDialog(project) {
    if (!dialog) return;
    activeProject = project;
    document.getElementById('dialogImg').setAttribute('src', project.image);
    document.getElementById('dialogImg').setAttribute('alt', project.alt);
    document.getElementById('dialogMeta').textContent = `${project.category} · ${project.year}`;
    document.getElementById('dialogTitle').textContent = project.title;
    document.getElementById('dialogDesc').textContent = project.description;
    document.getElementById('dialogArea').textContent = project.area;
    document.getElementById('dialogDuration').textContent = project.duration;
    document.getElementById('dialogMaterials').textContent = project.materials.join(' · ');

    const waBtn = document.getElementById('dialogWhatsAppBtn');
    if (waBtn) {
      waBtn.setAttribute(
        'href',
        buildWhatsAppUrl(
          BUSINESS.whatsappNumber,
          `Hello ${BUSINESS.name}, I liked "${project.title}" (${project.area}) and would like to discuss something similar.`
        )
      );
    }

    if (!dialog.open) dialog.showModal();
  }

  if (dialog) {
    document.getElementById('dialogCloseBtn')?.addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', (event) => {
      if (event.target === dialog) dialog.close();
    });
    document.getElementById('dialogInquireBtn')?.addEventListener('click', () => {
      if (!activeProject) return;
      preselectInquiry(
        activeProject.serviceMatch,
        `Interested in a design similar to "${activeProject.title}" (${activeProject.area}).`
      );
      dialog.close();
    });
  }

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const cat = btn.getAttribute('data-filter') || 'All';
      filterButtons.forEach((other) => {
        const isActive = other === btn;
        other.classList.toggle('active', isActive);
        other.setAttribute('aria-pressed', String(isActive));
      });
      renderProjects(cat);
    });
  });

  renderProjects('All');

  // Service inquire buttons
  document.querySelectorAll('.service-inquire-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const spaceType = btn.getAttribute('data-space-type') || 'Full-Home Interiors';
      preselectInquiry(spaceType, `Inquiry regarding ${spaceType}.`);
    });
  });

  // Copy Phone & Address buttons
  const copyPhoneBtn = document.getElementById('copyPhoneBtn');
  if (copyPhoneBtn) {
    copyPhoneBtn.addEventListener('click', () =>
      copyText(BUSINESS.phoneDisplay, copyPhoneBtn, 'Copy Phone', 'Phone Copied ✓')
    );
  }

  const copyAddressBtn = document.getElementById('copyAddressBtn');
  if (copyAddressBtn) {
    copyAddressBtn.addEventListener('click', () =>
      copyText(BUSINESS.address, copyAddressBtn, 'Copy Address', 'Address Copied ✓')
    );
  }

  // Inquiry form & scope selector
  const form = document.getElementById('inquiryForm');
  const confirmation = document.getElementById('inquiryConfirmation');
  const clientName = document.getElementById('clientName');
  const clientPhone = document.getElementById('clientPhone');
  const spaceTypeSelect = document.getElementById('spaceType');
  const approxArea = document.getElementById('approxArea');
  const projectNotes = document.getElementById('projectNotes');
  const nameErr = document.getElementById('clientNameError');
  const phoneErr = document.getElementById('clientPhoneError');
  const scopeBtns = Array.from(document.querySelectorAll('.scope-btn'));
  let selectedScope = 'Design & Execution';
  let lastSavedBrief = '';

  function preselectInquiry(spaceType, note) {
    if (confirmation && !confirmation.hasAttribute('hidden')) {
      confirmation.setAttribute('hidden', '');
      form?.removeAttribute('hidden');
    }
    if (spaceTypeSelect) spaceTypeSelect.value = spaceType;
    if (projectNotes && note) projectNotes.value = note;
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  scopeBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      selectedScope = btn.getAttribute('data-scope') || 'Design & Execution';
      scopeBtns.forEach((other) => {
        const isActive = other === btn;
        other.classList.toggle('active', isActive);
        other.setAttribute('aria-pressed', String(isActive));
      });
    });
  });

  function showConfirmation(name, brief) {
    lastSavedBrief = brief;
    form?.setAttribute('hidden', '');
    confirmation?.removeAttribute('hidden');
    const heading = document.getElementById('confirmHeading');
    if (heading) heading.textContent = `Thank you, ${name}.`;
    const preview = document.getElementById('briefPreview');
    if (preview) preview.textContent = brief;
    const waLink = document.getElementById('confirmWhatsAppLink');
    if (waLink) waLink.setAttribute('href', buildWhatsAppUrl(BUSINESS.whatsappNumber, brief));
    const smsLink = document.getElementById('confirmSmsLink');
    if (smsLink) smsLink.setAttribute('href', buildSmsUrl(BUSINESS.phoneRaw, brief));
  }

  function clearFieldError(input, errEl) {
    input?.removeAttribute('aria-invalid');
    if (errEl) {
      errEl.textContent = '';
      errEl.setAttribute('hidden', '');
    }
  }

  clientName?.addEventListener('input', () => clearFieldError(clientName, nameErr));
  clientPhone?.addEventListener('input', () => clearFieldError(clientPhone, phoneErr));

  form?.addEventListener('submit', (event) => {
    event.preventDefault();
    const data = {
      name: clientName?.value || '',
      phone: clientPhone?.value || '',
      spaceType: spaceTypeSelect?.value || '',
      scope: selectedScope,
      area: approxArea?.value || '',
      notes: projectNotes?.value || '',
    };

    const errors = validateInquiry(data);
    clearFieldError(clientName, nameErr);
    clearFieldError(clientPhone, phoneErr);

    if (errors.name) {
      clientName?.setAttribute('aria-invalid', 'true');
      if (nameErr) {
        nameErr.textContent = errors.name;
        nameErr.removeAttribute('hidden');
      }
    }
    if (errors.phone) {
      clientPhone?.setAttribute('aria-invalid', 'true');
      if (phoneErr) {
        phoneErr.textContent = errors.phone;
        phoneErr.removeAttribute('hidden');
      }
    }
    if (Object.keys(errors).length > 0) return;

    const brief = formatInquiryBrief(data);
    const saved = { name: data.name.trim(), brief };
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(saved));
    } catch {
      // Ignore storage error
    }
    showConfirmation(saved.name, saved.brief);
  });

  const copyBriefBtn = document.getElementById('copyBriefBtn');
  if (copyBriefBtn) {
    copyBriefBtn.addEventListener('click', () =>
      copyText(lastSavedBrief, copyBriefBtn, 'Copy Brief Text', 'Brief Copied ✓')
    );
  }

  document.getElementById('newInquiryBtn')?.addEventListener('click', () => {
    confirmation?.setAttribute('hidden', '');
    form?.removeAttribute('hidden');
    lastSavedBrief = '';
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage error
    }
  });

  // Restore saved brief across reloads
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const saved = JSON.parse(raw);
      if (saved && typeof saved.name === 'string' && typeof saved.brief === 'string') {
        showConfirmation(saved.name, saved.brief);
      }
    }
  } catch {
    // Ignore invalid stored payload
  }
}

if (typeof document !== 'undefined') {
  initApp();
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    BUSINESS,
    PROJECTS,
    sanitizeDigits,
    buildWhatsAppUrl,
    buildSmsUrl,
    filterProjects,
    validateInquiry,
    formatInquiryBrief,
  };
}

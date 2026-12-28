import heroLivingImg from '../assets/images/hero_living_space_1798451463385.jpg';
import kitchenImg from '../assets/images/project_kitchen_1798451462690.jpg';
import bedroomImg from '../assets/images/project_bedroom_1798451463310.jpg';
import workspaceImg from '../assets/images/project_workspace_1798451462682.jpg';
import diningImg from '../assets/images/project_dining_1798451465372.jpg';
import craftMaterialsImg from '../assets/images/craft_materials_1798451463383.jpg';
import type { PortfolioProject, SpaceCategory } from '../utils/contact';

export const HERO_IMAGE = {
  src: heroLivingImg,
  alt: 'Minimalist contemporary living room with warm plaster walls, fluted walnut paneling, linen sofa, and travertine coffee table in morning light',
};

export const CRAFT_IMAGE = {
  src: craftMaterialsImg,
  alt: 'Curated interior design material swatches on limestone: honed travertine tile, smoked walnut veneer, antique brass pull, ivory boucle, raw linen, and scale ruler',
};

export const SPACE_CATEGORIES: SpaceCategory[] = [
  'All',
  'Living',
  'Kitchen',
  'Bedroom',
  'Dining',
  'Workspace',
];

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'travertine-monolith-kitchen',
    title: 'Travertine Monolith Kitchen',
    category: 'Kitchen',
    summary: 'Handleless floor-to-ceiling walnut cabinetry paired with a solid stone island.',
    description:
      'Designed around effortless workflow and quiet visual order. Concealed appliance garages keep daily clutter out of sight, while a mitered travertine island and unlacquered brass tap act as the sculptural centerpiece.',
    materials: ['Honed Beige Travertine', 'Quarter-Cut Walnut', 'Brushed Brass', 'Integrated Lighting'],
    areaLabel: '340 sq. ft.',
    durationLabel: '6 Weeks',
    year: '2026',
    imageUrl: kitchenImg,
    imageAlt: 'Bespoke modular kitchen with solid travertine island, tall smoked walnut cabinetry, and brushed brass faucet',
    featured: true,
    serviceMatch: 'Modular Kitchen & Joinery',
  },
  {
    id: 'curved-alcove-dining',
    title: 'Curved Alcove Dining Room',
    category: 'Dining',
    summary: 'Sculptural plaster gallery wall framing a monolithic oval stone table.',
    description:
      'Architectural plaster curves soften the room acoustics and invite warm late-afternoon shadows. Overhead, a delicate linear brass chandelier defines the dining table without blocking garden sightlines.',
    materials: ['Sculpted Lime Plaster', 'Solid Travertine Table', 'Cord-Woven Walnut Chairs', 'Linear Brass'],
    areaLabel: '380 sq. ft.',
    durationLabel: '5 Weeks',
    year: '2025',
    imageUrl: diningImg,
    imageAlt: 'Modern dining room with oval travertine table, walnut chairs, linear brass chandelier, and curved lime plaster alcove wall',
    serviceMatch: 'Turnkey Renovation',
  },
  {
    id: 'quiet-suite-bedroom',
    title: 'Timber Slatted Primary Suite',
    category: 'Bedroom',
    summary: 'Warm vertical walnut acoustics softened by boucle upholstery and alabaster glow.',
    description:
      'Recessed bedside niches with dimmable warm LEDs free up floor space while creating gentle evening ambiance. Layered raw linen textiles contrast cleanly against structured dark timber joinery.',
    materials: ['Walnut Acoustic Slats', 'Ivory Boucle', 'Hand-carved Alabaster', 'European Oak Flooring'],
    areaLabel: '410 sq. ft.',
    durationLabel: '5 Weeks',
    year: '2025',
    imageUrl: bedroomImg,
    imageAlt: 'Luxury master bedroom suite featuring vertical dark walnut wall slats, boucle bed frame, recessed lit niches, and alabaster pendant',
    serviceMatch: 'Full-Home Residential',
  },
  {
    id: 'executive-studio-library',
    title: 'Executive Studio & Library',
    category: 'Workspace',
    summary: 'Focused commercial workspace defined by steel-framed glass and oak shelving.',
    description:
      'Balances acoustic privacy and openness using slim black steel partitions and natural travertine flooring. Full-height matte charcoal and oak shelving keeps material libraries, plans, and books cleanly indexed.',
    materials: ['Solid Walnut Table', 'Matte Charcoal Lacquer', 'Natural Oak Shelving', 'Steel & Clear Glass'],
    areaLabel: '540 sq. ft.',
    durationLabel: '7 Weeks',
    year: '2026',
    imageUrl: workspaceImg,
    imageAlt: 'Executive studio office with solid walnut meeting table, oak and charcoal built-in library shelving, and steel-framed glass partition',
    serviceMatch: 'Commercial & Office',
  },
  {
    id: 'alabaster-living-salon',
    title: 'Alabaster & Smoked Walnut Salon',
    category: 'Living',
    summary: 'Calm double-aspect living room grounded in lime plaster and fluted millwork.',
    description:
      'Floor-to-ceiling fluted walnut storage anchors the seating zone while concealing media wiring and display niches. Soft linen drapery tempers daylight across honed travertine and textured wool.',
    materials: ['Lime Plaster', 'Fluted Smoked Walnut', 'Honed Travertine', 'Belgian Linen'],
    areaLabel: '620 sq. ft.',
    durationLabel: '8 Weeks',
    year: '2026',
    imageUrl: heroLivingImg,
    imageAlt: 'Contemporary luxury living room with fluted smoked walnut wall paneling, oatmeal linen sofa, and sheer daylight curtains',
    serviceMatch: 'Full-Home Residential',
  },
];

export interface ServiceItem {
  index: string;
  title: string;
  scopeLabel: string;
  description: string;
  deliverables: string[];
  spaceTypeDefault: string;
}

export const CORE_SERVICES: ServiceItem[] = [
  {
    index: '01',
    title: 'Full-Home Residential Interiors',
    scopeLabel: 'Concept to Handover',
    description:
      'Complete architectural planning, custom millwork, lighting layers, furniture curation, and final styling tailored to apartments, villas, and family homes.',
    deliverables: ['Space planning & furniture layouts', '3D visualizations & material boards', 'Site execution & styling'],
    spaceTypeDefault: 'Full-Home Residential',
  },
  {
    index: '02',
    title: 'Modular Kitchens & Bespoke Joinery',
    scopeLabel: 'Precision Millwork',
    description:
      'Ergonomic kitchens, walk-in wardrobes, wall paneling, and custom storage crafted in moisture-resistant core boards, veneers, stone, and soft-close hardware.',
    deliverables: ['Workflow & ergonomic zoning', 'Appliance & lighting integration', 'Factory-finished installation'],
    spaceTypeDefault: 'Modular Kitchen & Joinery',
  },
  {
    index: '03',
    title: 'Commercial & Executive Workspaces',
    scopeLabel: 'Offices & Studios',
    description:
      'Purpose-built studios, showrooms, and offices designed for acoustic comfort, brand character, and durable day-to-day performance.',
    deliverables: ['Glass partitioning & ceiling design', 'Reception & meeting suite millwork', 'HVAC & electrical coordination'],
    spaceTypeDefault: 'Commercial & Office',
  },
  {
    index: '04',
    title: 'Turnkey Renovation & Execution',
    scopeLabel: 'Single-Point Ownership',
    description:
      'Structured end-to-end execution covering civil alterations, flooring, false ceilings, painting, plumbing, electrical, and snag-free handover.',
    deliverables: ['Itemized bill of quantities', 'Milestone schedule tracking', 'Owner-supervised quality checks'],
    spaceTypeDefault: 'Turnkey Renovation',
  },
];

export interface ProcessStep {
  number: string;
  title: string;
  detail: string;
}

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Site Visit & Brief',
    detail: 'Walk the space directly with the owner to understand measurements, light, lifestyle goals, and budget.',
  },
  {
    number: '02',
    title: 'Space Planning & 3D',
    detail: 'Approve clear floor plans, circulation flow, and photoreal 3D views before any material is ordered.',
  },
  {
    number: '03',
    title: 'Material Curation',
    detail: 'Review physical wood veneers, stone slabs, hardware, and fabric swatches together in natural daylight.',
  },
  {
    number: '04',
    title: 'Turnkey Handover',
    detail: 'Supervised carpentry, civil work, lighting, and deep finishing delivered against an agreed timeline.',
  },
];

export const SPACE_TYPE_OPTIONS = [
  'Full-Home Residential',
  'Modular Kitchen & Joinery',
  'Living or Dining Makeover',
  'Bedroom Suite',
  'Commercial & Office',
  'Turnkey Renovation',
];

export const SCOPE_OPTIONS = [
  'Design & Execution',
  'Design Only',
  'Renovation',
  'Consultation',
];

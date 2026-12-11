export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  category: 'commercial' | 'residential';
  summary: string;
  highlights: string[];
  image?: string;
  imageAlt?: string;
  featured?: boolean;
  spanWide?: boolean;
}

export interface PropertySpec {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  sla: string;
  description: string;
  checklist: string[];
  image: string;
  imageAlt: string;
  rateHint: string;
}

export interface PricingTier {
  id: string;
  name: string;
  subtitle: string;
  monthlyPrice: number;
  oneTimePrice: number;
  unitMonthly: string;
  unitOneTime: string;
  recommended?: boolean;
  featuresMonthly: string[];
  featuresOneTime: string[];
}

export interface TestimonialItem {
  id: string;
  quote: string;
  name: string;
  role: string;
  location: string;
  outcome: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const IMAGES = {
  hero: '/src/assets/images/hero_corporate_cleaning_1796995230008.jpg',
  aboutTeam: '/src/assets/images/about_team_portrait_1796995230765.jpg',
  commercialOffice: '/src/assets/images/service_commercial_office_1796995232507.jpg',
  residentialVilla: '/src/assets/images/service_residential_villa_1796995232028.jpg',
  mechanizedFloor: '/src/assets/images/service_mechanized_floor_1796995233914.jpg',
  educationalCampus: '/src/assets/images/service_educational_campus_1796995232990.jpg',
} as const;

export const COIMBATORE_HUBS: string[] = [
  'RS Puram',
  'Peelamedu',
  'Saravanampatti',
  'Gandhipuram',
  'Race Course',
  'Saibaba Colony',
  'Vadavalli',
  'Ramanathapuram',
  'Singanallur',
  'Thudiyalur',
  'Kovilpadur',
  'Kuniyamuthur',
  'Ganapathy',
  'Ondipudur',
  'Avinashi Road',
  'Trichy Road',
  'Mettupalayam Road',
  'Kalapatti',
];

export const CORE_SERVICES: ServiceItem[] = [
  {
    id: 'deep-cleaning',
    index: '01',
    title: 'Mechanized Deep Cleaning',
    category: 'commercial',
    summary:
      'Intensive floor scrubbing, German single-disc rotary polishing, HEPA extraction, and high-temperature steam degreasing for residential and corporate estates.',
    highlights: ['German single-disc scrubbers', 'Diversey eco-certified chemistry', 'Supervisor checklist sign-off'],
    image: IMAGES.mechanizedFloor,
    imageAlt: 'Technician operating a German rotary floor scrubbing machine in a sleek granite corporate lobby',
    featured: true,
    spanWide: true,
  },
  {
    id: 'commercial-it',
    index: '02',
    title: 'Commercial & IT Workspaces',
    category: 'commercial',
    summary:
      'High-uptime facility maintenance with anti-static HEPA server room care, boardroom glass detailing, and zero-disruption overnight deployments.',
    highlights: ['Anti-static ESD safe vacuuming', 'Overnight & weekend shifts'],
    image: IMAGES.commercialOffice,
    imageAlt: 'Commercial cleaning specialist using HEPA extraction inside a glass corporate boardroom',
  },
  {
    id: 'residential-care',
    index: '03',
    title: 'Residential & Villa Housekeeping',
    category: 'residential',
    summary:
      'Scheduled upkeep and intensive bathroom descaling, marble countertop care, chimney degreasing, and upholstery extraction for modern Coimbatore homes.',
    highlights: ['Consistent vetted house crew', 'Pet & child-safe formulations'],
    image: IMAGES.residentialVilla,
    imageAlt: 'Uniformed specialist sanitizing marble kitchen surfaces in a sunlit modern villa',
  },
  {
    id: 'educational-facilities',
    index: '04',
    title: 'Schools, Colleges & Campuses',
    category: 'commercial',
    summary:
      'Academic-hour aligned sanitization for classrooms, science labs, hostels, and auditoriums using food-grade, non-toxic antibacterial agents.',
    highlights: ['Food-grade non-toxic agents', 'Term-holiday deep restoration'],
    image: IMAGES.educationalCampus,
    imageAlt: 'Spotless modern educational campus corridor and library with polished terrazzo flooring',
  },
  {
    id: 'pest-management',
    index: '05',
    title: 'Certified Pest Control',
    category: 'residential',
    summary:
      'Odorless, targeted barrier treatments for termites, cockroaches, rodents, and bed bugs compliant with residential and hospitality safety standards.',
    highlights: ['Gel & micro-encapsulated sprays', 'Zero harsh chemical residue', '90-day service warranty'],
  },
  {
    id: 'move-in-handover',
    index: '06',
    title: 'Move-In & Post-Construction Handover',
    category: 'commercial',
    summary:
      'Turnkey builder and tenant handover preparation removing fine cement haze, paint splatters, silicone residue, and grout film for immediate occupancy.',
    highlights: ['Cement & paint residue removal', 'Track, grille & facade detailing', 'Ready-to-occupy supervisor audit'],
    spanWide: true,
  },
];

export const PROPERTY_SPECS: PropertySpec[] = [
  {
    id: 'residential',
    index: '01',
    title: 'Residential & Luxury Villas',
    subtitle: 'Villas, gated apartments & independent homes',
    sla: '3–5 hrs turnaround · 2–4 vetted specialists',
    description:
      'Routine upkeep, deep floor scrubbing, and intensive kitchen and bathroom sanitization calibrated for natural stone, modular woodwork, and glass balconies.',
    checklist: [
      'Deep tile and grout mechanized scrubbing with rotary machinery',
      'Odorless kitchen chimney, hob, and exhaust degreasing',
      'Bathroom limescale descaling and sanitary steam sanitization',
      'Upholstery shampooing and balcony high-pressure jet wash',
    ],
    image: IMAGES.residentialVilla,
    imageAlt: 'Luxury modern residential kitchen and marble island being sanitized by a Clean Matrix specialist',
    rateHint: 'Starting ₹2,499 / month',
  },
  {
    id: 'schools',
    index: '02',
    title: 'Schools & Daycares',
    subtitle: 'Kindergartens, primary academies & learning centers',
    sla: 'After-hours & weekend slots · Zero class disruption',
    description:
      'Specialized child-safe sanitization protocols built around non-toxic herbal and food-grade solutions to keep playrooms, desks, and washrooms hygienic.',
    checklist: [
      'Non-toxic, food-grade antibacterial surface sanitization',
      'Play equipment, classroom desk, and locker disinfection',
      'Restroom hygiene maintenance and biological odor neutralization',
      'Scheduled weekend and term-holiday intensive deep cleaning',
    ],
    image: IMAGES.educationalCampus,
    imageAlt: 'Clean sunlit school library corridor with gleaming floors and wooden acoustic walls',
    rateHint: 'Custom institutional SLA',
  },
  {
    id: 'colleges',
    index: '03',
    title: 'Colleges & University Campuses',
    subtitle: 'Auditoriums, science labs, hostels & central dining',
    sla: 'High-capacity multi-crew deployment',
    description:
      'High-throughput mechanized cleaning designed for multi-storey educational blocks, laboratories, and food courts under certified bio-safety oversight.',
    checklist: [
      'Auditorium acoustic fabric shampooing and aisle floor buffing',
      'High-reach exterior glass and atrium facade washing',
      'Hostel common corridors and washroom block mechanized restoration',
      'Central dining hall and food court steam degreasing',
    ],
    image: IMAGES.mechanizedFloor,
    imageAlt: 'Heavy-duty German rotary floor scrubber restoring shine in an institutional atrium',
    rateHint: 'Annual campus contracts',
  },
  {
    id: 'commercial',
    index: '04',
    title: 'Commercial & IT Offices',
    subtitle: 'Tech parks, corporate headquarters & boardrooms',
    sla: 'Overnight & weekend shifts · Dedicated site supervisor',
    description:
      'High-uptime corporate hygiene protocols covering anti-static server room care, open-plan workstation sanitization, and executive boardroom leather and carpet maintenance.',
    checklist: [
      'Anti-static HEPA vacuuming for server rooms and electronics',
      'Boardroom glass partition detailing and upholstery care',
      'Pantry steam degreasing and water cooler sanitization',
      'Overnight and weekend service windows preventing workflow downtime',
    ],
    image: IMAGES.commercialOffice,
    imageAlt: 'Executive glass boardroom and IT office floor maintained with commercial HEPA equipment',
    rateHint: 'Per sq.ft SLA pricing',
  },
  {
    id: 'handover',
    index: '05',
    title: 'Move-In & Post-Construction',
    subtitle: 'New residential handovers & renovated commercial suites',
    sla: 'Same-day turnkey sign-off',
    description:
      'Comprehensive post-build deep clean eliminating plaster droppings, fine cement dust, adhesive marks, and grout film before furniture installation or handover.',
    checklist: [
      'Complete removal of plaster, cement dust, and paint specks',
      'Window glass, aluminum frame, track, and sliding rail restoration',
      'Wardrobe, modular cabinet, and drawer interior HEPA vacuuming',
      'Ready-to-occupy sanitized handover with supervisor inspection report',
    ],
    image: IMAGES.hero,
    imageAlt: 'Facility specialists detailing floor-to-ceiling architectural glass prior to handover',
    rateHint: 'Turnkey project quote',
  },
];

export const PRICING_TIERS: PricingTier[] = [
  {
    id: 'essential',
    name: '4-in-1 Essential',
    subtitle: 'Compact apartments & studio offices',
    monthlyPrice: 2499,
    oneTimePrice: 3499,
    unitMonthly: '/ month',
    unitOneTime: '/ deep clean',
    featuresMonthly: [
      '2 Bedrooms recurring sanitization',
      'HEPA vacuuming & rotary floor scrubbing',
      '2 Bathrooms descaling & disinfection',
      'Interior window & glass track wash',
      '1 Living room dusting & mopping',
    ],
    featuresOneTime: [
      '2 Bedrooms full wall-to-floor deep clean',
      'German single-disc floor scrubbing',
      '2 Bathrooms acid-free limescale removal',
      'Window grilles, frames & glass tracks',
      'Kitchen countertop & cabinet exterior clean',
    ],
  },
  {
    id: 'comprehensive',
    name: '6-in-1 Comprehensive',
    subtitle: 'Family homes & multi-room suites',
    monthlyPrice: 4499,
    oneTimePrice: 5999,
    unitMonthly: '/ month',
    unitOneTime: '/ deep clean',
    recommended: true,
    featuresMonthly: [
      '3 Bedrooms scheduled deep maintenance',
      'HEPA vacuuming & mechanized scrubbing',
      '2 Bathrooms steam & chemical sanitization',
      'Window glass, tracks & balcony wash',
      '1 Living room & dining area care',
      'Complimentary Eco Home Care Kit',
    ],
    featuresOneTime: [
      '3 Bedrooms complete cobweb & fixture clean',
      'Mechanized tile, grout & stone polishing',
      '2 Bathrooms steam & tap chrome restoration',
      'Kitchen chimney hood & backsplash degrease',
      'Sofa dry vacuuming & balcony jet wash',
      'Complimentary Eco Home Care Kit',
    ],
  },
  {
    id: 'turnkey',
    name: 'Turnkey Villa & Office',
    subtitle: '4 BHK villas & executive floors',
    monthlyPrice: 5999,
    oneTimePrice: 7999,
    unitMonthly: '/ month',
    unitOneTime: '/ deep clean',
    featuresMonthly: [
      '4 Bedrooms / Cabin zones maintenance',
      'Industrial HEPA extraction & buffing',
      '3 Bathrooms full clinical sanitization',
      'Full facade glass & louver detailing',
      'Dedicated supervisor inspection report',
      'Complimentary Premium Care Kit',
    ],
    featuresOneTime: [
      '4 Bedrooms / Cabins end-to-end restoration',
      'Multi-surface granite & wood safe treatment',
      '3 Bathrooms hard-water & grout restoration',
      'Full kitchen degreasing & appliance exterior',
      'Post-clean supervisor sign-off guarantee',
      'Complimentary Premium Care Kit',
    ],
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'ridhi',
    quote:
      'Moving from manual janitorial contractors to Clean Matrix cut our post-weekend dust complaints to zero. Their overnight HEPA crew works systematically around our server zones.',
    name: 'Ridhi Saluja',
    role: 'Workplace Operations Lead',
    location: 'Saravanampatti Tech Park, Coimbatore',
    outcome: '42,000 sq.ft IT floor · Overnight SLA',
  },
  {
    id: 'pradhyosh',
    quote:
      'After interior carpentry work, cement haze and fine sawdust were embedded in every corner. Their single-disc scrubber and supervisor checklist restored our marble floors in one afternoon.',
    name: 'Pradhyosh Nair',
    role: 'Homeowner',
    location: 'Race Course, Coimbatore',
    outcome: 'Post-renovation turnkey handover',
  },
  {
    id: 'neha',
    quote:
      'Having the same vetted three-person crew every month gives us complete peace of mind. Pricing was transparent from the initial phone quote with zero surprise add-ons.',
    name: 'Neha Krishnan',
    role: 'Managing Partner',
    location: 'RS Puram, Coimbatore',
    outcome: '14 months recurring residential plan',
  },
  {
    id: 'karishma',
    quote:
      'Their odorless kitchen degreasing and bathroom descaling removed hard-water stains that two previous vendors could not clear—and everything dried completely safe for our toddler and dog.',
    name: 'Karishma Patel',
    role: 'Architect',
    location: 'Gandhipuram, Coimbatore',
    outcome: '6-in-1 Comprehensive deep clean',
  },
];

export const FAQS: FaqItem[] = [
  {
    id: 'what-is',
    question: 'What differentiates Clean Matrix from standard local cleaning crews?',
    answer:
      'Clean Matrix operates with mechanized German single-disc floor scrubbers, industrial HEPA wet/dry extractors, and Diversey eco-certified formulations. Every deployment is led by an on-site supervisor using a verified digital inspection checklist before handover.',
  },
  {
    id: 'contracts',
    question: 'Do I have to sign a long-term lock-in contract?',
    answer:
      'No. Residential plans and single deep cleans operate with zero lock-in commitments. Corporate offices and educational campuses can opt for flexible monthly retainers or annual SLA agreements tailored to headcount and square footage.',
  },
  {
    id: 'same-team',
    question: 'Will the same vetted team visit for recurring maintenance?',
    answer:
      'Yes. For recurring weekly, bi-weekly, or monthly housekeeping schedules, we assign a dedicated background-verified crew and route supervisor so they learn your property preferences and security protocols.',
  },
  {
    id: 'guarantee',
    question: 'How does your supervisor sign-off quality guarantee work?',
    answer:
      'Before our crew packs up equipment, the site supervisor walks through every room or zone with you against the task list. If any grout line, glass track, or surface falls short, the team rectifies it immediately on-site—or returns within 24 hours free of charge.',
  },
  {
    id: 'payments',
    question: 'What payment methods and corporate invoicing options are accepted?',
    answer:
      'We accept UPI, net banking, corporate NEFT/RTGS transfers, and major credit or debit cards. B2B clients receive formal GST-compliant invoices with consolidated monthly billing.',
  },
  {
    id: 'safety',
    question: 'Are your cleaning agents and pest control treatments safe for children and pets?',
    answer:
      'Yes. We exclusively deploy biodegradable, low-VOC Diversey formulations and gel/micro-encapsulated pest barriers that carry zero harsh fumes and allow rapid safe re-entry for families, students, and pets.',
  },
  {
    id: 'prerequisites',
    question: 'What utilities or preparations are required before the team arrives?',
    answer:
      'We only require continuous water supply and standard 16A electrical points to power our scrubbers and extractors. Our technicians bring all machinery, microfiber systems, ladders, and eco-certified chemicals.',
  },
];

export interface NavServiceGroup {
  category: string;
  href: string;
  items: {
    label: string;
    icon: string;
    interestTag: InterestOption;
    description: string;
  }[];
}

export interface ClientLogo {
  name: string;
  logo: string;
}

export interface WorkProject {
  id: string;
  title: string;
  tags: string[];
  poster: string;
  video: string;
  liveUrl: string;
  layoutSpan: 'wide' | 'narrow' | 'full' | 'half';
  lightTitle?: boolean;
  summary: string;
  deliverables: string[];
}

export interface ServicePillar {
  id: string;
  title: string;
  interestTag: InterestOption;
  items: {
    label: string;
    summary: string;
  }[];
}

export interface StatBentoCard {
  id: string;
  variant: 'orange' | 'light' | 'dark-media';
  kicker?: string;
  targetValue?: number;
  suffix?: string;
  description?: string;
  image?: string;
  imageAlt?: string;
  colClass: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  role: string;
  avatar: string;
}

export interface OfficeLocation {
  city: string;
  addressLines: string[];
  mapUrl?: string;
  phone: string;
  phoneHref: string;
  email: string;
}

export interface BlogArticle {
  id: string;
  title: string;
  category: string;
  readTime: string;
  excerpt: string;
  highlights: string[];
}

export const INTEREST_OPTIONS = [
  'Website',
  'SEO',
  'UI/UX',
  'Mobile App',
  'Web App',
  'Other',
] as const;

export type InterestOption = (typeof INTEREST_OPTIONS)[number];

export const BUDGET_OPTIONS = [
  '$2,000 - $5,000',
  '$5,000 - $10,000',
  '$10,000 +',
] as const;

export type BudgetOption = (typeof BUDGET_OPTIONS)[number];

export const HEAR_ABOUT_OPTIONS = [
  'Google',
  'Facebook',
  'Instagram',
  'Email',
  'Referred by someone',
  'Other',
] as const;

export const HERO_SPECIALTIES = [
  'Digital Agency',
  'Tech Agency',
  'Branding Agency',
  'Social Media Agency',
  'Web Agency',
  'Product Agency',
] as const;

export const NAV_SERVICE_GROUPS: NavServiceGroup[] = [
  {
    category: 'Development',
    href: '#services',
    items: [
      {
        label: 'Website Development',
        icon: '/official/images/nav-frame-0.svg',
        interestTag: 'Website',
        description: 'Custom Webflow, React, and Next.js builds engineered for speed and conversion.',
      },
      {
        label: 'Mobile App Development',
        icon: '/official/images/nav-frame-1.svg',
        interestTag: 'Mobile App',
        description: 'Native iOS, Android, and React Native apps built with crisp mobile UX.',
      },
      {
        label: 'Ecommerce Development',
        icon: '/official/images/nav-frame-2.svg',
        interestTag: 'Website',
        description: 'High-converting Shopify and custom storefronts tailored to scale revenue.',
      },
      {
        label: 'Product Development',
        icon: '/official/images/nav-frame-3.svg',
        interestTag: 'Web App',
        description: 'End-to-end SaaS platforms, dashboards, and full-stack product engineering.',
      },
      {
        label: 'Software Development',
        icon: '/official/images/nav-frame-4.svg',
        interestTag: 'Web App',
        description: 'MERN stack, PHP, and API architectures built for reliability at scale.',
      },
      {
        label: 'Quality Assurance',
        icon: '/official/images/nav-frame-5.svg',
        interestTag: 'Other',
        description: 'Automated and manual QA suites ensuring rock-solid releases across devices.',
      },
    ],
  },
  {
    category: 'Design',
    href: '#services',
    items: [
      {
        label: 'Graphic Design',
        icon: '/official/images/nav-fi-1.svg',
        interestTag: 'Other',
        description: 'Brand identities, logos, print collateral, and kinetic motion systems.',
      },
      {
        label: 'UI/UX Design',
        icon: '/official/images/nav-fi-2.svg',
        interestTag: 'UI/UX',
        description: 'Interactive prototypes, design systems, and conversion-first user flows.',
      },
    ],
  },
  {
    category: 'Digital Marketing',
    href: '#services',
    items: [
      {
        label: 'SEO Services',
        icon: '/official/images/nav-fi-3.svg',
        interestTag: 'SEO',
        description: 'Technical SEO, authority building, and high-intent organic search growth.',
      },
      {
        label: 'SEM Services',
        icon: '/official/images/nav-fi-4.svg',
        interestTag: 'SEO',
        description: 'ROI-driven search campaigns, keyword strategy, and landing optimization.',
      },
      {
        label: 'Social Media',
        icon: '/official/images/nav-fi-5.svg',
        interestTag: 'Other',
        description: 'Thumb-stopping creative campaigns and paid social acquisition funnels.',
      },
    ],
  },
];

export const CLIENT_LOGOS: ClientLogo[] = [
  { name: 'KFC', logo: '/official/images/client-kfc.svg' },
  { name: 'Kiko Milano', logo: '/official/images/client-kiko.svg' },
  { name: 'Samad Group of Industries', logo: '/official/images/client-samad.svg' },
  { name: 'Dominos', logo: '/official/images/client-dominos.svg' },
  { name: 'Descon Engineering', logo: '/official/images/client-descon.svg' },
  { name: 'Samsung', logo: '/official/images/client-samsung.svg' },
  { name: 'Daily Deli', logo: '/official/images/client-dailydeli.svg' },
  { name: 'Chat Pandas', logo: '/official/images/client-chatpandas.svg' },
  { name: 'Lake City', logo: '/official/images/client-lakecity.svg' },
];

export const WORK_PROJECTS: WorkProject[] = [
  {
    id: 'close-knit',
    title: 'Close-knit Hosiery',
    tags: ['Website', 'UI/UX', 'Motion Graphics'],
    poster: '/official/images/work-closeknit.webp',
    video: '/official/videos/work-closeknit.mp4',
    liveUrl: 'https://closeknit-buzzinteractive.webflow.io/',
    layoutSpan: 'wide',
    summary:
      'Complete digital flagship and 3D motion system for a global apparel & textile manufacturer, turning industrial craft into a kinetic brand experience.',
    deliverables: ['Custom Webflow Build', '3D Yarn Motion Reel', 'Interactive Catalog UX'],
  },
  {
    id: 'samad-group',
    title: 'Samad Group of Industries',
    tags: ['Website', 'UI/UX', 'Motion Graphics'],
    poster: '/official/images/work-samad.avif',
    video: '/official/videos/work-samad.mp4',
    liveUrl: 'https://samadgroup-buzz.webflow.io/',
    layoutSpan: 'narrow',
    summary:
      'Industrial corporate identity and multi-division web experience built to present decades of manufacturing excellence with contemporary clarity.',
    deliverables: ['Enterprise Web Architecture', 'Brand Motion Language', 'Product Showcases'],
  },
  {
    id: 'dynamite-gear',
    title: 'Dynamite Gear',
    tags: ['Website', 'UI/UX', 'Motion Graphics'],
    poster: '/official/images/work-dynamite.webp',
    video: '/official/videos/work-dynamite.mp4',
    liveUrl: 'https://dynamitegear-buzz.webflow.io/',
    layoutSpan: 'full',
    summary:
      'High-octane motorsport and performance apparel platform featuring dark-mode 3D product renders, kinetic typography, and frictionless checkout flows.',
    deliverables: ['3D Product Direction', 'Ecommerce UI/UX', 'Interactive Helmet Showcase'],
  },
  {
    id: 'aams',
    title: 'Advanced Aerial Mapping Services',
    tags: ['Website', 'UI/UX', 'Motion Graphics'],
    poster: '/official/images/work-aams.webp',
    video: '/official/videos/work-aams.mp4',
    liveUrl: 'https://aamsbuzzinteractive.webflow.io/',
    layoutSpan: 'half',
    lightTitle: true,
    summary:
      'Precision LiDAR and geospatial surveying platform designed with clean technical hierarchy, animated telemetry visuals, and B2B lead capture.',
    deliverables: ['B2B Web Platform', 'Geospatial Motion Graphics', 'Service Matrix UI'],
  },
  {
    id: 'level-up-vista',
    title: 'Level Up Vista',
    tags: ['Website', 'UI/UX', 'Motion Graphics'],
    poster: '/official/images/work-vista.avif',
    video: '/official/videos/work-vista.mp4',
    liveUrl: 'https://levelupvistabuzz.webflow.io/',
    layoutSpan: 'half',
    lightTitle: true,
    summary:
      'Energetic brand and web showcase for a growth-focused talent and digital venture accelerator, pairing bold visuals with rapid conversion funnels.',
    deliverables: ['Visual Identity', 'Interactive Webflow Site', 'Motion Launch Kit'],
  },
];

export const SERVICE_PILLARS: ServicePillar[] = [
  {
    id: 'designing',
    title: 'Designing',
    interestTag: 'UI/UX',
    items: [
      { label: 'Branding', summary: 'Distinctive brand systems, guidelines, and tone of voice.' },
      { label: 'Logo', summary: 'Memorable marks engineered for digital and physical scale.' },
      { label: 'Print Design', summary: 'Packaging, editorial decks, and tactile brand print.' },
      { label: 'Motion Graphics', summary: '3D reels, micro-interactions, and launch films.' },
      { label: 'UI/UX', summary: 'Conversion-focused product design systems and prototypes.' },
    ],
  },
  {
    id: 'cms-websites',
    title: 'CMS Websites',
    interestTag: 'Website',
    items: [
      { label: 'Webflow', summary: 'Pixel-accurate Webflow builds with GSAP and CMS workflows.' },
      { label: 'Framer', summary: 'High-velocity interactive marketing sites in Framer.' },
      { label: 'Wordpress', summary: 'Custom themes, ACF architectures, and fast publishing.' },
      { label: 'Shopify', summary: 'High-converting D2C storefronts and custom liquid themes.' },
      { label: 'Ecommerce Solutions', summary: 'Scalable multi-currency commerce experiences.' },
    ],
  },
  {
    id: 'product-development',
    title: 'Product Development',
    interestTag: 'Web App',
    items: [
      { label: 'Web Apps', summary: 'Reactive, scalable web applications built for daily teams.' },
      { label: 'React Native Development', summary: 'Shared-codebase cross-platform mobile apps.' },
      { label: 'PHP Development', summary: 'Robust Laravel & PHP enterprise backend systems.' },
      { label: 'MERN Stack Development', summary: 'MongoDB, Express, React, and Node.js platforms.' },
      { label: 'QA Solutions', summary: 'End-to-end automated testing and release verification.' },
    ],
  },
  {
    id: 'mobile-apps',
    title: 'Mobile Apps',
    interestTag: 'Mobile App',
    items: [
      { label: 'Mobile Apps', summary: 'Consumer and enterprise mobile experiences from zero to store.' },
      { label: 'IOS Mobile Apps', summary: 'Swift & native iOS apps tuned for Apple guidelines.' },
      { label: 'Android Mobile Apps', summary: 'Kotlin & Android builds across diverse hardware.' },
      { label: 'React Native Mobile Apps', summary: 'Fast, unified iOS + Android product launches.' },
      { label: 'Mobile APP ASO', summary: 'App Store Optimization to drive organic installs.' },
    ],
  },
  {
    id: 'marketing',
    title: 'Marketing',
    interestTag: 'SEO',
    items: [
      { label: 'SEO', summary: 'Technical audits, content engines, and rank growth.' },
      { label: 'SEM', summary: 'High-ROAS paid search acquisition and bid strategy.' },
      { label: 'Social Media Marketing', summary: 'Brand storytelling and community momentum.' },
      { label: 'PPC Marketing', summary: 'Targeted performance campaigns across Meta & Google.' },
      { label: 'On-Page Optimization', summary: 'Core Web Vitals, schema, and conversion copy.' },
    ],
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 't1',
    quote:
      '“Buzz Interactive delivered exceptional results on our complex project. Their attention to detail and understanding of our needs was impressive. We couldn\'t be happier with the final outcome!”',
    author: 'Usman Khan',
    role: 'CEO — Aams',
    avatar: '/official/images/testi-aams.avif',
  },
  {
    id: 't2',
    quote:
      '“Hiring Buzz was a no-brainer. We stopped interviewing other agencies halfway through the call.”',
    author: 'CMO',
    role: 'fast-growing SaaS startup',
    avatar: '/official/images/testi-aams.avif',
  },
  {
    id: 't3',
    quote:
      '"Working with Buzz was an absolute pleasure. They brought innovative solutions to the table and executed the project flawlessly. I\'m very satisfied with how everything turned out."',
    author: 'Jamal Khan',
    role: 'Level Up Vista',
    avatar: '/official/images/testi-vista.svg',
  },
  {
    id: 't4',
    quote:
      '“Within two weeks, the difference was obvious. Our site started converting, our social actually worked, and we stopped crying into analytics dashboards.”',
    author: 'Head of Growth',
    role: 'eCommerce brand',
    avatar: '/official/images/testi-vista.svg',
  },
  {
    id: 't5',
    quote:
      '"The team at Buzz Interactive exceeded our expectations on this challenging project. Their professionalism, expertise, and dedication ensured a smooth experience and an outstanding end result."',
    author: 'Aleem Ashraf',
    role: 'Chat Pandas',
    avatar: '/official/images/testi-chatpandas.svg',
  },
  {
    id: 't6',
    quote:
      '“The process was efficient, collaborative, and somehow fun. Also, their decks are terrifyingly good. Like, make-your-team-feel-bad good.”',
    author: 'Brand Manager',
    role: 'enterprise fintech platform',
    avatar: '/official/images/testi-chatpandas.svg',
  },
  {
    id: 't7',
    quote:
      '"I’m extremely impressed with the work Buzz Interactive did for us. Despite the tight timeline and unique requirements, they delivered quality results on time and beyond what we envisioned."',
    author: 'Amna Iqbal',
    role: 'Himalayan Salt',
    avatar: '/official/images/testi-himalayan.svg',
  },
  {
    id: 't8',
    quote:
      '“Buzz took our ‘sort-of idea’ and turned it into an actual brand people care about. It’s wild how fast it clicked.”',
    author: 'Startup Co-founder',
    role: 'pre-launch product',
    avatar: '/official/images/testi-himalayan.svg',
  },
  {
    id: 't9',
    quote:
      '"Thank you, Buzz, for turning our vision into reality. Your team’s creativity and commitment made all the difference. The final product is exactly what we were hoping for."',
    author: 'Waheed',
    role: 'Samad Group',
    avatar: '/official/images/testi-samad.svg',
  },
];

export const OFFICES: OfficeLocation[] = [
  {
    city: 'Lahore',
    addressLines: ['4th Floor, Plaza # 63, C Block,', 'CCA, Phase 6. DHA. Lahore. Pakistan.'],
    mapUrl: 'https://maps.app.goo.gl/MrFBavNx4j2YAfvr8',
    phone: '+92-349-1466556',
    phoneHref: 'tel:+923491466556',
    email: 'pk@buzzinteractive.co',
  },
  {
    city: 'Kuala Lumpur',
    addressLines: ['Level 1, Menara Amplewest', '6 Jalan P Ramlee, Malaysia.'],
    phone: '+60-16-619-1086',
    phoneHref: 'tel:+60166191086',
    email: 'my@buzzinteractive.co',
  },
  {
    city: 'USA',
    addressLines: ['704 Charles Street', 'Chesapeake VA 23320'],
    phone: '+1-205-687-8151',
    phoneHref: 'tel:+12056878151',
    email: 'us@buzzinteractive.co',
  },
];

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    id: 'motion-systems',
    title: 'Why Kinetic Web Design Outperforms Static Templates in 2026',
    category: 'Design & Motion',
    readTime: '4 min read',
    excerpt:
      'How intentional ScrollTrigger choreography, 3D product lighting, and micro-interactions raise dwell time by 4X without hurting Core Web Vitals.',
    highlights: [
      'GPU-composited clip-path reveals keep frames locked at 60fps.',
      'Hover-triggered MP4 previews communicate product quality in under 2 seconds.',
      'Pair bold display typography with quiet, high-contrast negative space.',
    ],
  },
  {
    id: 'lead-gen-math',
    title: 'Actual Math, Not Fluff: Building Funnels That Convert in 90 Days',
    category: 'Growth & SEO',
    readTime: '5 min read',
    excerpt:
      'Breaking down the exact technical SEO, landing architecture, and paid-search alignment behind our 3-month lead generation spikes.',
    highlights: [
      'Intent-mapped service pages reduce bounce rate and qualify enterprise buyers.',
      'Frictionless multi-select project scoping outperforms generic contact boxes.',
      'Attribution discipline connects ad spend directly to closed pipeline.',
    ],
  },
  {
    id: 'custom-engineering',
    title: 'Zero Templates: When to Choose Webflow vs. Custom React Apps',
    category: 'Engineering',
    readTime: '6 min read',
    excerpt:
      'A practical decision framework we use with founders across Lahore, Kuala Lumpur, and the US to pick the right stack for speed and scale.',
    highlights: [
      'Marketing sites with rapid editorial iteration thrive on Webflow + GSAP.',
      'Multi-tenant dashboards, portals, and SaaS workflows belong in React / MERN.',
      'Unified design tokens keep brand consistency intact across both surfaces.',
    ],
  },
];

export interface ContactFormState {
  fullName: string;
  email: string;
  phone: string;
  companyName: string;
  designation: string;
  referralSource: string;
  message: string;
  interests: InterestOption[];
  budget: BudgetOption | '';
}

export interface ContactValidationResult {
  valid: boolean;
  errors: {
    fullName?: string;
    email?: string;
    phone?: string;
    companyName?: string;
    designation?: string;
    referralSource?: string;
    message?: string;
    interests?: string;
    budget?: string;
  };
}

export function validateContactForm(state: ContactFormState): ContactValidationResult {
  const errors: ContactValidationResult['errors'] = {};

  if (!state.fullName.trim()) {
    errors.fullName = 'Please enter your full name.';
  }
  const emailTrimmed = state.email.trim();
  if (!emailTrimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailTrimmed)) {
    errors.email = 'Please enter a valid email address.';
  }
  if (!state.phone.trim() || state.phone.replace(/\D/g, '').length < 6) {
    errors.phone = 'Please enter a valid phone number.';
  }
  if (!state.companyName.trim()) {
    errors.companyName = 'Please enter your company name.';
  }
  if (!state.designation.trim()) {
    errors.designation = 'Please enter your designation.';
  }
  if (!state.referralSource.trim()) {
    errors.referralSource = 'Please select how you heard about us.';
  }
  if (!state.message.trim()) {
    errors.message = 'Please write a brief message about your project.';
  }
  if (state.interests.length === 0) {
    errors.interests = 'Please select one of these options.';
  }
  if (!state.budget) {
    errors.budget = 'Please select a budget range.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function nextSlideIndex(current: number, total: number): number {
  if (total <= 0) return 0;
  return (current + 1) % total;
}

export function prevSlideIndex(current: number, total: number): number {
  if (total <= 0) return 0;
  return (current - 1 + total) % total;
}

export function toggleInterestOption(
  current: InterestOption[],
  option: InterestOption
): InterestOption[] {
  return current.includes(option)
    ? current.filter((item) => item !== option)
    : [...current, option];
}

export function calculateHorizontalSlideDistance(
  trackScrollWidth: number,
  containerClientWidth: number,
  extraTrail = 0
): number {
  if (trackScrollWidth <= 0 || containerClientWidth <= 0) return 0;
  return Math.max(0, Math.round(trackScrollWidth - containerClientWidth + Math.max(0, extraTrail)));
}

export function calculateSlideProgressOffset(progress: number, maxDistance: number): number {
  const clamped = Math.min(1, Math.max(0, Number.isFinite(progress) ? progress : 0));
  const safeDistance = Math.max(0, Number.isFinite(maxDistance) ? maxDistance : 0);
  if (clamped === 0 || safeDistance === 0) return 0;
  return -clamped * safeDistance;
}

export function splitWordsForMask(text: string): string[] {
  return text.trim().split(/\s+/).filter(Boolean);
}

export type CursorMode = 'dot' | 'link' | 'on-orange' | 'grab';

export function resolveCursorMode(
  explicitHint: string | null | undefined,
  isInteractive: boolean
): CursorMode {
  if (explicitHint === 'on-orange') return 'on-orange';
  if (explicitHint === 'grab') return 'grab';
  if (explicitHint === 'link') return 'link';
  if (isInteractive) return 'link';
  return 'dot';
}

export function computeHeroTilt(
  clientX: number,
  clientY: number,
  viewportWidth: number,
  viewportHeight: number,
  maxDeg = 7
): { rotateX: number; rotateY: number } {
  if (
    !Number.isFinite(clientX) ||
    !Number.isFinite(clientY) ||
    viewportWidth <= 0 ||
    viewportHeight <= 0
  ) {
    return { rotateX: 0, rotateY: 0 };
  }
  const normX = Math.min(1, Math.max(0, clientX / viewportWidth)) * 2 - 1;
  const normY = Math.min(1, Math.max(0, clientY / viewportHeight)) * 2 - 1;
  return {
    rotateX: Number((-normY * maxDeg).toFixed(2)),
    rotateY: Number((normX * maxDeg).toFixed(2)),
  };
}

export function computeTitleStaggerDelay(
  wordIndex: number,
  stepMs = 36,
  maxDelayMs = 420
): number {
  if (!Number.isFinite(wordIndex) || wordIndex <= 0) return 0;
  return Math.min(Math.round(wordIndex * Math.max(0, stepMs)), Math.max(0, maxDelayMs));
}

export function computeProjectCardRevealDelay(cardIndex: number): number {
  if (!Number.isFinite(cardIndex) || cardIndex <= 0) return 0;
  // Stagger right-hand companion cards in Row 1 (index 1) & Row 3 (index 4); full-width Row 2 (index 2) reveals immediately
  if (cardIndex === 1 || cardIndex === 4) return 110;
  return 0;
}

export function computeScrollParallaxY(progress: number, rangePercent = 6): number {
  const safeRange = Math.max(0, Number.isFinite(rangePercent) ? rangePercent : 0);
  const clamped = Math.min(1, Math.max(0, Number.isFinite(progress) ? progress : 0.5));
  return Number(((clamped * 2 - 1) * safeRange).toFixed(2));
}

export function computeHoverChipDelay(
  chipIndex: number,
  isActive: boolean,
  stepMs = 70
): number {
  if (!isActive || !Number.isFinite(chipIndex) || chipIndex <= 0) return 0;
  return Math.round(chipIndex * Math.max(0, stepMs));
}

export const CASE_STUDY_TABS = ['All', 'Branding', 'Social Media', 'Website'] as const;

export type CaseStudyTab = (typeof CASE_STUDY_TABS)[number];

export interface CaseStudyItem {
  id: string;
  title: string;
  subtitle: string;
  badges: [string, string];
  category: Exclude<CaseStudyTab, 'All'>;
  image: string;
  liveUrl?: string;
  textTheme: 'light' | 'dark';
}

export const CASE_STUDY_ITEMS: CaseStudyItem[] = [
  {
    id: 'diamond-foam',
    title: 'Diamond Foam',
    subtitle: 'The ultimate sleep technology',
    badges: ['UI/UX Design', 'Product Strategy'],
    category: 'Social Media',
    image: '/official/images/portfolio-diamond-foam.png',
    liveUrl: 'https://www.buzzinteractive.co/diamond-foam-case-study',
    textTheme: 'light',
  },
  {
    id: 'araam',
    title: 'Araam',
    subtitle: 'Integrated Powerful Digital Marketing Solution',
    badges: ['UI/UX Design', 'Product Strategy'],
    category: 'Social Media',
    image: '/official/images/portfolio-araam.png',
    liveUrl: 'https://www.buzzinteractive.co/service-marketplace-case-study',
    textTheme: 'dark',
  },
  {
    id: 'irongear',
    title: 'Irongear',
    subtitle: 'Integrated Powerful Digital Marketing Solution',
    badges: ['UI/UX Design', 'Product Strategy'],
    category: 'Social Media',
    image: '/official/images/portfolio-irongear.png',
    liveUrl: 'https://www.buzzinteractive.co/digital-marketing-for-clothing-brand-case-study',
    textTheme: 'light',
  },
  {
    id: 'funnel-crm',
    title: 'Funnel CRM',
    subtitle: 'Marketing for CRM Based Software',
    badges: ['UI/UX Design', 'Product Strategy'],
    category: 'Branding',
    image: '/official/images/portfolio-funnel-crm.png',
    liveUrl: 'https://www.buzzinteractive.co/funnel-crm-software-case-study',
    textTheme: 'dark',
  },
  {
    id: 'kfc',
    title: 'KFC',
    subtitle: 'Iconic fast food brand redefining quick-service dining',
    badges: ['Product Strategy', 'Branding'],
    category: 'Branding',
    image: '/official/images/portfolio-kfc.png',
    textTheme: 'light',
  },
  {
    id: 'samsung',
    title: 'Samsung',
    subtitle: 'A global leader in innovation and technology',
    badges: ['Branding', 'Product Strategy'],
    category: 'Social Media',
    image: '/official/images/portfolio-samsung.png',
    textTheme: 'light',
  },
  {
    id: 'samad-group',
    title: 'Samad Group',
    subtitle: 'A legacy industry leader with diverse business verticals',
    badges: ['UI/UX Design', 'Branding'],
    category: 'Website',
    image: '/official/images/portfolio-samad-group.png',
    liveUrl: 'https://samadgroup-buzz.webflow.io/',
    textTheme: 'dark',
  },
  {
    id: 'qubit',
    title: 'Qubit',
    subtitle: 'AI-powered chatbots for smarter business solutions',
    badges: ['UI/UX Design', 'Website Development'],
    category: 'Website',
    image: '/official/images/portfolio-qubit.png',
    liveUrl: 'https://qubit-buzz.webflow.io/',
    textTheme: 'light',
  },
  {
    id: 'aams',
    title: 'AAMS',
    subtitle: 'Advanced aerial mapping for smarter decisions',
    badges: ['UI/UX Design', 'Product Strategy'],
    category: 'Website',
    image: '/official/images/portfolio-aams.png',
    liveUrl: 'https://aamsbuzzinteractive.webflow.io/',
    textTheme: 'dark',
  },
  {
    id: 'serviceaide',
    title: 'Serviceaide',
    subtitle: 'AI-powered service management',
    badges: ['UI/UX Design', 'Branding'],
    category: 'Website',
    image: '/official/images/portfolio-serviceaide.png',
    liveUrl: 'https://serviceaide.webflow.io/',
    textTheme: 'light',
  },
  {
    id: 'artesy-studios',
    title: 'Artesy Studios',
    subtitle: 'Creative powerhouse bringing ideas to life',
    badges: ['UI/UX Design', 'Website Development'],
    category: 'Website',
    image: '/official/images/portfolio-artesy-studios.webp',
    liveUrl: 'https://artesystudiobuzz.webflow.io/',
    textTheme: 'light',
  },
  {
    id: 'urban-city',
    title: 'Urban City',
    subtitle: 'A visionary housing society shaping modern living',
    badges: ['UI/UX Design', 'Website Development'],
    category: 'Website',
    image: '/official/images/portfolio-urban-city.png',
    liveUrl: 'https://urbancity-buzz.webflow.io/',
    textTheme: 'dark',
  },
  {
    id: 'closeknit',
    title: 'Closeknit',
    subtitle: 'Hosiery brand delivering premium quality socks',
    badges: ['UI/UX Design', 'Motion Graphics'],
    category: 'Website',
    image: '/official/images/portfolio-closeknit.png',
    liveUrl: 'https://closeknit-buzzinteractive.webflow.io/',
    textTheme: 'dark',
  },
  {
    id: 'samad-outerwear',
    title: 'Samad Outerwear',
    subtitle: 'Innovators in high-performance outerwear',
    badges: ['UI/UX Design', 'Website Development'],
    category: 'Website',
    image: '/official/images/portfolio-samad-outerwear.png',
    liveUrl: 'https://outterwear-buzz.webflow.io/',
    textTheme: 'light',
  },
  {
    id: 'himalayan',
    title: 'Himalayan',
    subtitle: 'AI-powered chatbots for smarter business solutions',
    badges: ['UI/UX Design', 'Website Development'],
    category: 'Website',
    image: '/official/images/portfolio-himalayan.png',
    liveUrl: 'https://himalayanbuzz.webflow.io/',
    textTheme: 'light',
  },
  {
    id: 'dev-panda',
    title: 'Dev Panda',
    subtitle: 'Innovative tech solutions',
    badges: ['Motion Graphics', 'UI/UX Design'],
    category: 'Branding',
    image: '/official/images/portfolio-dev-panda.png',
    liveUrl: 'https://devpanda-buzz.webflow.io/',
    textTheme: 'dark',
  },
  {
    id: 'chat-panda',
    title: 'Chat Panda',
    subtitle: 'Efficient and seamless BPO services',
    badges: ['Branding', 'UI/UX Design'],
    category: 'Website',
    image: '/official/images/portfolio-chat-panda.png',
    liveUrl: 'https://buzz-chat-panda.webflow.io/',
    textTheme: 'light',
  },
  {
    id: 'dynamite',
    title: 'Dynamite',
    subtitle: 'High-performance gear for champions',
    badges: ['Branding', 'UI/UX Design'],
    category: 'Website',
    image: '/official/images/portfolio-dynamite.png',
    liveUrl: 'https://dynamitegear-buzz.webflow.io/',
    textTheme: 'dark',
  },
];

export function filterCaseStudies(
  items: CaseStudyItem[],
  tab: CaseStudyTab
): CaseStudyItem[] {
  if (tab === 'All') return items;
  return items.filter((item) => item.category === tab);
}

export type ServicesMenuTrigger = 'closed' | 'hover' | 'click';
export type ServicesMenuEvent = 'hover-enter' | 'hover-leave' | 'click' | 'dismiss';

export function reduceServicesMenuState(
  current: ServicesMenuTrigger,
  event: ServicesMenuEvent
): ServicesMenuTrigger {
  switch (event) {
    case 'hover-enter':
      return current === 'click' ? 'click' : 'hover';
    case 'hover-leave':
      return current === 'hover' ? 'closed' : current;
    case 'click':
      return current === 'click' ? 'closed' : 'click';
    case 'dismiss':
      return 'closed';
  }
}

export const BLOG_TABS = ['All', 'Technology', 'Creative', 'Dev'] as const;

export type BlogTab = (typeof BLOG_TABS)[number];

export interface BlogPostItem {
  id: string;
  title: string;
  date: string;
  excerpt: string;
  categories: Exclude<BlogTab, 'All'>[];
  image: string;
  liveUrl: string;
}

export const BLOG_POSTS: BlogPostItem[] = [
  {
    id: 'payment-gateways-in-pakistan',
    title: 'Best Payment Gateways in Pakistan (2026): The Complete Guide for Ecommerce Store Owners',
    date: 'March 9, 2026',
    excerpt:
      "Pakistan's ecommerce market crossed $6 billion in 2024 and is growing fast yet one of the most common reasons stores underperform is a payment gateway that doesn't fit the business. Wrong gateway means failed checkouts, delayed settlements, frustrated customers, and lost revenue you'll never know you missed.",
    categories: [],
    image: '/official/images/blog-payment-pakistan.png',
    liveUrl: 'https://www.buzzinteractive.co/blog/payment-gateways-in-pakistan',
  },
  {
    id: 'buzz-interactive-featured-among-malaysias-top-web-designers',
    title: 'Buzz Interactive Featured Among Malaysia’s Top Web Designers',
    date: 'November 11, 2025',
    excerpt:
      'We’re thrilled to announce that Buzz Interactive has been recognised in the recent article by Show Me Malaysia titled “Top 11 Web Designers in Malaysia for Your Dream Website” as one of the country’s most-trusted web-design agencies.',
    categories: [],
    image: '/official/images/blog-malaysia-web-designers.png',
    liveUrl: 'https://www.buzzinteractive.co/blog/buzz-interactive-featured-among-malaysias-top-web-designers',
  },
  {
    id: 'top-10-digital-marketing-agencies-in-pakistan',
    title: 'Top 10 Digital Marketing Agencies in Pakistan',
    date: 'May 12, 2025',
    excerpt:
      "Looking for the best digital marketing agencies in Pakistan? This guide breaks down the top 10 agencies for 2025 based on services, pricing, and performance. Whether you're in Karachi, Lahore, or Islamabad—find the right partner to grow your brand.",
    categories: ['Technology'],
    image: '/official/images/blog-digital-marketing-pakistan.png',
    liveUrl: 'https://www.buzzinteractive.co/blog/top-10-digital-marketing-agencies-in-pakistan',
  },
  {
    id: 'mobile-apps-for-business-management',
    title: '10 Remarkable Examples of Mobile Apps for Business Management',
    date: 'April 11, 2025',
    excerpt:
      'We’re in a digital age and it requires everyone to be tech-savvy! Businesses are into a phenomenon to bring more value to them that is using “Mobile Apps.” That is why Mobile Apps for Business Management are going popular.',
    categories: ['Technology'],
    image: '/official/images/blog-mobile-apps-business.png',
    liveUrl: 'https://www.buzzinteractive.co/blog/mobile-apps-for-business-management',
  },
  {
    id: 'android-app-development-tools-for-developers',
    title: '10 Best Android App Development Tools for Developers',
    date: 'April 11, 2025',
    excerpt:
      'Mobile apps are considered to bring revolutionary changes today. There are almost 70% of mobile users who are using android as their smartphone’s operating system. The demand for android apps development service is increasing constantly.',
    categories: ['Dev'],
    image: '/official/images/blog-android-tools.jpg',
    liveUrl: 'https://www.buzzinteractive.co/blog/android-app-development-tools-for-developers',
  },
  {
    id: 'buzz-interactive-awarded-by-clutch-as-top-b2b-company-in-pakistan',
    title: 'Buzz Interactive Awarded by Clutch as Top B2B Company in Pakistan',
    date: 'April 11, 2025',
    excerpt:
      'Here at Buzz Interactive, the digital world is our playing field and we love to have fun with it through our creativity and devotion to brands that we work with. We know that branding is one of the most essential assets any company has.',
    categories: ['Creative'],
    image: '/official/images/blog-clutch-award.jpg',
    liveUrl: 'https://www.buzzinteractive.co/blog/buzz-interactive-awarded-by-clutch-as-top-b2b-company-in-pakistan',
  },
  {
    id: 'best-front-end-development-languages',
    title: '10 Best Front End Development Languages To Develop Your Website',
    date: 'April 11, 2025',
    excerpt:
      'Are you a web developer working on a collection of client websites, or perhaps you are creating a new bespoke e-commerce arts and craft store. Regardless of your position, your front end development language can play a large part.',
    categories: ['Dev'],
    image: '/official/images/blog-frontend-languages.jpg',
    liveUrl: 'https://www.buzzinteractive.co/blog/best-front-end-development-languages',
  },
  {
    id: 'best-payment-gateways-in-australia',
    title: 'Best Payment Gateways in Australia 2025',
    date: 'April 10, 2025',
    excerpt:
      'Payment gateways are essential for eCommerce businesses in Australia to process online payments safely and efficiently. With various payment processing solutions available, businesses of all sizes can choose from the many payment gateways in Australia.',
    categories: ['Technology'],
    image: '/official/images/blog-payment-australia.webp',
    liveUrl: 'https://www.buzzinteractive.co/blog/best-payment-gateways-in-australia',
  },
  {
    id: 'best-payment-gateways-in-the-us',
    title: 'Best Payment Gateways in the US 2025',
    date: 'April 10, 2025',
    excerpt:
      'Payment gateways play a vital role in online transactions by allowing businesses to securely and effectively process online payments. Various payment gateways in the US provide secure payment processing solutions to cater to the needs of businesses of all sizes.',
    categories: ['Technology'],
    image: '/official/images/blog-payment-us.webp',
    liveUrl: 'https://www.buzzinteractive.co/blog/best-payment-gateways-in-the-us',
  },
  {
    id: 'best-payment-gateways-in-the-uae',
    title: 'Best Payment Gateways in the UAE 2025',
    date: 'April 10, 2025',
    excerpt:
      'As a business owner, you’re likely aware of the significance of accepting customer payments. Payment gateways are crucial in facilitating online transactions while ensuring financial information safety.',
    categories: ['Technology'],
    image: '/official/images/blog-payment-uae.webp',
    liveUrl: 'https://www.buzzinteractive.co/blog/best-payment-gateways-in-the-uae',
  },
  {
    id: 'building-an-app-like-foodpanda',
    title: 'Building an Application Like Foodpanda',
    date: 'April 10, 2025',
    excerpt:
      'Our world has become a technological hub where people can access everything while sitting on their couches. The global market for online food delivery has grown exponentially, particularly due to the COVID-19 pandemic and how it took the world by storm.',
    categories: ['Dev'],
    image: '/official/images/blog-foodpanda-app.webp',
    liveUrl: 'https://www.buzzinteractive.co/blog/building-an-app-like-foodpanda',
  },
  {
    id: 'top-logistics-companies-in-pakistan-for-e-commerce',
    title: 'Top Logistics Companies in Pakistan for E-commerce',
    date: 'April 10, 2025',
    excerpt:
      'In recent years, the e-commerce industry in Pakistan has grown significantly, with an increasing number of firms and consumers flocking to online purchasing. Logistics is critical to the success of e-commerce operations.',
    categories: ['Technology'],
    image: '/official/images/blog-logistics-pakistan.webp',
    liveUrl: 'https://www.buzzinteractive.co/blog/top-logistics-companies-in-pakistan-for-e-commerce',
  },
  {
    id: 'challenges-faced-when-hiring-a-mobile-app-developer',
    title: 'Challenges Faced When Hiring a Mobile App Developer',
    date: 'April 10, 2025',
    excerpt:
      'Mobile apps have become a crucial part of modern life, and businesses and organizations of all sizes are turning to mobile app developers to create apps that can help them reach their target audience, increase engagement, and drive revenue.',
    categories: ['Technology'],
    image: '/official/images/blog-hire-mobile-dev.webp',
    liveUrl: 'https://www.buzzinteractive.co/blog/challenges-faced-when-hiring-a-mobile-app-developer',
  },
];

export function filterBlogPosts(items: BlogPostItem[], tab: BlogTab): BlogPostItem[] {
  if (tab === 'All') return items;
  return items.filter((item) => item.categories.includes(tab));
}

export const CONTACT_NEED_OPTIONS = [
  'Website',
  'SEO',
  'UI/UX',
  'Mobile App',
  'Web App',
  'Others',
] as const;

export type ContactNeedOption = (typeof CONTACT_NEED_OPTIONS)[number];

export const CONTACT_PAGE_BUDGET_OPTIONS = [
  '$1000 - $5000',
  '$5000 - $10000',
  '$10000 +',
] as const;

export type ContactPageBudgetOption = (typeof CONTACT_PAGE_BUDGET_OPTIONS)[number];

export function mapInterestOptionsToContactNeeds(
  interests: InterestOption[]
): ContactNeedOption[] {
  const mapped: ContactNeedOption[] = [];
  for (const item of interests) {
    const target: ContactNeedOption = item === 'Other' ? 'Others' : item;
    if (!mapped.includes(target)) {
      mapped.push(target);
    }
  }
  return mapped;
}

export function mapContactNeedsToInterests(
  needs: ContactNeedOption[]
): InterestOption[] {
  const mapped: InterestOption[] = [];
  for (const item of needs) {
    const target: InterestOption = item === 'Others' ? 'Other' : item;
    if (!mapped.includes(target)) {
      mapped.push(target);
    }
  }
  return mapped;
}

export function toggleContactNeedOption(
  current: ContactNeedOption[],
  option: ContactNeedOption
): ContactNeedOption[] {
  return current.includes(option)
    ? current.filter((item) => item !== option)
    : [...current, option];
}

export interface ContactPageFormState {
  needs: ContactNeedOption[];
  budget: ContactPageBudgetOption | '';
  companyName: string;
  fullName: string;
  email: string;
  phone: string;
  designation: string;
  referralSource: string;
  projectDetails: string;
}

export interface ContactPageValidationResult {
  valid: boolean;
  errors: {
    needs?: string;
    budget?: string;
    companyName?: string;
    fullName?: string;
    email?: string;
    phone?: string;
    designation?: string;
    referralSource?: string;
    projectDetails?: string;
  };
}

export function validateContactPageForm(
  state: ContactPageFormState
): ContactPageValidationResult {
  const errors: ContactPageValidationResult['errors'] = {};

  if (state.needs.length === 0) {
    errors.needs = 'Please select one of these options.';
  }
  if (!state.budget) {
    errors.budget = 'Please select a project budget range.';
  }
  if (!state.companyName.trim()) {
    errors.companyName = 'Please enter your company name.';
  }
  if (!state.fullName.trim()) {
    errors.fullName = 'Please enter your full name.';
  }
  const emailTrimmed = state.email.trim();
  if (!emailTrimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailTrimmed)) {
    errors.email = 'Please enter a valid email address.';
  }
  if (!state.phone.trim() || state.phone.replace(/\D/g, '').length < 6) {
    errors.phone = 'Please enter a valid contact number.';
  }
  if (!state.designation.trim()) {
    errors.designation = 'Please enter your designation.';
  }
  if (!state.referralSource.trim()) {
    errors.referralSource = 'Please select how you heard about us.';
  }
  if (!state.projectDetails.trim()) {
    errors.projectDetails = 'Please share your project details.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function computeLeadScrollProgress(
  rectTop: number,
  viewportHeight: number
): number {
  if (!Number.isFinite(rectTop) || !Number.isFinite(viewportHeight) || viewportHeight <= 0) {
    return 1;
  }
  const startY = viewportHeight * 0.88;
  const endY = viewportHeight * 0.16;
  const span = Math.max(1, startY - endY);
  return Number(Math.min(1, Math.max(0, (startY - rectTop) / span)).toFixed(4));
}

export function computeSplitWordMaskScales(
  wordCount: number,
  scrollProgress: number
): number[] {
  if (!Number.isFinite(wordCount) || wordCount <= 0) return [];
  const total = Math.floor(wordCount);
  const progress = Math.min(1, Math.max(0, Number.isFinite(scrollProgress) ? scrollProgress : 0));
  const spread = 0.42;

  return Array.from({ length: total }, (_, idx) => {
    const start = total <= 1 ? 0 : (idx / (total - 1)) * (1 - spread);
    const local = Math.min(1, Math.max(0, (progress - start) / spread));
    return Number((1 - local).toFixed(4));
  });
}

export function computeBlogCardRevealDelay(
  index: number,
  baseDelayMs = 120,
  colStaggerMs = 75,
  columns = 3
): number {
  const safeIndex = Math.max(0, Math.floor(Number.isFinite(index) ? index : 0));
  const safeCols = Math.max(1, Math.floor(Number.isFinite(columns) ? columns : 3));
  const safeBase = Math.max(0, Number.isFinite(baseDelayMs) ? baseDelayMs : 0);
  const safeStagger = Math.max(0, Number.isFinite(colStaggerMs) ? colStaggerMs : 0);
  return Math.round(safeBase + (safeIndex % safeCols) * safeStagger);
}

export type ServiceCategory = 'development' | 'design' | 'marketing' | 'enterprise';

export interface DetailedService {
  id: string;
  number: string;
  title: string;
  titleLine1: string;
  titleLine2: string;
  desc: string;
  slug: string;
  imgSrc: string;
  category: ServiceCategory;
  interestTag: InterestOption;
  layout: 'image-left' | 'image-right';
}

export interface LifecyclePhase {
  number: string;
  title: string;
  iconSrc: string;
  desc: string;
}

export interface ServiceCaseStudyItem {
  id: string;
  client: string;
  tags: string[];
  summary: string;
  imgSrc: string;
  backdropColor?: string;
  backdropImg?: string;
  darkText?: boolean;
}

export interface ServiceSubSection {
  id: string;
  titleLine1: string;
  titleLine2: string;
  desc: string;
  imgSrc: string;
  linkedServiceId?: string;
}

export interface ServiceDetailContent {
  serviceId: string;
  heroTitleLine1: string;
  heroTitleLine2: string;
  introHeading: string;
  introBody: string;
  heroBannerImg: string;
  ctaHeading: string;
  ctaButtonText: string;
  subSectionTitleLine1: string;
  subSectionTitleLine2: string;
  subServices: ServiceSubSection[];
  processTitleLine1: string;
  processTitleLine2: string;
  processSubheading: string;
  processIntro: string;
  processFooterNote: string;
  industriesTitleLine1: string;
  industriesTitleLine2: string;
  industries: string[];
  industriesFooterNote: string;
  caseStudiesTitleLine1: string;
  caseStudiesTitleLine2: string;
  caseStudiesSubtitle: string;
  testimonials: TestimonialItem[];
  faqs: ServiceFaqItem[];
}

export interface ServiceFaqItem {
  id: string;
  question: string;
  answer: string;
}

export const SERVICE_CATEGORY_TABS = [
  'All',
  'Development',
  'Design',
  'Marketing',
  'Enterprise',
] as const;

export type ServiceCategoryTab = (typeof SERVICE_CATEGORY_TABS)[number];

export const ALL_DETAILED_SERVICES: DetailedService[] = [
  {
    id: 'cms-services',
    number: '01',
    title: 'CMS Website Services',
    titleLine1: 'CMS',
    titleLine2: 'Website Services',
    desc: 'Simplify website management with our custom CMS website development services. We specialize in developing scalable, user-friendly websites using platforms like WordPress, Joomla, and headless CMS solutions. Whether you need a corporate site, blog, or dynamic content platform, our CMS experts deliver responsive, SEO-optimized websites that give you full control without technical hassle.',
    slug: '/cms-development-services',
    imgSrc: '/official/services/67fe4feef44b63978bddbb8d_Group_1171277513_1_.avif',
    category: 'development',
    interestTag: 'Website',
    layout: 'image-left',
  },
  {
    id: 'sem-services',
    number: '02',
    title: 'Search Engine Marketing Services',
    titleLine1: 'Search Engine',
    titleLine2: 'Marketing Services',
    desc: 'Drive instant traffic and maximize ROI with our expert search engine marketing services. We manage PPC campaigns, Google Ads, and Bing Ads to target the right audience at the right time. As a leading SEM agency, we focus on conversion optimization, keyword bidding strategies, and detailed performance reporting.',
    slug: '/sem-services',
    imgSrc: '/official/services/67fe50346d6fe791af32595a_Group_1171277514_8_.avif',
    category: 'marketing',
    interestTag: 'SEO',
    layout: 'image-right',
  },
  {
    id: 'web-dev-services',
    number: '03',
    title: 'Web Development Services',
    titleLine1: 'Web',
    titleLine2: 'Development Services',
    desc: 'Our full-stack web development services are designed to build high-performance, secure, and scalable websites and web applications. From custom website development to responsive design and backend solutions, we combine creativity with technical expertise to deliver websites that engage users and drive business results.',
    slug: '/web-development-services',
    imgSrc: '/official/services/67fe52a58fb4c723a5d3a094_Group_1171277513_2_.avif',
    category: 'development',
    interestTag: 'Website',
    layout: 'image-left',
  },
  {
    id: 'ui-ux-services',
    number: '04',
    title: 'UI & UX Design Services',
    titleLine1: 'UI & UX',
    titleLine2: 'Design Services',
    desc: 'Enhance user satisfaction with our intuitive UI/UX design services. We create engaging interfaces and seamless user experiences through user-centered design, wireframing, prototyping, and usability testing. Our UX design agency focuses on improving interaction, retention, and overall digital experience.',
    slug: '/ui-ux-design-services',
    imgSrc: '/official/services/681c6999a7c43e3929662f0d_Group_1171277514_20_.webp',
    category: 'design',
    interestTag: 'UI/UX',
    layout: 'image-right',
  },
  {
    id: 'software-dev-services',
    number: '05',
    title: 'Software Development Services',
    titleLine1: 'Software',
    titleLine2: 'Development Services',
    desc: 'Transform your ideas into reality with our custom software development services. We offer end-to-end software product development, including web apps, SaaS platforms, and desktop applications. As a trusted software development company, we deliver agile, scalable, and secure software solutions tailored to your unique business needs.',
    slug: '/software-development-services',
    imgSrc: '/official/services/67fe5323b3888a498aad0077_Group_1171277513_3_.avif',
    category: 'development',
    interestTag: 'Web App',
    layout: 'image-left',
  },
  {
    id: 'mobile-app-services',
    number: '06',
    title: 'Mobile App Development Services',
    titleLine1: 'Mobile App',
    titleLine2: 'Development Services',
    desc: "Our comprehensive mobile app development services cover native, hybrid, and cross-platform solutions. Whether you're targeting Android, iOS, or both, we offer custom mobile application development tailored to your business. From concept to launch, our team ensures seamless user experiences and scalable app architecture.",
    slug: '/mobile-app-development-services',
    imgSrc: '/official/services/67fe548a0209fb4eb0c80dd2_Group_1171277514_10_.avif',
    category: 'development',
    interestTag: 'Mobile App',
    layout: 'image-right',
  },
  {
    id: 'ecommerce-services',
    number: '07',
    title: 'Ecommerce Website Development',
    titleLine1: 'Ecommerce',
    titleLine2: 'Website Development',
    desc: 'Drive online sales with our tailored eCommerce website development services. We design and develop custom eCommerce websites on platforms like Shopify, WooCommerce, Magento, and more. Our solutions focus on user experience, mobile optimization, secure payment integration, and SEO to ensure your online store attracts traffic, converts visitors, and scales with your business growth.',
    slug: '/ecommerce-website-development',
    imgSrc: '/official/services/67fe54c6e3ed709f5c8a6d3a_Group_1171277513_4_.avif',
    category: 'development',
    interestTag: 'Website',
    layout: 'image-left',
  },
  {
    id: 'shopify-services',
    number: '08',
    title: 'Shopify Development Services',
    titleLine1: 'Shopify',
    titleLine2: 'Development Services',
    desc: 'Elevate your eCommerce business with our Shopify development services. As a leading Shopify development company, we specialize in custom Shopify store development, Shopify web design, and Shopify theme customization. Whether you need a complete Shopify store setup, Shopify migration services, or ongoing Shopify maintenance and support, our experts deliver scalable, SEO-friendly solutions.',
    slug: '/shopify-development-services',
    imgSrc: '/official/services/67fe550025ff1626f149b7be_Group_1171277514_11_.avif',
    category: 'development',
    interestTag: 'Website',
    layout: 'image-right',
  },
  {
    id: 'seo-services',
    number: '09',
    title: 'Search Engine Optimization',
    titleLine1: 'Search Engine',
    titleLine2: 'Optimization',
    desc: 'Boost your online visibility with our comprehensive SEO services. We specialize in on-page SEO, technical SEO, off-page SEO, and local SEO strategies that drive organic traffic and improve search engine rankings. As a results-driven SEO agency, we help businesses increase leads, conversions, and online authority.',
    slug: '/seo-services',
    imgSrc: '/official/services/67fe552bf157c776fe8cd540_Group_1171277513_5_.avif',
    category: 'marketing',
    interestTag: 'SEO',
    layout: 'image-left',
  },
  {
    id: 'design-services',
    number: '10',
    title: 'Graphic Design Services',
    titleLine1: 'Graphic',
    titleLine2: 'Design Services',
    desc: 'Stand out with creative graphic design services that captivate your audience. We deliver branding, marketing collateral, social media graphics, and more. As a professional graphic design agency, we ensure your visual identity is consistent, impactful, and aligned with your brand strategy.',
    slug: '/design-services',
    imgSrc: '/official/services/67fe5592f44b63978be1a5a3_Group_1171277514_12_.avif',
    category: 'design',
    interestTag: 'UI/UX',
    layout: 'image-right',
  },
  {
    id: 'social-media-services',
    number: '11',
    title: 'Social Media Services',
    titleLine1: 'Social Media',
    titleLine2: 'Services',
    desc: 'Amplify your brand’s voice with our tailored social media marketing services. From content creation and campaign management to social media advertising, we help businesses grow across platforms like Facebook, Instagram, LinkedIn, and Twitter. Our social media agency ensures increased engagement, brand awareness, and lead generation.',
    slug: '/social-media-services',
    imgSrc: '/official/services/67fe55fcb131114bfe135a25_Group_1171277513_6_.avif',
    category: 'marketing',
    interestTag: 'Other',
    layout: 'image-left',
  },
  {
    id: 'magento-services',
    number: '12',
    title: 'Magento Development Services',
    titleLine1: 'Magento',
    titleLine2: 'Development Services',
    desc: 'Drive enterprise-level eCommerce success with our Magento development services. From Magento store development to Magento 2 migration, we offer end-to-end solutions for scalable, secure, and high-performing online stores. As a seasoned Magento development company, we handle custom Magento extensions, Magento theme development, and ongoing Magento support services.',
    slug: '/magento-development-services',
    imgSrc: '/official/services/67fe55fd72282d30603debfe_Group_1171277514_13_.avif',
    category: 'development',
    interestTag: 'Website',
    layout: 'image-right',
  },
  {
    id: 'php-services',
    number: '13',
    title: 'PHP Development Services',
    titleLine1: 'PHP Development',
    titleLine2: 'Services',
    desc: 'Get robust, scalable solutions with our PHP development services. We specialize in custom PHP web development, dynamic PHP website development, and backend solutions tailored for businesses of all sizes. As a reliable PHP development company, we offer PHP CMS development, API integrations, and secure PHP-based web applications.',
    slug: '/php-development-services',
    imgSrc: '/official/services/67fe56503d9d6a416746a6a7_Group_1171277513_7_.avif',
    category: 'development',
    interestTag: 'Web App',
    layout: 'image-left',
  },
  {
    id: 'ios-app-services',
    number: '14',
    title: 'iOS App Development Services',
    titleLine1: 'iOS App',
    titleLine2: 'Development Services',
    desc: 'Deliver premium mobile experiences with our iOS app development services. We create sleek, high-performing iPhone and iPad apps, adhering to Apple’s strict guidelines. Our iOS developers specialize in custom iOS app development, UI/UX design, and App Store optimization to ensure maximum visibility and downloads.',
    slug: '/ios-app-development-services',
    imgSrc: '/official/services/67fe5690b72dbb91b04ba633_Group_1171277514_14_.avif',
    category: 'development',
    interestTag: 'Mobile App',
    layout: 'image-right',
  },
  {
    id: 'woocommerce-services',
    number: '15',
    title: 'Woocommerce Development Services',
    titleLine1: 'Woocommerce',
    titleLine2: 'Development Services',
    desc: 'Unlock the full potential of WordPress with our expert WooCommerce development services. We offer custom WooCommerce store development, WooCommerce plugin integration, and WooCommerce theme development to help your online store stand out. As a trusted WooCommerce development agency, we ensure seamless WooCommerce website design, secure payment gateway integration, and optimized performance.',
    slug: '/woocommerce-development-services',
    imgSrc: '/official/services/67fe568ff44b63978be26465_Group_1171277513_8_.avif',
    category: 'development',
    interestTag: 'Website',
    layout: 'image-left',
  },
  {
    id: 'testing-services',
    number: '16',
    title: 'Software Testing Services',
    titleLine1: 'Software',
    titleLine2: 'Testing Services',
    desc: 'Ensure flawless performance with our professional software testing services. We provide manual and automated testing, including functional, performance, regression, and security testing. Our QA experts ensure your applications are bug-free, secure, and optimized for user satisfaction.',
    slug: '/software-testing-services',
    imgSrc: '/official/services/67fe56ced69c2b5602ab062a_Group_1171277514_15_.avif',
    category: 'enterprise',
    interestTag: 'Web App',
    layout: 'image-right',
  },
  {
    id: 'wordpress-services',
    number: '17',
    title: 'WordPress Development Services',
    titleLine1: 'WordPress',
    titleLine2: 'Development Services',
    desc: 'Our professional WordPress development services cover everything from custom WordPress website development to WordPress theme design and plugin development. As a top WordPress development company, we create responsive, SEO-optimized websites tailored to your business needs.',
    slug: '/wordpress-development-services',
    imgSrc: '/official/services/681c6ad5d10d9890f5cd6f35_Group_1171277513_12_.webp',
    category: 'development',
    interestTag: 'Website',
    layout: 'image-left',
  },
  {
    id: 'enterprise-services',
    number: '18',
    title: 'Enterprise Application Development Services',
    titleLine1: 'Enterprise Application',
    titleLine2: 'Development Services',
    desc: 'Streamline your operations with bespoke enterprise application development services. We develop custom ERP, CRM, and enterprise mobility solutions designed to improve efficiency and scalability. As an experienced enterprise software development company, we ensure seamless integration, security, and performance for large-scale business environments.',
    slug: '/enterprise-software-development-services',
    imgSrc: '/official/services/67fe57331d25ec3e3ea483db_Group_1171277514_16_.avif',
    category: 'enterprise',
    interestTag: 'Web App',
    layout: 'image-right',
  },
  {
    id: 'react-native-services',
    number: '19',
    title: 'React Native App Development Services',
    titleLine1: 'React Native App',
    titleLine2: 'Development Services',
    desc: 'Accelerate your mobile strategy with our React Native app development services. We build cross-platform mobile apps using React Native framework, ensuring native performance on both iOS and Android. Whether you need custom mobile app development, app UI/UX design, or integration services, our React Native developers deliver scalable and cost-effective solutions.',
    slug: '/react-native-app-development-services',
    imgSrc: '/official/services/67fe57341d25ec3e3ea483f0_Group_1171277513_10_.avif',
    category: 'development',
    interestTag: 'Mobile App',
    layout: 'image-left',
  },
  {
    id: 'android-services',
    number: '20',
    title: 'Android App Development Services',
    titleLine1: 'Android App',
    titleLine2: 'Development Services',
    desc: 'Expand your reach with our custom Android app development services. We specialize in creating intuitive, high-performance Android apps tailored to your business goals. As a leading Android app development company, we handle everything from app design to deployment on Google Play. Hire skilled Android developers for scalable, secure, and user-friendly mobile applications.',
    slug: '/android-app-development-services',
    imgSrc: '/official/services/67fe57345682ddfe6942e3a8_Group_1171277513_11_.avif',
    category: 'development',
    interestTag: 'Mobile App',
    layout: 'image-right',
  },
];

export const SERVICE_LIFECYCLE_PHASES: LifecyclePhase[] = [
  {
    number: '01',
    title: 'Planning',
    iconSrc: '/official/services/67c6ce6a79ec33ec35483fd2_Planning_3.avif',
    desc: 'Our planning phase is a critical step where we conduct an in-depth analysis of your idea. This stage involves identifying the target audience, market opportunities, and technical feasibility.',
  },
  {
    number: '02',
    title: 'Prototype',
    iconSrc: '/official/services/67c6d0b70300bc76d26d67df_Prototype_2.svg',
    desc: 'In the prototype phase, we design a comprehensive model that visually represents the user interface (UI) and core functionalities of your software before writing production code.',
  },
  {
    number: '03',
    title: 'MVP',
    iconSrc: '/official/services/67c6d0fee953e6e848e79e2f_MVP_1.svg',
    desc: 'The MVP phase involves launching a functional version of your software into the market with essential features to gather real-world user feedback and validate assumptions.',
  },
  {
    number: '04',
    title: 'Launch',
    iconSrc: '/official/services/67c6d0fe36e74bea1cb5a2ec_Launch_1.svg',
    desc: 'In the launch phase, we roll out the final version of your software after rigorous testing and incorporating user feedback, ensuring maximum uptime, security, and scale.',
  },
];

export const SERVICE_CASE_STUDIES: ServiceCaseStudyItem[] = [
  {
    id: 'kfc-loyalty',
    client: 'KFC',
    tags: ['UI/UX Design', 'Product Strategy'],
    summary: 'Custom built app to track loyalty points.',
    imgSrc: '/official/services/67c6d4f617488c791a13ef74_Group_39912.avif',
    backdropColor: '#f41d3e',
  },
  {
    id: 'funnel-crm',
    client: 'Funnel CRM',
    tags: ['UI/UX Design', 'Product Strategy'],
    summary: 'Marketing for CRM Based Software',
    imgSrc: '/official/services/6808c8076c0fa5581f05b945_Group_15710.webp',
    backdropImg: '/official/services/6808c8076244131cad2a371c_Group_1171277621.svg',
    backdropColor: '#f6f6f6',
    darkText: true,
  },
  {
    id: 'qubit-ai',
    client: 'Qubit',
    tags: ['UI/UX Design', 'Product Strategy'],
    summary: 'Branding worthy of an industry leader in AI.',
    imgSrc: '/official/services/67c6d8cd79825aa9f8bcb981_Group_39912_1_.avif',
    backdropImg: '/official/services/67c6d89aa89cc4729fc3d646_Rectangle_34625136.avif',
    backdropColor: '#050b16',
  },
];

export const SERVICE_FAQS: ServiceFaqItem[] = [
  {
    id: 'faq-1',
    question: 'Will my website be mobile-friendly and fast?',
    answer:
      'Absolutely! We design all websites to be fully responsive, ensuring a seamless experience across all devices while optimizing speed for fast loading times.',
  },
  {
    id: 'faq-2',
    question: 'Can you migrate my existing website to Webflow?',
    answer:
      'Absolutely! We handle seamless migrations, ensuring all content, SEO rankings, and functionalities are preserved while upgrading your website’s design and performance.',
  },
  {
    id: 'faq-3',
    question: 'What industries do you specialize in?',
    answer:
      'We work with various industries, including e-commerce, SaaS, BPO, enterprise solutions, real estate, and more, tailoring every project to specific industry needs.',
  },
  {
    id: 'faq-4',
    question: 'Do you provide branding or design services?',
    answer:
      'Yes! Our team specializes in UI/UX design, branding, and visual storytelling to create a cohesive digital presence for your business.',
  },
  {
    id: 'faq-5',
    question: 'Do you offer post-launch support and maintenance?',
    answer:
      'Yes! Our website maintenance package includes updates, speed optimizations, security checks, and technical fixes to ensure your site stays in top shape.',
  },
  {
    id: 'faq-6',
    question: 'How do you ensure my website is secure?',
    answer:
      'Webflow’s hosting includes built-in SSL, enterprise-grade security, and DDoS protection, keeping your site safe from cyber threats. We also implement best practices for data security and compliance.',
  },
];

export const WEB_DEV_INDUSTRIES = [
  'E-commerce',
  'B2B & SaaS',
  'Real Estate',
  'Healthcare',
  'Education Portals & LMS',
  'Government & Public Sector',
  'NGO, Non-Profit & Donor',
  'Booking Platforms & Marketplaces',
  'News, Media & Blog Sites',
];

export const DEFAULT_PROCESS_SUB_SERVICES: ServiceSubSection[] = [
  {
    id: 'sub-quality-web',
    titleLine1: 'Quality Web',
    titleLine2: 'Development Services',
    desc: 'Buzz Interactive is a web development agency that has top web developers in Pakistan. Tell us what you want to develop and we will bring it to fruition. From e-commerce to web development services, we do everything in between. You will definitely love the website we will develop for you. Hire us for your next website development project and get your web developed within your time and budget.',
    imgSrc: '/official/services/67f652f8af03fa7dd4c03733_Group_16217_4_.avif',
    linkedServiceId: 'web-dev-services',
  },
  {
    id: 'sub-responsive-design',
    titleLine1: 'Responsive',
    titleLine2: 'Website Design',
    desc: 'We understand the power of responsive websites. According to Google, you are losing more than 60% of your web traffic if your website is not optimized for mobile screens. That’s why we at Buzz Interactive design responsive websites that adapts to the size of the mobile, tablet or desktop a user is using to view it. So you can see higher conversions. Buzz Interactive is the best full-service responsive web design services agency that is offering quality responsive website development services at an affordable price.',
    imgSrc: '/official/services/67f653a71b2640c2c0f8fc44_Group_16217_5_.avif',
    linkedServiceId: 'ui-ux-services',
  },
  {
    id: 'sub-cms-dev',
    titleLine1: 'CMS based Website',
    titleLine2: 'Development',
    desc: 'We use different Content Management System platforms ranging from custom developed CMS, WordPress development services, Drupal development services, Joomla development services, and OScommerce development services to create attractive content that lures your target audience.',
    imgSrc: '/official/services/67f6546d7c409aeef3f5e3ca_Group_16217_6_.avif',
    linkedServiceId: 'cms-services',
  },
  {
    id: 'sub-ecom-dev',
    titleLine1: 'E-Commerce Website',
    titleLine2: 'Development',
    desc: 'Being one of the leading E-commerce web design company in Pakistan, we know how to create E-commerce websites that actually sell your products. As an E-commerce web development company, we help you grow your business online by building your own online store. Besides offering E-commerce development services we also provide support for local payment gateway integration, logistics management solution and self-service CMS to monitor your sales, add new products and more.',
    imgSrc: '/official/services/67f654d6591985465d542cf2_Group_16217_7_.avif',
    linkedServiceId: 'ecommerce-services',
  },
  {
    id: 'sub-seo-dev',
    titleLine1: 'SEO Optimized',
    titleLine2: 'Websites',
    desc: 'Ranking your website on Google is important to get more traffic and increase your sales. We make websites that are SEO optimized so you don’t have to worry about your rankings. You can also avail our SEO services to make sure that your website stays ranked #1 on google. Take advantage of our website SEO services to beat your competition and lead the way in the digital world.',
    imgSrc: '/official/services/67f65544cda5132f784630db_Group_16217_8_.avif',
    linkedServiceId: 'seo-services',
  },
  {
    id: 'sub-mobile-dev',
    titleLine1: 'Mobile App',
    titleLine2: 'Development',
    desc: 'Mobile is the next big thing to grow your business. We provide quality iOS, Android and Hybrid mobile development services all under one roof. We have an experienced team of top iOS and Android developers in Pakistan who can help you develop your mobile application or game that’ll meet your requirements.',
    imgSrc: '/official/services/67f6554306cffd16a5836bd3_Group_16217_9_.avif',
    linkedServiceId: 'mobile-app-services',
  },
];

export const SERVICE_DETAIL_OVERRIDES: Record<string, Partial<ServiceDetailContent>> = {
  'web-dev-services': {
    heroTitleLine1: 'Web Development',
    heroTitleLine2: 'Services',
    introHeading: 'Custom Web Development Services from a Leading Web Development Company in Pakistan',
    introBody:
      'Buzz Interactive is a top-tier web development company in Pakistan, offering scalable, secure, and high-performing website development services for startups, SMEs, and enterprises. From UI/UX to backend systems, our full stack developers for hire build websites that convert.',
    heroBannerImg: '/official/services/67f652f91d2d5d55ce78a614_Mask_group_26_.avif',
    ctaHeading: 'Hire Web Developers From Pakistan’s Top Website Development Agency',
    ctaButtonText: 'Get A Free Web Development Quote Today',
    subSectionTitleLine1: 'Custom Web Development Services',
    subSectionTitleLine2: 'for Modern Businesses',
    subServices: DEFAULT_PROCESS_SUB_SERVICES,
    processTitleLine1: 'Our Full-Cycle Web',
    processTitleLine2: 'Development Process',
    processSubheading: 'How Our Website Builders & Engineers Deliver',
    processIntro:
      'Discovering gaps in your web architecture, auditing core conversions, and building lightning-fast code tailored for sustainable growth.',
    processFooterNote:
      'As a full-service web development agency, we handle every stage of your website’s journey. Whether you’re launching a new product or scaling an enterprise portal.',
    industriesTitleLine1: 'Website Development',
    industriesTitleLine2: 'Solutions for Every Industry',
    industries: WEB_DEV_INDUSTRIES,
    industriesFooterNote:
      'Whether you’re looking for a website design agency in Lahore, a software house in Karachi, or web developers in Islamabad, Buzz Interactive is your trusted partner across Pakistan.',
    caseStudiesTitleLine1: 'Web Development',
    caseStudiesTitleLine2: 'Case Studies',
    caseStudiesSubtitle:
      'We’ve built hundreds of websites across industries, delivering performance, scalability, and conversion. See how Buzz stands out as a professional web development company in Pakistan.',
    testimonials: [
      {
        id: 'wd-t1',
        quote:
          '“Buzz Interactive is the best web development agency in Pakistan — professional, creative, and always on time.”',
        author: 'Usman Khan',
        role: 'CEO — Aams',
        avatar: '/official/images/testi-aams.avif',
      },
      {
        id: 'wd-t2',
        quote:
          '“Their React and Node.js developers delivered a seamless web app that exceeded expectations.”',
        author: 'Jamal Khan',
        role: 'Level Up Vista',
        avatar: '/official/images/testi-vista.svg',
      },
      {
        id: 'wd-t3',
        quote: '“Affordable yet high-quality — we highly recommend Buzz for custom web development.”',
        author: 'Aleem Ashraf',
        role: 'Chat Pandas',
        avatar: '/official/images/testi-chatpandas.svg',
      },
      {
        id: 'wd-t4',
        quote: '“We hired remote web developers from Pakistan through Buzz — great experience.”',
        author: 'Amna Iqbal',
        role: 'Himalayan Salt',
        avatar: '/official/images/testi-himalayan.svg',
      },
      {
        id: 'wd-t5',
        quote:
          '“Our new website is fast, beautiful, and SEO-optimized. Perfect for lead generation!”',
        author: 'Waheed',
        role: 'Samad Group',
        avatar: '/official/images/testi-samad.svg',
      },
    ],
    faqs: [
      {
        id: 'wd-faq-1',
        question: 'Why choose Buzz for web development services in Pakistan?',
        answer:
          'We’re a top web development company in Pakistan offering strategy, UX, full-stack development, and post-launch support — all under one roof.',
      },
      {
        id: 'wd-faq-2',
        question: 'Can I hire freelance or dedicated web developers?',
        answer:
          'Absolutely. We provide freelance web developers, dedicated teams, or full outsourcing models to suit your project needs.',
      },
      {
        id: 'wd-faq-3',
        question: 'Are your services SEO-friendly and responsive?',
        answer:
          'Every site we build is mobile-first, responsive, and optimized for search engines with our SEO development practices.',
      },
      {
        id: 'wd-faq-4',
        question: 'What regions do you serve in Pakistan?',
        answer:
          'We serve clients across Karachi, Lahore, Islamabad, Rawalpindi, and beyond — with dedicated local teams and remote delivery options.',
      },
      {
        id: 'wd-faq-5',
        question: 'Do you offer full stack web development services?',
        answer:
          'Yes. From React and Node.js to Laravel and PHP, our full stack developers build robust, secure, and scalable solutions.',
      },
      {
        id: 'wd-faq-6',
        question: 'Do you work with CMS platforms?',
        answer: 'We specialize in WordPress, Shopify, Drupal, Joomla, and headless CMS platforms.',
      },
    ],
  },
  'ui-ux-services': {
    heroTitleLine1: 'UI & UX',
    heroTitleLine2: 'Design Services',
    introHeading: 'Human-Centered UI/UX Design Services Crafting Memorable Digital Products',
    introBody:
      'Buzz Interactive is a leading UI/UX design agency in Pakistan, helping startups, SMEs, and enterprises craft intuitive digital experiences. From responsive websites to mobile-first apps, our human-centered design approach combines functionality, aesthetics, and conversion strategy.',
    heroBannerImg: '/official/services/67f65613230c8406d5f2c977_Mask_group_27_.avif',
    ctaHeading: 'Hire Top UI/UX Design Company In Pakistan',
    ctaButtonText: 'Get A Free UI/UX Design Quote Today',
    subSectionTitleLine1: 'Captivating UI & UX',
    subSectionTitleLine2: 'Design Services',
    subServices: [
      {
        id: 'ui-brand',
        titleLine1: 'Brand Identity &',
        titleLine2: 'Design Systems',
        desc: 'Looking to hire UI/UX designers who understand your users and business goals? Our award-winning design team specializes in custom UX design services for SaaS platforms, mobile apps, websites, and enterprise systems — blending creativity with strategy to deliver real results.',
        imgSrc: '/official/services/681c6999a7c43e3929662f0d_Group_1171277514_20_.webp',
        linkedServiceId: 'design-services',
      },
      {
        id: 'ui-proto',
        titleLine1: 'Interactive Wireframing',
        titleLine2: '& Prototyping',
        desc: 'Validate every user flow before a single line of production code is written. We craft clickable high-fidelity Figma and Framer prototypes tested directly with users to eliminate friction and maximize sign-ups, retention, and delight.',
        imgSrc: '/official/services/67f653a71b2640c2c0f8fc44_Group_16217_5_.avif',
        linkedServiceId: 'web-dev-services',
      },
      {
        id: 'ui-saas',
        titleLine1: 'SaaS Product &',
        titleLine2: 'Mobile App UX',
        desc: 'From complex enterprise dashboards to consumer iOS and Android apps, we simplify data-dense workflows into clean, accessible interfaces engineered for effortless daily adoption.',
        imgSrc: '/official/services/67f6554306cffd16a5836bd3_Group_16217_9_.avif',
        linkedServiceId: 'mobile-app-services',
      },
    ],
    processTitleLine1: 'Our UI·UX Design',
    processTitleLine2: 'Process',
    processSubheading: 'How Our Product Designers Work',
    processIntro:
      'Turning behavioral research, usability benchmarks, and interaction motion into cohesive design systems that elevate conversion.',
    industriesTitleLine1: 'UI/UX Design Solutions',
    industriesTitleLine2: 'for Every Industry',
    industries: [
      'SaaS & B2B Platforms',
      'Fintech & Banking',
      'E-commerce Flagships',
      'Healthcare Portals',
      'EdTech & Learning',
      'Real Estate Tech',
      'Logistics Dashboards',
      'On-Demand Apps',
      'AI & Conversational UX',
    ],
    caseStudiesTitleLine1: 'UI/UX Design',
    caseStudiesTitleLine2: 'Case Studies',
  },
  'mobile-app-services': {
    heroTitleLine1: 'Mobile App',
    heroTitleLine2: 'Development Services',
    introHeading: 'End-to-End Mobile App Development for iOS, Android & Cross-Platform',
    introBody:
      "Buzz Interactive is a top-tier mobile app development company in Pakistan, helping startups, SMEs, and enterprises launch powerful, scalable, and user-focused apps. Whether you're building for iOS, Android, or both, we turn ideas into market-ready mobile products with stunning UI and solid code.",
    heroBannerImg: '/official/services/67c6c38fe67bc20c3947ad51_Mask_group_15_.avif',
    ctaHeading: 'Hire Top Mobile App Development Agency In Pakistan',
    ctaButtonText: 'Get A Free Mobile App Quote Today',
    subSectionTitleLine1: 'Full Spectrum Mobile App',
    subSectionTitleLine2: 'Development Services',
    subServices: [
      {
        id: 'mob-ios',
        titleLine1: 'iOS App',
        titleLine2: 'Development',
        desc: 'We craft sleek, high-performing iPhone and iPad applications adhering strictly to Apple Human Interface Guidelines. From Swift architecture to biometric security and App Store launch, we build iOS experiences users love.',
        imgSrc: '/official/services/67fe5690b72dbb91b04ba633_Group_1171277514_14_.avif',
        linkedServiceId: 'ios-app-services',
      },
      {
        id: 'mob-android',
        titleLine1: 'Android App',
        titleLine2: 'Development',
        desc: 'Expand your mobile reach with rock-solid Kotlin and native Android applications tested across diverse screen sizes, OS versions, and real-world hardware constraints.',
        imgSrc: '/official/services/67fe57345682ddfe6942e3a8_Group_1171277513_11_.avif',
        linkedServiceId: 'android-services',
      },
      {
        id: 'mob-rn',
        titleLine1: 'React Native &',
        titleLine2: 'Cross-Platform',
        desc: 'Accelerate time-to-market with shared-codebase React Native and Flutter applications delivering smooth 60fps native interactions across both platforms simultaneously.',
        imgSrc: '/official/services/67fe57341d25ec3e3ea483f0_Group_1171277513_10_.avif',
        linkedServiceId: 'react-native-services',
      },
    ],
    processTitleLine1: 'Mobile App Development',
    processTitleLine2: 'Life-Cycle',
    industriesTitleLine1: 'Mobile App Solutions',
    industriesTitleLine2: 'for Every Industry',
    industries: [
      'On-Demand Delivery',
      'Fintech & Wallets',
      'Healthcare & Telemedicine',
      'E-commerce & Retail',
      'Fitness & Lifestyle',
      'Real Estate & Booking',
      'Logistics & Fleet Tracking',
      'EdTech & Interactive Learning',
      'Social & Community Apps',
    ],
    caseStudiesTitleLine1: 'Mobile App Development',
    caseStudiesTitleLine2: 'Case Studies',
    testimonials: [
      {
        id: 'mob-t1',
        quote:
          '"Buzz developed our logistics mobile app in record time. Excellent collaboration, smooth delivery, and solid code."',
        author: 'Usman Khan',
        role: 'CEO — Aams',
        avatar: '/official/images/testi-aams.avif',
      },
      {
        id: 'mob-t2',
        quote:
          '"Our iOS app was buggy before Buzz took over. Now it’s one of our most stable platforms. Highly recommended!"',
        author: 'Jamal Khan',
        role: 'Level Up Vista',
        avatar: '/official/images/testi-vista.svg',
      },
      {
        id: 'mob-t3',
        quote:
          '"Smooth MVP launch, great follow-up, and ongoing support. Buzz is hands down one of the best mobile app development companies we’ve worked with."',
        author: 'Amna Iqbal',
        role: 'Himalayan Salt',
        avatar: '/official/images/testi-himalayan.svg',
      },
    ],
    faqs: [
      {
        id: 'mob-faq-1',
        question: 'How long does it take to develop a mobile app?',
        answer:
          'A standard MVP takes 8–12 weeks. Larger projects may span 4–6 months depending on features and integrations.',
      },
      {
        id: 'mob-faq-2',
        question: 'Do you build apps for both Android and iOS?',
        answer:
          'Yes. We offer native and cross-platform development using Swift, Kotlin, Flutter, and React Native.',
      },
      {
        id: 'mob-faq-3',
        question: 'Will you help us publish the app to the App Store and Google Play?',
        answer:
          'Yes. We handle submission, compliance, metadata, and asset preparation for both stores.',
      },
      {
        id: 'mob-faq-4',
        question: 'Can I hire your team to work with my in-house developers?',
        answer:
          'Absolutely. We offer dedicated developers and teams who can collaborate with your in-house or external teams.',
      },
      {
        id: 'mob-faq-5',
        question: 'Can you redesign or fix an existing mobile app?',
        answer:
          'Definitely. We can take over, refactor, or completely redesign existing apps with performance issues or outdated UX.',
      },
      {
        id: 'mob-faq-6',
        question: 'Do you offer app maintenance and post-launch support?',
        answer:
          'Yes. We offer ongoing support packages to handle updates, bug fixes, scaling, and feature additions.',
      },
    ],
  },
};

export function getServiceDetailContent(serviceId: string): ServiceDetailContent {
  const baseService =
    ALL_DETAILED_SERVICES.find((s) => s.id === serviceId) || ALL_DETAILED_SERVICES[2];
  const override = SERVICE_DETAIL_OVERRIDES[baseService.id] || {};

  const heroBannerByCategory: Record<ServiceCategory, string> = {
    development:
      '/official/services/67f652f91d2d5d55ce78a614_Mask_group_26_.avif',
    design:
      '/official/services/67f65613230c8406d5f2c977_Mask_group_27_.avif',
    marketing:
      '/official/services/67f652f91d2d5d55ce78a614_Mask_group_26_.avif',
    enterprise:
      '/official/services/67c6c38fe67bc20c3947ad51_Mask_group_15_.avif',
  };

  const defaultSubServices: ServiceSubSection[] = [
    {
      id: `${baseService.id}-sub-1`,
      titleLine1: `Custom ${baseService.titleLine1}`,
      titleLine2: baseService.titleLine2,
      desc: baseService.desc,
      imgSrc: baseService.imgSrc,
    },
    ...DEFAULT_PROCESS_SUB_SERVICES.slice(1, 5),
  ];

  return {
    serviceId: baseService.id,
    heroTitleLine1: override.heroTitleLine1 ?? baseService.titleLine1,
    heroTitleLine2: override.heroTitleLine2 ?? baseService.titleLine2,
    introHeading:
      override.introHeading ??
      `Custom ${baseService.title} from a Leading Digital Agency in Pakistan`,
    introBody: override.introBody ?? baseService.desc,
    heroBannerImg: override.heroBannerImg ?? heroBannerByCategory[baseService.category],
    ctaHeading:
      override.ctaHeading ??
      `Hire Top ${baseService.titleLine1} Experts From Pakistan’s Leading Digital Agency`,
    ctaButtonText: override.ctaButtonText ?? `Get A Free ${baseService.titleLine1} Quote Today`,
    subSectionTitleLine1:
      override.subSectionTitleLine1 ?? `Custom ${baseService.title}`,
    subSectionTitleLine2: override.subSectionTitleLine2 ?? 'for Modern Businesses',
    subServices: override.subServices ?? defaultSubServices,
    processTitleLine1: override.processTitleLine1 ?? 'Our Full-Cycle',
    processTitleLine2: override.processTitleLine2 ?? 'Delivery Process',
    processSubheading: override.processSubheading ?? 'How Our Specialists Work',
    processIntro:
      override.processIntro ??
      'Finding gaps in your digital needs, digging into real market behavior, and shipping reliable, high-converting solutions.',
    processFooterNote:
      override.processFooterNote ??
      `As a full-service digital agency, we handle every stage of your ${baseService.title.toLowerCase()} journey — from strategy and prototyping to launch and ongoing scale.`,
    industriesTitleLine1: override.industriesTitleLine1 ?? `${baseService.titleLine1}`,
    industriesTitleLine2: override.industriesTitleLine2 ?? 'Solutions for Every Industry',
    industries: override.industries ?? WEB_DEV_INDUSTRIES,
    industriesFooterNote:
      override.industriesFooterNote ??
      'Whether you’re building in Lahore, scaling in Karachi or Islamabad, or competing globally across the US, UK, and Middle East, Buzz Interactive is your dedicated digital partner.',
    caseStudiesTitleLine1: override.caseStudiesTitleLine1 ?? `${baseService.titleLine1}`,
    caseStudiesTitleLine2: override.caseStudiesTitleLine2 ?? 'Case Studies',
    caseStudiesSubtitle:
      override.caseStudiesSubtitle ??
      'We’ve delivered measurable growth across startups and global enterprises. Explore how Buzz Interactive combines strategy, craft, and engineering.',
    testimonials: override.testimonials ?? TESTIMONIALS,
    faqs: override.faqs ?? SERVICE_FAQS,
  };
}

export function filterDetailedServices(
  services: DetailedService[],
  tab: ServiceCategoryTab
): DetailedService[] {
  if (!Array.isArray(services)) return [];
  if (tab === 'All') return [...services];
  const lower = tab.toLowerCase();
  return services.filter((s) => s.category.toLowerCase() === lower);
}

export function computeServiceCardRevealDelay(
  index: number,
  baseDelayMs = 80,
  staggerMs = 60
): number {
  const safeIndex = Math.max(0, Math.floor(Number.isFinite(index) ? index : 0));
  const safeBase = Math.max(0, Number.isFinite(baseDelayMs) ? baseDelayMs : 0);
  const safeStagger = Math.max(0, Number.isFinite(staggerMs) ? staggerMs : 0);
  return safeBase + (safeIndex % 4) * safeStagger;
}





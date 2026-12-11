import type { LucideIcon } from 'lucide-react';
import {
  BookOpen,
  Briefcase,
  Compass,
  Gamepad2,
  GraduationCap,
  Landmark,
  LineChart,
  Network,
  ShoppingCart,
  Sprout,
} from 'lucide-react';

export type EcosystemPillarId = 'systems' | 'advisory' | 'ventures';

export type EcosystemBadgeTone = 'emerald' | 'indigo' | 'amber' | 'rose' | 'gray';

export type EcosystemItem = {
  id: string;
  pillar: EcosystemPillarId;
  icon: LucideIcon;
  title: string;
  subtitle: string;
  category: string;
  meta?: string;
  problem: string;
  solution: string;
  impact: string;
  liveUrl?: string;
  liveUrlText?: string;
  badge?: {
    label: string;
    tone: EcosystemBadgeTone;
  };
  award?: string;
  tags: string[];
};

export type EcosystemPillar = {
  id: EcosystemPillarId;
  label: string;
  shortLabel: string;
  description: string;
  icon: LucideIcon;
  accent: string;
  number: string;
};

export const ECOSYSTEM_PILLARS: EcosystemPillar[] = [
  {
    id: 'systems',
    label: 'Systems & Tech',
    shortLabel: 'Systems',
    description:
      'Software products and operating systems for real operational bottlenecks — B2B SaaS, enterprise architecture, AI, and commerce infrastructure.',
    icon: Network,
    accent: 'indigo',
    number: '01',
  },
  {
    id: 'advisory',
    label: 'Advisory, Training & Institutional Impact',
    shortLabel: 'Advisory',
    description:
      'Structuring, training, and institutional programs that translate systems thinking into decisions, capabilities, and public impact.',
    icon: GraduationCap,
    accent: 'emerald',
    number: '02',
  },
  {
    id: 'ventures',
    label: 'Ventures, Experiences & Media',
    shortLabel: 'Ventures',
    description:
      'Live experiences, talent architecture, and purpose-driven media that build community and shape the next generation.',
    icon: Gamepad2,
    accent: 'amber',
    number: '03',
  },
];

export const ECOSYSTEM_ITEMS: EcosystemItem[] = [
  {
    id: 'safir',
    pillar: 'systems',
    icon: Compass,
    title: 'Al-Safir',
    subtitle: 'Offline-first B2B SaaS for Hajj & Umrah agencies',
    category: 'B2B SaaS · TravelTech',
    meta: 'Live / MVP',
    badge: { label: 'Live / MVP', tone: 'emerald' },
    problem:
      'Moroccan travel agencies still coordinate pilgrim operations through fragmented WhatsApp threads, sticky notes, and fragile spreadsheets. Passport deadlines, room allocation, family ledgers, and flight margins live in different places.',
    solution:
      'A specialized operating system with an offline-first field headcount PWA, automated accommodation math, unified family ledgers, and a flight PNR margin tracker — designed around how agencies actually work during peak season.',
    impact:
      'Digitizes end-to-end agency workflows and has saved 480+ operational hours per season while eliminating critical document-expiry oversights.',
    liveUrl: 'https://safir.moussab.com',
    liveUrlText: 'Open safir.moussab.com',
    tags: ['B2B SaaS', 'Offline-First', 'PWA', 'TravelTech', 'Systems Design'],
  },
  {
    id: 'erp',
    pillar: 'systems',
    icon: Network,
    title: 'ERP & Logistics Superbrain',
    subtitle: 'Modular enterprise and logistics systems for local SMEs',
    category: 'Enterprise Architecture · Operations',
    meta: 'In Development',
    badge: { label: 'In Development', tone: 'indigo' },
    problem:
      'Local SMEs are told to digitize, but generic ERPs are too expensive, too rigid, and designed for companies with departments that these businesses do not have. Operations remain trapped between Excel, paper, and memory.',
    solution:
      'A modular ERP and logistics layer inspired by SAP’s separation of concerns: purchasing, inventory, fulfillment, finance, and reporting as composable modules that can be adopted one workflow at a time.',
    impact:
      'Creates an adoption path that starts with one painful workflow, then expands into a coherent operating system instead of a risky big-bang implementation.',
    tags: ['ERP', 'Logistics', 'SMEs', 'Modular Architecture', 'Operations'],
  },
  {
    id: 'alkhabir',
    pillar: 'systems',
    icon: Sprout,
    title: 'Al-Khabir AI & Fikriya',
    subtitle: 'Darija voice-first agri-tech + cognitive CRM tools',
    category: 'AI Engineering · Civic Tech',
    meta: 'Award Winner / Lab',
    badge: { label: 'Award Winner / Lab', tone: 'amber' },
    problem:
      'Rural farmers lack localized, actionable agricultural intelligence. Screen-first products assume connectivity, literacy, and habits that do not match the reality of smallholders. Local teams also lack lightweight tools for organizing relationships and field knowledge.',
    solution:
      'Al-Khabir AI uses voice-first Darija interaction to deliver hyper-local agricultural guidance without requiring high tech-literacy. Fikriya extends the same cognitive-systems approach to CRM and knowledge workflows.',
    impact:
      'Won the Territorial Impact & Public Utility award at the Ramadan IA Hackathon and continues as a lab for voice-first, context-aware AI in the Arab world.',
    award: '🏆 Territorial Impact & Public Utility — Ramadan IA Hackathon',
    tags: ['Darija NLP', 'Voice UI', 'Agri-Tech', 'Cognitive Systems', 'AI'],
  },
  {
    id: 'atlas',
    pillar: 'systems',
    icon: ShoppingCart,
    title: 'Atlas Source',
    subtitle: 'Digital commerce infrastructure for Moroccan artisans',
    category: 'Commerce · Digital Export',
    meta: 'Artisan Infrastructure',
    badge: { label: 'Build', tone: 'gray' },
    problem:
      'Moroccan artisans produce globally desirable work, but many remain trapped behind weak digital catalogs, fragmented logistics, and little access to international demand.',
    solution:
      'An e-commerce and digital-export setup focused on search visibility, product storytelling, and cross-border fulfillment — reducing the distance between local craft and global buyers.',
    impact:
      'Builds a repeatable commerce layer that helps artisans capture more value instead of competing only on price.',
    tags: ['E-Commerce', 'SEO', 'Global Market', 'Artisan Economy'],
  },
  {
    id: 'financial-structuring',
    pillar: 'advisory',
    icon: LineChart,
    title: 'Financial & Tech Structuring',
    subtitle: 'Financial modeling and digital architecture for startups and SMEs',
    category: 'Advisory · Startups & SMEs',
    meta: 'Consulting',
    badge: { label: 'Advisory', tone: 'emerald' },
    problem:
      'Founders often have a product idea and a spreadsheet that do not speak to each other. The financial model ignores the operating reality, and the technical architecture ignores the business model.',
    solution:
      'Working sessions that connect unit economics, cash-flow logic, operating workflows, and a realistic digital architecture. The output is a decision-ready model and a build sequence, not a slide deck.',
    impact:
      'Gives founders a clearer path from business model to system design, with fewer expensive assumptions built into the product.',
    tags: ['Financial Modeling', 'Digital Architecture', 'Startup Strategy', 'SMEs'],
  },
  {
    id: 'workshops',
    pillar: 'advisory',
    icon: GraduationCap,
    title: 'Corporate & Team Workshops',
    subtitle: 'AI workflows, systems thinking, and team enablement',
    category: 'Training · Teams',
    meta: 'On-site & Remote',
    badge: { label: 'Training', tone: 'emerald' },
    problem:
      'Teams are told to “use AI” without a workflow, a quality bar, or a shared language. The result is scattered experimentation and little durable capability.',
    solution:
      'Tailored, hands-on workshops that start from real team workflows — mapping the process, identifying leverage points, and practicing AI-assisted execution with review and governance built in.',
    impact:
      'Leaves teams with reusable playbooks and confidence, not just a list of tools they tried once.',
    tags: ['AI Workflows', 'Systems Thinking', 'Team Training', 'Governance'],
  },
  {
    id: 'institutional',
    pillar: 'advisory',
    icon: Landmark,
    title: 'Institutional Programs & Talks',
    subtitle: 'Digital awareness, campus initiatives, and youth leadership',
    category: 'Institutional Impact · Public Programs',
    meta: 'Universities · NGOs · Hubs',
    badge: { label: 'Institutional', tone: 'emerald' },
    problem:
      'Institutions need to prepare young people for an AI-shaped economy, but one-off talks rarely change capability. Programs need a structure that connects awareness, practice, and follow-through.',
    solution:
      'Designed and delivered digital-awareness lectures, university campus initiatives, and youth/NGO leadership programs — including work with Cité Universitaire, Global Shapers, Les Citoyens, and RallyIA.',
    impact:
      'Moves audiences from passive awareness to applied projects, peer networks, and local action.',
    tags: ['Digital Awareness', 'Campus Programs', 'Youth Leadership', 'NGOs'],
  },
  {
    id: 'hexagon',
    pillar: 'ventures',
    icon: Gamepad2,
    title: 'Hexagon Studio',
    subtitle: 'Live social deduction and interactive experiences in Oujda',
    category: 'Live Entertainment · Community',
    meta: 'Live Venture',
    badge: { label: 'Live', tone: 'rose' },
    problem:
      'Oujda has limited recurring, high-quality social entertainment experiences. Most events are one-off and do not build a community around them.',
    solution:
      'A live social-deduction and interactive entertainment brand with a booking engine, real-time capacity controls, automated confirmations, and an admin manifest for event operations. The experience is designed as a recurring membership and tournament ecosystem.',
    impact:
      'Turns a live event into a repeatable community asset, with a path toward custom game IP, corporate team-building, and player memberships.',
    liveUrl: 'https://mafia.moussab.com',
    liveUrlText: 'Open mafia.moussab.com',
    tags: ['Live Operations', 'Community', 'Product Engineering', 'Game IP'],
  },
  {
    id: 'talent',
    pillar: 'ventures',
    icon: Briefcase,
    title: 'Strategic Talent Positioning',
    subtitle: 'Career and brand architecture for competitive athletes and talents',
    category: 'Talent Strategy · Brand Architecture',
    meta: 'Select Engagements',
    badge: { label: 'Select', tone: 'amber' },
    problem:
      'Competitive talent often lacks a structured professional roadmap, a coherent digital presence, and a scouting narrative that makes the next step legible.',
    solution:
      'Designed training roadmaps, career-scouting strategies, and digital growth portfolios for athletes and high-potential professionals — treating the career as a system, not a series of disconnected opportunities.',
    impact:
      'Elevates professional positioning from local talent to a structured, scoutable asset.',
    tags: ['Talent Strategy', 'Roadmapping', 'Brand Architecture', 'Sports'],
  },
  {
    id: 'media',
    pillar: 'ventures',
    icon: BookOpen,
    title: 'Next-Gen Educational Content',
    subtitle: 'Purpose-driven media for the next generation',
    category: 'Media · Education',
    meta: 'In Development',
    badge: { label: 'In Development', tone: 'amber' },
    problem:
      'Young people in the Arab world consume enormous amounts of content, but very little of it teaches them how to think in systems, evaluate technology, or design a life and career with intention.',
    solution:
      'Purpose-driven educational media that translates systems thinking, AI literacy, and practical career design into formats built for younger audiences — without diluting the ideas.',
    impact:
      'Builds a public layer of accessible knowledge that complements the Lab and the advisory work.',
    tags: ['Education', 'Media', 'AI Literacy', 'Next Generation'],
  },
];

export const getEcosystemItemsByPillar = (
  pillar: EcosystemPillarId
): EcosystemItem[] => ECOSYSTEM_ITEMS.filter((item) => item.pillar === pillar);

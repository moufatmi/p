import labData from './lab.json';
import { estimateReadTime } from '../lib/content';

export const LAB_CATEGORIES = [
  'Life & Career Planning Frameworks',
  'Book & Film Systems Breakdowns',
  'Open Startup & Project Ideas',
] as const;

export type LabCategory = (typeof LAB_CATEGORIES)[number];

export const LAB_CATEGORY_SHORT_LABELS: Record<LabCategory, string> = {
  'Life & Career Planning Frameworks': 'Life & Career',
  'Book & Film Systems Breakdowns': 'Book & Film',
  'Open Startup & Project Ideas': 'Startup Ideas',
};

export const LAB_CATEGORY_LABELS: Record<LabCategory, string> = {
  'Life & Career Planning Frameworks': 'Life & Career Planning Frameworks',
  'Book & Film Systems Breakdowns': 'Book & Film Systems Breakdowns',
  'Open Startup & Project Ideas': 'Open Startup & Project Ideas',
};

export const LAB_TYPES = [
  'Framework',
  'Playbook',
  'Breakdown',
  'Guide',
  'Idea',
] as const;

export type LabItemType = (typeof LAB_TYPES)[number];

export const LAB_TYPE_LABELS: Record<LabItemType, string> = {
  Framework: 'Framework',
  Playbook: 'Playbook',
  Breakdown: 'Breakdown',
  Guide: 'Guide',
  Idea: 'Idea',
};

export type LabItem = {
  slug: string;
  title: string;
  description: string;
  category: LabCategory;
  type: LabItemType;
  date: string;
  readTime: string;
  tags: string[];
  content: string;
  externalUrl?: string;
  downloadUrl?: string;
};

type LabFile = {
  items: LabItem[];
};

const file = labData as LabFile;
const items = Array.isArray(file.items) ? file.items : [];

export const labItems: LabItem[] = [...items]
  .map((item) => ({
    ...item,
    tags: Array.isArray(item.tags) ? item.tags : [],
    readTime: item.readTime || estimateReadTime(item.content || ''),
  }))
  .sort((a, b) => b.date.localeCompare(a.date));

export const getLabItemBySlug = (slug: string): LabItem | undefined =>
  labItems.find((item) => item.slug === slug);

export const getLatestLabItems = (limit = 3): LabItem[] =>
  labItems.slice(0, limit);

export const countLabItemsByCategory = (): Record<LabCategory, number> =>
  LAB_CATEGORIES.reduce(
    (acc, category) => {
      acc[category] = labItems.filter((item) => item.category === category).length;
      return acc;
    },
    {} as Record<LabCategory, number>
  );

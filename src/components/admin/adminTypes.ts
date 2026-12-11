import type { InsightPost } from '../../data/insights';
import type { LabCategory, LabItem, LabItemType } from '../../data/labItems';
import { estimateReadTime, normalizeTags, slugify, todayISO } from '../../lib/content';

export type InsightDraft = {
  title: string;
  slug: string;
  description: string;
  date: string;
  tags: string;
  content: string;
};

export type LabDraft = InsightDraft & {
  category: LabCategory;
  type: LabItemType;
  externalUrl: string;
  downloadUrl: string;
};

export const emptyInsightDraft = (): InsightDraft => ({
  title: '',
  slug: '',
  description: '',
  date: todayISO(),
  tags: '',
  content: '',
});

export const emptyLabDraft = (): LabDraft => ({
  title: '',
  slug: '',
  description: '',
  date: todayISO(),
  tags: '',
  content: '',
  category: 'Life & Career Planning Frameworks',
  type: 'Framework',
  externalUrl: '',
  downloadUrl: '',
});

export const insightToDraft = (post: InsightPost): InsightDraft => ({
  title: post.title,
  slug: post.slug,
  description: post.description,
  date: post.date,
  tags: post.tags.join(', '),
  content: post.content,
});

export const labToDraft = (item: LabItem): LabDraft => ({
  title: item.title,
  slug: item.slug,
  description: item.description,
  date: item.date,
  tags: item.tags.join(', '),
  content: item.content,
  category: item.category,
  type: item.type,
  externalUrl: item.externalUrl || '',
  downloadUrl: item.downloadUrl || '',
});

export const draftToInsight = (draft: InsightDraft): InsightPost => ({
  slug: draft.slug.trim() || slugify(draft.title),
  title: draft.title.trim(),
  description: draft.description.trim(),
  date: draft.date,
  readTime: estimateReadTime(draft.content),
  tags: normalizeTags(draft.tags),
  content: draft.content.trim(),
});

export const draftToLabItem = (draft: LabDraft): LabItem => ({
  slug: draft.slug.trim() || slugify(draft.title),
  title: draft.title.trim(),
  description: draft.description.trim(),
  category: draft.category,
  type: draft.type,
  date: draft.date,
  readTime: estimateReadTime(draft.content),
  tags: normalizeTags(draft.tags),
  content: draft.content.trim(),
  ...(draft.externalUrl.trim()
    ? { externalUrl: draft.externalUrl.trim() }
    : {}),
  ...(draft.downloadUrl.trim()
    ? { downloadUrl: draft.downloadUrl.trim() }
    : {}),
});

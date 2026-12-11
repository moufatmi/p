import insightsData from './insights.json';
import { estimateReadTime } from '../lib/content';

export type InsightPost = {
  slug: string;
  title: string;
  description: string;
  date: string;
  readTime: string;
  tags: string[];
  content: string;
};

type InsightsFile = {
  items: InsightPost[];
};

const file = insightsData as InsightsFile;
const items = Array.isArray(file.items) ? file.items : [];

export const insights: InsightPost[] = [...items]
  .map((post) => ({
    ...post,
    tags: Array.isArray(post.tags) ? post.tags : [],
    readTime: post.readTime || estimateReadTime(post.content || ''),
  }))
  .sort((a, b) => b.date.localeCompare(a.date));

export const getInsightBySlug = (slug: string): InsightPost | undefined =>
  insights.find((post) => post.slug === slug);

export const getLatestInsights = (limit = 3): InsightPost[] =>
  insights.slice(0, limit);

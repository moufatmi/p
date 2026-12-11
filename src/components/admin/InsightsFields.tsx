import React from 'react';
import type { InsightPost } from '../../data/insights';
import {
  estimateReadTime,
  slugify,
  wordCount,
} from '../../lib/content';
import type { InsightDraft } from './adminTypes';

type InsightsFieldsProps = {
  draft: InsightDraft;
  onChange: (draft: InsightDraft) => void;
  existing: InsightPost[];
  editingSlug: string | null;
  onSelectExisting: (post: InsightPost) => void;
  onNew: () => void;
};

const inputClass =
  'w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm outline-none transition-shadow focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500';

const labelClass = 'mb-1.5 block text-sm font-medium text-gray-700';

const InsightsFields: React.FC<InsightsFieldsProps> = ({
  draft,
  onChange,
  existing,
  editingSlug,
  onSelectExisting,
  onNew,
}) => {
  const update = <K extends keyof InsightDraft>(
    key: K,
    value: InsightDraft[K]
  ) => onChange({ ...draft, [key]: value });

  const handleTitle = (title: string) => {
    const shouldUpdateSlug =
      !draft.slug || draft.slug === slugify(draft.title);
    onChange({
      ...draft,
      title,
      slug: shouldUpdateSlug ? slugify(title) : draft.slug,
    });
  };

  const words = wordCount(draft.content);
  const readTime = estimateReadTime(draft.content);

  const handleExisting = (value: string) => {
    if (!value) {
      onNew();
      return;
    }
    const post = existing.find((entry) => entry.slug === value);
    if (post) onSelectExisting(post);
  };

  return (
    <div className="space-y-5 rounded-xl border border-gray-200 bg-white p-6">
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-sm font-bold uppercase tracking-wider text-gray-900">
          Article details
        </h2>
        {editingSlug && (
          <span className="rounded-full border border-amber-200 bg-amber-50 px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wide text-amber-700">
            Editing
          </span>
        )}
      </div>

      <div>
        <label className={labelClass} htmlFor="insight-existing">
          Load existing
        </label>
        <select
          id="insight-existing"
          value={editingSlug || ''}
          onChange={(event) => handleExisting(event.target.value)}
          className={inputClass}
        >
          <option value="">+ New insight</option>
          {existing.map((post) => (
            <option key={post.slug} value={post.slug}>
              {post.title}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className={labelClass} htmlFor="insight-title">
          Title
        </label>
        <input
          id="insight-title"
          type="text"
          value={draft.title}
          onChange={(event) => handleTitle(event.target.value)}
          placeholder="How I Built..."
          className={inputClass}
        />
      </div>

      <div>
        <label className={labelClass} htmlFor="insight-slug">
          Slug
        </label>
        <div className="flex items-center rounded-lg border border-gray-300 focus-within:border-indigo-500 focus-within:ring-2 focus-within:ring-indigo-500">
          <span className="pl-3 font-mono text-xs text-gray-400">/insights/</span>
          <input
            id="insight-slug"
            type="text"
            value={draft.slug}
            onChange={(event) =>
              update('slug', slugify(event.target.value))
            }
            placeholder="my-insight"
            className="w-full rounded-lg border-0 bg-transparent px-1 py-2.5 font-mono text-sm outline-none"
          />
        </div>
        {!draft.slug && (
          <p className="mt-1 text-xs text-amber-600">
            Add a Latin slug; non-Latin titles do not auto-generate one.
          </p>
        )}
      </div>

      <div>
        <label className={labelClass} htmlFor="insight-description">
          Description
        </label>
        <textarea
          id="insight-description"
          value={draft.description}
          onChange={(event) => update('description', event.target.value)}
          placeholder="A brief summary for SEO and preview cards..."
          rows={3}
          className={`${inputClass} resize-none`}
        />
      </div>

      <div>
        <label className={labelClass} htmlFor="insight-date">
          Date
        </label>
        <input
          id="insight-date"
          type="date"
          value={draft.date}
          onChange={(event) => update('date', event.target.value)}
          className={inputClass}
        />
      </div>

      <div>
        <label className={labelClass} htmlFor="insight-tags">
          Tags
        </label>
        <input
          id="insight-tags"
          type="text"
          value={draft.tags}
          onChange={(event) => update('tags', event.target.value)}
          placeholder="AI, Morocco, Leadership"
          className={inputClass}
        />
        <p className="mt-1 text-xs text-gray-400">
          Comma-separated. Duplicates are removed on publish.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-3 border-t border-gray-100 pt-4 text-center">
        <div className="rounded-lg bg-gray-50 p-3">
          <p className="text-2xl font-bold text-indigo-600">{words}</p>
          <p className="text-xs text-gray-500">Words</p>
        </div>
        <div className="rounded-lg bg-gray-50 p-3">
          <p className="text-2xl font-bold text-indigo-600">{readTime}</p>
          <p className="text-xs text-gray-500">Read time</p>
        </div>
      </div>
    </div>
  );
};

export default InsightsFields;

import React from 'react';
import {
  LAB_CATEGORIES,
  LAB_TYPES,
  type LabCategory,
  type LabItem,
  type LabItemType,
} from '../../data/labItems';
import {
  estimateReadTime,
  isSafeExternalUrl,
  slugify,
  wordCount,
} from '../../lib/content';
import type { LabDraft } from './adminTypes';

type LabFieldsProps = {
  draft: LabDraft;
  onChange: (draft: LabDraft) => void;
  existing: LabItem[];
  editingSlug: string | null;
  onSelectExisting: (item: LabItem) => void;
  onNew: () => void;
};

const inputClass =
  'w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm outline-none transition-shadow focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500';

const labelClass = 'mb-1.5 block text-sm font-medium text-gray-700';

const LabFields: React.FC<LabFieldsProps> = ({
  draft,
  onChange,
  existing,
  editingSlug,
  onSelectExisting,
  onNew,
}) => {
  const update = <K extends keyof LabDraft>(key: K, value: LabDraft[K]) =>
    onChange({ ...draft, [key]: value });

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
  const externalUrlInvalid =
    Boolean(draft.externalUrl) && !isSafeExternalUrl(draft.externalUrl);
  const downloadUrlInvalid =
    Boolean(draft.downloadUrl) && !isSafeExternalUrl(draft.downloadUrl);

  const handleExisting = (value: string) => {
    if (!value) {
      onNew();
      return;
    }
    const item = existing.find((entry) => entry.slug === value);
    if (item) onSelectExisting(item);
  };

  return (
    <div className="space-y-5 rounded-xl border border-gray-200 bg-white p-6">
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-sm font-bold uppercase tracking-wider text-gray-900">
          Lab item details
        </h2>
        {editingSlug && (
          <span className="rounded-full border border-amber-200 bg-amber-50 px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wide text-amber-700">
            Editing
          </span>
        )}
      </div>

      <div>
        <label className={labelClass} htmlFor="lab-existing">
          Load existing
        </label>
        <select
          id="lab-existing"
          value={editingSlug || ''}
          onChange={(event) => handleExisting(event.target.value)}
          className={inputClass}
        >
          <option value="">+ New Lab item</option>
          {existing.map((item) => (
            <option key={item.slug} value={item.slug}>
              {item.title}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className={labelClass} htmlFor="lab-title">
          Title
        </label>
        <input
          id="lab-title"
          type="text"
          value={draft.title}
          onChange={(event) => handleTitle(event.target.value)}
          placeholder="The Life Architecture Canvas"
          className={inputClass}
        />
      </div>

      <div>
        <label className={labelClass} htmlFor="lab-slug">
          Slug
        </label>
        <div className="flex items-center rounded-lg border border-gray-300 focus-within:border-emerald-500 focus-within:ring-2 focus-within:ring-emerald-500">
          <span className="pl-3 font-mono text-xs text-gray-400">/lab/</span>
          <input
            id="lab-slug"
            type="text"
            value={draft.slug}
            onChange={(event) =>
              update('slug', slugify(event.target.value))
            }
            placeholder="my-resource"
            className="w-full rounded-lg border-0 bg-transparent px-1 py-2.5 font-mono text-sm outline-none"
          />
        </div>
        {!draft.slug && (
          <p className="mt-1 text-xs text-amber-600">
            Add a Latin slug; non-Latin titles do not auto-generate one.
          </p>
        )}
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className={labelClass} htmlFor="lab-category">
            Category
          </label>
          <select
            id="lab-category"
            value={draft.category}
            onChange={(event) =>
              update('category', event.target.value as LabCategory)
            }
            className={inputClass}
          >
            {LAB_CATEGORIES.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className={labelClass} htmlFor="lab-type">
            Type
          </label>
          <select
            id="lab-type"
            value={draft.type}
            onChange={(event) =>
              update('type', event.target.value as LabItemType)
            }
            className={inputClass}
          >
            {LAB_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label className={labelClass} htmlFor="lab-description">
          Description
        </label>
        <textarea
          id="lab-description"
          value={draft.description}
          onChange={(event) => update('description', event.target.value)}
          placeholder="What will someone get from this resource?"
          rows={3}
          className={`${inputClass} resize-none`}
        />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className={labelClass} htmlFor="lab-date">
            Date
          </label>
          <input
            id="lab-date"
            type="date"
            value={draft.date}
            onChange={(event) => update('date', event.target.value)}
            className={inputClass}
          />
        </div>
        <div>
          <label className={labelClass} htmlFor="lab-readtime">
            Read time
          </label>
          <input
            id="lab-readtime"
            type="text"
            value={readTime}
            readOnly
            className={`${inputClass} bg-gray-50 text-gray-500`}
          />
        </div>
      </div>

      <div>
        <label className={labelClass} htmlFor="lab-tags">
          Tags
        </label>
        <input
          id="lab-tags"
          type="text"
          value={draft.tags}
          onChange={(event) => update('tags', event.target.value)}
          placeholder="Life Design, Career, Strategy"
          className={inputClass}
        />
      </div>

      <div>
        <label className={labelClass} htmlFor="lab-external">
          External reference <span className="font-normal text-gray-400">(optional)</span>
        </label>
        <input
          id="lab-external"
          type="url"
          value={draft.externalUrl}
          onChange={(event) => update('externalUrl', event.target.value)}
          placeholder="https://..."
          className={inputClass}
        />
        {externalUrlInvalid && (
          <p className="mt-1 text-xs text-rose-600">
            Use a valid http(s) URL.
          </p>
        )}
      </div>

      <div>
        <label className={labelClass} htmlFor="lab-download">
          Download URL <span className="font-normal text-gray-400">(optional)</span>
        </label>
        <input
          id="lab-download"
          type="url"
          value={draft.downloadUrl}
          onChange={(event) => update('downloadUrl', event.target.value)}
          placeholder="https://.../resource.pdf"
          className={inputClass}
        />
        {downloadUrlInvalid && (
          <p className="mt-1 text-xs text-rose-600">
            Use a valid http(s) URL.
          </p>
        )}
      </div>

      <div className="grid grid-cols-2 gap-3 border-t border-gray-100 pt-4 text-center">
        <div className="rounded-lg bg-gray-50 p-3">
          <p className="text-2xl font-bold text-emerald-600">{words}</p>
          <p className="text-xs text-gray-500">Words</p>
        </div>
        <div className="rounded-lg bg-gray-50 p-3">
          <p className="text-2xl font-bold text-emerald-600">{readTime}</p>
          <p className="text-xs text-gray-500">Read time</p>
        </div>
      </div>
    </div>
  );
};

export default LabFields;

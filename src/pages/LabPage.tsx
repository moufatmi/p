import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Clock,
  FlaskConical,
  Search,
  Sparkles,
} from 'lucide-react';
import Seo from '../components/Seo';
import {
  LAB_CATEGORIES,
  LAB_CATEGORY_LABELS,
  LAB_CATEGORY_SHORT_LABELS,
  LAB_TYPE_LABELS,
  countLabItemsByCategory,
  labItems,
} from '../data/labItems';
import { copy } from '../i18n/copy';
import { formatMonthYear } from '../lib/content';

const LabPage: React.FC = () => {
  const t = copy.en;
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [query, setQuery] = useState('');
  const counts = countLabItemsByCategory();

  const items = labItems;

  const filteredItems = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    return items.filter((item) => {
      const matchesCategory =
        activeCategory === 'all' || item.category === activeCategory;
      const searchable = [
        item.title,
        item.description,
        LAB_CATEGORY_LABELS[item.category],
        LAB_TYPE_LABELS[item.type],
        ...item.tags,
      ]
        .join(' ')
        .toLowerCase();
      const matchesQuery = !normalizedQuery || searchable.includes(normalizedQuery);

      return matchesCategory && matchesQuery;
    });
  }, [activeCategory, items, query]);

  return (
    <div className="min-h-screen bg-gray-50 pb-20 pt-28">
      <Seo
        title={t.labPage.seoTitle}
        description={t.labPage.seoDescription}
        path="/#/lab"
      />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12 max-w-3xl"
        >
          <div className="mb-4 flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-emerald-600">
            <FlaskConical className="h-4 w-4" />
            {t.labPage.eyebrow}
          </div>
          <h1 className="mb-5 text-4xl font-extrabold leading-tight text-gray-900 md:text-6xl">
            {t.labPage.title}
          </h1>
          <p className="text-lg leading-relaxed text-gray-600">
            {t.labPage.description}
          </p>
        </motion.div>

        <div className="mb-10 grid grid-cols-1 gap-3 sm:grid-cols-3">
          {LAB_CATEGORIES.map((category, index) => (
            <motion.button
              key={category}
              type="button"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              onClick={() =>
                setActiveCategory((current) =>
                  current === category ? 'all' : category
                )
              }
              className={`rounded-xl border bg-white p-4 text-start transition-all hover:-translate-y-0.5 hover:shadow-md ${
                activeCategory === category
                  ? 'border-emerald-300 ring-1 ring-emerald-100'
                  : 'border-gray-200'
              }`}
              aria-pressed={activeCategory === category}
            >
              <span className="mb-1 block font-mono text-[10px] uppercase tracking-[0.16em] text-emerald-600">
                {t.labPage.resourcesCount(counts[category])}
              </span>
              <span className="text-sm font-bold text-gray-900">
                {LAB_CATEGORY_LABELS[category]}
              </span>
            </motion.button>
          ))}
        </div>

        <div className="mb-8 flex flex-col gap-4 border-b border-gray-200 pb-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setActiveCategory('all')}
              className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                activeCategory === 'all'
                  ? 'bg-gray-900 text-white'
                  : 'border border-gray-200 bg-white text-gray-600 hover:text-gray-900'
              }`}
            >
              {t.labPage.allResources}
            </button>
            {LAB_CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                  activeCategory === category
                    ? 'bg-gray-900 text-white'
                    : 'border border-gray-200 bg-white text-gray-600 hover:text-gray-900'
                }`}
              >
                {LAB_CATEGORY_SHORT_LABELS[category]}
              </button>
            ))}
          </div>

          <label className="relative block w-full sm:w-64">
            <Search className="pointer-events-none absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={t.labPage.searchPlaceholder}
              aria-label={t.labPage.searchLabel}
              className="w-full rounded-xl border border-gray-200 bg-white py-2.5 pe-3 ps-9 text-sm text-gray-700 outline-none transition-shadow placeholder:text-gray-400 focus:border-emerald-300 focus:ring-2 focus:ring-emerald-100"
            />
          </label>
        </div>

        <p className="mb-5 font-mono text-[11px] uppercase tracking-[0.16em] text-gray-400">
          {t.labPage.filteredCount(filteredItems.length, items.length)}
        </p>

        {filteredItems.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {filteredItems.map((item, index) => (
              <motion.article
                key={item.slug}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.04 }}
              >
                <Link
                  to={`/lab/${item.slug}`}
                  className="group flex h-full flex-col rounded-2xl border border-gray-200 bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-emerald-300 hover:shadow-xl"
                >
                  <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap gap-2">
                      <span className="rounded-full border border-indigo-100 bg-indigo-50 px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wide text-indigo-700">
                        {LAB_TYPE_LABELS[item.type]}
                      </span>
                      <span className="rounded-full border border-gray-200 bg-gray-50 px-2.5 py-1 font-mono text-[10px] text-gray-500">
                        {LAB_CATEGORY_LABELS[item.category]}
                      </span>
                    </div>
                    <span className="text-xs text-gray-400">
                      {formatMonthYear(item.date)}
                    </span>
                  </div>

                  <h2 className="mb-3 text-xl font-bold leading-snug text-gray-900 transition-colors group-hover:text-emerald-700">
                    {item.title}
                  </h2>
                  <p className="mb-5 flex-1 text-sm leading-relaxed text-gray-600">
                    {item.description}
                  </p>

                  <div className="mb-5 flex flex-wrap gap-1.5">
                    {item.tags.slice(0, 4).map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md bg-gray-50 px-2 py-1 font-mono text-[10px] text-gray-500"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="mt-auto flex items-center justify-between border-t border-gray-100 pt-4">
                    <span className="flex items-center gap-1 text-xs text-gray-400">
                      <Clock className="h-3 w-3" />
                      {item.readTime}
                    </span>
                    <span className="flex items-center gap-1 text-xs font-semibold text-emerald-700 transition-all group-hover:gap-2">
                      {t.labPage.openResource}
                      <ArrowRight className="h-3 w-3" />
                    </span>
                  </div>
                </Link>
              </motion.article>
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-gray-300 bg-white py-20 text-center">
            <Sparkles className="mx-auto mb-3 h-6 w-6 text-gray-300" />
            <p className="font-medium text-gray-500">{t.labPage.noResults}</p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setActiveCategory('all');
              }}
              className="mt-4 text-sm font-semibold text-emerald-700 hover:text-emerald-900"
            >
              {t.labPage.clearFilters}
            </button>
          </div>
        )}

        <div className="mt-16 rounded-2xl border border-gray-200 bg-white p-8 text-center">
          <h2 className="text-xl font-bold text-gray-900">
            {t.labPage.requestTitle}
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-gray-600">
            {t.labPage.requestText}
          </p>
          <a
            href={`mailto:contact@moussab.com?subject=${encodeURIComponent(
              t.labPage.requestCta
            )}`}
            className="mt-5 inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-emerald-700"
          >
            {t.labPage.requestCta}
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </div>
  );
};

export default LabPage;

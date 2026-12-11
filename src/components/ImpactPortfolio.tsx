import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, ExternalLink, Sparkles } from 'lucide-react';
import {
  ECOSYSTEM_ITEMS,
  ECOSYSTEM_PILLARS,
  type EcosystemBadgeTone,
  type EcosystemItem,
  type EcosystemPillar,
  type EcosystemPillarId,
} from '../data/ecosystem';
import { copy } from '../i18n/copy';

type FilterId = EcosystemPillarId | 'all';

const badgeToneClasses: Record<EcosystemBadgeTone, string> = {
  emerald: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  indigo: 'bg-indigo-50 text-indigo-700 border-indigo-200',
  amber: 'bg-amber-50 text-amber-800 border-amber-200',
  rose: 'bg-rose-50 text-rose-700 border-rose-200',
  gray: 'bg-gray-100 text-gray-600 border-gray-200',
};

const pillarStyles: Record<
  EcosystemPillarId,
  {
    icon: string;
    text: string;
    bar: string;
    hover: string;
    number: string;
    glow: string;
  }
> = {
  systems: {
    icon: 'bg-indigo-50 text-indigo-600 border-indigo-100',
    text: 'text-indigo-600',
    bar: 'from-indigo-500 to-blue-500',
    hover: 'hover:border-indigo-300',
    number: 'text-indigo-200',
    glow: 'bg-indigo-100',
  },
  advisory: {
    icon: 'bg-emerald-50 text-emerald-600 border-emerald-100',
    text: 'text-emerald-600',
    bar: 'from-emerald-500 to-teal-500',
    hover: 'hover:border-emerald-300',
    number: 'text-emerald-200',
    glow: 'bg-emerald-100',
  },
  ventures: {
    icon: 'bg-amber-50 text-amber-700 border-amber-100',
    text: 'text-amber-700',
    bar: 'from-amber-500 to-orange-500',
    hover: 'hover:border-amber-300',
    number: 'text-amber-200',
    glow: 'bg-amber-100',
  },
};

type EcosystemCardProps = {
  item: EcosystemItem;
  pillar: EcosystemPillar;
  featured: boolean;
  t: (typeof copy)['en'];
};

const EcosystemCard: React.FC<EcosystemCardProps> = ({
  item,
  pillar,
  featured,
  t,
}) => {
  const styles = pillarStyles[item.pillar];

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.98 }}
      transition={{ duration: 0.3 }}
      className={`group relative flex h-full flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white p-7 shadow-sm transition-all duration-300 hover:shadow-xl ${styles.hover} ${
        featured ? 'lg:col-span-2' : ''
      }`}
    >
      <div
        className={`pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full ${styles.glow} opacity-50 blur-3xl transition-opacity duration-300 group-hover:opacity-90`}
      />

      <div className="relative z-10 mb-5 flex items-start justify-between gap-4">
        <div className="flex items-start gap-4">
          <div className={`shrink-0 rounded-xl border p-3 shadow-sm ${styles.icon}`}>
            <item.icon className="h-6 w-6" />
          </div>
          <div>
            <span
              className={`mb-1 block font-mono text-[10px] font-semibold uppercase tracking-[0.18em] ${styles.text}`}
            >
              {pillar.shortLabel} · {item.category}
            </span>
            <h4 className="text-xl font-bold leading-tight text-gray-900 sm:text-2xl">
              {item.title}
            </h4>
            <p className="mt-1 text-xs text-gray-500">{item.subtitle}</p>
            {item.meta && (
              <p className="mt-1 font-mono text-[10px] uppercase tracking-wide text-gray-400">
                {item.meta}
              </p>
            )}
          </div>
        </div>

        {item.badge && (
          <span
            className={`shrink-0 rounded-full border px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide ${badgeToneClasses[item.badge.tone]}`}
          >
            {item.badge.label}
          </span>
        )}
      </div>

      <div className="relative z-10 grid flex-1 gap-4 sm:grid-cols-2">
        <div>
          <span className="mb-1 block font-mono text-[10px] uppercase tracking-[0.16em] text-gray-400">
            {t.impact.bottleneck}
          </span>
          <p className="text-sm leading-relaxed text-gray-600">{item.problem}</p>
        </div>
        <div>
          <span className="mb-1 block font-mono text-[10px] uppercase tracking-[0.16em] text-gray-400">
            {t.impact.system}
          </span>
          <p className="text-sm leading-relaxed text-gray-600">{item.solution}</p>
        </div>
      </div>

      <div className="relative z-10 mt-5 rounded-xl border border-emerald-100 bg-emerald-50/70 p-4">
        <span className="mb-1 block font-mono text-[10px] uppercase tracking-[0.16em] text-emerald-600">
          {t.impact.result}
        </span>
        <p className="text-sm font-medium leading-relaxed text-emerald-900">
          {item.impact}
        </p>
      </div>

      {item.award && (
        <div className="relative z-10 mt-4 inline-flex items-start gap-2 rounded-lg border border-amber-200 bg-amber-50 px-3 py-2">
          <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-600" />
          <p className="text-xs font-semibold text-amber-900">{item.award}</p>
        </div>
      )}

      <div className="relative z-10 mt-6 flex flex-1 flex-col justify-end gap-4 border-t border-gray-100 pt-5">
        <div className="flex flex-wrap gap-1.5">
          {item.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-gray-200 bg-gray-50 px-2.5 py-1 font-mono text-[10px] text-gray-600"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {item.liveUrl ? (
            <a
              href={item.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-xs font-semibold text-white shadow-md shadow-indigo-100 transition-all hover:-translate-y-0.5 hover:bg-indigo-700"
            >
              {item.liveUrlText || t.impact.openLive(item.title)}
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          ) : (
            <a
              href={`mailto:contact@moussab.com?subject=${encodeURIComponent(
                t.impact.discussSubject(item.title)
              )}`}
              className="inline-flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-xs font-semibold text-gray-700 transition-all hover:-translate-y-0.5 hover:border-indigo-300 hover:text-indigo-700"
            >
              {t.impact.discuss}
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
};

const ImpactPortfolio: React.FC = () => {
  const t = copy.en;
  const [activeFilter, setActiveFilter] = useState<FilterId>('all');

  const filteredItems = useMemo(
    () =>
      activeFilter === 'all'
        ? ECOSYSTEM_ITEMS
        : ECOSYSTEM_ITEMS.filter((item) => item.pillar === activeFilter),
    [activeFilter]
  );

  return (
    <section
      id="impact"
      className="scroll-mt-24 border-t border-gray-200 bg-gray-50 py-24 text-gray-900"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-auto mb-14 max-w-3xl text-center"
        >
          <h2 className="mb-4 font-mono text-sm uppercase tracking-widest text-emerald-600">
            {t.impact.eyebrow}
          </h2>
          <h3 className="mb-6 text-3xl font-bold md:text-5xl">
            {t.impact.title}
          </h3>
          <p className="text-lg leading-relaxed text-gray-600 sm:text-xl">
            {t.impact.description}
          </p>
        </motion.div>

        <div className="mb-10 grid gap-4 md:grid-cols-3">
          {ECOSYSTEM_PILLARS.map((pillar, index) => {
            const styles = pillarStyles[pillar.id];
            const isActive = activeFilter === pillar.id;
            const count = ECOSYSTEM_ITEMS.filter(
              (item) => item.pillar === pillar.id
            ).length;

            return (
              <motion.button
                key={pillar.id}
                type="button"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
                onClick={() =>
                  setActiveFilter((current) =>
                    current === pillar.id ? 'all' : pillar.id
                  )
                }
                className={`group relative overflow-hidden rounded-2xl border bg-white p-6 text-start transition-all duration-300 hover:-translate-y-1 hover:shadow-lg ${
                  isActive
                    ? 'border-indigo-300 shadow-md ring-1 ring-indigo-100'
                    : 'border-gray-200'
                }`}
                aria-pressed={isActive}
              >
                <span
                  className={`pointer-events-none absolute -right-2 -top-6 text-7xl font-black ${styles.number} opacity-70`}
                >
                  {pillar.number}
                </span>
                <div className="relative z-10 flex items-start justify-between gap-4">
                  <div className={`rounded-xl border p-3 ${styles.icon}`}>
                    <pillar.icon className="h-5 w-5" />
                  </div>
                  <span className="rounded-full border border-gray-200 bg-gray-50 px-2 py-1 font-mono text-[10px] text-gray-500">
                    {t.impact.initiativesCount(count)}
                  </span>
                </div>
                <h4 className="relative z-10 mt-5 text-lg font-bold text-gray-900">
                  {pillar.label}
                </h4>
                <p className="relative z-10 mt-2 text-sm leading-relaxed text-gray-600">
                  {pillar.description}
                </p>
                <div className="relative z-10 mt-5 h-1 w-full overflow-hidden rounded-full bg-gray-100">
                  <div
                    className={`h-full rounded-full bg-gradient-to-r ${styles.bar} transition-all duration-500 ${
                      isActive ? 'w-full' : 'w-1/3 group-hover:w-2/3'
                    }`}
                  />
                </div>
              </motion.button>
            );
          })}
        </div>

        <div className="mb-8 flex flex-col gap-4 border-b border-gray-200 pb-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setActiveFilter('all')}
              className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                activeFilter === 'all'
                  ? 'bg-gray-900 text-white'
                  : 'border border-gray-200 bg-white text-gray-600 hover:border-gray-300 hover:text-gray-900'
              }`}
            >
              {t.impact.allInitiatives}
            </button>
            {ECOSYSTEM_PILLARS.map((pillar) => (
              <button
                key={pillar.id}
                type="button"
                onClick={() => setActiveFilter(pillar.id)}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                  activeFilter === pillar.id
                    ? 'bg-gray-900 text-white'
                    : 'border border-gray-200 bg-white text-gray-600 hover:border-gray-300 hover:text-gray-900'
                }`}
              >
                {pillar.shortLabel}
              </button>
            ))}
          </div>
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-gray-400">
            {t.impact.filteredCount(filteredItems.length, ECOSYSTEM_ITEMS.length)}
          </p>
        </div>

        <motion.div layout className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <AnimatePresence initial={false}>
            {filteredItems.map((item) => {
              const pillar = ECOSYSTEM_PILLARS.find(
                (entry) => entry.id === item.pillar
              )!;
              return (
                <EcosystemCard
                  key={item.id}
                  item={item}
                  pillar={pillar}
                  featured={Boolean(item.liveUrl) || item.id === 'financial-structuring'}
                  t={t}
                />
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

export default ImpactPortfolio;

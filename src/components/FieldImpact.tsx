import React from 'react';
import { motion } from 'framer-motion';
import { Camera, ImageIcon } from 'lucide-react';
import { FIELD_IMPACT } from '../data/fieldImpact';
import { copy } from '../i18n/copy';

const toneStyles: Record<
  (typeof FIELD_IMPACT)[number]['tone'],
  { card: string; ring: string; icon: string }
> = {
  blue: {
    card: 'from-blue-950 via-blue-900 to-indigo-950',
    ring: 'border-blue-700/40',
    icon: 'text-blue-300',
  },
  emerald: {
    card: 'from-emerald-950 via-emerald-900 to-teal-950',
    ring: 'border-emerald-700/40',
    icon: 'text-emerald-300',
  },
  amber: {
    card: 'from-amber-950 via-amber-900 to-orange-950',
    ring: 'border-amber-700/40',
    icon: 'text-amber-300',
  },
  rose: {
    card: 'from-rose-950 via-rose-900 to-pink-950',
    ring: 'border-rose-700/40',
    icon: 'text-rose-300',
  },
  indigo: {
    card: 'from-indigo-950 via-indigo-900 to-violet-950',
    ring: 'border-indigo-700/40',
    icon: 'text-indigo-300',
  },
  purple: {
    card: 'from-purple-950 via-purple-900 to-fuchsia-950',
    ring: 'border-purple-700/40',
    icon: 'text-purple-300',
  },
};

const FieldImpact: React.FC = () => {
  const t = copy.en;

  return (
    <section
      id="field-impact"
      className="scroll-mt-24 border-t border-gray-100 bg-gray-50 py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between"
        >
          <div className="max-w-2xl">
            <div className="mb-3 flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-emerald-600">
              <Camera className="h-4 w-4" />
              {t.field.eyebrow}
            </div>
            <h3 className="mb-3 text-3xl font-bold text-gray-900 md:text-4xl">
              {t.field.title}
            </h3>
            <p className="text-gray-600">{t.field.description}</p>
          </div>
          <p className="max-w-xs text-sm leading-relaxed text-gray-400">
            {t.field.sideNote}
          </p>
        </motion.div>

        <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-6">
          {FIELD_IMPACT.map((item, index) => {
            const tone = toneStyles[item.tone];
            const title = item.title;
            const context = item.context;
            const location = item.location;

            return (
              <motion.figure
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className={`group relative aspect-[4/5] overflow-hidden rounded-2xl border bg-gradient-to-br shadow-sm ${tone.card} ${tone.ring}`}
              >
                {item.image ? (
                  <img
                    src={item.image}
                    alt={title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                ) : (
                  <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-4 text-center">
                    <div
                      className={`rounded-full border border-white/10 bg-white/5 p-3 ${tone.icon}`}
                    >
                      <ImageIcon className="h-5 w-5" />
                    </div>
                    <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-white/40">
                      {t.field.frameLabel}
                    </span>
                  </div>
                )}

                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
                <figcaption className="absolute inset-x-0 bottom-0 p-4">
                  <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-white/50">
                    {item.year} · {location}
                  </p>
                  <h4 className="mt-1 text-sm font-bold leading-tight text-white">
                    {title}
                  </h4>
                  <p className="mt-1 text-[11px] leading-snug text-white/60">
                    {context}
                  </p>
                </figcaption>
              </motion.figure>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FieldImpact;

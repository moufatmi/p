import React from 'react';
import { motion } from 'framer-motion';
import { copy } from '../i18n/copy';

const languageMeta = [
  { flag: '🇲🇦', progress: 100, color: 'bg-emerald-500' },
  { flag: '🇫🇷', progress: 95, color: 'bg-blue-500' },
  { flag: '🇬🇧', progress: 85, color: 'bg-indigo-500' },
  { flag: '🇪🇸', progress: 45, color: 'bg-amber-500' },
];

const Languages: React.FC = () => {
  const t = copy.en;

  return (
    <section className="border-t border-gray-100 bg-white py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12 text-center"
        >
          <h2 className="mb-4 font-mono text-sm uppercase tracking-widest text-indigo-600">
            {t.languages.eyebrow}
          </h2>
          <h3 className="text-3xl font-bold text-gray-900">{t.languages.title}</h3>
        </motion.div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          {languageMeta.map((meta, index) => {
            const item = t.languages.items[index];
            return (
              <motion.div
                key={item.name}
                initial={{
                  opacity: 0,
                  x: index % 2 === 0 ? -20 : 20,
                }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="rounded-xl border border-gray-100 bg-gray-50 p-5 transition-shadow hover:shadow-md"
              >
                <div className="mb-3 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">{meta.flag}</span>
                    <span className="font-bold text-gray-900">{item.name}</span>
                  </div>
                  <span className="rounded-md border border-gray-200 bg-white px-2 py-1 text-xs font-mono text-gray-500">
                    {item.level}
                  </span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-gray-200">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${meta.progress}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: index * 0.15, ease: 'easeOut' }}
                    className={`h-full rounded-full ${meta.color}`}
                  />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Languages;

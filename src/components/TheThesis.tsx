import React from 'react';
import { motion } from 'framer-motion';
import { Code2, Scale, ShieldCheck } from 'lucide-react';
import { copy } from '../i18n/copy';

const principleIcons = [Scale, Code2, ShieldCheck];

const TheThesis: React.FC = () => {
  const t = copy.en;

  return (
    <section
      id="thesis"
      className="scroll-mt-24 border-t border-gray-100 bg-white py-24 text-gray-900"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="mb-4 font-mono text-sm uppercase tracking-widest text-indigo-600">
              {t.thesis.eyebrow}
            </h2>
            <h3 className="mb-6 text-3xl font-bold leading-tight md:text-4xl">
              {t.thesis.heading} <br />
              <span className="text-gray-500">{t.thesis.headingAccent}</span>
            </h3>

            <div className="mb-8 flex flex-wrap gap-2">
              <span className="inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-indigo-50 px-3 py-1.5 text-xs font-semibold text-indigo-700">
                <Scale className="h-3.5 w-3.5" />
                {t.thesis.badges.law}
              </span>
              <span className="inline-flex items-center gap-2 rounded-full border border-emerald-100 bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-700">
                <Code2 className="h-3.5 w-3.5" />
                {t.thesis.badges.ai}
              </span>
              <span className="inline-flex items-center gap-2 rounded-full border border-gray-200 bg-gray-50 px-3 py-1.5 text-xs font-semibold text-gray-700">
                <ShieldCheck className="h-3.5 w-3.5" />
                {t.thesis.badges.ethics}
              </span>
            </div>

            <div className="space-y-6 text-lg leading-relaxed text-gray-600">
              <p>{t.thesis.paragraphOne}</p>
              <p>
                {t.thesis.paragraphTwoBefore}{' '}
                <strong className="text-gray-900">
                  {t.thesis.paragraphTwoBold}
                </strong>
              </p>
              <p>{t.thesis.paragraphThree}</p>
            </div>
          </motion.div>

          <div className="space-y-5">
            {t.thesis.principles.map((item, index) => {
              const Icon = principleIcons[index];
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-start gap-5 rounded-2xl border border-gray-100 bg-gray-50 p-6 transition-all hover:border-indigo-300 hover:bg-white hover:shadow-md"
                >
                  <div className="shrink-0 rounded-full border border-gray-200 bg-white p-3 text-indigo-600 shadow-sm">
                    <Icon className="h-6 w-6" />
                  </div>
                  <div>
                    <h4 className="mb-2 text-xl font-bold text-gray-900">
                      {item.title}
                    </h4>
                    <p className="leading-relaxed text-gray-600">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TheThesis;

import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Clock, FlaskConical } from 'lucide-react';
import {
  LAB_CATEGORY_LABELS,
  LAB_TYPE_LABELS,
  getLatestLabItems,
} from '../data/labItems';
import { copy } from '../i18n/copy';

const LabPreview: React.FC = () => {
  const t = copy.en;
  const latestItems = getLatestLabItems(3);

  return (
    <section id="lab" className="scroll-mt-24 border-t border-gray-100 bg-gray-50 py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between"
        >
          <div className="max-w-2xl">
            <div className="mb-3 flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-emerald-600">
              <FlaskConical className="h-4 w-4" />
              {t.labPreview.eyebrow}
            </div>
            <h3 className="mb-3 text-3xl font-bold text-gray-900 md:text-4xl">
              {t.labPreview.title}
            </h3>
            <p className="text-gray-600">{t.labPreview.description}</p>
          </div>
          <Link
            to="/lab"
            className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-indigo-600 transition-colors hover:text-indigo-800"
          >
            {t.labPreview.cta}
            <ArrowRight className="h-4 w-4" />
          </Link>
        </motion.div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {latestItems.map((item, index) => (
            <motion.div
              key={item.slug}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08 }}
            >
              <Link
                to={`/lab/${item.slug}`}
                className="group flex h-full flex-col rounded-2xl border border-gray-200 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-emerald-200 hover:shadow-lg"
              >
                <div className="mb-4 flex flex-wrap items-center gap-2">
                  <span className="rounded-full border border-emerald-100 bg-emerald-50 px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wide text-emerald-700">
                    {LAB_TYPE_LABELS[item.type]}
                  </span>
                  <span className="text-[11px] text-gray-400">
                    {LAB_CATEGORY_LABELS[item.category]}
                  </span>
                </div>

                <h4 className="mb-3 text-lg font-bold leading-snug text-gray-900 transition-colors group-hover:text-emerald-700">
                  {item.title}
                </h4>
                <p className="mb-5 line-clamp-3 flex-1 text-sm leading-relaxed text-gray-600">
                  {item.description}
                </p>

                <div className="flex items-center justify-between border-t border-gray-100 pt-4">
                  <span className="flex items-center gap-1 text-xs text-gray-400">
                    <Clock className="h-3 w-3" />
                    {item.readTime}
                  </span>
                  <span className="flex items-center gap-1 text-xs font-medium text-emerald-700 transition-all group-hover:gap-2">
                    {t.labPreview.openResource}
                    <ArrowRight className="h-3 w-3" />
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default LabPreview;

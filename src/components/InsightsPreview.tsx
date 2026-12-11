import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { getLatestInsights } from '../data/insights';
import { ArrowRight, Clock } from 'lucide-react';
import { copy } from '../i18n/copy';

const InsightsPreview: React.FC = () => {
  const t = copy.en;
  const latestPosts = getLatestInsights(3);

  return (
    <section className="border-t border-gray-100 bg-white py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12 flex flex-col md:flex-row md:items-end md:justify-between"
        >
          <div>
            <h2 className="mb-4 font-mono text-sm uppercase tracking-widest text-indigo-600">
              {t.insightsPreview.eyebrow}
            </h2>
            <h3 className="text-3xl font-bold text-gray-900 md:text-4xl">
              {t.insightsPreview.title}
            </h3>
          </div>
          <Link
            to="/insights"
            className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-indigo-600 transition-colors hover:text-indigo-800 md:mt-0"
          >
            {t.insightsPreview.viewAll}
            <ArrowRight className="h-4 w-4" />
          </Link>
        </motion.div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {latestPosts.map((post, index) => (
            <motion.div
              key={post.slug}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Link
                to={`/insights/${post.slug}`}
                className="group block h-full rounded-2xl border border-gray-100 bg-gray-50 p-6 transition-all duration-300 hover:border-indigo-200 hover:shadow-lg"
              >
                {/* Tags */}
                <div className="mb-4 flex flex-wrap gap-1.5">
                  {post.tags.slice(0, 2).map((tag) => (
                    <span
                      key={tag}
                      className="rounded border border-gray-200 bg-white px-2 py-0.5 font-mono text-xs text-indigo-600"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Title */}
                <h4 className="mb-3 text-lg font-bold leading-snug text-gray-900 transition-colors group-hover:text-indigo-600">
                  {post.title}
                </h4>

                {/* Description */}
                <p className="mb-4 line-clamp-3 text-sm leading-relaxed text-gray-600">
                  {post.description}
                </p>

                {/* Meta */}
                <div className="mt-auto flex items-center justify-between border-t border-gray-200 pt-4">
                  <span className="flex items-center gap-1 text-xs text-gray-400">
                    <Clock className="h-3 w-3" />
                    {post.readTime}
                  </span>
                  <span className="flex items-center gap-1 text-xs font-medium text-indigo-600 transition-all group-hover:gap-2">
                    {t.insightsPreview.read}{' '}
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

export default InsightsPreview;

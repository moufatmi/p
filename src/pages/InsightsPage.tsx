import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { insights } from '../data/insights';
import { ArrowRight, Clock, Calendar, FlaskConical } from 'lucide-react';
import Seo from '../components/Seo';
import { copy } from '../i18n/copy';
import { formatDate } from '../lib/content';

const InsightsPage: React.FC = () => {
  const t = copy.en;
  const posts = insights;

  return (
    <div className="min-h-screen bg-gray-50 pb-16 pt-24">
      <Seo
        title={t.insightsPage.seoTitle}
        description={t.insightsPage.seoDescription}
        path="/#/insights"
      />
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          {/* Header */}
          <div className="mb-16 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h1 className="mb-4 text-4xl font-extrabold text-gray-900 md:text-5xl">
                {t.insightsPage.title}
              </h1>
              <p className="max-w-2xl text-lg leading-relaxed text-gray-600">
                {t.insightsPage.description}
              </p>
            </div>
            <Link
              to="/lab"
              className="inline-flex shrink-0 items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-sm font-semibold text-emerald-800 transition-colors hover:border-emerald-300 hover:bg-emerald-100"
            >
              <FlaskConical className="h-4 w-4" />
              {t.insightsPage.freeVault}
            </Link>
          </div>

          {/* Articles List */}
          <div className="space-y-8">
            {posts.map((post, index) => (
              <motion.article
                key={post.slug}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Link
                  to={`/insights/${post.slug}`}
                  className="group block rounded-2xl border border-gray-200 bg-white p-8 transition-all duration-300 hover:border-indigo-200 hover:shadow-xl"
                >
                  {/* Tags */}
                  <div className="mb-4 flex flex-wrap gap-2">
                    {post.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md bg-indigo-50 px-2 py-1 font-mono text-xs text-indigo-600"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Title */}
                  <h2 className="mb-3 text-xl font-bold text-gray-900 transition-colors group-hover:text-indigo-600 md:text-2xl">
                    {post.title}
                  </h2>

                  {/* Description */}
                  <p className="mb-6 leading-relaxed text-gray-600">
                    {post.description}
                  </p>

                  {/* Meta */}
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex flex-wrap items-center gap-4 text-sm text-gray-400">
                      <span className="flex items-center gap-1">
                        <Calendar className="h-4 w-4" />
                        {formatDate(post.date)}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="h-4 w-4" />
                        {post.readTime}
                      </span>
                    </div>
                    <span className="flex items-center gap-1 text-sm font-medium text-indigo-600 transition-all group-hover:gap-2">
                      {t.insightsPage.read}
                      <ArrowRight className="h-4 w-4" />
                    </span>
                  </div>
                </Link>
              </motion.article>
            ))}
          </div>

          {/* Back to Home */}
          <div className="mt-12 text-center">
            <Link
              to="/"
              className="text-sm font-medium text-gray-500 transition-colors hover:text-indigo-600"
            >
              {t.common.backHome}
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default InsightsPage;

import React from 'react';
import { motion } from 'framer-motion';
import { Link, useParams, Navigate } from 'react-router-dom';
import { getInsightBySlug } from '../data/insights';
import { ArrowLeft, Clock, Calendar, Share2 } from 'lucide-react';
import MarkdownContent from '../components/MarkdownContent';
import Seo from '../components/Seo';
import { copy } from '../i18n/copy';
import { formatDate } from '../lib/content';

const InsightArticle: React.FC = () => {
  const t = copy.en;
  const { slug } = useParams<{ slug: string }>();
  const post = slug ? getInsightBySlug(slug) : undefined;

  if (!post) {
    return <Navigate to="/insights" replace />;
  }

  const handleShare = async () => {
    const url = window.location.href;
    if (navigator.share) {
      await navigator.share({ title: post.title, text: post.description, url });
    } else {
      await navigator.clipboard.writeText(url);
      alert(t.common.shareCopied);
    }
  };

  return (
    <div className="min-h-screen bg-white pb-16 pt-24">
      <Seo
        title={`${post.title} — ${t.insightArticle.seoSuffix}`}
        description={post.description}
        path={`/#/insights/${post.slug}`}
        type="article"
        publishedTime={post.date}
      />
      <article className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          {/* Back link */}
          <Link
            to="/insights"
            className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-gray-500 transition-colors hover:text-indigo-600"
          >
            <ArrowLeft className="h-4 w-4" />
            {t.insightArticle.allInsights}
          </Link>

          {/* Tags */}
          <div className="mb-6 flex flex-wrap gap-2">
            {post.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-md bg-indigo-50 px-3 py-1 font-mono text-xs text-indigo-600"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Title */}
          <h1 className="mb-6 text-3xl font-extrabold leading-tight text-gray-900 md:text-4xl lg:text-5xl">
            {post.title}
          </h1>

          {/* Meta */}
          <div className="mb-10 flex flex-wrap items-center justify-between gap-4 border-b border-gray-200 pb-8">
            <div className="flex flex-wrap items-center gap-5 text-sm text-gray-500">
              <span className="flex items-center gap-1.5">
                <Calendar className="h-4 w-4" />
                {formatDate(post.date)}
              </span>
              <span className="flex items-center gap-1.5">
                <Clock className="h-4 w-4" />
                {post.readTime}
              </span>
            </div>
            <button
              type="button"
              onClick={handleShare}
              className="flex items-center gap-2 text-sm text-gray-500 transition-colors hover:text-indigo-600"
            >
              <Share2 className="h-4 w-4" />
              {t.insightArticle.share}
            </button>
          </div>

          {/* Content */}
          <MarkdownContent content={post.content} />

          {/* Footer CTA */}
          <div className="mt-16 border-t border-gray-200 pt-10">
            <div className="rounded-2xl bg-gray-50 p-8 text-center">
              <h3 className="mb-3 text-xl font-bold text-gray-900">
                {t.insightArticle.ctaTitle}
              </h3>
              <p className="mb-6 text-gray-600">
                {t.insightArticle.ctaText}
              </p>
              <a
                href="mailto:contact@moussab.com"
                className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 font-semibold text-white shadow-lg shadow-indigo-200 transition-colors hover:bg-indigo-700"
              >
                {t.insightArticle.ctaButton}
              </a>
            </div>
          </div>

          {/* Back to Home */}
          <div className="mt-8 text-center">
            <Link
              to="/"
              className="text-sm font-medium text-gray-500 transition-colors hover:text-indigo-600"
            >
              {t.insightArticle.backHome}
            </Link>
          </div>
        </motion.div>
      </article>
    </div>
  );
};

export default InsightArticle;

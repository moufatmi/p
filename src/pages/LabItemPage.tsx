import React from 'react';
import { motion } from 'framer-motion';
import { Link, Navigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowUpRight,
  Clock,
  Download,
  FlaskConical,
  Share2,
} from 'lucide-react';
import MarkdownContent from '../components/MarkdownContent';
import Seo from '../components/Seo';
import { copy } from '../i18n/copy';
import { formatDate } from '../lib/content';
import {
  LAB_CATEGORY_LABELS,
  LAB_TYPE_LABELS,
  getLabItemBySlug,
} from '../data/labItems';

const LabItemPage: React.FC = () => {
  const t = copy.en;
  const { slug } = useParams<{ slug: string }>();
  const item = slug ? getLabItemBySlug(slug) : undefined;

  if (!item) {
    return <Navigate to="/lab" replace />;
  }

  const handleShare = async () => {
    const url = window.location.href;
    if (navigator.share) {
      await navigator.share({
        title: item.title,
        text: item.description,
        url,
      });
      return;
    }
    await navigator.clipboard.writeText(url);
    alert(t.common.shareCopied);
  };

  return (
    <div className="min-h-screen bg-white pb-16 pt-28">
      <Seo
        title={`${item.title} — ${t.labItem.seoSuffix}`}
        description={item.description}
        path={`/#/lab/${item.slug}`}
        type="article"
        publishedTime={item.date}
      />

      <article className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <Link
            to="/lab"
            className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-gray-500 transition-colors hover:text-emerald-700"
          >
            <ArrowLeft className="h-4 w-4" />
            {t.labItem.back}
          </Link>

          <div className="mb-6 flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-100 bg-emerald-50 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wide text-emerald-700">
              <FlaskConical className="h-3 w-3" />
              {LAB_TYPE_LABELS[item.type]}
            </span>
            <span className="rounded-full border border-gray-200 bg-gray-50 px-3 py-1 font-mono text-[10px] text-gray-500">
              {LAB_CATEGORY_LABELS[item.category]}
            </span>
          </div>

          <h1 className="mb-5 text-3xl font-extrabold leading-tight text-gray-900 md:text-5xl">
            {item.title}
          </h1>
          <p className="mb-6 text-lg leading-relaxed text-gray-600">
            {item.description}
          </p>

          <div className="mb-10 flex flex-wrap items-center justify-between gap-4 border-b border-gray-200 pb-8">
            <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500">
              <span>{formatDate(item.date)}</span>
              <span className="flex items-center gap-1.5">
                <Clock className="h-4 w-4" />
                {item.readTime}
              </span>
            </div>
            <button
              type="button"
              onClick={handleShare}
              className="flex items-center gap-2 text-sm text-gray-500 transition-colors hover:text-emerald-700"
            >
              <Share2 className="h-4 w-4" />
              {t.labItem.share}
            </button>
          </div>

          <MarkdownContent content={item.content} />

          <div className="mt-10 flex flex-wrap gap-2">
            {item.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-md border border-gray-200 bg-gray-50 px-2.5 py-1 font-mono text-[11px] text-gray-600"
              >
                {tag}
              </span>
            ))}
          </div>

          {(item.externalUrl || item.downloadUrl) && (
            <div className="mt-10 rounded-2xl border border-emerald-100 bg-emerald-50 p-6">
              <h2 className="text-lg font-bold text-emerald-950">
                {t.labItem.useResource}
              </h2>
              <p className="mt-1 text-sm text-emerald-800">
                {t.labItem.useResourceText}
              </p>
              <div className="mt-4 flex flex-wrap gap-3">
                {item.downloadUrl && (
                  <a
                    href={item.downloadUrl}
                    download
                    className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-emerald-700"
                  >
                    <Download className="h-4 w-4" />
                    {t.labItem.download}
                  </a>
                )}
                {item.externalUrl && (
                  <a
                    href={item.externalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-emerald-200 bg-white px-4 py-2.5 text-sm font-semibold text-emerald-800 transition-colors hover:border-emerald-300"
                  >
                    {t.labItem.openReference}
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                )}
              </div>
            </div>
          )}

          <div className="mt-16 border-t border-gray-200 pt-10">
            <div className="rounded-2xl bg-gray-50 p-8 text-center">
              <h3 className="mb-3 text-xl font-bold text-gray-900">
                {t.labItem.ctaTitle}
              </h3>
              <p className="mb-6 text-gray-600">{t.labItem.ctaText}</p>
              <a
                href={`mailto:contact@moussab.com?subject=${encodeURIComponent(
                  t.labItem.ctaButton
                )}`}
                className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 font-semibold text-white shadow-lg shadow-indigo-200 transition-colors hover:bg-indigo-700"
              >
                {t.labItem.ctaButton}
              </a>
            </div>
          </div>

          <div className="mt-8 text-center">
            <Link
              to="/lab"
              className="text-sm font-medium text-gray-500 transition-colors hover:text-emerald-700"
            >
              {t.labItem.backLab}
            </Link>
          </div>
        </motion.div>
      </article>
    </div>
  );
};

export default LabItemPage;

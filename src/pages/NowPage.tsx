import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Calendar, BookOpen, Cpu, Rocket } from 'lucide-react';
import Seo from '../components/Seo';
import { copy } from '../i18n/copy';

type NowLinkItem = {
  strong: string;
  before: string;
  linkLabel: string;
  linkHref: string;
  after: string;
};

const NowPage: React.FC = () => {
  const t = copy.en;

  const renderLinkedItem = (item: NowLinkItem) => (
    <>
      <strong>{item.strong}</strong>
      {item.before}
      {item.linkLabel && item.linkHref ? (
        item.linkHref.startsWith('http') ? (
          <a
            href={item.linkHref}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-indigo-600 underline"
          >
            {item.linkLabel}
          </a>
        ) : (
          <Link to={item.linkHref} className="font-medium text-indigo-600 underline">
            {item.linkLabel}
          </Link>
        )
      ) : null}
      {item.after}
    </>
  );

  return (
    <div className="min-h-screen bg-gray-50 pb-16 pt-24">
      <Seo
        title={t.now.seoTitle}
        description={t.now.seoDescription}
        path="/#/now"
      />
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          {/* Header */}
          <div className="mb-12">
            <div className="mb-4 flex items-center gap-3">
              <div className="h-3 w-3 animate-pulse rounded-full bg-green-500"></div>
              <span className="font-mono text-sm text-gray-500">
                {t.now.lastUpdatedLabel}: {t.now.lastUpdated}
              </span>
            </div>
            <h1 className="mb-4 text-4xl font-extrabold text-gray-900 md:text-5xl">
              {t.now.title}
            </h1>
            <p className="text-lg leading-relaxed text-gray-600">
              {t.now.intro.before}
              <a
                href="https://nownownow.com/about"
                target="_blank"
                rel="noopener noreferrer"
                className="text-indigo-600 underline decoration-indigo-300 transition-colors hover:decoration-indigo-600"
              >
                {t.now.intro.link}
              </a>
              {t.now.intro.after}
            </p>
          </div>

          {/* Sections */}
          <div className="space-y-10">
            {/* Currently Building */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="rounded-2xl border border-gray-200 bg-white p-8"
            >
              <div className="mb-6 flex items-center gap-3">
                <div className="rounded-lg bg-blue-50 p-2 text-blue-600">
                  <Cpu className="h-5 w-5" />
                </div>
                <h2 className="text-xl font-bold text-gray-900">
                  {t.now.building.title}
                </h2>
              </div>
              <ul className="space-y-4 text-gray-700">
                {t.now.building.items.map((item) => (
                  <li key={item.strong} className="flex items-start gap-3">
                    <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-blue-500"></span>
                    <span>{renderLinkedItem(item)}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Currently Reading */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="rounded-2xl border border-gray-200 bg-white p-8"
            >
              <div className="mb-6 flex items-center gap-3">
                <div className="rounded-lg bg-emerald-50 p-2 text-emerald-600">
                  <BookOpen className="h-5 w-5" />
                </div>
                <h2 className="text-xl font-bold text-gray-900">
                  {t.now.reading.title}
                </h2>
              </div>
              <ul className="space-y-4 text-gray-700">
                {t.now.reading.items.map((item) => (
                  <li key={item.strong} className="flex items-start gap-3">
                    <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-emerald-500"></span>
                    <span>{renderLinkedItem(item)}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Focus Areas */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="rounded-2xl border border-gray-200 bg-white p-8"
            >
              <div className="mb-6 flex items-center gap-3">
                <div className="rounded-lg bg-purple-50 p-2 text-purple-600">
                  <Rocket className="h-5 w-5" />
                </div>
                <h2 className="text-xl font-bold text-gray-900">
                  {t.now.focus.title}
                </h2>
              </div>
              <ul className="space-y-4 text-gray-700">
                {t.now.focus.items.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-purple-500"></span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Location & Availability */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="rounded-2xl border border-gray-200 bg-white p-8"
            >
              <div className="mb-6 flex items-center gap-3">
                <div className="rounded-lg bg-amber-50 p-2 text-amber-600">
                  <Calendar className="h-5 w-5" />
                </div>
                <h2 className="text-xl font-bold text-gray-900">
                  {t.now.location.title}
                </h2>
              </div>
              <div className="space-y-2 text-gray-700">
                <p>
                  <strong>{t.now.location.basedInLabel}</strong>{' '}
                  {t.now.location.basedIn}
                </p>
                <p>
                  <strong>{t.now.location.openToLabel}</strong>{' '}
                  {t.now.location.openTo}
                </p>
                <p className="mt-4">
                  <a
                    href="mailto:contact@moussab.com"
                    className="inline-flex items-center gap-2 font-medium text-indigo-600 transition-colors hover:text-indigo-800"
                  >
                    {t.now.location.contact}
                  </a>
                </p>
                <p className="mt-2">
                  <a
                    href="tel:+212698570282"
                    className="inline-flex items-center gap-2 font-medium text-indigo-600 transition-colors hover:text-indigo-800"
                  >
                    Phone +212 6 98 57 02 82
                  </a>
                </p>
                <p className="mt-2">
                  <a
                    href="https://www.instagram.com/moussabfatmi"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 font-medium text-indigo-600 transition-colors hover:text-indigo-800"
                  >
                    Instagram @moussabfatmi
                  </a>
                </p>
              </div>
            </motion.div>
          </div>

          {/* Back to Home */}
          <div className="mt-12 text-center">
            <Link
              to="/"
              className="text-sm font-medium text-gray-500 transition-colors hover:text-indigo-600"
            >
              {t.now.backHome}
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default NowPage;

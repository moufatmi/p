import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import Seo from '../components/Seo';
import { copy } from '../i18n/copy';

const NotFoundPage: React.FC = () => {
  const t = copy.en;

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gray-50 px-4 pb-16 pt-24 text-center">
      <Seo
        title={t.notFound.seoTitle}
        description={t.notFound.seoDescription}
        path="/not-found"
        noindex
      />
      <p className="mb-4 font-mono text-sm uppercase tracking-[0.2em] text-indigo-500">
        {t.notFound.code}
      </p>
      <h1 className="mb-4 text-4xl font-extrabold text-gray-900 md:text-5xl">
        {t.notFound.title}
      </h1>
      <p className="mb-8 max-w-md text-gray-600">{t.notFound.description}</p>
      <Link
        to="/"
        className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 font-semibold text-white shadow-lg shadow-indigo-200 transition-colors hover:bg-indigo-700"
      >
        <ArrowLeft className="h-4 w-4" />
        {t.notFound.backHome}
      </Link>
    </div>
  );
};

export default NotFoundPage;

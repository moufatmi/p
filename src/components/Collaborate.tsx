import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  ArrowUpRight,
  Cpu,
  Handshake,
  Instagram,
  Mic,
  Phone,
} from 'lucide-react';
import { copy } from '../i18n/copy';

const pathwayMeta = [
  {
    icon: Handshake,
    subject: 'Strategic Partnership',
  },
  {
    icon: Cpu,
    subject: 'Systems Audit Request',
  },
  {
    icon: Mic,
    subject: 'Workshop Inquiry',
  },
];

const Collaborate: React.FC = () => {
  const t = copy.en;
  const year = Math.max(2026, new Date().getFullYear());

  return (
    <section id="collaborate" className="border-t border-gray-100 bg-white py-24 text-gray-900">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-16 text-center">
          <h2 className="mb-4 font-mono text-sm uppercase tracking-widest text-indigo-600">
            {t.collaborate.eyebrow}
          </h2>
          <h3 className="mb-6 text-3xl font-bold md:text-5xl">
            {t.collaborate.title}
          </h3>
          <p className="mx-auto max-w-2xl text-xl text-gray-600">
            {t.collaborate.description}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {t.collaborate.pathways.map((path, index) => {
            const meta = pathwayMeta[index];
            const Icon = meta.icon;
            return (
              <motion.div
                key={path.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group flex h-full flex-col rounded-2xl border border-gray-200 bg-gray-50 p-8 transition-all duration-300 hover:border-indigo-300 hover:shadow-xl"
              >
                <div className="mb-6 inline-flex self-start rounded-xl border border-gray-200 bg-white p-4 text-indigo-600 shadow-sm transition-transform group-hover:scale-110">
                  <Icon className="h-8 w-8" />
                </div>
                <h4 className="mb-2 text-2xl font-bold text-gray-900">{path.title}</h4>
                <span className="mb-4 block font-mono text-xs uppercase tracking-wider text-indigo-600">
                  {path.target}
                </span>
                <p className="mb-8 flex-grow leading-relaxed text-gray-600">
                  {path.description}
                </p>

                <a
                  href={`mailto:contact@moussab.com?subject=${encodeURIComponent(
                    meta.subject
                  )}`}
                  className="mt-auto inline-flex w-full items-center justify-between rounded-lg border border-gray-200 bg-white p-4 font-medium text-gray-800 shadow-sm transition-colors hover:bg-indigo-600 hover:text-white group-hover:border-indigo-500"
                >
                  {path.action}
                  <ArrowUpRight className="h-5 w-5" />
                </a>
              </motion.div>
            );
          })}
        </div>

        <div className="mt-20 flex flex-col items-center justify-between gap-6 border-t border-gray-200 pt-10 md:flex-row">
          <div className="flex flex-wrap justify-center gap-6 md:justify-start">
            <a href="https://linkedin.com/in/moussabfatmi" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 font-medium text-gray-500 transition-colors hover:text-indigo-600">
              {t.collaborate.links.linkedin}
            </a>
            <a href="https://www.instagram.com/moussabfatmi" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 font-medium text-gray-500 transition-colors hover:text-indigo-600">
              <Instagram className="h-4 w-4" aria-hidden="true" />
              {t.collaborate.links.instagram}
            </a>
            <a href="tel:+212698570282" className="inline-flex items-center gap-1.5 font-medium text-gray-500 transition-colors hover:text-indigo-600">
              <Phone className="h-4 w-4" aria-hidden="true" />
              {t.collaborate.links.phone}
            </a>
            <a href="https://github.com/moufatmi" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 font-medium text-gray-500 transition-colors hover:text-indigo-600">
              {t.collaborate.links.github}
            </a>
            <a href="mailto:contact@moussab.com" className="inline-flex items-center gap-1.5 font-medium text-gray-500 transition-colors hover:text-indigo-600">
              {t.collaborate.links.email}
            </a>
            <Link to="/lab" className="font-medium text-gray-500 transition-colors hover:text-indigo-600">
              {t.collaborate.links.lab}
            </Link>
            <a href="/card.html" target="_blank" rel="noopener noreferrer" className="font-medium text-gray-500 transition-colors hover:text-indigo-600">
              {t.collaborate.links.card}
            </a>
          </div>
          <p className="text-sm text-gray-500">
            {t.collaborate.copyright(year)}
          </p>
        </div>
      </div>
    </section>
  );
};

export default Collaborate;

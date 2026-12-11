import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, FlaskConical, Terminal } from 'lucide-react';
import { copy } from '../i18n/copy';

const HeroV2: React.FC = () => {
  const t = copy.en;

  return (
    <section className="relative flex min-h-screen items-center overflow-hidden bg-gray-50 pt-20 text-gray-900">
      {/* Soft Background Gradient */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-blue-50 to-indigo-50/50" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col-reverse items-center gap-12 lg:flex-row lg:gap-20">

          <div className="w-full lg:w-3/5">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="mb-6 flex flex-wrap items-center gap-2">
                <span className="inline-block rounded-full bg-indigo-100 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-indigo-800 sm:text-sm">
                  Moussab Fatmi
                </span>
                <span className="inline-block rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-emerald-700">
                  {t.hero.role}
                </span>
              </div>
              <h1 className="mb-6 text-4xl font-extrabold leading-tight tracking-tight text-gray-900 sm:text-5xl md:text-6xl lg:text-7xl">
                {t.hero.headline} <br />
                <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                  {t.hero.headlineAccent}
                </span>
              </h1>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mb-10 max-w-2xl text-lg leading-relaxed text-gray-600 sm:text-xl"
            >
              {t.hero.description}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="flex flex-col gap-4 sm:flex-row"
            >
              <a
                href="#thesis"
                className="group flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-8 py-4 text-sm font-semibold text-white shadow-lg shadow-indigo-200 transition-all duration-300 hover:-translate-y-1 hover:bg-indigo-700 sm:text-base"
              >
                {t.hero.primaryCta}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
              <a
                href="#impact"
                className="group flex items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white px-8 py-4 text-sm font-semibold text-gray-700 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-gray-300 hover:bg-gray-50 sm:text-base"
              >
                <Terminal className="h-4 w-4 text-gray-400" />
                {t.hero.secondaryCta}
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.55 }}
              className="mt-6"
            >
              <Link
                to="/lab"
                className="inline-flex items-center gap-2 text-sm font-semibold text-gray-500 transition-colors hover:text-indigo-600"
              >
                <FlaskConical className="h-4 w-4 shrink-0" />
                {t.hero.labCta}
                <ArrowRight className="h-4 w-4 shrink-0" />
              </Link>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="flex w-full justify-center lg:w-2/5 lg:justify-end"
          >
            <div className="relative h-72 w-72 sm:h-96 sm:w-96">
              {/* Decorative background blobs behind the image */}
              <div className="absolute inset-0 animate-float rounded-[30%_70%_70%_30%/30%_30%_70%_70%] bg-gradient-to-tr from-blue-400 to-indigo-400 opacity-40 blur-xl"></div>
              <div className="absolute inset-0 animate-float-slow rounded-[70%_30%_30%_70%/70%_70%_30%_30%] bg-gradient-to-br from-emerald-400 to-teal-400 opacity-30 mix-blend-multiply blur-xl"></div>

              {/* Profile Image Container */}
              <div className="absolute inset-2 z-10 overflow-hidden rounded-full border border-gray-100 bg-white p-2 shadow-2xl">
                <img
                  src="/main-pp.jpeg"
                  alt={t.hero.profileAlt}
                  className="h-full w-full rounded-full object-cover"
                />
              </div>

              {/* Floating Badges */}
              <div className="absolute -bottom-6 left-1/2 z-20 w-[calc(100vw-4rem)] max-w-xs -translate-x-1/2 sm:-bottom-4 sm:left-auto sm:start-[-2rem] sm:w-auto sm:max-w-[19rem] sm:translate-x-0">
                <div className="animate-float-fast flex flex-col gap-2 rounded-2xl border border-gray-100 bg-white p-4 shadow-xl">
                  {t.hero.badges.map((badge, index) => {
                    const colors = [
                      'bg-rose-500',
                      'bg-blue-500',
                      'bg-emerald-500',
                      'bg-yellow-500',
                    ];
                    return (
                      <div key={badge} className="flex items-center gap-3">
                        <div
                          className={`h-2 w-2 shrink-0 animate-pulse rounded-full ${colors[index]}`}
                        ></div>
                        <span className="text-xs font-bold text-gray-800">{badge}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default HeroV2;

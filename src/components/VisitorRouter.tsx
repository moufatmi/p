import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Users, Globe, Sparkles } from 'lucide-react';
import { copy } from '../i18n/copy';

const visitorMeta = [
  {
    icon: Briefcase,
    targetId: 'impact',
    color: 'from-blue-500 to-indigo-500',
  },
  {
    icon: Users,
    targetId: 'thesis',
    color: 'from-emerald-500 to-teal-500',
  },
  {
    icon: Globe,
    targetId: 'global-footprint',
    color: 'from-purple-500 to-violet-500',
  },
  {
    icon: Sparkles,
    targetId: 'terminal-hint',
    color: 'from-amber-500 to-orange-500',
  },
] as const;

const VisitorRouter: React.FC = () => {
  const t = copy.en;

  const handleClick = (targetId: string) => {
    if (targetId === 'terminal-hint') {
      // Find and click the terminal button
      const terminalBtn = document.querySelector(
        '[data-terminal-trigger]'
      ) as HTMLButtonElement | null;
      if (terminalBtn) terminalBtn.click();
      return;
    }
    const el = document.getElementById(targetId);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="border-t border-gray-100 bg-gray-50 py-16">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-10 text-center"
        >
          <h2 className="mb-2 text-2xl font-bold text-gray-900 md:text-3xl">
            {t.visitor.title}
          </h2>
          <p className="text-gray-500">{t.visitor.subtitle}</p>
        </motion.div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {visitorMeta.map((visitor, index) => {
            const item = t.visitor.items[index];
            return (
              <motion.button
                key={visitor.targetId}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                onClick={() => handleClick(visitor.targetId)}
                className="group relative cursor-pointer overflow-hidden rounded-2xl border border-gray-200 bg-white p-6 text-start transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                {/* Hover gradient overlay */}
                <div className={`absolute inset-0 bg-gradient-to-br ${visitor.color} opacity-0 transition-opacity duration-300 group-hover:opacity-5`}></div>

                <div className={`mb-4 inline-flex rounded-xl bg-gradient-to-br ${visitor.color} p-3 text-white shadow-md`}>
                  <visitor.icon className="h-5 w-5" />
                </div>
                <h3 className="mb-1 text-sm font-bold text-gray-900">{item.label}</h3>
                <p className="text-xs text-gray-500">{item.description}</p>

                {/* Arrow indicator */}
                <div className="mt-4 text-xs font-medium text-gray-400 transition-colors group-hover:text-gray-700">
                  {t.visitor.cta}
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default VisitorRouter;

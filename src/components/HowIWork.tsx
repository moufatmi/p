import React from 'react';
import { motion } from 'framer-motion';
import { Search, PenTool, Code2, BarChart3, ArrowRight } from 'lucide-react';
import { copy } from '../i18n/copy';

const stepMeta = [
  {
    icon: Search,
    color: 'from-red-500 to-rose-500',
    bgColor: 'bg-red-50',
    borderColor: 'border-red-200',
  },
  {
    icon: PenTool,
    color: 'from-blue-500 to-indigo-500',
    bgColor: 'bg-blue-50',
    borderColor: 'border-blue-200',
  },
  {
    icon: Code2,
    color: 'from-emerald-500 to-teal-500',
    bgColor: 'bg-emerald-50',
    borderColor: 'border-emerald-200',
  },
  {
    icon: BarChart3,
    color: 'from-purple-500 to-violet-500',
    bgColor: 'bg-purple-50',
    borderColor: 'border-purple-200',
  },
];

const HowIWork: React.FC = () => {
  const t = copy.en;

  return (
    <section id="how-i-work" className="border-t border-gray-100 bg-gray-50 py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <h2 className="mb-4 font-mono text-sm uppercase tracking-widest text-indigo-600">
            {t.how.eyebrow}
          </h2>
          <h3 className="mb-6 text-3xl font-bold text-gray-900 md:text-5xl">
            {t.how.title}
          </h3>
          <p className="mx-auto max-w-2xl text-xl text-gray-600">
            {t.how.description}
          </p>
        </motion.div>

        <div className="relative grid grid-cols-1 gap-6 md:grid-cols-4">
          {/* Connection line (desktop only) */}
          <div className="absolute left-[12.5%] right-[12.5%] top-20 z-0 hidden h-0.5 bg-gradient-to-r from-red-200 via-emerald-200 to-purple-200 md:block"></div>

          {stepMeta.map((step, index) => {
            const item = t.how.steps[index];
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
                className="relative z-10"
              >
                <div className={`${step.bgColor} ${step.borderColor} h-full rounded-2xl border p-8 transition-shadow duration-300 hover:shadow-lg`}>
                  {/* Step number */}
                  <div className="mb-4 text-xs font-mono text-gray-400">
                    {t.how.stepLabel(index + 1)}
                  </div>

                  {/* Icon */}
                  <div className={`mb-6 inline-flex rounded-xl bg-gradient-to-br ${step.color} p-4 text-white shadow-md`}>
                    <step.icon className="h-6 w-6" />
                  </div>

                  <h4 className="mb-3 text-xl font-bold text-gray-900">{item.title}</h4>
                  <p className="text-sm leading-relaxed text-gray-600">{item.description}</p>
                </div>

                {/* Arrow between steps (mobile) */}
                {index < stepMeta.length - 1 && (
                  <div className="flex justify-center py-4 md:hidden">
                    <ArrowRight className="h-5 w-5 rotate-90 text-gray-300" />
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default HowIWork;

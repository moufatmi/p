import React from 'react';
import { motion } from 'framer-motion';
import { Trophy, Cpu, Users, Wrench } from 'lucide-react';
import { copy } from '../i18n/copy';

const statMeta = [
  { icon: Cpu, value: 10, suffix: '', color: 'text-blue-600' },
  { icon: Trophy, value: 1, suffix: '', color: 'text-yellow-600' },
  { icon: Users, value: 3, suffix: '', color: 'text-emerald-600' },
  { icon: Wrench, value: 5, suffix: '+', color: 'text-purple-600' },
];

const ImpactNumbers: React.FC = () => {
  const t = copy.en;

  return (
    <section className="border-t border-gray-100 bg-white py-16">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          {statMeta.map((stat, index) => (
            <motion.div
              key={t.numbers.labels[index]}
              initial={{ opacity: 0.9, y: 12, scale: 0.94 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ delay: index * 0.1, type: 'spring', stiffness: 220, damping: 18 }}
              className="text-center"
            >
              <div className={`mb-4 inline-flex rounded-xl border border-gray-100 bg-gray-50 p-3 ${stat.color}`}>
                <stat.icon className="h-6 w-6" />
              </div>
              <motion.div
                initial={{ letterSpacing: '0.08em' }}
                whileInView={{ letterSpacing: '0em' }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`mb-2 text-4xl font-extrabold tabular-nums md:text-5xl ${stat.color}`}
              >
                {stat.value}{stat.suffix}
              </motion.div>
              <p className="text-sm font-medium text-gray-500">
                {t.numbers.labels[index]}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ImpactNumbers;

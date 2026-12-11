import React from 'react';
import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';
import { copy } from '../i18n/copy';

const TestimonialsV2: React.FC = () => {
  const t = copy.en;

  return (
    <section className="border-t border-gray-100 bg-gray-50 py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <h2 className="mb-4 font-mono text-sm uppercase tracking-widest text-indigo-600">
            {t.testimonials.eyebrow}
          </h2>
          <h3 className="mb-6 text-3xl font-bold text-gray-900 md:text-5xl">
            {t.testimonials.title}
          </h3>
          <p className="mx-auto max-w-xl text-gray-500">
            {t.testimonials.description}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {t.testimonials.items.map((item, index) => (
            <motion.div
              key={item.author}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15 }}
              className="relative rounded-2xl border border-gray-200 bg-white p-8 transition-shadow duration-300 hover:shadow-lg"
            >
              {/* Quote icon */}
              <div className="absolute -top-4 start-6">
                <div className="rounded-lg bg-indigo-600 p-2 shadow-md">
                  <Quote className="h-4 w-4 text-white" />
                </div>
              </div>

              <p className="mb-8 mt-4 italic leading-relaxed text-gray-700">
                “{item.text}”
              </p>

              <div className="border-t border-gray-100 pt-4">
                <div className="flex items-center gap-3">
                  {/* Avatar placeholder */}
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-indigo-400 to-blue-500 text-sm font-bold text-white">
                    {item.author
                      .split(' ')
                      .map((part) => part[0])
                      .join('')}
                  </div>
                  <div>
                    <p className="text-sm font-bold text-gray-900">{item.author}</p>
                    <p className="text-xs text-gray-500">{item.role}</p>
                  </div>
                </div>
                <span className="mt-3 inline-block rounded bg-indigo-50 px-2 py-1 font-mono text-xs text-indigo-600">
                  {item.relationship}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsV2;

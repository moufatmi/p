import React from 'react';
import { motion } from 'framer-motion';
import { Globe, Users, Lightbulb, Trophy } from 'lucide-react';
import { copy } from '../i18n/copy';

const orgStyles = [
  {
    icon: Trophy,
    iconBg: 'bg-rose-100',
    iconColor: 'text-rose-600',
    iconBorder: 'border-rose-200',
    textColor: 'text-rose-600',
  },
  {
    icon: Globe,
    iconBg: 'bg-blue-100',
    iconColor: 'text-blue-600',
    iconBorder: 'border-blue-200',
    textColor: 'text-blue-600',
  },
  {
    icon: Users,
    iconBg: 'bg-emerald-100',
    iconColor: 'text-emerald-600',
    iconBorder: 'border-emerald-200',
    textColor: 'text-emerald-600',
  },
];

const roleIcons = [Trophy, Users, Users, Lightbulb];
const roleColors = [
  'text-rose-600',
  'text-blue-600',
  'text-emerald-600',
  'text-indigo-600',
];

const GlobalFootprint: React.FC = () => {
  const t = copy.en;

  return (
    <section
      id="global-footprint"
      className="border-t border-gray-100 bg-white py-24 text-gray-900"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center gap-16 lg:flex-row">

          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:w-1/2"
          >
            <div className="mb-8 flex flex-col gap-6">
              {t.footprint.organizations.map((org, index) => {
                const style = orgStyles[index];
                const Icon = style.icon;
                return (
                  <div key={org.label} className="flex items-center gap-4">
                    <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full border shadow-sm ${style.iconBg} ${style.iconBorder}`}>
                      <Icon className={`h-6 w-6 ${style.iconColor}`} />
                    </div>
                    <div>
                      <h2 className={`font-mono text-sm uppercase tracking-widest ${style.textColor}`}>
                        {org.label}
                      </h2>
                      <h3 className="text-xl font-bold text-gray-900">{org.role}</h3>
                    </div>
                  </div>
                );
              })}
            </div>

            <h4 className="mb-6 text-3xl font-bold leading-tight md:text-4xl">
              {t.footprint.heading} <br />
              <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                {t.footprint.headingAccent}
              </span>
            </h4>

            <p className="mb-8 text-lg leading-relaxed text-gray-600">
              {t.footprint.intro}
            </p>

            <div className="space-y-6">
              {t.footprint.roles.map((role, index) => {
                const Icon = roleIcons[index];
                return (
                  <div key={role.title} className="flex gap-4">
                    <div className="mt-1 shrink-0">
                      <Icon className={`h-5 w-5 ${roleColors[index]}`} />
                    </div>
                    <div>
                      <h5 className="text-lg font-bold text-gray-900">{role.title}</h5>
                      <p className="text-gray-600">{role.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative w-full lg:w-1/2"
          >
            <div className="group relative aspect-square overflow-hidden rounded-2xl border border-gray-200 bg-gray-50 sm:aspect-video lg:aspect-square">
              <div className="absolute inset-0 z-10 bg-gradient-to-br from-blue-100/50 to-indigo-100/50 mix-blend-overlay"></div>

              {/* Abstract Representation of Global Network */}
              <div className="absolute inset-0 flex items-center justify-center opacity-70 transition-opacity duration-700 group-hover:opacity-100">
                <div className="relative h-64 w-64">
                  <div className="absolute inset-0 animate-[spin_10s_linear_infinite] rounded-full border border-blue-400/30"></div>
                  <div className="absolute inset-4 animate-[spin_15s_linear_infinite_reverse] rounded-full border border-indigo-400/40"></div>
                  <div className="absolute inset-8 animate-[spin_20s_linear_infinite] rounded-full border border-purple-400/20"></div>
                  <Globe className="absolute left-1/2 top-1/2 h-16 w-16 -translate-x-1/2 -translate-y-1/2 text-blue-600" />

                  {/* Nodes */}
                  <div className="absolute left-1/2 top-0 h-3 w-3 rounded-full bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.5)]"></div>
                  <div className="absolute bottom-4 right-8 h-2 w-2 rounded-full bg-indigo-500 shadow-[0_0_10px_rgba(99,102,241,0.5)]"></div>
                  <div className="absolute left-0 top-1/2 h-2 w-2 rounded-full bg-purple-500 shadow-[0_0_10px_rgba(168,85,247,0.5)]"></div>
                </div>
              </div>

              <div className="absolute inset-x-0 bottom-0 z-20 bg-gradient-to-t from-white to-transparent p-8">
                <blockquote className="border-s-2 border-blue-600 ps-4 text-xl font-medium text-gray-800">
                  {t.footprint.quote}
                </blockquote>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default GlobalFootprint;

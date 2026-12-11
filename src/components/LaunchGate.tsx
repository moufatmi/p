import React, { useMemo, useState } from 'react';
import { motion, MotionConfig } from 'framer-motion';
import {
  ExternalLink,
  Instagram,
  Lock,
  Mail,
  MessageCircle,
  Orbit,
  Phone,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { Helmet } from 'react-helmet-async';

const chapters = [
  {
    number: '01',
    title: 'Systems & Tech',
    description: 'Products, architecture, and operating systems — revealed when built and verified.',
    status: 'In formation',
  },
  {
    number: '02',
    title: 'Advisory & Training',
    description: 'Programs, workshops, and institutional work — opened when proven in the field.',
    status: 'Pending proof',
  },
  {
    number: '03',
    title: 'Ventures & Media',
    description: 'Live experiences, projects, and knowledge — published when ready for the public.',
    status: 'Sealed',
  },
];

const stages = ['Vision', 'Build', 'Validate', 'Prove', 'Reveal'];

const conversationChannels = [
  {
    title: 'Email',
    description: 'Start a project, workshop, partnership, or simple conversation.',
    href: 'mailto:contact@moussab.com',
    detail: 'contact@moussab.com',
    icon: Mail,
    external: false,
  },
  {
    title: 'Phone',
    description: 'Call Moussab directly.',
    href: 'tel:+212698570282',
    detail: '+212 6 98 57 02 82',
    icon: Phone,
    external: false,
  },
  {
    title: 'LinkedIn',
    description: 'Send a direct message or connect professionally.',
    href: 'https://linkedin.com/in/moussabfatmi',
    detail: 'Moussab on LinkedIn',
    icon: MessageCircle,
    external: true,
  },
  {
    title: 'Instagram',
    description: 'Follow or message on Instagram.',
    href: 'https://www.instagram.com/moussabfatmi',
    detail: '@moussabfatmi',
    icon: Instagram,
    external: true,
  },
  {
    title: 'GitHub',
    description: 'Follow the work or start a conversation on GitHub.',
    href: 'https://github.com/moufatmi',
    detail: 'GitHub profile',
    icon: ExternalLink,
    external: true,
  },
];

const LaunchGate: React.FC = () => {
  const [activeChapter, setActiveChapter] = useState<number | null>(null);

  const particles = useMemo(
    () =>
      Array.from({ length: 28 }, (_, index) => ({
        id: index,
        left: `${(index * 37) % 100}%`,
        top: `${(index * 53) % 100}%`,
        size: `${2 + (index % 4)}px`,
        delay: `${-(index % 12) * 0.45}s`,
        duration: `${9 + (index % 8)}s`,
      })),
    []
  );

  return (
    <MotionConfig reducedMotion="user">
      <Helmet prioritizeSeoTags>
        <html lang="en" dir="ltr" />
        <title>Moussab | Something bigger is being built</title>
        <meta
          name="description"
          content="A new chapter for Moussab is in preparation. Public details remain sealed until verified."
        />
        <meta name="robots" content="noindex, nofollow" />
        <link rel="canonical" href="https://moussab.com/" />
        <meta property="og:title" content="Moussab | Something bigger is being built" />
        <meta
          property="og:description"
          content="A new chapter for Moussab is in preparation. Public details remain sealed until verified."
        />
        <meta property="og:url" content="https://moussab.com/" />
        <meta property="og:site_name" content="Moussab" />
        <meta name="twitter:title" content="Moussab | Something bigger is being built" />
        <meta
          name="twitter:description"
          content="A new chapter for Moussab is in preparation. Public details remain sealed until verified."
        />
      </Helmet>

      <section className="launch-gate" aria-labelledby="launch-title">
        <div className="launch-atmosphere" aria-hidden="true">
          <div className="launch-grid" />
          <div className="launch-glow launch-glow-one" />
          <div className="launch-glow launch-glow-two" />
          <div className="launch-scanline" />
          {particles.map((particle) => (
            <span
              key={particle.id}
              className="launch-particle"
              style={
                {
                  left: particle.left,
                  top: particle.top,
                  width: particle.size,
                  height: particle.size,
                  animationDelay: particle.delay,
                  animationDuration: particle.duration,
                } as React.CSSProperties
              }
            />
          ))}
        </div>

        <div className="launch-shell">
          <header className="launch-header">
            <a href="https://moussab.com" className="launch-brand" aria-label="Moussab home">
              <span className="launch-logo">M</span>
              <span>
                <strong>Moussab</strong>
                <small>Personal umbrella brand</small>
              </span>
            </a>

            <div className="launch-status" role="status">
              <span className="launch-status-dot" />
              <Lock className="launch-status-icon" aria-hidden="true" />
              <span>Private preview · Pending verification</span>
            </div>
          </header>

          <main className="launch-main">
            <motion.div
              className="launch-copy"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: 'easeOut' }}
            >
              <div className="launch-identity">
                <img
                  className="launch-portrait"
                  src="/main-pp.jpeg"
                  alt="Moussab"
                  loading="eager"
                  decoding="async"
                />
                <div className="launch-identity-copy">
                  <strong>Moussab</strong>
                  <span>Personal umbrella brand</span>
                </div>
              </div>

              <div className="launch-eyebrow">
                <Sparkles className="launch-eyebrow-icon" aria-hidden="true" />
                <span>The next chapter</span>
              </div>

              <h1 id="launch-title">
                Something bigger
                <span> is being built.</span>
              </h1>

              <p className="launch-lead">
                Moussab.com is being prepared around real achievements. Public claims, stories, products, and credentials remain sealed until Moussab can verify and deliver them.
              </p>

              <div className="launch-promise">
                <ShieldCheck aria-hidden="true" />
                <p>
                  Nothing shown yet is assumed. Nothing claimed yet is published. The existing material returns only when it is true, ready, and responsive.
                </p>
              </div>

              <div className="launch-conversation" aria-labelledby="conversation-title">
                <div className="launch-conversation-heading">
                  <span className="launch-kicker" id="conversation-title">Start a conversation</span>
                  <span>More than email. Choose the channel that works for you.</span>
                </div>
                <div className="launch-contact-grid">
                  {conversationChannels.map((channel) => {
                    const Icon = channel.icon;
                    return (
                      <a
                        key={channel.title}
                        href={channel.href}
                        className="launch-contact-card"
                        {...(channel.external
                          ? { target: '_blank', rel: 'noopener noreferrer' }
                          : {})}
                      >
                        <span className="launch-contact-icon"><Icon aria-hidden="true" /></span>
                        <span className="launch-contact-copy">
                          <strong>{channel.title}</strong>
                          <span>{channel.description}</span>
                          <small>{channel.detail}</small>
                        </span>
                        <ExternalLink className="launch-contact-arrow" aria-hidden="true" />
                      </a>
                    );
                  })}
                </div>
              </div>

              <div className="launch-actions">
                <a href="#chapters" className="launch-action launch-action-secondary">
                  See what is coming
                </a>
              </div>
            </motion.div>

            <motion.div
              className="launch-visual"
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.15, ease: 'easeOut' }}
              aria-hidden="true"
            >
              <motion.div
                className="launch-orbit launch-orbit-outer"
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 32, ease: 'linear' }}
              />
              <motion.div
                className="launch-orbit launch-orbit-middle"
                animate={{ rotate: -360 }}
                transition={{ repeat: Infinity, duration: 24, ease: 'linear' }}
              />
              <motion.div
                className="launch-orbit launch-orbit-inner"
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 16, ease: 'linear' }}
              />
              <motion.div
                className="launch-orbit-track"
                animate={{ rotate: -360 }}
                transition={{ repeat: Infinity, duration: 12, ease: 'linear' }}
              >
                <span className="launch-orbit-node" />
              </motion.div>

              <div className="launch-core">
                <Lock className="launch-core-lock" />
                <strong>Pending</strong>
                <span>Until proven</span>
              </div>

              <div className="launch-visual-caption">
                <Orbit aria-hidden="true" />
                <span>Ambition in progress</span>
              </div>
            </motion.div>
          </main>

          <section id="chapters" className="launch-chapters" aria-labelledby="chapters-title">
            <div className="launch-section-heading">
              <div>
                <span className="launch-kicker">The architecture</span>
                <h2 id="chapters-title">Three chapters. Nothing invented.</h2>
              </div>
              <p>Explore the shape of the future. The details open only when they are real.</p>
            </div>

            <div className="launch-chapter-grid">
              {chapters.map((chapter, index) => (
                <motion.button
                  key={chapter.title}
                  type="button"
                  className={`launch-chapter ${activeChapter === index ? 'is-active' : ''}`}
                  onClick={() => setActiveChapter((current) => (current === index ? null : index))}
                  aria-expanded={activeChapter === index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ delay: index * 0.08 }}
                >
                  <span className="launch-chapter-number">{chapter.number}</span>
                  <span className="launch-chapter-lock"><Lock aria-hidden="true" /></span>
                  <span className="launch-chapter-status">{chapter.status}</span>
                  <h3>{chapter.title}</h3>
                  <p>{chapter.description}</p>
                  <span className="launch-chapter-response" aria-live="polite">
                    {activeChapter === index
                      ? 'This chapter remains sealed until its claims and results can be verified.'
                      : 'Select to inspect status'}
                  </span>
                </motion.button>
              ))}
            </div>
          </section>

          <section className="launch-journey" aria-labelledby="journey-title">
            <div className="launch-section-heading launch-section-heading-compact">
              <div>
                <span className="launch-kicker">The reveal condition</span>
                <h2 id="journey-title">A bigger name begins with proof.</h2>
              </div>
            </div>

            <ol className="launch-stages">
              {stages.map((stage, index) => (
                <li key={stage}>
                  <span className="launch-stage-number">{String(index + 1).padStart(2, '0')}</span>
                  <span className="launch-stage-name">{stage}</span>
                  <span className="launch-stage-bar"><span /></span>
                </li>
              ))}
            </ol>
          </section>

          <footer className="launch-footer">
            <strong>Moussab</strong>
            <span>Worldwide ambition. Verified reality. Coming next.</span>
            <span className="launch-domain">moussab.com</span>
          </footer>
      </div>
    </section>
    </MotionConfig>
  );
};

export default LaunchGate;

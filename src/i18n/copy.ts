const en = {
  nav: {
    ecosystem: 'Ecosystem',
    lab: 'The Lab',
    insights: 'Insights',
    now: '/now',
    card: 'Card',
    collaborate: 'Collaborate',
    mainNavigation: 'Main navigation',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
  },
  hero: {
    role: 'Systems · Advisory · Ventures',
    headline: 'Systems Thinker.',
    headlineAccent: 'AI Builder.',
    description:
      'I build AI-powered systems and the structures around them — software, advisory programs, and live ventures that solve real problems in Africa and the Arab World.',
    primaryCta: 'Read The Thesis',
    secondaryCta: 'Explore the Ecosystem',
    labCta: 'Enter the Lab — free frameworks, breakdowns, and project ideas',
    profileAlt: 'Moussab Fatmi',
    badges: [
      'Global Shaper (WEF)',
      'Ambassador, Les Citoyens',
      'Winner, Ramadan IA',
    ],
  },
  visitor: {
    title: 'Who are you?',
    subtitle: "I'll take you exactly where you need to go.",
    cta: 'Take me there →',
    items: [
      {
        label: "I'm a Recruiter",
        description: 'See my skills, projects, and impact',
      },
      {
        label: "I'm a Startup Founder",
        description: 'Discover how I audit and build systems',
      },
      {
        label: "I'm from an NGO / Organization",
        description: 'Explore my community leadership work',
      },
      {
        label: "I'm Just Curious",
        description: 'Try the hidden terminal Easter egg',
      },
    ],
  },
  thesis: {
    eyebrow: 'The Thesis',
    heading: 'Most people build technology for technology’s sake.',
    headingAccent: 'I build to re-engineer flawed systems.',
    badges: {
      law: 'DEUG in Law',
      ai: 'AI Engineering',
      ethics: 'Ethical Systems',
    },
    paragraphOne:
      'My journey is not typical. I did not start with a computer science degree. I started with a DEUG in Law, a deep immersion in community leadership, and a stubborn need to understand why broken systems keep producing the same outcomes.',
    paragraphTwoBefore:
      'That non-linear path gave me an unfair advantage: I approach every challenge — whether it is managing an agency, formulating a roadmap for a sports professional, or writing a database schema — with the same question:',
    paragraphTwoBold:
      'Where is the structural inefficiency, and how do we re-engineer it?',
    paragraphThree:
      'I leverage modern AI tools not as shortcuts, but as amplifiers for structured, deep work. The Law + AI engineering intersection is where I do my most important thinking: AI governance, ethical systems, and technology that remains accountable to the people it serves.',
    principles: [
      {
        title: 'Law & Structure',
        description:
          'My DEUG in Law taught me to see the world as a network of rules and relationships. I do not just write code; I design systems that govern how data, users, and processes interact.',
      },
      {
        title: 'AI & Execution',
        description:
          'Ideas are cheap. I use modern AI-assisted development tools to prototype, refactor, and deploy functional solutions. Technology is the hammer; systems thinking is the blueprint.',
      },
      {
        title: 'AI Governance & Ethical Systems',
        description:
          'The most important engineering question is not “can we build it?” but “what behavior does this system make rational over time?” I bring legal reasoning, accountability, and ethical design into AI architecture.',
      },
    ],
  },
  how: {
    eyebrow: 'Methodology',
    title: 'How I Work',
    description:
      'Every project follows the same disciplined process — from understanding the problem to measuring the results.',
    stepLabel: (step: number) => `STEP ${String(step).padStart(2, '0')}`,
    steps: [
      {
        title: 'Diagnose',
        description:
          'I start by deeply understanding the existing system and identifying the root structural inefficiency — not just the symptoms.',
      },
      {
        title: 'Architect',
        description:
          'I design a solution blueprint informed by legal thinking (rules & governance), systems theory, and real-world constraints.',
      },
      {
        title: 'Build',
        description:
          'Using AI-assisted development tools, I rapidly prototype and iterate. Technology is the tool; the architecture is what matters.',
      },
      {
        title: 'Measure',
        description:
          'Every system I build has a measurable outcome. If you can’t measure the impact, you didn’t solve the problem.',
      },
    ],
  },
  impact: {
    eyebrow: 'Moussab Ecosystem',
    title: 'One operator. Three systems of impact.',
    description:
      'My work is not a list of unrelated projects. It is an ecosystem: technology products, advisory structures, and live ventures that reinforce each other.',
    bottleneck: 'The bottleneck',
    system: 'The system',
    result: 'The impact',
    discuss: 'Discuss this work',
    allInitiatives: 'All initiatives',
    initiativesCount: (count: number) =>
      `${count} initiative${count === 1 ? '' : 's'}`,
    filteredCount: (shown: number, total: number) =>
      `${shown} of ${total} initiatives`,
    discussSubject: (title: string) => `Conversation about ${title}`,
    openLive: (title: string) => `Open ${title}`,
  },
  numbers: {
    labels: [
      'Ecosystem Initiatives',
      'Hackathon Award',
      'Leadership Roles',
      'Workshops Led',
    ],
  },
  footprint: {
    organizations: [
      {
        label: 'Global Shapers',
        role: 'World Economic Forum',
      },
      {
        label: 'Les Citoyens',
        role: 'Ambassador, Oriental Region',
      },
    ],
    heading: 'Community Leadership &',
    headingAccent: 'Socio-Economic Impact',
    intro:
      'My work extends far beyond code. As Curator for the WEF Oujda Hub and Ambassador for "Les Citoyens", I lead youth programs, incubate social enterprise ideas, and drive ground-level impact.',
    roles: [
      {
        title: 'Curator, WEF Oujda Hub',
        description:
          'Leading a team of exceptional youth to drive dialogue, action, and change at the local level while connecting with a global network.',
      },
      {
        title: 'Ambassador, Les Citoyens',
        description:
          'Representing the Oriental region to foster civic engagement, youth empowerment, and community building initiatives across Morocco.',
      },
      {
        title: 'Mentorship & Workshops (RallyIA)',
        description:
          'Experienced in leading hands-on workshops like RallyIA Future Lab, mentoring teams on problem formulation and AI integration for future scenarios.',
      },
    ],
    quote:
      '“Shaping the future through local action and global perspective.”',
  },
  field: {
    eyebrow: 'Field Impact',
    title: 'The work beyond the screen.',
    description:
      'Workshops, campus programs, community initiatives, and live experiences — the ground-level work that keeps the systems honest.',
    sideNote:
      'A visual record of the rooms, teams, and events behind the ecosystem.',
    frameLabel: 'Field frame',
  },
  languages: {
    eyebrow: 'Global Reach',
    title: 'Languages',
    items: [
      { name: 'Arabic', level: 'Native' },
      { name: 'French', level: 'Fluent' },
      { name: 'English', level: 'Professional' },
      { name: 'Spanish', level: 'Intermediate' },
    ],
  },
  testimonials: {
    eyebrow: 'Social Proof',
    title: 'What People Say',
    description:
      'Feedback and testimonials from project partners, community members, and event judges.',
    items: [
      {
        text: 'Moussab doesn’t just build software — he rethinks the entire system. His approach to the Umrah management project saved us weeks of work.',
        author: 'Kamal El Filali',
        role: 'Operations Director, Oriental Travel Services',
        relationship: 'Project Collaboration',
      },
      {
        text: 'His leadership at the Oujda Hub brought a new level of energy and strategic clarity. He connects the dots between tech and community impact like no one else.',
        author: 'Sofia Benani',
        role: 'Regional Coordinator, Global Shapers Community',
        relationship: 'Global Shapers',
      },
      {
        text: 'During Ramadan IA, Moussab’s team stood out because they didn’t just build a prototype — they built something that actually solves a real problem for farmers.',
        author: 'Dr. Yassine Alami',
        role: 'AI Architect & Hackathon Judge',
        relationship: 'Hackathon Judge / Peer',
      },
    ],
  },
  labPreview: {
    eyebrow: 'The Lab / Free Vault',
    title: 'Free systems. Open thinking.',
    description:
      'Frameworks, book and film breakdowns, and startup ideas — published openly to build capability in Morocco and the Arab world.',
    cta: 'Enter the Lab',
    openResource: 'Open resource',
  },
  insightsPreview: {
    eyebrow: 'Insights',
    title: 'Latest Thinking',
    viewAll: 'View all insights',
    read: 'Read',
  },
  collaborate: {
    eyebrow: "Let's Build Together",
    title: 'Collaboration Pathways',
    description:
      'I don’t just take on "gigs". I partner with organizations and individuals who want to re-engineer their systems for massive impact.',
    pathways: [
      {
        title: 'Strategic Partnership',
        target: 'For Global Organizations & NGOs',
        description:
          'Looking for a curator or strategic partner to bridge high-level policy with ground-level socio-economic execution? Let’s align our objectives.',
        action: 'Initiate Dialogue',
      },
      {
        title: 'AI & Systems Consulting',
        target: 'For Startups & Enterprise',
        description:
          'Is your current operational system chaotic? I audit structural inefficiencies and build AI-assisted tools to streamline your workflows.',
        action: 'Request Audit',
      },
      {
        title: 'Speaking & Workshops',
        target: 'For Conferences & Hubs',
        description:
          'I conduct hands-on workshops on AI integration, problem formulation, and the philosophy of technology for future scenarios.',
        action: 'Book a Session',
      },
    ],
    links: {
      linkedin: 'LinkedIn',
      instagram: 'Instagram',
      phone: 'Phone',
      github: 'GitHub',
      email: 'Email',
      lab: 'The Lab',
      card: 'Digital Card',
    },
    copyright: (year: number) =>
      `© ${year} Moussab Fatmi. All systems operational.`,
  },
  now: {
    seoTitle: 'Now — Moussab Fatmi',
    seoDescription:
      'What Moussab Fatmi is building, reading, and focused on right now: Al-Safir, Hexagon Studio, Al-Khabir AI, and community leadership.',
    lastUpdatedLabel: 'Last updated',
    lastUpdated: 'December 2026',
    title: 'What I’m Doing Now',
    intro: {
      before: 'This is my ',
      link: '/now page',
      after: '. It’s a living snapshot of what occupies my time and mind right now.',
    },
    building: {
      title: '🔨 Currently Building',
      items: [
        {
          strong: 'Hexagon Studio',
          before:
            ' — Founder & Full-Stack Systems Builder of a live social deduction entertainment platform (',
          linkLabel: 'mafia.moussab.com',
          linkHref: 'https://mafia.moussab.com',
          after:
            ') for Mafia/Murder Mystery events in Oujda, Morocco. Engineering single-page Next.js/Supabase booking flows, automated capacity controls, real-time admin manifests, and ecosystem expansion into custom game IP and corporate memberships.',
        },
        {
          strong: 'Al-Safir',
          before:
            ' — Building and scaling a specialized Hajj & Umrah agency management B2B SaaS platform (',
          linkLabel: 'safir.moussab.com',
          linkHref: 'https://safir.moussab.com',
          after:
            ') featuring offline-first PWA field headcount, auto-rooming algorithms, and family financial ledgers.',
        },
        {
          strong: 'Al-Khabir AI',
          before:
            ' — Iterating on the voice interface and expanding the agricultural data sources for broader Moroccan coverage.',
          linkLabel: '',
          linkHref: '',
          after: '',
        },
        {
          strong: 'moussab.com',
          before:
            ' — Rebuilt as the Moussab Ecosystem, with the ',
          linkLabel: 'Lab / Free Vault',
          linkHref: '/lab',
          after: ' and a direct GitHub publishing studio.',
        },
      ],
    },
    reading: {
      title: '📚 Currently Reading',
      items: [
        {
          strong: 'Thinking in Systems: A Primer',
          before:
            ' by Donella H. Meadows — understanding system structures, feedback loops, and how to find leverage points for change.',
          linkLabel: '',
          linkHref: '',
          after: '',
        },
      ],
    },
    focus: {
      title: '🎯 Focus Areas This Quarter',
      items: [
        'Expanding the Global Shapers Oujda Hub initiatives and driving the community action plan.',
        'Deepening my work with Les Citoyens as Ambassador for the Oriental Region.',
        'Preparing workshop content for the next RallyIA session.',
      ],
    },
    location: {
      title: '📍 Location & Availability',
      basedInLabel: 'Based in:',
      basedIn: 'Oujda, Morocco',
      openToLabel: 'Open to:',
      openTo:
        'Remote collaboration, consulting, and speaking engagements worldwide.',
      contact: 'Reach out → contact@moussab.com',
    },
    backHome: '← Back to Home',
  },
  insightsPage: {
    seoTitle: 'Insights — Moussab Fatmi',
    seoDescription:
      'Essays on AI, systems thinking, community leadership, and building technology that actually matters.',
    title: 'Insights',
    description:
      'Thoughts on AI, systems thinking, community leadership, and building technology that actually matters.',
    freeVault: 'Free Vault',
    read: 'Read',
  },
  insightArticle: {
    allInsights: 'All Insights',
    share: 'Share',
    ctaTitle: 'Want to discuss this further?',
    ctaText:
      'I’m always open to conversations about AI, systems thinking, and impactful technology.',
    ctaButton: 'Start a Conversation',
    backHome: '← Back to Home',
    seoSuffix: 'Insights',
  },
  labPage: {
    seoTitle: 'The Lab / Free Vault — Moussab Fatmi',
    seoDescription:
      'Free frameworks, book and film systems breakdowns, and open startup ideas for builders in Morocco and the Arab world.',
    eyebrow: 'The Lab / Free Vault',
    title: 'Free systems for people who build.',
    description:
      'A public vault of frameworks, breakdowns, and project ideas. No paywall, no email gate. Take what is useful, adapt it, and build something that matters.',
    allResources: 'All resources',
    searchPlaceholder: 'Search the vault...',
    searchLabel: 'Search the vault',
    openResource: 'Open resource',
    noResults: 'No resources match that search yet.',
    clearFilters: 'Clear filters',
    requestTitle: 'Want a resource on a specific problem?',
    requestText:
      'The Lab grows from real questions. Send the workflow, decision, or system you are trying to figure out.',
    requestCta: 'Request a resource',
    resourcesCount: (count: number) =>
      `${count} resource${count === 1 ? '' : 's'}`,
    filteredCount: (shown: number, total: number) =>
      `${shown} of ${total} resources`,
  },
  labItem: {
    back: 'The Lab / Free Vault',
    share: 'Share',
    useResource: 'Use this resource',
    useResourceText: 'Open the companion file or external reference.',
    download: 'Download',
    openReference: 'Open reference',
    ctaTitle: 'Building something with this?',
    ctaText:
      'I am always interested in how these frameworks are applied in the real world.',
    ctaButton: 'Start a conversation',
    backLab: '← Back to the Lab',
    seoSuffix: 'The Lab',
  },
  notFound: {
    seoTitle: 'Page not found — Moussab Fatmi',
    seoDescription: 'The page you are looking for does not exist.',
    code: '404',
    title: 'This page is not part of the system.',
    description:
      'The route may have moved, or the link may be incomplete. Start from the home page and use the ecosystem navigation.',
    backHome: 'Back to home',
  },
  seo: {
    homeTitle: 'Moussab Fatmi | Systems Thinker & AI Builder',
    homeDescription:
      'I build AI-powered systems and the structures around them — software, advisory programs, and live ventures that solve real problems in Africa and the Arab World.',
  },
  common: {
    backHome: '← Back to Home',
    share: 'Share',
    shareCopied: 'Link copied to clipboard!',
    read: 'Read',
    nothingHere: 'Nothing here yet.',
    open: 'Open',
  },
};

export const copy = { en };

export type SiteCopy = typeof en;

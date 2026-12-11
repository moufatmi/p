export type FieldImpactItem = {
  id: string;
  title: string;
  context: string;
  location: string;
  year: string;
  image?: string;
  tone: 'blue' | 'emerald' | 'amber' | 'rose' | 'indigo' | 'purple';
};

export const FIELD_IMPACT: FieldImpactItem[] = [
  {
    id: 'global-shapers',
    title: 'Global Shapers Oujda Hub',
    context: 'Curator — local action, global perspective',
    location: 'Oujda, Morocco',
    year: '2026',
    tone: 'blue',
  },
  {
    id: 'rallyia',
    title: 'RallyIA Future Lab',
    context: 'AI problem-formulation workshops',
    location: 'Oriental Region',
    year: '2025',
    tone: 'emerald',
  },
  {
    id: 'les-citoyens',
    title: 'Les Citoyens',
    context: 'Ambassador — civic engagement & youth empowerment',
    location: 'Oriental Region',
    year: '2025',
    tone: 'amber',
  },
  {
    id: 'hexagon-live',
    title: 'Hexagon Studio',
    context: 'Live social deduction experiences',
    location: 'Oujda, Morocco',
    year: '2026',
    tone: 'indigo',
  },
  {
    id: 'ai-governance',
    title: 'AI Governance Talks',
    context: 'Law, ethics, and accountable systems',
    location: 'Universities & hubs',
    year: '2026',
    tone: 'purple',
  },
];

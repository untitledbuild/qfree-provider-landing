export interface Plan {
  id: 'basic' | 'premium' | 'premium-plus';
  name: string;
  price: string;
  period: string;
  /** Small label beside the name; empty for none. */
  chip: string;
  tagline: string;
  features: string[];
  cta: string;
  /** The recommended plan: ink border. */
  featured?: boolean;
  /** Not yet available; CTA joins a waitlist. */
  comingSoon?: boolean;
}

export const plans: Plan[] = [
  {
    id: 'basic',
    name: 'Basic',
    price: '₹0',
    period: '/month',
    chip: '',
    tagline: 'One doctor’s OPD online.',
    features: [
      'Online booking and queue management',
      'Your page at qfree.health/your‑clinic',
      '1 doctor seat',
      'Core features',
    ],
    cta: 'Start on Basic',
  },
  {
    id: 'premium',
    name: 'Premium',
    price: '₹1,499',
    period: '/month',
    chip: 'Recommended',
    tagline: 'The whole clinic on one system.',
    features: [
      'Unlimited doctors and features, within fair use',
      'Hybrid queue: walk‑in, phone and online in one list',
      'Doctor’s web and mobile app',
      'Your own address, like yourclinic.qfree.health',
    ],
    cta: 'Talk to us',
    featured: true,
  },
  {
    id: 'premium-plus',
    name: 'Premium+',
    price: '₹4,999',
    period: '/month',
    chip: 'Coming soon',
    tagline: 'Premium, plus your own web presence.',
    features: [
      'Everything in Premium',
      'Your own domain, set up and managed by us',
      'A clinic website; static sites usually cost nothing extra',
      'Analytics and business insights',
    ],
    cta: 'Join the waitlist',
    comingSoon: true,
  },
];

/** Shown under the tiers; true on every plan. */
export const everyPlan: string[] = [
  'Setup and training at your clinic, included',
  'No commission on your consultation fee',
  'Walk‑in and phone patients, included',
];

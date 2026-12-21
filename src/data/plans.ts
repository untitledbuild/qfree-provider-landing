export interface Plan {
  id: 'basic' | 'premium' | 'premium-plus';
  name: string;
  price: string;
  period: string;
  chip: string;
  tagline: string;
  features: string[];
  cta: string;
  /** Visually emphasised (dark card). */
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
    chip: 'Free for one doctor',
    tagline: 'The essentials to take your OPD online.',
    features: [
      'Online booking and queue management',
      'Your own booking page at qfree.health/your‑clinic',
      '1 doctor seat',
      'Core features',
    ],
    cta: 'Start free',
  },
  {
    id: 'premium',
    name: 'Premium',
    price: '₹1,499',
    period: '/month',
    chip: 'Most clinics',
    tagline: 'Everything in Basic, without the limits.',
    features: [
      'No limit on doctors or features, within a fair‑use policy',
      'Hybrid queue: walk‑in, phone and online patients in one list',
      'Doctor’s web and mobile app',
      'Your clinic’s own address, like yourclinic.qfree.health',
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
    tagline: 'Everything in Premium, plus your own web presence.',
    features: [
      'Everything in Premium',
      'Your own domain, set up and managed by us',
      'Digital presence management',
      'A clinic website, static or dynamic. Static sites usually cost nothing extra; complex builds are quoted.',
      'Analytics and business insights',
    ],
    cta: 'Join the waitlist',
    comingSoon: true,
  },
];

/** Shown under the tiers; true on every plan. */
export const everyPlan: { label: string; value: string }[] = [
  { label: 'Joining, setup and training', value: 'Free' },
  { label: 'Commission on your consultation fee', value: 'None' },
  { label: 'Walk‑in and phone patients', value: 'No extra charge' },
];

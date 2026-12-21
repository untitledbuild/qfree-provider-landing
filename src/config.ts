/**
 * Site-wide constants. Everything that is likely to change after launch
 * (contact details, sign-in URL, pilot seats) lives here.
 */
export const site = {
  name: 'qFree',
  audience: 'for clinics',
  url: 'https://join.qfree.health',
  title: 'qFree for clinics · Online appointments for your clinic',
  description:
    'Patients book a serial from home and arrive near their turn. Your clinic gets a front-desk app, patient reminders and analytics, with no commission on your consultation fee.',
  company: 'QFree LLP',
  location: 'Nagaon, Assam',
  email: 'hello@untitledbuild.com',
  /** Digits only (E.164 without "+"), used to build wa.me links. */
  whatsappNumber: '917002430726',
  whatsappDisplay: '+91 70024 30726',
  /** TODO: point at the clinic web app once it has a public URL. */
  signInUrl: '#',
  /** Number of pilot clinics shown in the pricing banner (sketch says 10–20). */
  pilotSeats: 20,
  towns: ['Nagaon', 'Hojai', 'Other'],
  doctorCounts: ['1', '2', '3', '4', '5+'],
  copyrightYear: 2026,
} as const;

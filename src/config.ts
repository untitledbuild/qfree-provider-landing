/**
 * Site-wide constants. Everything that is likely to change after launch
 * (contact details, sign-in URL, pilot seats) lives here.
 */
export const site = {
  name: 'qFree',
  audience: 'for clinics',
  url: 'https://join.qfree.health',
  title: 'qFree for clinics · Quick for your patients, chaos‑free for your clinic',
  description:
    'qFree runs every doctor’s sessions, morning to evening, with buffers for walk‑ins and no‑shows. Patients book and can pay ahead; one desk runs all the rooms from one list. Set up at your clinic by our team in Nagaon and Hojai.',
  company: 'QFree LLP',
  location: 'Nagaon, Assam',
  email: 'business@qfree.health',
  /** Digits only (E.164 without "+"), used to build wa.me links. */
  whatsappNumber: '917002430726',
  whatsappDisplay: '+91 70024 30726',
  /** TODO: point at the clinic web app once it has a public URL. */
  signInUrl: '#',
  /** Number of pilot clinics shown in the plans section (sketch says 10–20). */
  pilotSeats: 20,
  towns: ['Nagaon', 'Hojai', 'Other'],
  doctorCounts: ['1', '2', '3', '4', '5+'],
  copyrightYear: 2026,
} as const;

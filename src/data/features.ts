/** Platform tiles. `screen` picks the mock screen rendered in Platform.astro. */
export type Screen = 'analytics' | 'reminders' | 'schedule' | 'bookingPage' | 'deskQueue' | 'local';

export interface Feature {
  screen: Screen;
  title: string;
  body: string;
}

export const features: Feature[] = [
  { screen: 'analytics', title: 'Clinic analytics', body: 'Patients per doctor, busiest hours, no‑shows.' },
  { screen: 'reminders', title: 'Reminders and live updates', body: 'By SMS, so nobody rings your desk.' },
  { screen: 'schedule', title: 'Schedule changes in one tap', body: 'Every booked patient is told.' },
  { screen: 'bookingPage', title: 'Your clinic’s booking page', body: 'Your own address for patients to book.' },
  { screen: 'deskQueue', title: 'Front‑desk app', body: 'Runs on any phone or tablet at the desk.' },
  { screen: 'local', title: 'Set up and supported locally', body: 'Our team in Nagaon and Hojai.' },
];

export interface Principle {
  title: string;
  body: string;
}

export const principles: Principle[] = [
  { title: 'No ratings. No reviews.', body: 'Your doctors are never scored by strangers.' },
  { title: 'Nobody pays to be shown first.', body: 'Patients find you by distance and availability.' },
  { title: 'Your patients stay yours.', body: 'We never point them to another clinic or sell their details.' },
  { title: 'You set the rules.', body: 'Fees, hours, serials: your clinic, your call.' },
];

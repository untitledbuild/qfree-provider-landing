import type { Tone } from './steps';
import FrontDesk from '../assets/icons/front-desk.svg';
import Analytics from '../assets/icons/analytics.svg';
import Reminders from '../assets/icons/reminders.svg';
import Leave from '../assets/icons/leave.svg';
import ClinicPage from '../assets/icons/clinic-page.svg';
import Support from '../assets/icons/support.svg';

export interface Feature {
  title: string;
  body: string;
  tone: Tone;
  icon: typeof FrontDesk;
}

export const features: Feature[] = [
  {
    title: 'Front‑desk app',
    body: 'One list for online, phone and walk‑in patients, on the phone or computer your desk already uses.',
    tone: 'mint',
    icon: FrontDesk,
  },
  {
    title: 'Clinic analytics',
    body: 'Patients per doctor, online, phone and walk‑in, your busiest days and hours, and no‑shows. Plan staff and OPD hours from real numbers.',
    tone: 'sky',
    icon: Analytics,
  },
  {
    title: 'Reminders and updates',
    body: 'Patients get SMS reminders and live updates on the running serial, without your staff picking up the phone.',
    tone: 'sand',
    icon: Reminders,
  },
  {
    title: 'Leave in one tap',
    body: 'Take a day off or add an extra one. We inform every booked patient and handle their refunds.',
    tone: 'lilac',
    icon: Leave,
  },
  {
    title: 'Your clinic page',
    body: 'Doctors, specialities, fees and timings on the qFree app and website, plus a QR poster for reception.',
    tone: 'surface',
    icon: ClinicPage,
  },
  {
    title: 'Setup and local support',
    body: 'Our Nagaon team sets you up at the clinic, trains your desk and stays a phone call away.',
    tone: 'mint',
    icon: Support,
  },
];

export interface Principle {
  title: string;
  body: string;
}

export const principles: Principle[] = [
  {
    title: 'No ratings, no reviews',
    body: 'Patients see your doctors, specialities, languages and open serials. Nobody scores your clinic.',
  },
  {
    title: 'Nobody pays to be shown first',
    body: 'There are no sponsored spots. Patients see doctors by distance and availability.',
  },
  {
    title: 'Your patients stay yours',
    body: 'We never point your patients to another clinic, and we never sell their details.',
  },
  {
    title: 'You set the rules',
    body: 'Hours, online share, fees and prepayment are your call, doctor by doctor.',
  },
];

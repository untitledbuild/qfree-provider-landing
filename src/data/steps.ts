import type { ImageMetadata } from 'astro';
import stepOpen from '../assets/img/step-open.jpg';
import stepBook from '../assets/img/step-book.jpg';
import stepDesk from '../assets/img/step-desk.jpg';

export type Tone = 'mint' | 'sky' | 'sand' | 'lilac' | 'surface';

export interface Step {
  title: string;
  body: string;
  tone: Tone;
  image: ImageMetadata;
  alt: string;
  /** object-position that reproduces the Figma crop inside the 357px square. */
  position: string;
}

export const howItWorks: Step[] = [
  {
    title: 'You open your OPD',
    body: 'Set your days, hours and fee. Choose how many serials go online and keep the rest for walk‑ins.',
    tone: 'sky',
    image: stepOpen,
    alt: 'A doctor at her desk setting up her clinic hours on a phone',
    position: '50% 50%',
  },
  {
    title: 'Patients book from home',
    body: 'On the app, the website or WhatsApp. They get an estimated time and leave home when it’s close.',
    tone: 'sand',
    image: stepBook,
    alt: 'A family at home booking a clinic serial on a phone',
    position: '46% 50%',
  },
  {
    title: 'Your desk calls next',
    body: 'One tap moves the queue. qFree updates the patients after them, so nobody crowds the corridor.',
    tone: 'lilac',
    image: stepDesk,
    alt: 'A receptionist at a clinic front desk calling the next patient',
    position: '26% 50%',
  },
];

export interface SetupStage {
  label: string;
  title: string;
  body: string;
}

export const setupStages: SetupStage[] = [
  {
    label: 'First call',
    title: 'Tell us about your clinic',
    body: 'Doctors, days, fees and how you handle walk‑ins today.',
  },
  {
    label: 'At your clinic',
    title: 'We set it up together',
    body: 'Your schedule goes in, and your front desk gets a walkthrough on the device they already use.',
  },
  {
    label: 'Going live',
    title: 'Patients start booking',
    body: 'You get a QR poster for reception and a link to share. Your clinic shows up in the qFree app.',
  },
];

export interface ContactStep {
  title: string;
  body: string;
}

export const contactSteps: ContactStep[] = [
  { title: 'We call you', body: 'Usually within a day, at a time that suits your OPD.' },
  { title: 'We visit your clinic', body: 'Your doctors, hours and fees go in, and your desk gets trained.' },
  { title: 'Patients start booking', body: 'You get a QR poster for reception and a link to share.' },
];

/** The two value pillars: what patients get, and what the clinic gets. */
export interface Pillar {
  eyebrow: string;
  title: string;
  body: string;
  points: string[];
}

export const pillars: Pillar[] = [
  {
    eyebrow: 'For your patients',
    title: 'They get their morning back.',
    body: 'They book a serial from home, are told when to leave, and arrive near their turn.',
    points: ['Book from home', 'Told when to leave', 'Seen near their time'],
  },
  {
    eyebrow: 'For your clinic',
    title: 'One list runs the day.',
    body: 'Online, phone and walk‑in patients in one queue. One tap calls the next and tells everyone behind.',
    points: ['One queue', 'No corridor crowd', 'Numbers at day’s end'],
  },
];

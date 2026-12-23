/** The three problems qFree takes off a clinic: named the way an owner would name them. */
export interface Problem {
  eyebrow: string;
  title: string;
  body: string;
  points: string[];
  illo: 'operations' | 'service' | 'decisions';
}

export const problems: Problem[] = [
  {
    eyebrow: 'Operations overhead',
    title: 'One list runs the day.',
    body: 'No confirmation calls, no paper register, no names shouted down a corridor. Each session is a batch of serials with buffers built in, so walk‑ins and no‑shows don’t break the day.',
    points: ['Sessions with buffers', 'One list for every source', 'One tap to call the next'],
    illo: 'operations',
  },
  {
    eyebrow: 'Patient service',
    title: 'Patients get their morning back.',
    body: 'They book a serial for a session, pay online if they like, and are told when to leave. A short consultation stops costing a whole morning.',
    points: ['Book and can pay ahead', 'Told when to leave', 'Seen near their time'],
    illo: 'service',
  },
  {
    eyebrow: 'Business decisions',
    title: 'Run the clinic on numbers.',
    body: 'Patients per doctor, session fill, no‑shows, payments. See tomorrow’s bookings today, and which sessions to open or close.',
    points: ['Patients per doctor', 'Session fill', 'No‑shows', 'Payments'],
    illo: 'decisions',
  },
];

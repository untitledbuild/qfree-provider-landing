export interface Step {
  title: string;
  body: string;
}

/** The three "How it works" steps; each is paired with a spot illustration in HowItWorks.astro. */
export const howItWorks: Step[] = [
  { title: 'Set your sessions', body: 'Morning, afternoon, evening. Serials per session, and buffers for walk‑ins.' },
  { title: 'Patients book and can pay ahead', body: 'App, website or WhatsApp. A serial, a time, a receipt.' },
  { title: 'Your desk calls the next', body: 'One tap. Everyone behind is told to leave now.' },
];

/** The set-up strip. */
export const setupStages: Step[] = [
  { title: 'We visit your clinic', body: 'Doctors, days and fees go in.' },
  { title: 'We set up and train your desk', body: 'On the phone or computer they already use.' },
  { title: 'You go live, we stay reachable', body: 'A QR poster for reception and a link to share.' },
];

/** What happens after the contact form. */
export const contactSteps: Step[] = [
  { title: 'We call you', body: 'Usually within a working day.' },
  { title: 'We visit', body: 'Your schedule goes in and your desk gets trained.' },
  { title: 'You go live', body: 'Patients start booking from home.' },
];

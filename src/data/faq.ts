export interface FaqItem {
  question: string;
  answer: string;
}

/**
 * Q1 is from the Figma design (answer reworded for the subscription model).
 * Q2–Q6 were collapsed in the design; their answers are drafted from the
 * page's own copy and should be reviewed before launch.
 */
export const faq: FaqItem[] = [
  {
    question: 'Does qFree take a share of my consultation fee?',
    answer:
      'No. Your fee reaches you in full. qFree is paid through a flat monthly plan, and the Basic plan is free.',
  },
  {
    question: 'Will online bookings push out my walk‑in patients?',
    answer:
      'No. You choose how many serials go online and keep the rest for walk‑ins. Your desk sees online, phone and walk‑in patients in one list and calls them in order.',
  },
  {
    question: 'My receptionist isn’t comfortable with computers.',
    answer:
      'That’s fine. Our team sets everything up at your clinic and trains your desk on the phone or computer they already use. Moving the queue is one tap, and we stay a phone call away.',
  },
  {
    question: 'What happens if I can’t come or I’m running late?',
    answer:
      'Mark a day off or shift your hours in one tap. qFree informs every booked patient, updates their estimated time and handles any refunds.',
  },
  {
    question: 'Do patients need a smartphone?',
    answer:
      'No. Patients can book on the qFree app, the website or WhatsApp, and your desk can add phone and walk‑in patients to the same queue. Reminders go out as SMS.',
  },
  {
    question: 'Who can see my patients’ details?',
    answer:
      'Only your clinic. We never show your patients to another clinic, and we never sell their details.',
  },
];

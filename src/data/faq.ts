export interface FaqItem {
  question: string;
  answer: string;
}

/**
 * Q1 (walk‑ins) and the fee question come from the Figma design; the others
 * were collapsed in the design and are drafted from the page's own copy.
 * Operational questions first; the fee question last.
 */
export const faq: FaqItem[] = [
  {
    question: 'Will online bookings push out my walk‑in patients?',
    answer:
      'No. You choose how many serials go online and keep the rest for walk‑ins. Your desk sees online, phone and walk‑in patients in one list and calls them in order.',
  },
  {
    question: 'My receptionist isn’t comfortable with computers.',
    answer:
      'That’s fine. We set everything up at your clinic and train your desk on the phone or computer they already use. Moving the queue is one tap, and we stay a call away.',
  },
  {
    question: 'What happens if a doctor can’t come or is running late?',
    answer:
      'Mark a day off or shift the hours in one tap. qFree tells every booked patient, updates their time and handles refunds. Nobody at the desk makes the calls.',
  },
  {
    question: 'Do patients need a smartphone?',
    answer:
      'No. Patients can book on the app, the website or WhatsApp, and your desk adds phone and walk‑in patients to the same queue. Reminders go out as SMS.',
  },
  {
    question: 'Can patients pay online?',
    answer:
      'Yes. Patients can pay the consultation fee when they book, and your desk sees who has paid before they arrive. Paying at the counter still works.',
  },
  {
    question: 'Who can see my patients’ details?',
    answer: 'Only your clinic. We never show your patients to another clinic, and we never sell their details.',
  },
  {
    question: 'Does qFree take a share of my consultation fee?',
    answer: 'No. Your fee reaches you in full. qFree is paid through a flat monthly plan, and Basic is free.',
  },
];

/**
 * Sample data for the mock product screens. Everything here is fictional
 * and illustrative: names, doctors, serials, times and counts. Change it
 * freely; no copy elsewhere depends on these values.
 */
export const clinic = {
  doctor: 'Dr. R. Barua',
  speciality: 'General physician',
  town: 'Nagaon',
  session: 'Morning OPD',
  hours: '9:00 – 12:00',
  date: 'Tue 23 Dec',
  nextDate: 'Wed 24 Dec',
  bookingUrl: 'qfree.health/dr-r-barua',
} as const;

export type Source = 'App' | 'Phone' | 'Walk‑in';
export type Status = 'Arrived' | 'On the way' | 'Notified';

export interface QueueRow {
  serial: number;
  name: string;
  source: Source;
  status: Status;
}

export const queue = {
  nowServing: 14,
  room: 'Room 2',
  inQueue: 18,
  rows: [
    { serial: 15, name: 'Priyanka Das', source: 'App', status: 'Arrived' },
    { serial: 16, name: 'Md. Rafiqul Islam', source: 'Phone', status: 'On the way' },
    { serial: 17, name: 'Jyotirmoy Saikia', source: 'Walk‑in', status: 'Arrived' },
    { serial: 18, name: 'Nabanita Bora', source: 'App', status: 'Notified' },
    { serial: 19, name: 'Hiren Deka', source: 'App', status: 'Notified' },
  ] as QueueRow[],
};

export const patient = {
  serial: 18,
  nowServing: 14,
  ahead: 4,
  leaveBy: '10:20',
  time: '9:52',
};

export const rules = {
  days: [
    { d: 'M', on: true },
    { d: 'T', on: true },
    { d: 'W', on: true },
    { d: 'T', on: true },
    { d: 'F', on: true },
    { d: 'S', on: true },
    { d: 'S', on: false },
  ],
  perSession: 32,
  online: 24,
  walkIn: 8,
};

export const analytics = {
  today: 86,
  walkIns: 23,
  noShows: 4,
  byHour: [
    { h: '9', v: 52 },
    { h: '10', v: 84 },
    { h: '11', v: 100, peak: true },
    { h: '12', v: 70 },
    { h: '5', v: 38 },
    { h: '6', v: 64 },
    { h: '7', v: 46 },
  ],
  byDoctor: [
    { name: 'Dr. R. Barua', count: 41, v: 100 },
    { name: 'Dr. P. Hazarika', count: 28, v: 68 },
    { name: 'Dr. M. Sarma', count: 17, v: 41 },
  ],
};

export const reminders = [
  { when: 'Yesterday 18:00', text: 'Tomorrow at Dr. R. Barua’s Morning OPD. Your serial is 18.' },
  { when: 'Today 9:40', text: 'Now serving 12. Leave by 10:20.' },
  { when: 'Today 10:05', text: 'Dr. R. Barua is running 20 min late. Your turn is now about 10:40.' },
];

export const schedule = {
  closed: { name: 'Tuesday evening OPD', hours: '5:00 – 8:00', notified: 24 },
  open: { name: 'Wednesday morning OPD', hours: '9:00 – 12:00' },
};

export const bookingPage = {
  nextSerial: 23,
  eta: '10:40',
};

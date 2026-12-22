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

/**
 * The clinic's day for the hero board: every doctor's sessions side by side.
 * Slot codes: s seen, n now serving, b booked online, p paid online,
 * w walk‑in, B buffer, x no‑show, e free. `null` = the doctor is not in.
 */
export interface DoctorDay {
  name: string;
  room: string;
  cells: (string | null)[];
}

export const clinicDay = {
  title: 'Barua Clinic · Tuesday',
  ahead: 'Tomorrow · 58 booked',
  sessions: [
    { name: 'Morning', time: '9 – 12' },
    { name: 'Afternoon', time: '2 – 4' },
    { name: 'Evening', time: '6 – 9' },
  ],
  doctors: [
    { name: 'Dr. R. Barua', room: 'Room 1', cells: ['ssssxsnpbB', 'ppbpBbpebe', 'pbeBpeebee'] },
    { name: 'Dr. P. Hazarika', room: 'Room 2', cells: ['ssswssxsnp', null, 'ppbbpBbpeb'] },
    { name: 'Dr. M. Sarma', room: 'Room 3', cells: [null, 'pbpbbBbeee', 'pbbeBeeeee'] },
  ] as DoctorDay[],
};

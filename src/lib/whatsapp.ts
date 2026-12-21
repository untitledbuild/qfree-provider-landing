import { site } from '../config';

/** Build a wa.me deep link with a prefilled message. Safe for SSR and the browser. */
export function whatsappLink(message: string): string {
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

/** Generic "WhatsApp us" link used by the FAQ and CTA copy. */
export const whatsappGeneral = whatsappLink('Hi qFree, I have a question about qFree for clinics.');

export function callbackMessage(mobile: string): string {
  return `Hi qFree, please call me back about bringing my clinic online.\nMy number: +91 ${mobile}`;
}

export interface LeadFields {
  clinic: string;
  name: string;
  mobile: string;
  town: string;
  doctors: string;
  plan?: string;
}

export function leadMessage(f: LeadFields): string {
  const lines = [
    'Hi qFree, I would like to bring my clinic online.',
    `Clinic: ${f.clinic}`,
    `Name: ${f.name}`,
    `Mobile: +91 ${f.mobile}`,
    `Town: ${f.town}`,
    `Doctors at the clinic: ${f.doctors}`,
  ];
  if (f.plan) lines.push(`Plan: ${f.plan}`);
  return lines.join('\n');
}

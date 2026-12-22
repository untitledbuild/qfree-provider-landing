import { site } from '../config';

/** Build a wa.me deep link with a prefilled message. Safe for SSR and the browser. */
export function whatsappLink(message: string): string {
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

/** Generic "WhatsApp us" link used by the hero, FAQ, contact card and footer. */
export const whatsappGeneral = whatsappLink('Hi qFree, I’d like to know more about qFree for my clinic.');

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
    'Hi qFree, I’d like a walkthrough of qFree for my clinic.',
    `Clinic: ${f.clinic}`,
    `Name: ${f.name}`,
    `Mobile: +91 ${f.mobile}`,
    `Town: ${f.town}`,
    `Doctors at the clinic: ${f.doctors}`,
  ];
  if (f.plan) lines.push(`Plan: ${f.plan}`);
  return lines.join('\n');
}

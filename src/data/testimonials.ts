export interface Testimonial {
  id: string;
  quote: string;
  name: string;
  company: string;
  role: string;
  img?: string;
  initials: string;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'airvincible',
    quote: 'Quote pending client approval',
    name: 'Airvincible',
    company: 'Airvincible (BPO)',
    role: 'Operations Leadership',
    initials: 'AV',
  },
  {
    id: 'ekta',
    quote: 'Quote pending client approval',
    name: 'Ekta Enterprises',
    company: 'Ekta Enterprises (FMCG)',
    role: 'Supply Chain Head',
    initials: 'EE',
  },
];


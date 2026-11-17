export interface PricingTier {
  id: string;
  name: string;
  price: string;
  recommended?: boolean;
  includes: string[];
  buttonText: string;
}

export const PRICING_TIERS: PricingTier[] = [
  {
    id: 'basic',
    name: 'Basic',
    price: 'From ₹35,000',
    recommended: false,
    includes: [
      'Written scope and UI design',
      'Responsive build',
      'Deployment and handover notes',
      '7 days bug-fix support',
    ],
    buttonText: 'Book consultation',
  },
  {
    id: 'standard',
    name: 'Standard',
    price: 'From ₹55,000',
    recommended: true,
    includes: [
      'Everything in Basic',
      'Admin dashboard and basic reports',
      'Agreed API integrations',
      '3 change requests',
      '30 days bug-fix support',
    ],
    buttonText: 'Book consultation',
  },
  {
    id: 'premium',
    name: 'Premium',
    price: 'From ₹75,000',
    recommended: false,
    includes: [
      'Everything in Standard',
      'Extra integrations and reporting',
      '7 change requests',
      '60 days bug-fix support',
      '30 days limited maintenance',
    ],
    buttonText: 'Book consultation',
  },
  {
    id: 'custom',
    name: 'Custom platform',
    price: 'Scoped after discovery',
    recommended: false,
    includes: [
      'Roles, tenants and audit trails',
      'CRM and ERP integrations',
      'Data migration',
      'Milestone-based payments',
    ],
    buttonText: 'Request a quote',
  },
];

export const PRICING_FOOTNOTE =
  'Starting prices apply to tightly scoped projects. Hosting, domains, paid APIs, SMS and WhatsApp charges and third-party subscriptions are billed separately. Each proposal lists exact scope, exclusions and acceptance criteria.';


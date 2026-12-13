// Single source of truth for Small Steps HR.
// The human-facing pages, the Agent view, /llms.txt, /llms-full.txt,
// /agent.json and the JSON-LD structured data are all generated from this file.
// Update facts here and every surface stays in sync.

export const business = {
  name: 'Small Steps HR',
  url: 'https://smallsteps-hr.co.uk',
  tagline: 'Flexible, people-first HR support for UK small and medium-sized businesses.',
  summary:
    'Small Steps HR is a UK-based HR consultancy led by Hannah Sanford. It gives startups and SMEs (1–250 employees) outsourced, ACAS-aligned HR support on a monthly retainer or per project — contracts, policies, employee relations, recruitment, performance and people strategy — without hiring a full-time HR team.',
  founder: {
    name: 'Hannah Sanford',
    role: 'Founder & HR Consultant',
    experienceYears: 8,
    linkedin: 'https://www.linkedin.com/in/hannah-sanford-723a07b9/',
  },
  contact: {
    email: 'hannah.sanford@smallsteps-hr.co.uk',
    phoneDisplay: '07583 456256',
    phoneE164: '+447583456256',
    whatsapp: 'https://wa.me/447583456256',
    booking: 'https://calendly.com/hannah-smallsteps-hr/30min',
  },
  areaServed: 'United Kingdom',
  languages: ['English'],
  consultation: {
    length: '30-minute',
    price: 'Free',
    responseTime: 'Within 24 hours',
  },
} as const;

export type Service = {
  id: string;
  title: string;
  short: string;
  description: string;
  features: string[];
};

export const services: Service[] = [
  {
    id: 'hr-compliance-legal-consulting',
    title: 'HR Compliance & Employment Law',
    short: 'Stay compliant with UK employment law and reduce risk.',
    description:
      'Guidance on UK employment law and compliance best practice, with frameworks that minimise legal risk and keep documentation in order.',
    features: [
      'Employment law compliance guidance',
      'Policy development & templates',
      'Workplace safety protocol design',
      'Documentation frameworks',
      'Investigation process design & training',
      'Compliance audit preparation',
    ],
  },
  {
    id: 'talent-acquisition-recruitment',
    title: 'Talent Acquisition & Recruitment',
    short: 'Hire the right people with a repeatable process.',
    description:
      'Recruitment consulting to help you find and attract the right people, with support throughout the hiring process.',
    features: [
      'Executive search strategy',
      'Recruitment process consulting',
      'Employer branding strategy',
      'Interview design & training',
      'Candidate assessment guidance',
      'Hiring best practice & compliance',
    ],
  },
  {
    id: 'performance-management-consulting',
    title: 'Performance Management',
    short: 'Align individual goals with business outcomes.',
    description:
      'Performance frameworks that connect individual goals to business objectives and lift engagement.',
    features: [
      'Goal setting & OKR frameworks',
      'Review process design',
      'Employee development planning',
      'Recognition & reward strategy',
      'Performance improvement support',
    ],
  },
  {
    id: 'employee-benefits-compensation',
    title: 'Benefits & Compensation',
    short: 'Competitive packages that attract and retain talent.',
    description:
      'Design benefits and pay structures that attract and retain people while keeping costs under control.',
    features: [
      'Benefits package design',
      'Compensation benchmarking',
      'Total rewards strategy',
      'Pay structure design',
      'Benefits communication',
    ],
  },
  {
    id: 'hr-strategy-consulting',
    title: 'HR Strategy & Org Design',
    short: 'Turn your people strategy into a competitive edge.',
    description:
      'Strategic HR leadership that aligns your people strategy with business goals — a fractional HR Director without the full-time cost.',
    features: [
      'HR strategic planning',
      'Organisational design & structure',
      'Culture development',
      'Change management',
      'HR process optimisation',
    ],
  },
  {
    id: 'training-development',
    title: 'Training & Development',
    short: 'Grow capable managers and confident teams.',
    description:
      'Training and development programmes that build workforce capability, from onboarding to leadership.',
    features: [
      'Leadership development',
      'Training programme design',
      'Onboarding process design',
      'Mentoring programmes',
      'Career development planning',
    ],
  },
];

export type Plan = {
  id: string;
  name: string;
  pillar: string;
  teamSize: string;
  minEmployees: number;
  maxEmployees: number;
  price: string;
  priceGBP: number;
  priceIsFrom: boolean;
  description: string;
  features: string[];
  featured?: boolean;
};

export const plans: Plan[] = [
  {
    id: 'foundation',
    name: 'Foundation',
    pillar: 'Pillar One',
    teamSize: '1–10 employees',
    minEmployees: 1,
    maxEmployees: 10,
    price: '£350',
    priceGBP: 350,
    priceIsFrom: false,
    description: 'Essential HR foundations to protect your business and support early growth.',
    features: [
      'Up to 3 hours of HR support per month',
      'Contract & policy templates',
      'ACAS-compliant advice',
      'Onboarding basics',
      'Email and phone support',
      'Monthly check-in',
    ],
  },
  {
    id: 'structure',
    name: 'Structure',
    pillar: 'Pillar Two',
    teamSize: '11–30 employees',
    minEmployees: 11,
    maxEmployees: 30,
    price: '£750',
    priceGBP: 750,
    priceIsFrom: false,
    description: 'Build structure, stay compliant and give managers the tools to lead well.',
    features: [
      'Up to 7 hours of HR support per month',
      'Tailored contracts & handbooks',
      'Disciplinary & grievance case support',
      'Recruitment & onboarding processes',
      'Line manager coaching',
      'Employee engagement guidance',
    ],
    featured: true,
  },
  {
    id: 'strategy',
    name: 'Strategy',
    pillar: 'Pillar Three',
    teamSize: '31–250 employees',
    minEmployees: 31,
    maxEmployees: 250,
    price: '£1,250',
    priceGBP: 1250,
    priceIsFrom: true,
    description: 'A strategic HR partnership to scale sustainably, reduce risk and build culture.',
    features: [
      'Up to 12 hours of HR support per month (flexible)',
      'Full HR compliance audit',
      'People strategy & workforce planning',
      'Culture, wellbeing & retention initiatives',
      'Employee relations & complex case management',
      'On-site support (1 day per month)',
      'Performance, development & succession planning',
    ],
  },
];

export const addOns = [
  { name: 'Additional support hours', price: '£100 per hour' },
  { name: 'Individual HR policy', price: '£58 per policy (bundles available)' },
  { name: 'Employment contract', price: '£250' },
  { name: 'HR software implementation & training', price: 'Quote on request' },
  { name: 'Mental health & EDI workshops', price: 'Quote on request' },
  { name: 'Custom projects (TUPE, restructures, redundancy)', price: 'Quote on request' },
];

export const faqs = [
  {
    q: 'Who is Small Steps HR for?',
    a: 'UK startups and small to medium-sized businesses with roughly 1–250 employees that need professional HR support but do not want, or are not ready for, a full-time in-house HR team.',
  },
  {
    q: 'How much does outsourced HR support cost?',
    a: 'Monthly retainers start at £350/month for 1–10 employees, £750/month for 11–30 employees, and from £1,250/month for 31–250 employees. One-off work is also available, for example £250 per employment contract or £58 per policy.',
  },
  {
    q: 'Is the advice compliant with UK employment law?',
    a: 'Yes. Advice follows UK employment law and ACAS codes of practice. For matters needing formal legal representation, Small Steps HR will recommend involving an employment solicitor.',
  },
  {
    q: 'Do I have to sign a long contract?',
    a: 'No. Support is flexible and designed for growing businesses, without hefty long-term commitments. Packages can scale up or down as your team changes.',
  },
  {
    q: 'How do I get started?',
    a: 'Book a free 30-minute consultation. Hannah will review your situation and recommend the right level of support, usually responding within 24 hours.',
  },
];

/** Recommend a plan for a given headcount — used by the Agent view and agent.json. */
export function recommendPlan(employees: number): Plan {
  return plans.find((p) => employees >= p.minEmployees && employees <= p.maxEmployees) ?? plans[plans.length - 1];
}

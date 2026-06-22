import type { PricingPlan } from '@/lib/types'

export const techPlans: PricingPlan[] = [
  {
    tier:        'starter',
    price:       '$500',
    period:      '/project',
    description: 'Launch a polished website or landing page, fast.',
    features: [
      'Custom website design (up to 5 pages)',
      'Mobile-responsive build',
      'Contact form & CMS setup',
      'SEO foundations',
      '1 revision round',
    ],
    cta: 'Get Started',
  },
  {
    tier:        'pro',
    price:       '$1,000',
    period:      '/project',
    description: 'For businesses that need a full web app or SaaS product.',
    features: [
      'Full SaaS or web application build',
      'Custom design system',
      'Auth, payments & third-party integrations',
      'Launch support & handoff',
      'Priority communication throughout',
      '3 revision rounds',
    ],
    cta:      'Get Started',
    featured: true,
  },
  {
    tier:        'enterprise',
    price:       null,
    description: 'Ongoing partnership for businesses with bigger scope.',
    features: [
      'Custom scoped engagement',
      'Dedicated build team',
      'Ongoing maintenance & iterations',
      'Dedicated account manager',
      'NDA & white-label options',
      'Priority turnaround',
    ],
    cta: 'Contact Us',
  },
]

export const aiPlans: PricingPlan[] = [
  {
    tier:        'starter',
    price:       '$50',
    period:      '/mo',
    description: 'Ship your first AI workflows fast.',
    features: [
      '3 pre-built AI workflows',
      '1,000 API calls/mo',
      'Basic model fine-tuning',
      'Email support',
      'Standard latency SLA',
    ],
    cta: 'Get Started',
  },
  {
    tier:        'pro',
    price:       '$100',
    period:      '/mo',
    description: 'For operators scaling intelligence across their stack.',
    features: [
      'Unlimited AI workflows',
      '50,000 API calls/mo',
      'Advanced fine-tuning + RAG',
      'Priority support — 4h SLA',
      'Custom model deployment',
      'Usage analytics dashboard',
    ],
    cta:      'Get Started',
    featured: true,
  },
  {
    tier:        'enterprise',
    price:       null,
    description: 'Private infrastructure. Sovereign data. Executive AI strategy.',
    features: [
      'Private model hosting',
      'Unlimited API calls',
      'Dedicated GPU infrastructure',
      'Custom AI development',
      'Compliance & data sovereignty',
      'Executive AI strategy consult',
    ],
    cta: 'Contact Us',
  },
]

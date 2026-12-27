export type WorkCategory = 'All' | 'Clinic' | 'Food' | 'Photography';

export interface ProjectItem {
  id: string;
  name: string;
  category: Exclude<WorkCategory, 'All'>;
  url: string;
  /** Optional screenshot path/URL. Leave empty to display the clean blue placeholder cover. */
  image?: string;
}

export interface PackagePlan {
  id: 'basic' | 'standard';
  name: string;
  price: number;
  priceDisplay: string;
  badge?: string;
  shortLabel: string;
  summary: string;
  features: { label: string; included: boolean }[];
  renewalNote?: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export type BusinessCategoryId =
  | 'clinic'
  | 'photographer'
  | 'restaurant'
  | 'gym'
  | 'shop'
  | 'general';

export interface CategoryOption {
  id: BusinessCategoryId;
  label: string;
  shortNote: string;
}

export const SITE_CONFIG = {
  brandName: 'Website Guide',
  whatsappNumber: '919905007901',
  whatsappDisplay: '+91 99050 07901',
  email: 'rajveermalhotra039@gmail.com',
  navLinks: [
    { label: 'Our Work', href: '#work' },
    { label: 'Packages', href: '#packages' },
    { label: 'How It Works', href: '#how-it-works' },
    { label: 'Questions', href: '#faq' },
  ],
  hero: {
    headline: 'Your Business, Online in 2 Days',
    subtext:
      'Simple, professional websites for local businesses. Delivery in 2 days after we receive all your details.',
    primaryCta: 'See Our Work',
    secondaryCta: 'View Packages',
    highlights: [
      'Clean mobile-first design',
      'Direct WhatsApp button',
      'Google Map location',
      'Clear one-time setup pricing',
    ],
  },
  workFilters: ['All', 'Clinic', 'Food', 'Photography'] as WorkCategory[],
  projects: [
    {
      id: 'somi-dental-clinic',
      name: 'Somi Dental Clinic',
      category: 'Clinic',
      url: 'https://tooharsh82-ui.github.io/Somi-Dental-/',
      // image: './screenshots/somi-dental.png',
    },
    {
      id: 'mr-chai-wale',
      name: 'Mr Chai Wale',
      category: 'Food',
      url: 'https://tooharsh82-ui.github.io/Mr-Chai-Wale/',
      // image: './screenshots/mr-chai-wale.png',
    },
    {
      id: 'happy-moment-photography',
      name: 'Happy Moment Photography',
      category: 'Photography',
      url: 'https://tooharsh82-ui.github.io/Happy-Moment-Photography-/',
      // image: './screenshots/happy-moment-photography.png',
    },
    {
      id: 'the-smart-films',
      name: 'The Smart Films',
      category: 'Photography',
      url: 'https://tooharsh82-ui.github.io/The-Smart-Films/',
      // image: './screenshots/the-smart-films.png',
    },
  ] as ProjectItem[],
  packages: [
    {
      id: 'basic',
      name: 'Basic',
      price: 2999,
      priceDisplay: '₹2,999',
      shortLabel: 'Static Website',
      summary: 'A clean website link you can share on WhatsApp and with customers.',
      features: [
        { label: '20 photos', included: true },
        { label: '1 video', included: true },
        { label: 'Google Map integration', included: true },
        { label: 'WhatsApp integration', included: true },
        { label: '4 sections (About, Gallery, Services, Contact)', included: true },
        { label: 'Custom domain not included', included: false },
      ],
    },
    {
      id: 'standard',
      name: 'Standard',
      price: 6999,
      priceDisplay: '₹6,999',
      badge: 'Best Value',
      shortLabel: 'Live Website + Domain',
      summary: 'Your own web address, set up so customers can find your business on Google.',
      features: [
        { label: '35 photos', included: true },
        { label: '5 videos', included: true },
        { label: 'Google Map integration', included: true },
        { label: 'WhatsApp integration', included: true },
        { label: '4 sections plus 1 optional custom section', included: true },
        { label: 'Your own domain and hosting for 1 year', included: true },
        { label: 'Set up for Google Search', included: true },
        { label: 'No monthly charges', included: true },
      ],
      renewalNote: 'Renewal from the second year: ₹2,500 per year.',
    },
  ] as PackagePlan[],
  packageComparisonBox: {
    lines: [
      {
        price: '₹2,999',
        title: 'Static Website',
        description: 'opens with a link. Share it with your customers.',
      },
      {
        price: '₹6,999',
        title: 'Live Website + Domain',
        description: 'your own web address, set up so people can find you on Google Search.',
      },
    ],
    note: 'Google ranking position cannot be guaranteed. Standard plan renewal from the second year: ₹2,500 per year.',
  },
  processSteps: [
    {
      number: '1',
      title: 'Choose a plan',
      description: 'Pick Basic or Standard based on your business needs.',
    },
    {
      number: '2',
      title: 'Share details and photos',
      description: 'Send your business details, photos, and videos on WhatsApp.',
    },
    {
      number: '3',
      title: 'Get your website link in 2 days',
      description: 'Preview the complete website on your phone and computer.',
    },
    {
      number: '4',
      title: 'Request changes',
      description: '3 small changes are free before we finish.',
    },
    {
      number: '5',
      title: 'Final delivery',
      description: 'Receive your ready website link to share with customers.',
    },
  ] as ProcessStep[],
  faqs: [
    {
      id: 'static-website',
      question: 'What is a static website?',
      answer: 'A website you open and share using its link.',
    },
    {
      id: 'domain',
      question: 'What is a domain?',
      answer: 'Your own web address, such as yourbusiness.com.',
    },
    {
      id: 'google',
      question: 'Will my site show on Google?',
      answer:
        'The Standard plan is set up for Google Search. It can take some days to appear, and no one can promise the first position.',
    },
    {
      id: 'timeline',
      question: 'How long does it take?',
      answer: '2 days after we receive all details.',
    },
    {
      id: 'changes',
      question: 'Can I ask for changes?',
      answer:
        '3 small changes are free. More changes or a design change are charged according to the work.',
    },
    {
      id: 'monthly-charge',
      question: 'Is there a monthly charge?',
      answer: 'No. The Standard plan renews yearly at ₹2,500 from the second year.',
    },
    {
      id: 'requirements',
      question: 'What do you need from me?',
      answer: 'Business name, contact number, address, photos, video and a list of services.',
    },
  ] as FaqItem[],
  orderForm: {
    categories: [
      { id: 'clinic', label: 'Clinic', shortNote: 'Dental, eye, skin & doctors' },
      { id: 'photographer', label: 'Photographer', shortNote: 'Weddings, events & studio' },
      { id: 'restaurant', label: 'Restaurant / Café', shortNote: 'Cafés, eateries & kitchens' },
      { id: 'gym', label: 'Gym', shortNote: 'Fitness studios & training' },
      { id: 'shop', label: 'Shop', shortNote: 'Retail stores & showrooms' },
      { id: 'general', label: 'General / Other', shortNote: 'Any local business or service' },
    ] as CategoryOption[],
    clinicTypes: ['Dentist', 'Eye', 'Skin', 'Child', 'General Physician', 'Other'],
    shootTypes: ['Wedding', 'Pre-wedding', 'Birthday', 'Product', 'Events', 'Studio'],
    foodTypes: ['Veg', 'Non-veg', 'Both'],
    yesNoOptions: ['Yes', 'No'],
    gymFacilities: ['Weights', 'Cardio', 'Personal Training', 'Yoga', 'Zumba'],
    whatsappSendHint: 'Press Send in WhatsApp, then attach your photos and video in the same chat.',
  },
};

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

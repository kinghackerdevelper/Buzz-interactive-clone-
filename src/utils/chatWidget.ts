import type { InterestOption } from './agencyData';

export type ChatStepId =
  | 'greeting-choice'
  | 'name'
  | 'phone'
  | 'email'
  | 'company'
  | 'designation'
  | 'services'
  | 'budget'
  | 'brief'
  | 'hear-about'
  | 'thank-you'
  | 'job-links';

export type ChatStepInputType = 'option' | 'multioption' | 'text' | 'phone' | 'email' | 'links' | 'thankyou';

export interface ChatStepConfig {
  id: ChatStepId;
  inputType: ChatStepInputType;
  botMessages: string[];
  boldSubtitle?: string;
  subtitle?: string;
  options?: string[];
  placeholder?: string;
  skippable?: boolean;
  nextStep?: ChatStepId;
}

export interface ChatMessageItem {
  id: string;
  sender: 'bot' | 'user';
  text: string;
  boldLine?: string;
  mutedSubline?: string;
  timestamp: string;
  isFirstInGroup?: boolean;
}

export interface ChatLeadData {
  name: string;
  phone: string;
  email: string;
  company: string;
  designation: string;
  services: string[];
  budget: string;
  brief: string;
  source: string;
}

export const CHAT_AVATAR_PATH = '/official/images/chat-avatar.png';

export const GROW_BUSINESS_OPTION = 'I am looking to Grow my Business 🚀';
export const JOB_BUZZ_OPTION = 'I am looking for a Job at Buzz 💼';

export const CHAT_STEPS: Record<ChatStepId, ChatStepConfig> = {
  'greeting-choice': {
    id: 'greeting-choice',
    inputType: 'option',
    botMessages: ['Hi! Lets Chat 😀', 'How can we help you today ?'],
    options: [GROW_BUSINESS_OPTION, JOB_BUZZ_OPTION],
  },
  name: {
    id: 'name',
    inputType: 'text',
    botMessages: ["Awesome! Let's get the basics out of the way quick!"],
    boldSubtitle: "What's your Name?",
    placeholder: 'Type your name',
    nextStep: 'phone',
  },
  phone: {
    id: 'phone',
    inputType: 'phone',
    botMessages: [],
    boldSubtitle: "What's your Phone number?",
    subtitle: 'Required to contact you',
    placeholder: 'e.g. +92 349 1466556',
    nextStep: 'email',
  },
  email: {
    id: 'email',
    inputType: 'email',
    botMessages: [],
    boldSubtitle: 'What is your email address?',
    subtitle: 'Required to contact you',
    placeholder: 'you@company.com',
    nextStep: 'company',
  },
  company: {
    id: 'company',
    inputType: 'text',
    botMessages: [],
    boldSubtitle: 'Whats your Company/Brand Name ?',
    placeholder: 'Company or brand name',
    nextStep: 'designation',
  },
  designation: {
    id: 'designation',
    inputType: 'text',
    botMessages: [],
    boldSubtitle: 'Whats Your Designation?',
    placeholder: 'e.g. Founder, Marketing Lead',
    nextStep: 'services',
  },
  services: {
    id: 'services',
    inputType: 'multioption',
    botMessages: [],
    boldSubtitle: 'What type of services are you Looking for?',
    options: [
      'Website / Ecommerce',
      'Web / Mobile App',
      'Branding / Logo',
      'Social Media Marketing',
      'Search Engine Optimization (SEO)',
      'Paid Marketing / PPC / CRO',
      'B2B Lead Generation',
      'Influencer Marketing',
      'Other',
    ],
    nextStep: 'budget',
  },
  budget: {
    id: 'budget',
    inputType: 'option',
    botMessages: [],
    boldSubtitle: 'Your Budget?',
    options: ['$2000 - $5000', '$5000 - $10000', 'More than $10000'],
    nextStep: 'brief',
  },
  brief: {
    id: 'brief',
    inputType: 'text',
    botMessages: ['Any other details or project brief?'],
    placeholder: 'Type project details (or skip)',
    skippable: true,
    nextStep: 'hear-about',
  },
  'hear-about': {
    id: 'hear-about',
    inputType: 'option',
    botMessages: [
      "It's done 😀 Just hang in there! We are on our way to help you out.",
      'One of our team member will call you within 24 to 48 hours. (Yes we are that quick).',
      'Quick Last Question - How did you hear about us ?',
    ],
    options: ['Google', 'Facebook', 'Instagram', 'Twitter', 'Referred by Someone', 'Other'],
    nextStep: 'thank-you',
  },
  'thank-you': {
    id: 'thank-you',
    inputType: 'thankyou',
    botMessages: ['Thank you for completing it. You are Awesome 😎'],
  },
  'job-links': {
    id: 'job-links',
    inputType: 'links',
    botMessages: ['Visit this Link for Job Openings at Buzz.'],
  },
};

export const INITIAL_LEAD_DATA: ChatLeadData = {
  name: '',
  phone: '',
  email: '',
  company: '',
  designation: '',
  services: [],
  budget: '',
  brief: '',
  source: '',
};

export interface ChatSessionState {
  currentStep: ChatStepId;
  messages: ChatMessageItem[];
  leadData: ChatLeadData;
  selectedMultiServices: string[];
  inputValue: string;
  inputError: string | null;
  isTyping: boolean;
}

export function createInitialChatSessionState(): ChatSessionState {
  return {
    currentStep: 'greeting-choice',
    messages: buildBotMessagesForStep('greeting-choice', 'init'),
    leadData: {
      ...INITIAL_LEAD_DATA,
      services: [],
    },
    selectedMultiServices: [],
    inputValue: '',
    inputError: null,
    isTyping: false,
  };
}

export function validateChatInput(
  stepId: ChatStepId,
  rawValue: string
): { valid: boolean; value: string; error?: string } {
  const value = rawValue.trim();

  if (stepId === 'brief') {
    return { valid: true, value: value || 'Skipped' };
  }

  if (!value) {
    return { valid: false, value: '', error: 'Please enter a response before sending.' };
  }

  if (stepId === 'phone') {
    const digits = value.replace(/[^\d]/g, '');
    if (digits.length < 7 || digits.length > 15 || !/^[+\d()\s-]+$/.test(value)) {
      return { valid: false, value: '', error: 'Invalid phone number' };
    }
  }

  if (stepId === 'email') {
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)) {
      return { valid: false, value: '', error: 'Please enter a valid email address' };
    }
  }

  return { valid: true, value };
}

export function resolveNextChatStep(currentStep: ChatStepId, answer?: string): ChatStepId {
  if (currentStep === 'greeting-choice') {
    if (answer === JOB_BUZZ_OPTION) return 'job-links';
    return 'name';
  }
  return CHAT_STEPS[currentStep].nextStep ?? 'thank-you';
}

export function buildBotMessagesForStep(stepId: ChatStepId, idPrefix: string): ChatMessageItem[] {
  const step = CHAT_STEPS[stepId];
  const items: ChatMessageItem[] = [];

  if (stepId === 'greeting-choice') {
    items.push({
      id: `${idPrefix}-0`,
      sender: 'bot',
      text: 'Hi! Lets Chat 😀',
      timestamp: 'Just now',
      isFirstInGroup: true,
    });
    return items;
  }

  if (stepId === 'name') {
    items.push({
      id: `${idPrefix}-0`,
      sender: 'bot',
      text: "Awesome! Let's get the basics out of the way quick!",
      boldLine: "What's your Name?",
      timestamp: 'Just now',
      isFirstInGroup: true,
    });
    return items;
  }

  if (stepId === 'phone' || stepId === 'email' || stepId === 'company' || stepId === 'designation') {
    items.push({
      id: `${idPrefix}-0`,
      sender: 'bot',
      text: '',
      boldLine: step.boldSubtitle,
      mutedSubline: step.subtitle,
      timestamp: 'Just now',
      isFirstInGroup: true,
    });
    return items;
  }

  if (stepId === 'brief' || stepId === 'thank-you') {
    step.botMessages.forEach((msg, idx) => {
      items.push({
        id: `${idPrefix}-${idx}`,
        sender: 'bot',
        text: msg,
        timestamp: 'Just now',
        isFirstInGroup: idx === 0,
      });
    });
    return items;
  }

  if (stepId === 'hear-about') {
    items.push({
      id: `${idPrefix}-0`,
      sender: 'bot',
      text: "It's done 😀 Just hang in there! We are on our way to help you out.",
      timestamp: 'Just now',
      isFirstInGroup: true,
    });
    items.push({
      id: `${idPrefix}-1`,
      sender: 'bot',
      text: 'One of our team member will call you within 24 to 48 hours. (Yes we are that quick).',
      timestamp: 'Just now',
      isFirstInGroup: false,
    });
    return items;
  }

  return items;
}

export function mapChatServicesToInterests(services: string[]): InterestOption[] {
  const mapped = new Set<InterestOption>();
  for (const svc of services) {
    const lower = svc.toLowerCase();
    if (lower.includes('website') || lower.includes('ecommerce')) mapped.add('Website');
    if (lower.includes('seo') || lower.includes('ppc') || lower.includes('marketing')) mapped.add('SEO');
    if (lower.includes('branding') || lower.includes('logo')) mapped.add('UI/UX');
    if (lower.includes('mobile')) mapped.add('Mobile App');
    if (lower.includes('web /')) mapped.add('Web App');
    if (lower.includes('other') || lower.includes('lead') || lower.includes('influencer')) mapped.add('Other');
  }
  return Array.from(mapped);
}

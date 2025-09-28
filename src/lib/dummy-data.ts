// Centralized dummy data source for VMAP

export interface User {
  id: string
  name: string
  email: string
  avatar?: string
  role: 'user' | 'admin' | 'enterprise'
  subscription: 'free' | 'pro' | 'enterprise'
  createdAt: string
}

export interface VisionMap {
  id: string
  title: string
  description: string
  visibility: 'private' | 'invite-only' | 'public'
  template: 'personal' | 'family' | 'business' | 'event' | 'national'
  progress: number
  budget: number
  spent: number
  owner: User
  collaborators: User[]
  nodes: Node[]
  createdAt: string
  updatedAt: string
  tags: string[]
  language: 'en' | 'ha' | 'yo' | 'ig' | 'fr' | 'sw'
}

export interface Node {
  id: string
  type: 'vision' | 'milestone' | 'task'
  title: string
  description: string
  position: { x: number; y: number }
  owner?: User
  dueDate?: string
  budget?: number
  spent?: number
  status: 'not-started' | 'in-progress' | 'completed' | 'cancelled'
  progress: number
  attachments: string[]
  dependencies: string[]
  alternatives: string[]
  parentId?: string
  children?: Node[]
  icon: string
  color: string
  priority: 'low' | 'medium' | 'high' | 'urgent'
  tags: string[]
  audioNarration?: string
  voiceInput?: string
}

export interface Template {
  id: string
  name: string
  description: string
  category: 'personal' | 'family' | 'business' | 'event' | 'national'
  icon: string
  color: string
  nodes: Omit<Node, 'id'>[]
  price: number
  isPremium: boolean
  language: string
}

export interface PricingPlan {
  id: string
  name: string
  description: string
  price: number
  currency: 'NGN' | 'USD'
  period: 'monthly' | 'yearly'
  features: string[]
  limits: {
    maps: number
    collaborators: number
    storage: string
    exports: number
    integrations: number
  }
  popular?: boolean
  cta: string
}

export interface Feature {
  id: string
  title: string
  description: string
  icon: string
  category: 'core' | 'collaboration' | 'export' | 'mobile' | 'enterprise' | 'ai'
  isPremium: boolean
}

export interface Testimonial {
  id: string
  name: string
  role: string
  company: string
  avatar: string
  content: string
  rating: number
  language: string
}

export interface FAQ {
  id: string
  question: string
  answer: string
  category: 'general' | 'pricing' | 'features' | 'technical'
  language: string
}

// Dummy Users
export const dummyUsers: User[] = [
  {
    id: '1',
    name: 'Aisha Mohammed',
    email: 'aisha@example.com',
    avatar: '/dummy/avatars/aisha.jpg',
    role: 'user',
    subscription: 'pro',
    createdAt: '2024-01-15T10:30:00Z'
  },
  {
    id: '2',
    name: 'Chinedu Okonkwo',
    email: 'chinedu@example.com',
    avatar: '/dummy/avatars/chinedu.jpg',
    role: 'user',
    subscription: 'free',
    createdAt: '2024-02-20T14:15:00Z'
  },
  {
    id: '3',
    name: 'Fatima Aliyu',
    email: 'fatima@example.com',
    avatar: '/dummy/avatars/fatima.jpg',
    role: 'admin',
    subscription: 'enterprise',
    createdAt: '2024-01-05T09:00:00Z'
  }
]

// Dummy Templates
export const dummyTemplates: Template[] = [
  {
    id: 'personal-goals',
    name: 'Personal Development',
    description: 'Plan your personal growth and life goals',
    category: 'personal',
  icon: 'Target',
    color: '#3B82F6',
    price: 0,
    isPremium: false,
    language: 'en',
    nodes: [
      {
        type: 'vision',
        title: 'My Life Vision',
        description: 'Where I want to be in 5 years',
        position: { x: 400, y: 100 },
        status: 'not-started',
        progress: 0,
        attachments: [],
        dependencies: [],
        alternatives: [],
  icon: 'Target',
        color: '#3B82F6',
        priority: 'high',
        tags: ['vision', 'life-goals']
      }
    ]
  },
  {
    id: 'family-planning',
    name: 'Family Planning',
    description: 'Plan family goals and financial future',
    category: 'family',
  icon: 'Users',
    color: '#10B981',
    price: 0,
    isPremium: false,
    language: 'en',
    nodes: []
  },
  {
    id: 'business-strategy',
    name: 'Business Strategy',
    description: 'Strategic business planning and growth',
    category: 'business',
  icon: 'Building',
    color: '#F59E0B',
    price: 5000,
    isPremium: true,
    language: 'en',
    nodes: []
  },
  {
    id: 'wedding-planning',
    name: 'Wedding Planning',
    description: 'Plan your perfect wedding day',
    category: 'event',
  icon: 'Church',
    color: '#EC4899',
    price: 3000,
    isPremium: true,
    language: 'en',
    nodes: []
  },
  {
    id: 'community-development',
    name: 'Community Development',
    description: 'Plan community projects and initiatives',
    category: 'national',
  icon: 'Home',
    color: '#8B5CF6',
    price: 0,
    isPremium: false,
    language: 'ha',
    nodes: []
  }
]

// Dummy Vision Maps
export const dummyMaps: VisionMap[] = [
  {
    id: '1',
    title: 'My Career Growth Plan',
    description: 'A comprehensive plan for advancing my career in tech',
    visibility: 'private',
    template: 'personal',
    progress: 65,
    budget: 500000,
    spent: 325000,
    owner: dummyUsers[0],
    collaborators: [dummyUsers[1]],
    nodes: [],
    createdAt: '2024-01-15T10:30:00Z',
    updatedAt: '2024-03-01T15:45:00Z',
    tags: ['career', 'tech', 'growth'],
    language: 'en'
  },
  {
    id: '2',
    title: 'Lagos Community Clean-up',
    description: 'Community initiative to clean up Lagos neighborhoods',
    visibility: 'public',
    template: 'national',
    progress: 40,
    budget: 2000000,
    spent: 800000,
    owner: dummyUsers[2],
    collaborators: [],
    nodes: [],
    createdAt: '2024-02-01T08:00:00Z',
    updatedAt: '2024-03-01T12:30:00Z',
    tags: ['community', 'environment', 'lagos'],
    language: 'en'
  }
]

// Pricing Plans
export const pricingPlans: PricingPlan[] = [
  {
    id: 'free',
    name: 'Free',
    description: 'Perfect for personal use and getting started',
    price: 0,
    currency: 'NGN',
    period: 'monthly',
    features: [
      'Up to 3 vision maps',
      'Basic templates',
      'PNG export',
      'Email support',
      'Mobile app access'
    ],
    limits: {
      maps: 3,
      collaborators: 2,
      storage: '100MB',
      exports: 10,
      integrations: 0
    },
    cta: 'Get Started Free'
  },
  {
    id: 'pro',
    name: 'Pro',
    description: 'For individuals and small teams',
    price: 15000,
    currency: 'NGN',
    period: 'monthly',
    features: [
      'Unlimited vision maps',
      'All templates',
      'PDF & PNG export',
      'Team collaboration',
      'Priority support',
      'Calendar sync',
      'Advanced analytics'
    ],
    limits: {
      maps: -1,
      collaborators: 10,
      storage: '5GB',
      exports: -1,
      integrations: 5
    },
    popular: true,
    cta: 'Start Pro Trial'
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    description: 'For large organizations and government',
    price: 50000,
    currency: 'NGN',
    period: 'monthly',
    features: [
      'Everything in Pro',
      'White-label deployment',
      'SSO integration',
      'API access',
      'Custom integrations',
      'Dedicated support',
      'Advanced reporting',
      'Bulk user management'
    ],
    limits: {
      maps: -1,
      collaborators: -1,
      storage: '100GB',
      exports: -1,
      integrations: -1
    },
    cta: 'Contact Sales'
  }
]

// Features
export const features: Feature[] = [
  {
    id: 'drag-drop',
    title: 'Drag & Drop Editor',
    description: 'Intuitive visual editor with drag-and-drop functionality',
  icon: 'Palette',
    category: 'core',
    isPremium: false
  },
  {
    id: 'templates',
    title: 'Rich Template Library',
    description: 'Pre-built templates for personal, family, business, and community goals',
  icon: 'ClipboardList',
    category: 'core',
    isPremium: false
  },
  {
    id: 'collaboration',
    title: 'Team Collaboration',
    description: 'Work together with your team in real-time',
  icon: 'Users',
    category: 'collaboration',
    isPremium: true
  },
  {
    id: 'mobile-apps',
    title: 'Mobile Apps',
    description: 'Native iOS and Android apps for on-the-go planning',
  icon: 'Smartphone',
    category: 'mobile',
    isPremium: false
  },
  {
    id: 'voice-input',
    title: 'Voice Input',
    description: 'Voice input in multiple local languages (English, Hausa, Yoruba, Igbo)',
  icon: 'Mic',
    category: 'ai',
    isPremium: true
  },
  {
    id: 'ai-suggestions',
    title: 'AI Co-pilot',
    description: 'AI-powered suggestions for milestones and budgets',
  icon: 'Bot',
    category: 'ai',
    isPremium: true
  },
  {
    id: 'export',
    title: 'Export & Share',
    description: 'Export to PDF/PNG and share via link, email, or SMS',
  icon: 'Share',
    category: 'export',
    isPremium: false
  },
    {
      id: 'offline-sync',
      title: 'Offline Mode',
      description: 'Work offline and sync when connected',
      icon: '',
      category: 'core',
      isPremium: true
    }
]

// Testimonials
export const testimonials: Testimonial[] = [
  {
    id: '1',
    name: 'Aisha Mohammed',
    role: 'Project Manager',
    company: 'TechCorp Nigeria',
    avatar: '/dummy/avatars/aisha.jpg',
    content: 'VMAP has transformed how we plan and execute projects. The visual approach makes complex strategies easy to understand.',
    rating: 5,
    language: 'en'
  },
  {
    id: '2',
    name: 'Chinedu Okonkwo',
    role: 'Entrepreneur',
    company: 'Startup Lagos',
    avatar: '/dummy/avatars/chinedu.jpg',
    content: 'The voice input in Yoruba is amazing! It makes planning accessible to everyone in my community.',
    rating: 5,
    language: 'yo'
  },
  {
    id: '3',
    name: 'Fatima Aliyu',
    role: 'Community Leader',
    company: 'Kano Development Initiative',
    avatar: '/dummy/avatars/fatima.jpg',
    content: 'We use VMAP to plan community projects. The public sharing feature helps us get community buy-in.',
    rating: 5,
    language: 'ha'
  }
]

// FAQs
export const faqs: FAQ[] = [
  {
    id: '1',
    question: 'What languages does VMAP support?',
    answer: 'VMAP supports English, Hausa, Yoruba, Igbo, French, and Swahili with voice input and audio narration.',
    category: 'general',
    language: 'en'
  },
  {
    id: '2',
    question: 'Can I use VMAP offline?',
    answer: 'Yes! VMAP Pro and Enterprise plans include offline mode with automatic sync when you reconnect.',
    category: 'features',
    language: 'en'
  },
  {
    id: '3',
    question: 'How much does VMAP cost?',
    answer: 'VMAP offers a free plan with basic features. Pro plans start at ₦15,000/month, and Enterprise plans at ₦50,000/month.',
    category: 'pricing',
    language: 'en'
  },
  {
    id: '4',
    question: 'Can I export my vision maps?',
    answer: 'Yes! You can export your maps as PNG images (free) or PDF documents (Pro/Enterprise).',
    category: 'features',
    language: 'en'
  }
]

// Statistics
export const stats = {
  users: 12500,
  maps: 45000,
  countries: 15,
  languages: 6,
  satisfaction: 98
}

// Navigation items
export const navigation = [
  { name: 'Features', href: '#features' },
  { name: 'Templates', href: '#templates' },
  { name: 'Pricing', href: '#pricing' },
  { name: 'About', href: '#about' },
  { name: 'Contact', href: '#contact' }
]

// Social links
export const socialLinks = [
  { name: 'Twitter', href: '#', icon: 'twitter' },
  { name: 'Facebook', href: '#', icon: 'facebook' },
  { name: 'LinkedIn', href: '#', icon: 'linkedin' },
  { name: 'Instagram', href: '#', icon: 'instagram' }
]

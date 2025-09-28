import { features } from '@/lib/dummy-data'
import { Target, Palette, Users, Smartphone, Mic, Bot, Share, RotateCcw, CheckCircle, Zap, Globe } from 'lucide-react'
import Image from 'next/image'

const iconMap = {
  'Target': Target,
  'Palette': Palette,
  'Users': Users,
  'Smartphone': Smartphone,
  'Mic': Mic,
  'Bot': Bot,
  'Share': Share,
  '': RotateCcw, // For offline sync
}

const featuredFeatures = [
  {
    id: 'visual-planning',
    title: 'Visual Planning Made Simple',
    description: 'Transform complex ideas into clear, actionable visual maps. Our intuitive drag-and-drop interface makes planning accessible to everyone.',
    image: '/feat-1.png',
    icon: Palette,
    stats: '10x faster planning'
  },
  {
    id: 'ai-collaboration',
    title: 'AI-Powered Team Collaboration',
    description: 'Work together seamlessly with your team. AI suggests optimal workflows, deadlines, and resource allocation.',
    image: '/feat-2.jpg',
    icon: Bot,
    stats: '50+ integrations'
  },
  {
    id: 'multilingual',
    title: 'Voice Input in 6 Languages',
    description: 'Break language barriers with voice input in English, Hausa, Yoruba, Igbo, French, and Swahili.',
    image: 'https://images.unsplash.com/photo-1573164713714-d95e436ab8d6?w=800&h=600&fit=crop&crop=faces,center',
    icon: Mic,
    stats: '6 African languages'
  }
]

const processSteps = [
  {
    step: '01',
    title: 'Create Your Vision',
    description: 'Start with a clear vision of what you want to achieve',
    icon: Target
  },
  {
    step: '02', 
    title: 'Map Your Journey',
    description: 'Break down your vision into actionable milestones',
    icon: Palette
  },
  {
    step: '03',
    title: 'Collaborate & Execute',
    description: 'Work with your team and track progress in real-time',
    icon: Users
  },
  {
    step: '04',
    title: 'Achieve Success',
    description: 'Celebrate milestones and achieve your goals faster',
    icon: CheckCircle
  }
]

export default function Features() {
  return (
    <div className="py-24 sm:py-32 bg-gradient-to-b from-white to-gray-50" id="features">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Header Section */}
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-2 bg-[#E6F4F3] text-[#00726C] px-4 py-2 rounded-full text-sm font-medium mb-6">
            <Zap className="w-4 h-4" />
            Powerful Features
          </div>
          <h2 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl lg:text-6xl">
            Everything you need to
            <span className="text-[#00726C] block">turn vision into reality</span>
          </h2>
          <p className="mt-6 text-xl leading-8 text-gray-600 max-w-2xl mx-auto">
            From visual planning to AI-powered insights, Vshare provides all the tools you need to plan, collaborate, and achieve your goals.
          </p>
        </div>
        
        {/* Featured Features Section */}
        <div className="mt-20">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {featuredFeatures.map((feature, index) => {
              const Icon = feature.icon
              return (
                <div key={feature.id} className={`group relative overflow-hidden rounded-3xl ${index === 1 ? 'lg:scale-105 lg:z-10' : ''}`}>
                  <div className="absolute inset-0">
                    <Image
                      src={feature.image}
                      alt={feature.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
                  </div>
                  
                  <div className="relative p-8 h-96 flex flex-col justify-end text-white">
                    <div className="mb-4">
                      <div className="inline-flex items-center justify-center w-12 h-12 bg-[#F9A826] rounded-2xl mb-4">
                        <Icon className="w-6 h-6 text-white" />
                      </div>
                      <div className="text-sm font-medium text-[#F9A826] mb-2">{feature.stats}</div>
                    </div>
                    
                    <h3 className="text-2xl font-bold mb-3">{feature.title}</h3>
                    <p className="text-gray-200 leading-relaxed">{feature.description}</p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Process Steps */}
        <div className="mt-32">
          <div className="text-center mb-16">
            <h3 className="text-3xl font-bold text-gray-900 mb-4">How It Works</h3>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              From vision to reality in four simple steps
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {processSteps.map((step, index) => {
              const Icon = step.icon
              return (
                <div key={step.step} className="relative">
                  {index < processSteps.length - 1 && (
                    <div className="hidden lg:block absolute top-16 left-full w-full h-0.5 bg-gradient-to-r from-[#00726C] to-transparent transform translate-x-4" />
                  )}
                  
                  <div className="text-center">
                    <div className="relative inline-flex items-center justify-center w-16 h-16 bg-[#00726C] rounded-2xl mb-6 group">
                      <Icon className="w-8 h-8 text-white" />
                      <div className="absolute -top-2 -right-2 w-8 h-8 bg-[#F9A826] rounded-full flex items-center justify-center text-white text-sm font-bold">
                        {step.step}
                      </div>
                    </div>
                    
                    <h4 className="text-xl font-semibold text-gray-900 mb-3">{step.title}</h4>
                    <p className="text-gray-600 leading-relaxed">{step.description}</p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* All Features Grid */}
        <div className="mt-32">
          <div className="text-center mb-16">
            <h3 className="text-3xl font-bold text-gray-900 mb-4">Complete Feature Set</h3>
            <p className="text-xl text-gray-600">Everything you need in one platform</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature) => {
              const IconComponent = iconMap[feature.icon as keyof typeof iconMap] || Target
              return (
                <div key={feature.id} className="group bg-white rounded-2xl p-8 border border-gray-100 hover:border-[#00726C]/20 transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0">
                      <div className="w-12 h-12 bg-[#E6F4F3] rounded-xl flex items-center justify-center group-hover:bg-[#00726C] transition-colors duration-300">
                        <IconComponent className="w-6 h-6 text-[#00726C] group-hover:text-white transition-colors duration-300" />
                      </div>
                    </div>
                    
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-3">
                        <h4 className="text-lg font-semibold text-gray-900">{feature.title}</h4>
                        {feature.isPremium && (
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-[#FFF8E7] text-[#F9A826] border border-[#F9A826]/20">
                            Pro
                          </span>
                        )}
                      </div>
                      <p className="text-gray-600 leading-relaxed">{feature.description}</p>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Language Support Section */}
        <div className="mt-32">
          <div className="relative overflow-hidden bg-gradient-to-br from-[#00726C] to-[#004D47] rounded-3xl">
            <div className="absolute inset-0">
              <Image
                src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=1200&h=800&fit=crop&crop=faces,center"
                alt="Diverse team collaboration"
                fill
                className="object-cover opacity-20"
              />
            </div>
            
            <div className="relative px-8 py-16 md:px-16 md:py-24">
              <div className="max-w-4xl mx-auto text-center text-white">
                <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-medium mb-8">
                  <Globe className="w-4 h-4" />
                  Built for Africa, Used Worldwide
                </div>
                
                <h3 className="text-3xl md:text-4xl font-bold mb-6">
                  Breaking Language Barriers
                </h3>
                <p className="text-xl opacity-90 mb-12 max-w-3xl mx-auto">
                  Vshare supports multiple African languages with voice input, making planning accessible to everyone, 
                  regardless of literacy level or language preference.
                </p>
                
                <div className="grid grid-cols-2 md:grid-cols-6 gap-6">
                  {[
                    { code: 'HA', name: 'Hausa', flag: '🇳🇬' },
                    { code: 'YO', name: 'Yoruba', flag: '🇳🇬' },
                    { code: 'IG', name: 'Igbo', flag: '🇳🇬' },
                    { code: 'FR', name: 'Français', flag: '🇫🇷' },
                    { code: 'SW', name: 'Kiswahili', flag: '🇰🇪' },
                    { code: 'EN', name: 'English', flag: '🌍' }
                  ].map((lang) => (
                    <div key={lang.code} className="text-center group">
                      <div className="w-16 h-16 bg-white/10 backdrop-blur-sm rounded-2xl flex items-center justify-center mx-auto mb-3 group-hover:bg-white/20 transition-colors duration-300">
                        <span className="text-2xl">{lang.flag}</span>
                      </div>
                      <div className="text-sm font-medium">{lang.code}</div>
                      <div className="text-xs opacity-75">{lang.name}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

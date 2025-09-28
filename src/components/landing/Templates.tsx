import Link from 'next/link'
import Image from 'next/image'
import { Button } from '@/components/ui/button'
import { ArrowRight, Crown, Users, Building, Calendar, Globe, Target, Heart, Briefcase, PartyPopper, MapPin, Sparkles, Check, Star } from 'lucide-react'
import { dummyTemplates } from '@/lib/dummy-data'

const categoryIcons = {
  personal: Target,
  family: Heart,
  business: Briefcase,
  event: PartyPopper,
  national: MapPin
}

const categoryDetails = {
  personal: {
    name: 'Personal Development',
    description: 'Individual growth and self-improvement goals',
    color: '#00726C',
    bgColor: 'bg-[#00726C]',
    lightBg: 'bg-[#E6F4F3]',
    textColor: 'text-[#00726C]',
    image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=600&h=400&fit=crop&crop=faces,center'
  },
  family: {
    name: 'Family Planning',
    description: 'Family goals and household management',
    color: '#F9A826',
    bgColor: 'bg-[#F9A826]',
    lightBg: 'bg-[#FFF8E7]',
    textColor: 'text-[#F9A826]',
    image: 'https://images.unsplash.com/photo-1511895426328-dc8714191300?w=600&h=400&fit=crop&crop=faces,center'
  },
  business: {
    name: 'Business Strategy',
    description: 'Strategic planning and business growth',
    color: '#6B46C1',
    bgColor: 'bg-purple-600',
    lightBg: 'bg-purple-50',
    textColor: 'text-purple-600',
    image: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=600&h=400&fit=crop&crop=faces,center'
  },
  event: {
    name: 'Event Planning',
    description: 'Special occasions and celebrations',
    color: '#EC4899',
    bgColor: 'bg-pink-600',
    lightBg: 'bg-pink-50',
    textColor: 'text-pink-600',
    image: 'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=600&h=400&fit=crop&crop=faces,center'
  },
  national: {
    name: 'Community Projects',
    description: 'Public initiatives and social impact',
    color: '#059669',
    bgColor: 'bg-emerald-600',
    lightBg: 'bg-emerald-50',
    textColor: 'text-emerald-600',
    image: 'https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?w=600&h=400&fit=crop&crop=faces,center'
  }
}

const featuredTemplates = [
  {
    id: 'career-growth',
    name: 'Career Growth Blueprint',
    description: 'A comprehensive 5-year career development plan with skill milestones and networking goals.',
    category: 'personal',
    image: 'https://images.unsplash.com/photo-1533108344127-a586d2b02479?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8bmlnZXJpYW58ZW58MHx8MHx8fDA%3D',
    isPremium: false,
    features: ['Goal tracking', 'Skill assessments', 'Network mapping', 'Progress metrics'],
    users: '15.2k'
  },
  {
    id: 'startup-launch',
    name: 'Startup Launch Roadmap',
    description: 'From idea to market - complete business launch template with funding and marketing strategies.',
    category: 'business',
    image: 'https://images.unsplash.com/photo-1737649316494-6a32b7fda654?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NjV8fG5pZ2VyaWFufGVufDB8fDB8fHww',
    isPremium: true,
    features: ['Market research', 'Financial planning', 'MVP development', 'Launch strategy'],
    users: '8.7k'
  },
  {
    id: 'community-cleanup',
    name: 'Community Impact Initiative',
    description: 'Organize and execute community improvement projects with stakeholder engagement.',
    category: 'national',
    image: 'https://images.unsplash.com/photo-1594564190328-0bed16a89837?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8bmlnZXJpYW58ZW58MHx8MHx8fDA%3D',
    isPremium: false,
    features: ['Stakeholder mapping', 'Resource planning', 'Impact measurement', 'Communication plan'],
    users: '12.1k'
  }
]

export default function Templates() {
  return (
    <div className="py-24 sm:py-32 bg-gradient-to-b from-gray-50 to-white" id="templates">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Header Section */}
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-2 bg-[#E6F4F3] text-[#00726C] px-4 py-2 rounded-full text-sm font-medium mb-6">
            <Sparkles className="w-4 h-4" />
            Ready-to-Use Templates
          </div>
          <h2 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl lg:text-6xl">
            Start with proven
            <span className="text-[#00726C] block">frameworks</span>
          </h2>
          <p className="mt-6 text-xl leading-8 text-gray-600 max-w-2xl mx-auto">
            Choose from our curated library of professionally designed templates. Save weeks of planning and start achieving your goals faster.
          </p>
        </div>

        {/* Featured Templates */}
        <div className="mt-20">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {featuredTemplates.map((template, index) => {
              const categoryData = categoryDetails[template.category as keyof typeof categoryDetails]
              const Icon = categoryIcons[template.category as keyof typeof categoryIcons]
              
              return (
                <div key={template.id} className={`group relative overflow-hidden rounded-3xl bg-white shadow-lg hover:shadow-2xl transition-all duration-500 ${index === 1 ? 'lg:scale-105' : ''}`}>
                  <div className="relative h-64 overflow-hidden">
                    <Image
                      src={template.image}
                      alt={template.name}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
                    
                    <div className="absolute top-4 left-4 flex items-center gap-2">
                      <div className={`${categoryData.lightBg} backdrop-blur-sm px-3 py-1 rounded-full text-xs font-medium ${categoryData.textColor}`}>
                        {categoryData.name}
                      </div>
                      {template.isPremium && (
                        <div className="bg-[#F9A826] px-3 py-1 rounded-full text-xs font-medium text-white flex items-center gap-1">
                          <Crown className="w-3 h-3" />
                          Pro
                        </div>
                      )}
                    </div>
                    
                    <div className="absolute top-4 right-4">
                      <div className="bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-medium text-gray-700 flex items-center gap-1">
                        <Users className="w-3 h-3" />
                        {template.users} users
                      </div>
                    </div>
                    
                    <div className="absolute bottom-4 left-4">
                      <div className={`w-12 h-12 ${categoryData.bgColor} rounded-2xl flex items-center justify-center`}>
                        <Icon className="w-6 h-6 text-white" />
                      </div>
                    </div>
                  </div>
                  
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-gray-900 mb-2">{template.name}</h3>
                    <p className="text-gray-600 mb-4 leading-relaxed">{template.description}</p>
                    
                    <div className="space-y-2 mb-6">
                      {template.features.slice(0, 3).map((feature, idx) => (
                        <div key={idx} className="flex items-center gap-2 text-sm text-gray-600">
                          <Check className="w-4 h-4 text-[#00726C]" />
                          {feature}
                        </div>
                      ))}
                    </div>
                    
                    <Link href="/auth/register">
                      <Button className={`w-full ${categoryData.bgColor} hover:opacity-90 text-white group-hover:scale-105 transition-transform duration-300`}>
                        {template.isPremium ? 'Upgrade to Use' : 'Use Template'}
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Button>
                    </Link>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Template Categories Grid */}
        <div className="mt-32">
          <div className="text-center mb-16">
            <h3 className="text-3xl font-bold text-gray-900 mb-4">Browse by Category</h3>
            <p className="text-xl text-gray-600">Organized by use case and purpose</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            {Object.entries(categoryDetails).map(([category, details]) => {
              const Icon = categoryIcons[category as keyof typeof categoryIcons]
              const templates = dummyTemplates.filter(t => t.category === category)
              
              return (
                <div key={category} className="group">
                  <div className="relative overflow-hidden rounded-2xl bg-white border border-gray-100 hover:border-[#00726C]/20 p-6 text-center transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
                    <div className="relative h-32 mb-4 overflow-hidden rounded-xl">
                      <Image
                        src={details.image}
                        alt={details.name}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                      <div className={`absolute inset-0 flex items-center justify-center`}>
                        <div className={`w-12 h-12 ${details.bgColor} rounded-xl flex items-center justify-center`}>
                          <Icon className="w-6 h-6 text-white" />
                        </div>
                      </div>
                    </div>
                    
                    <h4 className="font-bold text-gray-900 mb-2">{details.name}</h4>
                    <p className="text-sm text-gray-600 mb-3">{details.description}</p>
                    <div className="text-xs text-gray-500">
                      <div className="flex items-center justify-center gap-4">
                        <span className="flex items-center gap-1">
                          <Star className="w-3 h-3" />
                          {templates.filter(t => !t.isPremium).length} free
                        </span>
                        <span className="flex items-center gap-1">
                          <Crown className="w-3 h-3" />
                          {templates.filter(t => t.isPremium).length} pro
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* All Templates Grid */}
        <div className="mt-32">
          <div className="text-center mb-16">
            <h3 className="text-3xl font-bold text-gray-900 mb-4">All Templates</h3>
            <p className="text-xl text-gray-600">Complete collection of planning frameworks</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {dummyTemplates.map((template) => {
              const Icon = categoryIcons[template.category]
              const categoryData = categoryDetails[template.category as keyof typeof categoryDetails]
              
              return (
                <div
                  key={template.id}
                  className="group bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:border-[#00726C]/20 hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
                >
                  <div className="flex items-start gap-4 mb-4">
                    <div className={`w-12 h-12 ${categoryData.bgColor} rounded-xl flex items-center justify-center flex-shrink-0`}>
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="text-lg font-semibold text-gray-900 truncate">{template.name}</h3>
                        {template.isPremium && (
                          <Crown className="w-4 h-4 text-[#F9A826] flex-shrink-0" />
                        )}
                      </div>
                      <div className="flex items-center gap-2">
                        <span className={`text-xs ${categoryData.textColor} font-medium`}>
                          {categoryData.name}
                        </span>
                        <span className="text-xs text-gray-400">•</span>
                        <span className="text-xs text-gray-500">{template.language.toUpperCase()}</span>
                      </div>
                    </div>
                  </div>
                  
                  <p className="text-gray-600 mb-6 leading-relaxed">{template.description}</p>
                  
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <Globe className="w-4 h-4 text-gray-400" />
                      <span className="text-sm text-gray-500">{template.language.toUpperCase()}</span>
                    </div>
                    {template.isPremium ? (
                      <div className="text-right">
                        <div className="text-lg font-bold text-gray-900">₦{template.price.toLocaleString()}</div>
                        <div className="text-xs text-[#F9A826]">Premium</div>
                      </div>
                    ) : (
                      <div className="text-right">
                        <div className="text-lg font-bold text-[#00726C]">Free</div>
                      </div>
                    )}
                  </div>
                  
                  <Link href="/auth/register">
                    <Button 
                      className={`w-full ${template.isPremium ? categoryData.bgColor : 'bg-[#00726C]'} hover:opacity-90 text-white`}
                      variant={template.isPremium ? "default" : "default"}
                    >
                      {template.isPremium ? 'Upgrade to Use' : 'Use Template'}
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </Link>
                </div>
              )
            })}
          </div>
        </div>

        {/* CTA Section */}
        <div className="mt-32">
          <div className="relative overflow-hidden bg-gradient-to-br from-[#00726C] to-[#004D47] rounded-3xl">
            <div className="absolute inset-0">
              <Image
                src="https://images.unsplash.com/photo-1636063448667-a42a681a7847?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OTd8fG5pZ2VyaWFuc3xlbnwwfHwwfHx8MA%3D%3D"
                alt="Custom templates"
                fill
                className="object-cover opacity-20"
              />
            </div>
            
            <div className="relative px-8 py-16 md:px-16 md:py-20">
              <div className="max-w-3xl mx-auto text-center text-white">
                <h3 className="text-3xl md:text-4xl font-bold mb-6">
                  Can&apos;t find what you&apos;re looking for?
                </h3>
                <p className="text-xl opacity-90 mb-8 max-w-2xl mx-auto">
                  Start from scratch with our powerful visual editor or request a custom template designed specifically for your unique needs.
                </p>
                
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Link href="/auth/register">
                    <Button variant="outline" className="bg-white/10 border-white/20 text-white hover:bg-white/20 backdrop-blur-sm">
                      <Target className="w-4 h-4 mr-2" />
                      Start from Scratch
                    </Button>
                  </Link>
                  <Link href="/contact">
                    <Button className="bg-[#F9A826] hover:bg-[#E6941F] text-white shadow-lg">
                      <Sparkles className="w-4 h-4 mr-2" />
                      Request Custom Template
                    </Button>
                  </Link>
                </div>
                
                <div className="mt-8 grid grid-cols-3 gap-8 max-w-md mx-auto text-center">
                  <div>
                    <div className="text-2xl font-bold">50+</div>
                    <div className="text-sm opacity-75">Templates</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold">25k+</div>
                    <div className="text-sm opacity-75">Active Users</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold">98%</div>
                    <div className="text-sm opacity-75">Success Rate</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

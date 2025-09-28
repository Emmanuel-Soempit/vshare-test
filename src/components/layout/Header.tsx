'use client'

import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Menu, X, Globe, User, LogIn, ChevronDown, Map, Users, CreditCard, HelpCircle } from 'lucide-react'
import { navigation, socialLinks } from '@/lib/dummy-data'

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [language, setLanguage] = useState('en')
  const [isProductMenuOpen, setIsProductMenuOpen] = useState(false)
  const pathname = usePathname()
  const dropdownRef = useRef<HTMLDivElement>(null)

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsProductMenuOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [])

  const isActive = (path: string) => pathname === path

  const productMenuItems = [
    { name: 'Map Editor', href: '/map-editor', icon: Map, description: 'Create and edit vision maps' },
    { name: 'Templates', href: '/templates', icon: Map, description: 'Pre-built templates' },
    { name: 'Collaboration', href: '/collaboration', icon: Users, description: 'Team features' },
    { name: 'Pricing', href: '/pricing', icon: CreditCard, description: 'Plans and pricing' },
  ]

  const mainNavigation = [
    { name: 'Features', href: '#features' },
    { name: 'Templates', href: '#templates' },
    { name: 'Pricing', href: '#pricing' },
    { name: 'Help', href: '/help', icon: HelpCircle },
  ]

  return (
    <header className="bg-white/40 border-b border-gray-200 sticky top-0 z-50">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-0 py-4" aria-label="Global">
        <div className="flex lg:flex-1">
          <Link href="/" className="flex items-center space-x-3">
            <span className="sr-only">Vshare</span>
            <div className="w-30 h-full rounded-lg flex items-center justify-center overflow-hidden">
              <img src="/Vshare-02.png" alt="Vshare Logo" width={64} height={64} className="object-contain w-full h-full" />
            </div>
          </Link>
        </div>
        
        <div className="flex lg:hidden">
          <button
            type="button"
            className="-m-2.5 inline-flex items-center justify-center rounded-md p-2.5 text-gray-700"
            onClick={() => setMobileMenuOpen(true)}
          >
            <span className="sr-only">Open main menu</span>
            <Menu className="h-6 w-6" aria-hidden="true" />
          </button>
        </div>
        
        <div className="hidden lg:flex lg:gap-x-8">
          {/* Product Dropdown */}
          <div className="relative" ref={dropdownRef}>
            <button
              onClick={() => setIsProductMenuOpen(!isProductMenuOpen)}
              className="flex items-center gap-1 text-sm font-medium text-gray-700 hover:text-gray-900 transition-colors"
            >
              Product
              <ChevronDown className={`w-4 h-4 transition-transform ${isProductMenuOpen ? 'rotate-180' : ''}`} />
            </button>
            
            {isProductMenuOpen && (
              <div className="absolute top-full left-0 mt-2 w-64 bg-white border border-gray-200 rounded-lg shadow-lg z-50">
                <div className="p-2">
                  {productMenuItems.map((item) => {
                    const Icon = item.icon
                    return (
                      <Link
                        key={item.name}
                        href={item.href}
                        className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors"
                        onClick={() => setIsProductMenuOpen(false)}
                      >
                        <div className="w-8 h-8 bg-[#FFF8E7] rounded-lg flex items-center justify-center">
                          <Icon className="w-4 h-4 text-[#F9A826]" />
                        </div>
                        <div>
                          <div className="font-medium text-gray-900">{item.name}</div>
                          <div className="text-sm text-gray-500">{item.description}</div>
                        </div>
                      </Link>
                    )
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Main Navigation */}
          {mainNavigation.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className={`text-sm font-medium transition-colors ${
                isActive(item.href) 
                  ? 'text-[#00726C]'
                  : 'text-gray-700 hover:text-[#00726C]'
              }`}
            >
              {item.name}
            </Link>
          ))}
        </div>
        
        <div className="hidden lg:flex lg:flex-1 lg:justify-end lg:items-center lg:gap-x-4">
          {/* Language Selector */}
          <div className="relative">
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              className="appearance-none bg-transparent border border-gray-300 rounded-lg px-3 py-1 pr-10 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="en">English</option>
              <option value="ha">Hausa</option>
              <option value="yo">Yoruba</option>
              <option value="ig">Igbo</option>
              <option value="fr">Français</option>
              <option value="sw">Kiswahili</option>
            </select>
            <Globe className="absolute right-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none" />
          </div>
          
          <Link href="/auth/login">
            <Button variant="ghost" size="sm" className="text-gray-700 hover:text-gray-900">
              Sign In
            </Button>
          </Link>
          
          <Link href="/auth/register">
            <Button size="sm" className="bg-[#00726C] hover:bg-[#00534E] text-white rounded-full">
              Get Started
            </Button>
          </Link>
        </div>
      </nav>
      
      {/* Mobile menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden">
          <div className="fixed inset-0 z-50" />
          <div className="fixed inset-y-0 right-0 z-50 w-full overflow-y-auto bg-white px-6 py-6 sm:max-w-sm sm:ring-1 sm:ring-gray-900/10">
            <div className="flex items-center justify-between">
              <Link href="/" className="flex items-center space-x-2">
                <span className="sr-only">Vshare</span>
                <div className="rounded-lg flex items-center justify-center overflow-hidden">
                  <img src="/Vshare-02.png" alt="Vshare Logo" width={32} height={32} className="object-contain w-full h-full" />
                </div>
              </Link>
              <button
                type="button"
                className="-m-2.5 rounded-md p-2.5 text-gray-700"
                onClick={() => setMobileMenuOpen(false)}
              >
                <span className="sr-only">Close menu</span>
                <X className="h-6 w-6" aria-hidden="true" />
              </button>
            </div>
            <div className="mt-6 flow-root">
              <div className="-my-6 divide-y divide-gray-500/10">
                {/* Product Section */}
                <div className="py-6">
                  <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-4">Product</h3>
                  <div className="space-y-2">
                    {productMenuItems.map((item) => {
                      const Icon = item.icon
                      return (
                        <Link
                          key={item.name}
                          href={item.href}
                          className="flex items-center gap-3 -mx-3 rounded-lg px-3 py-2 text-base font-medium text-gray-900 hover:bg-gray-50"
                          onClick={() => setMobileMenuOpen(false)}
                        >
                          <div className="w-8 h-8 bg-[#FFF8E7] rounded-lg flex items-center justify-center">
                            <Icon className="w-4 h-4 text-[#F9A826]" />
                          </div>
                          <div>
                            <div className="font-medium">{item.name}</div>
                            <div className="text-sm text-gray-500">{item.description}</div>
                          </div>
                        </Link>
                      )
                    })}
                  </div>
                </div>

                {/* Main Navigation */}
                <div className="py-6">
                  <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-4">Navigation</h3>
                  <div className="space-y-2">
                    {mainNavigation.map((item) => (
                      <Link
                        key={item.name}
                        href={item.href}
                        className={`-mx-3 block rounded-lg px-3 py-2 text-base font-medium leading-7 transition-colors ${
                          isActive(item.href) 
                            ? 'text-[#00726C] bg-[#E6F4F3]'
                            : 'text-gray-900 hover:bg-gray-50'
                        }`}
                        onClick={() => setMobileMenuOpen(false)}
                      >
                        {item.name}
                      </Link>
                    ))}
                  </div>
                </div>
                <div className="py-6 space-y-4">
                  <div className="relative">
                    <select
                      value={language}
                      onChange={(e) => setLanguage(e.target.value)}
                      className="w-full appearance-none bg-transparent border border-gray-300 rounded-lg px-5 pr-10 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    >
                      <option value="en">English</option>
                      <option value="ha">Hausa</option>
                      <option value="yo">Yoruba</option>
                      <option value="ig">Igbo</option>
                      <option value="fr">Français</option>
                      <option value="sw">Kiswahili</option>
                    </select>
                  </div>
                  <Link href="/auth/login" onClick={() => setMobileMenuOpen(false)}>
                    <Button variant="ghost" className="w-full">
                      <LogIn className="w-4 h-4 mr-2" />
                      Sign In
                    </Button>
                  </Link>
                  <Link href="/auth/register" onClick={() => setMobileMenuOpen(false)}>
                    <Button className="w-full">
                      Get Started
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}

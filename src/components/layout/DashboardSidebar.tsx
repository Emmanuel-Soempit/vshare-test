'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { 
  LayoutDashboard, 
  Map, 
  Users, 
  CreditCard, 
  Settings, 
  HelpCircle, 
  ChevronRight,
  Plus,
  FolderOpen
} from 'lucide-react'

const navigation = [
  { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
  { name: 'My Maps', href: '/dashboard/maps', icon: Map },
  { name: 'Templates', href: '/dashboard/templates', icon: FolderOpen },
  { name: 'Team', href: '/dashboard/team', icon: Users },
  { name: 'Billing', href: '/dashboard/billing', icon: CreditCard },
  { name: 'Settings', href: '/dashboard/settings', icon: Settings },
  { name: 'Help', href: '/dashboard/help', icon: HelpCircle },
]

const quickActions = [
  { name: 'Create New Map', href: '/editor', icon: Plus, color: 'bg-[#00726C]' },
  { name: 'Browse Templates', href: '/templates', icon: FolderOpen, color: 'bg-[#F9A826]' },
  { name: 'Invite Team', href: '/dashboard/team', icon: Users, color: 'bg-gray-600' },
]

const recentMaps = [
  { name: 'Career Growth Plan', href: '/map/1', lastModified: '2 hours ago' },
  { name: 'Family Goals 2024', href: '/map/2', lastModified: '1 day ago' },
  { name: 'Business Strategy', href: '/map/3', lastModified: '3 days ago' },
]

export default function DashboardSidebar() {
  const [isCollapsed, setIsCollapsed] = useState(false)
  const pathname = usePathname()

  const isActive = (href: string) => {
    if (href === '/dashboard') {
      return pathname === '/dashboard'
    }
    return pathname.startsWith(href)
  }

  return (
    <div className={`bg-white border-r border-gray-50 transition-all duration-300 ${
      isCollapsed ? 'w-16' : 'w-64'
    }`}>
      <div className="flex flex-col h-full">
        {/* Header */}
        <div className="p-4 border-b border-gray-50">
          <div className="flex items-center justify-between">
            {!isCollapsed && (
              <div className="flex items-center space-x-3">
                <Image
                  src="/Vshare-02.png"
                  alt="Logo"
                  width={90}
                  height={90}
                  className="rounded"
                />
              </div>
            )}
            {isCollapsed && (
              <div className="flex items-center justify-center w-full">
                <Image
                  src="/Vshare-02.png"
                  alt="Logo"
                  width={20}
                  height={20}
                  className="rounded"
                />
              </div>
            )}
            <button
              onClick={() => setIsCollapsed(!isCollapsed)}
              className="p-1 rounded hover:bg-gray-50 transition-colors"
            >
              <ChevronRight className={`w-4 h-4 text-gray-400 transition-transform ${
                isCollapsed ? 'rotate-0' : 'rotate-180'
              }`} />
            </button>
          </div>
        </div>

        {/* Quick Actions */}
        {!isCollapsed && (
          <div className="p-4 border-b border-gray-50">
            <h3 className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-3">Quick Actions</h3>
            <div className="space-y-1">
              {quickActions.map((action) => {
                const Icon = action.icon
                return (
                  <Link
                    key={action.name}
                    href={action.href}
                    className="flex items-center gap-3 p-2 rounded hover:bg-gray-50 transition-colors group"
                  >
                    <div className={`w-8 h-8 ${action.color} rounded flex items-center justify-center`}>
                      <Icon className="w-4 h-4 text-white" />
                    </div>
                    <span className="text-sm text-gray-700 group-hover:text-gray-900">
                      {action.name}
                    </span>
                  </Link>
                )
              })}
            </div>
          </div>
        )}

        {/* Main Navigation */}
        <div className="flex-1 p-4">
          <nav className="space-y-1">
            {navigation.map((item) => {
              const Icon = item.icon
              const active = isActive(item.href)
              
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`flex items-center gap-3 px-3 py-2 rounded text-sm transition-colors ${
                    active
                      ? 'bg-[#00726C]/5 text-[#00726C]'
                      : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                  }`}
                >
                  <Icon className={`w-5 h-5 ${active ? 'text-[#00726C]' : 'text-gray-400'}`} />
                  {!isCollapsed && <span>{item.name}</span>}
                </Link>
              )
            })}
          </nav>
        </div>

        {/* Recent Maps */}
        {!isCollapsed && (
          <div className="p-4 border-t border-gray-50">
            <h3 className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-3">Recent Maps</h3>
            <div className="space-y-1">
              {recentMaps.map((map) => (
                <Link
                  key={map.name}
                  href={map.href}
                  className="flex items-center justify-between p-2 rounded hover:bg-gray-50 transition-colors group"
                >
                  <div className="flex items-center gap-3 min-w-0 flex-1">
                    <div className="w-6 h-6 bg-[#00726C] rounded flex items-center justify-center flex-shrink-0">
                      <Map className="w-3 h-3 text-white" />
                    </div>
                    <span className="text-sm text-gray-700 group-hover:text-gray-900 truncate">
                      {map.name}
                    </span>
                  </div>
                  <span className="text-xs text-gray-400 ml-2">{map.lastModified}</span>
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* User Profile */}
        <div className="p-4 border-t border-gray-50">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-[#00726C] rounded-full flex items-center justify-center">
              <span className="text-white font-medium text-sm">A</span>
            </div>
            {!isCollapsed && (
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900 truncate">Aisha Mohammed</p>
                <p className="text-xs text-gray-500 truncate">Pro Plan</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

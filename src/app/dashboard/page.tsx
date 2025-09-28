'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import DashboardSidebar from '@/components/layout/DashboardSidebar'
import { 
  Plus, 
  Search, 
  Filter, 
  Grid, 
  List, 
  MoreVertical,
  Eye,
  Edit,
  Share2,
  Download,
  CircleCheckBig,
  PersonStanding,
  LoaderCircle,
  Goal
} from 'lucide-react'
import { dummyMaps } from '@/lib/dummy-data'
import { formatDate } from '@/lib/utils'

export default function DashboardPage() {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
  const [searchQuery, setSearchQuery] = useState('')

  const filteredMaps = dummyMaps.filter(map =>
    map.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    map.description.toLowerCase().includes(searchQuery.toLowerCase())
  )

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <DashboardSidebar />

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Top Header */}
        <header className="bg-white border-b border-gray-50 px-6 py-4">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-2xl font-semibold text-gray-900">Dashboard</h1>
              <p className="text-sm text-gray-600">Welcome back, Aisha! Here&apos;s what&apos;s happening with your vision maps.</p>
            </div>
            
            <div className="flex items-center space-x-4">
              <Button 
                variant="outline" 
                size="sm" 
                className="border-gray-200 text-gray-700 hover:bg-gray-50"
              >
                <PersonStanding className="w-4 h-4 mr-2" />
                Invite Team
              </Button>
              <div className="w-8 h-8 bg-[#00726C] rounded-full flex items-center justify-center text-white font-medium text-sm">
                A
              </div>
            </div>
          </div>
        </header>

        {/* Dashboard Content */}
        <div className="flex-1 p-6">
          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <Card className="p-6">
              <div className="flex items-center">
                <div className="p-2 bg-[#00726C]/10 rounded">
                  <Goal className="w-6 h-6 text-[#00726C]" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Total Maps</p>
                  <p className="text-2xl font-semibold text-gray-900">{dummyMaps.length}</p>
                </div>
              </div>
            </Card>
            
            <Card className="p-6">
              <div className="flex items-center">
                <div className="p-2 bg-[#F9A826]/10 rounded">
                  <CircleCheckBig className="w-6 h-6 text-[#00726C]" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Completed</p>
                  <p className="text-2xl font-semibold text-gray-900">2</p>
                </div>
              </div>
            </Card>
            
            <Card className="p-6">
              <div className="flex items-center">
                <div className="p-2 bg-gray-100 rounded">
                  <LoaderCircle className="w-6 h-6 text-gray-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">In Progress</p>
                  <p className="text-2xl font-semibold text-gray-900">3</p>
                </div>
              </div>
            </Card>
            
            <Card className="p-6">
              <div className="flex items-center">
                <div className="p-2 bg-gray-100 rounded">
                  <PersonStanding className="w-6 h-6 text-gray-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Collaborators</p>
                  <p className="text-2xl font-semibold text-gray-900">5</p>
                </div>
              </div>
            </Card>
          </div>

        {/* Actions Bar */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
          <div className="flex flex-col sm:flex-row gap-4 flex-1">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search your vision maps..."
                className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-xs focus:ring-2 focus:ring-[#00726C]/20 focus:border-[#00726C] transition-all duration-200 bg-white/80 backdrop-blur-sm"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <Button 
              variant="outline" 
              className="border-gray-200 text-gray-700 hover:bg-gray-50 hover:border-[#00726C]/20 rounded-xl transition-all duration-200"
            >
              <Filter className="w-4 h-4 mr-2" />
              Filter
            </Button>
          </div>
          
          <div className="flex items-center gap-3">
            <div className="flex border border-gray-200 rounded-xl bg-white/80 backdrop-blur-sm">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2.5 rounded-l-xs transition-all duration-200 ${
                  viewMode === 'grid' 
                    ? 'bg-[#00726C] text-white shadow-xs' 
                    : 'text-gray-600 hover:text-[#00726C] hover:bg-gray-50'
                }`}
              >
                <Grid className="w-4 h-4" />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-2.5 rounded-r-xl transition-all duration-200 ${
                  viewMode === 'list' 
                    ? 'bg-[#00726C] text-white shadow-xs' 
                    : 'text-gray-600 hover:text-[#00726C] hover:bg-gray-50'
                }`}
              >
                <List className="w-4 h-4" />
              </button>
            </div>
            <Link href="/editor">
              <Button className="bg-[#00726C] hover:shadow-lg hover:scale-105 transition-all duration-200 rounded-sm shadow-xs">
                New Map
                                <Plus className="w-4 h-4 mr-2" />

              </Button>
            </Link>
          </div>
        </div>

        {/* Vision Maps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredMaps.map((map) => (
            <Card key={map.id} className="p-6 hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">{map.title}</h3>
                  <p className="text-gray-600 text-sm mb-3">{map.description}</p>
                  <div className="flex items-center gap-2 mb-3">
                    <span className={`px-2 py-1 text-xs rounded font-medium ${
                      map.visibility === 'public' ? 'bg-green-50 text-green-700' :
                      map.visibility === 'invite-only' ? 'bg-yellow-50 text-yellow-700' :
                      'bg-gray-50 text-gray-700'
                    }`}>
                      {map.visibility}
                    </span>
                    <span className="px-2 py-1 text-xs rounded bg-gray-50 text-gray-700 font-medium capitalize">
                      {map.template}
                    </span>
                  </div>
                </div>
                <button className="p-1 hover:bg-gray-50 rounded">
                  <MoreVertical className="w-4 h-4 text-gray-400" />
                </button>
              </div>
              
              {/* Progress Bar */}
              <div className="mb-4">
                <div className="flex justify-between text-sm text-gray-600 mb-1">
                  <span>Progress</span>
                  <span>{map.progress}%</span>
                </div>
                <div className="w-full bg-gray-100 rounded-full h-2">
                  <div 
                    className="bg-[#00726C] h-2 rounded-full transition-all"
                    style={{ width: `${map.progress}%` }}
                  ></div>
                </div>
              </div>
              
              {/* Budget Info */}
              <div className="flex justify-between text-sm text-gray-600 mb-4">
                <span>Budget: ₦{map.budget.toLocaleString()}</span>
                <span>Spent: ₦{map.spent.toLocaleString()}</span>
              </div>
              
              {/* Actions */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Link href={`/map/${map.id}`}>
                    <Button variant="outline" size="sm">
                      <Eye className="w-4 h-4" />
                    </Button>
                  </Link>
                  <Link href={`/editor/${map.id}`}>
                    <Button variant="outline" size="sm">
                      <Edit className="w-4 h-4" />
                    </Button>
                  </Link>
                  <Button variant="outline" size="sm">
                    <Share2 className="w-4 h-4" />
                  </Button>
                  <Button variant="outline" size="sm">
                    <Download className="w-4 h-4" />
                  </Button>
                </div>
                <span className="text-xs text-gray-500">
                  {formatDate(map.updatedAt)}
                </span>
              </div>
            </Card>
          ))}
        </div>

        {/* Empty State */}
        {filteredMaps.length === 0 && (
          <div className="text-center py-12">
            <div className="w-24 h-24 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-4">
              <Plus className="w-12 h-12 text-gray-400" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">No vision maps found</h3>
            <p className="text-gray-600 mb-6">
              {searchQuery ? 'Try adjusting your search terms to find what you&apos;re looking for.' : 'Create your first vision map to start visualizing and achieving your goals.'}
            </p>
            <Link href="/editor">
              <Button className="bg-[#00726C] hover:bg-[#00726C]/90">
                <Plus className="w-4 h-4 mr-2" />
                Create Your First Map
              </Button>
            </Link>
          </div>
          )}
        </div>
      </div>
    </div>
  )
}

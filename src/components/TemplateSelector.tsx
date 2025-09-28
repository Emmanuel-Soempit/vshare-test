'use client'

import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { templates, createNodesFromTemplate } from '@/lib/templates'
import { useMapStore } from '@/lib/store'
import { Target, Users, Briefcase, ArrowLeft } from 'lucide-react'

interface TemplateSelectorProps {
  onSelect?: () => void
}

const categoryIcons = {
  PERSONAL: Target,
  FAMILY: Users,
  BUSINESS: Briefcase,
}

export default function TemplateSelector({ onSelect }: TemplateSelectorProps) {
  const { setNodes, setCurrentMap } = useMapStore()

  const handleTemplateSelect = (template: typeof templates[0]) => {
    const nodes = createNodesFromTemplate(template)
    setNodes(nodes)
    
    // Create a new map with the template
    const newMap = {
      id: `map-${Date.now()}`,
      title: template.name,
      description: template.description,
      visibility: 'PRIVATE' as const,
      template: template.category,
      nodes,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }
    
    setCurrentMap(newMap)
    onSelect?.()
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-50 px-6 py-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Image
              src="/Vshare-02.png"
              alt="Logo"
              width={32}
              height={32}
              className="rounded"
            />
            <div>
              <h1 className="text-xl font-semibold text-gray-900">Choose Template</h1>
              <p className="text-sm text-gray-600">Start with a pre-built template or create from scratch</p>
            </div>
          </div>
          <Link href="/dashboard">
            <Button variant="outline" size="sm" className="border-gray-200 text-gray-700 hover:bg-gray-50">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Dashboard
            </Button>
          </Link>
        </div>
      </header>

      <div className="max-w-6xl mx-auto p-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {templates.map((template) => {
            const Icon = categoryIcons[template.category]
            
            return (
              <Card key={template.id} className="p-6 hover:shadow-md transition-shadow cursor-pointer">
                <div className="text-center">
                  <div className="w-16 h-16 bg-[#00726C]/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Icon className="w-8 h-8 text-[#00726C]" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2 text-gray-900">{template.name}</h3>
                  <p className="text-gray-600 mb-4">{template.description}</p>
                  <div className="text-sm text-gray-500 mb-4">
                    {template.nodes.length} nodes included
                  </div>
                  <Button 
                    onClick={() => handleTemplateSelect(template)}
                    className="w-full bg-[#00726C] hover:bg-[#00726C]/90"
                  >
                    Use Template
                  </Button>
                </div>
              </Card>
            )
          })}
        </div>

        <div className="text-center mt-8">
          <Button 
            variant="outline" 
            onClick={() => {
              setNodes([])
              setCurrentMap(null)
              onSelect?.()
            }}
            className="border-gray-200 text-gray-700 hover:bg-gray-50"
          >
            Start from Scratch
          </Button>
        </div>
      </div>
    </div>
  )
}


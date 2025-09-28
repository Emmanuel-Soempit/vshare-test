'use client'

import React, { useRef } from 'react'
import { Target, Flag, CheckSquare } from 'lucide-react'
import { cn, formatDate } from '@/lib/utils'

interface Node {
  id: string
  type: 'VISION' | 'MILESTONE' | 'TASK'
  title: string
  description?: string
  position: { x: number; y: number }
  data: Record<string, unknown>
  parentId?: string
}

interface VisionMap {
  id: string
  title: string
  description?: string
  visibility: 'PRIVATE' | 'INVITE_ONLY' | 'PUBLIC'
  template?: 'PERSONAL' | 'FAMILY' | 'BUSINESS' | 'CUSTOM'
  nodes: Node[]
  createdAt: string
  updatedAt: string
}

interface MapViewerProps {
  map: VisionMap
}

const nodeTypes = {
  VISION: { icon: Target, color: 'bg-blue-500', label: 'Vision' },
  MILESTONE: { icon: Flag, color: 'bg-green-500', label: 'Milestone' },
  TASK: { icon: CheckSquare, color: 'bg-orange-500', label: 'Task' },
}

export default function MapViewer({ map }: MapViewerProps) {
  const svgRef = useRef<SVGSVGElement>(null)

  const renderNode = (node: Node) => {
    const nodeConfig = nodeTypes[node.type]
    const Icon = nodeConfig.icon

    return (
      <g key={node.id}>
        <rect
          x={node.position.x - 100}
          y={node.position.y - 30}
          width={200}
          height={60}
          rx={8}
          className={cn(
            'fill-white stroke-2',
            nodeConfig.color.replace('bg-', 'stroke-')
          )}
        />
        <foreignObject
          x={node.position.x - 90}
          y={node.position.y - 20}
          width={180}
          height={40}
        >
          <div className="flex items-center gap-2 text-sm">
            <Icon className="w-4 h-4" />
            <span className="font-medium truncate">{node.title}</span>
          </div>
        </foreignObject>
        
        {/* Node description tooltip */}
        {node.description && (
          <foreignObject
            x={node.position.x - 100}
            y={node.position.y + 40}
            width={200}
            height={40}
          >
            <div className="text-xs text-gray-600 text-center truncate">
              {node.description}
            </div>
          </foreignObject>
        )}
      </g>
    )
  }

  return (
    <div className="flex h-screen">
      {/* Sidebar */}
      <div className="w-80 border-r bg-gray-50 p-4">
        <div className="space-y-4">
          <div>
            <h2 className="text-lg font-semibold">{map.title}</h2>
            {map.description && (
              <p className="text-sm text-gray-600 mt-2">{map.description}</p>
            )}
          </div>

          {/* Node List */}
          <div className="space-y-2">
            <h3 className="font-medium">Nodes ({map.nodes.length})</h3>
            <div className="space-y-1 max-h-60 overflow-y-auto">
              {map.nodes.map((node) => {
                const nodeConfig = nodeTypes[node.type]
                const Icon = nodeConfig.icon
                
                return (
                  <div
                    key={node.id}
                    className="p-2 rounded bg-white border"
                  >
                    <div className="flex items-center gap-2">
                      <Icon className="w-3 h-3" />
                      <span className="text-sm truncate">{node.title}</span>
                    </div>
                    {node.description && (
                      <p className="text-xs text-gray-500 mt-1 truncate">
                        {node.description}
                      </p>
                    )}
                  </div>
                )
              })}
            </div>
          </div>

          {/* Map Info */}
          <div className="text-xs text-gray-500 space-y-1">
            <div>Template: {map.template || 'Custom'}</div>
            <div>Visibility: {map.visibility}</div>
            <div>Created: {formatDate(map.createdAt)}</div>
            <div>Updated: {formatDate(map.updatedAt)}</div>
          </div>
        </div>
      </div>

      {/* Canvas */}
      <div className="flex-1 relative">
        <svg
          ref={svgRef}
          className="w-full h-full bg-white"
        >
          {/* Grid */}
          <defs>
            <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
              <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#e5e7eb" strokeWidth="1"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
          
          {/* Connections */}
          {map.nodes.map((node) => {
            if (!node.parentId) return null
            const parent = map.nodes.find(n => n.id === node.parentId)
            if (!parent) return null
            
            return (
              <line
                key={`${parent.id}-${node.id}`}
                x1={parent.position.x}
                y1={parent.position.y}
                x2={node.position.x}
                y2={node.position.y}
                stroke="#d1d5db"
                strokeWidth="2"
                markerEnd="url(#arrowhead)"
              />
            )
          })}
          
          {/* Arrow marker */}
          <defs>
            <marker
              id="arrowhead"
              markerWidth="10"
              markerHeight="7"
              refX="9"
              refY="3.5"
              orient="auto"
            >
              <polygon points="0 0, 10 3.5, 0 7" fill="#d1d5db" />
            </marker>
          </defs>
          
          {/* Nodes */}
          {map.nodes.map(renderNode)}
        </svg>
      </div>
    </div>
  )
}


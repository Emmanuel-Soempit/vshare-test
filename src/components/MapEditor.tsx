'use client'

import React, { useRef, useState, useCallback } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { useMapStore, Node } from '@/lib/store'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { 
  Target, 
  Flag, 
  CheckSquare, 
  Edit, 
  Trash2, 
  Save, 
  Download, 
  ZoomIn,
  ZoomOut,
  Move,
  MousePointer,
  Layers,
  Share,
  Grid,
  Eye
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { exportMapAsImage, exportMapAsPDF } from '@/lib/export'

const nodeTypes = {
  VISION: { icon: Target, color: 'bg-[#00726C]', label: 'Vision' },
  MILESTONE: { icon: Flag, color: 'bg-[#F9A826]', label: 'Milestone' },
  TASK: { icon: CheckSquare, color: 'bg-gray-600', label: 'Task' },
}

export default function MapEditor() {
  const svgRef = useRef<SVGSVGElement>(null)
  const [draggedNode, setDraggedNode] = useState<string | null>(null)
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 })
  const [isAddingNode, setIsAddingNode] = useState(false)
  const [newNodeType, setNewNodeType] = useState<'VISION' | 'MILESTONE' | 'TASK'>('VISION')
  const [newNodeTitle, setNewNodeTitle] = useState('')
  const [newNodeDescription, setNewNodeDescription] = useState('')
  const [editingNode, setEditingNode] = useState<Node | null>(null)
  const [isExporting, setIsExporting] = useState(false)
  const [selectedTool, setSelectedTool] = useState<'select' | 'move'>('select')
  const [showGrid, setShowGrid] = useState(true)
  const [zoom, setZoom] = useState(1)
  const [isConnecting, setIsConnecting] = useState(false)
  const [connectionStart, setConnectionStart] = useState<string | null>(null)
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [connections, setConnections] = useState<Array<{
    id: string
    from: string
    to: string
    label?: string
  }>>([])

  const {
    nodes,
    selectedNode,
    isEditing,
    addNode,
    updateNode,
    deleteNode,
    setSelectedNode,
    setIsEditing,
    moveNode,
    setNodes,
    clearAll,
  } = useMapStore()

  // Clear duplicates on mount
  React.useEffect(() => {
    const uniqueNodes = nodes.reduce((acc: Node[], current: Node) => {
      const exists = acc.find(item => item.id === current.id)
      if (!exists) {
        acc.push(current)
      }
      return acc
    }, [])
    
    if (uniqueNodes.length !== nodes.length) {
      console.log('Found duplicates, cleaning...', nodes.length, 'to', uniqueNodes.length)
      setNodes(uniqueNodes)
    }
  }, [nodes, setNodes])

  // Enhanced mouse handlers with proper canvas interactions
  const getMousePosition = useCallback((e: React.MouseEvent) => {
    if (!svgRef.current) return { x: 0, y: 0 }
    const rect = svgRef.current.getBoundingClientRect()
    // Simplified coordinate calculation without complex transformations
    return {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    }
  }, [])

  const handleMouseDown = useCallback((e: React.MouseEvent, nodeId: string) => {
    e.preventDefault()
    e.stopPropagation()
    
    console.log('MouseDown triggered for node:', nodeId)
    
    // Always allow dragging when clicking on a node
    setDraggedNode(nodeId)
    setSelectedNode(nodes.find(n => n.id === nodeId) || null)
    
    const mousePos = getMousePosition(e)
    const node = nodes.find(n => n.id === nodeId)
    if (node) {
      const offset = {
        x: mousePos.x - node.position.x,
        y: mousePos.y - node.position.y,
      }
      console.log('Setting drag offset:', offset, 'mousePos:', mousePos, 'nodePos:', node.position)
      setDragOffset(offset)
    }
  }, [nodes, setSelectedNode, getMousePosition])

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    const mousePos = getMousePosition(e)
    setMousePosition(mousePos)

    // Handle node dragging
    if (draggedNode) {
      const newPosition = {
        x: mousePos.x - dragOffset.x,
        y: mousePos.y - dragOffset.y,
      }
      console.log('Dragging node:', draggedNode, 'to position:', newPosition)
      moveNode(draggedNode, newPosition)
    }

    // Handle canvas panning - disabled for now
    // if (isPanning && selectedTool === 'move') {
    //   const deltaX = e.clientX - panStart.x
    //   const deltaY = e.clientY - panStart.y
    //   setCanvasOffset(prev => ({
    //     x: prev.x + deltaX,
    //     y: prev.y + deltaY
    //   }))
    //   setPanStart({ x: e.clientX, y: e.clientY })
    // }
  }, [draggedNode, dragOffset, moveNode, getMousePosition])

    const handleMouseUp = useCallback((e: React.MouseEvent) => {
    const pos = getMousePosition(e)
    
    // Handle connection completion
    if (isConnecting && connectionStart) {
      const targetNode = nodes.find(node => {
        const rect = {
          x: node.position.x - 100,
          y: node.position.y - 30,
          width: 200,
          height: 60
        }
        return pos.x >= rect.x && pos.x <= rect.x + rect.width &&
               pos.y >= rect.y && pos.y <= rect.y + rect.height
      })
      
      if (targetNode && targetNode.id !== connectionStart) {
        // Create new connection
        const newConnection = {
          id: `conn-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
          from: connectionStart,
          to: targetNode.id,
          label: ''
        }
        setConnections(prev => [...prev, newConnection])
      }
    }
    
    setDraggedNode(null)
    setIsConnecting(false)
    setConnectionStart(null)
  }, [isConnecting, connectionStart, nodes, getMousePosition])

  const handleCanvasMouseDown = useCallback(() => {
    // Deselect nodes when clicking on empty canvas
    setSelectedNode(null)
  }, [setSelectedNode])

  const handleDoubleClick = useCallback((e: React.MouseEvent) => {
    if (selectedTool === 'select') {
      const mousePos = getMousePosition(e)
      
      // Create a new node at double-click position
      const newNode: Node = {
        id: `node-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
        type: 'VISION',
        title: 'New Vision',
        description: '',
        position: mousePos,
        data: {},
      }
      
      addNode(newNode)
      setSelectedNode(newNode)
    }
  }, [selectedTool, getMousePosition, addNode, setSelectedNode])

  const handleDeleteNode = useCallback((nodeId: string) => {
    deleteNode(nodeId)
    if (selectedNode?.id === nodeId) {
      setSelectedNode(null)
    }
  }, [deleteNode, selectedNode, setSelectedNode])

  // Keyboard shortcuts
  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    if (e.key === 'Delete' && selectedNode) {
      handleDeleteNode(selectedNode.id)
    }
    if (e.key === 'Escape') {
      setSelectedNode(null)
      setIsConnecting(false)
      setConnectionStart(null)
    }
    if (e.ctrlKey || e.metaKey) {
      if (e.key === 'z') {
        e.preventDefault()
        // Undo functionality
      }
      if (e.key === 'y') {
        e.preventDefault()
        // Redo functionality
      }
    }
  }, [selectedNode, handleDeleteNode, setSelectedNode])

  // Add keyboard event listeners
  React.useEffect(() => {
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [handleKeyDown])

  const handleAddNode = useCallback(() => {
    if (!newNodeTitle.trim()) return

    // Position new nodes in a nice spread pattern
    const baseX = 300
    const baseY = 200
    const nodeCount = nodes.length
    const offsetX = (nodeCount % 3) * 200
    const offsetY = Math.floor(nodeCount / 3) * 120

    const newNode: Node = {
      id: `node-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      type: newNodeType,
      title: newNodeTitle,
      description: newNodeDescription,
      position: { x: baseX + offsetX, y: baseY + offsetY },
      data: {},
    }

    addNode(newNode)
    setSelectedNode(newNode) // Auto-select the new node
    setNewNodeTitle('')
    setNewNodeDescription('')
    setIsAddingNode(false)
  }, [newNodeType, newNodeTitle, newNodeDescription, addNode, nodes.length, setSelectedNode])

  const handleEditNode = useCallback((node: Node) => {
    setEditingNode(node)
    setIsEditing(true)
  }, [setIsEditing])

  const handleSaveNode = useCallback(() => {
    if (editingNode) {
      updateNode(editingNode.id, {
        title: editingNode.title,
        description: editingNode.description,
        data: editingNode.data,
      })
      setEditingNode(null)
      setIsEditing(false)
    }
  }, [editingNode, updateNode, setIsEditing])

  const handleExportPNG = useCallback(async () => {
    if (!svgRef.current) return
    
    setIsExporting(true)
    try {
      await exportMapAsImage(svgRef.current as unknown as HTMLElement, `vmap-${Date.now()}`, 1)
    } catch (error) {
      console.error('Export failed:', error)
    } finally {
      setIsExporting(false)
    }
  }, [])

  const handleExportPDF = useCallback(async () => {
    if (!svgRef.current) return
    
    setIsExporting(true)
    try {
      await exportMapAsPDF(svgRef.current as unknown as HTMLElement, `vmap-${Date.now()}`, 1)
    } catch (error) {
      console.error('Export failed:', error)
    } finally {
      setIsExporting(false)
    }
  }, [])

  const renderNode = (node: Node) => {
    const nodeConfig = nodeTypes[node.type]
    const Icon = nodeConfig.icon
    const isSelected = selectedNode?.id === node.id
    const isDragging = draggedNode === node.id

    return (
      <g key={node.id} className={isDragging ? 'cursor-grabbing' : 'cursor-grab'}>
        {/* Simple node background */}
        <rect
          x={node.position.x - 80}
          y={node.position.y - 20}
          width={160}
          height={40}
          rx={6}
          fill={isDragging ? "#f8fafc" : "white"}
          stroke={isSelected ? "#00726C" : "#e2e8f0"}
          strokeWidth={isSelected ? "1.5" : "1"}
          className="transition-all hover:stroke-gray-300"
          onMouseDown={(e) => handleMouseDown(e, node.id)}
          onClick={() => setSelectedNode(node)}
          onDoubleClick={() => handleEditNode(node)}
        />
        
        {/* Minimal selection indicator */}
        {isSelected && (
          <rect
            x={node.position.x - 82}
            y={node.position.y - 22}
            width={164}
            height={44}
            rx={7}
            fill="none"
            stroke="#00726C"
            strokeWidth="0.5"
            opacity="0.3"
          />
        )}
        
        {/* Node content */}
        <foreignObject
          x={node.position.x - 75}
          y={node.position.y - 15}
          width={150}
          height={30}
        >
          <div className="flex items-center gap-2 text-sm h-full px-1">
            <div className={cn(
              "w-5 h-5 rounded-xs flex items-center justify-center flex-shrink-0",
              node.type === 'VISION' ? 'bg-[#00726C]/8' :
              node.type === 'MILESTONE' ? 'bg-[#F9A826]/8' : 'bg-gray-50'
            )}>
              <Icon className={cn(
                "w-3 h-3",
                node.type === 'VISION' ? 'text-[#00726C]' :
                node.type === 'MILESTONE' ? 'text-[#F9A826]' : 'text-gray-500'
              )} />
            </div>
            <span className="text-xs font-medium text-gray-700 truncate flex-1">{node.title}</span>
          </div>
        </foreignObject>
        
        {/* Subtle connection points - only show on hover/select */}
        {isSelected && (
          <>
            <circle
              cx={node.position.x}
              cy={node.position.y - 20}
              r="2"
              fill="#00726C"
              opacity="0.6"
              className="cursor-crosshair"
              onMouseDown={(e) => {
                e.stopPropagation()
                setIsConnecting(true)
                setConnectionStart(node.id)
              }}
            />
            <circle
              cx={node.position.x + 80}
              cy={node.position.y}
              r="2"
              fill="#00726C"
              opacity="0.6"
              className="cursor-crosshair"
              onMouseDown={(e) => {
                e.stopPropagation()
                setIsConnecting(true)
                setConnectionStart(node.id)
              }}
            />
            <circle
              cx={node.position.x}
              cy={node.position.y + 20}
              r="2"
              fill="#00726C"
              opacity="0.6"
              className="cursor-crosshair"
              onMouseDown={(e) => {
                e.stopPropagation()
                setIsConnecting(true)
                setConnectionStart(node.id)
              }}
            />
            <circle
              cx={node.position.x - 80}
              cy={node.position.y}
              r="2"
              fill="#00726C"
              opacity="0.6"
              className="cursor-crosshair"
              onMouseDown={(e) => {
                e.stopPropagation()
                setIsConnecting(true)
                setConnectionStart(node.id)
              }}
            />
          </>
        )}
        
        {/* Minimal quick actions - only edit on double click */}
        {isSelected && !isDragging && (
          <foreignObject
            x={node.position.x + 85}
            y={node.position.y - 15}
            width={40}
            height={30}
          >
            <div className="flex gap-1">
              <button
                className="w-6 h-6 bg-white border border-gray-200 rounded hover:bg-gray-50 flex items-center justify-center transition-colors"
                onClick={(e) => {
                  e.stopPropagation()
                  handleDeleteNode(node.id)
                }}
              >
                <Trash2 className="w-3 h-3 text-gray-400 hover:text-red-500" />
              </button>
            </div>
          </foreignObject>
        )}
      </g>
    )
  }

  return (
    <div className="h-screen bg-white flex flex-col">
      {/* Top Toolbar */}
      <header className="h-16 bg-white border-b border-gray-100 flex items-center justify-between px-4 z-10">
        {/* Left Section */}
        <div className="flex items-center space-x-4">
          <Link href="/dashboard" className="flex items-center space-x-2 hover:bg-gray-50 p-2 rounded-lg transition-colors">
            <Image
              src="/Vshare-02.png"
              alt="Logo"
              width={64}
              height={6}
              className="rounded"
            />
            <span className="font-medium text-gray-700">Back to Dashboard</span>
          </Link>
          
          <div className="h-6 w-px bg-gray-200" />
          
          <div className="flex items-center space-x-1">
            <button
              onClick={() => setSelectedTool('select')}
              className={cn(
                "p-2 rounded-lg transition-colors",
                selectedTool === 'select' ? 'bg-[#00726C] text-white' : 'hover:bg-gray-100 text-gray-600'
              )}
            >
              <MousePointer className="w-4 h-4" />
            </button>
            <button
              onClick={() => setSelectedTool('move')}
              className={cn(
                "p-2 rounded-lg transition-colors",
                selectedTool === 'move' ? 'bg-[#00726C] text-white' : 'hover:bg-gray-100 text-gray-600'
              )}
            >
              <Move className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Center Section - Node Tools */}
        <div className="flex items-center space-x-2 bg-gray-50 rounded-xs p-1">
          <Dialog open={isAddingNode} onOpenChange={setIsAddingNode}>
            <DialogTrigger asChild>
              <Button 
                size="sm" 
                className="h-8 px-4 bg-[#00726C] hover:bg-[#00726C]/90 text-white"
                onClick={() => {
                  setNewNodeType('VISION')
                  setNewNodeTitle('My Vision')
                }}
              >
                <Target className="w-4 h-4 mr-2" />
                Add Vision
              </Button>
            </DialogTrigger>
          </Dialog>
          
          <Button 
            size="sm" 
            variant="outline"
            className="h-8 px-3 hover:bg-white hover:shadow-sm border-gray-200"
            onClick={() => {
              setNewNodeType('MILESTONE')
              setNewNodeTitle('New Milestone')
              setIsAddingNode(true)
            }}
          >
            <Flag className="w-4 h-4 mr-2 text-[#F9A826]" />
            Milestone
          </Button>
          
          <Button 
            size="sm" 
            variant="outline"
            className="h-8 px-3 hover:bg-white hover:shadow-sm border-gray-200"
            onClick={() => {
              setNewNodeType('TASK')
              setNewNodeTitle('New Task')
              setIsAddingNode(true)
            }}
          >
            <CheckSquare className="w-4 h-4 mr-2 text-gray-600" />
            Task
          </Button>
        </div>

        {/* Right Section */}
        <div className="flex items-center space-x-2">
          <div className="flex items-center space-x-1 bg-gray-50 rounded-xs p-1">
            <button
              onClick={() => setZoom(Math.max(0.1, zoom - 0.1))}
              className="p-1.5 hover:bg-white rounded transition-colors"
            >
              <ZoomOut className="w-4 h-4 text-gray-600" />
            </button>
            <span className="text-sm text-gray-600 px-2 min-w-[3rem] text-center">
              {Math.round(zoom * 100)}%
            </span>
            <button
              onClick={() => setZoom(Math.min(3, zoom + 0.1))}
              className="p-1.5 hover:bg-white rounded transition-colors"
            >
              <ZoomIn className="w-4 h-4 text-gray-600" />
            </button>
          </div>
          
          <button
            onClick={() => setShowGrid(!showGrid)}
            className={cn(
              "p-2 rounded-lg transition-colors",
              showGrid ? 'bg-[#00726C] text-white' : 'hover:bg-gray-100 text-gray-600'
            )}
          >
            <Grid className="w-4 h-4" />
          </button>
          
          <div className="h-6 w-px bg-gray-200" />
          
          <div className="relative">
            <Button 
              size="sm" 
              variant="outline"
              onClick={handleExportPNG}
              disabled={isExporting}
              className="border-gray-200"
            >
              <Download className="w-4 h-4 mr-2" />
              Export PNG
            </Button>
          </div>

          {/* Debug clear button */}
          <div className="relative">
            <Button 
              size="sm" 
              variant="outline"
              onClick={() => {
                console.log('Clearing all nodes...')
                clearAll()
              }}
              className="border-red-200 text-red-600 hover:bg-red-50"
            >
              Clear All
            </Button>
          </div>
          
          <Button 
            size="sm" 
            variant="outline"
            onClick={handleExportPDF}
            disabled={isExporting}
            className="border-gray-200"
          >
            <Download className="w-4 h-4 mr-2" />
            Export PDF
          </Button>
          
          <Button 
            size="sm"
            className="bg-[#00726C] hover:bg-[#00726C]/90"
          >
            <Share className="w-4 h-4 mr-2" />
            Share
          </Button>
        </div>
      </header>

      {/* Main Content Area */}
      <div className="flex-1 flex relative">
        {/* Left Floating Panel - Properties */}
        {selectedNode && (
          <div className="absolute top-4 left-4 w-80 bg-white rounded-lg shadow-lg border border-gray-100 z-20">
            <div className="p-4 border-b border-gray-50">
              <div className="flex items-center justify-between">
                <h3 className="font-medium text-gray-900">Node Properties</h3>
                <button
                  onClick={() => setSelectedNode(null)}
                  className="p-1 hover:bg-gray-100 rounded"
                >
                  <span className="text-gray-400">×</span>
                </button>
              </div>
            </div>
            <div className="p-4 space-y-4">
              <div className="flex items-center gap-3">
                {React.createElement(nodeTypes[selectedNode.type].icon, { 
                  className: cn(
                    "w-8 h-8 p-1.5 rounded",
                    selectedNode.type === 'VISION' ? 'bg-[#00726C]/10 text-[#00726C]' :
                    selectedNode.type === 'MILESTONE' ? 'bg-[#F9A826]/10 text-[#F9A826]' : 'bg-gray-100 text-gray-600'
                  )
                })}
                <div>
                  <h4 className="font-medium text-gray-900">{selectedNode.title}</h4>
                  <p className="text-sm text-gray-500">{nodeTypes[selectedNode.type].label}</p>
                </div>
              </div>
              {selectedNode.description && (
                <p className="text-sm text-gray-600 leading-relaxed">{selectedNode.description}</p>
              )}
              <div className="flex gap-2">
                <Button 
                  size="sm" 
                  onClick={() => handleEditNode(selectedNode)}
                  className="bg-[#00726C] hover:bg-[#00726C]/90 text-white"
                >
                  <Edit className="w-4 h-4 mr-2" />
                  Edit
                </Button>
                <Button 
                  size="sm" 
                  variant="outline"
                  onClick={() => handleDeleteNode(selectedNode.id)}
                  className="border-red-200 text-red-600 hover:bg-red-50"
                >
                  <Trash2 className="w-4 h-4 mr-2" />
                  Delete
                </Button>
              </div>
            </div>
          </div>
        )}

        {/* Right Floating Panel - Layers */}
        {nodes.length > 0 && (
          <div className="absolute top-4 right-4 w-64 bg-white rounded-lg shadow-lg border border-gray-100 z-20">
            <div className="p-4 border-b border-gray-50">
              <div className="flex items-center gap-2">
                <Layers className="w-4 h-4 text-gray-600" />
                <h3 className="font-medium text-gray-900">Layers</h3>
                <span className="text-sm text-gray-500">({nodes.length})</span>
              </div>
            </div>
            <div className="p-2 max-h-64 overflow-y-auto">
              {nodes.map((node, index) => {
                // Debug logging
                if (process.env.NODE_ENV === 'development') {
                  console.log(`Rendering node ${index}:`, node.id, node.title)
                }
                
                return (
                  <button
                    key={`${node.id}-${index}`} // Use index as backup to prevent duplicates
                    onClick={() => setSelectedNode(node)}
                    className={cn(
                      'w-full p-3 rounded-lg text-left transition-colors mb-1',
                      selectedNode?.id === node.id 
                        ? 'bg-[#00726C]/5 border border-[#00726C]/20' 
                        : 'hover:bg-gray-50'
                    )}
                  >
                    <div className="flex items-center gap-3">
                      {React.createElement(nodeTypes[node.type].icon, { 
                        className: cn(
                          "w-4 h-4",
                          node.type === 'VISION' ? 'text-[#00726C]' :
                          node.type === 'MILESTONE' ? 'text-[#F9A826]' : 'text-gray-600'
                        )
                      })}
                      <span className="text-sm font-medium text-gray-900 truncate flex-1">{node.title}</span>
                      <div
                        onClick={(e) => {
                          e.stopPropagation()
                          // Toggle visibility
                        }}
                        className="p-1 hover:bg-gray-200 rounded cursor-pointer"
                      >
                        <Eye className="w-3 h-3 text-gray-400" />
                      </div>
                    </div>
                  </button>
                )
              })}
            </div>
          </div>
        )}

        {/* Canvas */}
        <div className="flex-1 bg-white relative overflow-hidden">
          {/* Empty state with helpful instructions */}
          {nodes.length === 0 && (
            <div className="absolute inset-0 flex items-center justify-center z-10">
              <div className="text-center max-w-md mx-auto p-6">
                <div className="w-16 h-16 bg-gray-100 rounded-xs flex items-center justify-center mx-auto mb-4">
                  <Target className="w-8 h-8 text-gray-400" />
                </div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">Create your first vision</h3>
                <p className="text-gray-500 mb-4">Start by adding a vision node to begin mapping your goals and milestones.</p>
                <div className="space-y-2 text-sm text-gray-400">
                  <p>• Click the Vision button above to add a node</p>
                  <p>• Double-click any node to edit it</p>
                  <p>• Drag nodes to move them around</p>
                  <p>• Click and drag from connection points to link nodes</p>
                </div>
              </div>
            </div>
          )}
          
          <svg
            ref={svgRef}
            className="w-full h-full"
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
            onMouseDown={handleCanvasMouseDown}
            onDoubleClick={handleDoubleClick}
          >
            {/* Subtle grid */}
            {showGrid && (
              <defs>
                <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
                  <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#f1f5f9" strokeWidth="0.5"/>
                </pattern>
              </defs>
            )}
            {showGrid && <rect width="100%" height="100%" fill="url(#grid)" />}
            
            {/* Connections */}
            {connections.map((connection) => {
              const fromNode = nodes.find(n => n.id === connection.from)
              const toNode = nodes.find(n => n.id === connection.to)
              
              if (!fromNode || !toNode) return null

              // Calculate connection points based on node positions
              const dx = toNode.position.x - fromNode.position.x
              const dy = toNode.position.y - fromNode.position.y
              const distance = Math.sqrt(dx * dx + dy * dy)
              
              // Determine best connection points
              let fromPoint, toPoint
              
              if (Math.abs(dx) > Math.abs(dy)) {
                // Horizontal connection
                if (dx > 0) {
                  fromPoint = { x: fromNode.position.x + 80, y: fromNode.position.y }
                  toPoint = { x: toNode.position.x - 80, y: toNode.position.y }
                } else {
                  fromPoint = { x: fromNode.position.x - 80, y: fromNode.position.y }
                  toPoint = { x: toNode.position.x + 80, y: toNode.position.y }
                }
              } else {
                // Vertical connection
                if (dy > 0) {
                  fromPoint = { x: fromNode.position.x, y: fromNode.position.y + 20 }
                  toPoint = { x: toNode.position.x, y: toNode.position.y - 20 }
                } else {
                  fromPoint = { x: fromNode.position.x, y: fromNode.position.y - 20 }
                  toPoint = { x: toNode.position.x, y: toNode.position.y + 20 }
                }
              }

              // Create subtle curved path
              const midX = (fromPoint.x + toPoint.x) / 2
              const midY = (fromPoint.y + toPoint.y) / 2
              const controlOffset = Math.min(distance * 0.2, 60)
              
              let control1, control2
              
              if (Math.abs(dx) > Math.abs(dy)) {
                control1 = { x: fromPoint.x + controlOffset * Math.sign(dx), y: fromPoint.y }
                control2 = { x: toPoint.x - controlOffset * Math.sign(dx), y: toPoint.y }
              } else {
                control1 = { x: fromPoint.x, y: fromPoint.y + controlOffset * Math.sign(dy) }
                control2 = { x: toPoint.x, y: toPoint.y - controlOffset * Math.sign(dy) }
              }

              const pathData = `M ${fromPoint.x} ${fromPoint.y} C ${control1.x} ${control1.y}, ${control2.x} ${control2.y}, ${toPoint.x} ${toPoint.y}`

              return (
                <g key={connection.id}>
                  {/* Minimal connection line */}
                  <path
                    d={pathData}
                    fill="none"
                    stroke="#94a3b8"
                    strokeWidth="1"
                    opacity="0.5"
                    className="hover:opacity-80 transition-opacity"
                    markerEnd="url(#arrowhead)"
                  />
                  
                  {/* Connection label */}
                  {connection.label && (
                    <foreignObject
                      x={midX - 30}
                      y={midY - 8}
                      width={60}
                      height={16}
                    >
                      <div className="bg-white px-2 py-0.5 text-xs rounded border border-gray-100 text-center text-gray-600">
                        {connection.label}
                      </div>
                    </foreignObject>
                  )}
                </g>
              )
            })}
            
            {/* Legacy parent-child connections */}
            {nodes.map((node) => {
              if (!node.parentId) return null
              const parent = nodes.find(n => n.id === node.parentId)
              if (!parent) return null
              
              return (
                <line
                  key={`legacy-${parent.id}-${node.id}`}
                  x1={parent.position.x}
                  y1={parent.position.y}
                  x2={node.position.x}
                  y2={node.position.y}
                  stroke="#00726C"
                  strokeWidth="1"
                  strokeOpacity="0.2"
                  strokeDasharray="5,5"
                />
              )
            })}
            
            {/* Active connection being drawn */}
            {isConnecting && connectionStart && mousePosition && (
              <line
                x1={nodes.find(n => n.id === connectionStart)?.position.x || 0}
                y1={nodes.find(n => n.id === connectionStart)?.position.y || 0}
                x2={mousePosition.x}
                y2={mousePosition.y}
                stroke="#00726C"
                strokeWidth="2"
                strokeDasharray="5,5"
                opacity="0.5"
              />
            )}
            
            {/* Subtle arrow marker */}
            <defs>
              <marker
                id="arrowhead"
                markerWidth="6"
                markerHeight="4"
                refX="5"
                refY="2"
                orient="auto"
              >
                <polygon points="0 0, 6 2, 0 4" fill="#94a3b8" fillOpacity="0.5" />
              </marker>
            </defs>
            
            {/* Nodes */}
            {nodes.map(renderNode)}
          </svg>
        </div>
      </div>

      {/* Add Node Dialog */}
      <Dialog open={isAddingNode} onOpenChange={setIsAddingNode}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Add New {nodeTypes[newNodeType].label}</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium text-gray-700">Type</label>
              <Select value={newNodeType} onValueChange={(value: 'VISION' | 'MILESTONE' | 'TASK') => setNewNodeType(value)}>
                <SelectTrigger className="mt-1">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="VISION">
                    <div className="flex items-center gap-2">
                      <Target className="w-4 h-4 text-[#00726C]" />
                      Vision
                    </div>
                  </SelectItem>
                  <SelectItem value="MILESTONE">
                    <div className="flex items-center gap-2">
                      <Flag className="w-4 h-4 text-[#F9A826]" />
                      Milestone
                    </div>
                  </SelectItem>
                  <SelectItem value="TASK">
                    <div className="flex items-center gap-2">
                      <CheckSquare className="w-4 h-4 text-gray-600" />
                      Task
                    </div>
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700">Title</label>
              <Input
                value={newNodeTitle}
                onChange={(e) => setNewNodeTitle(e.target.value)}
                placeholder="Enter node title"
                className="mt-1"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700">Description</label>
              <Textarea
                value={newNodeDescription}
                onChange={(e) => setNewNodeDescription(e.target.value)}
                placeholder="Enter node description"
                className="mt-1"
                rows={3}
              />
            </div>
            <div className="flex gap-2 pt-4">
              <Button 
                onClick={handleAddNode} 
                disabled={!newNodeTitle.trim()}
                className="bg-[#00726C] hover:bg-[#00726C]/90 text-white flex-1"
              >
                Add {nodeTypes[newNodeType].label}
              </Button>
              <Button 
                variant="outline" 
                onClick={() => setIsAddingNode(false)}
                className="border-gray-200 text-gray-700 hover:bg-gray-50"
              >
                Cancel
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Edit Dialog */}
      <Dialog open={isEditing} onOpenChange={setIsEditing}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit Node</DialogTitle>
          </DialogHeader>
          {editingNode && (
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium text-gray-700">Title</label>
                <Input
                  value={editingNode.title}
                  onChange={(e) => setEditingNode({ ...editingNode, title: e.target.value })}
                  className="mt-1"
                />
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700">Description</label>
                <Textarea
                  value={editingNode.description || ''}
                  onChange={(e) => setEditingNode({ ...editingNode, description: e.target.value })}
                  className="mt-1"
                  rows={3}
                />
              </div>
              <div className="flex gap-2 pt-4">
                <Button 
                  onClick={handleSaveNode}
                  className="bg-[#00726C] hover:bg-[#00726C]/90 text-white flex-1"
                >
                  <Save className="w-4 h-4 mr-2" />
                  Save Changes
                </Button>
                <Button 
                  variant="outline" 
                  onClick={() => setIsEditing(false)}
                  className="border-gray-200 text-gray-700 hover:bg-gray-50"
                >
                  Cancel
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}

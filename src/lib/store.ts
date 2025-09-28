import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export interface Node {
  id: string
  type: 'VISION' | 'MILESTONE' | 'TASK'
  title: string
  description?: string
  position: { x: number; y: number }
  data: Record<string, unknown>
  parentId?: string
  children?: Node[]
}

export interface VisionMap {
  id: string
  title: string
  description?: string
  visibility: 'PRIVATE' | 'INVITE_ONLY' | 'PUBLIC'
  template?: 'PERSONAL' | 'FAMILY' | 'BUSINESS' | 'CUSTOM'
  nodes: Node[]
  createdAt: string
  updatedAt: string
}

interface MapStore {
  currentMap: VisionMap | null
  nodes: Node[]
  selectedNode: Node | null
  isEditing: boolean
  setCurrentMap: (map: VisionMap | null) => void
  setNodes: (nodes: Node[]) => void
  addNode: (node: Node) => void
  updateNode: (id: string, updates: Partial<Node>) => void
  deleteNode: (id: string) => void
  setSelectedNode: (node: Node | null) => void
  setIsEditing: (editing: boolean) => void
  moveNode: (id: string, position: { x: number; y: number }) => void
  clearAll: () => void
}

export const useMapStore = create<MapStore>()(
  persist(
    (set) => ({
      currentMap: null,
      nodes: [],
      selectedNode: null,
      isEditing: false,
      
      setCurrentMap: (map) => set({ currentMap: map, nodes: map?.nodes || [] }),
      
      setNodes: (nodes) => set({ nodes }),
      
      addNode: (node) => set((state) => ({
        nodes: [...state.nodes, node],
        currentMap: state.currentMap ? {
          ...state.currentMap,
          nodes: [...state.nodes, node]
        } : null
      })),
      
      updateNode: (id, updates) => set((state) => {
        const updatedNodes = state.nodes.map(node =>
          node.id === id ? { ...node, ...updates } : node
        )
        return {
          nodes: updatedNodes,
          currentMap: state.currentMap ? {
            ...state.currentMap,
            nodes: updatedNodes
          } : null
        }
      }),
      
      deleteNode: (id) => set((state) => {
        const filteredNodes = state.nodes.filter(node => node.id !== id)
        return {
          nodes: filteredNodes,
          currentMap: state.currentMap ? {
            ...state.currentMap,
            nodes: filteredNodes
          } : null,
          selectedNode: state.selectedNode?.id === id ? null : state.selectedNode
        }
      }),
      
      setSelectedNode: (node) => set({ selectedNode: node }),
      
      setIsEditing: (editing) => set({ isEditing: editing }),
      
      moveNode: (id, position) => set((state) => {
        const updatedNodes = state.nodes.map(node =>
          node.id === id ? { ...node, position } : node
        )
        return {
          nodes: updatedNodes,
          currentMap: state.currentMap ? {
            ...state.currentMap,
            nodes: updatedNodes
          } : null
        }
      }),

      clearAll: () => set({
        currentMap: null,
        nodes: [],
        selectedNode: null,
        isEditing: false
      })
    }),
    {
      name: 'vmap-store',
      partialize: (state) => ({
        currentMap: state.currentMap,
        nodes: state.nodes,
      }),
    }
  )
)


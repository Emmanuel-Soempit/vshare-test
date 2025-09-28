'use client'

import { useRouter } from 'next/navigation'
import TemplateSelector from '@/components/TemplateSelector'

export default function EditorPage() {
  const router = useRouter()

  const handleTemplateSelect = () => {
    // Redirect to the main map editor
    router.push('/map-editor')
  }

  return (
    <div className="min-h-screen">
      <TemplateSelector onSelect={handleTemplateSelect} />
    </div>
  )
}

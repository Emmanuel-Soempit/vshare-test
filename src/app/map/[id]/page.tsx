import { notFound } from 'next/navigation'
import { prisma } from '@/lib/prisma'
import MapViewer from '@/components/MapViewer'
import { formatDate } from '@/lib/utils'

interface MapPageProps {
  params: Promise<{
    id: string
  }>
}

export default async function MapPage({ params }: MapPageProps) {
  const { id } = await params
  const map = await prisma.visionMap.findUnique({
    where: {
      id,
      visibility: 'PUBLIC',
    },
    include: {
      nodes: {
        orderBy: {
          createdAt: 'asc',
        },
      },
      user: {
        select: {
          name: true,
          email: true,
        },
      },
    },
  })

  if (!map) {
    notFound()
  }

  return (
    <div className="min-h-screen">
      <div className="bg-white border-b p-4">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-2xl font-bold">{map.title}</h1>
          {map.description && (
            <p className="text-gray-600 mt-2">{map.description}</p>
          )}
          <div className="flex items-center gap-4 mt-4 text-sm text-gray-500">
            <span>Created by {map.user.name || map.user.email}</span>
            <span>•</span>
            <span>{formatDate(map.createdAt)}</span>
          </div>
        </div>
      </div>
      <MapViewer map={map} />
    </div>
  )
}

export async function generateMetadata({ params }: MapPageProps) {
  const { id } = await params
  const map = await prisma.visionMap.findUnique({
    where: {
      id,
      visibility: 'PUBLIC',
    },
    select: {
      title: true,
      description: true,
    },
  })

  if (!map) {
    return {
      title: 'Map Not Found',
    }
  }

  return {
    title: `${map.title} - VMAP`,
    description: map.description || `Vision map: ${map.title}`,
  }
}

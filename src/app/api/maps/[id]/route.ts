import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma'

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    const map = await prisma.visionMap.findUnique({
      where: { id },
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
        tasks: {
          include: {
            owner: {
              select: {
                name: true,
                email: true,
              },
            },
          },
        },
      },
    })

    if (!map) {
      return NextResponse.json({ error: 'Map not found' }, { status: 404 })
    }

    // Check if user has access to this map
    const session = await getServerSession(authOptions)
    const hasAccess = 
      map.visibility === 'PUBLIC' ||
      (session?.user?.email && map.user.email === session.user.email)

    if (!hasAccess) {
      return NextResponse.json({ error: 'Access denied' }, { status: 403 })
    }

    return NextResponse.json(map)
  } catch (error) {
    console.error('Error fetching map:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getServerSession(authOptions)
    
    if (!session?.user?.email) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const user = await prisma.user.findUnique({
      where: { email: session.user.email },
    })

    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 })
    }

    const { id } = await params
    const map = await prisma.visionMap.findUnique({
      where: { id },
    })

    if (!map) {
      return NextResponse.json({ error: 'Map not found' }, { status: 404 })
    }

    if (map.userId !== user.id) {
      return NextResponse.json({ error: 'Access denied' }, { status: 403 })
    }

    const body = await request.json()
    const { title, description, visibility, nodes } = body

    const updatedMap = await prisma.visionMap.update({
      where: { id },
      data: {
        title,
        description,
        visibility,
        nodes: {
          deleteMany: {},
          create: nodes?.map((node: any) => ({
            type: node.type,
            title: node.title,
            description: node.description,
            position: node.position,
            data: node.data || {},
            parentId: node.parentId,
          })) || [],
        },
      },
      include: {
        nodes: true,
        user: {
          select: {
            name: true,
            email: true,
          },
        },
      },
    })

    return NextResponse.json(updatedMap)
  } catch (error) {
    console.error('Error updating map:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getServerSession(authOptions)
    
    if (!session?.user?.email) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const user = await prisma.user.findUnique({
      where: { email: session.user.email },
    })

    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 })
    }

    const { id } = await params
    const map = await prisma.visionMap.findUnique({
      where: { id },
    })

    if (!map) {
      return NextResponse.json({ error: 'Map not found' }, { status: 404 })
    }

    if (map.userId !== user.id) {
      return NextResponse.json({ error: 'Access denied' }, { status: 403 })
    }

    await prisma.visionMap.delete({
      where: { id },
    })

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Error deleting map:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma'

export async function GET(request: NextRequest) {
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

    const maps = await prisma.visionMap.findMany({
      where: {
        OR: [
          { userId: user.id },
          { visibility: 'PUBLIC' },
        ],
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
        _count: {
          select: {
            nodes: true,
          },
        },
      },
      orderBy: {
        updatedAt: 'desc',
      },
    })

    return NextResponse.json(maps)
  } catch (error) {
    console.error('Error fetching maps:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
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

    const body = await request.json()
    const { title, description, visibility, template, nodes } = body

    const map = await prisma.visionMap.create({
      data: {
        title,
        description,
        visibility: visibility || 'PRIVATE',
        template: template || 'CUSTOM',
        userId: user.id,
        nodes: {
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

    return NextResponse.json(map, { status: 201 })
  } catch (error) {
    console.error('Error creating map:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}


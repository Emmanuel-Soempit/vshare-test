import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { sendEmail, createTaskReminderEmail, createWeeklyDigestEmail } from '@/lib/email'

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
    const { type, taskId, scheduled } = body

    if (type === 'TASK_DUE' && taskId) {
      const task = await prisma.task.findUnique({
        where: { id: taskId },
        include: {
          node: {
            include: {
              map: true,
            },
          },
        },
      })

      if (!task || task.ownerId !== user.id) {
        return NextResponse.json({ error: 'Task not found' }, { status: 404 })
      }

      const reminder = await prisma.reminder.create({
        data: {
          type: 'TASK_DUE',
          title: `Task Reminder: ${task.title}`,
          message: `Your task "${task.title}" is due soon.`,
          scheduled: new Date(scheduled),
          userId: user.id,
          mapId: task.node.map.id,
        },
      })

      return NextResponse.json(reminder)
    }

    if (type === 'WEEKLY_DIGEST') {
      // Get user's tasks and maps for the week
      const weekAgo = new Date()
      weekAgo.setDate(weekAgo.getDate() - 7)

      const completedTasks = await prisma.task.count({
        where: {
          ownerId: user.id,
          status: 'COMPLETED',
          updatedAt: {
            gte: weekAgo,
          },
        },
      })

      const upcomingTasks = await prisma.task.count({
        where: {
          ownerId: user.id,
          status: { in: ['TODO', 'IN_PROGRESS'] },
          dueDate: {
            lte: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // Next 7 days
          },
        },
      })

      const maps = await prisma.visionMap.findMany({
        where: { userId: user.id },
        include: {
          tasks: {
            where: { ownerId: user.id },
          },
        },
      })

      const mapsWithProgress = maps.map((map: any) => {
        const totalTasks = map.tasks.length
        const completedTasks = map.tasks.filter((task: any) => task.status === 'COMPLETED').length
        const progress = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0
        
        return {
          title: map.title,
          progress,
        }
      })

      const reminder = await prisma.reminder.create({
        data: {
          type: 'WEEKLY_DIGEST',
          title: 'Weekly Progress Digest',
          message: `You completed ${completedTasks} tasks this week.`,
          scheduled: new Date(scheduled),
          userId: user.id,
        },
      })

      return NextResponse.json(reminder)
    }

    return NextResponse.json({ error: 'Invalid reminder type' }, { status: 400 })
  } catch (error) {
    console.error('Error creating reminder:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

// Cron job endpoint to send scheduled reminders
export async function GET() {
  try {
    const now = new Date()
    const reminders = await prisma.reminder.findMany({
      where: {
        scheduled: {
          lte: now,
        },
        sent: false,
      },
      include: {
        user: true,
        map: true,
      },
    })

    const results = []

    for (const reminder of reminders) {
      try {
        if (reminder.type === 'TASK_DUE' && reminder.map) {
          const email = createTaskReminderEmail(
            reminder.user.email,
            reminder.title,
            reminder.scheduled,
            reminder.map.title
          )
          await sendEmail(email)
        } else if (reminder.type === 'WEEKLY_DIGEST') {
          // Get user's weekly stats
          const weekAgo = new Date()
          weekAgo.setDate(weekAgo.getDate() - 7)

          const completedTasks = await prisma.task.count({
            where: {
              ownerId: reminder.userId,
              status: 'COMPLETED',
              updatedAt: { gte: weekAgo },
            },
          })

          const upcomingTasks = await prisma.task.count({
            where: {
              ownerId: reminder.userId,
              status: { in: ['TODO', 'IN_PROGRESS'] },
              dueDate: {
                lte: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
              },
            },
          })

          const maps = await prisma.visionMap.findMany({
            where: { userId: reminder.userId },
            include: {
              tasks: {
                where: { ownerId: reminder.userId },
              },
            },
          })

          const mapsWithProgress = maps.map((map: any) => {
            const totalTasks = map.tasks.length
            const completedTasks = map.tasks.filter((task: any) => task.status === 'COMPLETED').length
            const progress = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0
            
            return {
              title: map.title,
              progress,
            }
          })

          const email = createWeeklyDigestEmail(
            reminder.user.email,
            reminder.user.name || 'User',
            completedTasks,
            upcomingTasks,
            mapsWithProgress
          )
          await sendEmail(email)
        }

        // Mark reminder as sent
        await prisma.reminder.update({
          where: { id: reminder.id },
          data: { sent: true },
        })

        results.push({ id: reminder.id, status: 'sent' })
      } catch (error) {
        console.error(`Failed to send reminder ${reminder.id}:`, error)
        results.push({ id: reminder.id, status: 'failed', error: (error as Error).message })
      }
    }

    return NextResponse.json({ 
      message: `Processed ${reminders.length} reminders`,
      results 
    })
  } catch (error) {
    console.error('Error processing reminders:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

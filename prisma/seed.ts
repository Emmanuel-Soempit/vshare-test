import { PrismaClient } from '@prisma/client'
import { templates } from '../src/lib/templates'

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Seeding database...')

  // Create demo user
  const demoUser = await prisma.user.upsert({
    where: { email: 'demo@vmap.app' },
    update: {},
    create: {
      email: 'demo@vmap.app',
      name: 'Demo User',
      emailVerified: new Date(),
    },
  })

  console.log('✅ Created demo user:', demoUser.email)

  // Create demo maps from templates
  for (const template of templates) {
    const map = await prisma.visionMap.upsert({
      where: { 
        id: `demo-${template.id}`,
      },
      update: {},
      create: {
        id: `demo-${template.id}`,
        title: template.name,
        description: template.description,
        visibility: 'PUBLIC',
        template: template.category,
        userId: demoUser.id,
        nodes: {
          create: template.nodes.map((node, index) => ({
            id: `demo-node-${template.id}-${index}`,
            type: node.type,
            title: node.title,
            description: node.description,
            position: node.position,
            data: node.data,
            parentId: node.data?.parentId ? `demo-node-${template.id}-${template.nodes.findIndex(n => n === template.nodes.find(n => n.data?.parentId === node.data?.parentId))}` : null,
          })),
        },
      },
    })

    console.log('✅ Created demo map:', map.title)
  }

  console.log('🎉 Seeding completed!')
}

main()
  .catch((e) => {
    console.error('❌ Seeding failed:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })


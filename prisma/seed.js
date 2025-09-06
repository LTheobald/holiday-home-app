// Simple seed to create a default property
import { PrismaClient } from '@prisma/client'
const prisma = new PrismaClient()
async function main() {
  await prisma.property.upsert({
    where: { id: 'default' },
    update: {},
    create: { id: 'default', name: 'The Retreat', location: 'Smiths Lake, NSW' }
  })
  console.log('Seeded')
}
main().finally(()=>prisma.$disconnect())

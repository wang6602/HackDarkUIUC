import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  await prisma.product.create({
    data: {
      urn: 'urn:oem:product:excavator-x1',
      slug: 'excavator-x1',
      title: 'Series X1 Large Excavator',
      category: 'Excavators',
      description: 'Next-generation hydraulic excavator with increased payload and AI-guided digging.',
      specs: JSON.stringify({ power: '400 HP', weight: '50,000 kg', capacity: '3.5 m3' })
    }
  })

  await prisma.product.create({
    data: {
      urn: 'urn:oem:product:dozer-d9',
      slug: 'dozer-d9',
      title: 'D9 Autonomous Dozer',
      category: 'Dozers',
      description: 'Fully autonomous track-type tractor designed for heavy mining operations.',
      specs: JSON.stringify({ power: '450 HP', weight: '45,000 kg', bladeCapacity: '15 m3' })
    }
  })
}

main().catch(console.error).finally(() => prisma.$disconnect())

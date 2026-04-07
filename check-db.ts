import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  console.log('Attempting to connect to database...')
  try {
    const categories = await prisma.category.findMany({
      include: { _count: { select: { products: true } } }
    })
    console.log('Connected successfully!')
    console.log('Categories found:', categories.length)
    categories.forEach(cat => {
      console.log(`- ${cat.name} (${cat.slug}): ${cat._count.products} products`)
    })

    const products = await prisma.product.findMany({ take: 1 })
    console.log('Sample product:', products[0]?.name || 'No products found')
  } catch (err) {
    console.error('Database connection failed:')
    console.error(err)
  } finally {
    await prisma.$disconnect()
  }
}

main()

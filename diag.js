const { PrismaClient } = require('@prisma/client')
const prisma = new PrismaClient()

async function main() {
  const categories = await prisma.category.findMany({
    include: { _count: { select: { products: true } } }
  })
  console.log('Categories:', JSON.stringify(categories, null, 2))

  const products = await prisma.product.findMany({
    take: 5,
    include: { category: true }
  })
  console.log('Sample Products:', JSON.stringify(products, null, 2))

  const camasProducts = await prisma.product.findMany({
    where: { category: { slug: 'camas' } },
    include: { category: true }
  })
  console.log('Camas Products:', JSON.stringify(camasProducts, null, 2))
}

main()
  .catch(e => console.error(e))
  .finally(async () => await prisma.$disconnect())

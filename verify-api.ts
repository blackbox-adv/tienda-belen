import { db } from './src/lib/db'

async function testApiLogic() {
  console.log('Testing internal API logic for category: camas')
  try {
    const category = 'camas'
    const where: any = { isActive: true }
    if (category && category !== 'todos') {
      where.category = { slug: category }
    }

    const products = await db.product.findMany({
      where,
      include: {
        category: true,
      },
    })

    console.log(`Found ${products.length} products for category: ${category}`)
    products.forEach(p => console.log(`- ${p.name}`))

    if (products.length > 0) {
      console.log('API Logic Verification: SUCCESS')
    } else {
      console.log('API Logic Verification: FAILED (Empty result)')
    }
  } catch (err) {
    console.error('API Logic Verification: ERROR')
    console.error(err)
  } finally {
    // Cannot easily disconnect shared db if it's used elsewhere, 
    // but in a script it's fine.
  }
}

testApiLogic()

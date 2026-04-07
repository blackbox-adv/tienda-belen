import { MetadataRoute } from 'next'
import { db } from '@/lib/db'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = 'https://distribuidora-belen.com'

  // static routes
  const routes = [
    '',
    '/catalog',
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: 'daily' as const,
    priority: route === '' ? 1 : 0.8,
  }))

  try {
    // Dynamic products
    const products = await db.product.findMany({
      select: { id: true, updatedAt: true },
    })

    const productRoutes = products.map((product) => ({
      url: `${baseUrl}/product/${product.id}`,
      lastModified: product.updatedAt,
      changeFrequency: 'weekly' as const,
      priority: 0.6,
    }))

    // Dynamic categories
    const categories = await db.category.findMany({
      select: { slug: true, createdAt: true },
    })

    const categoryRoutes = categories.map((category) => ({
      url: `${baseUrl}/catalog?category=${category.slug}`,
      lastModified: category.createdAt,
      changeFrequency: 'weekly' as const,
      priority: 0.7,
    }))

    return [...routes, ...productRoutes, ...categoryRoutes]
  } catch (error) {
    return routes
  }
}

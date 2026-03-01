import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET() {
  const products = await prisma.product.findMany({
    orderBy: { urn: 'asc' },
    select: { urn: true, title: true, category: true, slug: true },
  })

  // Build a simple category-grouped graph
  const categoryMap: Record<string, typeof products> = {}
  for (const p of products) {
    if (!categoryMap[p.category]) categoryMap[p.category] = []
    categoryMap[p.category].push(p)
  }

  const nodes = [
    // Category nodes
    ...Object.keys(categoryMap).map((cat) => ({
      id: `category:${cat}`,
      type: 'category',
      label: cat,
    })),
    // Product nodes
    ...products.map((p) => ({
      id: p.urn,
      type: 'product',
      label: p.title,
      htmlUrl: `/products/${p.slug}`,
    })),
  ]

  const edges = products.map((p) => ({
    source: `category:${p.category}`,
    target: p.urn,
    relation: 'belongsTo',
  }))

  return NextResponse.json({
    metadata: { deterministic: true },
    nodes,
    edges,
  })
}

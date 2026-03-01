import { NextResponse } from 'next/server'
import { z } from 'zod'
import { prisma } from '@/lib/prisma'

const SearchSchema = z.object({
  query: z.string().min(1),
})

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { query } = SearchSchema.parse(body)

    // For MVP, use deterministic SQLite LIKE search instead of vector embeddings.
    const products = await prisma.product.findMany({
      where: {
        OR: [
          { title: { contains: query } },
          { description: { contains: query } },
        ],
      },
      orderBy: { title: 'asc' }, // Ensure deterministic return order
    })

    return NextResponse.json({
      query,
      results: products.map((p) => ({
        urn: p.urn,
        title: p.title,
        citation: `/products/${p.slug}`,
        score: 1.0, // Placeholder for vector similarity score
      })),
    })
  } catch (error) {
    return NextResponse.json({ error: 'Invalid Request Schema' }, { status: 400 })
  }
}

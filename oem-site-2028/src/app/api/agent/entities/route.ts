import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET(request: Request) {
  // Deterministic listing
  const products = await prisma.product.findMany({
    orderBy: { urn: 'asc' },
    select: { urn: true, slug: true, title: true, category: true },
  })

  // Content negotiation support
  const url = new URL(request.url)
  const format = url.searchParams.get('format') || request.headers.get('Accept')

  if (format?.includes('text/markdown')) {
    const md = products
      .map((p) => `- **${p.title}** (${p.urn})\n  Category: ${p.category}`)
      .join('\n')
    return new NextResponse(md, { headers: { 'Content-Type': 'text/markdown' } })
  }

  return NextResponse.json({
    metadata: { count: products.length, deterministic: true },
    data: products,
  })
}

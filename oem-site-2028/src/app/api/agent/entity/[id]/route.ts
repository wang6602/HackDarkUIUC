import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET(request: Request, { params }: { params: { id: string } }) {
  const urn = decodeURIComponent(params.id)

  const product = await prisma.product.findUnique({
    where: { urn },
  })

  if (!product) return NextResponse.json({ error: 'Not found' }, { status: 404 })

  return NextResponse.json({
    data: product,
    _links: {
      self: `/api/agent/entity/${encodeURIComponent(urn)}`,
      htmlUrl: `/products/${product.slug}`,
    },
  })
}

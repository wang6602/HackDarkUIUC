import { prisma } from '@/lib/prisma'
import { notFound } from 'next/navigation'

export default async function ProductDetail({ params }: { params: { slug: string } }) {
  const product = await prisma.product.findUnique({ where: { slug: params.slug } })
  if (!product) return notFound()

  // Agent Accessibility (JSON-LD)
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.title,
    description: product.description,
    identifier: product.urn,
  }

  const specs = JSON.parse(product.specs)

  return (
    <div className="space-y-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {/* @ts-expect-error - meta is valid in RSC */}
      <meta name="entity-id" content={product.urn} />

      <div>
        <div className="text-xs font-mono text-primary/60 mb-2 uppercase tracking-widest">
          {product.category}
        </div>
        <h1 className="text-4xl font-bold">{product.title}</h1>
        <p className="text-foreground/60 mt-2">{product.description}</p>
        <div className="mt-2 text-xs font-mono text-white/30">{product.urn}</div>
      </div>

      <div className="bg-surface p-6 rounded-xl border border-white/10">
        <h3 className="text-lg font-bold mb-4">Technical Specifications</h3>
        <dl className="grid grid-cols-2 gap-4">
          {Object.entries(specs).map(([k, v]) => (
            <div key={k}>
              <dt className="text-sm text-foreground/50 uppercase">{k}</dt>
              <dd className="font-mono">{v as string}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  )
}

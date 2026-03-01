import Link from 'next/link'
import { prisma } from '@/lib/prisma'

export default async function ProductsPage() {
  const products = await prisma.product.findMany({
    orderBy: { urn: 'asc' },
  })

  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-4xl font-extrabold tracking-tight">Equipment Catalogue</h1>
        <p className="text-foreground/60 mt-2">Browse our full range of industrial machinery.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map((p) => (
          <Link
            href={`/products/${p.slug}`}
            key={p.urn}
            className="group p-6 rounded-2xl bg-surface border border-white/5 hover:border-primary/50 transition-all duration-300"
          >
            <div className="text-xs font-mono text-primary/60 mb-2 uppercase tracking-widest">
              {p.category}
            </div>
            <h2 className="text-xl font-bold group-hover:text-primary transition-colors">
              {p.title}
            </h2>
            <p className="text-sm text-foreground/50 mt-2 line-clamp-2">{p.description}</p>
            <div className="mt-4 text-xs font-mono text-white/30 truncate">{p.urn}</div>
          </Link>
        ))}
      </div>
    </div>
  )
}

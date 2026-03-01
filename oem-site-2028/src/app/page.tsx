import Link from 'next/link'
import { prisma } from '@/lib/prisma'

export default async function Home() {
  const products = await prisma.product.findMany({
    orderBy: { urn: 'asc' }, // Deterministic sort
    take: 3,
  })

  return (
    <div className="space-y-12 animate-in fade-in duration-700">
      <header className="space-y-4">
        <h1 className="text-5xl font-extrabold tracking-tight">
          Heavy Machinery for the
          <br />
          <span className="text-primary">Autonomous Era</span>
        </h1>
        <p className="text-xl text-foreground/60 max-w-2xl">
          High-performance industrial equipment, fully accessible by agents and humans alike.
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {products.map((p) => (
          <Link
            href={`/products/${p.slug}`}
            key={p.urn}
            className="group p-6 rounded-2xl bg-surface border border-white/5 hover:border-primary/50 transition-all duration-300"
          >
            <h2 className="text-2xl font-bold group-hover:text-primary transition-colors">
              {p.title}
            </h2>
            <p className="text-sm text-foreground/50 mt-2">{p.description}</p>
            <div className="mt-4 text-xs font-mono text-white/30 truncate">{p.urn}</div>
          </Link>
        ))}
      </div>
    </div>
  )
}

import Link from 'next/link'

export function Navbar() {
  return (
    <nav className="border-b border-surface p-4 flex justify-between items-center bg-background">
      <Link href="/" className="text-xl font-bold text-primary tracking-widest uppercase">
        BRANDNAME
      </Link>
      <div className="flex gap-6 text-sm text-foreground/80">
        <Link href="/products" className="hover:text-primary transition-colors">
          Equipment
        </Link>
        <Link href="/support" className="hover:text-primary transition-colors">
          Support
        </Link>
      </div>
    </nav>
  )
}

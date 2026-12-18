import Link from 'next/link'
import { ShoppingBag } from 'lucide-react'

export function SiteHeader() {
  return (
    <header className="flex h-16 shrink-0 items-center justify-between px-6 lg:px-10">
      <Link
        href="/"
        className="flex items-center gap-2 text-foreground"
        aria-label="Gallery Pulanglobo, home"
      >
        <span aria-hidden="true" className="size-2.5 rounded-full bg-dot" />
        <span className="font-serif text-2xl leading-none">Gallery Pulanglobo</span>
      </Link>
      <nav aria-label="Main" className="flex items-center gap-6 text-sm">
        <Link
          href="/#collection"
          className="hidden text-muted-foreground transition-colors hover:text-foreground sm:inline"
        >
          Collection
        </Link>
        <a
          href="mailto:hello@gallerypulanglobo.com"
          className="hidden text-muted-foreground transition-colors hover:text-foreground sm:inline"
        >
          Inquire
        </a>
        <span className="flex items-center gap-2 text-foreground">
          <ShoppingBag className="size-4" aria-hidden="true" />
          <span className="sr-only">Basket,</span>
          <span className="tabular-nums">0</span>
        </span>
      </nav>
    </header>
  )
}

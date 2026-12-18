import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { buttonVariants } from '@/components/ui/button'
import { AvailabilityMark } from '@/components/availability'
import { formatPrice } from '@/lib/cms'
import { cn } from '@/lib/utils'

type HeroArtwork = {
  slug: string
  title: string
  artist: string
  year: number
  medium: string
  dimensions: string
  price: number
  image: string
  availability: 'available' | 'reserved' | 'sold'
}

export function Hero({ artwork }: { artwork: HeroArtwork }) {
  const href = `/artworks/${artwork.slug}`

  return (
    <section
      aria-labelledby="hero-title"
      className="grid min-h-0 flex-1 gap-10 px-6 py-6 lg:grid-cols-12 lg:gap-8 lg:px-10 lg:py-4"
    >
      <div className="flex flex-col justify-center gap-6 lg:col-span-5">
        <p
          className="reveal text-xs uppercase tracking-widest text-muted-foreground"
          style={{ animationDelay: '0ms' }}
        >
          Winter Exhibition — On view now
        </p>
        <h1
          id="hero-title"
          className="reveal font-serif text-5xl leading-none text-balance sm:text-6xl xl:text-7xl"
          style={{ animationDelay: '80ms' }}
        >
          Original art, <em className="italic">chosen</em> for the walls you
          live with.
        </h1>
        <p
          className="reveal max-w-md leading-relaxed text-muted-foreground text-pretty"
          style={{ animationDelay: '160ms' }}
        >
          One-of-a-kind paintings and works on paper from independent artists.
          Every piece is ready to hang, available for pickup or your own courier, with a signed certificate
          of authenticity.
        </p>
        <div
          className="reveal flex flex-wrap items-center gap-3"
          style={{ animationDelay: '240ms' }}
        >
          <Link
            href={href}
            className={cn(
              buttonVariants({ size: 'lg' }),
              'h-11 gap-2 rounded-full px-6 hover:bg-primary/85',
            )}
          >
            View featured work
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
          <Link
            href="#collection"
            className={cn(
              buttonVariants({ variant: 'ghost', size: 'lg' }),
              'h-11 rounded-full px-5',
            )}
          >
            Browse the collection
          </Link>
        </div>
      </div>

      <div className="flex min-h-0 items-center justify-center gap-8 lg:col-span-7">
        <Link
          href={href}
          className="reveal group relative flex h-[60vh] max-h-full min-h-0 lg:h-full"
          style={{ animationDelay: '120ms' }}
        >
          <Image
            src={artwork.image}
            alt={`${artwork.title} by ${artwork.artist}`}
            width={864}
            height={1152}
            priority
            sizes="(min-width: 1024px) 40vw, 80vw"
            className="hung h-full w-auto max-w-full object-contain transition-transform duration-700 group-hover:-translate-y-1"
          />
        </Link>

        <aside
          aria-label="Wall label"
          className="reveal hidden w-52 shrink-0 self-end bg-card p-4 text-card-foreground shadow-sm xl:block"
          style={{ animationDelay: '320ms' }}
        >
          <p className="text-sm font-medium">{artwork.artist}</p>
          <p className="mt-1 font-serif text-lg italic leading-snug">
            {artwork.title}, {artwork.year}
          </p>
          <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
            {artwork.medium}
            <br />
            {artwork.dimensions}
          </p>
          <div className="mt-3 flex items-center justify-between border-t pt-3">
            <span className="text-sm tabular-nums">
              {formatPrice(artwork.price)}
            </span>
            <AvailabilityMark value={artwork.availability} />
          </div>
        </aside>
      </div>
    </section>
  )
}

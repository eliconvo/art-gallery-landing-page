import Image from 'next/image'
import Link from 'next/link'
import { formatPrice } from '@/lib/cms'

type StripArtwork = {
  slug: string
  title: string
  artist: string
  price: number
  image: string
  availability: 'available' | 'reserved' | 'sold'
}

export function CollectionStrip({ artworks }: { artworks: StripArtwork[] }) {
  return (
    <section
      id="collection"
      aria-labelledby="collection-title"
      className="shrink-0 border-t px-6 pt-4 pb-6 lg:h-[27vh] lg:px-10"
    >
      <div className="flex h-full flex-col gap-3">
        <div className="flex items-baseline justify-between">
          <h2 id="collection-title" className="text-xs uppercase tracking-widest text-muted-foreground">
            Also on view
          </h2>
          <p className="text-xs text-muted-foreground tabular-nums">
            {artworks.length} works
          </p>
        </div>
        <ul className="grid min-h-0 flex-1 grid-cols-2 gap-6 md:grid-cols-4">
          {artworks.map((artwork, index) => (
            <li
              key={artwork.slug}
              className="reveal min-h-0"
              style={{ animationDelay: `${400 + index * 70}ms` }}
            >
              <Link
                href={`/artworks/${artwork.slug}`}
                className="group flex h-full items-end gap-4"
              >
                <div className="relative h-32 w-24 shrink-0 lg:h-full lg:w-auto lg:aspect-[3/4]">
                  <Image
                    src={artwork.image}
                    alt=""
                    fill
                    sizes="120px"
                    className="hung object-cover transition-transform duration-500 group-hover:-translate-y-1"
                  />
                  {artwork.availability === 'sold' && (
                    <span
                      aria-hidden="true"
                      className="absolute -right-1 -bottom-1 size-3 rounded-full bg-dot"
                    />
                  )}
                </div>
                <div className="flex min-w-0 flex-col gap-0.5 pb-1">
                  <span className="truncate font-serif text-lg italic leading-tight group-hover:underline group-hover:underline-offset-4">
                    {artwork.title}
                  </span>
                  <span className="truncate text-xs text-muted-foreground">
                    {artwork.artist}
                  </span>
                  <span className="text-xs tabular-nums">
                    {artwork.availability === 'available'
                      ? formatPrice(artwork.price)
                      : artwork.availability === 'reserved'
                        ? 'Reserved'
                        : 'Sold'}
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

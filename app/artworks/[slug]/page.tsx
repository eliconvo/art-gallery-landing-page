import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { Content } from 'v0-cms/react'
import { SiteHeader } from '@/components/site-header'
import { AvailabilityMark } from '@/components/availability'
import { PurchasePanel } from '@/components/artwork/purchase-panel'
import { cms, formatPrice, getPublishedArtworks } from '@/lib/cms'

export async function generateStaticParams() {
  const artworks = await getPublishedArtworks()
  return artworks.map((a) => ({ slug: a.slug }))
}

async function getArtwork(slug: string) {
  const entry = await cms.getEntry('artworks', slug)
  if (!entry || entry.data.status !== 'published') return null
  return entry
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const artwork = await getArtwork((await params).slug)
  if (!artwork) return {}
  return {
    title: `${artwork.data.title} by ${artwork.data.artist} — Gallery Pulanglobo`,
    description: `${artwork.data.medium}, ${artwork.data.dimensions}. Original artwork by ${artwork.data.artist}.`,
  }
}

export default async function ArtworkPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const artwork = await getArtwork(slug)
  if (!artwork) notFound()

  const all = await getPublishedArtworks()
  const index = all.findIndex((a) => a.slug === slug)
  const next = all[(index + 1) % all.length]
  const data = artwork.data

  return (
    <div className="flex min-h-dvh flex-col lg:h-dvh lg:overflow-hidden">
      <SiteHeader />
      <main className="grid min-h-0 flex-1 lg:grid-cols-12">
        <section
          aria-label="Artwork"
          className="flex min-h-0 flex-col gap-4 px-6 pb-8 lg:col-span-7 lg:px-10 lg:pb-10"
        >
          <Link
            href="/"
            className="flex w-fit items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            Back to gallery
          </Link>
          <div className="flex h-[62vh] min-h-0 flex-1 items-center justify-center lg:h-auto lg:py-6">
            <Image
              src={data.image}
              alt={`${data.title} by ${data.artist}, ${data.medium}`}
              width={864}
              height={1152}
              priority
              sizes="(min-width: 1024px) 45vw, 90vw"
              className="hung reveal h-full max-h-full w-auto max-w-full object-contain"
            />
          </div>
        </section>

        <section
          aria-labelledby="artwork-title"
          className="flex min-h-0 flex-col bg-card text-card-foreground lg:col-span-5"
        >
          <div className="flex min-h-0 flex-1 flex-col overflow-y-auto px-6 py-8 lg:px-10">
            <PurchasePanel
              title={data.title}
              priceLabel={formatPrice(data.price)}
              canPurchase={data.availability === 'available'}
            >
              <div className="flex flex-col gap-2">
                <AvailabilityMark value={data.availability} />
                <p className="mt-2 text-sm font-medium">{data.artist}</p>
                <h1
                  id="artwork-title"
                  className="font-serif text-4xl leading-tight text-balance xl:text-5xl"
                >
                  <span className="italic">{data.title}</span>, {data.year}
                </h1>
              </div>

              <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-2 text-sm">
                <dt className="text-muted-foreground">Medium</dt>
                <dd>{data.medium}</dd>
                <dt className="text-muted-foreground">Size</dt>
                <dd>{data.dimensions}</dd>
                <dt className="text-muted-foreground">Edition</dt>
                <dd>Original, one of a kind</dd>
              </dl>

              <Content
                markdown={artwork.body}
                className="flex flex-col gap-3 text-sm leading-relaxed text-muted-foreground text-pretty [&_em]:text-foreground"
              />
            </PurchasePanel>
          </div>

          {next && next.slug !== slug && (
            <Link
              href={`/artworks/${next.slug}`}
              className="group flex shrink-0 items-center justify-between border-t px-6 py-4 text-sm lg:px-10"
            >
              <span className="text-muted-foreground">Next work</span>
              <span className="flex items-center gap-2">
                <span className="font-serif text-lg italic">
                  {next.data.title}
                </span>
                <ArrowRight
                  className="size-4 transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </span>
            </Link>
          )}
        </section>
      </main>
    </div>
  )
}

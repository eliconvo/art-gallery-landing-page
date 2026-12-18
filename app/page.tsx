import { SiteHeader } from '@/components/site-header'
import { Hero } from '@/components/home/hero'
import { CollectionStrip } from '@/components/home/collection-strip'
import { getPublishedArtworks } from '@/lib/cms'

export default async function HomePage() {
  const artworks = await getPublishedArtworks()
  const featured = artworks.find((a) => a.data.featured) ?? artworks[0]

  if (!featured) {
    return (
      <div className="flex min-h-dvh flex-col">
        <SiteHeader />
        <main className="flex flex-1 items-center justify-center p-10 text-muted-foreground">
          The gallery is being rehung. Please check back soon.
        </main>
      </div>
    )
  }

  const others = artworks
    .filter((a) => a.slug !== featured.slug)
    .slice(0, 4)
    .map((a) => ({ slug: a.slug, ...a.data }))

  return (
    <div className="flex min-h-dvh flex-col lg:h-dvh lg:overflow-hidden">
      <SiteHeader />
      <main className="flex min-h-0 flex-1 flex-col">
        <Hero artwork={{ slug: featured.slug, ...featured.data }} />
        <CollectionStrip artworks={others} />
      </main>
    </div>
  )
}

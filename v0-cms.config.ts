import { z } from 'zod'
import { defineCollection, defineConfig, fields } from 'v0-cms/config'

export default defineConfig({
  collections: {
    artworks: defineCollection({
      label: 'Artworks',
      schema: z.object({
        title: z.string().min(1),
        artist: z.string().min(1),
        year: z.number().int(),
        medium: z.string().min(1),
        dimensions: z.string().min(1),
        price: z.number().nonnegative(),
        image: fields.image(),
        featured: z.boolean().default(false),
        availability: z.enum(['available', 'reserved', 'sold']).default('available'),
        order: z.number().int().default(0),
        status: z.enum(['draft', 'published']).default('published'),
      }),
    }),
  },
})

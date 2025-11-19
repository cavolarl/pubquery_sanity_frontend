import { createClient } from '@sanity/client'
import imageUrlBuilder from '@sanity/image-url'
import type { SanityImageSource } from '@sanity/image-url/lib/types/types'

// Debug: Check environment variables
const projectId = import.meta.env.VITE_SANITY_PROJECT_ID || ''
const dataset = import.meta.env.VITE_SANITY_DATASET || 'production'

console.log('🔧 Sanity Client Config:', {
  projectId: projectId || '❌ MISSING',
  dataset,
  hasProjectId: !!projectId
})

// Create the Sanity client
export const client = createClient({
  projectId,
  dataset,
  useCdn: false, // Changed to false for instant updates during development
  apiVersion: '2024-01-01',
})

// Helper function to generate image URLs
const builder = imageUrlBuilder(client)

export function urlFor(source: SanityImageSource) {
  return builder.image(source)
}

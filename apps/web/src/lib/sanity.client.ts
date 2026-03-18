import {createClient} from 'next-sanity'

export const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID!
export const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET!
export const apiVersion = process.env.NEXT_PUBLIC_SANITY_API_VERSION!

export const client = createClient({
  projectId,
  dataset,
  apiVersion,
  useCdn: process.env.NODE_ENV === 'production',
  perspective: 'published',
})

// Client used when draft mode is enabled to fetch draft content
export const previewClient = createClient({
  projectId,
  dataset,
  apiVersion,
  useCdn: false,
  perspective: 'previewDrafts',
  token: process.env.SANITY_API_TOKEN,
})

// Helper function to get the correct client based on draft mode
export function getClient(preview?: {token?: string}) {
  const clientInstance = preview ? previewClient : client
  if (preview) {
    if (!preview.token) {
      throw new Error('You must provide a token to preview drafts')
    }
  }
  return clientInstance
}

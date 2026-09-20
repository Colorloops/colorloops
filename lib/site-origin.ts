type OriginEnvironment = { NEXT_PUBLIC_SITE_URL?: string; VERCEL_URL?: string }

/** Configure the public origin at build time; the confirmed brand origin is the safe default. */
export function getSiteOrigin(environment: OriginEnvironment = { NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL, VERCEL_URL: process.env.VERCEL_URL }): URL {
  const explicit = environment.NEXT_PUBLIC_SITE_URL?.trim()
  const deployment = environment.VERCEL_URL?.trim()
  const source = explicit ? 'NEXT_PUBLIC_SITE_URL' : deployment ? 'VERCEL_URL' : undefined
  if (!source) return new URL('https://colorloops.app')

  try {
    const url = new URL(explicit || `https://${deployment}`)
    if (!['https:', 'http:'].includes(url.protocol) || url.username || url.password || url.pathname !== '/' || url.search || url.hash) throw new Error('Invalid origin')
    return url
  } catch {
    throw new Error(`${source} must be an absolute HTTP(S) origin without credentials, path, query, or fragment.`)
  }
}

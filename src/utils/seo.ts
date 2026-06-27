export const SITE_URL = import.meta.env.VITE_SITE_URL ?? 'https://magnuminnovations.co.in'
export const SITE_NAME = 'Magnum Innovations'
export const DEFAULT_OG_IMAGE = `${SITE_URL}/og-default.jpg`

export function canonicalUrl(path: string): string {
  return `${SITE_URL}${path}`
}

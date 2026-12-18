/** Returns a normalized URL, or null if it isn't one a visitor's phone could open. */
export function toPublicUrl(value: string | undefined): string | null {
  if (!value) return null
  try {
    const url = new URL(value)
    const host = url.hostname
    const isPrivate =
      !host.includes('.') || // localhost, machine names, IPv6
      host.endsWith('.localhost') ||
      host.endsWith('.local') ||
      /^(0|10|127|169\.254|192\.168|172\.(1[6-9]|2\d|3[01]))\./.test(host)
    return /^https?:$/.test(url.protocol) && !isPrivate ? url.href : null
  } catch {
    return null
  }
}

/**
 * Address of the deployed card: the configured one, else the address the page
 * is open at. Null in local development with nothing configured.
 */
export const cardUrl =
  toPublicUrl(import.meta.env.VITE_PUBLIC_CARD_URL) ??
  toPublicUrl(window.location.origin + window.location.pathname)

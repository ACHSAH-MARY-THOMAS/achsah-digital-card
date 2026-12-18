/** A URL as people read it: no protocol, www or trailing slash. */
export const displayUrl = (url: string) =>
  url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')

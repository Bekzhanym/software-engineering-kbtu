// Mail clients truncate or reject long mailto: links. Cyrillic letters take
// 6 characters each once encoded, so the limit is on the encoded length.
export const MAX_MAILTO_LENGTH = 1500;

export function buildMailto(to: string, subject: string, body: string): string {
  return `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

/** Separate function so tests can mock navigation. */
export function openUrl(url: string) {
  window.location.href = url;
}

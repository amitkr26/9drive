/**
 * Build a safe Content-Disposition header value.
 *
 * Removes control characters and quotes that could break header parsing, and
 * emits an RFC 5987 `filename*` value for non-ASCII names.
 */
export function contentDisposition(type: 'inline' | 'attachment', fileName: string) {
  const sanitized = fileName
    .replace(/[\u0000-\u001f\u007f]+/g, '')
    .replace(/["\\]/g, '')
    .trim()
  const fallback = sanitized.replace(/[^\x20-\x7e]/g, '_') || 'file'
  const encoded = encodeURIComponent(sanitized || 'file').replace(/['()]/g, (character) => `%${character.charCodeAt(0).toString(16).toUpperCase()}`)
  return `${type}; filename="${fallback}"; filename*=UTF-8''${encoded}`
}

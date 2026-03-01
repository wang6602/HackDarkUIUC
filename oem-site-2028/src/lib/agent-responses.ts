/**
 * Shared utility helpers for building deterministic agent API responses.
 */

export function buildSuccessEnvelope<T>(data: T, meta?: Record<string, unknown>) {
  return {
    metadata: {
      deterministic: true,
      ...meta,
    },
    data,
  }
}

export function buildErrorEnvelope(message: string, status: number) {
  return {
    error: message,
    status,
  }
}

export function toMarkdownList(
  items: { title: string; urn: string; category: string }[]
): string {
  return items
    .map((p) => `- **${p.title}** (${p.urn})\n  Category: ${p.category}`)
    .join('\n')
}

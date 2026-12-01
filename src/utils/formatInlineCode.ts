export interface InlineSegment {
  type: 'text' | 'code';
  value: string;
}

/**
 * Splits a plain string into alternating plain text and `inline code` segments.
 */
export function splitInlineCode(input: string): InlineSegment[] {
  return input
    .split(/(`[^`]+`)/g)
    .filter(Boolean)
    .map((part) =>
      part.startsWith('`') && part.endsWith('`') && part.length > 2
        ? { type: 'code' as const, value: part.slice(1, -1) }
        : { type: 'text' as const, value: part }
    );
}

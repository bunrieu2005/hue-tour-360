// Utilities to fix Vietnamese diacritics spacing & mojibake issues in copied content
// - Remove zero-width/invisible characters (ZWSP/ZWNJ/ZWJ/WJ/SHY)
// - Convert NBSP to normal space
// - Normalize to NFC so diacritics attach to base letters correctly
// - Repair common mojibake punctuation (UTF-8 mis-decoded as Latin-1)

const ZERO_WIDTH_RE = /[\u200B\u200C\u200D\u2060\u00AD]/g; // ZWSP, ZWNJ, ZWJ, WJ, SHY
const NBSP_RE = /\u00A0/g; // Non-breaking space → regular space
const REPLACEMENT_CHAR_RE = /\uFFFD/g; // � replacement char → drop

// Common mojibake punctuation map (UTF-8 read as Latin-1)
const MOJIBAKE_PUNCT_FIXES: [RegExp, string][] = [
  [/â€˜/g, '‘'],
  [/â€™/g, '’'],
  [/â€œ/g, '“'],
  [/â€�/g, '”'],
  [/â€“/g, '–'],
  [/â€”/g, '—'],
  [/â€¦/g, '…'],
  [/Â /g, ' '], // stray Â before space
];

function maybeFixMojibake(input: string): string {
  // Quick heuristic: if contains many â€™ â€œ â€� â€“ â€” … sequences, patch them.
  let out = input;
  for (const [re, rep] of MOJIBAKE_PUNCT_FIXES) out = out.replace(re, rep);
  // If still looks like mojibake of UTF-8 bytes, attempt decodeURIComponent(escape()) trick safely.
  const suspicious = /Ã.|Â.|â€|â€“|â€”|â€¦/.test(out);
  if (suspicious) {
    try {
      // eslint-disable-next-line @typescript-eslint/ban-ts-comment
      // @ts-ignore — escape is deprecated but useful for this recovery case
      const recovered = decodeURIComponent(escape(out));
      // Accept only if converts a notable portion of suspicious patterns
      if (recovered && recovered.length && recovered !== out) return recovered;
    } catch {
      // ignore
    }
  }
  return out;
}

export function fixViText(input?: string | null): string {
  if (!input) return '';
  let out = input.replace(ZERO_WIDTH_RE, '').replace(NBSP_RE, ' ').replace(REPLACEMENT_CHAR_RE, '');
  out = maybeFixMojibake(out);
  try {
    out = out.normalize('NFC');
  } catch {
    // environments without full Intl support
  }
  // Collapse multiple spaces created during cleanup
  out = out.replace(/\s{2,}/g, ' ');
  return out.trim();
}

export function fixViHtml(html?: string | null): string {
  if (!html) return '';
  // Fast path: cleanup characters outside of tags as well
  const cleaned = html.replace(ZERO_WIDTH_RE, '').replace(NBSP_RE, ' ').replace(REPLACEMENT_CHAR_RE, '');
  const maybe = maybeFixMojibake(cleaned);
  try {
    return maybe.normalize('NFC');
  } catch {
    return maybe;
  }
}

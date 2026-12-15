import type { Lang } from '../i18n/ui';
import { GLOSSARY } from './glossary-data.mjs';
import { fixTypographyHtml } from './typography';

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

const SKIP_TAGS = new Set([
  'h1', 'h2', 'h3', 'h4', 'h5', 'h6',
  'a', 'pre', 'script', 'style', 'svg', 'button', 'input', 'textarea', 'select'
]);

const BLOCK_TAGS = new Set(['p', 'li', 'td', 'th', 'blockquote', 'figcaption']);

/**
 * Escapes plain text and wraps the first occurrence of each recognized technical term
 * inside a <span class="term" ...> tooltip element.
 */
export function annotateTerms(text: string, lang: Lang): string {
  const escaped = escapeHtml(text);
  const placeholders: string[] = [];
  let out = escaped;

  for (const entry of GLOSSARY) {
    const match = entry.pattern.exec(out);
    if (!match) continue;
    const token = `\u0000${placeholders.length}\u0000`;
    const tip = escapeHtml(entry.tip[lang]);
    const term = escapeHtml(entry.term[lang]);
    const wrapped = `<span class="term" data-term="${term}" data-tip="${tip}">${match[0]}</span>`;
    placeholders.push(wrapped);
    out = out.slice(0, match.index) + token + out.slice(match.index + match[0].length);
  }

  return fixTypographyHtml(
    out.replace(/\u0000(\d+)\u0000/g, (_, idx) => placeholders[Number(idx)]),
    lang
  );
}

/**
 * Annotates trusted rendered HTML (inline paragraphs or full Markdown article bodies)
 * using the canonical glossary:
 * - skips headings, links, <pre>, <script>, <style>, and existing .term spans;
 * - resets per-term deduplication on each block element (p, li, td, th, blockquote, figcaption);
 * - wraps matching inline <code>term</code> pills inside <span class="term"><code>term</code></span>.
 */
export function annotateHtml(html: string, lang: Lang): string {
  let seenIds = new Set<string>();
  const tokens = html.split(/(<[^>]+>)/g);
  let out = '';
  let inTermDepth = 0;
  let skipDepth = 0;

  for (let i = 0; i < tokens.length; i++) {
    const tok = tokens[i];
    if (!tok) continue;

    if (tok.startsWith('<')) {
      const tagMatch = /^<(\/?)([a-zA-Z0-9]+)\b/.exec(tok);
      const isClosing = tagMatch ? tagMatch[1] === '/' : false;
      const tagName = tagMatch ? tagMatch[2].toLowerCase() : '';
      const isSelfClosing = /\/>\s*$/.test(tok);

      // Reset deduplication per block element
      if (!isClosing && !isSelfClosing && BLOCK_TAGS.has(tagName) && inTermDepth === 0) {
        seenIds = new Set<string>();
      }

      // Track skip containers (headings, links, pre, script, style, etc.)
      if (tagName && SKIP_TAGS.has(tagName) && !isSelfClosing) {
        if (!isClosing) skipDepth++;
        else skipDepth = Math.max(0, skipDepth - 1);
      }

      // Track manual contextual <span class="term">...</span>
      if (tagName === 'span' && !isSelfClosing) {
        if (inTermDepth > 0) {
          if (!isClosing) inTermDepth++;
          else inTermDepth = Math.max(0, inTermDepth - 1);
        } else if (!isClosing && /class=["'][^"']*\bterm\b/i.test(tok)) {
          inTermDepth = 1;
        }
      }

      // Wrap matching <code>TERM</code> triplet when outside skip tags & .term spans
      if (
        inTermDepth === 0 &&
        skipDepth === 0 &&
        !isClosing &&
        !isSelfClosing &&
        tagName === 'code' &&
        i + 2 < tokens.length &&
        /^<\/code>$/i.test(tokens[i + 2])
      ) {
        const inner = tokens[i + 1];
        const trimmed = inner.trim();
        let matchedEntry = null;
        for (const entry of GLOSSARY) {
          if (seenIds.has(entry.id)) continue;
          const m = entry.pattern.exec(trimmed);
          if (m && m[0] === trimmed) {
            matchedEntry = entry;
            seenIds.add(entry.id);
            break;
          }
        }
        if (matchedEntry) {
          const tip = escapeHtml(matchedEntry.tip[lang]);
          const term = escapeHtml(matchedEntry.term[lang]);
          out += `<span class="term" data-term="${term}" data-tip="${tip}">${tok}${inner}${tokens[i + 2]}</span>`;
          i += 2;
          continue;
        }
      }

      out += tok;
      continue;
    }

    if (inTermDepth > 0) {
      for (const entry of GLOSSARY) {
        if (!seenIds.has(entry.id) && entry.pattern.test(tok)) {
          seenIds.add(entry.id);
        }
      }
      out += tok;
      continue;
    }

    if (skipDepth > 0) {
      out += tok;
      continue;
    }

    // Plain text segment outside skipped tags and existing .term spans
    const placeholders: string[] = [];
    let work = tok;
    for (const entry of GLOSSARY) {
      if (seenIds.has(entry.id)) continue;
      const match = entry.pattern.exec(work);
      if (!match) continue;
      seenIds.add(entry.id);
      const placeholder = `\u0000${placeholders.length}\u0000`;
      const tip = escapeHtml(entry.tip[lang]);
      const term = escapeHtml(entry.term[lang]);
      placeholders.push(`<span class="term" data-term="${term}" data-tip="${tip}">${match[0]}</span>`);
      work = work.slice(0, match.index) + placeholder + work.slice(match.index + match[0].length);
    }
    out += work.replace(/\u0000(\d+)\u0000/g, (_, idx) => placeholders[Number(idx)]);
  }

  return fixTypographyHtml(out, lang);
}

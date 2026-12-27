/**
 * Bidi-safe prose: code names, symbols and numbers inside a Hebrew
 * sentence (and Hebrew words inside an English sentence) get wrapped
 * in a direction-isolated <bdi>, so neutral characters such as
 * parentheses, quotes, dashes and dots stay attached to the code
 * instead of jumping to the wrong side of the sentence.
 * Example: the Hebrew sentence about f"{text!r}" or
 * python3 --version keeps the code in its written order.
 */

const isLatinStrong = (c: string) => /[A-Za-z0-9]/.test(c);
const isHebrewStrong = (c: string) => /[\u0590-\u05FF]/.test(c);
const OPENERS = "([{<\"'`";
const CLOSERS = ")]}>\"'`";
const LEADING = "/~.@#<([{\\\"'`$\\-";

export interface BidiSegment {
  text: string;
  dir: "ltr" | "rtl" | null;
}

export function bidiSegments(text: string, isolateLatinHint?: boolean): BidiSegment[] {
  if (!text) return [];
  const hasHebrew = [...text].some(isHebrewStrong);
  const hasLatin = [...text].some(isLatinStrong);
  if (!hasHebrew || !hasLatin) return [{ text, dir: null }];

  // Dominant direction: count Hebrew words vs Latin words, so a
  // sentence that starts with a code name but explains in Hebrew
  // still isolates the code, not the Hebrew.
  const hebrewWords = (text.match(/[\u0590-\u05FF]+/g) || []).length;
  const latinWords = (text.match(/[A-Za-z]+/g) || []).length;
  const isolateLatin = isolateLatinHint ?? hebrewWords >= latinWords;
  const isStrong = isolateLatin ? isLatinStrong : isHebrewStrong;
  const isOtherStrong = isolateLatin ? isHebrewStrong : isLatinStrong;

  const segments: BidiSegment[] = [];
  let plain = "";
  const flushPlain = () => {
    if (plain) segments.push({ text: plain, dir: null });
    plain = "";
  };

  let i = 0;
  while (i < text.length) {
    const c = text[i];
    // A run may start with attached leading symbols, e.g. /usr/bin,
    // --version, .venv, "quoted code", (Python).
    let start = i;
    if (!isStrong(c) && LEADING.includes(c) && !(i > 0 && isHebrewStrong(text[i - 1]))) {
      let j = i;
      while (j < text.length && LEADING.includes(text[j]) && !isStrong(text[j])) j++;
      if (j < text.length && isStrong(text[j]) && j - i <= 3) start = i;
      else {
        plain += c;
        i++;
        continue;
      }
      i = j;
    } else if (!isStrong(c)) {
      plain += c;
      i++;
      continue;
    }

    // Extend the run: strong chars, plus neutral stretches that are
    // followed by another strong char (person["age"] = 19 stays one
    // run), plus closing brackets/quotes opened inside the run.
    let depth = [...text.slice(start, i)].filter((ch) => OPENERS.includes(ch)).length;
    let end = i;
    while (end < text.length) {
      const ch = text[end];
      if (isStrong(ch)) {
        end++;
        continue;
      }
      if (isOtherStrong(ch)) break;
      if (OPENERS.includes(ch)) depth++;
      if (CLOSERS.includes(ch) && depth > 0) {
        depth--;
        end++;
        continue;
      }
      // Look ahead through neutrals: continue only if a strong char
      // of the same direction follows before the other direction.
      let j = end;
      let d = depth;
      while (j < text.length && !isStrong(text[j]) && !isOtherStrong(text[j])) {
        if (OPENERS.includes(text[j])) d++;
        if (CLOSERS.includes(text[j]) && d > 0) d--;
        j++;
      }
      if (j < text.length && isStrong(text[j])) {
        // Keep the neutral stretch, but stop before a trailing
        // sentence comma/semicolon that belongs to the prose when
        // it sits between two code words separated by spaces,
        // e.g. "print, len" in a Hebrew list is fine either way;
        // the important case is symbols glued to code.
        depth = d;
        end = j;
        continue;
      }
      break;
    }
    // Trailing closers that balance openers inside the run, and a
    // trailing percent sign (100%).
    while (end < text.length && depth > 0 && CLOSERS.includes(text[end])) {
      depth--;
      end++;
    }
    if (end < text.length && text[end] === "%") end++;
    while (end + 1 < text.length && ["()", "[]", "{}"].includes(text.slice(end, end + 2))) end += 2;

    flushPlain();
    segments.push({ text: text.slice(start, end), dir: isolateLatin ? "ltr" : "rtl" });
    i = end;
  }
  flushPlain();
  return segments;
}


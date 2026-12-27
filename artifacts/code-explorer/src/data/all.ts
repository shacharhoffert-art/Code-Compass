import { languagesData, CATEGORIES, type Language, type Operation } from "./languages";
import { extraLanguages, extraOperationsByLanguage } from "./extra-languages";
import { advancedOperationsByLanguage } from "./advanced-operations";
import { compareExtraByLanguage } from "./compare-extra";

export type { Language, Operation };

export const NEW_CATEGORIES = ["Input", "Files", "Error Handling", "Sorting & Searching"];

// Learning order, foundations first with no gaps: output and variables,
// then decisions and repetition, data, functions, classes, and only then
// input, files, errors, sorting and the advanced topics.
export const ALL_CATEGORIES: string[] = [
  "Output",
  "Variables",
  "Conditionals",
  "Loops",
  "Strings",
  "Arrays",
  "Functions",
  "Classes",
  "Input",
  "Files",
  "Error Handling",
  "Sorting & Searching",
  "Advanced",
].filter((cat) => CATEGORIES.includes(cat) || NEW_CATEGORIES.includes(cat));

/** Canonical display order for the 8 supported languages. */
export const LANGUAGE_ORDER = [
  "html",
  "python",
  "javascript",
  "java",
  "cpp",
  "c",
  "csharp",
  "css",
];

function mergeOperations(base: Operation[], extra: Operation[] | undefined): Operation[] {
  if (!extra || extra.length === 0) return base;
  const seen = new Set(base.map((op) => op.id));
  return [...base, ...extra.filter((op) => !seen.has(op.id))];
}

function withExtraAndAdvanced(lang: Language): Language {
  // Advanced topics share one id across languages, so they line up in the
  // comparison matrix and also appear on each language page and in search.
  // mergeOperations drops any id that already exists, so no duplicates.
  const withExtra = mergeOperations(lang.operations, extraOperationsByLanguage[lang.id]);
  const withAdvanced = mergeOperations(withExtra, advancedOperationsByLanguage[lang.id]);
  return {
    ...lang,
    operations: mergeOperations(withAdvanced, compareExtraByLanguage[lang.id]),
  };
}

const merged: Language[] = [
  ...languagesData.map(withExtraAndAdvanced),
  ...extraLanguages.map(withExtraAndAdvanced),
];

export const allLanguages: Language[] = [...merged].sort((a, b) => {
  const ai = LANGUAGE_ORDER.indexOf(a.id);
  const bi = LANGUAGE_ORDER.indexOf(b.id);
  return (ai === -1 ? LANGUAGE_ORDER.length : ai) - (bi === -1 ? LANGUAGE_ORDER.length : bi);
});

export function getLanguage(id: string): Language | undefined {
  return allLanguages.find((lang) => lang.id === id);
}

/** Stable, URL-safe anchor id for a category section on a language page. */
/** Python has one unified home: the track page holds the lessons, the
 *  getting-started material, every operation and the unique features.
 *  Old /languages/python links redirect there, anchors included. */
export function langHref(langId: string, anchor?: string): string {
  const base = langId === "python" ? "/python-track" : `/languages/${langId}`;
  return anchor ? `${base}#${anchor}` : base;
}

export function categoryAnchor(category: string): string {
  return `cat-${category.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}`;
}

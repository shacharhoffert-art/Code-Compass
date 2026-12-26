/**
 * Hebrew search terms mapped to the English category / concept names used in
 * the data, so a Hebrew query like "לולאות" finds the Loops operations.
 */
export const HEBREW_TERM_MAP: Record<string, string> = {
  "לולאה": "Loops",
  "לולאות": "Loops",
  "משתנה": "Variables",
  "משתנים": "Variables",
  "פונקציה": "Functions",
  "פונקציות": "Functions",
  "תנאי": "Conditionals",
  "תנאים": "Conditionals",
  "מערך": "Arrays",
  "מערכים": "Arrays",
  "רשימה": "Arrays",
  "רשימות": "Arrays",
  "מחרוזת": "Strings",
  "מחרוזות": "Strings",
  "מחלקה": "Classes",
  "מחלקות": "Classes",
  "פלט": "Output",
  "הדפסה": "Output",
  "קלט": "Input",
  "קובץ": "Files",
  "קבצים": "Files",
  "שגיאה": "Error Handling",
  "שגיאות": "Error Handling",
  "מיון": "Sorting & Searching",
  "חיפוש": "Sorting & Searching",
  "מתקדם": "Advanced",
  "אלגוריתם": "algorithm",
  "אלגוריתמים": "algorithms",
  "גרף": "graph",
  "גרפים": "graphs",
  "עץ": "tree",
  "עצים": "trees",
  "מחסנית": "stack",
  "תור": "queue",
  "רקורסיה": "recursion",
  "סיבוכיות": "complexity",
  "מסד": "database",
  "נתונים": "database",
  "טבלה": "table",
  "טבלאות": "tables",
  "אינדקס": "index",
  "רשת": "network",
  "רשתות": "networks",
  "אינטרנט": "internet",
  "שרת": "server",
  "אבטחה": "security",
  "סיסמה": "password",
  "סיסמאות": "passwords",
  "דיבוג": "debugging",
  "תבנית": "pattern",
  "תבניות": "patterns",
};

/**
 * Expand a raw query into the set of lowercase terms to match against:
 * the query itself, each word in it, and the English concept behind any
 * Hebrew word it contains.
 */
export function expandQuery(query: string): string[] {
  const trimmed = query.trim().toLowerCase();
  if (!trimmed) return [];
  const terms = new Set<string>([trimmed]);
  for (const word of trimmed.split(/\s+/)) {
    if (word) terms.add(word);
    const mapped = HEBREW_TERM_MAP[word];
    if (mapped) {
      terms.add(mapped.toLowerCase());
      // Also match individual words of multi-word categories, e.g. "sorting".
      for (const part of mapped.toLowerCase().split(/[^a-z]+/)) {
        if (part.length > 2) terms.add(part);
      }
    }
  }
  return [...terms];
}

/** True when any expanded term appears in the haystack. */
export function matchesQuery(haystack: string, terms: string[]): boolean {
  const lower = haystack.toLowerCase();
  return terms.some((term) => lower.includes(term));
}

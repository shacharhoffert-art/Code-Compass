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
 * Expand a raw query into one term group per query word. Each group holds
 * the word itself and the English concept behind it, joined with "|".
 * A haystack matches only when every group hits, so a multi-word Hebrew
 * query narrows results instead of matching any single common word.
 */
export function expandQuery(query: string): string[] {
  const trimmed = query.trim().toLowerCase();
  if (!trimmed) return [];
  return trimmed.split(/\s+/).filter(Boolean).map((word) => {
    const alternatives = new Set<string>([word]);
    const mapped = HEBREW_TERM_MAP[word];
    if (mapped) {
      alternatives.add(mapped.toLowerCase());
      for (const part of mapped.toLowerCase().split(/[^a-z]+/)) {
        if (part.length > 2) alternatives.add(part);
      }
    }
    return [...alternatives].join("|");
  });
}

/** True when every query word group has a hit in the haystack. */
export function matchesQuery(haystack: string, terms: string[]): boolean {
  const lower = haystack.toLowerCase();
  return terms.every((group) => group.split("|").some((term) => lower.includes(term)));
}

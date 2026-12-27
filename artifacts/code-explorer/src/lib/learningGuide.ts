import { normalizeLang } from "@/components/CodeBlock";
import type { UiLanguage } from "@/lib/i18n";
import { NAME_DOCS } from "./nameDocs";

/**
 * Learning guide derived from the snippet itself.
 *
 * Every code box on the site gets the same teaching layers, computed
 * deterministically from the code that is actually shown: what each name
 * is and where it came from, why the code is written this way (with the
 * alternative and the common mistake), a value trace for the assignments
 * that can be evaluated safely, a changed-value variant whose result is
 * recomputed by the same evaluator, a counter-example, glossary terms
 * with internal links, and a check-yourself question. Nothing here runs
 * the snippet or invents output: values come from a small safe evaluator
 * that only understands literals, arithmetic and names it has seen.
 */

export interface GuideName {
  name: string;
  kind: string;
  origin: string;
  line: number;
  /** Column of first appearance, for in-line ordering. */
  col?: number;
  meaning: string;
  /** Later lines where the same name appears again. */
  alsoLines?: number[];
}
export interface GuideWhy {
  title: string;
  line: number;
  what: string;
  why: string;
  alternative: string;
  mistake: string;
}
export interface GuideTraceRow {
  line: number;
  name: string;
  value: string;
}
export interface GuidePart {
  title: string;
  line: number;
  rows: [string, string][];
  note: string;
}
export interface GuideTerm {
  term: string;
  line: number;
  definition: string;
  href: string;
  linkLabel: string;
}
export interface LearningGuide {
  names: GuideName[];
  parts: GuidePart[];
  why: GuideWhy[];
  trace: GuideTraceRow[];
  variant?: { title: string; code: string; result: string };
  counter?: { title: string; code: string; result: string };
  terms: GuideTerm[];
  check?: { question: string; answer: string };
  annotatedCode: string;
  searchText: string;
}

type L = UiLanguage;
const pick = (lang: L, he: string, en: string) => (lang === "he" ? he : en);

const KEYWORDS: Record<string, string[]> = {
  python: ["def", "class", "return", "if", "elif", "else", "for", "while", "import", "from", "as", "in", "not", "and", "or", "is", "lambda", "with", "try", "except", "finally", "raise", "pass", "break", "continue", "yield", "global", "nonlocal", "assert", "del", "async", "await", "match", "case", "True", "False", "None"],
  javascript: ["let", "const", "var", "function", "return", "if", "else", "for", "while", "do", "class", "extends", "new", "import", "from", "export", "default", "this", "typeof", "instanceof", "null", "undefined", "true", "false", "async", "await", "try", "catch", "finally", "throw", "switch", "case", "of", "in", "static", "get", "set", "delete", "void", "yield", "break", "continue"],
  java: ["public", "private", "protected", "static", "void", "int", "double", "float", "long", "short", "byte", "char", "boolean", "class", "enum", "record", "new", "return", "if", "else", "for", "while", "do", "import", "package", "extends", "implements", "interface", "null", "true", "false", "this", "super", "final", "abstract", "try", "catch", "finally", "throw", "throws", "var", "switch", "case", "break", "continue", "instanceof", "synchronized", "volatile", "transient", "sealed", "permits"],
  cpp: ["int", "double", "float", "long", "short", "char", "bool", "class", "struct", "enum", "union", "public", "private", "protected", "return", "if", "else", "for", "while", "do", "namespace", "using", "new", "delete", "nullptr", "true", "false", "void", "const", "constexpr", "static", "virtual", "override", "final", "auto", "template", "typename", "try", "catch", "throw", "switch", "case", "break", "continue", "sizeof", "this", "friend", "inline", "unsigned", "signed", "typedef"],
  c: ["int", "double", "float", "long", "short", "char", "void", "struct", "enum", "union", "typedef", "return", "if", "else", "for", "while", "do", "switch", "case", "default", "break", "continue", "sizeof", "static", "const", "volatile", "extern", "unsigned", "signed", "NULL"],
  csharp: ["public", "private", "protected", "internal", "static", "void", "int", "double", "float", "long", "short", "byte", "char", "bool", "string", "var", "class", "struct", "enum", "interface", "record", "namespace", "using", "new", "return", "if", "else", "for", "foreach", "while", "do", "switch", "case", "break", "continue", "try", "catch", "finally", "throw", "null", "true", "false", "this", "base", "abstract", "virtual", "override", "sealed", "readonly", "const", "async", "await", "in", "out", "ref", "is", "as", "typeof", "nameof", "get", "set"],
  sql: ["SELECT", "FROM", "WHERE", "JOIN", "LEFT", "RIGHT", "INNER", "OUTER", "ON", "GROUP", "BY", "ORDER", "HAVING", "LIMIT", "INSERT", "INTO", "VALUES", "UPDATE", "SET", "DELETE", "CREATE", "TABLE", "PRIMARY", "KEY", "NOT", "NULL", "UNIQUE", "INDEX", "AS", "AND", "OR", "DISTINCT", "COUNT", "SUM", "AVG", "BEGIN", "COMMIT", "ROLLBACK", "TRANSACTION", "ALTER", "DROP", "EXPLAIN", "CASE", "WHEN", "THEN", "ELSE", "END"],
  shell: ["if", "then", "else", "elif", "fi", "for", "while", "do", "done", "case", "esac", "function", "return", "local", "export", "echo", "read", "shift", "exit", "set"],
  css: [],
  html: [],
};

/** Built-in names a learner is likely to ask "who is this?" about. */
const BUILTINS: Record<string, Record<string, [string, string]>> = {
  python: {
    print: ["פונקציה מובנית שמדפיסה למסך", "built-in function that prints to the screen"],
    input: ["פונקציה מובנית שקוראת שורה מהמשתמש ומחזירה תמיד מחרוזת", "built-in that reads a line from the user and always returns a string"],
    len: ["פונקציה מובנית שמחזירה כמה פריטים או תווים יש", "built-in that returns how many items or characters there are"],
    range: ["פונקציה מובנית שמייצרת רצף מספרים, לרוב ללולאה", "built-in that produces a sequence of numbers, usually for a loop"],
    int: ["טיפוס וגם פונקציית המרה למספר שלם", "the whole-number type, also used to convert to it"],
    float: ["טיפוס וגם פונקציית המרה למספר עשרוני", "the decimal-number type, also used to convert to it"],
    str: ["טיפוס הטקסט וגם פונקציית המרה לטקסט", "the text type, also used to convert to text"],
    bool: ["טיפוס האמת והשקר", "the true/false type"],
    list: ["טיפוס הרשימה, אוסף מסודר שאפשר לשנות", "the list type, an ordered changeable collection"],
    dict: ["טיפוס המילון, מיפוי ממפתח לערך", "the dictionary type, a key-to-value mapping"],
    set: ["טיפוס הקבוצה, אוסף בלי כפילויות", "the set type, a collection without duplicates"],
    tuple: ["טיפוס הרצף הקבוע שאי אפשר לשנות אחרי היצירה", "the fixed sequence type that cannot change after creation"],
    type: ["פונקציה מובנית שמחזירה את הטיפוס של ערך", "built-in that returns the type of a value"],
    sum: ["פונקציה מובנית שמסכמת אוסף מספרים", "built-in that adds up a collection of numbers"],
    min: ["פונקציה מובנית שמחזירה את הערך הקטן ביותר", "built-in that returns the smallest value"],
    max: ["פונקציה מובנית שמחזירה את הערך הגדול ביותר", "built-in that returns the largest value"],
    sorted: ["פונקציה מובנית שמחזירה רשימה ממוינת חדשה", "built-in that returns a new sorted list"],
    enumerate: ["פונקציה מובנית שמוסיפה מספר סידורי לכל פריט בלולאה", "built-in that adds an index to each item in a loop"],
    zip: ["פונקציה מובנית שמחברת כמה אוספים פריט מול פריט", "built-in that pairs up several collections item by item"],
    open: ["פונקציה מובנית שפותחת קובץ לקריאה או לכתיבה", "built-in that opens a file for reading or writing"],
    abs: ["פונקציה מובנית שמחזירה ערך מוחלט", "built-in that returns the absolute value"],
    round: ["פונקציה מובנית שמעגלת מספר", "built-in that rounds a number"],
    isinstance: ["פונקציה מובנית שבודקת אם ערך הוא מטיפוס מסוים", "built-in that checks whether a value is of a given type"],
    super: ["פונקציה מובנית שפונה למחלקת ההורה", "built-in that reaches the parent class"],
    self: ["האובייקט הנוכחי בתוך מתודה, Python מעביר אותו אוטומטית", "the current object inside a method, passed automatically by Python"],
    __name__: ["משתנה מיוחד שPython ממלא, שווה ל־__main__ כשהקובץ רץ ישירות", "special variable Python fills in, equal to __main__ when the file runs directly"],
    Exception: ["מחלקת הבסיס של רוב השגיאות", "the base class of most errors"],
    ValueError: ["שגיאה כשהערך לא מתאים לפעולה, למשל int על טקסט שאינו מספר", "error when a value does not fit the operation, e.g. int on non-numeric text"],
    KeyError: ["שגיאה כשמפתח לא קיים במילון", "error when a key is missing from a dictionary"],
    IndexError: ["שגיאה כשניגשים למיקום מחוץ לרשימה", "error when an index is outside the list"],
  },
  javascript: {
    console: ["אובייקט מובנה של הסביבה, console.log מדפיס לקונסול", "built-in object from the environment, console.log prints to the console"],
    Math: ["אובייקט מובנה עם פעולות מתמטיות כמו Math.max", "built-in object with math helpers such as Math.max"],
    JSON: ["אובייקט מובנה להמרה בין אובייקטים לטקסט JSON", "built-in object converting between objects and JSON text"],
    Promise: ["מחלקה מובנית שמייצגת תוצאה עתידית של פעולה אסינכרונית", "built-in class representing a future result of an async operation"],
    Array: ["מחלקת המערך המובנית", "the built-in array class"],
    Object: ["מחלקת הבסיס של האובייקטים", "the base object class"],
    String: ["מחלקת הטקסט המובנית", "the built-in text class"],
    Number: ["מחלקת המספר המובנית, גם ממירה לטיפוס מספר", "the built-in number class, also converts to a number"],
    parseInt: ["פונקציה מובנית שממירה טקסט למספר שלם", "built-in that converts text to a whole number"],
    parseFloat: ["פונקציה מובנית שממירה טקסט למספר עשרוני", "built-in that converts text to a decimal number"],
    fetch: ["פונקציה של הסביבה ששולחת בקשת רשת ומחזירה Promise", "environment function that sends a network request and returns a Promise"],
    document: ["האובייקט שמייצג את דף ה־HTML בדפדפן", "the object representing the HTML page in the browser"],
    window: ["האובייקט הגלובלי של חלון הדפדפן", "the browser window global object"],
    setTimeout: ["פונקציית סביבה שמתזמנת קוד לאחר זמן", "environment function that schedules code after a delay"],
    Error: ["מחלקת השגיאה המובנית", "the built-in error class"],
    Map: ["מבנה מובנה של מיפוי ממפתח לערך", "built-in key-to-value mapping structure"],
    Set: ["מבנה מובנה של אוסף בלי כפילויות", "built-in collection without duplicates"],
  },
  java: {
    System: ["מחלקה מובנית, System.out הוא הפלט למסך", "built-in class, System.out is the screen output"],
    String: ["מחלקת הטקסט המובנית", "the built-in text class"],
    Math: ["מחלקה מובנית עם פעולות מתמטיות", "built-in class with math helpers"],
    List: ["ממשק רשימה מהספרייה הסטנדרטית", "list interface from the standard library"],
    ArrayList: ["מימוש רשימה שגדל לפי הצורך", "list implementation that grows as needed"],
    Map: ["ממשק מיפוי ממפתח לערך", "key-to-value mapping interface"],
    HashMap: ["מימוש מיפוי מהיר לפי מפתח", "fast key-based mapping implementation"],
    Scanner: ["מחלקה לקריאת קלט מהמשתמש", "class for reading user input"],
    Thread: ["מחלקה שמייצגת חוט ביצוע", "class representing a thread of execution"],
    Exception: ["מחלקת הבסיס של השגיאות", "the base error class"],
    Override: ["הערה שאומרת שהמתודה דורסת מתודה של ההורה", "annotation saying the method overrides a parent method"],
  },
  cpp: {
    std: ["מרחב השמות של הספרייה הסטנדרטית", "the standard library namespace"],
    cout: ["זרם הפלט למסך מהספרייה הסטנדרטית", "the standard output stream to the screen"],
    cin: ["זרם הקלט מהמקלדת", "the input stream from the keyboard"],
    endl: ["סוף שורה עם ריקון החוצץ", "end of line with a buffer flush"],
    string: ["מחלקת הטקסט של הספרייה הסטנדרטית", "the standard library text class"],
    vector: ["מערך דינמי שגדל לפי הצורך", "dynamic array that grows as needed"],
    map: ["מיפוי ממוין ממפתח לערך", "sorted key-to-value mapping"],
    unique_ptr: ["מצביע חכם שמשחרר זיכרון אוטומטית", "smart pointer that frees memory automatically"],
    shared_ptr: ["מצביע חכם עם ספירת בעלים", "smart pointer with shared ownership counting"],
  },
  c: {
    printf: ["פונקציית הדפסה מעוצבת מהספרייה הסטנדרטית", "formatted printing function from the standard library"],
    scanf: ["פונקציית קריאת קלט מעוצב", "formatted input reading function"],
    malloc: ["מקצה זיכרון דינמי, חייבים לשחרר עם free", "allocates dynamic memory, must be freed with free"],
    free: ["משחרר זיכרון שהוקצה עם malloc", "frees memory allocated with malloc"],
    NULL: ["מצביע ריק, לא מצביע לשום מקום", "null pointer, points nowhere"],
    FILE: ["טיפוס שמייצג קובץ פתוח", "type representing an open file"],
    size_t: ["טיפוס לגדלים וספירות, תמיד אי שלילי", "type for sizes and counts, always non-negative"],
    strlen: ["מחזיר את אורך המחרוזת בלי התו המסיים", "returns string length without the terminator"],
  },
  csharp: {
    Console: ["מחלקה מובנית לקלט ופלט במסך", "built-in class for screen input and output"],
    List: ["רשימה גנרית שגדלה לפי הצורך", "generic list that grows as needed"],
    Dictionary: ["מיפוי ממפתח לערך", "key-to-value mapping"],
    Task: ["מייצג פעולה אסינכרונית שתחזור בעתיד", "represents an async operation that completes later"],
    Exception: ["מחלקת הבסיס של השגיאות", "the base error class"],
    LINQ: ["שפת שאילתות על אוספים בתוך C#", "query language over collections inside C#"],
  },
  shell: {
    echo: ["פקודה שמדפיסה טקסט למסך", "command that prints text to the screen"],
    cd: ["פקודה שמחליפה תיקייה נוכחית", "command that changes the current directory"],
    ls: ["פקודה שמציגה את תוכן התיקייה", "command that lists directory contents"],
    grep: ["פקודה שמחפשת שורות שמתאימות לתבנית", "command that searches lines matching a pattern"],
    find: ["פקודה שמחפשת קבצים לפי תנאים", "command that finds files by conditions"],
    chmod: ["פקודה שמשנה הרשאות קובץ", "command that changes file permissions"],
    sudo: ["מריץ פקודה עם הרשאות מנהל", "runs a command with administrator rights"],
    git: ["כלי ניהול הגרסאות", "the version control tool"],
    ssh: ["חיבור מאובטח למחשב מרוחק", "secure connection to a remote machine"],
    curl: ["פקודה לשליחת בקשות רשת מהטרמינל", "command for network requests from the terminal"],
    pipe: ["הסימן | מעביר פלט של פקודה כקלט לבאה", "the | sign feeds one command's output into the next"],
  },
};

interface TermDef { he: string; en: string; href: string; labelHe: string; labelEn: string }
const TERMS: Record<string, TermDef> = {
  variable: { he: "שם שמצביע על ערך, כדי להשתמש בו שוב ולשנות במקום אחד", en: "a name pointing at a value, so it can be reused and changed in one place", href: "/python-track#lesson-py-basics-variables-types", labelHe: "שיעור משתנים וטיפוסים", labelEn: "Variables and types lesson" },
  function: { he: "בלוק קוד עם שם, מקבל קלט ויכול להחזיר תוצאה, כדי לא לחזור על עצמנו", en: "a named block of code that takes input and can return a result, so we do not repeat ourselves", href: "/python-track#lesson-py-basics-functions", labelHe: "שיעור פונקציות", labelEn: "Functions lesson" },
  loop: { he: "חזרה על פעולה כמה פעמים בלי לכתוב אותה שוב ושוב", en: "repeating an action many times without writing it again and again", href: "/python-track#lesson-py-basics-loops", labelHe: "שיעור לולאות", labelEn: "Loops lesson" },
  condition: { he: "שאלה של כן או לא שהתוכנית בוחרת לפיה מה לעשות", en: "a yes-or-no question the program uses to choose what to do", href: "/python-track#lesson-py-basics-conditions", labelHe: "שיעור תנאים", labelEn: "Conditions lesson" },
  string: { he: "טקסט, רצף תווים במרכאות", en: "text, a sequence of characters in quotes", href: "/python-track#lesson-py-basics-strings", labelHe: "שיעור מחרוזות", labelEn: "Strings lesson" },
  list: { he: "אוסף מסודר של פריטים עם מיקומים, אפשר לשנות אותו", en: "an ordered collection of items with positions, changeable", href: "/python-track#lesson-py-basics-lists-tuples", labelHe: "שיעור רשימות וטאפלים", labelEn: "Lists and tuples lesson" },
  dict: { he: "מיפוי ממפתח לערך, כמו מילון: מילה ופירוש", en: "a key-to-value mapping, like a dictionary: word and meaning", href: "/python-track#lesson-py-basics-dicts-sets", labelHe: "שיעור מילונים וסטים", labelEn: "Dicts and sets lesson" },
  class: { he: "תבנית ליצירת אובייקטים עם נתונים והתנהגות משותפים", en: "a template for creating objects with shared data and behavior", href: "/python-track#lesson-py-basics-classes", labelHe: "שיעור מחלקות", labelEn: "Classes lesson" },
  exception: { he: "שגיאה שקוטעת את הזרימה הרגילה ואפשר לתפוס ולטפל בה", en: "an error that interrupts normal flow and can be caught and handled", href: "/python-track#lesson-py-basics-exceptions", labelHe: "שיעור חריגות", labelEn: "Exceptions lesson" },
  module: { he: "קובץ קוד שאפשר לייבא ולהשתמש במה שיש בו", en: "a code file that can be imported and reused", href: "/python-track#lesson-py-basics-modules-venv", labelHe: "שיעור מודולים וסביבה וירטואלית", labelEn: "Modules and venv lesson" },
  recursion: { he: "פונקציה שקוראת לעצמה על בעיה קטנה יותר עד מקרה בסיס", en: "a function calling itself on a smaller problem until a base case", href: "/algorithms#lesson-recursion-memoization", labelHe: "שיעור רקורסיה", labelEn: "Recursion lesson" },
  "big-o": { he: "מדד לכמה זמן או זיכרון גדלים כשהקלט גדל", en: "a measure of how time or memory grows as input grows", href: "/algorithms#lesson-big-o-complexity", labelHe: "שיעור Big O", labelEn: "Big O lesson" },
  hash: { he: "הפיכת מפתח למספר שקובע היכן הערך נשמר, לחיפוש מהיר", en: "turning a key into a number that decides where the value lives, for fast lookup", href: "/algorithms#lesson-hash-tables", labelHe: "שיעור טבלאות hash", labelEn: "Hash tables lesson" },
  sql: { he: "שפה לשאילתות על מסדי נתונים: לבחור, לסנן, לחבר טבלאות", en: "the language for querying databases: select, filter, join tables", href: "/databases#lesson-select-filtering", labelHe: "שיעור בחירה וסינון", labelEn: "Select and filtering lesson" },
  join: { he: "חיבור שורות משתי טבלאות לפי עמודה משותפת", en: "combining rows from two tables by a shared column", href: "/databases#lesson-joins-deep", labelHe: "שיעור JOIN לעומק", labelEn: "JOINs in depth lesson" },
  index: { he: "מבנה שעוזר למסד הנתונים למצוא שורות מהר, כמו תוכן עניינים", en: "a structure helping the database find rows fast, like a book index", href: "/databases#lesson-indexes-explain", labelHe: "שיעור אינדקסים", labelEn: "Indexes lesson" },
  http: { he: "הפרוטוקול שבו דפדפן ושרת מדברים: בקשה ותשובה", en: "the protocol browsers and servers speak: request and response", href: "/networks#lesson-networks-http-deep-dive", labelHe: "שיעור HTTP לעומק", labelEn: "HTTP in depth lesson" },
  api: { he: "חוזה שדרכו תוכנות מדברות זו עם זו בלי לדעת את הפנים", en: "a contract through which programs talk without knowing internals", href: "/networks#lesson-networks-rest-api-design", labelHe: "שיעור עיצוב REST API", labelEn: "REST API design lesson" },
  async: { he: "קוד שמחכה לדברים איטיים בלי לעצור את כל התוכנית", en: "code that waits for slow things without stopping the whole program", href: "/python-track#lesson-py-asyncio", labelHe: "שיעור asyncio", labelEn: "asyncio lesson" },
  git: { he: "מערכת ששומרת היסטוריית שינויים בקוד ומאפשרת לחזור אחורה", en: "a system recording code change history and allowing going back", href: "/environments#lesson-env-git-from-terminal", labelHe: "שיעור Git מהטרמינל", labelEn: "Git from the terminal lesson" },
  regex: { he: "תבנית לחיפוש והחלפה בטקסט, חזקה וצריכה זהירות", en: "a pattern for searching and replacing in text, powerful and to be used carefully", href: "/craft#lesson-regex-extracting-data", labelHe: "שיעור ביטויים רגולריים", labelEn: "Regex lesson" },
  pointer: { he: "משתנה שמחזיק כתובת בזיכרון במקום ערך רגיל", en: "a variable holding a memory address instead of a plain value", href: "/languages/c", labelHe: "דף שפת C", labelEn: "C language page" },
  type: { he: "סוג הערך: מספר, טקסט, רשימה. הטיפוס קובע אילו פעולות הגיוניות", en: "the kind of a value: number, text, list. The type decides which operations make sense", href: "/python-track#lesson-py-basics-variables-types", labelHe: "שיעור משתנים וטיפוסים", labelEn: "Variables and types lesson" },
  boolean: { he: "ערך של אמת או שקר, True או False", en: "a true-or-false value", href: "/python-track#lesson-py-basics-conditions", labelHe: "שיעור תנאים", labelEn: "Conditions lesson" },
  return: { he: "החזרת תוצאה מהפונקציה למי שקרא לה, וסיום הפונקציה", en: "handing a result back to the caller and ending the function", href: "/python-track#lesson-py-basics-functions", labelHe: "שיעור פונקציות", labelEn: "Functions lesson" },
  argument: { he: "ערך שמועבר לפונקציה כשהיא נקראת", en: "a value passed into a function when it is called", href: "/python-track#lesson-py-basics-functions", labelHe: "שיעור פונקציות", labelEn: "Functions lesson" },
  iterator: { he: "משהו שנותן פריט אחרי פריט, בלי לבנות את הכול מראש", en: "something yielding items one by one without building everything up front", href: "/python-track#lesson-py-generators-iterators", labelHe: "שיעור גנרטורים ואיטרטורים", labelEn: "Generators and iterators lesson" },
  decorator: { he: "פונקציה שעוטפת פונקציה אחרת ומוסיפה לה התנהגות", en: "a function wrapping another function and adding behavior", href: "/python-track#lesson-py-decorators-deep", labelHe: "שיעור דקורטורים", labelEn: "Decorators lesson" },
  test: { he: "קוד שבודק אוטומטית שהקוד שלנו עושה מה שציפינו", en: "code that automatically checks our code does what we expected", href: "/python-track#lesson-py-pytest", labelHe: "שיעור pytest", labelEn: "pytest lesson" },
  pipe: { he: "העברת פלט של פקודה אחת כקלט לפקודה הבאה בטרמינל", en: "feeding one command's output as the next command's input in the terminal", href: "/environments#lesson-env-pipes-and-redirection", labelHe: "שיעור צינורות והפניה", labelEn: "Pipes and redirection lesson" },
  permission: { he: "מי רשאי לקרוא, לכתוב או להריץ קובץ", en: "who may read, write or execute a file", href: "/environments#lesson-env-permissions-and-ownership", labelHe: "שיעור הרשאות", labelEn: "Permissions lesson" },
};

const TERM_PATTERNS: [string, RegExp][] = [
  ["variable", /\b(variable|משתנ)/i],
  ["function", /\b(def |function|פונקצי)/i],
  ["loop", /\b(for |while |לולא)/i],
  ["condition", /\b(if |elif|else|תנאי|תנאים)/i],
  ["string", /["'`]|מחרוזת/],
  ["list", /\[[^\]]*,|רשימ|\blist\b/i],
  ["dict", /\{\s*["'][^}]*:|מילון|\bdict\b/i],
  ["class", /\bclass\s+[A-Za-z_]|מחלקה|מחלקות/],
  ["exception", /\b(try|except|catch|throw|raise|חריג|שגיא)/i],
  ["module", /\b(import|require)\b|מודול/i],
  ["recursion", /recursi|רקורסי/i],
  ["big-o", /big ?o|סיבוכיות/i],
  ["hash", /hash|גיבוב/i],
  ["sql", /\b(SELECT|INSERT INTO|CREATE TABLE)\b/i],
  ["join", /\bJOIN\b/i],
  ["index", /\bINDEX\b|אינדקס/i],
  ["http", /https?:|HTTP/],
  ["api", /\bAPI\b|endpoint/i],
  ["async", /\b(async|await|Promise)\b|אסינכרוני/],
  ["git", /\bgit\b/i],
  ["regex", /regex|re\.|ביטוי רגולרי/i],
  ["pointer", /\*\w+\s*=|pointer|מצביע/i],
  ["boolean", /\b(True|False|true|false)\b|בוליאני/],
  ["return", /\breturn\b|מחזיר/],
  ["iterator", /\b(yield|iter|next)\b|איטרטור|גנרטור/],
  ["decorator", /@\w+|decorator|דקורטור/i],
  ["test", /\b(assert|pytest|test_)\b|בדיק/],
  ["pipe", /\s\|\s|צינור/],
  ["permission", /chmod|permission|הרשא/i],
  ["type", /\b(int|float|str|bool|type)\b|טיפוס/],
  ["argument", /\w+\([^)]*\)|ארגומנט/],
];

/* ---------- safe evaluator for literals and arithmetic ---------- */

interface SetValue { __set: Value[] }
interface TupleValue { __tuple: Value[] }
type Value = number | string | boolean | null | Value[] | SetValue | TupleValue | { [k: string]: Value };

const isSet = (v: Value | undefined): v is SetValue =>
  typeof v === "object" && v !== null && !Array.isArray(v) && "__set" in v;
const isTuple = (v: Value | undefined): v is TupleValue =>
  typeof v === "object" && v !== null && !Array.isArray(v) && "__tuple" in v;
const isDict = (v: Value | undefined): v is { [k: string]: Value } =>
  typeof v === "object" && v !== null && !Array.isArray(v) && !isSet(v) && !isTuple(v);
/** Items of any sequence-like value (list, tuple, set), or null. */
function seqItems(v: Value): Value[] | null {
  if (Array.isArray(v)) return v;
  if (isSet(v)) return v.__set;
  if (isTuple(v)) return v.__tuple;
  return null;
}
function dedupe(items: Value[]): Value[] {
  const seen = new Set<string>();
  return items.filter((x) => {
    const key = JSON.stringify(x);
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}
const makeSet = (items: Value[]): SetValue => ({ __set: dedupe(items) });
/** Dict keys keep their type: numeric keys are tagged so 1 and "1" differ. */
const dictKey = (k: Value): string =>
  typeof k === "number" ? `\u0000num:${k}` : typeof k === "boolean" ? `\u0000bool:${k}` : String(k);
const undictKey = (k: string): Value =>
  k.startsWith("\u0000num:") ? Number(k.slice(5)) : k.startsWith("\u0000bool:") ? k.slice(6) === "true" : k;

function formatValue(v: Value): string {
  if (v === null) return "None";
  if (typeof v === "boolean") return v ? "True" : "False";
  if (typeof v === "string") return `"${v}"`;
  if (Array.isArray(v)) return `[${v.map(formatValue).join(", ")}]`;
  if (isSet(v))
    return v.__set.length === 0 ? "set()" : `{${v.__set.map(formatValue).join(", ")}}`;
  if (isTuple(v))
    return v.__tuple.length === 1
      ? `(${formatValue(v.__tuple[0])},)`
      : `(${v.__tuple.map(formatValue).join(", ")})`;
  if (typeof v === "object")
    return `{${Object.entries(v).map(([k, val]) => `${formatValue(undictKey(k))}: ${formatValue(val)}`).join(", ")}}`;
  return Number.isInteger(v) ? String(v) : String(Math.round(v * 1e10) / 1e10);
}

class EvalError extends Error {}

function tokenizeExpr(expr: string): string[] {
  const tokens: string[] = [];
  let i = 0;
  while (i < expr.length) {
    const rest = expr.slice(i);
    let m: RegExpMatchArray | null;
    if ((m = rest.match(/^\s+/))) { /* skip */ }
    else if ((m = rest.match(/^(?:f?"(?:[^"\\]|\\.)*"|f?'(?:[^'\\]|\\.)*')/))) tokens.push(m[0]);
    else if ((m = rest.match(/^\d[\d_]*(?:\.\d+)?/))) tokens.push(m[0]);
    else if ((m = rest.match(/^[A-Za-z_$][\w$]*/))) tokens.push(m[0]);
    else if ((m = rest.match(/^(?:\/\/|\*\*|===|!==|==|!=|<=|>=|&&|\|\||[+\-*/%<>()[\]{},:.!&|=])/))) tokens.push(m[0]);
    else throw new EvalError(`bad token ${rest[0]}`);
    i += m[0].length;
  }
  return tokens;
}

function evalExpr(expr: string, env: Map<string, Value>): Value {
  return evalTokens(tokenizeExpr(expr.trim().replace(/;$/, "")), env);
}

function evalTokens(tokens: string[], env: Map<string, Value>): Value {
  let pos = 0;
  const peek = () => tokens[pos];
  const next = () => tokens[pos++];

  function parseOr(): Value {
    let left = parseAnd();
    while (peek() === "or" || peek() === "||") { next(); const r = parseAnd(); left = truthy(left) ? left : r; }
    return left;
  }
  function parseAnd(): Value {
    let left = parseCmp();
    while (peek() === "and" || peek() === "&&") { next(); const r = parseCmp(); left = truthy(left) ? r : left; }
    return left;
  }
  function parseCmp(): Value {
    let left = parseBitOr();
    for (;;) {
      if (peek() === "in" || (peek() === "not" && tokens[pos + 1] === "in")) {
        const negate = peek() === "not";
        if (negate) next();
        next();
        const r = parseBitOr();
        let found: boolean;
        const items = seqItems(r);
        if (items) found = items.some((x) => JSON.stringify(x) === JSON.stringify(left));
        else if (isDict(r)) found = dictKey(left) in r;
        else if (typeof r === "string" && typeof left === "string") found = r.includes(left);
        else throw new EvalError("in");
        left = negate ? !found : found;
      } else if (peek() === "is") {
        next();
        const negate = peek() === "not";
        if (negate) next();
        const r = parseBitOr();
        const same = JSON.stringify(left) === JSON.stringify(r);
        left = negate ? !same : same;
      } else if (["==", "!=", "===", "!==", "<", ">", "<=", ">="].includes(peek())) {
        const op = next(); const r = parseBitOr();
        if (op === "==" || op === "===") left = JSON.stringify(left) === JSON.stringify(r);
        else if (op === "!=" || op === "!==") left = JSON.stringify(left) !== JSON.stringify(r);
        else if (typeof left === "number" && typeof r === "number")
          left = op === "<" ? left < r : op === ">" ? left > r : op === "<=" ? left <= r : left >= r;
        else if (typeof left === "string" && typeof r === "string")
          left = op === "<" ? left < r : op === ">" ? left > r : op === "<=" ? left <= r : left >= r;
        else throw new EvalError("cmp");
      } else break;
    }
    return left;
  }
  function parseBitOr(): Value {
    let left = parseBitAnd();
    while (peek() === "|") {
      next(); const r = parseBitAnd();
      if (isSet(left) && isSet(r)) left = makeSet([...left.__set, ...r.__set]);
      else if (isDict(left) && isDict(r)) left = { ...left, ...r };
      else if (typeof left === "number" && typeof r === "number") left = left | r;
      else throw new EvalError("bitor");
    }
    return left;
  }
  function parseBitAnd(): Value {
    let left = parseAdd();
    while (peek() === "&") {
      next(); const r = parseAdd();
      if (isSet(left) && isSet(r))
        left = makeSet(left.__set.filter((x) => r.__set.some((y) => JSON.stringify(y) === JSON.stringify(x))));
      else if (typeof left === "number" && typeof r === "number") left = left & r;
      else throw new EvalError("bitand");
    }
    return left;
  }
  function parseAdd(): Value {
    let left = parseMul();
    while (peek() === "+" || peek() === "-") {
      const op = next(); const r = parseMul();
      if (op === "+" && typeof left === "string" && typeof r === "string") left = left + r;
      else if (op === "+" && Array.isArray(left) && Array.isArray(r)) left = [...left, ...r];
      else if (op === "+" && isTuple(left) && isTuple(r)) left = { __tuple: [...left.__tuple, ...r.__tuple] };
      else if (op === "-" && isSet(left) && isSet(r))
        left = makeSet(left.__set.filter((x) => !r.__set.some((y) => JSON.stringify(y) === JSON.stringify(x))));
      else if (typeof left === "number" && typeof r === "number") left = op === "+" ? left + r : left - r;
      else throw new EvalError("add");
    }
    return left;
  }
  function parseMul(): Value {
    let left = parsePow();
    while (["*", "/", "//", "%"].includes(peek())) {
      const op = next(); const r = parsePow();
      if (typeof left === "string" && op === "*" && typeof r === "number") left = left.repeat(r);
      else if (Array.isArray(left) && op === "*" && typeof r === "number")
        left = Array.from({ length: Math.max(0, r) }, () => left).flat();
      else if (typeof left === "number" && typeof r === "number") {
        if ((op === "/" || op === "//" || op === "%") && r === 0) throw new EvalError("div0");
        left = op === "*" ? left * r : op === "/" ? left / r : op === "//" ? Math.floor(left / r) : left % r;
      } else throw new EvalError("mul");
    }
    return left;
  }
  function parsePow(): Value {
    const base = parseUnary();
    if (peek() === "**") { next(); const e = parsePow(); if (typeof base === "number" && typeof e === "number") return base ** e; throw new EvalError("pow"); }
    return base;
  }
  function parseUnary(): Value {
    if (peek() === "-") { next(); const v = parseUnary(); if (typeof v === "number") return -v; throw new EvalError("neg"); }
    if (peek() === "not" || peek() === "!") { next(); return !truthy(parseUnary()); }
    return parsePostfix();
  }
  function parseCallArgs(): { args: Value[]; kwargs: Record<string, Value> } {
    if (next() !== "(") throw new EvalError("call");
    const args: Value[] = [];
    const kwargs: Record<string, Value> = {};
    if (peek() !== ")") {
      for (;;) {
        if (peek() === "**") { next(); const d = parseOr(); if (isDict(d)) Object.assign(kwargs, d); }
        else if (peek() === "*") { next(); const s = seqItems(parseOr()); if (!s) throw new EvalError("star"); args.push(...s); }
        else if (/^[A-Za-z_]\w*$/.test(peek() ?? "") && tokens[pos + 1] === "=") {
          const key = next(); next(); kwargs[key] = parseOr();
        } else args.push(parseOr());
        if (peek() === ",") { next(); if (peek() === ")") break; continue; }
        break;
      }
    }
    if (next() !== ")") throw new EvalError("call");
    return { args, kwargs };
  }
  function parsePostfix(): Value {
    let v = parseAtom();
    for (;;) {
      if (peek() === "[") {
        next();
        let start: Value | undefined; let end: Value | undefined; let slice = false;
        if (peek() !== ":" && peek() !== "]") start = parseOr();
        if (peek() === ":") { slice = true; next(); if (peek() !== "]" && peek() !== ":") end = parseOr(); if (peek() === ":") { next(); if (peek() !== "]") parseOr(); } }
        if (next() !== "]") throw new EvalError("index");
        if (slice) {
          const s = typeof start === "number" ? start : undefined;
          const e = typeof end === "number" ? end : undefined;
          if (typeof v === "string") v = v.slice(s, e);
          else if (Array.isArray(v)) v = v.slice(s, e);
          else if (isTuple(v)) v = { __tuple: v.__tuple.slice(s, e) };
          else throw new EvalError("slice");
        } else if (Array.isArray(v) || typeof v === "string" || isTuple(v)) {
          const items: Value[] | string = isTuple(v) ? v.__tuple : v;
          const idx = typeof start === "number" ? (start < 0 ? items.length + start : start) : -1;
          if (idx < 0 || idx >= items.length) throw new EvalError("range");
          v = (items as Value[])[idx];
        } else if (isDict(v)) {
          const key = typeof start === "string" || typeof start === "number" || typeof start === "boolean" ? dictKey(start) : null;
          if (key === null || !(key in v)) throw new EvalError("key");
          v = v[key];
        } else throw new EvalError("index2");
      } else if (peek() === ".") {
        next(); const attr = next();
        if (peek() === "(") {
          const { args, kwargs } = parseCallArgs();
          v = callMethod(v, attr, args, kwargs);
        } else if (attr === "__name__" && typeof v === "string") { /* type name marker */ }
        else if (attr === "length" && (Array.isArray(v) || typeof v === "string")) v = v.length;
        else if (isDict(v) && attr in v) v = v[attr];
        else throw new EvalError("attr");
      } else break;
    }
    return v;
  }
  function callMethod(obj: Value, name: string, args: Value[], kwargs: Record<string, Value>): Value {
    const items = seqItems(obj);
    if (isDict(obj)) {
      switch (name) {
        case "get": {
          const key = dictKey(args[0]);
          return key in obj ? obj[key] : (args[1] ?? null);
        }
        case "keys": return Object.keys(obj).map(undictKey);
        case "values": return Object.values(obj);
        case "items": return Object.entries(obj).map(([k, val]) => ({ __tuple: [undictKey(k), val] }) as Value);
        case "pop": {
          const key = dictKey(args[0]);
          if (!(key in obj)) { if (args.length > 1) return args[1]; throw new EvalError("popkey"); }
          const val = obj[key]; delete obj[key]; return val;
        }
        case "setdefault": {
          const key = dictKey(args[0]);
          if (!(key in obj)) obj[key] = args[1] ?? null;
          return obj[key];
        }
        case "update": {
          if (isDict(args[0])) Object.assign(obj, args[0]);
          Object.assign(obj, kwargs);
          return null;
        }
        case "copy": return { ...obj };
      }
    }
    if (Array.isArray(obj)) {
      switch (name) {
        case "append": case "push": obj.push(args[0]); return name === "push" ? obj.length : null;
        case "extend": { const s = seqItems(args[0]); if (!s) break; obj.push(...s); return null; }
        case "insert": obj.splice(typeof args[0] === "number" ? args[0] : 0, 0, args[1]); return null;
        case "remove": {
          const i = obj.findIndex((x) => JSON.stringify(x) === JSON.stringify(args[0]));
          if (i === -1) throw new EvalError("remove");
          obj.splice(i, 1); return null;
        }
        case "pop": {
          const i = typeof args[0] === "number" ? (args[0] < 0 ? obj.length + args[0] : args[0]) : obj.length - 1;
          if (i < 0 || i >= obj.length) throw new EvalError("pop");
          return obj.splice(i, 1)[0];
        }
        case "shift": return obj.shift() ?? null;
        case "unshift": obj.unshift(...args); return obj.length;
        case "sort": {
          const reverse = kwargs.reverse === true;
          obj.sort((a, b) => (typeof a === "number" && typeof b === "number" ? a - b : String(a).localeCompare(String(b))));
          if (reverse) obj.reverse();
          return null;
        }
        case "reverse": obj.reverse(); return null;
        case "clear": obj.length = 0; return null;
        case "copy": case "slice": return obj.slice(typeof args[0] === "number" ? args[0] : undefined, typeof args[1] === "number" ? args[1] : undefined);
        case "index": case "indexOf": return obj.findIndex((x) => JSON.stringify(x) === JSON.stringify(args[0]));
        case "count": return obj.filter((x) => JSON.stringify(x) === JSON.stringify(args[0])).length;
        case "includes": return obj.some((x) => JSON.stringify(x) === JSON.stringify(args[0]));
        case "join": return obj.map((x) => (typeof x === "string" ? x : formatValue(x))).join(typeof args[0] === "string" ? args[0] : ",");
      }
    }
    if (isSet(obj)) {
      switch (name) {
        case "add": if (!obj.__set.some((x) => JSON.stringify(x) === JSON.stringify(args[0]))) obj.__set.push(args[0]); return null;
        case "discard": obj.__set = obj.__set.filter((x) => JSON.stringify(x) !== JSON.stringify(args[0])); return null;
        case "remove": {
          if (!obj.__set.some((x) => JSON.stringify(x) === JSON.stringify(args[0]))) throw new EvalError("setremove");
          obj.__set = obj.__set.filter((x) => JSON.stringify(x) !== JSON.stringify(args[0])); return null;
        }
        case "pop": return obj.__set.shift() ?? null;
        case "clear": obj.__set = []; return null;
        case "update": { const s = seqItems(args[0]); if (!s) break; obj.__set = dedupe([...obj.__set, ...s]); return null; }
        case "union": { const s = seqItems(args[0]); if (!s) break; return makeSet([...obj.__set, ...s]); }
        case "intersection": { const s = seqItems(args[0]); if (!s) break; return makeSet(obj.__set.filter((x) => s.some((y) => JSON.stringify(y) === JSON.stringify(x)))); }
        case "difference": { const s = seqItems(args[0]); if (!s) break; return makeSet(obj.__set.filter((x) => !s.some((y) => JSON.stringify(y) === JSON.stringify(x)))); }
        case "copy": return makeSet([...obj.__set]);
      }
    }
    if (typeof obj === "string") {
      switch (name) {
        case "upper": case "toUpperCase": return obj.toUpperCase();
        case "lower": case "toLowerCase": return obj.toLowerCase();
        case "strip": case "trim": return obj.trim();
        case "lstrip": return obj.trimStart();
        case "rstrip": return obj.trimEnd();
        case "split": return typeof args[0] === "string" && args[0] !== "" ? obj.split(args[0]) : obj.split(/\s+/).filter(Boolean);
        case "join": { const s = seqItems(args[0]); if (!s) break; return s.map((x) => String(x)).join(obj); }
        case "replace": return obj.split(String(args[0])).join(String(args[1] ?? ""));
        case "startswith": case "startsWith": return obj.startsWith(String(args[0]));
        case "endswith": case "endsWith": return obj.endsWith(String(args[0]));
        case "find": case "indexOf": return obj.indexOf(String(args[0]));
        case "count": return obj.split(String(args[0])).length - 1;
        case "title": return obj.replace(/\b\w/g, (c) => c.toUpperCase());
        case "capitalize": return obj.charAt(0).toUpperCase() + obj.slice(1).toLowerCase();
        case "isdigit": return /^\d+$/.test(obj);
        case "isalpha": return /^[A-Za-z]+$/.test(obj);
        case "format": return obj.replace(/\{(\d*)\}/g, (_all, i: string) => String(args[i === "" ? 0 : Number(i)] ?? ""));
      }
    }
    if (items && name === "count") return items.filter((x) => JSON.stringify(x) === JSON.stringify(args[0])).length;
    if (items && name === "index") return items.findIndex((x) => JSON.stringify(x) === JSON.stringify(args[0]));
    throw new EvalError(`method ${name}`);
  }
  function parseComprehension(
    bodyStart: number,
    bodyEnd: number,
    closing: string,
    build: (vals: Value[], envs: Map<string, Value>[]) => Value,
    evaluateBody = true,
  ): Value {
    const bodyTokens = tokens.slice(bodyStart, bodyEnd);
    next(); // for
    const vars: string[] = [];
    for (;;) {
      const v = next();
      if (!/^[A-Za-z_]\w*$/.test(v ?? "")) throw new EvalError("compvar");
      vars.push(v);
      if (peek() === ",") { next(); continue; }
      break;
    }
    if (next() !== "in") throw new EvalError("compin");
    const iterable = parsePostfix();
    let condTokens: string[] | null = null;
    if (peek() === "if") {
      next();
      const start = pos;
      let depth = 0;
      while (pos < tokens.length) {
        const t = tokens[pos];
        if ("([{".includes(t)) depth++;
        if (")]}".includes(t)) { if (depth === 0) break; depth--; }
        pos++;
      }
      condTokens = tokens.slice(start, pos);
    }
    if (next() !== closing) throw new EvalError("compclose");
    const items = seqItems(iterable) ?? (typeof iterable === "string" ? iterable.split("") : isDict(iterable) ? Object.keys(iterable) : null);
    if (!items) throw new EvalError("compiter");
    const vals: Value[] = [];
    const envs: Map<string, Value>[] = [];
    for (const item of items) {
      const local = new Map(env);
      if (vars.length === 1) local.set(vars[0], item);
      else {
        const parts = seqItems(item);
        if (!parts || parts.length !== vars.length) throw new EvalError("compunpack");
        vars.forEach((v, i) => local.set(v, parts[i]));
      }
      if (condTokens && !truthy(evalTokens(condTokens, local))) continue;
      envs.push(local);
      if (evaluateBody) vals.push(evalTokens(bodyTokens, local));
    }
    return build(vals, envs);
  }
  /** Index of a top-level comprehension `for`, or -1. Body is not evaluated yet. */
  function findCompFor(start: number): number {
    let depth = 0;
    for (let i = start; i < tokens.length; i++) {
      const t = tokens[i];
      if ("([{".includes(t)) depth++;
      else if (")]}".includes(t)) { if (depth === 0) return -1; depth--; }
      else if (depth === 0 && t === "for") return i;
      else if (depth === 0 && t === ",") return -1;
    }
    return -1;
  }
  function parseAtom(): Value {
    const tok = next();
    if (tok === undefined) throw new EvalError("eof");
    if (/^\d/.test(tok)) return parseFloat(tok.replace(/_/g, ""));
    if (/^f?["']/.test(tok)) {
      const isF = tok.startsWith("f");
      const body = tok.slice(isF ? 2 : 1, -1);
      if (!isF) return body.replace(/\\n/g, "\n").replace(/\\t/g, "\t").replace(/\\(.)/g, "$1");
      return body.replace(/\{([^}]*)\}/g, (_all, inner: string) => {
        const [exprPart] = inner.split(":");
        const val = evalExpr(exprPart, env);
        return typeof val === "string" ? val : formatValue(val).replace(/^"|"$/g, "");
      });
    }
    if (tok === "(") {
      if (peek() === ")") { next(); return { __tuple: [] }; }
      const bodyStart = pos;
      if (findCompFor(bodyStart) !== -1) throw new EvalError("generator");
      const v = parseOr();
      if (peek() === ",") { const items = [v]; while (peek() === ",") { next(); if (peek() === ")") break; items.push(parseOr()); } if (next() !== ")") throw new EvalError("tuple"); return { __tuple: items }; }
      if (next() !== ")") throw new EvalError("paren");
      return v;
    }
    if (tok === "[") {
      if (peek() === "]") { next(); return []; }
      const bodyStart = pos;
      const compFor = findCompFor(bodyStart);
      if (compFor !== -1) { pos = compFor; return parseComprehension(bodyStart, pos, "]", (vals) => vals); }
      const first = parseOr();
      const items: Value[] = [first];
      while (peek() === ",") { next(); if (peek() === "]") break; items.push(parseOr()); }
      if (next() !== "]") throw new EvalError("list");
      return items;
    }
    if (tok === "{") {
      if (peek() === "}") { next(); return {}; }
      const bodyStart = pos;
      const compFor = findCompFor(bodyStart);
      if (compFor !== -1) {
        // Dict comprehension {k: v for ...} or set comprehension {x for ...}
        let colon = -1;
        let depth = 0;
        for (let i = bodyStart; i < compFor; i++) {
          if ("([{".includes(tokens[i])) depth++;
          else if (")]}".includes(tokens[i])) depth--;
          else if (depth === 0 && tokens[i] === ":") { colon = i; break; }
        }
        pos = compFor;
        if (colon === -1) return parseComprehension(bodyStart, pos, "}", (vals) => makeSet(vals));
        const keyTokens = tokens.slice(bodyStart, colon);
        const valTokens = tokens.slice(colon + 1, compFor);
        return parseComprehension(bodyStart, pos, "}", (_vals, envs) => {
          const obj: Record<string, Value> = {};
          for (const e of envs) obj[dictKey(evalTokens(keyTokens, e))] = evalTokens(valTokens, e);
          return obj;
        }, false);
      }
      // JavaScript object keys are bare names: {name: "Dana"}
      const bareKey = /^[A-Za-z_$][\w$]*$/.test(peek() ?? "") && tokens[pos + 1] === ":";
      const first: Value = bareKey ? next() : parseOr();
      if (peek() === ":") {
        next();
        const firstVal = parseOr();
        const obj: Record<string, Value> = { [dictKey(first)]: firstVal };
        while (peek() === ",") {
          next(); if (peek() === "}") break;
          const k: Value = /^[A-Za-z_$][\w$]*$/.test(peek() ?? "") && tokens[pos + 1] === ":" ? next() : parseOr();
          if (next() !== ":") throw new EvalError("dict");
          obj[dictKey(k)] = parseOr();
        }
        if (next() !== "}") throw new EvalError("dict");
        return obj;
      }
      const setItems: Value[] = [first];
      while (peek() === ",") { next(); if (peek() === "}") break; setItems.push(parseOr()); }
      if (next() !== "}") throw new EvalError("set");
      return makeSet(setItems);
    }
    if (tok === "True" || tok === "true") return true;
    if (tok === "False" || tok === "false") return false;
    if (tok === "None" || tok === "null" || tok === "undefined") return null;
    if (/^[A-Za-z_$]/.test(tok)) {
      if (peek() === "(") {
        const { args, kwargs } = parseCallArgs();
        return callBuiltin(tok, args, kwargs);
      }
      if (env.has(tok)) return env.get(tok)!;
      throw new EvalError(`unknown ${tok}`);
    }
    throw new EvalError(`atom ${tok}`);
  }
  function truthy(v: Value): boolean {
    if (v === null || v === false || v === 0 || v === "") return false;
    const items = seqItems(v);
    if (items) return items.length > 0;
    if (isDict(v)) return Object.keys(v).length > 0;
    return true;
  }
  function callBuiltin(name: string, args: Value[], kwargs: Record<string, Value>): Value {
    const seq = (v: Value): Value[] | null =>
      seqItems(v) ?? (typeof v === "string" ? v.split("") : isDict(v) ? Object.keys(v).map(undictKey) : null);
    switch (name) {
      case "len": { const a = args[0]; if (typeof a === "string") return a.length; const s = seqItems(a); if (s) return s.length; if (isDict(a)) return Object.keys(a).length; break; }
      case "int": { const a = args[0]; if (typeof a === "number") return Math.trunc(a); if (typeof a === "string" && /^-?\d+$/.test(a.trim())) return parseInt(a, 10); if (typeof a === "boolean") return a ? 1 : 0; break; }
      case "float": { const a = args[0]; if (typeof a === "number") return a; if (typeof a === "string" && !Number.isNaN(parseFloat(a))) return parseFloat(a); break; }
      case "str": { const a = args[0]; return a === undefined ? "" : typeof a === "string" ? a : formatValue(a).replace(/^"|"$/g, ""); }
      case "abs": if (typeof args[0] === "number") return Math.abs(args[0]); break;
      case "round": if (typeof args[0] === "number") { const d = typeof args[1] === "number" ? args[1] : 0; const f = 10 ** d; return Math.round(args[0] * f) / f; } break;
      case "sum": { const s = seq(args[0]); if (s) return s.reduce((acc: number, x) => acc + (typeof x === "number" ? x : 0), typeof args[1] === "number" ? args[1] : 0); break; }
      case "min": case "max": {
        const arr = (seq(args[0]) ?? args) as number[];
        if (arr.length && arr.every((x) => typeof x === "number")) return name === "min" ? Math.min(...arr) : Math.max(...arr);
        const strs = (seq(args[0]) ?? args) as string[];
        if (strs.length && strs.every((x) => typeof x === "string")) return [...strs].sort()[name === "min" ? 0 : strs.length - 1];
        break;
      }
      case "sorted": {
        const s = seq(args[0]); if (!s) break;
        const out = [...s].sort((a, b) => (typeof a === "number" && typeof b === "number" ? a - b : String(a).localeCompare(String(b))));
        return kwargs.reverse === true ? out.reverse() : out;
      }
      case "reversed": { const s = seq(args[0]); if (s) return [...s].reverse(); break; }
      case "list": { if (args.length === 0) return []; const s = seq(args[0]); if (s) return [...s]; break; }
      case "tuple": { if (args.length === 0) return { __tuple: [] }; const s = seq(args[0]); if (s) return { __tuple: [...s] }; break; }
      case "set": { if (args.length === 0) return makeSet([]); const s = seq(args[0]); if (s) return makeSet(s); break; }
      case "dict": {
        const obj: Record<string, Value> = {};
        const s = args.length ? seq(args[0]) : null;
        if (s) for (const pair of s) { const p = seqItems(pair); if (!p || p.length !== 2) throw new EvalError("dictpair"); obj[dictKey(p[0])] = p[1]; }
        else if (isDict(args[0])) Object.assign(obj, args[0]);
        Object.assign(obj, kwargs);
        return obj;
      }
      case "range": {
        const nums = args.filter((a): a is number => typeof a === "number");
        if (nums.length !== args.length || nums.length === 0 || nums.length > 3) break;
        const [start, stop, step] = nums.length === 1 ? [0, nums[0], 1] : [nums[0], nums[1], nums[2] ?? 1];
        if (step === 0) break;
        const out: number[] = [];
        for (let i = start; step > 0 ? i < stop : i > stop; i += step) { out.push(i); if (out.length > 10000) throw new EvalError("rangebig"); }
        return out;
      }
      case "enumerate": {
        const s = seq(args[0]); if (!s) break;
        const start = typeof kwargs.start === "number" ? kwargs.start : typeof args[1] === "number" ? args[1] : 0;
        return s.map((x, i) => ({ __tuple: [start + i, x] }) as Value);
      }
      case "zip": {
        const seqs = args.map(seq);
        if (seqs.some((s) => !s)) break;
        const len = Math.min(...seqs.map((s) => s!.length));
        return Array.from({ length: len }, (_v, i) => ({ __tuple: seqs.map((s) => s![i]) }) as Value);
      }
      case "type": { const a = args[0]; return a === null ? "NoneType" : Array.isArray(a) ? "list" : isSet(a) ? "set" : isTuple(a) ? "tuple" : isDict(a) ? "dict" : typeof a === "boolean" ? "bool" : typeof a === "number" ? (Number.isInteger(a) ? "int" : "float") : "str"; }
      case "bool": return truthy(args[0]);
      case "any": { const s = seq(args[0]); if (s) return s.some(truthy); break; }
      case "all": { const s = seq(args[0]); if (s) return s.every(truthy); break; }
    }
    throw new EvalError(`call ${name}`);
  }

  const result = parseOr();
  if (pos < tokens.length) throw new EvalError("trailing");
  return result;
}

/* ---------- code analysis ---------- */

function stripStringsAndComments(line: string, langKey: string): string {
  let out = line.replace(/f?"(?:[^"\\]|\\.)*"|f?'(?:[^'\\]|\\.)*'|`(?:[^`\\]|\\.)*`/g, '""');
  if (langKey === "python" || langKey === "shell") out = out.replace(/#.*$/, "");
  else if (langKey === "sql") out = out.replace(/--.*$/, "");
  else out = out.replace(/\/\/.*$/, "");
  return out;
}

interface Assignment { line: number; name: string; expr: string; indent: number; augmented?: string }

function findAssignments(lines: string[], langKey: string): Assignment[] {
  const result: Assignment[] = [];
  lines.forEach((raw, i) => {
    const line = stripStringsAndComments(raw, langKey);
    const indent = raw.length - raw.trimStart().length;
    let m: RegExpMatchArray | null;
    if (langKey === "python") {
      if ((m = line.match(/^(\s*)([A-Za-z_]\w*)\s*(\+|-|\*|\/|%)=(.+)$/)))
        result.push({ line: i + 1, name: m[2], expr: m[4].trim(), indent, augmented: m[3] });
      else if ((m = line.match(/^(\s*)([A-Za-z_]\w*)\s*=(?!=)(.+)$/)) && !/^\s*(if|elif|while)\b/.test(line))
        result.push({ line: i + 1, name: m[2], expr: raw.slice(raw.indexOf("=") + 1).replace(/\s+#.*$/, "").trim(), indent });
    } else if (langKey === "javascript") {
      if ((m = line.match(/^\s*(?:const|let|var)\s+([A-Za-z_$][\w$]*)\s*=(.+?);?\s*$/)))
        result.push({ line: i + 1, name: m[1], expr: raw.slice(raw.indexOf("=") + 1).replace(/;\s*$/, "").trim(), indent });
      else if ((m = line.match(/^\s*([A-Za-z_$][\w$]*)\s*(\+|-|\*|\/)=(.+?);?\s*$/)))
        result.push({ line: i + 1, name: m[1], expr: m[3].trim(), indent, augmented: m[2] });
    }
  });
  return result;
}

/** Split a statement at its top-level assignment operator, if any. */
function splitAssignment(stmt: string): { lhs: string; op: string; rhs: string } | null {
  let depth = 0;
  let quote = "";
  for (let i = 0; i < stmt.length; i++) {
    const ch = stmt[i];
    if (quote) { if (ch === quote && stmt[i - 1] !== "\\") quote = ""; continue; }
    if (ch === '"' || ch === "'" || ch === "`") { quote = ch; continue; }
    if ("([{".includes(ch)) depth++;
    else if (")]}".includes(ch)) depth--;
    else if (depth === 0 && ch === "=") {
      const prev = stmt[i - 1] ?? "";
      const nextCh = stmt[i + 1] ?? "";
      if (nextCh === "=" || prev === "=" || prev === "!" || prev === "<" || prev === ">") continue;
      if ("+-*/%|&".includes(prev))
        return { lhs: stmt.slice(0, i - 1).trim(), op: prev, rhs: stmt.slice(i + 1).trim() };
      if (prev === "/" && stmt[i - 2] === "/")
        return { lhs: stmt.slice(0, i - 2).trim(), op: "//", rhs: stmt.slice(i + 1).trim() };
      return { lhs: stmt.slice(0, i).trim(), op: "=", rhs: stmt.slice(i + 1).trim() };
    }
  }
  return null;
}

const MUTATING_METHODS = new Set([
  "append", "extend", "insert", "remove", "pop", "add", "discard", "update",
  "clear", "sort", "reverse", "push", "shift", "unshift", "splice", "setdefault",
]);

/**
 * Apply one top-level statement to the trace environment.
 * Returns the variables whose value is now known, or null when the
 * statement cannot be evaluated safely (then it is simply not shown).
 */
function applyStatement(raw: string, env: Map<string, Value>, langKey: string): { name: string; value: string }[] | null {
  if (langKey !== "python" && langKey !== "javascript") return null;
  let stmt = splitCodeComment(raw, langKey).code.trim().replace(/;$/, "");
  if (!stmt) return null;
  if (/^(if|elif|else|for|while|def|function|class|return|import|from|try|except|finally|with|raise|throw|break|continue|pass|yield|await|async)\b/.test(stmt))
    return null;
  try {
    let m: RegExpMatchArray | null;
    // del person["age"] / del name
    if ((m = stmt.match(/^del\s+([A-Za-z_]\w*)\s*\[(.+)\]$/))) {
      const container = env.get(m[1]);
      const key = evalExpr(m[2], env);
      if (isDict(container)) delete container[dictKey(key)];
      else if (Array.isArray(container) && typeof key === "number")
        container.splice(key < 0 ? container.length + key : key, 1);
      else return null;
      return [{ name: m[1], value: formatValue(container) }];
    }
    if ((m = stmt.match(/^del\s+([A-Za-z_]\w*)$/))) {
      env.delete(m[1]);
      return null;
    }
    // name++ / name--
    if ((m = stmt.match(/^([A-Za-z_$][\w$]*)(\+\+|--)$/))) {
      const cur = env.get(m[1]);
      if (typeof cur !== "number") return null;
      const value = cur + (m[2] === "++" ? 1 : -1);
      env.set(m[1], value);
      return [{ name: m[1], value: formatValue(value) }];
    }
    const assign = splitAssignment(stmt);
    if (!assign) {
      // A mutating method call standing alone: nums.append(4), seen.add(x)
      if ((m = stmt.match(/^([A-Za-z_$][\w$]*)\.(\w+)\s*\(/)) && MUTATING_METHODS.has(m[2]) && env.has(m[1])) {
        evalExpr(stmt, env);
        return [{ name: m[1], value: formatValue(env.get(m[1])!) }];
      }
      return null;
    }
    let { lhs, op, rhs } = assign;
    lhs = lhs.replace(/^(?:const|let|var)\s+/, "");
    // Annotated assignment: count: int = 0
    const annotated = lhs.match(/^([A-Za-z_]\w*)\s*:\s*[\w[\], ]+$/);
    if (annotated) lhs = annotated[1];
    let value = evalExpr(rhs, env);
    if (op !== "=") {
      const current = evalExpr(lhs, env);
      value = evalExpr(`__cur ${op} (__rhs)`, new Map([["__cur", current], ["__rhs", value]]));
    }
    // Plain name
    if (/^[A-Za-z_$][\w$]*$/.test(lhs)) {
      env.set(lhs, value);
      return [{ name: lhs, value: formatValue(value) }];
    }
    // Unpacking: x, y = point
    if (/^[A-Za-z_][\w\s,]*$/.test(lhs) && lhs.includes(",")) {
      const names = lhs.split(",").map((x) => x.trim()).filter(Boolean);
      const items = seqItems(value) ?? (typeof value === "string" ? value.split("") : null);
      if (!items || items.length !== names.length) return null;
      return names.map((name, i) => {
        env.set(name, items[i]);
        return { name, value: formatValue(items[i]) };
      });
    }
    // Subscript or attribute target: person["age"], fruits[0], obj.prop, grid[0][1]
    const target = lhs.match(/^([A-Za-z_$][\w$]*)((?:\s*\[[^\]]*\]|\s*\.\w+)+)$/);
    if (target && env.has(target[1])) {
      const steps = [...target[2].matchAll(/\[([^\]]*)\]|\.(\w+)/g)]
        .map((s) => (s[2] !== undefined ? s[2] : evalExpr(s[1], env)));
      let container: Value = env.get(target[1])!;
      for (let i = 0; i < steps.length - 1; i++) {
        const key = steps[i];
        if (isDict(container)) container = container[dictKey(key)];
        else if (Array.isArray(container) && typeof key === "number")
          container = container[key < 0 ? container.length + key : key];
        else return null;
        if (container === undefined) return null;
      }
      const last = steps[steps.length - 1];
      if (isDict(container)) {
        // Updating an existing key or adding a new one: same line, both shown.
        container[dictKey(last)] = value;
      } else if (Array.isArray(container) && typeof last === "number") {
        const idx = last < 0 ? container.length + last : last;
        if (idx < 0 || idx >= container.length) return null;
        container[idx] = value;
      } else return null;
      return [{ name: target[1], value: formatValue(env.get(target[1])!) }];
    }
    return null;
  } catch {
    return null;
  }
}

function traceAssignments(lines: string[], langKey: string): { rows: GuideTraceRow[]; env: Map<string, Value> } {
  const env = new Map<string, Value>();
  const rows: GuideTraceRow[] = [];
  lines.forEach((raw, i) => {
    const indent = raw.length - raw.trimStart().length;
    if (indent > 0) return;
    const applied = applyStatement(raw, env, langKey);
    if (applied) for (const r of applied) rows.push({ line: i + 1, name: r.name, value: r.value });
  });
  return { rows: rows.slice(0, 18), env };
}

function simulatePrints(lines: string[], langKey: string, env: Map<string, Value>): string[] {
  const out: string[] = [];
  const local = new Map(env);
  lines.forEach((raw) => {
    const indent = raw.length - raw.trimStart().length;
    if (indent > 0) return;
    if (applyStatement(raw, local, langKey)) return;
    const m = splitCodeComment(raw, langKey).code.trim().match(/^(?:print|console\.log)\((.*)\)\s*;?$/);
    if (m) {
      try {
        const parts = splitArgs(m[1])
          .filter((arg) => !/^(sep|end)\s*=/.test(arg))
          .map((arg) => {
            const v = evalExpr(arg, local);
            return typeof v === "string" ? v : formatValue(v);
          });
        out.push(parts.join(" "));
      } catch { /* ignore */ }
    }
  });
  return out;
}

function splitArgs(s: string): string[] {
  const parts: string[] = [];
  let depth = 0; let cur = ""; let quote = "";
  for (const ch of s) {
    if (quote) { cur += ch; if (ch === quote) quote = ""; continue; }
    if (ch === '"' || ch === "'") { quote = ch; cur += ch; continue; }
    if ("([{".includes(ch)) depth++;
    if (")]}".includes(ch)) depth--;
    if (ch === "," && depth === 0) { parts.push(cur.trim()); cur = ""; continue; }
    cur += ch;
  }
  if (cur.trim()) parts.push(cur.trim());
  return parts;
}

const KIND_LABEL: Record<string, [string, string]> = {
  variable: ["משתנה", "variable"],
  function: ["פונקציה", "function"],
  method: ["מתודה", "method"],
  class: ["מחלקה", "class"],
  module: ["מודול", "module"],
  keyword: ["מילת מפתח של השפה", "language keyword"],
  builtin: ["מובנה בשפה או בספרייה", "built into the language or library"],
  parameter: ["פרמטר של פונקציה", "function parameter"],
  type: ["טיפוס", "type"],
  tag: ["תגית HTML", "HTML tag"],
  attribute: ["מאפיין HTML", "HTML attribute"],
  selector: ["בורר CSS", "CSS selector"],
  property: ["מאפיין CSS", "CSS property"],
  command: ["פקודת טרמינל", "terminal command"],
  table: ["טבלה או עמודה", "table or column"],
  value: ["ערך", "value"],
};

/* ---------- name dictionary: specific, contextual, in line order ---------- */

/**
 * Every name gets a specific explanation, never a repeated generic
 * sentence. Library and built-in names come from NAME_DOCS (what it
 * does, what it receives, what it returns). Names we defined are
 * explained from this snippet itself: the value they hold, where they
 * are used later, what changes them. Keywords, tags, properties and
 * commands each have their own entry. Entries are sorted by the line
 * where the name first appears, so reading the dictionary follows the
 * code top to bottom; later appearances are listed on the same entry.
 */

const ORIGIN_OURS: [string, string] = ["שלנו", "ours"];
const ORIGIN_LIB: [string, string] = ["מהספרייה", "from the library"];
const ORIGIN_LANG: [string, string] = ["מהשפה", "from the language"];

/** Lines (1-based) where a name appears as a whole word, strings stripped. */
function usageLines(name: string, lines: string[], langKey: string): number[] {
  const escaped = name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const re = new RegExp(`(?<![\\w$])${escaped}(?![\\w$])`);
  const result: number[] = [];
  lines.forEach((raw, i) => {
    if (re.test(stripStringsAndComments(raw, langKey))) result.push(i + 1);
  });
  return result;
}

/** Short human description of an expression's shape and content. */
function describeExpr(expr: string, lang: L): string {
  const say = (he: string, en: string) => pick(lang, he, en);
  const e = expr.trim().replace(/;$/, "");
  const short = e.length > 60 ? `${e.slice(0, 57)}...` : e;
  if (/^\{\s*\}$/.test(e)) return say("מילון ריק שיתמלא בהמשך", "an empty dictionary to fill later");
  if (/^\{[^}]*:[^}]*\}/.test(e)) {
    const pairs = splitArgs(e.slice(1, e.lastIndexOf("}"))).filter((p) => p.includes(":"));
    const keys = pairs.map((p) => p.split(":")[0].trim()).slice(0, 4).join(", ");
    return say(`מילון עם ${pairs.length} זוגות מפתח וערך (${keys})`, `a dictionary with ${pairs.length} key and value pairs (${keys})`);
  }
  if (/^\{/.test(e) || /^set\(/.test(e)) return say(`סט מהערכים ${short}, כפילויות ייעלמו`, `a set from ${short}, duplicates will vanish`);
  if (/^\[/.test(e) && /\bfor\b/.test(e)) return say(`רשימה שנבנית בלולאה קצרה: ${short}`, `a list built in a short loop: ${short}`);
  if (/^\[/.test(e)) {
    const items = splitArgs(e.slice(1, e.lastIndexOf("]"))).filter(Boolean);
    return say(`רשימה של ${items.length} פריטים: ${short}`, `a list of ${items.length} items: ${short}`);
  }
  if (/^\(.*,.+\)$/.test(e)) return say(`טאפל קבוע: ${short}`, `a fixed tuple: ${short}`);
  if (/^f["']/.test(e) || /^`/.test(e)) return say(`מחרוזת עם ערכים שמוכנסים לתוכה: ${short}`, `a string with values inserted into it: ${short}`);
  if (/^"[^"]*"$/.test(e) || /^'[^']*'$/.test(e)) return say(`הטקסט ${short}`, `the text ${short}`);
  if (/^-?\d+$/.test(e)) return say(`המספר השלם ${e}`, `the whole number ${e}`);
  if (/^-?\d+\.\d+$/.test(e)) return say(`המספר העשרוני ${e}`, `the decimal number ${e}`);
  if (/^(True|False|true|false)$/.test(e)) return say(`ערך האמת ${e}`, `the truth value ${e}`);
  if (/^(None|null|undefined)$/.test(e)) return say(`ערך ריק ${e}, סימן ששום דבר לא שם עדיין`, `the empty value ${e}, marking that nothing is there yet`);
  if (/^input\(/.test(e)) return say("מה שהמשתמש מקליד, תמיד כטקסט", "what the user types, always as text");
  if (/^lambda\b/.test(e) || /=>/.test(e)) return say(`פונקציה קצרה: ${short}`, `a short function: ${short}`);
  let m: RegExpMatchArray | null;
  if ((m = e.match(/^(?:await\s+)?([A-Za-z_$][\w$.]*)\s*\((.*)\)$/s))) {
    const args = m[2].trim();
    return say(
      `התוצאה של ${m[1]}(${args.length > 40 ? `${args.slice(0, 37)}...` : args})`,
      `the result of ${m[1]}(${args.length > 40 ? `${args.slice(0, 37)}...` : args})`);
  }
  if (/[+\-*/%]/.test(e) && /^[\w\s.+\-*/%()]+$/.test(e))
    return say(`תוצאת החישוב ${short}`, `the result of the calculation ${short}`);
  return say(`הערך ${short}`, `the value ${short}`);
}

/** "used again on lines X and Y" suffix, or empty. */
function alsoUsedSuffix(name: string, firstLine: number, lines: string[], langKey: string, lang: L): string {
  const rest = usageLines(name, lines, langKey).filter((l) => l !== firstLine);
  if (rest.length === 0) return "";
  return pick(lang,
    ` מופיע שוב בשורות ${rest.join(", ")}.`,
    ` It appears again on lines ${rest.join(", ")}.`);
}

function docFor(langKey: string, name: string): [string, string] | undefined {
  const own = (docs: Record<string, [string, string]> | undefined, key: string) =>
    docs && Object.prototype.hasOwnProperty.call(docs, key) ? docs[key] : undefined;
  const last = name.split(".").pop() ?? name;
  return (
    own(NAME_DOCS[langKey], name) ??
    own(NAME_DOCS[langKey], last) ??
    own(NAME_DOCS.common, name) ??
    own(NAME_DOCS.common, last) ??
    // Any language's entry beats a generic sentence: method names such as
    // exit, read or sort mean nearly the same across languages.
    Object.values(NAME_DOCS).map((docs) => own(docs, name) ?? own(docs, last)).find(Boolean) ??
    own(BUILTINS[langKey], name) ??
    own(BUILTINS[langKey], last)
  );
}

function extractNames(code: string, lines: string[], langKey: string, lang: L): GuideName[] {
  const say = (he: string, en: string) => pick(lang, he, en);
  const found = new Map<string, GuideName>();
  const cleanLines = lines.map((raw) => stripStringsAndComments(raw, langKey));
  const add = (name: string, kind: string, origin: [string, string], line: number, meaning: [string, string] | string) => {
    if (!name || found.has(name)) return;
    // First appearance in the code wins, wherever extraction found it,
    // and the column keeps names on one line in reading order.
    const bare = name.replace(/^[$.#]/, "").split(".").pop() ?? name;
    const esc = bare.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    let firstLine = line;
    let col = 0;
    const haystack = langKey === "html" || langKey === "css" ? lines : cleanLines;
    for (let i = 0; i < haystack.length; i++) {
      const idx = haystack[i].search(new RegExp(`(?<![\\w$-])${esc}(?![\\w$-])`));
      if (idx >= 0) { firstLine = i + 1; col = idx; break; }
    }
    found.set(name, {
      name,
      kind: pick(lang, ...(KIND_LABEL[kind] ?? [kind, kind])),
      origin: pick(lang, ...origin),
      line: firstLine,
      col,
      meaning: typeof meaning === "string" ? meaning : pick(lang, ...meaning),
      alsoLines: usageLines(name, lines, langKey).filter((l) => l !== firstLine),
    });
  };

  /* ----- HTML: every tag and attribute explained specifically ----- */
  if (langKey === "html") {
    lines.forEach((raw, i) => {
      for (const tag of raw.matchAll(/<\/?([a-zA-Z][\w-]*)/g)) {
        const doc = docFor("html", tag[1].toLowerCase());
        if (doc) add(tag[1], "tag", ORIGIN_LANG, i + 1, doc);
      }
      for (const attr of raw.matchAll(/\s([a-zA-Z-]+)=("[^"]*"|'[^']*')/g)) {
        const doc = docFor("html", attr[1].toLowerCase());
        if (doc) add(attr[1], "attribute", ORIGIN_LANG, i + 1,
          `${pick(lang, ...doc)} ${say(`כאן הערך הוא ${attr[2]}.`, `Here the value is ${attr[2]}.`)}`);
      }
    });
    return [...found.values()].sort((a, b) => a.line - b.line || (a.col ?? 0) - (b.col ?? 0));
  }

  /* ----- CSS: selector, property with its actual value ----- */
  if (langKey === "css") {
    lines.forEach((raw, i) => {
      const clean = cleanLines[i];
      let m: RegExpMatchArray | null;
      if ((m = clean.match(/^\s*([.#][\w-]+|[a-zA-Z][\w-]*)\s*\{/))) {
        const sel = m[1];
        const what = sel.startsWith(".")
          ? say(`בורר מחלקה: הכללים חלים על כל אלמנט עם class="${sel.slice(1)}"`, `class selector: rules apply to every element with class="${sel.slice(1)}"`)
          : sel.startsWith("#")
            ? say(`בורר מזהה: הכללים חלים על האלמנט היחיד עם id="${sel.slice(1)}"`, `id selector: rules apply to the single element with id="${sel.slice(1)}"`)
            : say(`בורר תגית: הכללים חלים על כל אלמנטי ${sel} בדף`, `tag selector: rules apply to every ${sel} element on the page`);
        add(sel, "selector", ORIGIN_OURS, i + 1, what);
      }
      if ((m = raw.match(/^\s*([a-z-]+)\s*:\s*([^;]+);?/))) {
        const doc = docFor("css", m[1]);
        if (doc) add(m[1], "property", ORIGIN_LANG, i + 1,
          `${pick(lang, ...doc)} ${say(`כאן בחרנו ${m[2].trim()}.`, `Here we chose ${m[2].trim()}.`)}`);
      }
      for (const fn of raw.matchAll(/\b(var|calc|rgb|rgba|hsl|translateY|translateX|rotate|scale|url|linear-gradient|min|max|clamp)\s*\(/g)) {
        const doc = docFor("css", fn[1]);
        if (doc) add(fn[1], "function", ORIGIN_LANG, i + 1, doc);
      }
    });
    return [...found.values()].sort((a, b) => a.line - b.line || (a.col ?? 0) - (b.col ?? 0));
  }

  /* ----- SQL: keyword by keyword, tables with their columns ----- */
  if (langKey === "sql") {
    lines.forEach((raw, i) => {
      const clean = cleanLines[i];
      for (const kw of KEYWORDS.sql) {
        if (new RegExp(`\\b${kw}\\b`, "i").test(clean)) {
          const doc = docFor("sql", kw);
          if (doc) add(kw, "keyword", ORIGIN_LANG, i + 1, doc);
        }
      }
      let m: RegExpMatchArray | null;
      if ((m = clean.match(/\b(?:FROM|JOIN|INTO|UPDATE|TABLE)\s+([A-Za-z_]\w*)/i))) {
        const table = m[1];
        const cols = [...code.matchAll(new RegExp(`\\b${table}\\.(\\w+)`, "g"))].map((x) => x[1]);
        add(table, "table", ORIGIN_OURS, i + 1, cols.length
          ? say(`טבלה במסד הנתונים. מהקוד רואים שיש לה עמודות ${[...new Set(cols)].join(", ")}.`, `A database table. From the code it has columns ${[...new Set(cols)].join(", ")}.`)
          : say("טבלה במסד הנתונים, שורות של נתונים עם עמודות קבועות.", "A database table, rows of data with fixed columns."));
      }
      for (const fn of clean.matchAll(/\b(COUNT|SUM|AVG|MIN|MAX|COALESCE|ROUND|UPPER|LOWER|LENGTH)\s*\(/gi)) {
        const doc = docFor("sql", fn[1].toUpperCase());
        if (doc) add(fn[1].toUpperCase(), "function", ORIGIN_LANG, i + 1, doc);
      }
    });
    return [...found.values()].sort((a, b) => a.line - b.line || (a.col ?? 0) - (b.col ?? 0));
  }

  /* ----- shell: command by command, with its arguments here ----- */
  if (langKey === "shell") {
    lines.forEach((raw, i) => {
      const clean = cleanLines[i].trim().replace(/^\$\s*/, "");
      if (!clean || clean.startsWith("#")) return;
      for (const segment of clean.split(/\s*(?:\||&&|;)\s*/)) {
        const words = segment.split(/\s+/).filter(Boolean);
        const first = words[0];
        if (!first || !/^[a-z][\w.-]*$/.test(first)) continue;
        const two = words.length > 1 ? `${first} ${words[1]}` : "";
        const doc = (two && docFor("shell", two)) || docFor("shell", first);
        const shownName = two && docFor("shell", two) ? two : first;
        if (doc) add(shownName, "command", ORIGIN_LIB, i + 1,
          `${pick(lang, ...doc)}${words.length > 1 ? say(` כאן: ${segment}.`, ` Here: ${segment}.`) : ""}`);
      }
      for (const v of clean.matchAll(/\$([A-Za-z_]\w*)/g)) {
        const doc = docFor("shell", "$" + v[1]) || docFor("shell", v[1]);
        add("$" + v[1], "variable", doc ? ORIGIN_LIB : ORIGIN_OURS, i + 1, doc ??
          say(`משתנה בשם ${v[1]}: הסימן $ אומר ל־shell להחליף אותו בערך שלו לפני שהפקודה רצה.`, `Variable ${v[1]}: the $ tells the shell to replace it with its value before the command runs.`));
      }
      let m: RegExpMatchArray | null;
      if ((m = clean.match(/^\s*(?:export\s+)?([A-Za-z_]\w*)=(\S*)/)))
        add(m[1], "variable", ORIGIN_OURS, i + 1,
          say(`משתנה שהגדרנו עם הערך ${m[2] || "(ריק)"}. בלי רווחים סביב השווה, אחרת ה־shell חושב שזו פקודה.`, `A variable we set to ${m[2] || "(empty)"}. No spaces around the equals, or the shell thinks it is a command.`));
    });
    return [...found.values()].sort((a, b) => a.line - b.line || (a.col ?? 0) - (b.col ?? 0));
  }

  /* ----- YAML keys ----- */
  if (langKey === "yaml") {
    lines.forEach((raw, i) => {
      const m = raw.match(/^(\s*)([\w-]+):\s*(.*)$/);
      if (!m) return;
      const doc = docFor("yaml", m[2]);
      add(m[2], "property", ORIGIN_LANG, i + 1, doc
        ? `${pick(lang, ...doc)}${m[3] ? say(` כאן הערך: ${m[3]}.`, ` Here the value is ${m[3]}.`) : ""}`
        : say(`מפתח הגדרות בשם ${m[2]}${m[3] ? ` עם הערך ${m[3]}` : ", וההזחה מתחתיו שייכת לו"}.`, `A settings key named ${m[2]}${m[3] ? ` with value ${m[3]}` : ", and the indented lines below belong to it"}.`));
    });
    return [...found.values()].sort((a, b) => a.line - b.line || (a.col ?? 0) - (b.col ?? 0));
  }

  /* ----- definitions we wrote, explained from their body and calls ----- */
  const definedFunctions = new Map<string, { line: number; params: string[] }>();
  const definedClasses = new Map<string, { line: number; base?: string }>();
  lines.forEach((raw, i) => {
    const clean = cleanLines[i];
    let m: RegExpMatchArray | null;
    if ((m = clean.match(/\bdef\s+([A-Za-z_]\w*)\s*\(([^)]*)\)/)) ||
        (m = clean.match(/\bfunction\s+([A-Za-z_$][\w$]*)\s*\(([^)]*)\)/))) {
      const params = m[2].split(",").map((p) => p.trim().split(/[:=]/)[0].trim())
        .filter((p) => /^[A-Za-z_$][\w$]*$/.test(p) && p !== "self" && p !== "this");
      definedFunctions.set(m[1], { line: i + 1, params });
      // What does the body do: return value, print, or change something?
      const indent = raw.length - raw.trimStart().length;
      const body: string[] = [];
      for (let j = i + 1; j < lines.length; j++) {
        const l = lines[j];
        if (!l.trim()) continue;
        const ind = l.length - l.trimStart().length;
        if (langKey === "python" ? ind <= indent : /^\}/.test(l.trim())) break;
        body.push(l.trim());
        if (body.length >= 12) break;
      }
      const ret = body.find((l) => /^return\b/.test(l));
      const prints = body.some((l) => /^(print|console\.log|System\.out|printf|Console\.Write)/.test(l));
      const calls = usageLines(m[1], lines, langKey).filter((l) => l !== i + 1);
      const special = m[1] === "__init__"
        ? say("הבנאי של המחלקה: רץ אוטומטית כשנוצר אובייקט חדש, ושומר את הנתונים ההתחלתיים על self.", "The class constructor: runs automatically when a new object is created, storing the starting data on self.")
        : m[1] === "main"
          ? say("נקודת הכניסה של התוכנית: מכאן הביצוע מתחיל.", "The program entry point: execution starts here.")
          : null;
      add(m[1], "function", ORIGIN_OURS, i + 1, special ??
        say(
          `פונקציה שהגדרנו. מקבלת ${params.length ? params.join(", ") : "שום קלט"}${ret ? ` ומחזירה ${ret.replace(/^return\s*/, "").replace(/;$/, "")}` : prints ? " ומדפיסה למסך" : ""}. ${calls.length ? `נקראת בשורות ${calls.slice(0, 4).join(", ")}.` : "עדיין לא נקראת בקטע הזה."}`,
          `A function we defined. It receives ${params.length ? params.join(", ") : "no input"}${ret ? ` and returns ${ret.replace(/^return\s*/, "").replace(/;$/, "")}` : prints ? " and prints to the screen" : ""}. ${calls.length ? `Called on lines ${calls.slice(0, 4).join(", ")}.` : "Not called yet in this snippet."}`));
      for (const p of params) {
        const usedInBody = body.filter((l) => new RegExp(`\\b${p}\\b`).test(l));
        add(p, "parameter", ORIGIN_OURS, i + 1,
          say(
            `קלט של ${m[1]}: הערך נקבע בקריאה, לא בהגדרה.${usedInBody.length ? ` בתוך הפונקציה משתמשים בו למשל ב: ${usedInBody[0].replace(/;$/, "")}.` : ""}`,
            `Input of ${m[1]}: the value is set at call time, not in the definition.${usedInBody.length ? ` Inside the function it is used e.g. in: ${usedInBody[0].replace(/;$/, "")}.` : ""}`));
      }
    }
    if ((m = clean.match(/\bclass\s+([A-Za-z_]\w*)(?:\s*(?:\(|:|extends|implements)\s*([A-Za-z_][\w.]*))?/))) {
      definedClasses.set(m[1], { line: i + 1, base: m[2] });
      const methods = [
        ...[...code.matchAll(/\bdef\s+(\w+)\s*\(/g)].map((x) => x[1]),
        ...[...code.matchAll(/^\s*(?:public|private|protected|static|virtual|override|async|\s)*(?:[A-Z]\w*(?:<[^>]+>)?|int|double|float|long|char|bool|boolean|string|void)\s+(\w+)\s*\([^)]*\)\s*\{?\s*$/gm)].map((x) => x[1]),
      ].filter((x) => x !== "__init__" && x !== m![1]);
      const created = usageLines(m[1], lines, langKey).filter((l) => l !== i + 1);
      add(m[1], "class", ORIGIN_OURS, i + 1,
        say(
          `מחלקה שהגדרנו${m[2] ? `, יורשת מ־${m[2]} ולוקחת ממנה התנהגות מוכנה` : ""}: תבנית לאובייקטים.${methods.length ? ` המתודות שלה: ${[...new Set(methods)].slice(0, 6).join(", ")}.` : ""}${created.length ? ` אובייקטים ממנה נוצרים בשורות ${created.slice(0, 4).join(", ")}.` : ""}`,
          `A class we defined${m[2] ? `, inheriting ready-made behavior from ${m[2]}` : ""}: a template for objects.${methods.length ? ` Its methods: ${[...new Set(methods)].slice(0, 6).join(", ")}.` : ""}${created.length ? ` Objects are created from it on lines ${created.slice(0, 4).join(", ")}.` : ""}`));
    }
  });

  /* ----- imports: what this module is for, and what we take from it ----- */
  lines.forEach((raw, i) => {
    const clean = cleanLines[i];
    let m: RegExpMatchArray | null;
    const imported: { module: string; taken?: string[]; alias?: string }[] = [];
    if ((m = clean.match(/^\s*from\s+([\w.]+)\s+import\s+(.+)$/)))
      imported.push({ module: m[1], taken: m[2].split(",").map((x) => x.trim().split(/\s+as\s+/)[0].replace(/[()]/g, "")).filter(Boolean) });
    else if ((m = clean.match(/^\s*import\s+([\w.]+)(?:\s+as\s+(\w+))?/)))
      imported.push({ module: m[1], alias: m[2] });
    else if ((m = clean.match(/\busing\s+([\w.]+)\s*;/)))
      imported.push({ module: m[1] });
    else if ((m = clean.match(/#include\s*<([\w./]+)>/)))
      imported.push({ module: m[1] });
    else if ((m = clean.match(/^\s*import\s+(?:static\s+)?([\w.]+?)(?:\.\*)?\s*;/)))
      imported.push({ module: m[1] });
    for (const imp of imported) {
      const doc = docFor(langKey, imp.module) ?? docFor(langKey, imp.module.split(".")[0]);
      const usedNames = imp.taken?.length
        ? imp.taken
        : [...new Set([...lines.slice(i + 1).join("\n").matchAll(new RegExp(`\\b${(imp.alias ?? imp.module.split(".")[0]).replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\.(\\w+)`, "g"))].map((x) => x[1]))].slice(0, 5);
      add(imp.module, "module", ORIGIN_LIB, i + 1, doc
        ? `${pick(lang, ...doc)}${usedNames.length ? say(` כאן לוקחים ממנו: ${usedNames.join(", ")}.`, ` Here we take from it: ${usedNames.join(", ")}.`) : ""}`
        : say(
            `מודול שמייבאים בשורה הזאת${usedNames.length ? `, ומשתמשים ממנו ב: ${usedNames.join(", ")}` : ""}. בלי הייבוא השמות האלה לא היו קיימים בקובץ.`,
            `A module imported on this line${usedNames.length ? `, used here for: ${usedNames.join(", ")}` : ""}. Without the import those names would not exist in this file.`));
      for (const taken of imp.taken ?? []) {
        const takenDoc = docFor(langKey, taken);
        if (takenDoc && !found.has(taken))
          add(taken, /^[A-Z]/.test(taken) ? "class" : "function", ORIGIN_LIB, i + 1, takenDoc);
      }
    }
  });

  /* ----- with/except targets: the opened resource, by name ----- */
  lines.forEach((raw, i) => {
    const clean = cleanLines[i];
    let m: RegExpMatchArray | null;
    if ((m = raw.match(/^\s*with\s+(.+?)\s+as\s+(\w+)\s*:/)) && !found.has(m[2])) {
      const later = usageLines(m[2], lines, langKey).filter((l) => l > i + 1);
      add(m[2], "variable", ORIGIN_OURS, i + 1, say(
        `משתנה שמקבל את מה ש-${m[1].trim()} פותח, למשל קובץ או תיקייה, וחי רק בתוך הבלוק המוזח. ביציאה מהבלוק הוא נסגר או נמחק לבד.${later.length ? ` משתמשים בו בשורות ${later.slice(0, 5).join(", ")}.` : ""}`,
        `A variable receiving what ${m[1].trim()} opens, for example a file or folder, living only inside the indented block. On leaving the block it is closed or deleted automatically.${later.length ? ` Used on lines ${later.slice(0, 5).join(", ")}.` : ""}`));
    } else if ((m = clean.match(/^\s*except\s+([\w.]+)\s+as\s+(\w+)\s*:/)) && !found.has(m[2])) {
      add(m[2], "variable", ORIGIN_OURS, i + 1, say(
        `משתנה שמקבל את אובייקט השגיאה ${m[1]} שנתפסה, כדי לקרוא את ההודעה שלה בתוך הבלוק.`,
        `A variable receiving the caught ${m[1]} error object, so its message can be read inside the block.`));
    }
  });

  /* ----- loop variables: what they receive each round ----- */
  lines.forEach((raw, i) => {
    const clean = cleanLines[i];
    let m: RegExpMatchArray | null;
    const addLoopVar = (v: string, over: string) => {
      if (found.has(v)) return;
      const overShort = over.length > 40 ? `${over.slice(0, 37)}...` : over;
      add(v, "variable", ORIGIN_OURS, i + 1,
        say(
          `משתנה לולאה: בכל סיבוב הוא מקבל את הפריט הבא מתוך ${overShort}, ובסוף הלולאה נשאר איתו הערך האחרון.`,
          `Loop variable: each round it receives the next item from ${overShort}, and after the loop it keeps the last value.`));
    };
    if ((m = clean.match(/^\s*for\s+([A-Za-z_][\w, ]*?)\s+in\s+(.+?):?\s*$/)))
      m[1].split(",").map((x) => x.trim()).filter(Boolean).forEach((v) => addLoopVar(v, m![2].replace(/:$/, "")));
    else if ((m = clean.match(/\bfor\s*\(\s*(?:const|let|var|auto|int)?\s*&?\s*([A-Za-z_$][\w$]*)\s*(?::|of|in)\s*([^)]+)\)/)))
      addLoopVar(m[1], m[2]);
    else if ((m = clean.match(/\bforeach\s*\(\s*(?:var|[\w<>]+)\s+(\w+)\s+in\s+([^)]+)\)/)))
      addLoopVar(m[1], m[2]);
  });

  /* ----- variables we assigned: value, later uses, changes ----- */
  const assignments = findAssignments(lines, langKey);
  const traceEnv = new Map<string, Value>();
  const traceValues = new Map<string, string>();
  lines.forEach((raw, i) => {
    if (raw.length - raw.trimStart().length > 0) return;
    const applied = applyStatement(raw, traceEnv, langKey);
    if (applied) for (const r of applied) if (!traceValues.has(r.name)) traceValues.set(r.name, r.value);
  });
  for (const a of assignments) {
    if (found.has(a.name)) continue;
    const later = usageLines(a.name, lines, langKey).filter((l) => l > a.line);
    const changes = assignments.filter((x) => x.name === a.name && x.line > a.line).map((x) => x.line);
    const traced = traceValues.get(a.name);
    add(a.name, "variable", ORIGIN_OURS, a.line,
      say(
        `משתנה שהערך שלו הוא ${describeExpr(a.expr, lang)}.${traced ? ` ערך התחלתי: ${traced}.` : ""}${changes.length ? ` משתנה שוב בשורות ${changes.slice(0, 4).join(", ")}.` : ""}${later.length ? ` משתמשים בו בשורות ${later.slice(0, 5).join(", ")}.` : " בקטע הזה עוד לא משתמשים בו אחר כך."}`,
        `A variable holding ${describeExpr(a.expr, lang)}.${traced ? ` Starting value: ${traced}.` : ""}${changes.length ? ` Changed again on lines ${changes.slice(0, 4).join(", ")}.` : ""}${later.length ? ` Used on lines ${later.slice(0, 5).join(", ")}.` : " Not used again in this snippet yet."}`));
  }

  /* ----- typed declarations and methods in Java / C / C++ / C# ----- */
  if (["java", "cpp", "c", "csharp"].includes(langKey)) {
    lines.forEach((raw, i) => {
      const clean = cleanLines[i];
      let m: RegExpMatchArray | null;
      if ((m = clean.match(/^\s*(?:public|private|protected|static|final|const|virtual|override|async|\s)*([A-Z]\w*(?:<[^>]+>)?|int|double|float|long|short|char|bool|boolean|var|auto|string|void)\s+([A-Za-z_]\w*)\s*(\(|=|;|,)/))) {
        const typeName = m[1].replace(/<.*>/, "");
        const isMethod = m[3] === "(";
        if (isMethod && !found.has(m[2])) {
          const paramsText = clean.match(/\(([^)]*)\)/)?.[1]?.trim() ?? "";
          const bodyText = lines.slice(i + 1, i + 14).join("\n");
          const retMatch = bodyText.match(/return\s+([^;]+);/);
          const special = m[2] === "main" || m[2] === "Main"
            ? langKey === "c" || langKey === "cpp"
              ? say("נקודת הכניסה של התוכנית: מכאן הביצוע מתחיל. המספר שמחזירים בסוף הוא קוד היציאה, 0 להצלחה.", "The program entry point: execution starts here. The number returned at the end is the exit code, 0 for success.")
              : say("נקודת הכניסה של התוכנית: מכאן הביצוע מתחיל, והארגומנטים מהטרמינל מגיעים לתוך המערך שבסוגריים.", "The program entry point: execution starts here, and terminal arguments arrive in the array in parentheses.")
            : null;
          add(m[2], "method", ORIGIN_OURS, i + 1, special ??
            say(
              `מתודה ${m[2]} שהגדרנו. מקבלת ${paramsText || "שום קלט"} ומחזירה ${typeName === "void" ? "שום ערך, רק עושה פעולה" : `ערך מטיפוס ${typeName}${retMatch ? `, כאן ${retMatch[1].trim()}` : ""}`}.`,
              `Method ${m[2]}, defined by us. It receives ${paramsText || "no input"} and returns ${typeName === "void" ? "no value, it only acts" : `a value of type ${typeName}${retMatch ? `, here ${retMatch[1].trim()}` : ""}`}.`));
        } else if (!isMethod && !found.has(m[2])) {
          const rhs = clean.slice(clean.indexOf("=") + 1).replace(/;$/, "").trim();
          const later = usageLines(m[2], lines, langKey).filter((l) => l > i + 1);
          add(m[2], "variable", ORIGIN_OURS, i + 1,
            say(
              `משתנה מטיפוס ${typeName}${clean.includes("=") ? ` שמתחיל עם ${describeExpr(rhs, lang)}` : ", עדיין בלי ערך התחלתי"}.${later.length ? ` משתמשים בו בשורות ${later.slice(0, 5).join(", ")}.` : ""}`,
              `A variable of type ${typeName}${clean.includes("=") ? ` starting with ${describeExpr(rhs, lang)}` : ", with no starting value yet"}.${later.length ? ` Used on lines ${later.slice(0, 5).join(", ")}.` : ""}`));
        }
        if (/^[A-Z]/.test(typeName) && !definedClasses.has(typeName)) {
          const doc = docFor(langKey, typeName);
          if (doc) add(typeName, "type", ORIGIN_LIB, i + 1, doc);
        }
      }
    });
  }

  /* ----- built-ins, library calls and methods, with this call's context ----- */
  lines.forEach((raw, i) => {
    const clean = cleanLines[i];
    // Dotted calls first: receiver.method(args), Module.function(args)
    for (const call of clean.matchAll(/([A-Za-z_$][\w$]*(?:\.[A-Za-z_$][\w$]*)*)\s*\(/g)) {
      const full = call[1];
      const parts = full.split(".");
      const name = parts[parts.length - 1];
      if ((KEYWORDS[langKey] ?? []).includes(name)) continue;
      if (found.has(name) || definedFunctions.has(name)) continue;
      const doc = docFor(langKey, full) ?? docFor(langKey, name);
      const receiver = parts.length > 1 ? parts.slice(0, -1).join(".") : null;
      const rawCall = raw.indexOf(full);
      const argsMatch = (rawCall >= 0 ? raw.slice(rawCall + full.length) : clean.slice((call.index ?? 0) + full.length)).match(/^\s*\(([^)]*)\)/);
      const args = argsMatch?.[1]?.trim();
      if (doc) {
        add(name, receiver ? "method" : /^[A-Z]/.test(name) ? "class" : "builtin", ORIGIN_LIB, i + 1,
          `${pick(lang, ...doc)}${receiver ? say(` כאן נקרא על ${receiver}${args ? ` עם ${args.length > 40 ? `${args.slice(0, 37)}...` : args}` : ""}.`, ` Here it is called on ${receiver}${args ? ` with ${args.length > 40 ? `${args.slice(0, 37)}...` : args}` : ""}.`) : args ? say(` כאן עם ${args.length > 40 ? `${args.slice(0, 37)}...` : args}.`, ` Here with ${args.length > 40 ? `${args.slice(0, 37)}...` : args}.`) : ""}`);
      } else if (/^[A-Z]/.test(name) && !receiver) {
        add(name, "class", ORIGIN_LIB, i + 1,
          say(
            `יוצר אובייקט חדש מהמחלקה ${name}${args ? ` עם הערכים ${args}` : ""}. המחלקה עצמה הוגדרה במקום אחר, כאן רק משתמשים בה.`,
            `Creates a new object of class ${name}${args ? ` with the values ${args}` : ""}. The class itself is defined elsewhere, here we only use it.`));
      } else if (receiver) {
        add(name, "method", ORIGIN_LIB, i + 1,
          say(
            `מתודה בשם ${name} שנקראת על ${receiver}${args ? ` עם ${args}` : ""}. היא שייכת לטיפוס של ${receiver}, לא הגדרנו אותה בקטע הזה.`,
            `A method named ${name} called on ${receiver}${args ? ` with ${args}` : ""}. It belongs to the type of ${receiver}, we did not define it in this snippet.`));
      } else {
        add(name, "function", ORIGIN_LIB, i + 1,
          say(
            `פונקציה בשם ${name}${args ? ` שמקבלת ${args}` : ""}, הוגדרה מחוץ לקטע הזה, בספרייה או בקוד אחר של התוכנית.`,
            `A function named ${name}${args ? ` receiving ${args}` : ""}, defined outside this snippet, in a library or other program code.`));
      }
    }
    // Built-in names used without a call: types, constants, objects
    for (const [name, meaning] of Object.entries(BUILTINS[langKey] ?? {})) {
      if (found.has(name)) continue;
      if (new RegExp(`(?<![\\w$.])${name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}(?![\\w$])`).test(clean)) {
        const doc = docFor(langKey, name) ?? meaning;
        add(name, /^[A-Z]/.test(name) && langKey !== "python" ? "type" : "builtin", ORIGIN_LIB, i + 1, doc);
      }
    }
    // Keywords: each with its own specific explanation
    for (const kw of KEYWORDS[langKey] ?? []) {
      if (found.has(kw)) continue;
      if (new RegExp(`(?<![\\w$.])${kw.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}(?![\\w$])`).test(clean)) {
        const doc = docFor(langKey, kw);
        if (doc) add(kw, "keyword", ORIGIN_LANG, i + 1, doc);
      }
    }
  });

  // Line order, top to bottom, exactly like reading the code. When a long
  // example has more names than fit comfortably on a phone, the names that
  // carry the story (variables, methods, modules) win over keywords.
  // Every name stays, in code order: line first, then column on the line.
  // The layer is collapsed by default, so completeness costs no screen.
  return [...found.values()].sort((a, b) => a.line - b.line || (a.col ?? 0) - (b.col ?? 0));
}


/* ---------- explicit parts: key/value, index/value, element, parameter/argument ---------- */

function extractParts(lines: string[], langKey: string, lang: L): GuidePart[] {
  if (langKey !== "python" && langKey !== "javascript") return [];
  const say = (he: string, en: string) => pick(lang, he, en);
  const parts: GuidePart[] = [];
  const env = new Map<string, Value>();
  const defs = new Map<string, string[]>();

  lines.forEach((raw, i) => {
    const lineNo = i + 1;
    const clean = splitCodeComment(raw, langKey).code.trim().replace(/;$/, "");
    const indent = raw.length - raw.trimStart().length;
    let m: RegExpMatchArray | null;

    if ((m = clean.match(/^(?:async\s+)?def\s+(\w+)\s*\(([^)]*)\)/)) ||
        (m = clean.match(/^function\s+(\w+)\s*\(([^)]*)\)/))) {
      defs.set(m[1], m[2].split(",").map((x) => x.trim().split(/[:=]/)[0].trim()).filter(Boolean));
    }

    if (indent === 0) {
      const assign = splitAssignment(clean.replace(/^(?:const|let|var)\s+/, ""));
      // Dictionary literal: show every key and its value explicitly.
      if (assign && /^[A-Za-z_$][\w$]*$/.test(assign.lhs) && assign.op === "=") {
        try {
          const value = evalExpr(assign.rhs, env);
          if (isDict(value) && Object.keys(value).length > 0) {
            parts.push({
              title: say(`המילון ${assign.lhs}: מה המפתח ומה הערך`, `Dictionary ${assign.lhs}: the key and the value`),
              line: lineNo,
              rows: Object.entries(value).slice(0, 10).map(([k, v]) => [
                say(`מפתח ${formatValue(undictKey(k))}`, `key ${formatValue(undictKey(k))}`),
                say(`הערך: ${formatValue(v)}`, `value: ${formatValue(v)}`),
              ]),
              note: say(
                `קוראים לפי המפתח, למשל ${assign.lhs}[${formatValue(undictKey(Object.keys(value)[0]))}] נותן ${formatValue(Object.values(value)[0])}. המפתח הוא השם, הערך הוא מה ששמור תחתיו.`,
                `You read by key, e.g. ${assign.lhs}[${formatValue(undictKey(Object.keys(value)[0]))}] gives ${formatValue(Object.values(value)[0])}. The key is the name, the value is what is stored under it.`),
            });
          } else if (Array.isArray(value) && value.length > 0 && /^\[/.test(assign.rhs)) {
            parts.push({
              title: say(`הרשימה ${assign.lhs}: מה האינדקס ומה הערך`, `List ${assign.lhs}: the index and the value`),
              line: lineNo,
              rows: value.slice(0, 10).map((v, idx) => [
                say(`אינדקס ${idx}`, `index ${idx}`),
                say(`הערך: ${formatValue(v)}`, `value: ${formatValue(v)}`),
              ]),
              note: say(
                `הספירה מתחילה מ־0, אז ${assign.lhs}[0] הוא הפריט הראשון ו־${assign.lhs}[-1] הוא האחרון.`,
                `Counting starts at 0, so ${assign.lhs}[0] is the first item and ${assign.lhs}[-1] is the last.`),
            });
          } else if (isSet(value) && /^\{|^set\(/.test(assign.rhs)) {
            // Which literal elements were duplicates that disappeared?
            const inner = assign.rhs.replace(/^\{|^set\(\[?/, "").replace(/\]\s*\)$|\}$/, "");
            const rawItems = splitArgs(inner).map((x) => { try { return formatValue(evalExpr(x, env)); } catch { return x; } });
            const seen = new Set<string>();
            const dupes = rawItems.filter((x) => (seen.has(x) ? true : (seen.add(x), false)));
            parts.push({
              title: say(`הסט ${assign.lhs}: מה האיבר ולמה כפילות נעלמת`, `Set ${assign.lhs}: the element and why duplicates vanish`),
              line: lineNo,
              rows: value.__set.slice(0, 10).map((v) => [
                say(`איבר ${formatValue(v)}`, `element ${formatValue(v)}`),
                say("נשמר פעם אחת בלבד", "stored only once"),
              ]),
              note: dupes.length
                ? say(
                    `בקוד נכתבו גם ${[...new Set(dupes)].join(", ")} שוב, אבל בסט כל איבר קיים פעם אחת, אז הכפילויות נעלמו ונשארו ${value.__set.length} איברים. לסט אין אינדקס ואין סדר, בודקים חברות עם in.`,
                    `The code also wrote ${[...new Set(dupes)].join(", ")} again, but in a set each element exists once, so duplicates vanished and ${value.__set.length} elements remain. A set has no index and no order; check membership with in.`)
                : say(
                    "בסט כל איבר קיים פעם אחת בלבד. אין אינדקס ואין סדר, בודקים חברות עם in.",
                    "In a set each element exists only once. There is no index and no order; check membership with in."),
            });
          }
        } catch { /* not safely evaluable */ }
      }
      // Subscript assignment: update existing key vs add new key, explicitly.
      if ((m = clean.match(/^([A-Za-z_]\w*)\s*\[([^\]]+)\]\s*=(?!=)\s*(.+)$/))) {
        const container = env.get(m[1]);
        if (isDict(container)) {
          try {
            const key = evalExpr(m[2], env);
            const newVal = evalExpr(m[3], env);
            const exists = dictKey(key) in container;
            parts.push({
              title: exists
                ? say(`עדכון מפתח קיים במילון ${m[1]}`, `Updating an existing key in dictionary ${m[1]}`)
                : say(`הוספת מפתח חדש למילון ${m[1]}`, `Adding a new key to dictionary ${m[1]}`),
              line: lineNo,
              rows: [
                [say(`המפתח: ${formatValue(key)}`, `the key: ${formatValue(key)}`),
                 exists
                   ? say(`הערך הישן: ${formatValue(container[dictKey(key)])}, הערך החדש: ${formatValue(newVal)}`,
                         `old value: ${formatValue(container[dictKey(key)])}, new value: ${formatValue(newVal)}`)
                   : say(`הערך שנוסף: ${formatValue(newVal)}`, `the added value: ${formatValue(newVal)}`)],
              ],
              note: exists
                ? say("אותה שורת השמה מעדכנת מפתח קיים, כי המפתח כבר היה במילון. לא נוצר מפתח שני עם אותו שם.",
                      "The same assignment line updates an existing key, because the key was already in the dictionary. No second key with the same name is created.")
                : say("אותה שורת השמה מוסיפה מפתח חדש, כי המפתח עוד לא היה במילון.",
                      "The same assignment line adds a new key, because the key was not in the dictionary yet."),
            });
          } catch { /* skip */ }
        } else if (Array.isArray(container)) {
          try {
            const idx = evalExpr(m[2], env);
            const newVal = evalExpr(m[3], env);
            if (typeof idx === "number") {
              const real = idx < 0 ? container.length + idx : idx;
              parts.push({
                title: say(`החלפת ערך ברשימה ${m[1]}`, `Replacing a value in list ${m[1]}`),
                line: lineNo,
                rows: [[
                  say(`האינדקס: ${idx}`, `the index: ${idx}`),
                  say(`הערך הישן: ${formatValue(container[real])}, הערך החדש: ${formatValue(newVal)}`,
                      `old value: ${formatValue(container[real])}, new value: ${formatValue(newVal)}`),
                ]],
                note: say("ברשימה מחליפים לפי אינדקס, המקום נשאר והערך מתחלף.",
                          "In a list you replace by index; the position stays and the value changes."),
              });
            }
          } catch { /* skip */ }
        }
      }
      // Function call: which parameter receives which argument.
      if ((m = clean.match(/(?:^|=\s*)([A-Za-z_]\w*)\s*\(([^()]*)\)/)) && defs.has(m[1])) {
        const params = defs.get(m[1])!.filter((p) => p !== "self");
        const args = m[2].trim() ? splitArgs(m[2]) : [];
        if (params.length && args.length) {
          parts.push({
            title: say(`הקריאה ל־${m[1]}: מה הפרמטר ומה הארגומנט`, `Calling ${m[1]}: the parameter and the argument`),
            line: lineNo,
            rows: params.slice(0, 8).map((param, idx) => {
              const arg = args[idx];
              let shown = arg ?? say("לא עבר, יש ברירת מחדל או שגיאה", "not passed, default or error");
              if (arg) { try { shown = `${arg} = ${formatValue(evalExpr(arg, env))}`; } catch { shown = arg; } }
              return [
                say(`הפרמטר ${param} בהגדרה`, `parameter ${param} in the definition`),
                say(`הארגומנט שעובר: ${shown}`, `argument passed: ${shown}`),
              ] as [string, string];
            }),
            note: say("הפרמטר הוא השם בהגדרת הפונקציה, הארגומנט הוא הערך שעובר בקריאה. הם נפגשים לפי הסדר.",
                      "The parameter is the name in the function definition, the argument is the value passed in the call. They meet in order."),
          });
        }
      }
    }
    if (indent === 0) applyStatement(raw, env, langKey);
  });
  return parts;
}

/* ---------- why this way ---------- */

interface WhyRule {
  test: RegExp;
  langs?: string[];
  title: [string, string];
  what: [string, string];
  why: [string, string];
  alternative: [string, string];
  mistake: [string, string];
}

const WHY_RULES: WhyRule[] = [
  {
    test: /^\s*(?:const|let|var)\s+\w+\s*=|^\s*[A-Za-z_]\w*\s*=(?!=)/m,
    title: ["השמה למשתנה", "Assigning to a variable"],
    what: ["השם בצד שמאל מקבל את הערך שבצד ימין. סימן השווה כאן הוא הוראה, לא משוואה.", "The name on the left receives the value on the right. The equals sign here is an instruction, not an equation."],
    why: ["כדי להשתמש בערך שוב בשם ברור, ולשנות אותו במקום אחד במקום בכל מקום שהוא מופיע.", "So the value can be reused under a clear name, and changed in one place instead of everywhere it appears."],
    alternative: ["אפשר לכתוב את הערך ישירות בכל מקום, אבל אז שינוי אחד דורש חיפוש בכל הקוד וקל לפספס.", "You could write the value directly everywhere, but then one change means hunting through all the code and it is easy to miss a spot."],
    mistake: ["לבלבל בין = להשמה לבין == להשוואה. בתנאי כמעט תמיד רוצים ==.", "Confusing = for assignment with == for comparison. In a condition you almost always want ==."],
  },
  {
    test: /\bdef\s+\w+|\bfunction\s+\w+|=>/,
    title: ["פונקציה", "A function"],
    what: ["בלוק קוד עם שם וקלט, שרץ רק כשקוראים לו ויכול להחזיר תוצאה.", "A named block of code with input, running only when called and able to return a result."],
    why: ["כדי לא לחזור על אותו קוד, ולתת לרעיון שם שאפשר לקרוא ולהבין.", "To avoid repeating the same code, and to give an idea a name you can read and understand."],
    alternative: ["אפשר להעתיק את הקוד בכל מקום שצריך, אבל תיקון אחד יצטרך להיעשות בכל העותקים.", "You could copy the code wherever needed, but one fix would have to be made in every copy."],
    mistake: ["להגדיר פונקציה ולשכוח לקרוא לה, או לקרוא בלי סוגריים ולקבל את הפונקציה עצמה במקום תוצאה.", "Defining a function and forgetting to call it, or calling without parentheses and getting the function itself instead of a result."],
  },
  {
    test: /\breturn\b/,
    title: ["return", "return"],
    what: ["הפונקציה מחזירה ערך למי שקרא לה ומסיימת מיד.", "The function hands a value back to its caller and ends immediately."],
    why: ["כדי שהתוצאה תהיה שימושית בהמשך, לא רק תודפס ותיעלם.", "So the result is usable later, not just printed and gone."],
    alternative: ["print מציג למסך אבל לא נותן ערך להמשך החישוב. return נותן ערך, print נותן תצוגה.", "print shows on screen but gives no value for further work. return gives a value, print gives a display."],
    mistake: ["לכתוב קוד אחרי return באותו בלוק, הוא לעולם לא ירוץ.", "Writing code after return in the same block, it will never run."],
  },
  {
    test: /\bfor\b.+\bin\b|\bfor\s*\(|\bforeach\b/,
    title: ["לולאת for", "A for loop"],
    what: ["עוברים על פריטים אחד אחד, ובכל סיבוב משתנה הלולאה מקבל את הפריט הבא.", "Going through items one by one, the loop variable receiving the next item each round."],
    why: ["כשידוע על מה עוברים, for ברור יותר מלנהל מונה ידנית.", "When you know what you are iterating over, for is clearer than managing a counter by hand."],
    alternative: ["while מתאים כשלא יודעים מראש כמה סיבובים יהיו, למשל עד שהמשתמש מקליד משהו.", "while fits when the number of rounds is unknown in advance, e.g. until the user types something."],
    mistake: ["לשנות את הרשימה תוך כדי מעבר עליה, זה מדלג על פריטים או יוצר לולאה אינסופית.", "Changing the list while iterating over it, which skips items or loops forever."],
  },
  {
    test: /\bwhile\b/,
    title: ["לולאת while", "A while loop"],
    what: ["חוזרים כל עוד התנאי נכון, ובודקים אותו מחדש בכל סיבוב.", "Repeating while the condition holds, checking it again each round."],
    why: ["כשמספר הסיבובים תלוי במה שקורה תוך כדי, לא ידוע מראש.", "When the number of rounds depends on what happens during the run, not known in advance."],
    alternative: ["for מתאים כשעוברים על אוסף ידוע או על טווח מספרים ידוע.", "for fits iterating a known collection or a known number range."],
    mistake: ["לשכוח לעדכן את מה שהתנאי תלוי בו, ואז הלולאה לא נגמרת לעולם.", "Forgetting to update what the condition depends on, so the loop never ends."],
  },
  {
    test: /\bif\b.+:|\bif\s*\(/,
    title: ["תנאי if", "An if condition"],
    what: ["התוכנית שואלת שאלה של כן או לא, ומריצה את הבלוק רק אם התשובה כן.", "The program asks a yes-or-no question and runs the block only if the answer is yes."],
    why: ["כדי שהקוד יתנהג אחרת לפי המצב, למשל לפי קלט או לפי ערך.", "So code behaves differently depending on the situation, e.g. input or a value."],
    alternative: ["כשיש הרבה אפשרויות קבועות, מילון או match יכולים להיות קריאים יותר משרשרת if ארוכה.", "With many fixed options, a dictionary or match can read better than a long if chain."],
    mistake: ["להשתמש ב־= אחד במקום ==, או לשכוח שההזחה ב־Python היא חלק מהתחביר.", "Using a single = instead of ==, or forgetting indentation is syntax in Python."],
  },
  {
    test: /\bclass\s+\w+/,
    title: ["מחלקה", "A class"],
    what: ["תבנית שמגדירה אילו נתונים והתנהגויות יש לאובייקטים מהסוג הזה.", "A template defining what data and behaviors objects of this kind have."],
    why: ["כשהנתונים והפעולות עליהם שייכים יחד, מחלקה שומרת אותם במקום אחד עם שם ברור.", "When data and the operations on it belong together, a class keeps them in one clearly named place."],
    alternative: ["מילון ופונקציות נפרדות עובדים לדברים פשוטים, אבל ככל שגדל, מחלקה מסדרת יותר.", "A dictionary plus separate functions works for simple things, but as it grows a class organizes better."],
    mistake: ["לבלבל בין המחלקה עצמה לבין אובייקט שנוצר ממנה. המחלקה היא התבנית, האובייקט הוא המוצר.", "Confusing the class itself with an object made from it. The class is the template, the object is the product."],
  },
  {
    test: /\bimport\b|\bfrom\s+\w+\s+import\b|#include|^\s*using\s+/m,
    title: ["ייבוא מודול", "Importing a module"],
    what: ["מביאים קוד מוכן ממקום אחר כדי להשתמש בו כאן.", "Bringing ready-made code from elsewhere to use it here."],
    why: ["כדי לא להמציא מחדש דברים שכבר נכתבו ונבדקו, כמו עבודה עם תאריכים או קבצים.", "To avoid reinventing things already written and tested, like dates or files."],
    alternative: ["אפשר לכתוב הכול לבד, אבל זה ארוך יותר ועם יותר מקום לטעויות.", "You could write everything yourself, but it is longer with more room for errors."],
    mistake: ["לייבא מודול שלא מותקן, או שם קובץ שלנו שמסתיר מודול של השפה.", "Importing a module that is not installed, or our own file name shadowing a language module."],
  },
  {
    test: /\btry\b/,
    title: ["try וטיפול בשגיאות", "try and error handling"],
    what: ["מנסים פעולה שעלולה להיכשל, ואם היא נכשלת עוברים לטיפול במקום שהתוכנית תקרוס.", "Attempting an operation that may fail, and handling the failure instead of crashing."],
    why: ["קלט מהמשתמש, קבצים ורשת נכשלים בעולם האמיתי. טיפול טוב נותן הודעה ברורה או דרך חלופית.", "User input, files and network fail in the real world. Good handling gives a clear message or a fallback."],
    alternative: ["בדיקה מראש בתנאי מתאימה כשהבדיקה פשוטה וזולה, למשל לוודא שרשימה לא ריקה.", "Checking in advance with a condition fits when the check is simple and cheap, e.g. a list is not empty."],
    mistake: ["לתפוס את כל השגיאות בלי לטפל, ואז באגים נעלמים בשקט וקשה למצוא אותם.", "Catching every error without handling it, so bugs vanish silently and are hard to find."],
  },
  {
    test: /f["']|`.+\$\{/,
    title: ["מחרוזת עם ערכים בתוכה", "A string with values inside"],
    what: ["טקסט עם ביטויים בתוך סוגריים מסולסלים, שמחושבים ומוכנסים למשפט.", "Text with expressions in curly braces, evaluated and inserted into the sentence."],
    why: ["קריא בהרבה מחיבור חלקי טקסט עם פלוס, ורואים את המשפט השלם במבט אחד.", "Far more readable than joining text pieces with plus, the whole sentence visible at a glance."],
    alternative: ["חיבור עם + עובד, אבל צריך להמיר מספרים לטקסט וקל לשכוח רווחים.", "Joining with + works, but numbers need converting to text and spaces are easy to forget."],
    mistake: ["לשכוח את ה־f לפני המרכאות ב־Python, ואז הסוגריים מודפסים כמו שהם.", "Forgetting the f before the quotes in Python, so the braces print literally."],
  },
  {
    test: /\[[^\]]*\bfor\b[^\]]*\]|\{[^}]*\bfor\b[^}]*\}/,
    title: ["בניית אוסף בלולאה קצרה", "Building a collection in a short loop"],
    what: ["בונים רשימה או קבוצה חדשה על ידי מעבר על אוסף קיים, בשורה אחת.", "Building a new list or set by going over an existing collection, in one line."],
    why: ["כשזו טרנספורמציה פשוטה, זה קצר וברור יותר מלולאה עם append.", "For a simple transformation this is shorter and clearer than a loop with append."],
    alternative: ["לולאה רגילה עדיפה כשהלוגיקה ארוכה או שיש תופעות לוואי כמו הדפסה.", "A regular loop is better when the logic is long or has side effects like printing."],
    mistake: ["לדחוס יותר מדי לשורה אחת עד שאי אפשר לקרוא. קצר זה טוב, חידתי זה לא.", "Cramming too much into one line until it is unreadable. Short is good, cryptic is not."],
  },
  {
    test: /\basync\b|\bawait\b|\bPromise\b/,
    title: ["קוד אסינכרוני", "Async code"],
    what: ["הקוד מחכה לדברים איטיים כמו רשת או קובץ, בלי לעצור את שאר התוכנית.", "The code waits for slow things like network or files without stopping the rest of the program."],
    why: ["כדי שהממשק לא יקפא וכדי לטפל בכמה המתנות במקביל.", "So the interface does not freeze and several waits can proceed together."],
    alternative: ["קוד רגיל וסדרתי פשוט יותר כשאין המתנה אמיתית או כשהסדר חייב להיות קשיח.", "Plain sequential code is simpler when there is no real waiting or order must be strict."],
    mistake: ["לשכוח await, ואז מקבלים הבטחה לתוצאה במקום את התוצאה עצמה.", "Forgetting await, receiving a promise of a result instead of the result itself."],
  },
  {
    test: /\bJOIN\b/i, langs: ["sql"],
    title: ["JOIN בין טבלאות", "JOIN between tables"],
    what: ["מחברים שורות משתי טבלאות לפי עמודה משותפת, למשל הזמנה והלקוח שלה.", "Combining rows from two tables by a shared column, e.g. an order and its customer."],
    why: ["הנתונים נשמרים פעם אחת בכל טבלה, והחיבור קורה בזמן השאילתה.", "Data is stored once per table, and the combining happens at query time."],
    alternative: ["שאילתה בתוך שאילתה מתאימה לסינון, JOIN מתאים כשצריך עמודות משתי הטבלאות.", "A subquery fits filtering, JOIN fits when columns from both tables are needed."],
    mistake: ["לשכוח את תנאי החיבור ON, ואז כל שורה מתחברת לכל שורה והתוצאה מתפוצצת.", "Forgetting the ON condition, so every row joins every row and the result explodes."],
  },
  {
    test: /\bSELECT\b/i, langs: ["sql"],
    title: ["SELECT", "SELECT"],
    what: ["בוחרים אילו עמודות ושורות לקבל מהטבלה, בלי לשנות את הנתונים.", "Choosing which columns and rows to get from the table, without changing data."],
    why: ["מבקשים בדיוק את מה שצריך, פחות נתונים שעוברים ברשת ויותר בהירות.", "Asking for exactly what is needed, less data over the wire and more clarity."],
    alternative: ["SELECT * מביא הכול, נוח לניסוי אבל שביר כשהטבלה משתנה.", "SELECT * brings everything, handy for experimenting but fragile when the table changes."],
    mistake: ["לסנן בקוד אחרי שהבאנו את כל הטבלה, במקום WHERE במסד הנתונים.", "Filtering in code after fetching the whole table, instead of WHERE in the database."],
  },
  {
    test: /<([a-z]+)[^>]*>/i, langs: ["html"],
    title: ["תגיות HTML", "HTML tags"],
    what: ["כל תגית אומרת לדפדפן מהו התוכן: כותרת, פסקה, קישור, תמונה.", "Each tag tells the browser what the content is: heading, paragraph, link, image."],
    why: ["תגית עם משמעות עוזרת לנגישות, לחיפוש ולתחזוקה, לא רק למראה.", "A meaningful tag helps accessibility, search and maintenance, not just looks."],
    alternative: ["div ו־span הם קופסאות כלליות כשאין תגית עם משמעות מתאימה.", "div and span are generic boxes when no meaningful tag fits."],
    mistake: ["לשכוח לסגור תגית, ואז שאר הדף נכנס לתוכה והמבנה נשבר.", "Forgetting to close a tag, so the rest of the page nests inside it and structure breaks."],
  },
  {
    test: /display\s*:\s*(flex|grid)/, langs: ["css"],
    title: ["פריסת flex או grid", "Flex or grid layout"],
    what: ["הדפדפן מסדר את הילדים בשורה או בגריד לפי כללים, במקום מיקום ידני.", "The browser arranges children in a row or grid by rules, instead of manual positioning."],
    why: ["הפריסה מסתגלת לגדלי מסך שונים, חשוב במיוחד בנייד.", "The layout adapts to different screen sizes, especially important on mobile."],
    alternative: ["flex לשורה או עמודה אחת, grid לשורות ועמודות יחד.", "flex for one row or column, grid for rows and columns together."],
    mistake: ["לקבוע רוחב קבוע בפיקסלים לכל דבר, ואז בנייד זה גולש החוצה.", "Fixing every width in pixels, so on mobile it overflows."],
  },
  {
    test: /\s\|\s/, langs: ["shell"],
    title: ["צינור בין פקודות", "A pipe between commands"],
    what: ["הפלט של הפקודה הראשונה הופך לקלט של הבאה, בלי קובץ באמצע.", "The first command's output becomes the next one's input, with no file in between."],
    why: ["כל פקודה עושה דבר אחד טוב, והשילוב נותן כוח בלי לכתוב תוכנית.", "Each command does one thing well, and combining them gives power without writing a program."],
    alternative: ["לשמור לקובץ ביניים כשצריך את התוצאה שוב או לבדוק אותה.", "Saving to an intermediate file when the result is needed again or for inspection."],
    mistake: ["לבלבל בין | לצינור לבין > שכותב לקובץ ודורס אותו.", "Confusing | for pipe with > which writes to a file and overwrites it."],
  },
  {
    test: /\*\w+\s*=|&\w+|malloc|free\s*\(/, langs: ["c", "cpp"],
    title: ["מצביעים וזיכרון", "Pointers and memory"],
    what: ["עובדים עם כתובות בזיכרון ישירות: איפה הערך גר, לא רק מהו.", "Working with memory addresses directly: where the value lives, not just what it is."],
    why: ["שליטה מלאה בביצועים ובזיכרון, וזה גם איך מערכות הפעלה בנויות.", "Full control over performance and memory, and it is how operating systems are built."],
    alternative: ["ב־C++ מצביע חכם משחרר אוטומטית ומונע דליפות, עדיף כשאפשר.", "In C++ a smart pointer frees automatically and prevents leaks, preferable when possible."],
    mistake: ["לשכוח free אחרי malloc, או להשתמש בזיכרון אחרי ששוחרר. שני באגים קלאסיים.", "Forgetting free after malloc, or using memory after freeing it. Two classic bugs."],
  },
  {
    test: /\binput\s*\(|scanf|Console\.ReadLine|Scanner/,
    title: ["קלט מהמשתמש", "User input"],
    what: ["התוכנית עוצרת, מחכה להקלדה, ומקבלת את מה שהוקלד.", "The program pauses, waits for typing, and receives what was typed."],
    why: ["כדי שהתוכנית תגיב למי שמשתמש בה, לא רק לערכים קבועים בקוד.", "So the program reacts to its user, not only to fixed values in code."],
    alternative: ["ארגומנטים בשורת הפקודה מתאימים לסקריפטים שרצים אוטומטית בלי אדם.", "Command-line arguments fit scripts that run automatically without a person."],
    mistake: ["ב־Python, input תמיד מחזיר טקסט. לפני חשבון חייבים להמיר עם int או float.", "In Python, input always returns text. Convert with int or float before math."],
  },
  {
    test: /\{[^}]*:[^}]*\}|\bnew\s+(?:HashMap|Dictionary|Map)\b/,
    title: ["מילון, מיפוי ממפתח לערך", "A dictionary, key-to-value mapping"],
    what: ["שומרים ערכים תחת מפתחות עם משמעות, ומוציאים לפי המפתח ולא לפי מיקום.", "Storing values under meaningful keys, retrieving by key rather than position."],
    why: ["חיפוש לפי שם מהיר וברור יותר מלזכור שפריט מספר 3 הוא המחיר.", "Lookup by name is faster and clearer than remembering item number 3 is the price."],
    alternative: ["רשימה מתאימה כשיש סדר וחשוב המיקום, מחלקה מתאימה כשהמבנה קבוע וידוע.", "A list fits when order and position matter, a class fits when the structure is fixed and known."],
    mistake: ["לבקש מפתח שלא קיים ולקבל שגיאה. בודקים קודם או משתמשים בברירת מחדל.", "Asking for a missing key and getting an error. Check first or use a default."],
  },
];

const WHY_RULES_EXTRA: WhyRule[] = [
  {
    test: /\b(print|println|printf|Console\.WriteLine|console\.log|echo)\b/,
    title: ["הדפסה למסך", "Printing to the screen"],
    what: ["מציגים ערך או טקסט כדי לראות מה קורה בתוכנית.", "Showing a value or text to see what happens in the program."],
    why: ["זו הדרך המהירה לבדוק ערכים תוך כדי למידה ודיבוג, לפני שמשתמשים בכלים כבדים יותר.", "It is the fastest way to check values while learning and debugging, before heavier tools."],
    alternative: ["return מחזיר ערך להמשך עבודה, הדפסה רק מציגה. בתוכנית אמיתית לוג מסודר עדיף על הדפסות פזורות.", "return hands a value back for further work, printing only displays. In a real program, proper logging beats scattered prints."],
    mistake: ["להשאיר הדפסות דיבוג בגרסה הסופית, או להדפיס סיסמאות ומידע רגיש.", "Leaving debug prints in the final version, or printing passwords and sensitive data."],
  },
  {
    test: /^\s*[.#]?[\w-]+\s*\{/m, langs: ["css"],
    title: ["בורר וכללי עיצוב", "Selector and styling rules"],
    what: ["הבורר אומר על אילו אלמנטים חלים הכללים שבסוגריים המסולסלים.", "The selector says which elements the rules in curly braces apply to."],
    why: ["מפרידים בין מבנה ב־HTML לבין מראה ב־CSS, כך שאפשר לשנות מראה בלי לגעת בתוכן.", "Structure in HTML is separated from appearance in CSS, so looks can change without touching content."],
    alternative: ["עיצוב inline בתוך התגית עובד למקרה יחיד, אבל קשה לתחזק ולשנות במקום אחד.", "Inline styling inside the tag works for a single case, but is hard to maintain and change in one place."],
    mistake: ["בורר חזק מדי שדורס כללים אחרים, ואז לא מבינים למה שינוי לא תופס.", "An overly strong selector overriding other rules, then a change mysteriously does not apply."],
  },
  {
    test: /^\s*(?:ls|cd|mkdir|cp|mv|rm|touch|cat|grep|find|chmod|sudo|apt|ssh|git|pwd|ps|top|nano|vim|curl|echo)\b/m, langs: ["shell"],
    title: ["פקודות טרמינל", "Terminal commands"],
    what: ["כל שורה היא פקודה: שם הפקודה, אפשרויות שמתחילות במקף, וארגומנטים כמו שמות קבצים.", "Each line is a command: the command name, options starting with a dash, and arguments like file names."],
    why: ["הטרמינל מהיר, מדויק וניתן לאוטומציה, ולכן מפתחים חיים בו.", "The terminal is fast, precise and automatable, which is why developers live in it."],
    alternative: ["מנהל קבצים גרפי נוח לראות, אבל קשה לחזור על אותה פעולה על מאה קבצים.", "A graphical file manager is nice to look at, but hard to repeat the same action on a hundred files."],
    mistake: ["להריץ פקודת מחיקה בלי לבדוק באיזו תיקייה נמצאים. קודם pwd, אחר כך פעולה.", "Running a delete command without checking the current directory. pwd first, then act."],
  },
  {
    test: /^\w[\w-]*:/m, langs: ["yaml"],
    title: ["מבנה YAML", "YAML structure"],
    what: ["מפתח, נקודתיים וערך. ההזחה קובעת מה שייך למה, כמו תיקיות בתוך תיקיות.", "Key, colon and value. Indentation decides what belongs to what, like folders inside folders."],
    why: ["קריא לבני אדם ולכן נפוץ בקבצי הגדרות ואוטומציה.", "Readable for humans, hence common in configuration and automation files."],
    alternative: ["JSON קשיח יותר עם סוגריים ומרכאות, טוב למכונות, פחות נעים לעריכה ידנית.", "JSON is stricter with braces and quotes, good for machines, less pleasant to edit by hand."],
    mistake: ["הזחה עם טאבים או רווחים לא עקביים. ב־YAML ההזחה היא התחביר עצמו.", "Indentation with tabs or inconsistent spaces. In YAML, indentation is the syntax itself."],
  },
  {
    test: /\bgit\s+(init|status|add|commit|push|pull|switch|branch|merge|rebase|fetch|stash)\b/,
    title: ["Git, היסטוריית גרסאות", "Git, version history"],
    what: ["Git שומר תמונות מצב של הקוד, כך שאפשר לחזור אחורה ולעבוד במקביל בענפים.", "Git saves snapshots of the code, so you can go back and work in parallel branches."],
    why: ["בלי היסטוריה, כל שינוי הוא הימור. עם Git כל שינוי מתועד וניתן לביטול.", "Without history, every change is a gamble. With Git every change is recorded and reversible."],
    alternative: ["עותקי קבצים עם שמות כמו final2 הם גרסה ידנית שנשברת מהר.", "File copies named like final2 are manual versioning that breaks quickly."],
    mistake: ["לדחוף בלי לבדוק git status, ואז קבצים לא רצויים נכנסים להיסטוריה.", "Pushing without checking git status, so unwanted files enter the history."],
  },
];

function extractWhy(lines: string[], langKey: string, lang: L): GuideWhy[] {
  const result: GuideWhy[] = [];
  for (const rule of [...WHY_RULES, ...WHY_RULES_EXTRA]) {
    if (rule.langs && !rule.langs.includes(langKey)) continue;
    const idx = lines.findIndex((l) => rule.test.test(l));
    if (idx === -1) continue;
    let title = pick(lang, ...rule.title);
    let what = pick(lang, ...rule.what);
    // Make the card about this line, not about the concept in general.
    const lineText = splitCodeComment(lines[idx], langKey).code.trim();
    const imp = lineText.match(/^(?:from\s+([\w.]+)\s+import|import\s+([\w.]+)|#include\s*<([\w./]+)>|using\s+([\w.]+)\s*;)/);
    if (imp) {
      const mod = (imp[1] ?? imp[2] ?? imp[3] ?? imp[4]).replace(/\.$/, "") + (lineText.includes(".*") ? ".*" : "");
      const doc = docFor(langKey, mod) ?? docFor(langKey, mod.split(".")[0]);
      title = pick(lang, `ייבוא ${mod}`, `Importing ${mod}`);
      if (doc) what = pick(lang, ...doc);
    }
    const defm = lineText.match(/\b(?:def|function)\s+(\w+)\s*\(([^)]*)\)/);
    if (defm && rule.title[1] === "A function")
      title = pick(lang, `הפונקציה ${defm[1]}`, `Function ${defm[1]}`);
    const classm = lineText.match(/\bclass\s+(\w+)/);
    if (classm && rule.title[1] === "A class")
      title = pick(lang, `המחלקה ${classm[1]}`, `Class ${classm[1]}`);
    result.push({
      title,
      line: idx + 1,
      what,
      why: pick(lang, ...rule.why),
      alternative: pick(lang, ...rule.alternative),
      mistake: pick(lang, ...rule.mistake),
    });
  }
  // Follow the code top to bottom, like every other layer.
  return result.sort((a, b) => a.line - b.line);
}

/* ---------- inline comments ---------- */

/**
 * Split a line into code and its trailing comment, string-aware.
 * The comment text is returned without its marker.
 */
function splitCodeComment(raw: string, langKey: string): { code: string; comment: string | null; marker: string } {
  const markers: Record<string, string[]> = {
    python: ["#"], shell: ["#"], yaml: ["#"], sql: ["--"],
    html: ["<!--", "//"], css: ["/*"],
  };
  const list = markers[langKey] ?? ["//", "/*"];
  let quote = "";
  for (let i = 0; i < raw.length; i++) {
    const ch = raw[i];
    if (quote) { if (ch === quote && raw[i - 1] !== "\\") quote = ""; continue; }
    if (ch === '"' || ch === "'" || ch === "`") { quote = ch; continue; }
    for (const marker of list) {
      if (!raw.startsWith(marker, i)) continue;
      if (marker === "#" && langKey === "css") continue;
      let text = raw.slice(i + marker.length);
      if (marker === "<!--") text = text.replace(/-->\s*$/, "");
      if (marker === "/*") text = text.replace(/\*\/\s*$/, "");
      return { code: raw.slice(0, i).replace(/\s+$/, ""), comment: text.trim(), marker };
    }
  }
  return { code: raw, comment: null, marker: list[0] };
}

const COMMENT_MARKER: Record<string, [string, string]> = {
  python: ["#", ""], shell: ["#", ""], yaml: ["#", ""], sql: ["--", ""],
  html: ["<!--", " -->"], css: ["/*", " */"],
};

/** Exact translations for comments that appear in the lessons. [English, Hebrew] */
const COMMENT_TRANSLATIONS: [string, string][] = [
  ["update an existing key", "עדכון מפתח קיים במילון"],
  ["add a new key", "הוספת מפתח חדש למילון"],
  ["safe read with a default", "קריאה בטוחה עם ערך ברירת מחדל"],
  ["set: duplicates disappear", "סט: הכפילויות נעלמות"],
  ["smaller problem", "בעיה קטנה יותר"],
  ["last in, first out", "אחרון נכנס, ראשון יוצא"],
  ["first in, first out", "ראשון נכנס, ראשון יוצא"],
  ["peek", "הצצה בלי להוציא"],
  ["must be sorted", "חייב להיות ממוין"],
  ["right half", "החצי הימני"],
  ["left half", "החצי השמאלי"],
  ["not present", "לא נמצא"],
  ["base case", "מקרה בסיס, כאן עוצרים"],
  ["base case: stop recursing", "מקרה בסיס: עוצרים את הרקורסיה"],
  ["overflow-safe midpoint", "נקודת אמצע בטוחה מגלישה"],
  ["cached answer", "תשובה מהמטמון"],
  ["copy, original untouched", "עותק, המקור לא נגע"],
  ["sole owner", "בעלים יחיד"],
  ["infinite, but lazy", "אינסופי, אבל עצלן"],
  ["sort by length", "מיון לפי אורך"],
  ["dangling pointer made harmless", "מצביע תלוי שנעשה לא מזיק"],
  ["fresh fixture per test", "הכנה חדשה לכל בדיקה"],
  ["changed through b", "שונה דרך b"],
  ["write through the pointer", "כתיבה דרך המצביע"],
  ["amortized O(1)", "בממוצע O(1)"],
  ["shifts right, O(n)", "מזיז ימינה, O(n)"],
  ["overwrite same key", "דריסת אותו מפתח"],
  ["owned", "בבעלות"],
  ["mutual exclusion", "הדרה הדדית, רק אחד בפנים"],
  ["lock-free atomic", "אטומי בלי נעילה"],
  ["enqueue at the back", "הכנסה לסוף התור"],
  ["enqueue", "הכנסה לתור"],
  ["target is in the right half", "היעד בחצי הימני"],
  ["target is in the left half", "היעד בחצי השמאלי"],
  ["look, do not remove", "מסתכלים, לא מוציאים"],
  ["Basic print", "הדפסה בסיסית"],
  ["Classic for", "לולאת for קלאסית"],
  ["Default parameters", "פרמטרים עם ברירת מחדל"],
  ["Unordered list", "רשימה בלי סדר"],
  ["Ordered list", "רשימה עם סדר"],
  ["Link opens new tab", "קישור שנפתח בלשונית חדשה"],
  ["Print with formatting", "הדפסה עם עיצוב"],
  ["Print multiple values", "הדפסת כמה ערכים"],
  ["No type declaration needed", "לא צריך להצהיר על טיפוס"],
  ["Multiple assignment", "השמה לכמה משתנים"],
  ["Type checking", "בדיקת טיפוס"],
  ["Range loop", "לולאה על טווח"],
  ["Iterate over a list", "מעבר על רשימה"],
  ["enumerate gives index + value", "enumerate נותן מיקום וערך"],
  ["Basic function", "פונקציה בסיסית"],
  ["Lambda (anonymous function)", "למבדה, פונקציה בלי שם"],
  ["Ternary (one-liner)", "תנאי מקוצר בשורה אחת"],
  ["List comprehension", "בניית רשימה בלולאה קצרה"],
  ["String formatting", "עיצוב מחרוזת"],
  ["Without cache — exponential time", "בלי מטמון, זמן מעריכי"],
  ["With cache — linear time", "עם מטמון, זמן לינארי"],
  ["Print first 10 Fibonacci numbers", "הדפסת 10 מספרי פיבונאצ'י ראשונים"],
  ["Basic log", "הדפסה לקונסול"],
  ["Template literal", "מחרוזת תבנית עם ערכים בתוכה"],
  ["Multiple values", "כמה ערכים"],
  ["Objects", "אובייקטים"],
  ["const: immutable binding", "const: קישור שלא משתנה"],
  ["let: block-scoped, reassignable", "let: בתוך הבלוק, אפשר לשנות"],
  ["Dynamic typing", "טיפוס דינמי"],
  ["Access", "גישה לפריט"],
  ["Modify", "שינוי פריט"],
  ["Slice", "חיתוך חלק"],
  ["cherry (last)", "האחרון"],
];

/** Programming vocabulary for translating comment titles word by word. */
const COMMENT_WORDS: Record<string, string> = {
  a: "", an: "", the: "", of: "של", to: "ל", in: "בתוך", on: "על", with: "עם",
  without: "בלי", and: "ו", or: "או", is: "הוא", are: "הם", be: "להיות",
  this: "זה", that: "ש", it: "זה", we: "אנחנו", you: "אתה", each: "כל",
  all: "כל", any: "כל", no: "אין", not: "לא", only: "רק", same: "אותו",
  new: "חדש", old: "ישן", first: "ראשון", last: "אחרון", next: "הבא",
  basic: "בסיסי", simple: "פשוט", classic: "קלאסי", common: "נפוץ",
  print: "הדפסה", prints: "מדפיס", log: "הדפסה לקונסול", output: "פלט",
  input: "קלט", function: "פונקציה", functions: "פונקציות", method: "מתודה",
  methods: "מתודות", class: "מחלקה", object: "אובייקט", objects: "אובייקטים",
  variable: "משתנה", variables: "משתנים", value: "ערך", values: "ערכים",
  type: "טיפוס", types: "טיפוסים", string: "מחרוזת", strings: "מחרוזות",
  number: "מספר", numbers: "מספרים", list: "רשימה", lists: "רשימות",
  array: "מערך", arrays: "מערכים", dict: "מילון", dictionary: "מילון",
  set: "סט", tuple: "טאפל", key: "מפתח", keys: "מפתחות", item: "פריט",
  items: "פריטים", element: "איבר", elements: "איברים", index: "מיקום",
  loop: "לולאה", loops: "לולאות", iterate: "מעבר", iteration: "סיבוב",
  condition: "תנאי", conditions: "תנאים", check: "בדיקה", checks: "בודק",
  checking: "בדיקה", return: "החזרה", returns: "מחזיר", call: "קריאה",
  calling: "קריאה", define: "הגדרה", defines: "מגדיר", create: "יצירה",
  creates: "יוצר", creating: "יצירה", add: "הוספה", adds: "מוסיף",
  adding: "הוספה", remove: "הסרה", removes: "מסיר", removing: "הסרה",
  delete: "מחיקה", update: "עדכון", updates: "מעדכן", change: "שינוי",
  changes: "משנה", modify: "שינוי", read: "קריאה", reading: "קריאה",
  write: "כתיבה", writing: "כתיבה", open: "פתיחה", close: "סגירה",
  file: "קובץ", files: "קבצים", error: "שגיאה", errors: "שגיאות",
  exception: "חריגה", handle: "טיפול", handling: "טיפול", try: "ניסיון",
  sort: "מיון", sorting: "מיון", sorted: "ממוין", search: "חיפוש",
  find: "מציאה", finds: "מוצא", found: "נמצא", count: "ספירה",
  length: "אורך", size: "גודל", empty: "ריק", full: "מלא",
  true: "אמת", false: "שקר", boolean: "בוליאני", compare: "השוואה",
  comparison: "השוואה", equal: "שווה", greater: "גדול", less: "קטן",
  more: "יותר", most: "הכי", least: "הכי פחות", max: "מקסימום",
  min: "מינימום", sum: "סכום", total: "סך הכול", average: "ממוצע",
  example: "דוגמה", examples: "דוגמאות", result: "תוצאה", results: "תוצאות",
  name: "שם", names: "שמות", text: "טקסט", word: "מילה", words: "מילים",
  line: "שורה", lines: "שורות", code: "קוד", program: "תוכנית",
  user: "משתמש", data: "נתונים", table: "טבלה", tables: "טבלאות",
  row: "שורה", rows: "שורות", column: "עמודה", query: "שאילתה",
  database: "מסד נתונים", server: "שרת", client: "לקוח", request: "בקשה",
  response: "תשובה", network: "רשת", memory: "זיכרון", pointer: "מצביע",
  pointers: "מצביעים", address: "כתובת", reference: "הפניה",
  copy: "עותק", original: "מקור", clone: "שכפול", cache: "מטמון",
  cached: "מהמטמון", time: "זמן", fast: "מהיר", slow: "איטי",
  linear: "לינארי", exponential: "מעריכי", recursion: "רקורסיה",
  recursive: "רקורסיבי", base: "בסיס", case: "מקרה", problem: "בעיה",
  smaller: "קטנה יותר", bigger: "גדולה יותר", half: "חצי",
  left: "שמאל", right: "ימין", middle: "אמצע", start: "התחלה",
  end: "סוף", beginning: "התחלה", stop: "עצירה", stops: "עוצר",
  while: "כל עוד", until: "עד", before: "לפני", after: "אחרי",
  then: "אז", now: "עכשיו", here: "כאן", there: "שם", where: "איפה",
  when: "כש", why: "למה", how: "איך", what: "מה", which: "איזה",
  if: "אם", else: "אחרת", because: "כי", so: "אז", but: "אבל",
  must: "חייב", should: "כדאי", can: "אפשר", cannot: "אי אפשר",
  need: "צריך", needs: "צריך", needed: "נדרש", use: "שימוש",
  using: "שימוש", used: "בשימוש", way: "דרך", ways: "דרכים",
  safe: "בטוח", safely: "בבטחה", default: "ברירת מחדל",
  existing: "קיים", missing: "חסר", duplicate: "כפילות",
  duplicates: "כפילויות", disappear: "נעלמות", unique: "ייחודי",
  order: "סדר", ordered: "עם סדר", unordered: "בלי סדר",
  parameter: "פרמטר", parameters: "פרמטרים", argument: "ארגומנט",
  arguments: "ארגומנטים", default_: "ברירת מחדל",
  anonymous: "בלי שם", lambda: "למבדה", declaration: "הצהרה",
  needed_: "נדרש", assignment: "השמה", multiple: "כמה",
  formatting: "עיצוב", format: "עיצוב", template: "תבנית",
  literal: "ליטרל", dynamic: "דינמי", static: "סטטי",
  immutable: "לא משתנה", mutable: "משתנה", binding: "קישור",
  scoped: "בתחום", reassignable: "אפשר לשנות", access: "גישה",
  slice: "חיתוך", range: "טווח", gives: "נותן", give: "נותן",
  gets: "מקבל", get: "קבלת", set_: "הגדרה", make: "יצירה",
  makes: "יוצר", build: "בנייה", builds: "בונה", store: "שמירה",
  stores: "שומר", save: "שמירה", load: "טעינה", import: "ייבוא",
  module: "מודול", library: "ספרייה", package: "חבילה",
  test: "בדיקה", tests: "בדיקות", testing: "בדיקות",
  thread: "חוט", threads: "חוטים", lock: "נעילה", atomic: "אטומי",
  owner: "בעלים", owned: "בבעלות", shared: "משותף", unique_: "ייחודי",
  queue: "תור", stack: "מחסנית", tree: "עץ", graph: "גרף",
  node: "צומת", leaf: "עלה", root: "שורש", parent: "הורה",
  child: "ילד", children: "ילדים", depth: "עומק", height: "גובה",
  path: "נתיב", directory: "תיקייה", folder: "תיקייה",
  permission: "הרשאה", permissions: "הרשאות", command: "פקודה",
  terminal: "טרמינל", shell: "מעטפת", process: "תהליך",
  wait: "המתנה", async: "אסינכרוני", promise: "הבטחה",
  event: "אירוע", click: "לחיצה", button: "כפתור", page: "דף",
  link: "קישור", image: "תמונה", title: "כותרת", heading: "כותרת",
  paragraph: "פסקה", style: "עיצוב", color: "צבע", width: "רוחב",
  layout: "פריסה", flex: "flex", grid: "גריד", mobile: "נייד",
  screen: "מסך", window: "חלון", browser: "דפדפן",
  note: "הערה", warning: "אזהרה", important: "חשוב",
  remember: "לזכור", careful: "זהירות", avoid: "להימנע",
  instead: "במקום", rather: "במקום", also: "גם", still: "עדיין",
  already: "כבר", always: "תמיד", never: "אף פעם", often: "לעתים קרובות",
  usually: "בדרך כלל", sometimes: "לפעמים", once: "פעם אחת",
  twice: "פעמיים", again: "שוב", back: "אחורה", forward: "קדימה",
  up: "למעלה", down: "למטה", out: "החוצה", into: "לתוך",
  from: "מ", by: "על ידי", for: "עבור", about: "על",
  over: "מעל", under: "מתחת", between: "בין", through: "דרך",
  per: "לכל", via: "דרך", within: "בתוך", without_: "בלי",
  work: "עבודה", works: "עובד", run: "הרצה", runs: "רץ",
  running: "רץ", start_: "התחלה", finish: "סיום",
  step: "צעד", steps: "צעדים", part: "חלק", parts: "חלקים",
  whole: "שלם", single: "יחיד", double: "כפול",
  integer: "שלם", float: "עשרוני", decimal: "עשרוני",
  character: "תו", characters: "תווים", letter: "אות",
  digit: "ספרה", digits: "ספרות", sign: "סימן",
  positive: "חיובי", negative: "שלילי", zero: "אפס",
  random: "אקראי", choose: "בחירה", choice: "בחירה",
  pick: "בחירה", select: "בחירה", filter: "סינון",
  map: "מיפוי", transform: "המרה", convert: "המרה",
  conversion: "המרה", parse: "ניתוח", validate: "אימות",
  valid: "תקין", invalid: "לא תקין", correct: "נכון",
  wrong: "שגוי", mistake: "טעות", bug: "באג",
  fix: "תיקון", fixed: "תוקן", break_: "עצירה",
  continue_: "המשך", skip: "דילוג", include: "כולל",
  includes: "כולל", exclude: "לא כולל", contains: "מכיל",
  contain: "מכיל", present: "נמצא", absent: "חסר",
  target: "יעד", source: "מקור", destination: "יעד",
  current: "נוכחי", previous: "קודם", following: "הבא",
  above: "למעלה", below: "למטה", inside: "בפנים",
  outside: "בחוץ", around: "מסביב", together: "יחד",
  separate: "נפרד", another: "אחר", other: "אחר",
  others: "אחרים", both: "שניהם", either: "או זה או זה",
  neither: "לא זה ולא זה", own: "שלנו", itself: "עצמו",
  themselves: "עצמם", helper: "עוזר", utility: "כלי עזר",
  main: "ראשי", entry: "כניסה", point_: "נקודה",
  setup: "הכנה", cleanup: "ניקוי", init: "אתחול",
  initialize: "אתחול", reset: "איפוס", clear: "ניקוי",
  append: "הוספה לסוף", insert: "הכנסה", push: "דחיפה",
  pop: "הוצאה", peek_: "הצצה", enqueue: "הכנסה לתור",
  dequeue: "הוצאה מהתור", front: "חזית", rear: "אחורי",
  top: "עליון", bottom: "תחתון", head: "ראש", tail: "זנב",
  grow: "גדילה", grows: "גדל", shrink: "התכווצות",
  increase: "הגדלה", decrease: "הקטנה", increment: "הגדלה באחד",
  decrement: "הקטנה באחד", multiply: "כפל", divide: "חילוק",
  add_: "חיבור", subtract: "חיסור", calculate: "חישוב",
  compute: "חישוב", calculation: "חישוב", formula: "נוסחה",
  area: "שטח", radius: "רדיוס", circle: "מעגל",
  square: "ריבוע", rectangle: "מלבן", triangle: "משולש",
  age: "גיל", price: "מחיר", cost: "עלות", amount: "כמות",
  quantity: "כמות", score: "ציון", grade: "ציון",
  student: "תלמיד", students: "תלמידים", teacher: "מורה",
  person: "אדם", people: "אנשים", friend: "חבר",
  city: "עיר", country: "מדינה", home: "בית",
  day: "יום", days: "ימים", week: "שבוע", year: "שנה",
  today: "היום", tomorrow: "מחר", yesterday: "אתמול",
  hello: "שלום", world: "עולם", welcome: "ברוכים הבאים",
  good: "טוב", bad: "רע", big: "גדול", small: "קטן",
  long: "ארוך", short: "קצר", high: "גבוה", low: "נמוך",
  open_: "פתוח", closed: "סגור", free: "חופשי",
  available: "זמין", ready: "מוכן", done: "בוצע",
  complete: "מושלם", finished: "הסתיים", pending: "ממתין",
  active: "פעיל", inactive: "לא פעיל", enabled: "מופעל",
  disabled: "מושבת", visible: "נראה", hidden: "מוסתר",
  public: "ציבורי", private: "פרטי", protected: "מוגן",
  internal: "פנימי", external: "חיצוני", global: "גלובלי",
  local: "מקומי", constant: "קבוע", final: "סופי",
  abstract: "מופשט", interface: "ממשק", extends: "יורש",
  implements: "מממש", override: "דורס", virtual: "וירטואלי",
  constructor: "בנאי", destructor: "הורס", property: "מאפיין",
  properties: "מאפיינים", field: "שדה", fields: "שדות",
  attribute: "מאפיין", attributes: "מאפיינים", tag: "תגית",
  tags: "תגיות", element_: "אלמנט", selector: "בורר",
  rule: "כלל", rules: "כללים", declaration_: "הצהרה",
  statement: "הוראה", statements: "הוראות", expression: "ביטוי",
  operator: "אופרטור", operand: "אופרנד", syntax: "תחביר",
  keyword: "מילת מפתח", identifier: "מזהה", scope: "תחום",
  block: "בלוק", nested: "מקונן", inner: "פנימי",
  outer: "חיצוני", level: "רמה", version: "גרסה",
  release: "שחרור", build_: "בנייה", deploy: "פריסה",
  install: "התקנה", update_: "עדכון", upgrade: "שדרוג",
  config: "הגדרות", settings: "הגדרות", option: "אפשרות",
  options: "אפשרויות", flag: "דגל", mode: "מצב",
  debug: "דיבוג", log_: "לוג", trace: "מעקב",
  profile: "פרופיל", measure: "מדידה", performance: "ביצועים",
  optimize: "אופטימיזציה", efficient: "יעיל", complexity: "סיבוכיות",
  algorithm: "אלגוריתם", structure: "מבנה", pattern: "תבנית",
  design: "עיצוב", architecture: "ארכיטקטורה", system: "מערכת",
  application: "אפליקציה", service: "שירות", tool: "כלי",
  tools: "כלים", feature: "תכונה", features: "תכונות",
};

const KNOWN_LATIN = new Set([
  "python", "javascript", "java", "html", "css", "sql", "api", "http", "https",
  "json", "xml", "url", "id", "ok", "o", "n", "x", "y", "z", "i", "j", "k",
  "true", "false", "none", "null", "undefined", "print", "len", "range",
  "enumerate", "sorted", "append", "get", "items", "keys", "values",
  "const", "let", "var", "def", "class", "return", "for", "while", "if",
  "else", "import", "from", "try", "except", "finally", "with", "as",
  "in", "is", "not", "and", "or", "lambda", "yield", "async", "await",
  "git", "linux", "windows", "mac", "node", "npm", "pip", "docker",
  "fibonacci", "main", "self", "this", "super", "new", "void", "int",
  "string", "bool", "char", "double", "float", "long", "short",
]);

/**
 * Translate an existing code comment into the display language.
 * Returns null when it cannot be translated confidently; the caller
 * then substitutes a generated explanation of the line itself, so no
 * comment is ever shown in the wrong language.
 */
function translateComment(text: string, lang: L): string | null {
  const clean = text.replace(/\s+/g, " ").trim();
  if (!clean) return clean;
  const hasHebrew = /[\u0590-\u05FF]/.test(clean);
  if (lang === "he" && hasHebrew) return clean;
  if (lang === "en" && !hasHebrew) return clean;
  const lower = clean.toLowerCase().replace(/[.!]+$/, "");
  for (const [en, he] of COMMENT_TRANSLATIONS) {
    if (lang === "he" && lower === en.toLowerCase()) return he;
    if (lang === "en" && clean === he) return en;
  }
  if (lang === "en") return null;
  // Word-by-word for comment titles, keeping identifiers and code terms.
  let translated = 0;
  let unknown = 0;
  const out = clean.replace(/[A-Za-z][A-Za-z'-]*/g, (word) => {
    const key = word.toLowerCase();
    const he = COMMENT_WORDS[key] ?? COMMENT_WORDS[`${key}_`];
    if (he !== undefined) { translated++; return he; }
    if (KNOWN_LATIN.has(key) || /^[A-Z]/.test(word) || word.length <= 2) return word;
    unknown++;
    return word;
  }).replace(/\s+([,.:;])/g, "$1").replace(/\s+/g, " ").trim();
  if (unknown === 0 && translated > 0) return out;
  if (translated >= 2 && unknown <= 1) return out;
  return null;
}

const METHOD_COMMENTS: Record<string, [string, string]> = {
  append: ["הוספת פריט לסוף הרשימה", "adds an item to the end of the list"],
  extend: ["הוספת כל הפריטים לסוף הרשימה", "adds all items to the end of the list"],
  insert: ["הכנסת פריט במיקום שנבחר", "inserts an item at the chosen position"],
  remove: ["הסרת הפריט הראשון שמתאים", "removes the first matching item"],
  pop: ["הוצאת פריט והחזרתו", "takes an item out and returns it"],
  add: ["הוספה לסט, כפילות לא תיכנס", "adds to the set, a duplicate will not enter"],
  discard: ["הסרה מהסט בלי שגיאה אם חסר", "removes from the set, no error if missing"],
  update: ["עדכון עם כמה ערכים בבת אחת", "updates with several values at once"],
  get: ["קריאה בטוחה עם ערך ברירת מחדל", "safe read with a default value"],
  keys: ["כל המפתחות של המילון", "all the dictionary keys"],
  values: ["כל הערכים של המילון", "all the dictionary values"],
  items: ["כל זוגות המפתח והערך", "all key and value pairs"],
  sort: ["מיון במקום, הרשימה עצמה משתנה", "sorts in place, the list itself changes"],
  reverse: ["היפוך הסדר במקום", "reverses the order in place"],
  clear: ["ריקון כל התוכן", "empties all content"],
  push: ["הוספת פריט לסוף המערך", "adds an item to the end of the array"],
  shift: ["הוצאת הפריט הראשון", "takes out the first item"],
  unshift: ["הוספת פריט להתחלה", "adds an item at the start"],
  split: ["פיצול טקסט לחלקים", "splits text into parts"],
  join: ["חיבור חלקים לטקסט אחד", "joins parts into one text"],
  strip: ["הסרת רווחים מהקצוות", "removes spaces from the edges"],
  trim: ["הסרת רווחים מהקצוות", "removes spaces from the edges"],
  upper: ["המרה לאותיות גדולות", "converts to uppercase"],
  lower: ["המרה לאותיות קטנות", "converts to lowercase"],
  replace: ["החלפת חלק בטקסט", "replaces a part of the text"],
  startswith: ["בדיקה אם מתחיל כך", "checks whether it starts like this"],
  endswith: ["בדיקה אם מסתיים כך", "checks whether it ends like this"],
  find: ["חיפוש מיקום, מינוס אחד אם לא נמצא", "finds a position, minus one if absent"],
  count: ["ספירת הופעות", "counts occurrences"],
  index: ["מציאת המיקום של הערך", "finds the position of the value"],
  copy: ["עותק, המקור לא נגע", "a copy, the original untouched"],
  setdefault: ["ערך קיים או ברירת מחדל שנשמרת", "existing value or a stored default"],
  union: ["איחוד שני סטים בלי כפילויות", "union of two sets without duplicates"],
  intersection: ["רק מה שמשותף לשני הסטים", "only what both sets share"],
  difference: ["מה שיש כאן ואין בשני", "what is here and not in the other"],
  map: ["הפעלת פעולה על כל פריט", "applies an operation to each item"],
  filter: ["השארת רק מה שעובר את הבדיקה", "keeps only what passes the check"],
  reduce: ["צמצום כל הפריטים לערך אחד", "reduces all items to one value"],
  forEach: ["מעבר על כל פריט", "goes over each item"],
  includes: ["בדיקת חברות", "membership check"],
  slice: ["חיתוך חלק בלי לשנות מקור", "cuts a part without changing the original"],
  splice: ["הסרה והכנסה בתוך המערך", "removes and inserts inside the array"],
  read: ["קריאת תוכן", "reads content"],
  write: ["כתיבת תוכן", "writes content"],
  close: ["סגירה וסיום", "closes and finishes"],
};

function isStructureLine(clean: string): boolean {
  return /^(async\s+)?(def|class|function)\b/.test(clean)
    || /^(for|while|if|elif|else|try|except|finally|with|switch|case|default)\b/.test(clean)
    || /^for\s*\(/.test(clean) || /^foreach\b/.test(clean)
    || /^@\w+/.test(clean);
}

function lineComment(raw: string, langKey: string, lang: L, env?: Map<string, Value>): string | null {
  const clean = splitCodeComment(raw, langKey).code.trim().replace(/;$/, "");
  if (!clean || clean.length < 2) return null;
  const say = (he: string, en: string) => pick(lang, he, en);
  let m: RegExpMatchArray | null;

  // Structure lines first: for / if / def / class and friends.
  if ((m = clean.match(/^(?:async\s+)?def\s+(\w+)\s*\(([^)]*)\)/)))
    return say(`הגדרת פונקציה ${m[1]}: הבלוק המוזח מתחת רץ רק כשקוראים לה`,
               `defines function ${m[1]}: the indented block below runs only when called`);
  if ((m = clean.match(/^class\s+(\w+)(?:\(([^)]*)\))?/)))
    return say(`הגדרת מחלקה ${m[1]}: תבנית לאובייקטים${m[2] ? `, יורשת מ־${m[2]}` : ""}`,
               `defines class ${m[1]}: an object template${m[2] ? `, inheriting from ${m[2]}` : ""}`);
  if ((m = clean.match(/^for\s+([\w,\s]+?)\s+in\s+(.+?):?$/))) {
    const vars = m[1].trim();
    const over = m[2].replace(/:$/, "");
    if (/\.items\(\)$/.test(over))
      return say(`לולאה על המילון: ${vars} מקבלים כל זוג מפתח וערך בתורו`,
                 `loop over the dictionary: ${vars} receive each key and value pair in turn`);
    if (/^range\(/.test(over))
      return say(`לולאה על טווח מספרים: ${vars} מקבל כל מספר בתורו`,
                 `loop over a number range: ${vars} receives each number in turn`);
    if (/^enumerate\(/.test(over))
      return say(`לולאה עם מיקום וערך: ${vars} מקבלים זוג בכל סיבוב`,
                 `loop with position and value: ${vars} receive a pair each round`);
    return say(`לולאה: ${vars} מקבל כל פריט בתורו`, `loop: ${vars} receives each item in turn`);
  }
  if ((m = clean.match(/^for\s*\(\s*(?:const|let|var)?\s*(\w+)\s+(?:of|in)\b/)))
    return say(`לולאה: ${m[1]} מקבל כל פריט בתורו`, `loop: ${m[1]} receives each item in turn`);
  if (/^for\s*\(/.test(clean))
    return say("לולאה עם מונה: התחלה, תנאי המשך ועדכון", "counter loop: start, continue condition and update");
  if (/^foreach\b/.test(clean))
    return say("לולאה על כל פריט באוסף", "loop over each item in the collection");
  if ((m = clean.match(/^while\s+\(?(.+?)\)?\s*:?$/)))
    return say(`לולאה כל עוד ${m[1]} נכון, נבדק מחדש בכל סיבוב`, `loop while ${m[1]} holds, checked again each round`);
  if ((m = clean.match(/^(?:if|elif)\s+\(?(.+?)\)?\s*:?$/)))
    return say(`בדיקת תנאי: הבלוק מתחת רץ רק אם ${m[1]} נכון`, `condition check: the block below runs only if ${m[1]} is true`);
  if (/^else\b/.test(clean))
    return say("רץ כששום תנאי קודם לא התאים", "runs when no earlier condition matched");
  if (/^try\b/.test(clean))
    return say("מנסים: שגיאה כאן תיתפס בבלוק שלמטה", "trying: an error here is caught in the block below");
  if (/^(except|catch)\b/.test(clean))
    return say("כאן מטפלים בשגיאה אם קרתה", "here the error is handled if it happened");
  if (/^finally\b/.test(clean))
    return say("רץ תמיד, גם אם הייתה שגיאה", "always runs, even if there was an error");
  if ((m = clean.match(/^with\s+.+\bas\s+(\w+)/)))
    return say(`פתיחה בטוחה: ${m[1]} נסגר אוטומטית בסוף הבלוק`, `safe opening: ${m[1]} closes automatically at the block end`);
  if (/^with\b/.test(clean) && langKey === "python")
    return say("בלוק with: המשאב נסגר אוטומטית בסוף הבלוק", "with block: the resource closes automatically at the block end");
  if ((m = clean.match(/^@(\w+)/)))
    return say(`דקורטור ${m[1]}: עוטף את ההגדרה שמתחת ומוסיף לה התנהגות`,
               `decorator ${m[1]}: wraps the definition below and adds behavior`);
  if ((m = clean.match(/^return\s*(.*)$/)))
    return m[1]
      ? say(`מחזיר ${m[1]} למי שקרא ומסיים את הפונקציה`, `returns ${m[1]} to the caller and ends the function`)
      : say("מסיים את הפונקציה בלי להחזיר ערך", "ends the function without returning a value");
  if (/^yield\b/.test(clean))
    return say("מחזיר ערך ועוצר כאן עד הבקשה הבאה", "yields a value and pauses here until the next request");
  if (/^(break|continue)\b/.test(clean))
    return say(clean.startsWith("break") ? "יציאה מהלולאה מיד" : "דילוג לסיבוב הבא בלולאה",
               clean.startsWith("break") ? "exits the loop immediately" : "skips to the next loop round");
  if (/^pass\b/.test(clean))
    return say("לא עושה כלום, ממלא מקום ריק", "does nothing, fills an empty spot");
  if (/^(raise|throw)\b/.test(clean))
    return say("זורק שגיאה בכוונה", "raises an error on purpose");
  if ((m = clean.match(/^(?:from\s+([\w.]+)\s+import\s+(.+)|import\s+([\w.]+)(?:\s+as\s+(\w+))?|#include\s*<([\w./]+)>|using\s+([\w.]+)\s*;)/))) {
    const mod = m[1] ?? m[3] ?? m[5] ?? m[6];
    const doc = docFor(langKey, mod) ?? docFor(langKey, mod.split(".")[0]);
    const taken = m[2] ? say(`, לוקחים ממנו ${m[2]}`, `, taking ${m[2]} from it`) : "";
    return doc
      ? `${pick(lang, ...doc).replace(/\.$/, "")}${taken}`
      : say(`ייבוא ${mod}${taken}`, `imports ${mod}${taken}`);
  }
  if ((m = clean.match(/^(?:print|console\.log|System\.out\.print\w*|printf|Console\.Write\w*|echo)\s*\(?\s*(.*)$/))) {
    const arg = m[1].replace(/\)\s*;?$/, "").trim();
    return arg
      ? say(`הדפסה למסך: ${arg.length > 50 ? arg.slice(0, 47) + "..." : arg}`, `prints to the screen: ${arg.length > 50 ? arg.slice(0, 47) + "..." : arg}`)
      : say("הדפסת שורה ריקה למסך", "prints an empty line to the screen");
  }

  // Subscript assignment: person["age"] = 19, fruits[0] = "pear"
  if ((m = clean.match(/^([A-Za-z_]\w*)\s*\[([^\]]+)\]\s*(\+|-|\*|\/)?=(?!=)/))) {
    const [, name, keyExpr, aug] = m;
    const container = env?.get(name);
    if (aug) return say(`עדכון בתוך ${name} לפי הערך הנוכחי`, `updates inside ${name} based on the current value`);
    if (isDict(container)) {
      let key: Value | null = null;
      try { key = evalExpr(keyExpr, env ?? new Map()); } catch { key = null; }
      if (key !== null && dictKey(key) in container)
        return say(`עדכון מפתח קיים ${keyExpr} במילון ${name}`, `updates the existing key ${keyExpr} in dictionary ${name}`);
      if (key !== null)
        return say(`הוספת מפתח חדש ${keyExpr} למילון ${name}`, `adds a new key ${keyExpr} to dictionary ${name}`);
    }
    if (Array.isArray(container))
      return say(`החלפת הפריט במיקום ${keyExpr} ברשימה ${name}`, `replaces the item at position ${keyExpr} in list ${name}`);
    return say(`השמה לתוך ${name} לפי מפתח או מיקום: עדכון אם קיים, הוספה אם לא`,
               `assignment into ${name} by key or position: update if present, add if not`);
  }
  if ((m = clean.match(/^([A-Za-z_$][\w$]*)\.(\w+)\s*=(?!=)/)))
    return say(`השמה למאפיין ${m[2]} של ${m[1]}`, `assigns to property ${m[2]} of ${m[1]}`);
  if ((m = clean.match(/^del\s+(\w+)\s*\[(.+)\]/)))
    return say(`מחיקת ${m[2]} מתוך ${m[1]}`, `deletes ${m[2]} from ${m[1]}`);

  // Method calls: the specific doc for this method, on this receiver
  if ((m = clean.match(/([A-Za-z_$][\w$]*)\.(\w+)\s*\(([^)]*)\)/))) {
    const doc = docFor(langKey, m[2]);
    const short = doc ? pick(lang, ...doc).split(". ")[0] : null;
    if (short)
      return say(
        `${m[2]} על ${m[1]}${m[3].trim() ? ` עם ${m[3].trim()}` : ""}: ${short.replace(/\.$/, "")}`,
        `${m[2]} on ${m[1]}${m[3].trim() ? ` with ${m[3].trim()}` : ""}: ${short.replace(/\.$/, "")}`);
    if (METHOD_COMMENTS[m[2]]) return say(...METHOD_COMMENTS[m[2]]);
  }

  // Assignments, by the shape of the right-hand side
  const assign = splitAssignment(clean.replace(/^(?:const|let|var)\s+/, ""));
  if (assign && /^[A-Za-z_$][\w$]*$/.test(assign.lhs)) {
    const name = assign.lhs;
    const rhs = assign.rhs;
    if (assign.op !== "=")
      return say(`עדכון: ${name} משתנה לפי הערך הנוכחי שלו`, `update: ${name} changes based on its current value`);
    if (/^\{\s*\}$/.test(rhs) || /^\{[^}]*:[^}]*\}/.test(rhs) || /^dict\(/.test(rhs))
      return say(`מילון ${name}: ערכים תחת מפתחות עם שמות`, `dictionary ${name}: values under named keys`);
    if (/^\{/.test(rhs) || /^set\(/.test(rhs))
      return say(`סט ${name}: ערכים ייחודיים, כפילויות נעלמות`, `set ${name}: unique values, duplicates disappear`);
    if (/^\[/.test(rhs) && /\bfor\b/.test(rhs))
      return say(`רשימה ${name} שנבנית בלולאה קצרה`, `list ${name} built in a short loop`);
    if (/^\[/.test(rhs) || /^list\(/.test(rhs))
      return say(`רשימה ${name}: אוסף מסודר עם מיקומים`, `list ${name}: an ordered collection with positions`);
    if (/^\(.*,.+\)$/.test(rhs) || /^tuple\(/.test(rhs))
      return say(`טאפל ${name}: רצף קבוע שלא משתנה`, `tuple ${name}: a fixed sequence that does not change`);
    if (/^f["']/.test(rhs) || /^`/.test(rhs))
      return say(`מחרוזת ${name} עם ערכים בתוכה`, `string ${name} with values inside`);
    if (/^"[^"]*"$/.test(rhs) || /^'[^']*'$/.test(rhs))
      return say(`מחרוזת ${name}: טקסט במרכאות`, `string ${name}: text in quotes`);
    if (/^-?\d+$/.test(rhs))
      return say(`משתנה ${name} עם מספר שלם`, `variable ${name} with a whole number`);
    if (/^-?\d+\.\d+$/.test(rhs))
      return say(`משתנה ${name} עם מספר עשרוני`, `variable ${name} with a decimal number`);
    if (/^(True|False|true|false)$/.test(rhs))
      return say(`משתנה ${name} של אמת או שקר`, `variable ${name} holding true or false`);
    if (/^input\(/.test(rhs))
      return say(`${name} מקבל קלט מהמשתמש, תמיד כטקסט`, `${name} receives user input, always as text`);
    if (/^lambda\b/.test(rhs) || /=>/.test(rhs))
      return say(`פונקציה קצרה בשם ${name}`, `a short function named ${name}`);
    return say(`${name} מקבל ${describeExpr(rhs, lang)}`, `${name} receives ${describeExpr(rhs, lang)}`);
  }
  if ((m = clean.match(/^([\w,\s]+?)\s*=(?!=)/)) && m[1].includes(","))
    return say("פירוק לכמה משתנים בשורה אחת", "unpacking into several variables in one line");
  if ((m = clean.match(/^(?:const|let|var)\s+([A-Za-z_$][\w$]*)/)))
    return say(`הגדרת משתנה ${m[1]}`, `defines variable ${m[1]}`);
  if ((m = clean.match(/^([A-Za-z_]\w*)\s*\(([^)]*)\)/))) {
    const doc = docFor(langKey, m[1]);
    const short = doc ? pick(lang, ...doc).split(". ")[0].replace(/\.$/, "") : null;
    return short
      ? say(`${m[1]}${m[2].trim() ? ` עם ${m[2].trim()}` : ""}: ${short}`, `${m[1]}${m[2].trim() ? ` with ${m[2].trim()}` : ""}: ${short}`)
      : say(`קריאה ל־${m[1]}${m[2].trim() ? ` עם ${m[2].trim()}` : ""}`, `calls ${m[1]}${m[2].trim() ? ` with ${m[2].trim()}` : ""}`);
  }
  if ((m = clean.match(/^(?:public|private|protected|static|final|const|\s)*([A-Z]\w*|int|double|float|long|char|bool|boolean|var|auto|string|void)\s+(\w+)\s*(?:=|;|\()/))) {
    if (m[2] === "main")
      return say("main: מכאן התוכנית מתחילה לרוץ", "main: the program starts running here");
    const rhs = clean.includes("=") ? clean.slice(clean.indexOf("=") + 1).replace(/;$/, "").trim() : "";
    return rhs
      ? say(`${m[2]} מטיפוס ${m[1]} מתחיל עם ${describeExpr(rhs, lang)}`, `${m[2]} of type ${m[1]} starts with ${describeExpr(rhs, lang)}`)
      : say(`הגדרת ${m[2]} מטיפוס ${m[1]}`, `defines ${m[2]} of type ${m[1]}`);
  }
  if (/^\}\s*(else|catch|finally)?/.test(clean))
    return say("סגירת הבלוק", "closes the block");
  return null;
}

function annotate(code: string, lines: string[], langKey: string, lang: L, addGenerated = true): string {
  const [marker, closing] = COMMENT_MARKER[langKey] ?? ["//", ""];
  const localizeOnly = ["html", "css", "sql", "yaml"].includes(langKey);
  const env = new Map<string, Value>();
  let added = 0;
  let inBlockComment = false;
  let inScript = false;
  return lines.map((raw, i) => {
    const trimmed = raw.trim();
    const scriptLine = langKey === "html" && inScript && !trimmed.startsWith("</script");
    if (langKey === "html" && /^<script[\s>]/.test(trimmed)) inScript = true;
    if (langKey === "html" && trimmed.startsWith("</script")) inScript = false;
    const lineMarker = scriptLine ? "//" : marker;
    const lineClosing = scriptLine ? "" : closing;
    // Continuation of a /* ... */ block comment
    if (inBlockComment) {
      const end = trimmed.includes("*/");
      const text = trimmed.replace(/^\*\s?/, "").replace(/\*\/\s*$/, "");
      if (end) inBlockComment = false;
      const translated = translateComment(text, lang);
      if (!translated || translated === text) return raw;
      const indent = raw.slice(0, raw.length - raw.trimStart().length);
      return `${indent}* ${translated}${end ? " */" : ""}`;
    }
    const { code: codePart, comment } = splitCodeComment(raw, langKey);
    const clean = codePart.trim();
    let result = raw;
    if (comment !== null) {
      if (marker === "/*" && !raw.includes("*/")) inBlockComment = true;
      const translated = translateComment(comment, lang);
      if (translated !== null && translated !== comment) {
        result = clean
          ? `${codePart}  ${lineMarker} ${translated}${lineClosing}`
          : `${raw.slice(0, raw.length - raw.trimStart().length)}${lineMarker} ${translated}${lineClosing}`;
      } else if (translated === null) {
        // Never show a comment in the wrong language: explain the line instead.
        const generated = clean ? lineComment(codePart, langKey, lang, env) : null;
        const nextCode = lines.slice(i + 1).find((l) => l.trim() && !splitCodeComment(l, langKey).comment);
        const header = !clean && nextCode ? lineComment(nextCode, langKey, lang, env) : null;
        const replacement = generated ?? header;
        if (replacement) {
          result = clean
            ? `${codePart}  ${lineMarker} ${replacement}${lineClosing}`
            : `${raw.slice(0, raw.length - raw.trimStart().length)}${lineMarker} ${replacement}${lineClosing}`;
        } else if (clean) {
          result = codePart;
        } else {
          result = "";
        }
      }
    } else if (addGenerated && (!localizeOnly || scriptLine) && clean) {
      const structure = isStructureLine(clean);
      if (structure || added < 40) {
        const generated = lineComment(raw, langKey, lang, env);
        if (generated) {
          if (!structure) added++;
          result = `${raw.replace(/\s+$/, "")}  ${lineMarker} ${generated}${lineClosing}`;
        }
      }
    }
    // Keep the trace environment current so subscript comments know
    // whether a key already exists (update) or is new (add).
    const indent = raw.length - raw.trimStart().length;
    if (indent === 0) applyStatement(raw, env, langKey);
    return result;
  }).join("\n");
}

/** Existing comments translated to the display language, nothing added. */
export function localizeCodeComments(code: string, language: string, lang: L): string {
  const langKey = normalizeLang(language);
  return annotate(code, code.split("\n"), langKey, lang, false);
}

/* ---------- variant and counter-example ---------- */

function buildVariant(code: string, lines: string[], langKey: string, lang: L): LearningGuide["variant"] {
  if (langKey !== "python" && langKey !== "javascript") return undefined;
  const assignments = findAssignments(lines, langKey).filter((a) => a.indent === 0 && !a.augmented);
  for (const a of assignments) {
    const numMatch = a.expr.match(/^-?\d+(?:\.\d+)?$/);
    const strMatch = a.expr.match(/^"([^"]*)"$|^'([^']*)'$/);
    if (!numMatch && !strMatch) continue;
    const oldVal = a.expr;
    const newVal = numMatch ? String(parseFloat(a.expr) + 10) : `"${(strMatch![1] ?? strMatch![2])}!"`;
    const newLines = [...lines];
    newLines[a.line - 1] = lines[a.line - 1].replace(oldVal, newVal);
    const hasControlFlow = lines.some((l) => /^\s*(for|while|if|elif|def|function|class)\b/.test(l));
    const before = hasControlFlow ? [] : simulatePrints(lines, langKey, new Map());
    const after = hasControlFlow ? [] : simulatePrints(newLines, langKey, new Map());
    const finalVal = newVal;
    const changed = before.join("\n") !== after.join("\n") && after.length > 0;
    return {
      title: pick(lang, `מה קורה אם משנים את ${a.name}`, `What happens if we change ${a.name}`),
      code: newLines[a.line - 1].trim(),
      result: changed
        ? pick(lang,
            `שורה ${a.line}: ${a.name} מתחיל כ־${finalVal} במקום ${oldVal}. הפלט משתנה מ־"${before.join(" / ")}" ל־"${after.join(" / ")}". כל שאר הקוד נשאר זהה, וזו בדיוק הסיבה לשמור ערך במשתנה אחד.`,
            `Line ${a.line}: ${a.name} now starts as ${finalVal} instead of ${oldVal}. The output changes from "${before.join(" / ")}" to "${after.join(" / ")}". Everything else stays identical, which is exactly why a value lives in one variable.`)
        : pick(lang,
            `שורה ${a.line}: ${a.name} יהיה ${finalVal} במקום ${oldVal}. נסה להריץ ולראות אילו שורות בהמשך מושפעות מהשינוי ואילו לא.`,
            `Line ${a.line}: ${a.name} becomes ${finalVal} instead of ${oldVal}. Run it and see which later lines are affected and which are not.`),
    };
  }
  return undefined;
}

function buildCounter(lines: string[], langKey: string, lang: L, names: GuideName[]): LearningGuide["counter"] {
  const varName = names.find((n) => n.kind.includes("משתנה") || n.kind === "variable");
  if (langKey === "python" && varName) {
    return {
      title: pick(lang, "דוגמה נגדית: שם שלא קיים", "Counter-example: a name that does not exist"),
      code: `print(${varName.name}_typo)`,
      result: pick(lang,
        `Python יזרוק NameError כי ${varName.name}_typo מעולם לא הוגדר. שמות חייבים להיות זהים בדיוק להגדרה, כולל אותיות גדולות וקטנות. כשרואים NameError, קודם בודקים איות של השם.`,
        `Python raises NameError because ${varName.name}_typo was never defined. Names must match the definition exactly, including case. When you see NameError, check the spelling first.`),
    };
  }
  if (langKey === "javascript" && varName) {
    return {
      title: pick(lang, "דוגמה נגדית: שם שלא קיים", "Counter-example: a name that does not exist"),
      code: `console.log(${varName.name}Typo);`,
      result: pick(lang,
        `JavaScript יזרוק ReferenceError כי ${varName.name}Typo לא הוגדר. שמות חייבים להיות זהים בדיוק להגדרה.`,
        `JavaScript throws ReferenceError because ${varName.name}Typo was never defined. Names must match the definition exactly.`),
    };
  }
  const stringLine = lines.findIndex((l) => /"[^"]+"/.test(l));
  if (stringLine >= 0 && ["java", "cpp", "c", "csharp"].includes(langKey)) {
    const broken = lines[stringLine].trim().replace(/;\s*$/, "");
    return {
      title: pick(lang, "דוגמה נגדית: בלי נקודה פסיק", "Counter-example: without the semicolon"),
      code: broken,
      result: pick(lang,
        `בשפה הזו כל הוראה מסתיימת בנקודה פסיק. בלעדיה המהדר לא יודע היכן ההוראה נגמרת ומדווח על שגיאה, לרוב בשורה הבאה.`,
        `In this language every statement ends with a semicolon. Without it the compiler cannot tell where the statement ends and reports an error, often on the next line.`),
    };
  }
  if (langKey === "html") {
    return {
      title: pick(lang, "דוגמה נגדית: תגית לא סגורה", "Counter-example: an unclosed tag"),
      code: "<p>טקסט בלי סגירה\n<h2>כותרת</h2>",
      result: pick(lang,
        "בלי </p> הדפדפן מנחש היכן הפסקה נגמרת, ולפעמים המבנה והעיצוב נשברים במקומות לא צפויים.",
        "Without </p> the browser guesses where the paragraph ends, and structure and styling sometimes break in unexpected places."),
    };
  }
  if (langKey === "sql") {
    return {
      title: pick(lang, "דוגמה נגדית: מחיקה בלי WHERE", "Counter-example: deleting without WHERE"),
      code: "DELETE FROM users;",
      result: pick(lang,
        "בלי WHERE נמחקות כל השורות בטבלה. לפני UPDATE או DELETE תמיד מריצים SELECT עם אותו WHERE כדי לראות מה ייפגע.",
        "Without WHERE every row in the table is deleted. Before UPDATE or DELETE, always run a SELECT with the same WHERE to see what will be affected."),
    };
  }
  return undefined;
}

/* ---------- main entry ---------- */

const guideCache = new Map<string, LearningGuide>();
export function buildLearningGuide(
  code: string,
  language: string,
  lang: L,
  context?: { title?: string; description?: string; steps?: string[] },
): LearningGuide {
  // Each code box asks twice (annotated code + layers); build once.
  const cacheKey = `${lang}\n${language}\n${context?.title ?? ""}\n${context?.description ?? ""}\n${(context?.steps ?? []).join("\n")}\n${code}`;
  const cached = guideCache.get(cacheKey);
  if (cached) return cached;
  const built = buildLearningGuideUncached(code, language, lang, context);
  if (guideCache.size > 400) guideCache.clear();
  guideCache.set(cacheKey, built);
  return built;
}

function buildLearningGuideUncached(
  code: string,
  language: string,
  lang: L,
  context?: { title?: string; description?: string; steps?: string[] },
): LearningGuide {
  const langKey = normalizeLang(language);
  const lines = code.split("\n");
  const names = extractNames(code, lines, langKey, lang);
  const parts = extractParts(lines, langKey, lang);
  const why = extractWhy(lines, langKey, lang);
  const { rows: trace } = traceAssignments(lines, langKey);
  const variant = buildVariant(code, lines, langKey, lang);
  const counter = buildCounter(lines, langKey, lang, names);

  const haystack = `${code}\n${context?.title ?? ""}\n${context?.description ?? ""}\n${(context?.steps ?? []).join("\n")}`;
  const terms: GuideTerm[] = [];
  for (const [key, pattern] of TERM_PATTERNS) {
    if (!pattern.test(haystack)) continue;
    const def = TERMS[key];
    if (!def) continue;
    const lineIdx = lines.findIndex((l) => pattern.test(l));
    terms.push({
      term: key,
      line: lineIdx === -1 ? lines.length + 1 : lineIdx + 1,
      definition: pick(lang, def.he, def.en),
      href: def.href,
      linkLabel: pick(lang, def.labelHe, def.labelEn),
    });
  }
  terms.sort((a, b) => a.line - b.line);

  let check: LearningGuide["check"];
  const firstVar = names.find((n) => n.kind.includes("משתנה") || n.kind === "variable");
  const firstFunc = names.find((n) => n.kind.includes("פונקציה") || n.kind === "function");
  const traced = trace[trace.length - 1];
  if (traced && trace.length >= 2) {
    check = {
      question: pick(lang,
        `בלי להריץ: מה הערך של ${traced.name} אחרי שורה ${traced.line}?`,
        `Without running it: what is the value of ${traced.name} after line ${traced.line}?`),
      answer: pick(lang,
        `${traced.name} שווה ${traced.value}. עקוב אחרי ההשמות לפי הסדר בטבלת המעקב, כל שורה משתמשת בערכים של השורות שלפניה.`,
        `${traced.name} equals ${traced.value}. Follow the assignments in order in the trace table, each line uses values from the lines before it.`),
    };
  } else if (firstVar && firstFunc) {
    check = {
      question: pick(lang,
        `מי מהשמות הוא משתנה ומי פונקציה: ${firstVar.name} או ${firstFunc.name}? איך יודעים?`,
        `Which name is a variable and which is a function: ${firstVar.name} or ${firstFunc.name}? How can you tell?`),
      answer: pick(lang,
        `${firstVar.name} הוא משתנה, הוא קיבל ערך בהשמה בשורה ${firstVar.line}. ${firstFunc.name} היא פונקציה, קוראים לה עם סוגריים. הסוגריים הם הסימן לקריאה לפונקציה.`,
        `${firstVar.name} is a variable, it received a value by assignment on line ${firstVar.line}. ${firstFunc.name} is a function, called with parentheses. Parentheses are the sign of a function call.`),
    };
  } else if (firstFunc) {
    check = {
      question: pick(lang,
        `השם ${firstFunc.name}: משתנה, פונקציה או מילת מפתח? איך יודעים?`,
        `The name ${firstFunc.name}: variable, function or keyword? How can you tell?`),
      answer: pick(lang,
        `${firstFunc.name} היא פונקציה, ${firstFunc.origin}, שורה ${firstFunc.line}. קוראים לה עם סוגריים, וזה הסימן שמבדיל פונקציה ממשתנה.`,
        `${firstFunc.name} is a function, ${firstFunc.origin}, line ${firstFunc.line}. It is called with parentheses, the sign that separates a function from a variable.`),
    };
  } else if (firstVar) {
    check = {
      question: pick(lang,
        `השם ${firstVar.name}: משתנה, פונקציה או מילת מפתח? מאיפה הוא הגיע?`,
        `The name ${firstVar.name}: variable, function or keyword? Where did it come from?`),
      answer: pick(lang,
        `${firstVar.name} הוא ${firstVar.kind}. ${firstVar.origin}, שורה ${firstVar.line}.`,
        `${firstVar.name} is a ${firstVar.kind}. ${firstVar.origin}, line ${firstVar.line}.`),
    };
  }

  const searchText = [
    ...names.map((n) => `${n.name} ${n.kind} ${n.meaning}`),
    ...parts.map((p) => `${p.title} ${p.rows.flat().join(" ")} ${p.note}`),
    ...why.map((w) => `${w.title} ${w.what} ${w.why} ${w.alternative} ${w.mistake}`),
    ...terms.map((t) => `${t.term} ${t.definition}`),
    variant?.result ?? "",
    counter?.result ?? "",
    check?.question ?? "",
  ].join(" ");

  return {
    names,
    parts,
    why,
    trace,
    variant,
    counter,
    terms,
    check,
    annotatedCode: annotate(code, lines, langKey, lang),
    searchText,
  };
}

/** Search text for a snippet in both languages, without rendering. Cached per snippet. */
const searchCache = new Map<string, string>();
export function guideSearchText(code: string, language: string, context?: { title?: string; description?: string }): string {
  const key = `${language}\n${code}`;
  const hit = searchCache.get(key);
  if (hit) return hit;
  const text = `${buildLearningGuide(code, language, "he", context).searchText} ${buildLearningGuide(code, language, "en", context).searchText}`;
  searchCache.set(key, text);
  return text;
}

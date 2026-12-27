import { normalizeLang } from "@/components/CodeBlock";
import type { UiLanguage } from "@/lib/i18n";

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
  meaning: string;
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
export interface GuideTerm {
  term: string;
  definition: string;
  href: string;
  linkLabel: string;
}
export interface LearningGuide {
  names: GuideName[];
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

type Value = number | string | boolean | null | Value[] | { [k: string]: Value };

function formatValue(v: Value): string {
  if (v === null) return "None";
  if (typeof v === "boolean") return v ? "True" : "False";
  if (typeof v === "string") return `"${v}"`;
  if (Array.isArray(v)) return `[${v.map(formatValue).join(", ")}]`;
  if (typeof v === "object")
    return `{${Object.entries(v).map(([k, val]) => `"${k}": ${formatValue(val)}`).join(", ")}}`;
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
    else if ((m = rest.match(/^(?:\/\/|\*\*|==|!=|<=|>=|&&|\|\||[+\-*/%<>()[\]{},:.])/))) tokens.push(m[0]);
    else throw new EvalError(`bad token ${rest[0]}`);
    i += m[0].length;
  }
  return tokens;
}

function evalExpr(expr: string, env: Map<string, Value>): Value {
  const tokens = tokenizeExpr(expr.trim().replace(/;$/, ""));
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
    let left = parseAdd();
    while (["==", "!=", "<", ">", "<=", ">="].includes(peek())) {
      const op = next(); const r = parseAdd();
      if (op === "==") left = JSON.stringify(left) === JSON.stringify(r);
      else if (op === "!=") left = JSON.stringify(left) !== JSON.stringify(r);
      else if (typeof left === "number" && typeof r === "number")
        left = op === "<" ? left < r : op === ">" ? left > r : op === "<=" ? left <= r : left >= r;
      else throw new EvalError("cmp");
    }
    return left;
  }
  function parseAdd(): Value {
    let left = parseMul();
    while (peek() === "+" || peek() === "-") {
      const op = next(); const r = parseMul();
      if (op === "+" && typeof left === "string" && typeof r === "string") left = left + r;
      else if (op === "+" && Array.isArray(left) && Array.isArray(r)) left = [...left, ...r];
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
          if (typeof v === "string" || Array.isArray(v)) {
            const s = typeof start === "number" ? start : undefined;
            const e = typeof end === "number" ? end : undefined;
            v = (v as string).slice(s, e) as Value;
          } else throw new EvalError("slice");
        } else if (Array.isArray(v) || typeof v === "string") {
          const idx = typeof start === "number" ? (start < 0 ? v.length + start : start) : -1;
          if (idx < 0 || idx >= v.length) throw new EvalError("range");
          v = (v as Value[])[idx];
        } else if (v && typeof v === "object" && typeof start === "string") {
          if (!(start in v)) throw new EvalError("key");
          v = (v as Record<string, Value>)[start];
        } else throw new EvalError("index2");
      } else if (peek() === ".") {
        next(); const attr = next();
        if (attr === "__name__" && typeof v === "string") { /* type name marker */ }
        else if (attr === "length" && (Array.isArray(v) || typeof v === "string")) v = v.length;
        else throw new EvalError("attr");
      } else break;
    }
    return v;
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
      const v = parseOr();
      if (peek() === ",") { const items = [v]; while (peek() === ",") { next(); if (peek() === ")") break; items.push(parseOr()); } if (next() !== ")") throw new EvalError("tuple"); return items; }
      if (next() !== ")") throw new EvalError("paren");
      return v;
    }
    if (tok === "[") {
      const items: Value[] = [];
      if (peek() !== "]") { items.push(parseOr()); while (peek() === ",") { next(); if (peek() === "]") break; items.push(parseOr()); } }
      if (next() !== "]") throw new EvalError("list");
      return items;
    }
    if (tok === "{") {
      const obj: Record<string, Value> = {}; const setItems: Value[] = []; let isDict = false;
      if (peek() !== "}") {
        for (;;) {
          const k = parseOr();
          if (peek() === ":") { isDict = true; next(); const val = parseOr(); obj[String(k)] = val; }
          else setItems.push(k);
          if (peek() === ",") { next(); if (peek() === "}") break; continue; }
          break;
        }
      }
      if (next() !== "}") throw new EvalError("dict");
      return isDict ? obj : setItems;
    }
    if (tok === "True" || tok === "true") return true;
    if (tok === "False" || tok === "false") return false;
    if (tok === "None" || tok === "null" || tok === "undefined") return null;
    if (/^[A-Za-z_$]/.test(tok)) {
      if (peek() === "(") {
        next();
        const args: Value[] = [];
        if (peek() !== ")") { args.push(parseOr()); while (peek() === ",") { next(); args.push(parseOr()); } }
        if (next() !== ")") throw new EvalError("call");
        return callBuiltin(tok, args);
      }
      if (env.has(tok)) return env.get(tok)!;
      throw new EvalError(`unknown ${tok}`);
    }
    throw new EvalError(`atom ${tok}`);
  }
  function truthy(v: Value): boolean {
    return !(v === null || v === false || v === 0 || v === "" || (Array.isArray(v) && v.length === 0));
  }
  function callBuiltin(name: string, args: Value[]): Value {
    switch (name) {
      case "len": { const a = args[0]; if (typeof a === "string" || Array.isArray(a)) return a.length; if (a && typeof a === "object") return Object.keys(a).length; break; }
      case "int": { const a = args[0]; if (typeof a === "number") return Math.trunc(a); if (typeof a === "string" && /^-?\d+$/.test(a.trim())) return parseInt(a, 10); if (typeof a === "boolean") return a ? 1 : 0; break; }
      case "float": { const a = args[0]; if (typeof a === "number") return a; if (typeof a === "string" && !Number.isNaN(parseFloat(a))) return parseFloat(a); break; }
      case "str": { const a = args[0]; return typeof a === "string" ? a : formatValue(a).replace(/^"|"$/g, ""); }
      case "abs": if (typeof args[0] === "number") return Math.abs(args[0]); break;
      case "round": if (typeof args[0] === "number") return Math.round(args[0]); break;
      case "sum": if (Array.isArray(args[0])) return (args[0] as number[]).reduce((s, x) => s + (typeof x === "number" ? x : 0), 0); break;
      case "min": case "max": {
        const arr = Array.isArray(args[0]) ? (args[0] as number[]) : (args as number[]);
        if (arr.every((x) => typeof x === "number")) return name === "min" ? Math.min(...arr) : Math.max(...arr);
        break;
      }
      case "sorted": if (Array.isArray(args[0])) return [...args[0]].sort((a, b) => (typeof a === "number" && typeof b === "number" ? a - b : String(a).localeCompare(String(b)))); break;
      case "list": if (Array.isArray(args[0])) return [...args[0]]; if (typeof args[0] === "string") return args[0].split(""); break;
      case "type": { const a = args[0]; return a === null ? "NoneType" : Array.isArray(a) ? "list" : typeof a === "object" ? "dict" : typeof a === "boolean" ? "bool" : typeof a === "number" ? (Number.isInteger(a) ? "int" : "float") : "str"; }
      case "bool": return truthy(args[0]);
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

function traceAssignments(lines: string[], langKey: string): { rows: GuideTraceRow[]; env: Map<string, Value> } {
  const env = new Map<string, Value>();
  const rows: GuideTraceRow[] = [];
  for (const a of findAssignments(lines, langKey)) {
    if (a.indent > 0) continue;
    try {
      let value: Value;
      if (a.augmented) {
        if (!env.has(a.name)) continue;
        value = evalExpr(`${a.name} ${a.augmented} (${a.expr})`, env);
      } else {
        value = evalExpr(a.expr, env);
      }
      env.set(a.name, value);
      rows.push({ line: a.line, name: a.name, value: formatValue(value) });
    } catch {
      /* not safely evaluable, skip honestly */
    }
  }
  return { rows: rows.slice(0, 14), env };
}

function simulatePrints(lines: string[], langKey: string, env: Map<string, Value>): string[] {
  const out: string[] = [];
  const local = new Map(env);
  lines.forEach((raw) => {
    const indent = raw.length - raw.trimStart().length;
    if (indent > 0) return;
    const assign = findAssignments([raw], langKey)[0];
    if (assign) {
      try {
        const v = assign.augmented && local.has(assign.name)
          ? evalExpr(`${assign.name} ${assign.augmented} (${assign.expr})`, local)
          : evalExpr(assign.expr, local);
        local.set(assign.name, v);
      } catch { /* ignore */ }
      return;
    }
    const m = raw.trim().match(/^(?:print|console\.log)\((.*)\)\s*;?$/);
    if (m) {
      try {
        const parts = splitArgs(m[1]).map((arg) => {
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

function extractNames(code: string, lines: string[], langKey: string, lang: L): GuideName[] {
  const found = new Map<string, GuideName>();
  const add = (name: string, kind: string, origin: [string, string], line: number, meaning: [string, string]) => {
    if (!found.has(name))
      found.set(name, { name, kind: pick(lang, ...KIND_LABEL[kind] ?? [kind, kind]), origin: pick(lang, ...origin), line, meaning: pick(lang, ...meaning) });
  };
  const ours: [string, string] = ["אנחנו הגדרנו אותו בקוד הזה", "defined by us in this code"];
  const languageGives: [string, string] = ["השפה נותנת אותו, לא הגדרנו אותו", "provided by the language, we did not define it"];

  lines.forEach((raw, i) => {
    const lineNo = i + 1;
    const clean = stripStringsAndComments(raw, langKey);
    let m: RegExpMatchArray | null;
    if (langKey === "html") {
      for (const tag of raw.matchAll(/<\/?([a-zA-Z][\w-]*)/g))
        add(tag[1], "tag", languageGives, lineNo, ["תגית שמגדירה מבנה בדף, נפתחת ונסגרת", "a tag defining page structure, opened and closed"]);
      for (const attr of raw.matchAll(/\s([a-zA-Z-]+)=/g))
        add(attr[1], "attribute", languageGives, lineNo, ["מאפיין שנותן לתגית מידע נוסף", "an attribute giving the tag extra information"]);
      return;
    }
    if (langKey === "css") {
      if ((m = clean.match(/^\s*([.#][\w-]+|[a-zA-Z][\w-]*)\s*\{/)))
        add(m[1], "selector", ours, lineNo, ["בורר: אומר על אילו אלמנטים הכללים חלים", "selector: says which elements the rules apply to"]);
      if ((m = clean.match(/^\s*([a-z-]+)\s*:/)))
        add(m[1], "property", languageGives, lineNo, ["מאפיין עיצוב, הערך אחרי הנקודתיים הוא הבחירה שלנו", "a styling property, the value after the colon is our choice"]);
      return;
    }
    if (langKey === "sql") {
      for (const kw of KEYWORDS.sql) {
        if (new RegExp(`\\b${kw}\\b`, "i").test(clean))
          add(kw, "keyword", languageGives, lineNo, ["מילת מפתח של SQL, אי אפשר להשתמש בה כשם שלנו", "an SQL keyword, cannot be used as our own name"]);
      }
      if ((m = clean.match(/\b(?:FROM|JOIN|INTO|UPDATE|TABLE)\s+([A-Za-z_]\w*)/i)))
        add(m[1], "table", ours, lineNo, ["שם טבלה במסד הנתונים, מישהו יצר אותה קודם", "a database table name, someone created it earlier"]);
      return;
    }
    if (langKey === "shell") {
      const first = clean.trim().split(/\s+/)[0]?.replace(/^\$\s*/, "");
      if (first && /^[a-z][\w.-]*$/.test(first) && !KEYWORDS.shell.includes(first)) {
        const known = BUILTINS.shell[first];
        add(first, "command", languageGives, lineNo, known ?? ["פקודה שרצה בטרמינל", "a command that runs in the terminal"]);
      }
      for (const v of clean.matchAll(/\$([A-Za-z_]\w*)/g))
        add("$" + v[1], "variable", ours, lineNo, ["משתנה סביבה או משתנה שהגדרנו, הסימן $ קורא את הערך", "an environment or our own variable, $ reads its value"]);
      if ((m = clean.match(/^\s*([A-Za-z_]\w*)=/)))
        add(m[1], "variable", ours, lineNo, ["משתנה שהגדרנו, בלי רווחים סביב השווה", "a variable we defined, no spaces around the equals"]);
    }
    // Definitions we wrote
    if ((m = clean.match(/\bdef\s+([A-Za-z_]\w*)\s*\(([^)]*)\)/)) || (m = clean.match(/\bfunction\s+([A-Za-z_$][\w$]*)\s*\(([^)]*)\)/))) {
      add(m[1], "function", ours, lineNo, ["פונקציה שהגדרנו, קוראים לה עם סוגריים", "a function we defined, called with parentheses"]);
      m[2].split(",").map((p) => p.trim().split(/[:=]/)[0].trim()).filter((p) => /^[A-Za-z_$][\w$]*$/.test(p) && p !== "self")
        .forEach((p) => add(p, "parameter", ours, lineNo, ["קלט שהפונקציה מקבלת מבחוץ, הערך נקבע בקריאה", "input the function receives from outside, set at call time"]));
    }
    if ((m = clean.match(/\bclass\s+([A-Za-z_]\w*)/)))
      add(m[1], "class", ours, lineNo, ["מחלקה שהגדרנו, תבנית ליצירת אובייקטים", "a class we defined, a template for objects"]);
    if ((m = clean.match(/^\s*(?:import|from)\s+([A-Za-z_][\w.]*)/)) || (m = clean.match(/\busing\s+([A-Za-z_][\w.]*)\s*;/)) || (m = clean.match(/#include\s*<([\w.]+)>/)))
      add(m[1], "module", languageGives, lineNo, ["מודול או ספרייה שמייבאים כדי להשתמש במה שיש בהם", "a module or library imported to use what is inside"]);
    if (langKey === "python" && (m = clean.match(/^\s*for\s+([A-Za-z_][\w, ]*?)\s+in\b/)))
      m[1].split(",").map((x) => x.trim()).filter(Boolean).forEach((v) =>
        add(v, "variable", ours, lineNo, ["משתנה לולאה, בכל סיבוב הוא מקבל את הפריט הבא", "loop variable, receives the next item each round"]));
    if ((langKey === "javascript") && (m = clean.match(/\b(?:const|let|var)\s+([A-Za-z_$][\w$]*)\s*=\s*(?:\(|function|async)/)))
      add(m[1], "function", ours, lineNo, ["פונקציה ששמרנו במשתנה, קוראים לה כמו פונקציה רגילה", "a function stored in a variable, called like a normal function"]);
  });

  for (const a of findAssignments(lines, langKey))
    add(a.name, "variable", ours, a.line, ["משתנה שהגדרנו, השם מצביע על הערך שבצד ימין של השווה", "a variable we defined, the name points at the value right of the equals"]);

  // Typed declarations in Java / C / C++ / C#
  if (["java", "cpp", "c", "csharp"].includes(langKey)) {
    lines.forEach((raw, i) => {
      const clean = stripStringsAndComments(raw, langKey);
      let m: RegExpMatchArray | null;
      if ((m = clean.match(/^\s*(?:public|private|protected|static|final|const|\s)*([A-Z]\w*(?:<[^>]+>)?|int|double|float|long|short|char|bool|boolean|var|auto|string)\s+([A-Za-z_]\w*)\s*(?:=|;|\()/))) {
        const isMethod = clean.includes(`${m[2]}(`) && /\)\s*\{?\s*$/.test(clean.trim());
        add(m[2], isMethod ? "method" : "variable", ours, i + 1,
          isMethod ? ["מתודה שהגדרנו בתוך מחלקה", "a method we defined inside a class"]
                   : ["משתנה שהגדרנו עם טיפוס מפורש לפני השם", "a variable we defined with an explicit type before the name"]);
        if (/^[A-Z]/.test(m[1])) add(m[1].replace(/<.*>/, ""), "type", languageGives, i + 1, ["טיפוס, אומר איזה סוג ערך המשתנה מחזיק", "a type, says what kind of value the variable holds"]);
      }
    });
  }

  // Built-ins and keywords that actually appear
  const builtins = BUILTINS[langKey] ?? {};
  lines.forEach((raw, i) => {
    const clean = stripStringsAndComments(raw, langKey);
    for (const [name, meaning] of Object.entries(builtins)) {
      if (new RegExp(`\\b${name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\b`).test(clean) && !found.has(name))
        add(name, name[0] === name[0].toUpperCase() && langKey !== "python" ? "type" : "builtin", languageGives, i + 1, meaning);
    }
    for (const kw of KEYWORDS[langKey] ?? []) {
      if (new RegExp(`\\b${kw}\\b`).test(clean) && !found.has(kw))
        add(kw, "keyword", languageGives, i + 1, ["מילה שמורה של השפה, יש לה משמעות קבועה ואי אפשר לקרוא למשתנה ככה", "a reserved word of the language with fixed meaning, cannot name a variable this"]);
    }
    // Called names we did not define: library or object methods
    for (const call of clean.matchAll(/(?:\.|\b)([A-Za-z_]\w*)\s*\(/g)) {
      const name = call[1];
      if (!found.has(name) && !(KEYWORDS[langKey] ?? []).includes(name))
        add(name, clean.includes(`.${name}(`) ? "method" : "function", languageGives, i + 1,
          clean.includes(`.${name}(`)
            ? ["מתודה של האובייקט שלפני הנקודה, לא הגדרנו אותה כאן", "a method of the object before the dot, not defined here"]
            : ["פונקציה שלא הוגדרה בקטע הזה, מגיעה מספרייה או מקוד אחר", "a function not defined in this snippet, comes from a library or other code"]);
    }
  });

  const order = (n: GuideName) => {
    const kindHe = n.kind;
    if (kindHe.includes("משתנה") || kindHe === "variable") return 0;
    if (kindHe.includes("פונקציה") || kindHe === "function") return 1;
    if (kindHe.includes("מחלקה") || kindHe === "class") return 2;
    if (kindHe.includes("מובנה") || kindHe.includes("built")) return 3;
    if (kindHe.includes("מילת מפתח") || kindHe.includes("keyword")) return 5;
    return 4;
  };
  return [...found.values()].sort((a, b) => order(a) - order(b) || a.line - b.line).slice(0, 16);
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
    result.push({
      title: pick(lang, ...rule.title),
      line: idx + 1,
      what: pick(lang, ...rule.what),
      why: pick(lang, ...rule.why),
      alternative: pick(lang, ...rule.alternative),
      mistake: pick(lang, ...rule.mistake),
    });
    if (result.length >= 5) break;
  }
  return result;
}

/* ---------- inline comments ---------- */

function lineComment(raw: string, langKey: string, lang: L): string | null {
  const clean = stripStringsAndComments(raw, langKey).trim();
  if (!clean || clean.length < 2) return null;
  if (/^(#|\/\/|\/\*|<!--|--)/.test(clean)) return null;
  const rules: [RegExp, string, string][] = [
    [/^def\s+(\w+)/, "הגדרת פונקציה בשם $1", "defines function $1"],
    [/^class\s+(\w+)/, "הגדרת מחלקה $1, תבנית לאובייקטים", "defines class $1, an object template"],
    [/^return\b/, "מחזיר תוצאה למי שקרא ומסיים", "returns a result to the caller and ends"],
    [/^for\s+(\w+)\s+in\b/, "לולאה: $1 מקבל כל פריט בתורו", "loop: $1 receives each item in turn"],
    [/^while\b/, "לולאה כל עוד התנאי נכון", "loop while the condition holds"],
    [/^(if|elif)\b/, "בדיקת תנאי, הבלוק רץ רק אם נכון", "condition check, block runs only if true"],
    [/^else\b/, "רץ כששום תנאי קודם לא התאים", "runs when no earlier condition matched"],
    [/^(import|from)\b/, "ייבוא מודול מוכן", "imports a ready-made module"],
    [/^try\b/, "מנסים, שגיאה תיתפס למטה", "trying, an error will be caught below"],
    [/^(except|catch)\b/, "כאן מטפלים בשגיאה אם קרתה", "here the error is handled if it happened"],
    [/^(print|console\.log|System\.out|printf|Console\.Write)/, "הדפסה למסך", "prints to the screen"],
    [/^(?:const|let|var)\s+([A-Za-z_$][\w$]*)\s*=/, "הגדרת משתנה $1 עם הערך מימין", "defines variable $1 with the value on the right"],
    [/^for\s*\(\s*(?:const|let|var)\s+(\w+)\s+of\b/, "לולאה: $1 מקבל כל פריט בתורו", "loop: $1 receives each item in turn"],
    [/^([A-Za-z_]\w*)\s*=(?!=)/, "השמה: $1 מקבל את הערך מימין", "assignment: $1 receives the value on the right"],
    [/^([A-Za-z_]\w*)\s*(\+|-|\*|\/)=/, "עדכון: $1 משתנה לפי הערך הנוכחי", "update: $1 changes based on its current value"],
    [/^\w+\.append\(/, "הוספת פריט לסוף הרשימה", "adds an item to the end of the list"],
    [/^\w+\s*\(/, "קריאה לפונקציה", "a function call"],
  ];
  for (const [re, he, en] of rules) {
    const m = clean.match(re);
    if (m) return pick(lang, he, en).replace("$1", m[1] ?? "");
  }
  return null;
}

function annotate(code: string, lines: string[], langKey: string, lang: L): string {
  if (langKey === "html" || langKey === "css" || langKey === "sql" || langKey === "yaml") return code;
  const marker = langKey === "python" || langKey === "shell" ? "#" : "//";
  let added = 0;
  return lines.map((raw) => {
    if (added >= 14) return raw;
    if (raw.includes(marker === "#" ? "  #" : "  //")) return raw;
    const comment = lineComment(raw, langKey, lang);
    if (!comment) return raw;
    added++;
    return `${raw}  ${marker} ${comment}`;
  }).join("\n");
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

export function buildLearningGuide(
  code: string,
  language: string,
  lang: L,
  context?: { title?: string; description?: string; steps?: string[] },
): LearningGuide {
  const langKey = normalizeLang(language);
  const lines = code.split("\n");
  const names = extractNames(code, lines, langKey, lang);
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
    terms.push({
      term: key,
      definition: pick(lang, def.he, def.en),
      href: def.href,
      linkLabel: pick(lang, def.labelHe, def.labelEn),
    });
    if (terms.length >= 6) break;
  }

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
    ...why.map((w) => `${w.title} ${w.what} ${w.why} ${w.alternative} ${w.mistake}`),
    ...terms.map((t) => `${t.term} ${t.definition}`),
    variant?.result ?? "",
    counter?.result ?? "",
    check?.question ?? "",
  ].join(" ");

  return {
    names,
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

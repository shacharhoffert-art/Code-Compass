import type { Language, Operation } from "./languages";
import type { Localized, UniqueFeature } from "./learning";
import type { TrackLesson } from "./track";

/**
 * Language operations in the exact same lesson shape as Python and the
 * topic tracks. Existing explanations are carried over untouched; this
 * module only adds what the shared template needs and operations never
 * had: a translated title, a level, and a real exercise.
 */

const TITLE_HE: Record<string, string> = {
  ":has() & Container Queries": "‎:has()‎ ושאילתות מיכל",
  "Abstract Classes, Interfaces, Records": "מחלקות מופשטות, ממשקים ורשומות",
  "Array Pipelines: filter, map, reduce": "צינורות מערך: filter, map, reduce",
  "ArrayList in Depth": "ArrayList לעומק",
  "Arrays": "מערכים",
  "Arrays & ArrayList": "מערכים ו־ArrayList",
  "Arrays & Lists": "מערכים ורשימות",
  "Arrays & Vectors": "מערכים ו־vector",
  "Arrow Functions and Lexical this": "פונקציות חץ ו־this לקסיקלי",
  "Basic Page": "דף בסיסי",
  "Basic Styling": "עיצוב בסיסי",
  "Binary Search by Hand": "חיפוש בינארי ביד",
  "Binary Search with bisect": "חיפוש בינארי עם bisect",
  "CSS Functions": "פונקציות CSS",
  "CSS Variables": "משתני CSS",
  "Classes": "מחלקות",
  "Classes & OOP": "מחלקות ותכנות מונחה עצמים",
  "Classes, Inheritance and Protocols": "מחלקות, ירושה ופרוטוקולים",
  "Classes, Private Fields and Inheritance": "מחלקות, שדות פרטיים וירושה",
  "Collections.binarySearch": "Collections.binarySearch",
  "Comparator Chains": "שרשראות השוואה",
  "Comparators and Stable Sort": "משווים ומיון יציב",
  "Comprehensions and Generator Pipelines": "Comprehensions וצינורות מחוללים",
  "Conditionals": "תנאים",
  "Console Output": "פלט לקונסול",
  "Custom Sort Keys and Stability": "מפתחות מיון מותאמים ויציבות",
  "Declaration": "הצהרה",
  "Dict: Hash Map with Insertion Order": "Dict: מפת גיבוב עם סדר הכנסה",
  "Dictionary<K,V> in Depth": "Dictionary<K,V> לעומק",
  "Dynamic Array by Hand (malloc/realloc)": "מערך דינמי ביד (malloc/realloc)",
  "Dynamic Array in Depth": "מערך דינמי לעומק",
  "Dynamic List in Depth": "רשימה דינמית לעומק",
  "Error Codes & errno": "קודי שגיאה ו־errno",
  "Fallback Values": "ערכי גיבוי",
  "Fibonacci with Recursion & Memoization": "פיבונאצ׳י עם רקורסיה ומזכור",
  "File Upload & Download": "העלאה והורדה של קבצים",
  "Filter, Map, Reduce by Hand": "filter, map, reduce ביד",
  "Flexbox & Grid Layouts": "פריסות Flexbox ו־Grid",
  "For Loop": "לולאת for",
  "Form Validation": "אימות טפסים",
  "Forms": "טפסים",
  "Functions": "פונקציות",
  "Garbage Collection, WeakMap and Leaks": "איסוף זבל, WeakMap ודליפות",
  "Generational GC and IDisposable": "איסוף זבל דורי ו־IDisposable",
  "Generic Code with void* and Macros": "קוד גנרי עם void* ומאקרואים",
  "Generics & Collections": "גנריקס ואוספים",
  "Generics with Constraints, Reified at Runtime": "גנריקס עם אילוצים, ממומשים בזמן ריצה",
  "Generics, Bounds and Type Erasure": "גנריקס, גבולות ומחיקת טיפוסים",
  "HTML + Inline CSS Card": "כרטיס HTML עם CSS בתוך הדף",
  "Hash Table by Hand (Chaining)": "טבלת גיבוב ביד (שרשור)",
  "HashMap in Depth": "HashMap לעומק",
  "Headings & Text": "כותרות וטקסט",
  "Heap, Garbage Collection and Weak References": "ערמה, איסוף זבל והפניות חלשות",
  "If / Elif / Else": "if / elif / else",
  "Input Types": "סוגי קלט",
  "Keyframe Animations": "אנימציות keyframes",
  "LINQ Pipelines and Deferred Execution": "צינורות LINQ וביצוע מושהה",
  "LINQ Queries": "שאילתות LINQ",
  "Lambda: Anonymous Functions and Capture": "למדה: פונקציות אנונימיות ולכידה",
  "Lambdas and Captures": "למדות ולכידות",
  "Lambdas and Delegates": "למדות ו־delegates",
  "Lambdas, Functional Interfaces, Method References": "למדות, ממשקים פונקציונליים והפניות למתודות",
  "Links & Images": "קישורים ותמונות",
  "List.BinarySearch": "List.BinarySearch",
  "List<T> in Depth": "List<T> לעומק",
  "Lists": "רשימות",
  "Loops": "לולאות",
  "Manual Memory: Ownership Discipline": "זיכרון ידני: משמעת בעלות",
  "Map vs Object": "Map מול Object",
  "Media & Supports Queries": "שאילתות media ו־supports",
  "Methods": "מתודות",
  "No Generics: Duck Typing and JSDoc": "בלי גנריקס: duck typing ו־JSDoc",
  "No Lambdas: Function Pointers and Context": "בלי למדות: מצביעי פונקציה והקשר",
  "OOP by Hand: Structs and Function Pointers": "תכנות מונחה עצמים ביד: מבנים ומצביעי פונקציה",
  "OrderBy Chains vs List.Sort": "שרשראות OrderBy מול List.Sort",
  "Output": "פלט",
  "POSIX Threads and Mutexes": "חוטי POSIX ו־mutex",
  "Pointers & Dynamic Memory": "מצביעים וזיכרון דינמי",
  "Pointers & Smart Pointers": "מצביעים ומצביעים חכמים",
  "Pointers: Addresses You Control": "מצביעים: כתובות בשליטתך",
  "Print": "הדפסה",
  "Promises & Async/Await": "Promises ו־async/await",
  "Queue (FIFO) as a Circular Buffer": "תור (FIFO) כמאגר מעגלי",
  "Queue (FIFO) with ArrayDeque": "תור (FIFO) עם ArrayDeque",
  "Queue (FIFO) with Queue<T>": "תור (FIFO) עם Queue<T>",
  "Queue (FIFO) with an Array": "תור (FIFO) עם מערך",
  "Queue (FIFO) with deque": "תור (FIFO) עם deque",
  "Queue (FIFO) with std::queue": "תור (FIFO) עם std::queue",
  "RAII and Smart Pointers": "RAII ומצביעים חכמים",
  "Ranges Views and Algorithms": "Ranges: תצוגות ואלגוריתמים",
  "Reacting to User Input": "תגובה לקלט מהמשתמש",
  "Read & Write Files": "קריאה וכתיבה של קבצים",
  "Recursion: Factorial and Fibonacci": "רקורסיה: עצרת ופיבונאצ׳י",
  "Reference Counting, Cycles and Weak References": "ספירת הפניות, מעגלים והפניות חלשות",
  "References, Heap and null": "הפניות, ערמה ו־null",
  "References: Names Point at Objects": "הפניות: שמות מצביעים לעצמים",
  "References: Objects vs Primitives": "הפניות: עצמים מול טיפוסים פשוטים",
  "Selectors": "בוררים",
  "Semantic Elements": "אלמנטים סמנטיים",
  "Single Thread, Event Loop, Workers": "חוט יחיד, לולאת אירועים ו־workers",
  "Sorting & Searching": "מיון וחיפוש",
  "Stack (LIFO) with ArrayDeque": "מחסנית (LIFO) עם ArrayDeque",
  "Stack (LIFO) with Stack<T>": "מחסנית (LIFO) עם Stack<T>",
  "Stack (LIFO) with a List": "מחסנית (LIFO) עם רשימה",
  "Stack (LIFO) with an Array": "מחסנית (LIFO) עם מערך",
  "Stack (LIFO) with an Array and Top Index": "מחסנית (LIFO) עם מערך ואינדקס עליון",
  "Stack (LIFO) with std::stack": "מחסנית (LIFO) עם std::stack",
  "Streams: Lazy Pipelines and Collectors": "Streams: צינורות עצלים ואוספים",
  "String Operations": "פעולות על מחרוזות",
  "Strings": "מחרוזות",
  "Structs": "מבנים",
  "Tables": "טבלאות",
  "Tasks, lock and Interlocked": "Tasks, lock ו־Interlocked",
  "Templates: Code Generated per Type": "Templates: קוד שנוצר לכל טיפוס",
  "Threads, synchronized and ExecutorService": "חוטים, synchronized ו־ExecutorService",
  "Threads, the GIL and Locks": "חוטים, ה־GIL ומנעולים",
  "Transitions": "מעברים",
  "Try / Catch": "try / catch",
  "Try / Catch / Finally": "try / catch / finally",
  "Try / Except / Finally": "try / except / finally",
  "Typing and Generics (Checked by Tools)": "טיפוסים וגנריקס (נבדקים בכלים)",
  "Typography & Text": "טיפוגרפיה וטקסט",
  "User Input": "קלט מהמשתמש",
  "Value Types, Reference Types and ref": "טיפוסי ערך, טיפוסי הפניה ו־ref",
  "Values, References and Pointers": "ערכים, הפניות ומצביעים",
  "Variables": "משתנים",
  "Virtual Functions and Abstract Classes": "פונקציות וירטואליות ומחלקות מופשטות",
  "While Loop": "לולאת while",
  "bsearch with Comparators": "bsearch עם משווים",
  "lower_bound and binary_search": "lower_bound ו־binary_search",
  "qsort with Comparators": "qsort עם משווים",
  "std::sort and Strict Weak Ordering": "std::sort וסדר חלש קפדני",
  "std::thread, mutex and lock_guard": "std::thread, mutex ו־lock_guard",
  "std::vector in Depth": "std::vector לעומק",
  "unordered_map in Depth": "unordered_map לעומק",
};

export function operationTitle(op: Pick<Operation, "name">): Localized {
  return { en: op.name, he: TITLE_HE[op.name] ?? op.name };
}

const CATEGORY_LEVEL: Record<string, TrackLesson["level"]> = {
  "Document Structure": "beginner",
  "Text & Headings": "beginner",
  "Lists": "beginner",
  "Links & Media": "beginner",
  "Output": "beginner",
  "Variables": "beginner",
  "Selectors & Basics": "beginner",
  "Typography & Text": "beginner",
  "Tables & Data": "intermediate",
  "Forms": "intermediate",
  "Media & Files": "intermediate",
  "Styling Hooks": "intermediate",
  "Conditionals": "intermediate",
  "Loops": "intermediate",
  "Strings": "intermediate",
  "Arrays": "intermediate",
  "Input": "intermediate",
  "Layout: Flexbox & Grid": "intermediate",
  "Responsive Design": "intermediate",
  "Semantic Structure & Accessibility": "advanced",
  "Form Validation": "advanced",
  "Functions": "advanced",
  "Classes": "advanced",
  "Files": "advanced",
  "Error Handling": "advanced",
  "Sorting & Searching": "advanced",
  "Variables & Functions": "advanced",
  "Interaction States": "advanced",
  "Animation & Transitions": "advanced",
  "Advanced": "expert",
};

const LEVEL_RANK: Record<TrackLesson["level"], number> = {
  beginner: 0,
  intermediate: 1,
  advanced: 2,
  expert: 3,
};
const RANK_LEVEL: TrackLesson["level"][] = ["beginner", "intermediate", "advanced", "expert"];

/**
 * A real exercise per operation, shaped by its category: predict first,
 * change one thing in the example, run or open it, and explain the
 * difference. The task names the lesson itself, so it is never a
 * detached generic prompt.
 */
function exerciseFor(op: Operation, languageName: string): Localized {
  const title = operationTitle(op);
  const byCategory: Record<string, Localized> = {
    "Output": {
      en: `In ${languageName}, rewrite the "${title.en}" example so it prints your name and one number you chose, computed in the code instead of typed as text. Before running it, write down the exact output you expect, then compare.`,
      he: `ב־${languageName}, שכתב את דוגמת ״${title.he}״ כך שתדפיס את שמך ומספר אחד שבחרת, מחושב בקוד ולא כתוב כטקסט. לפני ההרצה כתוב את הפלט המדויק שאתה מצפה לו, ואז השווה.`,
    },
    "Variables": {
      en: `Take the "${title.en}" example in ${languageName}, change every starting value, and predict each printed line before running. Then add one new variable that combines two existing ones and print it.`,
      he: `קח את דוגמת ״${title.he}״ ב־${languageName}, שנה כל ערך התחלתי, ונחש כל שורת פלט לפני ההרצה. אחר כך הוסף משתנה חדש שמשלב שני משתנים קיימים והדפס אותו.`,
    },
    "Conditionals": {
      en: `In the "${title.en}" example, find the values that make each branch run. Run it once per branch in ${languageName}, including the exact boundary value, and note which branch the boundary takes and why.`,
      he: `בדוגמת ״${title.he}״ מצא את הערכים שגורמים לכל ענף לרוץ. הרץ אותה ב־${languageName} פעם לכל ענף, כולל ערך הגבול המדויק, ורשום לאיזה ענף הגבול הולך ולמה.`,
    },
    "Loops": {
      en: `Change the "${title.en}" loop in ${languageName} so it runs exactly twice as many times, but predict the last printed value first. Then make it skip one value in the middle and check your prediction again.`,
      he: `שנה את לולאת ״${title.he}״ ב־${languageName} כך שתרוץ בדיוק פי שניים פעמים, אבל נחש קודם את הערך האחרון שיודפס. אחר כך גרום לה לדלג על ערך אחד באמצע ובדוק שוב את הניחוש.`,
    },
    "Strings": {
      en: `Use the "${title.en}" tools in ${languageName} on a Hebrew sentence of your own: transform it two different ways, print both results, and explain in one sentence what each transformation changed.`,
      he: `השתמש בכלי ״${title.he}״ ב־${languageName} על משפט עברי משלך: שנה אותו בשתי דרכים שונות, הדפס את שתי התוצאות, והסבר במשפט אחד מה כל שינוי עשה.`,
    },
    "Arrays": {
      en: `Build your own small list in ${languageName} and repeat the "${title.en}" operations on it: add an item, remove one, and read the first and last. Predict the final contents before printing them.`,
      he: `בנה רשימה קטנה משלך ב־${languageName} וחזור על פעולות ״${title.he}״: הוסף פריט, הסר אחד, וקרא את הראשון והאחרון. נחש את התוכן הסופי לפני ההדפסה.`,
    },
    "Functions": {
      en: `Write a new ${languageName} function in the style of "${title.en}" that takes two inputs and returns a result. Call it three times with different inputs, predict each result first, then run.`,
      he: `כתוב פונקציה חדשה ב־${languageName} בסגנון ״${title.he}״ שמקבלת שני קלטים ומחזירה תוצאה. קרא לה שלוש פעמים עם קלטים שונים, נחש כל תוצאה קודם, ואז הרץ.`,
    },
    "Classes": {
      en: `Model something of your own in ${languageName} the way "${title.en}" does: two fields, one method that changes a field, and two objects. Print both objects before and after the method call.`,
      he: `מדל משהו משלך ב־${languageName} כמו ב״${title.he}״: שני שדות, מתודה אחת שמשנה שדה, ושני עצמים. הדפס את שני העצמים לפני קריאת המתודה ואחריה.`,
    },
    "Input": {
      en: `Extend the "${title.en}" example in ${languageName}: ask for a second value, combine the two, and handle the case where the user types something invalid without crashing.`,
      he: `הרחב את דוגמת ״${title.he}״ ב־${languageName}: בקש ערך שני, שלב את שניהם, וטפל במקרה שהמשתמש מקליד משהו לא תקין בלי לקרוס.`,
    },
    "Files": {
      en: `Use "${title.en}" in ${languageName} to write three lines of your own to a file, read them back, and print only the second line. Then append a fourth line without erasing the rest.`,
      he: `השתמש ב״${title.he}״ ב־${languageName} כדי לכתוב שלוש שורות משלך לקובץ, קרא אותן חזרה, והדפס רק את השורה השנייה. אחר כך הוסף שורה רביעית בלי למחוק את השאר.`,
    },
    "Error Handling": {
      en: `Break the "${title.en}" example in ${languageName} on purpose in two different ways. For each, predict what the error path prints, then make the program recover and finish normally.`,
      he: `שבור את דוגמת ״${title.he}״ ב־${languageName} בכוונה בשתי דרכים שונות. בכל אחת נחש מה נתיב השגיאה ידפיס, ואז גרום לתוכנית להתאושש ולסיים כרגיל.`,
    },
    "Sorting & Searching": {
      en: `Run "${title.en}" in ${languageName} on your own unsorted list with a duplicate value. Predict the sorted order and what the search returns for a value that is not there, then verify.`,
      he: `הרץ את ״${title.he}״ ב־${languageName} על רשימה לא ממוינת משלך עם ערך כפול. נחש את הסדר הממוין ומה החיפוש יחזיר עבור ערך שלא קיים, ואז אמת.`,
    },
    "Advanced": {
      en: `Extend the "${title.en}" example in ${languageName} with one edge case it does not handle yet. Predict the behavior before running, fix it if needed, and write one sentence on the trade-off this technique makes.`,
      he: `הרחב את דוגמת ״${title.he}״ ב־${languageName} במקרה קצה אחד שהיא עוד לא מטפלת בו. נחש את ההתנהגות לפני ההרצה, תקן אם צריך, וכתוב משפט אחד על הפשרה שהטכניקה הזו עושה.`,
    },
  };
  if (byCategory[op.category]) return byCategory[op.category];
  if (languageName === "HTML") {
    return {
      en: `Build a small page of your own using "${title.en}": change every text and value in the example, open it in the browser, and check that the structure still means what you intended. Then remove one part and see what breaks.`,
      he: `בנה דף קטן משלך עם ״${title.he}״: שנה כל טקסט וערך בדוגמה, פתח בדפדפן, ובדוק שהמבנה עדיין אומר את מה שהתכוונת. אחר כך הסר חלק אחד וראה מה נשבר.`,
    };
  }
  if (languageName === "CSS") {
    return {
      en: `Restyle the "${title.en}" example with your own colors and sizes, then shrink the browser window to phone width. Note exactly what changed and which rule caused it.`,
      he: `עצב מחדש את דוגמת ״${title.he}״ בצבעים ובגדלים משלך, ואז הקטן את חלון הדפדפן לרוחב טלפון. רשום בדיוק מה השתנה ואיזה כלל גרם לזה.`,
    };
  }
  return {
    en: `Repeat the "${title.en}" example in ${languageName} with your own values, predict the result before running, and explain any difference between your prediction and the actual output.`,
    he: `חזור על דוגמת ״${title.he}״ ב־${languageName} עם ערכים משלך, נחש את התוצאה לפני ההרצה, והסבר כל הבדל בין הניחוש לפלט בפועל.`,
  };
}

/** Operations in learning order, as shared-template lessons. */
export function operationsToLessons(
  language: Language,
  ordered: Operation[],
): TrackLesson[] {
  let floor = 0;
  return ordered.map((op) => {
    const rank = Math.max(floor, LEVEL_RANK[CATEGORY_LEVEL[op.category] ?? "intermediate"]);
    floor = rank;
    return {
      id: op.id,
      title: operationTitle(op),
      level: RANK_LEVEL[rank],
      description: op.description,
      language: language.name,
      code: op.code,
      output: op.output,
      htmlPreview: op.htmlPreview,
      steps: op.steps,
      exercise: exerciseFor(op, language.name),
    };
  });
}

export function uniqueFeatureToLesson(
  feature: UniqueFeature,
  languageName: string,
  index: number,
): TrackLesson {
  return {
    id: `unique-${index}`,
    title: feature.title,
    level: "expert",
    description: feature.description,
    language: languageName,
    code: feature.code,
    output: feature.output,
    exercise: {
      en: `Change one value in this ${languageName} example, predict the new output before running, and write one sentence on why this feature exists in ${languageName} specifically.`,
      he: `שנה ערך אחד בדוגמת ${languageName} הזו, נחש את הפלט החדש לפני ההרצה, וכתוב משפט אחד למה התכונה הזו קיימת דווקא ב־${languageName}.`,
    },
  };
}

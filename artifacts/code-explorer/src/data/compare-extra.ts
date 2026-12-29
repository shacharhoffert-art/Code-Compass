import type { Operation } from "./languages";

/**
 * Extra comparison topics: stack (LIFO), queue (FIFO), binary search and
 * recursion, across Python, JavaScript, Java, C++, C and C#.
 *
 * Keyed by language id; every language lists the same four operation ids in
 * the same order, so the implementations line up in the comparison matrix.
 */
export const compareExtraByLanguage: Record<string, Operation[]> = {
  python: [
    {
      id: "stack-lifo",
      category: "Advanced",
      name: "Stack (LIFO) with a List",
      description: { en: "A stack is a collection with one rule: last in, first out (LIFO). You add and remove at the same end, called the top, like a pile of plates where you can only take the plate you put down last. Why it exists: many problems are naturally nested or reversible, undo history, matching brackets in an expression, backtracking search, the function call stack itself; in all of them the most recent unfinished thing is exactly the next thing to finish or undo. Without a stack you would track positions and order by hand and get the reversal wrong. Python needs no special class: a plain list is a stack because append (push) and pop at the end are both O(1), constant time, meaning the cost does not grow with size; removing from the front of a list is O(n) because everything shifts. Peek means reading the top without removing it, undo[-1]. Use a stack when order must reverse or nesting must unwind; do not use it when items must be processed in arrival order, that is a queue, or when you need random access by position.", he: "מחסנית היא אוסף עם כלל אחד: אחרון שנכנס, ראשון שיוצא (LIFO). מוסיפים ומסירים באותו קצה, שנקרא ראש המחסנית (top), כמו ערימת צלחות שבה אפשר לקחת רק את הצלחת שהונחה אחרונה. למה היא קיימת: בעיות רבות הן מטבען מקוננות או הפיכות, היסטוריית ביטול (undo), התאמת סוגריים בביטוי, חיפוש עם חזרה לאחור (backtracking), מחסנית קריאות הפונקציות עצמה; בכולן הדבר האחרון שטרם הסתיים הוא בדיוק הדבר הבא שצריך לסיים או לבטל. בלי מחסנית היה צריך לעקוב אחרי מיקומים וסדר ידנית ולטעות בהיפוך. Python אינה זקוקה למחלקה מיוחדת: רשימה רגילה היא מחסנית משום ש-append (דחיפה, push) ו-pop בסוף הם שניהם O(1), זמן קבוע, כלומר העלות אינה גדלה עם הגודל; הסרה מתחילת רשימה היא O(n) משום שהכול זז. הצצה (peek) פירושה קריאת ראש המחסנית בלי להסירו, undo[-1]. השתמשו במחסנית כאשר הסדר חייב להתהפך או כאשר קינון חייב להתפרק; אל תשתמשו בה כאשר פריטים חייבים להיות מעובדים בסדר ההגעה, זהו תור, או כאשר דרושה גישה אקראית לפי מיקום." },
      code: `# A list is a stack: append pushes, pop removes from the same end
undo = []
undo.append("type A")    # push
undo.append("type B")
print("top:", undo[-1])  # peek: look without removing

print("undone:", undo.pop())  # last in, first out
print("undone:", undo.pop())
print("empty:", len(undo) == 0)
# undo.pop() now would raise IndexError: always check first`,
      output: `top: type B
undone: type B
undone: type A
empty: True`,
      steps: [
        { en: "Line 2: undo = [] creates an empty list used as the stack; the top is always the last element", he: "שורה 2: undo = [] יוצרת רשימה ריקה שמשמשת כמחסנית; הראש הוא תמיד האיבר האחרון" },
        { en: "Line 3: append('type A') pushes, stack is now ['type A']", he: "שורה 3: append('type A') דוחף למחסנית, המחסנית כעת היא ['type A']" },
        { en: "Line 4: append('type B') pushes on top, stack is ['type A', 'type B']", he: "שורה 4: append('type B') דוחף לראש המחסנית, המחסנית היא ['type A', 'type B']" },
        { en: "Line 5: undo[-1] peeks at the top, prints 'top: type B', stack unchanged", he: "שורה 5: undo[-1] מציצה בראש, מדפיסה 'top: type B', המחסנית לא משתנה" },
        { en: "Line 7: pop() removes and returns the last item, prints 'undone: type B' because it went in last", he: "שורה 7: pop() מסיר ומחזיר את הפריט האחרון, מדפיס 'undone: type B' כי הוא נכנס אחרון" },
        { en: "Line 8: pop() again returns 'type A', stack is now empty", he: "שורה 8: pop() שוב מחזיר 'type A', המחסנית כעת ריקה" },
        { en: "Line 9: len(undo) == 0 prints True; checking emptiness before pop is mandatory", he: "שורה 9: len(undo) == 0 מדפיסה True; בדיקת ריקנות לפני pop היא חובה" },
        { en: "Line 10: popping an empty list raises IndexError, so guard with if undo: before every pop in real code", he: "שורה 10: הוצאה עם pop מרשימה ריקה מעלה IndexError, לכן הגן עם if undo: לפני כל pop בקוד אמיתי" },
      ],
    },
    {
      id: "queue-fifo",
      category: "Advanced",
      name: "Queue (FIFO) with deque",
      description: { en: "A queue is a collection with the opposite rule to a stack: first in, first out (FIFO). Items join at the back and leave from the front, like a line at a checkout where the first person to arrive is served first. Why it exists: whenever fairness or arrival order matters, task workers, print jobs, messages, and breadth-first search, which explores a graph level by level precisely because a queue preserves discovery order. The Python trap is using a list: list.pop(0) removes the front but shifts every remaining element one slot left, O(n) per removal, so a queue of 100,000 tasks becomes quadratic. collections.deque (double-ended queue, pronounced deck) is built for this: append at the back and popleft at the front are both O(1). Peek is tasks[0]. Use deque for queues and for sliding-window problems; use a plain list when you only add and remove at the end. For thread-safe producer-consumer queues use queue.Queue instead.", he: "תור הוא אוסף עם הכלל ההפוך ממחסנית: ראשון שנכנס, ראשון שיוצא (FIFO). פריטים מצטרפים מאחור ועוזבים מהחזית, כמו תור בקופה שבו האדם הראשון שהגיע מקבל שירות ראשון. למה הוא קיים: בכל מקום שבו הוגנות או סדר הגעה חשובים, עובדי משימות, עבודות הדפסה, הודעות, וחיפוש לרוחב (breadth-first search), שסורק גרף רמה אחר רמה בדיוק משום שתור שומר על סדר הגילוי. המלכודת ב-Python היא שימוש ברשימה: list.pop(0) מסיר את החזית אבל מזיז כל רכיב שנותר משבצת אחת שמאלה, O(n) לכל הסרה, כך שתור של 100,000 משימות הופך לריבועי. collections.deque (תור דו-קצוותי, double-ended queue, מבוטא deck) בנוי בדיוק בשביל זה: append מאחור ו-popleft מהחזית הם שניהם O(1). הצצה היא tasks[0]. השתמשו ב-deque לתורים ולבעיות של חלון מחליק; השתמשו ברשימה רגילה כאשר מוסיפים ומסירים רק בסוף. לתורי יצרן-צרכן בטוחים לשימוש בין תהליכונים (threads) השתמשו ב-queue.Queue במקום זאת." },
      code: `from collections import deque

# deque is built for fast removal from the front; list.pop(0) is O(n)
tasks = deque()
tasks.append("email")    # enqueue at the back
tasks.append("report")
tasks.append("backup")

print("front:", tasks[0])        # peek
print("done:", tasks.popleft())  # dequeue: first in, first out
print("done:", tasks.popleft())
print("waiting:", len(tasks), tasks[0])`,
      output: `front: email
done: email
done: report
waiting: 1 backup`,
      steps: [
        { en: "Line 1: from collections import deque imports the double-ended queue type", he: "שורה 1: from collections import deque מייבאת את טיפוס התור הדו־צדדי" },
        { en: "Line 4: tasks = deque() creates an empty queue", he: "שורה 4: tasks = deque() יוצר תור ריק" },
        { en: "Lines 5-7: append enqueues email, report, backup at the back, in that order", he: "שורות 5-7: append מכניס לתור את email, report, backup מאחור, בסדר הזה" },
        { en: "Line 9: tasks[0] peeks at the front, prints 'front: email' without removing it", he: "שורה 9: tasks[0] מציצה בחזית, מדפיסה 'front: email' בלי להסיר אותו" },
        { en: "Line 10: popleft() removes and returns email, the first in, prints 'done: email'", he: "שורה 10: popleft() מסיר ומחזיר email, הראשון שנכנס, מדפיס 'done: email'" },
        { en: "Line 11: popleft() returns report next, preserving arrival order", he: "שורה 11: popleft() מחזיר את report הבא, תוך שמירה על סדר ההגעה" },
        { en: "Line 12: len(tasks) is 1 and tasks[0] is backup, prints 'waiting: 1 backup'", he: "שורה 12: len(tasks) הוא 1 ו־tasks[0] הוא backup, מדפיסה 'waiting: 1 backup'" },
        { en: "Line 3: the comment warns list.pop(0) is O(n) shifting; deque.popleft is O(1)", he: "שורה 3: ההערה מזהירה ש־list.pop(0) הוא O(n) בגלל הזזה; deque.popleft הוא O(1)" },
      ],
    },
    {
      id: "binary-search",
      category: "Sorting & Searching",
      name: "Binary Search by Hand",
      description: { en: "Binary search finds a target value in a sorted list by repeatedly halving the search range: look at the middle element, if it equals the target you are done, if it is smaller the target can only be in the right half, if larger only in the left half. Why it exists: scanning linearly is O(n), checking every element; halving is O(log n), so 8 items take at most 3 checks, a million about 20, a billion about 30. The absolute precondition is sorted order: on unsorted data the discard-half logic throws away the half containing the target and the answer is meaningless. lo and hi are inclusive bounds, the first and last indexes still worth checking; when lo passes hi the range is empty and the target is absent, reported here as -1. In real Python code use the bisect module: bisect_left returns the insertion point that keeps the list sorted, which also tells you where a missing value would go. Use binary search for repeated lookups in sorted data; for one lookup in unsorted data, sorting first costs more than scanning.", he: "חיפוש בינארי מוצא ערך מטרה ברשימה ממוינת על ידי חציית טווח החיפוש שוב ושוב: מסתכלים על הרכיב האמצעי, אם הוא שווה למטרה סיימתם, אם הוא קטן יותר המטרה יכולה להיות רק בחצי הימני, אם הוא גדול יותר רק בחצי השמאלי. למה הוא קיים: סריקה לינארית היא O(n), בודקת כל רכיב; חצייה היא O(log n), כך ש-8 פריטים דורשים לכל היותר 3 בדיקות, מיליון בערך 20, מיליארד בערך 30. תנאי הקדם המוחלט הוא סדר ממוין: על נתונים לא ממוינים היגיון זריקת החצי זורק את החצי שמכיל את המטרה והתשובה חסרת משמעות. lo ו-hi הם גבולות כוללים, האינדקסים הראשון והאחרון שעדיין שווה לבדוק; כאשר lo עובר את hi הטווח ריק והמטרה נעדרת, וזה מדווח כאן כ--1. בקוד Python אמיתי השתמשו במודול bisect: הפונקציה bisect_left מחזירה את נקודת ההכנסה ששומרת על הרשימה ממוינת, מה שאומר גם לאן ערך חסר היה הולך. השתמשו בחיפוש בינארי לחיפושים חוזרים בנתונים ממוינים; לחיפוש אחד בנתונים לא ממוינים, מיון קודם עולה יותר מסריקה." },
      code: `import bisect

def binary_search(values, target):
    lo, hi = 0, len(values) - 1
    while lo <= hi:
        mid = (lo + hi) // 2
        if values[mid] == target:
            return mid
        if values[mid] < target:
            lo = mid + 1   # target is in the right half
        else:
            hi = mid - 1   # target is in the left half
    return -1              # halves met: not present

numbers = [2, 5, 8, 12, 16, 23, 38, 56]  # must be sorted
print("23 at index", binary_search(numbers, 23))
print("10 not found (" + str(binary_search(numbers, 10)) + ")")
# Built-in: bisect finds the insertion point in a sorted list
print("built-in:", bisect.bisect_left(numbers, 23))`,
      output: `23 at index 5
10 not found (-1)
built-in: 5`,
      steps: [
        { en: "Line 15: numbers is sorted ascending, the precondition; without it every step below is invalid", he: "שורה 15: numbers ממוינת בסדר עולה, התנאי המקדים; בלעדיו כל צעד בהמשך אינו תקף" },
        { en: "Line 16, search 23: lo=0 hi=7 mid=3 value 12, 12<23 so lo=4; mid=5 value 23, found, returns 5", he: "שורה 16, חיפוש 23: lo=0 hi=7 mid=3 הערך 12, 12<23 לכן lo=4; mid=5 הערך 23, נמצא, מחזיר 5" },
        { en: "Line 17, search 10: mid=3 value 12>10 so hi=2; mid=1 value 5<10 so lo=2; mid=2 value 8<10 so lo=3; now lo>hi, returns -1", he: "שורה 17, חיפוש 10: mid=3 הערך 12>10 לכן hi=2; mid=1 הערך 5<10 לכן lo=2; mid=2 הערך 8<10 לכן lo=3; כעת lo>hi, מחזיר -1" },
        { en: "Line 6: mid = (lo + hi) // 2 is integer division, the middle index of the current range", he: "שורה 6: mid = (lo + hi) // 2 הוא חילוק שלמים, האינדקס האמצעי של הטווח הנוכחי" },
        { en: "Lines 10 and 12: lo = mid + 1 and hi = mid - 1 exclude mid itself, it was already checked, guaranteeing progress", he: "שורות 10 ו־12: lo = mid + 1 ו־hi = mid - 1 מוציאים את mid עצמו, הוא כבר נבדק, וכך מובטחת התקדמות" },
        { en: "Line 13: return -1 signals not found; callers must check for it before using the result as an index", he: "שורה 13: return -1 מסמן שלא נמצא; הקוראים חייבים לבדוק זאת לפני שימוש בתוצאה כאינדקס" },
        { en: "Line 19: bisect_left(numbers, 23) returns 5, the built-in equivalent; for 10 it would return 3, the insertion point", he: "שורה 19: bisect_left(numbers, 23) מחזירה 5, המקבילה המובנית; עבור 10 היא הייתה מחזירה 3, נקודת ההכנסה" },
      ],
    },
    {
      id: "recursion",
      category: "Functions",
      name: "Recursion: Factorial and Fibonacci",
      description: { en: "Recursion is a function solving a problem by calling itself on a smaller version of the same problem, until a base case, a version so small it answers directly without recursing, stops the chain. Each call gets its own stack frame, a record holding its parameters and where to resume, so calls pile up and then unwind in reverse order, combining results on the way back. Factorial shows the clean shape: 5! = 5 * 4!, down to 1! = 1, then 2, 6, 24, 120 multiply back up. Fibonacci shows the trap: naive fib recomputes fib(n-2) inside both branches, doubling work each level, exponential time. Memoization fixes it by caching each computed answer; @lru_cache does this automatically, turning fib into linear time. Why recursion exists: trees, nested structures and divide-and-conquer algorithms are defined recursively, so the code mirrors the problem. The limits: Python caps recursion depth around 1000 frames by default and raises RecursionError beyond it, and every frame costs memory, so deep linear problems belong in a loop.", he: "רקורסיה היא פונקציה שפותרת בעיה על ידי קריאה לעצמה על גרסה קטנה יותר של אותה בעיה, עד שמקרה בסיס, גרסה קטנה כל כך שהיא עונה ישירות בלי רקורסיה, עוצר את השרשרת. כל קריאה מקבלת מסגרת מחסנית משלה, רשומה שמחזיקה את הפרמטרים שלה ואת המקום שממנו להמשיך, כך שהקריאות נערמות ואז נפרמות בסדר הפוך, ומשלבות תוצאות בדרך חזרה. עצרת מראה את הצורה הנקייה: 5! = 5 * 4!, עד 1! = 1, ואז 2, 6, 24, 120 מתכפלים בחזרה למעלה. פיבונאצ'י מראה את המלכודת: fib נאיבי מחשב מחדש את fib(n-2) בתוך שני הענפים, ומכפיל את העבודה בכל רמה, זמן אקספוננציאלי. ממואיזציה מתקנת זאת על ידי שמירת כל תשובה שחושבה במטמון; @lru_cache עושה זאת אוטומטית, והופך את fib לזמן ליניארי. למה רקורסיה קיימת: עצים, מבנים מקוננים ואלגוריתמי הפרד ומשול מוגדרים ברקורסיה, כך שהקוד משקף את הבעיה. המגבלות: Python מגבילה את עומק הרקורסיה לכ־1000 מסגרות כברירת מחדל ומעלה RecursionError מעבר לכך, וכל מסגרת עולה בזיכרון, לכן בעיות ליניאריות עמוקות שייכות ללולאה." },
      code: `from functools import lru_cache

def factorial(n):
    if n <= 1:             # base case: stop recursing
        return 1
    return n * factorial(n - 1)  # smaller problem each call

@lru_cache(maxsize=None)   # memoization: remember past answers
def fib(n):
    if n < 2:
        return n
    return fib(n - 1) + fib(n - 2)

print("5! =", factorial(5))
print("fib(10) =", fib(10))
# Without the cache fib is exponential; very deep recursion
# (around 1000 frames by default) raises RecursionError`,
      output: `5! = 120
fib(10) = 55`,
      steps: [
        { en: "Line 14, factorial(5): calls factorial(4), which calls factorial(3), then 2, then 1", he: "שורה 14, factorial(5): קורא ל-factorial(4), שקורא ל-factorial(3), אחר כך 2, אחר כך 1" },
        { en: "Lines 4-5: factorial(1) hits the base case n <= 1 and returns 1 without recursing", he: "שורות 4-5: factorial(1) מגיעה למקרה הבסיס n <= 1 ומחזירה 1 בלי קריאה רקורסיבית" },
        { en: "Line 6 unwinding: 2*1=2, 3*2=6, 4*6=24, 5*24=120, prints '5! = 120'", he: "שורה 6 בהיפרמות: 2*1=2, 3*2=6, 4*6=24, 5*24=120, מדפיס '5! = 120'" },
        { en: "Lines 10-11: fib base case, fib(0)=0 and fib(1)=1 return directly", he: "שורות 10-11: מקרה הבסיס של fib, הערכים fib(0)=0 ו-fib(1)=1 מוחזרים ישירות" },
        { en: "Line 12: fib(n) = fib(n-1) + fib(n-2); without caching this recomputes the same values exponentially", he: "שורה 12: fib(n) = fib(n-1) + fib(n-2); בלי מטמון זה מחשב מחדש את אותם ערכים באופן אקספוננציאלי" },
        { en: "Line 8: @lru_cache stores each fib result, so each n is computed once; fib(10) returns 55 fast", he: "שורה 8: @lru_cache שומר כל תוצאת fib, כך שכל n מחושב פעם אחת; fib(10) מחזיר 55 מהר" },
        { en: "Lines 16-17: depth beyond about 1000 frames raises RecursionError; convert deep recursion to a loop", he: "שורות 16-17: עומק מעבר לכ-1000 מסגרות מעלה RecursionError; המירו רקורסיה עמוקה ללולאה" },
      ],
    },
  ],
  javascript: [
    {
      id: "stack-lifo",
      category: "Advanced",
      name: "Stack (LIFO) with an Array",
      description: { en: "A stack is last in, first out (LIFO): add and remove at the same end, the top, like a pile of plates. It exists because nested and reversible problems, undo history, bracket matching, backtracking, the call stack itself, always finish the most recent thing first. A JavaScript array already is a stack: push and pop at the end are both O(1), constant time regardless of size. Peek is undo[undo.length - 1] or the newer undo.at(-1), negative index from the end. One JavaScript-specific behavior: pop on an empty array does not throw, it silently returns undefined, so a missing emptiness check produces undefined flowing through your program instead of an error at the source; check undo.length === 0 first. Use an array as a stack for undo, parsing and depth-first search; do not use it when arrival order must be preserved, that is a queue, and note shift from the front is O(n).", he: "מחסנית היא אחרון נכנס, ראשון יוצא (LIFO): מוסיפים ומסירים באותו קצה, הראש, כמו ערימת צלחות. היא קיימת כי בעיות מקוננות והפיכות, היסטוריית ביטול, התאמת סוגריים, חזרה לאחור (backtracking), מחסנית הקריאות עצמה, תמיד מסיימות קודם את הדבר האחרון ביותר. מערך ב־JavaScript הוא כבר מחסנית: push ו־pop בסוף הם שניהם O(1), זמן קבוע בלי תלות בגודל. הצצה היא undo[undo.length - 1] או undo.at(-1) החדשה יותר, אינדקס שלילי מהסוף. התנהגות אחת ייחודית ל־JavaScript: pop על מערך ריק לא זורקת שגיאה, היא מחזירה בשקט undefined, כך שבדיקת ריקנות חסרה גורמת ל־undefined לזרום בתוכנית במקום שגיאה במקור; בדוק קודם undo.length === 0. השתמש במערך כמחסנית לביטול, לפענוח (parsing) ולחיפוש לעומק; אל תשתמש בו כשצריך לשמור על סדר ההגעה, זהו תור, ושימו לב ש־shift מהחזית היא O(n)." },
      code: `// An array is a stack: push and pop work on the same end
const undo = [];
undo.push("type A");
undo.push("type B");
console.log("top:", undo[undo.length - 1]); // peek (or undo.at(-1))

console.log("undone:", undo.pop()); // last in, first out
console.log("undone:", undo.pop());
console.log("empty:", undo.length === 0);
// undo.pop() on an empty array returns undefined, no error`,
      output: `top: type B
undone: type B
undone: type A
empty: true`,
      steps: [
        { en: "Line 2: const undo = [] creates the empty stack; const fixes the name, the array contents still change", he: "שורה 2: const undo = [] יוצר את המחסנית הריקה; const מקבע את השם, תוכן המערך עדיין משתנה" },
        { en: "Lines 3-4: push('type A') then push('type B'), stack is ['type A', 'type B'] with B on top", he: "שורות 3-4: push('type A') ואחר כך push('type B'), המחסנית היא ['type A', 'type B'] כאשר B בראש" },
        { en: "Line 5: undo[undo.length - 1] peeks, prints 'top: type B'; undo.at(-1) is the modern spelling", he: "שורה 5: undo[undo.length - 1] מציצה, מדפיסה 'top: type B'; undo.at(-1) היא הכתיב המודרני" },
        { en: "Line 7: pop() removes and returns 'type B', last in first out, prints 'undone: type B'", he: "שורה 7: pop() מסיר ומחזיר 'type B', אחרון נכנס ראשון יוצא, מדפיס 'undone: type B'" },
        { en: "Line 8: pop() returns 'type A', stack empty", he: "שורה 8: pop() מחזיר 'type A', המחסנית ריקה" },
        { en: "Line 9: undo.length === 0 prints true", he: "שורה 9: undo.length === 0 מדפיסה true" },
        { en: "Line 10: one more pop() would return undefined silently, no error; always check length first", he: "שורה 10: עוד pop() אחד יחזיר undefined בשקט, בלי שגיאה; תמיד בדוק קודם את length" },
      ],
    },
    {
      id: "queue-fifo",
      category: "Advanced",
      name: "Queue (FIFO) with an Array",
      description: { en: "A queue is first in, first out (FIFO): join at the back, leave from the front, like a checkout line; it exists wherever arrival order must be honored, task processing, messages, breadth-first search. JavaScript has no built-in queue type, so the common start is an array with push to enqueue and shift to dequeue. The catch is cost: shift removes the first element and reindexes every remaining element down by one, O(n) per call, so draining a large queue is quadratic. For small queues, dozens of items, that is irrelevant and the simple version wins. For large or hot queues keep a head index instead: push at the back, read tasks[head++], and periodically slice off the consumed prefix; or use a linked list. Peek is tasks[0]. Recognizing when the simple array queue stops being fine is the real lesson of this example.", he: "תור הוא ראשון שנכנס, ראשון שיוצא (FIFO): מצטרפים מאחור, עוזבים מהחזית, כמו תור בקופה; הוא קיים בכל מקום שבו יש לכבד את סדר ההגעה, עיבוד משימות, הודעות, חיפוש לרוחב (breadth-first search). ב-JavaScript אין טיפוס תור מובנה, לכן ההתחלה הנפוצה היא מערך עם push להכנסה לתור ו-shift להוצאה מהתור. הקאץ' הוא העלות: shift מסיר את הרכיב הראשון וממספר מחדש כל רכיב שנותר אחד למטה, O(n) לכל קריאה, כך שריקון תור גדול הוא ריבועי. לתורים קטנים, עשרות פריטים, זה לא רלוונטי והגרסה הפשוטה מנצחת. לתורים גדולים או חמים שמרו במקום זאת אינדקס ראש (head): דחפו מאחור, קראו tasks[head++] ומדי פעם חתכו את הקידומת שנצרכה; או השתמשו ברשימה מקושרת. הצצה היא tasks[0]. ההבנה מתי תור המערך הפשוט מפסיק להיות בסדר היא הלקח האמיתי של הדוגמה הזאת." },
      code: `// First in, first out: push at the back, shift from the front
const tasks = [];
tasks.push("email");   // enqueue
tasks.push("report");
tasks.push("backup");

console.log("front:", tasks[0]);      // peek
console.log("done:", tasks.shift());  // dequeue
console.log("done:", tasks.shift());
console.log("waiting:", tasks.length, tasks[0]);
// Warning: shift() reindexes the whole array, O(n) per call.
// For big queues keep a head index instead of shifting.`,
      output: `front: email
done: email
done: report
waiting: 1 backup`,
      steps: [
        { en: "Line 2: const tasks = [] creates the empty queue", he: "שורה 2: const tasks = [] יוצרת את התור הריק" },
        { en: "Lines 3-5: push enqueues email, report, backup at the back in arrival order", he: "שורות 3-5: push מכניס לתור את email, report, backup בסוף בסדר ההגעה" },
        { en: "Line 7: tasks[0] peeks at the front, prints 'front: email'", he: "שורה 7: tasks[0] מציץ בחזית, מדפיס 'front: email'" },
        { en: "Line 8: shift() removes and returns email, first in first out, but reindexes report and backup down", he: "שורה 8: shift() מסירה ומחזירה email, ראשון נכנס ראשון יוצא, אבל ממספרת מחדש את report ו־backup כלפי מטה" },
        { en: "Line 9: shift() returns report; backup is now at index 0", he: "שורה 9: shift() מחזיר report; backup כעת באינדקס 0" },
        { en: "Line 10: tasks.length is 1 and tasks[0] is backup, prints 'waiting: 1 backup'", he: "שורה 10: tasks.length הוא 1 ו-tasks[0] הוא backup, מדפיס 'waiting: 1 backup'" },
        { en: "Lines 11-12: shift is O(n); for big queues advance a head index instead of shifting", he: "שורות 11-12: shift היא O(n); לתורים גדולים קדם אינדקס ראש במקום להזיז" },
      ],
    },
    {
      id: "binary-search",
      category: "Sorting & Searching",
      name: "Binary Search by Hand",
      description: { en: "Binary search finds a target in a sorted array by halving the search range each step: check the middle, keep only the half that can still contain the target. That is O(log n) checks instead of O(n) scanning: 8 items at most 3 checks, a million about 20. The precondition is absolute, the array must be sorted, otherwise discarding halves discards the answer. lo and hi are inclusive bounds; Math.floor((lo + hi) / 2) rounds the midpoint down to an integer index, JavaScript numbers being floating point. JavaScript ships no built-in binary search: includes and indexOf scan linearly, O(n), so this hand-written loop, or a library, is the standard answer for sorted data. Strict equality === is used so no type coercion surprises occur. Use it for repeated lookups in sorted arrays; for a single lookup, indexOf is simpler and sorting first would cost more.", he: "חיפוש בינארי מוצא מטרה במערך ממוין על ידי חציית טווח החיפוש בכל צעד: בדוק את האמצע, שמור רק את החצי שעדיין יכול להכיל את המטרה. זה O(log n) בדיקות במקום סריקת O(n): 8 פריטים לכל היותר 3 בדיקות, מיליון כ־20. תנאי הקדם הוא מוחלט, המערך חייב להיות ממוין, אחרת השלכת חצאים משליכה את התשובה. lo ו־hi הם גבולות כוללים; Math.floor((lo + hi) / 2) מעגל את נקודת האמצע כלפי מטה לאינדקס שלם, כי מספרי JavaScript הם נקודה צפה. ל־JavaScript אין חיפוש בינארי מובנה: includes ו־indexOf סורקים ליניארית, O(n), לכן לולאה זו הכתובה ביד, או ספרייה, היא התשובה הסטנדרטית לנתונים ממוינים. משתמשים בשוויון קפדני === כדי שלא יקרו הפתעות של המרת טיפוסים. השתמש בו לחיפושים חוזרים במערכים ממוינים; לחיפוש יחיד, indexOf פשוט יותר ומיון קודם יעלה יותר." },
      code: `function binarySearch(values, target) {
  let lo = 0;
  let hi = values.length - 1;
  while (lo <= hi) {
    const mid = Math.floor((lo + hi) / 2);
    if (values[mid] === target) return mid;
    if (values[mid] < target) lo = mid + 1; // right half
    else hi = mid - 1;                      // left half
  }
  return -1; // not present
}

const numbers = [2, 5, 8, 12, 16, 23, 38, 56]; // must be sorted
console.log("23 at index", binarySearch(numbers, 23));
console.log("10 not found (" + binarySearch(numbers, 10) + ")");
// No built-in binary search in JS: includes/indexOf scan linearly,
// so this hand-written loop (or a library) is the standard answer`,
      output: `23 at index 5
10 not found (-1)`,
      steps: [
        { en: "Line 13: numbers is sorted, the precondition for every step", he: "שורה 13: numbers ממוין, תנאי הקדם לכל שלב" },
        { en: "Line 14, search 23: lo=0 hi=7 mid=3 value 12<23 so lo=4; mid=5 value 23, returns 5", he: "שורה 14, חיפוש 23: lo=0 hi=7 mid=3 הערך 12<23 לכן lo=4; mid=5 הערך 23, מחזירה 5" },
        { en: "Line 15, search 10: mid=3 value 12>10 so hi=2; mid=1 value 5<10 so lo=2; mid=2 value 8<10 so lo=3; lo>hi, returns -1", he: "שורה 15, חיפוש 10: mid=3 הערך 12>10 לכן hi=2; mid=1 הערך 5<10 לכן lo=2; mid=2 הערך 8<10 לכן lo=3; lo>hi, מחזיר -1" },
        { en: "Line 5: Math.floor rounds the midpoint down; without it mid could be 3.5 and values[3.5] is undefined", he: "שורה 5: Math.floor מעגל את נקודת האמצע כלפי מטה; בלעדיו mid יכול להיות 3.5 ו-values[3.5] הוא undefined" },
        { en: "Lines 7-8: lo = mid + 1 / hi = mid - 1 exclude the checked middle, guaranteeing the range shrinks", he: "שורות 7-8: lo = mid + 1 / hi = mid - 1 מוציאות את האמצע שנבדק, ומבטיחות שהטווח מתכווץ" },
        { en: "Line 10: return -1 means absent; check for it before indexing with the result", he: "שורה 10: return -1 פירושו נעדר; בדוק זאת לפני שימוש בתוצאה כאינדקס" },
        { en: "Lines 16-17: no built-in binary search exists; includes/indexOf are linear scans", he: "שורות 16-17: לא קיים חיפוש בינארי מובנה; includes/indexOf הן סריקות לינאריות" },
      ],
    },
    {
      id: "recursion",
      category: "Functions",
      name: "Recursion: Factorial and Fibonacci",
      description: { en: "Recursion is a function calling itself on a smaller problem until a base case answers directly. Calls pile onto the call stack, each frame remembering its parameters and resume point, then unwind in reverse combining results. Factorial is the clean example: factorial(5) waits on 5 * factorial(4), down to factorial(1) = 1, then multiplies back up to 120. Fibonacci shows the trap: naive fib branches into fib(n-1) and fib(n-2), recomputing the same values exponentially many times. Memoization caches answers; here a Map stores each computed fib, checked with has/get and filled with set, making it linear. JavaScript engines do not reliably optimize tail calls, so deep recursion, tens of thousands of frames, overflows the stack with RangeError: Maximum call stack size exceeded. Use recursion for trees and nested data whose depth is naturally limited; use a loop for deep linear repetition.", he: "רקורסיה היא פונקציה שקוראת לעצמה על בעיה קטנה יותר עד שמקרה בסיס עונה ישירות. קריאות נערמות על מחסנית הקריאות, כל מסגרת זוכרת את הפרמטרים שלה ואת נקודת החידוש, ואז נפרקות בסדר הפוך תוך שילוב התוצאות. עצרת היא הדוגמה הנקייה: factorial(5) ממתינה ל־5 * factorial(4), עד ל־factorial(1) = 1, ואז מכפילה חזרה למעלה עד 120. פיבונאצ'י מראה את המלכודת: fib נאיבית מתפצלת ל־fib(n-1) ו־fib(n-2), ומחשבת מחדש את אותם ערכים מספר אקספוננציאלי של פעמים. מימואיזציה (memoization) שומרת תשובות במטמון; כאן Map שומרת כל fib שחושב, נבדקת עם has/get ומתמלאת עם set, מה שהופך אותה ללינארית. מנועי JavaScript לא מייעלים קריאות זנב באופן אמין, כך שרקורסיה עמוקה, עשרות אלפי מסגרות, גולשת מהמחסנית עם RangeError: Maximum call stack size exceeded. השתמש ברקורסיה לעצים ולנתונים מקוננים שהעומק שלהם מוגבל באופן טבעי; השתמש בלולאה לחזרה לינארית עמוקה." },
      code: `function factorial(n) {
  if (n <= 1) return 1;        // base case
  return n * factorial(n - 1); // smaller problem
}

// Memoization: cache each answer so fib stays linear, not exponential
const memo = new Map();
function fib(n) {
  if (n < 2) return n;
  if (memo.has(n)) return memo.get(n);
  const result = fib(n - 1) + fib(n - 2);
  memo.set(n, result);
  return result;
}

console.log("5! =", factorial(5));
console.log("fib(10) =", fib(10));
// Each call adds a stack frame; tens of thousands of nested
// calls overflow the stack with a RangeError`,
      output: `5! = 120
fib(10) = 55`,
      steps: [
        { en: "Line 16, factorial(5): nested calls factorial(4), 3, 2, 1 pile onto the call stack", he: "שורה 16, factorial(5): קריאות מקוננות factorial(4), 3, 2, 1 נערמות על מחסנית הקריאות" },
        { en: "Line 2: factorial(1) hits the base case and returns 1", he: "שורה 2: factorial(1) מגיע למקרה הבסיס ומחזיר 1" },
        { en: "Line 3 unwinding: 2*1, 3*2, 4*6, 5*24 = 120, prints '5! = 120'", he: "שורה 3 בפריקה: 2*1, 3*2, 4*6, 5*24 = 120, מדפיסה '5! = 120'" },
        { en: "Line 9: fib base case returns n for n < 2, so fib(0)=0, fib(1)=1", he: "שורה 9: מקרה הבסיס של fib מחזיר n עבור n < 2, כך ש־fib(0)=0, fib(1)=1" },
        { en: "Line 10: memo.has(n) checks the cache before computing; a hit returns instantly", he: "שורה 10: memo.has(n) בודק את המטמון לפני חישוב; פגיעה מחזירה מיד" },
        { en: "Lines 11-12: otherwise compute fib(n-1)+fib(n-2), store with memo.set, return; fib(10) prints 55", he: "שורות 11-12: אחרת חשב fib(n-1)+fib(n-2), שמור עם memo.set, החזר; fib(10) מדפיסה 55" },
        { en: "Lines 18-19: tens of thousands of nested calls throw RangeError; bound depth or use a loop", he: "שורות 18-19: עשרות אלפי קריאות מקוננות זורקות RangeError; הגבל את העומק או השתמש בלולאה" },
      ],
    },
  ],
  java: [
    {
      id: "stack-lifo",
      category: "Advanced",
      name: "Stack (LIFO) with ArrayDeque",
      description: { en: "A stack is last in, first out (LIFO): push and pop at the same end, the top, like a pile of plates; it exists for undo history, bracket matching, backtracking and every nested structure where the most recent item finishes first. Java has an old Stack class, but it extends Vector, is synchronized on every operation, and exposes list methods that break stack discipline, so the official documentation recommends ArrayDeque used through the Deque interface instead. Deque means double-ended queue; used as a stack its push, pop and peek are all O(1). Generics, Deque<String>, make the element type compiler-checked. pop and peek on an empty deque throw NoSuchElementException, so check isEmpty first; the alternative poll-style methods return null instead. Program to the Deque interface, not the concrete class, so the implementation can change without touching callers.", he: "מחסנית היא אחרון שנכנס, ראשון שיוצא (LIFO): דוחפים ומוציאים באותו קצה, הראש, כמו ערימת צלחות; היא קיימת להיסטוריית ביטול (undo), התאמת סוגריים, חזרה לאחור (backtracking) וכל מבנה מקונן שבו הפריט האחרון ביותר מסתיים ראשון. ל-Java יש מחלקת Stack ישנה, אבל היא מרחיבה את Vector, מסונכרנת בכל פעולה, וחושפת מתודות של רשימה ששוברות את משמעת המחסנית, לכן התיעוד הרשמי ממליץ במקום זאת על ArrayDeque בשימוש דרך ממשק Deque. Deque פירושו תור דו-קצוותי; בשימוש כמחסנית, push, pop ו-peek שלו הם כולם O(1). ג'נריקס, Deque<String>, הופכים את טיפוס הרכיב לנבדק על ידי המהדר. pop ו-peek על deque ריק זורקים NoSuchElementException, לכן בדקו isEmpty קודם; המתודות החלופיות בסגנון poll מחזירות null במקום זאת. תכנתו לממשק Deque, לא למחלקה הקונקרטית, כדי שהמימוש יוכל להשתנות בלי לגעת בקוראים." },
      code: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        // ArrayDeque is the recommended stack (the old Stack class is legacy)
        Deque<String> undo = new ArrayDeque<>();
        undo.push("type A");
        undo.push("type B");
        System.out.println("top: " + undo.peek()); // look, do not remove

        System.out.println("undone: " + undo.pop()); // last in, first out
        System.out.println("undone: " + undo.pop());
        System.out.println("empty: " + undo.isEmpty());
        // pop() on an empty deque throws NoSuchElementException
    }
}`,
      output: `top: type B
undone: type B
undone: type A
empty: true`,
      steps: [
        { en: "Line 6: Deque<String> undo = new ArrayDeque<>() creates an empty stack of strings", he: "שורה 6: Deque<String> undo = new ArrayDeque<>() יוצרת מחסנית ריקה של מחרוזות" },
        { en: "Lines 7-8: push('type A') then push('type B'); B is on top", he: "שורות 7-8: push('type A') ואז push('type B'); B נמצא למעלה" },
        { en: "Line 9: peek() reads the top without removing, prints 'top: type B'", he: "שורה 9: peek() קורא את הראש בלי להסיר, מדפיס 'top: type B'" },
        { en: "Line 11: pop() removes and returns 'type B', last in first out", he: "שורה 11: pop() מסירה ומחזירה 'type B', אחרון נכנס ראשון יוצא" },
        { en: "Line 12: pop() returns 'type A', stack empty", he: "שורה 12: pop() מחזיר 'type A', המחסנית ריקה" },
        { en: "Line 13: isEmpty() prints true", he: "שורה 13: isEmpty() מדפיס true" },
        { en: "Line 14: pop() now would throw NoSuchElementException; check isEmpty() before popping", he: "שורה 14: pop() עכשיו הייתה זורקת NoSuchElementException; בדוק isEmpty() לפני ההוצאה" },
      ],
    },
    {
      id: "queue-fifo",
      category: "Advanced",
      name: "Queue (FIFO) with ArrayDeque",
      description: { en: "A queue is first in, first out (FIFO): offer at the back, poll from the front, like a checkout line; it exists wherever arrival order must be honored, task workers, print spoolers, breadth-first search. In Java, ArrayDeque behind the Queue interface is the standard choice: offer, poll and peek are O(1) with no synchronization overhead. The method names come in pairs: offer/poll/peek return a special value on failure (false or null), while add/remove/element throw exceptions; for queues, poll and peek returning null on empty is usually the convenient behavior, but then null elements are forbidden because null means empty. Generics, Queue<String>, keep types checked at compile time. For multi-threaded producer-consumer work use a BlockingQueue from java.util.concurrent instead, which waits when empty or full.", he: "תור הוא ראשון נכנס, ראשון יוצא (FIFO): offer בסוף, poll מהחזית, כמו תור בקופה; הוא קיים בכל מקום שבו חייבים לכבד את סדר ההגעה, עובדי משימות, מנהלי הדפסה, חיפוש לרוחב. ב־Java, ArrayDeque מאחורי ממשק Queue הוא הבחירה הסטנדרטית: offer, poll ו־peek הם O(1) בלי תקורת סנכרון. שמות המתודות באים בזוגות: offer/poll/peek מחזירים ערך מיוחד בכישלון (false או null), בעוד add/remove/element זורקים חריגים; עבור תורים, poll ו־peek שמחזירים null כשהתור ריק הם בדרך כלל ההתנהגות הנוחה, אבל אז אסורים רכיבי null כי null פירושו ריק. ג'נריקס, Queue<String>, שומרים על בדיקת טיפוסים בזמן קומפילציה. לעבודת יצרן-צרכן מרובת חוטים השתמש במקום זאת ב־BlockingQueue מ־java.util.concurrent, שממתין כשהוא ריק או מלא." },
      code: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        // ArrayDeque: offer adds at the back, poll removes from the front
        Queue<String> tasks = new ArrayDeque<>();
        tasks.offer("email");   // enqueue
        tasks.offer("report");
        tasks.offer("backup");

        System.out.println("front: " + tasks.peek());
        System.out.println("done: " + tasks.poll()); // first in, first out
        System.out.println("done: " + tasks.poll());
        System.out.println("waiting: " + tasks.size() + " " + tasks.peek());
        // poll()/peek() return null when empty instead of throwing
    }
}`,
      output: `front: email
done: email
done: report
waiting: 1 backup`,
      steps: [
        { en: "Line 6: Queue<String> tasks = new ArrayDeque<>() creates an empty queue", he: "שורה 6: Queue<String> tasks = new ArrayDeque<>() יוצר תור ריק" },
        { en: "Lines 7-9: offer enqueues email, report, backup at the back", he: "שורות 7-9: offer מכניסה לתור את email, report, backup מאחור" },
        { en: "Line 11: peek() reads the front without removing, prints 'front: email'", he: "שורה 11: peek() קורא את החזית בלי להסיר, מדפיס 'front: email'" },
        { en: "Line 12: poll() removes and returns email, first in first out", he: "שורה 12: poll() מסיר ומחזיר את email, ראשון שנכנס ראשון שיוצא" },
        { en: "Line 13: poll() returns report next, arrival order preserved", he: "שורה 13: poll() מחזירה את report הבא בתור, סדר ההגעה נשמר" },
        { en: "Line 14: size() is 1 and peek() is backup, prints 'waiting: 1 backup'", he: "שורה 14: size() הוא 1 ו־peek() הוא backup, מדפיס 'waiting: 1 backup'" },
        { en: "Line 15: poll/peek on empty return null; remove/element would throw NoSuchElementException", he: "שורה 15: poll/peek על ריק מחזירים null; remove/element היו זורקים NoSuchElementException" },
      ],
    },
    {
      id: "binary-search",
      category: "Sorting & Searching",
      name: "Binary Search by Hand",
      description: { en: "Binary search finds a target in a sorted array by halving the range each step: check the middle, keep only the half that can contain the target, O(log n) instead of O(n) scanning. Sorted order is an absolute precondition. The Java-specific detail is the midpoint formula lo + (hi - lo) / 2: the naive (lo + hi) / 2 can overflow int when both indexes are near two billion, wrapping negative and crashing; this form never exceeds hi. It is a famous bug that lived in the JDK itself for years. In real code use Arrays.binarySearch for arrays or Collections.binarySearch for lists; note their contract differs: a negative return means absent, and the insertion point is encoded as -(insertionPoint) - 1. Use binary search for repeated lookups in sorted data; a HashSet gives O(1) membership when order does not matter.", he: "חיפוש בינארי מוצא יעד במערך ממוין על ידי חציית הטווח בכל צעד: בודקים את האמצע, שומרים רק את החצי שיכול להכיל את היעד, O(log n) במקום סריקת O(n). סדר ממוין הוא תנאי מקדים מוחלט. הפרט הייחודי ל־Java הוא נוסחת נקודת האמצע lo + (hi - lo) / 2: הנוסחה הנאיבית (lo + hi) / 2 יכולה לגלוש מעבר ל־int כששני האינדקסים קרובים לשני מיליארד, להתהפך לשלילי ולקרוס; הצורה הזו לעולם לא חורגת מ־hi. זהו באג מפורסם שחי ב־JDK עצמו במשך שנים. בקוד אמיתי השתמש ב־Arrays.binarySearch למערכים או ב־Collections.binarySearch לרשימות; שים לב שהחוזה שלהן שונה: החזרה שלילית פירושה לא נמצא, ונקודת ההכנסה מקודדת כ־-(insertionPoint) - 1. השתמש בחיפוש בינארי לחיפושים חוזרים בנתונים ממוינים; HashSet נותן חברות ב־O(1) כשהסדר לא משנה." },
      code: `import java.util.*;

public class Main {
    static int binarySearch(int[] values, int target) {
        int lo = 0, hi = values.length - 1;
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2; // overflow-safe midpoint
            if (values[mid] == target) return mid;
            if (values[mid] < target) lo = mid + 1; // right half
            else hi = mid - 1;                      // left half
        }
        return -1; // not present
    }

    public static void main(String[] args) {
        int[] numbers = {2, 5, 8, 12, 16, 23, 38, 56}; // must be sorted
        System.out.println("23 at index " + binarySearch(numbers, 23));
        System.out.println("10 not found (" + binarySearch(numbers, 10) + ")");
        // Built-in: Arrays.binarySearch (negative result means absent)
        System.out.println("built-in: " + Arrays.binarySearch(numbers, 23));
    }
}`,
      output: `23 at index 5
10 not found (-1)
built-in: 5`,
      steps: [
        { en: "Line 16: numbers is sorted ascending, the precondition", he: "שורה 16: numbers ממוין בסדר עולה, תנאי הקדם" },
        { en: "Line 17, search 23: lo=0 hi=7 mid=3 value 12<23 so lo=4; mid=5 value 23, returns 5", he: "שורה 17, חיפוש 23: lo=0 hi=7 mid=3 הערך 12<23 לכן lo=4; mid=5 הערך 23, מחזיר 5" },
        { en: "Line 18, search 10: mid=3 value 12>10 hi=2; mid=1 value 5<10 lo=2; mid=2 value 8<10 lo=3; lo>hi returns -1", he: "שורה 18, חיפוש 10: mid=3 הערך 12>10 hi=2; mid=1 הערך 5<10 lo=2; mid=2 הערך 8<10 lo=3; lo>hi מחזירה -1" },
        { en: "Line 7: lo + (hi - lo) / 2 avoids the int overflow that (lo + hi) / 2 can hit on huge arrays", he: "שורה 7: lo + (hi - lo) / 2 נמנע מגלישת int ש־(lo + hi) / 2 עלול להיתקל בה במערכים ענקיים" },
        { en: "Lines 9-10: lo = mid + 1 / hi = mid - 1 exclude the checked middle so the range always shrinks", he: "שורות 9-10: lo = mid + 1 / hi = mid - 1 מוציאים את האמצע שנבדק כדי שהטווח תמיד יתכווץ" },
        { en: "Line 12: -1 signals absent in this hand-written version", he: "שורה 12: -1 מסמן לא נמצא בגרסה הכתובה ביד הזו" },
        { en: "Lines 19-20: Arrays.binarySearch returns 5 here; for absent values it returns -(insertionPoint) - 1, not just -1", he: "שורות 19-20: Arrays.binarySearch מחזיר 5 כאן; עבור ערכים נעדרים הוא מחזיר -(insertionPoint) - 1, לא רק -1" },
      ],
    },
    {
      id: "recursion",
      category: "Functions",
      name: "Recursion: Factorial and Fibonacci",
      description: { en: "Recursion is a method calling itself on a smaller problem until a base case answers directly; calls pile onto the call stack and unwind in reverse. Factorial: factorial(5) waits on 5 * factorial(4) down to factorial(1) = 1, then multiplies back to 120; long is used because int overflows at 13!. Fibonacci naive branches exponentially, recomputing the same values; memoization with a HashMap caches each answer, checked with containsKey/get and stored with put, making it linear. The map is passed as a parameter so each top-level call can start with a fresh cache. Java has no tail-call optimization: even a tail-recursive method consumes a frame per call, so deep recursion, typically thousands to tens of thousands of frames depending on stack size, ends in StackOverflowError. Use recursion for trees and divide-and-conquer with bounded depth; convert deep linear recursion to a loop.", he: "רקורסיה היא מתודה שקוראת לעצמה על בעיה קטנה יותר עד שמקרה בסיס עונה ישירות; קריאות נערמות על מחסנית הקריאות ומתפרקות בסדר הפוך. עצרת: factorial(5) ממתין ל-5 * factorial(4) עד למטה ל-factorial(1) = 1, אחר כך מכפיל בחזרה ל-120; משתמשים ב-long משום ש-int גולש ב-13!. פיבונאצ'י נאיבי מתפצל באופן מעריכי, מחשב מחדש את אותם ערכים; מימואיזציה (memoization) עם HashMap שומרת במטמון כל תשובה, נבדקת עם containsKey/get ונשמרת עם put, מה שהופך אותו ללינארי. המפה מועברת כפרמטר כדי שכל קריאה ברמה העליונה תוכל להתחיל עם מטמון חדש. ל-Java אין אופטימיזציית קריאת זנב (tail-call optimization): אפילו מתודה רקורסיבית-זנב צורכת מסגרת לכל קריאה, לכן רקורסיה עמוקה, בדרך כלל אלפי עד עשרות אלפי מסגרות בהתאם לגודל המחסנית, מסתיימת ב-StackOverflowError. השתמשו ברקורסיה לעצים ולחלק-וכבוש עם עומק מוגבל; המירו רקורסיה לינארית עמוקה ללולאה." },
      code: `import java.util.*;

public class Main {
    static long factorial(int n) {
        if (n <= 1) return 1;        // base case
        return n * factorial(n - 1); // smaller problem
    }

    static long fib(int n, Map<Integer, Long> memo) {
        if (n < 2) return n;
        if (memo.containsKey(n)) return memo.get(n); // cached answer
        long result = fib(n - 1, memo) + fib(n - 2, memo);
        memo.put(n, result);
        return result;
    }

    public static void main(String[] args) {
        System.out.println("5! = " + factorial(5));
        System.out.println("fib(10) = " + fib(10, new HashMap<>()));
        // No tail-call optimization: deep recursion ends in
        // StackOverflowError, so prefer a loop for very deep input
    }
}`,
      output: `5! = 120
fib(10) = 55`,
      steps: [
        { en: "Line 18, factorial(5): calls nest down factorial(4), 3, 2, 1", he: "שורה 18, factorial(5): הקריאות מקננות כלפי מטה factorial(4), 3, 2, 1" },
        { en: "Line 5: base case n <= 1 returns 1", he: "שורה 5: מקרה בסיס n <= 1 מחזיר 1" },
        { en: "Line 6 unwinding: 2, 6, 24, 120, prints '5! = 120'; long avoids int overflow beyond 12!", he: "שורה 6 מתפרקת: 2, 6, 24, 120, מדפיס '5! = 120'; long נמנע מגלישת int מעבר ל-12!" },
        { en: "Line 10: fib base case returns n for n < 2", he: "שורה 10: מקרה הבסיס של fib מחזיר n עבור n < 2" },
        { en: "Line 11: memo.containsKey(n) returns the cached answer instead of recomputing", he: "שורה 11: memo.containsKey(n) מחזיר את התשובה מהמטמון במקום לחשב מחדש" },
        { en: "Lines 12-13: compute fib(n-1)+fib(n-2), memo.put stores it, return; fib(10) prints 55", he: "שורות 12-13: מחשב fib(n-1)+fib(n-2), הפעולה memo.put שומרת זאת, מחזיר; fib(10) מדפיס 55" },
        { en: "Lines 20-21: no tail-call optimization, deep recursion throws StackOverflowError; use a loop when depth is unbounded", he: "שורות 20-21: אין אופטימיזציית קריאת זנב, רקורסיה עמוקה זורקת StackOverflowError; השתמש בלולאה כשהעומק אינו מוגבל" },
      ],
    },
  ],
  cpp: [
    {
      id: "stack-lifo",
      category: "Advanced",
      name: "Stack (LIFO) with std::stack",
      description: { en: "A stack is last in, first out (LIFO): push and pop at the same end, the top; it exists for undo, bracket matching, backtracking and nested structures. In C++, std::stack is a container adapter: it wraps another container, deque by default, and exposes only push, top, pop, size and empty, so the LIFO discipline is enforced by the type itself; you cannot accidentally iterate or index into it. The quirk to learn: pop returns void, it removes but does not hand you the value, a design for exception safety, so the pattern is read top() first, then pop(). Calling top or pop on an empty stack is undefined behavior, no exception, possibly a crash or garbage, so check empty() first. Templates make it type-safe for any element type with zero runtime overhead.", he: "מחסנית היא אחרון נכנס, ראשון יוצא (LIFO): push ו־pop באותו קצה, החלק העליון; היא קיימת עבור ביטול פעולה, התאמת סוגריים, חזרה לאחור ומבנים מקוננים. ב־C++, std::stack הוא מתאם מכולה: הוא עוטף מכולה אחרת, deque כברירת מחדל, וחושף רק push, top, pop, size ו־empty, כך שמשמעת LIFO נאכפת על ידי הטיפוס עצמו; אינך יכול בטעות לבצע איטרציה עליו או לגשת אליו באינדקס. המוזרות ללמוד: pop מחזיר void, הוא מסיר אך לא מוסר לך את הערך, עיצוב למען בטיחות חריגים, לכן הדפוס הוא קרא קודם top(), ואז pop(). קריאה ל־top או pop על מחסנית ריקה היא התנהגות לא מוגדרת, בלי חריג, אולי קריסה או זבל, לכן בדוק קודם empty(). תבניות הופכות אותו לבטוח טיפוסים לכל טיפוס רכיב עם אפס תקורה בזמן ריצה." },
      code: `#include <iostream>
#include <stack>
#include <string>
using namespace std;

int main() {
    stack<string> undo;      // adapter over deque by default
    undo.push("type A");
    undo.push("type B");
    cout << "top: " << undo.top() << "\\n"; // peek: look, do not remove

    cout << "undone: " << undo.top() << "\\n"; // pop returns nothing,
    undo.pop();                                // so read top() first
    cout << "undone: " << undo.top() << "\\n";
    undo.pop();
    cout << boolalpha << "empty: " << undo.empty() << "\\n";
    // top()/pop() on an empty stack is undefined behavior: check empty()
    return 0;
}`,
      output: `top: type B
undone: type B
undone: type A
empty: true`,
      steps: [
        { en: "Line 7: stack<string> undo creates an empty stack adapter over a deque", he: "שורה 7: stack<string> undo יוצר מתאם מחסנית ריק מעל deque" },
        { en: "Lines 8-9: push('type A') then push('type B'); B is on top", he: "שורות 8-9: push('type A') ואז push('type B'); B נמצא בראש" },
        { en: "Line 10: top() peeks without removing, prints 'top: type B'", he: "שורה 10: top() מציץ בלי להסיר, מדפיס 'top: type B'" },
        { en: "Lines 12-13: print top() first because pop() returns nothing, then pop removes 'type B'", he: "שורות 12-13: מדפיסים top() קודם משום ש-pop() אינו מחזיר דבר, אחר כך pop מסיר את 'type B'" },
        { en: "Lines 14-15: same pattern prints and removes 'type A'", he: "שורות 14-15: אותו דפוס מדפיס ומסיר את 'type A'" },
        { en: "Line 16: boolalpha makes bool print as true/false; empty() prints true", he: "שורה 16: boolalpha גורם ל־bool להדפיס כ־true/false; empty() מדפיס true" },
        { en: "Line 17: top/pop on empty is undefined behavior; check empty() before every pop", he: "שורה 17: top/pop על ריק הוא התנהגות לא מוגדרת; בדקו empty() לפני כל pop" },
      ],
    },
    {
      id: "queue-fifo",
      category: "Advanced",
      name: "Queue (FIFO) with std::queue",
      description: { en: "A queue is first in, first out (FIFO): push at the back, pop from the front, like a checkout line; it exists wherever arrival order matters, task queues, breadth-first search, buffering. std::queue is a container adapter over deque exposing only push, front, back, pop, size and empty, all O(1), enforcing FIFO discipline by type. As with std::stack, pop returns void for exception safety: read front() first, then pop(). front or pop on an empty queue is undefined behavior, check empty() first. If you need iteration or access to both ends, use std::deque directly and give up the enforced discipline. For priority order instead of arrival order, std::priority_queue is the sibling adapter.", he: "תור הוא ראשון נכנס, ראשון יוצא (FIFO): דוחפים מאחור, מוציאים מהחזית, כמו תור בקופה; הוא קיים בכל מקום שסדר ההגעה משנה, תורי משימות, חיפוש לרוחב, חציצה (buffering). std::queue הוא מתאם מיכל מעל deque שחושף רק push, front, back, pop, size ו־empty, כולם O(1), ואוכף משמעת FIFO באמצעות הטיפוס. כמו ב־std::stack, pop מחזירה void למען בטיחות חריגים: קרא קודם front(), ואז pop(). front או pop על תור ריק הם התנהגות לא מוגדרת, בדוק קודם empty(). אם אתה צריך איטרציה או גישה לשני הקצוות, השתמש ב־std::deque ישירות וותר על המשמעת הנאכפת. לסדר עדיפות במקום סדר הגעה, std::priority_queue הוא המתאם האח." },
      code: `#include <iostream>
#include <queue>
#include <string>
using namespace std;

int main() {
    queue<string> tasks;     // first in, first out
    tasks.push("email");     // enqueue at the back
    tasks.push("report");
    tasks.push("backup");

    cout << "front: " << tasks.front() << "\\n"; // peek
    cout << "done: " << tasks.front() << "\\n";  // pop returns nothing
    tasks.pop();
    cout << "done: " << tasks.front() << "\\n";
    tasks.pop();
    cout << "waiting: " << tasks.size() << " " << tasks.front() << "\\n";
    return 0;
}`,
      output: `front: email
done: email
done: report
waiting: 1 backup`,
      steps: [
        { en: "Line 7: queue<string> tasks creates an empty FIFO adapter over a deque", he: "שורה 7: queue<string> tasks יוצר מתאם FIFO ריק מעל deque" },
        { en: "Lines 8-10: push enqueues email, report, backup at the back", he: "שורות 8-10: push מכניס לתור את email, report, backup מאחור" },
        { en: "Line 12: front() peeks at the oldest item, prints 'front: email'", he: "שורה 12: front() מציצה בפריט הישן ביותר, מדפיסה 'front: email'" },
        { en: "Lines 13-14: print front() then pop(), because pop returns void; email leaves first", he: "שורות 13-14: הדפס front() ואז pop(), כי pop מחזיר void; email יוצא ראשון" },
        { en: "Lines 15-16: same pattern removes report", he: "שורות 15-16: אותו דפוס מסיר את report" },
        { en: "Line 17: size() is 1 and front() is backup, prints 'waiting: 1 backup'", he: "שורה 17: size() הוא 1 ו־front() הוא backup, מדפיסה 'waiting: 1 backup'" },
        { en: "Lines 13-16: front/pop on an empty queue is undefined behavior; check empty() first in real code", he: "שורות 13-16: front/pop על תור ריק היא התנהגות לא מוגדרת; בדוק קודם empty() בקוד אמיתי" },
      ],
    },
    {
      id: "binary-search",
      category: "Sorting & Searching",
      name: "Binary Search by Hand",
      description: { en: "Binary search finds a target in a sorted container by halving the range: check the middle, keep only the half that can contain the target, O(log n) instead of O(n). Sorted order is an absolute precondition. The vector is passed as const vector<int>&, a reference with a no-modify promise, so no copy is made. The midpoint lo + (hi - lo) / 2 avoids overflow on huge containers. In real C++ code, <algorithm> provides std::binary_search (yes/no), std::lower_bound (first position not less than target, the insertion point) and std::equal_range, all working on any sorted range through iterators, not just vectors. lower_bound returning end() means every element is smaller. Use these instead of hand-rolling; hand-write only to learn. For unsorted repeated lookups, unordered_set membership is O(1) average.", he: "חיפוש בינארי מוצא מטרה במיכל ממוין על ידי חציית הטווח: בודקים את האמצע, שומרים רק את החצי שיכול להכיל את המטרה, O(log n) במקום O(n). סדר ממוין הוא תנאי קדם מוחלט. ה-vector מועבר כ-const vector<int>&, הפניה עם הבטחה לא לשנות, כך שלא נוצר עותק. נקודת האמצע lo + (hi - lo) / 2 נמנעת מגלישה במיכלים ענקיים. בקוד C++ אמיתי, <algorithm> מספק את std::binary_search (כן/לא), std::lower_bound (המיקום הראשון שאינו קטן מהמטרה, נקודת ההכנסה) ו-std::equal_range, כולם עובדים על כל טווח ממוין דרך איטרטורים, לא רק vectors. כאשר lower_bound מחזיר end() פירושו שכל רכיב קטן יותר. השתמשו באלה במקום לכתוב ידנית; כתבו ידנית רק כדי ללמוד. לחיפושים חוזרים לא ממוינים, חברות ב-unordered_set היא O(1) בממוצע." },
      code: `#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

int binarySearch(const vector<int>& values, int target) {
    int lo = 0, hi = (int)values.size() - 1;
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2; // overflow-safe midpoint
        if (values[mid] == target) return mid;
        if (values[mid] < target) lo = mid + 1; // right half
        else hi = mid - 1;                      // left half
    }
    return -1; // not present
}

int main() {
    vector<int> numbers = {2, 5, 8, 12, 16, 23, 38, 56}; // sorted
    cout << "23 at index " << binarySearch(numbers, 23) << "\\n";
    cout << "10 not found (" << binarySearch(numbers, 10) << ")\\n";
    // Built-in: lower_bound gives the first position >= target
    auto it = lower_bound(numbers.begin(), numbers.end(), 23);
    cout << "built-in: " << (it - numbers.begin()) << "\\n";
    return 0;
}`,
      output: `23 at index 5
10 not found (-1)
built-in: 5`,
      steps: [
        { en: "Line 18: numbers is sorted, the precondition; vector<int> holds it contiguously", he: "שורה 18: numbers ממוינת, התנאי המקדים; vector<int> מחזיק אותה ברציפות" },
        { en: "Line 19, search 23: lo=0 hi=7 mid=3 value 12<23 lo=4; mid=5 value 23, returns 5", he: "שורה 19, חיפוש 23: lo=0 hi=7 mid=3 הערך 12<23 lo=4; mid=5 הערך 23, מחזיר 5" },
        { en: "Line 20, search 10: mid=3 value 12>10 hi=2; mid=1 value 5<10 lo=2; mid=2 value 8<10 lo=3; lo>hi returns -1", he: "שורה 20, חיפוש 10: mid=3 הערך 12>10 hi=2; mid=1 הערך 5<10 lo=2; mid=2 הערך 8<10 lo=3; lo>hi מחזיר -1" },
        { en: "Line 6: const vector<int>& passes by reference without copying and promises not to modify", he: "שורה 6: const vector<int>& מעבירה לפי הפניה בלי להעתיק ומבטיחה לא לשנות" },
        { en: "Line 9: lo + (hi - lo) / 2 is the overflow-safe midpoint", he: "שורה 9: lo + (hi - lo) / 2 היא נקודת האמצע הבטוחה מגלישה" },
        { en: "Lines 21-22: lower_bound returns an iterator to 23; subtracting begin() converts it to index 5", he: "שורות 21-22: lower_bound מחזיר איטרטור ל-23; חיסור begin() ממיר אותו לאינדקס 5" },
        { en: "Line 14: -1 means absent here; lower_bound instead gives the insertion point, end() if beyond all elements", he: "שורה 14: -1 פירושו לא נמצא כאן; lower_bound במקום זאת נותנת את נקודת ההכנסה, end() אם מעבר לכל האיברים" },
      ],
    },
    {
      id: "recursion",
      category: "Functions",
      name: "Recursion: Factorial and Fibonacci",
      description: { en: "Recursion is a function calling itself on a smaller problem until a base case answers directly; frames pile on the call stack and unwind in reverse. Factorial returns long long because int overflows at 13!. Naive Fibonacci branches exponentially; memoization here uses a vector<long long> as the cache, indexed by n, with -1 as the not-computed sentinel, possible because fib results are never negative. The memo vector is passed by reference, vector<long long>&, so all recursive calls share one cache instead of copying it. Compilers may optimize simple tail recursion, but it is not guaranteed by the language, so deep recursion, tens of thousands of frames, overflows the stack and crashes the program with no exception to catch. Use recursion for trees and divide-and-conquer with bounded depth; loop for deep linear work.", he: "רקורסיה היא פונקציה שקוראת לעצמה על בעיה קטנה יותר עד שמקרה בסיס עונה ישירות; מסגרות נערמות על מחסנית הקריאות ונפרמות בסדר הפוך. עצרת מחזירה long long כי int גולש ב־13!. פיבונאצ'י נאיבי מסתעף אקספוננציאלית; ממואיזציה כאן משתמשת ב־vector<long long> כמטמון, מאונדקס לפי n, עם -1 כערך הסימון ל'לא חושב', אפשרי כי תוצאות fib לעולם אינן שליליות. וקטור memo מועבר בהפניה, vector<long long>&, כך שכל הקריאות הרקורסיביות חולקות מטמון אחד במקום להעתיק אותו. מהדרים עשויים לייעל רקורסיית זנב פשוטה, אבל השפה אינה מבטיחה זאת, לכן רקורסיה עמוקה, עשרות אלפי מסגרות, גולשת מהמחסנית ומקריסה את התוכנית בלי חריג לתפוס. השתמש ברקורסיה לעצים ולהפרד ומשול עם עומק מוגבל; בלולאה לעבודה ליניארית עמוקה." },
      code: `#include <iostream>
#include <vector>
using namespace std;

long long factorial(int n) {
    if (n <= 1) return 1;        // base case
    return n * factorial(n - 1); // smaller problem
}

long long fib(int n, vector<long long>& memo) {
    if (n < 2) return n;
    if (memo[n] != -1) return memo[n]; // cached answer
    return memo[n] = fib(n - 1, memo) + fib(n - 2, memo);
}

int main() {
    cout << "5! = " << factorial(5) << "\\n";
    vector<long long> memo(11, -1);    // -1 means "not computed yet"
    cout << "fib(10) = " << fib(10, memo) << "\\n";
    // Every call uses a stack frame; recursion tens of thousands
    // deep overflows the stack and crashes the program
    return 0;
}`,
      output: `5! = 120
fib(10) = 55`,
      steps: [
        { en: "Line 17, factorial(5): calls nest factorial(4), 3, 2, 1", he: "שורה 17, factorial(5): קריאות מקננות factorial(4), 3, 2, 1" },
        { en: "Line 6: base case n <= 1 returns 1", he: "שורה 6: מקרה הבסיס n <= 1 מחזיר 1" },
        { en: "Line 7 unwinding: 2, 6, 24, 120, prints '5! = 120'; long long delays overflow to 21!", he: "שורה 7 בהיפרמות: 2, 6, 24, 120, מדפיס '5! = 120'; long long דוחה גלישה ל־21!" },
        { en: "Line 11: fib base case returns n for n < 2", he: "שורה 11: מקרה הבסיס של fib מחזיר n עבור n < 2" },
        { en: "Line 12: memo[n] != -1 means already computed, return the cached value", he: "שורה 12: memo[n] != -1 פירושו כבר חושב, החזר את הערך מהמטמון" },
        { en: "Line 13: compute, store into memo[n] and return in one expression; fib(10) prints 55", he: "שורה 13: חשב, שמור לתוך memo[n] והחזר בביטוי אחד; fib(10) מדפיס 55" },
        { en: "Line 18: memo(11, -1) creates 11 slots filled with -1, sized for fib(10) indexes 0..10", he: "שורה 18: memo(11, -1) יוצר 11 משבצות מלאות ב--1, בגודל מתאים לאינדקסים 0..10 של fib(10)" },
        { en: "Lines 20-21: deep recursion overflows the stack and crashes; no exception exists to catch it", he: "שורות 20-21: רקורסיה עמוקה גולשת מהמחסנית וקורסת; אין חריג שאפשר לתפוס אותו" },
      ],
    },
  ],
  c: [
    {
      id: "stack-lifo",
      category: "Advanced",
      name: "Stack (LIFO) with an Array and Top Index",
      description: { en: "A stack is last in, first out (LIFO): push and pop at the same end, the top, like a pile of plates; it exists for undo, bracket matching, backtracking and nested structures. C has no built-in stack, containers or generics, so you build one: a fixed array items[CAPACITY] plus an int top that is both the count and the next free slot, making the top element items[top - 1]. The discipline and the safety are entirely yours: push must check fullness and refuse instead of writing past the array, which would corrupt adjacent memory silently; pop must signal empty, here by returning NULL, and the caller must check. static on the variables and functions keeps them private to this file. This version stores pointers to string literals; a general stack would store values or void pointers. Fixed capacity is the trade: simple and allocation-free, but a hard limit you must size correctly.", he: "מחסנית היא אחרון נכנס, ראשון יוצא (LIFO): push ו־pop באותו קצה, החלק העליון, כמו ערימת צלחות; היא קיימת עבור ביטול פעולה, התאמת סוגריים, חזרה לאחור ומבנים מקוננים. ל־C אין מחסנית מובנית, מכולות או ג'נריקס, לכן אתה בונה אחת: מערך קבוע items[CAPACITY] ועוד int top שהוא גם הספירה וגם החריץ הפנוי הבא, כך שהרכיב העליון הוא items[top - 1]. המשמעת והבטיחות הן כולן שלך: push חייב לבדוק מלאות ולסרב במקום לכתוב מעבר למערך, מה שהיה משחית זיכרון סמוך בשקט; pop חייב לאותת ריק, כאן על ידי החזרת NULL, והקורא חייב לבדוק. static על המשתנים והפונקציות שומר אותם פרטיים לקובץ זה. גרסה זו שומרת מצביעים לליטרלי מחרוזת; מחסנית כללית תשמור ערכים או מצביעי void. קיבולת קבועה היא הפשרה: פשוטה ובלי הקצאות, אבל מגבלה קשיחה שחייבים לקבוע את גודלה נכון." },
      code: `#include <stdbool.h>
#include <stdio.h>
#include <string.h>

#define CAPACITY 8

/* No built-in stack in C: a fixed array plus a top index.
   top is the count, so the top element is items[top - 1]. */
static const char *items[CAPACITY];
static int top = 0;

static bool push(const char *value) {
    if (top == CAPACITY) return false; /* full: refuse, do not overflow */
    items[top++] = value;
    return true;
}

static const char *pop(void) {
    if (top == 0) return NULL;         /* empty: caller must check */
    return items[--top];
}

int main(void) {
    push("type A");
    push("type B");
    printf("top: %s\\n", items[top - 1]); /* peek */
    printf("undone: %s\\n", pop());       /* last in, first out */
    printf("undone: %s\\n", pop());
    printf("empty: %d\\n", top == 0);     /* C prints bool as 1 or 0 */
    return 0;
}`,
      output: `top: type B
undone: type B
undone: type A
empty: 1`,
      steps: [
        { en: "Lines 9-10: items[8] is the storage, top = 0 means empty and also the next free slot", he: "שורות 9-10: items[8] הוא האחסון, top = 0 פירושו ריק וגם המשבצת הפנויה הבאה" },
        { en: "Line 24: push('type A') stores at items[0], top becomes 1", he: "שורה 24: push('type A') שומרת ב־items[0], top הופך ל־1" },
        { en: "Line 25: push('type B') stores at items[1], top becomes 2", he: "שורה 25: push('type B') שומר ב־items[1], top הופך ל־2" },
        { en: "Line 26: items[top - 1] is items[1], peeks and prints 'top: type B'", he: "שורה 26: items[top - 1] הוא items[1], מציץ ומדפיס 'top: type B'" },
        { en: "Line 27: pop() decrements top to 1 and returns items[1], 'type B', last in first out", he: "שורה 27: pop() מקטינה את top ל־1 ומחזירה items[1], 'type B', אחרון נכנס ראשון יוצא" },
        { en: "Line 28: pop() returns 'type A', top is 0", he: "שורה 28: pop() מחזיר 'type A', top הוא 0" },
        { en: "Line 29: top == 0 prints 1, C prints bool as 1 or 0 with %d", he: "שורה 29: top == 0 מדפיס 1, C מדפיסה bool כ-1 או 0 עם %d" },
        { en: "Lines 13 and 19: push returns false when full, pop returns NULL when empty; ignoring either corrupts memory or crashes", he: "שורות 13 ו־19: push מחזירה false כשהיא מלאה, pop מחזירה NULL כשהיא ריקה; התעלמות מכל אחת מהן משחיתה זיכרון או קורסת" },
      ],
    },
    {
      id: "queue-fifo",
      category: "Advanced",
      name: "Queue (FIFO) as a Circular Buffer",
      description: { en: "A queue is first in, first out (FIFO): enqueue at the back, dequeue from the front; it exists wherever arrival order matters. In C the classic implementation is a circular buffer, also called a ring buffer: a fixed array where indexes wrap around using modulo, the remainder operator, so the front can advance forever without shifting elements or running off the end. head is the index of the front element; count tracks how many slots are used, which is essential because head alone cannot distinguish full from empty, both can have the same head position. The back slot is (head + count) % CAPACITY. Both operations are O(1) and allocation-free, which is why ring buffers are everywhere in embedded systems, audio and network drivers. The trade is fixed capacity: enqueue must refuse when full, dequeue returns NULL when empty, and callers must honor both.", he: "תור הוא ראשון נכנס, ראשון יוצא (FIFO): enqueue בסוף, dequeue מהחזית; הוא קיים בכל מקום שבו סדר ההגעה חשוב. ב־C המימוש הקלאסי הוא מאגר מעגלי, נקרא גם מאגר טבעת: מערך קבוע שבו אינדקסים מתעטפים סביב באמצעות modulo, אופרטור השארית, כך שהחזית יכולה להתקדם לנצח בלי להזיז רכיבים או לרוץ מהקצה. head הוא האינדקס של רכיב החזית; count עוקב אחר כמה חריצים בשימוש, מה שחיוני כי head לבדו אינו יכול להבחין בין מלא לריק, לשניהם יכולה להיות אותה עמדת head. חריץ הסוף הוא (head + count) % CAPACITY. שתי הפעולות הן O(1) ובלי הקצאות, וזו הסיבה שמאגרי טבעת נמצאים בכל מקום במערכות משובצות, שמע ומנהלי רשת. הפשרה היא קיבולת קבועה: enqueue חייב לסרב כשהוא מלא, dequeue מחזיר NULL כשהוא ריק, והקוראים חייבים לכבד את שניהם." },
      code: `#include <stdbool.h>
#include <stdio.h>

#define CAPACITY 4

/* Circular buffer: head and the back slot wrap around with modulo,
   so dequeuing never shifts the remaining elements. */
static const char *items[CAPACITY];
static int head = 0;  /* index of the front element */
static int count = 0; /* how many slots are in use */

static bool enqueue(const char *value) {
    if (count == CAPACITY) return false;      /* full */
    items[(head + count) % CAPACITY] = value; /* back slot, wrapping */
    count++;
    return true;
}

static const char *dequeue(void) {
    if (count == 0) return NULL;              /* empty */
    const char *value = items[head];
    head = (head + 1) % CAPACITY;             /* front moves, wraps */
    count--;
    return value;
}

int main(void) {
    enqueue("email");
    enqueue("report");
    enqueue("backup");
    printf("front: %s\\n", items[head]);  /* peek */
    printf("done: %s\\n", dequeue());     /* first in, first out */
    printf("done: %s\\n", dequeue());
    printf("waiting: %d %s\\n", count, items[head]);
    return 0;
}`,
      output: `front: email
done: email
done: report
waiting: 1 backup`,
      steps: [
        { en: "Lines 8-10: items[4] storage, head = 0 front index, count = 0 used slots", he: "שורות 8-10: items[4] אחסון, head = 0 אינדקס החזית, count = 0 משבצות בשימוש" },
        { en: "Lines 28-30: enqueue email at slot 0, report at 1, backup at 2; count is 3", he: "שורות 28-30: הכנס לתור את email במשבצת 0, report ב־1, backup ב־2; count הוא 3" },
        { en: "Line 31: items[head] peeks, prints 'front: email'", he: "שורה 31: items[head] מציץ, מדפיס 'front: email'" },
        { en: "Line 32: dequeue returns email, head advances to 1, count 2; nothing shifts", he: "שורה 32: הוצאה מהתור מחזירה email, head מתקדם ל-1, count 2; שום דבר לא זז" },
        { en: "Line 33: dequeue returns report, head 2, count 1", he: "שורה 33: dequeue מחזירה report, head הוא 2, count הוא 1" },
        { en: "Line 34: prints 'waiting: 1 backup' from count and items[head]", he: "שורה 34: מדפיס 'waiting: 1 backup' מ־count ומ־items[head]" },
        { en: "Line 14: back slot (head + count) % CAPACITY wraps around, so slot reuse is automatic after dequeues", he: "שורה 14: משבצת האחור (head + count) % CAPACITY מתגלגלת סביב, כך ששימוש חוזר במשבצות הוא אוטומטי אחרי הוצאות מהתור" },
        { en: "Lines 13 and 20: full refuses with false, empty returns NULL; count separates full from empty", he: "שורות 13 ו־20: מלא מסרב עם false, ריק מחזיר NULL; count מבדיל בין מלא לריק" },
      ],
    },
    {
      id: "binary-search",
      category: "Sorting & Searching",
      name: "Binary Search by Hand",
      description: { en: "Binary search finds a target in a sorted array by halving the range: check the middle, keep only the half that can contain the target, O(log n) instead of O(n) scanning; sorted order is an absolute precondition. C specifics: the function receives const int *values, a pointer to the first element, plus an explicit length, because arrays decay to pointers and carry no size. The midpoint lo + (hi - lo) / 2 avoids overflow. The standard library provides bsearch in <stdlib.h>: it is generic over element type using void pointers, untyped addresses, and a comparator function you supply that returns negative, zero or positive; it returns a pointer to the found element or NULL. Subtracting the base pointer, found - numbers, converts that pointer back to an index. The comparator here subtracts ints, fine for small values but a known overflow trap for extreme ones; comparing with ifs is safer.", he: "חיפוש בינארי מוצא מטרה במערך ממוין על ידי חציית הטווח: בדוק את האמצע, שמור רק את החצי שיכול להכיל את המטרה, O(log n) במקום סריקת O(n); סדר ממוין הוא תנאי קדם מוחלט. ייחודיות C: הפונקציה מקבלת const int *values, מצביע לרכיב הראשון, ועוד אורך מפורש, כי מערכים מתפרקים למצביעים ואינם נושאים גודל. נקודת האמצע lo + (hi - lo) / 2 נמנעת מגלישה. הספרייה הסטנדרטית מספקת bsearch ב־<stdlib.h>: היא גנרית לטיפוס רכיב באמצעות מצביעי void, כתובות בלי טיפוס, ופונקציית השוואה שאתה מספק שמחזירה שלילי, אפס או חיובי; היא מחזירה מצביע לרכיב שנמצא או NULL. חיסור מצביע הבסיס, found - numbers, ממיר את המצביע הזה בחזרה לאינדקס. פונקציית ההשוואה כאן מחסרת ints, בסדר לערכים קטנים אבל מלכודת גלישה ידועה לערכים קיצוניים; השוואה עם ifs בטוחה יותר." },
      code: `#include <stdio.h>
#include <stdlib.h>

static int binary_search(const int *values, int length, int target) {
    int lo = 0, hi = length - 1;
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2; /* overflow-safe midpoint */
        if (values[mid] == target) return mid;
        if (values[mid] < target) lo = mid + 1; /* right half */
        else hi = mid - 1;                      /* left half */
    }
    return -1; /* not present */
}

static int compare_ints(const void *a, const void *b) {
    return *(const int *)a - *(const int *)b;
}

int main(void) {
    int numbers[] = {2, 5, 8, 12, 16, 23, 38, 56}; /* must be sorted */
    int length = (int)(sizeof(numbers) / sizeof(numbers[0]));
    printf("23 at index %d\\n", binary_search(numbers, length, 23));
    printf("10 not found (%d)\\n", binary_search(numbers, length, 10));
    /* Built-in: bsearch returns a pointer, or NULL when absent */
    int key = 23;
    int *found = bsearch(&key, numbers, length, sizeof(int), compare_ints);
    printf("built-in: %ld\\n", (long)(found - numbers));
    return 0;
}`,
      output: `23 at index 5
10 not found (-1)
built-in: 5`,
      steps: [
        { en: "Line 20: numbers is sorted, the precondition; length is computed with sizeof before decay", he: "שורה 20: numbers ממוין, תנאי הקדם; האורך מחושב עם sizeof לפני הדעיכה (decay)" },
        { en: "Line 22, search 23: lo=0 hi=7 mid=3 value 12<23 lo=4; mid=5 value 23, returns 5", he: "שורה 22, חיפוש 23: lo=0 hi=7 mid=3 הערך 12<23 lo=4; mid=5 הערך 23, מחזירה 5" },
        { en: "Line 23, search 10: mid=3 value 12>10 hi=2; mid=1 value 5<10 lo=2; mid=2 value 8<10 lo=3; lo>hi returns -1", he: "שורה 23, חיפוש 10: mid=3 הערך 12>10 hi=2; mid=1 הערך 5<10 lo=2; mid=2 הערך 8<10 lo=3; lo>hi מחזיר -1" },
        { en: "Line 4: const int *values plus length, because a passed array is just a pointer with no size", he: "שורה 4: const int *values ועוד אורך, משום שמערך מועבר הוא רק מצביע בלי גודל" },
        { en: "Line 7: lo + (hi - lo) / 2 is the overflow-safe midpoint", he: "שורה 7: lo + (hi - lo) / 2 היא נקודת האמצע הבטוחה מגלישה" },
        { en: "Lines 15-17: compare_ints casts void pointers back to int pointers and returns the difference", he: "שורות 15-17: compare_ints ממיר מצביעי void בחזרה למצביעי int ומחזיר את ההפרש" },
        { en: "Lines 25-27: bsearch returns a pointer to 23; found - numbers is pointer arithmetic giving index 5; NULL would mean absent", he: "שורות 25-27: bsearch מחזיר מצביע ל-23; found - numbers הוא חשבון מצביעים שנותן אינדקס 5; NULL היה פירושו נעדר" },
      ],
    },
    {
      id: "recursion",
      category: "Functions",
      name: "Recursion: Factorial and Fibonacci",
      description: { en: "Recursion is a function calling itself on a smaller problem until a base case answers directly; frames pile on the call stack and unwind in reverse. factorial returns long because int overflows at 13!. Naive Fibonacci branches exponentially; the memo table, a fixed array long memo[64] at file scope, caches answers with -1 as not-computed sentinel, valid because fib is never negative, and main initializes it before use since static storage would otherwise start as zeros, which would look like computed answers. The fixed size 64 also caps n. C offers no protection: no exceptions, no depth limit check you can catch; deep recursion overflows the call stack and crashes, typically a segmentation fault. Compilers may optimize tail calls at higher optimization levels, but the language does not guarantee it. Use recursion for bounded-depth structures like trees; loop otherwise, and validate n against the memo size.", he: "רקורסיה היא פונקציה שקוראת לעצמה על בעיה קטנה יותר עד שמקרה בסיס עונה ישירות; מסגרות נערמות על מחסנית הקריאות ונפרקות בסדר הפוך. factorial מחזירה long כי int גולש ב־13!. פיבונאצ'י נאיבי מתפצל באופן אקספוננציאלי; טבלת המטמון, מערך קבוע long memo[64] בהיקף הקובץ, שומרת תשובות במטמון עם -1 כערך שומר (sentinel) ל'טרם חושב', תקף כי fib לעולם אינו שלילי, ו־main מאתחלת אותה לפני השימוש כי אחסון סטטי היה מתחיל אחרת כאפסים, שהיו נראים כמו תשובות שחושבו. הגודל הקבוע 64 גם מגביל את n. C לא מציעה הגנה: אין חריגים, אין בדיקת גבול עומק שאפשר לתפוס; רקורסיה עמוקה גולשת ממחסנית הקריאות וקורסת, בדרך כלל שגיאת פילוח (segmentation fault). מהדרים עשויים לייעל קריאות זנב ברמות אופטימיזציה גבוהות יותר, אבל השפה לא מבטיחה זאת. השתמש ברקורסיה למבנים בעלי עומק מוגבל כמו עצים; אחרת עבור בלולאה, ואמת את n מול גודל המטמון." },
      code: `#include <stdio.h>

static long factorial(int n) {
    if (n <= 1) return 1;        /* base case */
    return n * factorial(n - 1); /* smaller problem */
}

/* Memo table: -1 means "not computed yet" (fib is never negative) */
static long memo[64];

static long fib(int n) {
    if (n < 2) return n;
    if (memo[n] != -1) return memo[n]; /* cached answer */
    return memo[n] = fib(n - 1) + fib(n - 2);
}

int main(void) {
    for (int i = 0; i < 64; i++) memo[i] = -1;
    printf("5! = %ld\\n", factorial(5));
    printf("fib(10) = %ld\\n", fib(10));
    /* Deep recursion overflows the call stack and crashes;
       C has no exception to catch, so bound the depth */
    return 0;
}`,
      output: `5! = 120
fib(10) = 55`,
      steps: [
        { en: "Line 19, factorial(5): calls nest factorial(4), 3, 2, 1", he: "שורה 19, factorial(5): קריאות מקוננות factorial(4), 3, 2, 1" },
        { en: "Line 4: base case n <= 1 returns 1", he: "שורה 4: מקרה הבסיס n <= 1 מחזיר 1" },
        { en: "Line 5 unwinding: 2, 6, 24, 120, prints '5! = 120'", he: "שורה 5 בפריקה: 2, 6, 24, 120, מדפיסה '5! = 120'" },
        { en: "Line 18: memo is filled with -1 first; without this, zeros would masquerade as cached answers", he: "שורה 18: memo מתמלא ב־-1 קודם; בלי זה, אפסים יתחזו לתשובות מהמטמון" },
        { en: "Line 12: fib base case returns n for n < 2", he: "שורה 12: מקרה הבסיס של fib מחזיר n עבור n < 2" },
        { en: "Line 13: memo[n] != -1 returns the cached value instead of recomputing", he: "שורה 13: memo[n] != -1 מחזירה את הערך מהמטמון במקום לחשב מחדש" },
        { en: "Line 14: compute, store into memo[n], return; fib(10) prints 55", he: "שורה 14: חשב, שמור לתוך memo[n], החזר; fib(10) מדפיס 55" },
        { en: "Lines 21-22: deep recursion crashes with no exception to catch; also n must stay under 64, the memo size", he: "שורות 21-22: רקורסיה עמוקה קורסת בלי חריגה לתפוס; גם n חייב להישאר מתחת ל-64, גודל ה-memo" },
      ],
    },
  ],
  csharp: [
    {
      id: "stack-lifo",
      category: "Advanced",
      name: "Stack (LIFO) with Stack<T>",
      description: { en: "A stack is last in, first out (LIFO): Push and Pop at the same end, the top; it exists for undo, bracket matching, backtracking and nested structures. Stack<T> in System.Collections.Generic is the type-safe generic stack, backed by a growable array, with Push, Pop and Peek all O(1) amortized. Peek reads the top without removing. Pop or Peek on an empty stack throws InvalidOperationException; the TryPop and TryPeek variants return false instead, which is cleaner when emptiness is expected rather than an error, and they deliver the value through an out parameter. Count tells how many items are present. Note the output prints True with a capital T, C# bool formatting. For thread-safe use, ConcurrentStack<T> exists in System.Collections.Concurrent.", he: "מחסנית היא אחרון נכנס, ראשון יוצא (LIFO): Push ו־Pop באותו קצה, הראש; היא קיימת לביטול, התאמת סוגריים, חזרה לאחור ומבנים מקוננים. Stack<T> ב־System.Collections.Generic היא המחסנית הגנרית הבטוחה מבחינת טיפוסים, מגובה במערך שגדל, עם Push, Pop ו־Peek כולם O(1) בממוצע לאורך זמן (amortized). Peek קוראת את הראש בלי להסיר. Pop או Peek על מחסנית ריקה זורקות InvalidOperationException; גרסאות TryPop ו־TryPeek מחזירות false במקום זאת, מה שנקי יותר כשריקנות צפויה ולא שגיאה, והן מוסרות את הערך דרך פרמטר out. Count אומר כמה פריטים נמצאים. שים לב שהפלט מדפיס True עם T גדולה, עיצוב bool של C#. לשימוש בטוח בתהליכונים (thread-safe), קיים ConcurrentStack<T> ב־System.Collections.Concurrent." },
      code: `using System;
using System.Collections.Generic;

class Program
{
    static void Main()
    {
        // Stack<T>: Push and Pop work on the same end
        var undo = new Stack<string>();
        undo.Push("type A");
        undo.Push("type B");
        Console.WriteLine("top: " + undo.Peek()); // look, do not remove

        Console.WriteLine("undone: " + undo.Pop()); // last in, first out
        Console.WriteLine("undone: " + undo.Pop());
        Console.WriteLine("empty: " + (undo.Count == 0));
        // Pop/Peek on an empty stack throws InvalidOperationException;
        // TryPop/TryPeek return false instead
    }
}`,
      output: `top: type B
undone: type B
undone: type A
empty: True`,
      steps: [
        { en: "Line 9: new Stack<string>() creates an empty type-safe stack", he: "שורה 9: new Stack<string>() יוצר מחסנית ריקה בטוחת טיפוסים" },
        { en: "Lines 10-11: Push('type A') then Push('type B'); B is on top", he: "שורות 10-11: Push('type A') ואחר כך Push('type B'); B בראש" },
        { en: "Line 12: Peek() reads without removing, prints 'top: type B'", he: "שורה 12: Peek() קוראת בלי להסיר, מדפיסה 'top: type B'" },
        { en: "Line 14: Pop() removes and returns 'type B', last in first out", he: "שורה 14: Pop() מסיר ומחזיר 'type B', אחרון נכנס ראשון יוצא" },
        { en: "Line 15: Pop() returns 'type A', stack empty", he: "שורה 15: Pop() מחזיר 'type A', המחסנית ריקה" },
        { en: "Line 16: Count == 0 prints 'empty: True', capital T is C# bool formatting", he: "שורה 16: Count == 0 מדפיסה 'empty: True', T גדולה היא עיצוב bool של C#" },
        { en: "Lines 17-18: Pop on empty throws InvalidOperationException; TryPop returns false instead", he: "שורות 17-18: Pop על ריק זורק InvalidOperationException; TryPop מחזיר false במקום זאת" },
      ],
    },
    {
      id: "queue-fifo",
      category: "Advanced",
      name: "Queue (FIFO) with Queue<T>",
      description: { en: "A queue is first in, first out (FIFO): Enqueue at the back, Dequeue from the front, like a checkout line; it exists wherever arrival order matters, task processing, messages, breadth-first search. Queue<T> in System.Collections.Generic is a circular buffer internally, the same ring idea as the C version, so Enqueue, Dequeue and Peek are O(1) amortized while the array grows as needed. Peek reads the front without removing; Count gives the waiting total. Dequeue or Peek on an empty queue throws InvalidOperationException; TryDequeue and TryPeek return false with an out parameter when emptiness is normal. For producer-consumer scenarios across threads, use ConcurrentQueue<T> or a Channel, which add waiting and signaling.", he: "תור הוא ראשון שנכנס, ראשון שיוצא (FIFO): Enqueue מאחור, Dequeue מהחזית, כמו תור בקופה; הוא קיים בכל מקום שבו סדר הגעה חשוב, עיבוד משימות, הודעות, חיפוש לרוחב (breadth-first search). Queue<T> ב-System.Collections.Generic הוא מאגר מעגלי פנימית, אותו רעיון טבעת כמו גרסת C, כך ש-Enqueue, Dequeue ו-Peek הם O(1) ממוצע-מופחת (amortized) בזמן שהמערך גדל כנדרש. Peek קורא את החזית בלי להסיר; Count נותן את סך הממתינים. Dequeue או Peek על תור ריק זורקים InvalidOperationException; TryDequeue ו-TryPeek מחזירים false עם פרמטר out כאשר ריקות היא נורמלית. לתרחישי יצרן-צרכן בין תהליכונים (threads), השתמשו ב-ConcurrentQueue<T> או ב-Channel, שמוסיפים המתנה ואיתות." },
      code: `using System;
using System.Collections.Generic;

class Program
{
    static void Main()
    {
        // Queue<T>: Enqueue at the back, Dequeue from the front
        var tasks = new Queue<string>();
        tasks.Enqueue("email");
        tasks.Enqueue("report");
        tasks.Enqueue("backup");

        Console.WriteLine("front: " + tasks.Peek());
        Console.WriteLine("done: " + tasks.Dequeue()); // first in, first out
        Console.WriteLine("done: " + tasks.Dequeue());
        Console.WriteLine("waiting: " + tasks.Count + " " + tasks.Peek());
        // Dequeue/Peek on empty throws; TryDequeue/TryPeek return false
    }
}`,
      output: `front: email
done: email
done: report
waiting: 1 backup`,
      steps: [
        { en: "Line 9: new Queue<string>() creates an empty queue, circular buffer inside", he: "שורה 9: new Queue<string>() יוצרת תור ריק, מאגר מעגלי בפנים" },
        { en: "Lines 10-12: Enqueue email, report, backup at the back in arrival order", he: "שורות 10-12: Enqueue את email, report, backup בסוף בסדר ההגעה" },
        { en: "Line 14: Peek() reads the front, prints 'front: email'", he: "שורה 14: Peek() קורא את החזית, מדפיס 'front: email'" },
        { en: "Line 15: Dequeue() removes and returns email, first in first out", he: "שורה 15: Dequeue() מסירה ומחזירה email, ראשון נכנס ראשון יוצא" },
        { en: "Line 16: Dequeue() returns report next", he: "שורה 16: Dequeue() מחזיר report הבא" },
        { en: "Line 17: Count is 1 and Peek() is backup, prints 'waiting: 1 backup'", he: "שורה 17: Count הוא 1 ו-Peek() הוא backup, מדפיס 'waiting: 1 backup'" },
        { en: "Line 18: Dequeue on empty throws; TryDequeue returns false instead", he: "שורה 18: Dequeue על ריק זורקת; TryDequeue מחזירה false במקום זאת" },
      ],
    },
    {
      id: "binary-search",
      category: "Sorting & Searching",
      name: "Binary Search by Hand",
      description: { en: "Binary search finds a target in a sorted array by halving the range: check the middle, keep only the half that can contain the target, O(log n) instead of O(n); sorted order is an absolute precondition. values.Length gives the element count, arrays know their size in C#. The midpoint lo + (hi - lo) / 2 avoids overflow on huge arrays. In real code use Array.BinarySearch for arrays or List<T>.BinarySearch for lists; their contract: non-negative index when found, and when absent a negative number encoding the insertion point as ~insertionPoint, bitwise complement, so ~result recovers where the value would go. For repeated membership tests where order is irrelevant, HashSet<T> Contains is O(1) average. Hand-write this loop to learn; ship the built-in.", he: "חיפוש בינארי מוצא מטרה במערך ממוין על ידי חציית הטווח: בדוק את האמצע, שמור רק את החצי שיכול להכיל את המטרה, O(log n) במקום O(n); סדר ממוין הוא תנאי קדם מוחלט. values.Length נותן את ספירת הרכיבים, מערכים יודעים את גודלם ב־C#. נקודת האמצע lo + (hi - lo) / 2 נמנעת מגלישה במערכים ענקיים. בקוד אמיתי השתמש ב־Array.BinarySearch למערכים או List<T>.BinarySearch לרשימות; החוזה שלהן: אינדקס אי־שלילי כשנמצא, וכשנעדר מספר שלילי שמקודד את נקודת ההכנסה כ־~insertionPoint, משלים ביטים, כך ש־~result משחזר לאן הערך היה הולך. לבדיקות חברות חוזרות שבהן הסדר אינו רלוונטי, HashSet<T> Contains הוא O(1) בממוצע. כתוב לולאה זו ביד כדי ללמוד; שלח את המובנה." },
      code: `using System;

class Program
{
    static int BinarySearch(int[] values, int target)
    {
        int lo = 0, hi = values.Length - 1;
        while (lo <= hi)
        {
            int mid = lo + (hi - lo) / 2; // overflow-safe midpoint
            if (values[mid] == target) return mid;
            if (values[mid] < target) lo = mid + 1; // right half
            else hi = mid - 1;                      // left half
        }
        return -1; // not present
    }

    static void Main()
    {
        int[] numbers = { 2, 5, 8, 12, 16, 23, 38, 56 }; // must be sorted
        Console.WriteLine("23 at index " + BinarySearch(numbers, 23));
        Console.WriteLine("10 not found (" + BinarySearch(numbers, 10) + ")");
        // Built-in: Array.BinarySearch (negative result means absent)
        Console.WriteLine("built-in: " + Array.BinarySearch(numbers, 23));
    }
}`,
      output: `23 at index 5
10 not found (-1)
built-in: 5`,
      steps: [
        { en: "Line 20: numbers is sorted, the precondition", he: "שורה 20: numbers ממוין, תנאי הקדם" },
        { en: "Line 21, search 23: lo=0 hi=7 mid=3 value 12<23 lo=4; mid=5 value 23, returns 5", he: "שורה 21, חיפוש 23: lo=0 hi=7 mid=3 הערך 12<23 lo=4; mid=5 הערך 23, מחזירה 5" },
        { en: "Line 22, search 10: mid=3 value 12>10 hi=2; mid=1 value 5<10 lo=2; mid=2 value 8<10 lo=3; lo>hi returns -1", he: "שורה 22, חיפוש 10: mid=3 הערך 12>10 hi=2; mid=1 הערך 5<10 lo=2; mid=2 הערך 8<10 lo=3; lo>hi מחזיר -1" },
        { en: "Line 10: lo + (hi - lo) / 2 is the overflow-safe midpoint", he: "שורה 10: lo + (hi - lo) / 2 היא נקודת האמצע הבטוחה מגלישה" },
        { en: "Lines 12-13: lo = mid + 1 / hi = mid - 1 exclude the checked middle so the range shrinks", he: "שורות 12-13: lo = mid + 1 / hi = mid - 1 מוציאות את האמצע שנבדק כך שהטווח מתכווץ" },
        { en: "Line 15: -1 means absent in this hand-written version", he: "שורה 15: -1 פירושו נעדר בגרסה כתובה ביד זו" },
        { en: "Lines 23-24: Array.BinarySearch returns 5; absent values return ~insertionPoint, a negative encoding", he: "שורות 23-24: Array.BinarySearch מחזיר 5; ערכים נעדרים מחזירים ~insertionPoint, קידוד שלילי" },
      ],
    },
    {
      id: "recursion",
      category: "Functions",
      name: "Recursion: Factorial and Fibonacci",
      description: { en: "Recursion is a method calling itself on a smaller problem until a base case answers directly; frames pile on the call stack and unwind in reverse. Factorial returns long because int overflows at 13!. Naive Fibonacci branches exponentially; memoization with Dictionary<int, long> caches answers, and TryGetValue is the clean lookup: it returns true and fills the out variable cached when present, false otherwise, one lookup instead of ContainsKey plus indexer. The dictionary is passed as a parameter so each top-level call owns its cache. The hard limit: deep recursion throws StackOverflowException, which in modern .NET cannot be caught and terminates the process, because the stack is too exhausted to run a handler. So depth must be bounded by the problem, trees and divide-and-conquer are fine, deep linear recursion must become a loop.", he: "רקורסיה היא מתודה שקוראת לעצמה על בעיה קטנה יותר עד שמקרה בסיס עונה ישירות; מסגרות נערמות על מחסנית הקריאות ונפרקות בסדר הפוך. עצרת מחזירה long כי int גולש ב־13!. פיבונאצ'י נאיבי מתפצל באופן אקספוננציאלי; מימואיזציה עם Dictionary<int, long> שומרת תשובות במטמון, ו־TryGetValue היא החיפוש הנקי: היא מחזירה true וממלאת את משתנה ה־out בשם cached כשהוא נמצא, false אחרת, חיפוש אחד במקום ContainsKey ועוד אינדקסר. המילון מועבר כפרמטר כך שכל קריאה ברמה העליונה בעלת המטמון שלה. הגבול הקשיח: רקורסיה עמוקה זורקת StackOverflowException, שב־.NET המודרני אי אפשר לתפוס והיא מסיימת את התהליך, כי המחסנית מותשת מכדי להריץ מטפל. לכן העומק חייב להיות מוגבל על ידי הבעיה, עצים ו'הפרד ומשול' בסדר, רקורסיה לינארית עמוקה חייבת להפוך ללולאה." },
      code: `using System;
using System.Collections.Generic;

class Program
{
    static long Factorial(int n)
    {
        if (n <= 1) return 1;              // base case
        return n * Factorial(n - 1);       // smaller problem
    }

    static long Fib(int n, Dictionary<int, long> memo)
    {
        if (n < 2) return n;
        if (memo.TryGetValue(n, out long cached)) return cached;
        long result = Fib(n - 1, memo) + Fib(n - 2, memo);
        memo[n] = result;
        return result;
    }

    static void Main()
    {
        Console.WriteLine("5! = " + Factorial(5));
        Console.WriteLine("fib(10) = " + Fib(10, new Dictionary<int, long>()));
        // Deep recursion throws StackOverflowException, which cannot
        // be caught: prefer a loop when the depth is unbounded
    }
}`,
      output: `5! = 120
fib(10) = 55`,
      steps: [
        { en: "Line 22, Factorial(5): calls nest Factorial(4), 3, 2, 1", he: "שורה 22, Factorial(5): קריאות מקוננות Factorial(4), 3, 2, 1" },
        { en: "Line 8: base case n <= 1 returns 1", he: "שורה 8: מקרה הבסיס n <= 1 מחזיר 1" },
        { en: "Line 9 unwinding: 2, 6, 24, 120, prints '5! = 120'", he: "שורה 9 בפריקה: 2, 6, 24, 120, מדפיסה '5! = 120'" },
        { en: "Line 14: Fib base case returns n for n < 2", he: "שורה 14: מקרה הבסיס של Fib מחזיר n עבור n < 2" },
        { en: "Line 15: TryGetValue returns the cached answer through out long cached when present", he: "שורה 15: TryGetValue מחזיר את התשובה השמורה במטמון דרך out long cached כאשר היא קיימת" },
        { en: "Lines 16-17: compute Fib(n-1)+Fib(n-2), store memo[n], return; Fib(10) prints 55", he: "שורות 16-17: חשב Fib(n-1)+Fib(n-2), שמור memo[n], החזר; Fib(10) מדפיסה 55" },
        { en: "Lines 25-26: StackOverflowException cannot be caught; bound the depth or use a loop", he: "שורות 25-26: לא ניתן לתפוס StackOverflowException; הגבל את העומק או השתמש בלולאה" },
      ],
    },
  ],
};

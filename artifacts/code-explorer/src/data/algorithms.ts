import type { TrackLesson } from "./track";

/** Data structures and algorithms track: mostly Python, with Java comparisons in comments. */
export const algorithmsTrack: TrackLesson[] = [
  {
    id: "big-o-complexity",
    title: { en: "Big O: how time and memory grow", he: "Big O: איך זמן וזיכרון גדלים" },
    level: "intermediate",
    description: {
      en: "Big O is a way to describe how the cost of a solution grows when the input gets bigger, before you ever run it. The letter n means the input size: for example, the number of items in a list. An algorithm is the step-by-step recipe a program follows, and its cost can be measured in two ways: time, meaning how many basic operations it performs, and memory, meaning how much extra space it needs while working. The problem Big O solves is prediction. Code that feels instant on 100 items may freeze on 1,000,000 items, and measuring seconds on your own computer does not warn you, because a fast computer, a warm cache (a small fast memory that keeps recently used data close), or a lucky small test can hide the real growth shape. Without Big O you only discover the problem in production, with real data. With it, you count operations as a formula of n and compare shapes. O(1) means the work stays fixed however large n grows, like reading list[0]. O(log n) means each step cuts the remaining problem roughly in half, so growth is very slow: log here counts how many halvings are needed, and doubling n adds only one extra step. O(n) means the work grows in direct proportion to n: twice the items, twice the work. O(n^2) means the work grows like n times n: twice the items, about four times the work, which is why nested loops (a loop inside a loop) become dangerous so quickly. Two simplifications make the notation useful. First, constant factors are dropped: 2n and 5n are both written O(n), because for large n the shape matters more than the exact multiplier. Second, we usually describe the worst case, the most expensive input of that size, because that is the case that hurts. The same notation describes memory: keeping one running total is O(1) extra memory, while building a new list with one entry per input item is O(n). Use Big O whenever you choose between two ways to solve the same problem, design a loop, or wonder whether code will survive bigger data. Do not use it as the only measure: for tiny inputs a simpler O(n^2) solution can be perfectly fine, and two O(n) solutions can still differ in real speed, so after the shape is right, measure with realistic sizes.",
      he: "Big O הוא דרך לתאר איך העלות של פתרון גדלה כשהקלט גדל, עוד לפני שמריצים אותו. האות n מסמנת את גודל הקלט: למשל, מספר הפריטים ברשימה. אלגוריתם הוא המתכון צעד אחרי צעד שהתוכנית מבצעת, ואת העלות שלו אפשר למדוד בשני אופנים: זמן, כלומר כמה פעולות בסיסיות הוא מבצע, וזיכרון, כלומר כמה מקום נוסף הוא צריך בזמן העבודה. הבעיה ש-Big O פותר היא חיזוי. קוד שמרגיש מיידי על 100 פריטים עלול לקפוא על 1,000,000 פריטים, ומדידת שניות על המחשב שלכם לא תזהיר אתכם, כי מחשב מהיר, מטמון חם (זיכרון קטן ומהיר ששומר נתונים שנעשה בהם שימוש לאחרונה קרוב למעבד), או בדיקה קטנה ומוצלחת יכולים להסתיר את צורת הגידול האמיתית. בלי Big O מגלים את הבעיה רק בפרודקשן, עם נתונים אמיתיים. איתו, סופרים פעולות כנוסחה של n ומשווים צורות. הסימון O(1) אומר שהעבודה נשארת קבועה לא משנה כמה n גדל, כמו קריאת list[0]. הסימון O(log n) אומר שכל צעד חותך את הבעיה הנותרת בערך בחצי, ולכן הגידול איטי מאוד: ה-log כאן סופר כמה חציות צריך, והכפלת n מוסיפה רק צעד אחד. הסימון O(n) אומר שהעבודה גדלה ביחס ישר ל-n: כפול פריטים, כפול עבודה. הסימון O(n^2) אומר שהעבודה גדלה כמו n כפול n: כפול פריטים, בערך פי ארבעה עבודה, ולכן לולאות מקוננות (לולאה בתוך לולאה) נעשות מסוכנות כל כך מהר. שתי פישוטים הופכים את הסימון לשימושי. ראשית, משמיטים גורמים קבועים: גם 2n וגם 5n נכתבים O(n), כי עבור n גדול הצורה חשובה יותר מהמכפיל המדויק. שנית, בדרך כלל מתארים את המקרה הגרוע ביותר, הקלט היקר ביותר באותו גודל, כי זה המקרה שכואב. אותו סימון מתאר גם זיכרון: שמירת סכום רץ אחד היא O(1) זיכרון נוסף, בעוד בניית רשימה חדשה עם רשומה לכל פריט קלט היא O(n). השתמשו ב-Big O בכל פעם שאתם בוחרים בין שתי דרכים לפתור את אותה בעיה, מתכננים לולאה, או תוהים אם הקוד ישרוד נתונים גדולים יותר. אל תשתמשו בו כמדד היחיד: לקלטים זעירים פתרון O(n^2) פשוט יכול להיות מצוין, ושני פתרונות O(n) עדיין יכולים להיות שונים במהירות אמיתית, ולכן אחרי שהצורה נכונה, מדדו בגדלים מציאותיים."
    },
    language: "Python",
    code: `# Big O is about growth, not exact seconds.
# Instead of timing (noisy!), we count operations for growing n.

def linear_steps(n):
    # One pass over n items: O(n) time.
    steps = 0
    for _ in range(n):
        steps += 1
    return steps

def nested_steps(n):
    # A loop inside a loop: every item meets every item. O(n^2).
    steps = 0
    for _ in range(n):
        for _ in range(n):
            steps += 1
    return steps

def halving_steps(n):
    # Halve the problem each step (like binary search): O(log n).
    steps = 0
    while n > 1:
        n //= 2
        steps += 1
    return steps

print("n        O(log n)   O(n)     O(n^2)")
for n in [10, 100, 1000, 10000]:
    print(f"{n:<9}{halving_steps(n):<11}{linear_steps(n):<9}{nested_steps(n) if n <= 1000 else 'too slow to count'}")

# Memory complexity matters too.
def total_with_list(numbers):
    # Builds a whole new list first: O(n) extra memory.
    squares = [x * x for x in numbers]
    return sum(squares)

def total_streaming(numbers):
    # One running total, no extra list: O(1) extra memory.
    total = 0
    for x in numbers:
        total += x * x
    return total

data = list(range(1, 101))
print("same result:", total_with_list(data) == total_streaming(data))

# Rules of thumb:
# - Drop constants: O(2n) is just O(n). Growth shape is what counts.
# - A dict/set lookup is O(1) on average, a list scan is O(n).
# - Beware hidden loops: 'x in some_list' inside a loop makes O(n^2).`,
    output: `n        O(log n)   O(n)     O(n^2)
10       3          10       100
100      6          100      10000
1000     9          1000     1000000
10000    13         10000    too slow to count
same result: True`,
    exercise: { en: "For each snippet, write its Big O time and memory: (a) finding the maximum in a list, (b) checking whether any two numbers in a list are equal using nested loops, (c) the same check using a set, (d) copying a list and then sorting the copy. Then predict how long (b) takes if n grows from 1,000 to 10,000 and it currently takes 0.2 seconds.", he: "לכל קטע כתבו את סיבוכיות הזמן והזיכרון ב-Big O: (א) מציאת המקסימום ברשימה, (ב) בדיקה אם שני מספרים ברשימה שווים בעזרת לולאות מקוננות, (ג) אותה בדיקה בעזרת set, (ד) העתקת רשימה ואז מיון ההעתק. אחר כך חזו כמה זמן ייקח (ב) אם n יגדל מ-1,000 ל-10,000 וכרגע זה לוקח 0.2 שניות." },
    steps: [
      { en: "Line 1: This comment states the whole idea: Big O describes growth, not exact seconds. Two programs with the same Big O can run at different speeds, but their cost curves have the same shape as n grows.", he: "שורה 1: ההערה הזו אומרת את כל הרעיון: Big O מתאר גידול, לא שניות מדויקות. שתי תוכניות עם אותו Big O יכולות לרוץ במהירויות שונות, אבל עקומות העלות שלהן באותה צורה ככל ש-n גדל." },
      { en: "Line 2: Instead of timing with a clock, which changes between runs and machines, the code below counts operations. Counting is repeatable: the same n always gives the same count, so the growth shape is visible.", he: "שורה 2: במקום למדוד זמן בשעון, שמשתנה בין הרצות ומחשבים, הקוד למטה סופר פעולות. ספירה היא דבר שחוזר על עצמו: אותו n תמיד נותן אותה ספירה, ולכן צורת הגידול נראית." },
      { en: "Lines 4-6: linear_steps receives n, the input size, and starts a counter named steps at 0. The counter stands for 'how many basic operations did we do', which is what we want to measure.", he: "שורות 4 עד 6: הפונקציה linear_steps מקבלת את n, גודל הקלט, ומתחילה מונה בשם steps מאפס. המונה מייצג 'כמה פעולות בסיסיות עשינו', וזה בדיוק מה שאנחנו רוצים למדוד." },
      { en: "Lines 7-9: The loop runs exactly n times, once per item, and adds 1 each time, so the function returns n. Numeric trace: linear_steps(10) returns 10, linear_steps(100) returns 100. Doubling the input doubles the work: that is O(n).", he: "שורות 7 עד 9: הלולאה רצה בדיוק n פעמים, פעם לכל פריט, ומוסיפה 1 בכל פעם, ולכן הפונקציה מחזירה n. מעקב מספרי: linear_steps(10) מחזיר 10, ו-linear_steps(100) מחזיר 100. הכפלת הקלט מכפילה את העבודה: זה O(n)." },
      { en: "Lines 11-13: nested_steps sets up the same counter, but this time there will be a loop inside a loop. The comment warns what that means: every item will meet every other item.", he: "שורות 11 עד 13: הפונקציה nested_steps מכינה את אותו מונה, אבל הפעם תהיה לולאה בתוך לולאה. ההערה מזהירה מה זה אומר: כל פריט יפגוש כל פריט אחר." },
      { en: "Lines 14-17: The outer loop runs n times, and for each outer round the inner loop also runs n times, so steps grows by n times n. Numeric trace: n=10 gives 100, n=100 gives 10,000, n=1000 gives 1,000,000. Ten times the input means one hundred times the work: O(n^2).", he: "שורות 14 עד 17: הלולאה החיצונית רצה n פעמים, ובכל סיבוב חיצוני גם הלולאה הפנימית רצה n פעמים, ולכן steps גדל ב-n כפול n. מעקב מספרי: n=10 נותן 100, n=100 נותן 10,000, ו-n=1000 נותן 1,000,000. פי עשרה קלט פירושו פי מאה עבודה: O(n^2)." },
      { en: "Lines 19-21: halving_steps models a smarter strategy: instead of touching every item, each step throws away half of what remains. This is the idea behind binary search, which you will meet later in this track.", he: "שורות 19 עד 21: הפונקציה halving_steps מדגימה אסטרטגיה חכמה יותר: במקום לגעת בכל פריט, כל צעד זורק חצי ממה שנשאר. זה הרעיון מאחורי חיפוש בינארי, שתפגשו בהמשך המסלול." },
      { en: "Lines 22-25: While n is bigger than 1, integer-divide it by 2 and count one step. Numeric trace for n=10000: 10000, 5000, 2500, 1250, 625, 312, 156, 78, 39, 19, 9, 4, 2, 1, which is 13 halvings. That tiny count is O(log n).", he: "שורות 22 עד 25: כל עוד n גדול מ-1, מחלקים אותו ב-2 בחילוק שלמים וסופרים צעד אחד. מעקב מספרי עבור n=10000: 10000, 5000, 2500, 1250, 625, 312, 156, 78, 39, 19, 9, 4, 2, 1, כלומר 13 חציות. הספירה הקטנה הזו היא O(log n)." },
      { en: "Line 27: This prints the table header so the three growth shapes can be compared side by side in the output. The numbers in the format string only control column widths, not the logic.", he: "שורה 27: השורה מדפיסה את כותרת הטבלה כדי שאפשר יהיה להשוות את שלוש צורות הגידול זו לצד זו בפלט. המספרים במחרוזת הפורמט שולטים רק ברוחב העמודות, לא בלוגיקה." },
      { en: "Lines 28-29: For each n in 10, 100, 1000, 10000 the code calls all three counters and prints one row. For n=10000 the nested count would be 100,000,000, so instead of actually counting it, the conditional expression prints 'too slow to count'. Read the output column by column: log grows 3, 6, 9, 13 while n^2 explodes 100, 10000, 1000000.", he: "שורות 28 עד 29: עבור כל n מתוך 10, 100, 1000, 10000 הקוד קורא לשלושת המונים ומדפיס שורה אחת. עבור n=10000 הספירה המקוננת הייתה 100,000,000, ולכן במקום לספור באמת, הביטוי המותנה מדפיס 'too slow to count'. קראו את הפלט עמודה אחרי עמודה: ה-log גדל 3, 6, 9, 13 בעוד n^2 מתפוצץ 100, 10000, 1000000." },
      { en: "Line 31: The lesson now switches from time to memory. The same Big O shapes describe extra space: how much new memory the solution needs beyond the input itself.", he: "שורה 31: השיעור עובר עכשיו מזמן לזיכרון. אותן צורות Big O מתארות מקום נוסף: כמה זיכרון חדש הפתרון צריך מעבר לקלט עצמו." },
      { en: "Lines 32-35: total_with_list first builds squares, a brand-new list with one square per input number, then sums it. For 100 numbers that is 100 extra slots; for a million numbers, a million slots: O(n) extra memory, even though the final answer is one number.", he: "שורות 32 עד 35: הפונקציה total_with_list בונה קודם את squares, רשימה חדשה לגמרי עם ריבוע אחד לכל מספר קלט, ואז מסכמת אותה. ל-100 מספרים אלה 100 תאים נוספים; למיליון מספרים, מיליון תאים: O(n) זיכרון נוסף, למרות שהתשובה הסופית היא מספר אחד." },
      { en: "Lines 37-42: total_streaming keeps only total, one number, and adds each square into it as it goes. The list of squares never exists, so extra memory stays O(1) no matter how long numbers is. The time is still O(n), because every item is visited once.", he: "שורות 37 עד 42: הפונקציה total_streaming שומרת רק את total, מספר אחד, ומוסיפה לתוכו כל ריבוע תוך כדי מעבר. רשימת הריבועים אף פעם לא קיימת, ולכן הזיכרון הנוסף נשאר O(1) לא משנה כמה numbers ארוך. הזמן עדיין O(n), כי מבקרים בכל פריט פעם אחת." },
      { en: "Lines 44-45: data holds the numbers 1 to 100, and the print compares both functions with ==. The output 'same result: True' proves the memory saving changed nothing about correctness: same answer, less space.", he: "שורות 44 עד 45: המשתנה data מחזיק את המספרים 1 עד 100, וההדפסה משווה את שתי הפונקציות עם ==. הפלט 'same result: True' מוכיח שחיסכון הזיכרון לא שינה כלום בנכונות: אותה תשובה, פחות מקום." },
      { en: "Lines 47-48: Dropping constants means O(2n) is written O(n). If a loop passes over the list twice, the work is 2n, but when n doubles the work still doubles, so the shape is linear. Constants matter for real speed, just not for the growth classification.", he: "שורות 47 עד 48: השמטת קבועים פירושה ש-O(2n) נכתב O(n). אם לולאה עוברת על הרשימה פעמיים, העבודה היא 2n, אבל כש-n מוכפל העבודה עדיין מוכפלת, ולכן הצורה לינארית. קבועים חשובים למהירות אמיתית, פשוט לא לסיווג הגידול." },
      { en: "Line 49: A dict or set lookup jumps almost directly to the item, O(1) on average, while searching a list scans item by item, O(n). You will see why in the hash tables lesson; for now remember that 'in' is not equally cheap for every container.", he: "שורה 49: חיפוש ב-dict או ב-set קופץ כמעט ישירות לפריט, O(1) בממוצע, בעוד חיפוש ברשימה סורק פריט אחרי פריט, O(n). תראו למה בשיעור טבלאות ה-hash; בינתיים זכרו ש-'in' לא זול באותה מידה בכל מכולה." },
      { en: "Line 50: The most common real accident is a hidden loop: writing 'x in some_list' inside a loop over n items looks like one loop, but each membership test scans the list, so the real cost is n times n, O(n^2). Whenever you see 'in' on a list inside a loop, stop and think.", he: "שורה 50: התאונה האמיתית הנפוצה ביותר היא לולאה נסתרת: כתיבת 'x in some_list' בתוך לולאה על n פריטים נראית כמו לולאה אחת, אבל כל בדיקת שייכות סורקת את הרשימה, ולכן העלות האמיתית היא n כפול n, כלומר O(n^2). בכל פעם שאתם רואים 'in' על רשימה בתוך לולאה, עצרו וחשבו." },
    ]
  },
  {
    id: "dynamic-arrays",
    title: { en: "Arrays and dynamic lists: why append is sometimes expensive", he: "מערכים ורשימות דינמיות: למה append לפעמים יקר" },
    level: "intermediate",
    description: {
      en: "A dynamic array is a list that can grow while the program runs, and a Python list is exactly that. To understand its costs you need two words. Capacity is how many slots are reserved in memory, where memory means the computer's working storage and a slot is one cell that can hold a reference, meaning a pointer to an object stored elsewhere. Size is how many of those slots are actually used. The slots sit in one continuous block, side by side, which is why reading by index is O(1): the computer computes the address of slot i directly from the start address plus i, without looking at any other slot. The problem this structure solves is simple: you rarely know in advance how many items you will collect, so a fixed-size array (the plain array in languages like Java, whose length can never change) forces you to guess, waste space, or copy manually. The dynamic array guesses for you. Appending, adding an item at the end, is usually cheap: if a spare slot exists, the item is written there and size grows by one, O(1). The expensive moment comes when size equals capacity and the block is full. Then a new, bigger block is allocated (reserved), every existing item is copied over, and only then is the new item added. That single append costs O(n). The trick that saves the structure is geometric growth: capacity is multiplied, typically doubled, instead of increased by a fixed amount. Because of that, expensive copies become rarer and rarer, and the average cost per append stays constant. That average-over-many-operations cost is called amortized cost, so append is described as amortized O(1): most appends are cheap, an occasional one is expensive, and the average is small. The weak direction is the front. Inserting at position 0 has no spare slot to use, because the spare slots are at the end, so every existing item must shift one slot to the right: O(n) every time, and doing it in a loop is O(n^2). Deleting from the front has the same shifting problem. Use a dynamic array when you mostly append at the end, read by index, and iterate in order, which covers most everyday code. Avoid it when you constantly insert or remove at the front or in the middle of a huge list; a deque or a linked list, both covered in this track, fit those patterns better. Java's ArrayList is the same structure with the same costs.",
      he: "מערך דינמי הוא רשימה שיכולה לגדול בזמן שהתוכנית רצה, ורשימה ב-Python היא בדיוק זה. כדי להבין את העלויות שלה צריך שתי מילים. קיבולת (capacity) היא כמה תאים שמורים בזיכרון, כאשר זיכרון הוא אחסון העבודה של המחשב ותא הוא יחידה אחת שיכולה להחזיק הפניה, כלומר מצביע לאובייקט ששמור במקום אחר. גודל (size) הוא כמה מהתאים האלה באמת בשימוש. התאים יושבים בבלוק רציף אחד, זה לצד זה, ולכן קריאה לפי אינדקס היא O(1): המחשב מחשב את הכתובת של תא i ישירות מכתובת ההתחלה ועוד i, בלי להסתכל על שום תא אחר. הבעיה שהמבנה הזה פותר פשוטה: לעיתים רחוקות יודעים מראש כמה פריטים ייאספו, ולכן מערך בגודל קבוע (המערך הרגיל בשפות כמו Java, שאורכו לעולם לא משתנה) מכריח אתכם לנחש, לבזבז מקום, או להעתיק ידנית. המערך הדינמי מנחש בשבילכם. הוספה בסוף (append) היא בדרך כלל זולה: אם יש תא פנוי, הפריט נכתב שם והגודל גדל באחד, O(1). הרגע היקר מגיע כש-size שווה ל-capacity והבלוק מלא. אז מוקצה (נשמר) בלוק חדש וגדול יותר, כל פריט קיים מועתק אליו, ורק אז הפריט החדש נוסף. ה-append הבודד הזה עולה O(n). הטריק שמציל את המבנה הוא גידול גיאומטרי: הקיבולת מוכפלת, בדרך כלל פי שניים, במקום לגדול בכמות קבועה. בזכות זה ההעתקות היקרות נעשות נדירות יותר ויותר, והעלות הממוצעת לכל append נשארת קבועה. העלות הממוצעת על פני פעולות רבות נקראת עלות amortized, ולכן append מתואר כ-amortized O(1): רוב ההוספות זולות, מדי פעם אחת יקרה, והממוצע קטן. הכיוון החלש הוא ההתחלה. הכנסה במיקום 0 לא יכולה להשתמש בתא פנוי, כי התאים הפנויים נמצאים בסוף, ולכן כל פריט קיים חייב לזוז תא אחד ימינה: O(n) בכל פעם, ועשייה כזו בתוך לולאה היא O(n^2). למחיקה מההתחלה יש אותה בעיית הזזה. השתמשו במערך דינמי כשבעיקר מוסיפים בסוף, קוראים לפי אינדקס, ועוברים לפי הסדר, מה שמכסה את רוב הקוד היומיומי. הימנעו ממנו כשמכניסים או מסירים כל הזמן מההתחלה או מאמצע רשימה ענקית; deque או רשימה מקושרת, שניהם במסלול הזה, מתאימים לדפוסים האלה יותר. ה-ArrayList של Java הוא אותו מבנה עם אותן עלויות."
    },
    language: "Python",
    code: `# Simulating a dynamic array to SEE the hidden copying.
# A real Python list does exactly this internally (with its own growth factor).

class DynamicArray:
    def __init__(self):
        self.capacity = 2          # slots allocated in memory
        self.size = 0              # slots actually used
        self.data = [None] * self.capacity
        self.total_copies = 0      # how many elements we had to copy

    def append(self, value):
        if self.size == self.capacity:
            self._grow()           # full! allocate bigger block + copy
        self.data[self.size] = value
        self.size += 1

    def _grow(self):
        new_capacity = self.capacity * 2   # geometric growth is the trick
        new_data = [None] * new_capacity
        for i in range(self.size):         # copying is the expensive part
            new_data[i] = self.data[i]
            self.total_copies += 1
        print(f"  resize {self.capacity} -> {new_capacity}: copied {self.size} elements")
        self.data = new_data
        self.capacity = new_capacity

    def __repr__(self):
        return str(self.data[:self.size])

arr = DynamicArray()
for value in range(1, 11):
    print(f"append({value})  size={arr.size} capacity={arr.capacity}")
    arr.append(value)

print("final:", arr)
print(f"10 appends caused only {arr.total_copies} copies total")
print("average copies per append:", arr.total_copies / 10)

# The expensive direction: inserting at the FRONT shifts everything.
nums = [1, 2, 3, 4, 5]
nums.insert(0, 0)   # all 5 elements move one slot right: O(n)
print("after insert(0, 0):", nums)
# Doing that in a loop = O(n^2). Prefer append + reverse(), or deque.

# Java comparison (same idea, different names):
#   int[] fixed = new int[5];              // fixed size, cannot grow
#   ArrayList<Integer> list = new ArrayList<>();
#   list.add(42);                          // like append, amortized O(1)
#   list.get(0);                           // like list[0], O(1)
#   list.add(0, 7);                        // insert at front, O(n) shift`,
    output: `append(1)  size=0 capacity=2
append(2)  size=1 capacity=2
append(3)  size=2 capacity=2
  resize 2 -> 4: copied 2 elements
append(4)  size=3 capacity=4
append(5)  size=4 capacity=4
  resize 4 -> 8: copied 4 elements
append(6)  size=5 capacity=8
append(7)  size=6 capacity=8
append(8)  size=7 capacity=8
append(9)  size=8 capacity=8
  resize 8 -> 16: copied 8 elements
append(10)  size=9 capacity=16
final: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
10 appends caused only 14 copies total
average copies per append: 1.4
after insert(0, 0): [0, 1, 2, 3, 4, 5]`,
    exercise: { en: "Extend the simulation to 100 appends and print the total copies. Then change the growth factor from doubling to adding just 1 slot each time and compare the total copies. Explain in one sentence why geometric growth keeps append fast on average.", he: "הרחיבו את הסימולציה ל-100 פעולות append והדפיסו את סך ההעתקות. אחר כך שנו את גורם הגידול מהכפלה להוספת תא אחד בכל פעם והשוו את סך ההעתקות. הסבירו במשפט אחד למה גידול גיאומטרי שומר על append מהיר בממוצע." },
    steps: [
      { en: "Lines 1-2: The code simulates, meaning imitates in slow motion, what a real Python list does internally. A real list hides its capacity and copying; here every hidden step is printed so you can see it.", he: "שורות 1 עד 2: הקוד מסמלץ, כלומר מחקה בהילוך איטי, את מה שרשימת Python אמיתית עושה בפנים. רשימה אמיתית מסתירה את הקיבולת וההעתקות שלה; כאן כל צעד נסתר מודפס כדי שתוכלו לראות אותו." },
      { en: "Line 4: DynamicArray is a class, a blueprint for objects. Each object created from it will carry its own capacity, size, data block and copy counter, defined in the next lines.", he: "שורה 4: המחלקה DynamicArray היא שרטוט לאובייקטים. כל אובייקט שייווצר ממנה ישא את ה-capacity, ה-size, בלוק הנתונים ומונה ההעתקות שלו, שמוגדרים בשורות הבאות." },
      { en: "Lines 5-7: __init__ runs when a new DynamicArray is created. It starts tiny: capacity 2 means two slots are reserved, size 0 means none are used yet. Keeping these two numbers separate is the heart of the whole structure.", he: "שורות 5 עד 7: המתודה __init__ רצה כשנוצר DynamicArray חדש. היא מתחילה קטן: capacity שווה 2 אומר ששני תאים שמורים, ו-size שווה 0 אומר שאף אחד עוד לא בשימוש. ההפרדה בין שני המספרים האלה היא לב המבנה כולו." },
      { en: "Line 8: [None] * self.capacity builds the actual block: a list of 2 empty slots, where None means 'nothing here yet'. In a real list this block holds references to the items; here it holds the values directly for simplicity.", he: "שורה 8: הביטוי [None] * self.capacity בונה את הבלוק עצמו: רשימה של 2 תאים ריקים, כאשר None אומר 'עוד אין כאן כלום'. ברשימה אמיתית הבלוק מחזיק הפניות לפריטים; כאן הוא מחזיק את הערכים ישירות, לשם פשטות." },
      { en: "Line 9: total_copies starts at 0 and will count every element copied during resizes. It exists only for this lesson, to prove with numbers that copying stays rare; a real list does not expose such a counter.", he: "שורה 9: המונה total_copies מתחיל ב-0 ויספור כל איבר שמועתק בזמן שינויי גודל. הוא קיים רק לשיעור הזה, כדי להוכיח במספרים שההעתקה נשארת נדירה; רשימה אמיתית לא חושפת מונה כזה." },
      { en: "Lines 11-13: append first checks whether the block is full, size == capacity. Only in that case does it call _grow to make room before adding. If a spare slot exists, this check fails and we go straight to writing, which is the cheap common case.", he: "שורות 11 עד 13: המתודה append בודקת קודם אם הבלוק מלא, כלומר size == capacity. רק במקרה הזה היא קוראת ל-_grow כדי לפנות מקום לפני ההוספה. אם יש תא פנוי, הבדיקה נכשלת ועוברים ישר לכתיבה, וזה המקרה הזול והנפוץ." },
      { en: "Lines 14-15: The value is written into slot number size, which is the first free slot because slots 0 to size-1 are taken. Then size grows by one. Numeric trace: appending 1 to an empty array writes data[0] = 1 and size becomes 1, capacity stays 2.", he: "שורות 14 עד 15: הערך נכתב לתא מספר size, שהוא התא הפנוי הראשון כי תאים 0 עד size-1 תפוסים. אחר כך size גדל באחד. מעקב מספרי: הוספת 1 למערך ריק כותבת data[0] = 1 ו-size נעשה 1, וה-capacity נשאר 2." },
      { en: "Lines 17-19: _grow computes new_capacity by doubling, then allocates a new block of empty slots of that size. Doubling is the geometric growth trick: capacity goes 2, 4, 8, 16, so the gaps between resizes keep widening.", he: "שורות 17 עד 19: המתודה _grow מחשבת new_capacity על ידי הכפלה, ואז מקצה בלוק חדש של תאים ריקים בגודל הזה. ההכפלה היא טריק הגידול הגיאומטרי: הקיבולת הולכת 2, 4, 8, 16, ולכן הפערים בין שינויי הגודל ממשיכים להתרחב." },
      { en: "Lines 20-22: This loop is the expensive part: every used element is copied from the old block to the same position in the new block, and total_copies counts each copy. Copying k elements costs O(k) for this one append.", he: "שורות 20 עד 22: הלולאה הזו היא החלק היקר: כל איבר בשימוש מועתק מהבלוק הישן לאותו מיקום בבלוק החדש, ו-total_copies סופר כל העתקה. העתקת k איברים עולה O(k) עבור ה-append האחד הזה." },
      { en: "Line 23: The resize is printed so you can watch it happen in the output: old capacity, new capacity, and how many elements were copied. Notice in the output that resizes happen only before appends 3, 5 and 9.", he: "שורה 23: שינוי הגודל מודפס כדי שתוכלו לראות אותו קורה בפלט: קיבולת ישנה, קיבולת חדשה, וכמה איברים הועתקו. שימו לב בפלט ששינויי גודל קורים רק לפני ההוספות 3, 5 ו-9." },
      { en: "Lines 24-25: The object now points at the new block instead of the old one, and capacity is updated to match. The old block is abandoned and Python will free its memory. After this, append continues at line 14 and writes the waiting value into the first free slot.", he: "שורות 24 עד 25: האובייקט מצביע עכשיו לבלוק החדש במקום לישן, וה-capacity מתעדכן בהתאם. הבלוק הישן ננטש ו-Python ישחרר את הזיכרון שלו. אחרי זה, append ממשיך בשורה 14 וכותב את הערך הממתין לתא הפנוי הראשון." },
      { en: "Lines 27-28: __repr__ defines how the object prints. It returns only data[:size], the used slots, hiding the spare None slots, exactly like a real list hides its spare capacity when printed.", he: "שורות 27 עד 28: המתודה __repr__ מגדירה איך האובייקט מודפס. היא מחזירה רק את data[:size], התאים שבשימוש, ומסתירה את תאי ה-None הפנויים, בדיוק כמו שרשימה אמיתית מסתירה את הקיבולת הפנויה שלה בהדפסה." },
      { en: "Lines 30-33: A fresh array is created and values 1 to 10 are appended one by one. Before each append, the current size and capacity are printed, so you can predict which appends will trigger a resize: the ones where size already equals capacity, namely values 3, 5 and 9.", he: "שורות 30 עד 33: נוצר מערך חדש וערכים 1 עד 10 נוספים אחד אחד. לפני כל append מודפסים ה-size וה-capacity הנוכחיים, כך שתוכלו לחזות אילו הוספות יפעילו שינוי גודל: אלה שבהן size כבר שווה ל-capacity, כלומר הערכים 3, 5 ו-9." },
      { en: "Lines 35-37: The final list is [1..10], and the counters deliver the punchline: 10 appends caused only 2 + 4 + 8 = 14 copies in total, an average of 1.4 copies per append. That small average, which stays bounded as n grows, is exactly what amortized O(1) means.", he: "שורות 35 עד 37: הרשימה הסופית היא [1..10], והמונים נותנים את השורה התחתונה: 10 הוספות גרמו רק ל-2 + 4 + 8 = 14 העתקות בסך הכול, ממוצע של 1.4 העתקות לכל append. הממוצע הקטן הזה, שנשאר חסום ככל ש-n גדל, הוא בדיוק המשמעות של amortized O(1)." },
      { en: "Lines 39-42: Now the expensive direction. nums is a real Python list [1,2,3,4,5], and insert(0, 0) puts 0 at the front. There is no spare slot at the front, so all 5 elements shift one slot right before 0 is written: O(n) work for one insertion.", he: "שורות 39 עד 42: עכשיו הכיוון היקר. המשתנה nums הוא רשימת Python אמיתית [1,2,3,4,5], והקריאה insert(0, 0) שמה 0 בהתחלה. אין תא פנוי בהתחלה, ולכן כל 5 האיברים זזים תא אחד ימינה לפני ש-0 נכתב: עבודה של O(n) להכנסה אחת." },
      { en: "Line 43: Repeating front-insertion in a loop shifts 1, then 2, then 3 elements and so on, totaling O(n^2). The comment gives the two standard fixes: append everything and reverse once at the end, or use a deque, which is built for both ends.", he: "שורה 43: חזרה על הכנסה בהתחלה בתוך לולאה מזיזה 1, אחר כך 2, אחר כך 3 איברים וכן הלאה, ובסך הכול O(n^2). ההערה נותנת את שני התיקונים הסטנדרטיים: להוסיף הכול בסוף ולהפוך פעם אחת בסוף, או להשתמש ב-deque, שבנוי לשני הקצוות." },
      { en: "Lines 45-50: The Java comparison shows the same structure under other names. A plain int[] array has fixed size 5 forever; ArrayList grows like our simulation, with amortized O(1) add at the end, O(1) get by index, and O(n) add at the front. The names change, the costs do not.", he: "שורות 45 עד 50: ההשוואה ל-Java מראה את אותו מבנה בשמות אחרים. מערך int[] רגיל הוא בגודל קבוע 5 לתמיד; ArrayList גדל כמו הסימולציה שלנו, עם add בסוף ב-amortized O(1), get לפי אינדקס ב-O(1), ו-add בהתחלה ב-O(n). השמות משתנים, העלויות לא." },
    ]
  },
  {
    id: "linked-list",
    title: { en: "Linked lists: nodes, pointers and trade-offs", he: "רשימה מקושרת: צמתים, מצביעים ופשרות" },
    level: "intermediate",
    description: {
      en: "A linked list is a chain of small boxes called nodes. Each node holds two things: a value, and a pointer, which is a stored reference to the next node in the chain. The last node's pointer is None, meaning 'there is no next'. The list object itself only remembers the head (the first node), the tail (the last node) and the size. Everything else is reached by following pointers from node to node. This is the opposite layout from a dynamic array: array slots sit side by side in one block, while linked-list nodes can live anywhere in memory, connected only by their pointers. The problem it solves is cheap change in the middle or at the front. In an array, inserting at the front forces every element to shift; in a linked list, once you are standing at the right place, inserting means creating one node and rewiring two pointers, O(1), and nothing else moves. Removing is similar: you make the previous node point past the removed node, and the chain closes over the gap. The price is access. An array computes the address of index i directly, but a linked list has no index arithmetic: to reach the k-th element you must walk k steps from the head, following pointers, which is O(n). You also pay extra memory for every pointer, and because nodes are scattered in memory, walking them is slower in practice than scanning a compact array, even at the same Big O. That is why, honestly, Python lists beat linked lists for most everyday jobs, and linked lists earn their place in specific situations: when you constantly insert and remove at the front or at a position you already hold, and as a building block inside other structures, such as hash table chains and graph adjacency lists, which you will meet in this track. Two bugs cause almost all linked-list pain. The first is overwriting a next pointer before saving where it pointed, which loses the rest of the chain forever, because nothing else remembers it. The second is forgetting to update head or tail after a change at an end, leaving the list pointing at a node that is no longer first or last. The defense is boring and effective: draw the boxes and arrows on paper, name the order of pointer changes, and only then write code. In this lesson you build the structure from scratch, including append, prepend, delete and reverse, so that later, when libraries hide it, you know what is inside.",
      he: "רשימה מקושרת היא שרשרת של קופסאות קטנות שנקראות צמתים. כל צומת מחזיק שני דברים: ערך, ומצביע, שהוא הפניה שמורה לצומת הבא בשרשרת. המצביע של הצומת האחרון הוא None, כלומר 'אין הבא'. אובייקט הרשימה עצמו זוכר רק את ה-head (הצומת הראשון), את ה-tail (הצומת האחרון) ואת הגודל. לכל השאר מגיעים על ידי מעקב אחרי מצביעים מצומת לצומת. זה הסידור ההפוך ממערך דינמי: תאי מערך יושבים זה לצד זה בבלוק אחד, בעוד צמתי רשימה מקושרת יכולים לחיות בכל מקום בזיכרון, מחוברים רק במצביעים שלהם. הבעיה שהיא פותרת היא שינוי זול באמצע או בהתחלה. במערך, הכנסה בהתחלה מכריחה כל איבר לזוז; ברשימה מקושרת, ברגע שעומדים במקום הנכון, הכנסה פירושה יצירת צומת אחד וחיבור מחדש של שני מצביעים, O(1), ושום דבר אחר לא זז. מחיקה דומה: גורמים לצומת הקודם להצביע מעבר לצומת שנמחק, והשרשרת נסגרת מעל החור. המחיר הוא הגישה. מערך מחשב את הכתובת של אינדקס i ישירות, אבל לרשימה מקושרת אין חישוב אינדקס: כדי להגיע לאיבר ה-k חייבים ללכת k צעדים מה-head, במעקב אחרי מצביעים, וזה O(n). משלמים גם זיכרון נוסף על כל מצביע, ומכיוון שהצמתים מפוזרים בזיכרון, הליכה עליהם איטית יותר בפועל מסריקת מערך צפוף, גם באותו Big O. לכן, בכנות, רשימות Python מנצחות רשימות מקושרות ברוב המשימות היומיומיות, ורשימות מקושרות מרוויחות את מקומן במצבים מסוימים: כשמכניסים ומוחקים כל הזמן בהתחלה או במיקום שכבר מחזיקים, וכאבן בניין בתוך מבנים אחרים, כמו שרשראות בטבלאות hash ורשימות שכנים בגרפים, שתפגשו במסלול הזה. שני באגים גורמים כמעט לכל הכאב ברשימות מקושרות. הראשון הוא דריסת מצביע next לפני שמירת היעד שלו, מה שמאבד את שאר השרשרת לנצח, כי שום דבר אחר לא זוכר אותה. השני הוא שכחה לעדכן את head או tail אחרי שינוי בקצה, מה שמשאיר את הרשימה מצביעה על צומת שכבר אינו ראשון או אחרון. ההגנה משעממת ויעילה: ציירו את הקופסאות והחצים על נייר, קבעו את סדר שינויי המצביעים, ורק אז כתבו קוד. בשיעור הזה בונים את המבנה מאפס, כולל append, prepend, delete ו-reverse, כדי שבהמשך, כשספריות מסתירות אותו, תדעו מה יש בפנים."
    },
    language: "Python",
    code: `# A singly linked list built from scratch: Node + LinkedList.

class Node:
    __slots__ = ("value", "next")   # small memory saving, optional

    def __init__(self, value):
        self.value = value
        self.next = None            # pointer to the next node (or None)

class LinkedList:
    def __init__(self):
        self.head = None            # first node
        self.tail = None            # last node: makes append O(1)
        self._size = 0

    def append(self, value):
        node = Node(value)
        if self.tail is None:       # empty list: head and tail are the node
            self.head = self.tail = node
        else:
            self.tail.next = node   # old tail now points to the new node
            self.tail = node
        self._size += 1

    def prepend(self, value):
        node = Node(value)
        node.next = self.head       # new node points at the old head
        self.head = node
        if self.tail is None:
            self.tail = node
        self._size += 1

    def delete(self, value):
        # Remove the first node holding value. Returns True if found.
        prev, current = None, self.head
        while current is not None:
            if current.value == value:
                if prev is None:
                    self.head = current.next      # deleting the head
                else:
                    prev.next = current.next      # jump over current
                if current is self.tail:
                    self.tail = prev              # keep tail correct
                self._size -= 1
                return True
            prev, current = current, current.next
        return False

    def reverse(self):
        # Classic pointer dance: save next BEFORE overwriting it.
        prev, current = None, self.head
        self.tail = self.head
        while current is not None:
            nxt = current.next      # 1. save the rest of the chain
            current.next = prev     # 2. flip the arrow backwards
            prev = current          # 3. advance prev
            current = nxt           # 4. advance current
        self.head = prev

    def __iter__(self):
        current = self.head
        while current is not None:
            yield current.value
            current = current.next

    def __len__(self):
        return self._size

    def __repr__(self):
        return " -> ".join(str(v) for v in self) + " -> None"

lst = LinkedList()
for v in [10, 20, 30, 40]:
    lst.append(v)
lst.prepend(5)
print("list:      ", lst, " len =", len(lst))
print("delete 20: ", lst.delete(20), "->", lst)
print("delete 99: ", lst.delete(99), "(not found)")
lst.reverse()
print("reversed:  ", lst)
print("as Python list:", list(lst))
# Access by index would be O(n): you must walk from head every time.
# That is the trade: cheap rewiring, expensive random access.`,
    output: `list:       5 -> 10 -> 20 -> 30 -> 40 -> None  len = 5
delete 20:  True -> 5 -> 10 -> 30 -> 40 -> None
delete 99:  False (not found)
reversed:   40 -> 30 -> 10 -> 5 -> None
as Python list: [40, 30, 10, 5]`,
    exercise: { en: "Add an insert_after(existing_value, new_value) method that inserts a new node right after the first node holding existing_value, updating tail when needed, and returns False if the value is not found. Test it on the head, the tail, and a missing value.", he: "הוסיפו מתודה insert_after(existing_value, new_value) שמכניסה צומת חדש מיד אחרי הצומת הראשון שמחזיק את existing_value, מעדכנת את tail כשצריך, ומחזירה False אם הערך לא נמצא. בדקו אותה על הראש, על הזנב, ועל ערך חסר." },
    steps: [
      { en: "Line 1: The comment names the two building blocks you are about to write: Node, one box in the chain, and LinkedList, the object that remembers where the chain starts and ends.", he: "שורה 1: ההערה מציינת את שתי אבני הבניין שאתם עומדים לכתוב: Node, קופסה אחת בשרשרת, ו-LinkedList, האובייקט שזוכר איפה השרשרת מתחילה ונגמרת." },
      { en: "Lines 3-4: Node is a class with __slots__, an optional Python feature that stores the listed attributes compactly and saves a little memory per node. It is not required for correctness; without it the class works the same.", he: "שורות 3 עד 4: המחלקה Node משתמשת ב-__slots__, תכונה אופציונלית של Python ששומרת את התכונות הרשומות בצורה צפופה וחוסכת מעט זיכרון לכל צומת. זה לא נדרש לנכונות; בלעדיו המחלקה עובדת אותו דבר." },
      { en: "Lines 6-8: Creating a Node stores the value and sets next to None, meaning 'not connected to anything yet'. Every node starts life pointing nowhere; the list methods are responsible for wiring it into the chain.", he: "שורות 6 עד 8: יצירת Node שומרת את הערך וקובעת את next ל-None, כלומר 'עוד לא מחובר לכלום'. כל צומת מתחיל את חייו מצביע לשום מקום; מתודות הרשימה אחראיות לחבר אותו לשרשרת." },
      { en: "Lines 10-14: A new LinkedList is empty: head and tail are None because there are no nodes, and _size is 0. Note what is not stored: there is no array of nodes. The chain itself is the storage.", he: "שורות 10 עד 14: רשימה מקושרת חדשה היא ריקה: head ו-tail הם None כי אין צמתים, ו-_size הוא 0. שימו לב מה לא נשמר: אין מערך של צמתים. השרשרת עצמה היא האחסון." },
      { en: "Lines 16-17: append starts by creating a detached node holding the new value. At this moment the node exists but the list does not know about it; the next lines connect it.", he: "שורות 16 עד 17: המתודה append מתחילה ביצירת צומת מנותק שמחזיק את הערך החדש. ברגע הזה הצומת קיים אבל הרשימה לא יודעת עליו; השורות הבאות מחברות אותו." },
      { en: "Lines 18-19: If tail is None the list is empty, so the new node becomes both head and tail at once. This special case is where beginners often update only one of them and corrupt the list.", he: "שורות 18 עד 19: אם tail הוא None הרשימה ריקה, ולכן הצומת החדש נעשה גם head וגם tail בבת אחת. זה המקרה המיוחד שבו מתחילים לעיתים קרובות מעדכנים רק אחד מהם ומשחיתים את הרשימה." },
      { en: "Lines 20-22: In a non-empty list, the old tail's next pointer is aimed at the new node, and then tail moves to the new node. Because tail is remembered, this is O(1); without a tail pointer, append would have to walk the whole chain every time.", he: "שורות 20 עד 22: ברשימה לא ריקה, מצביע ה-next של ה-tail הישן מכוון לצומת החדש, ואז tail זז לצומת החדש. מכיוון ש-tail זכור, זה O(1); בלי מצביע tail, כל append היה צריך ללכת על כל השרשרת בכל פעם." },
      { en: "Line 23: _size grows by one, so len() later can answer in O(1) instead of counting nodes by walking. Every method that adds or removes a node must keep this counter honest.", he: "שורה 23: המונה _size גדל באחד, כדי ש-len() בהמשך יוכל לענות ב-O(1) במקום לספור צמתים בהליכה. כל מתודה שמוסיפה או מסירה צומת חייבת לשמור על המונה הזה כן." },
      { en: "Lines 25-28: prepend creates a node, points its next at the current head, and then makes it the new head. The order matters: if head moved first, the old chain would be lost. Compare with a Python list, where insert(0, x) shifts every element; here only two pointers change.", he: "שורות 25 עד 28: המתודה prepend יוצרת צומת, מצביעה את ה-next שלו ל-head הנוכחי, ואז הופכת אותו ל-head החדש. הסדר חשוב: אם head היה זז קודם, השרשרת הישנה הייתה אובדת. השוו לרשימת Python, שבה insert(0, x) מזיז כל איבר; כאן רק שני מצביעים משתנים." },
      { en: "Lines 29-31: If the list was empty, tail was None, so the new node is also the tail. Then _size grows. After prepend(5) on [10,20,30,40], the chain is 5 -> 10 -> 20 -> 30 -> 40.", he: "שורות 29 עד 31: אם הרשימה הייתה ריקה, tail היה None, ולכן הצומת החדש הוא גם ה-tail. אחר כך _size גדל. אחרי prepend(5) על [10,20,30,40], השרשרת היא 5 -> 10 -> 20 -> 30 -> 40." },
      { en: "Lines 33-35: delete searches for the first node holding the given value and returns True if it removed one. It walks with two pointers, prev (the node before) and current, because a singly linked node cannot look backwards to find who points at it.", he: "שורות 33 עד 35: המתודה delete מחפשת את הצומת הראשון שמחזיק את הערך הנתון ומחזירה True אם הסירה אחד. היא הולכת עם שני מצביעים, prev (הצומת שלפני) ו-current, כי צומת חד-כיווני לא יכול להסתכל אחורה כדי למצוא מי מצביע עליו." },
      { en: "Lines 36-37: The while loop continues as long as current is a real node. Reaching None means the walk fell off the end of the chain, so the value is not in the list.", he: "שורות 36 עד 37: לולאת ה-while ממשיכה כל עוד current הוא צומת אמיתי. הגעה ל-None אומרת שההליכה נפלה מסוף השרשרת, ולכן הערך לא ברשימה." },
      { en: "Lines 38-42: When the value matches, the node is unlinked. If prev is None, the match is the head, so head moves to the next node. Otherwise prev.next is aimed past current, directly at current.next, and the chain closes over the removed node. Numeric trace: deleting 20 from 5 -> 10 -> 20 -> 30 -> 40 makes the 10-node point at 30, giving 5 -> 10 -> 30 -> 40.", he: "שורות 38 עד 42: כשהערך תואם, הצומת מנותק. אם prev הוא None, ההתאמה היא ה-head, ולכן head זז לצומת הבא. אחרת prev.next מכוון מעבר ל-current, ישירות ל-current.next, והשרשרת נסגרת מעל הצומת שהוסר. מעקב מספרי: מחיקת 20 מ-5 -> 10 -> 20 -> 30 -> 40 גורמת לצומת 10 להצביע על 30, ונותנת 5 -> 10 -> 30 -> 40." },
      { en: "Lines 43-46: If the removed node was the tail, tail retreats to prev, otherwise tail would point at a node no longer in the list. Then _size shrinks and True is returned immediately; only the first match is deleted.", he: "שורות 43 עד 46: אם הצומת שהוסר היה ה-tail, tail נסוג ל-prev, אחרת tail היה מצביע על צומת שכבר לא ברשימה. אחר כך _size קטן ו-True מוחזר מיד; רק ההתאמה הראשונה נמחקת." },
      { en: "Lines 47-48: If this node did not match, both pointers advance one step: prev becomes current, and current becomes current.next. If the loop ends without a match, False is returned, as with delete(99) in the output.", he: "שורות 47 עד 48: אם הצומת הזה לא תאם, שני המצביעים מתקדמים צעד אחד: prev נעשה current, ו-current נעשה current.next. אם הלולאה מסתיימת בלי התאמה, מוחזר False, כמו ב-delete(99) בפלט." },
      { en: "Lines 49-53: reverse will flip every arrow in the chain. It starts with prev = None (nothing before the old head, which will become the new tail) and current = head, and it pre-sets tail to the old head because that node will end up last.", he: "שורות 49 עד 53: המתודה reverse תהפוך כל חץ בשרשרת. היא מתחילה עם prev = None (שום דבר לפני ה-head הישן, שיהפוך ל-tail החדש) ו-current = head, והיא קובעת מראש את tail ל-head הישן כי הצומת הזה יסיים אחרון." },
      { en: "Lines 54-56: This is the most important order in the lesson. First nxt saves where current.next points, the rest of the chain. Only then is current.next flipped backwards to prev. If you flipped first, the rest of the chain would be unreachable and lost.", he: "שורות 54 עד 56: זה הסדר החשוב ביותר בשיעור. קודם nxt שומר לאן current.next מצביע, שאר השרשרת. רק אז current.next מופנה אחורה ל-prev. אם הייתם הופכים קודם, שאר השרשרת הייתה בלתי נגישה ואבודה." },
      { en: "Lines 57-59: prev advances to current, current advances to the saved nxt, and the loop repeats. Numeric trace on 5 -> 10 -> 30 -> 40: after round one, 5 points to None; after round two, 10 points to 5; then 30 points to 10; then 40 points to 30. When current becomes None, prev holds the old tail, and head is set to prev: 40 -> 30 -> 10 -> 5.", he: "שורות 57 עד 59: המצביע prev מתקדם ל-current, current מתקדם ל-nxt השמור, והלולאה חוזרת. מעקב מספרי על 5 -> 10 -> 30 -> 40: אחרי סיבוב אחד, 5 מצביע ל-None; אחרי סיבוב שני, 10 מצביע ל-5; אחר כך 30 מצביע ל-10; אחר כך 40 מצביע ל-30. כש-current נעשה None, prev מחזיק את ה-tail הישן, ו-head נקבע ל-prev: 40 -> 30 -> 10 -> 5." },
      { en: "Lines 60-65: __iter__ makes the list usable in for loops and in list(). It walks from head, yields each value (hands it out one at a time without building a list), then follows next, until None ends the walk.", he: "שורות 60 עד 65: המתודה __iter__ הופכת את הרשימה לשימושית בלולאות for וב-list(). היא הולכת מה-head, מניבה כל ערך (מוסרת אותו אחד אחד בלי לבנות רשימה), ואז עוקבת אחרי next, עד ש-None מסיים את ההליכה." },
      { en: "Lines 66-68: __len__ returns the maintained _size counter, so len(lst) is O(1). Without the counter, Python would have to walk the whole chain to count.", he: "שורות 66 עד 68: המתודה __len__ מחזירה את מונה _size המתוחזק, ולכן len(lst) הוא O(1). בלי המונה, Python היה צריך ללכת על כל השרשרת כדי לספור." },
      { en: "Lines 69-71: __repr__ builds the readable chain picture by joining the string form of every value with arrows and adding '-> None' at the end. It uses __iter__ through the generator inside join, so it walks the chain once.", he: "שורות 69 עד 71: המתודה __repr__ בונה את תמונת השרשרת הקריאה על ידי חיבור הצורה המחרוזתית של כל ערך עם חצים והוספת '-> None' בסוף. היא משתמשת ב-__iter__ דרך המחולל בתוך join, ולכן הולכת על השרשרת פעם אחת." },
      { en: "Lines 72-76: The demo builds the list by appending 10, 20, 30, 40 and prepending 5. The printed line shows the chain 5 -> 10 -> 20 -> 30 -> 40 -> None and len = 5, confirming head, tail and size all agree.", he: "שורות 72 עד 76: ההדגמה בונה את הרשימה על ידי הוספת 10, 20, 30, 40 בסוף והוספת 5 בהתחלה. השורה המודפסת מראה את השרשרת 5 -> 10 -> 20 -> 30 -> 40 -> None ו-len = 5, ומאשרת ש-head, tail ו-size כולם מסכימים." },
      { en: "Lines 77-78: delete(20) returns True and the chain closes to 5 -> 10 -> 30 -> 40. delete(99) walks to the end, finds nothing, returns False and changes nothing, which is the correct behavior for a missing value.", he: "שורות 77 עד 78: הקריאה delete(20) מחזירה True והשרשרת נסגרת ל-5 -> 10 -> 30 -> 40. הקריאה delete(99) הולכת עד הסוף, לא מוצאת כלום, מחזירה False ולא משנה כלום, וזו ההתנהגות הנכונה לערך חסר." },
      { en: "Lines 79-81: After reverse, the chain prints 40 -> 30 -> 10 -> 5 -> None, and list(lst) converts it to a normal Python list [40, 30, 10, 5] using __iter__. Same values, reversed order, no values lost.", he: "שורות 79 עד 81: אחרי reverse, השרשרת מדפיסה 40 -> 30 -> 10 -> 5 -> None, והקריאה list(lst) ממירה אותה לרשימת Python רגילה [40, 30, 10, 5] בעזרת __iter__. אותם ערכים, סדר הפוך, שום ערך לא אבד." },
      { en: "Lines 82-83: The closing comments state the trade in one breath: index access would cost O(n) walking, while rewiring pointers is cheap. Choose the structure by which operation you do most, not by which one sounds more advanced.", he: "שורות 82 עד 83: ההערות הסוגרות אומרות את הפשרה בנשימה אחת: גישה לפי אינדקס הייתה עולה O(n) של הליכה, בעוד חיבור מחדש של מצביעים הוא זול. בחרו את המבנה לפי הפעולה שאתם עושים הכי הרבה, לא לפי איזה נשמע מתקדם יותר." },
    ]
  },
  {
    id: "stack-queue-deque",
    title: { en: "Stacks: last in, first out", he: "מחסנית: אחרון נכנס, ראשון יוצא" },
    level: "intermediate",
    description: {
      en: "A stack is a collection with one strict rule about order: you may only add and remove at one end, called the top. Adding is called push, removing is called pop, and the last item pushed is always the first item popped. That order is called LIFO, short for last in, first out, and the everyday picture is a pile of plates: you put a plate on top and you take a plate from the top, never from the middle. The problem a stack solves is remembering unfinished work in the right order. Many tasks naturally nest inside each other: an opening bracket must wait for its closing bracket, an action must be undone in reverse order, and a function call must wait for the call it made. In each case the most recent unfinished thing is exactly the next thing to finish, which is LIFO. Without a stack you would need to track positions and order by hand, and the usual result is closing things in the wrong order. How it works, step by step: push puts an item on top; pop removes and returns the top item; checking whether the stack is empty tells you whether anything is still unfinished. In Python a plain list is an excellent stack, because append adds at the end and pop() removes from the end, both O(1) in the amortized sense from the dynamic arrays lesson, and the end of the list plays the role of the top. The unique strength of a stack is that it enforces nesting order with almost no machinery: one list, two operations. Its limit is the same rule: you cannot reach an item in the middle without popping everything above it, so it is the wrong tool when you need to search, index, or serve items in arrival order. Use a stack for undo history, matching brackets, evaluating expressions, backtracking (trying a path and retreating when it fails), and depth-first search, which comes later in this track. Do not use it as a general container just because it is simple, and never pop without first checking the stack is not empty, because popping an empty list raises an error and usually means your logic already went wrong earlier. The next lesson covers the opposite order, the queue, where the first item in is the first item out.",
      he: "מחסנית היא אוסף עם כלל אחד נוקשה לגבי סדר: מותר להוסיף ולהסיר רק בקצה אחד, שנקרא הראש (top). הוספה נקראת push, הסרה נקראת pop, והפריט האחרון שנדחף הוא תמיד הפריט הראשון שיוצא. הסדר הזה נקרא LIFO, קיצור של last in, first out, והתמונה היומיומית היא ערימת צלחות: שמים צלחת למעלה ולוקחים צלחת מלמעלה, לעולם לא מהאמצע. הבעיה שמחסנית פותרת היא זכירת עבודה לא גמורה בסדר הנכון. משימות רבות מקננות באופן טבעי זו בתוך זו: סוגר פותח חייב לחכות לסוגר הסוגר שלו, פעולה חייבת להתבטל בסדר הפוך, וקריאת פונקציה חייבת לחכות לקריאה שהיא עצמה עשתה. בכל מקרה הדבר הלא גמור האחרון הוא בדיוק הדבר הבא שצריך להסתיים, וזה LIFO. בלי מחסנית הייתם צריכים לעקוב אחרי מיקומים וסדר ידנית, והתוצאה הרגילה היא סגירת דברים בסדר שגוי. איך זה עובד, צעד אחרי צעד: push שם פריט למעלה; pop מסיר ומחזיר את הפריט העליון; בדיקה אם המחסנית ריקה אומרת אם משהו עדיין לא גמור. ב-Python רשימה רגילה היא מחסנית מצוינת, כי append מוסיף בסוף ו-pop() מסיר מהסוף, שניהם O(1) במובן ה-amortized משיעור המערכים הדינמיים, וסוף הרשימה משחק את תפקיד הראש. הכוח הייחודי של מחסנית הוא שהיא אוכפת סדר קינון כמעט בלי מנגנון: רשימה אחת, שתי פעולות. הגבול שלה הוא אותו כלל: אי אפשר להגיע לפריט באמצע בלי להוציא את כל מה שמעליו, ולכן היא הכלי הלא נכון כשצריך לחפש, לגשת לפי אינדקס, או לשרת פריטים לפי סדר הגעה. השתמשו במחסנית להיסטוריית undo, להתאמת סוגריים, לחישוב ביטויים, לחזרה לאחור (backtracking, ניסיון מסלול ונסיגה כשהוא נכשל), ולחיפוש לעומק, שיגיע בהמשך המסלול. אל תשתמשו בה כמכולה כללית רק כי היא פשוטה, ולעולם אל תוציאו בלי לבדוק קודם שהמחסנית לא ריקה, כי הוצאה מרשימה ריקה זורקת שגיאה ובדרך כלל אומרת שהלוגיקה שלכם כבר השתבשה קודם. השיעור הבא מכסה את הסדר ההפוך, התור, שבו הפריט הראשון שנכנס הוא הראשון שיוצא."
    },
    language: "Python",
    code: `# Stack (LIFO): last in, first out. A list is perfect:
# append pushes on top, pop() removes from the top. Both O(1).

def brackets_match(text):
    pairs = {")": "(", "]": "[", "}": "{"}
    stack = []
    for ch in text:
        if ch in "([{":
            stack.append(ch)            # push opening bracket
        elif ch in pairs:
            if not stack or stack.pop() != pairs[ch]:
                return False            # closing without matching opening
    return not stack                    # leftover openings = unbalanced

for sample in ["(a + [b * {c}])", "([)]", "(((", "no brackets"]:
    print(f"brackets_match({sample!r}) = {brackets_match(sample)}")

# Undo history is a stack too: last action is undone first.
history = []
for action in ["type 'hello'", "bold", "paste image"]:
    history.append(action)
print("undo:", history.pop(), "| undo:", history.pop(), "| left:", history)`,
    output: `brackets_match('(a + [b * {c}])') = True
brackets_match('([)]') = False
brackets_match('(((') = False
brackets_match('no brackets') = True
undo: paste image | undo: bold | left: ["type 'hello'"]`,
    exercise: {
      en: "Write a function reverse_with_stack(items) that pushes every item onto a list used as a stack, then pops them all into a new list, and returns it. Test it on [1, 2, 3] and on an empty list, and explain in one sentence why a stack reverses order.",
      he: "כתבו פונקציה reverse_with_stack(items) שדוחפת כל פריט לרשימה שמשמשת כמחסנית, ואז מוציאה את כולם לרשימה חדשה ומחזירה אותה. בדקו אותה על [1, 2, 3] ועל רשימה ריקה, והסבירו במשפט אחד למה מחסנית הופכת סדר."
    },
    steps: [
      { en: "Lines 1-2: The comments define the contract before any code: last in, first out, implemented with a list where the end is the top. append is push and pop() is pop, and both work at the end, so both are O(1).", he: "שורות 1 עד 2: ההערות מגדירות את החוזה לפני כל קוד: אחרון נכנס, ראשון יוצא, ממומש ברשימה שבה הסוף הוא הראש. הפעולה append היא push ו-pop() היא pop, ושתיהן עובדות בסוף, ולכן שתיהן O(1)." },
      { en: "Line 4: brackets_match receives a text and will answer True only if every opening bracket is closed by the right partner in the right nesting order, like ( [ { } ] ).", he: "שורה 4: הפונקציה brackets_match מקבלת טקסט ותענה True רק אם כל סוגר פותח נסגר על ידי השותף הנכון בסדר הקינון הנכון, כמו ( [ { } ] )." },
      { en: "Line 5: pairs maps each closing bracket to the opening bracket it needs: ) needs (, ] needs [, } needs {. This dict is the rule book the stack checks against.", he: "שורה 5: המילון pairs ממפה כל סוגר סוגר לסוגר הפותח שהוא צריך: ) צריך (, ] צריך [, } צריך {. המילון הזה הוא ספר הכללים שהמחסנית בודקת מולו." },
      { en: "Line 6: stack starts empty. It will hold opening brackets that have been seen but not yet closed, with the most recent one on top, at the end of the list.", he: "שורה 6: המחסנית stack מתחילה ריקה. היא תחזיק סוגרים פותחים שנראו אבל עוד לא נסגרו, כשהאחרון שבהם למעלה, בסוף הרשימה." },
      { en: "Lines 7-9: The loop reads the text character by character. If the character is an opening bracket, it is pushed onto the stack, because it is now unfinished work waiting for its closing partner.", he: "שורות 7 עד 9: הלולאה קוראת את הטקסט תו אחרי תו. אם התו הוא סוגר פותח, הוא נדחף למחסנית, כי הוא עכשיו עבודה לא גמורה שמחכה לשותף הסוגר שלה." },
      { en: "Lines 10-12: If the character is a closing bracket, two failures are possible. Either the stack is empty, meaning nothing is open to close, or the popped top is not the partner this closing bracket needs, meaning the nesting is crossed, like ([)]. Either way the answer is False immediately.", he: "שורות 10 עד 12: אם התו הוא סוגר סוגר, שני כישלונות אפשריים. או שהמחסנית ריקה, כלומר שום דבר לא פתוח כדי לסגור, או שהראש שהוצא אינו השותף שהסוגר הזה צריך, כלומר הקינון מצולב, כמו ([)]. בכל מקרה התשובה היא False מיד." },
      { en: "Line 13: After the whole text, the brackets match only if the stack is empty. Leftover openings, like (((, mean something was opened and never closed, so 'not stack' is False.", he: "שורה 13: אחרי כל הטקסט, הסוגריים תואמים רק אם המחסנית ריקה. פותחים שנשארו, כמו (((, אומרים שמשהו נפתח ולעולם לא נסגר, ולכן 'not stack' הוא False." },
      { en: "Lines 15-16: Four samples are tested and printed. Numeric trace for (a + [b * {c}]): push (, push [, push {, then } pops { and matches, ] pops [ and matches, ) pops ( and matches, stack empty, True. For ([)] the ) arrives while [ is on top, mismatch, False.", he: "שורות 15 עד 16: ארבע דוגמאות נבדקות ומודפסות. מעקב מספרי עבור (a + [b * {c}]): דוחפים (, דוחפים [, דוחפים {, אחר כך } מוציא את { ומתאים, ] מוציא את [ ומתאים, ) מוציא את ( ומתאים, המחסנית ריקה, True. עבור ([)] הסוגר ) מגיע כש-[ למעלה, אי-התאמה, False." },
      { en: "Lines 18-21: The undo example pushes three actions in order: type, bold, paste image. The history list is now a stack whose top, the last element, is 'paste image', the most recent action.", he: "שורות 18 עד 21: דוגמת ה-undo דוחפת שלוש פעולות לפי הסדר: הקלדה, הדגשה, הדבקת תמונה. רשימת ההיסטוריה היא עכשיו מחסנית שהראש שלה, האיבר האחרון, הוא 'paste image', הפעולה האחרונה." },
      { en: "Line 22: Two pops undo in reverse order: first 'paste image', then 'bold', leaving only the typing. That is exactly how Ctrl+Z behaves in an editor, and it falls out of the stack rule with no extra code.", he: "שורה 22: שתי הוצאות מבטלות בסדר הפוך: קודם 'paste image', אחר כך 'bold', ונשארת רק ההקלדה. בדיוק כך Ctrl+Z מתנהג בעורך, וזה נופל מכלל המחסנית בלי קוד נוסף." },
    ]
  },
  {
    id: "queue-deque",
    title: { en: "Queues and deque: first in, first out", he: "תור ו-deque: ראשון נכנס, ראשון יוצא" },
    level: "intermediate",
    description: {
      en: "A queue is a collection where items leave in the order they arrived: the first item in is the first item out. That order is called FIFO, short for first in, first out, and the picture is a line of people at a counter. Adding to the back is called enqueue, removing from the front is called dequeue. The problem a queue solves is fair, ordered processing: print jobs, incoming requests, tasks waiting for a worker, and messages waiting to be sent should be handled in arrival order, not newest first. A stack would serve the newest task first and could starve the oldest forever; a queue guarantees everyone is eventually reached. The trap is implementing a queue with a plain Python list. Appending to the end is cheap, but removing from the front with pop(0) forces every remaining element to shift one slot left, O(n) per removal, so processing n tasks costs O(n^2). It works on small tests and quietly collapses on real loads. The right tool is deque, short for double-ended queue, from the collections module. A deque is built from blocks linked together so that adding and removing at either end, left or right, are both O(1), with no shifting. It also offers maxlen, a maximum length: when a deque with maxlen is full and you append a new item, the oldest item at the other end is discarded automatically, which makes it a ready-made rolling window of the last N items, perfect for recent history. A deque can also rotate, moving items from one end to the other, useful for round-robin scheduling where turns cycle fairly. Its weakness is the middle: reaching an element by index deep inside a deque is slower than in a list, because it must walk blocks, and searching inside it is a linear scan. Use a deque whenever items are consumed from the front in arrival order, or when you need a fixed-size recent-items buffer. Use a plain list when you mainly index, sort, or work at the end only. The next structures in this track build on this: breadth-first search over a graph is, at heart, a queue of places waiting to be visited.",
      he: "תור הוא אוסף שבו פריטים יוצאים בסדר שבו הגיעו: הפריט הראשון שנכנס הוא הראשון שיוצא. הסדר הזה נקרא FIFO, קיצור של first in, first out, והתמונה היא שורת אנשים בדלפק. הוספה מאחור נקראת enqueue, הסרה מהחזית נקראת dequeue. הבעיה שתור פותר הוא עיבוד הוגן ומסודר: עבודות הדפסה, בקשות נכנסות, משימות שמחכות לעובד, והודעות שמחכות להישלח צריכות להיות מטופלות לפי סדר הגעה, לא החדשה ביותר קודם. מחסנית הייתה משרתת את המשימה החדשה ביותר קודם ויכולה להרעיב את הישנה ביותר לנצח; תור מבטיח שמגיעים לכולם בסוף. המלכודת היא לממש תור ברשימת Python רגילה. הוספה בסוף היא זולה, אבל הסרה מהחזית עם pop(0) מכריחה כל איבר שנשאר לזוז תא אחד שמאלה, O(n) לכל הסרה, ולכן עיבוד n משימות עולה O(n^2). זה עובד בבדיקות קטנות וקורס בשקט בעומסים אמיתיים. הכלי הנכון הוא deque, קיצור של double-ended queue, תור דו-קצוותי, מהמודול collections. ה-deque בנוי מבלוקים מקושרים זה לזה כך שהוספה והסרה בכל קצה, שמאל או ימין, הן שתיהן O(1), בלי הזזות. הוא מציע גם maxlen, אורך מרבי: כש-deque עם maxlen מלא ומוסיפים פריט חדש, הפריט הישן ביותר בקצה השני נזרק אוטומטית, מה שהופך אותו לחלון מתגלגל מוכן של N הפריטים האחרונים, מושלם להיסטוריה אחרונה. ה-deque יכול גם לעשות rotate, להזיז פריטים מקצה אחד לשני, שימושי לתזמון round-robin שבו תורות מתחלפים בהוגנות. החולשה שלו היא האמצע: הגעה לאיבר לפי אינדקס עמוק בתוך deque איטית יותר מאשר ברשימה, כי צריך ללכת בין בלוקים, וחיפוש בתוכו הוא סריקה לינארית. השתמשו ב-deque בכל פעם שפריטים נצרכים מהחזית לפי סדר הגעה, או כשצריך חוצץ פריטים אחרונים בגודל קבוע. השתמשו ברשימה רגילה כשבעיקר ניגשים לפי אינדקס, ממיינים, או עובדים רק בסוף. המבנים הבאים במסלול נבנים על זה: חיפוש לרוחב על גרף הוא, בליבו, תור של מקומות שמחכים לביקור."
    },
    language: "Python",
    code: `# Queue (FIFO): first in, first out. Use deque, NOT list.pop(0),
# which shifts every remaining element and costs O(n) per removal.
from collections import deque

tasks = deque()
tasks.append("send email")      # enqueue at the right (back of the line)
tasks.append("resize photo")
tasks.append("backup db")
while tasks:
    print("processing:", tasks.popleft())   # dequeue from the left, O(1)

# deque with maxlen: a rolling window of the last N items.
recent = deque(maxlen=3)
for page in ["home", "menu", "item", "cart", "checkout"]:
    recent.append(page)         # oldest item drops out automatically
print("last 3 pages:", list(recent))

# deque also works from both ends, and supports rotate().
d = deque([1, 2, 3, 4])
d.rotate(1)                     # last element moves to the front
print("rotated:", list(d))`,
    output: `processing: send email
processing: resize photo
processing: backup db
last 3 pages: ['item', 'cart', 'checkout']
rotated: [4, 1, 2, 3]`,
    exercise: {
      en: "Write a function is_palindrome(text) using a deque: load the characters, then repeatedly compare popleft() and pop() until at most one character remains. Test it on 'racecar', 'hello' and an empty string, and note the complexity.",
      he: "כתבו פונקציה is_palindrome(text) בעזרת deque: טענו את התווים, ואז השוו שוב ושוב בין popleft() ל-pop() עד שנשאר לכל היותר תו אחד. בדקו על racecar, על hello ועל מחרוזת ריקה, וציינו את הסיבוכיות."
    },
    steps: [
      { en: "Lines 1-2: The comments state the rule and the trap together: FIFO order, and never implement it with list.pop(0), because each front removal shifts everything else. The deque exists precisely to make front removal cheap.", he: "שורות 1 עד 2: ההערות אומרות את הכלל ואת המלכודת יחד: סדר FIFO, ולעולם לא לממש אותו עם list.pop(0), כי כל הסרה מהחזית מזיזה את כל השאר. ה-deque קיים בדיוק כדי להפוך הסרה מהחזית לזולה." },
      { en: "Line 3: deque is imported from collections, Python's module of specialized containers. It is part of the standard library, so no installation is needed.", he: "שורה 3: ה-deque מיובא מ-collections, המודול של Python למכולות מיוחדות. הוא חלק מהספרייה הסטנדרטית, ולכן לא צריך התקנה." },
      { en: "Line 5: tasks starts as an empty deque. Think of its left end as the front of the line and its right end as the back where newcomers join.", he: "שורה 5: התור tasks מתחיל כ-deque ריק. חשבו על הקצה השמאלי שלו כחזית השורה ועל הקצה הימני כסוף שאליו מצטרפים חדשים." },
      { en: "Lines 6-8: Three tasks are enqueued with append, which adds at the right. After these lines the deque holds, left to right: send email, resize photo, backup db. Arrival order is preserved exactly.", he: "שורות 6 עד 8: שלוש משימות נכנסות לתור עם append, שמוסיף מימין. אחרי השורות האלה ה-deque מחזיק, משמאל לימין: send email, resize photo, backup db. סדר ההגעה נשמר בדיוק." },
      { en: "Lines 9-10: While the deque is not empty, popleft() removes and returns the leftmost, oldest task, and it is processed. Numeric trace: first 'send email' leaves, then 'resize photo', then 'backup db', the same order they arrived. Each popleft is O(1) because nothing shifts.", he: "שורות 9 עד 10: כל עוד ה-deque לא ריק, popleft() מסיר ומחזיר את המשימה השמאלית והישנה ביותר, והיא מעובדת. מעקב מספרי: קודם 'send email' יוצאת, אחר כך 'resize photo', אחר כך 'backup db', אותו סדר שבו הגיעו. כל popleft הוא O(1) כי שום דבר לא זז." },
      { en: "Line 12: The comment introduces maxlen, a cap on length. A deque with maxlen behaves like a window that slides forward: it can never hold more than the cap.", he: "שורה 12: ההערה מציגה את maxlen, תקרה על האורך. ה-deque עם maxlen מתנהג כמו חלון שמחליק קדימה: הוא לעולם לא יכול להחזיק יותר מהתקרה." },
      { en: "Lines 13-15: recent is capped at 3, and five pages are appended one by one. Trace: after home, menu, item it is full; appending cart silently discards home; appending checkout discards menu. No code checks the length; the deque enforces the cap itself.", he: "שורות 13 עד 15: התור recent מוגבל ל-3, וחמישה דפים נוספים אחד אחד. מעקב: אחרי home, menu, item הוא מלא; הוספת cart משליכה בשקט את home; הוספת checkout משליכה את menu. שום קוד לא בודק את האורך; ה-deque אוכף את התקרה בעצמו." },
      { en: "Line 16: list(recent) converts the deque to a normal list for printing: ['item', 'cart', 'checkout'], the last three pages in visit order. This is exactly a browser's recent-pages buffer.", he: "שורה 16: הקריאה list(recent) ממירה את ה-deque לרשימה רגילה להדפסה: ['item', 'cart', 'checkout'], שלושת הדפים האחרונים בסדר הביקור. זה בדיוק חוצץ הדפים האחרונים של דפדפן." },
      { en: "Lines 18-20: A deque can be created directly from a list, here [1, 2, 3, 4]. rotate(1) moves the last element, 4, to the front, giving [4, 1, 2, 3]. A negative argument rotates the other way. This is handy when turns must cycle, like players in a game.", he: "שורות 18 עד 20: אפשר ליצור deque ישירות מרשימה, כאן [1, 2, 3, 4]. הקריאה rotate(1) מזיזה את האיבר האחרון, 4, לחזית, ונותנת [4, 1, 2, 3]. ארגומנט שלילי מסובב לכיוון השני. זה נוח כשצריך שתורות יתחלפו במעגל, כמו שחקנים במשחק." },
      { en: "Line 21: The rotated deque prints as [4, 1, 2, 3]. Notice that nothing was sorted or searched; deque operations are about the ends, and that focus is what makes them fast.", he: "שורה 21: ה-deque המסובב מודפס כ-[4, 1, 2, 3]. שימו לב ששום דבר לא מוין ולא חופש; פעולות deque הן על הקצוות, והמיקוד הזה הוא מה שהופך אותן למהירות." },
    ]
  },
  {
    id: "hash-tables",
    title: { en: "Hash tables: how dict and set really work", he: "טבלאות hash: איך dict ו-set באמת עובדים" },
    level: "advanced",
    description: {
      en: "A hash table is the structure behind Python's dict and set, and it exists to answer one question extremely fast: given a key, find its value, or tell me whether this item is present. The naive way is a list scan, checking items one by one, O(n), which is fine for ten items and painful for ten million. A hash table instead computes where the item should live. It uses a hash function, a function that turns a key, such as a string, into a number, always giving the same number for the same key. That number, reduced to fit the table size, selects a bucket, one slot or small group of slots in an internal array. To store, you compute the bucket and put the pair there; to look up, you compute the same bucket and look only there. No scanning of unrelated items, which is why average lookup is O(1), independent of how many items the table holds. Two different keys can land in the same bucket; that event is called a collision, and it is normal, not an error. Implementations resolve collisions either by chaining, keeping a small list inside each bucket, as this lesson's simulation does, or by probing, checking nearby slots until an empty one is found, which is what Python's dict does internally. As the table fills, buckets get crowded and lookups slow down, so the table periodically resizes: it allocates a bigger array and reinserts every key, recomputing each bucket for the new size, a step called rehashing. The ratio of items to buckets is called the load factor, and resizing keeps it low enough for speed. Keys must be hashable, meaning they have a stable hash value that never changes while they are in the table. Strings, numbers and tuples of hashable items qualify; lists do not, because a list can change, and a key whose hash changed would be searched for in the wrong bucket and never found. The honest caveat is worst case: if many keys collide into one bucket, lookup degrades toward O(n). Good hash functions spread keys evenly, and Python additionally randomizes string hashing on each run so an attacker cannot craft keys that all collide. Use dict when you map keys to values, such as counts or settings, and set when you only need membership and uniqueness, such as detecting duplicates. Do not use a hash table when you need items in sorted order or range questions like 'all keys between 10 and 20'; that is what sorted structures and trees are for. Java's HashMap and HashSet are the same idea with the same average behavior.",
      he: "טבלת hash היא המבנה מאחורי dict ו-set של Python, והיא קיימת כדי לענות על שאלה אחת מהר מאוד: בהינתן מפתח, מצא את הערך שלו, או אמור לי אם הפריט הזה קיים. הדרך הנאיבית היא סריקת רשימה, בדיקת פריטים אחד אחד, O(n), מה שסביר לעשרה פריטים וכואב לעשרה מיליון. טבלת hash במקום זאת מחשבת איפה הפריט צריך לחיות. היא משתמשת בפונקציית hash, פונקציה שהופכת מפתח, כמו מחרוזת, למספר, ותמיד נותנת אותו מספר לאותו מפתח. המספר הזה, מצומצם לגודל הטבלה, בוחר תא (bucket), תא אחד או קבוצה קטנה של תאים במערך פנימי. כדי לשמור, מחשבים את התא ושמים שם את הזוג; כדי לחפש, מחשבים את אותו תא ומסתכלים רק שם. אין סריקה של פריטים לא קשורים, ולכן חיפוש ממוצע הוא O(1), בלי תלות בכמה פריטים הטבלה מחזיקה. שני מפתחות שונים יכולים לנחות באותו תא; האירוע הזה נקרא התנגשות (collision), והוא רגיל, לא שגיאה. מימושים פותרים התנגשויות או בשרשור (chaining), שמירת רשימה קטנה בתוך כל תא, כמו בסימולציה של השיעור הזה, או בבדיקת תאים סמוכים (probing) עד שמוצאים תא ריק, וזה מה ש-dict של Python עושה בפנים. ככל שהטבלה מתמלאת, התאים נעשים צפופים וחיפושים מאטים, ולכן הטבלה משנה גודל מדי פעם: היא מקצה מערך גדול יותר ומכניסה מחדש כל מפתח, תוך חישוב מחדש של כל תא לגודל החדש, צעד שנקרא rehashing. היחס בין פריטים לתאים נקרא load factor, ושינוי הגודל שומר אותו נמוך מספיק למהירות. מפתחות חייבים להיות hashable, כלומר בעלי ערך hash יציב שלעולם לא משתנה בזמן שהם בטבלה. מחרוזות, מספרים ו-tuples של פריטים hashable מתאימים; רשימות לא, כי רשימה יכולה להשתנות, ומפתח שה-hash שלו השתנה יחופש בתא הלא נכון ולעולם לא יימצא. ההסתייגות הכנה היא המקרה הגרוע: אם מפתחות רבים מתנגשים בתא אחד, החיפוש מתדרדר לכיוון O(n). פונקציות hash טובות מפזרות מפתחות באופן שווה, ו-Python בנוסף מאקראי את hash המחרוזות בכל הרצה כדי שתוקף לא יוכל ליצור מפתחות שכולם מתנגשים. השתמשו ב-dict כשממפים מפתחות לערכים, כמו ספירות או הגדרות, וב-set כשצריך רק שייכות וייחודיות, כמו זיהוי כפילויות. אל תשתמשו בטבלת hash כשצריך פריטים בסדר ממוין או שאלות טווח כמו 'כל המפתחות בין 10 ל-20'; בשביל זה יש מבנים ממוינים ועצים. ה-HashMap וה-HashSet של Java הם אותו רעיון עם אותה התנהגות ממוצעת."
    },
    language: "Python",
    code: `# Building a tiny hash table with chaining, to see the mechanism.
# Python's dict is far more optimized, but the idea is identical.

class HashTable:
    def __init__(self, capacity=8):
        self.capacity = capacity
        self.buckets = [[] for _ in range(capacity)]  # list of chains
        self.size = 0

    def _index(self, key):
        # Simple deterministic hash: sum of character codes.
        # Real hash functions spread keys much more evenly.
        return sum(ord(ch) for ch in key) % self.capacity

    def put(self, key, value):
        bucket = self.buckets[self._index(key)]
        for pair in bucket:
            if pair[0] == key:          # key exists: update in place
                pair[1] = value
                return
        bucket.append([key, value])     # collision? just join the chain
        self.size += 1
        if self.size / self.capacity > 0.75:   # load factor too high
            self._resize()

    def get(self, key, default=None):
        for k, v in self.buckets[self._index(key)]:
            if k == key:
                return v
        return default

    def _resize(self):
        old = [pair for bucket in self.buckets for pair in bucket]
        self.capacity *= 2
        self.buckets = [[] for _ in range(self.capacity)]
        self.size = 0
        for k, v in old:                # rehash: indexes change with size
            self.put(k, v)
        print(f"  (resized to capacity {self.capacity})")

table = HashTable()
for name, score in [("ana", 90), ("ben", 75), ("cy", 88),
                    ("dan", 92), ("eli", 70), ("fay", 99), ("gil", 81)]:
    table.put(name, score)
print("get('dan') =", table.get("dan"))
print("get('zoe') =", table.get("zoe", "missing"))
table.put("ana", 95)                    # update, not duplicate
print("get('ana') after update =", table.get("ana"), "| size =", table.size)

# In real code you just use dict and set, same O(1) average lookups:
counts = {}
for word in "the cat sat on the mat the cat".split():
    counts[word] = counts.get(word, 0) + 1
print("word counts:", counts)

seen = set()
duplicates = []
for n in [3, 1, 4, 1, 5, 9, 3]:
    if n in seen:                       # O(1) membership test
        duplicates.append(n)
    seen.add(n)
print("duplicates:", duplicates, "| unique sorted:", sorted(seen))

# Java comparison:
#   Map<String, Integer> map = new HashMap<>();
#   map.put("ana", 95);  map.get("ana");     // average O(1), like dict
#   Set<Integer> set = new HashSet<>();      // like Python set`,
    output: `  (resized to capacity 16)
get('dan') = 92
get('zoe') = missing
get('ana') after update = 95 | size = 7
word counts: {'the': 3, 'cat': 2, 'sat': 1, 'on': 1, 'mat': 1}
duplicates: [1, 3] | unique sorted: [1, 3, 4, 5, 9]`,
    exercise: { en: "Add a delete(key) method to HashTable that removes the pair from its chain and updates size. Then print the bucket index of several keys before and after a resize, and explain why every key must be rehashed when capacity changes.", he: "הוסיפו מתודה delete(key) ל-HashTable שמסירה את הזוג מהשרשרת שלו ומעדכנת את size. אחר כך הדפיסו את אינדקס התא של כמה מפתחות לפני שינוי גודל ואחריו, והסבירו למה כל מפתח חייב לעבור hash מחדש כשהקיבולת משתנה." },
    steps: [
      { en: "Lines 1-2: The lesson builds a tiny hash table by hand, with chaining, so the mechanism is visible. Python's real dict is far more optimized, but the core idea, compute a bucket from the key, is identical.", he: "שורות 1 עד 2: השיעור בונה טבלת hash זעירה ביד, עם שרשור, כדי שהמנגנון יהיה נראה. ה-dict האמיתי של Python ממוטב בהרבה, אבל הרעיון המרכזי, חישוב תא מהמפתח, זהה." },
      { en: "Lines 4-8: A new table starts with capacity 8 buckets. buckets is a list of 8 empty lists, one chain per bucket, built with a comprehension so each bucket gets its own list, not eight references to the same list. size counts stored pairs and starts at 0.", he: "שורות 4 עד 8: טבלה חדשה מתחילה עם קיבולת של 8 תאים. המשתנה buckets הוא רשימה של 8 רשימות ריקות, שרשרת אחת לכל תא, בנויה ב-comprehension כדי שכל תא יקבל רשימה משלו, לא שמונה הפניות לאותה רשימה. המונה size סופר זוגות שמורים ומתחיל ב-0." },
      { en: "Lines 10-13: _index is the hash function of this simulation: it sums the numeric codes of the key's characters and takes the remainder modulo capacity, producing a bucket number between 0 and capacity-1. Numeric trace: 'ana' is 97+110+97 = 304, and 304 mod 8 = 0, so 'ana' always lives in bucket 0 while capacity is 8. Same key, same bucket, every time; that determinism is what makes lookup possible.", he: "שורות 10 עד 13: המתודה _index היא פונקציית ה-hash של הסימולציה הזו: היא מסכמת את הקודים המספריים של תווי המפתח ולוקחת את השארית מודולו capacity, ומפיקה מספר תא בין 0 ל-capacity-1. מעקב מספרי: 'ana' הוא 97+110+97 = 304, ו-304 מודולו 8 שווה 0, ולכן 'ana' תמיד חי בתא 0 כל עוד הקיבולת היא 8. אותו מפתח, אותו תא, בכל פעם; הקביעות הזו היא מה שמאפשר חיפוש." },
      { en: "Lines 15-16: put computes the key's bucket and grabs that bucket's chain. All further work happens inside this one small list; the other buckets are never touched.", he: "שורות 15 עד 16: המתודה put מחשבת את התא של המפתח ולוקחת את השרשרת של התא הזה. כל העבודה הבאה קורית בתוך הרשימה הקטנה האחת הזו; שאר התאים אף פעם לא נגעו בהם." },
      { en: "Lines 17-20: Before adding, put scans the chain for the same key. If found, it updates the stored value in place and returns, so a key never appears twice. This is why table.put('ana', 95) later changes the score instead of adding a second 'ana'.", he: "שורות 17 עד 20: לפני הוספה, put סורק את השרשרת בחיפוש אותו מפתח. אם נמצא, הוא מעדכן את הערך השמור במקום וחוזר, ולכן מפתח אף פעם לא מופיע פעמיים. לכן table.put('ana', 95) בהמשך משנה את הציון במקום להוסיף 'ana' שנייה." },
      { en: "Lines 21-22: If the key is new, the pair [key, value] is appended to the chain. If another key already sits in this bucket, that is a collision, and chaining simply lets both pairs share the bucket. size grows by one.", he: "שורות 21 עד 22: אם המפתח חדש, הזוג [key, value] נוסף לשרשרת. אם מפתח אחר כבר יושב בתא הזה, זו התנגשות, והשרשור פשוט נותן לשני הזוגות לחלוק את התא. המונה size גדל באחד." },
      { en: "Lines 23-24: After inserting, the load factor size/capacity is checked. Above 0.75, meaning more than 6 pairs in 8 buckets, chains get long and lookups slow, so _resize is called to spread the pairs over more buckets.", he: "שורות 23 עד 24: אחרי ההכנסה נבדק ה-load factor, כלומר size/capacity. מעל 0.75, כלומר יותר מ-6 זוגות ב-8 תאים, השרשראות מתארכות וחיפושים מאטים, ולכן נקרא _resize כדי לפזר את הזוגות על יותר תאים." },
      { en: "Lines 26-30: get computes the bucket from the key and scans only that chain, comparing keys. If a pair matches, its value returns; if the chain ends, the default returns, which is None unless the caller passed something else, like 'missing'.", he: "שורות 26 עד 30: המתודה get מחשבת את התא מהמפתח וסורקת רק את השרשרת הזו, בהשוואת מפתחות. אם זוג תואם, הערך שלו מוחזר; אם השרשרת מסתיימת, מוחזר ערך ברירת המחדל, שהוא None אלא אם הקורא העביר משהו אחר, כמו 'missing'." },
      { en: "Lines 32-34: _resize first collects every pair from every bucket into one flat list, old. Then capacity doubles and a fresh array of empty buckets is created. Nothing is lost because old holds all pairs during the move.", he: "שורות 32 עד 34: המתודה _resize אוספת קודם כל זוג מכל תא לרשימה שטוחה אחת, old. אחר כך הקיבולת מוכפלת ונוצר מערך חדש של תאים ריקים. שום דבר לא אובד כי old מחזיק את כל הזוגות בזמן המעבר." },
      { en: "Lines 35-39: size resets to 0 and every pair is put back through the normal put, which recomputes its bucket with the new capacity. This rehashing is necessary because bucket numbers depend on capacity: 'ana' was bucket 304 mod 8 = 0, and becomes 304 mod 16 = 0 here by luck, but other keys move. The resize message prints so you see it happen exactly once in the output.", he: "שורות 35 עד 39: המונה size מתאפס וכל זוג מוכנס בחזרה דרך put הרגיל, שמחשב מחדש את התא שלו עם הקיבולת החדשה. ה-rehashing הזה נחוץ כי מספרי התאים תלויים בקיבולת: 'ana' היה תא 304 מודולו 8 שווה 0, ונעשה 304 מודולו 16 שווה 0 כאן במזל, אבל מפתחות אחרים זזים. הודעת שינוי הגודל מודפסת כדי שתראו אותה קורית בדיוק פעם אחת בפלט." },
      { en: "Lines 41-44: Seven name-score pairs are inserted. The seventh insert pushes size to 7, load factor 7/8 = 0.875, above 0.75, so the table resizes to capacity 16 during this loop, which is the '(resized to capacity 16)' line in the output.", he: "שורות 41 עד 44: שבעה זוגות שם-ציון מוכנסים. ההכנסה השביעית דוחפת את size ל-7, load factor של 7/8 = 0.875, מעל 0.75, ולכן הטבלה משנה גודל לקיבולת 16 במהלך הלולאה הזו, וזו שורת '(resized to capacity 16)' בפלט." },
      { en: "Lines 45-46: get('dan') returns 92 by jumping to dan's bucket. get('zoe', 'missing') finds an empty or non-matching chain and returns the supplied default 'missing' instead of raising an error.", he: "שורות 45 עד 46: הקריאה get('dan') מחזירה 92 על ידי קפיצה לתא של dan. הקריאה get('zoe', 'missing') מוצאת שרשרת ריקה או לא תואמת ומחזירה את ברירת המחדל שסופקה, 'missing', במקום לזרוק שגיאה." },
      { en: "Lines 47-48: put('ana', 95) finds the existing 'ana' pair in its chain and updates it, so get('ana') is now 95 and size stays 7, not 8. Update and insert are the same operation from the caller's side, exactly like dict assignment.", he: "שורות 47 עד 48: הקריאה put('ana', 95) מוצאת את זוג 'ana' הקיים בשרשרת שלו ומעדכנת אותו, ולכן get('ana') הוא עכשיו 95 ו-size נשאר 7, לא 8. עדכון והכנסה הם אותה פעולה מצד הקורא, בדיוק כמו השמה ב-dict." },
      { en: "Lines 50-54: Now the real dict. counts starts empty, and for each word in the sentence, counts.get(word, 0) + 1 reads the current count or 0 if absent, adds one, and stores it back. Trace: 'the' appears 3 times, so counts['the'] climbs 1, 2, 3. This one line is the standard counting pattern you will use constantly.", he: "שורות 50 עד 54: עכשיו ה-dict האמיתי. המילון counts מתחיל ריק, ולכל מילה במשפט, הביטוי counts.get(word, 0) + 1 קורא את הספירה הנוכחית או 0 אם חסרה, מוסיף אחד, ושומר בחזרה. מעקב: 'the' מופיעה 3 פעמים, ולכן counts['the'] מטפס 1, 2, 3. השורה האחת הזו היא דפוס הספירה הסטנדרטי שתשתמשו בו כל הזמן." },
      { en: "Lines 56-62: A set named seen tracks numbers already encountered. For each n, 'n in seen' is a hash lookup, O(1) on average, so duplicates [1, 3] are detected in one pass. The same test against a list would scan linearly each time and make the loop O(n^2). sorted(seen) then shows the unique values in order, because a set itself keeps no sorted order.", he: "שורות 56 עד 62: קבוצה בשם seen עוקבת אחרי מספרים שכבר נראו. לכל n, הביטוי 'n in seen' הוא חיפוש hash, O(1) בממוצע, ולכן הכפילויות [1, 3] מתגלות במעבר אחד. אותה בדיקה מול רשימה הייתה סורקת לינארית בכל פעם והופכת את הלולאה ל-O(n^2). אחר כך sorted(seen) מראה את הערכים הייחודיים בסדר, כי set עצמו לא שומר סדר ממוין." },
      { en: "Lines 64-67: The Java comments name the equivalents: HashMap for dict, HashSet for set, both with average O(1) put, get and contains. If you move between Python and Java, the mental model transfers unchanged.", he: "שורות 64 עד 67: ההערות על Java מציינות את המקבילות: HashMap ל-dict, HashSet ל-set, שניהם עם put, get ו-contains בממוצע O(1). אם אתם עוברים בין Python ל-Java, המודל המחשבתי עובר בלי שינוי." },
    ]
  },
  {
    id: "recursion-memoization",
    title: { en: "Recursion and the call stack", he: "רקורסיה ומחסנית הקריאות" },
    level: "advanced",
    description: {
      en: "Recursion is a way of solving a problem by reducing it to a smaller version of the same problem, until the version is so small that the answer is known directly. A recursive function is simply a function that calls itself, each time with a smaller input. Two parts are mandatory. The base case is the smallest input, answered directly without another call; it is the floor that stops the descent. The recursive step does a little work and calls the function on a smaller input, trusting that call to solve the rest. The classic example is factorial: 4! means 4 x 3 x 2 x 1, and it is defined recursively as 4! = 4 x 3!, with 1! = 1 as the base case. Why use recursion at all, when loops exist? Because some problems are naturally nested or branching: folders inside folders, a tree of nodes, exploring paths that split. For those, the recursive description is often shorter and clearer than manually managing your own stack of pending work. For simple linear repetition, a loop is usually clearer and cheaper, and recursion is not automatically better. To understand what happens when the function runs, you need the call stack. Every time a function is called, Python creates a frame, a small record holding that call's local variables and the place to return to, and pushes it onto a stack, the same last-in-first-out structure from the stack lesson. When a call returns, its frame is popped and execution continues in the caller, which was waiting. So during factorial(4), four frames are alive at once, each waiting for the one below it, and results combine on the way back up: 1, then 2, then 6, then 24. That waiting costs memory: recursion depth d uses O(d) stack space. Python protects itself with a recursion limit, roughly 1000 frames by default, and raises RecursionError beyond it instead of crashing. The two classic bugs follow directly. Forget the base case, or fail to shrink the input, and calls pile up until the limit stops you. And design a recursion where the same smaller problem is solved again and again through different paths, and the number of calls can explode; that specific disease, and its cure called memoization, is the next lesson. Before writing recursion, check three things: a reachable base case exists, every call moves closer to it, and the depth will stay modest for your real inputs. If depth could reach tens of thousands, rewrite with an explicit loop or your own stack.",
      he: "רקורסיה היא דרך לפתור בעיה על ידי צמצומה לגרסה קטנה יותר של אותה בעיה, עד שהגרסה כל כך קטנה שהתשובה ידועה ישירות. פונקציה רקורסיבית היא פשוט פונקציה שקוראת לעצמה, בכל פעם עם קלט קטן יותר. שני חלקים הם חובה. מקרה הבסיס הוא הקלט הקטן ביותר, שנענה ישירות בלי קריאה נוספת; הוא הרצפה שעוצרת את הירידה. הצעד הרקורסיבי עושה מעט עבודה וקורא לפונקציה על קלט קטן יותר, מתוך אמון שהקריאה הזו תפתור את השאר. הדוגמה הקלאסית היא עצרת (factorial): הביטוי 4! פירושו 4 כפול 3 כפול 2 כפול 1, והוא מוגדר רקורסיבית כ-4! שווה 4 כפול 3!, עם 1! שווה 1 כמקרה הבסיס. למה להשתמש ברקורסיה בכלל, כשיש לולאות? כי בעיות מסוימות הן מטבען מקוננות או מתפצלות: תיקיות בתוך תיקיות, עץ של צמתים, חקר נתיבים שמתפצלים. עבורן התיאור הרקורסיבי לעיתים קרובות קצר וברור יותר מניהול ידני של מחסנית עבודה ממתינה משלכם. לחזרה לינארית פשוטה, לולאה בדרך כלל ברורה וזולה יותר, ורקורסיה אינה אוטומטית טובה יותר. כדי להבין מה קורה כשהפונקציה רצה, צריך את מחסנית הקריאות (call stack). בכל פעם שפונקציה נקראת, Python יוצר frame, רשומה קטנה שמחזיקה את המשתנים המקומיים של הקריאה הזו ואת המקום לחזור אליו, ודוחף אותה למחסנית, אותו מבנה אחרון-נכנס-ראשון-יוצא משיעור המחסנית. כשקריאה חוזרת, ה-frame שלה מוסר והביצוע ממשיך בקורא, שחיכה. לכן במהלך factorial(4), ארבעה frames חיים בבת אחת, כל אחד מחכה לזה שמתחתיו, והתוצאות מתחברות בדרך חזרה למעלה: 1, אחר כך 2, אחר כך 6, אחר כך 24. ההמתנה הזו עולה זיכרון: עומק רקורסיה d משתמש ב-O(d) מקום במחסנית. Python מגן על עצמו בגבול רקורסיה, בערך 1000 frames כברירת מחדל, וזורק RecursionError מעבר לו במקום לקרוס. שני הבאגים הקלאסיים נובעים ישירות. שוכחים את מקרה הבסיס, או לא מקטינים את הקלט, והקריאות נערמות עד שהגבול עוצר אתכם. ומתכננים רקורסיה שבה אותה בעיה קטנה נפתרת שוב ושוב דרך נתיבים שונים, ומספר הקריאות יכול להתפוצץ; המחלה המסוימת הזו, והתרופה שלה שנקראת memoization, היא השיעור הבא. לפני כתיבת רקורסיה בדקו שלושה דברים: קיים מקרה בסיס שניתן להגיע אליו, כל קריאה מתקרבת אליו, והעומק יישאר צנוע עבור הקלטים האמיתיים שלכם. אם העומק עלול להגיע לעשרות אלפים, כתבו מחדש עם לולאה מפורשת או מחסנית משלכם."
    },
    language: "Python",
    code: `# Recursion: a function that calls itself on a smaller problem.
# Each call waits on the call stack until the smaller call returns.

def factorial(n, depth=0):
    indent = "  " * depth
    print(f"{indent}factorial({n})")
    if n <= 1:                      # base case: stop recursing
        print(f"{indent}-> 1 (base case)")
        return 1
    result = n * factorial(n - 1, depth + 1)   # smaller problem
    print(f"{indent}-> {n} * factorial({n - 1}) = {result}")
    return result

print("factorial(4) =", factorial(4))

# Remember: each call adds a stack frame. Python's default limit is
# about 1000 frames; deeper than that, use a loop instead.`,
    output: `factorial(4)
  factorial(3)
    factorial(2)
      factorial(1)
      -> 1 (base case)
    -> 2 * factorial(1) = 2
  -> 3 * factorial(2) = 6
-> 4 * factorial(3) = 24
factorial(4) = 24`,
    exercise: {
      en: "Write a recursive function power(base, exp) for non-negative integer exponents, where power(x, 0) is 1 and power(x, n) is x * power(x, n - 1). Trace power(2, 5) on paper frame by frame, then check your trace by adding prints like factorial does.",
      he: "כתבו פונקציה רקורסיבית power(base, exp) למעריכים שלמים אי-שליליים, כאשר power(x, 0) הוא 1 ו-power(x, n) הוא x * power(x, n - 1). עקבו אחרי power(2, 5) על נייר frame אחרי frame, ואז בדקו את המעקב על ידי הוספת הדפסות כמו ב-factorial."
    },
    steps: [
      { en: "Lines 1-2: The comments define recursion and warn about the waiting: a call does not finish until the smaller call it made returns. That waiting, stored on the call stack, is the mechanism this lesson makes visible.", he: "שורות 1 עד 2: ההערות מגדירות רקורסיה ומזהירות לגבי ההמתנה: קריאה לא מסתיימת עד שהקריאה הקטנה יותר שהיא עשתה חוזרת. ההמתנה הזו, ששמורה במחסנית הקריאות, היא המנגנון שהשיעור הזה הופך לנראה." },
      { en: "Line 4: factorial takes n, the number whose factorial we want, and depth, which exists only for printing indentation. Real code would not need depth; here it lets you see how deep the call stack is.", he: "שורה 4: הפונקציה factorial לוקחת את n, המספר שהעצרת שלו נדרשת, ואת depth, שקיים רק להדפסת הזחה. קוד אמיתי לא היה צריך את depth; כאן הוא מאפשר לראות כמה עמוקה מחסנית הקריאות." },
      { en: "Lines 5-6: indent is two spaces repeated depth times, and the entry print shows which call just started. Deeper calls print further right, so the output draws the dive down the stack.", he: "שורות 5 עד 6: המשתנה indent הוא שני רווחים חוזרים depth פעמים, וההדפסה בכניסה מראה איזו קריאה בדיוק התחילה. קריאות עמוקות יותר מודפסות ימינה יותר, ולכן הפלט מצייר את הצלילה במורד המחסנית." },
      { en: "Lines 7-9: The base case: if n is 1 or less, return 1 immediately, with no further call. This is the floor. Without it, factorial would call itself with 0, -1, -2 forever, until Python's recursion limit raised RecursionError.", he: "שורות 7 עד 9: מקרה הבסיס: אם n הוא 1 או פחות, מחזירים 1 מיד, בלי קריאה נוספת. זו הרצפה. בלעדיה, factorial היה קורא לעצמו עם 0, -1, -2 לנצח, עד שגבול הרקורסיה של Python היה זורק RecursionError." },
      { en: "Line 10: The recursive step. factorial(n - 1, depth + 1) is called first and this call waits, its frame sitting on the stack holding its own n. Only when the smaller call returns a number does the multiplication n * that number happen, and the product is stored in result.", he: "שורה 10: הצעד הרקורסיבי. הקריאה factorial(n - 1, depth + 1) נקראת קודם והקריאה הנוכחית מחכה, ה-frame שלה יושב במחסנית ומחזיק את ה-n שלו. רק כשהקריאה הקטנה מחזירה מספר מתבצע הכפל n כפול המספר הזה, והמכפלה נשמרת ב-result." },
      { en: "Lines 11-12: The exit print shows the combination happening on the way back up, then result returns to the caller, this frame is popped, and the caller resumes exactly where it waited, in its own line 10.", he: "שורות 11 עד 12: הדפסת היציאה מראה את החיבור קורה בדרך חזרה למעלה, אחר כך result חוזר לקורא, ה-frame הזה מוסר מהמחסנית, והקורא ממשיך בדיוק איפה שחיכה, בשורה 10 שלו." },
      { en: "Line 14: factorial(4) starts the whole dive. Numeric trace from the output: calls go 4, 3, 2, 1; the base case returns 1; then 2 * 1 = 2, 3 * 2 = 6, 4 * 6 = 24. Four frames were alive at the deepest point, so stack memory here is O(4), in general O(n).", he: "שורה 14: הקריאה factorial(4) מתחילה את כל הצלילה. מעקב מספרי מהפלט: הקריאות הולכות 4, 3, 2, 1; מקרה הבסיס מחזיר 1; אחר כך 2 כפול 1 שווה 2, 3 כפול 2 שווה 6, 4 כפול 6 שווה 24. ארבעה frames היו חיים בנקודה העמוקה ביותר, ולכן זיכרון המחסנית כאן הוא O(4), ובכלל O(n)." },
      { en: "Lines 16-17: The closing warning: every level of recursion costs a stack frame, and Python stops around 1000 frames by default. A recursion that must go 100,000 deep, like walking a huge linked list recursively, needs a loop instead, no matter how elegant the recursive version looks.", he: "שורות 16 עד 17: האזהרה הסוגרת: כל רמת רקורסיה עולה frame במחסנית, ו-Python עוצר בסביבות 1000 frames כברירת מחדל. רקורסיה שחייבת לרדת 100,000 רמות, כמו הליכה רקורסיבית על רשימה מקושרת ענקית, צריכה לולאה במקום, לא משנה כמה אלגנטית הגרסה הרקורסיבית נראית." },
    ]
  },
  {
    id: "memoization",
    title: { en: "Memoization: never solve the same subproblem twice", he: "Memoization: לעולם לא לפתור אותה תת-בעיה פעמיים" },
    level: "advanced",
    description: {
      en: "Memoization is a technique for speeding up a recursive function by remembering answers it has already computed. The word comes from 'memo', a note to yourself: the first time a result is computed, write it down; every later time the same question is asked, read the note instead of recomputing. It exists because of a specific disease of naive recursion called overlapping subproblems, meaning the same smaller problem is reached again and again through different paths. The textbook patient is Fibonacci numbers, defined by fib(n) = fib(n-1) + fib(n-2) with fib(0) = 0 and fib(1) = 1. Written naively, fib(20) calls fib(18) twice, fib(17) three times, and smaller values astronomically often, over 20,000 calls in total, and the count roughly doubles with each increase of n. That growth, where cost multiplies by a constant factor per step, is called exponential, and it turns a trivial problem into a hang. Notice the waste: there are only 21 distinct questions, fib(0) through fib(20), but the naive code answers them 21,891 times. Memoization removes exactly that waste. Step by step: keep a cache, which is a dict mapping an input to its computed answer. On entry, check the cache; if the input is there, return the stored answer immediately, a cache hit. Otherwise compute the answer, store it in the cache before returning, and later calls reuse it. Now each distinct subproblem is solved once, so fib(20) needs about 2n calls instead of tens of thousands, and fib(90), hopeless naively, returns instantly. The price is memory: the cache holds one entry per distinct input, O(n) here. That trade, a little memory for a huge amount of time, is the essence of the technique, and it is the top-down face of dynamic programming, which you will meet again later in this track. Python's standard library provides it ready-made: the lru_cache decorator from functools wraps a function with a cache automatically, where a decorator is a function that takes your function and returns an enhanced version, applied by writing @lru_cache above the definition. Use memoization when a function is pure, meaning the same input always gives the same output with no side effects like printing or changing global state, and when subproblems genuinely repeat. Do not use it when inputs never repeat, because the cache then only eats memory, or when arguments are unhashable, like lists, because the cache is a dict and needs hashable keys. Also remember the cache can grow without bound in a long-running program; lru_cache can cap its size and discard the least recently used entries.",
      he: "Memoization היא טכניקה להאצת פונקציה רקורסיבית על ידי זכירת תשובות שהיא כבר חישבה. המילה באה מ-'memo', פתק לעצמכם: בפעם הראשונה שתוצאה מחושבת, רושמים אותה; בכל פעם מאוחרת יותר שאותה שאלה נשאלת, קוראים את הפתק במקום לחשב מחדש. היא קיימת בגלל מחלה מסוימת של רקורסיה נאיבית שנקראת תת-בעיות חופפות, כלומר אותה בעיה קטנה נגישה שוב ושוב דרך נתיבים שונים. החולה מספרי הלימוד הוא מספרי Fibonacci, שמוגדרים על ידי fib(n) = fib(n-1) + fib(n-2) עם fib(0) = 0 ו-fib(1) = 1. בכתיבה נאיבית, fib(20) קורא ל-fib(18) פעמיים, ל-fib(17) שלוש פעמים, ולערכים קטנים יותר מספר אסטרונומי של פעמים, מעל 20,000 קריאות בסך הכול, והספירה בערך מוכפלת בכל הגדלה של n. הגידול הזה, שבו העלות מוכפלת בגורם קבוע בכל צעד, נקרא אקספוננציאלי, והוא הופך בעיה טריוויאלית לתקיעה. שימו לב לבזבוז: יש רק 21 שאלות נפרדות, fib(0) עד fib(20), אבל הקוד הנאיבי עונה עליהן 21,891 פעמים. Memoization מסיר בדיוק את הבזבוז הזה. צעד אחרי צעד: שומרים מטמון (cache), שהוא dict שממפה קלט לתשובה המחושבת שלו. בכניסה בודקים את המטמון; אם הקלט שם, מחזירים את התשובה השמורה מיד, וזו פגיעת מטמון (cache hit). אחרת מחשבים את התשובה, שומרים אותה במטמון לפני ההחזרה, וקריאות מאוחרות משתמשות בה שוב. עכשיו כל תת-בעיה נפרדת נפתרת פעם אחת, ולכן fib(20) צריך בערך 2n קריאות במקום עשרות אלפים, ו-fib(90), חסר תקווה בצורה נאיבית, חוזר מיד. המחיר הוא זיכרון: המטמון מחזיק רשומה אחת לכל קלט נפרד, O(n) כאן. ההחלפה הזו, מעט זיכרון תמורת המון זמן, היא מהות הטכניקה, והיא הפנים מלמעלה-למטה של תכנון דינמי, שתפגשו שוב בהמשך המסלול. הספרייה הסטנדרטית של Python מספקת אותה מוכנה: ה-decorator בשם lru_cache מהמודול functools עוטף פונקציה במטמון אוטומטית, כאשר decorator הוא פונקציה שלוקחת את הפונקציה שלכם ומחזירה גרסה משופרת, ומיישמים אותו על ידי כתיבת @lru_cache מעל ההגדרה. השתמשו ב-memoization כשהפונקציה טהורה, כלומר אותו קלט תמיד נותן אותו פלט בלי תופעות לוואי כמו הדפסה או שינוי מצב גלובלי, וכשתת-בעיות באמת חוזרות. אל תשתמשו בו כשהקלטים לעולם לא חוזרים, כי המטמון אז רק אוכל זיכרון, או כשהארגומנטים אינם hashable, כמו רשימות, כי המטמון הוא dict וצריך מפתחות hashable. זכרו גם שהמטמון יכול לגדול בלי גבול בתוכנית שרצה זמן רב; lru_cache יכול להגביל את גודלו ולהשליך את הרשומות שהכי פחות נעשה בהן שימוש לאחרונה."
    },
    language: "Python",
    code: `# Memoization: remember each answer after computing it once.
from functools import lru_cache

# Naive Fibonacci: correct, but recomputes the same values endlessly.
calls = 0
def fib_naive(n):
    global calls
    calls += 1
    if n < 2:
        return n
    return fib_naive(n - 1) + fib_naive(n - 2)

print("fib_naive(20) =", fib_naive(20), "| calls:", calls)

# The same recursion with a cache dict in front of it.
calls = 0
memo = {}
def fib_memo(n):
    global calls
    calls += 1
    if n in memo:                   # already solved: O(1) cache hit
        return memo[n]
    if n < 2:
        return n
    memo[n] = fib_memo(n - 1) + fib_memo(n - 2)
    return memo[n]

print("fib_memo(20)  =", fib_memo(20), "| calls:", calls)

# The same caching in one line with the standard library:
@lru_cache(maxsize=None)
def fib_fast(n):
    return n if n < 2 else fib_fast(n - 1) + fib_fast(n - 2)

print("fib_fast(90)  =", fib_fast(90))
print("cache info:", fib_fast.cache_info())`,
    output: `fib_naive(20) = 6765 | calls: 21891
fib_memo(20)  = 6765 | calls: 39
fib_fast(90)  = 2880067194370816120
cache info: CacheInfo(hits=88, misses=91, maxsize=None, currsize=91)`,
    exercise: {
      en: "Write a memoized recursive function count_ways(n) for climbing n stairs taking 1 or 2 steps at a time, count its calls for n = 30, and compare with a naive version's call count for n = 25. Explain where the overlap is.",
      he: "כתבו פונקציה רקורסיבית עם memoization בשם count_ways(n) לטיפוס n מדרגות בצעדים של 1 או 2, ספרו את הקריאות שלה עבור n = 30, והשוו לספירת הקריאות של גרסה נאיבית עבור n = 25. הסבירו איפה החפיפה."
    },
    steps: [
      { en: "Line 1: The comment is the whole technique in one sentence: compute once, remember, reuse. Everything below is first the disease, then two cures.", he: "שורה 1: ההערה היא כל הטכניקה במשפט אחד: לחשב פעם אחת, לזכור, להשתמש שוב. כל מה שלמטה הוא קודם המחלה, אחר כך שתי תרופות." },
      { en: "Line 2: lru_cache is imported from functools now, although it is only used near the end, so you know the ready-made version exists before building one by hand.", he: "שורה 2: הפונקציה lru_cache מיובאת מ-functools עכשיו, למרות שהיא בשימוש רק לקראת הסוף, כדי שתדעו שהגרסה המוכנה קיימת לפני שבונים אחת ביד." },
      { en: "Lines 4-5: The naive version is introduced honestly: it is correct, and that is what makes it dangerous, because small tests pass. calls is a global counter that will expose how much work it really does.", he: "שורות 4 עד 5: הגרסה הנאיבית מוצגת בכנות: היא נכונה, וזה מה שהופך אותה למסוכנת, כי בדיקות קטנות עוברות. המונה calls הוא מונה גלובלי שיחשוף כמה עבודה היא באמת עושה." },
      { en: "Lines 6-11: fib_naive follows the definition exactly: base case n < 2 returns n, otherwise it adds the two smaller calls. The flaw is invisible in the code shape: fib_naive(18) is computed once inside fib_naive(20) directly and again inside fib_naive(19), and this duplication multiplies at every level.", he: "שורות 6 עד 11: הפונקציה fib_naive עוקבת אחרי ההגדרה בדיוק: מקרה הבסיס n < 2 מחזיר n, אחרת היא מחברת את שתי הקריאות הקטנות. הפגם בלתי נראה בצורת הקוד: fib_naive(18) מחושב פעם אחת בתוך fib_naive(20) ישירות ושוב בתוך fib_naive(19), והכפילות הזו מוכפלת בכל רמה." },
      { en: "Line 13: The verdict prints: fib_naive(20) = 6765 with 21,891 calls. Only 21 distinct values exist, so over 99.9 percent of the calls recompute an answer that was already known somewhere. That ratio is the overlapping-subproblems disease measured.", he: "שורה 13: פסק הדין מודפס: fib_naive(20) = 6765 עם 21,891 קריאות. קיימים רק 21 ערכים נפרדים, ולכן מעל 99.9 אחוז מהקריאות מחשבות מחדש תשובה שכבר הייתה ידועה איפשהו. היחס הזה הוא מחלת התת-בעיות החופפות כשהיא נמדדת." },
      { en: "Lines 15-17: The cure begins: calls resets to 0 for a fair comparison, and memo is an empty dict that will map each n to its computed Fibonacci value. This dict is the cache, the notebook of answers.", he: "שורות 15 עד 17: התרופה מתחילה: המונה calls מתאפס להשוואה הוגנת, ו-memo הוא dict ריק שימפה כל n לערך ה-Fibonacci המחושב שלו. המילון הזה הוא המטמון, מחברת התשובות." },
      { en: "Lines 18-22: fib_memo counts the call, then checks the cache before anything else. If n is already in memo, the stored answer returns immediately with no further recursion. That early return is where all the saved work happens.", he: "שורות 18 עד 22: הפונקציה fib_memo סופרת את הקריאה, ואז בודקת את המטמון לפני הכול. אם n כבר ב-memo, התשובה השמורה חוזרת מיד בלי רקורסיה נוספת. החזרה המוקדמת הזו היא המקום שבו כל העבודה החסוכה קורית." },
      { en: "Lines 23-24: The base case is unchanged: fib(0) = 0 and fib(1) = 1. Note these two are returned without being stored; they are so cheap that caching them is unnecessary, though storing them would also be correct.", he: "שורות 23 עד 24: מקרה הבסיס לא השתנה: fib(0) = 0 ו-fib(1) = 1. שימו לב ששני אלה מוחזרים בלי להישמר; הם כל כך זולים ששמירתם במטמון מיותרת, אם כי שמירתם גם הייתה נכונה." },
      { en: "Lines 25-26: The recursive result is stored into memo[n] before being returned. This one assignment is the memoization: from now on, any call with this n, from any path, is a cache hit. Forgetting this store, and only checking the cache, is the classic half-implementation that changes nothing.", he: "שורות 25 עד 26: התוצאה הרקורסיבית נשמרת לתוך memo[n] לפני ההחזרה. ההשמה האחת הזו היא ה-memoization: מעכשיו, כל קריאה עם ה-n הזה, מכל נתיב, היא פגיעת מטמון. שכחת השמירה הזו, ורק בדיקת המטמון, היא המימוש החצי קלאסי שלא משנה כלום." },
      { en: "Line 28: Same answer, 6765, but 39 calls instead of 21,891. Roughly: 19 values actually computed (2 through 20), each triggering calls that mostly hit the cache. The growth is now linear, about 2n calls, instead of exponential.", he: "שורה 28: אותה תשובה, 6765, אבל 39 קריאות במקום 21,891. בערך: 19 ערכים באמת מחושבים (2 עד 20), כל אחד מפעיל קריאות שבעיקר פוגעות במטמון. הגידול עכשיו לינארי, בערך 2n קריאות, במקום אקספוננציאלי." },
      { en: "Lines 30-33: lru_cache does the same wrapping automatically. The decorator line @lru_cache(maxsize=None) means 'cache without a size limit', and the function body goes back to the clean naive definition, because the caching now lives outside it. The recursive calls inside call the wrapped version, so they benefit too.", he: "שורות 30 עד 33: הפונקציה lru_cache עושה את אותה עטיפה אוטומטית. שורת ה-decorator, @lru_cache(maxsize=None), פירושה 'מטמון בלי גבול גודל', וגוף הפונקציה חוזר להגדרה הנאיבית הנקייה, כי השמירה במטמון חיה עכשיו מחוץ לה. הקריאות הרקורסיביות בפנים קוראות לגרסה העטופה, ולכן גם הן מרוויחות." },
      { en: "Line 35: fib_fast(90) returns 2880067194370816120 instantly. Naively this would need more calls than there are atoms to count with; with the cache it computes 91 values once each. This line is the payoff of the whole lesson.", he: "שורה 35: הקריאה fib_fast(90) מחזירה 2880067194370816120 מיד. בצורה נאיבית זה היה צריך יותר קריאות ממה שיש אטומים לספור איתם; עם המטמון זה מחשב 91 ערכים פעם אחת כל אחד. השורה הזו היא התמורה של כל השיעור." },
      { en: "Line 36: cache_info reports hits=88, misses=91, currsize=91. A miss is a value that had to be computed and stored, 91 of them, fib(0) through fib(90). A hit is a call answered from the cache. Reading these numbers tells you whether your cache is actually helping.", he: "שורה 36: הפונקציה cache_info מדווחת hits=88, misses=91, currsize=91. החמצה (miss) היא ערך שהיה צריך לחשב ולשמור, 91 כאלה, fib(0) עד fib(90). פגיעה (hit) היא קריאה שנענתה מהמטמון. קריאת המספרים האלה אומרת לכם אם המטמון שלכם באמת עוזר." },
    ]
  },
  {
    id: "binary-search",
    title: { en: "Binary search: halving a sorted list", he: "חיפוש בינארי: חציית רשימה ממוינת" },
    level: "advanced",
    description: {
      en: "Binary search finds a value in a sorted list by repeatedly cutting the remaining search range in half. Sorted means the items are in order, smallest to largest, and that precondition is absolute: on unsorted data the algorithm's reasoning collapses and the answer is meaningless, even if it sometimes looks right by luck. The problem it solves is searching large collections fast. The naive way, linear search, checks items one by one from the start, O(n): a million items can mean a million checks. Binary search instead looks at the middle item of the remaining range. Because the list is sorted, one comparison tells you which half the target can possibly be in: if the middle item is smaller than the target, everything in the left half is even smaller, so the whole left half is discarded forever; if the middle is larger, the right half is discarded. Each step halves the range, so the number of steps is O(log n), the halving count from the Big O lesson: about 20 comparisons for a million items, about 30 for a billion. Step by step, the algorithm keeps two boundaries, lo and hi, marking the window of positions that could still contain the target. It computes mid, the middle index, compares, and moves one boundary past mid. It stops when it finds the target, or when the window becomes empty, lo passes hi, which proves the target is absent. Almost all binary search bugs live in the boundaries: forgetting the +1 or -1 when moving a boundary, so mid is never excluded and the window stops shrinking, producing an infinite loop; or mixing up whether hi is included in the window or one past it. The defense is to decide the convention before coding, write it in a comment, and keep every line consistent with it. When is binary search worth it? When data is sorted, or can be kept sorted, and you search more than once or twice: sorting costs O(n log n) once, then each search is O(log n), which quickly beats repeated linear scans. For a single search in unsorted data, just scan linearly, and if you need membership tests constantly on changing data, a set with O(1) average lookup is usually better than maintaining sorted order. The next lesson generalizes the idea: instead of searching for an exact value, search for a boundary, such as the first position where items become at least the target.",
      he: "חיפוש בינארי מוצא ערך ברשימה ממוינת על ידי חיתוך טווח החיפוש הנותר בחצי שוב ושוב. ממוינת פירושו שהפריטים בסדר, מהקטן לגדול, ותנאי הקדם הזה הוא מוחלט: על נתונים לא ממוינים ההיגיון של האלגוריתם קורס והתשובה חסרת משמעות, גם אם לפעמים היא נראית נכונה במזל. הבעיה שהוא פותר היא חיפוש מהיר באוספים גדולים. הדרך הנאיבית, חיפוש לינארי, בודקת פריטים אחד אחד מההתחלה, O(n): מיליון פריטים יכולים להיות מיליון בדיקות. חיפוש בינארי במקום זאת מסתכל על הפריט האמצעי של הטווח הנותר. מכיוון שהרשימה ממוינת, השוואה אחת אומרת באיזה חצי היעד יכול להיות: אם הפריט האמצעי קטן מהיעד, כל מה שבחצי השמאלי קטן עוד יותר, ולכן כל החצי השמאלי מושלך לתמיד; אם האמצעי גדול יותר, החצי הימני מושלך. כל צעד חוצה את הטווח, ולכן מספר הצעדים הוא O(log n), ספירת החציות משיעור Big O: בערך 20 השוואות למיליון פריטים, בערך 30 למיליארד. צעד אחרי צעד, האלגוריתם שומר שני גבולות, lo ו-hi, שמסמנים את חלון המיקומים שעוד יכולים להכיל את היעד. הוא מחשב את mid, האינדקס האמצעי, משווה, ומזיז גבול אחד מעבר ל-mid. הוא עוצר כשהוא מוצא את היעד, או כשהחלון נעשה ריק, lo עובר את hi, מה שמוכיח שהיעד חסר. כמעט כל באגי החיפוש הבינארי חיים בגבולות: שכחת ה-+1 או ה--1 בהזזת גבול, כך ש-mid אף פעם לא מודר והחלון מפסיק להתכווץ, ויוצר לולאה אינסופית; או בלבול אם hi כלול בחלון או אחד מעבר לו. ההגנה היא להחליט על המוסכמה לפני הקוד, לכתוב אותה בהערה, ולשמור כל שורה עקבית איתה. מתי חיפוש בינארי שווה את זה? כשהנתונים ממוינים, או יכולים להישמר ממוינים, ומחפשים יותר מפעם או פעמיים: מיון עולה O(n log n) פעם אחת, ואז כל חיפוש הוא O(log n), מה שמנצח במהירות סריקות לינאריות חוזרות. לחיפוש יחיד בנתונים לא ממוינים, פשוט סרקו לינארית, ואם צריך בדיקות שייכות כל הזמן על נתונים משתנים, set עם חיפוש ממוצע O(1) בדרך כלל טוב יותר מתחזוקת סדר ממוין. השיעור הבא מכליל את הרעיון: במקום לחפש ערך מדויק, מחפשים גבול, כמו המיקום הראשון שבו פריטים נעשים לפחות היעד."
    },
    language: "Python",
    code: `# Binary search: halve the range every step. Input MUST be sorted.

def binary_search(sorted_list, target):
    lo, hi = 0, len(sorted_list) - 1   # search window [lo, hi], inclusive
    comparisons = 0
    while lo <= hi:
        mid = (lo + hi) // 2          # middle of the current window
        comparisons += 1
        if sorted_list[mid] == target:
            return mid, comparisons
        elif sorted_list[mid] < target:
            lo = mid + 1               # target is in the right half
        else:
            hi = mid - 1               # target is in the left half
    return -1, comparisons             # window empty: not present

data = [2, 5, 8, 12, 16, 23, 38, 56, 72, 91]
for target in [23, 2, 91, 50]:
    index, comps = binary_search(data, target)
    print(f"search {target}: index={index}, comparisons={comps}")

big = list(range(0, 2_000_000, 2))     # 1,000,000 sorted numbers
index, comps = binary_search(big, 1_999_998)
print(f"1M items: found at {index} with only {comps} comparisons")`,
    output: `search 23: index=5, comparisons=3
search 2: index=0, comparisons=3
search 91: index=9, comparisons=4
search 50: index=-1, comparisons=4
1M items: found at 999999 with only 20 comparisons`,
    exercise: {
      en: "Implement binary_search iteratively as in the lesson, then again recursively with lo and hi parameters. Test both on an empty list, a one-item list, the first element, the last element, and a missing value between two elements, and confirm the comparison counts match.",
      he: "ממשו את binary_search בצורה איטרטיבית כמו בשיעור, ואז שוב רקורסיבית עם פרמטרים lo ו-hi. בדקו את שניהם על רשימה ריקה, רשימה עם פריט אחד, האיבר הראשון, האיבר האחרון, וערך חסר בין שני איברים, ואשרו שספירות ההשוואות תואמות."
    },
    steps: [
      { en: "Line 1: The comment carries the precondition in capital letters: sorted input. Binary search's whole argument, discarding half the range after one comparison, is only valid because order guarantees everything on one side is smaller or larger.", he: "שורה 1: ההערה נושאת את תנאי הקדם באותיות גדולות: קלט ממוין. כל הטיעון של חיפוש בינארי, השלכת חצי טווח אחרי השוואה אחת, תקף רק כי הסדר מבטיח שכל מה שבצד אחד קטן או גדול יותר." },
      { en: "Line 3: The function receives the sorted list and the target value, and will return a pair: the index where the target was found, or -1, plus the number of comparisons used, so the cost is measurable.", he: "שורה 3: הפונקציה מקבלת את הרשימה הממוינת ואת ערך היעד, ותחזיר זוג: האינדקס שבו היעד נמצא, או -1, ועוד מספר ההשוואות שנעשה בהן שימוש, כדי שהעלות תהיה ניתנת למדידה." },
      { en: "Line 4: lo starts at 0, the first index, and hi at len - 1, the last index. The comment fixes the convention: the window [lo, hi] is inclusive, meaning both endpoints are still candidates. Every later line must respect this choice.", he: "שורה 4: המשתנה lo מתחיל ב-0, האינדקס הראשון, ו-hi ב-len - 1, האינדקס האחרון. ההערה מקבעת את המוסכמה: החלון [lo, hi] הוא כולל קצוות, כלומר שני הקצוות עדיין מועמדים. כל שורה מאוחרת חייבת לכבד את הבחירה הזו." },
      { en: "Lines 5-6: comparisons starts at 0, and the loop runs while lo <= hi, while the window still contains at least one candidate. The moment lo passes hi, the window is empty and the target provably does not exist in the list.", he: "שורות 5 עד 6: המונה comparisons מתחיל ב-0, והלולאה רצה כל עוד lo <= hi, כל עוד החלון עדיין מכיל לפחות מועמד אחד. ברגע ש-lo עובר את hi, החלון ריק והיעד בוודאות לא קיים ברשימה." },
      { en: "Lines 7-8: mid is the middle index of the current window, computed with integer division. comparisons grows by one, because the next lines perform exactly one meaningful comparison against sorted_list[mid].", he: "שורות 7 עד 8: המשתנה mid הוא האינדקס האמצעי של החלון הנוכחי, מחושב בחילוק שלמים. המונה comparisons גדל באחד, כי השורות הבאות מבצעות בדיוק השוואה משמעותית אחת מול sorted_list[mid]." },
      { en: "Lines 9-10: If the middle item equals the target, we are done: return its index and the comparison count. This is the only success exit.", he: "שורות 9 עד 10: אם הפריט האמצעי שווה ליעד, סיימנו: מחזירים את האינדקס שלו ואת ספירת ההשוואות. זו יציאת ההצלחה היחידה." },
      { en: "Lines 11-12: If the middle item is smaller than the target, the target can only be to the right, because everything at or left of mid is even smaller. lo jumps to mid + 1, excluding mid itself since it was just checked. That +1 is essential: lo = mid would keep mid in the window and can loop forever when the window shrinks to one element.", he: "שורות 11 עד 12: אם הפריט האמצעי קטן מהיעד, היעד יכול להיות רק מימין, כי כל מה שב-mid או משמאלו קטן עוד יותר. המשתנה lo קופץ ל-mid + 1, תוך הדרת mid עצמו כי הוא בדיוק נבדק. ה-+1 הזה חיוני: lo = mid היה משאיר את mid בחלון ויכול ללולאה לנצח כשהחלון מתכווץ לאיבר אחד." },
      { en: "Lines 13-14: Otherwise the middle item is larger than the target, so the target can only be to the left, and hi moves to mid - 1, again excluding the checked mid. Either way, at least half the window is discarded each iteration.", he: "שורות 13 עד 14: אחרת הפריט האמצעי גדול מהיעד, ולכן היעד יכול להיות רק משמאל, ו-hi זז ל-mid - 1, שוב תוך הדרת ה-mid שנבדק. בכל מקרה, לפחות חצי מהחלון מושלך בכל איטרציה." },
      { en: "Line 15: Reaching here means the window emptied without a match, so -1 is returned as the agreed 'not found' signal, together with how many comparisons the proof of absence took.", he: "שורה 15: הגעה לכאן אומרת שהחלון התרוקן בלי התאמה, ולכן מוחזר -1 כאות ה'לא נמצא' המוסכם, יחד עם כמה השוואות הוכחת ההיעדר לקחה." },
      { en: "Lines 17-20: The demo searches a 10-item list for 23, 2, 91 and the missing 50. Numeric trace for 23: window [0,9], mid 4, value 16, too small, lo becomes 5; window [5,9], mid 7, value 56, too big, hi becomes 6; window [5,6], mid 5, value 23, found, 3 comparisons. For 50 the window empties after 4 comparisons and index -1 returns.", he: "שורות 17 עד 20: ההדגמה מחפשת ברשימה של 10 פריטים את 23, 2, 91 ואת 50 החסר. מעקב מספרי עבור 23: חלון [0,9], mid הוא 4, ערך 16, קטן מדי, lo נעשה 5; חלון [5,9], mid הוא 7, ערך 56, גדול מדי, hi נעשה 6; חלון [5,6], mid הוא 5, ערך 23, נמצא, 3 השוואות. עבור 50 החלון מתרוקן אחרי 4 השוואות ואינדקס -1 מוחזר." },
      { en: "Lines 22-24: big holds a million even numbers, 0 to 1,999,998, already sorted. Searching for the very last one, the worst position for a linear scan, takes only 20 comparisons, because 2^20 is about a million: twenty halvings shrink a million candidates to one. That is O(log n) made concrete.", he: "שורות 22 עד 24: המשתנה big מחזיק מיליון מספרים זוגיים, 0 עד 1,999,998, כבר ממוינים. חיפוש האחרון ביותר, המיקום הגרוע ביותר לסריקה לינארית, לוקח רק 20 השוואות, כי 2 בחזקת 20 הוא בערך מיליון: עשרים חציות מכווצות מיליון מועמדים לאחד. זה O(log n) כשהוא נעשה מוחשי." },
    ]
  },
  {
    id: "binary-search-boundary",
    title: { en: "Binary search for a boundary: lower bound and bisect", he: "חיפוש בינארי לגבול: lower bound ו-bisect" },
    level: "advanced",
    description: {
      en: "The previous lesson searched for an exact value and answered found or not found. This lesson generalizes the same halving idea to a more powerful question: where is the boundary? A boundary search asks for the first position where items become at least the target, called the lower bound. If the target exists, the lower bound is its first occurrence; if it does not exist, the lower bound is exactly the position where it would be inserted to keep the list sorted, its insertion point. That one idea unlocks several everyday tasks: counting how many times a value occurs among duplicates, counting values inside a range, finding the first grade that passes, or inserting into a sorted list at the right place, all in O(log n) instead of scanning. The way to think about it is an invariant, a statement that stays true throughout the algorithm. Here the invariant is: everything before lo is known to be smaller than the target, and everything at or after hi is known to be at least the target. The unknown region is between them, and each step tests the middle and shrinks the unknown region by half, until lo meets hi and that meeting point is the boundary. Notice the convention change from the previous lesson: hi is now exclusive, meaning hi itself is not a candidate position inside the list but one past the last candidate, starting at len(list). That is deliberate, because the answer can legitimately be len(list), meaning 'all items are smaller, insert at the end', a position the inclusive convention cannot express. The other change is hi = mid instead of hi = mid - 1 when the middle item is at least the target, because mid itself might be the first such position, so it must stay inside the unknown region as a candidate. Getting these two details right is the whole craft; getting them wrong gives off-by-one answers that pass casual tests and fail on duplicates and edges. Python's standard library already implements this in the bisect module: bisect_left returns the lower bound, first position where the target could go, and bisect_right returns the position after any existing copies. Subtracting them counts duplicates in O(log n). The related insort inserts a value into a sorted list at the right place, but beware: finding the place is O(log n), while the insertion itself shifts elements in the list, O(n), so insort is not a fast-insert structure for huge lists. Use boundary search whenever the question is 'first position where...' or 'how many in this range' over sorted data. Do not reach for it when data is unsorted or when a set already answers your membership question.",
      he: "השיעור הקודם חיפש ערך מדויק וענה נמצא או לא נמצא. השיעור הזה מכליל את אותו רעיון חצייה לשאלה חזקה יותר: איפה הגבול? חיפוש גבול שואל על המיקום הראשון שבו פריטים נעשים לפחות היעד, שנקרא lower bound, הגבול התחתון. אם היעד קיים, ה-lower bound הוא ההופעה הראשונה שלו; אם הוא לא קיים, ה-lower bound הוא בדיוק המיקום שבו הוא היה מוכנס כדי לשמור את הרשימה ממוינת, נקודת ההכנסה שלו. הרעיון האחד הזה פותח כמה משימות יומיומיות: ספירת כמה פעמים ערך מופיע בין כפילויות, ספירת ערכים בתוך טווח, מציאת הציון הראשון שעובר, או הכנסה לרשימה ממוינת במקום הנכון, הכול ב-O(log n) במקום סריקה. הדרך לחשוב על זה היא אינווריאנט (invariant), טענה שנשארת נכונה לאורך כל האלגוריתם. כאן האינווריאנט הוא: כל מה שלפני lo ידוע כקטן מהיעד, וכל מה שב-hi או אחריו ידוע כלפחות היעד. האזור הלא ידוע הוא ביניהם, וכל צעד בודק את האמצע ומכווץ את האזור הלא ידוע בחצי, עד ש-lo פוגש את hi ונקודת המפגש הזו היא הגבול. שימו לב לשינוי המוסכמה מהשיעור הקודם: hi עכשיו הוא בלעדי (exclusive), כלומר hi עצמו אינו מיקום מועמד בתוך הרשימה אלא אחד מעבר למועמד האחרון, ומתחיל ב-len(list). זה מכוון, כי התשובה יכולה להיות באופן לגיטימי len(list), כלומר 'כל הפריטים קטנים יותר, הכנס בסוף', מיקום שהמוסכמה הכוללת לא יכולה לבטא. השינוי השני הוא hi = mid במקום hi = mid - 1 כשהפריט האמצעי הוא לפחות היעד, כי mid עצמו עלול להיות המיקום הראשון כזה, ולכן הוא חייב להישאר בתוך האזור הלא ידוע כמועמד. לעשות את שני הפרטים האלה נכון זו כל המלאכה; לעשות אותם לא נכון נותן תשובות off-by-one שעוברות בדיקות מקריות ונכשלות בכפילויות ובקצוות. הספרייה הסטנדרטית של Python כבר מממשת את זה במודול bisect: הפונקציה bisect_left מחזירה את ה-lower bound, המיקום הראשון שבו היעד יכול ללכת, ו-bisect_right מחזירה את המיקום אחרי כל העותקים הקיימים. חיסור ביניהן סופר כפילויות ב-O(log n). הפונקציה הקשורה insort מכניסה ערך לרשימה ממוינת במקום הנכון, אבל היזהרו: מציאת המקום היא O(log n), בעוד ההכנסה עצמה מזיזה איברים ברשימה, O(n), ולכן insort אינו מבנה הכנסה מהיר לרשימות ענקיות. השתמשו בחיפוש גבול בכל פעם שהשאלה היא 'המיקום הראשון שבו...' או 'כמה בטווח הזה' על נתונים ממוינים. אל תפנו אליו כשהנתונים לא ממוינים או כש-set כבר עונה על שאלת השייכות שלכם."
    },
    language: "Python",
    code: `# Boundary search: first position where items become >= target.
# Invariant: everything before lo is < target,
#            everything at/after hi is >= target.
import bisect

def lower_bound(sorted_list, target):
    lo, hi = 0, len(sorted_list)       # hi is EXCLUSIVE here
    while lo < hi:
        mid = (lo + hi) // 2
        if sorted_list[mid] < target:
            lo = mid + 1
        else:
            hi = mid                   # mid might be the answer: keep it
    return lo

grades = [55, 60, 60, 60, 72, 85, 85, 99]
print("first >= 60 at", lower_bound(grades, 60))
print("first >= 61 at", lower_bound(grades, 61), "(insertion point)")
print("count of 60s:", bisect.bisect_right(grades, 60) - bisect.bisect_left(grades, 60))

# bisect.insort keeps a list sorted while inserting (search O(log n),
# but the insert itself still shifts elements: O(n)).
bisect.insort(grades, 70)
print("after insort(70):", grades)`,
    output: `first >= 60 at 1
first >= 61 at 4 (insertion point)
count of 60s: 3
after insort(70): [55, 60, 60, 60, 70, 72, 85, 85, 99]`,
    exercise: {
      en: "Using lower_bound, write count_in_range(sorted_list, low, high) that counts values between low and high inclusive in O(log n). Test it on the grades list for ranges that include duplicates, an empty range, and values outside the list on both sides.",
      he: "בעזרת lower_bound כתבו count_in_range(sorted_list, low, high) שסופרת ערכים בין low ל-high כולל ב-O(log n). בדקו על רשימת הציונים לטווחים שכוללים כפילויות, לטווח ריק, ולערכים מחוץ לרשימה משני הצדדים."
    },
    steps: [
      { en: "Lines 1-3: The comments define the question and the invariant before any code. The invariant is the contract every line must preserve: left of lo is too small, at or after hi is big enough, and the boundary hides in between.", he: "שורות 1 עד 3: ההערות מגדירות את השאלה ואת האינווריאנט לפני כל קוד. האינווריאנט הוא החוזה שכל שורה חייבת לשמור: משמאל ל-lo קטן מדי, ב-hi או אחריו גדול מספיק, והגבול מסתתר ביניהם." },
      { en: "Line 4: bisect is Python's standard-library boundary search. It is imported here because the second half of the lesson uses it, and in real code you should prefer it over hand-rolled versions.", he: "שורה 4: המודול bisect הוא חיפוש הגבול של הספרייה הסטנדרטית של Python. הוא מיובא כאן כי החצי השני של השיעור משתמש בו, ובקוד אמיתי כדאי להעדיף אותו על גרסאות ידניות." },
      { en: "Line 6: lower_bound takes the sorted list and target and returns one index, the boundary position. Unlike exact search, it always returns a meaningful position, never -1.", he: "שורה 6: הפונקציה lower_bound לוקחת את הרשימה הממוינת והיעד ומחזירה אינדקס אחד, מיקום הגבול. בניגוד לחיפוש מדויק, היא תמיד מחזירה מיקום בעל משמעות, לעולם לא -1." },
      { en: "Line 7: lo starts at 0 and hi at len(sorted_list), one past the last index. This exclusive hi is what allows the answer 'insert at the very end' to be represented. Initially nothing is known, so the unknown region is the whole list plus the end position.", he: "שורה 7: המשתנה lo מתחיל ב-0 ו-hi ב-len(sorted_list), אחד מעבר לאינדקס האחרון. ה-hi הבלעדי הזה הוא מה שמאפשר לייצג את התשובה 'הכנס ממש בסוף'. בהתחלה שום דבר לא ידוע, ולכן האזור הלא ידוע הוא כל הרשימה ועוד מיקום הסוף." },
      { en: "Lines 8-9: The loop runs while lo < hi, while an unknown region remains. Each iteration tests the middle position mid of that region.", he: "שורות 8 עד 9: הלולאה רצה כל עוד lo < hi, כל עוד נשאר אזור לא ידוע. כל איטרציה בודקת את מיקום האמצע mid של האזור הזה." },
      { en: "Lines 10-11: If sorted_list[mid] is smaller than the target, then mid and everything left of it are too small, so lo moves to mid + 1. The invariant holds: everything before the new lo is still known smaller.", he: "שורות 10 עד 11: אם sorted_list[mid] קטן מהיעד, אז mid וכל מה שמשמאלו קטנים מדי, ולכן lo זז ל-mid + 1. האינווריאנט נשמר: כל מה שלפני ה-lo החדש עדיין ידוע כקטן יותר." },
      { en: "Lines 12-13: Otherwise sorted_list[mid] is at least the target, so the boundary is at mid or to its left. hi moves to mid, not mid - 1, because mid itself might be the first big-enough position and must remain a candidate. This is the line that differs from exact search, and it is the heart of boundary search.", he: "שורות 12 עד 13: אחרת sorted_list[mid] הוא לפחות היעד, ולכן הגבול הוא ב-mid או משמאלו. המשתנה hi זז ל-mid, לא ל-mid - 1, כי mid עצמו עלול להיות המיקום הראשון שגדול מספיק וחייב להישאר מועמד. זו השורה ששונה מחיפוש מדויק, והיא לב חיפוש הגבול." },
      { en: "Line 14: When lo meets hi, the unknown region is empty and that single position is the boundary: everything before it is smaller, everything from it on is at least the target. Return it.", he: "שורה 14: כש-lo פוגש את hi, האזור הלא ידוע ריק והמיקום היחיד הזה הוא הגבול: כל מה שלפניו קטן יותר, כל מה ממנו והלאה הוא לפחות היעד. מחזירים אותו." },
      { en: "Lines 16-17: grades has duplicates on purpose. Numeric trace for lower_bound(grades, 60): lo=0, hi=8, mid=4, value 72, at least 60, hi=4; mid=2, value 60, at least 60, hi=2; mid=1, value 60, hi=1; mid=0, value 55, smaller, lo=1. Now lo == hi == 1, the first 60. Notice how the search walked past the later 60s to find the first one.", he: "שורות 16 עד 17: לרשימת grades יש כפילויות בכוונה. מעקב מספרי עבור lower_bound(grades, 60): lo=0, hi=8, mid=4, ערך 72, לפחות 60, hi=4; mid=2, ערך 60, לפחות 60, hi=2; mid=1, ערך 60, hi=1; mid=0, ערך 55, קטן יותר, lo=1. עכשיו lo == hi == 1, ה-60 הראשון. שימו לב איך החיפוש עבר על ה-60 המאוחרים כדי למצוא את הראשון." },
      { en: "Line 18: lower_bound(grades, 61) returns 4, even though 61 is not in the list. Position 4 is where 61 would be inserted, between the last 60 and 72, keeping the list sorted. A missing value still has a well-defined boundary.", he: "שורה 18: הקריאה lower_bound(grades, 61) מחזירה 4, למרות ש-61 לא ברשימה. מיקום 4 הוא המקום שבו 61 היה מוכנס, בין ה-60 האחרון ל-72, תוך שמירת הרשימה ממוינת. גם לערך חסר יש גבול מוגדר היטב." },
      { en: "Line 19: bisect_left(grades, 60) is 1, the first 60, and bisect_right(grades, 60) is 4, just after the last 60. Subtracting gives 3, the count of 60s, found with two boundary searches and no scanning.", he: "שורה 19: הקריאה bisect_left(grades, 60) היא 1, ה-60 הראשון, ו-bisect_right(grades, 60) היא 4, מיד אחרי ה-60 האחרון. חיסור נותן 3, מספר ה-60, שנמצא עם שני חיפושי גבול ובלי סריקה." },
      { en: "Lines 21-24: insort finds where 70 belongs with boundary search, then inserts it, producing the still-sorted list with 70 between 60 and 72. The warning matters: the search was O(log n), but inserting into a list shifted 72, 85, 85 and 99 one slot right, O(n). For a huge list with constant insertions, a balanced tree or sorted container from a library is the right structure, not insort in a loop.", he: "שורות 21 עד 24: הפונקציה insort מוצאת איפה 70 שייך בחיפוש גבול, ואז מכניסה אותו, ומפיקה את הרשימה שעדיין ממוינת עם 70 בין 60 ל-72. האזהרה חשובה: החיפוש היה O(log n), אבל הכנסה לרשימה הזיזה את 72, 85, 85 ו-99 תא אחד ימינה, O(n). לרשימה ענקית עם הכנסות קבועות, עץ מאוזן או מכולה ממוינת מספרייה הם המבנה הנכון, לא insort בתוך לולאה." },
    ]
  },
  {
    id: "sorting-algorithms",
    title: { en: "Sorting I: bubble sort and merge sort", he: "מיון א: bubble sort ו-merge sort" },
    level: "advanced",
    description: {
      en: "Sorting means rearranging items into order, smallest to largest, and it is one of the most useful preparations in programming: sorted data can be binary-searched, duplicates sit next to each other, rankings and top-k lists fall out naturally, and grouping becomes a single scan. This lesson compares two sorting algorithms to teach the central lesson of the topic: the method matters enormously, and the difference between O(n^2) and O(n log n) is the difference between seconds and hours on large inputs. First, the vocabulary. A comparison is one check of which of two items is bigger. A swap exchanges two items' positions. A sort is stable if items that compare equal keep their original relative order, which matters when you sort records by one field and want the previous ordering preserved inside ties. Bubble sort is the simplest idea: walk through the list comparing neighboring pairs, swap any pair that is out of order, and repeat. After each full pass, the largest remaining item has bubbled to its final position at the end, so the next pass can stop one position earlier. It is easy to understand and easy to write, and its cost is O(n^2) comparisons in the worst case, because roughly n passes each do roughly n comparisons. For 100,000 items that is about ten billion comparisons, far too slow, which is why bubble sort belongs in teaching and in tiny or nearly sorted inputs, where its early exit, stopping after a pass with no swaps, makes it effectively linear. Merge sort uses a smarter strategy called divide and conquer: split the list in half, sort each half recursively, then merge the two sorted halves by repeatedly taking the smaller of their two front items. The merge step is linear, the splitting creates about log n levels, and the total is O(n log n) guaranteed, in the worst case as well as the average, which for 100,000 items is about 1.7 million comparisons instead of ten billion. The price is extra memory: merging needs a new list to build the result, O(n) additional space, and the recursion depth is O(log n). Merge sort is also stable when ties are taken from the left half first. In real Python code you will almost never write either sort yourself; the built-in sorted() is faster than both, as the next lesson shows. The reason to learn them is judgment: recognizing quadratic behavior, understanding why divide and conquer wins, and knowing what stability and extra memory mean when you choose a sorting approach in any language.",
      he: "מיון פירושו סידור מחדש של פריטים לפי סדר, מהקטן לגדול, והוא אחת ההכנות השימושיות ביותר בתכנות: נתונים ממוינים אפשר לחפש בינארית, כפילויות יושבות זו לצד זו, דירוגים ורשימות top-k נופלים באופן טבעי, וקיבוץ נעשה סריקה אחת. השיעור הזה משווה שני אלגוריתמי מיון כדי ללמד את הלקח המרכזי של הנושא: השיטה חשובה עצום, וההבדל בין O(n^2) ל-O(n log n) הוא ההבדל בין שניות לשעות בקלטים גדולים. קודם, אוצר המילים. השוואה היא בדיקה אחת מי משני פריטים גדול יותר. החלפה (swap) מחליפה את מיקומי שני פריטים. מיון הוא יציב (stable) אם פריטים שמשווים כשווים שומרים על הסדר היחסי המקורי שלהם, מה שחשוב כשממיינים רשומות לפי שדה אחד ורוצים את הסדר הקודם נשמר בתוך שוויונות. Bubble sort הוא הרעיון הפשוט ביותר: הולכים ברשימה ומשווים זוגות שכנים, מחליפים כל זוג שלא בסדר, וחוזרים. אחרי כל מעבר מלא, הפריט הגדול ביותר שנותר עלה בבועות למיקומו הסופי בסוף, ולכן המעבר הבא יכול לעצור מיקום אחד מוקדם יותר. קל להבין אותו וקל לכתוב אותו, והעלות שלו היא O(n^2) השוואות במקרה הגרוע, כי בערך n מעברים כל אחד עושה בערך n השוואות. ל-100,000 פריטים אלה בערך עשרה מיליארד השוואות, איטי בהרבה מדי, ולכן bubble sort שייך להוראה ולקלטים זעירים או כמעט ממוינים, שם היציאה המוקדמת שלו, עצירה אחרי מעבר בלי החלפות, הופכת אותו למעשה ללינארי. Merge sort משתמש באסטרטגיה חכמה יותר שנקראת הפרד ומשול (divide and conquer): מפצלים את הרשימה לחצי, ממיינים כל חצי רקורסיבית, ואז ממזגים את שני החצאים הממוינים על ידי לקיחה חוזרת של הקטן מבין שני פריטי החזית שלהם. צעד המיזוג הוא לינארי, הפיצול יוצר בערך log n רמות, והסך הכול הוא O(n log n) מובטח, במקרה הגרוע כמו בממוצע, מה של-100,000 פריטים הוא בערך 1.7 מיליון השוואות במקום עשרה מיליארד. המחיר הוא זיכרון נוסף: מיזוג צריך רשימה חדשה לבניית התוצאה, O(n) מקום נוסף, ועומק הרקורסיה הוא O(log n). Merge sort הוא גם יציב כששוויונות נלקחים מהחצי השמאלי קודם. בקוד Python אמיתי כמעט לעולם לא תכתבו אף אחד מהמיונים בעצמכם; ה-sorted() המובנה מהיר משניהם, כפי שהשיעור הבא מראה. הסיבה ללמוד אותם היא שיפוט: זיהוי התנהגות ריבועית, הבנה למה הפרד ומשול מנצח, וידיעה מה יציבות וזיכרון נוסף אומרים כשאתם בוחרים גישת מיון בכל שפה."
    },
    language: "Python",
    code: `# Two classic sorts by hand: bubble (O(n^2)) vs merge (O(n log n)).

def bubble_sort(items):
    a = items[:]                       # work on a copy, keep input intact
    comparisons = swaps = 0
    for end in range(len(a) - 1, 0, -1):
        swapped = False
        for i in range(end):           # bubble the largest to position end
            comparisons += 1
            if a[i] > a[i + 1]:
                a[i], a[i + 1] = a[i + 1], a[i]
                swaps += 1
                swapped = True
        if not swapped:                # already sorted: early exit
            break
    return a, comparisons, swaps

def merge_sort(items):
    if len(items) <= 1:                # base case: 0 or 1 items are sorted
        return items[:]
    mid = len(items) // 2
    left = merge_sort(items[:mid])     # sort each half recursively
    right = merge_sort(items[mid:])
    merged, i, j = [], 0, 0
    while i < len(left) and j < len(right):
        if left[i] <= right[j]:        # <= keeps it stable for equal items
            merged.append(left[i]); i += 1
        else:
            merged.append(right[j]); j += 1
    return merged + left[i:] + right[j:]   # append whichever tail remains

data = [38, 27, 43, 3, 9, 82, 10]
sorted_bubble, comps, swaps = bubble_sort(data)
print("bubble:", sorted_bubble, f"({comps} comparisons, {swaps} swaps)")
print("merge: ", merge_sort(data))
print("original untouched:", data)`,
    output: `bubble: [3, 9, 10, 27, 38, 43, 82] (20 comparisons, 11 swaps)
merge:  [3, 9, 10, 27, 38, 43, 82]
original untouched: [38, 27, 43, 3, 9, 82, 10]`,
    exercise: {
      en: "Instrument merge_sort to count comparisons and compare it with bubble_sort on a reversed list of 50 numbers and on an already sorted list of 50. Which sort wins in each case, and what does that teach about best case versus worst case?",
      he: "הוסיפו ל-merge_sort ספירת השוואות והשוו אותו ל-bubble_sort על רשימה הפוכה של 50 מספרים ועל רשימה ממוינת של 50. איזה מיון מנצח בכל מקרה, ומה זה מלמד על מקרה טוב מול מקרה גרוע?"
    },
    steps: [
      { en: "Line 1: The comment frames the comparison: same job, two methods, very different growth. The numbers printed at the end will make the difference visible even on seven items.", he: "שורה 1: ההערה ממסגרת את ההשוואה: אותה עבודה, שתי שיטות, גידול שונה מאוד. המספרים שיודפסו בסוף יהפכו את ההבדל לנראה אפילו על שבעה פריטים." },
      { en: "Lines 3-5: bubble_sort copies the input with items[:] so the caller's list is never modified, and zeroes two counters. Returning the counters along with the sorted list lets the lesson measure work instead of guessing.", he: "שורות 3 עד 5: הפונקציה bubble_sort מעתיקה את הקלט עם items[:] כדי שרשימת הקורא לעולם לא תשתנה, ומאפסת שני מונים. החזרת המונים יחד עם הרשימה הממוינת מאפשרת לשיעור למדוד עבודה במקום לנחש." },
      { en: "Line 6: The outer loop counts end down from the last index to 1. end marks the boundary: positions after end already hold their final, largest items, so each pass only needs to bubble within the shrinking front part.", he: "שורה 6: הלולאה החיצונית סופרת את end למטה מהאינדקס האחרון ל-1. המשתנה end מסמן את הגבול: מיקומים אחרי end כבר מחזיקים את הפריטים הסופיים והגדולים ביותר שלהם, ולכן כל מעבר צריך לעלות בבועות רק בתוך החלק הקדמי המתכווץ." },
      { en: "Lines 7-8: swapped starts False for each pass, and the inner loop walks i from 0 to end - 1, so each step compares the neighboring pair a[i] and a[i + 1] inside the unsorted region.", he: "שורות 7 עד 8: הדגל swapped מתחיל False לכל מעבר, והלולאה הפנימית הולכת עם i מ-0 ל-end - 1, ולכן כל צעד משווה את זוג השכנים a[i] ו-a[i + 1] בתוך האזור הלא ממוין." },
      { en: "Lines 9-13: Each neighbor check counts as one comparison. If the left item is bigger, the pair swaps in place using tuple assignment, swaps counts it, and swapped becomes True to record that this pass changed something.", he: "שורות 9 עד 13: כל בדיקת שכנים נספרת כהשוואה אחת. אם הפריט השמאלי גדול יותר, הזוג מתחלף במקום בעזרת השמת tuple, המונה swaps סופר את זה, ו-swapped נעשה True כדי לרשום שהמעבר הזה שינה משהו." },
      { en: "Lines 14-15: If a whole pass made no swaps, the list is already sorted and the loop breaks early. This is bubble sort's one redeeming case: on nearly sorted data it finishes in about one pass, O(n), instead of the full O(n^2).", he: "שורות 14 עד 15: אם מעבר שלם לא עשה החלפות, הרשימה כבר ממוינת והלולאה נשברת מוקדם. זה המקרה הגואל האחד של bubble sort: על נתונים כמעט ממוינים הוא מסיים בערך במעבר אחד, O(n), במקום O(n^2) המלא." },
      { en: "Line 16: The sorted copy returns together with the measured comparisons and swaps, so the caller sees both the result and its price.", he: "שורה 16: ההעתק הממוין חוזר יחד עם ההשוואות וההחלפות הנמדדות, ולכן הקורא רואה גם את התוצאה וגם את מחירה." },
      { en: "Lines 18-20: merge_sort's base case: a list of 0 or 1 items is already sorted by definition, so a copy returns immediately. This is the floor of the recursion, exactly as in the recursion lesson.", he: "שורות 18 עד 20: מקרה הבסיס של merge_sort: רשימה של 0 או 1 פריטים כבר ממוינת בהגדרה, ולכן העתק חוזר מיד. זו רצפת הרקורסיה, בדיוק כמו בשיעור הרקורסיה." },
      { en: "Lines 21-23: The list splits at mid into two halves, and each half is sorted by a recursive call. Trace on data: [38,27,43,3,9,82,10] splits into [38,27,43] and [3,9,82,10], which split further until single items, then the merges rebuild upward.", he: "שורות 21 עד 23: הרשימה מתפצלת ב-mid לשני חצאים, וכל חצי ממוין בקריאה רקורסיבית. מעקב על data: הרשימה [38,27,43,3,9,82,10] מתפצלת ל-[38,27,43] ול-[3,9,82,10], שמתפצלים הלאה עד פריטים בודדים, ואז המיזוגים בונים בחזרה למעלה." },
      { en: "Line 24: merged starts empty and will collect the result in order. i and j are reading positions, one in each half, both starting at their half's front, where each half's smallest remaining item sits because the halves are already sorted.", he: "שורה 24: הרשימה merged מתחילה ריקה ותאסוף את התוצאה לפי הסדר. המשתנים i ו-j הם מיקומי קריאה, אחד בכל חצי, שניהם מתחילים בחזית החצי שלהם, שם יושב הפריט הקטן ביותר שנותר בכל חצי כי החצאים כבר ממוינים." },
      { en: "Lines 25-30: While both halves still have items, compare their two front items and append the smaller one, advancing that half's reader. The <= is deliberate: on a tie, take from the left half first, which preserves the original order of equal items and makes the sort stable. Each item is appended exactly once per level, so merging is O(n).", he: "שורות 25 עד 30: כל עוד לשני החצאים עדיין יש פריטים, משווים את שני פריטי החזית שלהם ומוסיפים את הקטן יותר, תוך קידום הקורא של החצי הזה. הביטוי <= מכוון: בשוויון, לוקחים מהחצי השמאלי קודם, מה ששומר על הסדר המקורי של פריטים שווים והופך את המיון ליציב. כל פריט נוסף בדיוק פעם אחת לכל רמה, ולכן מיזוג הוא O(n)." },
      { en: "Line 31: When one half runs out, the other half's remaining tail is already sorted and all larger than everything merged so far, so it is appended whole: left[i:] or right[j:], whichever is non-empty. The merged list returns to the caller one level up.", he: "שורה 31: כשחצי אחד נגמר, הזנב הנותר של החצי השני כבר ממוין וכולו גדול מכל מה שמוזג עד כה, ולכן הוא נוסף בשלמותו: left[i:] או right[j:], מי שלא ריק. הרשימה הממוזגת חוזרת לקורא רמה אחת למעלה." },
      { en: "Lines 32-36: Both sorts run on the same data and print the same sorted result, [3, 9, 10, 27, 38, 43, 82]. Bubble needed 20 comparisons and 11 swaps for just 7 items; merge's advantage grows with size, which the exercise measures at n = 50.", he: "שורות 32 עד 36: שני המיונים רצים על אותם נתונים ומדפיסים אותה תוצאה ממוינת, [3, 9, 10, 27, 38, 43, 82]. המיון bubble היה צריך 20 השוואות ו-11 החלפות ל-7 פריטים בלבד; היתרון של merge גדל עם הגודל, מה שהתרגיל מודד ב-n = 50." },
      { en: "Line 37: The original data prints unchanged, proving both functions worked on copies. A sort that silently rearranges its caller's list is a nasty surprise; here the contract is explicit.", he: "שורה 37: הנתונים המקוריים מודפסים בלי שינוי, ומוכיחים ששתי הפונקציות עבדו על העתקים. מיון שמסדר מחדש בשקט את רשימת הקורא שלו הוא הפתעה מגעילה; כאן החוזה מפורש." },
    ]
  },
  {
    id: "quicksort-timsort",
    title: { en: "Sorting II: quicksort and Python's built-in Timsort", he: "מיון ב: quicksort ו-Timsort המובנה של Python" },
    level: "advanced",
    description: {
      en: "The previous lesson compared bubble sort, O(n^2), with merge sort, O(n log n) guaranteed at the cost of O(n) extra memory. This lesson adds the third classic, quicksort, and then the tool you will actually use every day: Python's built-in sort. Quicksort is also divide and conquer, but it divides differently. Instead of splitting by position, it picks one item as the pivot, a reference value, and partitions the rest into three groups: smaller than the pivot, equal to it, and bigger. Then it sorts the smaller and bigger groups recursively; the equal group is already in place. The partition step does the real work, and the recursion depth depends on how balanced the partitions are. With a reasonable pivot, each level processes all n items and there are about log n levels, giving O(n log n) average behavior, usually with small constants, which is why quicksort variants are the default in many languages' libraries. The catch is the worst case: if the pivot is repeatedly the smallest or largest item, one side gets everything and the other gets nothing, the recursion degenerates, and the cost becomes O(n^2). Choosing the pivot from the middle, or randomly, makes that unlikely on typical data, and production implementations add safeguards. Quicksort in its classic in-place form also uses little extra memory, O(log n) for the recursion stack, unlike merge sort's O(n). It is generally not stable. Now the practical part. Python's sorted() and list.sort() use Timsort, a hybrid of merge sort and insertion sort designed for real-world data. Timsort detects runs, stretches that are already sorted, and merges them, so on partially sorted data, which is common in practice, it can approach O(n), while its worst case stays O(n log n). It is stable, implemented in fast C, and almost always beats anything you would write by hand in Python. The skill to learn is therefore not reimplementing sorts, but driving the built-in one: the key parameter, a function that extracts the value to sort by, such as a student's grade; tuple keys for sorting by one field then another; and reverse order, achieved either with reverse=True or by negating a numeric key, with a subtle difference in how ties end up ordered. Know also the difference between sorted(), which returns a new list and leaves the original alone, and list.sort(), which rearranges the list in place and returns None, a classic beginner trap when its result is assigned to a variable. Use the built-in sort by default, reach for key functions to express your ordering, and reserve hand-written sorts for learning and interviews.",
      he: "השיעור הקודם השווה את bubble sort, O(n^2), עם merge sort, O(n log n) מובטח במחיר O(n) זיכרון נוסף. השיעור הזה מוסיף את הקלאסי השלישי, quicksort, ואז את הכלי שבאמת תשתמשו בו כל יום: המיון המובנה של Python. גם quicksort הוא הפרד ומשול, אבל הוא מפריד אחרת. במקום לפצל לפי מיקום, הוא בוחר פריט אחד כ-pivot, ערך ייחוס, ומחלק את השאר לשלוש קבוצות: קטנים מה-pivot, שווים לו, וגדולים. אחר כך הוא ממיין את קבוצות הקטנים והגדולים רקורסיבית; קבוצת השווים כבר במקומה. צעד החלוקה (partition) עושה את העבודה האמיתית, ועומק הרקורסיה תלוי כמה מאוזנות החלוקות. עם pivot סביר, כל רמה מעבדת את כל n הפריטים ויש בערך log n רמות, מה שנותן התנהגות ממוצעת O(n log n), בדרך כלל עם קבועים קטנים, ולכן גרסאות quicksort הן ברירת המחדל בספריות של שפות רבות. המלכוד הוא המקרה הגרוע: אם ה-pivot הוא שוב ושוב הפריט הקטן או הגדול ביותר, צד אחד מקבל הכול והשני לא מקבל כלום, הרקורסיה מתנוונת, והעלות נעשית O(n^2). בחירת ה-pivot מהאמצע, או באקראי, הופכת את זה לבלתי סביר בנתונים טיפוסיים, ומימושי פרודקשן מוסיפים הגנות. ה-quicksort בצורתו הקלאסית במקום משתמש גם במעט זיכרון נוסף, O(log n) למחסנית הרקורסיה, בניגוד ל-O(n) של merge sort. הוא בדרך כלל לא יציב. עכשיו החלק המעשי. הפונקציות sorted() ו-list.sort() של Python משתמשות ב-Timsort, הכלאה של merge sort ו-insertion sort שתוכננה לנתונים מהעולם האמיתי. Timsort מזהה רצפים (runs), קטעים שכבר ממוינים, וממזג אותם, ולכן על נתונים ממוינים חלקית, מה שנפוץ בפועל, הוא יכול להתקרב ל-O(n), בעוד המקרה הגרוע שלו נשאר O(n log n). הוא יציב, ממומש ב-C מהיר, וכמעט תמיד מנצח כל דבר שתכתבו ביד ב-Python. הכישור ללמוד הוא לכן לא לממש מיונים מחדש, אלא לנהוג במובנה: פרמטר key, פונקציה שמחלצת את הערך שלפיו ממיינים, כמו ציון של תלמיד; מפתחות tuple למיון לפי שדה אחד ואז אחר; וסדר הפוך, שמושג או עם reverse=True או על ידי שלילת מפתח מספרי, עם הבדל עדין באופן שבו שוויונות מסתיימים מסודרים. הכירו גם את ההבדל בין sorted(), שמחזיר רשימה חדשה ומשאיר את המקורית לבד, לבין list.sort(), שמסדר את הרשימה במקום ומחזיר None, מלכודת מתחילים קלאסית כשהתוצאה שלו מושמת למשתנה. השתמשו במיון המובנה כברירת מחדל, פנו לפונקציות key כדי לבטא את הסדר שלכם, ושמרו מיונים ידניים ללמידה ולראיונות."
    },
    language: "Python",
    code: `# Quicksort by hand, then the built-in sort you should actually use.

def quick_sort(items):
    if len(items) <= 1:
        return items[:]
    pivot = items[len(items) // 2]     # middle pivot avoids worst case here
    smaller = [x for x in items if x < pivot]
    equal   = [x for x in items if x == pivot]
    bigger  = [x for x in items if x > pivot]
    return quick_sort(smaller) + equal + quick_sort(bigger)

data = [38, 27, 43, 3, 9, 82, 10]
print("quick:", quick_sort(data))
print("original untouched:", data)

# Real code: built-in Timsort via sorted() / list.sort()
students = [("ana", 90), ("ben", 75), ("cy", 90), ("dan", 75)]
by_grade = sorted(students, key=lambda s: s[1])
print("by grade (stable):", by_grade)   # ana before cy, ben before dan
print("top first:       ", sorted(students, key=lambda s: -s[1]))
words = ["banana", "fig", "apple", "kiwi"]
print("by length then alpha:", sorted(words, key=lambda w: (len(w), w)))`,
    output: `quick: [3, 9, 10, 27, 38, 43, 82]
original untouched: [38, 27, 43, 3, 9, 82, 10]
by grade (stable): [('ben', 75), ('dan', 75), ('ana', 90), ('cy', 90)]
top first:        [('ana', 90), ('cy', 90), ('ben', 75), ('dan', 75)]
by length then alpha: ['fig', 'kiwi', 'apple', 'banana']`,
    exercise: {
      en: "Sort the students list by grade descending, and for equal grades by name ascending, using a single tuple key. Then sort a list of words by their last letter, and explain why list.sort() returning None is a trap when you write result = my_list.sort().",
      he: "מיינו את רשימת students לפי ציון יורד, ובציונים שווים לפי שם עולה, בעזרת מפתח tuple יחיד. אחר כך מיינו רשימת מילים לפי האות האחרונה שלהן, והסבירו למה העובדה ש-list.sort() מחזיר None היא מלכודת כשכותבים result = my_list.sort()."
    },
    steps: [
      { en: "Line 1: The comment sets the agenda: one more hand-written sort to understand the idea, then the built-in sort for real work. Knowing both, and when each belongs, is the point.", he: "שורה 1: ההערה קובעת את סדר היום: עוד מיון ידני אחד כדי להבין את הרעיון, ואז המיון המובנה לעבודה אמיתית. לדעת את שניהם, ומתי כל אחד שייך, זו הנקודה." },
      { en: "Lines 3-5: quick_sort's base case mirrors merge sort: 0 or 1 items are already sorted, return a copy. The recursion will bottom out here.", he: "שורות 3 עד 5: מקרה הבסיס של quick_sort משקף את merge sort: 0 או 1 פריטים כבר ממוינים, מחזירים העתק. הרקורסיה תגיע כאן לתחתית." },
      { en: "Line 6: The pivot is the middle item of the list. On this data items[3] is 3; the comment's claim is about avoiding the classic worst case on already-sorted input, where picking the first item as pivot would unbalance every partition. A middle or random pivot makes degenerate partitions unlikely.", he: "שורה 6: ה-pivot הוא הפריט האמצעי של הרשימה. בנתונים האלה items[3] הוא 3; טענת ההערה היא על הימנעות מהמקרה הגרוע הקלאסי על קלט כבר ממוין, שם בחירת הפריט הראשון כ-pivot הייתה מוציאה כל חלוקה מאיזון. Pivot אמצעי או אקראי הופך חלוקות מנוונות לבלתי סבירות." },
      { en: "Lines 7-9: Three list comprehensions partition the items around the pivot: smaller, equal, bigger. Each comprehension scans the whole list, so partitioning costs O(n) per level. This teaching version builds new lists for clarity; production quicksort partitions in place to save memory.", he: "שורות 7 עד 9: שלושה list comprehensions מחלקים את הפריטים סביב ה-pivot: קטנים, שווים, גדולים. כל comprehension סורק את כל הרשימה, ולכן חלוקה עולה O(n) לכל רמה. גרסת ההוראה הזו בונה רשימות חדשות לבהירות; quicksort בייצור מחלק במקום כדי לחסוך זיכרון." },
      { en: "Line 10: The result concatenates sorted smaller, then equal, then sorted bigger. The equal group needs no sorting, and everything in smaller is guaranteed before everything in equal, which is before bigger, so the concatenation is fully sorted. Numeric trace: pivot 3 gives smaller [], equal [3], bigger [38,27,43,9,82,10], and recursion continues on bigger until all pieces are singletons.", he: "שורה 10: התוצאה משרשרת את הקטנים הממוינים, אחר כך השווים, אחר כך הגדולים הממוינים. קבוצת השווים לא צריכה מיון, וכל מה שבקטנים מובטח לפני כל מה שבשווים, שלפני הגדולים, ולכן השרשור ממוין לגמרי. מעקב מספרי: pivot שהוא 3 נותן smaller ריק, equal שהוא [3], bigger שהוא [38,27,43,9,82,10], והרקורסיה ממשיכה על bigger עד שכל החתיכות בודדות." },
      { en: "Lines 12-14: quick_sort prints the same sorted result as bubble and merge did, and the original data is untouched because comprehensions built new lists. Three algorithms, one correct answer, very different costs as n grows.", he: "שורות 12 עד 14: הפונקציה quick_sort מדפיסה אותה תוצאה ממוינת כמו bubble ו-merge, והנתונים המקוריים לא נגעו בהם כי ה-comprehensions בנו רשימות חדשות. שלושה אלגוריתמים, תשובה נכונה אחת, עלויות שונות מאוד ככל ש-n גדל." },
      { en: "Line 16: The comment marks the turn to real code. From here on, no hand-written sorting: Timsort inside sorted() does the work, in C, stable, and adaptive to partially sorted data.", he: "שורה 16: ההערה מסמנת את המעבר לקוד אמיתי. מכאן והלאה, אין מיון ידני: Timsort בתוך sorted() עושה את העבודה, ב-C, יציב, ומסתגל לנתונים ממוינים חלקית." },
      { en: "Lines 17-18: students holds (name, grade) tuples. key=lambda s: s[1] tells sorted to compare students by grade only, ignoring names. lambda creates a small anonymous function: given a student s, return s[1], the grade.", he: "שורות 17 עד 18: הרשימה students מחזיקה tuples של (name, grade). הביטוי key=lambda s: s[1] אומר ל-sorted להשוות תלמידים לפי ציון בלבד, תוך התעלמות משמות. המילה lambda יוצרת פונקציה אנונימית קטנה: בהינתן תלמיד s, החזר s[1], הציון." },
      { en: "Line 19: The output shows stability in action: ben before dan, both 75, and ana before cy, both 90, preserving the original order inside each tie. If you first sort by name and then by grade, stability keeps names alphabetical within grades, a two-pass trick worth remembering.", he: "שורה 19: הפלט מראה יציבות בפעולה: ben לפני dan, שניהם 75, ו-ana לפני cy, שניהם 90, תוך שמירת הסדר המקורי בתוך כל שוויון. אם ממיינים קודם לפי שם ואז לפי ציון, היציבות שומרת שמות אלפביתיים בתוך ציונים, טריק שני מעברים ששווה לזכור." },
      { en: "Line 20: Negating the numeric key, -s[1], sorts grades descending: 90s first, then 75s. Within ties the original order survives, ana before cy. Compare with reverse=True, which would also flip the tie order; choosing between them is a real design decision, not a detail.", he: "שורה 20: שלילת המפתח המספרי, -s[1], ממיינת ציונים יורד: 90 קודם, אחר כך 75. בתוך שוויונות הסדר המקורי שורד, ana לפני cy. השוו עם reverse=True, שהיה הופך גם את סדר השוויונות; הבחירה ביניהם היא החלטת תכנון אמיתית, לא פרט." },
      { en: "Lines 21-22: A tuple key (len(w), w) sorts words first by length, then alphabetically within equal lengths, because tuples compare element by element. Result: fig (3), kiwi (4), apple (5), banana (6). Multi-field sorting with one tuple key is a pattern you will use constantly.", he: "שורות 21 עד 22: מפתח tuple שהוא (len(w), w) ממיין מילים קודם לפי אורך, ואז אלפביתית בתוך אורכים שווים, כי tuples מושווים איבר אחרי איבר. התוצאה: fig באורך 3, kiwi באורך 4, apple באורך 5, banana באורך 6. מיון רב-שדות עם מפתח tuple אחד הוא דפוס שתשתמשו בו כל הזמן." },
    ]
  },
  {
    id: "binary-trees-bst",
    title: { en: "Binary search trees: insert, search and height", he: "עצי חיפוש בינאריים: הכנסה, חיפוש וגובה" },
    level: "advanced",
    description: {
      en: "A tree is a hierarchy of nodes connected by parent-child links, like a family tree or a folder structure. A binary tree restricts each node to at most two children, called left and right. The top node is the root, a node with no children is a leaf, and the height of the tree is the number of levels on the longest path from root to leaf. A binary search tree, BST for short, adds one ordering rule that makes it useful for searching: for every node, all values in its left subtree (the whole branch below its left child) are smaller than the node's value, and all values in its right subtree are larger. The problem it solves is keeping data both searchable and changeable. A sorted list searches in O(log n) with binary search, but inserting into it shifts elements, O(n). A hash table searches in O(1) average but keeps no order, so it cannot answer 'smallest', 'next after x', or 'all values in a range'. A BST aims for the middle ground: search, insert and delete each follow a single path from the root down, comparing at each node and going left or right, discarding a whole subtree at every step, exactly like binary search but on a tree shape that can grow by attaching a new leaf where the search falls off. The cost of every operation is O(height). If the tree is balanced, meaning its height is close to log n because values spread evenly on both sides, operations are O(log n). If values are inserted in already-sorted order, every new value goes right, the tree degenerates into a crooked line that is really a linked list, height becomes n, and operations degrade to O(n). That failure mode is the central caveat of plain BSTs, and real systems fix it with self-balancing variants, AVL and red-black trees, which perform small restructurings called rotations after insertions to keep height logarithmic, guaranteeing O(log n). Databases use a cousin, the B-tree, whose nodes hold many keys to match disk access. Python has no built-in tree type, so in Python you build nodes yourself for learning, or use sorted containers from libraries, or simply a dict or sorted list depending on the job. The mental shift this lesson asks for is recursive thinking: a tree is a node plus two smaller trees, so insert, search and height are all naturally described by recursion on subtrees. The next lesson covers traversals, the systematic ways to visit every node, which is how a BST gives you its values back in sorted order.",
      he: "עץ הוא היררכיה של צמתים המחוברים בקשרי הורה-ילד, כמו עץ משפחה או מבנה תיקיות. עץ בינארי מגביל כל צומת ללכל היותר שני ילדים, שנקראים שמאלי וימני. הצומת העליון הוא השורש (root), צומת בלי ילדים הוא עלה (leaf), וגובה העץ הוא מספר הרמות במסלול הארוך ביותר מהשורש לעלה. עץ חיפוש בינארי, בקיצור BST, מוסיף כלל סדר אחד שהופך אותו לשימושי לחיפוש: לכל צומת, כל הערכים בתת-העץ השמאלי שלו (כל הענף מתחת לילד השמאלי) קטנים מערך הצומת, וכל הערכים בתת-העץ הימני גדולים יותר. הבעיה שהוא פותר היא שמירת נתונים גם ניתנים לחיפוש וגם ניתנים לשינוי. רשימה ממוינת מחפשת ב-O(log n) בחיפוש בינארי, אבל הכנסה לתוכה מזיזה איברים, O(n). טבלת hash מחפשת ב-O(1) בממוצע אבל לא שומרת סדר, ולכן לא יכולה לענות על 'הקטן ביותר', 'הבא אחרי x', או 'כל הערכים בטווח'. ה-BST מכוון לאמצע: חיפוש, הכנסה ומחיקה כל אחד עוקב אחרי מסלול יחיד מהשורש למטה, בהשוואה בכל צומת והליכה שמאלה או ימינה, תוך השלכת תת-עץ שלם בכל צעד, בדיוק כמו חיפוש בינארי אבל בצורת עץ שיכולה לגדול על ידי חיבור עלה חדש איפה שהחיפוש נופל. העלות של כל פעולה היא O(height), לפי הגובה. אם העץ מאוזן, כלומר גובהו קרוב ל-log n כי ערכים מתפזרים באופן שווה בשני הצדדים, הפעולות הן O(log n). אם ערכים מוכנסים בסדר כבר ממוין, כל ערך חדש הולך ימינה, העץ מתנוון לקו עקום שהוא בעצם רשימה מקושרת, הגובה נעשה n, והפעולות מתדרדרות ל-O(n). מצב הכשל הזה הוא ההסתייגות המרכזית של BST רגיל, ומערכות אמיתיות מתקנות אותו בגרסאות מאזנות עצמית, עצי AVL ו-red-black, שמבצעות שינויי מבנה קטנים שנקראים סיבובים (rotations) אחרי הכנסות כדי לשמור גובה לוגריתמי, ומבטיחות O(log n). מסדי נתונים משתמשים בבן דוד, B-tree, שצמתיו מחזיקים מפתחות רבים כדי להתאים לגישת דיסק. ל-Python אין טיפוס עץ מובנה, ולכן ב-Python בונים צמתים בעצמכם ללמידה, או משתמשים במכולות ממוינות מספריות, או פשוט ב-dict או ברשימה ממוינת לפי העבודה. המעבר המחשבתי שהשיעור הזה מבקש הוא חשיבה רקורסיבית: עץ הוא צומת ועוד שני עצים קטנים יותר, ולכן הכנסה, חיפוש וגובה כולם מתוארים באופן טבעי ברקורסיה על תת-עצים. השיעור הבא מכסה סיורים (traversals), הדרכים השיטתיות לבקר בכל צומת, וכך BST מחזיר לכם את ערכיו בסדר ממוין."
    },
    language: "Python",
    code: `# Binary Search Tree: left subtree < node < right subtree.

class Node:
    def __init__(self, value):
        self.value = value
        self.left = None
        self.right = None

class BST:
    def __init__(self):
        self.root = None

    def insert(self, value):
        self.root = self._insert(self.root, value)

    def _insert(self, node, value):
        if node is None:                    # found an empty spot
            return Node(value)
        if value < node.value:
            node.left = self._insert(node.left, value)
        elif value > node.value:
            node.right = self._insert(node.right, value)
        # equal values are ignored here (no duplicates in this BST)
        return node

    def contains(self, value):
        node = self.root
        steps = 0
        while node is not None:
            steps += 1
            if value == node.value:
                return True, steps
            node = node.left if value < node.value else node.right
        return False, steps

    def height(self, node=None):
        if node is None:
            node = self.root
        if node is None:
            return 0
        return 1 + max(self.height(node.left) if node.left else 0,
                       self.height(node.right) if node.right else 0)

tree = BST()
for v in [50, 30, 70, 20, 40, 60, 80, 35]:
    tree.insert(v)

print("contains 35:", tree.contains(35), "| contains 99:", tree.contains(99))
print("height:", tree.height())

# The degenerate case: inserting already-sorted values makes a line.
crooked = BST()
for v in [1, 2, 3, 4, 5, 6, 7, 8]:
    crooked.insert(v)
print("sorted inserts -> height", crooked.height(),
      "| search 8 takes", crooked.contains(8)[1], "steps (O(n)!)")`,
    output: `contains 35: (True, 4) | contains 99: (False, 3)
height: 4
sorted inserts -> height 8 | search 8 takes 8 steps (O(n)!)`,
    exercise: {
      en: "Add min_value() and max_value() methods that walk to the leftmost and rightmost nodes. Then insert the values 1 to 15 in an order that produces a balanced tree of height 4, and verify with height().",
      he: "הוסיפו מתודות min_value() ו-max_value() שהולכות לצמתים השמאלי ביותר והימני ביותר. אחר כך הכניסו את הערכים 1 עד 15 בסדר שיוצר עץ מאוזן בגובה 4, ואמתו בעזרת height()."
    },
    steps: [
      { en: "Line 1: The comment is the BST rule in one line: everything in the left subtree is smaller than the node, everything in the right subtree is larger. Every method below exists to maintain or exploit this rule.", he: "שורה 1: ההערה היא כלל ה-BST בשורה אחת: כל מה שבתת-העץ השמאלי קטן מהצומת, כל מה שבתת-העץ הימני גדול יותר. כל מתודה למטה קיימת כדי לשמור על הכלל הזה או לנצל אותו." },
      { en: "Lines 3-7: A Node holds a value and two child pointers, left and right, both starting as None, meaning no child yet. Compare with the linked list node, which had one next pointer; here the chain branches into two.", he: "שורות 3 עד 7: צומת Node מחזיק ערך ושני מצביעי ילדים, left ו-right, שניהם מתחילים כ-None, כלומר עוד אין ילד. השוו לצומת הרשימה המקושרת, שהיה לו מצביע next אחד; כאן השרשרת מתפצלת לשניים." },
      { en: "Lines 9-11: The BST object itself remembers only root, the top node, starting as None for an empty tree. All other nodes are reached by following left and right pointers from the root.", he: "שורות 9 עד 11: אובייקט ה-BST עצמו זוכר רק את root, הצומת העליון, שמתחיל כ-None לעץ ריק. לכל שאר הצמתים מגיעים במעקב אחרי מצביעי left ו-right מהשורש." },
      { en: "Lines 13-14: insert is the public entry: it calls the recursive helper _insert on the root and stores back whatever root the helper returns. Storing the return value matters because inserting into an empty tree creates a brand-new root.", he: "שורות 13 עד 14: המתודה insert היא הכניסה הציבורית: היא קוראת לעוזר הרקורסיבי _insert על השורש ושומרת בחזרה איזה שורש שהעוזר מחזיר. שמירת ערך ההחזרה חשובה כי הכנסה לעץ ריק יוצרת שורש חדש לגמרי." },
      { en: "Lines 16-18: The base case of _insert: if node is None, the search for the right spot has fallen off the tree, and this empty spot is exactly where the new value belongs. A new Node is created and returned to the caller, which links it in.", he: "שורות 16 עד 18: מקרה הבסיס של _insert: אם node הוא None, החיפוש אחר המקום הנכון נפל מהעץ, והמקום הריק הזה הוא בדיוק איפה שהערך החדש שייך. צומת Node חדש נוצר ומוחזר לקורא, שמחבר אותו." },
      { en: "Lines 19-22: Otherwise compare and recurse: smaller values go into the left subtree, larger into the right. The assignment node.left = ... re-links the child pointer to whatever the recursive call returns, which is either the existing child or the newly created node. Numeric trace: inserting 35 into the demo tree compares 50 (go left), 30 (go right), 40 (go left), falls off, and 35 becomes the left child of 40.", he: "שורות 19 עד 22: אחרת משווים וקוראים רקורסיבית: ערכים קטנים הולכים לתת-העץ השמאלי, גדולים לימני. ההשמה node.left = ... מחברת מחדש את מצביע הילד למה שהקריאה הרקורסיבית מחזירה, שהוא או הילד הקיים או הצומת החדש שנוצר. מעקב מספרי: הכנסת 35 לעץ ההדגמה משווה 50 (הולכים שמאלה), 30 (הולכים ימינה), 40 (הולכים שמאלה), נופלת, ו-35 נעשה הילד השמאלי של 40." },
      { en: "Lines 23-24: If the value equals the node's value, neither branch runs and the node returns unchanged: this BST stores no duplicates. Other designs count duplicates or send them consistently to one side; the choice must be explicit, as it is here.", he: "שורות 23 עד 24: אם הערך שווה לערך הצומת, אף ענף לא רץ והצומת חוזר בלי שינוי: ה-BST הזה לא שומר כפילויות. עיצובים אחרים סופרים כפילויות או שולחים אותן בעקביות לצד אחד; הבחירה חייבת להיות מפורשת, כפי שהיא כאן." },
      { en: "Lines 26-28: contains starts at the root with a step counter at 0. It is written as a loop rather than recursion because search follows one path and never needs to come back up.", he: "שורות 26 עד 28: המתודה contains מתחילה בשורש עם מונה צעדים ב-0. היא כתובה כלולאה ולא כרקורסיה כי חיפוש עוקב אחרי מסלול יחיד ולעולם לא צריך לחזור למעלה." },
      { en: "Lines 29-33: Each iteration visits one node, counts it, and either finds the value or moves left or right by comparison, discarding the other subtree entirely. Trace for contains(35): 50, 30, 40, 35, found in 4 steps, matching the output (True, 4).", he: "שורות 29 עד 33: כל איטרציה מבקרת בצומת אחד, סופרת אותו, ואו מוצאת את הערך או זזה שמאלה או ימינה לפי השוואה, תוך השלכת תת-העץ השני לגמרי. מעקב עבור contains(35): 50, 30, 40, 35, נמצא ב-4 צעדים, בהתאם לפלט (True, 4)." },
      { en: "Line 34: Falling off the tree, node becoming None, proves absence: contains(99) walks 50, 70, 80, then right of 80 is None, returning (False, 3). The same falling-off point is where insert would attach 99.", he: "שורה 34: נפילה מהעץ, node נעשה None, מוכיחה היעדר: contains(99) הולך 50, 70, 80, ואז ימין של 80 הוא None, ומחזיר (False, 3). אותה נקודת נפילה היא המקום שבו insert היה מחבר את 99." },
      { en: "Lines 36-40: height with no argument means height of the whole tree, so node defaults to the root. An empty tree has height 0. These two checks handle the default and the empty case before the recursive definition.", he: "שורות 36 עד 40: גובה בלי ארגומנט פירושו גובה כל העץ, ולכן node ברירת המחדל שלו היא השורש. לעץ ריק יש גובה 0. שתי הבדיקות האלה מטפלות בברירת המחדל ובמקרה הריק לפני ההגדרה הרקורסיבית." },
      { en: "Lines 41-42: Height is defined recursively: 1 for this node, plus the taller of the two subtree heights. A leaf gives 1 + max(0, 0) = 1. The demo tree's longest path is 50, 30, 40, 35, so height prints 4.", he: "שורות 41 עד 42: הגובה מוגדר רקורסיבית: 1 לצומת הזה, ועוד הגבוה מבין גבהי שני תת-העצים. עלה נותן 1 + max(0, 0) = 1. המסלול הארוך ביותר בעץ ההדגמה הוא 50, 30, 40, 35, ולכן הגובה מודפס 4." },
      { en: "Lines 44-46: The demo inserts 50 first, which becomes the root and roughly splits the value range, then 30 and 70 as its children, and so on. Insertion order determines tree shape: the first value inserted is always the root, which is why a middle value first gives a balanced tree.", he: "שורות 44 עד 46: ההדגמה מכניסה 50 קודם, שנעשה השורש ובערך מחלק את טווח הערכים, אחר כך 30 ו-70 כילדיו, וכן הלאה. סדר ההכנסה קובע את צורת העץ: הערך הראשון שמוכנס הוא תמיד השורש, ולכן ערך אמצעי קודם נותן עץ מאוזן." },
      { en: "Lines 48-49: The printed results confirm the traces: 35 found in 4 steps, 99 absent after 3, height 4 for 8 values. A balanced tree of 8 nodes needs height about 3 to 4, so this shape is healthy and searches are O(log n) here.", he: "שורות 48 עד 49: התוצאות המודפסות מאשרות את המעקבים: 35 נמצא ב-4 צעדים, 99 חסר אחרי 3, גובה 4 ל-8 ערכים. עץ מאוזן של 8 צמתים צריך גובה בערך 3 עד 4, ולכן הצורה הזו בריאה וחיפושים הם O(log n) כאן." },
      { en: "Lines 51-56: The degenerate case: inserting 1 through 8 in sorted order sends every new value to the right, building a line of height 8, and searching for 8 walks all 8 nodes. Same code, same correctness, O(n) instead of O(log n), purely because of insertion order. This is why real tree structures self-balance.", he: "שורות 51 עד 56: המקרה המנוון: הכנסת 1 עד 8 בסדר ממוין שולחת כל ערך חדש ימינה, בונה קו בגובה 8, וחיפוש 8 הולך על כל 8 הצמתים. אותו קוד, אותה נכונות, O(n) במקום O(log n), רק בגלל סדר ההכנסה. לכן מבני עצים אמיתיים מאזנים את עצמם." },
    ]
  },
  {
    id: "tree-traversals",
    title: { en: "Tree traversals: inorder, preorder, postorder", he: "סיורי עצים: inorder, preorder, postorder" },
    level: "advanced",
    description: {
      en: "A traversal is a systematic way to visit every node of a tree exactly once, in a defined order. Searching a binary search tree follows one path and ignores most nodes; a traversal is for when you need all of them: printing the contents, copying the tree, deleting it, evaluating an expression stored as a tree, or converting the tree back into a list. There are three classic orders, and they differ only in when the node itself is visited relative to its children. Inorder visits the left subtree, then the node, then the right subtree. On a binary search tree, whose rule puts smaller values left and larger values right, inorder produces the values in sorted order, which is the standard way to extract sorted data from a BST and a good correctness check after insertions. Preorder visits the node first, then left, then right. Because the root comes first and each subtree follows, preorder is the order you would use to copy or serialize a tree: reading the values in preorder and re-inserting them rebuilds the same shape. Postorder visits left, then right, then the node last. Children are processed before their parent, which suits deleting a tree node by node, computing sizes or heights bottom-up, and evaluating expression trees, where operands must be known before the operator above them can be applied. All three are naturally recursive, mirroring the definition that a tree is a node plus two smaller trees: traverse the left subtree, traverse the right subtree, and place the visit to the node before, between, or after those two calls. Each traversal visits n nodes and does constant work per node, so all three cost O(n) time, plus O(height) stack space for the recursion, which is O(log n) on a balanced tree and O(n) on a degenerate line, the same caveat as the previous lesson. A fourth order, level order, visits breadth-first using a queue, level by level from the root, and belongs with the graph search ideas later in this track. The common beginner confusion is mixing up which order gives sorted output: it is inorder, and only because of the BST ordering rule; on a general binary tree without that rule, inorder is just an order, not sorted. Choose the traversal by asking one question: must the parent be handled before its children, after them, or between them? The answer names the traversal.",
      he: "סיור (traversal) הוא דרך שיטתית לבקר בכל צומת של עץ בדיוק פעם אחת, בסדר מוגדר. חיפוש בעץ חיפוש בינארי עוקב אחרי מסלול יחיד ומתעלם מרוב הצמתים; סיור הוא למקרה שצריך את כולם: הדפסת התוכן, העתקת העץ, מחיקתו, חישוב ביטוי ששמור כעץ, או המרת העץ בחזרה לרשימה. יש שלושה סדרים קלאסיים, והם שונים רק במועד שבו הצומת עצמו מבוקר ביחס לילדיו. Inorder מבקר בתת-העץ השמאלי, אחר כך בצומת, אחר כך בתת-העץ הימני. על עץ חיפוש בינארי, שהכלל שלו שם ערכים קטנים שמאלה וגדולים ימינה, inorder מפיק את הערכים בסדר ממוין, וזו הדרך הסטנדרטית לחלץ נתונים ממוינים מ-BST ובדיקת נכונות טובה אחרי הכנסות. Preorder מבקר בצומת קודם, אחר כך שמאלה, אחר כך ימינה. מכיוון שהשורש בא קודם וכל תת-עץ אחריו, preorder הוא הסדר שבו תשתמשו להעתיק או לסדרל עץ (serialize, להפוך אותו לרצף שאפשר לשמור): קריאת הערכים ב-preorder והכנסתם מחדש בונה את אותה צורה. Postorder מבקר שמאלה, אחר כך ימינה, אחר כך בצומת אחרון. ילדים מעובדים לפני ההורה שלהם, מה שמתאים למחיקת עץ צומת אחרי צומת, לחישוב גדלים או גבהים מלמטה למעלה, ולחישוב עצי ביטויים, שם אופרנדים חייבים להיות ידועים לפני שהאופרטור מעליהם יכול להיות מיושם. שלושתם רקורסיביים באופן טבעי, ומשקפים את ההגדרה שעץ הוא צומת ועוד שני עצים קטנים יותר: מסיירים בתת-העץ השמאלי, מסיירים בתת-העץ הימני, ושמים את הביקור בצומת לפני, בין, או אחרי שתי הקריאות האלה. כל סיור מבקר ב-n צמתים ועושה עבודה קבועה לכל צומת, ולכן שלושתם עולים O(n) זמן, ועוד O(height) מקום במחסנית לרקורסיה, שהוא O(log n) על עץ מאוזן ו-O(n) על קו מנוון, אותה הסתייגות כמו בשיעור הקודם. סדר רביעי, level order, מבקר לרוחב בעזרת תור, רמה אחרי רמה מהשורש, ושייך לרעיונות חיפוש הגרפים בהמשך המסלול. הבלבול הנפוץ של מתחילים הוא לערבב איזה סדר נותן פלט ממוין: זה inorder, ורק בגלל כלל הסדר של BST; על עץ בינארי כללי בלי הכלל הזה, inorder הוא סתם סדר, לא ממוין. בחרו את הסיור על ידי שאלת שאלה אחת: האם ההורה חייב להיות מטופל לפני ילדיו, אחריהם, או ביניהם? התשובה מציינת את הסיור."
    },
    language: "Python",
    code: `# The three classic traversals: same recursion, different visit moment.

class Node:
    def __init__(self, value):
        self.value = value
        self.left = None
        self.right = None

class BST:
    def __init__(self):
        self.root = None

    def insert(self, value):
        self.root = self._insert(self.root, value)

    def _insert(self, node, value):
        if node is None:
            return Node(value)
        if value < node.value:
            node.left = self._insert(node.left, value)
        elif value > node.value:
            node.right = self._insert(node.right, value)
        return node

    def inorder(self, node=None, out=None):     # left, node, right = sorted
        if out is None: node, out = self.root, []
        if node:
            self.inorder(node.left, out)
            out.append(node.value)
            self.inorder(node.right, out)
        return out

    def preorder(self, node=None, out=None):    # node, left, right
        if out is None: node, out = self.root, []
        if node:
            out.append(node.value)
            self.preorder(node.left, out)
            self.preorder(node.right, out)
        return out

    def postorder(self, node=None, out=None):   # left, right, node
        if out is None: node, out = self.root, []
        if node:
            self.postorder(node.left, out)
            self.postorder(node.right, out)
            out.append(node.value)
        return out

tree = BST()
for v in [50, 30, 70, 20, 40, 60, 80, 35]:
    tree.insert(v)

print("inorder   (sorted):", tree.inorder())
print("preorder  (root first):", tree.preorder())
print("postorder (root last): ", tree.postorder())`,
    output: `inorder   (sorted): [20, 30, 35, 40, 50, 60, 70, 80]
preorder  (root first): [50, 30, 20, 40, 35, 70, 60, 80]
postorder (root last):  [20, 35, 40, 30, 60, 80, 70, 50]`,
    exercise: {
      en: "Add a count() method using a traversal, and a sum_values() method. Then insert the preorder output into a fresh BST in order and verify with preorder() that the rebuilt tree has the same shape, explaining why inorder alone could not rebuild the shape.",
      he: "הוסיפו מתודת count() בעזרת סיור, ומתודת sum_values(). אחר כך הכניסו את פלט ה-preorder ל-BST חדש לפי הסדר ואמתו בעזרת preorder() שלעץ שנבנה מחדש יש אותה צורה, תוך הסבר למה inorder לבדו לא יכול לבנות מחדש את הצורה."
    },
    steps: [
      { en: "Line 1: The comment states the lesson's one idea: the three traversals share identical recursive structure and differ only in the moment the node's own value is recorded.", he: "שורה 1: ההערה אומרת את הרעיון האחד של השיעור: שלושת הסיורים חולקים מבנה רקורסיבי זהה ושונים רק ברגע שבו ערך הצומת עצמו נרשם." },
      { en: "Lines 3-23: Node and BST insert are carried over from the previous lesson unchanged, so this lesson is self-contained. If insert is unclear, revisit the previous lesson; nothing new is introduced in these lines.", he: "שורות 3 עד 23: המחלקה Node והכנסת BST מועברות מהשיעור הקודם בלי שינוי, כדי שהשיעור הזה יהיה עצמאי. אם ההכנסה לא ברורה, חזרו לשיעור הקודם; שום דבר חדש לא מוצג בשורות האלה." },
      { en: "Line 25: inorder is defined with node and out defaulting to None. out is the accumulator list that collects values in visit order; passing it down through recursion avoids building and concatenating many small lists.", he: "שורה 25: המתודה inorder מוגדרת עם node ו-out שברירת המחדל שלהם None. המשתנה out הוא רשימת הצבירה שאוספת ערכים בסדר הביקור; העברתו למטה ברקורסיה מונעת בנייה ושרשור של רשימות קטנות רבות." },
      { en: "Line 26: On the outermost call, out is None, so node becomes the root and out becomes a fresh empty list. Recursive calls pass both explicitly, so this initialization happens exactly once. Using None as the default instead of [] avoids Python's mutable-default-argument trap, where one list would be shared across calls.", he: "שורה 26: בקריאה החיצונית ביותר, out הוא None, ולכן node נעשה השורש ו-out נעשה רשימה ריקה חדשה. קריאות רקורסיביות מעבירות את שניהם במפורש, ולכן האתחול הזה קורה בדיוק פעם אחת. שימוש ב-None כברירת מחדל במקום [] מונע את מלכודת הארגומנט המשתנה של Python, שבה רשימה אחת הייתה משותפת בין קריאות." },
      { en: "Lines 27-30: The inorder pattern: recurse left, append this node's value, recurse right. The if node check is the base case; an empty subtree contributes nothing. Because smaller values live left and larger right, values land in out in sorted order.", he: "שורות 27 עד 30: דפוס ה-inorder: רקורסיה שמאלה, הוספת ערך הצומת הזה, רקורסיה ימינה. הבדיקה if node היא מקרה הבסיס; תת-עץ ריק לא תורם כלום. מכיוון שערכים קטנים חיים שמאלה וגדולים ימינה, ערכים נוחתים ב-out בסדר ממוין." },
      { en: "Line 31: The filled out list returns to the caller. Recursive inner calls also return it, but those returns are ignored; the shared list itself carries the result.", he: "שורה 31: רשימת out המלאה חוזרת לקורא. קריאות פנימיות רקורסיביות גם מחזירות אותה, אבל ההחזרות האלה מתעלמים מהן; הרשימה המשותפת עצמה נושאת את התוצאה." },
      { en: "Lines 33-39: preorder is identical except out.append moved before both recursive calls: node, left, right. The root, 50, is therefore recorded first, then the entire left subtree, then the right. That parent-before-children property is what makes preorder suitable for copying a tree.", he: "שורות 33 עד 39: המתודה preorder זהה חוץ מכך ש-out.append זז לפני שתי הקריאות הרקורסיביות: צומת, שמאל, ימין. השורש, 50, נרשם לכן קודם, אחר כך כל תת-העץ השמאלי, אחר כך הימני. תכונת ההורה-לפני-הילדים הזו היא מה שהופך את preorder למתאים להעתקת עץ." },
      { en: "Lines 41-47: postorder moves out.append after both recursive calls: left, right, node. The root, 50, is recorded last, and every node appears after all its descendants, which is exactly what deletion and bottom-up computation need.", he: "שורות 41 עד 47: המתודה postorder מזיזה את out.append אחרי שתי הקריאות הרקורסיביות: שמאל, ימין, צומת. השורש, 50, נרשם אחרון, וכל צומת מופיע אחרי כל צאצאיו, וזה בדיוק מה שמחיקה וחישוב מלמטה למעלה צריכים." },
      { en: "Lines 49-51: The same demo tree as the previous lesson is built: root 50, left subtree rooted at 30 containing 20, 40 and 35, right subtree rooted at 70 containing 60 and 80. Keep this picture in mind while reading the three outputs.", he: "שורות 49 עד 51: אותו עץ הדגמה כמו בשיעור הקודם נבנה: שורש 50, תת-עץ שמאלי ששורשו 30 ומכיל 20, 40 ו-35, תת-עץ ימני ששורשו 70 ומכיל 60 ו-80. שמרו את התמונה הזו בראש בזמן קריאת שלושת הפלטים." },
      { en: "Line 53: Inorder prints [20, 30, 35, 40, 50, 60, 70, 80], perfectly sorted, although values were inserted in scrambled order. Numeric trace of the left subtree: inorder(30) visits 20, then 30, then inorder(40), which visits 35, then 40. The BST rule plus inorder equals sorting, which is also why building a BST and traversing it is a legitimate, if rarely optimal, sorting method.", he: "שורה 53: ה-inorder מדפיס [20, 30, 35, 40, 50, 60, 70, 80], ממוין לגמרי, למרות שערכים הוכנסו בסדר מעורבב. מעקב מספרי של תת-העץ השמאלי: inorder(30) מבקר ב-20, אחר כך 30, אחר כך inorder(40), שמבקר ב-35, אחר כך 40. כלל ה-BST ועוד inorder שווה מיון, ולכן גם בניית BST וסיור בו היא שיטת מיון לגיטימית, אם כי לעיתים רחוקות אופטימלית." },
      { en: "Line 54: Preorder prints [50, 30, 20, 40, 35, 70, 60, 80]. Read it as instructions: 50 is the root; 30 starts the left subtree; 20, 40, 35 complete it; 70 starts the right. Inserting this sequence into an empty BST rebuilds the identical tree, which the exercise asks you to verify.", he: "שורה 54: ה-preorder מדפיס [50, 30, 20, 40, 35, 70, 60, 80]. קראו אותו כהוראות: 50 הוא השורש; 30 מתחיל את תת-העץ השמאלי; 20, 40, 35 משלימים אותו; 70 מתחיל את הימני. הכנסת הרצף הזה ל-BST ריק בונה מחדש את העץ הזהה, מה שהתרגיל מבקש לאמת." },
      { en: "Line 55: Postorder prints [20, 35, 40, 30, 60, 80, 70, 50], root last. Every subtree's root appears after its descendants: 40 after 35, 30 after 20 and 40, 70 after 60 and 80. If these were folders to delete, deleting in this order never orphans a child.", he: "שורה 55: ה-postorder מדפיס [20, 35, 40, 30, 60, 80, 70, 50], שורש אחרון. שורש כל תת-עץ מופיע אחרי צאצאיו: 40 אחרי 35, 30 אחרי 20 ו-40, 70 אחרי 60 ו-80. אם אלה היו תיקיות למחיקה, מחיקה בסדר הזה לעולם לא מייתמת ילד." },
    ]
  },
  {
    id: "heap-priority-queue",
    title: { en: "Heaps and priority queues with heapq", he: "Heap ותור עדיפויות עם heapq" },
    level: "advanced",
    description: {
      en: "A heap is a structure that keeps the smallest item, in a min-heap, or the largest, in a max-heap, instantly available at the top, without keeping all items fully sorted. That weaker promise is the point: full sorting costs O(n log n) and must be redone as items arrive, while a heap maintains just enough order that the extreme item is always known, and adding or removing an item costs O(log n). The main application is the priority queue, a queue where items are served by urgency rather than arrival order: the most urgent task, the earliest scheduled event, the sickest patient goes first, and new items can arrive at any time and take their correct place. Schedulers, Dijkstra's shortest-path algorithm later in this track, and top-k problems, finding the k largest or smallest items in a huge stream without sorting everything, all run on priority queues. How a heap works: picture a binary tree that is complete, meaning levels fill left to right with no gaps, and heap-ordered, meaning every parent is smaller than its children in a min-heap. The smallest item must therefore be the root. In practice the tree is stored in a plain list, level by level, so the children of the item at index i live at indices 2i+1 and 2i+2, and the parent of index i lives at (i-1)//2. No pointers are needed; arithmetic replaces them. Pushing appends the item at the end and then bubbles it up, swapping with its parent while it is smaller, at most O(log n) swaps because the tree height is logarithmic. Popping removes the root, moves the last item to the top, and bubbles it down, swapping with its smaller child until order is restored. Peeking at the top is O(1): it is simply list[0]. Python's heapq module implements a min-heap on a regular list with heappush, heappop and heapify, where heapify converts an existing list into a heap in O(n). Two traps deserve attention. First, the internal list is heap-ordered, not sorted; only index 0 is guaranteed smallest, and printing the list and expecting sorted order is a classic confusion. Second, when items are tuples like (priority, task), Python compares the second element when priorities tie, which crashes if tasks are dicts or other uncomparable objects; the standard defense is a tie-breaker counter as the middle element, which also makes equal priorities come out in arrival order. For a max-heap in Python, push negative priorities. Use a heap when you repeatedly need the extreme item from a changing collection. Do not use it when you need arbitrary search, deletion from the middle, or full sorted order; a sorted list or balanced tree fits those better.",
      he: "Heap הוא מבנה ששומר את הפריט הקטן ביותר, ב-min-heap, או הגדול ביותר, ב-max-heap, זמין מיד בראש, בלי לשמור את כל הפריטים ממוינים לגמרי. ההבטחה החלשה הזו היא הנקודה: מיון מלא עולה O(n log n) וחייב להיעשות מחדש ככל שפריטים מגיעים, בעוד heap שומר בדיוק מספיק סדר כדי שהפריט הקיצוני תמיד ידוע, והוספה או הסרה של פריט עולה O(log n). היישום המרכזי הוא תור עדיפויות (priority queue), תור שבו פריטים מטופלים לפי דחיפות ולא לפי סדר הגעה: המשימה הדחופה ביותר, האירוע המתוזמן המוקדם ביותר, המטופל החולה ביותר הולך קודם, ופריטים חדשים יכולים להגיע בכל זמן ולקחת את מקומם הנכון. מתזמנים, אלגוריתם הנתיב הקצר ביותר של Dijkstra בהמשך המסלול, ובעיות top-k, מציאת k הפריטים הגדולים או הקטנים ביותר בזרם ענק בלי למיין הכול, כולם רצים על תורי עדיפויות. איך heap עובד: דמיינו עץ בינארי שלם (complete), כלומר רמות מתמלאות משמאל לימין בלי חורים, ומסודר כ-heap, כלומר כל הורה קטן מילדיו ב-min-heap. הפריט הקטן ביותר חייב לכן להיות השורש. בפועל העץ נשמר ברשימה רגילה, רמה אחרי רמה, ולכן הילדים של הפריט באינדקס i חיים באינדקסים 2i+1 ו-2i+2, וההורה של אינדקס i חי ב-(i-1)//2. לא צריך מצביעים; חשבון מחליף אותם. דחיפה מוסיפה את הפריט בסוף ואז מעלה אותו בבועות, בהחלפה עם ההורה שלו כל עוד הוא קטן יותר, לכל היותר O(log n) החלפות כי גובה העץ לוגריתמי. הוצאה מסירה את השורש, מזיזה את הפריט האחרון לראש, ומורידה אותו בבועות, בהחלפה עם הילד הקטן יותר עד שהסדר משוחזר. הצצה לראש היא O(1): זה פשוט list[0]. המודול heapq של Python מממש min-heap על רשימה רגילה עם heappush, heappop ו-heapify, כאשר heapify ממיר רשימה קיימת ל-heap ב-O(n). שתי מלכודות ראויות לתשומת לב. ראשית, הרשימה הפנימית מסודרת כ-heap, לא ממוינת; רק אינדקס 0 מובטח כקטן ביותר, והדפסת הרשימה וציפייה לסדר ממוין היא בלבול קלאסי. שנית, כשפריטים הם tuples כמו (priority, task), Python משווה את האיבר השני כשעדיפויות שוות, מה שקורס אם משימות הן dicts או אובייקטים אחרים שלא ניתנים להשוואה; ההגנה הסטנדרטית היא מונה לשבירת שוויון כאיבר האמצעי, שגם גורם לעדיפויות שוות לצאת בסדר הגעה. ל-max-heap ב-Python, דוחפים עדיפויות שליליות. השתמשו ב-heap כשאתם צריכים שוב ושוב את הפריט הקיצוני מאוסף משתנה. אל תשתמשו בו כשצריך חיפוש שרירותי, מחיקה מהאמצע, או סדר ממוין מלא; רשימה ממוינת או עץ מאוזן מתאימים לאלה יותר."
    },
    language: "Python",
    code: `# heapq: a min-heap living inside a regular list.
import heapq
import itertools

# --- Priority queue: lower number = served first. ---
# Tuple shape: (priority, counter, task). The counter breaks ties so
# Python never tries to compare the task strings/dicts directly.
counter = itertools.count()
queue = []
def schedule(priority, task):
    heapq.heappush(queue, (priority, next(counter), task))

schedule(3, "water the plants")
schedule(1, "fix production bug")
schedule(2, "answer emails")
schedule(1, "pay the invoice")       # same priority as the bug fix
schedule(5, "organize desk")

print("next up (peek, O(1)):", queue[0][2])
while queue:
    priority, _, task = heapq.heappop(queue)   # O(log n) each
    print(f"  [{priority}] {task}")

# --- Top-k of a stream without sorting everything. ---
scores = [88, 42, 97, 65, 97, 71, 100, 58, 83, 91]
print("3 largest:", heapq.nlargest(3, scores))
print("3 smallest:", heapq.nsmallest(3, scores))

# Manual version: keep a min-heap of size k; its top is the k-th best.
def top_k(stream, k):
    heap = []
    for value in stream:
        if len(heap) < k:
            heapq.heappush(heap, value)
        elif value > heap[0]:        # beats the current k-th best
            heapq.heapreplace(heap, value)
    return sorted(heap, reverse=True)

print("top 4 via heap:", top_k(scores, 4))

# --- Max-heap trick: negate the priority. ---
max_heap = []
for value in [10, 40, 20, 30]:
    heapq.heappush(max_heap, -value)
print("max first:", -heapq.heappop(max_heap), -heapq.heappop(max_heap))

# heapify turns an existing list into a heap in O(n).
data = [5, 1, 8, 3, 9, 2]
heapq.heapify(data)
print("heapified list:", data, "| minimum at [0]:", data[0])
print("note: the list itself is NOT sorted, only heap-ordered")`,
    output: `next up (peek, O(1)): fix production bug
  [1] fix production bug
  [1] pay the invoice
  [2] answer emails
  [3] water the plants
  [5] organize desk
3 largest: [100, 97, 97]
3 smallest: [42, 58, 65]
top 4 via heap: [100, 97, 97, 91]
max first: 40 30
heapified list: [1, 3, 2, 5, 9, 8] | minimum at [0]: 1
note: the list itself is NOT sorted, only heap-ordered`,
    exercise: { en: "Simulate a hospital triage queue: patients arrive with (severity, name) where lower severity number means more urgent, some arrive while others are being treated. Process everyone in the right order using heapq, then adapt the code so that within equal severity, earlier arrivals go first, and prove it with a test.", he: "סמלצו תור מיון בבית חולים: מטופלים מגיעים עם (severity, name) כשמספר חומרה נמוך יותר אומר דחוף יותר, וחלק מגיעים בזמן שאחרים מטופלים. טפלו בכולם בסדר הנכון בעזרת heapq, ואז התאימו את הקוד כך שבתוך חומרה שווה, מי שהגיע קודם נכנס קודם, והוכיחו זאת בבדיקה." },
    steps: [
      { en: "Line 1: The comment names the tool and its home: heapq, a min-heap living inside a regular list. The list is yours; heapq functions maintain the heap order inside it.", he: "שורה 1: ההערה מציינת את הכלי וביתו: heapq, min-heap שחי בתוך רשימה רגילה. הרשימה שלכם; פונקציות heapq מתחזקות את סדר ה-heap בתוכה." },
      { en: "Lines 2-3: heapq provides the heap operations, and itertools provides count(), an endless counter 0, 1, 2, ... used as the tie-breaker. Both are standard library.", he: "שורות 2 עד 3: המודול heapq מספק את פעולות ה-heap, ו-itertools מספק את count(), מונה אינסופי 0, 1, 2, ... שמשמש כשובר שוויון. שניהם מהספרייה הסטנדרטית." },
      { en: "Lines 5-7: The comments define the priority convention, lower number served first, and the tuple shape (priority, counter, task). Tuples compare element by element, so priority decides, counter breaks ties, and task is never compared.", he: "שורות 5 עד 7: ההערות מגדירות את מוסכמת העדיפות, מספר נמוך מטופל קודם, ואת צורת ה-tuple שהיא (priority, counter, task). Tuples מושווים איבר אחרי איבר, ולכן עדיפות מחליטה, מונה שובר שוויונות, ומשימה אף פעם לא מושווית." },
      { en: "Lines 8-11: counter starts at 0, queue is the empty list that will hold the heap, and schedule wraps heappush: it builds the tuple with the next counter value and pushes it, bubbling it up to its correct level in O(log n).", he: "שורות 8 עד 11: המונה counter מתחיל ב-0, התור queue הוא הרשימה הריקה שתחזיק את ה-heap, והפונקציה schedule עוטפת את heappush: היא בונה את ה-tuple עם ערך המונה הבא ודוחפת אותו, תוך העלאתו בבועות לרמה הנכונה ב-O(log n)." },
      { en: "Lines 13-17: Five tasks are scheduled in scrambled priority order: 3, 1, 2, 1, 5. The two priority-1 tasks, 'fix production bug' and 'pay the invoice', receive counters 1 and 3 respectively, so the bug fix, scheduled earlier, will come out first among equals.", he: "שורות 13 עד 17: חמש משימות מתוזמנות בסדר עדיפות מעורבב: 3, 1, 2, 1, 5. שתי משימות העדיפות 1, 'fix production bug' ו-'pay the invoice', מקבלות מונים 1 ו-3 בהתאמה, ולכן תיקון הבאג, שתוזמן קודם, ייצא ראשון בין שווים." },
      { en: "Line 19: queue[0] peeks at the most urgent task without removing it, in O(1). The [2] selects the task text from the tuple. Peeking is how a scheduler asks 'what is next' before committing to run it.", he: "שורה 19: הביטוי queue[0] מציץ במשימה הדחופה ביותר בלי להסיר אותה, ב-O(1). האינדקס [2] בוחר את טקסט המשימה מה-tuple. הצצה היא הדרך שבה מתזמן שואל 'מה הבא' לפני התחייבות להריץ אותו." },
      { en: "Lines 20-22: Repeated heappop drains the queue in priority order: 1 bug, 1 invoice, 2 emails, 3 plants, 5 desk. Each pop removes the root and bubbles the replacement down in O(log n). Draining a heap completely yields sorted order; that procedure is heapsort.", he: "שורות 20 עד 22: הוצאות heappop חוזרות מרוקנות את התור בסדר עדיפות: 1 באג, 1 חשבונית, 2 אימיילים, 3 צמחים, 5 שולחן. כל הוצאה מסירה את השורש ומורידה את המחליף בבועות ב-O(log n). ריקון heap לגמרי מניב סדר ממוין; ההליך הזה הוא heapsort." },
      { en: "Lines 24-27: nlargest and nsmallest answer top-k questions directly: the 3 largest scores are [100, 97, 97], the 3 smallest [42, 58, 65]. Internally they choose between sorting and a size-k heap depending on k and n, so you get the right strategy without writing it.", he: "שורות 24 עד 27: הפונקציות nlargest ו-nsmallest עונות על שאלות top-k ישירות: 3 הציונים הגדולים ביותר הם [100, 97, 97], 3 הקטנים ביותר [42, 58, 65]. פנימית הן בוחרות בין מיון ל-heap בגודל k לפי k ו-n, ולכן מקבלים את האסטרטגיה הנכונה בלי לכתוב אותה." },
      { en: "Lines 29-31: top_k shows the manual streaming version. heap will hold only the k best values seen so far, as a min-heap, so heap[0] is the weakest of the current top k, the threshold a new value must beat.", he: "שורות 29 עד 31: הפונקציה top_k מראה את גרסת הזרם הידנית. המשתנה heap יחזיק רק את k הערכים הטובים ביותר שנראו עד כה, כ-min-heap, ולכן heap[0] הוא החלש מבין ה-top k הנוכחיים, הסף שערך חדש חייב לנצח." },
      { en: "Lines 32-37: Each streamed value either fills the heap while it has fewer than k items, or, if it beats heap[0], replaces that weakest item via heapreplace, which pops and pushes in one O(log k) operation. Values that do not beat the threshold are discarded immediately, so memory stays O(k) even for an endless stream.", he: "שורות 32 עד 37: כל ערך בזרם או ממלא את ה-heap כל עוד יש בו פחות מ-k פריטים, או, אם הוא מנצח את heap[0], מחליף את הפריט החלש הזה בעזרת heapreplace, שמוציא ודוחף בפעולה אחת של O(log k). ערכים שלא מנצחים את הסף נזרקים מיד, ולכן הזיכרון נשאר O(k) גם לזרם אינסופי." },
      { en: "Lines 38-39: The surviving heap is sorted descending for presentation. Numeric trace for top 4 of the scores: the heap ends holding 91, 97, 97, 100, and sorted reverse gives [100, 97, 97, 91], matching the output.", he: "שורות 38 עד 39: ה-heap ששרד ממוין יורד להצגה. מעקב מספרי עבור top 4 של הציונים: ה-heap מסיים מחזיק 91, 97, 97, 100, ומיון הפוך נותן [100, 97, 97, 91], בהתאם לפלט." },
      { en: "Lines 40-45: The max-heap trick: push negative values into the min-heap, so the smallest negative, -40, corresponds to the largest original, 40, and pops first. Negating on the way out restores the original values, 40 then 30.", he: "שורות 40 עד 45: טריק ה-max-heap: דוחפים ערכים שליליים ל-min-heap, ולכן השלילי הקטן ביותר, -40, מתאים למקורי הגדול ביותר, 40, ויוצא קודם. שלילה בדרך החוצה משחזרת את הערכים המקוריים, 40 ואז 30." },
      { en: "Lines 47-50: heapify rearranges an existing list into heap order in place, in O(n), faster than pushing items one by one. The result [1, 3, 2, 5, 9, 8] has 1 at index 0, and every parent is smaller than its children, 3 before 5 and 9, 2 before 8, but the list as a whole is not sorted.", he: "שורות 47 עד 50: הפונקציה heapify מסדרת מחדש רשימה קיימת לסדר heap במקום, ב-O(n), מהר יותר מדחיפת פריטים אחד אחד. לתוצאה [1, 3, 2, 5, 9, 8] יש 1 באינדקס 0, וכל הורה קטן מילדיו, 3 לפני 5 ו-9, 2 לפני 8, אבל הרשימה כולה אינה ממוינת." },
      { en: "Line 51: The final printed note is the warning to carry away: heap-ordered is not sorted. Only the top is guaranteed; for full order you must pop repeatedly or sort.", he: "שורה 51: ההערה המודפסת האחרונה היא האזהרה לקחת הלאה: מסודר כ-heap אינו ממוין. רק הראש מובטח; לסדר מלא חייבים להוציא שוב ושוב או למיין." },
    ]
  },
  {
    id: "graphs-bfs-dfs",
    title: { en: "Graphs and breadth-first search (BFS)", he: "גרפים וחיפוש לרוחב (BFS)" },
    level: "advanced",
    description: {
      en: "A graph is a model of things and the connections between them. The things are called nodes or vertices, and the connections are called edges. People and friendships, cities and roads, web pages and links, tasks and their dependencies are all graphs. An edge may be undirected, meaning the connection works both ways like a friendship, or directed, meaning it has a direction like a one-way street or a 'follows' relation. The standard way to store a graph in code is an adjacency list: a dict mapping each node to the list of its neighbors, the nodes directly connected to it. An undirected edge is stored twice, once in each endpoint's list. The alternative, an adjacency matrix, is a grid with a cell for every pair of nodes; it answers 'are these two connected' instantly but costs O(V^2) memory, where V is the number of vertices, which is wasteful when edges are sparse, meaning each node connects to only a few others, as in most real graphs. An adjacency list costs O(V + E) memory, where E is the number of edges, and iterating a node's neighbors is direct. This lesson's algorithm is breadth-first search, BFS, which explores a graph level by level from a starting node: first the start, then all its neighbors at distance 1, then their unvisited neighbors at distance 2, and so on, like ripples spreading in a pond. It works with a queue, the first-in-first-out structure from the queue lesson: nodes waiting to be explored sit in the queue, and because they are processed in arrival order, closer nodes are always explored before farther ones. That property makes BFS find shortest paths in unweighted graphs, where every edge counts as one step: the first time BFS reaches a node, it has arrived by a path with the fewest edges. Recording each node's parent, the node it was first reached from, lets you reconstruct that shortest path by walking parents backwards. The ingredient that makes it correct and efficient is the visited set, remembering which nodes have already been discovered. Without it, cycles, paths that loop back to earlier nodes, would make the search revisit nodes forever. Marking nodes visited when they enter the queue, not when they leave it, prevents the same node being enqueued by several neighbors. BFS visits each node once and examines each edge once, so it costs O(V + E) time. Use BFS for shortest paths in unweighted graphs, for exploring by distance layers, and for checking reachability. When edges have different costs, like road lengths, BFS no longer gives cheapest paths; that needs Dijkstra's algorithm, later in this track. The next lesson covers the other classic exploration order, depth-first search.",
      he: "גרף הוא מודל של דברים והקשרים ביניהם. הדברים נקראים צמתים או קודקודים (vertices), והקשרים נקראים קשתות (edges). אנשים וחברויות, ערים וכבישים, דפי אינטרנט וקישורים, משימות והתלויות שלהן כולם גרפים. קשת יכולה להיות לא מכוונת, כלומר הקשר עובד בשני הכיוונים כמו חברות, או מכוונת, כלומר יש לה כיוון כמו רחוב חד-סטרי או יחס 'עוקב'. הדרך הסטנדרטית לשמור גרף בקוד היא רשימת שכנים (adjacency list): dict שממפה כל צומת לרשימת שכניו, הצמתים המחוברים אליו ישירות. קשת לא מכוונת נשמרת פעמיים, פעם ברשימה של כל קצה. החלופה, מטריצת שכנות, היא רשת עם תא לכל זוג צמתים; היא עונה על 'האם שני אלה מחוברים' מיד אבל עולה O(V^2) זיכרון, כאשר V הוא מספר הקודקודים, מה שמבזבז כשהקשתות דלילות, כלומר כל צומת מתחבר רק למעטים אחרים, כמו ברוב הגרפים האמיתיים. רשימת שכנים עולה O(V + E) זיכרון, כאשר E הוא מספר הקשתות, ומעבר על שכני צומת הוא ישיר. האלגוריתם של השיעור הזה הוא חיפוש לרוחב, BFS, שחוקר גרף רמה אחרי רמה מצומת התחלה: קודם ההתחלה, אחר כך כל שכניו במרחק 1, אחר כך שכניהם שלא בוקרו במרחק 2, וכן הלאה, כמו אדוות שמתפשטות בבריכה. הוא עובד עם תור, מבנה ראשון-נכנס-ראשון-יוצא משיעור התור: צמתים שמחכים להיחקר יושבים בתור, ומכיוון שהם מעובדים לפי סדר הגעה, צמתים קרובים תמיד נחקרים לפני רחוקים. התכונה הזו גורמת ל-BFS למצוא נתיבים קצרים ביותר בגרפים לא משוקללים, שבהם כל קשת נספרת כצעד אחד: בפעם הראשונה ש-BFS מגיע לצומת, הוא הגיע בנתיב עם הכי מעט קשתות. רישום ההורה של כל צומת, הצומת שממנו הגיעו אליו לראשונה, מאפשר לשחזר את הנתיב הקצר ביותר על ידי הליכה על ההורים אחורה. המרכיב שהופך אותו לנכון ויעיל הוא קבוצת visited, שזוכרת אילו צמתים כבר התגלו. בלעדיה, מעגלים, נתיבים שחוזרים לצמתים מוקדמים, היו גורמים לחיפוש לבקר צמתים שוב לנצח. סימון צמתים כמבוקרים כשהם נכנסים לתור, לא כשהם יוצאים ממנו, מונע מאותו צומת להיכנס לתור מכמה שכנים. החיפוש BFS מבקר בכל צומת פעם אחת ובוחן כל קשת פעם אחת, ולכן הוא עולה O(V + E) זמן. השתמשו ב-BFS לנתיבים קצרים ביותר בגרפים לא משוקללים, לחקר לפי שכבות מרחק, ולבדיקת נגישות. כשלקשתות יש עלויות שונות, כמו אורכי כבישים, BFS כבר לא נותן נתיבים זולים ביותר; זה צריך את אלגוריתם Dijkstra, בהמשך המסלול. השיעור הבא מכסה את סדר החקר הקלאסי השני, חיפוש לעומק."
    },
    language: "Python",
    code: `# Graphs as adjacency lists: dict of node -> list of neighbors.
from collections import deque

# Undirected friendship graph (each edge stored both ways).
graph = {
    "ana": ["ben", "cy"],
    "ben": ["ana", "dan", "eli"],
    "cy":  ["ana", "fay"],
    "dan": ["ben"],
    "eli": ["ben", "fay"],
    "fay": ["cy", "eli"],
    "gil": [],                      # isolated node: no friends yet
}

def bfs(start):
    # Level-by-level using a queue; also records distance + parent.
    visited = {start}
    distance = {start: 0}
    parent = {start: None}
    queue = deque([start])
    order = []
    while queue:
        node = queue.popleft()
        order.append(node)
        for neighbor in graph[node]:
            if neighbor not in visited:
                visited.add(neighbor)          # mark on ENQUEUE
                distance[neighbor] = distance[node] + 1
                parent[neighbor] = node
                queue.append(neighbor)
    return order, distance, parent

def shortest_path(start, goal):
    _, _, parent = bfs(start)
    if goal not in parent:
        return None                            # unreachable
    path, node = [], goal
    while node is not None:                    # walk parents backwards
        path.append(node)
        node = parent[node]
    return list(reversed(path))

order, distance, _ = bfs("ana")
print("BFS order from ana:", order)
print("distances from ana:", distance)
print("shortest ana -> fay:", shortest_path("ana", "fay"))
print("shortest ana -> gil:", shortest_path("ana", "gil"))`,
    output: `BFS order from ana: ['ana', 'ben', 'cy', 'dan', 'eli', 'fay']
distances from ana: {'ana': 0, 'ben': 1, 'cy': 1, 'dan': 2, 'eli': 2, 'fay': 2}
shortest ana -> fay: ['ana', 'cy', 'fay']
shortest ana -> gil: None`,
    exercise: {
      en: "Model a small maze as a graph where cells are (row, col) tuples and neighbors are open adjacent cells. Use BFS to find the shortest path from entrance to exit, print the path length, and make sure walls and unreachable exits are handled.",
      he: "מדלו מבוך קטן כגרף שבו תאים הם tuples של (row, col) ושכנים הם תאים סמוכים פתוחים. השתמשו ב-BFS כדי למצוא את הנתיב הקצר ביותר מהכניסה ליציאה, הדפיסו את אורך הנתיב, וודאו שקירות ויציאות בלתי נגישות מטופלים."
    },
    steps: [
      { en: "Line 1: The comment names the representation: adjacency list, a dict from each node to its neighbors. Everything in this lesson reads neighbors through graph[node], never through a matrix.", he: "שורה 1: ההערה מציינת את הייצוג: רשימת שכנים, dict מכל צומת לשכניו. כל דבר בשיעור הזה קורא שכנים דרך graph[node], לעולם לא דרך מטריצה." },
      { en: "Line 2: deque is imported because BFS needs a queue with O(1) removal from the front. A list with pop(0) would make BFS quadratic, the exact trap from the queue lesson.", he: "שורה 2: ה-deque מיובא כי BFS צריך תור עם הסרה מהחזית ב-O(1). רשימה עם pop(0) הייתה הופכת את BFS לריבועי, בדיוק המלכודת משיעור התור." },
      { en: "Lines 4-13: The friendship graph is undirected, so each friendship appears in both people's lists: ana lists ben, and ben lists ana. gil has an empty neighbor list, an isolated node with no edges, included on purpose to test unreachable handling.", he: "שורות 4 עד 13: גרף החברות לא מכוון, ולכן כל חברות מופיעה ברשימות של שני האנשים: ana רושמת את ben, ו-ben רושם את ana. ל-gil יש רשימת שכנים ריקה, צומת מבודד בלי קשתות, שנכלל בכוונה כדי לבדוק טיפול בבלתי נגיש." },
      { en: "Lines 15-16: bfs takes a start node and will return three things: the visit order, the distance of each reached node, and each node's parent. The comment states the method: level by level, using a queue.", he: "שורות 15 עד 16: הפונקציה bfs לוקחת צומת התחלה ותחזיר שלושה דברים: סדר הביקור, המרחק של כל צומת שהושג, וההורה של כל צומת. ההערה אומרת את השיטה: רמה אחרי רמה, בעזרת תור." },
      { en: "Lines 17-21: Initialization: the start node is already visited, its distance is 0, its parent is None, and it sits alone in the queue waiting to be explored. order starts empty and will record nodes as they are processed.", he: "שורות 17 עד 21: אתחול: צומת ההתחלה כבר מבוקר, המרחק שלו 0, ההורה שלו None, והוא יושב לבדו בתור ומחכה להיחקר. הרשימה order מתחילה ריקה ותתעד צמתים כשהם מעובדים." },
      { en: "Lines 22-24: While the queue is not empty, popleft removes the front node, the one that has waited longest and is therefore closest to the start, and appends it to order. This FIFO discipline is what guarantees level-by-level exploration.", he: "שורות 22 עד 24: כל עוד התור לא ריק, popleft מסיר את הצומת הקדמי, זה שחיכה הכי הרבה ולכן הקרוב ביותר להתחלה, ומוסיף אותו ל-order. משמעת ה-FIFO הזו היא מה שמבטיח חקר רמה אחרי רמה." },
      { en: "Lines 25-26: Every neighbor of the current node is examined, but only unvisited neighbors are acted on. Already-visited neighbors are skipped, which is how cycles, like ana-ben-eli-fay-cy-ana, fail to loop forever.", he: "שורות 25 עד 26: כל שכן של הצומת הנוכחי נבחן, אבל רק על שכנים שלא בוקרו פועלים. שכנים שכבר בוקרו מדולגים, וכך מעגלים, כמו ana-ben-eli-fay-cy-ana, נכשלים בלולאה לנצח." },
      { en: "Lines 27-30: A newly discovered neighbor is marked visited immediately, at enqueue time, its distance is set to the current node's distance plus one edge, its parent is recorded as the current node, and it joins the back of the queue. Marking now, rather than at dequeue time, prevents another node from discovering and enqueueing it again in the meantime.", he: "שורות 27 עד 30: שכן שהתגלה עכשיו מסומן כמבוקר מיד, בזמן ההכנסה לתור, המרחק שלו נקבע למרחק הצומת הנוכחי ועוד קשת אחת, ההורה שלו נרשם כצומת הנוכחי, והוא מצטרף לסוף התור. סימון עכשיו, ולא בזמן ההוצאה, מונע מצומת אחר לגלות ולהכניס אותו שוב בינתיים." },
      { en: "Line 31: When the queue empties, every reachable node has been processed, and the three records return together. Unreached nodes, like gil, simply do not appear in distance or parent.", he: "שורה 31: כשהתור מתרוקן, כל צומת נגיש עובד, ושלושת הרישומים חוזרים יחד. צמתים שלא הושגו, כמו gil, פשוט לא מופיעים ב-distance או ב-parent." },
      { en: "Lines 33-36: shortest_path runs BFS from start and keeps only the parent map. If goal is not in parent, it was never reached, so None returns: there is no path, as with gil.", he: "שורות 33 עד 36: הפונקציה shortest_path מריצה BFS מההתחלה ושומרת רק את מפת ההורים. אם goal לא ב-parent, מעולם לא הושג, ולכן מוחזר None: אין נתיב, כמו עם gil." },
      { en: "Lines 37-41: Otherwise the path is reconstructed backwards: start at goal, follow parent pointers to the start, collecting nodes, then reverse the list. Trace for ana to fay: parent[fay] is cy, parent[cy] is ana, parent[ana] is None, so collected [fay, cy, ana] reverses to [ana, cy, fay], a shortest path of 2 edges.", he: "שורות 37 עד 41: אחרת הנתיב משוחזר אחורה: מתחילים ב-goal, עוקבים אחרי מצביעי הורה להתחלה, אוספים צמתים, ואז הופכים את הרשימה. מעקב עבור ana ל-fay: parent[fay] הוא cy, parent[cy] הוא ana, parent[ana] הוא None, ולכן האוסף [fay, cy, ana] מתהפך ל-[ana, cy, fay], נתיב קצר ביותר של 2 קשתות." },
      { en: "Lines 43-45: BFS from ana prints order [ana, ben, cy, dan, eli, fay] and distances showing ben and cy at distance 1, dan, eli and fay at distance 2. Notice fay is distance 2 via cy, even though a longer route ana-ben-eli-fay also exists; BFS found the short one first by construction.", he: "שורות 43 עד 45: החיפוש BFS מ-ana מדפיס סדר [ana, ben, cy, dan, eli, fay] ומרחקים שמראים את ben ו-cy במרחק 1, ואת dan, eli ו-fay במרחק 2. שימו לב ש-fay במרחק 2 דרך cy, למרות שגם מסלול ארוך יותר ana-ben-eli-fay קיים; BFS מצא את הקצר קודם לפי בנייתו." },
      { en: "Lines 46-47: The two shortest-path queries print [ana, cy, fay] and None for gil. Together they show both outcomes a path query must handle: a route, and a proof of unreachability.", he: "שורות 46 עד 47: שתי שאילתות הנתיב הקצר ביותר מדפיסות [ana, cy, fay] ו-None עבור gil. יחד הן מראות את שתי התוצאות ששאילתת נתיב חייבת לטפל בהן: מסלול, והוכחת אי-נגישות." },
    ]
  },
  {
    id: "dfs-components",
    title: { en: "Depth-first search (DFS) and connected components", he: "חיפוש לעומק (DFS) ורכיבי קשירות" },
    level: "advanced",
    description: {
      en: "Depth-first search, DFS, is the other classic way to explore a graph, and it is breadth-first search with one change: instead of a queue, use a stack. Where BFS spreads level by level like ripples, DFS dives: from the start it follows one neighbor, then that neighbor's neighbor, going as deep as possible until it hits a dead end or an already visited node, then it backtracks, retreats to the most recent branching point, and tries the next unexplored neighbor. Backtracking means undoing the last step of exploration when a path is exhausted, and the stack is what remembers where to retreat to. The last-in-first-out order of the stack is exactly what produces the diving behavior: the most recently discovered node is explored next. DFS can be written with an explicit stack, as in this lesson, or with recursion, where the call stack plays the same role; the recursive form is shorter, the explicit form avoids recursion-depth limits on huge graphs. Like BFS, DFS needs a visited set to avoid looping forever on cycles, and it costs O(V + E) time, visiting each node once and examining each edge once. What DFS does not give you is shortest paths: it may reach a node by a long winding route first, so distances from DFS are meaningless. What it gives instead is structure. It is the natural tool for checking connectivity, detecting cycles, exploring mazes and game states with backtracking, and topological ordering, arranging tasks so dependencies come first, which is built from DFS finishing order. This lesson's second idea is connected components. In an undirected graph, a connected component is a maximal group of nodes that can all reach each other, with no edges to outside the group. A graph may consist of several components, like separate islands, plus isolated nodes as components of one. Finding them is a simple outer loop around any traversal: keep a global seen set, and for every node not yet seen, run BFS or DFS from it; everything that traversal reaches is one component, and marking those nodes seen ensures each component is reported exactly once. Components answer practical questions: which users form separate communities, which parts of a network are cut off, whether a map is one region or several. Choose BFS when distance matters, DFS when depth, structure or backtracking matters, and remember that both are the same skeleton with a different waiting-line discipline: queue for breadth, stack for depth.",
      he: "חיפוש לעומק, DFS, הוא הדרך הקלאסית השנייה לחקור גרף, והוא חיפוש לרוחב עם שינוי אחד: במקום תור, משתמשים במחסנית. איפה ש-BFS מתפשט רמה אחרי רמה כמו אדוות, DFS צולל: מההתחלה הוא עוקב אחרי שכן אחד, אחר כך שכן של השכן הזה, הולך עמוק ככל האפשר עד שהוא פוגע במבוי סתום או בצומת שכבר בוקר, ואז הוא חוזר לאחור (backtracking), נסוג לנקודת ההתפצלות האחרונה, ומנסה את השכן הבא שלא נחקר. חזרה לאחור פירושה ביטול צעד החקר האחרון כשנתיב מוצא, והמחסנית היא מה שזוכר לאן לסגת. סדר אחרון-נכנס-ראשון-יוצא של המחסנית הוא בדיוק מה שמפיק את התנהגות הצלילה: הצומת שהתגלה לאחרונה נחקר הבא. אפשר לכתוב DFS עם מחסנית מפורשת, כמו בשיעור הזה, או עם רקורסיה, שם מחסנית הקריאות משחקת אותו תפקיד; הצורה הרקורסיבית קצרה יותר, הצורה המפורשת מונעת גבולות עומק רקורסיה בגרפים ענקיים. כמו BFS, גם DFS צריך קבוצת visited כדי להימנע מלולאה לנצח על מעגלים, והוא עולה O(V + E) זמן, בביקור בכל צומת פעם אחת ובחינת כל קשת פעם אחת. מה ש-DFS לא נותן הוא נתיבים קצרים ביותר: הוא עלול להגיע לצומת בנתיב ארוך ומתפתל קודם, ולכן מרחקים מ-DFS חסרי משמעות. מה שהוא נותן במקום הוא מבנה. הוא הכלי הטבעי לבדיקת קשירות, לזיהוי מעגלים, לחקר מבוכים ומצבי משחק עם חזרה לאחור, ולמיון טופולוגי, סידור משימות כך שתלויות באות קודם, שנבנה מסדר הסיום של DFS. הרעיון השני של השיעור הוא רכיבי קשירות (connected components). בגרף לא מכוון, רכיב קשירות הוא קבוצה מרבית של צמתים שכולם יכולים להגיע זה לזה, בלי קשתות החוצה מהקבוצה. גרף יכול להיות מורכב מכמה רכיבים, כמו איים נפרדים, ועוד צמתים מבודדים כרכיבים של אחד. מציאתם היא לולאה חיצונית פשוטה סביב כל סיור: שומרים קבוצת seen גלובלית, ולכל צומת שעוד לא נראה, מריצים BFS או DFS ממנו; כל מה שהסיור הזה מגיע אליו הוא רכיב אחד, וסימון הצמתים האלה כנראים מבטיח שכל רכיב מדווח בדיוק פעם אחת. רכיבים עונים על שאלות מעשיות: אילו משתמשים יוצרים קהילות נפרדות, אילו חלקי רשת מנותקים, האם מפה היא אזור אחד או כמה. בחרו BFS כשמרחק חשוב, DFS כשעומק, מבנה או חזרה לאחור חשובים, וזכרו ששניהם אותו שלד עם משמעת שורת המתנה שונה: תור לרוחב, מחסנית לעומק."
    },
    language: "Python",
    code: `# DFS: dive deep with a stack. Components: restart from unseen nodes.
from collections import deque

graph = {
    "ana": ["ben", "cy"],
    "ben": ["ana", "dan", "eli"],
    "cy":  ["ana", "fay"],
    "dan": ["ben"],
    "eli": ["ben", "fay"],
    "fay": ["cy", "eli"],
    "gil": [],                      # isolated node: its own component
}

def bfs(start):
    visited = {start}
    queue = deque([start])
    order = []
    while queue:
        node = queue.popleft()
        order.append(node)
        for neighbor in graph[node]:
            if neighbor not in visited:
                visited.add(neighbor)
                queue.append(neighbor)
    return order

def dfs(start):
    # Depth-first with an explicit stack (recursion works too).
    visited = set()
    stack = [start]
    order = []
    while stack:
        node = stack.pop()
        if node in visited:
            continue
        visited.add(node)
        order.append(node)
        # Push neighbors reversed so they pop in listed order.
        for neighbor in reversed(graph[node]):
            if neighbor not in visited:
                stack.append(neighbor)
    return order

print("DFS order from ana:", dfs("ana"))

# Connected components: BFS/DFS from every unvisited node.
def components():
    seen, result = set(), []
    for node in graph:
        if node not in seen:
            comp = bfs(node)
            seen.update(comp)
            result.append(comp)
    return result

print("connected components:", components())`,
    output: `DFS order from ana: ['ana', 'ben', 'dan', 'eli', 'fay', 'cy']
connected components: [['ana', 'ben', 'cy', 'dan', 'eli', 'fay'], ['gil']]`,
    exercise: {
      en: "Rewrite dfs recursively, with a visited set passed along, and confirm it visits the same set of nodes as the stack version, even if the order differs. Then add a second isolated pair of connected nodes to the graph and predict the components before running.",
      he: "שכתבו את dfs רקורסיבית, עם קבוצת visited שמועברת הלאה, ואשרו שהיא מבקרת באותה קבוצת צמתים כמו גרסת המחסנית, גם אם הסדר שונה. אחר כך הוסיפו זוג מבודד שני של צמתים מחוברים לגרף וחזו את הרכיבים לפני ההרצה."
    },
    steps: [
      { en: "Lines 1-2: The comment previews both halves: DFS with a stack, and connected components by restarting traversal from unseen nodes. The graph is the same friendship graph as the BFS lesson, so orders can be compared directly.", he: "שורות 1 עד 2: ההערה מציגה מראש את שני החצאים: DFS עם מחסנית, ורכיבי קשירות על ידי הפעלת סיור מחדש מצמתים שלא נראו. הגרף הוא אותו גרף חברות כמו בשיעור BFS, ולכן אפשר להשוות סדרים ישירות." },
      { en: "Lines 4-12: The adjacency list again, including gil with no neighbors. gil will matter at the end: it forms a component by itself, which a single traversal from ana would never discover.", he: "שורות 4 עד 12: רשימת השכנים שוב, כולל gil בלי שכנים. ה-gil יהיה חשוב בסוף: הוא יוצר רכיב בפני עצמו, שסיור יחיד מ-ana לעולם לא היה מגלה." },
      { en: "Lines 14-25: bfs from the previous lesson, trimmed to return only the visit order. It is reused here as the component-finding engine; DFS would work equally well for that job, because components only need reachability, not distances.", he: "שורות 14 עד 25: הפונקציה bfs מהשיעור הקודם, מקוצצת להחזיר רק את סדר הביקור. היא בשימוש חוזר כאן כמנוע מציאת הרכיבים; גם DFS היה עובד באותה מידה לעבודה הזו, כי רכיבים צריכים רק נגישות, לא מרחקים." },
      { en: "Lines 27-31: dfs initializes an empty visited set, a stack holding just the start node, and an empty order list. Compare with BFS: queue replaced by stack is the entire algorithmic difference.", he: "שורות 27 עד 31: הפונקציה dfs מאתחלת קבוצת visited ריקה, מחסנית שמחזיקה רק את צומת ההתחלה, ורשימת order ריקה. השוו ל-BFS: החלפת תור במחסנית היא כל ההבדל האלגוריתמי." },
      { en: "Lines 32-33: While the stack is not empty, pop removes the top node, the most recently pushed one. That last-in-first-out choice is what makes the search dive instead of spread.", he: "שורות 32 עד 33: כל עוד המחסנית לא ריקה, pop מסיר את הצומת העליון, זה שנדחף לאחרונה. בחירת אחרון-נכנס-ראשון-יוצא הזו היא מה שגורם לחיפוש לצלול במקום להתפשט." },
      { en: "Lines 34-37: If the popped node was already visited, skip it with continue. This check is needed because a node can be pushed by several neighbors before being popped. Otherwise mark it visited and record it in order; this is the moment of the visit.", he: "שורות 34 עד 37: אם הצומת שהוצא כבר בוקר, מדלגים עליו עם continue. הבדיקה הזו נחוצה כי צומת יכול להידחף על ידי כמה שכנים לפני שהוא מוצא. אחרת מסמנים אותו כמבוקר ורושמים אותו ב-order; זה רגע הביקור." },
      { en: "Lines 38-41: Neighbors are pushed in reversed order so that they pop in their listed order, a cosmetic choice that makes the output deterministic and easier to trace. Only unvisited neighbors are pushed, although the visited check at pop time remains as a safety net.", he: "שורות 38 עד 41: שכנים נדחפים בסדר הפוך כדי שייצאו בסדר הרשום שלהם, בחירה קוסמטית שהופכת את הפלט לקביע וקל יותר למעקב. רק שכנים שלא בוקרו נדחפים, למרות שבדיקת ה-visited בזמן ההוצאה נשארת כרשת ביטחון." },
      { en: "Line 42: When the stack empties, every reachable node has been visited and order returns. Unreachable nodes are absent, exactly as in BFS.", he: "שורה 42: כשהמחסנית מתרוקנת, כל צומת נגיש בוקר ו-order מוחזר. צמתים בלתי נגישים חסרים, בדיוק כמו ב-BFS." },
      { en: "Line 44: DFS from ana prints [ana, ben, dan, eli, fay, cy]. Numeric trace: ana pushes cy then ben (reversed), ben pops first and pushes eli then dan, dan pops as a dead end, eli pops and pushes fay, fay pops and pushes cy, cy pops last. Compare with BFS order [ana, ben, cy, dan, eli, fay]: DFS reached dan, distance 2, before cy, distance 1, proving DFS order is not by distance.", he: "שורה 44: החיפוש DFS מ-ana מדפיס [ana, ben, dan, eli, fay, cy]. מעקב מספרי: ana דוחפת cy ואז ben (הפוך), ben יוצא קודם ודוחף eli ואז dan, dan יוצא כמבוי סתום, eli יוצא ודוחף fay, fay יוצא ודוחף cy, cy יוצא אחרון. השוו לסדר BFS שהוא [ana, ben, cy, dan, eli, fay]: ה-DFS הגיע ל-dan, מרחק 2, לפני cy, מרחק 1, ומוכיח שסדר DFS אינו לפי מרחק." },
      { en: "Lines 46-48: components sets up seen, the global set of nodes already assigned to a component, and result, the list of components found. The outer loop examines every node in the graph, including isolated ones a single traversal would miss.", he: "שורות 46 עד 48: הפונקציה components מכינה את seen, הקבוצה הגלובלית של צמתים שכבר שויכו לרכיב, ואת result, רשימת הרכיבים שנמצאו. הלולאה החיצונית בוחנת כל צומת בגרף, כולל מבודדים שסיור יחיד היה מפספס." },
      { en: "Lines 49-54: For each node not yet seen, BFS from it collects its entire component, those nodes are marked seen so they are never processed again, and the component is appended. Nodes already seen are skipped because their component was already reported.", he: "שורות 49 עד 54: לכל צומת שעוד לא נראה, BFS ממנו אוסף את כל הרכיב שלו, הצמתים האלה מסומנים כנראים כדי שלעולם לא יעובדו שוב, והרכיב נוסף. צמתים שכבר נראו מדולגים כי הרכיב שלהם כבר דווח." },
      { en: "Line 56: The output shows two components: the six connected friends, and [gil] alone. That is the complete connectivity picture of the graph, obtained by two traversals total, with each node visited once overall.", he: "שורה 56: הפלט מראה שני רכיבים: ששת החברים המחוברים, ו-[gil] לבדו. זו תמונת הקשירות המלאה של הגרף, שהושגה בשני סיורים בסך הכול, כשכל צומת מבוקר פעם אחת בסך הכול." },
    ]
  },
  {
    id: "dijkstra-dynamic-programming",
    title: { en: "Dijkstra: cheapest paths in weighted graphs", he: "Dijkstra: נתיבים זולים ביותר בגרפים משוקללים" },
    level: "expert",
    description: {
      en: "Dijkstra's algorithm finds the cheapest path from a start node to every other node in a graph whose edges have weights. A weighted graph is one where each edge carries a cost, such as a road's length, a flight's price, or a connection's delay, and the cost of a path is the sum of its edge weights. The problem it solves is that breadth-first search, from earlier in this track, only counts edges; with weights, the path with fewest edges may be the most expensive, so BFS answers the wrong question. The naive alternative, trying every possible path, explodes combinatorially. Dijkstra's idea is greedy, meaning it repeatedly makes the locally best choice and commits to it: maintain for each node the best known distance from the start, initially infinity except the start at 0. Repeatedly pick the unsettled node with the smallest known distance and settle it, declaring its distance final. The justification is the key insight: any alternative path to that node would have to leave the settled region through a node whose known distance is at least as large, and then add non-negative edge weights, so it cannot beat the current distance. Then relax its outgoing edges: relaxing an edge means checking whether going through the settled node gives the neighbor a shorter distance than previously known, and updating it if so. A priority queue, the heap from earlier in this track, supplies the smallest-distance unsettled node efficiently, giving O((V + E) log V) time overall. Recording each node's predecessor, the node it was reached from when its best distance was set, lets you reconstruct the cheapest path itself, not just its cost. The hard precondition is non-negative weights. With a negative edge, a later path could undercut a settled distance, the greedy commitment becomes wrong, and you need a different algorithm, Bellman-Ford, which tolerates negative edges. Also note the graph here is directed: edges go one way, as roads with one-way streets or flights do; undirected weighted graphs are handled by storing each edge in both directions. Use Dijkstra for routing, navigation, network delays, and any cheapest-path question with non-negative costs. Do not use it when all weights are equal, where plain BFS is simpler and faster, or when negative weights appear. Implementation detail worth knowing: instead of updating a node's priority inside the heap, which heapq cannot do, push a new entry whenever a distance improves and skip stale entries when they pop, checking against the settled set. That lazy deletion trick appears in the code.",
      he: "אלגוריתם Dijkstra מוצא את הנתיב הזול ביותר מצומת התחלה לכל צומת אחר בגרף שהקשתות שלו בעלות משקלים. גרף משוקלל הוא גרף שבו כל קשת נושאת עלות, כמו אורך כביש, מחיר טיסה, או עיכוב של חיבור, ועלות נתיב היא סכום משקלי הקשתות שלו. הבעיה שהוא פותר היא שחיפוש לרוחב, מתחילת המסלול, סופר רק קשתות; עם משקלים, הנתיב עם הכי מעט קשתות עלול להיות היקר ביותר, ולכן BFS עונה על השאלה הלא נכונה. החלופה הנאיבית, ניסיון כל נתיב אפשרי, מתפוצצת קומבינטורית. הרעיון של Dijkstra הוא חמדני (greedy), כלומר הוא עושה שוב ושוב את הבחירה המקומית הטובה ביותר ומתחייב לה: שומרים לכל צומת את המרחק הידוע הטוב ביותר מההתחלה, בתחילה אינסוף חוץ מההתחלה ב-0. שוב ושוב בוחרים את הצומת הלא מיושב עם המרחק הידוע הקטן ביותר ומיישבים אותו, מכריזים שהמרחק שלו סופי. ההצדקה היא התובנה המרכזית: כל נתיב חלופי לצומת הזה יצטרך לעזוב את האזור המיושב דרך צומת שהמרחק הידוע שלו לפחות באותו גודל, ואז להוסיף משקלי קשתות אי-שליליים, ולכן הוא לא יכול לנצח את המרחק הנוכחי. אחר כך מרפים את הקשתות היוצאות שלו: הרפיית קשת פירושה בדיקה אם מעבר דרך הצומת המיושב נותן לשכן מרחק קצר יותר ממה שהיה ידוע קודם, ועדכונו אם כן. תור עדיפויות, ה-heap מתחילת המסלול, מספק את הצומת הלא מיושב עם המרחק הקטן ביותר ביעילות, ונותן זמן O((V + E) log V) בסך הכול. רישום הקודם של כל צומת, הצומת שממנו הגיעו אליו כשמרחקו הטוב ביותר נקבע, מאפשר לשחזר את הנתיב הזול ביותר עצמו, לא רק את עלותו. תנאי הקדם הנוקשה הוא משקלים אי-שליליים. עם קשת שלילית, נתיב מאוחר יכול לחתוך מתחת למרחק מיושב, ההתחייבות החמדנית נעשית שגויה, וצריך אלגוריתם אחר, Bellman-Ford, שסובל קשתות שליליות. שימו לב גם שהגרף כאן מכוון: קשתות הולכות בכיוון אחד, כמו כבישים עם רחובות חד-סטריים או טיסות; גרפים משוקללים לא מכוונים מטופלים על ידי שמירת כל קשת בשני הכיוונים. השתמשו ב-Dijkstra לניתוב, ניווט, עיכובי רשת, וכל שאלת נתיב זול ביותר עם עלויות אי-שליליות. אל תשתמשו בו כשכל המשקלים שווים, שם BFS רגיל פשוט ומהיר יותר, או כשמופיעים משקלים שליליים. פרט מימוש ששווה לדעת: במקום לעדכן עדיפות של צומת בתוך ה-heap, מה ש-heapq לא יכול לעשות, דוחפים רשומה חדשה בכל פעם שמרחק משתפר ומדלגים על רשומות מיושנות כשהן יוצאות, בבדיקה מול קבוצת המיושבים. טריק המחיקה העצלה הזה מופיע בקוד."
    },
    language: "Python",
    code: `# Dijkstra: cheapest paths when edges have non-negative weights.
import heapq

# Weighted directed graph: node -> list of (neighbor, cost).
roads = {
    "A": [("B", 4), ("C", 2)],
    "B": [("C", 1), ("D", 5)],
    "C": [("D", 8), ("E", 10)],
    "D": [("E", 2), ("F", 6)],
    "E": [("F", 3)],
    "F": [],
}

def dijkstra(start):
    dist = {node: float("inf") for node in roads}
    prev = {}
    dist[start] = 0
    heap = [(0, start)]                # (distance, node) priority queue
    settled = set()
    while heap:
        d, node = heapq.heappop(heap)  # closest unsettled node
        if node in settled:
            continue                   # stale heap entry, skip it
        settled.add(node)              # d is now final for this node
        for neighbor, cost in roads[node]:
            new_dist = d + cost        # relax the edge node -> neighbor
            if new_dist < dist[neighbor]:
                dist[neighbor] = new_dist
                prev[neighbor] = node
                heapq.heappush(heap, (new_dist, neighbor))
    return dist, prev

dist, prev = dijkstra("A")
print("distances from A:", dist)

path, node = [], "F"
while node != "A":
    path.append(node)
    node = prev[node]
path.append("A")
print("cheapest A -> F:", " -> ".join(reversed(path)), "| cost", dist["F"])`,
    output: `distances from A: {'A': 0, 'B': 4, 'C': 2, 'D': 9, 'E': 11, 'F': 14}
cheapest A -> F: A -> B -> D -> E -> F | cost 14`,
    exercise: {
      en: "Add a road that makes a cheaper A to F route appear, rerun Dijkstra, and verify the new path and cost by hand. Then explain, with a tiny example, why a negative edge would break the settling argument.",
      he: "הוסיפו כביש שיוצר מסלול זול יותר מ-A ל-F, הריצו שוב את Dijkstra, ואמתו את הנתיב והעלות החדשים ידנית. אחר כך הסבירו, עם דוגמה זעירה, למה קשת שלילית הייתה שוברת את טיעון היישוב."
    },
    steps: [
      { en: "Line 1: The comment states the algorithm and its precondition together: cheapest paths, non-negative weights. If weights could be negative, this entire method would be invalid, not merely slower.", he: "שורה 1: ההערה אומרת את האלגוריתם ותנאי הקדם שלו יחד: נתיבים זולים ביותר, משקלים אי-שליליים. אם משקלים יכלו להיות שליליים, כל השיטה הזו הייתה לא תקפה, לא רק איטית יותר." },
      { en: "Line 2: heapq is imported because Dijkstra needs a priority queue ordered by distance. This is the heap lesson applied: repeatedly extract the smallest tentative distance.", he: "שורה 2: המודול heapq מיובא כי Dijkstra צריך תור עדיפויות מסודר לפי מרחק. זה שיעור ה-heap כשהוא מיושם: חילוץ חוזר של המרחק הזמני הקטן ביותר." },
      { en: "Lines 4-12: The weighted directed graph: each node maps to a list of (neighbor, cost) pairs. A to B costs 4 and A to C costs 2; there is no edge back from B to A unless listed. F has no outgoing edges, a destination only.", he: "שורות 4 עד 12: הגרף המכוון המשוקלל: כל צומת ממפה לרשימת זוגות (neighbor, cost). מ-A ל-B עולה 4 ומ-A ל-C עולה 2; אין קשת חזרה מ-B ל-A אלא אם היא רשומה. ל-F אין קשתות יוצאות, יעד בלבד." },
      { en: "Lines 13-16: dist starts at infinity for every node, meaning 'no path known yet', prev will record predecessors for path reconstruction, and the start node's distance is set to 0, the one distance known for certain.", he: "שורות 13 עד 16: המילון dist מתחיל באינסוף לכל צומת, כלומר 'עוד לא ידוע נתיב', prev יתעד קודמים לשחזור נתיב, ומרחק צומת ההתחלה נקבע ל-0, המרחק האחד שידוע בוודאות." },
      { en: "Lines 17-18: The heap starts with one entry, (0, start): distance first so tuples order by distance. settled starts empty; it will hold nodes whose final distance is proven.", he: "שורות 17 עד 18: ה-heap מתחיל עם רשומה אחת, (0, start): מרחק קודם כדי ש-tuples יסתדרו לפי מרחק. הקבוצה settled מתחילה ריקה; היא תחזיק צמתים שהמרחק הסופי שלהם מוכח." },
      { en: "Lines 19-20: While the heap has entries, pop the smallest distance d and its node. This node is the closest unsettled candidate, the greedy choice the algorithm commits to.", he: "שורות 19 עד 20: כל עוד ל-heap יש רשומות, מוציאים את המרחק הקטן ביותר d ואת הצומת שלו. הצומת הזה הוא המועמד הלא מיושב הקרוב ביותר, הבחירה החמדנית שהאלגוריתם מתחייב לה." },
      { en: "Lines 21-22: If the node is already settled, this heap entry is stale, left over from before a shorter distance was found, and it is skipped. This lazy deletion replaces the priority-update operation heapq does not provide.", he: "שורות 21 עד 22: אם הצומת כבר מיושב, רשומת ה-heap הזו מיושנת, שארית מלפני שנמצא מרחק קצר יותר, ומדלגים עליה. המחיקה העצלה הזו מחליפה את פעולת עדכון העדיפות ש-heapq לא מספק." },
      { en: "Lines 23-24: The node is settled: d is declared its final, cheapest distance from the start. The justification: every other unsettled node has known distance at least d, and edge weights are non-negative, so no detour can arrive cheaper.", he: "שורות 23 עד 24: הצומת מיושב: המרחק d מוכרז כמרחקו הסופי והזול ביותר מההתחלה. ההצדקה: לכל צומת לא מיושב אחר יש מרחק ידוע לפחות d, ומשקלי קשתות אי-שליליים, ולכן שום עיקוף לא יכול להגיע בזול יותר." },
      { en: "Lines 25-26: Each outgoing edge is relaxed: new_dist is the cost of reaching the neighbor through this settled node, d plus the edge cost. Relaxation is just comparing this candidate route against the best previously known.", he: "שורות 25 עד 26: כל קשת יוצאת מורפית: new_dist הוא עלות ההגעה לשכן דרך הצומת המיושב הזה, d ועוד עלות הקשת. הרפיה היא פשוט השוואת המסלול המועמד הזה מול הטוב ביותר שהיה ידוע קודם." },
      { en: "Lines 27-30: If the candidate improves the neighbor's known distance, dist updates, prev records that the best route now comes through this node, and a new heap entry is pushed with the improved distance. The old, worse entry remains in the heap and will be skipped as stale when it pops.", he: "שורות 27 עד 30: אם המועמד משפר את המרחק הידוע של השכן, dist מתעדכן, prev מתעד שהמסלול הטוב ביותר עכשיו עובר דרך הצומת הזה, ורשומת heap חדשה נדחפת עם המרחק המשופר. הרשומה הישנה והגרועה יותר נשארת ב-heap ותדולג כמיושנת כשתצא." },
      { en: "Line 31: When the heap empties, all reachable nodes are settled and dist and prev return together: cheapest costs, and the predecessor links needed to rebuild the routes.", he: "שורה 31: כשה-heap מתרוקן, כל הצמתים הנגישים מיושבים ו-dist ו-prev חוזרים יחד: העלויות הזולות ביותר, וקישורי הקודמים הדרושים לבניית המסלולים מחדש." },
      { en: "Lines 33-34: Running from A prints distances: B 4, C 2, D 9, E 11, F 14. Numeric trace of settling order: A (0) relaxes B to 4 and C to 2; C (2) settles next, relaxes D to 10 and E to 12; B (4) settles, offers C 5, no improvement, and D 9, an improvement; D (9) settles, relaxes E to 11 and F to 15; E (11) settles, relaxes F to 14; F (14) settles last.", he: "שורות 33 עד 34: הרצה מ-A מדפיסה מרחקים: B הוא 4, C הוא 2, D הוא 9, E הוא 11, F הוא 14. מעקב מספרי של סדר היישוב: A במרחק 0 מרפה את B ל-4 ואת C ל-2; C במרחק 2 מיושב הבא, מרפה את D ל-10 ואת E ל-12; B במרחק 4 מיושב, מציע ל-C את 5, בלי שיפור, ול-D את 9, שיפור; D במרחק 9 מיושב, מרפה את E ל-11 ואת F ל-15; E במרחק 11 מיושב, מרפה את F ל-14; F במרחק 14 מיושב אחרון." },
      { en: "Lines 36-41: The cheapest route to F is rebuilt by walking prev backwards: F came from E, E from D, D from B, B from A. Collected backwards and reversed, it prints A -> B -> D -> E -> F with cost 14. Note the route skips C entirely, although C was settled second; cheapest to F is not obliged to pass through the second-closest node.", he: "שורות 36 עד 41: המסלול הזול ביותר ל-F נבנה מחדש בהליכה על prev אחורה: F בא מ-E, E מ-D, D מ-B, B מ-A. נאסף אחורה ומופך, הוא מדפיס A -> B -> D -> E -> F בעלות 14. שימו לב שהמסלול מדלג על C לגמרי, למרות ש-C יושב שני; הזול ביותר ל-F לא חייב לעבור דרך הצומת השני בקרבתו." },
    ]
  },
  {
    id: "dynamic-programming",
    title: { en: "Dynamic programming: building answers from smaller answers", he: "תכנון דינמי: בניית תשובות מתשובות קטנות יותר" },
    level: "expert",
    description: {
      en: "Dynamic programming, DP for short, is a method for solving optimization and counting problems that are built from smaller versions of themselves. It applies when two properties hold. First, overlapping subproblems: the same smaller problem is needed many times, the disease you saw in naive Fibonacci. Second, optimal substructure: an optimal answer to the whole problem can be assembled from optimal answers to its parts, for example the cheapest way to make an amount uses the cheapest way to make a smaller amount plus one coin. When both hold, the strategy is to solve each subproblem exactly once, store its answer in a table, and build larger answers from stored smaller ones, never recomputing. Memoization, from earlier in this track, is the top-down form: recursion plus a cache, computing subproblems on demand. This lesson shows the bottom-up form: fill a table in increasing order, so that when you compute an entry, every smaller entry it depends on is already filled. The craft of DP is not the loops; it is the definition. Before coding, you must state precisely what each table entry means, in one sentence: dp[i] is the number of ways to reach step i, or dp[a] is the fewest coins that make amount a. Then write the transition, the rule expressing dp[i] through smaller entries, and the base cases, the smallest entries known directly. If the definition is vague, the code will be wrong in ways that are hard to debug; if it is precise, the code is almost a transcription. Climbing stairs is the counting example: to reach step i, your last move came from step i-1 with a single step or from step i-2 with a double step, so ways add. Coin change is the optimization example: for each amount, try every coin as the last coin used, and take the minimum over dp[amount - coin] + 1. Note that a greedy strategy, always taking the largest coin, fails for some coin systems, while DP examines all options through the table and is guaranteed optimal. Costs are typically table size times work per entry: coin change is O(amount x number of coins) time and O(amount) memory, sometimes reducible when transitions only look back a fixed distance, as climbing stairs keeps just two variables. Use DP when a problem asks for an optimum or a count, decomposes into overlapping smaller problems, and the state, the information needed to describe a subproblem, is small enough to tabulate. Do not use it when subproblems do not overlap, where plain recursion or divide and conquer is right, or when the state space explodes, where no table can hold it. The discipline to carry away: define the state in one sentence, write the transition, set the base cases, then fill in order.",
      he: "תכנון דינמי, בקיצור DP, הוא שיטה לפתור בעיות אופטימיזציה וספירה שבנויות מגרסאות קטנות יותר של עצמן. הוא חל כששתי תכונות מתקיימות. ראשית, תת-בעיות חופפות: אותה בעיה קטנה נדרשת פעמים רבות, המחלה שראיתם ב-Fibonacci נאיבי. שנית, מבנה אופטימלי (optimal substructure): תשובה אופטימלית לבעיה כולה יכולה להיות מורכבת מתשובות אופטימליות לחלקיה, למשל הדרך הזולה ביותר ליצור סכום משתמשת בדרך הזולה ביותר ליצור סכום קטן יותר ועוד מטבע אחד. כששניהם מתקיימים, האסטרטגיה היא לפתור כל תת-בעיה בדיוק פעם אחת, לשמור את תשובתה בטבלה, ולבנות תשובות גדולות יותר מקטנות שמורות, בלי לחשב מחדש לעולם. Memoization, מתחילת המסלול, הוא הצורה מלמעלה-למטה: רקורסיה ועוד מטמון, חישוב תת-בעיות לפי דרישה. השיעור הזה מראה את הצורה מלמטה-למעלה: מילוי טבלה בסדר עולה, כך שכשמחשבים רשומה, כל רשומה קטנה יותר שהיא תלויה בה כבר מלאה. המלאכה של DP אינה הלולאות; היא ההגדרה. לפני הקוד, חייבים לומר במדויק מה כל רשומת טבלה אומרת, במשפט אחד: dp[i] הוא מספר הדרכים להגיע למדרגה i, או dp[a] הוא מספר המטבעות המועט ביותר שיוצר סכום a. אחר כך כותבים את המעבר (transition), הכלל שמבטא את dp[i] דרך רשומות קטנות יותר, ואת מקרי הבסיס, הרשומות הקטנות ביותר שידועות ישירות. אם ההגדרה מעורפלת, הקוד יהיה שגוי בדרכים שקשה לדבג; אם היא מדויקת, הקוד הוא כמעט תמלול. טיפוס מדרגות הוא דוגמת הספירה: כדי להגיע למדרגה i, המהלך האחרון שלכם בא ממדרגה i-1 בצעד יחיד או ממדרגה i-2 בצעד כפול, ולכן הדרכים מתחברות. החזרת מטבעות היא דוגמת האופטימיזציה: לכל סכום, מנסים כל מטבע כמטבע האחרון ששימש, ולוקחים את המינימום על פני dp[amount - coin] + 1. שימו לב שאסטרטגיה חמדנית, תמיד לקחת את המטבע הגדול ביותר, נכשלת למערכות מטבעות מסוימות, בעוד DP בוחן את כל האפשרויות דרך הטבלה ומובטח אופטימלי. העלויות הן בדרך כלל גודל טבלה כפול עבודה לרשומה: החזרת מטבעות היא O(amount x number of coins) זמן ו-O(amount) זיכרון, לפעמים ניתן לצמצום כשהמעברים מסתכלים אחורה רק מרחק קבוע, כמו שטיפוס מדרגות שומר רק שני משתנים. השתמשו ב-DP כשבעיה שואלת על אופטימום או ספירה, מתפרקת לתת-בעיות חופפות קטנות יותר, והמצב (state), המידע הדרוש לתיאור תת-בעיה, קטן מספיק לטבלה. אל תשתמשו בו כשבעיות לא חופפות, שם רקורסיה רגילה או הפרד ומשול נכונים, או כשמרחב המצבים מתפוצץ, שם שום טבלה לא יכולה להחזיק אותו. המשמעת לקחת הלאה: הגדירו את המצב במשפט אחד, כתבו את המעבר, קבעו את מקרי הבסיס, ואז מלאו לפי הסדר."
    },
    language: "Python",
    code: `# Dynamic programming: solve each subproblem once, build up.

# --- DP 1: climbing stairs (1 or 2 steps at a time).
def climb_stairs(n):
    # dp[i] = number of ways to reach step i.
    # Transition: dp[i] = dp[i-1] + dp[i-2] (last move was 1 or 2 steps).
    if n <= 2:
        return n
    prev2, prev1 = 1, 2                # keep only the last two values
    for _ in range(3, n + 1):
        prev2, prev1 = prev1, prev1 + prev2
    return prev1

print("ways to climb 10 stairs:", climb_stairs(10))

# --- DP 2: fewest coins for an amount.
def min_coins(coins, amount):
    # dp[a] = fewest coins that make amount a (inf = impossible so far).
    dp = [float("inf")] * (amount + 1)
    dp[0] = 0                          # zero coins make amount zero
    for a in range(1, amount + 1):
        for coin in coins:
            if coin <= a:
                dp[a] = min(dp[a], dp[a - coin] + 1)
    return dp[amount] if dp[amount] != float("inf") else -1

print("min coins for 11 with [1, 2, 5]:", min_coins([1, 2, 5], 11))
print("min coins for 3 with [2]:", min_coins([2], 3), "(impossible)")`,
    output: `ways to climb 10 stairs: 89
min coins for 11 with [1, 2, 5]: 3
min coins for 3 with [2]: -1 (impossible)`,
    exercise: {
      en: "Extend min_coins to also return which coins were used, by storing a choice array alongside dp. Then solve climbing stairs where you may take 1, 2 or 3 steps, stating dp[i] in one sentence before coding.",
      he: "הרחיבו את min_coins כך שיחזיר גם אילו מטבעות שימשו, על ידי שמירת מערך בחירות לצד dp. אחר כך פתרו טיפוס מדרגות שבו מותר לקחת 1, 2 או 3 צעדים, תוך אמירת dp[i] במשפט אחד לפני הקוד."
    },
    steps: [
      { en: "Line 1: The comment is the method in one line: each subproblem solved once, larger answers built from stored smaller ones. Both examples below follow it, one counting, one optimizing.", he: "שורה 1: ההערה היא השיטה בשורה אחת: כל תת-בעיה נפתרת פעם אחת, תשובות גדולות נבנות מקטנות שמורות. שתי הדוגמאות למטה עוקבות אחריה, אחת סופרת, אחת ממטבת." },
      { en: "Lines 3-6: climb_stairs is introduced with its state definition and transition written as comments before code. dp[i] means ways to reach step i, and the last move into step i came from i-1 or i-2, so dp[i] = dp[i-1] + dp[i-2]. Writing this first is the discipline the lesson teaches.", he: "שורות 3 עד 6: הפונקציה climb_stairs מוצגת עם הגדרת המצב והמעבר שלה כתובים כהערות לפני הקוד. הביטוי dp[i] אומר דרכים להגיע למדרגה i, והמהלך האחרון למדרגה i בא מ-i-1 או מ-i-2, ולכן dp[i] = dp[i-1] + dp[i-2]. כתיבת זה קודם היא המשמעת שהשיעור מלמד." },
      { en: "Lines 7-8: Base cases: 1 stair has 1 way, 2 stairs have 2 ways, either 1+1 or a double step. These seed the table; every larger value is built from them.", he: "שורות 7 עד 8: מקרי בסיס: למדרגה אחת יש דרך אחת, לשתי מדרגות יש 2 דרכים, או 1+1 או צעד כפול. אלה זורעים את הטבלה; כל ערך גדול יותר נבנה מהם." },
      { en: "Line 9: Instead of a full table, only the last two values are kept, prev2 = dp[1] = 1 and prev1 = dp[2] = 2, because the transition looks back at most two steps. This reduces memory from O(n) to O(1) without changing the logic.", he: "שורה 9: במקום טבלה מלאה, נשמרים רק שני הערכים האחרונים, prev2 = dp[1] = 1 ו-prev1 = dp[2] = 2, כי המעבר מסתכל אחורה לכל היותר שני צעדים. זה מצמצם זיכרון מ-O(n) ל-O(1) בלי לשנות את הלוגיקה." },
      { en: "Lines 10-11: Each iteration computes the next value as the sum of the previous two and shifts the window forward. Numeric trace: starting 1, 2, the values grow 3, 5, 8, 13, 21, 34, 55, 89 for steps 3 through 10. This is the Fibonacci pattern, which is why memoization and DP meet here.", he: "שורות 10 עד 11: כל איטרציה מחשבת את הערך הבא כסכום שני הקודמים ומחליקה את החלון קדימה. מעקב מספרי: מתחילים 1, 2, הערכים גדלים 3, 5, 8, 13, 21, 34, 55, 89 למדרגות 3 עד 10. זה דפוס Fibonacci, ולכן memoization ו-DP נפגשים כאן." },
      { en: "Lines 12-14: After the loop, prev1 holds dp[n], the answer. For n = 10 the print on line 14 shows 89 ways, computed with 8 additions instead of an exponential recursion.", he: "שורות 12 עד 14: אחרי הלולאה, prev1 מחזיק את dp[n], התשובה. עבור n = 10 ההדפסה בשורה 14 מראה 89 דרכים, מחושבות ב-8 חיבורים במקום רקורסיה אקספוננציאלית." },
      { en: "Lines 16-18: min_coins states its state definition first: dp[a] is the fewest coins making amount a, with infinity meaning 'not known to be possible yet'. The table has amount + 1 entries, one for every amount from 0 to the target, all starting at infinity.", he: "שורות 16 עד 18: הפונקציה min_coins אומרת את הגדרת המצב שלה קודם: dp[a] הוא מספר המטבעות המועט ביותר שיוצר סכום a, כשאינסוף אומר 'עוד לא ידוע כאפשרי'. לטבלה יש amount + 1 רשומות, אחת לכל סכום מ-0 ליעד, כולן מתחילות באינסוף." },
      { en: "Lines 19-20: The base case dp[0] = 0: zero coins make amount zero. Every other amount's answer will be built by adding one coin to a smaller amount's answer, ultimately resting on this.", he: "שורות 19 עד 20: מקרה הבסיס dp[0] = 0: אפס מטבעות יוצרים סכום אפס. התשובה של כל סכום אחר תיבנה על ידי הוספת מטבע אחד לתשובת סכום קטן יותר, ובסופו של דבר תנוח על זה." },
      { en: "Lines 21-22: Amounts fill in increasing order from 1 to the target, and for each amount every coin denomination is tried. Increasing order guarantees dp[a - coin], a smaller amount, is already final when needed.", he: "שורות 21 עד 22: סכומים מתמלאים בסדר עולה מ-1 ליעד, ולכל סכום כל ערך מטבע מנוסה. סדר עולה מבטיח ש-dp[a - coin], סכום קטן יותר, כבר סופי כשצריך אותו." },
      { en: "Lines 23-24: The transition: if the coin fits in the amount, one candidate answer is dp[a - coin] + 1, meaning 'best way to make the remainder, plus this coin as the last one'. dp[a] keeps the minimum over all coins tried. If dp[a - coin] is infinity, the candidate stays effectively infinite and loses.", he: "שורות 23 עד 24: המעבר: אם המטבע נכנס בסכום, תשובה מועמדת אחת היא dp[a - coin] + 1, כלומר 'הדרך הטובה ביותר ליצור את השארית, ועוד המטבע הזה כאחרון'. המשתנה dp[a] שומר את המינימום על פני כל המטבעות שנוסו. אם dp[a - coin] הוא אינסוף, המועמד נשאר למעשה אינסופי ומפסיד." },
      { en: "Line 25: If dp[amount] is still infinity, the amount cannot be formed and -1 returns as the agreed impossible signal. Otherwise the minimum coin count returns.", he: "שורה 25: אם dp[amount] עדיין אינסוף, הסכום לא יכול להיווצר ו--1 מוחזר כאות הבלתי אפשרי המוסכם. אחרת מספר המטבעות המינימלי מוחזר." },
      { en: "Line 27: For amount 11 with coins [1, 2, 5], the answer prints 3: 5 + 5 + 1. Numeric trace of the table: dp grows 0,1,1,2,2,1,2,2,3,3,2,3 for amounts 0 through 11, each entry the best over last-coin choices. A greedy largest-first strategy also finds 3 here, but DP is guaranteed where greedy is not.", he: "שורה 27: עבור סכום 11 עם מטבעות [1, 2, 5], התשובה מודפסת 3: 5 + 5 + 1. מעקב מספרי של הטבלה: dp גדל 0,1,1,2,2,1,2,2,3,3,2,3 לסכומים 0 עד 11, כל רשומה הטובה ביותר על פני בחירות מטבע אחרון. אסטרטגיה חמדנית של הגדול קודם גם מוצאת 3 כאן, אבל DP מובטח איפה שחמדני לא." },
      { en: "Line 28: Amount 3 with only coin 2 prints -1: dp[3] tries coin 2, needs dp[1], which is infinity because 1 cannot be formed, so dp[3] stays infinity. Impossible amounts are detected by the table, not by special-case code.", he: "שורה 28: סכום 3 עם מטבע 2 בלבד מדפיס -1: הרשומה dp[3] מנסה מטבע 2, צריכה את dp[1], שהוא אינסוף כי 1 לא יכול להיווצר, ולכן dp[3] נשאר אינסוף. סכומים בלתי אפשריים מתגלים על ידי הטבלה, לא על ידי קוד מקרה מיוחד." },
    ]
  },
];

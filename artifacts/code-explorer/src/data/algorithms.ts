import type { TrackLesson } from "./track";

/** Data structures and algorithms track: mostly Python, with Java comparisons in comments. */
export const algorithmsTrack: TrackLesson[] = [
  {
    id: "big-o-complexity",
    title: { en: "Big O: how time and memory grow", he: "Big O: איך זמן וזיכרון גדלים" },
    level: "intermediate",
    description: {
      en: "Big O notation describes how the cost of an algorithm grows when the input grows, ignoring constant factors and small details. O(1) means the work stays the same no matter the size, O(log n) grows very slowly, O(n) grows in proportion to the input, and O(n^2) explodes: doubling the input makes it roughly four times slower. This matters because code that feels instant on 100 items can freeze on 1,000,000, and the difference is almost never the computer, it is the shape of the growth. Big O also applies to memory: building a list of every intermediate result costs O(n) extra space, while a running total costs O(1). The trap is measuring only with tiny inputs or trusting a single timing run, since caches, noise and constant factors can hide the real curve. Count operations first, think about the worst case, and only then measure with realistic sizes.",
      he: "סימון Big O מתאר איך העלות של אלגוריתם גדלה כשהקלט גדל, תוך התעלמות מקבועים ומפרטים קטנים. O(1) אומר שהעבודה נשארת זהה בלי קשר לגודל, O(log n) גדל לאט מאוד, O(n) גדל ביחס ישר לקלט, ו-O(n^2) מתפוצץ: הכפלת הקלט הופכת אותו לאיטי בערך פי ארבעה. זה חשוב כי קוד שמרגיש מיידי על 100 פריטים יכול לקפוא על 1,000,000, וההבדל כמעט אף פעם לא המחשב אלא צורת הגידול. Big O חל גם על זיכרון: בניית רשימה של כל תוצאות הביניים עולה O(n) מקום נוסף, בעוד סכום רץ עולה O(1). המלכודת היא למדוד רק על קלטים זעירים או לסמוך על מדידת זמן אחת, כי מטמונים, רעש וקבועים יכולים להסתיר את העקומה האמיתית. קודם ספרו פעולות, חשבו על המקרה הגרוע, ורק אז מדדו בגדלים מציאותיים."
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
      { en: "Lines 4-9: linear_steps counts one operation per item, so its count equals n exactly: that is O(n) growth.", he: "שורות 4 עד 9: הפונקציה linear_steps סופרת פעולה אחת לכל פריט, ולכן הספירה שווה בדיוק ל-n: זה גידול O(n)." },
      { en: "Lines 11-17 and 27-29: nested_steps runs the inner loop n times for each of the n outer iterations, giving n times n operations. Watch the last column explode as n grows.", he: "שורות 11 עד 17 ו־27 עד 29: הפונקציה nested_steps מריצה את הלולאה הפנימית n פעמים עבור כל אחת מ-n האיטרציות החיצוניות, ונותנת n כפול n פעולות. שימו לב איך העמודה האחרונה מתפוצצת ככל ש-n גדל." },
      { en: "Lines 19-25: halving_steps divides n by 2 each step, so even n=10000 needs only 13 steps. This is why binary search and balanced trees are so fast.", he: "שורות 19 עד 25: הפונקציה halving_steps מחלקת את n ב-2 בכל צעד, ולכן גם n=10000 צריך רק 13 צעדים. זו הסיבה שחיפוש בינארי ועצים מאוזנים כל כך מהירים." },
      { en: "Lines 1-2: Counting operations instead of measuring seconds removes noise from the machine, caches and other programs. The growth curve is the real story.", he: "שורות 1 עד 2: ספירת פעולות במקום מדידת שניות מסירה רעש מהמחשב, מהמטמונים ומתוכניות אחרות. עקומת הגידול היא הסיפור האמיתי." },
      { en: "Lines 32-35 and 37-42: total_with_list and total_streaming return the same answer, but the first allocates a list of n squares while the second keeps a single number. Same time, very different memory.", he: "שורות 32 עד 35 ו־37 עד 42: הפונקציות total_with_list ו-total_streaming מחזירות אותה תשובה, אבל הראשונה מקצה רשימה של n ריבועים והשנייה שומרת מספר יחיד. אותו זמן, זיכרון שונה מאוד." },
      { en: "Line 50: The most common real-world trap is a hidden loop: a membership test on a list inside another loop quietly turns O(n) code into O(n^2).", he: "שורה 50: המלכודת הנפוצה ביותר בעולם האמיתי היא לולאה נסתרת: בדיקת שייכות ברשימה בתוך לולאה אחרת הופכת בשקט קוד O(n) ל-O(n^2)." },
    ]
  },
  {
    id: "dynamic-arrays",
    title: { en: "Arrays and dynamic lists: why append is sometimes expensive", he: "מערכים ורשימות דינמיות: למה append לפעמים יקר" },
    level: "intermediate",
    description: {
      en: "A Python list is a dynamic array: one continuous block of memory holding references to objects, with some spare capacity at the end. Reading by index is O(1) because the address is computed directly, which is why lists are so fast to access. Appending is usually O(1) too, just writing into the spare slot, but when the block is full Python allocates a bigger block and copies everything over, an O(n) moment. Because capacity grows geometrically, those expensive copies are rare, so append is O(1) on average, which is called amortized cost. Inserting or deleting at the front is the real trap: every element must shift, so insert(0, x) in a loop is O(n^2) overall. Java ArrayList works the same way, while a plain Java array has a fixed size and cannot grow at all.",
      he: "רשימה ב-Python היא מערך דינמי: בלוק זיכרון רציף אחד שמחזיק הפניות לאובייקטים, עם מעט קיבולת פנויה בסוף. קריאה לפי אינדקס היא O(1) כי הכתובת מחושבת ישירות, ולכן רשימות כל כך מהירות לגישה. גם append הוא בדרך כלל O(1), פשוט כתיבה לתא הפנוי, אבל כשהבלוק מלא Python מקצה בלוק גדול יותר ומעתיק הכול, רגע של O(n). מכיוון שהקיבולת גדלה גיאומטרית, ההעתקות היקרות נדירות, ולכן append הוא O(1) בממוצע, מה שנקרא עלות amortized. הכנסה או מחיקה בתחילת הרשימה היא המלכודת האמיתית: כל האיברים חייבים לזוז, ולכן insert(0, x) בתוך לולאה הוא O(n^2) בסך הכול. גם ArrayList ב-Java עובד באותה דרך, בעוד מערך רגיל ב-Java הוא בגודל קבוע ואינו יכול לגדול כלל."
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
      { en: "Lines 6-7: The class keeps capacity (allocated slots) separate from size (used slots). A real list hides this, but the spare slots are always there.", he: "שורות 6 עד 7: המחלקה שומרת capacity (תאים שהוקצו) בנפרד מ-size (תאים בשימוש). רשימה אמיתית מסתירה את זה, אבל התאים הפנויים תמיד שם." },
      { en: "Lines 14-15: append normally just writes into the next free slot and bumps size: one cheap O(1) operation.", he: "שורות 14 עד 15: בדרך כלל append פשוט כותב לתא הפנוי הבא ומגדיל את size: פעולה זולה אחת של O(1)." },
      { en: "Lines 12-13 and 17-25: Only when size equals capacity does _grow run: it allocates double the space and copies every element. That single append costs O(n).", he: "שורות 12 עד 13 ו־17 עד 25: רק כש-size שווה ל-capacity רץ _grow: הוא מקצה כפול מקום ומעתיק כל איבר. ה-append הבודד הזה עולה O(n)." },
      { en: "Lines 18 and 30-37: Because capacity doubles, resizes get rarer and rarer: 10 appends caused only 14 copies, about 1.4 per append. That average is the amortized O(1).", he: "שורות 18 ו־30 עד 37: מכיוון שהקיבולת מוכפלת, שינויי הגודל נעשים נדירים יותר ויותר: 10 פעולות append גרמו רק ל-14 העתקות, כ-1.4 לכל append. הממוצע הזה הוא ה-amortized O(1)." },
      { en: "Lines 40-43: insert(0, x) is different: there is no spare slot at the front, so every element shifts right every single time. In a loop that adds up to O(n^2).", he: "שורות 40 עד 43: הפעולה insert(0, x) שונה: אין תא פנוי בתחילת הרשימה, ולכן כל איבר זז ימינה בכל פעם מחדש. בתוך לולאה זה מצטבר ל-O(n^2)." },
      { en: "Lines 45-50: Java ArrayList is the same structure with the same costs; a plain Java array skips the growth logic but can never change size.", he: "שורות 45 עד 50: ה-ArrayList של Java הוא אותו מבנה עם אותן עלויות; מערך רגיל ב-Java מדלג על לוגיקת הגידול אבל אינו יכול לשנות גודל לעולם." },
    ]
  },
  {
    id: "linked-list",
    title: { en: "Linked lists: nodes, pointers and trade-offs", he: "רשימה מקושרת: צמתים, מצביעים ופשרות" },
    level: "intermediate",
    description: {
      en: "A linked list stores each value in a node that also points to the next node, so the elements can live anywhere in memory instead of one continuous block. The payoff is cheap insertion and deletion once you are standing at the right place: you only rewire a couple of pointers, O(1), with no shifting of other elements. The price is access: there is no index arithmetic, so reaching the k-th element means walking k steps from the head, O(n), and you also pay extra memory for every pointer. In practice Python lists beat linked lists for most jobs thanks to cache-friendly contiguous memory, so linked lists shine mainly when you insert and remove in the middle constantly, or as the building block inside other structures. The classic bugs are losing the rest of the chain by overwriting a next pointer too early, and forgetting to update head or tail. Draw the boxes and arrows on paper before coding; it prevents almost every mistake.",
      he: "רשימה מקושרת שומרת כל ערך בצומת שגם מצביע לצומת הבא, כך שהאיברים יכולים לחיות בכל מקום בזיכרון במקום בלוק רציף אחד. הרווח הוא הכנסה ומחיקה זולות ברגע שעומדים במקום הנכון: מחברים מחדש רק כמה מצביעים, O(1), בלי להזיז איברים אחרים. המחיר הוא הגישה: אין חישוב אינדקס, ולכן הגעה לאיבר ה-k דורשת הליכה של k צעדים מהראש, O(n), וגם משלמים זיכרון נוסף על כל מצביע. בפועל רשימות Python מנצחות רשימות מקושרות ברוב המשימות בזכות זיכרון רציף וידידותי למטמון, ולכן רשימה מקושרת זוהרת בעיקר כשמכניסים ומוחקים באמצע כל הזמן, או כאבן בניין בתוך מבנים אחרים. הבאגים הקלאסיים הם איבוד שאר השרשרת על ידי דריסת מצביע next מוקדם מדי, ושכחה לעדכן את head או tail. ציירו את הקופסאות והחצים על נייר לפני הקוד; זה מונע כמעט כל טעות."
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
      { en: "Lines 3-8 and 11-14: Node holds a value and a next pointer. The list itself only remembers head, tail and size; everything else is reached by following pointers.", he: "שורות 3 עד 8 ו־11 עד 14: הצומת Node מחזיק ערך ומצביע next. הרשימה עצמה זוכרת רק head, tail ו-size; לכל השאר מגיעים על ידי מעקב אחרי מצביעים." },
      { en: "Lines 16-23: append uses the tail pointer, so adding at the end is O(1). Without tail, every append would walk the whole chain.", he: "שורות 16 עד 23: המתודה append משתמשת במצביע tail, ולכן הוספה בסוף היא O(1). בלי tail כל append היה הולך על כל השרשרת." },
      { en: "Lines 25-31: prepend points the new node at the old head and then moves head. Two pointer changes, no shifting, unlike list.insert(0, x).", he: "שורות 25 עד 31: המתודה prepend מצביעה את הצומת החדש לראש הישן ואז מזיזה את head. שני שינויי מצביעים, בלי הזזות, בניגוד ל-list.insert(0, x)." },
      { en: "Lines 33-47: delete walks with two pointers, prev and current, because a singly linked node cannot look backwards. Removing means prev.next jumps over current.", he: "שורות 33 עד 47: המתודה delete הולכת עם שני מצביעים, prev ו-current, כי צומת חד-כיווני אינו יכול להסתכל אחורה. מחיקה פירושה ש-prev.next קופץ מעל current." },
      { en: "Lines 49-58: reverse saves nxt before flipping current.next; overwriting next first would lose the rest of the chain forever. This order is the whole trick.", he: "שורות 49 עד 58: המתודה reverse שומרת את nxt לפני הפיכת current.next; דריסת next קודם הייתה מאבדת את שאר השרשרת לנצח. הסדר הזה הוא כל הטריק." },
      { en: "Lines 60-64, 70 and 81: __iter__ makes the list work with for loops, list() and join, so our custom structure behaves like a built-in one.", he: "שורות 60 עד 64, 70 ו־81: המתודה __iter__ גורמת לרשימה לעבוד עם לולאות for, עם list() ועם join, כך שהמבנה שבנינו מתנהג כמו מבנה מובנה." },
    ]
  },
  {
    id: "stack-queue-deque",
    title: { en: "Stacks, queues and deque in real code", he: "מחסנית, תור ו-deque בקוד אמיתי" },
    level: "intermediate",
    description: {
      en: "A stack is last-in-first-out: you push on top and pop from the top, exactly like a pile of plates, and it is the natural tool for undo, matching brackets, expression parsing and depth-first search. A queue is first-in-first-out: items leave in arrival order, which fits task processing, print jobs and breadth-first search. In Python a plain list is a fine stack because append and pop() at the end are O(1), but it is a terrible queue because pop(0) shifts every remaining element. The right tool is collections.deque, a double-ended queue with O(1) appends and pops at both ends, plus a maxlen option that automatically drops old items, perfect for recent-history buffers. The common traps are popping from an empty structure without checking, and reaching for a list as a queue because it happens to work on small inputs. Choose by access pattern, not by habit.",
      he: "מחסנית היא LIFO, אחרון נכנס ראשון יוצא: דוחפים למעלה ומוציאים מלמעלה, בדיוק כמו ערימת צלחות, והיא הכלי הטבעי ל-undo, להתאמת סוגריים, לפענוח ביטויים ולחיפוש לעומק. תור הוא FIFO, ראשון נכנס ראשון יוצא: פריטים יוצאים לפי סדר ההגעה, וזה מתאים לעיבוד משימות, לעבודות הדפסה ולחיפוש לרוחב. ב-Python רשימה רגילה היא מחסנית מצוינת כי append ו-pop() בסוף הם O(1), אבל היא תור גרוע כי pop(0) מזיז את כל האיברים שנשארו. הכלי הנכון הוא collections.deque, תור דו-קצוותי עם הוספות והוצאות O(1) בשני הקצוות, וגם אפשרות maxlen שמשליכה אוטומטית פריטים ישנים, מושלם לחוצצי היסטוריה אחרונה. המלכודות הנפוצות הן הוצאה ממבנה ריק בלי בדיקה, ובחירה ברשימה כתור כי במקרה זה עובד על קלטים קטנים. בחרו לפי דפוס הגישה, לא לפי הרגל."
    },
    language: "Python",
    code: `# Stack (LIFO) and queue (FIFO) with the right Python tools.
from collections import deque

# --- Stack: a list is perfect, append/pop at the END are O(1). ---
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
print("undo:", history.pop(), "| undo:", history.pop(), "| left:", history)

# --- Queue: use deque, NOT list.pop(0) which shifts everything. ---
tasks = deque()
tasks.append("send email")      # enqueue at the right
tasks.append("resize photo")
tasks.append("backup db")
while tasks:
    print("processing:", tasks.popleft())   # dequeue from the left, O(1)

# deque with maxlen: a rolling window of the last N items.
recent = deque(maxlen=3)
for page in ["home", "menu", "item", "cart", "checkout"]:
    recent.append(page)         # oldest item drops out automatically
print("last 3 pages:", list(recent))

# deque also works as a stack from the right, and supports rotate().
d = deque([1, 2, 3, 4])
d.rotate(1)                     # last element moves to the front
print("rotated:", list(d))`,
    output: `brackets_match('(a + [b * {c}])') = True
brackets_match('([)]') = False
brackets_match('(((') = False
brackets_match('no brackets') = True
undo: paste image | undo: bold | left: ["type 'hello'"]
processing: send email
processing: resize photo
processing: backup db
last 3 pages: ['item', 'cart', 'checkout']
rotated: [4, 1, 2, 3]`,
    exercise: { en: "Write a function is_palindrome(text) using a deque: load the characters, then repeatedly compare popleft() and pop() until at most one character remains. Test it on 'racecar', 'hello' and an empty string, and note the complexity.", he: "כתבו פונקציה is_palindrome(text) בעזרת deque: טענו את התווים, ואז השוו שוב ושוב בין popleft() ל-pop() עד שנשאר לכל היותר תו אחד. בדקו על racecar, על hello ועל מחרוזת ריקה, וציינו את הסיבוכיות." },
    steps: [
      { en: "Lines 8-10: brackets_match pushes every opening bracket onto the stack. The most recent opening must be closed first, which is exactly LIFO order.", he: "שורות 8 עד 10: הפונקציה brackets_match דוחפת כל סוגר פותח למחסנית. הסוגר הפותח האחרון חייב להיסגר ראשון, וזה בדיוק סדר LIFO." },
      { en: "Lines 11-14: On a closing bracket we pop and compare with the expected opening. An empty stack or a mismatch means the text is unbalanced.", he: "שורות 11 עד 14: בסוגר סוגר מוציאים מהמחסנית ומשווים לפותח הצפוי. מחסנית ריקה או אי-התאמה אומרים שהטקסט לא מאוזן." },
      { en: "Lines 19-23: The undo example shows the same pattern in real software: history.pop() always returns the latest action first.", he: "שורות 19 עד 23: דוגמת ה-undo מראה את אותו דפוס בתוכנה אמיתית: history.pop() תמיד מחזיר קודם את הפעולה האחרונה." },
      { en: "Lines 26-31: For the queue, deque.popleft() removes from the left in O(1). list.pop(0) would shift every remaining element and cost O(n) each time.", he: "שורות 26 עד 31: בתור, deque.popleft() מסיר מהשמאל ב-O(1). לעומת זאת list.pop(0) היה מזיז את כל האיברים שנשארו ועולה O(n) בכל פעם." },
      { en: "Lines 34-37: maxlen turns deque into a fixed-size rolling buffer: appending beyond the limit silently discards the oldest item, ideal for recent history.", he: "שורות 34 עד 37: הפרמטר maxlen הופך את deque לחוצץ מתגלגל בגודל קבוע: הוספה מעבר לגבול משליכה בשקט את הפריט הישן ביותר, אידיאלי להיסטוריה אחרונה." },
      { en: "Lines 40-42: rotate() shifts elements around the ends efficiently, handy for round-robin scheduling and circular buffers.", he: "שורות 40 עד 42: המתודה rotate() מזיזה איברים סביב הקצוות ביעילות, שימושי לתזמון round-robin ולחוצצים מעגליים." },
    ]
  },
  {
    id: "hash-tables",
    title: { en: "Hash tables: how dict and set really work", he: "טבלאות hash: איך dict ו-set באמת עובדים" },
    level: "advanced",
    description: {
      en: "A hash table turns a key into a number with a hash function, then uses that number to jump straight to a bucket, which is why dict and set lookups are O(1) on average instead of scanning everything. Two different keys can land in the same bucket, a collision, and real implementations resolve it by probing nearby slots or chaining lists; Python uses open addressing with probing. As the table fills up, collisions multiply, so it periodically resizes and rehashes everything, keeping the load factor low enough for speed. Keys must be hashable and effectively immutable: strings, numbers and tuples work, lists do not, because a key whose hash changes would become unfindable. The worst case is technically O(n) if many keys collide, which is why Python randomizes string hashing per run to block crafted attacks. Java HashMap and HashSet are the same idea with the same average O(1) behavior.",
      he: "טבלת hash הופכת מפתח למספר בעזרת פונקציית hash, ואז משתמשת במספר כדי לקפוץ ישר לתא, ולכן חיפושים ב-dict וב-set הם O(1) בממוצע במקום סריקה של הכול. שני מפתחות שונים יכולים לנחות באותו תא, התנגשות, ומימושים אמיתיים פותרים זאת בבדיקת תאים סמוכים או בשרשור רשימות; Python משתמש ב-open addressing עם probing. ככל שהטבלה מתמלאת ההתנגשויות מתרבות, ולכן היא משנה גודל מדי פעם ומחשבת hash מחדש להכול, ושומרת על load factor נמוך מספיק למהירות. מפתחות חייבים להיות hashable ובלתי משתנים למעשה: מחרוזות, מספרים ו-tuples עובדים, רשימות לא, כי מפתח שה-hash שלו משתנה יהפוך לבלתי ניתן למציאה. המקרה הגרוע הוא טכנית O(n) אם מפתחות רבים מתנגשים, ולכן Python מאקראי את hash המחרוזות בכל הרצה כדי לחסום מתקפות מתוכננות. גם HashMap ו-HashSet ב-Java הם אותו רעיון עם אותה התנהגות O(1) בממוצע."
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
      { en: "Lines 10-13: _index hashes the key to a number and takes modulo capacity, mapping any key into a valid bucket position. Same key, same bucket, every time.", he: "שורות 10 עד 13: המתודה _index מחשבת hash למפתח ולוקחת מודולו capacity, וממפה כל מפתח למיקום תא תקין. אותו מפתח, אותו תא, בכל פעם." },
      { en: "Lines 7, 21 and 26-30: Each bucket is a small list, a chain. Colliding keys simply share the chain, and lookup scans only that short chain, not the whole table.", he: "שורות 7, 21 ו־26 עד 30: כל תא הוא רשימה קטנה, שרשרת. מפתחות מתנגשים פשוט חולקים את השרשרת, והחיפוש סורק רק את השרשרת הקצרה הזו, לא את כל הטבלה." },
      { en: "Lines 17-20: put first checks whether the key already exists in the chain, so updating a value never creates a duplicate entry.", he: "שורות 17 עד 20: המתודה put בודקת קודם אם המפתח כבר קיים בשרשרת, ולכן עדכון ערך אף פעם לא יוצר רשומה כפולה." },
      { en: "Lines 23-24 and 32-39: When size passes 75 percent of capacity, the load factor is too high and chains grow long, so _resize doubles the table and rehashes every key.", he: "שורות 23 עד 24 ו־32 עד 39: כש-size עובר 75 אחוז מהקיבולת, ה-load factor גבוה מדי והשרשראות מתארכות, ולכן _resize מכפיל את הטבלה ומחשב hash מחדש לכל מפתח." },
      { en: "Lines 51-54: The word-count loop is the classic dict pattern: counts.get(word, 0) + 1 handles first sight and repeats in one line.", he: "שורות 51 עד 54: לולאת ספירת המילים היא דפוס ה-dict הקלאסי: counts.get(word, 0) + 1 מטפל גם בהופעה ראשונה וגם בחזרות בשורה אחת." },
      { en: "Lines 56-62: set membership (n in seen) is a hash lookup, O(1) on average. The same test on a list would scan linearly and turn the loop into O(n^2).", he: "שורות 56 עד 62: בדיקת שייכות ב-set, כלומר n in seen, היא חיפוש hash ב-O(1) בממוצע. אותה בדיקה ברשימה הייתה סורקת לינארית והופכת את הלולאה ל-O(n^2)." },
    ]
  },
  {
    id: "recursion-memoization",
    title: { en: "Recursion, the call stack and memoization", he: "רקורסיה, מחסנית הקריאות ו-memoization" },
    level: "advanced",
    description: {
      en: "Recursion solves a problem by reducing it to a smaller version of itself, until a base case answers directly and the results combine on the way back up. Every call gets its own frame on the call stack holding its local variables, so deep recursion uses O(depth) memory and Python stops it at a recursion limit to prevent a crash. The classic trap is overlapping subproblems: naive Fibonacci recomputes the same values exponentially many times, turning a trivial problem into an O(2^n) wait. Memoization fixes it by caching each result the first time it is computed, trading a little memory for a massive speedup, and functools.lru_cache does it in one decorator line. Always check three things: a reachable base case, progress toward it on every call, and whether subproblems repeat. When depth could reach tens of thousands, rewrite with an explicit loop or stack instead.",
      he: "רקורסיה פותרת בעיה על ידי צמצומה לגרסה קטנה יותר של עצמה, עד שמקרה בסיס עונה ישירות והתוצאות מתחברות בדרך חזרה למעלה. כל קריאה מקבלת frame משלה במחסנית הקריאות עם המשתנים המקומיים שלה, ולכן רקורסיה עמוקה משתמשת ב-O(depth) זיכרון ו-Python עוצר אותה בגבול רקורסיה כדי למנוע קריסה. המלכודת הקלאסית היא תת-בעיות חופפות: Fibonacci נאיבי מחשב מחדש את אותם ערכים מספר אקספוננציאלי של פעמים, והופך בעיה טריוויאלית להמתנה של O(2^n). Memoization מתקן זאת על ידי שמירת כל תוצאה במטמון בפעם הראשונה שהיא מחושבת, ומחליף מעט זיכרון בהאצה עצומה, ו-functools.lru_cache עושה זאת בשורת decorator אחת. תמיד בדקו שלושה דברים: מקרה בסיס שניתן להגיע אליו, התקדמות אליו בכל קריאה, והאם תת-בעיות חוזרות. כשהעומק עלול להגיע לעשרות אלפים, כתבו מחדש עם לולאה או מחסנית מפורשת."
    },
    language: "Python",
    code: `# Recursion: a function that calls itself on a smaller problem.
from functools import lru_cache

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
print()

# Naive Fibonacci: correct, but recomputes the same values endlessly.
calls = 0
def fib_naive(n):
    global calls
    calls += 1
    if n < 2:
        return n
    return fib_naive(n - 1) + fib_naive(n - 2)

print("fib_naive(20) =", fib_naive(20), "| calls:", calls)

# Memoization: remember each answer after computing it once.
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
print("cache info:", fib_fast.cache_info())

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
factorial(4) = 24

fib_naive(20) = 6765 | calls: 21891
fib_memo(20)  = 6765 | calls: 39
fib_fast(90)  = 2880067194370816120
cache info: CacheInfo(hits=88, misses=91, maxsize=None, currsize=91)`,
    exercise: { en: "Write a recursive function power(base, exp) for non-negative integer exponents, then improve it so even exponents use squaring (power(x, n) = power(x, n/2) squared) and count the calls for power(2, 64) both ways. What is the Big O of each version?", he: "כתבו פונקציה רקורסיבית power(base, exp) למעריכים שלמים אי-שליליים, ואז שפרו אותה כך שמעריכים זוגיים ישתמשו בהעלאה בריבוע (power(x, n) שווה לריבוע של power(x, n/2)) וספרו את הקריאות עבור power(2, 64) בשתי הדרכים. מה ה-Big O של כל גרסה?" },
    steps: [
      { en: "Lines 4-12: factorial prints on entry and on exit, so you can see calls dive down to the base case and results multiply back up. Each level waits for the one below.", he: "שורות 4 עד 12: הפונקציה factorial מדפיסה בכניסה וביציאה, כך שרואים את הקריאות צוללות למקרה הבסיס ואת התוצאות מוכפלות בחזרה למעלה. כל רמה מחכה לרמה שמתחתיה." },
      { en: "Lines 7-9: The base case n <= 1 stops the recursion. Without it, or without shrinking n, calls pile up until RecursionError.", he: "שורות 7 עד 9: מקרה הבסיס n <= 1 עוצר את הרקורסיה. בלעדיו, או בלי להקטין את n, הקריאות נערמות עד RecursionError." },
      { en: "Lines 19-24 and 26: fib_naive(20) needs over 20,000 calls because fib(18), fib(17) and friends are recomputed again and again. That repetition is exponential growth.", he: "שורות 19 עד 24 ו־26: הקריאה fib_naive(20) צריכה מעל 20,000 קריאות כי fib(18), fib(17) וחבריהם מחושבים שוב ושוב. החזרה הזו היא גידול אקספוננציאלי." },
      { en: "Lines 31-39 and 41: fib_memo stores each result in a dict before returning it. Later requests for the same n are instant cache hits, so total calls drop to about 2n.", he: "שורות 31 עד 39 ו־41: הפונקציה fib_memo שומרת כל תוצאה ב-dict לפני החזרתה. בקשות מאוחרות לאותו n הן פגיעות מטמון מיידיות, ולכן סך הקריאות יורד לכ-2n." },
      { en: "Lines 44-49: lru_cache gives the same memoization as a decorator, plus cache_info() statistics. It works on any pure function with hashable arguments.", he: "שורות 44 עד 49: ה-decorator בשם lru_cache נותן את אותו memoization, בתוספת סטטיסטיקות cache_info(). הוא עובד על כל פונקציה טהורה עם ארגומנטים hashable." },
      { en: "Lines 30-39 and 44-46: Memoization trades memory for time: the cache holds O(n) results here. That trade is almost always worth it when subproblems repeat.", he: "שורות 30 עד 39 ו־44 עד 46: Memoization מחליף זיכרון בזמן: המטמון מחזיק כאן O(n) תוצאות. ההחלפה הזו כמעט תמיד שווה כשתת-בעיות חוזרות." },
    ]
  },
  {
    id: "binary-search",
    title: { en: "Binary search and its variations", he: "חיפוש בינארי והווריאציות שלו" },
    level: "advanced",
    description: {
      en: "Binary search finds a value in a sorted collection by checking the middle element and discarding half of the remaining range each step, giving O(log n) time: a million items need only about 20 comparisons. The sorted precondition is absolute; on unsorted data the answer is meaningless, and sorting first only pays off if you search repeatedly. Most bugs live in the boundary conditions: whether hi is inclusive, whether lo moves to mid or mid plus one, and the infinite loop that appears when the range stops shrinking. The powerful generalization is searching for a boundary rather than an exact value, such as the first position where an element is at least the target, which is what bisect_left and bisect_right provide in the standard library. That variant powers insertion points, range counting and even binary search on the answer for optimization problems. When in doubt, define the invariant in a comment: everything left of lo is too small, everything at or after hi is big enough.",
      he: "חיפוש בינארי מוצא ערך באוסף ממוין על ידי בדיקת האיבר האמצעי והשלכת חצי מהטווח הנותר בכל צעד, ונותן זמן O(log n): מיליון פריטים צריכים רק כ-20 השוואות. תנאי המיון הוא מוחלט; על נתונים לא ממוינים התשובה חסרת משמעות, ומיון מראש משתלם רק אם מחפשים שוב ושוב. רוב הבאגים חיים בתנאי הגבול: האם hi כולל את הקצה, האם lo זז ל-mid או ל-mid ועוד אחד, והלולאה האינסופית שמופיעה כשהטווח מפסיק להתכווץ. ההכללה החזקה היא חיפוש גבול במקום ערך מדויק, למשל המיקום הראשון שבו איבר גדול או שווה ליעד, וזה מה ש-bisect_left ו-bisect_right מספקים בספרייה הסטנדרטית. הווריאציה הזו מניעה נקודות הכנסה, ספירת טווחים ואפילו חיפוש בינארי על התשובה בבעיות אופטימיזציה. בספק, הגדירו את האינווריאנט בהערה: כל מה שמשמאל ל-lo קטן מדי, וכל מה שב-hi או אחריו גדול מספיק."
    },
    language: "Python",
    code: `# Binary search: halve the range every step. Input MUST be sorted.
import bisect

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
print(f"1M items: found at {index} with only {comps} comparisons")

# Variation: find the FIRST position >= target (lower bound).
# Invariant: everything before lo is < target, everything at/after hi is >= target.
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
    output: `search 23: index=5, comparisons=3
search 2: index=0, comparisons=3
search 91: index=9, comparisons=4
search 50: index=-1, comparisons=4
1M items: found at 999999 with only 20 comparisons
first >= 60 at 1
first >= 61 at 4 (insertion point)
count of 60s: 3
after insort(70): [55, 60, 60, 60, 70, 72, 85, 85, 99]`,
    exercise: { en: "Using lower_bound, write count_in_range(sorted_list, low, high) that counts values between low and high inclusive in O(log n). Test it on the grades list for ranges that include duplicates, an empty range, and values outside the list on both sides.", he: "בעזרת lower_bound כתבו count_in_range(sorted_list, low, high) שסופרת ערכים בין low ל-high כולל ב-O(log n). בדקו על רשימת הציונים לטווחים שכוללים כפילויות, לטווח ריק, ולערכים מחוץ לרשימה משני הצדדים." },
    steps: [
      { en: "Lines 5-15: The window [lo, hi] shrinks by half each iteration: mid is compared once, then one whole half is discarded forever.", he: "שורות 5 עד 15: החלון [lo, hi] מתכווץ בחצי בכל איטרציה: mid מושווה פעם אחת, ואז חצי שלם מושלך לתמיד." },
      { en: "Lines 12-15: lo = mid + 1 and hi = mid - 1 exclude mid itself, since it was already checked. Forgetting the +1 or -1 is the classic infinite loop.", he: "שורות 12 עד 15: העדכונים lo = mid + 1 ו-hi = mid - 1 מוציאים את mid עצמו, כי הוא כבר נבדק. שכחת ה-+1 או ה--1 היא הלולאה האינסופית הקלאסית." },
      { en: "Lines 23-25: With 1,000,000 items the search needs at most 20 comparisons, because 2^20 is about a million. That is the power of log n.", he: "שורות 23 עד 25: עם 1,000,000 פריטים החיפוש צריך לכל היותר 20 השוואות, כי 2 בחזקת 20 הוא בערך מיליון. זה הכוח של log n." },
      { en: "Lines 29-37: lower_bound searches for a boundary instead of an exact match, using an exclusive hi and hi = mid to keep mid as a candidate answer.", he: "שורות 29 עד 37: הפונקציה lower_bound מחפשת גבול במקום התאמה מדויקת, עם hi בלעדי ועם hi = mid כדי לשמור את mid כמועמד לתשובה." },
      { en: "Line 42: bisect_left and bisect_right are the standard library versions; subtracting them counts duplicates in O(log n) without scanning.", he: "שורה 42: הפונקציות bisect_left ו-bisect_right הן גרסאות הספרייה הסטנדרטית; חיסור ביניהן סופר כפילויות ב-O(log n) בלי סריקה." },
      { en: "Lines 44-47: insort finds the spot in O(log n) but inserting into a list still shifts elements, so the total cost stays O(n). Search speed is not insert speed.", he: "שורות 44 עד 47: הפונקציה insort מוצאת את המקום ב-O(log n) אבל הכנסה לרשימה עדיין מזיזה איברים, ולכן העלות הכוללת נשארת O(n). מהירות חיפוש אינה מהירות הכנסה." },
    ]
  },
  {
    id: "sorting-algorithms",
    title: { en: "Sorting: bubble, merge, quick and Timsort", he: "מיון: bubble, merge, quick ו-Timsort" },
    level: "advanced",
    description: {
      en: "Sorting is the workhorse behind searching, deduplication, ranking and grouping, and the algorithm you choose decides whether 100,000 items take a blink or a coffee break. Bubble sort repeatedly swaps neighbors and is O(n^2), useful for teaching and almost nothing else, though its early-exit version is fine on nearly sorted tiny data. Merge sort splits, sorts halves recursively and merges them in O(n log n) guaranteed, at the cost of O(n) extra memory, and it is stable, meaning equal elements keep their original order. Quicksort partitions around a pivot and is usually the fastest in practice with O(log n) extra memory, but a bad pivot choice degrades it to O(n^2). In real Python code you almost always call sorted() or list.sort(), which use Timsort: a hybrid that detects already-sorted runs, is stable, and runs in O(n log n) worst case and near O(n) on partially sorted data. The skill is not reimplementing sorts, it is knowing the key parameter, stability, and when sorting first makes the rest of the problem easy.",
      he: "מיון הוא סוס העבודה מאחורי חיפוש, הסרת כפילויות, דירוג וקיבוץ, והאלגוריתם שבוחרים קובע אם 100,000 פריטים ייקחו הבזק או הפסקת קפה. Bubble sort מחליף שוב ושוב שכנים והוא O(n^2), שימושי להוראה וכמעט לשום דבר אחר, אם כי גרסת היציאה המוקדמת שלו בסדר על נתונים זעירים כמעט ממוינים. Merge sort מפצל, ממיין חצאים רקורסיבית וממזג אותם ב-O(n log n) מובטח, במחיר O(n) זיכרון נוסף, והוא יציב, כלומר איברים שווים שומרים על סדרם המקורי. Quicksort מחלק סביב pivot ובדרך כלל המהיר ביותר בפועל עם O(log n) זיכרון נוסף, אבל בחירת pivot גרועה מדרדרת אותו ל-O(n^2). בקוד Python אמיתי כמעט תמיד קוראים ל-sorted() או ל-list.sort(), שמשתמשים ב-Timsort: הכלאה שמזהה רצפים ממוינים מראש, יציבה, ורצה ב-O(n log n) במקרה הגרוע וכמעט O(n) על נתונים ממוינים חלקית. הכישור אינו לממש מיונים מחדש, אלא להכיר את פרמטר key, את היציבות, ומתי מיון מראש הופך את שאר הבעיה לקלה."
    },
    language: "Python",
    code: `# Three classic sorts by hand, then the one you should actually use.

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

def quick_sort(items):
    if len(items) <= 1:
        return items[:]
    pivot = items[len(items) // 2]     # middle pivot avoids worst case here
    smaller = [x for x in items if x < pivot]
    equal   = [x for x in items if x == pivot]
    bigger  = [x for x in items if x > pivot]
    return quick_sort(smaller) + equal + quick_sort(bigger)

data = [38, 27, 43, 3, 9, 82, 10]
sorted_bubble, comps, swaps = bubble_sort(data)
print("bubble:", sorted_bubble, f"({comps} comparisons, {swaps} swaps)")
print("merge: ", merge_sort(data))
print("quick: ", quick_sort(data))
print("original untouched:", data)

# Real code: built-in Timsort via sorted() / list.sort()
students = [("ana", 90), ("ben", 75), ("cy", 90), ("dan", 75)]
by_grade = sorted(students, key=lambda s: s[1])
print("by grade (stable):", by_grade)   # ana before cy, ben before dan
print("top first:       ", sorted(students, key=lambda s: -s[1]))
words = ["banana", "fig", "apple", "kiwi"]
print("by length then alpha:", sorted(words, key=lambda w: (len(w), w)))`,
    output: `bubble: [3, 9, 10, 27, 38, 43, 82] (20 comparisons, 11 swaps)
merge:  [3, 9, 10, 27, 38, 43, 82]
quick:  [3, 9, 10, 27, 38, 43, 82]
original untouched: [38, 27, 43, 3, 9, 82, 10]
by grade (stable): [('ben', 75), ('dan', 75), ('ana', 90), ('cy', 90)]
top first:        [('ana', 90), ('cy', 90), ('ben', 75), ('dan', 75)]
by length then alpha: ['fig', 'kiwi', 'apple', 'banana']`,
    exercise: { en: "Instrument merge_sort to count comparisons and compare it with bubble_sort on a reversed list of 50 numbers and on an already sorted list of 50. Which sort wins in each case, and what does that teach about best case versus worst case?", he: "הוסיפו ל-merge_sort ספירת השוואות והשוו אותו ל-bubble_sort על רשימה הפוכה של 50 מספרים ועל רשימה ממוינת של 50. איזה מיון מנצח בכל מקרה, ומה זה מלמד על מקרה טוב מול מקרה גרוע?" },
    steps: [
      { en: "Lines 3-16: bubble_sort pushes the largest remaining value to the end on each pass. The swapped flag exits early if a full pass makes no swaps.", he: "שורות 3 עד 16: הפונקציה bubble_sort דוחפת את הערך הגדול ביותר שנותר לסוף בכל מעבר. דגל swapped יוצא מוקדם אם מעבר שלם לא עשה החלפות." },
      { en: "Lines 18-30: merge_sort splits the list in half until pieces have at most one element, then merges sorted halves by always taking the smaller front item.", he: "שורות 18 עד 30: הפונקציה merge_sort מפצלת את הרשימה לחצאים עד שלחתיכות יש לכל היותר איבר אחד, ואז ממזגת חצאים ממוינים על ידי לקיחת האיבר הקדמי הקטן יותר תמיד." },
      { en: "Lines 26-27: Using <= in the merge takes from the left half on ties, which preserves the original order of equal elements: that is stability.", he: "שורות 26 עד 27: שימוש ב-<= במיזוג לוקח מהחצי השמאלי בשוויון, ושומר על הסדר המקורי של איברים שווים: זו יציבות." },
      { en: "Lines 32-39: quick_sort partitions around a pivot into smaller, equal and bigger, then recurses. A middle pivot avoids the O(n^2) worst case on sorted input here.", he: "שורות 32 עד 39: הפונקציה quick_sort מחלקת סביב pivot לקטנים, שווים וגדולים, ואז קוראת לעצמה רקורסיבית. Pivot אמצעי מונע כאן את המקרה הגרוע O(n^2) על קלט ממוין." },
      { en: "Lines 49-51: sorted() with key=lambda s: s[1] sorts by grade only, and stability keeps ana before cy since both scored 90 and ana came first.", he: "שורות 49 עד 51: הקריאה sorted() עם key=lambda s: s[1] ממיינת לפי ציון בלבד, והיציבות שומרת את ana לפני cy כי שניהם קיבלו 90 ו-ana באה קודם." },
      { en: "Lines 53-54: A tuple key like (len(w), w) sorts by length first and alphabetically within equal lengths, a pattern you will use constantly.", he: "שורות 53 עד 54: מפתח tuple כמו (len(w), w) ממיין קודם לפי אורך ובתוך אורכים שווים לפי אלפבית, דפוס שתשתמשו בו כל הזמן." },
      { en: "Lines 48-54: In production, prefer built-in Timsort: it is implemented in C, stable, and exploits existing sorted runs that hand-written sorts ignore.", he: "שורות 48 עד 54: בייצור העדיפו את Timsort המובנה: הוא ממומש ב-C, יציב, ומנצל רצפים ממוינים קיימים שמיונים ידניים מתעלמים מהם." },
    ]
  },
  {
    id: "binary-trees-bst",
    title: { en: "Binary trees and BST: insert, search, traversals", he: "עצים בינאריים ו-BST: הכנסה, חיפוש וסיורים" },
    level: "advanced",
    description: {
      en: "A binary tree is a hierarchy where each node has at most two children, left and right, and a binary search tree adds an ordering rule: everything in the left subtree is smaller, everything in the right subtree is bigger. That rule makes search, insert and delete follow a single path down, O(height), which is O(log n) when the tree is balanced and O(n) when it degenerates into a crooked line from sorted insertions. Traversals are how you visit every node: inorder on a BST yields sorted order, preorder visits the parent before children and suits copying a tree, and postorder visits children first and suits deleting or evaluating expressions. Real systems use self-balancing variants like AVL and red-black trees, and databases use B-trees, but the BST idea is the foundation of all of them. In Python there is no built-in tree type, so you build nodes yourself or reach for sorted containers from libraries. The key mental shift is thinking recursively: a tree is a node plus two smaller trees.",
      he: "עץ בינארי הוא היררכיה שבה לכל צומת יש לכל היותר שני ילדים, שמאלי וימני, ועץ חיפוש בינארי מוסיף כלל סדר: כל מה שבתת-העץ השמאלי קטן יותר, וכל מה שבימני גדול יותר. הכלל הזה גורם לחיפוש, הכנסה ומחיקה לעקוב אחרי מסלול יחיד למטה, O(height), שהוא O(log n) כשהעץ מאוזן ו-O(n) כשהוא מתנוון לקו עקום מהכנסות ממוינות. סיורים הם הדרך לבקר בכל צומת: inorder על BST נותן סדר ממוין, preorder מבקר בהורה לפני הילדים ומתאים להעתקת עץ, ו-postorder מבקר בילדים קודם ומתאים למחיקה או לחישוב ביטויים. מערכות אמיתיות משתמשות בגרסאות מאזנות עצמית כמו AVL ועצי red-black, ומסדי נתונים משתמשים ב-B-trees, אבל רעיון ה-BST הוא הבסיס לכולם. ב-Python אין טיפוס עץ מובנה, ולכן בונים צמתים בעצמכם או פונים למכולות ממוינות מספריות. המעבר המחשבתי המרכזי הוא חשיבה רקורסיבית: עץ הוא צומת ועוד שני עצים קטנים יותר."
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

    # The three classic traversals, differing only in WHEN we visit node.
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
print("postorder (root last): ", tree.postorder())
print("contains 35:", tree.contains(35), "| contains 99:", tree.contains(99))
print("height:", tree.height())

# The degenerate case: inserting already-sorted values makes a line.
crooked = BST()
for v in [1, 2, 3, 4, 5, 6, 7, 8]:
    crooked.insert(v)
print("sorted inserts -> height", crooked.height(),
      "| search 8 takes", crooked.contains(8)[1], "steps (O(n)!)")`,
    output: `inorder   (sorted): [20, 30, 35, 40, 50, 60, 70, 80]
preorder  (root first): [50, 30, 20, 40, 35, 70, 60, 80]
postorder (root last):  [20, 35, 40, 30, 60, 80, 70, 50]
contains 35: (True, 4) | contains 99: (False, 3)
height: 4
sorted inserts -> height 8 | search 8 takes 8 steps (O(n)!)`,
    exercise: { en: "Add min_value() and max_value() methods that walk to the leftmost and rightmost nodes, and a count() method using a traversal. Then insert the values 1 to 15 in an order that produces a balanced tree of height 4, and verify with height().", he: "הוסיפו מתודות min_value() ו-max_value() שהולכות לצמתים השמאלי ביותר והימני ביותר, ומתודת count() בעזרת סיור. אחר כך הכניסו את הערכים 1 עד 15 בסדר שיוצר עץ מאוזן בגובה 4, ואמתו בעזרת height()." },
    steps: [
      { en: "Lines 16-24: _insert recurses left or right by comparing with the current node, and creates a new node exactly where it falls off the tree (None).", he: "שורות 16 עד 24: המתודה _insert קוראת לעצמה שמאלה או ימינה לפי השוואה לצומת הנוכחי, ויוצרת צומת חדש בדיוק במקום שבו היא נופלת מהעץ (None)." },
      { en: "Lines 26-34: contains follows one path down, discarding a whole subtree at each step, just like binary search but on a tree shape.", he: "שורות 26 עד 34: המתודה contains עוקבת אחרי מסלול יחיד למטה, ומשליכה תת-עץ שלם בכל צעד, בדיוק כמו חיפוש בינארי אבל בצורת עץ." },
      { en: "Lines 45-67: The three traversals share identical structure; only the position of out.append changes. Inorder on a BST always produces sorted output.", he: "שורות 45 עד 67: שלושת הסיורים חולקים מבנה זהה; רק מיקום ה-out.append משתנה. סיור inorder על BST תמיד מפיק פלט ממוין." },
      { en: "Lines 36-42: height is defined recursively: one plus the taller child's height. It decides whether operations are O(log n) or O(n).", he: "שורות 36 עד 42: הגובה מוגדר רקורסיבית: אחד ועוד גובה הילד הגבוה יותר. הוא קובע אם פעולות הן O(log n) או O(n)." },
      { en: "Lines 79-84: Inserting sorted values sends every new node to the right, producing a linked-list-shaped tree where search degrades to O(n).", he: "שורות 79 עד 84: הכנסת ערכים ממוינים שולחת כל צומת חדש ימינה, ויוצרת עץ בצורת רשימה מקושרת שבו החיפוש מתדרדר ל-O(n)." },
      { en: "Lines 79-84: Self-balancing trees (AVL, red-black) fix that degeneration with rotations after each insert, guaranteeing O(log n) height.", he: "שורות 79 עד 84: עצים מאזנים עצמית (AVL, red-black) מתקנים את ההתנוונות הזו בסיבובים אחרי כל הכנסה, ומבטיחים גובה O(log n)." },
    ]
  },
  {
    id: "heap-priority-queue",
    title: { en: "Heaps and priority queues with heapq", he: "Heap ותור עדיפויות עם heapq" },
    level: "advanced",
    description: {
      en: "A heap is a tree-shaped structure, usually stored in a plain list, that guarantees the smallest element (in a min-heap) is always at the top, without keeping everything fully sorted. That weaker promise is cheaper: peek is O(1), push and pop are O(log n), and building a heap from a list is O(n). A priority queue is the main application: tasks, events or patients are served by urgency rather than arrival order, and schedulers, Dijkstra and top-k problems all rely on it. Python provides heapq, which operates on a regular list where the children of index i live at 2i+1 and 2i+2, and heap[0] is always the minimum. The classic traps are expecting the internal list to be sorted (it is not), and pushing tuples whose second element cannot be compared when priorities tie, which is why a tie-breaker counter is added. For a max-heap, push negative priorities; for the k largest items of a stream, keep a min-heap of size k.",
      he: "Heap הוא מבנה בצורת עץ, שנשמר בדרך כלל ברשימה רגילה, שמבטיח שהאיבר הקטן ביותר (ב-min-heap) תמיד בראש, בלי לשמור הכול ממוין לגמרי. ההבטחה החלשה הזו זולה יותר: הצצה היא O(1), הוספה והוצאה הן O(log n), ובניית heap מרשימה היא O(n). תור עדיפויות הוא היישום המרכזי: משימות, אירועים או מטופלים מטופלים לפי דחיפות ולא לפי סדר הגעה, ומתזמנים, Dijkstra ובעיות top-k כולם מסתמכים עליו. Python מספק את heapq, שעובד על רשימה רגילה שבה הילדים של אינדקס i חיים ב-2i+1 וב-2i+2, ו-heap[0] הוא תמיד המינימום. המלכודות הקלאסיות הן לצפות שהרשימה הפנימית ממוינת (היא לא), ודחיפת tuples שהאיבר השני שלהם אינו ניתן להשוואה כשעדיפויות שוות, ולכן מוסיפים מונה לשבירת שוויון. ל-max-heap דוחפים עדיפויות שליליות; ל-k הפריטים הגדולים ביותר בזרם שומרים min-heap בגודל k."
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
      { en: "Lines 10-11 and 19: heappush inserts while restoring the heap property, so queue[0] is always the most urgent task. Peeking at it costs O(1).", he: "שורות 10 עד 11 ו־19: הפונקציה heappush מכניסה תוך שחזור תכונת ה-heap, ולכן queue[0] הוא תמיד המשימה הדחופה ביותר. הצצה אליו עולה O(1)." },
      { en: "Lines 6-11 and 16: Tuples compare element by element: priority first, then the counter. The counter guarantees ties resolve by arrival order and task values are never compared.", he: "שורות 6 עד 11 ו־16: Tuples מושווים איבר אחרי איבר: קודם עדיפות, אחר כך המונה. המונה מבטיח ששוויונות נפתרים לפי סדר הגעה וערכי המשימות אף פעם לא מושווים." },
      { en: "Lines 20-22: heappop removes the minimum and rebalances the tree in O(log n). Repeated pops therefore yield fully sorted order, which is heapsort.", he: "שורות 20 עד 22: הפונקציה heappop מסירה את המינימום ומאזנת מחדש את העץ ב-O(log n). הוצאות חוזרות נותנות לכן סדר ממוין לגמרי, וזה heapsort." },
      { en: "Lines 25-27: nlargest and nsmallest pick the right strategy internally; for a huge stream with small k, a size-k heap beats sorting everything.", he: "שורות 25 עד 27: הפונקציות nlargest ו-nsmallest בוחרות את האסטרטגיה הנכונה פנימית; לזרם עצום עם k קטן, heap בגודל k מנצח מיון של הכול." },
      { en: "Lines 30-37: top_k keeps only k candidates: heap[0] is the weakest of them, and anything not beating it is discarded immediately.", he: "שורות 30 עד 37: הפונקציה top_k שומרת רק k מועמדים: heap[0] הוא החלש שבהם, וכל מה שלא מנצח אותו נזרק מיד." },
      { en: "Lines 42-45: Negating values turns the min-heap into a max-heap, the standard Python idiom since heapq has no max variant.", he: "שורות 42 עד 45: שלילת ערכים הופכת את ה-min-heap ל-max-heap, האידיום הסטנדרטי ב-Python כי ל-heapq אין גרסת max." },
      { en: "Lines 48-51: heapify rearranges a list in place in O(n). The result obeys the heap property but is not sorted, a very common surprise.", he: "שורות 48 עד 51: הפונקציה heapify מסדרת רשימה במקום ב-O(n). התוצאה מקיימת את תכונת ה-heap אבל אינה ממוינת, הפתעה נפוצה מאוד." },
    ]
  },
  {
    id: "graphs-bfs-dfs",
    title: { en: "Graphs: adjacency lists, BFS and DFS", he: "גרפים: רשימות שכנים, BFS ו-DFS" },
    level: "advanced",
    description: {
      en: "A graph models things and the connections between them: people and friendships, cities and roads, pages and links, tasks and dependencies. The standard representation is an adjacency list, a dict mapping each node to its neighbors, which uses O(V + E) memory and iterates neighbors efficiently, unlike an adjacency matrix that wastes O(V^2) on sparse graphs. Breadth-first search explores level by level using a queue and finds shortest paths in unweighted graphs, while depth-first search dives deep using a stack or recursion and suits connectivity, cycle detection and topological ordering. Both run in O(V + E) and both live or die by the visited set: without it, cycles cause infinite loops and exponential rework. Mark nodes visited when you enqueue them, not when you dequeue, or the same node enters the queue many times. Almost every graph problem is a variation: choose BFS or DFS, define neighbors, and decide what to record along the way.",
      he: "גרף ממדל דברים והקשרים ביניהם: אנשים וחברויות, ערים וכבישים, דפים וקישורים, משימות ותלויות. הייצוג הסטנדרטי הוא רשימת שכנים, dict שממפה כל צומת לשכניו, שמשתמש ב-O(V + E) זיכרון ועובר על שכנים ביעילות, בניגוד למטריצת שכנות שמבזבזת O(V^2) על גרפים דלילים. חיפוש לרוחב סורק רמה אחרי רמה בעזרת תור ומוצא נתיבים קצרים ביותר בגרפים לא משוקללים, בעוד חיפוש לעומק צולל עמוק בעזרת מחסנית או רקורסיה ומתאים לקישוריות, לזיהוי מעגלים ולמיון טופולוגי. שניהם רצים ב-O(V + E) ושניהם חיים או מתים לפי קבוצת visited: בלעדיה מעגלים גורמים ללולאות אינסופיות ולעבודה חוזרת אקספוננציאלית. סמנו צמתים כמבוקרים כשמכניסים אותם לתור, לא כשמוציאים, אחרת אותו צומת נכנס לתור פעמים רבות. כמעט כל בעיית גרפים היא וריאציה: בחרו BFS או DFS, הגדירו שכנים, והחליטו מה לרשום בדרך."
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

order, distance, _ = bfs("ana")
print("BFS order from ana:", order)
print("distances from ana:", distance)
print("shortest ana -> fay:", shortest_path("ana", "fay"))
print("shortest ana -> gil:", shortest_path("ana", "gil"))
print("DFS order from ana:", dfs("ana"))

# Connected components: BFS/DFS from every unvisited node.
def components():
    seen, result = set(), []
    for node in graph:
        if node not in seen:
            comp, _, _ = bfs(node)
            seen.update(comp)
            result.append(comp)
    return result

print("connected components:", components())`,
    output: `BFS order from ana: ['ana', 'ben', 'cy', 'dan', 'eli', 'fay']
distances from ana: {'ana': 0, 'ben': 1, 'cy': 1, 'dan': 2, 'eli': 2, 'fay': 2}
shortest ana -> fay: ['ana', 'cy', 'fay']
shortest ana -> gil: None
DFS order from ana: ['ana', 'ben', 'dan', 'eli', 'fay', 'cy']
connected components: [['ana', 'ben', 'cy', 'dan', 'eli', 'fay'], ['gil']]`,
    exercise: { en: "Model a small maze as a graph where cells are (row, col) tuples and neighbors are open adjacent cells. Use BFS to find the shortest path from entrance to exit, print the path length, and make sure walls and unreachable exits are handled.", he: "מדלו מבוך קטן כגרף שבו תאים הם tuples של (row, col) ושכנים הם תאים סמוכים פתוחים. השתמשו ב-BFS כדי למצוא את הנתיב הקצר ביותר מהכניסה ליציאה, הדפיסו את אורך הנתיב, וודאו שקירות ויציאות בלתי נגישות מטופלים." },
    steps: [
      { en: "Lines 5-13: The adjacency list stores each undirected edge twice, once from each side, so neighbor lookup is just graph[node].", he: "שורות 5 עד 13: רשימת השכנים שומרת כל קשת לא מכוונת פעמיים, פעם מכל צד, ולכן חיפוש שכנים הוא פשוט graph[node]." },
      { en: "Lines 15-31: BFS uses a FIFO queue, so nodes are processed in increasing distance from the start. First time we reach a node is via a shortest path.", he: "שורות 15 עד 31: החיפוש BFS משתמש בתור FIFO, ולכן צמתים מעובדים במרחק עולה מההתחלה. הפעם הראשונה שמגיעים לצומת היא דרך נתיב קצר ביותר." },
      { en: "Lines 25-30: Marking visited at enqueue time prevents the same neighbor being queued by several parents, keeping the total work O(V + E).", he: "שורות 25 עד 30: סימון visited בזמן ההכנסה לתור מונע מאותו שכן להיכנס לתור מכמה הורים, ושומר על העבודה הכוללת ב-O(V + E)." },
      { en: "Lines 29 and 33-41: parent pointers let shortest_path reconstruct the route by walking backwards from goal to start and reversing.", he: "שורות 29 ו־33 עד 41: מצביעי parent מאפשרים ל-shortest_path לשחזר את המסלול על ידי הליכה אחורה מהיעד להתחלה והיפוך." },
      { en: "Lines 43-58: DFS swaps the queue for a stack, diving deep before backtracking. Same visited logic, very different visit order.", he: "שורות 43 עד 58: החיפוש DFS מחליף את התור במחסנית, וצולל עמוק לפני חזרה אחורה. אותה לוגיקת visited, סדר ביקור שונה מאוד." },
      { en: "Lines 68-75 and 77: components() restarts BFS from every unvisited node, which finds isolated nodes like gil as their own component.", he: "שורות 68 עד 75 ו־77: הפונקציה components() מפעילה BFS מחדש מכל צומת שלא בוקר, ומוצאת צמתים מבודדים כמו gil כרכיב משלהם." },
    ]
  },
  {
    id: "dijkstra-dynamic-programming",
    title: { en: "Dijkstra and an introduction to dynamic programming", he: "Dijkstra ומבוא לתכנון דינמי" },
    level: "expert",
    description: {
      en: "When edges have weights, like road lengths or travel times, plain BFS no longer finds the cheapest route, and Dijkstra algorithm takes over: it repeatedly settles the unsettled node with the smallest known distance, using a priority queue, and relaxes its outgoing edges. With a binary heap it runs in O((V + E) log V) and requires non-negative weights; negative edges need Bellman-Ford instead. Dynamic programming is the sibling idea for optimization problems with overlapping subproblems and optimal substructure: solve each subproblem once, store the answer in a table, and build up. Climbing stairs and coin change are the classic starters, where a naive recursion explodes exponentially but a filled table is linear. The craft is defining the state precisely, what dp[i] means in one sentence, and writing the transition before coding. Greedy algorithms, by contrast, commit to local choices and only work when the problem has the special structure to allow it, as Dijkstra itself shows.",
      he: "כשלקשתות יש משקלים, כמו אורכי כבישים או זמני נסיעה, BFS רגיל כבר לא מוצא את המסלול הזול ביותר, ואלגוריתם Dijkstra נכנס לתמונה: הוא מיישב שוב ושוב את הצומת הלא מיושב עם המרחק הידוע הקטן ביותר, בעזרת תור עדיפויות, ומרפה את הקשתות היוצאות ממנו. עם binary heap הוא רץ ב-O((V + E) log V) ודורש משקלים אי-שליליים; קשתות שליליות צריכות את Bellman-Ford במקום. תכנון דינמי הוא הרעיון האח לבעיות אופטימיזציה עם תת-בעיות חופפות ומבנה אופטימלי: פותרים כל תת-בעיה פעם אחת, שומרים את התשובה בטבלה, ובונים למעלה. טיפוס מדרגות והחזרת מטבעות הם המתחילים הקלאסיים, שבהם רקורסיה נאיבית מתפוצצת אקספוננציאלית אבל טבלה מלאה היא לינארית. המלאכה היא להגדיר את המצב במדויק, מה dp[i] אומר במשפט אחד, ולכתוב את המעבר לפני הקוד. אלגוריתמים חמדניים, לעומת זאת, מתחייבים לבחירות מקומיות ועובדים רק כשלבעיה יש המבנה המיוחד שמאפשר זאת, כפי ש-Dijkstra עצמו מראה."
    },
    language: "Python",
    code: `# Dijkstra for weighted shortest paths + DP for overlapping subproblems.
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
print("cheapest A -> F:", " -> ".join(reversed(path)), "| cost", dist["F"])

# --- Dynamic programming 1: climbing stairs (1 or 2 steps at a time).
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

# --- Dynamic programming 2: fewest coins for an amount.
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
    output: `distances from A: {'A': 0, 'B': 4, 'C': 2, 'D': 9, 'E': 11, 'F': 14}
cheapest A -> F: A -> B -> D -> E -> F | cost 14
ways to climb 10 stairs: 89
min coins for 11 with [1, 2, 5]: 3
min coins for 3 with [2]: -1 (impossible)`,
    exercise: { en: "Extend min_coins to also return which coins were used, by storing a choice array alongside dp. Then add a road that makes a cheaper A to F route appear, rerun Dijkstra, and verify the new path and cost by hand.", he: "הרחיבו את min_coins כך שיחזיר גם אילו מטבעות שימשו, על ידי שמירת מערך בחירות לצד dp. אחר כך הוסיפו כביש שיוצר מסלול זול יותר מ-A ל-F, הריצו שוב את Dijkstra, ואמתו את הנתיב והעלות החדשים ידנית." },
    steps: [
      { en: "Lines 14-24: Dijkstra keeps tentative distances in a heap; popping the smallest distance settles that node forever, because any alternative route would be at least as long.", he: "שורות 14 עד 24: האלגוריתם Dijkstra שומר מרחקים זמניים ב-heap; הוצאת המרחק הקטן ביותר מיישבת את הצומת לתמיד, כי כל מסלול חלופי יהיה לפחות באותו אורך." },
      { en: "Lines 25-30: Relaxing an edge means checking whether going through the current node improves the neighbor known distance, and updating dist and prev if so.", he: "שורות 25 עד 30: הרפיית קשת פירושה בדיקה אם מעבר דרך הצומת הנוכחי משפר את המרחק הידוע של השכן, ועדכון dist ו-prev אם כן." },
      { en: "Lines 19 and 22-24: Stale heap entries are skipped with the settled set, the standard lazy-deletion trick instead of updating priorities inside the heap.", he: "שורות 19 ו־22 עד 24: רשומות heap מיושנות מדולגות בעזרת קבוצת settled, טריק המחיקה העצלה הסטנדרטי במקום עדכון עדיפויות בתוך ה-heap." },
      { en: "Lines 44-52: climb_stairs defines dp[i] in one sentence, then the transition dp[i] = dp[i-1] + dp[i-2] falls out naturally. Keeping two variables gives O(1) memory.", he: "שורות 44 עד 52: הפונקציה climb_stairs מגדירה את dp[i] במשפט אחד, ואז המעבר dp[i] = dp[i-1] + dp[i-2] נופל באופן טבעי. שמירת שני משתנים נותנת זיכרון O(1)." },
      { en: "Lines 57-65: min_coins fills the table amount by amount: dp[a] tries every coin as the last coin used and takes the best. Infinity marks unreachable amounts.", he: "שורות 57 עד 65: הפונקציה min_coins ממלאת את הטבלה סכום אחרי סכום: dp[a] מנסה כל מטבע כמטבע האחרון ששימש ולוקחת את הטוב ביותר. אינסוף מסמן סכומים בלתי ניתנים להשגה." },
      { en: "Lines 1-68: Both halves share one moral: never solve the same subproblem twice. Dijkstra settles each node once, DP fills each table cell once.", he: "שורות 1 עד 68: לשני החצאים מוסר השכל אחד: לעולם אל תפתרו את אותה תת-בעיה פעמיים. Dijkstra מיישב כל צומת פעם אחת, ותכנון דינמי ממלא כל תא טבלה פעם אחת." },
    ]
  },
];

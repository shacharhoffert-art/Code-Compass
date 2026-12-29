import type { Operation } from "./languages";

/**
 * Advanced comparison topics.
 *
 * Each topic is one record keyed by language id, and every language in the
 * topic uses the SAME operation id. That is what lets compare.tsx line the
 * six implementations up side by side in one matrix row, while all.ts merges
 * them into each language page and the search index.
 *
 * Topics: references/pointers, dynamic lists, hash maps, deep OOP,
 * generics/templates, memory management, concurrency, lambdas, collection
 * pipelines, custom sorting and binary search, across Python, JavaScript,
 * Java, C++, C and C#.
 */
const advancedTopics: Record<string, Operation>[] = [
  // ------------------------------------------------------------------
  // references-and-pointers
  // ------------------------------------------------------------------
  {
    python: {
      id: "references-and-pointers",
      category: "Advanced",
      name: "References: Names Point at Objects",
      description: { en: "Python names are labels pointing at objects. Assignment copies the reference, not the object, so two names can mutate one shared list. There is no pointer arithmetic. Immutable values feel like copies because rebinding only moves the label. None is a single object meaning no value, tested with is. Copy explicitly with list(a) for independence; that copy is shallow.", he: "מה זה? בפייתון משתנה הוא שם (תווית) שמצביע על אובייקט, לא קופסה שמכילה את הערך עצמו. אובייקט הוא יחידת נתונים בזיכרון, למשל רשימה או מספר. למה זה קיים? כדי שאפשר יהיה להעביר ולשתף מבני נתונים גדולים בלי להעתיק אותם בכל השמה או קריאה לפונקציה. איזו בעיה זה פותר, ומה קורה בלי זה? אם כל השמה הייתה מעתיקה, שינוי ברשימה דרך שם אחד לא היה נראה דרך שם אחר, וכל העברה הייתה יקרה. איך זה עובד? השמה מעתיקה את ההפניה (הכתובת הפנימית לאובייקט), לא את האובייקט. לכן שני שמות יכולים להצביע על אותה רשימה, ושינוי (mutation) דרך אחד נראה דרך השני. מה הייחוד בפייתון? אין מצביעים (pointers) שאפשר לעשות עליהם חשבון כתובות, ואין דרך לקבל כתובת גולמית. ערכים שלא ניתנים לשינוי במקום (immutable), כמו int ומחרוזת, מרגישים כמו העתק כי השמה מחדש רק מחברת את השם לאובייקט אחר. None הוא אובייקט יחיד שמשמעותו אין ערך. מתי כן ומתי לא? שתפו הפניה כשאתם רוצים ששני שמות יראו אותם שינויים; העתיקו במפורש עם list(a) כשאתם רוצים עצמאות, וזכרו שזו העתקה רדודה (shallow): הרשימה החיצונית חדשה אבל האיברים בפנים עדיין משותפים." },
      code: `# Names are labels pointing at objects, not boxes holding them
a = [1, 2, 3]
b = a              # b points at the SAME list, nothing is copied
b.append(4)
print(a)           # changed through b
print(a is b)      # identity: literally the same object

c = list(a)        # an explicit copy gets its own object
c.append(5)
print(a, c)

x = 10
y = x
y = 20             # rebinds y only; ints are immutable
print(x, y)

nothing = None     # Python's null: an object meaning "no value"
print(nothing is None)`,
      output: `[1, 2, 3, 4]
True
[1, 2, 3, 4] [1, 2, 3, 4, 5]
10 20
True`,
      steps: [
        { en: "Lines 1-2: A comment states the idea, then one list [1,2,3] is created and the name a is bound to it.", he: "שורות 1–2: הערה שמסכמת את הרעיון, ואז נוצרת רשימה אחת [1,2,3] והשם a מחובר אליה." },
        { en: "Line 3: b = a copies only the reference: b and a now point at the very same list, nothing is copied.", he: "שורה 3: b = a מעתיק את ההפניה בלבד: b ו-a מצביעים כעת על אותה רשימה ממש, שום איבר לא הועתק." },
        { en: "Line 4: b.append(4) mutates the list itself to [1,2,3,4]; since a points at it too, a sees the change.", he: "שורה 4: b.append(4) משנה את הרשימה עצמה ל-[1,2,3,4]. מכיוון ש-a מצביע עליה גם, השינוי ייראה דרכו." },
        { en: "Line 5: Printing a gives [1, 2, 3, 4], proving the change through b is visible through a.", he: "שורה 5: מדפיס את a ומקבל [1, 2, 3, 4], ההוכחה שהשינוי דרך b נראה דרך a." },
        { en: "Line 6: a is b tests identity, literally the same object, and returns True; == would compare contents instead.", he: "שורה 6: a is b בודק זהות, כלומר האם זה אותו אובייקט בזיכרון, ומחזיר True. זה שונה מ-== שמשווה תוכן." },
        { en: "Line 8: c = list(a) creates a new list holding [1,2,3,4]; c is now independent of a at the outer level.", he: "שורה 8: c = list(a) יוצר רשימה חדשה עם אותם איברים [1,2,3,4]. מעכשיו c עצמאית מ-a ברמה החיצונית." },
        { en: "Lines 9-10: c.append(5) makes c [1,2,3,4,5] without touching a, and the print shows a then c.", he: "שורות 9–10: c.append(5) הופך את c ל-[1,2,3,4,5] בלי לגעת ב-a, וההדפסה מראה a ואחריה c." },
        { en: "Lines 12-13: x is bound to the int 10 and y = x binds y to that same int object; still no value copy.", he: "שורות 12–13: x מחובר למספר 10, ו-y = x מחבר את y לאותו אובייקט מספר. עדיין אין העתקה של ערך." },
        { en: "Lines 14-15: y = 20 cannot change 10 (ints are immutable); it rebinds y to the object 20, so it prints 10 20.", he: "שורות 14–15: y = 20 לא משנה את 10 (מספרים לא ניתנים לשינוי במקום), אלא מחבר את y לאובייקט 20. לכן מודפס 10 20." },
        { en: "Lines 17-18: nothing is bound to None, the single no-value object. The correct test is is None, printing True.", he: "שורות 17–18: nothing מחובר ל-None, האובייקט היחיד שמשמעותו אין ערך. הבדיקה הנכונה היא is None, ומודפס True." },
      ],
    },
    javascript: {
      id: "references-and-pointers",
      category: "Advanced",
      name: "References: Objects vs Primitives",
      description: { en: "Primitives (number, string, boolean) copy by value; objects and arrays are handled through references, so assignment shares one object. There are no pointers or addresses. null means intentionally empty, undefined means not set, and typeof null === 'object' is a legacy bug. Spread [...a] makes a shallow copy. const prevents rebinding, not mutation.", he: "מה זה? ב-JavaScript יש שני סוגי ערכים: פרימיטיבים (primitive), ערכים פשוטים כמו number, string ו-boolean, ואובייקטים (כולל מערכים ופונקציות). למה ההבחנה קיימת? כי אובייקט יכול להיות גדול ומשותף, והעתקתו בכל השמה הייתה יקרה ומונעת שיתוף מכוון. איזו בעיה זה פותר, ומה קורה בלי זה? בלי הפניות, כל פונקציה שמקבלת מערך הייתה מקבלת עותק, ושינוייה לא היו חוזרים לקורא. איך זה עובד? פרימיטיב מועתק לפי ערך: y = x נותן עותק עצמאי. אובייקט מועבר בהפניה: ההשמה מעתיקה את ההפניה, כך ששני משתנים חולקים אובייקט אחד ושינוי דרך אחד נראה דרך השני. מה הייחוד? אין מצביעים ואין כתובות, ויש שני ערכי ריק שונים: null פירושו ריק במכוון, undefined פירושו לא הוגדר עדיין. typeof null מחזיר object, באג היסטורי שנשמר לתאימות. מתי כן ומתי לא? שתפו אובייקט כששיתוף הוא הכוונה; כשצריך עצמאות העתיקו עם spread, למשל [...a], אבל זו העתקה רדודה: אובייקטים מקוננים עדיין משותפים. שימו לב ש-const מונע השמה מחדש של המשתנה, לא שינוי תוכן האובייקט." },
      code: `// Objects and arrays are shared by reference
const a = [1, 2, 3];
const b = a;           // same array, not a copy
b.push(4);
console.log(a);
console.log(a === b);  // identity: same object

const c = [...a];      // spread makes a shallow copy
c.push(5);
console.log(a, c);

// Primitives are copied by value
let x = 10;
let y = x;
y = 20;
console.log(x, y);

// null = intentionally empty, undefined = never set
let nothing = null;
console.log(nothing === null, typeof nothing); // "object" is a legacy bug`,
      output: `[ 1, 2, 3, 4 ]
true
[ 1, 2, 3, 4 ] [ 1, 2, 3, 4, 5 ]
10 20
true object`,
      steps: [
        { en: "Lines 1-2: A comment, then one array [1,2,3] is created and the constant a points at it.", he: "שורות 1–2: הערה, ואז נוצר מערך אחד [1,2,3] והמשתנה הקבוע a מצביע עליו." },
        { en: "Line 3: const b = a copies the reference: b and a share the same array, no copy is made.", he: "שורה 3: const b = a מעתיק את ההפניה: b ו-a חולקים את אותו מערך, לא נוצר עותק." },
        { en: "Lines 4-5: b.push(4) appends 4 to the shared array, so printing a shows [ 1, 2, 3, 4 ].", he: "שורות 4–5: b.push(4) מוסיף 4 למערך המשותף, ולכן הדפסת a מראה [ 1, 2, 3, 4 ]." },
        { en: "Line 6: a === b compares identity for objects, not contents, and returns true for the same array.", he: "שורה 6: a === b משווה זהות אצל אובייקטים, לא תוכן, ומחזיר true כי זה אותו מערך." },
        { en: "Line 8: [...a] builds a new array with [1,2,3,4]. It is shallow: object elements would still be shared.", he: "שורה 8: [...a] בונה מערך חדש עם אותם איברים [1,2,3,4]. זו העתקה רדודה: איברים שהם אובייקטים היו נשארים משותפים." },
        { en: "Lines 9-10: c.push(5) changes only c; the print shows a without 5 and c with 5.", he: "שורות 9–10: c.push(5) משנה רק את c, וההדפסה מראה a בלי 5 ואת c עם 5." },
        { en: "Lines 12-14: x gets 10 and y = x copies the primitive value itself, so y is an independent 10.", he: "שורות 12–14: x מקבל 10, ו-y = x מעתיק את הערך הפרימיטיבי עצמו, כך ש-y הוא עותק עצמאי של 10." },
        { en: "Lines 15-16: y = 20 changes only y, printing 10 20.", he: "שורות 15–16: y = 20 משנה רק את y, ומודפס 10 20." },
        { en: "Lines 18-19: A comment distinguishing null from undefined, then nothing is set to null, deliberately empty.", he: "שורות 18–19: הערה שמבחינה בין null ל-undefined, ואז nothing מקבל null, כלומר ריק במכוון." },
        { en: "Line 20: nothing === null is true, and typeof nothing is object due to a legacy bug, not because null is an object.", he: "שורה 20: nothing === null מחזיר true, ו-typeof nothing מחזיר object בגלל באג היסטורי, לא כי null הוא אובייקט." },
      ],
    },
    java: {
      id: "references-and-pointers",
      category: "Advanced",
      name: "References, Heap and null",
      description: { en: "Primitives are plain values copied on assignment; objects live on the heap and variables hold references, copied by value. A method can mutate your list but cannot reseat your variable. == compares references, equals compares contents, and null points at nothing, causing NullPointerException when dereferenced.", he: "מה זה? ב-Java העולם מתחלק לשניים: פרימיטיבים (int, double, boolean ועוד) שהם ערכים פשוטים, ואובייקטים שחיים תמיד בערימה (heap, אזור הזיכרון לאובייקטים). משתנה של אובייקט לא מכיל את האובייקט אלא הפניה אליו. למה זה קיים? כדי שאובייקטים גדולים יוכלו להיות משותפים ולהשתנות במקום אחד בלי העתקות. איזו בעיה זה פותר, ומה קורה בלי זה? בלי הפניות, מתודה שמקבלת רשימה לא הייתה יכולה לשנות את הרשימה של הקורא. איך זה עובד? השמה של פרימיטיב מעתיקה ערך. השמה של אובייקט מעתיקה את ההפניה לפי ערך: שתי הפניות לאובייקט אחד. לכן מתודה יכולה לשנות את תוכן הרשימה שלכם, אבל לא יכולה להחליף את המשתנה שלכם באובייקט אחר. מה הייחוד? אין מצביעים ואין חשבון כתובות. == משווה הפניות (האם זה אותו אובייקט), ו-equals משווה תוכן. null הוא הפניה שלא מצביעה על כלום, וקריאת מתודה עליה זורקת NullPointerException. מתי כן ומתי לא? השתמשו ב-== לפרימיטיבים ולבדיקת זהות או null, וב-equals להשוואת תוכן של אובייקטים, במיוחד מחרוזות. העתיקו רשימה במפורש עם new ArrayList<>(a) כשצריך עצמאות." },
      code: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        // Primitives: copied by value
        int x = 10;
        int y = x;
        y = 20;
        System.out.println(x + " " + y);

        // Objects live on the heap; variables hold references
        List<String> a = new ArrayList<>(List.of("Dana", "Noam"));
        List<String> b = a;        // copies the reference, not the list
        b.add("Maya");
        System.out.println(a);     // changed through b
        System.out.println(a == b); // same object

        List<String> c = new ArrayList<>(a); // a real copy
        c.add("Tom");
        System.out.println(a + " / " + c);

        // == compares references, equals compares contents
        String s1 = new String("hi");
        String s2 = new String("hi");
        System.out.println((s1 == s2) + " " + s1.equals(s2));

        String nothing = null;     // reference to no object
        System.out.println(nothing == null);
        // nothing.length() would throw NullPointerException
    }
}`,
      output: `10 20
[Dana, Noam, Maya]
true
[Dana, Noam, Maya] / [Dana, Noam, Maya, Tom]
false true
true`,
      steps: [
        { en: "Line 1: Importing java.util.* brings in List, ArrayList and List.of used below.", he: "שורה 1: ייבוא java.util.* מביא את List, ArrayList ו-List.of שישמשו בהמשך." },
        { en: "Lines 3-4: The Main class and main method, the entry point. args holds command-line arguments, unused here.", he: "שורות 3–4: הגדרת המחלקה Main והמתודה main, נקודת הכניסה שממנה התוכנית רצה. args הם ארגומנטים משורת הפקודה, לא בשימוש כאן." },
        { en: "Lines 5-7: x gets 10 and y = x copies the primitive value, so y is independent.", he: "שורות 5–7: x מקבל 10, ו-y = x מעתיק את הערך הפרימיטיבי, כך ש-y עצמאי." },
        { en: "Lines 8-9: y = 20 changes only y, printing 10 20.", he: "שורות 8–9: y = 20 משנה רק את y, ומודפס 10 20." },
        { en: "Lines 11-12: An ArrayList object with Dana and Noam is created on the heap; a holds a reference. List is the interface, ArrayList the implementation.", he: "שורות 11–12: נוצר אובייקט ArrayList בערימה עם Dana ו-Noam, ו-a מחזיק הפניה אליו. List הוא הממשק, ArrayList המימוש." },
        { en: "Line 13: b = a copies the reference: b and a point at the same list.", he: "שורה 13: b = a מעתיק את ההפניה: b ו-a מצביעים על אותה רשימה." },
        { en: "Lines 14-15: b.add appends Maya to the shared list, so printing a shows [Dana, Noam, Maya].", he: "שורות 14–15: b.add מוסיף Maya לרשימה המשותפת, ולכן הדפסת a מראה [Dana, Noam, Maya]." },
        { en: "Line 16: a == b checks whether the references are equal, the same object, returning true.", he: "שורה 16: a == b בודק אם ההפניות שוות, כלומר אותו אובייקט, ומחזיר true." },
        { en: "Lines 18-20: new ArrayList<>(a) creates a new list with the same elements. Adding Tom to c leaves a unchanged; both are printed.", he: "שורות 18–20: new ArrayList<>(a) יוצר רשימה חדשה עם אותם איברים. הוספת Tom ל-c לא משפיעה על a, וההדפסה מראה את שתיהן." },
        { en: "Lines 22-24: A comment on == versus equals, then two separate hi strings are created explicitly with new String.", he: "שורות 22–24: הערה על == מול equals, ואז נוצרות שתי מחרוזות hi נפרדות במפורש עם new String." },
        { en: "Line 25: s1 == s2 is false (two objects) but s1.equals(s2) is true (same content), printing false true.", he: "שורה 25: s1 == s2 הוא false כי אלה שני אובייקטים, אבל s1.equals(s2) הוא true כי התוכן שווה. מודפס false true." },
        { en: "Lines 27-28: nothing is set to null, a reference to no object, and nothing == null returns true.", he: "שורות 27–28: nothing מקבל null, הפניה שלא מצביעה על אובייקט, והבדיקה nothing == null מחזירה true." },
        { en: "Lines 29-31: A comment warns that calling length on null would throw NullPointerException, then main and the class close.", he: "שורות 29–31: הערה מזהירה שקריאת length על null הייתה זורקת NullPointerException, ואז נסגרים main והמחלקה." },
      ],
    },
    cpp: {
      id: "references-and-pointers",
      category: "Advanced",
      name: "Values, References and Pointers",
      description: { en: "C++ offers values that copy, references that permanently alias an object (never null, never reseated), and pointers holding an address (nullable, reseatable, dereferenced with *). Locals live on the stack; new allocates on the heap until delete. Prefer values, references and smart pointers; raw owning pointers risk dangling pointers.", he: "מה זה? ב-C++ יש שלוש דרכים להחזיק נתון: ערך (value) ששייך למשתנה ומועתק בהשמה, הפניה (reference) שהיא כינוי קבוע לאובייקט קיים, ומצביע (pointer) שמחזיק כתובת בזיכרון. למה שלושתן קיימות? כי C++ נותנת שליטה מלאה: לפעמים רוצים העתק עצמאי, לפעמים גישה לאותו אובייקט בלי העתקה, ולפעמים מבנה דינמי שיכול להצביע על כלום או לעבור לאובייקט אחר. איזו בעיה זה פותר, ומה קורה בלי זה? בלי הפניות ומצביעים, כל העברה לפונקציה הייתה מעתיקה, ופונקציה לא הייתה יכולה לשנות את נתוני הקורא. איך זה עובד? משתנה מקומי חי במחסנית (stack) ונהרס ביציאה מהתחום. הפניה חייבת להיקשר לאובייקט ביצירתה, לא יכולה להיות null ולא יכולה לעבור לאובייקט אחר. מצביע יכול להיות nullptr, יכול להשתנות, ו-*p ניגש לערך שבכתובת. new מקצה אובייקט בערימה (heap) שחי עד delete. מה הייחוד? השליטה והסיכון בידיכם: מצביע לאובייקט שנמחק הוא dangling pointer, ושימוש בו הוא התנהגות לא מוגדרת. מתי כן ומתי לא? העדיפו ערכים והפניות; השתמשו במצביע חכם כמו unique_ptr לבעלות על אובייקט בערימה, ובמצביע גולמי רק לצפייה בלי בעלות או כשה-null הוא מצב לגיטימי." },
      code: `#include <iostream>
#include <vector>
using namespace std;

int main() {
    cout << boolalpha;
    // Value: assignment copies
    int x = 10;
    int y = x;
    y = 20;
    cout << x << " " << y << "\\n";

    // Reference: an alias, cannot be null or reseated
    vector<int> a = {1, 2, 3};
    vector<int>& ref = a;
    ref.push_back(4);
    cout << a.size() << " " << a.back() << "\\n";

    // Pointer: holds an address, * dereferences it
    int* p = &x;
    *p = 42;                       // write through the pointer
    cout << x << "\\n";

    int* nothing = nullptr;        // the modern null pointer
    cout << (nothing == nullptr) << "\\n";

    // Heap object: lives until delete (prefer unique_ptr in real code)
    int* heap = new int(7);
    cout << *heap << "\\n";
    delete heap;
    heap = nullptr;                // avoid a dangling pointer
}`,
      output: `10 20
4 4
42
true
7`,
      steps: [
        { en: "Lines 1-3: Including iostream for printing and vector for a dynamic list; using namespace std avoids writing std:: everywhere.", he: "שורות 1–3: ייבוא iostream להדפסה ו-vector לרשימה דינמית, ו-using namespace std חוסך כתיבת std:: לפני כל שם." },
        { en: "Lines 5-6: main begins; boolalpha makes bool values print as true/false instead of 1/0.", he: "שורות 5–6: תחילת main, ו-boolalpha גורם לערכי bool להיות מודפסים כ-true/false במקום 1/0." },
        { en: "Lines 7-9: A comment, then x gets 10 and y = x copies the value, so y is independent.", he: "שורות 7–9: הערה, ואז x מקבל 10 ו-y = x מעתיק את הערך, כך ש-y עצמאי." },
        { en: "Lines 10-11: y = 20 changes only y, printing 10 20.", he: "שורות 10–11: y = 20 משנה רק את y, ומודפס 10 20." },
        { en: "Lines 13-14: A comment, then a vector holding 1,2,3 named a. It is a value object: a itself owns the data.", he: "שורות 13–14: הערה, ואז נוצר vector עם 1,2,3 בשם a. זה אובייקט ערך: a עצמו הבעלים של הנתונים." },
        { en: "Line 15: vector<int>& ref = a creates a reference, a permanent alias for a; ref and a are one object with two names.", he: "שורה 15: vector<int>& ref = a יוצר הפניה, כינוי קבוע ל-a. מעכשיו ref ו-a הם אותו אובייקט בשני שמות." },
        { en: "Lines 16-17: ref.push_back(4) appends through the alias, so a.size is 4 and a.back is 4.", he: "שורות 16–17: ref.push_back(4) מוסיף דרך הכינוי, ולכן a.size הוא 4 ו-a.back הוא 4." },
        { en: "Lines 19-20: A comment, then int* p = &x stores the address of x in p; & means address of.", he: "שורות 19–20: הערה, ואז int* p = &x שומר ב-p את הכתובת של x. & פירושו כתובת של." },
        { en: "Lines 21-22: *p = 42 writes 42 to the address p holds, that is into x itself, so 42 is printed.", he: "שורות 21–22: *p = 42 כותב 42 לכתובת ש-p מחזיק, כלומר לתוך x עצמו, ולכן מודפס 42." },
        { en: "Lines 24-25: nothing gets nullptr, the pointer to nothing, and comparing with nullptr returns true.", he: "שורות 24–25: nothing מקבל nullptr, המצביע שלא מצביע על כלום, וההשוואה ל-nullptr מחזירה true." },
        { en: "Lines 27-28: A comment, then new int(7) allocates an int on the heap holding 7 and returns its address to heap.", he: "שורות 27–28: הערה, ואז new int(7) מקצה מספר בערימה עם הערך 7 ומחזיר את כתובתו ל-heap." },
        { en: "Line 29: *heap reads the value at the address, 7, and prints it.", he: "שורה 29: *heap קורא את הערך שבכתובת, 7, ומדפיס אותו." },
        { en: "Lines 30-32: delete heap frees the memory and assigning nullptr prevents accidental use of the old address. main ends.", he: "שורות 30–32: delete heap משחרר את הזיכרון, והשמת nullptr מונעת שימוש בטעות בכתובת הישנה. סוף main." },
      ],
    },
    c: {
      id: "references-and-pointers",
      category: "Advanced",
      name: "Pointers: Addresses You Control",
      description: { en: "A pointer holds a memory address: &x takes an address, *p dereferences it. C passes by value, so passing an address is how a function mutates the caller's variable. Pointer arithmetic steps by element. malloc allocates on the heap until a matching free; NULL means points at nothing, and dereferencing NULL or freed memory is undefined behavior.", he: "מה זה? מצביע (pointer) ב-C הוא משתנה שמחזיק כתובת בזיכרון. &x נותן את הכתובת של x, ו-*p ניגש לערך שבכתובת ש-p מחזיק, פעולה שנקראת dereference. למה זה קיים? כי C מעבירה לפונקציות עותקים של ערכים בלבד, אז הדרך היחידה שפונקציה תשנה משתנה של הקורא היא לקבל את כתובתו. מצביעים גם מאפשרים זיכרון דינמי ומבני נתונים כמו רשימות מקושרות. איזו בעיה זה פותר, ומה קורה בלי זה? בלי מצביעים אין שינוי של נתוני הקורא, אין מערכים בגודל שנקבע בזמן ריצה, ואין מבנים שגדלים. איך זה עובד? חשבון מצביעים זז באיברים, לא בבתים: p + 2 מצביע שני איברים קדימה. malloc מקצה בלוק בערימה (heap) שחי עד free תואם. NULL מסמן לא מצביע על כלום. מה הייחוד והסיכון? אין בדיקות: קריאה דרך NULL או דרך זיכרון ששוחרר היא התנהגות לא מוגדרת (undefined behavior), כלומר התוכנית יכולה לקרוס או להתנהג בכל דרך. מתי כן ומתי לא? השתמשו במצביע כשצריך שינוי אצל הקורא או זיכרון דינמי; אחרת העבירו ערך פשוט. תמיד בדקו ש-malloc לא החזיר NULL, ושחררו כל בלוק פעם אחת בדיוק." },
      code: `#include <stdio.h>
#include <stdlib.h>

// C passes by value, so pass an address to mutate the caller's int
void increment(int *n) {
    (*n)++;
}

int main(void) {
    int x = 10;              // lives on the stack
    int *p = &x;             // p holds the address of x
    *p = 42;                 // write through the pointer
    printf("%d\\n", x);

    increment(&x);
    printf("%d\\n", x);

    int arr[] = {1, 2, 3};
    int *first = arr;        // array name decays to &arr[0]
    printf("%d %d\\n", *first, *(first + 2)); // arithmetic steps by element

    int *heap = malloc(sizeof(int));  // heap block, you own it
    if (heap == NULL) return 1;
    *heap = 7;
    printf("%d\\n", *heap);
    free(heap);
    heap = NULL;             // dangling pointer made harmless
    printf("%s\\n", heap == NULL ? "null" : "set");
    return 0;
}`,
      output: `42
43
1 3
7
null`,
      steps: [
        { en: "Lines 1-2: Including stdio.h for printf and stdlib.h for malloc, free and NULL.", he: "שורות 1–2: ייבוא stdio.h ל-printf ו-stdlib.h ל-malloc, free ו-NULL." },
        { en: "Lines 4-5: A comment explains C passes copies, then increment is defined taking an int*, an address of an int.", he: "שורות 4–5: הערה מסבירה ש-C מעבירה עותקים, ואז מוגדרת increment שמקבלת int*, כתובת של מספר." },
        { en: "Lines 6-7: (*n)++ increments the value at address n by 1; parentheses matter: dereference first, then increment.", he: "שורות 6–7: (*n)++ מגדיל את הערך שבכתובת n ב-1. הסוגריים חשובים: קודם ניגשים לערך, אחר כך מגדילים אותו." },
        { en: "Lines 9-10: main begins and x is created on the stack holding 10.", he: "שורות 9–10: תחילת main, ו-x נוצר במחסנית עם הערך 10." },
        { en: "Line 11: int *p = &x stores the address of x in p.", he: "שורה 11: int *p = &x שומר ב-p את הכתובת של x." },
        { en: "Lines 12-13: *p = 42 writes 42 into x through the address, so printf prints 42.", he: "שורות 12–13: *p = 42 כותב 42 לתוך x דרך הכתובת, ולכן printf מדפיס 42." },
        { en: "Lines 15-16: increment(&x) passes x's address, the function raises x to 43, and 43 is printed.", he: "שורות 15–16: increment(&x) מעביר את כתובת x, הפונקציה מגדילה את x ל-43, ומודפס 43." },
        { en: "Lines 18-19: An array arr holding 1,2,3 is created; first receives arr, which decays to the address of element 0.", he: "שורות 18–19: נוצר מערך arr עם 1,2,3, ו-first מקבל את arr, שהופך אוטומטית לכתובת האיבר הראשון." },
        { en: "Line 20: *first is 1 and *(first + 2) steps two elements ahead and reads 3, printing 1 3.", he: "שורה 20: *first הוא 1, ו-*(first + 2) קופץ שני איברים קדימה וקורא 3. מודפס 1 3." },
        { en: "Line 22: malloc(sizeof(int)) allocates heap space for one int and returns its address to heap.", he: "שורה 22: malloc(sizeof(int)) מקצה בערימה מקום למספר אחד ומחזיר את כתובתו ל-heap." },
        { en: "Line 23: If allocation failed and heap is NULL, the program exits with error code 1 instead of crashing.", he: "שורה 23: אם ההקצאה נכשלה ו-heap הוא NULL, התוכנית יוצאת עם קוד שגיאה 1 במקום לקרוס." },
        { en: "Lines 24-25: *heap = 7 writes 7 into the block and printf reads and prints 7.", he: "שורות 24–25: *heap = 7 כותב 7 לבלוק, ו-printf קורא ומדפיס 7." },
        { en: "Lines 26-27: free(heap) releases the block and heap = NULL marks the pointer as no longer valid.", he: "שורות 26–27: free(heap) משחרר את הבלוק, ו-heap = NULL מסמן שהמצביע כבר לא תקף." },
        { en: "Lines 28-30: The conditional checks whether heap is NULL and prints null; main returns 0 for success.", he: "שורות 28–30: הביטוי התנאי בודק אם heap הוא NULL ומדפיס null, ואז main מחזיר 0, הצלחה." },
      ],
    },
    csharp: {
      id: "references-and-pointers",
      category: "Advanced",
      name: "Value Types, Reference Types and ref",
      description: { en: "Value types (int, struct, enum) copy on assignment; reference types (class, string, arrays, List) live on the heap and variables hold references. ref passes the variable itself so a method can change the caller's value. Raw pointers exist only in unsafe blocks; nullable references like string? let the compiler warn about null.", he: "מה זה? ב-C# הטיפוס עצמו קובע את ההתנהגות: טיפוסי ערך (value types) כמו int, double, struct ו-enum מועתקים בהשמה, וטיפוסי הפניה (reference types) כמו class, string, מערכים ו-List חיים בערימה (heap) והמשתנה מחזיק הפניה אליהם. למה זה קיים? כדי שנתונים קטנים ופשוטים יתנהגו כמו ערכים עצמאיים, ואובייקטים גדולים יוכלו להיות משותפים. איזו בעיה זה פותר, ומה קורה בלי זה? בלי ההבחנה, או שכל השמה הייתה מעתיקה אובייקטים גדולים, או ששינוי מספר דרך משתנה אחד היה משנה אותו אצל כולם. איך זה עובד? השמת טיפוס ערך מעתיקה את הערך; השמת טיפוס הפניה מעתיקה את ההפניה, כך ששני משתנים חולקים אובייקט אחד. מילת המפתח ref מעבירה את המשתנה עצמו למתודה, כך שהמתודה יכולה לשנות את הערך אצל הקורא. מה הייחוד? ההבחנה מפורשת בטיפוס, ויש nullable reference types כמו string? שמאפשרים למהדר להזהיר על null אפשרי. מצביעים גולמיים קיימים רק בתוך בלוק unsafe. מתי כן ומתי לא? struct לנתון קטן שמתנהג כערך, class לאובייקט עם זהות ושיתוף, ו-ref רק כשמתודה באמת צריכה להחליף את משתנה הקורא." },
      code: `using System;
using System.Collections.Generic;

class Program
{
    // ref passes the variable itself, not a copy of its value
    static void Increment(ref int n) => n++;

    static void Main()
    {
        // Value type: copied on assignment
        int x = 10;
        int y = x;
        y = 20;
        Console.WriteLine(x + " " + y);

        // Reference type: both variables point at one list on the heap
        var a = new List<string> { "Dana", "Noam" };
        var b = a;
        b.Add("Maya");
        Console.WriteLine(string.Join(", ", a));
        Console.WriteLine(object.ReferenceEquals(a, b));

        Increment(ref x);    // x itself changes
        Console.WriteLine(x);

        string? nothing = null;  // nullable reference, checked by compiler
        Console.WriteLine(nothing == null);
        // nothing.Length would throw NullReferenceException
    }
}`,
      output: `10 20
Dana, Noam, Maya
True
11
True`,
      steps: [
        { en: "Lines 1-2: Importing System for Console and System.Collections.Generic for List.", he: "שורות 1–2: ייבוא System ל-Console ו-System.Collections.Generic ל-List." },
        { en: "Lines 4-7: The Program class, a comment, and Increment taking ref int: the variable itself, not a copy, incremented by 1.", he: "שורות 4–7: הגדרת המחלקה Program, הערה, ומתודה Increment שמקבלת ref int: לא עותק של הערך אלא המשתנה עצמו, ומגדילה אותו ב-1." },
        { en: "Lines 9-10: Main begins, the program entry point.", he: "שורות 9–10: תחילת Main, נקודת הכניסה של התוכנית." },
        { en: "Lines 11-13: A comment, then x gets 10 and y = x copies the int value, so y is independent.", he: "שורות 11–13: הערה, ואז x מקבל 10 ו-y = x מעתיק את ערך ה-int, כך ש-y עצמאי." },
        { en: "Lines 14-15: y = 20 changes only y, printing 10 20.", he: "שורות 14–15: y = 20 משנה רק את y, ומודפס 10 20." },
        { en: "Lines 17-18: A comment, then a heap list with Dana and Noam is created and a references it; var lets the compiler infer the type.", he: "שורות 17–18: הערה, ואז נוצרת רשימה בערימה עם Dana ו-Noam ו-a מחזיק הפניה אליה. var אומר שהמהדר מסיק את הטיפוס." },
        { en: "Line 19: b = a copies the reference: b and a share the same list.", he: "שורה 19: b = a מעתיק את ההפניה: b ו-a חולקים את אותה רשימה." },
        { en: "Lines 20-21: b.Add appends Maya to the shared list and string.Join joins a's items with commas: Dana, Noam, Maya.", he: "שורות 20–21: b.Add מוסיף Maya לרשימה המשותפת, ו-string.Join מחבר את איברי a בפסיקים: Dana, Noam, Maya." },
        { en: "Line 22: object.ReferenceEquals(a, b) tests identity, literally the same object, returning True.", he: "שורה 22: object.ReferenceEquals(a, b) בודק זהות, אותו אובייקט ממש, ומחזיר True." },
        { en: "Lines 24-25: Increment(ref x) passes x itself, so x rises from 10 to 11 in the caller and 11 is printed.", he: "שורות 24–25: Increment(ref x) מעביר את x עצמו, אז x עולה מ-10 ל-11 אצל הקורא, ומודפס 11." },
        { en: "Lines 27-28: nothing of type string? gets null; the question mark declares null is allowed, and the check returns True.", he: "שורות 27–28: nothing מטיפוס string? מקבל null. סימן השאלה מצהיר ש-null מותר, והבדיקה מחזירה True." },
        { en: "Lines 29-31: A comment warns reading Length on null would throw NullReferenceException, then Main and the class close.", he: "שורות 29–31: הערה מזהירה שקריאת Length על null הייתה זורקת NullReferenceException, ואז נסגרים Main והמחלקה." },
      ],
    },
  },
  // ------------------------------------------------------------------
  // dynamic-list
  // ------------------------------------------------------------------
  {
    python: {
      id: "dynamic-list",
      category: "Arrays",
      name: "Dynamic List in Depth",
      description: { en: "A list is a dynamic array of references that grows automatically, over-allocating spare capacity so append is amortized O(1): occasionally it reallocates and copies, but rarely. Insert and remove in the middle shift elements, costing O(n). It mixes types, supports negative indexes and slicing. Use deque for queues and dict or set for fast key lookup.", he: "מה זה? list בפייתון הוא מערך דינמי: רצף מסודר של הפניות לאובייקטים שיכול לגדול ולהתכווץ בזמן ריצה. דינמי פירושו שהגודל לא נקבע מראש. למה זה קיים? כי מערך רגיל בגודל קבוע לא מתאים כשלא יודעים מראש כמה איברים יהיו. איזו בעיה זה פותר, ומה קורה בלי זה? הייתם צריכים להקצות מחדש ולהעתיק ידנית בכל גדילה. איך זה עובד? הרשימה שומרת מקום פנוי מעבר לאיברים (capacity, קיבולת). append בסוף בדרך כלל רק כותב למקום הפנוי, ולכן העלות הממוצעת קבועה, מה שנקרא amortized O(1): מדי פעם נגמר המקום, מוקצה מערך גדול יותר והאיברים מועתקים, אבל זה נדיר. O(1) פירושו זמן שלא גדל עם כמות האיברים, ו-O(n) זמן שגדל ביחס ישר לכמות. הוספה או מחיקה באמצע מזיזה את כל האיברים שאחרי הנקודה, ולכן O(n). מה הייחוד? רשימה יכולה לערבב טיפוסים, אינדקס שלילי סופר מהסוף, ו-slice כמו scores[1:3] יוצר רשימה חדשה מהטווח בלי לכלול את הסוף. מתי כן ומתי לא? list היא ברירת המחדל לרצף; לתור שמוציא מההתחלה השתמשו ב-collections.deque, ולחיפוש מהיר לפי מפתח השתמשו ב-dict או set." },
      code: `names = ["Dana", "Noam", "Maya"]
names.append("Tom")          # amortized O(1): spare capacity is preallocated
names.insert(1, "Lior")      # O(n): everything after shifts right
names.remove("Noam")         # removes first match, O(n)
last = names.pop()           # pop from the end is O(1)
print(names, "popped:", last)
print("len:", len(names), "first:", names[0], "last:", names[-1])

scores = [70, 95, 80, 95]
scores.sort(reverse=True)    # in place; sorted(scores) returns a copy
print(scores)
print("index of 80:", scores.index(80))
print("slice:", scores[1:3]) # a new list, end index excluded

mixed = [1, "two", 3.0]      # allowed, but usually a design smell
print(mixed)`,
      output: `['Dana', 'Lior', 'Maya'] popped: Tom
len: 3 first: Dana last: Maya
[95, 95, 80, 70]
index of 80: 2
slice: [95, 80]
[1, 'two', 3.0]`,
      steps: [
        { en: "Line 1: The list names is created with Dana, Noam, Maya in order.", he: "שורה 1: נוצרת רשימה names עם Dana, Noam, Maya לפי הסדר." },
        { en: "Line 2: append adds Tom at the end, fast on average because spare capacity is preallocated.", he: "שורה 2: append מוסיף Tom בסוף. זה מהיר בממוצע כי יש מקום פנוי מוכן מראש." },
        { en: "Line 3: insert(1, Lior) puts Lior at index 1, shifting Noam, Maya, Tom right; shifting costs O(n).", he: "שורה 3: insert(1, Lior) דוחף את Lior לאינדקס 1 ומזיז את Noam, Maya, Tom ימינה. ההזזה עולה O(n)." },
        { en: "Line 4: remove(Noam) finds the first Noam, deletes it and shifts the rest left.", he: "שורה 4: remove(Noam) מחפש את המופע הראשון של Noam, מוחק אותו ומזיז את שאחריו שמאלה." },
        { en: "Line 5: pop() removes and returns the last item, Tom, into last; popping from the end is O(1).", he: "שורה 5: pop() מוציא ומחזיר את האיבר האחרון, Tom, ושומר אותו ב-last. הוצאה מהסוף היא O(1)." },
        { en: "Line 6: The list [Dana, Lior, Maya] and the popped Tom are printed.", he: "שורה 6: מודפסת הרשימה [Dana, Lior, Maya] והערך שהוצא, Tom." },
        { en: "Line 7: len gives 3, names[0] is Dana, and names[-1] counts from the end giving Maya.", he: "שורה 7: len נותן 3, names[0] הוא Dana, ו-names[-1] סופר מהסוף ונותן Maya." },
        { en: "Line 9: The scores list is created with 70, 95, 80, 95.", he: "שורה 9: נוצרת רשימת ציונים scores עם 70, 95, 80, 95." },
        { en: "Lines 10-11: sort(reverse=True) sorts scores in place descending: 95, 95, 80, 70, and prints it. sorted(scores) would return a new list instead.", he: "שורות 10–11: sort(reverse=True) ממיין את scores במקום, מהגדול לקטן: 95, 95, 80, 70, ומדפיס אותה. sorted(scores) היה מחזיר רשימה חדשה בלי לשנות את המקור." },
        { en: "Line 12: index(80) searches from the start and returns the first index of 80, which is 2.", he: "שורה 12: index(80) מחפש את 80 מההתחלה ומחזיר את האינדקס הראשון שבו הוא נמצא, 2." },
        { en: "Line 13: scores[1:3] is a slice: a new list from index 1 up to before 3, [95, 80]; the original is untouched.", he: "שורה 13: scores[1:3] הוא slice: רשימה חדשה מהאינדקס 1 עד לפני 3, כלומר [95, 80]. המקור לא משתנה." },
        { en: "Lines 15-16: A mixed list of int, string and float: allowed, but usually a design smell; the list is printed.", he: "שורות 15–16: רשימה מעורבת עם מספר, מחרוזת ומספר עשרוני. זה מותר אבל בדרך כלל סימן לעיצוב מבלבל, ומודפסת הרשימה." },
      ],
    },
    javascript: {
      id: "dynamic-list",
      category: "Arrays",
      name: "Dynamic Array in Depth",
      description: { en: "A JavaScript array is a dynamic, heterogeneous list. push and pop at the end are fast; splice inserts or removes anywhere at O(n) shifting cost; slice copies a range. The classic trap: sort without a comparator compares string conversions, so [10, 9, 100] sorts as [10, 100, 9]. at(-1) reads from the end and length is a property.", he: "מה זה? מערך ב-JavaScript הוא רשימה דינמית: רצף מסודר שגדל ומתכווץ בזמן ריצה, והאיברים יכולים להיות מטיפוסים שונים. למה זה קיים? כי לא תמיד יודעים מראש כמה איברים יהיו, ומערך קבוע היה מחייב הקצאה מחדש ידנית. איזו בעיה זה פותר, ומה קורה בלי זה? הייתם מנהלים בעצמכם גודל והעתקות בכל שינוי. איך זה עובד? push ו-pop בסוף מהירים. splice מוסיף או מוחק בכל מקום אבל מזיז את האיברים שאחרי הנקודה, ולכן עולה O(n), זמן שגדל עם כמות האיברים. slice מעתיק טווח בלי לשנות את המקור. מה הייחוד והמלכודת? sort בלי פונקציית השוואה (comparator, פונקציה שמחזירה שלילי, אפס או חיובי לפי הסדר הרצוי) ממיר איברים למחרוזות, אז [10, 9, 100] מתמיין כ-[10, 100, 9]. למספרים חובה להעביר (a, b) => a - b או b - a. at(-1) קורא מהסוף, ו-length הוא מאפיין ולא מתודה. מתי כן ומתי לא? מערך לרצף מסודר; לחיפוש לפי מפתח השתמשו ב-Map, ולאוסף בלי כפילויות ב-Set. הימנעו מ-shift ו-unshift בלולאה כי הם ממספרים מחדש את כל האיברים." },
      code: `const names = ["Dana", "Noam", "Maya"];
names.push("Tom");              // fast: append at the end
names.splice(1, 0, "Lior");     // insert at index 1, shifts the rest
names.splice(names.indexOf("Noam"), 1); // remove one element
const last = names.pop();
console.log(names, "popped:", last);
console.log("length:", names.length, "last:", names.at(-1));

const scores = [70, 95, 80, 95];
scores.sort((a, b) => b - a);   // numeric comparator is mandatory
console.log(scores);
console.log([10, 9, 100].sort());       // default sort is lexicographic
console.log("slice:", scores.slice(1, 3)); // copy, original untouched
console.log("includes 80:", scores.includes(80));`,
      output: `[ 'Dana', 'Lior', 'Maya' ] popped: Tom
length: 3 last: Maya
[ 95, 95, 80, 70 ]
[ 10, 100, 9 ]
slice: [ 95, 80 ]
includes 80: true`,
      steps: [
        { en: "Line 1: The names array is created with Dana, Noam, Maya; const prevents rebinding, not mutation.", he: "שורה 1: נוצר מערך names עם Dana, Noam, Maya. const מונע החלפת המשתנה, לא שינוי המערך." },
        { en: "Line 2: push appends Tom at the end, a fast operation.", he: "שורה 2: push מוסיף Tom בסוף, פעולה מהירה." },
        { en: "Line 3: splice(1, 0, Lior) means at index 1 delete 0 items and insert Lior; the rest shifts right.", he: "שורה 3: splice(1, 0, Lior) אומר: באינדקס 1 מחק 0 איברים והכנס Lior. השאר זז ימינה." },
        { en: "Line 4: indexOf finds Noam's position and splice deletes one item there; the array is now Dana, Lior, Maya, Tom.", he: "שורה 4: indexOf מוצא את מיקום Noam, ו-splice מוחק שם איבר אחד. המערך כעת Dana, Lior, Maya, Tom." },
        { en: "Lines 5-6: pop removes Tom from the end into last; the array [Dana, Lior, Maya] and the popped value are printed.", he: "שורות 5–6: pop מוציא את Tom מהסוף ל-last, ומודפסים המערך [Dana, Lior, Maya] והערך שהוצא." },
        { en: "Line 7: length gives 3 and at(-1) reads the last item, Maya.", he: "שורה 7: length נותן 3, ו-at(-1) קורא את האיבר האחרון, Maya." },
        { en: "Line 9: The scores array is created with 70, 95, 80, 95.", he: "שורה 9: נוצר מערך ציונים scores עם 70, 95, 80, 95." },
        { en: "Lines 10-11: sort with (a, b) => b - a sorts numerically descending in place: 95, 95, 80, 70, and prints.", he: "שורות 10–11: sort עם (a, b) => b - a ממיין מספרית מהגדול לקטן במקום: 95, 95, 80, 70, ומדפיס." },
        { en: "Line 12: Sorting without a comparator compares as strings: 10 before 100 before 9, since 1 is less than 9.", he: "שורה 12: מיון בלי comparator משווה כמחרוזות: 10 לפני 100 לפני 9, כי תו ראשון 1 קטן מ-9." },
        { en: "Line 13: slice(1, 3) copies index 1 up to before 3: [95, 80], without changing scores.", he: "שורה 13: slice(1, 3) מעתיק מהאינדקס 1 עד לפני 3: [95, 80], בלי לשנות את scores." },
        { en: "Line 14: includes(80) checks whether 80 exists and returns true.", he: "שורה 14: includes(80) בודק אם 80 קיים במערך ומחזיר true." },
      ],
    },
    java: {
      id: "dynamic-list",
      category: "Arrays",
      name: "ArrayList in Depth",
      description: { en: "ArrayList is a resizable array: a backing array with spare capacity that grows by about 1.5x when full, so add is amortized O(1) while middle insert or remove shifts elements at O(n). Program against the List interface. Beware remove(int) by index versus remove(Object) by value, and use ensureCapacity when the final size is known.", he: "מה זה? ArrayList היא רשימה דינמית ב-Java: מערך פנימי עם מקום פנוי שגדל אוטומטית. List הוא הממשק (החוזה: מה אפשר לעשות), ו-ArrayList הוא המימוש. למה זה קיים? כי מערך רגיל ב-Java קבוע בגודלו, וכשלא יודעים מראש כמה איברים יהיו צריך רשימה שגדלה. איזו בעיה זה פותר, ומה קורה בלי זה? הייתם מקצים מערך חדש ומעתיקים ידנית בכל גדילה. איך זה עובד? כשנגמר המקום, המערך הפנימי גדל בערך פי 1.5 והאיברים מועתקים, לכן add בסוף הוא בממוצע O(1), זמן קבוע בממוצע. הוספה או מחיקה באמצע מזיזה איברים ועולה O(n). מה הייחוד והמלכודת? remove(1) מוחק לפי אינדקס, אבל remove(Integer.valueOf(80)) מוחק לפי ערך. ברשימת Integer זו מלכודת קלאסית כי מספר שלם יכול להתפרש כשניהם. מתי כן ומתי לא? הצהירו על המשתנה כ-List ובחרו ArrayList ביצירה, כך שאפשר להחליף מימוש. כשידוע הגודל הסופי, ensureCapacity חוסך העתקות חוזרות. להוספות תכופות בתחילת הרשימה שקלו מבנה אחר, כי כל הוספה כזו מזיזה הכל." },
      code: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        List<String> names = new ArrayList<>();
        names.add("Dana");            // amortized O(1)
        names.add("Noam");
        names.add("Maya");
        names.add(1, "Lior");         // insert: shifts right, O(n)
        names.remove("Noam");         // remove by value
        String last = names.remove(names.size() - 1);
        System.out.println(names + " popped: " + last);
        System.out.println("size: " + names.size() + " first: " + names.get(0));

        List<Integer> scores = new ArrayList<>(List.of(70, 95, 80, 95));
        Collections.sort(scores, Comparator.reverseOrder());
        System.out.println(scores);
        System.out.println("index of 80: " + scores.indexOf(80));

        // Overload trap: remove(1) is by INDEX, remove(Integer) by value
        scores.remove(1);
        scores.remove(Integer.valueOf(80));
        System.out.println(scores);

        // Known final size? Reserve capacity to avoid repeated copying
        List<String> big = new ArrayList<>();
        ((ArrayList<String>) big).ensureCapacity(10_000);
        big.add("ready");
        System.out.println(big);
    }
}`,
      output: `[Dana, Lior] popped: Maya
size: 2 first: Dana
[95, 95, 80, 70]
index of 80: 2
[95, 70]
[ready]`,
      steps: [
        { en: "Line 1: Importing java.util.* brings List, ArrayList, Collections and Comparator.", he: "שורה 1: ייבוא java.util.* מביא List, ArrayList, Collections ו-Comparator." },
        { en: "Lines 3-4: The Main class and main entry point.", he: "שורות 3–4: הגדרת Main ו-main, נקודת הכניסה." },
        { en: "Line 5: An empty ArrayList of strings is created; the variable is declared as List, the interface, to stay implementation-independent.", he: "שורה 5: נוצרת ArrayList ריקה של מחרוזות, והמשתנה מוצהר כ-List, הממשק, כדי לא להיקשר למימוש." },
        { en: "Lines 6-8: Three appends at the end: Dana, Noam, Maya; each add is fast on average.", he: "שורות 6–8: שלוש הוספות בסוף: Dana, Noam, Maya. כל add כזה מהיר בממוצע." },
        { en: "Line 9: add(1, Lior) inserts Lior at index 1, shifting Noam and Maya right.", he: "שורה 9: add(1, Lior) מכניס את Lior באינדקס 1 ומזיז את Noam ו-Maya ימינה." },
        { en: "Line 10: remove(Noam) deletes by value and shifts the rest left.", he: "שורה 10: remove(Noam) מוחק לפי ערך את Noam ומזיז את שאחריו שמאלה." },
        { en: "Lines 11-12: remove(size - 1) deletes the last item, Maya, by index into last; [Dana, Lior] and Maya are printed.", he: "שורות 11–12: remove(size - 1) מוחק לפי אינדקס את האחרון, Maya, שומר אותו ב-last, ומודפסים [Dana, Lior] ו-Maya." },
        { en: "Line 13: size gives 2 and get(0) gives Dana.", he: "שורה 13: size נותן 2 ו-get(0) נותן Dana." },
        { en: "Line 15: A scores list is built from List.of with 70, 95, 80, 95; List.of alone is fixed, so it is wrapped in ArrayList.", he: "שורה 15: נוצרת רשימת ציונים מ-List.of עם 70, 95, 80, 95. List.of לבדו קבוע, לכן עוטפים ב-ArrayList." },
        { en: "Lines 16-17: Collections.sort with Comparator.reverseOrder sorts descending: 95, 95, 80, 70, and prints.", he: "שורות 16–17: Collections.sort עם Comparator.reverseOrder ממיין מהגדול לקטן: 95, 95, 80, 70, ומדפיס." },
        { en: "Line 18: indexOf(80) returns the first index of 80, which is 2.", he: "שורה 18: indexOf(80) מחזיר את האינדקס הראשון של 80, שהוא 2." },
        { en: "Lines 20-22: A comment on the trap, then remove(1) deletes the second 95 by index and remove(Integer.valueOf(80)) deletes 80 by value, leaving [95, 70], printed.", he: "שורות 20–22: הערה על המלכודת, ואז remove(1) מוחק לפי אינדקס את 95 השני, ו-remove(Integer.valueOf(80)) מוחק לפי ערך את 80. נשאר [95, 70] ומודפס." },
        { en: "Lines 25-27: A comment, a new list big, and ensureCapacity(10000) preallocates room for 10000 items to avoid repeated copying; the cast is needed because the method is not on List.", he: "שורות 25–27: הערה, רשימה חדשה big, ו-ensureCapacity(10000) מקצה מראש מקום ל-10000 איברים כדי למנוע העתקות חוזרות. ההמרה ל-ArrayList נדרשת כי המתודה לא בממשק List." },
        { en: "Lines 28-31: ready is added and [ready] printed, then main and the class close.", he: "שורות 28–31: מוסיפים ready ומדפיסים [ready], ואז נסגרים main והמחלקה." },
      ],
    },
    cpp: {
      id: "dynamic-list",
      category: "Arrays",
      name: "std::vector in Depth",
      description: { en: "std::vector is a contiguous dynamic array storing elements by value. push_back is amortized O(1) because capacity typically doubles, but growth reallocates and moves every element, invalidating iterators, pointers and references. reserve prevents reallocations; middle insert and erase shift elements; operator[] is unchecked while at() throws.", he: "מה זה? std::vector הוא מערך דינמי רציף ב-C++: האיברים יושבים זה אחרי זה בזיכרון, לפי ערך, והווקטור הוא הבעלים שלהם. למה זה קיים? כי מערך C רגיל קבוע בגודלו ולא מנהל את הזיכרון בעצמו. איזו בעיה זה פותר, ומה קורה בלי זה? הייתם מקצים, מעתיקים ומשחררים ידנית ומסתכנים בדליפות. איך זה עובד? push_back בסוף הוא בממוצע O(1) כי הקיבולת (capacity, המקום המוקצה) בדרך כלל מוכפלת כשנגמר המקום. אבל גדילה מקצה מערך חדש ומעבירה את כל האיברים, ולכן כל מצביע, הפניה או iterator (אובייקט שמצביע על איבר כדי לעבור על הרצף) לתוך הווקטור מתבטל. insert ו-erase באמצע מזיזים איברים ועולים O(n). מה הייחוד? האיברים נשמרים לפי ערך ברצף, אז גישה באינדקס מהירה וידידותית למטמון. operator[] לא בודק גבולות, ו-at() כן וזורק חריגה. מתי כן ומתי לא? vector הוא ברירת המחדל לרצף. קראו reserve כשידוע בערך הגודל כדי למנוע הקצאות חוזרות וביטול מצביעים. להוספות תכופות בהתחלה הוא לא מתאים." },
      code: `#include <algorithm>
#include <iostream>
#include <string>
#include <vector>
using namespace std;

int main() {
    vector<string> names;
    names.reserve(100);              // one allocation, no regrowth copies
    cout << "capacity reserved: " << (names.capacity() >= 100) << "\\n";

    names.push_back("Dana");
    names.push_back("Noam");
    names.push_back("Maya");
    names.insert(names.begin() + 1, "Lior"); // shifts right, O(n)
    names.erase(names.begin() + 2);          // erase "Noam"
    string last = names.back();
    names.pop_back();
    for (const string& n : names) cout << n << " ";
    cout << "popped: " << last << "\\n";

    vector<int> scores = {70, 95, 80, 95};
    sort(scores.begin(), scores.end(), greater<int>());
    for (int s : scores) cout << s << " ";
    cout << "\\nsize: " << scores.size() << " at(1): " << scores.at(1) << "\\n";
    // scores[99] is undefined behavior; scores.at(99) throws out_of_range
}`,
      output: `capacity reserved: 1
Dana Lior popped: Maya
95 95 80 70 
size: 4 at(1): 95`,
      steps: [
        { en: "Lines 1-4: Including algorithm for sort, iostream for printing, string and vector.", he: "שורות 1–4: ייבוא algorithm ל-sort, iostream להדפסה, string ו-vector." },
        { en: "Line 5: using namespace std avoids writing std:: before every name.", he: "שורה 5: using namespace std חוסך כתיבת std:: לפני כל שם." },
        { en: "Lines 7-8: main begins and an empty vector of strings named names is created.", he: "שורות 7–8: תחילת main ויצירת vector ריק של מחרוזות בשם names." },
        { en: "Lines 9-10: reserve(100) allocates room for 100 elements in one allocation; the print confirms capacity is at least 100.", he: "שורות 9–10: reserve(100) מקצה מראש מקום ל-100 איברים בהקצאה אחת, וההדפסה מאשרת שהקיבולת לפחות 100." },
        { en: "Lines 12-14: Three push_back calls append Dana, Noam, Maya.", he: "שורות 12–14: שלושה push_back מוסיפים Dana, Noam, Maya בסוף." },
        { en: "Line 15: insert at begin plus 1 puts Lior at index 1, shifting the rest right.", he: "שורה 15: insert בתחילת הווקטור פלוס 1 מכניס את Lior באינדקס 1 ומזיז את השאר ימינה." },
        { en: "Line 16: erase at begin plus 2 deletes Noam, shifting the rest left.", he: "שורה 16: erase בתחילת הווקטור פלוס 2 מוחק את Noam ומזיז את שאחריו שמאלה." },
        { en: "Lines 17-18: back reads the last item, Maya, into last, and pop_back removes it.", he: "שורות 17–18: back קורא את האחרון, Maya, ל-last, ו-pop_back מוחק אותו מהווקטור." },
        { en: "Lines 19-20: A loop over each name prints Dana Lior, then the popped Maya.", he: "שורות 19–20: לולאה על כל שם מדפיסה Dana Lior, ואז מודפס הערך שהוצא, Maya." },
        { en: "Line 22: A scores vector is created with 70, 95, 80, 95.", he: "שורה 22: נוצר vector ציונים עם 70, 95, 80, 95." },
        { en: "Line 23: sort with greater<int> sorts descending: 95, 95, 80, 70.", he: "שורה 23: sort עם greater<int> ממיין מהגדול לקטן: 95, 95, 80, 70." },
        { en: "Lines 24-25: A loop prints the scores, then size gives 4 and at(1) bounds-checks and reads 95.", he: "שורות 24–25: לולאה מדפיסה את הציונים, ואז size נותן 4 ו-at(1) קורא בבדיקת גבולות את 95." },
        { en: "Lines 26-27: A comment warns scores[99] is undefined behavior while at(99) throws; main ends.", he: "שורות 26–27: הערה מזהירה ש-scores[99] הוא התנהגות לא מוגדרת בעוד at(99) זורק חריגה, וסוף main." },
      ],
    },
    c: {
      id: "dynamic-list",
      category: "Arrays",
      name: "Dynamic Array by Hand (malloc/realloc)",
      description: { en: "C has no built-in list, so you build one: a struct with a heap pointer, length and capacity, doubling capacity with realloc when full. That gives amortized O(1) append, exactly what ArrayList and vector do internally. realloc must go through a temporary pointer, middle removal shifts with memmove, and the buffer needs exactly one free.", he: "מה זה? ב-C אין רשימה מובנית, אז בונים מערך דינמי ידנית: struct עם מצביע לבלוק בערימה (heap), len לכמות האיברים בשימוש ו-cap לקיבולת המוקצית. למה לבנות? כי מערך רגיל קבוע בגודלו, וכשכמות האיברים לא ידועה מראש צריך מבנה שגדל. איזו בעיה זה פותר, ומה קורה בלי זה? או שמקצים מראש יותר מדי ומבזבזים, או שנגמר המקום באמצע. איך זה עובד? כשהרשימה מלאה, מכפילים את הקיבולת עם realloc, שמקצה בלוק גדול יותר ומעתיק את התוכן. ההכפלה היא הסיבה שהוספה בסוף היא בממוצע O(1): העתקות גדולות קורות לעיתים רחוקות. מחיקה באמצע מזיזה את הזנב שמאלה עם memmove ועולה O(n). מה הייחוד? זה בדיוק מה ש-ArrayList ו-vector עושים מתחת למכסה, רק שכאן הכל ידני: כל נתיב חייב לשחרר את הבלוק ב-free, ו-realloc חייב לעבור דרך מצביע זמני כדי שכישלון לא יאבד את הבלוק הישן. מתי כן ומתי לא? ב-C זו הדרך הסטנדרטית, אבל עטפו אותה בפונקציות כמו כאן ואל תפזרו realloc בקוד. בשפות אחרות השתמשו ברשימה המובנית." },
      code: `#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    int *data;      // heap buffer, owned by the list
    size_t len;     // elements in use
    size_t cap;     // allocated slots
} IntList;

int push(IntList *list, int value) {
    if (list->len == list->cap) {
        size_t new_cap = list->cap ? list->cap * 2 : 4; // double when full
        int *tmp = realloc(list->data, new_cap * sizeof(int));
        if (tmp == NULL) return 0;   // old buffer still valid
        list->data = tmp;
        list->cap = new_cap;
    }
    list->data[list->len++] = value;
    return 1;
}

void remove_at(IntList *list, size_t index) {
    memmove(&list->data[index], &list->data[index + 1],
            (list->len - index - 1) * sizeof(int)); // shift left over the gap
    list->len--;
}

int cmp_desc(const void *a, const void *b) {
    int x = *(const int *)a, y = *(const int *)b;
    return (y > x) - (y < x);
}

int main(void) {
    IntList scores = {NULL, 0, 0};
    int values[] = {70, 95, 80, 95, 60};
    for (size_t i = 0; i < 5; i++) push(&scores, values[i]);
    printf("len=%zu cap=%zu\\n", scores.len, scores.cap);

    remove_at(&scores, 4);           // drop the 60
    qsort(scores.data, scores.len, sizeof(int), cmp_desc);
    for (size_t i = 0; i < scores.len; i++) printf("%d ", scores.data[i]);
    printf("\\n");

    free(scores.data);               // one owner, one free
    scores.data = NULL;
    return 0;
}`,
      output: `len=5 cap=8
95 95 80 70 `,
      steps: [
        { en: "Lines 1-3: Including stdio for printing, stdlib for malloc/realloc/free and string for memmove.", he: "שורות 1–3: ייבוא stdio להדפסה, stdlib ל-malloc/realloc/free ו-string ל-memmove." },
        { en: "Lines 5-9: IntList is defined: data points to the heap buffer, len is elements used, cap is allocated slots; that distinction is the heart of the structure.", he: "שורות 5–9: הגדרת IntList: data מצביע לבלוק בערימה, len איברים בשימוש, cap מקומות מוקצים. ההבחנה בין len ל-cap היא לב המבנה." },
        { en: "Line 11: push begins, taking a pointer to the list and a value, returning 1 on success or 0 on failure.", he: "שורה 11: תחילת push, שמקבלת מצביע לרשימה וערך להוספה ומחזירה 1 בהצלחה או 0 בכישלון." },
        { en: "Lines 12-13: If len equals cap the list is full, so the new capacity is double, or 4 at the start when capacity is 0.", he: "שורות 12–13: אם len שווה cap הרשימה מלאה, אז מחשבים קיבולת חדשה: כפול מהקודמת, או 4 בהתחלה כשהקיבולת 0." },
        { en: "Line 14: realloc requests a block of the new capacity and copies the elements; the result goes to tmp, not straight into data.", he: "שורה 14: realloc מבקש בלוק בגודל הקיבולת החדשה ומעתיק אליו את האיברים. התוצאה נשמרת ב-tmp, לא ישירות ב-data." },
        { en: "Line 15: If realloc failed with NULL, return 0; the old buffer is still valid because data was not overwritten.", he: "שורה 15: אם realloc נכשל והחזיר NULL, מחזירים 0. הבלוק הישן עדיין תקף כי לא דרסנו את data." },
        { en: "Lines 16-17: data is updated to the new block and cap to the new capacity.", he: "שורות 16–17: מעדכנים את data לבלוק החדש ואת cap לקיבולת החדשה." },
        { en: "Lines 19-20: The value is written at position len, len is incremented in the same expression, and success is returned.", he: "שורות 19–20: כותבים את הערך במקום len, מגדילים את len ב-1 באותו ביטוי, ומחזירים הצלחה." },
        { en: "Line 23: remove_at begins, taking the list and an index to delete.", he: "שורה 23: תחילת remove_at, שמקבלת רשימה ואינדקס למחיקה." },
        { en: "Lines 24-27: memmove copies everything after the index one slot left over the gap, then len decreases by 1.", he: "שורות 24–27: memmove מעתיק את כל האיברים שאחרי האינדקס מקום אחד שמאלה, מעל החור, ואז len קטן ב-1." },
        { en: "Lines 29-32: cmp_desc is the qsort comparator: positive when the second is larger, giving descending order; subtraction is avoided to prevent overflow.", he: "שורות 29–32: cmp_desc היא פונקציית השוואה ל-qsort: מחזירה חיובי כשהשני גדול יותר, כך שהמיון יורד. החיסור נמנע בכוונה כדי לא לגלוש." },
        { en: "Lines 34-35: main begins and an empty list is created: data NULL, len and cap zero.", he: "שורות 34–35: תחילת main ויצירת רשימה ריקה: data הוא NULL, len ו-cap הם 0." },
        { en: "Lines 36-37: A values array 70, 95, 80, 95, 60 and a loop pushing all five into the list.", he: "שורות 36–37: מערך ערכים 70, 95, 80, 95, 60, ולולאה דוחפת את חמשתם לרשימה עם push." },
        { en: "Line 38: len=5 cap=8 is printed: capacity grew 4 then 8 by doubling, with 3 spare slots.", he: "שורה 38: מודפס len=5 cap=8: הקיבולת גדלה 4 ואז 8 בהכפלות, ויש 3 מקומות פנויים." },
        { en: "Line 40: remove_at at index 4 deletes the 60 at the end.", he: "שורה 40: remove_at באינדקס 4 מוחק את 60 מהסוף." },
        { en: "Line 41: qsort sorts the remaining four elements descending using cmp_desc.", he: "שורה 41: qsort ממיין את ארבעת האיברים הנותרים מהגדול לקטן לפי cmp_desc." },
        { en: "Lines 42-43: A loop prints 95 95 80 70 then a newline.", he: "שורות 42–43: לולאה מדפיסה 95 95 80 70 ואז שורה חדשה." },
        { en: "Lines 45-46: free releases the one buffer the list owns and data is set to NULL so it cannot be reused by mistake.", he: "שורות 45–46: free משחרר את הבלוק היחיד שהרשימה בעליו, ו-data מאופס ל-NULL כדי שלא ישתמשו בו בטעות." },
        { en: "Lines 47-48: main returns 0 for success and closes.", he: "שורות 47–48: main מחזיר 0, הצלחה, והפונקציה נסגרת." },
      ],
    },
    csharp: {
      id: "dynamic-list",
      category: "Arrays",
      name: "List<T> in Depth",
      description: { en: "List<T> is a resizable array whose backing array doubles when full: amortized O(1) Add, O(n) Insert and Remove in the middle. Count is elements used, Capacity is allocated slots and can be preset. ^1 indexes from the end and ranges slice. Prefer List<T> over the old untyped ArrayList, which boxes value types.", he: "מה זה? List<T> היא רשימה דינמית ב-C#: מערך פנימי שגדל אוטומטית, ו-T הוא טיפוס האיברים, למשל List<string>. למה זה קיים? כי מערך רגיל קבוע בגודלו, וכשכמות האיברים לא ידועה מראש צריך מבנה שגדל. איזו בעיה זה פותר, ומה קורה בלי זה? הייתם מקצים מערך חדש ומעתיקים ידנית בכל גדילה. איך זה עובד? כשהמערך הפנימי מתמלא הוא מוכפל והאיברים מועתקים, לכן Add בסוף הוא בממוצע O(1). Insert ו-Remove באמצע מזיזים איברים ועולים O(n). Count הוא כמות האיברים, Capacity הוא המקום המוקצה, ואפשר לקבוע Capacity מראש כשהגודל הסופי ידוע. מה הייחוד? האינדקס ^1 סופר מהסוף, וטווחים כמו list[1..3] חותכים עותק. LINQ מוסיף שאילתות מעל הרשימה. מתי כן ומתי לא? List<T> היא ברירת המחדל. הימנעו מה-ArrayList הישן והלא מטויפס, שעוטף ערכים באובייקטים (boxing) ומאבד בדיקת טיפוסים. לתור שמוציא מההתחלה השתמשו ב-Queue<T>." },
      code: `using System;
using System.Collections.Generic;

class Program
{
    static void Main()
    {
        var names = new List<string> { "Dana", "Noam", "Maya" };
        names.Add("Tom");              // amortized O(1)
        names.Insert(1, "Lior");       // shifts right, O(n)
        names.Remove("Noam");          // by value; RemoveAt(index) by position
        string last = names[^1];       // index from the end
        names.RemoveAt(names.Count - 1);
        Console.WriteLine(string.Join(", ", names) + " popped: " + last);
        Console.WriteLine("count: " + names.Count + " first: " + names[0]);

        var scores = new List<int> { 70, 95, 80, 95 };
        scores.Sort((a, b) => b.CompareTo(a)); // descending
        Console.WriteLine(string.Join(", ", scores));
        Console.WriteLine("index of 80: " + scores.IndexOf(80));

        // Capacity is explicit: reserve once for a known final size
        var big = new List<string>();
        big.Capacity = 10_000;
        big.Add("ready");
        Console.WriteLine(big[0] + ", capacity " + big.Capacity);
    }
}`,
      output: `Dana, Lior, Maya popped: Tom
count: 3 first: Dana
95, 95, 80, 70
index of 80: 2
ready, capacity 10000`,
      steps: [
        { en: "Lines 1-2: Importing System for Console and System.Collections.Generic for List.", he: "שורות 1–2: ייבוא System ל-Console ו-System.Collections.Generic ל-List." },
        { en: "Lines 4-6: The Program class and Main entry point.", he: "שורות 4–6: הגדרת Program ותחילת Main, נקודת הכניסה." },
        { en: "Line 8: A List<string> with Dana, Noam, Maya is created; var lets the compiler infer the type.", he: "שורה 8: נוצרת List<string> עם Dana, Noam, Maya. var אומר שהמהדר מסיק את הטיפוס מהצד הימני." },
        { en: "Line 9: Add appends Tom at the end, fast on average.", he: "שורה 9: Add מוסיף Tom בסוף, מהיר בממוצע." },
        { en: "Line 10: Insert(1, Lior) puts Lior at index 1, shifting the rest right.", he: "שורה 10: Insert(1, Lior) מכניס את Lior באינדקס 1 ומזיז את השאר ימינה." },
        { en: "Line 11: Remove(Noam) deletes by value; RemoveAt would delete by index.", he: "שורה 11: Remove(Noam) מוחק לפי ערך. RemoveAt היה מוחק לפי אינדקס." },
        { en: "Line 12: names[^1] reads the last item, Tom, because ^1 means one from the end.", he: "שורה 12: names[^1] קורא את האחרון, Tom, כי ^1 פירושו אחד מהסוף." },
        { en: "Lines 13-14: RemoveAt(Count - 1) deletes Tom from the end; Dana, Lior, Maya and the popped value are printed.", he: "שורות 13–14: RemoveAt(Count - 1) מוחק את Tom מהסוף, ומודפסים Dana, Lior, Maya והערך שהוצא." },
        { en: "Line 15: Count gives 3 and names[0] gives Dana.", he: "שורה 15: Count נותן 3 ו-names[0] נותן Dana." },
        { en: "Line 17: A List<int> of scores is created: 70, 95, 80, 95.", he: "שורה 17: נוצרת List<int> של ציונים: 70, 95, 80, 95." },
        { en: "Lines 18-19: Sort with (a, b) => b.CompareTo(a) sorts in place descending, printing 95, 95, 80, 70.", he: "שורות 18–19: Sort עם (a, b) => b.CompareTo(a) ממיין במקום מהגדול לקטן, ומודפס 95, 95, 80, 70." },
        { en: "Line 20: IndexOf(80) returns the first index of 80, which is 2.", he: "שורה 20: IndexOf(80) מחזיר את האינדקס הראשון של 80, שהוא 2." },
        { en: "Lines 22-24: A comment, a new list big, and setting Capacity to 10000 preallocates room, avoiding repeated doubling.", he: "שורות 22–24: הערה, רשימה חדשה big, וקביעת Capacity ל-10000 מקצה מראש מקום ומונעת הכפלות חוזרות." },
        { en: "Lines 25-27: ready is added and printed with capacity 10000, then Main and the class close.", he: "שורות 25–27: מוסיפים ready ומדפיסים אותו עם הקיבולת 10000, ואז נסגרים Main והמחלקה." },
      ],
    },
  },
  // ------------------------------------------------------------------
  // hash-map
  // ------------------------------------------------------------------
  {
    python: {
      id: "hash-map",
      category: "Arrays",
      name: "Dict: Hash Map with Insertion Order",
      description: { en: "A dict is a hash table: the key's hash picks a bucket, collisions are resolved inside it, and lookup, insert and delete average O(1) instead of scanning a list. Dicts preserve insertion order. Keys must be hashable (str, int, tuple, not list). get with a default avoids KeyError; Counter counts and defaultdict groups.", he: "מה זה? dict הוא מפת גיבוב (hash map): מבנה שממפה מפתח לערך, כמו שם לגיל. גיבוב (hash) הוא חישוב שהופך מפתח למספר, והמספר בוחר תא (bucket) בטבלה פנימית. למה זה קיים? כדי למצוא ערך לפי מפתח מיד, בלי לסרוק רשימה שלמה. איזו בעיה זה פותר, ומה קורה בלי זה? חיפוש ברשימה עולה O(n), זמן שגדל עם הכמות, ובמיליון רשומות זה איטי. איך זה עובד? המפתח מגובב, התא נבחר, ובתוך התא משווים מפתחות שוויון כדי לטפל בהתנגשויות (collisions, שני מפתחות שנפלו לאותו תא). בממוצע חיפוש, הכנסה ומחיקה הם O(1). מה הייחוד? מאז Python 3.7 ה-dict זוכר סדר הכנסה. מפתח חייב להיות hashable, כלומר בעל גיבוב קבוע: מחרוזת, מספר ו-tuple כן, רשימה לא, כי תוכנה יכול להשתנות. get עם ברירת מחדל מונע KeyError. מתי כן ומתי לא? dict לספירה, קיבוץ ומיפוי; Counter סופר ו-defaultdict מקבץ בלי בדיקות ידניות. אם צריך רק בדיקת קיום בלי ערך, set מתאים יותר, ואם צריך סדר ממוין לפי מפתח, מיינו את המפתחות במפורש." },
      code: `from collections import Counter, defaultdict

ages = {"Dana": 30, "Noam": 25}
ages["Maya"] = 28               # insert: hash of "Maya" picks a bucket
ages["Dana"] = 31               # same key overwrites, order stays
print(ages)                     # insertion order is preserved
print("Noam:", ages["Noam"], "Tom:", ages.get("Tom", "unknown"))
print("has Maya:", "Maya" in ages)
del ages["Noam"]
print(list(ages.keys()))

# Counting pattern: Counter does the hash-map bookkeeping
words = "the cat the dog the".split()
print(Counter(words))

# Grouping pattern: defaultdict creates the list on first touch
groups = defaultdict(list)
for name in ["Dana", "David", "Maya"]:
    groups[name[0]].append(name)
print(dict(groups))`,
      output: `{'Dana': 31, 'Noam': 25, 'Maya': 28}
Noam: 25 Tom: unknown
has Maya: True
['Dana', 'Maya']
Counter({'the': 3, 'cat': 1, 'dog': 1})
{'D': ['Dana', 'David'], 'M': ['Maya']}`,
      steps: [
        { en: "Line 1: Importing Counter and defaultdict from collections, ready-made counting and grouping tools.", he: "שורה 1: ייבוא Counter ו-defaultdict מ-collections, כלים מוכנים לספירה ולקיבוץ." },
        { en: "Line 3: The ages dict is created with Dana 30 and Noam 25.", he: "שורה 3: נוצר dict ages עם Dana בת 30 ו-Noam בן 25." },
        { en: "Line 4: Inserting Maya 28: the hash of Maya picks a bucket and the pair is stored there.", he: "שורה 4: הכנסת Maya עם 28: הגיבוב של Maya בוחר תא, והזוג נשמר שם." },
        { en: "Line 5: Assigning to the existing key Dana overwrites the value to 31, with no duplicate and no change of position.", he: "שורה 5: השמה לאותו מפתח Dana דורסת את הערך ל-31, בלי ליצור כפילות ובלי לשנות את מיקומה בסדר." },
        { en: "Line 6: Printing the dict shows insertion order: Dana, Noam, Maya.", he: "שורה 6: הדפסת ה-dict מראה סדר הכנסה: Dana, Noam, Maya." },
        { en: "Line 7: ages[Noam] returns 25 and get(Tom, unknown) returns unknown instead of raising KeyError, since Tom is absent.", he: "שורה 7: ages[Noam] מחזיר 25, ו-get(Tom, unknown) מחזיר unknown במקום לזרוק KeyError כי Tom לא קיים." },
        { en: "Line 8: The in operator tests key membership and returns True for Maya.", he: "שורה 8: המפעיל in בודק קיום מפתח ומחזיר True עבור Maya." },
        { en: "Lines 9-10: del removes Noam and printing the key list shows Dana and Maya.", he: "שורות 9–10: del מוחק את Noam, והדפסת רשימת המפתחות מראה Dana ו-Maya." },
        { en: "Lines 12-14: A comment, splitting the sentence into words, and Counter counts each: the 3 times, cat and dog once.", he: "שורות 12–14: הערה, פיצול המשפט למילים, ו-Counter סופר כל מילה: the מופיעה 3 פעמים, cat ו-dog פעם אחת." },
        { en: "Lines 16-17: A comment, and creating defaultdict(list): touching a missing key auto-creates an empty list.", he: "שורות 16–17: הערה, ויצירת defaultdict(list): גישה למפתח חסר יוצרת אוטומטית רשימה ריקה." },
        { en: "Lines 18-19: A loop over names appends each to the list for its first letter, so D gets Dana and David, M gets Maya.", he: "שורות 18–19: לולאה על השמות: כל שם מתווסף לרשימה של האות הראשונה שלו, כך ש-D מקבל Dana ו-David ו-M מקבל Maya." },
        { en: "Line 20: Converting to a plain dict and printing: D with two names, M with one.", he: "שורה 20: המרה ל-dict רגיל והדפסה: D עם שני שמות, M עם שם אחד." },
      ],
    },
    javascript: {
      id: "hash-map",
      category: "Arrays",
      name: "Map vs Object",
      description: { en: "Map is the real hash map: any value can be a key including objects, size is tracked, and iteration follows insertion order. Plain objects only allow string and symbol keys, coerce numbers to strings, and inherit prototype properties, so they suit fixed-shape records while Map suits dynamic key-value data. WeakMap keys must be objects and do not prevent garbage collection.", he: "מה זה? Map הוא מפת הגיבוב האמיתית של JavaScript: מבנה שממפה מפתח לערך ומחפש בממוצע בזמן קבוע O(1) בעזרת גיבוב (hash, חישוב שהופך מפתח למספר שבוחר תא בטבלה). למה זה קיים לצד אובייקט רגיל? כי אובייקט רגיל נועד לרשומה בעלת שדות קבועים, והמפתחות שלו הם רק מחרוזות וסמלים, עם המרות מפתיעות ומאפיינים מורשים מה-prototype. איזו בעיה זה פותר, ומה קורה בלי זה? עם אובייקט רגיל מפתח מספרי הופך למחרוזת, מפתח אובייקט הופך ל-[object Object], ומפתח כמו toString כבר קיים בירושה. איך זה עובד? set מכניס או דורס, get מחזיר undefined למפתח חסר, has בודק קיום, size סופר, והמעבר הוא בסדר הכנסה. מה הייחוד? המפתח יכול להיות כל ערך, כולל אובייקט, וההתאמה היא לפי זהות: צריך את אותו אובייקט ממש. WeakMap הוא גרסה שמפתחותיה אובייקטים בלבד ואינה מונעת איסוף זבל, מתאים למטא-נתונים על אובייקטים. מתי כן ומתי לא? Map לנתוני מפתח-ערך דינמיים, אובייקט רגיל לרשומה קבועה כמו {name, age}." },
      code: `const ages = new Map();
ages.set("Dana", 30);
ages.set("Noam", 25);
ages.set("Maya", 28);
ages.set("Dana", 31);          // overwrite, insertion order unchanged
console.log("size:", ages.size);
console.log("Dana:", ages.get("Dana"), "Tom:", ages.get("Tom"));
console.log("has Maya:", ages.has("Maya"));
ages.delete("Noam");

// Keys can be objects, impossible with a plain object
const user = { id: 7 };
ages.set(user, "admin");
console.log("role:", ages.get(user));

for (const [name, age] of ages) {
  if (typeof name === "string") console.log(name, age);
}

// Counting with get-or-default
const counts = new Map();
for (const w of "the cat the".split(" ")) {
  counts.set(w, (counts.get(w) ?? 0) + 1);
}
console.log([...counts.entries()]);`,
      output: `size: 3
Dana: 31 Tom: undefined
has Maya: true
role: admin
Dana 31
Maya 28
[ [ 'the', 2 ], [ 'cat', 1 ] ]`,
      steps: [
        { en: "Line 1: An empty Map named ages is created.", he: "שורה 1: נוצרת Map ריקה בשם ages." },
        { en: "Lines 2-4: Three insertions with set: Dana 30, Noam 25, Maya 28.", he: "שורות 2–4: שלוש הכנסות עם set: Dana 30, Noam 25, Maya 28." },
        { en: "Line 5: set on the existing key Dana overwrites the value to 31 without moving it in insertion order.", he: "שורה 5: set לאותו מפתח Dana דורס את הערך ל-31 בלי לשנות את מיקומו בסדר ההכנסה." },
        { en: "Line 6: size is a property returning 3, the number of pairs.", he: "שורה 6: size הוא מאפיין שמחזיר 3, כמות הזוגות." },
        { en: "Line 7: get(Dana) returns 31 and get(Tom) returns undefined because the key is missing.", he: "שורה 7: get(Dana) מחזיר 31, ו-get(Tom) מחזיר undefined כי המפתח חסר." },
        { en: "Line 8: has(Maya) tests membership returning true, unlike get which cannot distinguish missing from a stored undefined.", he: "שורה 8: has(Maya) בודק קיום ומחזיר true, בניגוד ל-get שלא מבחין בין חסר לבין ערך undefined שמור." },
        { en: "Line 9: delete removes Noam's pair.", he: "שורה 9: delete מוחק את הזוג של Noam." },
        { en: "Lines 11-12: A comment, and creating a user object with id 7 to use as a key.", he: "שורות 11–12: הערה, ויצירת אובייקט user עם id 7 שישמש כמפתח." },
        { en: "Lines 13-14: set with the user object as key stores admin, and get with that exact object returns admin; a different object with the same id would not match.", he: "שורות 13–14: set עם האובייקט user כמפתח שומר admin, ו-get עם אותו אובייקט ממש מחזיר admin. אובייקט אחר עם אותו id לא היה מתאים." },
        { en: "Lines 16-18: A loop destructures each [name, age] pair and prints only string keys: Dana 31 then Maya 28; the user key is skipped.", he: "שורות 16–18: לולאה על זוגות המפה בפירוק [name, age], ומדפיסה רק מפתחות מחרוזת: Dana 31 ואז Maya 28. המפתח user מדולג." },
        { en: "Lines 20-21: A comment and a new Map counts for word counting.", he: "שורות 20–21: הערה ויצירת Map חדשה counts לספירת מילים." },
        { en: "Lines 22-24: A loop over the, cat, the: get with ?? 0 yields 0 for a new word, add 1 and store; finally the is 2 and cat is 1.", he: "שורות 22–24: לולאה על המילים the, cat, the: get עם ?? 0 נותן 0 כשהמילה חדשה, מוסיפים 1 ושומרים. בסוף the שווה 2 ו-cat שווה 1." },
        { en: "Line 25: Converting entries to an array and printing: the with 2 and cat with 1.", he: "שורה 25: המרת entries למערך והדפסה: זוגות the עם 2 ו-cat עם 1." },
      ],
    },
    java: {
      id: "hash-map",
      category: "Arrays",
      name: "HashMap in Depth",
      description: { en: "HashMap stores entries in buckets chosen by hashCode, confirmed by equals, resolving collisions with lists that become trees when crowded, for average O(1) operations. Iteration order is unspecified: use LinkedHashMap for insertion order and TreeMap for sorted keys. Equal objects must have equal hash codes, and mutating a key after insertion loses the entry.", he: "מה זה? HashMap היא מפת גיבוב ב-Java: מבנה שממפה מפתח לערך, כאשר hashCode של המפתח בוחר תא (bucket) בטבלה פנימית ו-equals מאשר שזה המפתח הנכון בתוך התא. למה זה קיים? כדי למצוא ערך לפי מפתח בממוצע בזמן קבוע O(1) במקום לסרוק רשימה ב-O(n). איזו בעיה זה פותר, ומה קורה בלי זה? חיפוש לפי שם ברשימה גדולה היה איטי בכל פעם. איך זה עובד? התנגשויות (שני מפתחות באותו תא) מנוהלות ברשימה בתא, שהופכת לעץ כשהתא צפוף, כדי שהביצועים לא יקרסו. סדר המעבר במפה לא מוגדר בכוונה. מה הייחוד והחוזה? אובייקטים שווים לפי equals חייבים להחזיר אותו hashCode, אחרת החיפוש ילך לתא הלא נכון. שינוי שדות של מפתח אחרי הכנסתו עלול לאבד את הרשומה. מתי כן ומתי לא? HashMap כשלא חשוב סדר, LinkedHashMap לסדר הכנסה, TreeMap לסדר ממוין לפי מפתח במחיר O(log n). getOrDefault, merge ו-computeIfAbsent מכסים את דפוסי הספירה והקיבוץ בלי בדיקות ידניות." },
      code: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Map<String, Integer> ages = new HashMap<>();
        ages.put("Dana", 30);
        ages.put("Noam", 25);
        ages.put("Maya", 28);
        ages.put("Dana", 31);              // overwrite same key
        System.out.println("size: " + ages.size());
        System.out.println("Dana: " + ages.get("Dana")
            + " Tom: " + ages.getOrDefault("Tom", -1));
        System.out.println("has Maya: " + ages.containsKey("Maya"));
        ages.remove("Noam");

        // HashMap order is unspecified: sort keys for stable output
        List<String> keys = new ArrayList<>(ages.keySet());
        Collections.sort(keys);
        System.out.println(keys);

        // Counting idiom: merge combines old and new values
        Map<String, Integer> counts = new HashMap<>();
        for (String w : "the cat the dog the".split(" ")) {
            counts.merge(w, 1, Integer::sum);
        }
        System.out.println("the: " + counts.get("the"));

        // Need order? LinkedHashMap keeps insertion, TreeMap sorts by key
        Map<String, Integer> sorted = new TreeMap<>(ages);
        System.out.println(sorted);
    }
}`,
      output: `size: 3
Dana: 31 Tom: -1
has Maya: true
[Dana, Maya]
the: 3
{Dana=31, Maya=28}`,
      steps: [
        { en: "Line 1: Importing java.util.* brings Map, HashMap, TreeMap, List and Collections.", he: "שורה 1: ייבוא java.util.* מביא Map, HashMap, TreeMap, List ו-Collections." },
        { en: "Lines 3-4: The Main class and main entry point.", he: "שורות 3–4: הגדרת Main ו-main, נקודת הכניסה." },
        { en: "Line 5: An empty HashMap from string to integer is created; the variable is declared as the Map interface.", he: "שורה 5: נוצרת HashMap ריקה ממחרוזת למספר, והמשתנה מוצהר כ-Map, הממשק." },
        { en: "Lines 6-8: Three insertions with put: Dana 30, Noam 25, Maya 28; Integer is the object wrapper of int.", he: "שורות 6–8: שלוש הכנסות עם put: Dana 30, Noam 25, Maya 28. Integer הוא עטיפת האובייקט של int." },
        { en: "Line 9: put on the existing key Dana overwrites the value to 31.", he: "שורה 9: put לאותו מפתח Dana דורס את הערך ל-31." },
        { en: "Line 10: size returns 3, the number of pairs.", he: "שורה 10: size מחזיר 3, כמות הזוגות." },
        { en: "Lines 11-12: get(Dana) returns 31 and getOrDefault(Tom, -1) returns -1 instead of null because Tom is missing.", he: "שורות 11–12: get(Dana) מחזיר 31, ו-getOrDefault(Tom, -1) מחזיר -1 במקום null כי Tom חסר." },
        { en: "Line 13: containsKey(Maya) tests membership and returns true.", he: "שורה 13: containsKey(Maya) בודק קיום מפתח ומחזיר true." },
        { en: "Line 14: remove deletes Noam's pair.", he: "שורה 14: remove מוחק את הזוג של Noam." },
        { en: "Lines 16-18: A comment, copying keys to a list and sorting them, because HashMap order is not guaranteed and stable output is wanted.", he: "שורות 16–18: הערה, העתקת המפתחות לרשימה ומיונם, כי סדר ה-HashMap לא מובטח ורוצים פלט יציב." },
        { en: "Line 19: The sorted key list is printed: Dana, Maya.", he: "שורה 19: מודפסת רשימת המפתחות הממוינת: Dana, Maya." },
        { en: "Lines 21-22: A comment and creating a counts map for word counting.", he: "שורות 21–22: הערה ויצירת מפת counts לספירת מילים." },
        { en: "Lines 23-25: A loop over words: merge inserts 1 for a new word or adds 1 to the existing value via Integer::sum.", he: "שורות 23–25: לולאה על המילים: merge מכניס 1 למילה חדשה, או מחבר 1 לערך הקיים בעזרת Integer::sum." },
        { en: "Line 26: get(the) returns 3, since the appeared three times.", he: "שורה 26: get(the) מחזיר 3, כי the הופיעה שלוש פעמים." },
        { en: "Lines 28-30: A comment, copying the map into a TreeMap sorted by key, and printing Dana=31, Maya=28.", he: "שורות 28–30: הערה, העתקת המפה ל-TreeMap שממיין לפי מפתח, והדפסה: Dana=31, Maya=28." },
        { en: "Lines 31-32: main and the class close.", he: "שורות 31–32: סגירת main והמחלקה." },
      ],
    },
    cpp: {
      id: "hash-map",
      category: "Arrays",
      name: "unordered_map in Depth",
      description: { en: "std::unordered_map is a hash table with average O(1) operations and no iteration order; std::map is a balanced tree with O(log n) operations and sorted keys. The trap is operator[]: reading a missing key silently inserts a default, so use find or contains for lookups and at to throw. In counting, that auto-insert is exactly what you want.", he: "מה זה? std::unordered_map היא מפת גיבוב ב-C++: מבנה שממפה מפתח לערך, כאשר גיבוב (hash) של המפתח בוחר תא בטבלה. למה זה קיים? כדי למצוא ערך לפי מפתח בממוצע בזמן קבוע O(1) במקום לסרוק רצף ב-O(n). איזו בעיה זה פותר, ומה קורה בלי זה? חיפוש לפי שם ב-vector גדול היה איטי בכל פעם. איך זה עובד? אין סדר מעבר מובטח, כי האיברים מסודרים לפי תאים ולא לפי הכנסה. האח std::map הוא עץ מאוזן: פעולות O(log n) אבל מפתחות ממוינים תמיד. מה הייחוד והמלכודת? operator[] מכניס ערך ברירת מחדל למפתח חסר גם כשקוראים בלבד, אז ages[Tom] יוצר את Tom עם 0 ומגדיל את המפה. לקריאה בטוחה השתמשו ב-find או contains, ו-at זורק חריגה למפתח חסר. בספירה, דווקא ההכנסה האוטומטית של operator[] נוחה. מתי כן ומתי לא? unordered_map למהירות בלי סדר, map כשצריך מעבר ממוין. לטיפוס מפתח מותאם צריך לספק std::hash ו-operator==, אחרת הקוד לא יתקמפל או יחפש לא נכון." },
      code: `#include <iostream>
#include <map>
#include <string>
#include <unordered_map>
using namespace std;

int main() {
    unordered_map<string, int> ages;
    ages["Dana"] = 30;
    ages["Noam"] = 25;
    ages.emplace("Maya", 28);
    ages["Dana"] = 31;                 // overwrite
    cout << "size: " << ages.size() << "\\n";
    cout << "Dana: " << ages.at("Dana") << "\\n"; // at throws if missing

    // operator[] INSERTS a default for missing keys: a classic bug
    cout << "Tom via []: " << ages["Tom"] << " size now: " << ages.size() << "\\n";
    ages.erase("Tom");
    ages.erase("Noam");

    // find does not insert; compare against end()
    auto it = ages.find("Maya");
    cout << "Maya found: " << (it != ages.end() ? it->second : -1) << "\\n";

    // Counting: here operator[] default-insert is exactly what we want
    unordered_map<string, int> counts;
    for (const char* w : {"the", "cat", "the", "dog", "the"}) counts[w]++;
    cout << "the: " << counts["the"] << "\\n";

    // Need sorted iteration? Copy into std::map (tree, O(log n))
    map<string, int> sorted(ages.begin(), ages.end());
    for (const auto& [name, age] : sorted) cout << name << "=" << age << " ";
    cout << "\\n";
}`,
      output: `size: 3
Dana: 31
Tom via []: 0 size now: 4
Maya found: 28
the: 3
Dana=31 Maya=28 `,
      steps: [
        { en: "Lines 1-4: Including iostream, map, string and unordered_map.", he: "שורות 1–4: ייבוא iostream, map, string ו-unordered_map." },
        { en: "Line 5: using namespace std avoids writing std::.", he: "שורה 5: using namespace std חוסך כתיבת std::." },
        { en: "Lines 7-8: main begins and an empty unordered_map from string to int is created.", he: "שורות 7–8: תחילת main ויצירת unordered_map ריקה ממחרוזת למספר." },
        { en: "Lines 9-10: Inserting Dana 30 and Noam 25 through operator[], which creates the pair and assigns.", he: "שורות 9–10: הכנסת Dana 30 ו-Noam 25 דרך operator[], שיוצר את הזוג ומשים ערך." },
        { en: "Line 11: emplace inserts Maya 28 directly inside the map.", he: "שורה 11: emplace מכניס את Maya 28 ישירות בתוך המפה." },
        { en: "Line 12: Assigning to the existing key Dana overwrites the value to 31.", he: "שורה 12: השמה לאותו מפתח Dana דורסת את הערך ל-31." },
        { en: "Line 13: size returns 3 and is printed.", he: "שורה 13: size מחזיר 3 ומודפס." },
        { en: "Line 14: at(Dana) returns 31; unlike operator[] it inserts nothing and throws for a missing key.", he: "שורה 14: at(Dana) מחזיר 31. בניגוד ל-operator[], הוא לא מכניס כלום וזורק חריגה למפתח חסר." },
        { en: "Lines 16-17: A comment on the trap, then ages[Tom] creates Tom with 0 and grows the size to 4, though the intent was only to read.", he: "שורות 16–17: הערה על המלכודת, ואז ages[Tom] יוצר את Tom עם 0 ומגדיל את הגודל ל-4, אף שהכוונה הייתה רק לקרוא." },
        { en: "Lines 18-19: Erasing the accidentally created Tom and erasing Noam.", he: "שורות 18–19: מחיקת Tom שנוצר בטעות ומחיקת Noam." },
        { en: "Lines 21-23: A comment; find(Maya) searches without inserting and returns an iterator, or end if missing; here 28 is found and printed.", he: "שורות 21–23: הערה, find(Maya) מחפש בלי להכניס ומחזיר iterator, מצביע-מעבר לאיבר או end אם חסר. כאן נמצא 28 ומודפס." },
        { en: "Lines 25-26: A comment and creating a counts map.", he: "שורות 25–26: הערה ויצירת מפת counts לספירה." },
        { en: "Line 27: A loop over words: counts[w]++ creates 0 for a new word and increments to 1, or increments the existing value; here auto-insert is desired.", he: "שורה 27: לולאה על המילים: counts[w]++ יוצר 0 למילה חדשה ומגדיל ל-1, או מגדיל ערך קיים. כאן ההכנסה האוטומטית רצויה." },
        { en: "Line 28: counts[the] returns 3 and is printed.", he: "שורה 28: counts[the] מחזיר 3 ומודפס." },
        { en: "Lines 30-32: A comment, copying into a sorted std::map, and a structured-binding loop prints Dana=31 Maya=28 in sorted order.", he: "שורות 30–32: הערה, העתקת המפה ל-std::map ממוינת, ולולאה עם פירוק [name, age] מדפיסה Dana=31 Maya=28 בסדר ממוין." },
        { en: "Lines 33-34: A newline and main ends.", he: "שורות 33–34: שורה חדשה וסוף main." },
      ],
    },
    c: {
      id: "hash-map",
      category: "Arrays",
      name: "Hash Table by Hand (Chaining)",
      description: { en: "C has no map type, so you build a hash table: an array of buckets, a hash function mapping a key to a bucket index, and a linked list per bucket for collisions, called chaining. This is the idea behind dict and HashMap. Real tables resize and rehash as load grows, and destruction must free every node and key copy.", he: "מה זה? טבלת גיבוב (hash table) היא המבנה שמאחורי dict ו-HashMap: מערך של תאים (buckets), פונקציית גיבוב שהופכת מפתח למספר, והמספר מודולו כמות התאים בוחר תא. ב-C אין מפה מובנית, אז בונים אותה ידנית. למה זה קיים? כדי למצוא ערך לפי מפתח בממוצע בזמן קבוע O(1) במקום לסרוק רשימה. איזו בעיה זה פותר, ומה קורה בלי זה? חיפוש לפי שם במערך גדול עולה O(n) בכל פעם. איך זה עובד? כששני מפתחות נופלים לאותו תא זו התנגשות (collision), והפתרון כאן הוא שרשור (chaining): כל תא מחזיק רשימה מקושרת של רשומות, והחיפוש עובר על הרשימה הקצרה ומשווה מפתחות עם strcmp. מה הייחוד? הכל ידני: הטבלה בעלת עותקי המפתחות והצמתים, אז ההריסה חייבת לשחרר את כולם. טבלאות אמיתיות גם מגדילות ומגבבות מחדש כשהעומס גדל, כדי שהשרשראות יישארו קצרות. מתי כן ומתי לא? ב-C השתמשו בספרייה מוכחת כשאפשר; בנייה ידנית כמו כאן טובה ללמידה ולמקרים קטנים ומבוקרים." },
      code: `#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define BUCKETS 16

typedef struct Entry {
    char *key;              // owned copy
    int value;
    struct Entry *next;     // collision chain
} Entry;

typedef struct { Entry *buckets[BUCKETS]; } Map;

// djb2: a small, decent string hash
static unsigned hash_key(const char *s) {
    unsigned h = 5381;
    while (*s) h = h * 33 + (unsigned char)*s++;
    return h;
}

static char *copy_str(const char *s) {
    size_t n = strlen(s) + 1;
    char *copy = malloc(n);
    if (copy) memcpy(copy, s, n);
    return copy;
}

void map_put(Map *map, const char *key, int value) {
    unsigned bucket = hash_key(key) % BUCKETS;
    for (Entry *e = map->buckets[bucket]; e; e = e->next) {
        if (strcmp(e->key, key) == 0) { e->value = value; return; }
    }
    Entry *entry = malloc(sizeof(Entry));
    entry->key = copy_str(key);
    entry->value = value;
    entry->next = map->buckets[bucket];  // prepend to the chain
    map->buckets[bucket] = entry;
}

int map_get(Map *map, const char *key, int fallback) {
    unsigned bucket = hash_key(key) % BUCKETS;
    for (Entry *e = map->buckets[bucket]; e; e = e->next) {
        if (strcmp(e->key, key) == 0) return e->value;
    }
    return fallback;
}

void map_destroy(Map *map) {
    for (int i = 0; i < BUCKETS; i++) {
        Entry *e = map->buckets[i];
        while (e) { Entry *next = e->next; free(e->key); free(e); e = next; }
    }
}

int main(void) {
    Map ages = {{NULL}};
    map_put(&ages, "Dana", 30);
    map_put(&ages, "Noam", 25);
    map_put(&ages, "Maya", 28);
    map_put(&ages, "Dana", 31);          // overwrite, no duplicate
    printf("Dana: %d\\n", map_get(&ages, "Dana", -1));
    printf("Maya: %d\\n", map_get(&ages, "Maya", -1));
    printf("Tom: %d\\n", map_get(&ages, "Tom", -1));
    map_destroy(&ages);                  // free every node and key
    return 0;
}`,
      output: `Dana: 31
Maya: 28
Tom: -1`,
      steps: [
        { en: "Lines 1-3: Including stdio, stdlib and string for printf, malloc, strcmp and memcpy.", he: "שורות 1–3: ייבוא stdio, stdlib ו-string ל-printf, malloc, strcmp ו-memcpy." },
        { en: "Line 5: BUCKETS is defined as 16, the number of table slots.", he: "שורה 5: BUCKETS מוגדר כ-16, כמות התאים בטבלה." },
        { en: "Lines 7-11: Entry is defined: key an owned copy, value, and next pointing to the next entry in the same bucket.", he: "שורות 7–11: הגדרת Entry, רשומה אחת: key עותק בבעלות הטבלה, value, ו-next המצביע לרשומה הבאה באותו תא." },
        { en: "Line 13: Map is an array of 16 pointers, one per bucket, each the head of a chain.", he: "שורה 13: הגדרת Map כמערך של 16 מצביעים, אחד לכל תא, שכל אחד מהם ראש שרשרת." },
        { en: "Lines 15-20: A comment and the djb2 hash_key: starting at 5381 and mixing each character with multiply by 33 plus the character, spreading keys across buckets.", he: "שורות 15–20: הערה ופונקציית hash_key מסוג djb2: מתחילה ב-5381 ומערבבת כל תו במכפלה 33 ועוד התו, כדי שמפתחות שונים יתפזרו בין התאים." },
        { en: "Lines 22-27: copy_str allocates and copies a string including its terminator, so the table owns its own key copy.", he: "שורות 22–27: copy_str מקצה זיכרון ומעתיקה מחרוזת כולל תו הסיום, כדי שהטבלה תהיה בעלת עותק משלה של המפתח." },
        { en: "Lines 29-30: map_put begins: computing the bucket as the key hash modulo 16.", he: "שורות 29–30: תחילת map_put: חישוב התא כגיבוב המפתח מודולו 16." },
        { en: "Lines 31-33: Walking the bucket chain: if the key already exists, overwrite its value and finish with no duplicate.", he: "שורות 31–33: מעבר על שרשרת התא: אם המפתח כבר קיים, דורסים את ערכו ומסיימים בלי כפילות." },
        { en: "Lines 34-35: Allocating a new entry and storing a copy of the key in it.", he: "שורות 34–35: הקצאת רשומה חדשה ושמירת עותק של המפתח בתוכה." },
        { en: "Lines 36-38: Storing the value and prepending the entry: next points to the old head and the bucket points to the new entry.", he: "שורות 36–38: שמירת הערך, וחיבור הרשומה בראש השרשרת: next מצביע לראש הישן והתא מצביע לרשומה החדשה." },
        { en: "Lines 41-42: map_get begins and computes exactly the same bucket as insertion, otherwise the key would not be found.", he: "שורות 41–42: תחילת map_get וחישוב אותו תא בדיוק כמו בהכנסה, אחרת לא נמצא את המפתח." },
        { en: "Lines 43-45: Walking the chain comparing keys with strcmp: a match returns the value.", he: "שורות 43–45: מעבר על השרשרת והשוואת מפתחות עם strcmp: התאמה מחזירה את הערך." },
        { en: "Lines 46-47: If the chain ends without a match, the fallback value is returned.", he: "שורות 46–47: אם השרשרת נגמרה בלי התאמה, מחזירים את ערך ברירת המחדל fallback." },
        { en: "Lines 49-54: map_destroy walks every bucket and chain freeing each key and entry; saving next before free is essential since it cannot be read after freeing.", he: "שורות 49–54: map_destroy עובר על כל התאים וכל השרשראות ומשחרר כל מפתח וכל רשומה. שמירת next לפני free חיונית כי אחרי השחרור אי אפשר לקרוא אותו." },
        { en: "Lines 56-57: main begins and an empty map with all buckets NULL is created.", he: "שורות 56–57: תחילת main ויצירת מפה ריקה שכל תאיה NULL." },
        { en: "Lines 58-60: Inserting Dana 30, Noam 25, Maya 28.", he: "שורות 58–60: הכנסת Dana 30, Noam 25, Maya 28." },
        { en: "Line 61: Re-inserting Dana with 31 overwrites the existing value with no duplicate.", he: "שורה 61: הכנסה חוזרת של Dana עם 31 דורסת את הערך הקיים בלי כפילות." },
        { en: "Lines 62-64: Three lookups: Dana returns 31, Maya returns 28, and missing Tom returns the fallback -1.", he: "שורות 62–64: שלוש שליפות: Dana מחזירה 31, Maya מחזירה 28, ו-Tom החסר מחזיר את ברירת המחדל -1." },
        { en: "Lines 65-67: Destroying the map frees everything and main returns 0.", he: "שורות 65–67: הריסת המפה משחררת הכל, ו-main מחזיר 0." },
      ],
    },
    csharp: {
      id: "hash-map",
      category: "Arrays",
      name: "Dictionary<K,V> in Depth",
      description: { en: "Dictionary<K,V> is a hash table with average O(1) operations, keyed by GetHashCode and Equals. The indexer throws KeyNotFoundException for a missing key, so TryGetValue is the safe lookup; TryAdd refuses to overwrite. Iteration order is not contractual. Use ConcurrentDictionary when several threads share the map.", he: "מה זה? Dictionary<K,V> היא מפת גיבוב ב-C#: מבנה שממפה מפתח מטיפוס K לערך מטיפוס V, כאשר GetHashCode של המפתח בוחר תא בטבלה ו-Equals מאשר את המפתח בתוך התא. למה זה קיים? כדי למצוא ערך לפי מפתח בממוצע בזמן קבוע O(1) במקום לסרוק רשימה ב-O(n). איזו בעיה זה פותר, ומה קורה בלי זה? חיפוש לפי שם ברשימה גדולה היה איטי בכל פעם. איך זה עובד? הכנסה דורסת מפתח קיים, TryAdd מכניס רק אם חסר, והאינדקסר ages[Dana] זורק KeyNotFoundException למפתח חסר, לכן TryGetValue הוא דפוס החיפוש הבטוח. סדר המעבר אינו חלק מהחוזה. מה הייחוד? הטיפוסים K ו-V נבדקים בזמן קומפילציה, ו-GetValueOrDefault מקל על ספירה. מתי כן ומתי לא? Dictionary למיפוי רגיל; כשכמה תהליכונים (threads, מסלולי ביצוע מקבילים) חולקים מפה, השתמשו ב-ConcurrentDictionary במקום נעילה ידנית. כשרק בודקים קיום בלי ערך, HashSet מתאים יותר." },
      code: `using System;
using System.Collections.Generic;

class Program
{
    static void Main()
    {
        var ages = new Dictionary<string, int>
        {
            ["Dana"] = 30,
            ["Noam"] = 25,
        };
        ages["Maya"] = 28;
        ages["Dana"] = 31;                 // overwrite same key
        Console.WriteLine("count: " + ages.Count);

        // Indexer throws on a missing key; TryGetValue is the safe pattern
        if (ages.TryGetValue("Dana", out int danaAge))
            Console.WriteLine("Dana: " + danaAge);
        Console.WriteLine("has Tom: " + ages.ContainsKey("Tom"));
        Console.WriteLine("added Tom: " + ages.TryAdd("Tom", 40));
        Console.WriteLine("re-add Tom: " + ages.TryAdd("Tom", 99));
        ages.Remove("Noam");

        // Order is not contractual: sort keys for stable output
        var keys = new List<string>(ages.Keys);
        keys.Sort();
        Console.WriteLine(string.Join(", ", keys));

        // Counting idiom with GetValueOrDefault
        var counts = new Dictionary<string, int>();
        foreach (string w in "the cat the dog the".Split(' '))
            counts[w] = counts.GetValueOrDefault(w) + 1;
        Console.WriteLine("the: " + counts["the"]);
    }
}`,
      output: `count: 3
Dana: 31
has Tom: False
added Tom: True
re-add Tom: False
Dana, Maya, Tom
the: 3`,
      steps: [
        { en: "Lines 1-2: Importing System and System.Collections.Generic for Dictionary and List.", he: "שורות 1–2: ייבוא System ו-System.Collections.Generic ל-Dictionary ו-List." },
        { en: "Lines 4-6: The Program class and Main entry point.", he: "שורות 4–6: הגדרת Program ותחילת Main." },
        { en: "Lines 8-12: Creating a Dictionary from string to int with Dana 30 and Noam 25 using indexer syntax.", he: "שורות 8–12: יצירת Dictionary ממחרוזת למספר עם Dana 30 ו-Noam 25 בתחביר אינדקסר." },
        { en: "Line 13: Inserting Maya 28 through the indexer.", he: "שורה 13: הכנסת Maya 28 דרך האינדקסר." },
        { en: "Lines 14-15: Assigning to the existing key Dana overwrites to 31 and Count prints 3.", he: "שורות 14–15: השמה לאותו מפתח Dana דורסת ל-31, ו-Count מדפיס 3." },
        { en: "Lines 17-19: A comment, and TryGetValue looks up Dana: if found, 31 goes into danaAge and is printed, with no exception.", he: "שורות 17–19: הערה, ו-TryGetValue מחפש את Dana: אם נמצא, הערך 31 נכנס ל-danaAge ומודפס, בלי חריגה." },
        { en: "Line 20: ContainsKey(Tom) returns False because Tom is not in the map yet.", he: "שורה 20: ContainsKey(Tom) מחזיר False כי Tom עדיין לא במפה." },
        { en: "Line 21: TryAdd(Tom, 40) inserts because Tom is missing and returns True.", he: "שורה 21: TryAdd(Tom, 40) מכניס כי Tom חסר ומחזיר True." },
        { en: "Line 22: TryAdd(Tom, 99) refuses because Tom exists, returns False, and the value stays 40.", he: "שורה 22: TryAdd(Tom, 99) מסרב כי Tom כבר קיים, מחזיר False, והערך נשאר 40." },
        { en: "Line 23: Remove deletes Noam's pair.", he: "שורה 23: Remove מוחק את הזוג של Noam." },
        { en: "Lines 25-27: A comment, copying keys to a list and sorting them because map order is not guaranteed.", he: "שורות 25–27: הערה, העתקת המפתחות לרשימה ומיונם כי סדר המפה לא מובטח." },
        { en: "Line 28: Printing the sorted keys: Dana, Maya, Tom.", he: "שורה 28: הדפסת המפתחות הממוינים: Dana, Maya, Tom." },
        { en: "Lines 30-31: A comment and creating a counts map.", he: "שורות 30–31: הערה ויצירת מפת counts לספירה." },
        { en: "Lines 32-33: A loop over words: GetValueOrDefault returns 0 for a new word, add 1 and store back.", he: "שורות 32–33: לולאה על המילים: GetValueOrDefault מחזיר 0 למילה חדשה, מוסיפים 1 ושומרים חזרה." },
        { en: "Lines 34-36: counts[the] returns 3 and is printed, then Main and the class close.", he: "שורות 34–36: counts[the] מחזיר 3 ומודפס, ואז נסגרים Main והמחלקה." },
      ],
    },
  },
  // ------------------------------------------------------------------
  // classes-oop-deep
  // ------------------------------------------------------------------
  {
    python: {
      id: "classes-oop-deep",
      category: "Classes",
      name: "Classes, Inheritance and Protocols",
      description: { en: "Classes bundle data and behavior. Encapsulation hides state behind a validating property (a leading underscore is private by convention only), inheritance lets Dog override Animal.speak for polymorphism, and a Protocol describes required methods structurally, so anything with speak qualifies without inheriting. dataclass generates constructor, equality and repr for plain data.", he: "מה זה? מחלקה (class) היא תבנית ליצירת אובייקטים עם נתונים והתנהגות יחד. הנושא כאן משלב שלושה רעיונות לפי הסדר: כימוס (encapsulation, הסתרת מצב פנימי מאחורי גישה מבוקרת), ירושה (inheritance, מחלקה שמקבלת התנהגות ממחלקת אב ודורסת חלק ממנה), וחוזה מבני (Protocol). למה זה קיים? כדי שנתון והכללים עליו יחיו במקום אחד: גיל שלילי לא ייכנס לאובייקט. איזו בעיה זה פותר, ומה קורה בלי זה? בלי כימוס כל קוד יכול לשים גיל שלילי, ובלי חוזה פונקציה לא יודעת מה מותר להניח על מה שקיבלה. איך זה עובד? property מיירט קריאה והשמה של age ומאמת. Dog יורש מ-Animal ודורס את speak, וזה פולימורפיזם: אותה קריאה מתנהגת לפי הטיפוס האמיתי. Protocol מתאר מתודות נדרשות בלי ירושה, וזה duck typing מוצהר: אם יש speak, זה מתאים. מה הייחוד? פרטיות היא מוסכמה: קו תחתון מוביל כמו _age אומר פנימי, אבל לא נאכף. dataclass מייצר בנאי, שוויון והדפסה למחלקת נתונים פשוטה. מתי כן ומתי לא? מחלקה כשהנתון וההתנהגות שייכים יחד; לפונקציה פשוטה על נתון פשוט לא צריך מחלקה. העדיפו Protocol על ירושה עמוקה כשכל מה שצריך הוא יכולת אחת." },
      code: `from dataclasses import dataclass
from typing import Protocol


class Speaker(Protocol):          # structural contract, no inheritance needed
    def speak(self) -> str: ...


class Animal:
    def __init__(self, name: str, age: int):
        self.name = name
        self._age = 0
        self.age = age            # goes through the validating property

    @property
    def age(self) -> int:
        return self._age

    @age.setter
    def age(self, value: int):
        if value < 0:
            raise ValueError("age cannot be negative")
        self._age = value

    def speak(self) -> str:
        return "..."


class Dog(Animal):                # inheritance plus override
    def speak(self) -> str:
        return "Woof"


@dataclass
class Point:                      # generated __init__, __eq__, __repr__
    x: int
    y: int


def announce(speaker: Speaker) -> None:   # accepts anything with speak()
    print(speaker.speak())


dog = Dog("Rex", 4)
print(dog.name, dog.age)
announce(dog)                     # polymorphism through duck typing
print(isinstance(dog, Animal), Point(1, 2) == Point(1, 2))`,
      output: `Rex 4
Woof
True True`,
      steps: [
        { en: "Lines 1-2: Importing dataclass and Protocol used below.", he: "שורות 1–2: ייבוא dataclass ו-Protocol שישמשו בהמשך." },
        { en: "Lines 5-6: Speaker is defined as a Protocol: a contract requiring a speak method returning a string; the ellipsis means no body here.", he: "שורות 5–6: הגדרת Speaker כ-Protocol: חוזה שאומר שלכל מתאים יש מתודת speak שמחזירה מחרוזת. שלוש הנקודות אומרות אין גוף כאן." },
        { en: "Line 9: The Animal base class begins.", he: "שורה 9: תחילת מחלקת Animal, מחלקת האב." },
        { en: "Lines 10-11: __init__ is the constructor run at creation; self is the instance and name is stored on it.", he: "שורות 10–11: __init__ הוא הבנאי, הרץ ביצירת אובייקט. self הוא האובייקט עצמו, ו-name נשמר עליו." },
        { en: "Line 12: _age is initialized to 0; the underscore marks it internal by convention, not enforcement.", he: "שורה 12: _age מאותחל ל-0. הקו התחתון מסמן פנימי לפי מוסכמה, לא אכיפה." },
        { en: "Line 13: Assigning self.age goes through the validating property below, not directly to a field.", he: "שורה 13: השמת self.age עוברת דרך ה-property המאמת שלמטה, לא ישירות לשדה." },
        { en: "Lines 15-17: The age property getter: reading dog.age returns the internal _age.", he: "שורות 15–17: ה-property של age: קריאת dog.age מחזירה את _age הפנימי." },
        { en: "Lines 19-23: The age setter: a negative value raises ValueError, otherwise it is stored in _age; this enforces the non-negative rule.", he: "שורות 19–23: ה-setter של age: ערך שלילי זורק ValueError, אחרת הערך נשמר ב-_age. כאן נאכף הכלל שגיל לא שלילי." },
        { en: "Lines 25-26: Animal's default speak method returns three dots.", he: "שורות 25–26: מתודת speak ברירת המחדל של Animal מחזירה שלוש נקודות." },
        { en: "Lines 29-31: Dog inherits from Animal and overrides speak to return Woof; constructor and age come from inheritance.", he: "שורות 29–31: Dog יורש מ-Animal בסוגריים ודורס את speak להחזיר Woof. את הבנאי והגיל הוא מקבל בירושה." },
        { en: "Lines 34-37: Point is a dataclass with x and y fields; constructor, equality and repr are generated automatically.", he: "שורות 34–37: Point מסומנת dataclass עם שדות x ו-y, והבנאי, השוויון וההדפסה נוצרים אוטומטית." },
        { en: "Lines 40-41: announce takes a Speaker, anything with speak, and prints its speak result.", he: "שורות 40–41: announce מקבלת Speaker, כלומר כל אובייקט עם speak, ומדפיסה את תוצאת speak שלו." },
        { en: "Lines 44-45: Creating a Dog named Rex aged 4 and printing Rex 4; the age passed validation in the constructor.", he: "שורות 44–45: יצירת Dog בשם Rex וגיל 4, והדפסת שמו וגילו: Rex 4. הגיל עבר אימות בבנאי." },
        { en: "Line 46: announce(dog) prints Woof because Dog's speak runs, not Animal's; that is polymorphism.", he: "שורה 46: announce(dog) מדפיסה Woof, כי speak של Dog רץ, לא של Animal. זו פולימורפיות." },
        { en: "Line 47: isinstance confirms dog is also an Animal, True, and comparing two equal Points returns True thanks to dataclass equality.", he: "שורה 47: isinstance בודק ש-dog הוא גם Animal, True, והשוואת שני Point שווים מחזירה True בזכות שוויון ה-dataclass." },
      ],
    },
    javascript: {
      id: "classes-oop-deep",
      category: "Classes",
      name: "Classes, Private Fields and Inheritance",
      description: { en: "Classes are syntax over prototypes: extends wires the prototype chain and super calls the parent constructor. #fields are truly private, getters and setters validate access, and static members belong to the class. There are no interfaces; polymorphism is duck typing, so any object with the right method works.", he: "מה זה? מחלקה ב-JavaScript היא תחביר נוח מעל מנגנון ה-prototype: כל אובייקט מקושר לאובייקט אב שממנו הוא יורש מתודות. הנושא משלב כימוס (הסתרת מצב פנימי), ירושה ופולימורפיזם (אותה קריאה מתנהגת לפי הטיפוס האמיתי). למה זה קיים? כדי שנתון והכללים עליו, כמו גיל לא שלילי, יחיו במקום אחד. איזו בעיה זה פותר, ומה קורה בלי זה? בלי כימוס כל קוד יכול לשנות מצב פנימי לערך לא תקין. איך זה עובד? extends מחבר את שרשרת ה-prototype של Dog לזו של Animal, ו-super קורא לבנאי האב. שדה שמתחיל ב-# הוא פרטי באמת ונאכף על ידי המנוע, בניגוד למוסכמת הקו התחתון. getter ו-setter מיירטים גישה למאפיין ומאמתים. static שייך למחלקה עצמה ולא למופע. מה הייחוד? אין ממשקים (interfaces): פולימורפיזם הוא duck typing, כל אובייקט עם המתודה הנכונה מתאים, גם אובייקט פשוט בלי מחלקה. מתי כן ומתי לא? מחלקה כשיש מצב והתנהגות שחוזרים על עצמם; לאובייקט חד-פעמי פשוט אובייקט רגיל מספיק." },
      code: `class Animal {
  #age;                              // truly private field
  constructor(name, age) {
    this.name = name;
    this.age = age;                  // through the setter
  }
  get age() { return this.#age; }
  set age(value) {
    if (value < 0) throw new RangeError("age cannot be negative");
    this.#age = value;
  }
  speak() { return "..."; }
  static kingdom() { return "Animalia"; }
}

class Dog extends Animal {
  speak() { return "Woof"; }         // override
}

const dog = new Dog("Rex", 4);
console.log(dog.name, dog.age);
console.log(dog.speak());
console.log(dog instanceof Animal, Animal.kingdom());

// Duck typing: no interface needed, the method is enough
const robot = { speak: () => "Beep" };
for (const speaker of [dog, robot]) console.log(speaker.speak());`,
      output: `Rex 4
Woof
true Animalia
Woof
Beep`,
      steps: [
        { en: "Lines 1-2: Animal begins and #age is declared, a truly private field only code inside the class can touch.", he: "שורות 1–2: תחילת מחלקת Animal והצהרת #age, שדה פרטי באמת שרק קוד בתוך המחלקה יכול לגעת בו." },
        { en: "Lines 3-5: The constructor takes name and age, stores name, and sets age through the validating setter below.", he: "שורות 3–5: הבנאי מקבל name ו-age, שומר את name, ומשים age דרך ה-setter המאמת שלמטה." },
        { en: "Line 6: The constructor closes.", he: "שורה 6: סגירת הבנאי." },
        { en: "Line 7: The age getter: reading dog.age returns the private #age.", he: "שורה 7: ה-getter של age: קריאת dog.age מחזירה את #age הפרטי." },
        { en: "Lines 8-11: The age setter: a negative value throws RangeError, otherwise it is stored in #age; the rule is enforced here.", he: "שורות 8–11: ה-setter של age: ערך שלילי זורק RangeError, אחרת נשמר ב-#age. כאן נאכף הכלל." },
        { en: "Line 12: The default speak method returns three dots.", he: "שורה 12: מתודת speak ברירת המחדל מחזירה שלוש נקודות." },
        { en: "Line 13: kingdom is a static method belonging to the Animal class itself, not an instance.", he: "שורה 13: kingdom היא מתודה סטטית: שייכת למחלקה Animal עצמה, לא למופע." },
        { en: "Line 14: Animal closes.", he: "שורה 14: סגירת מחלקת Animal." },
        { en: "Lines 16-18: Dog extends Animal and overrides speak to return Woof; with no own constructor, the parent constructor runs.", he: "שורות 16–18: Dog יורש מ-Animal עם extends ודורס את speak להחזיר Woof. אין בנאי משלו, אז בנאי האב רץ." },
        { en: "Lines 20-21: Creating a Dog named Rex aged 4 with new and printing Rex 4; the age went through the setter.", he: "שורות 20–21: יצירת Dog בשם Rex וגיל 4 עם new, והדפסת Rex 4. הגיל עבר דרך ה-setter." },
        { en: "Line 22: dog.speak returns Dog's Woof, not Animal's dots; that is polymorphism.", he: "שורה 22: dog.speak מחזיר Woof של Dog, לא שלוש הנקודות של Animal. זו פולימורפיות." },
        { en: "Line 23: instanceof confirms dog is also an Animal, and Animal.kingdom is called on the class returning Animalia.", he: "שורה 23: instanceof מאשר ש-dog הוא גם Animal, ו-Animal.kingdom נקרא על המחלקה ומחזיר Animalia." },
        { en: "Lines 25-26: A comment on duck typing, and creating robot, a plain object with a speak method and no class.", he: "שורות 25–26: הערה על duck typing, ויצירת robot, אובייקט פשוט בלי מחלקה שיש לו speak." },
        { en: "Line 27: A loop over dog and robot prints Woof then Beep: same call, behavior per object.", he: "שורה 27: לולאה על dog ו-robot מדפיסה Woof ואז Beep: אותה קריאה, התנהגות לפי האובייקט." },
      ],
    },
    java: {
      id: "classes-oop-deep",
      category: "Classes",
      name: "Abstract Classes, Interfaces, Records",
      description: { en: "Interfaces declare contracts (with default methods), abstract classes share state and partial implementation, and private fields with validating setters give encapsulation. A class implements many interfaces but extends one class. Records are immutable data carriers with generated equals and hashCode; sealed classes restrict subtypes.", he: "מה זה? ב-Java יש שלושה כלים משלימים: ממשק (interface) הוא חוזה של יכולות בלי מצב, מחלקה מופשטת (abstract class) משתפת מצב וקוד חלקי אבל אי אפשר ליצור ממנה מופע ישירות, ו-record הוא נושא נתונים לא משתנה. למה זה קיים? כדי להפריד מה טיפוס יכול לעשות מאיך הוא עושה זאת, ולאכוף כללים כמו גיל לא שלילי במקום אחד. איזו בעיה זה פותר, ומה קורה בלי זה? בלי חוזה, קוד שמקבל חיות לא יודע מה מותר להניח, ובלי כימוס כל אחד יכול לשים גיל שלילי. איך זה עובד? מחלקה יכולה לממש ממשקים רבים אבל לרשת ממחלקה אחת. שדות private עם setter מאמת נותנים כימוס, ו-final אומר שהערך נקבע פעם אחת. מתודת ברירת מחדל בממשק נותנת גוף משותף. מה הייחוד? record מייצר equals, hashCode ו-toString ומשווה לפי תוכן. מחלקות sealed מגבילות מי יכול לרשת, מה שהופך switch על תת-טיפוסים לממצה. מתי כן ומתי לא? ממשק ליכולת, מחלקה מופשטת לקוד ומצב משותפים, record לנתון פשוט שלא משתנה." },
      code: `import java.util.*;

interface Speaker {
    String speak();                       // contract, no state
    default String shout() {              // default method with a body
        return speak().toUpperCase() + "!";
    }
}

abstract class Animal implements Speaker {
    private final String name;            // encapsulated, set once
    private int age;

    protected Animal(String name, int age) {
        this.name = name;
        setAge(age);
    }

    public String name() { return name; }
    public int age() { return age; }

    public final void setAge(int age) {   // validation in one place
        if (age < 0) throw new IllegalArgumentException("negative age");
        this.age = age;
    }
}

class Dog extends Animal {
    Dog(String name, int age) { super(name, age); } // constructor chaining
    @Override public String speak() { return "Woof"; }
}

record Point(int x, int y) {}             // immutable, equals/hashCode free

public class Main {
    public static void main(String[] args) {
        List<Speaker> speakers = List.of(new Dog("Rex", 4));
        for (Speaker s : speakers) System.out.println(s.shout());

        Animal dog = new Dog("Rex", 4);
        System.out.println(dog.name() + " " + dog.age());
        System.out.println(new Point(1, 2).equals(new Point(1, 2)));
    }
}`,
      output: `WOOF!
Rex 4
true`,
      steps: [
        { en: "Line 1: Importing java.util.* for List.", he: "שורה 1: ייבוא java.util.* ל-List." },
        { en: "Lines 3-4: The Speaker interface begins, declaring speak with no body: every implementer must provide it.", he: "שורות 3–4: תחילת ממשק Speaker והצהרת speak בלי גוף: כל מממש חייב לספק אותה." },
        { en: "Lines 5-7: A default method shout with a body: it calls the implementer's speak and returns it uppercased with an exclamation mark.", he: "שורות 5–7: מתודת ברירת מחדל shout עם גוף: קוראת ל-speak של המממש ומחזירה באותיות גדולות עם סימן קריאה." },
        { en: "Line 8: The interface closes.", he: "שורה 8: סגירת הממשק." },
        { en: "Line 10: Animal is an abstract class implementing Speaker; it cannot be instantiated directly, only subclasses can.", he: "שורה 10: Animal היא מחלקה מופשטת שמממשת את Speaker. אי אפשר ליצור Animal ישירות, רק תת-מחלקות." },
        { en: "Lines 11-12: Private fields: name fixed after assignment due to final, and age changeable under control.", he: "שורות 11–12: שדות פרטיים: name קבוע אחרי קביעה בגלל final, ו-age ניתן לשינוי מבוקר." },
        { en: "Lines 14-17: The protected constructor takes name and age, stores the name and sets age through the validating setAge.", he: "שורות 14–17: הבנאי המוגן מקבל שם וגיל, שומר את השם וקובע גיל דרך setAge המאמת." },
        { en: "Lines 19-20: Accessor methods name and age expose the values without allowing direct change.", he: "שורות 19–20: מתודות קריאה name ו-age חושפות את הערכים בלי לאפשר שינוי ישיר." },
        { en: "Lines 22-25: setAge validates age is not negative, throwing otherwise; final prevents an override bypassing validation.", he: "שורות 22–25: setAge מאמת שגיל לא שלילי וזורק חריגה אם כן. final מונע דריסה שתעקוף את האימות." },
        { en: "Line 26: Animal closes; speak is not implemented here, which is why the class is abstract.", he: "שורה 26: סגירת Animal. שימו לב ש-speak לא מומשה כאן, ולכן המחלקה מופשטת." },
        { en: "Lines 28-29: Dog extends Animal and its constructor passes name and age to the parent constructor with super.", he: "שורות 28–29: Dog יורש מ-Animal, והבנאי שלו מעביר שם וגיל לבנאי האב עם super." },
        { en: "Line 30: Overriding speak to return Woof; @Override makes the compiler verify a parent method is really overridden.", he: "שורה 30: דריסת speak להחזיר Woof. @Override גורם למהדר לבדוק שבאמת דורסים מתודת אב." },
        { en: "Line 31: Dog closes.", he: "שורה 31: סגירת Dog." },
        { en: "Line 33: record Point with x and y: constructor, accessors, equals and hashCode are generated and values are immutable.", he: "שורה 33: record Point עם x ו-y: בנאי, קריאה, equals ו-hashCode נוצרים אוטומטית והערכים לא משתנים." },
        { en: "Lines 35-36: The Main class and main method.", he: "שורות 35–36: הגדרת Main ו-main." },
        { en: "Line 37: A list of Speaker holding one Dog: the variable sees the contract, not the exact type.", he: "שורה 37: רשימת Speaker עם Dog אחד: המשתנה רואה את החוזה, לא את הטיפוס המדויק." },
        { en: "Line 38: A loop calls shout on each Speaker printing WOOF!, because Dog's speak runs inside shout.", he: "שורה 38: לולאה קוראת shout על כל Speaker ומדפיסה WOOF!, כי speak של Dog רצה בתוך shout." },
        { en: "Lines 40-41: Creating a Dog as an Animal and printing Rex 4 through the accessors.", he: "שורות 40–41: יצירת Dog כ-Animal והדפסת Rex 4 דרך מתודות הקריאה." },
        { en: "Line 42: Comparing two equal Points with equals returns true, because records compare contents.", he: "שורה 42: השוואת שני Point שווים עם equals מחזירה true, כי record משווה תוכן." },
        { en: "Lines 43-44: main and Main close.", he: "שורות 43–44: סגירת main ו-Main." },
      ],
    },
    cpp: {
      id: "classes-oop-deep",
      category: "Classes",
      name: "Virtual Functions and Abstract Classes",
      description: { en: "Polymorphism is opt-in: only virtual functions dispatch by dynamic type, a pure virtual function makes the class abstract, and a virtual destructor is mandatory when deleting through a base pointer. Objects have value semantics, so polymorphism needs pointers or references, ideally unique_ptr, and storing by value slices the derived part.", he: "מה זה? ב-C++ מחלקה משלבת נתונים והתנהגות, אבל פולימורפיזם (התנהגות לפי הטיפוס האמיתי בזמן ריצה) הוא בחירה מפורשת: רק פונקציה וירטואלית (virtual) מתנהגת כך. פונקציה וירטואלית טהורה, עם = 0, הופכת את המחלקה למופשטת, כמו ממשק. למה זה קיים? כדי לשלם רק על מה שצריך: בלי virtual הקריאה נקבעת בזמן קומפילציה והיא מהירה, ועם virtual מקבלים גמישות. איזו בעיה זה פותר, ומה קורה בלי זה? בלי virtual, קריאה דרך מצביע אב הייתה מריצה תמיד את גרסת האב, ו-Dog לא היה נובח. איך זה עובד? אובייקטים הם בעלי סמנטיקת ערך כברירת מחדל, אז פולימורפיזם דורש מצביע או הפניה, ובדרך כלל unique_ptr לבעלות. אחסון לפי ערך במכל של אב חותך (slicing) את חלק הבן. מה הייחוד והחובה? מחלקת אב פולימורפית חייבת הרסן (destructor) וירטואלי, אחרת מחיקה דרך מצביע אב לא תריץ את הרסן הבן. override גורם למהדר לבדוק דריסה. מתי כן ומתי לא? virtual כשצריך התנהגות לפי טיפוס אמיתי; אחרת פונקציה רגילה. בקרת גישה private ו-public נאכפת בזמן קומפילציה." },
      code: `#include <iostream>
#include <memory>
#include <string>
#include <vector>
using namespace std;

class Animal {
    string name_;                    // private state
    int age_;
public:
    Animal(string name, int age) : name_(move(name)), age_(age) {
        if (age_ < 0) throw invalid_argument("negative age");
    }
    virtual ~Animal() = default;     // required for base-pointer deletion
    virtual string speak() const = 0; // pure virtual: abstract class
    const string& name() const { return name_; }
    int age() const { return age_; }
};

class Dog : public Animal {
public:
    Dog(string name, int age) : Animal(move(name), age) {}
    string speak() const override { return "Woof"; } // override is checked
};

int main() {
    // Polymorphism through base pointers, ownership via unique_ptr
    vector<unique_ptr<Animal>> animals;
    animals.push_back(make_unique<Dog>("Rex", 4));
    for (const auto& animal : animals) {
        cout << animal->name() << " " << animal->age()
             << " says " << animal->speak() << "\\n";
    }
    cout << "is a Dog: " << (dynamic_cast<Dog*>(animals[0].get()) != nullptr)
         << "\\n";
}`,
      output: `Rex 4 says Woof
is a Dog: 1`,
      steps: [
        { en: "Lines 1-4: Including iostream, memory for unique_ptr, string and vector.", he: "שורות 1–4: ייבוא iostream, memory ל-unique_ptr, string ו-vector." },
        { en: "Line 5: using namespace std avoids writing std::.", he: "שורה 5: using namespace std חוסך כתיבת std::." },
        { en: "Lines 7-9: Animal begins with private fields name_ and age_; without public they are private by default in a class.", he: "שורות 7–9: תחילת Animal עם שדות פרטיים name_ ו-age_. בלי public לפניהם הם private כברירת מחדל במחלקה." },
        { en: "Line 10: Switching to the public part of the class.", he: "שורה 10: מעבר לחלק הציבורי של המחלקה." },
        { en: "Lines 11-13: The constructor initializes name and age in an initializer list and throws if age is negative.", he: "שורות 11–13: הבנאי מאתחל שם וגיל ברשימת אתחול, וזורק חריגה אם הגיל שלילי." },
        { en: "Line 14: A virtual destructor: ensures deleting a Dog through an Animal pointer runs the right destructor.", he: "שורה 14: הרסן וירטואלי: מבטיח שמחיקת Dog דרך מצביע Animal תריץ את ההרסן הנכון." },
        { en: "Line 15: speak is pure virtual with = 0, so Animal is abstract and every subclass must implement speak; const means it does not modify the object.", he: "שורה 15: speak היא וירטואלית טהורה עם = 0, אז Animal מופשטת וכל בן חייב לממש speak. const אומר שהיא לא משנה את האובייקט." },
        { en: "Lines 16-17: Accessor methods name and age; name returns a const reference to avoid copying the string.", he: "שורות 16–17: מתודות קריאה name ו-age. name מחזירה הפניה קבועה כדי לא להעתיק מחרוזת." },
        { en: "Line 18: Animal closes.", he: "שורה 18: סגירת Animal." },
        { en: "Lines 20-21: Dog publicly inherits from Animal and its public part begins.", he: "שורות 20–21: Dog יורש ציבורית מ-Animal, והחלק הציבורי שלו מתחיל." },
        { en: "Line 22: Dog's constructor passes name and age to Animal's constructor in the initializer list.", he: "שורה 22: בנאי Dog מעביר שם וגיל לבנאי Animal ברשימת האתחול." },
        { en: "Line 23: Overriding speak to return Woof; override makes the compiler verify a virtual function is really overridden.", he: "שורה 23: דריסת speak להחזיר Woof. override גורם למהדר לבדוק שבאמת דורסים פונקציה וירטואלית." },
        { en: "Line 24: Dog closes.", he: "שורה 24: סגירת Dog." },
        { en: "Lines 26-27: main begins with a comment on polymorphism through base pointers owned by unique_ptr.", he: "שורות 26–27: תחילת main והערה על פולימורפיזם דרך מצביעי אב עם בעלות unique_ptr." },
        { en: "Line 28: A vector of unique_ptr<Animal>: each element owns one animal through a base pointer.", he: "שורה 28: vector של unique_ptr<Animal>: כל איבר בעלים של חיה אחת דרך מצביע אב." },
        { en: "Line 29: make_unique creates a Dog named Rex aged 4 and pushes it into the vector as an Animal.", he: "שורה 29: make_unique יוצר Dog בשם Rex וגיל 4 ודוחף אותו ל-vector כ-Animal." },
        { en: "Lines 30-33: A loop over animals prints Rex 4 says Woof; speak behaves by the real type Dog because it is virtual.", he: "שורות 30–33: לולאה על החיות מדפיסה Rex 4 says Woof. speak מתנהגת לפי הטיפוס האמיתי Dog כי היא וירטואלית." },
        { en: "Lines 34-36: dynamic_cast checks at runtime whether the first animal is a Dog and prints 1; main ends.", he: "שורות 34–36: dynamic_cast בודק בזמן ריצה אם החיה הראשונה היא Dog ומדפיס 1, וסוף main." },
      ],
    },
    c: {
      id: "classes-oop-deep",
      category: "Classes",
      name: "OOP by Hand: Structs and Function Pointers",
      description: { en: "C has no classes, but the pattern is buildable: a struct holds state, functions take an explicit self pointer, and a table of function pointers acts as a vtable for polymorphism. Embedding the base struct first emulates inheritance and safe upcasting. Create and destroy pairs replace constructors and destructors; encapsulation is convention only.", he: "מה זה? ב-C אין מחלקות, אבל אפשר לבנות את הדפוס ידנית: struct מחזיק מצב, פונקציות מקבלות מצביע אליו כ-self מפורש, וטבלת מצביעי פונקציות (vtable) נותנת פולימורפיזם, כלומר התנהגות לפי הטיפוס האמיתי. למה לבנות? כי לפעמים צריך כמה סוגי אובייקטים עם אותה פעולה, כמו speak שונה לכל חיה, ו-C לא נותנת זאת מובנה. איזו בעיה זה פותר, ומה קורה בלי זה? בלי vtable הייתם כותבים switch על סוג בכל מקום קריאה, וכל סוג חדש מחייב לגעת בכל ה-switchים. איך זה עובד? ה-struct של הבן מכיל את struct האב כאיבר ראשון, ולכן מצביע לבן יכול להפוך למצביע לאב בבטחה, כי האב מתחיל באותה כתובת. מצביע הפונקציה speak בתוך האובייקט קובע איזו פונקציה תרוץ. זוג create ו-destroy מחליף בנאי והרסן. מה הייחוד? אין בקרת גישה ואין בדיקות: כימוס הוא מוסכמה, או struct אטום שמוגדר רק בקובץ המימוש. מתי כן ומתי לא? כשבאמת צריך פולימורפיזם ב-C; למבנה נתונים פשוט בלי התנהגויות שונות, struct ופונקציות רגילות מספיקים." },
      code: `#include <stdio.h>
#include <stdlib.h>
#include <string.h>

// "Interface": a vtable of function pointers
typedef struct Animal Animal;
struct Animal {
    const char *name;
    int age;
    const char *(*speak)(const Animal *self); // virtual method
};

typedef struct {
    Animal base;        // embedded base = inheritance, must come first
    int good_boy;
} Dog;

static const char *dog_speak(const Animal *self) {
    (void)self;
    return "Woof";
}

// Constructor: allocate and initialize, caller owns the result
static Dog *dog_create(const char *name, int age) {
    Dog *dog = malloc(sizeof(Dog));
    if (dog == NULL) return NULL;
    dog->base.name = name;
    dog->base.age = age;
    dog->base.speak = dog_speak;   // install the vtable entry
    dog->good_boy = 1;
    return dog;
}

int main(void) {
    Dog *rex = dog_create("Rex", 4);
    if (rex == NULL) return 1;

    Animal *animal = &rex->base;   // upcast: base is the first member
    printf("%s %d says %s\\n", animal->name, animal->age,
           animal->speak(animal)); // polymorphic dispatch
    printf("good boy: %d\\n", rex->good_boy);

    free(rex);                     // destructor: release what create made
    return 0;
}`,
      output: `Rex 4 says Woof
good boy: 1`,
      steps: [
        { en: "Lines 1-3: Including stdio, stdlib for malloc/free and string.", he: "שורות 1–3: ייבוא stdio, stdlib ל-malloc/free ו-string." },
        { en: "Lines 5-6: A comment and a forward declaration of Animal so its function pointer can refer to it.", he: "שורות 5–6: הערה והצהרה מוקדמת על Animal, כדי שמצביע הפונקציה בתוכו יוכל להתייחס אליו." },
        { en: "Lines 7-11: Animal is defined: name, age, and speak, a function pointer taking an Animal and returning a string; this is the vtable slot.", he: "שורות 7–11: הגדרת Animal: name, age, ו-speak שהוא מצביע לפונקציה המקבלת Animal ומחזירה מחרוזת. זה מקום ה-vtable." },
        { en: "Lines 13-16: Dog is defined: its first member is an Animal named base, then good_boy; being first enables conversion to the base.", he: "שורות 13–16: הגדרת Dog: האיבר הראשון הוא Animal בשם base, ואחריו good_boy. המיקום הראשון הוא מה שמאפשר המרה לאב." },
        { en: "Lines 18-21: dog_speak is the dog implementation of speak returning Woof; self is unused and marked to silence warnings.", he: "שורות 18–21: dog_speak היא מימוש ה-speak של כלב ומחזירה Woof. self לא בשימוש ומסומן כך כדי להשתיק אזהרה." },
        { en: "Lines 23-24: A comment and dog_create begins, the manual constructor that allocates, initializes and returns ownership to the caller.", he: "שורות 23–24: הערה ותחילת dog_create, הבנאי הידני שמקצה ומאתחל ומחזיר בעלות לקורא." },
        { en: "Lines 25-26: malloc allocates a Dog on the heap; on failure returning NULL, the function returns NULL.", he: "שורות 25–26: malloc מקצה Dog בערימה, ואם נכשל והחזיר NULL הפונקציה מחזירה NULL." },
        { en: "Lines 27-29: Initializing name, age, and installing dog_speak as the function pointer; now the object knows how to bark.", he: "שורות 27–29: אתחול שם, גיל, והתקנת dog_speak כמצביע הפונקציה. מכאן האובייקט יודע איך לנבוח." },
        { en: "Lines 30-32: Setting good_boy to 1 and returning the pointer to the caller, who becomes the owner.", he: "שורות 30–32: קביעת good_boy ל-1 והחזרת המצביע לקורא, שהופך לבעלים." },
        { en: "Lines 34-36: main begins, Rex aged 4 is created, and allocation failure is checked.", he: "שורות 34–36: תחילת main, יצירת Rex בן 4, ובדיקת כישלון הקצאה." },
        { en: "Line 38: animal points to the base inside rex; this upcast is safe because base is the first member.", he: "שורה 38: animal מצביע ל-base שבתוך rex. זו המרה למעלה לאב, בטוחה כי base הוא האיבר הראשון." },
        { en: "Lines 39-40: Printing Rex 4 says Woof: animal->speak runs dog_speak through the function pointer; that is polymorphism.", he: "שורות 39–40: הדפסת Rex 4 says Woof: הקריאה animal->speak מריצה את dog_speak דרך מצביע הפונקציה. זו פולימורפיות." },
        { en: "Line 41: Printing good_boy through the Dog pointer, since that field does not exist in Animal.", he: "שורה 41: הדפסת good_boy דרך מצביע ה-Dog, כי שדה זה לא קיים ב-Animal." },
        { en: "Lines 43-45: free releases what dog_create allocated and main returns 0.", he: "שורות 43–45: free משחרר את מה ש-dog_create הקצה, ו-main מחזיר 0." },
      ],
    },
    csharp: {
      id: "classes-oop-deep",
      category: "Classes",
      name: "Abstract Classes, Interfaces, Records",
      description: { en: "Interfaces are contracts, possibly with default methods; abstract classes share state and code with single inheritance. Properties with validating setters encapsulate fields, virtual and override are explicit, and sealed stops further inheritance. Records give value equality for immutable data.", he: "מה זה? ב-C# ממשק (interface) הוא חוזה של יכולות, מחלקה מופשטת (abstract class) משתפת מצב וקוד, ו-record הוא נושא נתונים עם שוויון לפי ערך. למה זה קיים? כדי להפריד מה טיפוס יכול לעשות מאיך הוא עושה זאת, ולאכוף כללים כמו גיל לא שלילי במקום אחד. איזו בעיה זה פותר, ומה קורה בלי זה? בלי חוזה קוד לא יודע מה להניח על אובייקט, ובלי כימוס כל אחד יכול לשים גיל שלילי. איך זה עובד? מחלקה מממשת ממשקים רבים אבל יורשת ממחלקה אחת. מאפיין (property) עם setter מאמת מסתיר שדה פרטי. virtual ו-override מפורשים: בלי virtual אין דריסה פולימורפית. sealed סוגר מחלקה לירושה נוספת. מה הייחוד? ממשק יכול לכלול מימוש ברירת מחדל, ו-record משווה לפי תוכן עם ==. התאמת תבניות (pattern matching) מאפשרת switch קריא על תת-טיפוסים. מתי כן ומתי לא? ממשק ליכולת, מחלקה מופשטת לקוד משותף, record לנתון שלא משתנה, ו-sealed כשאין סיבה לאפשר ירושה." },
      code: `using System;
using System.Collections.Generic;

interface ISpeaker
{
    string Speak();
    string Shout() => Speak().ToUpper() + "!"; // default interface method
}

abstract class Animal : ISpeaker
{
    public string Name { get; }               // read-only property
    private int _age;

    protected Animal(string name, int age)
    {
        Name = name;
        Age = age;
    }

    public int Age
    {
        get => _age;
        set => _age = value >= 0
            ? value
            : throw new ArgumentOutOfRangeException(nameof(value));
    }

    public abstract string Speak();           // subclasses must implement
}

sealed class Dog : Animal                     // sealed: no further subclasses
{
    public Dog(string name, int age) : base(name, age) { }
    public override string Speak() => "Woof";
}

record Point(int X, int Y);                   // value equality built in

class Program
{
    static void Main()
    {
        var speakers = new List<ISpeaker> { new Dog("Rex", 4) };
        foreach (ISpeaker s in speakers) Console.WriteLine(s.Shout());

        Animal dog = new Dog("Rex", 4);
        Console.WriteLine(dog.Name + " " + dog.Age);
        Console.WriteLine(new Point(1, 2) == new Point(1, 2));
    }
}`,
      output: `WOOF!
Rex 4
True`,
      steps: [
        { en: "Lines 1-2: Importing System and System.Collections.Generic for List.", he: "שורות 1–2: ייבוא System ו-System.Collections.Generic ל-List." },
        { en: "Lines 4-8: The ISpeaker interface: Speak declared without a body, and Shout with a default implementation uppercasing Speak plus an exclamation mark.", he: "שורות 4–8: ממשק ISpeaker: הצהרת Speak בלי גוף, ו-Shout עם מימוש ברירת מחדל שמגדיל את Speak ומוסיף סימן קריאה." },
        { en: "Line 10: Animal is an abstract class implementing ISpeaker; it cannot be created directly.", he: "שורה 10: Animal היא מחלקה מופשטת שמממשת את ISpeaker. אי אפשר ליצור אותה ישירות." },
        { en: "Line 12: Name is a read-only property, set in the constructor and never changed after.", he: "שורה 12: Name הוא מאפיין לקריאה בלבד, נקבע בבנאי ולא משתנה אחר כך." },
        { en: "Line 13: _age is the private field holding the real age behind the property.", he: "שורה 13: _age הוא שדה פרטי שמחזיק את הגיל האמיתי מאחורי המאפיין." },
        { en: "Lines 15-19: The protected constructor stores the name and sets Age through the validating property.", he: "שורות 15–19: הבנאי המוגן שומר שם וקובע Age דרך המאפיין המאמת." },
        { en: "Lines 21-27: The Age property: reading returns _age, writing stores only a non-negative value and throws otherwise; value is the assigned value.", he: "שורות 21–27: מאפיין Age: קריאה מחזירה _age, וכתיבה שומרת רק ערך אי-שלילי וזורקת חריגה אחרת. value הוא הערך המושם." },
        { en: "Line 29: Speak is abstract: every subclass must implement it, so Animal itself cannot be instantiated.", he: "שורה 29: Speak מופשטת: כל בן חייב לממש אותה, ולכן Animal עצמה לא ניתנת ליצירה." },
        { en: "Line 30: Animal closes.", he: "שורה 30: סגירת Animal." },
        { en: "Line 32: Dog inherits from Animal and is sealed: nothing can inherit from it further.", he: "שורה 32: Dog יורש מ-Animal ומסומן sealed: אי אפשר לרשת ממנו הלאה." },
        { en: "Line 34: Dog's constructor passes name and age to the base constructor with base.", he: "שורה 34: בנאי Dog מעביר שם וגיל לבנאי האב עם base." },
        { en: "Line 35: Overriding Speak to return Woof; override is explicit and compiler-checked.", he: "שורה 35: דריסת Speak להחזיר Woof. override מפורש ונבדק על ידי המהדר." },
        { en: "Line 36: Dog closes.", he: "שורה 36: סגירת Dog." },
        { en: "Line 38: record Point with X and Y and built-in value equality.", he: "שורה 38: record Point עם X ו-Y ושוויון לפי ערך מובנה." },
        { en: "Lines 40-42: The Program class and Main entry point.", he: "שורות 40–42: הגדרת Program ותחילת Main." },
        { en: "Line 44: A list of ISpeaker with one Dog: code sees the contract, not the exact type.", he: "שורה 44: רשימת ISpeaker עם Dog אחד: הקוד רואה את החוזה, לא את הטיפוס המדויק." },
        { en: "Line 45: A loop calls Shout printing WOOF!, because Dog's Speak runs inside the default implementation.", he: "שורה 45: לולאה קוראת Shout ומדפיסה WOOF!, כי Speak של Dog רצה בתוך מימוש ברירת המחדל." },
        { en: "Lines 47-48: Creating a Dog as an Animal and printing Rex 4 through the properties.", he: "שורות 47–48: יצירת Dog כ-Animal והדפסת Rex 4 דרך המאפיינים." },
        { en: "Line 49: Comparing two equal Points with == returns True, because records compare contents, not identity.", he: "שורה 49: השוואת שני Point שווים עם == מחזירה True, כי record משווה תוכן ולא זהות." },
        { en: "Lines 50-51: Main and Program close.", he: "שורות 50–51: סגירת Main ו-Program." },
      ],
    },
  },
  // ------------------------------------------------------------------
  // generics-templates
  // ------------------------------------------------------------------
  {
    python: {
      id: "generics-templates",
      category: "Advanced",
      name: "Typing and Generics (Checked by Tools)",
      description: { en: "Generics write one implementation for many types while keeping type knowledge: Box[T] holds a T. In Python they live in type hints like list[int] and Generic[T], checked by tools such as mypy, but the interpreter does not enforce them at runtime. That trades compile-time safety for flexibility; run a checker in CI to get the benefit.", he: "מה זה? גנריות (generics) היא כתיבת קוד אחד שעובד עם טיפוסים שונים בלי לוותר על ידיעת הטיפוס: Box[T] היא קופסה לערך מטיפוס T, כאשר T הוא מציין מקום לטיפוס שייקבע בשימוש. בפייתון גנריות חיה ברמזי טיפוס (type hints) כמו list[int] ו-dict[str, int]. למה זה קיים? כדי שעורך ובודק טיפוסים כמו mypy יתפסו שגיאות לפני הרצה ויתעדו כוונה. איזו בעיה זה פותר, ומה קורה בלי זה? בלי רמזים, פונקציה שמצפה לרשימת מספרים יכולה לקבל מחרוזות ולהתפוצץ רק באמצע הריצה, בלי שום אזהרה מוקדמת. איך זה עובד? TypeVar מגדיר את T, ו-Generic[T] הופך מחלקה לגנרית. אותו T בכניסה וביציאה של first אומר שהטיפוס היוצא הוא טיפוס האיברים הנכנס. מה הייחוד והמגבלה? המפרש לא אוכף רמזים בזמן ריצה: list[int] עם מחרוזות רץ בלי תלונה, ורק mypy יסמן. זה מחליף בטיחות זמן-קומפילציה בגמישות. מתי כן ומתי לא? רמזו על גבולות ציבוריים ומבני נתונים, והריצו בודק טיפוסים ב-CI כדי לקבל את התועלת. Protocol מתאר מתודות נדרשות במקום טיפוס מדויק, בהתאם ל-duck typing." },
      code: `from typing import Generic, TypeVar

T = TypeVar("T")


class Box(Generic[T]):            # generic container, T is a placeholder
    def __init__(self, value: T):
        self._value = value

    def get(self) -> T:
        return self._value


def first(items: list[T]) -> T:   # same T in and out
    return items[0]


def total(scores: dict[str, int]) -> int:
    return sum(scores.values())


print(Box(42).get())
print(Box("Dana").get())
print(first([10, 20, 30]))
print(total({"Dana": 90, "Noam": 80}))

# Hints are not enforced at runtime: mypy would flag this, Python runs it
wrong: list[int] = ["not", "ints"]
print(wrong)`,
      output: `42
Dana
10
170
['not', 'ints']`,
      steps: [
        { en: "Line 1: Importing Generic and TypeVar from typing.", he: "שורה 1: ייבוא Generic ו-TypeVar מ-typing." },
        { en: "Line 3: T is defined as a type variable: a placeholder for a type chosen at each use.", he: "שורה 3: T מוגדר כמשתנה טיפוס: מציין מקום לטיפוס שייקבע בכל שימוש." },
        { en: "Line 6: The generic Box begins: Box[int] and Box[str] are the same class with different T.", he: "שורה 6: תחילת Box הגנרית: Box[int] ו-Box[str] הן אותה מחלקה עם T שונה." },
        { en: "Lines 7-8: The constructor takes a value of type T and stores it in the private field _value.", he: "שורות 7–8: הבנאי מקבל value מטיפוס T ושומר אותו בשדה פרטי _value." },
        { en: "Lines 10-11: get returns T, the same type that went into the constructor, so the checker knows what comes out.", he: "שורות 10–11: get מחזיר T, אותו טיפוס שנכנס בבנאי, כך שהבודק יודע מה יוצא." },
        { en: "Lines 14-15: first takes list[T] and returns T: the first element, same type as the list elements.", he: "שורות 14–15: first מקבלת list[T] ומחזירה T: האיבר הראשון, באותו טיפוס כמו איברי הרשימה." },
        { en: "Lines 18-19: total takes a dict from string to int and returns the sum of values as an int.", he: "שורות 18–19: total מקבלת dict ממחרוזת למספר ומחזירה סכום הערכים כמספר שלם." },
        { en: "Line 22: Box(42).get prints 42; here T is int.", he: "שורה 22: Box(42).get מדפיס 42. כאן T הוא int." },
        { en: "Line 23: Box(Dana).get prints Dana; here T is str, from the exact same class.", he: "שורה 23: Box(Dana).get מדפיס Dana. כאן T הוא str, מאותה מחלקה בדיוק." },
        { en: "Line 24: first on a list of numbers returns 10, the first element.", he: "שורה 24: first על רשימת מספרים מחזירה 10, האיבר הראשון." },
        { en: "Line 25: total on the dict adds 90 and 80, printing 170.", he: "שורה 25: total על המילון מחבר 90 ועוד 80 ומדפיס 170." },
        { en: "Lines 27-28: A comment, then wrong is annotated list[int] but holds strings; mypy would flag it, Python does not check.", he: "שורות 27–28: הערה, ואז wrong מוצהרת list[int] אבל מכילה מחרוזות. mypy היה מסמן שגיאה, פייתון לא בודק." },
        { en: "Line 29: Printing wrong shows the code runs normally: the hint documents for the checker, it does not enforce.", he: "שורה 29: הדפסת wrong מראה שהקוד רץ כרגיל: הרמז הוא תיעוד לבודק, לא אכיפה." },
      ],
    },
    javascript: {
      id: "generics-templates",
      category: "Advanced",
      name: "No Generics: Duck Typing and JSDoc",
      description: { en: "JavaScript has no generics because it has no static types to parameterize: one function works for numbers, strings or objects as long as the operations make sense, which is duck typing. The cost is no early checking. TypeScript adds generics and erases them at compile time; JSDoc @template gives editors the same checking in plain JavaScript.", he: "מה זה? גנריות היא קוד אחד לטיפוסים רבים עם ידיעת טיפוס. ב-JavaScript אין גנריות כי אין טיפוסים סטטיים לפרמטר: פונקציה אחת עובדת באופן טבעי למספרים, מחרוזות ואובייקטים כל עוד הפעולות בתוכה הגיוניות. זה duck typing: אם זה מתנהג כמו שצריך, זה מתאים. למה זה קיים כך? כי השפה דינמית, והטיפוס נקבע בזמן ריצה לפי הערך. איזו בעיה זה פותר, ומה קורה בלי זה? בלי גנריות אין כפילות קוד, אבל גם אין בדיקה מוקדמת: טיפוס שגוי נכשל רק בזמן ריצה, לפעמים רחוק מהמקור. איך מקבלים בכל זאת בדיקה? TypeScript מוסיף גנריות מעל JavaScript ומוחק אותן בקומפילציה, ו-JSDoc עם @template נותן לעורכים את אותה בדיקה בתוך JavaScript רגיל. מה הייחוד? הגמישות מלאה אבל האחריות עליכם: maxOf עובדת למספרים ולמחרוזות כי שתיהן תומכות בהשוואה עם גדול-מ. מתי כן ומתי לא? JavaScript רגיל לפרויקט קטן; כשהקוד גדל וטעויות טיפוס עולות ביוקר, TypeScript או JSDoc עם בדיקה הם התשובה." },
      code: `// One function, every type: nothing to parameterize
function first(items) {
  return items[0];
}
console.log(first([10, 20, 30]));
console.log(first(["Dana", "Noam"]));

// Duck typing: works for anything with a length and numeric indexes,
// and for anything that can be compared with >
function maxOf(items) {
  return items.reduce((best, x) => (x > best ? x : best));
}
console.log(maxOf([3, 9, 4]));
console.log(maxOf(["dana", "noam", "maya"]));

// A generic-feeling container via a factory function
function makeBox(value) {
  return { get: () => value };
}
console.log(makeBox(42).get(), makeBox("Dana").get());

/**
 * In an editor, JSDoc gives the same checking as TypeScript generics:
 * @template T
 * @param {T[]} items
 * @returns {T}
 */`,
      output: `10
Dana
9
noam
42 Dana`,
      steps: [
        { en: "Line 1: A comment: one function for every type, nothing to parameterize.", he: "שורה 1: הערה: פונקציה אחת לכל טיפוס, אין מה לפרמטר." },
        { en: "Lines 2-4: first returns the first element of items, with no type declaration.", he: "שורות 2–4: first מחזירה את האיבר הראשון של items, בלי שום הצהרת טיפוס." },
        { en: "Line 5: first on numbers returns 10.", he: "שורה 5: first על מספרים מחזירה 10." },
        { en: "Line 6: The same first on strings returns Dana; no extra code was written.", he: "שורה 6: אותה first על מחרוזות מחזירה Dana. לא נכתב קוד נוסף." },
        { en: "Lines 8-9: A comment on duck typing: anything supporting greater-than comparison fits maxOf.", he: "שורות 8–9: הערה על duck typing: כל מה שתומך בהשוואה עם גדול-מ מתאים ל-maxOf." },
        { en: "Lines 10-12: maxOf uses reduce: starting from the first element and keeping the larger of current best and candidate.", he: "שורות 10–12: maxOf משתמשת ב-reduce: מתחילה מהאיבר הראשון ושומרת את הגדול מבין הנוכחי והמועמד." },
        { en: "Line 13: maxOf on 3, 9, 4 returns 9.", he: "שורה 13: maxOf על 3, 9, 4 מחזירה 9." },
        { en: "Line 14: The same maxOf on strings returns noam, largest alphabetically.", he: "שורה 14: אותה maxOf על מחרוזות מחזירה noam, הגדולה לפי סדר אלפביתי." },
        { en: "Lines 16-17: A comment and makeBox begins, a factory function creating a box around a value.", he: "שורות 16–17: הערה ותחילת makeBox, פונקציית מפעל שיוצרת קופסה סביב ערך." },
        { en: "Lines 18-19: The box is an object with get returning the value captured in the closure.", he: "שורות 18–19: הקופסה היא אובייקט עם get שמחזירה את הערך שנלכד בסגירה (closure)." },
        { en: "Line 20: makeBox(42).get gives 42 and makeBox(Dana).get gives Dana, from the same code.", he: "שורה 20: makeBox(42).get נותן 42 ו-makeBox(Dana).get נותן Dana, מאותו קוד." },
        { en: "Lines 22-27: A JSDoc block: @template T declares a type variable so the editor can check first returns the element type.", he: "שורות 22–27: בלוק JSDoc: @template T מצהיר משתנה טיפוס, והעורך יכול לבדוק ש-first מחזירה את טיפוס האיברים." },
      ],
    },
    java: {
      id: "generics-templates",
      category: "Advanced",
      name: "Generics, Bounds and Type Erasure",
      description: { en: "Generics move type errors from runtime ClassCastException to compile time: List<String> cannot accept an Integer and needs no casts. Bounds like T extends Comparable<T> promise capabilities. Type erasure means at runtime both List<String> and List<Integer> are just List, primitives need wrappers, and new T() is impossible.", he: "מה זה? גנריות ב-Java היא פרמטר טיפוס כמו Box<T> או List<String>: קוד אחד לטיפוסים רבים, כשהמהדר בודק את הטיפוס בכל שימוש. למה זה קיים? כדי ששגיאת טיפוס תיתפס בקומפילציה ולא כ-ClassCastException באמצע ריצה, וכדי שלא צריך המרות (casts) ידניות. איזו בעיה זה פותר, ומה קורה בלי זה? לפני גנריות רשימה החזיקה Object, וכל שליפה דרשה המרה שיכולה להיכשל בזמן ריצה. איך זה עובד? גבול כמו T extends Comparable<T> מבטיח של-T יש compareTo, אז הקוד יכול להשוות. יהלום <> מסיק את הטיפוס מההשמה. מה הייחוד והמגבלה? המימוש הוא מחיקת טיפוס (type erasure): בזמן ריצה List<String> ו-List<Integer> הן שתיהן List בלבד, אז אי אפשר new T או instanceof List<String>, ופרימיטיבים דורשים עטיפות כמו Integer. מתי כן ומתי לא? גנריות בכל מכל ו-API ציבורי; wildcards עם כלל PECS, יצרן extends וצרכן super, כשצריך גמישות בהעברת רשימות של תת-טיפוסים." },
      code: `import java.util.*;

class Box<T> {                       // T is a type parameter
    private final T value;
    Box(T value) { this.value = value; }
    T get() { return value; }
}

public class Main {
    // Bounded type parameter: T must be comparable to itself
    static <T extends Comparable<T>> T max(List<T> items) {
        T best = items.get(0);
        for (T item : items) if (item.compareTo(best) > 0) best = item;
        return best;
    }

    public static void main(String[] args) {
        Box<Integer> numberBox = new Box<>(42);   // diamond infers the type
        Box<String> nameBox = new Box<>("Dana");
        System.out.println(numberBox.get() + " " + nameBox.get());

        System.out.println(max(List.of(3, 9, 4)));
        System.out.println(max(List.of("dana", "noam", "maya")));

        List<String> names = new ArrayList<>();
        names.add("Dana");
        // names.add(42);            // compile error, caught before runtime
        System.out.println(names.get(0).length()); // no cast needed

        // Type erasure: both are just List at runtime
        System.out.println(names.getClass() == new ArrayList<Integer>().getClass());
    }
}`,
      output: `42 Dana
9
noam
4
true`,
      steps: [
        { en: "Line 1: Importing java.util.* for List and ArrayList.", he: "שורה 1: ייבוא java.util.* ל-List ו-ArrayList." },
        { en: "Line 3: Box<T> begins: T is the type parameter chosen at each use.", he: "שורה 3: תחילת Box<T>: T הוא פרמטר הטיפוס שייקבע בכל שימוש." },
        { en: "Lines 4-6: A final field value of type T, a constructor storing it, and get returning T with no cast.", he: "שורות 4–6: שדה קבוע value מטיפוס T, בנאי ששומר אותו, ו-get שמחזיר T בלי המרה." },
        { en: "Line 7: Box closes.", he: "שורה 7: סגירת Box." },
        { en: "Line 9: Main begins.", he: "שורה 9: תחילת Main." },
        { en: "Lines 10-11: A comment, then generic max with a bound: T must be Comparable to itself, having compareTo.", he: "שורות 10–11: הערה, ואז max גנרית עם גבול: T חייב להיות Comparable לעצמו, כלומר בעל compareTo." },
        { en: "Lines 12-14: best starts as the first element, a loop replaces it with any larger element by compareTo, and the largest is returned.", he: "שורות 12–14: best מתחיל באיבר הראשון, ולולאה מחליפה אותו בכל איבר גדול יותר לפי compareTo, ומחזירה את הגדול." },
        { en: "Line 15: max closes.", he: "שורה 15: סגירת max." },
        { en: "Line 17: main begins.", he: "שורה 17: תחילת main." },
        { en: "Lines 18-19: Creating Box<Integer> with 42 and Box<String> with Dana; the diamond <> infers the type from the left side.", he: "שורות 18–19: יצירת Box<Integer> עם 42 ו-Box<String> עם Dana. היהלום <> מסיק את הטיפוס מהצד השמאלי." },
        { en: "Line 20: Printing both values: 42 Dana, with no casts.", he: "שורה 20: הדפסת שני הערכים: 42 Dana, בלי שום המרה." },
        { en: "Line 22: max on numbers returns 9; here T is Integer.", he: "שורה 22: max על מספרים מחזירה 9. כאן T הוא Integer." },
        { en: "Line 23: The same max on strings returns noam; here T is String.", he: "שורה 23: אותה max על מחרוזות מחזירה noam. כאן T הוא String." },
        { en: "Lines 25-26: A string list names and adding Dana.", he: "שורות 25–26: רשימת מחרוזות names והוספת Dana." },
        { en: "Line 27: A comment: adding 42 to a string list would be a compile error, caught before runtime.", he: "שורה 27: הערה: הוספת 42 לרשימת מחרוזות הייתה שגיאת קומפילציה, נתפסת לפני ריצה." },
        { en: "Line 28: get(0) returns a known String, so length works without a cast, printing 4.", he: "שורה 28: get(0) מחזיר String ידוע, אז length עובד בלי המרה ומדפיס 4." },
        { en: "Lines 30-31: A comment on erasure, and comparing the runtime classes of two lists returns true: both are just List.", he: "שורות 30–31: הערה על מחיקת טיפוס, והשוואת מחלקות זמן-הריצה של שתי רשימות מחזירה true: שתיהן List בלבד." },
        { en: "Lines 32-33: main and Main close.", he: "שורות 32–33: סגירת main ו-Main." },
      ],
    },
    cpp: {
      id: "generics-templates",
      category: "Advanced",
      name: "Templates: Code Generated per Type",
      description: { en: "Templates are compile-time code generation: the compiler stamps out a separate fully typed version for each type used, with no runtime cost and no boxing. C++20 concepts constrain parameters so misuse fails readably. Trade-offs are longer compile times, code bloat, and definitions usually living in headers.", he: "מה זה? תבניות (templates) ב-C++ הן יצירת קוד בזמן קומפילציה: המהדר מייצר גרסה נפרדת ומטויפסת במלואה של פונקציה או מחלקה לכל טיפוס שבשימוש. למה זה קיים? כדי לכתוב מכל או אלגוריתם אחד לכל טיפוס בלי לשלם מחיר זמן ריצה ובלי עטיפת ערכים באובייקטים. איזו בעיה זה פותר, ומה קורה בלי זה? הייתם כותבים גרסה לכל טיפוס או משתמשים במצביעי void בלי בדיקת טיפוסים. איך זה עובד? Box<int> ו-Box<string> הן שתי מחלקות שונות שהמהדר ייצר. concepts של C++20 מגבילים את פרמטר התבנית, למשל totally_ordered מבטיח שאפשר להשוות, ושימוש שגוי נכשל בהודעה קריאה. מה הייחוד? אפס עלות זמן ריצה, וזו הבסיס לכל ה-STL, הספרייה הסטנדרטית. המחיר הוא זמן קומפילציה ארוך, נפח קוד, והגדרות שחיות בדרך כלל בקבצי כותרת כדי שהמהדר יראה אותן בכל שימוש. מתי כן ומתי לא? תבניות למכלים ואלגוריתמים גנריים; לפולימורפיזם בזמן ריצה, כשהטיפוס לא ידוע בקומפילציה, צריך פונקציות וירטואליות." },
      code: `#include <concepts>
#include <iostream>
#include <string>
#include <vector>
using namespace std;

template <typename T>
class Box {
    T value_;
public:
    explicit Box(T value) : value_(move(value)) {}
    const T& get() const { return value_; }
};

// Constrained template: T must support ordering
template <typename T>
    requires totally_ordered<T>
T max_of(const vector<T>& items) {
    T best = items[0];
    for (const T& item : items) if (item > best) best = item;
    return best;
}

int main() {
    Box<int> number_box(42);          // compiler generates Box<int>
    Box<string> name_box("Dana");     // and a separate Box<string>
    cout << number_box.get() << " " << name_box.get() << "\\n";

    cout << max_of(vector<int>{3, 9, 4}) << "\\n";
    cout << max_of(vector<string>{"dana", "noam", "maya"}) << "\\n";

    // Class template argument deduction: types inferred from arguments
    vector scores = {70, 95, 80};     // vector<int>
    cout << scores.size() << "\\n";
}`,
      output: `42 Dana
9
noam
3`,
      steps: [
        { en: "Lines 1-4: Including concepts, iostream, string and vector.", he: "שורות 1–4: ייבוא concepts, iostream, string ו-vector." },
        { en: "Line 5: using namespace std avoids writing std::.", he: "שורה 5: using namespace std חוסך כתיבת std::." },
        { en: "Lines 7-8: The Box template begins with type parameter T.", he: "שורות 7–8: תחילת תבנית Box עם פרמטר טיפוס T." },
        { en: "Lines 9-12: A field value_ of type T, a constructor moving the value in, and get returning a const reference to T.", he: "שורות 9–12: שדה value_ מטיפוס T, בנאי שמעביר את הערך פנימה, ו-get שמחזיר הפניה קבועה ל-T." },
        { en: "Line 13: Box closes.", he: "שורה 13: סגירת Box." },
        { en: "Lines 15-17: A comment, then the max_of template with a concept requirement: T must be totally_ordered, fully comparable.", he: "שורות 15–17: הערה, ואז תבנית max_of עם דרישת concept: T חייב להיות totally_ordered, כלומר בר השוואה מלאה." },
        { en: "Lines 18-21: best starts as the first element, a loop replaces it with any larger element, and the largest is returned.", he: "שורות 18–21: best מתחיל באיבר הראשון, לולאה מחליפה אותו בכל איבר גדול יותר, והגדול מוחזר." },
        { en: "Line 22: max_of closes.", he: "שורה 22: סגירת max_of." },
        { en: "Line 24: main begins.", he: "שורה 24: תחילת main." },
        { en: "Lines 25-26: Creating Box<int> with 42 and Box<string> with Dana: the compiler generates two separate classes.", he: "שורות 25–26: יצירת Box<int> עם 42 ו-Box<string> עם Dana: המהדר מייצר שתי מחלקות נפרדות." },
        { en: "Line 27: Printing both values: 42 Dana.", he: "שורה 27: הדפסת שני הערכים: 42 Dana." },
        { en: "Line 29: max_of on a vector of numbers returns 9.", he: "שורה 29: max_of על vector של מספרים מחזירה 9." },
        { en: "Line 30: The same max_of on strings returns noam.", he: "שורה 30: אותה max_of על מחרוזות מחזירה noam." },
        { en: "Lines 32-34: A comment, and vector scores with no explicit type: the compiler deduces vector<int> from the values, printing size 3.", he: "שורות 32–34: הערה, ו-vector scores בלי טיפוס מפורש: המהדר מסיק vector<int> מהערכים, וגודלו 3 מודפס." },
        { en: "Line 35: main ends.", he: "שורה 35: סוף main." },
      ],
    },
    c: {
      id: "generics-templates",
      category: "Advanced",
      name: "Generic Code with void* and Macros",
      description: { en: "C has no generics, so generic code uses void* plus element size and callbacks, exactly how qsort moves bytes without knowing the type, and macros for textual genericity. Macros evaluate arguments multiple times and ignore scope and types; _Generic adds type-based selection. The cost is total loss of compile-time type checking.", he: "מה זה? ב-C אין גנריות, אז קוד גנרי נבנה משני כלים: מצביע void* עם גודל איבר ופונקציות callback, ומקרו (macro) שהוא החלפת טקסט לפני קומפילציה. למה זה קיים? כי לפעמים צריך פעולה אחת לכל טיפוס, כמו החלפת שני ערכים או מיון, ו-C לא נותנת פרמטר טיפוס. איזו בעיה זה פותר, ומה קורה בלי זה? הייתם כותבים גרסה לכל טיפוס. איך זה עובד? swap_any מעתיקה בתים גולמיים דרך מאגר זמני בלי לדעת את הטיפוס, בדיוק כמו qsort שמזיזה בתים ומשאירה את ההשוואה ל-callback שלכם. _Generic של C11 בוחר ביטוי לפי טיפוס הארגומנט. מה הייחוד והסיכון? אין בדיקת טיפוסים בכלל: מצביע וגודל שלא מתאימים משחיתים זיכרון. מקרו מחשב ארגומנטים כמה פעמים, אז MAX(i++, 3) מגדיל את i פעמיים, ומקרו מתעלם מתחום ומטיפוסים. מתי כן ומתי לא? void* ו-callback כשחייבים גנריות ב-C, עם תיעוד ברור של בעלות וגודל. מקרו רק כשאין חלופה, ותמיד עם סוגריים סביב כל ארגומנט." },
      code: `#include <stdio.h>
#include <string.h>

// Generic swap: works on any type, moves raw bytes
void swap_any(void *a, void *b, size_t size) {
    unsigned char buffer[64];
    memcpy(buffer, a, size);
    memcpy(a, b, size);
    memcpy(b, buffer, size);
}

// Macro "generic": textual substitution, arguments evaluated twice
#define MAX(a, b) ((a) > (b) ? (a) : (b))

// _Generic: pick an expression by the argument's type (C11)
#define TYPE_NAME(x) _Generic((x), int: "int", double: "double", \
                              default: "other")

int main(void) {
    int x = 10, y = 20;
    swap_any(&x, &y, sizeof(int));
    printf("%d %d\\n", x, y);

    double p = 1.5, q = 2.5;
    swap_any(&p, &q, sizeof(double));
    printf("%.1f %.1f\\n", p, q);

    printf("max: %d\\n", MAX(3, 9));
    int i = 5;
    int biggest = MAX(i++, 3);   // i++ is evaluated twice inside the macro
    printf("MAX(i++, 3) = %d, i = %d\\n", biggest, i);

    printf("%s %s\\n", TYPE_NAME(42), TYPE_NAME(3.14));
    return 0;
}`,
      output: `20 10
2.5 1.5
max: 9
MAX(i++, 3) = 6, i = 7
int double`,
      steps: [
        { en: "Lines 1-2: Including stdio and string for printf and memcpy.", he: "שורות 1–2: ייבוא stdio ו-string ל-printf ו-memcpy." },
        { en: "Lines 4-5: A comment and swap_any begins: taking two void pointers and a size in bytes.", he: "שורות 4–5: הערה ותחילת swap_any: מקבלת שני מצביעי void וגודל בבתים." },
        { en: "Line 6: A temporary 64-byte buffer on the stack; this limits the element size that can be swapped.", he: "שורה 6: מאגר זמני של 64 בתים על המחסנית. זה מגביל את גודל האיבר שאפשר להחליף." },
        { en: "Lines 7-9: Three memcpy calls: a to buffer, b to a, buffer to b; values are swapped as raw bytes with no type knowledge.", he: "שורות 7–9: שלוש העתקות memcpy: a למאגר, b ל-a, המאגר ל-b. הערכים הוחלפו כבתים גולמיים בלי ידיעת טיפוס." },
        { en: "Line 10: swap_any closes.", he: "שורה 10: סגירת swap_any." },
        { en: "Lines 12-13: A comment and the MAX macro definition: textual substitution where each argument appears twice.", he: "שורות 12–13: הערה והגדרת מקרו MAX: החלפת טקסט שבה כל ארגומנט מופיע פעמיים." },
        { en: "Lines 15-17: A comment and TYPE_NAME defined with _Generic: choosing a string by the argument type at compile time.", he: "שורות 15–17: הערה והגדרת TYPE_NAME עם _Generic: בחירת מחרוזת לפי טיפוס הארגומנט בזמן קומפילציה." },
        { en: "Line 19: main begins.", he: "שורה 19: תחילת main." },
        { en: "Lines 20-22: x is 10 and y is 20; swap_any with sizeof(int) swaps them, printing 20 10.", he: "שורות 20–22: x הוא 10 ו-y הוא 20, swap_any עם sizeof(int) מחליפה אותם, ומודפס 20 10." },
        { en: "Lines 24-26: The same swap_any on doubles with sizeof(double) swaps 1.5 and 2.5, printing 2.5 1.5.", he: "שורות 24–26: אותה swap_any על double עם sizeof(double) מחליפה 1.5 ו-2.5, ומודפס 2.5 1.5." },
        { en: "Line 28: MAX(3, 9) expands to a conditional expression returning 9.", he: "שורה 28: MAX(3, 9) מתרחב לביטוי תנאי ומחזיר 9." },
        { en: "Lines 29-31: i is 5 and MAX(i++, 3) evaluates i++ twice: the result is 6 and i ends at 7; that is the macro trap.", he: "שורות 29–31: i הוא 5, ו-MAX(i++, 3) מחשב i++ פעמיים: התוצאה 6 ו-i מסיים כ-7. זו מלכודת המקרו." },
        { en: "Line 33: TYPE_NAME on 42 gives int and on 3.14 gives double; both are printed.", he: "שורה 33: TYPE_NAME על 42 נותן int ועל 3.14 נותן double, ומודפסים שניהם." },
        { en: "Lines 34-35: main returns 0 and closes.", he: "שורות 34–35: main מחזיר 0 ונסגר." },
      ],
    },
    csharp: {
      id: "generics-templates",
      category: "Advanced",
      name: "Generics with Constraints, Reified at Runtime",
      description: { en: "C# generics are reified: the runtime knows the actual type argument, so typeof(T), new T() with a new() constraint, and per-type static fields work, and value types are not boxed. Constraints promise capabilities to the compiler. This is the key difference from Java type erasure.", he: "מה זה? גנריות ב-C# היא פרמטר טיפוס כמו Box<T> או List<T>: קוד אחד לטיפוסים רבים עם בדיקת מהדר. למה זה קיים? כדי ששגיאת טיפוס תיתפס בקומפילציה, בלי המרות ובלי עטיפת ערכים באובייקטים. איזו בעיה זה פותר, ומה קורה בלי זה? ה-ArrayList הישן החזיק object, וכל שליפה דרשה המרה שיכולה להיכשל בזמן ריצה. איך זה עובד? אילוצים (constraints) כמו where T : IComparable<T> מבטיחים יכולות למהדר, ו-new() מבטיח בנאי בלי פרמטרים. מה הייחוד? הגנריות ממומשת בזמן ריצה (reified): זמן הריצה יודע את T האמיתי, אז typeof(T) עובד, new T אפשרי עם אילוץ, שדות סטטיים נפרדים לכל טיפוס, וטיפוסי ערך לא נעטפים. זה ההבדל המרכזי ממחיקת הטיפוס של Java. מתי כן ומתי לא? גנריות בכל מכל ו-API; שונות (variance) עם out ו-in בממשקים כשרוצים לאפשר העברת יצרן או צרכן של תת-טיפוס בבטחה." },
      code: `using System;
using System.Collections.Generic;

class Box<T>
{
    private readonly T _value;
    public Box(T value) => _value = value;
    public T Get() => _value;
    public string TypeName() => typeof(T).Name; // runtime knows T
}

class Program
{
    // Constraint: T must be comparable to itself
    static T Max<T>(List<T> items) where T : IComparable<T>
    {
        T best = items[0];
        foreach (T item in items)
            if (item.CompareTo(best) > 0) best = item;
        return best;
    }

    // new() constraint: T must have a parameterless constructor
    static T Create<T>() where T : new() => new T();

    static void Main()
    {
        var numberBox = new Box<int>(42);
        var nameBox = new Box<string>("Dana");
        Console.WriteLine(numberBox.Get() + " " + nameBox.Get());
        Console.WriteLine(numberBox.TypeName() + " " + nameBox.TypeName());

        Console.WriteLine(Max(new List<int> { 3, 9, 4 }));
        Console.WriteLine(Max(new List<string> { "dana", "noam", "maya" }));

        var list = Create<List<int>>();
        list.Add(7);
        Console.WriteLine(list[0]);
    }
}`,
      output: `42 Dana
Int32 String
9
noam
7`,
      steps: [
        { en: "Lines 1-2: Importing System and System.Collections.Generic for List.", he: "שורות 1–2: ייבוא System ו-System.Collections.Generic ל-List." },
        { en: "Lines 4-5: Box<T> begins with a readonly field _value of type T.", he: "שורות 4–5: תחילת Box<T> ושדה קבוע _value מטיפוס T." },
        { en: "Line 7: The constructor stores the value in _value.", he: "שורה 7: הבנאי שומר את הערך ב-_value." },
        { en: "Line 8: Get returns T, the same type that went in.", he: "שורה 8: Get מחזיר T, אותו טיפוס שנכנס." },
        { en: "Line 9: TypeName returns the real name of T at runtime, because generics are reified, not erased.", he: "שורה 9: TypeName מחזיר את שם T האמיתי בזמן ריצה, כי הגנריות ממומשת ולא נמחקת." },
        { en: "Line 10: Box closes.", he: "שורה 10: סגירת Box." },
        { en: "Line 12: Program begins.", he: "שורה 12: תחילת Program." },
        { en: "Lines 14-15: A comment, then generic Max with a constraint: T must implement IComparable<T>, having CompareTo.", he: "שורות 14–15: הערה, ואז Max גנרית עם אילוץ: T חייב לממש IComparable<T>, כלומר בעל CompareTo." },
        { en: "Lines 17-20: best starts as the first element, a loop replaces it with any larger element by CompareTo, and the largest is returned.", he: "שורות 17–20: best מתחיל באיבר הראשון, לולאה מחליפה אותו בכל איבר גדול יותר לפי CompareTo, והגדול מוחזר." },
        { en: "Line 21: Max closes.", he: "שורה 21: סגירת Max." },
        { en: "Lines 23-24: A comment and Create with a new() constraint: T must have a parameterless constructor, so new T works.", he: "שורות 23–24: הערה ו-Create עם אילוץ new(): T חייב בנאי בלי פרמטרים, אז אפשר new T." },
        { en: "Line 26: Main begins.", he: "שורה 26: תחילת Main." },
        { en: "Lines 28-29: Creating Box<int> with 42 and Box<string> with Dana.", he: "שורות 28–29: יצירת Box<int> עם 42 ו-Box<string> עם Dana." },
        { en: "Line 30: Printing both values: 42 Dana.", he: "שורה 30: הדפסת שני הערכים: 42 Dana." },
        { en: "Line 31: Printing type names Int32 String, proof the runtime knows T.", he: "שורה 31: הדפסת שמות הטיפוסים: Int32 String, הוכחה שזמן הריצה יודע את T." },
        { en: "Line 33: Max on numbers returns 9.", he: "שורה 33: Max על מספרים מחזירה 9." },
        { en: "Line 34: The same Max on strings returns noam.", he: "שורה 34: אותה Max על מחרוזות מחזירה noam." },
        { en: "Lines 36-38: Create<List<int>> makes an empty list, 7 is added and printed.", he: "שורות 36–38: Create<List<int>> יוצר רשימה ריקה, מוסיפים 7 ומדפיסים אותו." },
        { en: "Lines 39-40: Main and Program close.", he: "שורות 39–40: סגירת Main ו-Program." },
      ],
    },
  },
  // ------------------------------------------------------------------
  // memory-management
  // ------------------------------------------------------------------
  {
    python: {
      id: "memory-management",
      category: "Advanced",
      name: "Reference Counting, Cycles and Weak References",
      description: { en: "CPython frees objects by reference counting the moment the last reference disappears, plus a cyclic garbage collector for reference loops counting alone cannot reclaim. Weak references observe without keeping alive, perfect for caches. Files and sockets are not memory: close them deterministically with context managers, never via __del__.", he: "מה זה? ניהול זיכרון הוא ההחלטה מתי אובייקט שאין בו צורך משוחרר. ב-CPython, המימוש הרגיל של פייתון, המנגנון הראשי הוא ספירת הפניות (reference counting): לכל אובייקט מונה של כמה הפניות מצביעות עליו, וכשהמונה מגיע לאפס האובייקט משוחרר מיד. למה זה קיים? כדי שלא תצטרכו לשחרר ידנית ולהסתכן בדליפות או שחרור כפול. איזו בעיה זה פותר, ומה קורה בלי זה? בלי ניהול אוטומטי כל הקצאה דורשת free תואם בכל נתיב, כמו ב-C. איך זה עובד? מחיקת שם או דריסתו מורידה את המונה. אבל מעגל הפניות, שני אובייקטים שמצביעים זה על זה, משאיר מונים מעל אפס גם כשאין גישה מבחוץ, ולכן יש גם אוסף זבל מחזורי (cyclic garbage collector) שמוצא ומשחרר מעגלים. הפניה חלשה (weak reference) צופה באובייקט בלי להחזיק אותו בחיים, מושלם למטמון. מה הייחוד והמגבלה? שחרור מידי וצפוי לרוב האובייקטים, אבל קבצים וחיבורים אינם זיכרון: סגרו אותם במפורש עם with, ואל תסמכו על __del__. מתי כן ומתי לא? תנו למנגנון לטפל בזיכרון; weakref למטמון שלא צריך להחזיק אובייקטים בחיים." },
      code: `import gc
import sys
import weakref


class Node:
    pass


node = Node()
print("refcount at least 2:", sys.getrefcount(node) >= 2)
weak = weakref.ref(node)       # observes without keeping alive
print("alive:", weak() is not None)

del node                       # count hits zero: freed immediately
print("after del:", weak())

# A cycle keeps counts above zero; the cyclic GC reclaims it
a, b = Node(), Node()
a.partner, b.partner = b, a
weak_a = weakref.ref(a)
del a, b
gc.collect()
print("cycle collected:", weak_a() is None)

# Non-memory resources: close deterministically with a context manager
with open(__file__) as f:
    first_line = f.readline().strip()
print("file closed automatically:", f.closed)`,
      output: `refcount at least 2: True
alive: True
after del: None
cycle collected: True
file closed automatically: True`,
      steps: [
        { en: "Lines 1-3: Importing gc for the cyclic collector, sys for reference counts and weakref for weak references.", he: "שורות 1–3: ייבוא gc לאוסף הזבל המחזורי, sys לספירת הפניות ו-weakref להפניות חלשות." },
        { en: "Lines 6-7: An empty Node class, just to create test objects.", he: "שורות 6–7: מחלקת Node ריקה, רק כדי ליצור אובייקטים לבדיקה." },
        { en: "Line 10: Creating a Node with node pointing at it: the reference count is at least 1.", he: "שורה 10: יצירת Node והשם node מצביע עליו: מונה ההפניות לפחות 1." },
        { en: "Line 11: getrefcount returns at least 2 because the temporary call argument is also a reference; the print confirms True.", he: "שורה 11: getrefcount מחזיר לפחות 2, כי גם הארגומנט הזמני של הקריאה הוא הפניה. ההדפסה מאשרת True." },
        { en: "Line 12: weakref.ref creates a weak reference: it observes node without raising its reference count.", he: "שורה 12: weakref.ref יוצר הפניה חלשה: היא צופה ב-node בלי להעלות את מונה ההפניות שלו." },
        { en: "Line 13: Calling weak returns the object because it is alive, printing True.", he: "שורה 13: קריאת weak מחזירה את האובייקט כי הוא חי, והבדיקה מדפיסה True." },
        { en: "Line 15: del node removes the name, the count hits zero, and the object is freed immediately.", he: "שורה 15: del node מוחק את השם, המונה מגיע לאפס, והאובייקט משוחרר מיד." },
        { en: "Line 16: Calling weak now returns None, proving the object was freed.", he: "שורה 16: קריאת weak כעת מחזירה None, ההוכחה שהאובייקט שוחרר." },
        { en: "Lines 18-19: A comment, and creating two Nodes named a and b.", he: "שורות 18–19: הערה, ויצירת שני Node בשמות a ו-b." },
        { en: "Line 20: Each points at the other as partner: a reference cycle is formed.", he: "שורה 20: כל אחד מצביע על השני כ-partner: נוצר מעגל הפניות." },
        { en: "Line 21: A weak reference to a to check when it is freed.", he: "שורה 21: הפניה חלשה ל-a כדי לבדוק מתי הוא משוחרר." },
        { en: "Line 22: Deleting names a and b; counts stay above zero due to the cycle, so counting alone does not free them.", he: "שורה 22: מחיקת השמות a ו-b. המונים עדיין מעל אפס בגלל המעגל, אז ספירה לבדה לא משחררת." },
        { en: "Line 23: gc.collect runs the cyclic collector, which finds the unreachable cycle and frees it.", he: "שורה 23: gc.collect מריץ את אוסף הזבל המחזורי שמוצא את המעגל הלא נגיש ומשחרר אותו." },
        { en: "Line 24: weak_a returns None, meaning the cycle was collected, printing True.", he: "שורה 24: weak_a מחזירה None, כלומר המעגל נאסף, ומודפס True." },
        { en: "Lines 26-27: A comment, and opening this file with with: the block guarantees closing on exit even on exception.", he: "שורות 26–27: הערה, ופתיחת הקובץ עצמו עם with: הבלוק מבטיח סגירה ביציאה גם אם תיזרק חריגה." },
        { en: "Line 28: Reading the file first line into first_line.", he: "שורה 28: קריאת השורה הראשונה של הקובץ לתוך first_line." },
        { en: "Line 29: After the block f.closed is True: the file closed automatically at a known time.", he: "שורה 29: אחרי הבלוק f.closed הוא True: הקובץ נסגר אוטומטית ובזמן ידוע." },
      ],
    },
    javascript: {
      id: "memory-management",
      category: "Advanced",
      name: "Garbage Collection, WeakMap and Leaks",
      description: { en: "Engines collect unreachable objects with tracing garbage collectors; there is no free and no deterministic destruction. Leaks are reachable-but-forgotten references: timers, listeners, closures capturing large data, growing caches. WeakMap and WeakRef do not keep objects alive, the standard fix for metadata and caches.", he: "מה זה? איסוף זבל (garbage collection) הוא שחרור אוטומטי של אובייקטים שאי אפשר להגיע אליהם יותר. ב-JavaScript המנוע עוקב אחרי נגישות משורשים (roots) כמו משתנים גלובליים ומחסנית הקריאות, וכל מה שלא נגיש משוחרר. למה זה קיים? כדי שלא תשחררו ידנית ותסתכנו בדליפות או שימוש בזיכרון משוחרר. איזו בעיה זה פותר, ומה קורה בלי זה? בלי אוסף, כל הקצאה דורשת שחרור ידני מדויק. איך זה עובד? אין free ואין הרס צפוי: העיתוי הוא החלטת המנוע. דליפה ב-JavaScript היא אובייקט שעדיין נגיש אבל נשכח: טיימר שלא נוקה, מאזין אירוע, סגירה (closure) שלוכדת נתון גדול, או מטמון שגדל בלי גבול. מה הייחוד? WeakMap ו-WeakRef מחזיקים הפניה שלא מחזיקה את האובייקט בחיים, וזה התיקון הסטנדרטי למטא-נתונים ולמטמון. מתי כן ומתי לא? WeakMap למידע צמוד-אובייקט, WeakRef למטמון שיכול לאבד ערכים. אל תבנו לוגיקה על עיתוי האיסוף, ונקו טיימרים ומאזינים במפורש." },
      code: `// WeakMap: metadata attached to an object, gone when the object is
const metadata = new WeakMap();
let user = { name: "Dana" };
metadata.set(user, { visits: 3 });
console.log("visits:", metadata.get(user).visits);

// WeakRef: observe without keeping alive
const cache = new Map();
function remember(key, value) {
  cache.set(key, new WeakRef(value)); // cache does not pin the value
}
let report = { rows: 1000 };
remember("report", report);
console.log("cached rows:", cache.get("report").deref().rows);

// A closure keeps everything it captures alive
function makeCounter() {
  let count = 0;               // retained as long as the function lives
  return () => ++count;
}
const counter = makeCounter();
console.log(counter(), counter());

// Dropping the last strong reference makes objects collectable.
// user = null; report = null;  // engine reclaims them on its schedule
console.log("no manual free exists in JavaScript");`,
      output: `visits: 3
cached rows: 1000
1 2
no manual free exists in JavaScript`,
      steps: [
        { en: "Line 1: A comment: metadata attached to an object disappears with it.", he: "שורה 1: הערה: מטא-נתונים צמודים לאובייקט נעלמים איתו." },
        { en: "Line 2: Creating an empty WeakMap named metadata.", he: "שורה 2: יצירת WeakMap ריקה בשם metadata." },
        { en: "Line 3: Creating a user object named Dana.", he: "שורה 3: יצירת אובייקט user עם שם Dana." },
        { en: "Line 4: Storing metadata visits 3 under the user key; the WeakMap does not keep user alive.", he: "שורה 4: שמירת מטא-נתונים visits 3 תחת המפתח user. ה-WeakMap לא מחזיק את user בחיים." },
        { en: "Line 5: Reading the metadata and printing visits: 3.", he: "שורה 5: קריאת המטא-נתונים והדפסת visits: 3." },
        { en: "Line 7: A comment on WeakRef: observing without keeping alive.", he: "שורה 7: הערה על WeakRef: צפייה בלי להחזיק בחיים." },
        { en: "Line 8: Creating a regular Map for the cache; keys are strings, values will be weak references.", he: "שורה 8: יצירת Map רגילה למטמון. המפתחות מחרוזות, הערכים יהיו הפניות חלשות." },
        { en: "Lines 9-11: remember stores a WeakRef to the value in the cache, so the cache does not pin the value in memory.", he: "שורות 9–11: remember שומרת במטמון WeakRef לערך, כך שהמטמון לא מצמיד את הערך לזיכרון." },
        { en: "Line 12: Creating a report object with 1000 rows.", he: "שורה 12: יצירת אובייקט report עם 1000 שורות." },
        { en: "Line 13: Storing report in the cache under the report key as a weak reference.", he: "שורה 13: שמירת report במטמון תחת המפתח report כהפניה חלשה." },
        { en: "Line 14: deref returns the object because it is still alive via the report variable, printing 1000; if collected, deref would return undefined.", he: "שורה 14: deref מחזיר את האובייקט כי הוא עדיין חי ונגיש מהמשתנה report, ומודפס 1000. אם היה נאסף, deref היה מחזיר undefined." },
        { en: "Line 16: A comment: a closure keeps alive everything it captures.", he: "שורה 16: הערה: סגירה מחזיקה בחיים כל מה שהיא לוכדת." },
        { en: "Lines 17-20: makeCounter creates a private count and returns a function incrementing it; count stays alive while the function is reachable.", he: "שורות 17–20: makeCounter יוצרת count פרטי ומחזירה פונקציה שמגדילה אותו. count נשאר חי כל עוד הפונקציה נגישה." },
        { en: "Lines 21-22: Creating counter and calling twice prints 1 then 2, because count persists between calls.", he: "שורות 21–22: יצירת counter ושתי קריאות מדפיסות 1 ואז 2, כי count נשמר בין קריאות." },
        { en: "Lines 24-25: Comments: dropping the last strong reference makes objects collectable, on the engine schedule.", he: "שורות 24–25: הערות: ניתוק ההפניה החזקה האחרונה הופך אובייקטים לברי-איסוף, בעיתוי המנוע." },
        { en: "Line 26: Printing the reminder that no manual free exists in JavaScript.", he: "שורה 26: הדפסת התזכורת שאין שחרור ידני ב-JavaScript." },
      ],
    },
    java: {
      id: "memory-management",
      category: "Advanced",
      name: "Heap, Garbage Collection and Weak References",
      description: { en: "Objects live on the heap and a generational garbage collector reclaims unreachable ones, optimized for most objects dying young. Leaks are reachable-but-forgotten objects in static collections or listeners. WeakReference and SoftReference let caches yield under pressure; System.gc is only a hint. Files and connections need try-with-resources.", he: "מה זה? ב-Java אובייקטים חיים בערימה (heap) ואוסף זבל (garbage collector) משחרר את מי שלא נגיש משורשים כמו מחסניות תהליכונים ומשתנים סטטיים. האוסף דורי (generational): הוא מניח שרוב האובייקטים מתים צעירים, אז הוא אוסף את האזור הצעיר לעיתים קרובות ובזול, ומקדם שורדים לאזור ותיק. למה זה קיים? כדי שלא תשחררו ידנית ותסתכנו בדליפות ובשימוש אחרי שחרור. איזו בעיה זה פותר, ומה קורה בלי זה? כל הקצאה הייתה דורשת שחרור ידני מדויק. איך זה עובד? אתם רק מפסיקים להחזיק הפניות. דליפה ב-Java היא אובייקט נגיש אבל נשכח, למשל באוסף סטטי שרק גדל או מאזין שלא הוסר. מה הייחוד? WeakReference ו-SoftReference מאפשרים למטמון לוותר תחת לחץ זיכרון, ו-System.gc הוא רמז בלבד. קבצים וחיבורים אינם זיכרון ודורשים try-with-resources לסגירה צפויה. מתי כן ומתי לא? תנו לאוסף לטפל בזיכרון, סגרו משאבים במפורש, והימנעו מאוספים סטטיים שגדלים בלי גבול." },
      code: `import java.lang.ref.WeakReference;
import java.util.*;

public class Main {
    static class Report {
        final int rows;
        Report(int rows) { this.rows = rows; }
    }

    public static void main(String[] args) {
        // Strong reference: keeps the object alive
        Report report = new Report(1000);
        WeakReference<Report> weak = new WeakReference<>(report);
        System.out.println("rows: " + weak.get().rows);

        // A static collection that only grows is the classic Java leak
        List<Report> leak = new ArrayList<>();
        leak.add(report);
        System.out.println("pinned by list: " + (weak.get() != null));
        leak.clear();                    // dropping references enables GC

        report = null;                   // now only the weak reference remains
        System.gc();                     // a hint, never a guarantee
        System.out.println("gc requested; weak may clear at any time");

        // Files/connections are not memory: close them deterministically
        try (var scanner = new Scanner("Dana 30")) {
            System.out.println(scanner.next() + " " + scanner.nextInt());
        } // close() runs here, guaranteed
    }
}`,
      output: `rows: 1000
pinned by list: true
gc requested; weak may clear at any time
Dana 30`,
      steps: [
        { en: "Lines 1-2: Importing WeakReference and java.util.* for List, ArrayList and Scanner.", he: "שורות 1–2: ייבוא WeakReference ו-java.util.* ל-List ו-ArrayList ו-Scanner." },
        { en: "Line 4: Main begins.", he: "שורה 4: תחילת Main." },
        { en: "Lines 5-8: An inner Report class with a final rows field and a constructor storing it.", he: "שורות 5–8: מחלקה פנימית Report עם שדה rows קבוע ובנאי ששומר אותו." },
        { en: "Line 10: main begins.", he: "שורה 10: תחילת main." },
        { en: "Lines 11-12: A comment, and creating a Report with 1000 rows; report is a strong reference keeping it alive.", he: "שורות 11–12: הערה, ויצירת Report עם 1000 שורות. report היא הפניה חזקה שמחזיקה אותו בחיים." },
        { en: "Line 13: Creating a WeakReference to the same object: observing without keeping it alive.", he: "שורה 13: יצירת WeakReference לאותו אובייקט: צופה בלי להחזיק בחיים." },
        { en: "Line 14: weak.get returns the object because it is alive, printing rows: 1000.", he: "שורה 14: weak.get מחזיר את האובייקט כי הוא חי, ומודפס rows: 1000." },
        { en: "Lines 16-17: A comment on the classic leak, and creating a leak list.", he: "שורות 16–17: הערה על דליפה קלאסית, ויצירת רשימה leak." },
        { en: "Line 18: Adding report to the list: now the list also keeps it alive.", he: "שורה 18: הוספת report לרשימה: כעת גם הרשימה מחזיקה אותו בחיים." },
        { en: "Line 19: Checking the object is still reachable through weak, printing true.", he: "שורה 19: בדיקה שהאובייקט עדיין נגיש דרך weak ומודפס true." },
        { en: "Line 20: clear empties the list, dropping its reference to the object.", he: "שורה 20: clear מרוקן את הרשימה ומנתק את ההפניה שלה לאובייקט." },
        { en: "Line 22: report is set to null: only the weak reference remains and the object is collectable.", he: "שורה 22: report מאופס ל-null: כעת רק ההפניה החלשה נשארה, והאובייקט בר-איסוף." },
        { en: "Line 23: System.gc requests collection, but it is only a hint, not a timing guarantee.", he: "שורה 23: System.gc מבקש איסוף, אבל זו בקשה בלבד ולא הבטחה לעיתוי." },
        { en: "Line 24: Printing that the weak reference may clear at any time, with no timing promise.", he: "שורה 24: הדפסת הסבר שההפניה החלשה עלולה להתנקות בכל רגע, בלי להבטיח מתי." },
        { en: "Lines 26-27: A comment, and opening a Scanner over a string in try-with-resources, which closes it automatically.", he: "שורות 26–27: הערה, ופתיחת Scanner על מחרוזת בתוך try-with-resources שיסגור אותו אוטומטית." },
        { en: "Line 28: Reading Dana and the number 30 and printing them.", he: "שורה 28: קריאת Dana והמספר 30 והדפסתם." },
        { en: "Line 29: The try closes: close runs here guaranteed, even on exception.", he: "שורה 29: סגירת ה-try: close רץ כאן בוודאות, גם אם הייתה חריגה." },
        { en: "Lines 30-31: main and Main close.", he: "שורות 30–31: סגירת main ו-Main." },
      ],
    },
    cpp: {
      id: "memory-management",
      category: "Advanced",
      name: "RAII and Smart Pointers",
      description: { en: "RAII ties resource lifetime to scope: destructors run deterministically at scope exit, even during exception unwinding. unique_ptr is sole ownership at zero cost, shared_ptr shares ownership by reference count, and weak_ptr observes without owning, breaking cycles. The rule of zero: compose self-managing members and write no destructor.", he: "מה זה? RAII הוא העיקרון המרכזי ב-C++: קשירת חיי משאב לתחום (scope). הבנאי רוכש, ההרסן (destructor) משחרר, וההרסן רץ בדיוק ביציאה מהתחום, גם כשחריגה מתגלגלת החוצה. למה זה קיים? כי שחרור ידני נשכח בנתיבי שגיאה, ו-RAII הופך ניקוי לאוטומטי וצפוי. איזו בעיה זה פותר, ומה קורה בלי זה? קובץ או זיכרון שהוקצה לפני חריגה היה דולף. איך זה עובד? unique_ptr הוא בעלות יחידה בעלות אפס: כשהוא יוצא מהתחום האובייקט נהרס. shared_ptr משתף בעלות עם מונה הפניות, ו-weak_ptr צופה בלי להיות בעלים ושובר מעגלי בעלות שהיו דולפים. מה הייחוד? ההרס צפוי בזמן, בניגוד לאוסף זבל. כלל האפס אומר: הרכיבו חברים שמנהלים את עצמם, ואז המחלקה שלכם לא צריכה הרסן בכלל. מתי כן ומתי לא? unique_ptr כברירת מחדל, shared_ptr רק כשבעלות באמת משותפת, weak_ptr לצפייה ולשבירת מעגלים. מצביע גולמי רק לצפייה בלי בעלות." },
      code: `#include <iostream>
#include <memory>
#include <string>
using namespace std;

struct File {
    string name;
    explicit File(string n) : name(move(n)) { cout << "open " << name << "\\n"; }
    ~File() { cout << "close " << name << "\\n"; }  // deterministic cleanup
};

struct Node {
    string name;
    shared_ptr<Node> next;   // owns
    weak_ptr<Node> prev;     // observes: breaks the ownership cycle
    explicit Node(string n) : name(move(n)) {}
    ~Node() { cout << "destroy " << name << "\\n"; }
};

int main() {
    {
        auto file = make_unique<File>("data.txt"); // sole owner
        cout << "using " << file->name << "\\n";
    } // destructor runs here, exactly at scope exit

    {
        auto a = make_shared<Node>("a");
        auto b = make_shared<Node>("b");
        a->next = b;
        b->prev = a;         // shared_ptr here would leak both nodes
        if (auto parent = b->prev.lock())
            cout << "b prev is " << parent->name << "\\n";
    }
    cout << "done\\n";
}`,
      output: `open data.txt
using data.txt
close data.txt
b prev is a
destroy a
destroy b
done`,
      steps: [
        { en: "Lines 1-3: Including iostream, memory for smart pointers and string.", he: "שורות 1–3: ייבוא iostream, memory למצביעים חכמים ו-string." },
        { en: "Line 4: using namespace std avoids writing std::.", he: "שורה 4: using namespace std חוסך כתיבת std::." },
        { en: "Lines 6-7: File begins with a name field; in a struct members are public by default.", he: "שורות 6–7: תחילת File עם שדה name. ב-struct החברים ציבוריים כברירת מחדל." },
        { en: "Line 8: The constructor stores the name and prints open with it: acquiring the resource.", he: "שורה 8: הבנאי שומר את השם ומדפיס open עם השם: רכישת המשאב." },
        { en: "Line 9: The destructor prints close with the name: deterministic release at scope exit.", he: "שורה 9: ההרסן מדפיס close עם השם: שחרור צפוי ביציאה מהתחום." },
        { en: "Line 10: File closes.", he: "שורה 10: סגירת File." },
        { en: "Lines 12-14: Node begins with name, next as an owning shared_ptr, and prev as an observing weak_ptr.", he: "שורות 12–14: תחילת Node עם name, next שהוא shared_ptr בעלים, ו-prev שהוא weak_ptr צופה." },
        { en: "Lines 15-16: Node constructor stores the name and the destructor prints destroy with it, showing when it runs.", he: "שורות 15–16: בנאי Node שומר שם, וההרסן מדפיס destroy עם השם כדי לראות מתי הוא רץ." },
        { en: "Line 17: Node closes.", he: "שורה 17: סגירת Node." },
        { en: "Line 19: main begins.", he: "שורה 19: תחילת main." },
        { en: "Lines 20-22: An inner block: make_unique creates a File named data.txt under sole ownership, printing open, then using data.txt.", he: "שורות 20–22: בלוק פנימי: make_unique יוצר File בשם data.txt בבעלות יחידה, מדפיס open, ואז using data.txt." },
        { en: "Line 23: The block closes: the destructor runs exactly here printing close data.txt.", he: "שורה 23: סגירת הבלוק: ההרסן רץ בדיוק כאן ומדפיס close data.txt." },
        { en: "Lines 25-27: A second block: creating two Nodes named a and b with shared ownership via make_shared.", he: "שורות 25–27: בלוק שני: יצירת שני Node בשמות a ו-b בבעלות משותפת עם make_shared." },
        { en: "Line 28: a->next owns b: b owner count rises.", he: "שורה 28: a->next מצביע ל-b כבעלים: מונה הבעלים של b עולה." },
        { en: "Line 29: b->prev points to a as weak_ptr only; a shared_ptr there would keep both alive forever and leak.", he: "שורה 29: b->prev מצביע ל-a כ-weak_ptr בלבד. אם היה shared_ptr, המעגל היה מחזיק את שניהם בחיים לנצח ודולף." },
        { en: "Lines 30-31: lock converts the weak_ptr to a temporary shared_ptr if alive, printing b prev is a.", he: "שורות 30–31: lock הופך את ה-weak_ptr ל-shared_ptr זמני אם האובייקט חי, ומודפס b prev is a." },
        { en: "Line 32: The block closes: a and b are destroyed printing destroy a then destroy b, since there is no ownership cycle.", he: "שורה 32: סגירת הבלוק: a ו-b נהרסים ומדפיסים destroy a ואז destroy b, כי אין מעגל בעלות." },
        { en: "Lines 33-34: Printing done and main ends.", he: "שורות 33–34: הדפסת done וסוף main." },
      ],
    },
    c: {
      id: "memory-management",
      category: "Advanced",
      name: "Manual Memory: Ownership Discipline",
      description: { en: "Every malloc needs exactly one free on every path, including error paths. The discipline is one clear owner per block, NULL checks after allocation, freeing in reverse order, and NULLing pointers after free. calloc zeroes memory and free(NULL) is safe. Run AddressSanitizer or valgrind in development and CI.", he: "מה זה? ב-C ניהול הזיכרון ידני: כל malloc דורש free אחד בדיוק, בכל נתיב כולל נתיבי שגיאה. בעלות (ownership) היא הכלל מי אחראי לשחרר בלוק. למה זה קיים כך? כי C נותנת שליטה מלאה בלי מנגנון אוטומטי, והמחיר הוא משמעת. איזו בעיה זה פותר, ומה קורה בלי זה? בלי משמעת בעלות הבאגים ידועים: דליפה (leak, בלוק שלא שוחרר), שחרור כפול (double-free), שימוש אחרי שחרור (use-after-free) וגלישת מאגר. איך עובדים נכון? בעלים אחד ברור לכל בלוק, בדיקת NULL אחרי הקצאה, שחרור בסדר הפוך להקצאה, ואיפוס מצביעים ל-NULL אחרי free כדי ששימוש בטעות יקרוס בקול ולא בשקט. זוג create ו-destroy עוטף את המשמעת. מה הייחוד? calloc מאפס זיכרון, realloc מגדיל, ו-free(NULL) בטוח ולא עושה כלום, מה שמקל על ניקוי חלקי. מתי כן ומתי לא? ב-C זו הדרך, אבל הריצו AddressSanitizer או valgrind בפיתוח וב-CI: הם תופסים מה שסקירת קוד מפספסת." },
      code: `#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    char *name;     // owned
    int *scores;    // owned
    size_t count;
} Student;

// Constructor: allocate everything, unwind cleanly on failure
Student *student_create(const char *name, size_t count) {
    Student *s = malloc(sizeof(Student));
    if (s == NULL) return NULL;
    s->name = malloc(strlen(name) + 1);
    s->scores = calloc(count, sizeof(int)); // zero-initialized
    if (s->name == NULL || s->scores == NULL) {
        free(s->name);      // free(NULL) is a safe no-op
        free(s->scores);
        free(s);
        return NULL;
    }
    strcpy(s->name, name);
    s->count = count;
    return s;
}

// Destructor: release in reverse order, exactly once
void student_destroy(Student *s) {
    if (s == NULL) return;
    free(s->scores);
    free(s->name);
    free(s);
}

int main(void) {
    Student *dana = student_create("Dana", 3);
    if (dana == NULL) return 1;
    dana->scores[0] = 90;
    dana->scores[1] = 85;
    printf("%s: %d %d %d\\n", dana->name,
           dana->scores[0], dana->scores[1], dana->scores[2]);
    student_destroy(dana);
    dana = NULL;            // use-after-free now crashes loudly, not silently
    printf("freed and nulled\\n");
    return 0;
}`,
      output: `Dana: 90 85 0
freed and nulled`,
      steps: [
        { en: "Lines 1-3: Including stdio, stdlib and string for printf, malloc/calloc/free and strlen/strcpy.", he: "שורות 1–3: ייבוא stdio, stdlib ו-string ל-printf, malloc/calloc/free ו-strlen/strcpy." },
        { en: "Lines 5-9: Student is defined: name and scores are blocks owned by the struct, count is the number of scores.", he: "שורות 5–9: הגדרת Student: name ו-scores הם בלוקים בבעלות המבנה, ו-count כמות הציונים." },
        { en: "Lines 11-12: A comment and student_create begins, the manual constructor allocating everything and unwinding on failure.", he: "שורות 11–12: הערה ותחילת student_create, הבנאי הידני שמקצה הכל ומנקה בכישלון." },
        { en: "Lines 13-14: Allocating the struct itself; on failure return NULL immediately.", he: "שורות 13–14: הקצאת המבנה עצמו, ואם נכשל מחזירים NULL מיד." },
        { en: "Line 15: Allocating name space: string length plus 1 for the terminator.", he: "שורה 15: הקצאת מקום לשם: אורך המחרוזת ועוד 1 לתו הסיום." },
        { en: "Line 16: calloc allocates a zeroed scores array, so unset scores are 0.", he: "שורה 16: calloc מקצה מערך ציונים מאופס, כך שציונים שלא נקבעו הם 0." },
        { en: "Line 17: Checking whether either allocation failed.", he: "שורה 17: בדיקה אם אחת ההקצאות נכשלה." },
        { en: "Lines 18-21: Partial cleanup: freeing what succeeded, including safe free(NULL), freeing the struct and returning NULL; without this it would leak.", he: "שורות 18–21: ניקוי חלקי: שחרור מה שהצליח, כולל free(NULL) הבטוח, שחרור המבנה והחזרת NULL. בלי זה הייתה דליפה." },
        { en: "Line 22: The failure block closes.", he: "שורה 22: סגירת בלוק הכישלון." },
        { en: "Line 23: Copying the name into the allocated block.", he: "שורה 23: העתקת השם לבלוק שהוקצה." },
        { en: "Lines 24-25: Storing count and returning the pointer to the caller, who becomes the owner.", he: "שורות 24–25: שמירת count והחזרת המצביע לקורא, שהופך לבעלים." },
        { en: "Line 26: student_create closes.", he: "שורה 26: סגירת student_create." },
        { en: "Lines 28-29: A comment and student_destroy begins, the manual destructor.", he: "שורות 28–29: הערה ותחילת student_destroy, ההרסן הידני." },
        { en: "Line 30: If the pointer is NULL do nothing, like free(NULL).", he: "שורה 30: אם המצביע NULL לא עושים כלום, כמו free(NULL)." },
        { en: "Lines 31-33: Freeing in reverse order: scores, name, then the struct itself; each block exactly once.", he: "שורות 31–33: שחרור בסדר הפוך: ציונים, שם, ואז המבנה עצמו. כל בלוק פעם אחת בדיוק." },
        { en: "Line 34: student_destroy closes.", he: "שורה 34: סגירת student_destroy." },
        { en: "Lines 36-37: main begins and a Student named Dana with 3 scores is created.", he: "שורות 36–37: תחילת main ויצירת Student בשם Dana עם 3 ציונים." },
        { en: "Line 38: If creation failed, exit with error code 1.", he: "שורה 38: אם היצירה נכשלה יוצאים עם קוד שגיאה 1." },
        { en: "Lines 39-40: Setting two scores, 90 and 85; the third stays 0 from calloc.", he: "שורות 39–40: קביעת שני ציונים: 90 ו-85. השלישי נשאר 0 מה-calloc." },
        { en: "Lines 41-42: Printing Dana: 90 85 0.", he: "שורות 41–42: הדפסת Dana: 90 85 0." },
        { en: "Line 43: student_destroy frees everything exactly once.", he: "שורה 43: student_destroy משחרר את הכל בדיוק פעם אחת." },
        { en: "Line 44: Setting dana to NULL: accidental later use crashes loudly instead of silently reading freed memory.", he: "שורה 44: איפוס dana ל-NULL: שימוש בטעות אחר כך יקרוס בקול במקום לקרוא זיכרון משוחרר בשקט." },
        { en: "Lines 45-47: Printing freed and nulled, returning 0 and closing main.", he: "שורות 45–47: הדפסת freed and nulled, החזרת 0 וסגירת main." },
      ],
    },
    csharp: {
      id: "memory-management",
      category: "Advanced",
      name: "Generational GC and IDisposable",
      description: { en: "The .NET collector is generational and compacting: short-lived objects are collected cheaply in generation 0, survivors are promoted, and large objects get their own heap. Memory needs no manual work, but unmanaged resources implement IDisposable and belong in using blocks. Dispose must be idempotent; finalizers are a last-resort safety net.", he: "מה זה? אוסף הזבל (garbage collector) של .NET הוא דורי (generational) ודוחס (compacting): אובייקטים קצרי חיים נאספים בזול בדור 0, שורדים מקודמים לדורות ותיקים, ואובייקטים גדולים מקבלים ערימה משלהם. דחיסה מזיזה שורדים יחד, אז הקצאה נשארת קפיצת מצביע מהירה. למה זה קיים? כדי שזיכרון לא ידרוש שחרור ידני, בהנחה שרוב האובייקטים מתים צעירים. איזו בעיה זה פותר, ומה קורה בלי זה? כל הקצאה הייתה דורשת שחרור ידני מדויק. איך זה עובד? אתם רק מפסיקים להחזיק הפניות. אבל משאבים לא מנוהלים כמו קבצים, חיבורים וידיות מערכת אינם זיכרון: הם מממשים IDisposable ושייכים לבלוק using לשחרור צפוי. מה הייחוד? Dispose חייב להיות אידמפוטנטי, כלומר קריאה שנייה לא עושה כלום, ו-SuppressFinalize מוותר על המפרק (finalizer) כרשת ביטחון אחרונה. WeakReference מאפשר למטמון לוותר תחת לחץ. מתי כן ומתי לא? using לכל IDisposable, בלי להסתמך על מפרקים, ובלי לקרוא GC.Collect בלי סיבה מדודה." },
      code: `using System;
using System.IO;

class Report : IDisposable
{
    private bool _disposed;
    public int Rows { get; } = 1000;

    public void Dispose()
    {
        if (_disposed) return;         // Dispose must be idempotent
        _disposed = true;
        Console.WriteLine("report resources released");
        GC.SuppressFinalize(this);     // no finalizer needed anymore
    }
}

class Program
{
    static void Main()
    {
        // using = deterministic Dispose at scope exit, even on exception
        using (var report = new Report())
        {
            Console.WriteLine("rows: " + report.Rows);
        }

        // WeakReference: cache entry that does not pin the object
        var weak = new WeakReference<Report>(new Report());
        Console.WriteLine("weak target alive now: " + weak.TryGetTarget(out _));

        // Generation of a fresh object is 0; survivors get promoted
        var fresh = new object();
        Console.WriteLine("generation: " + GC.GetGeneration(fresh));

        // Strings and arrays are GC memory; files are not, hence using
        using var reader = new StringReader("Dana");
        Console.WriteLine(reader.ReadLine());
    }
}`,
      output: `rows: 1000
report resources released
weak target alive now: True
generation: 0
Dana`,
      steps: [
        { en: "Lines 1-2: Importing System and System.IO for Console and StringReader.", he: "שורות 1–2: ייבוא System ו-System.IO ל-Console ו-StringReader." },
        { en: "Lines 4-5: Report begins implementing IDisposable, with a _disposed flag remembering whether it was released.", he: "שורות 4–5: תחילת Report שמממשת IDisposable, ושדה _disposed שזוכר אם כבר שוחרר." },
        { en: "Line 7: A read-only Rows property with value 1000.", he: "שורה 7: מאפיין Rows לקריאה בלבד עם הערך 1000." },
        { en: "Lines 9-11: Dispose begins with a check: if already disposed, return immediately; that is idempotence.", he: "שורות 9–11: תחילת Dispose ובדיקה: אם כבר שוחרר, חוזרים מיד. זו אידמפוטנטיות." },
        { en: "Line 12: Marking disposed so a second call does not repeat the work.", he: "שורה 12: סימון ששוחרר, כדי שקריאה שנייה לא תחזור על העבודה." },
        { en: "Line 13: Printing a release message to see when Dispose runs.", he: "שורה 13: הדפסת הודעת שחרור כדי לראות מתי Dispose רץ." },
        { en: "Line 14: SuppressFinalize tells the collector no finalizer is needed since cleanup is done.", he: "שורה 14: SuppressFinalize אומר לאוסף שאין צורך במפרק, כי הניקוי כבר נעשה." },
        { en: "Lines 15-16: Dispose and Report close.", he: "שורות 15–16: סגירת Dispose ו-Report." },
        { en: "Lines 18-21: The Program class and Main entry point.", he: "שורות 18–21: הגדרת Program ותחילת Main." },
        { en: "Lines 22-24: A comment, and a using with a new Report: Dispose runs on block exit guaranteed.", he: "שורות 22–24: הערה, ופתיחת using עם Report חדש: Dispose ירוץ ביציאה מהבלוק בוודאות." },
        { en: "Line 25: Printing rows: 1000 inside the block while the resource is valid.", he: "שורה 25: הדפסת rows: 1000 בתוך הבלוק, כשהמשאב עדיין תקף." },
        { en: "Line 26: The using closes: Dispose runs here printing the release message.", he: "שורה 26: סגירת ה-using: כאן רץ Dispose ומדפיס את הודעת השחרור." },
        { en: "Lines 28-29: A comment, and creating a WeakReference to a Report with no strong reference to it.", he: "שורות 28–29: הערה, ויצירת WeakReference ל-Report בלי הפניה חזקה אליו." },
        { en: "Line 30: TryGetTarget checks whether the target is still alive printing True, because collection has not run yet; this is not guaranteed to last.", he: "שורה 30: TryGetTarget בודק אם היעד עדיין חי ומדפיס True, כי האוסף עוד לא רץ. זה לא מובטח להמשך." },
        { en: "Lines 32-33: A comment, and creating a fresh object.", he: "שורות 32–33: הערה, ויצירת אובייקט חדש fresh." },
        { en: "Line 34: GC.GetGeneration returns 0: a new object starts in the youngest generation.", he: "שורה 34: GC.GetGeneration מחזיר 0: אובייקט חדש מתחיל בדור הצעיר ביותר." },
        { en: "Lines 36-37: A comment, and a short using over a StringReader closed at scope end.", he: "שורות 36–37: הערה, ו-using מקוצר על StringReader שייסגר בסוף התחום." },
        { en: "Line 38: Reading the line Dana and printing it.", he: "שורה 38: קריאת השורה Dana והדפסתה." },
        { en: "Lines 39-40: Main and Program close.", he: "שורות 39–40: סגירת Main ו-Program." },
      ],
    },
  },
  // ------------------------------------------------------------------
  // concurrency-threads
  // ------------------------------------------------------------------
  {
    python: {
      id: "concurrency-threads",
      category: "Advanced",
      name: "Threads, the GIL and Locks",
      description: { en: "Threads share memory, but the GIL lets only one thread execute Python bytecode at a time, so threads speed up I/O-bound work, not CPU-bound work. Increment is read-modify-write, several bytecodes, so shared counters still race and need a Lock. Use multiprocessing for CPU parallelism and asyncio for massive I/O concurrency.", he: "מה זה? תהליכון (thread) הוא מסלול ביצוע בתוך תהליך, שחולק זיכרון עם תהליכונים אחרים. מקביליות (concurrency) היא טיפול בכמה דברים באותו זמן, לא בהכרח ביצוע בו-זמני על כמה ליבות. ב-CPython יש GIL, מנעול גלובלי של המפרש, שמאפשר רק לתהליכון אחד להריץ קוד פייתון בכל רגע. למה זה קיים? ה-GIL מפשט את מימוש המפרש והופך פעולות רבות לבטוחות, במחיר מקביליות CPU. איזו בעיה תהליכונים פותרים, ומה קורה בלי זה? בלי תהליכונים, המתנה לרשת או לקובץ חוסמת את כל התוכנית. עם תהליכונים, בזמן שאחד מחכה לאחרים ממשיכים, כי ההמתנה משחררת את ה-GIL. איך זה עובד כאן? ארבעה תהליכונים מגדילים מונה משותף. הגדלה היא קריאה-שינוי-כתיבה, כמה פעולות, ולכן בלי הגנה עדכונים הולכים לאיבוד גם עם GIL. Lock מבטיח שרק תהליכון אחד בקטע הקריטי בכל רגע. מה הייחוד? תהליכונים עוזרים לעבודה קשורת-קלט/פלט, לא לחישוב. מתי כן ומתי לא? threads להמתנות, multiprocessing למקביליות CPU על ליבות, asyncio להרבה חיבורי קלט/פלט בתהליכון אחד. הימנעו ממצב משותף משתנה כשאפשר." },
      code: `import threading

counter = 0
lock = threading.Lock()


def increment(times: int) -> None:
    global counter
    for _ in range(times):
        with lock:              # counter += 1 is read-modify-write, not atomic
            counter += 1


threads = [threading.Thread(target=increment, args=(25_000,))
           for _ in range(4)]
for t in threads:
    t.start()
for t in threads:
    t.join()                    # wait for all workers to finish

print("counter:", counter)      # exactly 100000 thanks to the lock
print("threads help I/O waits; the GIL blocks CPU parallelism")`,
      output: `counter: 100000
threads help I/O waits; the GIL blocks CPU parallelism`,
      steps: [
        { en: "Line 1: Importing threading for threads and locks.", he: "שורה 1: ייבוא threading ליצירת תהליכונים ומנעולים." },
        { en: "Line 3: A global counter starts at 0 and will be shared between threads.", he: "שורה 3: מונה גלובלי counter מתחיל ב-0 ויוחלק בין התהליכונים." },
        { en: "Line 4: Creating a Lock: only one thread can hold it at a time.", he: "שורה 4: יצירת Lock: מנעול שרק תהליכון אחד יכול להחזיק בכל רגע." },
        { en: "Lines 7-8: increment begins: global declares the shared counter is modified, not a local created.", he: "שורות 7–8: תחילת increment: global מצהיר שמשנים את counter הגלובלי, לא יוצרים מקומי." },
        { en: "Line 9: A loop running times iterations, here 25000 per thread.", he: "שורה 9: לולאה שרצה times פעמים, כאן 25000 לכל תהליכון." },
        { en: "Lines 10-11: with lock enters the critical section: the increment happens uninterrupted and the lock releases on block exit.", he: "שורות 10–11: with lock נכנס לקטע קריטי: ההגדלה קורית בלי הפרעה מתהליכון אחר, והמנעול משתחרר ביציאה מהבלוק." },
        { en: "Lines 14-15: Creating a list of four threads, each to run increment with 25000; they have not started yet.", he: "שורות 14–15: יצירת רשימת ארבעה תהליכונים, כל אחד יריץ increment עם 25000. הם עוד לא התחילו." },
        { en: "Lines 16-17: start launches each thread; from here they run concurrently, switching on the GIL.", he: "שורות 16–17: start מפעיל כל תהליכון. מכאן הם רצים במקביל, מתחלפים על ה-GIL." },
        { en: "Lines 18-19: join waits for each thread to finish before continuing, so the counter is final.", he: "שורות 18–19: join מחכה שכל תהליכון יסיים לפני שממשיכים, כדי שהמונה יהיה סופי." },
        { en: "Line 21: Printing counter: exactly 100000, four times 25000, thanks to the lock; without it the result would be smaller and unpredictable.", he: "שורה 21: הדפסת counter: בדיוק 100000, ארבעה כפול 25000, בזכות המנעול. בלי מנעול התוצאה הייתה קטנה ולא צפויה." },
        { en: "Line 22: Printing the reminder: threads help I/O waits, the GIL blocks CPU parallelism.", he: "שורה 22: הדפסת התזכורת: תהליכונים עוזרים בהמתנות קלט/פלט, ה-GIL חוסם מקביליות חישוב." },
      ],
    },
    javascript: {
      id: "concurrency-threads",
      category: "Advanced",
      name: "Single Thread, Event Loop, Workers",
      description: { en: "JavaScript runs your code on one thread with an event loop: async waits happen elsewhere and callbacks queue, so there are no data races, but a long synchronous loop freezes everything. Promise.all runs independent work concurrently and preserves result order. CPU parallelism needs Web Workers or worker_threads via message passing.", he: "מה זה? ב-JavaScript הקוד שלכם רץ בתהליכון אחד עם לולאת אירועים (event loop): פעולות אסינכרוניות מחכות בחוץ, וכשהן מסתיימות הקריאות החוזרות שלהן נכנסות לתור ורצות אחת אחרי השנייה. Promise הוא אובייקט שמייצג תוצאה עתידית, ו-async/await הוא תחביר נוח לחכות לו. למה זה קיים? כדי שהמתנה לרשת לא תקפיא את הממשק, בלי מורכבות של תהליכונים ומנעולים. איזו בעיה זה פותר, ומה קורה בלי זה? בלי אסינכרוניות כל בקשת רשת הייתה חוסמת את הדף. איך זה עובד? אין מרוצי נתונים על משתנים משותפים כי רק תהליכון אחד מריץ את הקוד, אבל לולאה סינכרונית ארוכה מקפיאה הכל, כולל טיימרים וממשק. Promise.all מריץ עבודות עצמאיות במקביל ושומר על סדר התוצאות לפי סדר הקלט, לא סדר הסיום. מה הייחוד? מקביליות של המתנות, לא של חישוב. מתי כן ומתי לא? Promise.all לעבודות עצמאיות, await ברצף כשתוצאה אחת תלויה בקודמתה. לחישוב כבד באמת צריך Web Worker בדפדפן או worker_threads ב-Node, שמתקשרים בהודעות." },
      code: `// Simulated async work: each task waits, none blocks the thread
function fetchScore(name, delay) {
  return new Promise((resolve) =>
    setTimeout(() => resolve(name + "=" + delay), delay));
}

async function main() {
  console.log("start");

  // Concurrent: total wait is the slowest task, order is preserved
  const results = await Promise.all([
    fetchScore("Dana", 30),
    fetchScore("Noam", 10),
    fetchScore("Maya", 20),
  ]);
  console.log(results);

  // Sequential awaits would add the delays together instead
  const one = await fetchScore("Tom", 5);
  console.log(one);
  console.log("done: no locks needed, one thread runs this code");
}

main();`,
      output: `start
[ 'Dana=30', 'Noam=10', 'Maya=20' ]
Tom=5
done: no locks needed, one thread runs this code`,
      steps: [
        { en: "Line 1: A comment: each task waits without blocking the thread.", he: "שורה 1: הערה: כל משימה מחכה בלי לחסום את התהליכון." },
        { en: "Lines 2-3: fetchScore begins: returning a Promise that resolves after a simulated wait.", he: "שורות 2–3: תחילת fetchScore: מחזירה Promise שייפתר אחרי המתנה מדומה." },
        { en: "Lines 4-5: setTimeout sets a timer of delay milliseconds, then resolve supplies the name-equals-delay string.", he: "שורות 4–5: setTimeout קובע טיימר של delay מילישניות, ובסיומו resolve מספק את המחרוזת שם שווה השהיה." },
        { en: "Line 7: The async main begins; async allows using await inside it.", he: "שורה 7: תחילת main האסינכרונית. async מאפשר להשתמש ב-await בתוכה." },
        { en: "Line 8: Printing start before any waiting.", he: "שורה 8: הדפסת start לפני כל המתנה." },
        { en: "Lines 10-15: Promise.all starts three calls at once, waits for all, and keeps result order by input: Dana, Noam, Maya, though Noam finished first; total time is the slowest, 30.", he: "שורות 10–15: Promise.all מפעיל שלוש קריאות מיד, מחכה לכולן, ושומר סדר תוצאות לפי קלט: Dana, Noam, Maya, אף ש-Noam סיימה ראשונה. הזמן הכולל הוא האיטית ביותר, 30." },
        { en: "Line 16: Printing the results in input order.", he: "שורה 16: הדפסת התוצאות בסדר הקלט." },
        { en: "Lines 18-19: A comment, then a single await for Tom: waiting for one task sequentially.", he: "שורות 18–19: הערה, ואז await יחיד ל-Tom: כאן מחכים למשימה אחת בלבד, ברצף." },
        { en: "Line 20: Printing Tom=5.", he: "שורה 20: הדפסת Tom=5." },
        { en: "Line 21: Printing done: no locks needed because one thread runs this code.", he: "שורה 21: הדפסת סיום: אין צורך במנעולים כי תהליכון אחד מריץ את הקוד." },
        { en: "Line 22: main closes.", he: "שורה 22: סגירת main." },
        { en: "Line 24: Calling main starts everything; it returns a Promise immediately and waits continue on the event loop.", he: "שורה 24: קריאה ל-main שמתחילה את כל התהליך. היא מחזירה Promise מיד וההמתנות ממשיכות בלולאת האירועים." },
      ],
    },
    java: {
      id: "concurrency-threads",
      category: "Advanced",
      name: "Threads, synchronized and ExecutorService",
      description: { en: "Java threads run truly in parallel, so shared mutable state needs coordination: synchronized gives mutual exclusion and visibility, volatile gives visibility without atomicity, and AtomicInteger gives lock-free atomic operations. Prefer ExecutorService over raw threads, and virtual threads for blocking I/O. Unprotected counter++ loses updates.", he: "מה זה? תהליכון (thread) ב-Java הוא מסלול ביצוע שרץ באמת במקביל על ליבות שונות וחולק זיכרון. למה זה קיים? כדי לנצל כמה ליבות לחישוב ולהמשיך לעבוד בזמן המתנה לקלט/פלט. איזו בעיה זה פותר, ומה קורה בלי זה? בלי תהליכונים תוכנית משתמשת בליבה אחת ונתקעת בכל המתנה. איך זה עובד ומה הסיכון? מצב משותף משתנה דורש תיאום: counter++ הוא קריאה-שינוי-כתיבה, ובלי הגנה עדכונים הולכים לאיבוד. synchronized נותן הדדיות (mutual exclusion, רק אחד בקטע בכל רגע) וגם נראות (visibility, כתיבות נראות לאחרים). volatile נותן נראות בלבד, לא אטומיות. AtomicInteger נותן פעולות אטומיות בלי מנעול. מה הייחוד? ExecutorService מנהל מאגר תהליכונים במקום יצירה ידנית, ו-Future מאפשר לחכות לתוצאה ולחשוף שגיאות. תהליכונים וירטואליים מתאימים למשימות שחוסמות על קלט/פלט. מתי כן ומתי לא? מאגר תהליכונים לעבודת CPU, וירטואליים להרבה המתנות, והימנעו ממצב משותף כשאפשר." },
      code: `import java.util.*;
import java.util.concurrent.*;
import java.util.concurrent.atomic.AtomicInteger;

public class Main {
    private static int plain = 0;
    private static final Object LOCK = new Object();

    public static void main(String[] args) throws Exception {
        AtomicInteger atomic = new AtomicInteger();

        // A pool of 4 platform threads; try-with-resources shuts it down
        try (ExecutorService pool = Executors.newFixedThreadPool(4)) {
            List<Future<?>> futures = new ArrayList<>();
            for (int t = 0; t < 4; t++) {
                futures.add(pool.submit(() -> {
                    for (int i = 0; i < 25_000; i++) {
                        synchronized (LOCK) { plain++; } // mutual exclusion
                        atomic.incrementAndGet();        // lock-free atomic
                    }
                }));
            }
            for (Future<?> f : futures) f.get(); // wait and surface errors
        }
        System.out.println("synchronized: " + plain);
        System.out.println("atomic: " + atomic.get());
    }
}`,
      output: `synchronized: 100000
atomic: 100000`,
      steps: [
        { en: "Lines 1-3: Importing java.util, java.util.concurrent for pools and Future, and AtomicInteger.", he: "שורות 1–3: ייבוא java.util, java.util.concurrent למאגרים ו-Future, ו-AtomicInteger." },
        { en: "Line 5: Main begins.", he: "שורה 5: תחילת Main." },
        { en: "Line 6: A plain shared static counter, to be protected by a lock.", he: "שורה 6: מונה plain רגיל, משותף וסטטי, שיוגן במנעול." },
        { en: "Line 7: A LOCK object used as the synchronized monitor.", he: "שורה 7: אובייקט LOCK שישמש כמנעול ל-synchronized." },
        { en: "Line 9: main begins declaring throws Exception because Future.get can throw.", he: "שורה 9: תחילת main שמצהירה throws Exception כי Future.get יכול לזרוק." },
        { en: "Line 10: Creating an AtomicInteger starting at 0 that increments atomically.", he: "שורה 10: יצירת AtomicInteger שמתחיל ב-0 ומגדיל את עצמו אטומית." },
        { en: "Lines 12-13: A comment, and opening an ExecutorService pool of 4 threads in a try that closes it at the end.", he: "שורות 12–13: הערה, ופתיחת ExecutorService עם מאגר של 4 תהליכונים בתוך try שיסגור אותו בסוף." },
        { en: "Line 14: A list of Future to collect submitted tasks.", he: "שורה 14: רשימת Future לאיסוף המשימות שהוגשו." },
        { en: "Line 15: A loop of four tasks.", he: "שורה 15: לולאה של ארבע משימות." },
        { en: "Line 16: submit sends a task to the pool returning a Future; the lambda is the task body.", he: "שורה 16: submit שולח משימה למאגר ומחזיר Future. הלמבדה היא גוף המשימה." },
        { en: "Line 17: Each task loops 25000 times.", he: "שורה 17: כל משימה רצה 25000 פעמים." },
        { en: "Line 18: synchronized on LOCK ensures only one thread increments plain at a time.", he: "שורה 18: synchronized על LOCK מבטיח שרק תהליכון אחד מגדיל את plain בכל רגע." },
        { en: "Line 19: incrementAndGet increments the atomic counter lock-free and safely.", he: "שורה 19: incrementAndGet מגדיל את המונה האטומי בלי מנעול ובבטחה." },
        { en: "Lines 20-22: Closing the loop, lambda and submit.", he: "שורות 20–22: סגירת הלולאה, הלמבדה וה-submit." },
        { en: "Line 22: The submission loop closes.", he: "שורה 22: סגירת לולאת ההגשה." },
        { en: "Line 23: get on each Future waits for completion and surfaces task errors.", he: "שורה 23: get על כל Future מחכה לסיום וחושף שגיאות מהמשימות." },
        { en: "Line 24: Closing the try shuts down the pool.", he: "שורה 24: סגירת ה-try סוגרת את המאגר." },
        { en: "Line 25: Printing plain: exactly 100000 thanks to synchronized.", he: "שורה 25: הדפסת plain: בדיוק 100000 בזכות synchronized." },
        { en: "Line 26: Printing the atomic counter: also 100000, without a lock.", he: "שורה 26: הדפסת המונה האטומי: גם 100000, בלי מנעול." },
        { en: "Lines 27-28: main and Main close.", he: "שורות 27–28: סגירת main ו-Main." },
      ],
    },
    cpp: {
      id: "concurrency-threads",
      category: "Advanced",
      name: "std::thread, mutex and lock_guard",
      description: { en: "std::thread runs functions in parallel with shared memory, and a data race is undefined behavior, not just a wrong answer. A mutex with lock_guard protects critical sections exception-safely, atomic gives lock-free counters, and every thread must be joined or detached before destruction, or the program terminates.", he: "מה זה? std::thread מריץ פונקציה בתהליכון נפרד שחולק זיכרון ורץ באמת במקביל על ליבות. למה זה קיים? כדי לנצל כמה ליבות ולהמשיך בזמן המתנות. איזו בעיה זה פותר, ומה קורה בלי זה? תוכנית בתהליכון אחד משתמשת בליבה אחת ונתקעת בהמתנות. איך זה עובד ומה הסיכון? מרוץ נתונים (data race, שני תהליכונים ניגשים לאותו נתון בלי תיאום כשאחד כותב) הוא התנהגות לא מוגדרת ב-C++, לא רק תשובה שגויה. mutex עם lock_guard מגן על קטע קריטי בסגנון RAII: הנעילה בבנאי והשחרור בהרסן, גם בחריגה. atomic נותן מונה בלי מנעול. מה הייחוד והחובה? כל תהליכון חייב join או detach לפני שהאובייקט שלו נהרס, אחרת התוכנית מסתיימת ב-terminate. jthread של C++20 מצטרף אוטומטית. מתי כן ומתי לא? שתפו פחות: נתונים לא משתנים והעברת הודעות מונעים רוב הנעילות. condition variable מתאם המתנה לאירוע." },
      code: `#include <atomic>
#include <iostream>
#include <mutex>
#include <thread>
#include <vector>
using namespace std;

int main() {
    int plain = 0;
    mutex m;
    atomic<int> atomic_counter{0};

    auto work = [&] {
        for (int i = 0; i < 25'000; i++) {
            {
                lock_guard<mutex> guard(m); // RAII: unlocks at scope exit
                plain++;
            }
            atomic_counter.fetch_add(1);    // lock-free, race-free
        }
    };

    vector<thread> threads;
    for (int t = 0; t < 4; t++) threads.emplace_back(work);
    for (thread& t : threads) t.join();     // must join before destruction

    cout << "mutex: " << plain << "\\n";
    cout << "atomic: " << atomic_counter.load() << "\\n";
    cout << "hardware threads: " << (thread::hardware_concurrency() > 0)
         << "\\n";
}`,
      output: `mutex: 100000
atomic: 100000
hardware threads: 1`,
      steps: [
        { en: "Lines 1-5: Including atomic, iostream, mutex, thread and vector.", he: "שורות 1–5: ייבוא atomic, iostream, mutex, thread ו-vector." },
        { en: "Line 6: using namespace std avoids writing std::.", he: "שורה 6: using namespace std חוסך כתיבת std::." },
        { en: "Line 8: main begins.", he: "שורה 8: תחילת main." },
        { en: "Line 9: A plain counter to be protected by a mutex.", he: "שורה 9: מונה plain רגיל שיוגן ב-mutex." },
        { en: "Line 10: Creating a mutex, a mutual-exclusion lock.", he: "שורה 10: יצירת mutex, מנעול הדדי." },
        { en: "Line 11: An atomic counter starting at 0 that increments safely without a lock.", he: "שורה 11: מונה atomic שמתחיל ב-0 ומגדיל את עצמו בבטחה בלי מנעול." },
        { en: "Line 13: Defining the work lambda capturing everything by reference with [&], to access the shared counters and mutex.", he: "שורה 13: הגדרת למבדת work שלוכדת הכל בהפניה עם [&], כדי לגשת למונים ולמנעול המשותפים." },
        { en: "Line 14: Each thread loops 25000 times.", he: "שורה 14: כל תהליכון רץ 25000 פעמים." },
        { en: "Lines 15-18: An inner block: lock_guard locks the mutex, plain increments, and at block close the destructor unlocks.", he: "שורות 15–18: בלוק פנימי: lock_guard נועל את ה-mutex, plain גדל ב-1, ובסגירת הבלוק ההרסן משחרר את המנעול." },
        { en: "Line 19: fetch_add increments the atomic counter by 1 lock-free and race-free.", he: "שורה 19: fetch_add מגדיל את המונה האטומי ב-1 בלי מנעול ובלי מרוץ." },
        { en: "Lines 20-21: Closing the loop and lambda.", he: "שורות 20–21: סגירת הלולאה והלמבדה." },
        { en: "Line 23: A vector of thread objects.", he: "שורה 23: vector של אובייקטי thread." },
        { en: "Line 24: Creating four threads running work; they start immediately.", he: "שורה 24: יצירת ארבעה תהליכונים שמריצים את work. הם מתחילים מיד." },
        { en: "Line 25: join waits for each thread; mandatory before the objects are destroyed, otherwise terminate.", he: "שורה 25: join מחכה לכל תהליכון. חובה לפני שהאובייקטים נהרסים, אחרת terminate." },
        { en: "Line 27: Printing plain: exactly 100000 thanks to the mutex.", he: "שורה 27: הדפסת plain: בדיוק 100000 בזכות ה-mutex." },
        { en: "Line 28: Printing the atomic counter with load: also 100000.", he: "שורה 28: הדפסת המונה האטומי עם load: גם 100000." },
        { en: "Lines 29-31: Printing that hardware concurrency exists, hardware_concurrency above 0, and main ends.", he: "שורות 29–31: הדפסה שיש חומרת מקביליות, hardware_concurrency גדול מ-0, וסוף main." },
      ],
    },
    c: {
      id: "concurrency-threads",
      category: "Advanced",
      name: "POSIX Threads and Mutexes",
      description: { en: "C concurrency usually means POSIX threads: pthread_create starts a thread, pthread_join waits, and a pthread_mutex protects shared data. There are no closures, so arguments travel as void* to a struct you own that must outlive the thread. Compile with -pthread; C11 stdatomic.h adds atomic types.", he: "מה זה? מקביליות ב-C היא בדרך כלל תהליכוני POSIX, הנקראים pthreads: pthread_create מתחיל תהליכון שמריץ פונקציה, pthread_join מחכה לו, ו-mutex מגן על נתונים משותפים. תהליכון הוא מסלול ביצוע שחולק זיכרון ורץ במקביל על ליבות. למה זה קיים? כדי לנצל כמה ליבות ולהמשיך בזמן המתנות, בלי מנגנון מובנה בשפה הקלאסית. איזו בעיה זה פותר, ומה קורה בלי זה? תוכנית בתהליכון אחד משתמשת בליבה אחת. איך זה עובד? אין סגירות (closures), אז ארגומנט עובר כ-void* למבנה שבבעלותכם וחייב לחיות יותר מהתהליכון. counter++ הוא קריאה-שינוי-כתיבה, ובלי mutex עדכונים הולכים לאיבוד. מה הייחוד והחובה? מקמפלים ומקשרים עם -pthread, בודקים ערכי החזרה של פונקציות pthread בקוד אמיתי, ו-C11 הוסיף stdatomic.h לטיפוסים אטומיים. מתי כן ומתי לא? pthreads כשבאמת צריך מקביליות ב-C; שתפו כמה שפחות מצב משתנה כדי להפחית נעילה ושגיאות." },
      code: `#include <pthread.h>
#include <stdio.h>

static int counter = 0;
static pthread_mutex_t lock = PTHREAD_MUTEX_INITIALIZER;

static void *increment(void *arg) {
    long times = *(long *)arg;      // argument arrives as void*
    for (long i = 0; i < times; i++) {
        pthread_mutex_lock(&lock);  // counter++ is read-modify-write
        counter++;
        pthread_mutex_unlock(&lock);
    }
    return NULL;
}

int main(void) {
    pthread_t threads[4];
    long times = 25000;
    for (int t = 0; t < 4; t++)
        pthread_create(&threads[t], NULL, increment, &times);
    for (int t = 0; t < 4; t++)
        pthread_join(threads[t], NULL); // wait for each worker

    printf("counter: %d\\n", counter);  // exactly 100000 with the mutex
    pthread_mutex_destroy(&lock);
    return 0;
}`,
      output: `counter: 100000`,
      steps: [
        { en: "Lines 1-2: Including pthread.h for threads and stdio for printing.", he: "שורות 1–2: ייבוא pthread.h לתהליכונים ו-stdio להדפסה." },
        { en: "Line 4: A shared static counter starting at 0.", he: "שורה 4: מונה סטטי משותף counter שמתחיל ב-0." },
        { en: "Line 5: A static mutex initialized with the constant initializer, ready without an init call.", he: "שורה 5: mutex סטטי מאותחל במאתחל קבוע, מוכן לשימוש בלי קריאת אתחול." },
        { en: "Line 7: increment begins: taking void* and returning void*, the signature pthreads require.", he: "שורה 7: תחילת increment: מקבלת void* ומחזירה void*, החתימה ש-pthread דורש." },
        { en: "Line 8: Casting the argument back to a long pointer and reading times, here 25000.", he: "שורה 8: המרת הארגומנט חזרה למצביע long וקריאת הערך times, כאן 25000." },
        { en: "Line 9: A loop of times increments.", he: "שורה 9: לולאה של times הגדלות." },
        { en: "Line 10: Locking the mutex before touching the shared counter.", he: "שורה 10: נעילת ה-mutex לפני נגיעה במונה המשותף." },
        { en: "Line 11: Incrementing counter by 1 safely, since only the lock holder is here.", he: "שורה 11: הגדלת counter ב-1 בבטחה, כי רק מחזיק המנעול כאן." },
        { en: "Line 12: Unlocking the mutex so another thread can enter.", he: "שורה 12: שחרור ה-mutex כדי שתהליכון אחר יוכל להיכנס." },
        { en: "Lines 13-14: Closing the loop and returning NULL as the thread exit value.", he: "שורות 13–14: סגירת הלולאה והחזרת NULL כערך סיום התהליכון." },
        { en: "Line 15: increment closes.", he: "שורה 15: סגירת increment." },
        { en: "Line 17: main begins.", he: "שורה 17: תחילת main." },
        { en: "Line 18: An array of four thread identifiers.", he: "שורה 18: מערך של ארבעה מזהי תהליכון." },
        { en: "Line 19: times is 25000 and its address is passed to all threads; it lives in main until they finish.", he: "שורה 19: times הוא 25000 ויועבר בכתובתו לכל התהליכונים. הוא חי ב-main עד שהם מסיימים." },
        { en: "Lines 20-21: Creating four threads running increment with the address of times.", he: "שורות 20–21: יצירת ארבעה תהליכונים שמריצים increment עם כתובת times." },
        { en: "Lines 22-23: join waits for each thread before continuing, so the counter is final and times does not vanish early.", he: "שורות 22–23: join מחכה לכל תהליכון לפני שממשיכים, כדי שהמונה יהיה סופי ו-times לא ייעלם מוקדם." },
        { en: "Line 25: Printing counter: exactly 100000 thanks to the mutex.", he: "שורה 25: הדפסת counter: בדיוק 100000 בזכות ה-mutex." },
        { en: "Line 26: Destroying the mutex after all threads finished.", he: "שורה 26: הריסת ה-mutex אחרי שכל התהליכונים סיימו." },
        { en: "Lines 27-28: Returning 0 and closing main.", he: "שורות 27–28: החזרת 0 וסגירת main." },
      ],
    },
    csharp: {
      id: "concurrency-threads",
      category: "Advanced",
      name: "Tasks, lock and Interlocked",
      description: { en: "Concurrency centers on Task and async/await for I/O, plus the thread pool via Task.Run for CPU work. Shared counters need lock for compound actions or Interlocked for single atomic operations; volatile alone does not make increment safe. ConcurrentDictionary provides thread-safe collections and CancellationToken propagates cancellation.", he: "מה זה? ב-C# מקביליות מתרכזת ב-Task: יחידת עבודה אסינכרונית. async/await מתאים להמתנות קלט/פלט בלי לחסום תהליכון, ו-Task.Run שולח עבודת CPU למאגר התהליכונים (thread pool). למה זה קיים? כדי שהמתנה לרשת לא תקפיא ממשק, ועבודת חישוב תנצל ליבות. איזו בעיה זה פותר, ומה קורה בלי זה? חסימת תהליכון בהמתנה מבזבזת משאב ומקפיאה ממשק. איך זה עובד ומה הסיכון? מונה משותף עדיין מתחרה: הגדלה היא קריאה-שינוי-כתיבה. lock נותן הדדיות ונראות לפעולות מורכבות, Interlocked נותן פעולה אטומית יחידה בלי מנעול, ו-volatile לבדו נותן נראות ולא הופך הגדלה לאטומית. מה הייחוד? Task.WhenAll מחכה לכולם וחושף שגיאות, ConcurrentDictionary נותן אוסף בטוח-תהליכונים, ו-CancellationToken מעביר ביטול שיתופי. מתי כן ומתי לא? async/await לקלט/פלט, Task.Run לחישוב, והימנעו ממצב משותף משתנה כשאפשר במקום לנעול בכל מקום." },
      code: `using System;
using System.Threading;
using System.Threading.Tasks;

class Program
{
    private static int _plain;
    private static int _atomic;
    private static readonly object Gate = new object();

    static async Task Main()
    {
        var tasks = new Task[4];
        for (int t = 0; t < 4; t++)
        {
            tasks[t] = Task.Run(() =>
            {
                for (int i = 0; i < 25_000; i++)
                {
                    lock (Gate) { _plain++; }          // mutual exclusion
                    Interlocked.Increment(ref _atomic); // lock-free atomic
                }
            });
        }
        await Task.WhenAll(tasks);   // wait for all workers, surface errors

        Console.WriteLine("lock: " + _plain);
        Console.WriteLine("interlocked: " + _atomic);
    }
}`,
      output: `lock: 100000
interlocked: 100000`,
      steps: [
        { en: "Lines 1-3: Importing System, System.Threading for Interlocked and System.Threading.Tasks for Task.", he: "שורות 1–3: ייבוא System, System.Threading ל-Interlocked ו-System.Threading.Tasks ל-Task." },
        { en: "Line 5: Program begins.", he: "שורה 5: תחילת Program." },
        { en: "Lines 7-8: Two shared static counters: _plain protected by a lock and _atomic by Interlocked.", he: "שורות 7–8: שני מונים סטטיים משותפים: _plain יוגן במנעול ו-_atomic ב-Interlocked." },
        { en: "Line 9: A Gate object used as the lock monitor.", he: "שורה 9: אובייקט Gate שישמש כמנעול ל-lock." },
        { en: "Line 11: An async Main returning Task, so await can be used inside.", he: "שורה 11: תחילת Main אסינכרונית שמחזירה Task, כדי שאפשר יהיה await בתוכה." },
        { en: "Line 13: An array of four tasks.", he: "שורה 13: מערך של ארבע משימות." },
        { en: "Lines 14-15: A loop of four tasks and its body opens.", he: "שורות 14–15: לולאה של ארבע משימות ופתיחת גוף הלולאה." },
        { en: "Lines 16-17: Task.Run sends the lambda to the thread pool and returns a Task stored in the array.", he: "שורות 16–17: Task.Run שולח את הלמבדה למאגר התהליכונים ומחזיר Task שנשמר במערך." },
        { en: "Lines 18-19: Each task loops 25000 times.", he: "שורות 18–19: כל משימה רצה 25000 פעמים." },
        { en: "Line 20: lock on Gate ensures only one thread increments _plain at a time.", he: "שורה 20: lock על Gate מבטיח שרק תהליכון אחד מגדיל את _plain בכל רגע." },
        { en: "Line 21: Interlocked.Increment increments _atomic atomically without a lock; ref passes the variable itself.", he: "שורה 21: Interlocked.Increment מגדיל את _atomic אטומית בלי מנעול. ref מעביר את המשתנה עצמו." },
        { en: "Lines 22-24: Closing the inner loop, lambda and Task.Run.", he: "שורות 22–24: סגירת הלולאה הפנימית, הלמבדה ו-Task.Run." },
        { en: "Line 24: The task-creation loop closes.", he: "שורה 24: סגירת לולאת יצירת המשימות." },
        { en: "Line 25: await Task.WhenAll waits for all four tasks and surfaces any errors.", he: "שורה 25: await Task.WhenAll מחכה לכל ארבע המשימות וחושף שגיאות אם היו." },
        { en: "Line 27: Printing _plain: exactly 100000 thanks to lock.", he: "שורה 27: הדפסת _plain: בדיוק 100000 בזכות lock." },
        { en: "Line 28: Printing _atomic: also 100000, without a lock.", he: "שורה 28: הדפסת _atomic: גם 100000, בלי מנעול." },
        { en: "Lines 29-30: Main and Program close.", he: "שורות 29–30: סגירת Main ו-Program." },
      ],
    },
  },
  // ------------------------------------------------------------------
  // lambdas
  // ------------------------------------------------------------------
  {
    python: {
      id: "lambdas",
      category: "Advanced",
      name: "Lambda: Anonymous Functions and Capture",
      description: { en: "A lambda is a small anonymous function defined in one expression, useful as a sorting key or short callback without a named def. It is a regular function object that captures surrounding variables by reference to the variable, so later changes affect it. The body is a single expression; bigger logic deserves a named def.", he: "מה זה? למבדה (lambda) היא פונקציה אנונימית קטנה בלי שם, שמוגדרת בביטוי אחד: lambda s: s[1] מקבלת s ומחזירה את האיבר השני. למה זה קיים? כי פעולות רבות צריכות פונקציה קטנה כפרמטר, למשל sorted צריך לדעת לפי מה למיין, והגדרת def מלאה לשורה אחת היא רעש. איזו בעיה זה פותר, ומה קורה בלי זה? הייתם מגדירים פונקציית עזר בשם לכל מפתח מיון קטן, רחוק ממקום השימוש. איך זה עובד? למבדה היא אובייקט פונקציה רגיל: אפשר לשמור אותה במשתנה, להעביר אותה ולהחזיר אותה. היא לוכדת (capture) משתנים מהסביבה בהפניה למשתנה עצמו, לא עותק של ערכו, ולכן שינוי threshold אחרי היצירה משנה את תוצאת הלמבדה. מה הייחוד והמגבלה? גוף הלמבדה הוא ביטוי אחד בלבד, בלי הצהרות. זה מכוון: לוגיקה גדולה שייכת ל-def עם שם. מתי כן ומתי לא? למבדה למפתח מיון, למסנן קטן או ל-callback קצר; def כשיש כמה שורות, תיעוד או שימוש חוזר." },
      code: `students = [("Dana", 90), ("Noam", 70), ("Maya", 95), ("Tom", 60)]

# Lambda as a sorting key: compare by score, descending
by_score = sorted(students, key=lambda s: s[1], reverse=True)
print([name for name, _ in by_score])

# A lambda stored in a variable, capturing threshold
threshold = 70
is_passing = lambda score: score >= threshold
print(is_passing(90), is_passing(60))

threshold = 95
print(is_passing(90))  # capture sees the new threshold`,
      output: `['Maya', 'Dana', 'Noam', 'Tom']
True False
False`,
      steps: [
        { en: "Line 1: A list of students as name and score pairs.", he: "שורה 1: רשימת תלמידים כזוגות שם וציון." },
        { en: "Lines 3-4: A comment, then sorted with key=lambda s: s[1] sorts by score, the second item of each pair, reversed descending; the lambda runs once per student to compute the comparison key.", he: "שורות 3–4: הערה, ואז sorted עם key=lambda s: s[1] ממיין לפי הציון, האיבר השני בכל זוג, ו-reverse הופך ליורד. הלמבדה נקראת פעם לכל תלמיד כדי לחשב מפתח השוואה." },
        { en: "Line 5: Printing only the names from the sorted list: Maya, Dana, Noam, Tom.", he: "שורה 5: הדפסת השמות בלבד מהרשימה הממוינת: Maya, Dana, Noam, Tom." },
        { en: "Lines 7-8: A comment and setting threshold to 70, the passing bar.", he: "שורות 7–8: הערה וקביעת threshold ל-70, סף המעבר." },
        { en: "Line 9: Creating the is_passing lambda taking a score and returning whether it reaches threshold; it captures the threshold variable itself.", he: "שורה 9: יצירת למבדה is_passing שמקבלת ציון ומחזירה אם הוא לפחות threshold. היא לוכדת את המשתנה threshold עצמו." },
        { en: "Line 10: Calls: 90 passes returning True, 60 fails returning False.", he: "שורה 10: קריאות: 90 עובר ומחזיר True, 60 נכשל ומחזיר False." },
        { en: "Line 12: Changing threshold to 95 after the lambda was created.", he: "שורה 12: שינוי threshold ל-95 אחרי יצירת הלמבדה." },
        { en: "Line 13: The same is_passing(90) call now returns False, because the capture sees the variable new value.", he: "שורה 13: אותה קריאה is_passing(90) מחזירה כעת False, כי הלכידה רואה את הערך החדש של המשתנה." },
      ],
    },
    javascript: {
      id: "lambdas",
      category: "Advanced",
      name: "Arrow Functions and Lexical this",
      description: { en: "An arrow function is a concise lambda for callbacks in sort, map and filter. It captures variables and this lexically from where it was defined, so inside a method it still sees the object this. It has no own this or arguments and cannot be used with new; use regular functions for dynamic-this methods and constructors.", he: "מה זה? פונקציית חץ (arrow function) היא למבדה, פונקציה אנונימית קצרה: (a, b) => b.score - a.score מקבלת שני תלמידים ומחזירה את הפרש הציונים. למה זה קיים? כי callbacks קטנים נפוצים מאוד, למשל ב-sort, map ו-filter, ותחביר function מלא הוא רעש. איזו בעיה זה פותר, ומה קורה בלי זה? בלי חצים כל callback ארוך יותר, ובנוסף this בתוך פונקציה רגילה תלוי באופן הקריאה ומפתיע. איך זה עובד? חץ לוכד משתנים מהסביבה, וגם את this מהסביבה שבה הוגדר, מה שנקרא lexical this. לכן בתוך מתודה, חץ ב-map עדיין רואה את this של האובייקט. מה הייחוד? לחץ אין this משלו, אין arguments ואי אפשר לקרוא לו עם new כבנאי. מתי כן ומתי לא? חץ ל-callbacks ולמתודות פנימיות שצריכות this חיצוני; פונקציה רגילה למתודת אובייקט שצריכה this דינמי לפי הקורא, ולבנאים." },
      code: `const students = [
  { name: "Dana", score: 90 },
  { name: "Noam", score: 70 },
  { name: "Maya", score: 95 },
  { name: "Tom", score: 60 },
];

// Arrow comparator: descending by score, on a copy
const byScore = [...students].sort((a, b) => b.score - a.score);
console.log(byScore.map((s) => s.name));

// Arrow stored in a variable, capturing threshold
const threshold = 70;
const isPassing = (score) => score >= threshold;
console.log(isPassing(90), isPassing(60));

// Arrow captures this from the surrounding method
const team = {
  label: "Winners",
  announce(names) {
    return names.map((n) => this.label + ": " + n);
  },
};
console.log(team.announce(byScore.slice(0, 2).map((s) => s.name)));`,
      output: `[ 'Maya', 'Dana', 'Noam', 'Tom' ]
true false
[ 'Winners: Maya', 'Winners: Dana' ]`,
      steps: [
        { en: "Lines 1-6: An array of students as objects with name and score.", he: "שורות 1–6: מערך תלמידים כאובייקטים עם name ו-score." },
        { en: "Lines 8-9: A comment, then copying the array with spread and sorting with the arrow comparator (a, b) => b.score - a.score: negative means a first, giving descending score order.", he: "שורות 8–9: הערה, ואז העתקת המערך עם spread ומיון עם חץ משווה (a, b) => b.score - a.score: תוצאה שלילית אומרת a קודם, כך שהסדר יורד לפי ציון." },
        { en: "Line 10: map with the arrow s => s.name extracts names, printing Maya, Dana, Noam, Tom.", he: "שורה 10: map עם חץ s => s.name מחלץ שמות ומדפיס Maya, Dana, Noam, Tom." },
        { en: "Lines 12-13: A comment and setting threshold to 70.", he: "שורות 12–13: הערה וקביעת threshold ל-70." },
        { en: "Line 14: The isPassing arrow captures threshold and returns whether the score reaches it.", he: "שורה 14: חץ isPassing לוכד את threshold ומחזיר אם הציון מגיע אליו." },
        { en: "Line 15: Calls: 90 returns true and 60 returns false.", he: "שורה 15: קריאות: 90 מחזיר true ו-60 מחזיר false." },
        { en: "Lines 17-18: A comment and the team object begins with label Winners.", he: "שורות 17–18: הערה ותחילת אובייקט team עם תווית Winners." },
        { en: "Lines 19-21: The announce method maps names with an arrow; the arrow captures announce this, namely team, so this.label works. A regular function here would get a different this.", he: "שורות 19–21: מתודת announce ממפה שמות עם חץ. החץ לוכד את this של announce, כלומר team, ולכן this.label עובד. פונקציה רגילה כאן הייתה מקבלת this אחר." },
        { en: "Line 22: team closes.", he: "שורה 22: סגירת team." },
        { en: "Line 23: Taking the first two sorted, extracting names, and announce prints Winners: Maya and Winners: Dana.", he: "שורה 23: לקיחת שני הראשונים מהממוין, חילוץ שמות, והכרזה מדפיסה Winners: Maya ו-Winners: Dana." },
      ],
    },
    java: {
      id: "lambdas",
      category: "Advanced",
      name: "Lambdas, Functional Interfaces, Method References",
      description: { en: "A lambda implements a functional interface, an interface with exactly one abstract method such as Predicate or Function, replacing verbose anonymous classes. Method references like Student::score shorthand lambdas that only call a method. Captured locals must be effectively final.", he: "מה זה? למבדה ב-Java היא מימוש קצר של ממשק פונקציונלי (functional interface), ממשק עם מתודה מופשטת אחת בדיוק, כמו Predicate לבדיקה או Function להמרה. למה זה קיים? כי לפני Java 8 כל callback דרש מחלקה אנונימית ארוכה, ופעולות כמו מיון וסינון נהיו מסורבלות. איזו בעיה זה פותר, ומה קורה בלי זה? קוד התנהגות קטן היה מתנפח לעשרות שורות. איך זה עובד? המהדר מסיק מההקשר איזה ממשק הלמבדה מממשת ומה טיפוסי הפרמטרים. הפניית מתודה (method reference) כמו Student::score היא קיצור ללמבדה שרק קוראת למתודה. Comparator.comparingInt בונה משווה ממפתח מספרי. מה הייחוד? למבדה לוכדת משתנים מקומיים רק אם הם effectively final, כלומר לא משתנים אחרי קביעה, כדי למנוע בלבול עם חיי תהליכונים. מתי כן ומתי לא? למבדה להתנהגות קטנה שמועברת כפרמטר; מחלקה עם שם כשיש מצב או כמה מתודות קשורות." },
      code: `import java.util.*;
import java.util.function.*;

public class Main {
    record Student(String name, int score) {}

    public static void main(String[] args) {
        List<Student> students = new ArrayList<>(List.of(
            new Student("Dana", 90), new Student("Noam", 70),
            new Student("Maya", 95), new Student("Tom", 60)));

        // Method reference as the sorting key, descending
        students.sort(Comparator.comparingInt(Student::score).reversed());
        System.out.println(students);

        // Lambda implementing Predicate: a yes/no test
        Predicate<Student> isPassing = s -> s.score() >= 70;
        System.out.println(isPassing.test(students.get(0)));
        System.out.println(isPassing.test(new Student("Tom", 60)));

        // Lambda implementing Function: input to output
        Function<Student, String> label = s -> s.name() + ":" + s.score();
        System.out.println(label.apply(students.get(0)));
    }
}`,
      output: `[Student[name=Maya, score=95], Student[name=Dana, score=90], Student[name=Noam, score=70], Student[name=Tom, score=60]]
true
false
Maya:95`,
      steps: [
        { en: "Lines 1-2: Importing java.util.* and java.util.function for Predicate and Function.", he: "שורות 1–2: ייבוא java.util.* ו-java.util.function ל-Predicate ו-Function." },
        { en: "Line 4: Main begins.", he: "שורה 4: תחילת Main." },
        { en: "Line 5: record Student with name and score and generated accessors.", he: "שורה 5: record Student עם name ו-score ומתודות קריאה אוטומטיות." },
        { en: "Line 7: main begins.", he: "שורה 7: תחילת main." },
        { en: "Lines 8-10: A mutable student list with the four students.", he: "שורות 8–10: רשימת תלמידים ניתנת לשינוי עם ארבעת התלמידים." },
        { en: "Lines 12-13: A comment, then sorting in place: comparingInt with the method reference Student::score builds a score comparator and reversed makes it descending.", he: "שורות 12–13: הערה, ואז מיון במקום: comparingInt עם הפניית המתודה Student::score בונה משווה לפי ציון, ו-reversed הופך ליורד." },
        { en: "Line 14: Printing the sorted list: Maya, Dana, Noam, Tom with scores.", he: "שורה 14: הדפסת הרשימה הממוינת: Maya, Dana, Noam, Tom עם ציוניהם." },
        { en: "Lines 16-17: A comment, then the isPassing lambda implements Predicate: taking a student and returning whether the score reaches 70.", he: "שורות 16–17: הערה, ואז למבדה isPassing מממשת Predicate: מקבלת תלמיד ומחזירה אם ציונו לפחות 70." },
        { en: "Line 18: test on the first, Maya with 95, returns true.", he: "שורה 18: test על הראשון, Maya עם 95, מחזיר true." },
        { en: "Line 19: test on Tom with 60 returns false.", he: "שורה 19: test על Tom עם 60 מחזיר false." },
        { en: "Lines 21-22: A comment, then the label lambda implements Function: turning a student into a name-colon-score string.", he: "שורות 21–22: הערה, ואז למבדה label מממשת Function: הופכת תלמיד למחרוזת שם נקודתיים ציון." },
        { en: "Line 23: apply on Maya prints Maya:95.", he: "שורה 23: apply על Maya מדפיס Maya:95." },
        { en: "Lines 24-25: main and Main close.", he: "שורות 24–25: סגירת main ו-Main." },
      ],
    },
    cpp: {
      id: "lambdas",
      category: "Advanced",
      name: "Lambdas and Captures",
      description: { en: "A lambda is an anonymous function object with captured variables as fields, used as policy for algorithms like sort. [&] captures by reference and sees later changes, [=] captures by value as a snapshot. Capturing by reference a variable that dies before the call is a dangling reference and undefined behavior.", he: "מה זה? למבדה ב-C++ היא אובייקט פונקציה אנונימי: המהדר מייצר מחלקה קטנה עם operator() והמשתנים שנלכדו כשדות. לכידה (capture) היא הדרך של הלמבדה לגשת למשתנים מהסביבה. למה זה קיים? כי אלגוריתמים כמו sort ו-accumulate צריכים מדיניות קטנה כפרמטר, והגדרת פונקציה נפרדת לכל השוואה היא רעש. איזו בעיה זה פותר, ומה קורה בלי זה? הייתם כותבים פונקציות עזר רבות או מחלקות functor ידניות. איך זה עובד? [&] לוכד בהפניה ורואה שינויים מאוחרים, [=] לוכד לפי ערך ומצלם את הערך ביצירה, ואפשר לדייק לכל משתנה כמו [&threshold]. מה הייחוד והסיכון? לכידה בהפניה למשתנה שמת לפני קריאת הלמבדה היא הפניה תלויה (dangling) והתנהגות לא מוגדרת. למבדה גנרית עם פרמטרי auto עובדת לכמה טיפוסים. מתי כן ומתי לא? למבדה למדיניות קטנה במקום; פונקציה עם שם ללוגיקה חוזרת או ארוכה, ולכידה מפורשת במקום [&] גורף כשחיי המשתנים לא ברורים." },
      code: `#include <algorithm>
#include <iostream>
#include <string>
#include <vector>
using namespace std;

struct Student { string name; int score; };

int main() {
    vector<Student> students = {{"Dana", 90}, {"Noam", 70},
                                {"Maya", 95}, {"Tom", 60}};

    // Lambda comparator: descending by score
    sort(students.begin(), students.end(),
         [](const Student& a, const Student& b) { return a.score > b.score; });
    for (const Student& s : students) cout << s.name << " ";
    cout << "\n";

    // Captures: by reference sees later changes, by value snapshots
    int threshold = 70;
    auto by_ref = [&threshold](int score) { return score >= threshold; };
    auto by_val = [threshold](int score) { return score >= threshold; };
    threshold = 95;
    cout << by_ref(90) << " " << by_val(90) << "\n";
}`,
      output: `Maya Dana Noam Tom 
0 1`,
      steps: [
        { en: "Lines 1-4: Including algorithm for sort, iostream, string and vector.", he: "שורות 1–4: ייבוא algorithm ל-sort, iostream, string ו-vector." },
        { en: "Line 5: using namespace std avoids writing std::.", he: "שורה 5: using namespace std חוסך כתיבת std::." },
        { en: "Line 7: Student is defined with name and score.", he: "שורה 7: הגדרת Student עם name ו-score." },
        { en: "Line 9: main begins.", he: "שורה 9: תחילת main." },
        { en: "Lines 10-11: A vector of the four students.", he: "שורות 10–11: vector של ארבעת התלמידים." },
        { en: "Lines 13-15: A comment, then sort with a comparator lambda: returning true when a score exceeds b score, giving descending order; empty brackets mean no capture.", he: "שורות 13–15: הערה, ואז sort עם למבדת השוואה: מחזירה true כשציון a גדול מציון b, אז הסדר יורד. הסוגריים המרובעים הריקים אומרים בלי לכידה." },
        { en: "Lines 16-17: A loop prints Maya Dana Noam Tom then a newline.", he: "שורות 16–17: לולאה מדפיסה Maya Dana Noam Tom ואז שורה חדשה." },
        { en: "Lines 19-20: A comment and setting threshold to 70.", he: "שורות 19–20: הערה וקביעת threshold ל-70." },
        { en: "Line 21: by_ref captures threshold by reference: it will see its future value.", he: "שורה 21: by_ref לוכד את threshold בהפניה: הוא יראה את ערכו העתידי." },
        { en: "Line 22: by_val captures threshold by value: a copy of 70 is stored inside the lambda.", he: "שורה 22: by_val לוכד את threshold לפי ערך: עותק של 70 נשמר בתוך הלמבדה." },
        { en: "Line 23: Changing threshold to 95 after both lambdas were created.", he: "שורה 23: שינוי threshold ל-95 אחרי יצירת שתי הלמבדות." },
        { en: "Line 24: by_ref(90) returns 0 because the bar is now 95, and by_val(90) returns 1 because its copy is still 70.", he: "שורה 24: by_ref(90) מחזיר 0 כי הסף כעת 95, ו-by_val(90) מחזיר 1 כי העותק שלו עדיין 70." },
        { en: "Line 25: main ends.", he: "שורה 25: סוף main." },
      ],
    },
    c: {
      id: "lambdas",
      category: "Advanced",
      name: "No Lambdas: Function Pointers and Context",
      description: { en: "C has no lambdas or closures, so behavior travels as a function pointer and state as an explicit void* context, exactly how qsort and bsearch work. What a lambda would capture is passed by hand. It is transparent but unchecked: a wrong context cast reads the wrong memory.", he: "מה זה? ב-C אין למבדות ואין סגירות (closures, פונקציה שלוכדת משתני סביבה). במקום זה מעבירים התנהגות כמצביע לפונקציה (function pointer) ומצב כמצביע context מפורש מטיפוס void*. למה זה קיים? כי לפעמים פעולה כללית כמו סינון צריכה החלטה מהקורא, למשל מי עובר, ו-C לא נותנת פונקציה אנונימית. איזו בעיה זה פותר, ומה קורה בלי זה? הייתם כותבים גרסת סינון נפרדת לכל תנאי. איך זה עובד? filter מקבלת מצביע לפונקציית תנאי (predicate) ו-context, וקוראת לתנאי על כל איבר עם ה-context. מה שהלמבדה הייתה לוכדת, כאן מעבירים ידנית, כמו threshold בכתובתו. בדיוק כך עובדים qsort ו-bsearch בספרייה הסטנדרטית. מה הייחוד והסיכון? הכל מפורש ושקוף, אבל אין בדיקת טיפוסים על ה-context: המרה שגויה קוראת זיכרון לא נכון. מתי כן ומתי לא? מצביע פונקציה ו-context כשצריך התנהגות כפרמטר ב-C, עם תיעוד ברור של טיפוס ה-context ובעלותו." },
      code: `#include <stdio.h>
#include <stdlib.h>

typedef struct { const char *name; int score; } Student;

// Predicate type: decides keep or drop, state arrives via context
typedef int (*Predicate)(const Student *s, void *context);

static int score_at_least(const Student *s, void *context) {
    int threshold = *(int *)context;  // captured state, passed by hand
    return s->score >= threshold;
}

static size_t filter(const Student *in, size_t n, Student *out,
                     Predicate keep, void *context) {
    size_t kept = 0;
    for (size_t i = 0; i < n; i++)
        if (keep(&in[i], context)) out[kept++] = in[i];
    return kept;
}

int main(void) {
    Student students[] = {{"Dana", 90}, {"Noam", 70},
                          {"Maya", 95}, {"Tom", 60}};
    size_t n = sizeof students / sizeof students[0];

    Student passing[4];
    int threshold = 70;
    size_t kept = filter(students, n, passing, score_at_least, &threshold);
    for (size_t i = 0; i < kept; i++) printf("%s ", passing[i].name);
    printf("\nkept: %zu\n", kept);
    return 0;
}`,
      output: `Dana Noam Maya 
kept: 3`,
      steps: [
        { en: "Lines 1-2: Including stdio and stdlib.", he: "שורות 1–2: ייבוא stdio ו-stdlib." },
        { en: "Line 4: Student is defined with name and score.", he: "שורה 4: הגדרת Student עם name ו-score." },
        { en: "Lines 6-7: A comment and the Predicate type: a function pointer taking a student and context and returning a decision.", he: "שורות 6–7: הערה והגדרת טיפוס Predicate: מצביע לפונקציה שמקבלת תלמיד ו-context ומחזירה החלטה." },
        { en: "Lines 9-10: score_at_least begins, casting context back to an int pointer and reading threshold from it; this is the state a lambda would capture.", he: "שורות 9–10: תחילת score_at_least והמרת ה-context חזרה למצביע int וקריאת threshold מתוכו. זה המצב שלמבדה הייתה לוכדת." },
        { en: "Lines 11-12: Returning whether the student score reaches the bar, and closing the function.", he: "שורות 11–12: החזרת האם ציון התלמיד מגיע לסף, וסגירת הפונקציה." },
        { en: "Lines 14-15: filter begins: input array, count, output array, predicate and context.", he: "שורות 14–15: תחילת filter: מערך קלט, כמות, מערך פלט, תנאי ו-context." },
        { en: "Line 16: kept counts how many passed and doubles as the next output write index.", he: "שורה 16: kept סופר כמה איברים עברו וגם משמש כאינדקס הכתיבה הבא בפלט." },
        { en: "Lines 17-18: A loop over input: if the predicate approves an item it is copied to output and kept grows.", he: "שורות 17–18: לולאה על הקלט: אם התנאי מאשר איבר, הוא מועתק לפלט ו-kept גדל." },
        { en: "Lines 19-20: Returning how many passed and closing filter.", he: "שורות 19–20: החזרת כמות האיברים שעברו וסגירת filter." },
        { en: "Line 22: main begins.", he: "שורה 22: תחילת main." },
        { en: "Lines 23-24: An array of the four students.", he: "שורות 23–24: מערך ארבעת התלמידים." },
        { en: "Line 25: Computing the element count from array size over element size: 4.", he: "שורה 25: חישוב כמות האיברים מגודל המערך חלקי גודל איבר: 4." },
        { en: "Line 27: An output array passing with room for four.", he: "שורה 27: מערך פלט passing עם מקום לארבעה." },
        { en: "Line 28: threshold is 70 and will be passed by address as context.", he: "שורה 28: threshold הוא 70 ויועבר בכתובתו כ-context." },
        { en: "Line 29: Calling filter with score_at_least and the address of threshold: Dana, Noam and Maya pass, Tom does not.", he: "שורה 29: קריאת filter עם score_at_least וכתובת threshold: Dana, Noam ו-Maya עוברים, Tom לא." },
        { en: "Line 30: A loop prints Dana Noam Maya.", he: "שורה 30: לולאה מדפיסה Dana Noam Maya." },
        { en: "Line 31: Printing kept: 3.", he: "שורה 31: הדפסת kept: 3." },
        { en: "Lines 32-33: Returning 0 and closing main.", he: "שורות 32–33: החזרת 0 וסגירת main." },
      ],
    },
    csharp: {
      id: "lambdas",
      category: "Advanced",
      name: "Lambdas and Delegates",
      description: { en: "A lambda converts to a delegate such as Func<Student, bool>, or to an expression tree that providers like EF Core translate to SQL. It captures surrounding variables by reference to the variable, so later changes affect it. Use lambdas for small predicates and keys, named methods for longer logic.", he: "מה זה? למבדה ב-C# היא פונקציה אנונימית קצרה כמו s => s.Score >= threshold, שהופכת ל-delegate, טיפוס שמחזיק הפניה לפונקציה עם חתימה ידועה כמו Func<Student, bool>. למה זה קיים? כי פעולות כמו סינון, מיון וספירה צריכות התנהגות קטנה כפרמטר, והגדרת מתודה בשם לכל תנאי היא רעש. איזו בעיה זה פותר, ומה קורה בלי זה? הייתם כותבים מתודות עזר רבות רחוק ממקום השימוש. איך זה עובד? המהדר מסיק טיפוסי פרמטרים מה-delegate היעד. הלמבדה לוכדת משתנים מהסביבה בהפניה למשתנה, ולכן שינוי threshold אחרי היצירה משנה את תוצאותיה. מה הייחוד? אותה למבדה יכולה להפוך גם לעץ ביטוי (expression tree), מבנה נתונים שספק כמו EF Core מתרגם ל-SQL, כשסוג היעד דורש זאת. מתי כן ומתי לא? למבדה לתנאי ולמפתח קטנים; מתודה בשם ללוגיקה ארוכה או חוזרת, והיזהרו מלכידת משתנה לולאה שמשתנה בין קריאות." },
      code: `using System;
using System.Collections.Generic;
using System.Linq;

record Student(string Name, int Score);

class Program
{
    static void Main()
    {
        var students = new List<Student>
        {
            new("Dana", 90), new("Noam", 70),
            new("Maya", 95), new("Tom", 60),
        };

        // Lambda as a sorting key
        var byScore = students.OrderByDescending(s => s.Score)
                              .Select(s => s.Name);
        Console.WriteLine(string.Join(", ", byScore));

        // Lambda stored in a delegate, capturing threshold
        int threshold = 70;
        Func<Student, bool> isPassing = s => s.Score >= threshold;
        Console.WriteLine("passing: " + students.Count(isPassing));

        threshold = 95;
        Console.WriteLine("passing now: " + students.Count(isPassing));
    }
}`,
      output: `Maya, Dana, Noam, Tom
passing: 3
passing now: 1`,
      steps: [
        { en: "Lines 1-3: Importing System, Collections.Generic and Linq.", he: "שורות 1–3: ייבוא System, Collections.Generic ו-Linq." },
        { en: "Line 5: record Student with Name and Score.", he: "שורה 5: record Student עם Name ו-Score." },
        { en: "Lines 7-9: The Program class and Main entry point.", he: "שורות 7–9: הגדרת Program ותחילת Main." },
        { en: "Lines 11-15: A list of the four students.", he: "שורות 11–15: רשימת ארבעת התלמידים." },
        { en: "Lines 17-19: A comment, then OrderByDescending with the key lambda s => s.Score sorts descending and Select with a lambda extracts names.", he: "שורות 17–19: הערה, ואז OrderByDescending עם למבדת מפתח s => s.Score ממיין יורד, ו-Select עם למבדה מחלץ שמות." },
        { en: "Line 20: Joining names with commas and printing Maya, Dana, Noam, Tom.", he: "שורה 20: חיבור השמות בפסיקים והדפסה: Maya, Dana, Noam, Tom." },
        { en: "Lines 22-23: A comment and setting threshold to 70.", he: "שורות 22–23: הערה וקביעת threshold ל-70." },
        { en: "Line 24: A lambda is stored in Func<Student, bool> named isPassing, capturing threshold.", he: "שורה 24: למבדה נשמרת ב-Func<Student, bool> בשם isPassing ולוכדת את threshold." },
        { en: "Line 25: Count with the lambda counts passing students: 3.", he: "שורה 25: Count עם הלמבדה סופר עוברים: 3." },
        { en: "Line 27: Changing threshold to 95 after the lambda was created.", he: "שורה 27: שינוי threshold ל-95 אחרי יצירת הלמבדה." },
        { en: "Line 28: The same count now returns 1, only Maya, because the capture sees the new value.", he: "שורה 28: אותה ספירה מחזירה כעת 1, רק Maya, כי הלכידה רואה את הערך החדש." },
        { en: "Lines 29-30: Main and Program close.", he: "שורות 29–30: סגירת Main ו-Program." },
      ],
    },
  },
  // ------------------------------------------------------------------
  // collection-pipelines
  // ------------------------------------------------------------------
  {
    python: {
      id: "collection-pipelines",
      category: "Advanced",
      name: "Comprehensions and Generator Pipelines",
      description: { en: "Comprehensions filter and transform in one readable expression; generator expressions are lazy and feed sum, any and all without building intermediate lists. map and filter exist but comprehensions usually read better, and reduce folds a sequence to one value. Use a plain loop when logic branches or has side effects.", he: "מה זה? צינור אוספים (collection pipeline) הוא שרשרת שלבים על רצף: סינון, המרה וצמצום לערך אחד. בפייתון הכלי האידיומטי הוא comprehension, ביטוי כמו [name for name, score in students if score >= 70] שבונה רשימה בלולאה ותנאי בתוך סוגריים. למה זה קיים? כי לולאות ידניות עם append חוזרות על אותו שלד ומסתירות את הכוונה. איזו בעיה זה פותר, ומה קורה בלי זה? קוד ארוך יותר וקל לטעות בו באתחול ובתנאים. איך זה עובד? comprehension ברשימה בונה הכל מיד. ביטוי מחולל (generator expression) בסוגריים עגולים עצל: ערכים מחושבים אחד אחד לפי דרישה, ולכן sum עליו לא בונה רשימת ביניים. map ו-filter קיימים אבל comprehension בדרך כלל קריא יותר. reduce מקפל רצף לערך אחד עם פונקציית צבירה. מה הייחוד? הקריאות והעצלות בלי ספרייה חיצונית. מתי כן ומתי לא? comprehension לשלב או שניים; לולאה רגילה כשהלוגיקה מסועפת או יש תופעות לוואי, כי comprehension דחוס פוגע בקריאות." },
      code: `from functools import reduce

students = [("Dana", 90), ("Noam", 70), ("Maya", 95), ("Tom", 60)]

# Comprehension pipeline: filter, then transform to names
passing_names = [name for name, score in students if score >= 70]
print(passing_names)

# Generator expression: lazy, values computed on demand
total = sum(score for _, score in students)
print("total:", total, "average:", total / len(students))

# map exists, but comprehensions usually read better
doubled = list(map(lambda s: s[1] * 2, students))
print(doubled)
print("product:", reduce(lambda acc, s: acc * s[1], students, 1))`,
      output: `['Dana', 'Noam', 'Maya']
total: 315 average: 78.75
[180, 140, 190, 120]
product: 35910000`,
      steps: [
        { en: "Line 1: Importing reduce from functools to fold a sequence into one value.", he: "שורה 1: ייבוא reduce מ-functools לקיפול רצף לערך אחד." },
        { en: "Line 3: A list of students as name and score pairs.", he: "שורה 3: רשימת תלמידים כזוגות שם וציון." },
        { en: "Lines 5-6: A comment, then a comprehension: iterating pairs, unpacking name and score, keeping score at least 70, collecting names; Tom with 60 drops out.", he: "שורות 5–6: הערה, ואז comprehension: עוברת על הזוגות, מפרקת לשם וציון, שומרת רק ציון לפחות 70, ואוספת שמות. Tom עם 60 נופל." },
        { en: "Line 7: Printing Dana, Noam, Maya in original order.", he: "שורה 7: הדפסת Dana, Noam, Maya בסדר המקורי." },
        { en: "Lines 9-10: A comment, then sum over a lazy generator expression: each score is produced and added with no intermediate list; the total is 315.", he: "שורות 9–10: הערה, ואז sum על ביטוי מחולל עצל: כל ציון מחושב ומתווסף בלי לבנות רשימת ביניים. הסכום 315." },
        { en: "Line 11: Printing the total and average, 315 over 4 equals 78.75.", he: "שורה 11: הדפסת הסכום והממוצע, 315 חלקי 4 שווה 78.75." },
        { en: "Lines 13-14: A comment, then map with a lambda doubles each score and list materializes the lazy result.", he: "שורות 13–14: הערה, ואז map עם למבדה מכפיל כל ציון ב-2, ו-list הופך את התוצאה העצלה לרשימה." },
        { en: "Line 15: Printing the doubled scores: 180, 140, 190, 120.", he: "שורה 15: הדפסת הציונים המוכפלים: 180, 140, 190, 120." },
        { en: "Line 16: reduce folds with multiplication starting from 1: 90 times 70 times 95 times 60 equals 35910000.", he: "שורה 16: reduce מקפל עם מכפלה החל מ-1: 90 כפול 70 כפול 95 כפול 60 שווה 35910000." },
      ],
    },
    javascript: {
      id: "collection-pipelines",
      category: "Advanced",
      name: "Array Pipelines: filter, map, reduce",
      description: { en: "filter keeps, map transforms, sort orders and reduce folds with an accumulator and explicit starting value. Each step allocates a new array, except sort which mutates, so filtering first gives a safe copy to sort. Pipelines read declaratively; use a single loop when profiling demands it.", he: "מה זה? צינור מערך הוא שרשרת מתודות: filter שומר איברים שעוברים תנאי, map ממיר כל איבר, sort ממיין, ו-reduce מקפל את הכל לערך אחד עם צובר (accumulator). למה זה קיים? כי לולאה ידנית עם משתני עזר מסתירה את הכוונה, ושרשרת מצהירה מה קורה בכל שלב. איזו בעיה זה פותר, ומה קורה בלי זה? קוד ארוך יותר עם אינדקסים ותנאים מקוננים. איך זה עובד? כל שלב מחזיר מערך חדש, חוץ מ-sort שממיין במקום ולכן כאן filter כבר יצר עותק בטוח למיון. reduce מתחיל מערך התחלתי מפורש ומעדכן צובר לכל איבר. מה הייחוד והמחיר? קריאות גבוהה, אבל כל שלב מקצה מערך ביניים. בדרך כלל זה מהיר מספיק. מתי כן ומתי לא? צינור לטרנספורמציות ברורות; לולאה יחידה כשמדידה מראה שצוואר הבקבוק כאן, או כשהלוגיקה מסועפת מדי לשרשרת." },
      code: `const students = [
  { name: "Dana", score: 90 },
  { name: "Noam", score: 70 },
  { name: "Maya", score: 95 },
  { name: "Tom", score: 60 },
];

// Pipeline: filter, sort the copy, then map to names
const passing = students
  .filter((s) => s.score >= 70)
  .sort((a, b) => b.score - a.score)
  .map((s) => s.name);
console.log(passing);

const total = students.reduce((sum, s) => sum + s.score, 0);
console.log("total:", total, "average:", total / students.length);

const best = students.reduce((a, b) => (b.score > a.score ? b : a));
console.log("best:", best.name, best.score);`,
      output: `[ 'Maya', 'Dana', 'Noam' ]
total: 315 average: 78.75
best: Maya 95`,
      steps: [
        { en: "Lines 1-6: An array of students as objects with name and score.", he: "שורות 1–6: מערך תלמידים כאובייקטים עם name ו-score." },
        { en: "Lines 8-9: A comment and the pipeline begins on students.", he: "שורות 8–9: הערה ותחילת הצינור על students." },
        { en: "Line 10: filter keeps score at least 70 returning a new array without Tom; this copy is safe to sort in place.", he: "שורה 10: filter שומר רק ציון לפחות 70 ומחזיר מערך חדש בלי Tom. העותק הזה בטוח למיון במקום." },
        { en: "Line 11: sort with a numeric comparator sorts the copy descending by score: Maya, Dana, Noam.", he: "שורה 11: sort עם משווה מספרי ממיין את העותק יורד לפי ציון: Maya, Dana, Noam." },
        { en: "Line 12: map extracts names only into passing.", he: "שורה 12: map מחלץ שמות בלבד לתוך passing." },
        { en: "Line 13: Printing Maya, Dana, Noam.", he: "שורה 13: הדפסת Maya, Dana, Noam." },
        { en: "Line 15: reduce with accumulator sum starting at 0 adds each score ending at 315.", he: "שורה 15: reduce עם צובר sum שמתחיל ב-0 מוסיף כל ציון ומסיים ב-315." },
        { en: "Line 16: Printing the total and average 78.75.", he: "שורה 16: הדפסת הסכום והממוצע 78.75." },
        { en: "Line 18: reduce without a starting value begins from the first element and keeps the highest scorer: Maya.", he: "שורה 18: reduce בלי ערך התחלתי מתחיל מהאיבר הראשון ושומר את בעל הציון הגבוה: Maya." },
        { en: "Line 19: Printing best: Maya 95.", he: "שורה 19: הדפסת best: Maya 95." },
      ],
    },
    java: {
      id: "collection-pipelines",
      category: "Advanced",
      name: "Streams: Lazy Pipelines and Collectors",
      description: { en: "Streams pipeline collections declaratively: intermediate operations are lazy and fused, a terminal operation triggers the work, and a stream is single-use. Collectors build lists, maps and partitions in one terminal pass, and Optional represents a possibly empty result like max of an empty list.", he: "מה זה? Stream הוא צינור הצהרתי על אוסף: פעולות ביניים כמו filter, map ו-sorted מתארות שלבים, ופעולת סיום כמו toList, sum או collect מריצה אותם. למה זה קיים? כי לולאות ידניות עם משתני עזר מסתירות כוונה, וצינור מצהיר מה קורה. איזו בעיה זה פותר, ומה קורה בלי זה? קוד ארוך עם תנאים ואוספים זמניים. איך זה עובד? פעולות ביניים עצלות (lazy): שום דבר לא רץ עד פעולת הסיום, והשלבים מתמזגים למעבר אחד ככל האפשר. Stream הוא חד-פעמי: שימוש שני זורק IllegalStateException. Collectors בונים רשימות, מפות וסיכומים בפעולת סיום אחת, כמו partitioningBy שמחלק לשתי קבוצות לפי תנאי. מה הייחוד? Optional מייצג תוצאה שעלולה להיות ריקה, כמו max על רשימה ריקה. מתי כן ומתי לא? Stream לטרנספורמציות; לולאה ללוגיקה עם מצב, יציאות מוקדמות או תופעות לוואי." },
      code: `import java.util.*;
import java.util.stream.*;

public class Main {
    record Student(String name, int score) {}

    public static void main(String[] args) {
        List<Student> students = List.of(
            new Student("Dana", 90), new Student("Noam", 70),
            new Student("Maya", 95), new Student("Tom", 60));

        // Pipeline: filter, sort descending, map to names, collect
        List<String> passing = students.stream()
            .filter(s -> s.score() >= 70)
            .sorted(Comparator.comparingInt(Student::score).reversed())
            .map(Student::name)
            .toList();
        System.out.println(passing);

        int total = students.stream().mapToInt(Student::score).sum();
        System.out.println("total: " + total
            + " average: " + (double) total / students.size());

        Optional<Student> best = students.stream()
            .max(Comparator.comparingInt(Student::score));
        best.ifPresent(s -> System.out.println("best: " + s.name() + " " + s.score()));

        // Partitioning collector: one pass, map of two lists
        Map<Boolean, List<String>> split = students.stream().collect(
            Collectors.partitioningBy(s -> s.score() >= 70,
                Collectors.mapping(Student::name, Collectors.toList())));
        System.out.println("passing: " + split.get(true));
    }
}`,
      output: `[Maya, Dana, Noam]
total: 315 average: 78.75
best: Maya 95
passing: [Dana, Noam, Maya]`,
      steps: [
        { en: "Lines 1-2: Importing java.util.* and java.util.stream.* for Collectors.", he: "שורות 1–2: ייבוא java.util.* ו-java.util.stream.* ל-Collectors." },
        { en: "Line 4: Main begins.", he: "שורה 4: תחילת Main." },
        { en: "Line 5: record Student with name and score.", he: "שורה 5: record Student עם name ו-score." },
        { en: "Line 7: main begins.", he: "שורה 7: תחילת main." },
        { en: "Lines 8-10: The fixed list of four students.", he: "שורות 8–10: רשימת ארבעת התלמידים הקבועה." },
        { en: "Lines 12-13: A comment and opening a stream on the list; nothing runs yet.", he: "שורות 12–13: הערה ופתיחת Stream על הרשימה. עדיין שום דבר לא רץ." },
        { en: "Line 14: filter keeps score at least 70; this is a lazy intermediate operation.", he: "שורה 14: filter שומר ציון לפחות 70. זו פעולת ביניים עצלה." },
        { en: "Line 15: sorted orders descending by score using a key comparator and method reference.", he: "שורה 15: sorted ממיין יורד לפי ציון בעזרת משווה ממפתח מספרי והפניית מתודה." },
        { en: "Line 16: map with a method reference extracts names.", he: "שורה 16: map עם הפניית מתודה מחלץ שמות." },
        { en: "Line 17: toList is the terminal operation running the whole pipeline and collecting a list.", he: "שורה 17: toList היא פעולת הסיום שמריצה את כל הצינור ואוספת רשימה." },
        { en: "Line 18: Printing Maya, Dana, Noam.", he: "שורה 18: הדפסת Maya, Dana, Noam." },
        { en: "Line 20: A new stream; mapToInt extracts scores as primitive ints and sum totals 315.", he: "שורה 20: Stream חדש, mapToInt מחלץ ציונים כמספרים פרימיטיביים ו-sum מסכם ל-315." },
        { en: "Lines 21-22: Printing total and average; the double cast prevents integer division.", he: "שורות 21–22: הדפסת הסכום והממוצע. ההמרה ל-double מונעת חילוק שלמים." },
        { en: "Lines 24-25: max returns an Optional with the highest scorer, Maya, or empty if the list is empty.", he: "שורות 24–25: max מחזיר Optional עם בעל הציון הגבוה, Maya, או ריק אם הרשימה ריקה." },
        { en: "Line 26: ifPresent prints best: Maya 95 only if a value exists.", he: "שורה 26: ifPresent מדפיס best: Maya 95 רק אם יש ערך." },
        { en: "Lines 28-29: A comment and collect with partitioningBy splitting by the passing condition.", he: "שורות 28–29: הערה ופתיחת collect עם partitioningBy שמחלק לפי תנאי המעבר." },
        { en: "Lines 30-31: mapping extracts names in each group and toList collects them; the result maps true and false to lists.", he: "שורות 30–31: mapping מחלץ שמות בכל קבוצה ו-toList אוסף אותם. התוצאה מפה מ-true ו-false לרשימות." },
        { en: "Line 32: Printing the passing group in original order: Dana, Noam, Maya.", he: "שורה 32: הדפסת קבוצת העוברים בסדר מקורי: Dana, Noam, Maya." },
        { en: "Lines 33-34: main and Main close.", he: "שורות 33–34: סגירת main ו-Main." },
      ],
    },
    cpp: {
      id: "collection-pipelines",
      category: "Advanced",
      name: "Ranges Views and Algorithms",
      description: { en: "C++20 ranges compose lazy views with the pipe operator: filter and transform allocate nothing until consumed, and the source must outlive the view. accumulate folds a sequence to one value. Use ranges for readable transformations and loops for full control or in-place mutation.", he: "מה זה? ranges של C++20 הם תצוגות עצלות (views) על רצף, שמתחברות בצינור עם אופרטור |. views::filter מסנן ו-views::transform ממיר, בלי לבנות מכל ביניים. למה זה קיים? כי אלגוריתמים קלאסיים עם iterators מסורבלים לשרשור, וכל שלב היה מקצה מכל חדש. איזו בעיה זה פותר, ומה קורה בלי זה? קוד ארוך עם מכלים זמניים או לולאות ידניות. איך זה עובד? התצוגה לא מחזיקה נתונים: היא מתארת איך לעבור על המקור, וערכים מחושבים כשעוברים עליה. המקור חייב לחיות כל עוד משתמשים בתצוגה. accumulate מקפל רצף לערך אחד עם פונקציית צבירה. מה הייחוד? אפס הקצאות לשלבי הצינור וקריאות של שרשרת. מתי כן ומתי לא? ranges לטרנספורמציות קריאות; לולאה כשצריך שליטה מלאה, יציאה מוקדמת או שינוי במקום, והיזהרו מתצוגה על מכל זמני שמת מיד." },
      code: `#include <algorithm>
#include <iostream>
#include <numeric>
#include <ranges>
#include <string>
#include <vector>
using namespace std;

struct Student { string name; int score; };

int main() {
    vector<Student> students = {{"Dana", 90}, {"Noam", 70},
                                {"Maya", 95}, {"Tom", 60}};

    // Ranges pipeline: lazy views, nothing allocated per step
    auto passing = students
        | views::filter([](const Student& s) { return s.score >= 70; })
        | views::transform([](const Student& s) { return s.name; });
    for (const string& name : passing) cout << name << " ";
    cout << "\n";

    int total = accumulate(students.begin(), students.end(), 0,
        [](int sum, const Student& s) { return sum + s.score; });
    cout << "total: " << total << "\n";
}`,
      output: `Dana Noam Maya 
total: 315`,
      steps: [
        { en: "Lines 1-6: Including algorithm, iostream, numeric for accumulate, ranges, string and vector.", he: "שורות 1–6: ייבוא algorithm, iostream, numeric ל-accumulate, ranges, string ו-vector." },
        { en: "Line 7: using namespace std avoids writing std::.", he: "שורה 7: using namespace std חוסך כתיבת std::." },
        { en: "Line 9: Student is defined with name and score.", he: "שורה 9: הגדרת Student עם name ו-score." },
        { en: "Line 11: main begins.", he: "שורה 11: תחילת main." },
        { en: "Lines 12-13: A vector of the four students.", he: "שורות 12–13: vector של ארבעת התלמידים." },
        { en: "Lines 15-16: A comment and the ranges pipeline begins on students; no computation has happened yet.", he: "שורות 15–16: הערה ותחילת צינור ranges על students. עדיין שום חישוב לא קרה." },
        { en: "Line 17: views::filter keeps score at least 70; this is a lazy view, not a new container.", he: "שורה 17: views::filter שומר ציון לפחות 70. זו תצוגה עצלה, לא מכל חדש." },
        { en: "Line 18: views::transform converts each passing student to their name, still lazily.", he: "שורה 18: views::transform ממיר כל תלמיד שעבר לשמו, עדיין בעצלות." },
        { en: "Line 19: Looping over the view runs the pipeline printing Dana Noam Maya in original order.", he: "שורה 19: לולאה על התצוגה מריצה את הצינור ומדפיסה Dana Noam Maya בסדר מקורי." },
        { en: "Line 20: A newline.", he: "שורה 20: שורה חדשה." },
        { en: "Lines 22-23: accumulate folds all students starting from 0: each score adds to the accumulator, totaling 315.", he: "שורות 22–23: accumulate מקפל את כל התלמידים החל מ-0: כל ציון מתווסף לצובר, והסכום 315." },
        { en: "Line 24: Printing total: 315.", he: "שורה 24: הדפסת total: 315." },
        { en: "Line 25: main ends.", he: "שורה 25: סוף main." },
      ],
    },
    c: {
      id: "collection-pipelines",
      category: "Advanced",
      name: "Filter, Map, Reduce by Hand",
      description: { en: "C has no collection pipeline, so filter, map and reduce are loops by hand: filtering copies passing items to an output array, mapping writes computed values, and accumulation adds into a variable. You own output sizes and bounds checking, and separate stages mean separate passes over memory.", he: "מה זה? ב-C אין צינור אוספים מובנה, אז בונים את השלבים ידנית: לולאת סינון עם תנאי, לולאת המרה שכותבת למערך פלט, וצבירה במשתנה. למה לבנות? כי לפעמים צריך לעבד מערך בשלבים ברורים, ו-C לא נותנת filter, map או reduce. איזו בעיה זה פותר, ומה קורה בלי זה? לוגיקת העיבוד מתפזרת בקוד בלי מבנה. איך זה עובד? כל שלב הוא מעבר אחד על המערך: סינון מעתיק עוברים לפלט וסופר אותם, המרה כותבת ערך מחושב לכל איבר, וצבירה מוסיפה למשתנה סכום. מה הייחוד? הכל מפורש: אתם אחראים לגודל מערכי הפלט ולבדיקת גבולות, כי אין מכל שגדל לבד. שלבים נפרדים גם אומרים מעברים נפרדים על הזיכרון. מתי כן ומתי לא? שלבים נפרדים כשהקריאות חשובה; שלבו למעבר אחד כשהביצועים נמדדו כבעיה, כי מעבר אחד נוגע בזיכרון פעם אחת." },
      code: `#include <stdio.h>

typedef struct { const char *name; int score; } Student;

int main(void) {
    Student students[] = {{"Dana", 90}, {"Noam", 70},
                          {"Maya", 95}, {"Tom", 60}};
    size_t n = sizeof students / sizeof students[0];

    // Filter stage: copy passing students to an output array
    Student passing[4];
    size_t kept = 0;
    for (size_t i = 0; i < n; i++)
        if (students[i].score >= 70) passing[kept++] = students[i];
    for (size_t i = 0; i < kept; i++) printf("%s ", passing[i].name);
    printf("\n");

    // Map stage: doubled scores into their own array
    int doubled[4];
    for (size_t i = 0; i < n; i++) doubled[i] = students[i].score * 2;
    for (size_t i = 0; i < n; i++) printf("%d ", doubled[i]);
    printf("\n");

    // Reduce stage: fold all scores into one total
    int total = 0;
    for (size_t i = 0; i < n; i++) total += students[i].score;
    printf("total: %d\n", total);
    return 0;
}`,
      output: `Dana Noam Maya 
180 140 190 120 
total: 315`,
      steps: [
        { en: "Line 1: Including stdio for printf.", he: "שורה 1: ייבוא stdio ל-printf." },
        { en: "Line 3: Student is defined with name and score.", he: "שורה 3: הגדרת Student עם name ו-score." },
        { en: "Line 5: main begins.", he: "שורה 5: תחילת main." },
        { en: "Lines 6-7: An array of the four students.", he: "שורות 6–7: מערך ארבעת התלמידים." },
        { en: "Line 8: Computing the count: array size over element size equals 4.", he: "שורה 8: חישוב כמות האיברים: גודל המערך חלקי גודל איבר שווה 4." },
        { en: "Lines 10-11: A comment and an output array passing with room for four, the maximum possible.", he: "שורות 10–11: הערה ומערך פלט passing עם מקום לארבעה, המקסימום האפשרי." },
        { en: "Line 12: kept counts passing items and serves as the next write index.", he: "שורה 12: kept סופר עוברים ומשמש כאינדקס הכתיבה הבא." },
        { en: "Lines 13-14: The filter loop: score at least 70 is copied to output and kept grows; Tom drops out.", he: "שורות 13–14: לולאת סינון: ציון לפחות 70 מועתק לפלט ו-kept גדל. Tom נופל." },
        { en: "Lines 15-16: Printing Dana Noam Maya and a newline.", he: "שורות 15–16: הדפסת Dana Noam Maya ושורה חדשה." },
        { en: "Lines 18-19: A comment and a doubled array for doubled scores.", he: "שורות 18–19: הערה ומערך doubled לציונים המוכפלים." },
        { en: "Line 20: The map loop: each score times 2 is written to the same output index.", he: "שורה 20: לולאת המרה: כל ציון כפול 2 נכתב לאותו אינדקס בפלט." },
        { en: "Lines 21-22: Printing 180 140 190 120 and a newline.", he: "שורות 21–22: הדפסת 180 140 190 120 ושורה חדשה." },
        { en: "Lines 24-25: A comment and total starting at 0 as the accumulator.", he: "שורות 24–25: הערה ומשתנה total שמתחיל ב-0 כצובר." },
        { en: "Line 26: The reduce loop: each score adds into total, ending at 315.", he: "שורה 26: לולאת צמצום: כל ציון מתווסף ל-total, שמסיים ב-315." },
        { en: "Line 27: Printing total: 315.", he: "שורה 27: הדפסת total: 315." },
        { en: "Lines 28-29: Returning 0 and closing main.", he: "שורות 28–29: החזרת 0 וסגירת main." },
      ],
    },
    csharp: {
      id: "collection-pipelines",
      category: "Advanced",
      name: "LINQ Pipelines and Deferred Execution",
      description: { en: "LINQ chains Where, OrderByDescending and Select into declarative pipelines with deferred execution: nothing runs until enumeration, and each enumeration re-runs the query, so ToList materializes a snapshot. Sum, Average and MaxBy cover common reductions.", he: "מה זה? LINQ הוא צינור הצהרתי על אוספים: Where מסנן, OrderByDescending ממיין, Select ממיר, ו-Sum, Average ו-MaxBy מצמצמים לערך. למה זה קיים? כי לולאות ידניות עם משתני עזר מסתירות כוונה, ושרשרת מצהירה מה קורה בכל שלב. איזו בעיה זה פותר, ומה קורה בלי זה? קוד ארוך עם אוספים זמניים ותנאים. איך זה עובד? הביצוע דחוי (deferred execution): בניית הצינור לא מריצה כלום, וכל מעבר על התוצאה מריץ את השאילתה מחדש על הנתונים הנוכחיים. ToList מממש תמונת מצב ברגע הקריאה. מה הייחוד והמלכודת? דחייה מאפשרת הרכבת שאילתות, אבל מעבר כפול על שאילתה יקרה או משתנה מפתיע. מתי כן ומתי לא? LINQ לטרנספורמציות קריאות וממשו עם ToList כשצריך תמונה יציבה או מעבר חוזר; לולאה ללוגיקה עם מצב ותופעות לוואי." },
      code: `using System;
using System.Collections.Generic;
using System.Linq;

record Student(string Name, int Score);

class Program
{
    static void Main()
    {
        var students = new List<Student>
        {
            new("Dana", 90), new("Noam", 70),
            new("Maya", 95), new("Tom", 60),
        };

        // Deferred pipeline: runs when enumerated, here by ToList
        List<string> passing = students
            .Where(s => s.Score >= 70)
            .OrderByDescending(s => s.Score)
            .Select(s => s.Name)
            .ToList();
        Console.WriteLine(string.Join(", ", passing));

        int total = students.Sum(s => s.Score);
        Console.WriteLine("total: " + total
            + " average: " + students.Average(s => s.Score));

        Student best = students.MaxBy(s => s.Score);
        Console.WriteLine("best: " + best.Name + " " + best.Score);
    }
}`,
      output: `Maya, Dana, Noam
total: 315 average: 78.75
best: Maya 95`,
      steps: [
        { en: "Lines 1-3: Importing System, Collections.Generic and Linq.", he: "שורות 1–3: ייבוא System, Collections.Generic ו-Linq." },
        { en: "Line 5: record Student with Name and Score.", he: "שורה 5: record Student עם Name ו-Score." },
        { en: "Lines 7-9: The Program class and Main entry point.", he: "שורות 7–9: הגדרת Program ותחילת Main." },
        { en: "Lines 11-15: A list of the four students.", he: "שורות 11–15: רשימת ארבעת התלמידים." },
        { en: "Lines 17-18: A comment and the pipeline begins on students; nothing runs yet.", he: "שורות 17–18: הערה ותחילת הצינור על students. עדיין שום דבר לא רץ." },
        { en: "Line 19: Where keeps score at least 70.", he: "שורה 19: Where שומר ציון לפחות 70." },
        { en: "Line 20: OrderByDescending sorts descending by score; LINQ ordering is stable and does not mutate the source.", he: "שורה 20: OrderByDescending ממיין יורד לפי ציון. מיון LINQ יציב ולא משנה את המקור." },
        { en: "Line 21: Select extracts names only.", he: "שורה 21: Select מחלץ שמות בלבד." },
        { en: "Line 22: ToList runs the whole pipeline now and materializes a snapshot list.", he: "שורה 22: ToList מריץ את כל הצינור כעת ומממש רשימת תמונת מצב." },
        { en: "Line 23: Joining and printing Maya, Dana, Noam.", he: "שורה 23: חיבור והדפסה: Maya, Dana, Noam." },
        { en: "Line 25: Sum with a score lambda totals 315.", he: "שורה 25: Sum עם למבדת ציון מסכם ל-315." },
        { en: "Lines 26-27: Printing the total and the Average result 78.75.", he: "שורות 26–27: הדפסת הסכום והממוצע מ-Average: 78.75." },
        { en: "Line 29: MaxBy returns the highest scorer, Maya.", he: "שורה 29: MaxBy מחזיר את בעל הציון הגבוה, Maya." },
        { en: "Line 30: Printing best: Maya 95.", he: "שורה 30: הדפסת best: Maya 95." },
        { en: "Lines 31-32: Main and Program close.", he: "שורות 31–32: סגירת Main ו-Program." },
      ],
    },
  },
  // ------------------------------------------------------------------
  // custom-sorting
  // ------------------------------------------------------------------
  {
    python: {
      id: "custom-sorting",
      category: "Sorting & Searching",
      name: "Custom Sort Keys and Stability",
      description: { en: "Python sorts by a key function computed once per element: tuples sort field by field and negating a number makes it descending. Sorting is stable, so equal keys keep original order. Timsort is O(n log n) worst case and near O(n) on partly sorted data. Use sorted for a new list, sort in place otherwise.", he: "מה זה? מיון מותאם הוא סידור איברים לפי כלל שאתם קובעים, לא רק מהקטן לגדול. בפייתון עושים זאת עם פונקציית מפתח (key function) שמחשבת לכל איבר את ערך ההשוואה. למה זה קיים? כי נתונים אמיתיים ממוינים לפי ציון, שם, תאריך או שילוב שלהם. איזו בעיה זה פותר, ומה קורה בלי זה? הייתם כותבים אלגוריתם מיון ידני או ממיינים כמה פעמים בסדר מבלבל. איך זה עובד? המפתח מחושב פעם אחת לכל איבר. tuple כמפתח ממיין שדה אחרי שדה, ושלילת מספר הופכת אותו ליורד. המיון יציב (stable): איברים שווי מפתח שומרים על סדרם המקורי. האלגוריתם Timsort הוא O(n log n) במקרה הגרוע וכמעט O(n) על נתונים ממוינים חלקית. מה הייחוד? אין משווה (comparator) בפייתון המודרנית, רק מפתח, וזה מונע שגיאות עקביות. מתי כן ומתי לא? sorted כשצריך רשימה חדשה בלי לשנות מקור, sort במקום כשהמקור לא חשוב. למיון לפי מחרוזת יורדת אי אפשר לשלול, אז ממיינים בשלבים מהמפתח האחרון לראשון בעזרת היציבות." },
      code: `students = [("Dana", 90), ("Noam", 70), ("Maya", 90), ("Tom", 60)]

# Key tuple: score descending (negated), then name ascending
ranked = sorted(students, key=lambda s: (-s[1], s[0]))
print(ranked)

# Stability: equal scores keep their original relative order
by_score_only = sorted(students, key=lambda s: -s[1])
print([name for name, _ in by_score_only])`,
      output: `[('Dana', 90), ('Maya', 90), ('Noam', 70), ('Tom', 60)]
['Dana', 'Maya', 'Noam', 'Tom']`,
      steps: [
        { en: "Line 1: A list of students as name and score pairs; note Dana is before Maya and both have 90.", he: "שורה 1: רשימת תלמידים כזוגות שם וציון. שימו לב ש-Dana לפני Maya ושניהם 90." },
        { en: "Lines 3-4: A comment, then sorted with a tuple key: negated score descending, then name ascending to break ties; Dana and Maya both have 90 so name decides, Dana first.", he: "שורות 3–4: הערה, ואז sorted עם מפתח tuple: מינוס ציון למיון יורד, ואז שם עולה לשבירת שוויון. Dana ו-Maya שתיהן 90, אז השם קובע: Dana קודם." },
        { en: "Line 5: Printing the ranking: Dana, Maya, Noam, Tom with scores.", he: "שורה 5: הדפסת הדירוג: Dana, Maya, Noam, Tom עם ציונים." },
        { en: "Lines 7-8: A comment, then sorting by score only with no tie-breaker.", he: "שורות 7–8: הערה, ואז מיון לפי ציון בלבד בלי שובר שוויון." },
        { en: "Line 9: Printing names: Dana before Maya because stable sorting kept the original order of equal scores.", he: "שורה 9: הדפסת שמות: Dana לפני Maya כי המיון יציב ושמר את הסדר המקורי של שווי הציון." },
      ],
    },
    javascript: {
      id: "custom-sorting",
      category: "Sorting & Searching",
      name: "Comparators and Stable Sort",
      description: { en: "A comparator returns negative, zero or positive; returning a boolean or omitting it are classic bugs, since the default sort compares string conversions. Chain criteria with || because zero is falsy. Modern engines sort stably, and sort mutates in place, so copy first when original order must survive.", he: "מה זה? משווה (comparator) הוא פונקציה שמקבלת שני איברים ומחזירה מספר שלילי אם הראשון קודם, אפס אם שווים בסדר, וחיובי אם השני קודם. למה זה קיים? כי מיון מספרים, תלמידים לפי ציון או תאריכים דורש כלל סדר שהמנוע לא יכול לנחש. איזו בעיה זה פותר, ומה קורה בלי זה? ברירת המחדל של sort ממירה למחרוזות, אז [10, 9, 100] מתמיין כ-[10, 100, 9], באג קלאסי. איך זה עובד? למספרים מחזירים a - b לעולה או b - a ליורד. שרשור קריטריונים עם || עובד כי אפס הוא falsy ועובר לקריטריון הבא. מיון המנועים המודרניים יציב: שווי סדר שומרים סדר מקורי. מה הייחוד והמלכודת? החזרת boolean מהמשווה היא באג, ו-sort ממיין במקום ומשנה את המקור. מתי כן ומתי לא? העתיקו עם spread לפני מיון כשהסדר המקורי חשוב, והשתמשו ב-localeCompare למחרוזות בשפה של המשתמש." },
      code: `const students = [
  { name: "Dana", score: 90 },
  { name: "Noam", score: 70 },
  { name: "Maya", score: 90 },
  { name: "Tom", score: 60 },
];

// Comparator: score descending, then name ascending
const ranked = [...students].sort((a, b) =>
  b.score - a.score || a.name.localeCompare(b.name));
console.log(ranked.map((s) => s.name + ":" + s.score));

console.log([10, 9, 100].sort());            // default: string order
console.log([10, 9, 100].sort((a, b) => a - b)); // numeric comparator`,
      output: `[ 'Dana:90', 'Maya:90', 'Noam:70', 'Tom:60' ]
[ 10, 100, 9 ]
[ 9, 10, 100 ]`,
      steps: [
        { en: "Lines 1-6: An array of student objects; Dana is before Maya and both have 90.", he: "שורות 1–6: מערך תלמידים כאובייקטים. Dana לפני Maya ושניהם 90." },
        { en: "Lines 8-9: A comment, then copying the array with spread to preserve the original and sorting the copy.", he: "שורות 8–9: הערה, ואז העתקת המערך עם spread כדי לא לשנות מקור, ומיון העותק." },
        { en: "Line 10: The comparator: descending score difference, and if zero then localeCompare on names ascending, so Dana precedes Maya on the tie.", he: "שורה 10: המשווה: הפרש ציונים יורד, ואם אפס אז localeCompare על שמות עולה. כך Dana קודמת ל-Maya בשוויון." },
        { en: "Line 11: map builds name-colon-score strings and prints the ranking.", he: "שורה 11: map בונה מחרוזות שם נקודתיים ציון ומדפיס את הדירוג." },
        { en: "Line 13: Sorting without a comparator compares as strings: 10, 100, 9.", he: "שורה 13: מיון בלי משווה משווה כמחרוזות: 10, 100, 9." },
        { en: "Line 14: Sorting with (a, b) => a - b gives correct numeric order: 9, 10, 100.", he: "שורה 14: מיון עם (a, b) => a - b נותן סדר מספרי נכון: 9, 10, 100." },
      ],
    },
    java: {
      id: "custom-sorting",
      category: "Sorting & Searching",
      name: "Comparator Chains",
      description: { en: "Comparators compose: comparing extracts a key, reversed flips it, thenComparing breaks ties, and comparingInt avoids boxing. List.sort is stable for objects while primitive Arrays.sort is faster but not stable. Natural ordering is the type own Comparable order, like strings alphabetically.", he: "מה זה? Comparator ב-Java הוא אובייקט שמגדיר סדר: comparing מחלץ מפתח, reversed הופך כיוון, ו-thenComparing שובר שוויון בקריטריון הבא. למה זה קיים? כי מיון לפי ציון ואז שם, או לפי תאריך יורד, דורש כלל מורכב שהטיפוס עצמו לא מגדיר. איזו בעיה זה פותר, ומה קורה בלי זה? הייתם כותבים compare ידני ארוך ומועד לשגיאות סימן. איך זה עובד? comparingInt נמנע מעטיפת מספרים באובייקטים. סדר טבעי (natural ordering) הוא הסדר שהטיפוס מגדיר בעצמו דרך Comparable, כמו מחרוזות אלפביתית. מה הייחוד? List.sort יציב לאובייקטים, בעוד Arrays.sort על פרימיטיבים מהיר יותר אבל לא יציב. מתי כן ומתי לא? שרשרת Comparator לקריטריונים מרובים וקריאים; סדר טבעי כשיש סדר אחד מובן מאליו לטיפוס." },
      code: `import java.util.*;

public class Main {
    record Student(String name, int score) {}

    public static void main(String[] args) {
        List<Student> students = new ArrayList<>(List.of(
            new Student("Dana", 90), new Student("Noam", 70),
            new Student("Maya", 90), new Student("Tom", 60)));

        // Comparator chain: score descending, then name ascending
        Comparator<Student> ranking =
            Comparator.comparingInt(Student::score).reversed()
                      .thenComparing(Student::name);
        students.sort(ranking);
        System.out.println(students);

        // Natural ordering: strings already know alphabetical order
        List<String> names = new ArrayList<>(List.of("Noam", "Dana", "Maya"));
        Collections.sort(names);
        System.out.println(names);
    }
}`,
      output: `[Student[name=Dana, score=90], Student[name=Maya, score=90], Student[name=Noam, score=70], Student[name=Tom, score=60]]
[Dana, Maya, Noam]`,
      steps: [
        { en: "Line 1: Importing java.util.*.", he: "שורה 1: ייבוא java.util.*." },
        { en: "Line 3: Main begins.", he: "שורה 3: תחילת Main." },
        { en: "Line 4: record Student with name and score.", he: "שורה 4: record Student עם name ו-score." },
        { en: "Line 6: main begins.", he: "שורה 6: תחילת main." },
        { en: "Lines 7-9: A mutable student list; Dana is before Maya and both have 90.", he: "שורות 7–9: רשימת תלמידים ניתנת לשינוי. Dana לפני Maya ושניהם 90." },
        { en: "Lines 11-12: A comment and building the ranking comparator chain begins.", he: "שורות 11–12: הערה ותחילת בניית שרשרת המשווה ranking." },
        { en: "Line 13: comparingInt with Student::score builds a score comparator and reversed makes it descending.", he: "שורה 13: comparingInt עם Student::score בונה משווה לפי ציון, ו-reversed הופך ליורד." },
        { en: "Line 14: thenComparing with Student::name breaks score ties by ascending name, so Dana precedes Maya.", he: "שורה 14: thenComparing עם Student::name שובר שוויון ציון לפי שם עולה, אז Dana קודמת ל-Maya." },
        { en: "Line 15: sort sorts the list in place by ranking.", he: "שורה 15: sort ממיין את הרשימה במקום לפי ranking." },
        { en: "Line 16: Printing the ranking: Dana, Maya, Noam, Tom.", he: "שורה 16: הדפסת הדירוג: Dana, Maya, Noam, Tom." },
        { en: "Lines 18-19: A comment and an unsorted name list.", he: "שורות 18–19: הערה ורשימת שמות לא ממוינת." },
        { en: "Line 20: Collections.sort without a comparator uses the natural alphabetical order of strings.", he: "שורה 20: Collections.sort בלי משווה משתמש בסדר הטבעי האלפביתי של מחרוזות." },
        { en: "Line 21: Printing Dana, Maya, Noam.", he: "שורה 21: הדפסת Dana, Maya, Noam." },
        { en: "Lines 22-23: main and Main close.", he: "שורות 22–23: סגירת main ו-Main." },
      ],
    },
    cpp: {
      id: "custom-sorting",
      category: "Sorting & Searching",
      name: "std::sort and Strict Weak Ordering",
      description: { en: "std::sort is introsort, O(n log n) average and worst case, but not stable; stable_sort preserves equal order at memory cost. Comparators must define a strict weak ordering with a < b style results, because returning a <= b breaks the algorithm assumptions and can crash.", he: "מה זה? std::sort ממיין רצף לפי משווה (comparator) שמחזיר true אם האיבר הראשון צריך לבוא לפני השני. למה זה קיים? כי סדר מותאם, כמו ציון יורד ואז שם עולה, דורש כלל שהאלגוריתם לא יכול לנחש. איזו בעיה זה פותר, ומה קורה בלי זה? הייתם כותבים מיון ידני איטי או שגוי. איך זה עובד? האלגוריתם הוא introsort, שילוב quicksort עם גיבוי heapsort ו-insertion, ב-O(n log n) בממוצע ובמקרה הגרוע, אבל לא יציב: שווי סדר עלולים להתחלף. stable_sort שומר סדר מקורי של שווים במחיר זיכרון נוסף. מה הייחוד והחובה? המשווה חייב להגדיר סדר חלש קפדני (strict weak ordering): החזרת a <= b שוברת את הנחות האלגוריתם ועלולה לקרוס, כי איבר לא יכול להיות לפני עצמו. מתי כן ומתי לא? sort כברירת מחדל, stable_sort כשהסדר המקורי של שווים משמעותי, למשל מיון שני על תוצאת מיון ראשון." },
      code: `#include <algorithm>
#include <iostream>
#include <string>
#include <vector>
using namespace std;

struct Student { string name; int score; };

int main() {
    vector<Student> students = {{"Dana", 90}, {"Noam", 70},
                                {"Maya", 90}, {"Tom", 60}};

    // Comparator: score descending, then name ascending
    sort(students.begin(), students.end(),
         [](const Student& a, const Student& b) {
             if (a.score != b.score) return a.score > b.score;
             return a.name < b.name;
         });
    for (const Student& s : students) cout << s.name << ":" << s.score << " ";
    cout << "\n";

    vector<int> scores = {90, 70, 90, 60};
    sort(scores.begin(), scores.end());
    for (int s : scores) cout << s << " ";
    cout << "\n";
    // Comparator rule: strict weak ordering, never return a <= b
}`,
      output: `Dana:90 Maya:90 Noam:70 Tom:60 
60 70 90 90 `,
      steps: [
        { en: "Lines 1-4: Including algorithm, iostream, string and vector.", he: "שורות 1–4: ייבוא algorithm, iostream, string ו-vector." },
        { en: "Line 5: using namespace std avoids writing std::.", he: "שורה 5: using namespace std חוסך כתיבת std::." },
        { en: "Line 7: Student is defined with name and score.", he: "שורה 7: הגדרת Student עם name ו-score." },
        { en: "Line 9: main begins.", he: "שורה 9: תחילת main." },
        { en: "Lines 10-11: A vector of the four students.", he: "שורות 10–11: vector של ארבעת התלמידים." },
        { en: "Lines 13-14: A comment and calling sort over the whole vector with a comparator lambda.", he: "שורות 13–14: הערה וקריאת sort על כל ה-vector עם למבדת משווה." },
        { en: "Line 15: The lambda takes two students by const reference, without copying.", he: "שורה 15: הלמבדה מקבלת שני תלמידים בהפניה קבועה, בלי העתקה." },
        { en: "Line 16: If scores differ, the higher comes first: descending order.", he: "שורה 16: אם הציונים שונים, הגבוה קודם: סדר יורד." },
        { en: "Line 17: On a score tie, the alphabetically smaller name comes first, so Dana before Maya.", he: "שורה 17: בשוויון ציון, השם הקטן אלפביתית קודם, אז Dana לפני Maya." },
        { en: "Line 18: Closing the lambda and the sort call.", he: "שורה 18: סגירת הלמבדה וקריאת sort." },
        { en: "Lines 19-20: A loop prints the ranking and a newline.", he: "שורות 19–20: לולאה מדפיסה את הדירוג ושורה חדשה." },
        { en: "Line 22: An unsorted scores vector.", he: "שורה 22: vector ציונים לא ממוין." },
        { en: "Line 23: sort without a comparator uses the natural ascending order of numbers.", he: "שורה 23: sort בלי משווה משתמש בסדר הטבעי העולה של מספרים." },
        { en: "Lines 24-25: A loop prints 60 70 90 90 and a newline.", he: "שורות 24–25: לולאה מדפיסה 60 70 90 90 ושורה חדשה." },
        { en: "Lines 26-27: The strict weak ordering rule comment and main ends.", he: "שורות 26–27: הערת הכלל על סדר חלש קפדני וסוף main." },
      ],
    },
    c: {
      id: "custom-sorting",
      category: "Sorting & Searching",
      name: "qsort with Comparators",
      description: { en: "qsort sorts any array given element size and a comparator returning negative, zero or positive, moving raw bytes without knowing the type. It is not guaranteed stable. Never return a - b, which overflows; compare with (a > b) - (a < b) instead.", he: "מה זה? qsort היא פונקציית מיון גנרית בספרייה הסטנדרטית: היא מקבלת מצביע למערך, כמות איברים, גודל איבר בבתים ומשווה (comparator) שמחזיר שלילי, אפס או חיובי. היא מזיזה בתים גולמיים בלי לדעת את הטיפוס. למה זה קיים? כי C אין לה תבניות, ומיון אחד לכל טיפוס דורש את הטריק הזה. איזו בעיה זה פותר, ומה קורה בלי זה? הייתם כותבים מיון נפרד לכל טיפוס. איך זה עובד? המשווה מקבל מצביעי void לאיברים וממיר אותם לטיפוס האמיתי. מה הייחוד והמלכודת? החזרת a - b עלולה לגלוש במספרים קיצוניים ולהשוות הפוך, אז משווים עם (a > b) - (a < b). qsort לא מובטחת יציבה: שווי סדר עלולים להתחלף, ולכן כאן שובר שוויון לפי שם מבטיח סדר. מתי כן ומתי לא? qsort למיון ב-C; אם יציבות חשובה בלי שובר שוויון, הוסיפו אינדקס מקורי כקריטריון אחרון." },
      code: `#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct { const char *name; int score; } Student;

// Score descending, then name ascending. No subtraction: it can overflow.
static int ranking(const void *a, const void *b) {
    const Student *x = a, *y = b;
    if (x->score != y->score)
        return (y->score > x->score) - (y->score < x->score);
    return strcmp(x->name, y->name);
}

static int cmp_int(const void *a, const void *b) {
    int x = *(const int *)a, y = *(const int *)b;
    return (x > y) - (x < y);
}

int main(void) {
    Student students[] = {{"Dana", 90}, {"Noam", 70},
                          {"Maya", 90}, {"Tom", 60}};
    size_t n = sizeof students / sizeof students[0];
    qsort(students, n, sizeof(Student), ranking);
    for (size_t i = 0; i < n; i++)
        printf("%s:%d ", students[i].name, students[i].score);
    printf("\n");

    int scores[] = {90, 70, 90, 60};
    qsort(scores, 4, sizeof(int), cmp_int);
    for (int i = 0; i < 4; i++) printf("%d ", scores[i]);
    printf("\n");
    return 0;
}`,
      output: `Dana:90 Maya:90 Noam:70 Tom:60 
60 70 90 90 `,
      steps: [
        { en: "Lines 1-3: Including stdio, stdlib for qsort and string for strcmp.", he: "שורות 1–3: ייבוא stdio, stdlib ל-qsort ו-string ל-strcmp." },
        { en: "Line 5: Student is defined with name and score.", he: "שורה 5: הגדרת Student עם name ו-score." },
        { en: "Lines 7-8: A comment and the ranking comparator begins, taking void pointers to elements.", he: "שורות 7–8: הערה ותחילת משווה ranking שמקבל מצביעי void לאיברים." },
        { en: "Line 9: Casting the pointers to Student pointers to access fields.", he: "שורה 9: המרת המצביעים למצביעי Student כדי לגשת לשדות." },
        { en: "Lines 10-11: If scores differ, return positive when the second is higher for descending order, without overflowing subtraction.", he: "שורות 10–11: אם הציונים שונים, מחזירים חיובי כשהשני גבוה יותר, כך שהסדר יורד, בלי חיסור שעלול לגלוש." },
        { en: "Lines 12-13: On a score tie strcmp compares names alphabetically, so Dana before Maya, and ranking closes.", he: "שורות 12–13: בשוויון ציון strcmp משווה שמות אלפביתית, אז Dana לפני Maya, וסגירת ranking." },
        { en: "Lines 15-18: The cmp_int comparator for numbers: reading values and returning (x > y) - (x < y), negative, zero or positive without overflow.", he: "שורות 15–18: משווה cmp_int למספרים: קורא את הערכים ומחזיר (x > y) - (x < y), שלילי, אפס או חיובי בלי גלישה." },
        { en: "Line 20: main begins.", he: "שורה 20: תחילת main." },
        { en: "Lines 21-22: An array of the four students.", he: "שורות 21–22: מערך ארבעת התלמידים." },
        { en: "Line 23: Computing the element count: 4.", he: "שורה 23: חישוב כמות האיברים: 4." },
        { en: "Line 24: qsort sorts students in place by ranking, with element size sizeof(Student).", he: "שורה 24: qsort ממיין את התלמידים במקום לפי ranking, עם גודל איבר sizeof(Student)." },
        { en: "Lines 25-27: A loop prints the ranking and a newline.", he: "שורות 25–27: לולאה מדפיסה את הדירוג ושורה חדשה." },
        { en: "Line 29: An unsorted scores array.", he: "שורה 29: מערך ציונים לא ממוין." },
        { en: "Line 30: qsort sorts scores ascending by cmp_int.", he: "שורה 30: qsort ממיין ציונים עולה לפי cmp_int." },
        { en: "Lines 31-32: A loop prints 60 70 90 90 and a newline.", he: "שורות 31–32: לולאה מדפיסה 60 70 90 90 ושורה חדשה." },
        { en: "Lines 33-34: Returning 0 and closing main.", he: "שורות 33–34: החזרת 0 וסגירת main." },
      ],
    },
    csharp: {
      id: "custom-sorting",
      category: "Sorting & Searching",
      name: "OrderBy Chains vs List.Sort",
      description: { en: "LINQ ordering composes OrderByDescending then ThenBy, stable by contract, returning a new sequence without mutating the source. List.Sort is in place and faster but not stable. Use LINQ for readability and stability, List.Sort when the source is disposable and performance is measured.", he: "מה זה? ב-C# שתי דרכי מיון: LINQ עם OrderByDescending ו-ThenBy מצהיר קריטריונים בשרשרת, ו-List.Sort ממיין במקום עם משווה. למה שתיהן קיימות? כי לפעמים רוצים קריאות בלי לשנות מקור, ולפעמים מהירות במקום. איזו בעיה זה פותר, ומה קורה בלי זה? הייתם כותבים מיון ידני או משווה ארוך. איך זה עובד? מיון LINQ יציב לפי חוזה, לא משנה את המקור ומחזיר רצף חדש, והביצוע דחוי עד מעבר או ToList. List.Sort מהיר יותר ובמקום אבל לא יציב: שווי סדר עלולים להתחלף. מה הייחוד? ThenBy שובר שוויון בלי משווה ידני, ו-Select יכול להמיר תוך כדי שרשרת. מתי כן ומתי לא? LINQ לקריאות וליציבות, List.Sort כשהמקור לא חשוב והביצועים נמדדו. בשניהם הגדירו שובר שוויון כשהסדר בין שווים משמעותי." },
      code: `using System;
using System.Collections.Generic;
using System.Linq;

record Student(string Name, int Score);

class Program
{
    static void Main()
    {
        var students = new List<Student>
        {
            new("Dana", 90), new("Noam", 70),
            new("Maya", 90), new("Tom", 60),
        };

        // LINQ: stable, declarative, source untouched
        var ranked = students
            .OrderByDescending(s => s.Score)
            .ThenBy(s => s.Name)
            .Select(s => s.Name + ":" + s.Score);
        Console.WriteLine(string.Join(", ", ranked));

        // List.Sort: in place, not stable
        var scores = new List<int> { 90, 70, 90, 60 };
        scores.Sort();
        Console.WriteLine(string.Join(", ", scores));
    }
}`,
      output: `Dana:90, Maya:90, Noam:70, Tom:60
60, 70, 90, 90`,
      steps: [
        { en: "Lines 1-3: Importing System, Collections.Generic and Linq.", he: "שורות 1–3: ייבוא System, Collections.Generic ו-Linq." },
        { en: "Line 5: record Student with Name and Score.", he: "שורה 5: record Student עם Name ו-Score." },
        { en: "Lines 7-9: The Program class and Main entry point.", he: "שורות 7–9: הגדרת Program ותחילת Main." },
        { en: "Lines 11-15: A list of the four students; Dana is before Maya and both have 90.", he: "שורות 11–15: רשימת ארבעת התלמידים. Dana לפני Maya ושניהם 90." },
        { en: "Lines 17-18: A comment and the LINQ chain begins on students without mutating the source.", he: "שורות 17–18: הערה ותחילת שרשרת LINQ על students בלי לשנות את המקור." },
        { en: "Line 19: OrderByDescending sorts descending by score.", he: "שורה 19: OrderByDescending ממיין יורד לפי ציון." },
        { en: "Line 20: ThenBy breaks score ties by ascending name, so Dana before Maya.", he: "שורה 20: ThenBy שובר שוויון ציון לפי שם עולה, אז Dana לפני Maya." },
        { en: "Line 21: Select builds name-colon-score strings.", he: "שורה 21: Select בונה מחרוזות שם נקודתיים ציון." },
        { en: "Line 22: Join runs the query and joins with commas to print the ranking.", he: "שורה 22: Join מריץ את השאילתה ומחבר בפסיקים להדפסת הדירוג." },
        { en: "Lines 24-25: A comment and an unsorted scores list.", he: "שורות 24–25: הערה ורשימת ציונים לא ממוינת." },
        { en: "Line 26: Sort sorts scores in place in natural ascending order.", he: "שורה 26: Sort ממיין את scores במקום בסדר עולה טבעי." },
        { en: "Line 27: Printing 60, 70, 90, 90.", he: "שורה 27: הדפסת 60, 70, 90, 90." },
        { en: "Lines 28-29: Main and Program close.", he: "שורות 28–29: סגירת Main ו-Program." },
      ],
    },
  },
  // ------------------------------------------------------------------
  // binary-search
  // ------------------------------------------------------------------
  {
    python: {
      id: "binary-search",
      category: "Sorting & Searching",
      name: "Binary Search with bisect",
      description: { en: "Binary search halves a sorted range each step, costing O(log n) instead of a linear O(n) scan. bisect_left returns the first insertion slot, insort inserts keeping order but still shifts elements at O(n). The list must be sorted in the same order; use dict for key lookup.", he: "מה זה? חיפוש בינארי (binary search) מוצא ערך ברשימה ממוינת על ידי חצייה חוזרת של טווח החיפוש: בודקים את האמצע וזורקים חצי. מודול bisect מיישם זאת. למה זה קיים? כי חיפוש לינארי ברשימה גדולה עולה O(n), וחיפוש בינארי עולה O(log n): במיליון איברים כ-20 בדיקות במקום מיליון. איזו בעיה זה פותר, ומה קורה בלי זה? כל חיפוש ברשימה ממוינת היה סורק מההתחלה. איך זה עובד? bisect_left מחזיר את האינדקס הראשון שבו הערך יכול להיכנס בלי לשבור סדר, כלומר מיקום המופע הראשון אם קיים. בדיקת קיום משווה את האיבר באותו אינדקס, בזהירות מגבול סוף הרשימה. insort מכניס במקום הנכון ושומר סדר. מה הייחוד והמגבלה? החיפוש מהיר אבל ההכנסה עדיין O(n) בגלל הזזת איברים, והרשימה חייבת להיות ממוינת באותו סדר. מתי כן ומתי לא? bisect לחיפושים חוזרים ברשימה ממוינת שמשתנה מעט; למפתח-ערך השתמשו ב-dict, ולהכנסות תכופות מבנה מאוזן." },
      code: `import bisect

scores = [60, 70, 90, 90]
pos = bisect.bisect_left(scores, 90)  # first slot where 90 belongs
print("first 90 at:", pos)
print("contains 70:", scores[bisect.bisect_left(scores, 70)] == 70)
print("contains 55:", bisect.bisect_left(scores, 55) < len(scores)
      and scores[bisect.bisect_left(scores, 55)] == 55)

bisect.insort(scores, 80)  # insert keeping sorted order
print(scores)`,
      output: `first 90 at: 2
contains 70: True
contains 55: False
[60, 70, 80, 90, 90]`,
      steps: [
        { en: "Line 1: Importing the bisect module for binary search.", he: "שורה 1: ייבוא מודול bisect לחיפוש בינארי." },
        { en: "Line 3: A scores list sorted ascending: a necessary condition for binary search.", he: "שורה 3: רשימת ציונים ממוינת עולה: תנאי הכרחי לחיפוש בינארי." },
        { en: "Line 4: bisect_left searches by halving and returns 2, the first index where 90 belongs, before the two existing 90s.", he: "שורה 4: bisect_left מחפש בחציות ומחזיר 2, האינדקס הראשון שבו 90 שייך, לפני שני ה-90 הקיימים." },
        { en: "Line 5: Printing first 90 at: 2.", he: "שורה 5: הדפסת first 90 at: 2." },
        { en: "Line 6: Checking 70 exists: its index is 1 and the element there equals 70, so True.", he: "שורה 6: בדיקת קיום 70: האינדקס שלו הוא 1 והאיבר שם שווה 70, אז True." },
        { en: "Lines 7-8: Checking 55 carefully: first ensuring the index is inside the list, then comparing; 55 is absent, so False.", he: "שורות 7–8: בדיקת 55 בזהירות: קודם מוודאים שהאינדקס בתוך הרשימה, ורק אז משווים. 55 חסר, אז False." },
        { en: "Line 10: insort inserts 80 in the right place between 70 and 90, shifting the rest; search is fast, shifting is O(n).", he: "שורה 10: insort מכניס 80 במקום הנכון בין 70 ל-90 ומזיז את השאר. החיפוש מהיר, ההזזה O(n)." },
        { en: "Line 11: Printing the sorted list with 80.", he: "שורה 11: הדפסת הרשימה הממוינת עם 80." },
      ],
    },
    javascript: {
      id: "binary-search",
      category: "Sorting & Searching",
      name: "Binary Search by Hand",
      description: { en: "Binary search halves a sorted range each step for O(log n) instead of a linear scan. JavaScript has no built-in, so write it with lo and hi bounds, returning -1 when the range empties. The array must be sorted in the same order, and with duplicates any matching index may return.", he: "מה זה? חיפוש בינארי מוצא ערך במערך ממוין על ידי חצייה חוזרת של הטווח: בודקים אמצע, ואם היעד גדול יותר זורקים את החצי השמאלי, אחרת את הימני. ב-JavaScript אין חיפוש בינארי מובנה, אז כותבים אותו. למה זה קיים? כי חיפוש לינארי עולה O(n) וחיפוש בינארי O(log n): במיליון איברים כ-20 בדיקות. איזו בעיה זה פותר, ומה קורה בלי זה? indexOf ו-includes סורקים מההתחלה בכל פעם. איך זה עובד? שומרים גבולות lo ו-hi, מחשבים mid, ומצמצמים עד שנמצא או שהטווח מתרוקן ומחזירים -1. הזזת הביטים >> 1 היא חלוקה ב-2 עם עיגול למטה. מה הייחוד והמלכודת? המערך חייב להיות ממוין באותו סדר, ועם כפילויות מוחזר אינדקס כלשהו של היעד, לא בהכרח הראשון. מתי כן ומתי לא? חיפוש ידני למערך ממוין גדול עם חיפושים חוזרים; למפתח-ערך השתמשו ב-Map, ולמערך קטן סריקה פשוטה ברורה יותר." },
      code: `function binarySearch(sorted, target) {
  let lo = 0, hi = sorted.length - 1;
  while (lo <= hi) {
    const mid = (lo + hi) >> 1;
    if (sorted[mid] === target) return mid;
    if (sorted[mid] < target) lo = mid + 1;
    else hi = mid - 1;
  }
  return -1;
}

const scores = [60, 70, 90, 90];
console.log("index of 70:", binarySearch(scores, 70));
console.log("index of 55:", binarySearch(scores, 55));`,
      output: `index of 70: 1
index of 55: -1`,
      steps: [
        { en: "Line 1: binarySearch begins: taking a sorted array and a target.", he: "שורה 1: תחילת binarySearch: מקבלת מערך ממוין ויעד." },
        { en: "Line 2: lo starts at 0 and hi at the last index: the whole array is the search range.", he: "שורה 2: lo מתחיל ב-0 ו-hi באינדקס האחרון: כל המערך הוא טווח החיפוש." },
        { en: "Line 3: The loop runs while the range is not empty.", he: "שורה 3: הלולאה רצה כל עוד הטווח לא ריק." },
        { en: "Line 4: mid is the range middle, computed as the bounds sum shifted right one bit, halved and rounded down.", he: "שורה 4: mid הוא אמצע הטווח, מחושב כסכום הגבולות מוזז ביט אחד ימינה, כלומר חלקי 2 מעוגל למטה." },
        { en: "Line 5: If the middle element equals the target, return its index immediately.", he: "שורה 5: אם איבר האמצע שווה ליעד, מחזירים את האינדקס שלו מיד." },
        { en: "Line 6: If the middle is below the target, the target is right: lo jumps past mid, discarding the left half.", he: "שורה 6: אם איבר האמצע קטן מהיעד, היעד מימין: lo קופץ אחרי mid וזורק את החצי השמאלי." },
        { en: "Line 7: Otherwise the target is left: hi drops before mid, discarding the right half.", he: "שורה 7: אחרת היעד משמאל: hi יורד לפני mid וזורק את החצי הימני." },
        { en: "Line 8: The loop closes.", he: "שורה 8: סגירת הלולאה." },
        { en: "Line 9: The range emptied without a find: return -1 for absent.", he: "שורה 9: הטווח התרוקן בלי מציאה: מחזירים -1 כסימן לחסר." },
        { en: "Line 10: The function closes.", he: "שורה 10: סגירת הפונקציה." },
        { en: "Line 12: A scores array sorted ascending.", he: "שורה 12: מערך ציונים ממוין עולה." },
        { en: "Line 13: Searching 70: the first middle is 70 at index 1, printing index of 70: 1.", he: "שורה 13: חיפוש 70: אמצע ראשון הוא 70 באינדקס 1, ומודפס index of 70: 1." },
        { en: "Line 14: Searching 55: the range narrows and empties, printing index of 55: -1.", he: "שורה 14: חיפוש 55: הטווח מצטמצם ומתרוקן, ומודפס index of 55: -1." },
      ],
    },
    java: {
      id: "binary-search",
      category: "Sorting & Searching",
      name: "Collections.binarySearch",
      description: { en: "Collections.binarySearch halves a sorted list for O(log n) lookup. The list must be sorted in the same order searched. A found value returns its index; a missing value returns a negative encoding of the insertion point, recovered as -result - 1.", he: "מה זה? חיפוש בינארי מוצא ערך ברשימה ממוינת בחצייה חוזרת של הטווח, בעלות O(log n) במקום סריקה O(n). Collections.binarySearch מיישם זאת. למה זה קיים? כי חיפוש חוזר ברשימה גדולה ממוינת לא צריך לסרוק מההתחלה בכל פעם. איזו בעיה זה פותר, ומה קורה בלי זה? indexOf סורק לינארית. איך זה עובד? הרשימה חייבת להיות ממוינת באותו סדר שבו מחפשים, טבעי או לפי אותו Comparator. אם הערך נמצא מוחזר אינדקסו, עם כפילויות אינדקס כלשהו מהן. אם חסר, מוחזר מספר שלילי שמקודד את נקודת ההכנסה: מינוס התוצאה מינוס 1. מה הייחוד? הקידוד השלילי מבחין בין נמצא באינדקס 0 לבין חסר עם נקודת הכנסה 0. מתי כן ומתי לא? binarySearch לחיפושים חוזרים ברשימה ממוינת יציבה; למפתח-ערך HashMap, ולרשימה שמשתנה תכופות המיון החוזר מבטל את היתרון." },
      code: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        List<Integer> scores = new ArrayList<>(List.of(90, 70, 90, 60));
        Collections.sort(scores);
        System.out.println(scores);
        System.out.println("index of 70: " + Collections.binarySearch(scores, 70));
        int missing = Collections.binarySearch(scores, 55);
        System.out.println("55 absent, insertion point: " + (-missing - 1));
    }
}`,
      output: `[60, 70, 90, 90]
index of 70: 1
55 absent, insertion point: 0`,
      steps: [
        { en: "Line 1: Importing java.util.*.", he: "שורה 1: ייבוא java.util.*." },
        { en: "Lines 3-4: The Main class and main method.", he: "שורות 3–4: הגדרת Main ו-main." },
        { en: "Line 5: An unsorted scores list.", he: "שורה 5: רשימת ציונים לא ממוינת." },
        { en: "Line 6: Sorting the list ascending: a necessary condition for binary search.", he: "שורה 6: מיון עולה של הרשימה: תנאי הכרחי לחיפוש בינארי." },
        { en: "Line 7: Printing 60, 70, 90, 90.", he: "שורה 7: הדפסת 60, 70, 90, 90." },
        { en: "Line 8: binarySearch looks up 70 by halving and returns index 1.", he: "שורה 8: binarySearch מחפש 70 בחציות ומחזיר אינדקס 1." },
        { en: "Line 9: Searching missing 55 returns an encoded negative value stored in missing.", he: "שורה 9: חיפוש 55 החסר מחזיר ערך שלילי מקודד, נשמר ב-missing." },
        { en: "Line 10: Decoding the insertion point: -missing - 1 equals 0, because 55 belongs before 60.", he: "שורה 10: פענוח נקודת ההכנסה: מינוס missing מינוס 1 שווה 0, כי 55 שייך לפני 60." },
        { en: "Lines 11-12: main and Main close.", he: "שורות 11–12: סגירת main ו-Main." },
      ],
    },
    cpp: {
      id: "binary-search",
      category: "Sorting & Searching",
      name: "lower_bound and binary_search",
      description: { en: "lower_bound returns an iterator to the first element not less than the value, the insertion point, and binary_search answers membership, both O(log n) on a sorted range. upper_bound completes the pair bounding all duplicates. The range must be sorted in the same order searched.", he: "מה זה? lower_bound ו-binary_search מחפשים בטווח ממוין בחצייה חוזרת, בעלות O(log n) במקום סריקה O(n). lower_bound מחזיר iterator, מצביע-מעבר, לאיבר הראשון שאינו קטן מהערך, כלומר נקודת ההכנסה. binary_search רק עונה אם הערך קיים. למה זה קיים? כי חיפוש חוזר ב-vector גדול ממוין לא צריך לסרוק מההתחלה. איזו בעיה זה פותר, ומה קורה בלי זה? find סורק לינארית. איך זה עובד? הטווח חייב להיות ממוין באותו סדר, ואפשר להעביר משווה מותאם. הפרש iterators נותן אינדקס. upper_bound משלים את התמונה עם האיבר הראשון שגדול מהערך, כך שזוג lower ו-upper תוחם את כל הכפילויות. מה הייחוד? אותם אלגוריתמים עובדים על כל טווח עם גישה אקראית או קדמית, עם ביצועים לפי סוג ה-iterator. מתי כן ומתי לא? lower_bound כשצריך מיקום או הכנסה מסודרת, binary_search לבדיקת קיום, ו-unordered_set למפתח בלי סדר." },
      code: `#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

int main() {
    vector<int> scores = {90, 70, 90, 60};
    sort(scores.begin(), scores.end());
    for (int s : scores) cout << s << " ";
    cout << "\n";

    auto it = lower_bound(scores.begin(), scores.end(), 90);
    cout << "first 90 at: " << (it - scores.begin()) << "\n";
    cout << "contains 70: " << binary_search(scores.begin(), scores.end(), 70)
         << "\n";
    cout << "contains 55: " << binary_search(scores.begin(), scores.end(), 55)
         << "\n";
}`,
      output: `60 70 90 90 
first 90 at: 2
contains 70: 1
contains 55: 0`,
      steps: [
        { en: "Lines 1-3: Including algorithm, iostream and vector.", he: "שורות 1–3: ייבוא algorithm, iostream ו-vector." },
        { en: "Line 4: using namespace std avoids writing std::.", he: "שורה 4: using namespace std חוסך כתיבת std::." },
        { en: "Line 6: main begins.", he: "שורה 6: תחילת main." },
        { en: "Line 7: An unsorted scores vector.", he: "שורה 7: vector ציונים לא ממוין." },
        { en: "Line 8: Sorting the whole vector ascending: a condition for binary search.", he: "שורה 8: מיון עולה של כל ה-vector: תנאי לחיפוש בינארי." },
        { en: "Lines 9-10: A loop prints 60 70 90 90 and a newline.", he: "שורות 9–10: לולאה מדפיסה 60 70 90 90 ושורה חדשה." },
        { en: "Line 12: lower_bound searches 90 by halving and returns an iterator to the first 90.", he: "שורה 12: lower_bound מחפש 90 בחציות ומחזיר iterator ל-90 הראשון." },
        { en: "Line 13: The iterator difference from the vector start gives index 2, printed.", he: "שורה 13: הפרש ה-iterator מתחילת ה-vector נותן אינדקס 2 ומודפס." },
        { en: "Lines 14-15: binary_search checks 70 exists returning true, printed as 1 without boolalpha.", he: "שורות 14–15: binary_search בודק קיום 70 ומחזיר true, מודפס כ-1 כי אין boolalpha." },
        { en: "Lines 16-17: binary_search on missing 55 returns false, printed as 0.", he: "שורות 16–17: binary_search על 55 החסר מחזיר false, מודפס כ-0." },
        { en: "Line 18: main ends.", he: "שורה 18: סוף main." },
      ],
    },
    c: {
      id: "binary-search",
      category: "Sorting & Searching",
      name: "bsearch with Comparators",
      description: { en: "bsearch is generic binary search: a sorted array, count, element size and the same comparator as qsort, returning a pointer to the found element or NULL, in O(log n). The target is passed by address and pointer difference gives the index. With duplicates any match may return.", he: "מה זה? bsearch היא חיפוש בינארי גנרי בספרייה הסטנדרטית: מערך ממוין, כמות, גודל איבר ומשווה כמו של qsort, והיא מחזירה מצביע לאיבר שנמצא או NULL. חיפוש בינארי חוצה טווח ממוין בכל צעד, בעלות O(log n) במקום סריקה O(n). למה זה קיים? כי חיפוש חוזר במערך גדול ממוין לא צריך לסרוק מההתחלה, ו-C צריכה את טריק ה-void* לגנריות. איזו בעיה זה פותר, ומה קורה בלי זה? לולאת חיפוש ידנית לינארית בכל פעם. איך זה עובד? המערך חייב להיות ממוין באותו משווה בדיוק, והיעד מועבר בכתובתו כי המשווה מקבל מצביעים. הפרש מצביעים מהבסיס נותן אינדקס. מה הייחוד והמלכודת? עם כפילויות מוחזר איבר כלשהו מהן, ומשווה עם חיסור עלול לגלוש. מתי כן ומתי לא? bsearch למערך ממוין יציב ב-C; לטבלת מפתח-ערך משתנה בנו טבלת גיבוב או השתמשו בספרייה." },
      code: `#include <stdio.h>
#include <stdlib.h>

static int cmp_int(const void *a, const void *b) {
    int x = *(const int *)a, y = *(const int *)b;
    return (x > y) - (x < y);
}

int main(void) {
    int scores[] = {90, 70, 90, 60};
    qsort(scores, 4, sizeof(int), cmp_int);
    for (int i = 0; i < 4; i++) printf("%d ", scores[i]);
    printf("\n");

    int target = 70;
    int *found = bsearch(&target, scores, 4, sizeof(int), cmp_int);
    printf("70 at index: %ld\n", found ? found - scores : -1L);
    target = 55;
    found = bsearch(&target, scores, 4, sizeof(int), cmp_int);
    printf("55 found: %s\n", found ? "yes" : "no");
    return 0;
}`,
      output: `60 70 90 90 
70 at index: 1
55 found: no`,
      steps: [
        { en: "Lines 1-2: Including stdio and stdlib for qsort and bsearch.", he: "שורות 1–2: ייבוא stdio ו-stdlib ל-qsort ו-bsearch." },
        { en: "Lines 4-7: The cmp_int comparator: reading two numbers and returning negative, zero or positive without overflowing subtraction.", he: "שורות 4–7: משווה cmp_int: קורא שני מספרים ומחזיר שלילי, אפס או חיובי בלי חיסור שעלול לגלוש." },
        { en: "Line 9: main begins.", he: "שורה 9: תחילת main." },
        { en: "Line 10: An unsorted scores array.", he: "שורה 10: מערך ציונים לא ממוין." },
        { en: "Line 11: qsort sorts ascending by cmp_int: a condition for binary search with the same comparator.", he: "שורה 11: qsort ממיין עולה לפי cmp_int: תנאי לחיפוש בינארי באותו משווה." },
        { en: "Lines 12-13: A loop prints 60 70 90 90 and a newline.", he: "שורות 12–13: לולאה מדפיסה 60 70 90 90 ושורה חדשה." },
        { en: "Line 15: target is 70 and will be passed by address, because the comparator takes pointers.", he: "שורה 15: target הוא 70 ויועבר בכתובתו, כי המשווה מקבל מצביעים." },
        { en: "Line 16: bsearch searches by halving and returns a pointer to the 70 element.", he: "שורה 16: bsearch מחפש בחציות ומחזיר מצביע לאיבר 70 במערך." },
        { en: "Line 17: Pointer difference from the array base gives index 1, or -1 if NULL; 1 is printed.", he: "שורה 17: הפרש המצביע מבסיס המערך נותן אינדקס 1, או -1 אם NULL. מודפס 1." },
        { en: "Line 18: Changing target to missing 55.", he: "שורה 18: שינוי target ל-55 החסר." },
        { en: "Line 19: bsearch on 55 returns NULL because the value is absent.", he: "שורה 19: bsearch על 55 מחזיר NULL כי הערך לא במערך." },
        { en: "Line 20: Printing 55 found: no based on whether found is NULL.", he: "שורה 20: הדפסת 55 found: no לפי האם found הוא NULL." },
        { en: "Lines 21-22: Returning 0 and closing main.", he: "שורות 21–22: החזרת 0 וסגירת main." },
      ],
    },
    csharp: {
      id: "binary-search",
      category: "Sorting & Searching",
      name: "List.BinarySearch",
      description: { en: "List.BinarySearch halves a sorted list for O(log n) lookup. The list must be sorted with the same comparer searched. A found value returns its index; a missing value returns the bitwise complement of the insertion point, decoded with ~result, useful for ordered Insert.", he: "מה זה? BinarySearch על List מחפש ערך ברשימה ממוינת בחצייה חוזרת, בעלות O(log n) במקום סריקה O(n) של IndexOf. למה זה קיים? כי חיפוש חוזר ברשימה גדולה ממוינת לא צריך לסרוק מההתחלה בכל פעם. איזו בעיה זה פותר, ומה קורה בלי זה? כל חיפוש היה לינארי. איך זה עובד? הרשימה חייבת להיות ממוינת באותו סדר ובאותו משווה שבו מחפשים. אם נמצא מוחזר אינדקס, עם כפילויות אינדקס כלשהו מהן. אם חסר מוחזר המשלים הביטי של נקודת ההכנסה, ומפענחים עם ~ על התוצאה. מה הייחוד? הקידוד השלילי מבחין בין נמצא באינדקס 0 לבין חסר עם נקודת הכנסה 0, ונקודת ההכנסה שימושית להכנסה מסודרת עם Insert. מתי כן ומתי לא? BinarySearch לרשימה ממוינת יציבה עם חיפושים חוזרים; Dictionary למפתח-ערך, ורשימה שמשתנה תכופות מאבדת את יתרון המיון." },
      code: `using System;
using System.Collections.Generic;

class Program
{
    static void Main()
    {
        var scores = new List<int> { 90, 70, 90, 60 };
        scores.Sort();
        Console.WriteLine(string.Join(", ", scores));
        Console.WriteLine("index of 70: " + scores.BinarySearch(70));
        int missing = scores.BinarySearch(55);
        Console.WriteLine("55 absent, insertion point: " + ~missing);
    }
}`,
      output: `60, 70, 90, 90
index of 70: 1
55 absent, insertion point: 0`,
      steps: [
        { en: "Lines 1-2: Importing System and System.Collections.Generic for List.", he: "שורות 1–2: ייבוא System ו-System.Collections.Generic ל-List." },
        { en: "Lines 4-6: The Program class and Main entry point.", he: "שורות 4–6: הגדרת Program ותחילת Main." },
        { en: "Line 8: An unsorted scores list.", he: "שורה 8: רשימת ציונים לא ממוינת." },
        { en: "Line 9: Sort sorts ascending in place: a condition for binary search.", he: "שורה 9: Sort ממיין עולה במקום: תנאי לחיפוש בינארי." },
        { en: "Line 10: Printing 60, 70, 90, 90.", he: "שורה 10: הדפסת 60, 70, 90, 90." },
        { en: "Line 11: BinarySearch looks up 70 by halving and returns index 1.", he: "שורה 11: BinarySearch מחפש 70 בחציות ומחזיר אינדקס 1." },
        { en: "Line 12: Searching missing 55 returns an encoded negative value stored in missing.", he: "שורה 12: חיפוש 55 החסר מחזיר ערך שלילי מקודד, נשמר ב-missing." },
        { en: "Line 13: Decoding with ~missing gives insertion point 0, because 55 belongs before 60.", he: "שורה 13: פענוח עם ~missing נותן נקודת הכנסה 0, כי 55 שייך לפני 60." },
        { en: "Lines 14-15: Main and Program close.", he: "שורות 14–15: סגירת Main ו-Program." },
      ],
    },
  },
];

/** Advanced operations grouped by language id, ready to merge in all.ts. */
export const advancedOperationsByLanguage: Record<string, Operation[]> = {};

for (const topic of advancedTopics) {
  for (const [langId, operation] of Object.entries(topic)) {
    (advancedOperationsByLanguage[langId] ??= []).push(operation);
  }
}

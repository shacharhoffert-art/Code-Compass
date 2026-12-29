import type { Language, Operation } from "./languages";

export const extraLanguages: Language[] = [
  {
    id: "c",
    name: "C",
    color: "hsl(220, 25%, 42%)",
    icon: "SiC",
    description: { en: "C is an old language close to the hardware: pointers, manual memory and almost no protective layer. Operating systems, drivers and embedded systems, small computers inside devices, are written in it, and most other languages are built on top of it. It is small and syntactically simple, but every memory mistake is the programmer's responsibility. Learn it to understand how a computer really works.", he: "C היא שפה ותיקה וקרובה לחומרה: מצביעים, זיכרון ידני וכמעט שום שכבת הגנה. מערכות הפעלה, מנהלי התקנים ומערכות משובצות, מחשבים קטנים בתוך מכשירים, כתובים בה, ורוב השפות האחרות בנויות מעליה. היא קטנה ופשוטה ללימוד תחבירית, אבל כל טעות זיכרון היא באחריות המתכנת. לומדים אותה כדי להבין איך מחשב באמת עובד." },
    tagline: { en: "Close to the Metal.", he: "קרובה לחומרה." },
    operations: [
      {
        id: "output-print",
        category: "Output",
        name: "Print",
        description: { en: "printf prints formatted text to the console, the output window. C has no simple print like Python; printf takes a template with placeholders: %s for text, %d for an integer, %.2f for a decimal with two digits after the point, and \\n for a newline. Values follow the template in order, and the compiler, which translates code before running, does not always check that types match the placeholders, so a mistake can print garbage or crash. #include <stdio.h> brings in the input/output definitions; without it the compiler does not know printf. char *name is a pointer, a memory address, to the start of text. C gives full control and closeness to hardware, but also full responsibility. Use printf for formatted output; do not forget \\n when you need a new line, printf does not break lines by itself.", he: "printf מדפיס טקסט מעוצב לקונסול, חלון הפלט. ב-C אין פקודת הדפסה פשוטה כמו print ב-Python; printf מקבלת תבנית טקסט עם מצייני מקום: %s לטקסט, %d למספר שלם, %.2f למספר עשרוני עם שתי ספרות אחרי הנקודה, ו-\\n לירידת שורה. הערכים באים אחרי התבנית לפי הסדר, והמהדר, שמתרגם את הקוד לפני הרצה, לא תמיד בודק שהטיפוסים מתאימים למציינים, אז טעות כאן עלולה להדפיס זבל או לקרוס. #include <stdio.h> מביא את הגדרות הקלט והפלט, בלעדיו המהדר לא מכיר את printf. char *name הוא מצביע, כתובת בזיכרון, לתחילת טקסט. הייחוד ב-C: שליטה מלאה וקרבה לחומרה, אבל גם אחריות מלאה. משתמשים ב-printf לפלט מעוצב; לא שוכחים \\n כשצריך שורה חדשה, כי printf לא יורדת שורה לבד." },
        code: `#include <stdio.h>

int main(void) {
    printf("Hello, World!\\n");

    char *name = "Alice";
    int age = 30;
    printf("Name: %s, Age: %d\\n", name, age);

    // Format specifiers control how values print
    printf("Pi = %.2f\\n", 3.14159);
    printf("A");
    printf("B\\n");
    return 0;
}`,
        steps: [
          { en: "Line 1: includes stdio.h for printf.", he: "שורה 1: #include <stdio.h> מביא את printf ואת שאר פונקציות הקלט והפלט." },
          { en: "Line 3: main with no parameters.", he: "שורה 3: int main(void) נקודת ההתחלה; void אומר שאין פרמטרים." },
          { en: "Line 4: prints Hello, World! and a newline.", he: "שורה 4: printf(\"Hello, World!\\n\") מדפיס ויורד שורה בזכות \\n." },
          { en: "Lines 6-7: name points at Alice, age is 30.", he: "שורות 6-7: name מצביע לטקסט Alice ו-age הוא 30." },
          { en: "Line 8: fills %s and %d, printing Name: Alice, Age: 30.", he: "שורה 8: התבנית ממלאה %s ב-Alice ו-%d ב-30: Name: Alice, Age: 30." },
          { en: "Line 11: prints Pi = 3.14.", he: "שורה 11: %.2f מדפיס Pi = 3.14, מעוגל לשתי ספרות." },
          { en: "Lines 12-13: A then B with newline gives AB.", he: "שורות 12-13: A בלי ירידת שורה ואז B עם, מתקבל AB בשורה אחת." },
          { en: "Line 14: returns 0.", he: "שורה 14: return 0 מסיים בהצלחה." }
        ],
        output: `Hello, World!
Name: Alice, Age: 30
Pi = 3.14
AB`
      },
      {
        id: "var-decl",
        category: "Variables",
        name: "Variables",
        description: { en: "A variable is a name for a place in memory holding a value. In C you must declare the type, the kind of value and its size in memory: int for integers, double for precise decimals, char for a single character in single quotes, bool for true or false from stdbool.h. There is no built-in text type: a string is an array of characters, char name[] = \"C\", ending with a special \\0 end marker. Without types the compiler does not know how many bytes to allocate or how to interpret them. const makes a variable unchangeable. sizeof returns a size in bytes, and %zu is its printf placeholder. In C you see exactly how much memory everything takes, and it depends on the machine and compiler. Use the type fitting the value; do not store a large number in a char and expect it to fit.", he: "משתנה הוא שם למקום בזיכרון שמחזיק ערך. ב-C חייבים להצהיר על הטיפוס, סוג הערך והגודל שלו בזיכרון: int למספר שלם, double לעשרוני מדויק, char לתו יחיד בגרשיים בודדים, bool לאמת או שקר מספריית stdbool.h. אין טיפוס טקסט מובנה: מחרוזת היא מערך של תווים, char name[] = \"C\", שמסתיים בתו מיוחד \\0 שמסמן סוף. בלי טיפוסים המהדר לא יודע כמה בתים להקצות ואיך לפרש אותם. const הופך משתנה לקבוע. sizeof מחזיר גודל בבתים, ו-%zu הוא המציין לגודל כזה ב-printf. הייחוד ב-C: רואים בדיוק כמה זיכרון כל דבר תופס, וזה תלוי במחשב ובמהדר. משתמשים בטיפוס המתאים לערך; לא שומרים מספר גדול ב-char ומצפים שייכנס." },
        code: `#include <stdio.h>
#include <stdbool.h>

int main(void) {
    int x = 10;
    double pi = 3.14159;
    char grade = 'A';
    bool isActive = true;
    char name[] = "C";       // string = array of chars

    const int MAX = 100;     // cannot be reassigned

    printf("%d %.5f %c\\n", x, pi, grade);
    printf("%s %d\\n", name, isActive);
    printf("sizeof(int) = %zu bytes\\n", sizeof(int));
    return 0;
}`,
        steps: [
          { en: "Lines 1-2: includes for printf and bool.", he: "שורות 1-2: כוללים stdio.h להדפסה ו-stdbool.h בשביל bool, true ו-false." },
          { en: "Lines 5-8: int, double, char and bool variables.", he: "שורות 5-8: x שלם, pi עשרוני, grade תו יחיד A בגרשיים בודדים, isActive אמת." },
          { en: "Line 9: a char array holding C plus a hidden end marker.", he: "שורה 9: char name[] מערך תווים עם הטקסט C ותו סיום נסתר." },
          { en: "Line 11: a const of 100.", he: "שורה 11: const int MAX קבוע 100." },
          { en: "Line 13: prints 10 3.14159 A.", he: "שורה 13: מדפיס 10 3.14159 A לפי המציינים %d, %.5f ו-%c." },
          { en: "Line 14: prints C 1, true as the number 1.", he: "שורה 14: מדפיס C 1, כי true מודפס כמספר 1 עם %d." },
          { en: "Line 15: sizeof(int) prints 4 bytes on a typical machine.", he: "שורה 15: sizeof(int) מדפיס 4 בתים במחשב טיפוסי; במחשב אחר זה יכול להיות שונה." }
        ],
        output: `10 3.14159 A
C 1
sizeof(int) = 4 bytes`
      },
      {
        id: "loop-for",
        category: "Loops",
        name: "For Loop",
        description: { en: "A for loop repeats an action with a counter: start, continuation condition and step in one line. An array in C is a sequence of values in memory with no built-in size knowledge: passing an array to a function gives only a pointer to its start, so length must be tracked separately. Here length is computed as sizeof of the whole array divided by sizeof of one element. const char *colors[] is an array of pointers to constant texts. Without a loop, printing many items would take many lines, and without tracking length you would read past the array end, causing undefined behavior, meaning anything can happen. In C there is no bounds checking; speed comes at the cost of safety. Use a counting for to walk an array; never assume an array knows its length.", he: "לולאת for חוזרת על פעולה עם מונה: התחלה, תנאי המשך וקידום בשורה אחת. מערך ב-C הוא רצף ערכים בזיכרון בלי ידיעת גודל מובנית: כשמעבירים מערך לפונקציה מקבלים רק מצביע לתחילתו, ולכן חייבים לעקוב אחרי האורך בנפרד. כאן מחשבים אורך עם sizeof של כל המערך חלקי sizeof של איבר אחד. const char *colors[] הוא מערך של מצביעים לטקסטים קבועים. בלי לולאה הדפסת הרבה פריטים הייתה הרבה שורות, ובלי מעקב אורך היינו קוראים מעבר לסוף המערך, מה שגורם להתנהגות לא מוגדרת, כלומר כל דבר יכול לקרות. הייחוד ב-C: אין בדיקת גבולות, המהירות באה על חשבון בטיחות. משתמשים ב-for עם מונה למעבר על מערך; לא מניחים שמערך יודע את אורכו." },
        code: `#include <stdio.h>

int main(void) {
    for (int i = 0; i < 4; i++) {
        printf("%d ", i);
    }
    printf("\\n");

    const char *colors[] = {"red", "green", "blue"};
    int count = sizeof(colors) / sizeof(colors[0]);

    for (int i = 0; i < count; i++) {
        printf("%s\\n", colors[i]);
    }
    return 0;
}`,
        steps: [
          { en: "Lines 1-3: include and main.", he: "שורות 1-3: כוללים stdio.h ופותחים main." },
          { en: "Line 4: i runs 0, 1, 2, 3.", he: "שורה 4: for עם i מ-0 כל עוד i קטן מ-4: i הוא 0, 1, 2, 3." },
          { en: "Lines 5-7: prints the numbers then a newline.", he: "שורות 5-7: מדפיסים כל מספר עם רווח, ואז \\n יורד שורה אחרי 0 1 2 3." },
          { en: "Line 9: an array of three text pointers.", he: "שורה 9: colors מערך של שלושה מצביעים לטקסטים red, green, blue." },
          { en: "Line 10: count computes to 3.", he: "שורה 10: count מחושב כגודל כל המערך חלקי גודל מצביע אחד, ונותן 3." },
          { en: "Lines 12-14: prints red, green, blue, each on its own line.", he: "שורות 12-14: לולאה על האינדקסים 0 עד 2 מדפיסה red, green, blue, כל אחד בשורה עם %s." }
        ],
        output: `0 1 2 3 
red
green
blue`
      },
      {
        id: "loop-while",
        category: "Loops",
        name: "While Loop",
        description: { en: "A while loop repeats its body as long as a condition is true. In C a condition is any expression: zero counts as false and any other number as true. It fits when the number of rounds is unknown in advance. The danger is an infinite loop if nothing changes the condition; here i grows each round until it passes 5. total += i adds and stores, and i++ increments by one. Without while you would guess rounds or repeat code. Old C has no native boolean type, so conditions are numbers, and a mistake like = instead of == in a condition assigns instead of comparing; modern compilers warn about it. Use while when ending depends on state; when counting to a known number, for is clearer.", he: "לולאת while חוזרת על גוף כל עוד תנאי נכון. ב-C תנאי הוא כל ביטוי: אפס נחשב שקר וכל מספר אחר אמת. היא מתאימה כשמספר הסיבובים לא ידוע מראש. הסכנה היא לולאה אינסופית אם שום דבר לא משנה את התנאי; כאן i גדל בכל סיבוב עד שהוא עובר את 5. total += i מחבר ושומר, ו-i++ מקדם באחד. בלי while היינו מנחשים סיבובים או חוזרים על קוד. הייחוד ב-C: אין טיפוס boolean מקורי בשפה הישנה, לכן תנאים הם מספרים, וטעות כמו = במקום == בתנאי משנה ערך במקום להשוות, ומהדרים מודרניים מזהירים על זה. משתמשים ב-while כשהסיום תלוי במצב; כשמונים למספר ידוע, for ברורה יותר." },
        code: `#include <stdio.h>

int main(void) {
    int i = 1, total = 0;
    while (i <= 5) {
        total += i;
        i++;
    }
    printf("Sum 1-5 = %d\\n", total);
    return 0;
}`,
        steps: [
          { en: "Lines 1-4: include, main, i=1, total=0.", he: "שורות 1-4: כוללים stdio.h, פותחים main, i מתחיל ב-1 ו-total ב-0." },
          { en: "Line 5: checked before each round.", he: "שורה 5: while (i <= 5) נבדק לפני כל סיבוב." },
          { en: "Line 6: total becomes 1, 3, 6, 10, 15.", he: "שורה 6: total += i; מעקב: 1, 3, 6, 10, 15." },
          { en: "Line 7: i++ advances; without it, infinite loop.", he: "שורה 7: i++ מקדם; בלעדיו לולאה אינסופית." },
          { en: "Lines 9-10: prints Sum 1-5 = 15 and finishes.", he: "שורות 9-10: כש-i הוא 6 מדפיסים Sum 1-5 = 15 ומסיימים." }
        ],
        output: `Sum 1-5 = 15`
      },
      {
        id: "func-decl",
        category: "Functions",
        name: "Functions",
        description: { en: "A function is a named piece of code you can run again with different inputs; the type before the name is the kind of value returned, and void means nothing is returned. A prototype is an early declaration of the function's name and types, so it can be called before its definition appears in the file; the compiler reads top to bottom and must know a name before use. Without functions the same calculation is copied everywhere. const char *name says the function receives text and will not change it. Without a prototype, calling a not-yet-defined function is an error in modern compilers. In C there is no overloading and no default values; each function has exactly one signature. Use prototypes in a header file when several files share functions; do not define a function inside a function, C does not support it.", he: "פונקציה היא קטע קוד עם שם שאפשר להריץ שוב עם קלטים שונים; הטיפוס לפני השם הוא סוג הערך המוחזר, ו-void אומר שלא מוחזר כלום. אב-טיפוס (prototype) הוא הצהרה מוקדמת על שם הפונקציה והטיפוסים שלה, כדי שאפשר יהיה לקרוא לה לפני שהגדרתה מופיעה בקובץ; המהדר קורא מלמעלה למטה וחייב להכיר שם לפני שימוש. בלי פונקציות אותו חישוב מועתק בכל מקום. const char *name אומר שהפונקציה מקבלת טקסט ולא תשנה אותו. בלי אב-טיפוס, קריאה לפונקציה שטרם הוגדרה היא שגיאה במהדרים מודרניים. הייחוד ב-C: אין העמסה ואין ערכי ברירת מחדל; כל פונקציה חתימה אחת בלבד. משתמשים באב-טיפוסים בקובץ כותרת כשכמה קבצים חולקים פונקציות; לא מגדירים פונקציה בתוך פונקציה, C לא תומכת בזה." },
        code: `#include <stdio.h>

// Prototype: declares the function before use
int power(int base, int exp);

void greet(const char *name) {
    printf("Hello, %s!\\n", name);
}

int power(int base, int exp) {
    int result = 1;
    for (int i = 0; i < exp; i++) {
        result *= base;
    }
    return result;
}

int main(void) {
    greet("Alice");
    printf("%d\\n", power(2, 10));
    return 0;
}`,
        steps: [
          { en: "Line 1: includes stdio.h.", he: "שורה 1: כוללים stdio.h." },
          { en: "Line 4: the prototype of power, no body yet.", he: "שורה 4: אב-טיפוס של power: מחזירה int ומקבלת שני int, בלי גוף עדיין." },
          { en: "Lines 6-8: greet prints a greeting and returns nothing.", he: "שורות 6-8: greet מקבלת טקסט קבוע ומדפיסה ברכה; void כי לא מחזירה ערך." },
          { en: "Lines 10-16: power multiplies result by base exp times and returns it.", he: "שורות 10-16: הגדרת power: result מוכפל ב-base בכל סיבוב, exp פעמים, ומוחזר." },
          { en: "Lines 18-21: main prints Hello, Alice! and 1024.", he: "שורות 18-21: main קורא ל-greet עם Alice, מדפיס power(2, 10) שהוא 1024, ומסיים." }
        ],
        output: `Hello, Alice!
1024`
      },
      {
        id: "cond-if",
        category: "Conditionals",
        name: "Conditionals",
        description: { en: "A conditional lets a program choose an action based on the situation: if checks, else if another only if the previous failed, else catches the rest, checking top to bottom until the first match. grade is a pointer to constant text, so you change which text it points at, not the text itself. The ternary operator, question mark and colon, picks between two values in one line. switch picks a branch by an integer value: case is a value, break exits, and without break execution falls through to the next branch, here on purpose so 0 and 6 share code. default catches the rest. Without conditionals the program always does the same thing. In C a condition is a number, zero false and the rest true, so = instead of == in a condition is a classic bug. Use if for ranges and switch for fixed values; do not forget break unintentionally.", he: "תנאי מאפשר לבחור פעולה לפי מצב: if בודק, else if נוסף רק אם הקודם נכשל, else תופס את השאר, ובודקים מלמעלה למטה עד ההתאמה הראשונה. grade הוא מצביע לטקסט קבוע, אז משנים לאיזה טקסט הוא מצביע ולא את הטקסט עצמו. אופרטור ternary, סימן שאלה ונקודתיים, בוחר בין שני ערכים בשורה אחת. switch בוחר ענף לפי ערך שלם: case הוא ערך, break יוצא, ובלי break הביצוע נופל לענף הבא, כאן בכוונה כדי ש-0 ו-6 יחלקו קוד. default תופס את השאר. בלי תנאים התוכנית תמיד עושה אותו דבר. הייחוד ב-C: תנאי הוא מספר, אפס שקר והשאר אמת, אז = במקום == בתנאי הוא באג קלאסי. משתמשים ב-if לטווחים וב-switch לערכים קבועים; לא שוכחים break בלי כוונה." },
        code: `#include <stdio.h>

int main(void) {
    int score = 75;
    const char *grade;

    if (score >= 90)      grade = "A";
    else if (score >= 80) grade = "B";
    else if (score >= 70) grade = "C";
    else                  grade = "F";

    printf("Grade: %s\\n", grade);
    printf("%s\\n", score >= 70 ? "Pass" : "Fail");

    int day = 1;
    switch (day) {
        case 0:
        case 6:
            printf("Weekend\\n");
            break;
        default:
            printf("Weekday\\n");
    }
    return 0;
}`,
        steps: [
          { en: "Lines 1-5: score is 75, grade not yet assigned.", he: "שורות 1-5: כוללים, main, score הוא 75 ו-grade מצביע שטרם הוצמד." },
          { en: "Lines 7-8: both checks fail.", he: "שורות 7-8: 75 >= 90 ו-75 >= 80 נכשלים." },
          { en: "Line 9: grade points at C.", he: "שורה 9: 75 >= 70 נכון, grade מצביע לטקסט C." },
          { en: "Line 12: prints Grade: C.", he: "שורה 12: מדפיס Grade: C עם %s." },
          { en: "Line 13: the ternary prints Pass.", he: "שורה 13: ternary בוחר Pass כי 75 >= 70 ומדפיס Pass." },
          { en: "Lines 15-24: day=1 hits default, printing Weekday.", he: "שורות 15-24: switch על day שהוא 1 נופל ל-default ומדפיס Weekday; אילו היה 0 או 6 היה נדפס Weekend." }
        ],
        output: `Grade: C
Pass
Weekday`
      },
      {
        id: "arr-decl",
        category: "Arrays",
        name: "Arrays",
        description: { en: "An array in C is a sequence of values of one type in contiguous memory, of fixed size set at creation. The index, the position, starts at 0, and nums[i] accesses an element. The array does not know its length when passed onward, so length is computed as sizeof of the whole divided by sizeof of one element, which works only where the array was defined. Without an array you would create a variable per value and could not loop over them. There is no bounds checking: writing nums[10] in a five-element array overwrites other memory silently. In C arrays and pointers are tightly linked; the array name behaves as a pointer to the first element. Use an array for a known fixed size; for a size changing at runtime you need dynamic allocation with malloc.", he: "מערך ב-C הוא רצף ערכים מאותו טיפוס בזיכרון רציף, בגודל קבוע שנקבע ביצירה. האינדקס, המיקום, מתחיל ב-0, ו-nums[i] ניגש לאיבר. המערך לא יודע את אורכו כשמעבירים אותו הלאה, אז מחשבים אורך עם sizeof של הכול חלקי sizeof של איבר, וזה עובד רק במקום שבו המערך הוגדר. בלי מערך היינו יוצרים משתנה לכל ערך ולא יכולים לעבור בלולאה. אין בדיקת גבולות: כתיבה ל-nums[10] במערך של חמישה תדרוס זיכרון אחר בלי אזהרה. הייחוד ב-C: מערך ומצביע קשורים הדוק, שם המערך מתנהג כמצביע לאיבר הראשון. משתמשים במערך לגודל קבוע ידוע; לגודל שמשתנה בזמן ריצה צריך הקצאה דינמית עם malloc." },
        code: `#include <stdio.h>

int main(void) {
    int nums[] = {3, 1, 4, 1, 5};
    int length = sizeof(nums) / sizeof(nums[0]);

    nums[0] = 30;   // modify by index

    int sum = 0;
    for (int i = 0; i < length; i++) {
        printf("%d ", nums[i]);
        sum += nums[i];
    }
    printf("\\nLength: %d, Sum: %d\\n", length, sum);
    return 0;
}`,
        steps: [
          { en: "Lines 1-4: nums holds five numbers.", he: "שורות 1-4: כוללים, main, ו-nums מערך של חמישה מספרים: 3, 1, 4, 1, 5." },
          { en: "Line 5: length computes to 5.", he: "שורה 5: length מחושב מ-sizeof ונותן 5." },
          { en: "Line 7: first element becomes 30.", he: "שורה 7: nums[0] = 30 מחליף את האיבר הראשון: המערך עכשיו 30, 1, 4, 1, 5." },
          { en: "Lines 9-13: prints each element; sum trace 30, 31, 35, 36, 41.", he: "שורות 9-13: לולאה מדפיסה כל איבר ומחברת ל-sum; מעקב סכום: 30, 31, 35, 36, 41." },
          { en: "Lines 14-15: prints Length: 5, Sum: 41.", he: "שורות 14-15: מדפיסים Length: 5, Sum: 41 ומסיימים." }
        ],
        output: `30 1 4 1 5 
Length: 5, Sum: 41`
      },
      {
        id: "str-ops",
        category: "Strings",
        name: "Strings",
        description: { en: "A string in C is a character array ending with a \\0 end marker. There is no text type and no methods; you use functions from string.h: strcat appends text, strlen counts characters up to the \\0, strcpy copies, and strcmp compares, returning 0 when texts are equal. A buffer is a fixed-size array holding text, here 32 characters, and writing past its size overwrites memory, a classic source of bugs and security holes. Without these functions you would write character-by-character loops for every operation. In C responsibility for buffer size is entirely the programmer's. Use safer variants like strncat and snprintf that limit length; never strcat into a small buffer without checking room.", he: "מחרוזת ב-C היא מערך תווים שמסתיים בתו \\0, סימן סוף נסתר. אין טיפוס טקסט ואין שיטות; משתמשים בפונקציות מספריית string.h: strcat מוסיף טקסט בסוף, strlen סופר תווים עד ה-\\0, strcpy מעתיק, ו-strcmp משווה ומחזיר 0 כשהטקסטים שווים. מאגר (buffer) הוא מערך בגודל קבוע ששומרים בו טקסט, כאן 32 תווים, ואם כותבים מעבר לגודל דורסים זיכרון, וזה מקור קלאסי לבאגים ולפרצות אבטחה. בלי הפונקציות האלה היינו כותבים לולאות תו-תו לכל פעולה. הייחוד ב-C: האחריות על גודל המאגר כולה על המתכנת. משתמשים בגרסאות בטוחות כמו strncat ו-snprintf שמגבילות אורך; לא משתמשים ב-strcat על מאגר קטן בלי לבדוק מקום." },
        code: `#include <stdio.h>
#include <string.h>

int main(void) {
    char s[32] = "Hello, ";
    strcat(s, "World!");          // append
    printf("%s\\n", s);
    printf("Length: %zu\\n", strlen(s));

    char copy[32];
    strcpy(copy, s);              // copy into another buffer
    printf("Equal: %d\\n", strcmp(s, copy) == 0);
    printf("First char: %c\\n", s[0]);
    return 0;
}`,
        steps: [
          { en: "Lines 1-5: s is a 32-char buffer holding Hello, plus space.", he: "שורות 1-5: כוללים stdio.h ו-string.h, פותחים main, ו-s מאגר של 32 תווים עם Hello, ורווח." },
          { en: "Line 6: strcat appends World!", he: "שורה 6: strcat מוסיף World! בסוף, s עכשיו Hello, World!" },
          { en: "Line 7: prints Hello, World!", he: "שורה 7: מדפיס Hello, World!" },
          { en: "Line 8: strlen counts 13, printing Length: 13.", he: "שורה 8: strlen סופר 13 תווים, בלי תו הסיום, ומדפיס Length: 13." },
          { en: "Lines 10-11: strcpy copies s into copy.", he: "שורות 10-11: copy מאגר נוסף ו-strcpy מעתיק אליו את s." },
          { en: "Line 12: strcmp returns 0 for equal, printing Equal: 1.", he: "שורה 12: strcmp מחזיר 0 כשהטקסטים שווים, אז ההשוואה ל-0 נכונה ונדפס Equal: 1." },
          { en: "Lines 13-14: s[0] is H, printed with %c.", he: "שורות 13-14: s[0] הוא התו הראשון H, נדפס עם %c, ומסיימים." }
        ],
        output: `Hello, World!
Length: 13
Equal: 1
First char: H`
      },
      {
        id: "class-decl",
        category: "Classes",
        name: "Structs",
        description: { en: "A struct groups several related fields under one name, like an animal card with name and sound. C has no classes and no methods inside a struct; operations are external functions receiving a pointer to the struct. typedef gives the struct a short name, Animal instead of struct Animal every time. The arrow -> accesses a field through a pointer, and & gives the struct's address so it can be passed without copying. const says the function will not change the animal. Without a struct you would pass name and sound as separate variables to every function, and with many animals that gets messy. In C a struct is only data, behavior lives outside, and this is the basis from which C++ classes grew. Use a struct to group related data; do not expect inheritance or hidden fields from it.", he: "מבנה (struct) מקבץ כמה שדות קשורים תחת שם אחד, כמו כרטיס של חיה עם שם וקול. ב-C אין מחלקות ואין שיטות בתוך מבנה; הפעולות הן פונקציות חיצוניות שמקבלות מצביע למבנה. typedef נותן למבנה שם קצר, Animal במקום struct Animal בכל פעם. החץ -> ניגש לשדה דרך מצביע, ו-& נותן את כתובת המבנה כדי להעביר אותו בלי להעתיק. const אומר שהפונקציה לא תשנה את החיה. בלי מבנה היינו מעבירים שם וקול כמשתנים נפרדים לכל פונקציה, ועם הרבה חיות זה מתבלגן. הייחוד ב-C: מבנה הוא רק נתונים, ההתנהגות בחוץ, וזה הבסיס שממנו צמחו מחלקות ב-C++. משתמשים במבנה לקבץ נתונים קשורים; לא מצפים ממנו לירושה או להסתרת שדות." },
        code: `#include <stdio.h>
#include <string.h>

typedef struct {
    char name[32];
    char sound[16];
} Animal;

void speak(const Animal *a) {
    printf("%s says %s!\\n", a->name, a->sound);
}

int main(void) {
    Animal dog;
    strcpy(dog.name, "Rex");
    strcpy(dog.sound, "Woof");

    Animal cat = {"Whiskers", "Meow"};

    speak(&dog);   // pass by pointer with &
    speak(&cat);
    return 0;
}`,
        steps: [
          { en: "Lines 1-2: includes for printf and strcpy.", he: "שורות 1-2: כוללים stdio.h ו-string.h בשביל strcpy." },
          { en: "Lines 4-7: Animal has name and sound fields.", he: "שורות 4-7: typedef struct Animal עם שדה name של 32 תווים ושדה sound של 16." },
          { en: "Lines 9-11: speak prints name and sound via ->.", he: "שורות 9-11: speak מקבלת מצביע קבוע לחיה ומדפיסה שם וקול בעזרת ->." },
          { en: "Lines 13-16: dog is filled with Rex and Woof via strcpy.", he: "שורות 13-16: dog מוגדר וממולא עם strcpy: Rex ו-Woof, כי אי אפשר להצמיד טקסט למערך בהשמה רגילה." },
          { en: "Line 18: cat initialized in one line.", he: "שורה 18: cat מאותחל בשורה אחת עם Whiskers ו-Meow לפי סדר השדות." },
          { en: "Lines 20-21: prints Rex says Woof! and Whiskers says Meow!", he: "שורות 20-21: speak(&dog) ו-speak(&cat) מעבירים כתובות ומדפיסים Rex says Woof! ואז Whiskers says Meow!" }
        ],
        output: `Rex says Woof!
Whiskers says Meow!`
      },
      {
        id: "advanced-memory",
        category: "Advanced",
        name: "Pointers & Dynamic Memory",
        description: { en: "A pointer holds a memory address, where a value lives. & gives a variable's address and * reads or writes the value at that address. Dynamic memory is memory requested at runtime when size is not known ahead: malloc allocates a block on the heap, the free memory area, and returns a pointer to it or NULL on failure. Every malloc needs a matching free, otherwise memory leaks until the program ends; double free or use after free are serious bugs. Without dynamic allocation every size must be known at compile time. In C memory management is fully manual, fast and predictable, but every mistake is the programmer's. Use malloc when size depends on input; never forget the NULL check, and do not use a pointer after free, reset it to NULL.", he: "מצביע (pointer) שומר כתובת בזיכרון, המקום שבו ערך נמצא. & נותן כתובת של משתנה ו-* קורא או כותב את הערך שבכתובת. זיכרון דינמי הוא זיכרון שמבקשים בזמן ריצה, כשגודל לא ידוע מראש: malloc מקצה בלוק בערימה (heap), אזור הזיכרון החופשי, ומחזיר מצביע אליו או NULL אם נכשל. כל malloc חייב free תואם, אחרת הזיכרון דולף עד סוף התוכנית; free כפול או שימוש אחרי free הם באגים חמורים. בלי הקצאה דינמית כל גודל חייב להיות ידוע בזמן הידור. הייחוד ב-C: ניהול זיכרון ידני מלא, מהיר וצפוי, אבל כל טעות היא של המתכנת. משתמשים ב-malloc כשגודל תלוי בקלט; לא שוכחים לבדוק NULL ולא משתמשים במצביע אחרי free, מאפסים אותו ל-NULL." },
        code: `#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int x = 42;
    int *ptr = &x;               // ptr holds the address of x
    printf("Value: %d\\n", *ptr);
    *ptr = 100;                  // change x through the pointer
    printf("x is now: %d\\n", x);

    // Dynamic array, sized at runtime
    int n = 4;
    int *arr = malloc(n * sizeof(int));
    if (arr == NULL) return 1;   // allocation failed

    for (int i = 0; i < n; i++) arr[i] = (i + 1) * (i + 1);
    for (int i = 0; i < n; i++) printf("%d ", arr[i]);
    printf("\\n");

    free(arr);                   // every malloc needs a free
    arr = NULL;
    return 0;
}`,
        steps: [
          { en: "Lines 1-5: includes and x=42.", he: "שורות 1-5: כוללים stdio.h ו-stdlib.h בשביל malloc ו-free, פותחים main, x הוא 42." },
          { en: "Line 6: ptr holds the address of x.", he: "שורה 6: ptr שומר את כתובת x בעזרת &." },
          { en: "Line 7: *ptr prints Value: 42.", he: "שורה 7: *ptr קורא את הערך ומדפיס Value: 42." },
          { en: "Lines 8-9: writing through ptr changes x to 100.", he: "שורות 8-9: *ptr = 100 כותב דרך המצביע, אז x עצמו משתנה ונדפס x is now: 100." },
          { en: "Lines 12-13: malloc allocates room for four ints.", he: "שורות 12-13: n הוא 4 ו-malloc מקצה מקום לארבעה int בערימה." },
          { en: "Line 14: NULL check exits with error code 1.", he: "שורה 14: אם ההקצאה נכשלה arr הוא NULL ויוצאים עם קוד שגיאה 1." },
          { en: "Line 16: fills the array with squares 1, 4, 9, 16.", he: "שורה 16: ממלאים את המערך בריבועים: 1, 4, 9, 16, בעזרת arr[i] כמו מערך רגיל." },
          { en: "Lines 17-18: prints 1 4 9 16.", he: "שורות 17-18: מדפיסים 1 4 9 16 ויורדים שורה." },
          { en: "Lines 20-22: free releases memory and arr is reset to NULL.", he: "שורות 20-22: free משחרר את הזיכרון, arr מאופס ל-NULL כדי לא להשתמש בו בטעות, ומסיימים." }
        ],
        output: `Value: 42
x is now: 100
1 4 9 16`
      },
      {
        id: "input-basic",
        category: "Input",
        name: "User Input",
        description: { en: "User input in C arrives from the keyboard as text, and the program must interpret it. fgets reads a whole line into a buffer, a fixed-size character array, stopping before overflow, so it is safe. stdin is the standard input stream. fgets also keeps the trailing newline \\n, so it is removed: strcspn finds the \\n position and it is replaced with the \\0 end marker. scanf with %d reads a number and receives an address, &age, to write into the variable; it returns how many values were read, and checking that return is how you know the user typed a number at all. Without checking, bad input leaves a variable uninitialized. In C there is no simple safe built-in input; everything is manual. Use fgets for lines and check every scanf; never use the old gets, it does not check size and is dangerous.", he: "קלט מהמשתמש ב-C מגיע מהמקלדת כטקסט, והתוכנית צריכה לפרש אותו. fgets קורא שורה שלמה לתוך מאגר, מערך תווים בגודל קבוע, ועוצר לפני חריגה מהגודל, ולכן הוא בטוח. stdin הוא זרם הקלט הסטנדרטי. fgets שומר גם את תו ירידת השורה \\n בסוף, אז מסירים אותו: strcspn מוצא את מיקום ה-\\n ומחליפים אותו בתו סיום \\0. scanf עם %d קורא מספר ומקבל כתובת, &age, כדי לכתוב לתוך המשתנה; הוא מחזיר כמה ערכים נקראו, ובדיקת החזרה היא הדרך לדעת אם המשתמש הקליד מספר בכלל. בלי בדיקה, קלט שגוי משאיר משתנה לא מאותחל. הייחוד ב-C: אין קלט בטוח ופשוט מובנה, הכול ידני. משתמשים ב-fgets לשורות ובודקים כל scanf; לא משתמשים ב-gets הישן, הוא לא בודק גודל ומסוכן." },
        code: `#include <stdio.h>
#include <string.h>

int main(void) {
    char name[64];
    int age;

    printf("Your name: ");
    fgets(name, sizeof(name), stdin);
    name[strcspn(name, "\\n")] = '\\0';  // strip trailing newline

    printf("Your age: ");
    if (scanf("%d", &age) != 1) {
        printf("That is not a number.\\n");
        return 1;
    }

    printf("Hello, %s! Next year you will be %d.\\n", name, age + 1);
    return 0;
}`,
        steps: [
          { en: "Lines 1-6: a 64-char name buffer and an int age.", he: "שורות 1-6: כוללים, main, מאגר name של 64 תווים ו-age שלם." },
          { en: "Lines 8-9: prompt, then fgets reads a line.", he: "שורות 8-9: מדפיסים בקשה בלי ירידת שורה, ו-fgets קורא שורה שלמה מהמקלדת." },
          { en: "Line 10: strips the trailing newline from the name.", he: "שורה 10: מסירים את \\n מסוף השם כדי שההדפסה לא תישבר." },
          { en: "Lines 12-16: scanf reads age; failure prints an error and exits.", he: "שורות 12-16: מבקשים גיל, scanf קורא מספר לתוך &age; אם לא נקרא ערך אחד, מדפיסים שגיאה ויוצאים עם 1." },
          { en: "Lines 18-19: prints the greeting with age + 1.", he: "שורות 18-19: מדפיסים ברכה עם age + 1, למשל Alice ו-31, ומסיימים." }
        ],
        output: `Your name: Alice
Your age: 30
Hello, Alice! Next year you will be 31.`
      },
      {
        id: "files-read-write",
        category: "Files",
        name: "Read & Write Files",
        description: { en: "A file stores information on disk even after the program closes, unlike variables that vanish. fopen opens a file and returns a FILE pointer, a handle for working with the file, or NULL on failure, such as missing permission. Mode \"w\" creates a new file or erases existing content, and \"r\" opens for reading. fprintf prints into a file like printf to the screen. fclose closes and ensures written data really reached the disk; without closing, data may stay in a buffer and be lost. fgets inside a while loop reads line by line until it returns NULL at end of file. perror prints an error message with the system's reason. In C the same FILE interface works for files, screen and keyboard. Use this to save settings and data; never forget the NULL check and closing every opened file.", he: "קובץ שומר מידע על הדיסק גם אחרי שהתוכנית נסגרת, בניגוד למשתנים שנעלמים. fopen פותח קובץ ומחזיר מצביע FILE, ידית שדרכה עובדים עם הקובץ, או NULL אם נכשל, למשל אין הרשאה. מצב \"w\" יוצר קובץ חדש או מוחק תוכן קיים, ו-\"r\" פותח לקריאה. fprintf מדפיס לתוך קובץ כמו printf למסך. fclose סוגר ומוודא שמה שנכתב באמת הגיע לדיסק; בלי סגירה נתונים עלולים להישאר במאגר ולאבד. fgets בתוך לולאת while קורא שורה שורה עד שהוא מחזיר NULL בסוף הקובץ. perror מדפיס הודעת שגיאה עם הסיבה מהמערכת. הייחוד ב-C: אותו ממשק FILE עובד לקבצים, למסך ולמקלדת. משתמשים בזה לשמירת הגדרות ונתונים; לא שוכחים לבדוק NULL ולסגור כל קובץ שנפתח." },
        code: `#include <stdio.h>

int main(void) {
    FILE *out = fopen("notes.txt", "w");
    if (out == NULL) {
        perror("Could not open file");
        return 1;
    }
    fprintf(out, "First line\\nSecond line\\n");
    fclose(out);

    FILE *in = fopen("notes.txt", "r");
    if (in == NULL) {
        perror("Could not open file");
        return 1;
    }
    char line[128];
    while (fgets(line, sizeof(line), in) != NULL) {
        printf("%s", line);
    }
    fclose(in);
    return 0;
}`,
        steps: [
          { en: "Lines 1-4: opens notes.txt for writing.", he: "שורות 1-4: כוללים stdio.h, פותחים main, ו-fopen פותח notes.txt לכתיבה." },
          { en: "Lines 5-8: on failure perror explains and exits.", he: "שורות 5-8: אם הפתיחה נכשלה, perror מסביר למה ויוצאים עם 1." },
          { en: "Lines 9-10: writes two lines and closes.", he: "שורות 9-10: fprintf כותב שתי שורות לקובץ, ו-fclose סוגר ושומר לדיסק." },
          { en: "Lines 12-16: reopens for reading with a NULL check.", he: "שורות 12-16: פותחים את אותו קובץ לקריאה, שוב עם בדיקת NULL." },
          { en: "Lines 17-20: reads and prints both lines.", he: "שורות 17-20: לולאת fgets קוראת שורה שורה ומדפיסה; כל שורה כבר כוללת \\n, אז printf בלי תוספת. נדפס First line ואז Second line." },
          { en: "Lines 21-22: closes and finishes.", he: "שורות 21-22: סוגרים ומסיימים." }
        ],
        output: `First line
Second line`
      },
      {
        id: "errors-try",
        category: "Error Handling",
        name: "Error Codes & errno",
        description: { en: "C has no exceptions, a mechanism that throws an error to whoever can handle it. Instead functions report failure through their return value, such as -1 or NULL, and the caller must check. When the result itself must come back, you pass a pointer to a result variable, int *result, and the function writes into it and returns a status code. errno is a global variable where the library stores the reason for the last failure, and strerror turns the number into readable text such as No such file or directory. Without checking return values, errors pass silently and the program continues with wrong data. In C error handling is manual and explicit, and easy to forget, so check every call that can fail. Use error codes and errno to report; never ignore the return of fopen or malloc.", he: "ב-C אין חריגות (exceptions), מנגנון שזורק שגיאה למי שיודע לטפל בה. במקום זה פונקציות מדווחות על כישלון בערך החזרה: למשל -1 או NULL, והקורא חייב לבדוק. כשהתוצאה עצמה צריכה לחזור, מעבירים מצביע למשתנה תוצאה, int *result, והפונקציה כותבת לתוכו ומחזירה קוד מצב. errno הוא משתנה גלובלי שהספרייה שמה בו את סיבת הכישלון האחרון, ו-strerror הופך את המספר לטקסט קריא כמו No such file or directory. בלי בדיקת ערכי החזרה שגיאות עוברות בשקט והתוכנית ממשיכה עם נתונים שגויים. הייחוד ב-C: הטיפול בשגיאות ידני ומפורש, וקל לשכוח אותו, ולכן בודקים כל קריאה שיכולה להיכשל. משתמשים בקודי שגיאה וב-errno לדיווח; לא מתעלמים מערך החזרה של fopen או malloc." },
        code: `#include <stdio.h>
#include <errno.h>
#include <string.h>

// Returns -1 on error, like many C library functions
int divide(int a, int b, int *result) {
    if (b == 0) return -1;
    *result = a / b;
    return 0;
}

int main(void) {
    int result;
    if (divide(10, 0, &result) != 0) {
        printf("Error: division by zero\\n");
    }

    FILE *f = fopen("missing.txt", "r");
    if (f == NULL) {
        // errno holds the reason, strerror turns it into text
        printf("fopen failed: %s\\n", strerror(errno));
    }
    return 0;
}`,
        steps: [
          { en: "Lines 1-3: includes for errno and strerror.", he: "שורות 1-3: כוללים stdio.h, errno.h ו-string.h בשביל strerror." },
          { en: "Lines 6-10: divide returns -1 on zero divisor, else writes the result and returns 0.", he: "שורות 6-10: divide: אם b הוא 0 מחזירים -1 בלי לגעת בתוצאה; אחרת כותבים a / b לתוך *result ומחזירים 0." },
          { en: "Lines 12-16: the call fails and prints the error.", he: "שורות 12-16: קוראים divide(10, 0, &result), ההחזרה אינה 0, אז מדפיסים Error: division by zero." },
          { en: "Lines 18-22: fopen fails and strerror explains why.", he: "שורות 18-22: fopen על קובץ חסר מחזיר NULL, ו-strerror(errno) מדפיס fopen failed: No such file or directory." },
          { en: "Line 23: finishes without crashing.", he: "שורה 23: return 0 מסיים; התוכנית טיפלה בשגיאות ולא קרסה." }
        ],
        output: `Error: division by zero
fopen failed: No such file or directory`
      },
      {
        id: "sort-search",
        category: "Sorting & Searching",
        name: "Sorting & Searching",
        description: { en: "Sorting arranges values in order, and binary search finds a value in a sorted array by halving the search range each step, far faster than scanning one by one. qsort and bsearch from the standard library work on any type, because they receive generic void* pointers, an element size, and a comparison function the programmer writes. The comparison receives addresses of two elements and returns negative if the first is smaller, positive if larger, and zero if equal. The cast (const int *)a tells the compiler to interpret the generic address as a pointer to int. Without qsort you would write a sorting algorithm yourself and risk bugs. In C genericity comes without templates, through pointers and element size, with no type checking. Use qsort to sort and bsearch only on a sorted array; do not subtract in the comparison like x - y, it can overflow.", he: "מיון הוא סידור ערכים לפי סדר, וחיפוש בינארי מוצא ערך במערך ממוין על ידי חציית טווח החיפוש בכל צעד, מהיר בהרבה מסריקה אחד-אחד. qsort ו-bsearch מהספרייה הסטנדרטית עובדים על כל טיפוס, כי הם מקבלים מצביעים כלליים void*, גודל איבר, ופונקציית השוואה שהמתכנת כותב. פונקציית ההשוואה מקבלת כתובות של שני איברים ומחזירה מספר שלילי אם הראשון קטן, חיובי אם גדול, ואפס אם שווים. ההמרה (const int *)a אומרת למהדר לפרש את הכתובת הכללית כמצביע ל-int. בלי qsort היינו כותבים אלגוריתם מיון לבד ומסתכנים בבאגים. הייחוד ב-C: גנריות בלי תבניות, דרך מצביעים וגודל איבר, בלי בדיקת טיפוסים. משתמשים ב-qsort למיון וב-bsearch רק על מערך ממוין; לא מחסרים מספרים בהשוואה כמו x - y כי זה עלול לגלוש." },
        code: `#include <stdio.h>
#include <stdlib.h>

// Comparator: negative if a < b, positive if a > b
int compareInts(const void *a, const void *b) {
    int x = *(const int *)a;
    int y = *(const int *)b;
    return (x > y) - (x < y);
}

int main(void) {
    int nums[] = {3, 1, 4, 1, 5, 9, 2, 6};
    int n = sizeof(nums) / sizeof(nums[0]);

    qsort(nums, n, sizeof(int), compareInts);
    for (int i = 0; i < n; i++) printf("%d ", nums[i]);
    printf("\\n");

    int key = 5;
    int *found = bsearch(&key, nums, n, sizeof(int), compareInts);
    printf("Found %d at index %ld\\n", key, found - nums);
    return 0;
}`,
        steps: [
          { en: "Lines 1-2: includes for qsort and bsearch.", he: "שורות 1-2: כוללים stdio.h ו-stdlib.h בשביל qsort ו-bsearch." },
          { en: "Lines 5-9: the comparator returns -1, 0 or 1 safely.", he: "שורות 5-9: compareInts ממיר את הכתובות הכלליות ל-int ומחזיר (x > y) - (x < y), כלומר -1, 0 או 1 בלי סכנת גלישה." },
          { en: "Lines 11-13: an unsorted array of length 8.", he: "שורות 11-13: nums מערך לא ממוין ו-n האורך 8 מ-sizeof." },
          { en: "Lines 15-17: qsort sorts in place and prints the result.", he: "שורות 15-17: qsort ממיין במקום ל-1 1 2 3 4 5 6 9 ומדפיסים." },
          { en: "Lines 19-21: bsearch finds 5 at index 5.", he: "שורות 19-21: bsearch מחפש את key שהוא 5 במערך הממוין ומחזיר מצביע אליו; found - nums הוא האינדקס 5, נדפס Found 5 at index 5." }
        ],
        output: `1 1 2 3 4 5 6 9 
Found 5 at index 5`
      }
    ]
  },
  {
    id: "csharp",
    name: "C#",
    color: "hsl(262, 55%, 48%)",
    icon: "SiSharp",
    description: { en: "C# is Microsoft's modern statically typed language running on the .NET platform on Windows, Linux and Mac. It is used for websites, desktop software and games in the Unity engine, with strong tools such as LINQ for querying data. Its syntax resembles Java but evolves faster. Learn it for games and Microsoft systems.", he: "C# היא שפה מודרנית של מיקרוסופט עם טיפוסים סטטיים, שרצה על פלטפורמת .NET ב-Windows, לינוקס ומק. היא משמשת לאתרים, תוכנות שולחניות ומשחקים במנוע Unity, ויש לה כלים חזקים כמו LINQ לשאילתות על נתונים. היא דומה ל-Java בתחביר אבל מתפתחת מהר יותר. לומדים אותה למשחקים ולמערכות מיקרוסופט." },
    tagline: { en: "Modern. Typed. Productive.", he: "מודרנית. מטופסת. פרודוקטיבית." },
    operations: [
      {
        id: "output-print",
        category: "Output",
        name: "Print",
        description: { en: "Console.WriteLine prints text to the console, the output window, and breaks the line; Console.Write without Line does not. String interpolation, a $ before the quotes, lets you embed values in { } inside text, and inside the braces you can add formatting: {pi:F2} means a number with two digits after the point. Without interpolation you would join text and values with plus or numbered placeholders, which reads worse. Modern C# needs no class and main to start; top-level statements run in order. Console is a class from the .NET library, Microsoft's runtime platform, and the same code runs on Windows, Linux and Mac. Use WriteLine for ordinary output; do not leave debug prints in final code.", he: "Console.WriteLine מדפיס טקסט לקונסול, חלון הפלט, ויורד שורה; Console.Write בלי Line לא יורד שורה. אינטרפולציה של מחרוזת, סימן $ לפני המרכאות, מאפשרת לשתול ערכים בתוך { } בתוך הטקסט, ובתוך הסוגריים אפשר גם עיצוב: {pi:F2} אומר מספר עם שתי ספרות אחרי הנקודה. בלי אינטרפולציה היינו מחברים טקסט וערכים עם פלוס או עם מצייני מקום ממוספרים, וזה פחות קריא. ב-C# המודרנית לא צריך לכתוב מחלקה ו-main כדי להתחיל; שורות עליונות רצות לפי הסדר, וזה נקרא top-level statements. הייחוד ב-C#: Console היא מחלקה מהספרייה של .NET, פלטפורמת ההרצה של מיקרוסופט, ואותו קוד רץ ב-Windows, לינוקס ומק. משתמשים ב-WriteLine לפלט רגיל; לא משאירים הדפסות בדיקה בקוד סופי." },
        code: `// Basic print
Console.WriteLine("Hello, World!");

// String interpolation with $
string name = "Alice";
int age = 30;
Console.WriteLine($"Name: {name}, Age: {age}");

// Formatting numbers
double pi = 3.14159;
Console.WriteLine($"Pi = {pi:F2}");

// Write without a newline
Console.Write("A");
Console.WriteLine("B");`,
        steps: [
          { en: "Line 2: prints Hello, World! and a newline.", he: "שורה 2: Console.WriteLine(\"Hello, World!\") מדפיס ויורד שורה." },
          { en: "Lines 5-7: interpolation prints Name: Alice, Age: 30.", he: "שורות 5-7: name ו-age מוגדרים, והאינטרפולציה שותלת אותם: Name: Alice, Age: 30." },
          { en: "Lines 10-11: F2 formatting prints Pi = 3.14.", he: "שורות 10-11: pi הוא 3.14159 והעיצוב F2 מעגל לשתי ספרות: Pi = 3.14." },
          { en: "Lines 14-15: A then B gives AB on one line.", he: "שורות 14-15: Write מדפיס A בלי שורה חדשה ו-WriteLine מוסיף B עם, מתקבל AB." }
        ],
        output: `Hello, World!
Name: Alice, Age: 30
Pi = 3.14
AB`
      },
      {
        id: "var-decl",
        category: "Variables",
        name: "Variables",
        description: { en: "A variable is a name pointing at a value. In C# you declare a type, the kind of value: int, double, bool, string, and the compiler checks fit before running. var lets the compiler infer the type from the first value, but the type is fixed afterwards; it is not dynamic typing. const is a constant known at compile time that cannot change. A nullable type, a question mark after the type such as int?, lets an integer variable also hold null, meaning no value, which a plain int cannot. The ?? operator gives a fallback when the left side is null. Without type checking, mistakes would surface only at runtime. C# combines type safety with the brevity of var. Use var when the type is obvious from the right side; avoid it when it hides an important type.", he: "משתנה הוא שם שמצביע על ערך. ב-C# מצהירים על טיפוס, סוג הערך: int שלם, double עשרוני, bool אמת או שקר, string טקסט, והמהדר בודק התאמה לפני הרצה. var מאפשר למהדר לנחש טיפוס מהערך הראשון, אבל הטיפוס קבוע אחר כך, זה לא טיפוס דינמי. const הוא קבוע שערכו ידוע בזמן הידור ואי אפשר לשנות. טיפוס nullable, סימן שאלה אחרי הטיפוס כמו int?, מאפשר למשתנה שלם להחזיק גם null, כלומר אין ערך, מה ש-int רגיל לא יכול. האופרטור ?? נותן ערך חלופי כשהצד השמאלי null. בלי בדיקת טיפוסים טעויות היו מתגלות רק בריצה. הייחוד ב-C#: שילוב של בטיחות טיפוסים עם קיצור של var. משתמשים ב-var כשהטיפוס ברור מהצד הימני; לא משתמשים בו כשזה מסתיר טיפוס חשוב." },
        code: `// Explicit types
int x = 10;
double pi = 3.14159;
bool isActive = true;
string name = "C#";

// var: compiler infers the type
var count = 42;
var greeting = "Hello";

// const: compile-time constant
const int Max = 100;

// Nullable value type
int? maybe = null;

Console.WriteLine($"{x} {pi}");
Console.WriteLine(isActive);
Console.WriteLine($"{count} {greeting}");
Console.WriteLine(maybe ?? 0);`,
        steps: [
          { en: "Lines 2-5: four explicitly typed variables.", he: "שורות 2-5: ארבעה משתנים עם טיפוס מפורש." },
          { en: "Lines 8-9: var infers int and string.", he: "שורות 8-9: var מנחש int ל-count ו-string ל-greeting." },
          { en: "Line 12: a const of 100.", he: "שורה 12: const int Max קבוע 100." },
          { en: "Line 15: a nullable int holding null.", he: "שורה 15: int? maybe = null, שלם שיכול להיות בלי ערך." },
          { en: "Line 17: prints 10 3.14159.", he: "שורה 17: אינטרפולציה מדפיסה 10 3.14159." },
          { en: "Line 18: prints True with a capital T.", he: "שורה 18: מדפיס True באות גדולה, ככה C# כותבת אמת." },
          { en: "Lines 19-20: prints 42 Hello, then 0 from the ?? fallback.", he: "שורות 19-20: מדפיס 42 Hello, ואז maybe ?? 0 נותן 0 כי maybe הוא null." }
        ],
        output: `10 3.14159
True
42 Hello
0`
      },
      {
        id: "loop-for",
        category: "Loops",
        name: "For Loop",
        description: { en: "A loop repeats an action without rewriting it. Classic for counts with start, condition and step in one line. foreach walks the values of a collection, such as an array, with no counter and no risk of running past the bounds. A C# array is a fixed-size list, and the index starts at 0. Without loops, processing many items would take many near-identical lines. Curly braces define the loop body, and it is best to always use them even for one line, to avoid mistakes when adding a line later. In C# foreach works on every collection, array, list or dictionary, with the same syntax. Use foreach for values only and for when you need the position or to modify the collection while iterating; never modify a collection inside foreach, it throws an error.", he: "לולאה חוזרת על פעולה בלי לכתוב אותה שוב ושוב. for קלאסית מונה עם התחלה, תנאי וקידום בשורה אחת. foreach עוברת על ערכי אוסף, כמו מערך, בלי מונה ובלי סכנת חריגה מהגבולות. מערך ב-C# הוא רשימה בגודל קבוע, והאינדקס מתחיל ב-0. בלי לולאות עיבוד הרבה פריטים היה הרבה שורות כמעט זהות. הסוגריים המסולסלים מגדירים את גוף הלולאה, ומומלץ לשים אותם תמיד גם לשורה אחת כדי למנוע טעויות כשמוסיפים שורה. הייחוד ב-C#: foreach עובד על כל אוסף, מערך, רשימה או מילון, באותו תחביר. משתמשים ב-foreach כשצריך ערכים בלבד, וב-for כשצריך מיקום או שינוי של האוסף תוך כדי; לא משנים אוסף בתוך foreach, זה זורק שגיאה." },
        code: `// Classic for
for (int i = 0; i < 4; i++)
{
    Console.Write(i + " ");
}
Console.WriteLine();

// foreach iterates values directly
string[] colors = { "red", "green", "blue" };
foreach (string color in colors)
{
    Console.WriteLine(color);
}`,
        steps: [
          { en: "Line 2: i runs 0, 1, 2, 3.", he: "שורה 2: for עם i מ-0 כל עוד i קטן מ-4: i הוא 0, 1, 2, 3." },
          { en: "Lines 3-5: prints each number with a space.", he: "שורות 3-5: Console.Write מדפיס כל מספר עם רווח באותה שורה." },
          { en: "Line 6: ends the line.", he: "שורה 6: WriteLine ריק יורד שורה אחרי 0 1 2 3." },
          { en: "Line 9: an array of three colors.", he: "שורה 9: string[] colors מערך של שלושה צבעים." },
          { en: "Lines 10-13: color becomes red, green, blue, each on its own line.", he: "שורות 10-13: foreach: color הוא red, green, blue לפי הסדר, כל אחד בשורה." }
        ],
        output: `0 1 2 3 
red
green
blue`
      },
      {
        id: "loop-while",
        category: "Loops",
        name: "While Loop",
        description: { en: "A while loop repeats its body as long as a condition is true, and the condition must be a real bool, true or false, not a number. It fits when the number of rounds is unknown in advance. The danger is an infinite loop if nothing changes the condition; here i grows each round until it passes 5. total += i adds and stores, and i++ increments by one. Without while you would guess rounds or repeat code. In C# the compiler rejects a numeric condition, preventing the = instead of == bug known from C. Use while when ending depends on state, such as reading until input ends; when counting to a known number, for is clearer.", he: "לולאת while חוזרת על גוף כל עוד תנאי נכון, כשתנאי חייב להיות bool, אמת או שקר ממש, לא מספר. היא מתאימה כשמספר הסיבובים לא ידוע מראש. הסכנה היא לולאה אינסופית אם שום דבר לא משנה את התנאי; כאן i גדל בכל סיבוב עד שהוא עובר את 5. total += i מחבר ושומר ו-i++ מקדם באחד. בלי while היינו מנחשים סיבובים או חוזרים על קוד. הייחוד ב-C#: המהדר דוחה תנאי מספרי, מה שמונע את באג ה-= במקום == המוכר מ-C. משתמשים ב-while כשהסיום תלוי במצב, כמו קריאה עד סוף קלט; כשמונים למספר ידוע, for ברורה יותר." },
        code: `int i = 1, total = 0;
while (i <= 5)
{
    total += i;
    i++;
}
Console.WriteLine($"Sum 1-5 = {total}");`,
        steps: [
          { en: "Line 1: i starts at 1, total at 0.", he: "שורה 1: i מתחיל ב-1 ו-total ב-0." },
          { en: "Line 2: checked before each round.", he: "שורה 2: while (i <= 5) נבדק לפני כל סיבוב." },
          { en: "Lines 3-6: total trace 1, 3, 6, 10, 15; i++ prevents an infinite loop.", he: "שורות 3-6: total += i עם מעקב 1, 3, 6, 10, 15, ו-i++ מקדם; בלעדיו לולאה אינסופית." },
          { en: "Line 7: prints Sum 1-5 = 15.", he: "שורה 7: כש-i הוא 6 מדפיסים Sum 1-5 = 15 באינטרפולציה." }
        ],
        output: `Sum 1-5 = 15`
      },
      {
        id: "func-decl",
        category: "Functions",
        name: "Methods",
        description: { en: "A method is a named piece of code you can run again with different inputs; the type before the name is the kind of value returned. static means the method belongs to the class, not an object. An arrow body, =>, is shorthand for a method returning one expression. A default parameter value, exp = 2, lets callers omit the argument. A lambda such as x => x * x is a small unnamed function, and Func<int, int> is a type representing a function taking an int and returning an int, so functions can be stored in variables and passed around. Without methods the same calculation is copied everywhere. In C# functions are values with an exact type the compiler checks. Use lambdas for short pieces, especially in LINQ; do not write a long method as an arrow body.", he: "שיטה (method) היא קטע קוד עם שם שאפשר להריץ שוב עם קלטים שונים; הטיפוס לפני השם הוא סוג הערך המוחזר. static אומר שהשיטה שייכת למחלקה ולא לאובייקט. גוף בחץ, =>, הוא קיצור לשיטה שמחזירה ביטוי אחד. ערך ברירת מחדל לפרמטר, exp = 2, מאפשר לקרוא בלי הארגומנט. למדה (lambda) כמו x => x * x היא פונקציה קטנה בלי שם, ו-Func<int, int> הוא טיפוס שמייצג פונקציה שמקבלת int ומחזירה int, כך שאפשר לשמור פונקציה במשתנה ולהעביר אותה. בלי שיטות אותו חישוב מועתק בכל מקום. הייחוד ב-C#: פונקציות הן ערכים עם טיפוס מדויק שהמהדר בודק. משתמשים בלמדה לקטעים קצרים, במיוחד ב-LINQ; לא כותבים שיטה ארוכה כגוף חץ." },
        code: `static string Greet(string name) => $"Hello, {name}!";

static int Power(int baseNum, int exp = 2)
{
    int result = 1;
    for (int i = 0; i < exp; i++) result *= baseNum;
    return result;
}

// Lambda stored in a Func delegate
Func<int, int> square = x => x * x;

Console.WriteLine(Greet("Alice"));
Console.WriteLine(Power(3));
Console.WriteLine(Power(2, 10));
Console.WriteLine(square(7));`,
        steps: [
          { en: "Line 1: Greet returns a greeting via an arrow body.", he: "שורה 1: Greet עם גוף חץ מחזירה ברכה באינטרפולציה; שמות שיטות ב-C# באות גדולה לפי מוסכמה." },
          { en: "Lines 3-8: Power multiplies result exp times and returns it.", he: "שורות 3-8: Power עם ברירת מחדל exp = 2 מכפילה result ב-baseNum בכל סיבוב ומחזירה." },
          { en: "Line 11: square holds a squaring lambda.", he: "שורה 11: square הוא Func שמחזיק למדה שמעלה בריבוע." },
          { en: "Line 13: prints Hello, Alice!", he: "שורה 13: Greet(\"Alice\") מדפיס Hello, Alice!" },
          { en: "Line 14: prints 9 using the default.", he: "שורה 14: Power(3) עם ברירת המחדל מדפיס 9." },
          { en: "Line 15: prints 1024.", he: "שורה 15: Power(2, 10) מדפיס 1024." },
          { en: "Line 16: prints 49.", he: "שורה 16: square(7) קורא ללמדה ומדפיס 49." }
        ],
        output: `Hello, Alice!
9
1024
49`
      },
      {
        id: "cond-if",
        category: "Conditionals",
        name: "Conditionals",
        description: { en: "A conditional lets a program choose an action based on the situation: if checks, else if another only if the previous failed, else catches the rest, checking top to bottom until the first match, so scores go high to low. The ternary operator, question mark and colon, picks between two values in one line. The newer switch expression picks a value by matching: \"Sat\" or \"Sun\" catches two values, the => arrow gives the result, and _ is everything else, like default. Without conditionals the program always does the same thing. In C# switch as an expression returns a value and the compiler checks all possibilities are covered. Use if for ranges, switch for fixed values, and ternary for a simple choice; do not nest ternaries.", he: "תנאי מאפשר לבחור פעולה לפי מצב: if בודק, else if נוסף רק אם הקודם נכשל, else תופס את השאר, ובודקים מלמעלה למטה עד ההתאמה הראשונה, אז ציון מהגבוה לנמוך. אופרטור ternary, סימן שאלה ונקודתיים, בוחר בין שני ערכים בשורה אחת. ביטוי switch חדש בוחר ערך לפי התאמה: \"Sat\" or \"Sun\" תופס שני ערכים, חץ => נותן את התוצאה, ו-_ הוא כל השאר, כמו default. בלי תנאים התוכנית תמיד עושה אותו דבר. הייחוד ב-C#: switch כביטוי מחזיר ערך והמהדר בודק שכל האפשרויות מכוסות. משתמשים ב-if לטווחים, ב-switch לערכים קבועים, וב-ternary לבחירה פשוטה; לא מקננים ternary בתוך ternary." },
        code: `int score = 75;
string grade;

if (score >= 90)      grade = "A";
else if (score >= 80) grade = "B";
else if (score >= 70) grade = "C";
else                  grade = "F";

Console.WriteLine($"Grade: {grade}");
Console.WriteLine(score >= 70 ? "Pass" : "Fail");

// Switch expression
string day = "Mon";
string type = day switch
{
    "Sat" or "Sun" => "Weekend",
    _ => "Weekday"
};
Console.WriteLine(type);`,
        steps: [
          { en: "Lines 1-2: score is 75, grade awaits a value.", he: "שורות 1-2: score הוא 75 ו-grade מוצהר בלי ערך." },
          { en: "Lines 4-5: both checks fail.", he: "שורות 4-5: 75 >= 90 ו-75 >= 80 נכשלים." },
          { en: "Line 6: grade becomes C.", he: "שורה 6: 75 >= 70 נכון, grade מקבל C." },
          { en: "Line 9: prints Grade: C.", he: "שורה 9: מדפיס Grade: C." },
          { en: "Line 10: the ternary prints Pass.", he: "שורה 10: ternary מדפיס Pass כי 75 >= 70." },
          { en: "Lines 13-18: Mon falls to the _ arm, giving Weekday.", he: "שורות 13-18: switch על day שהוא Mon לא מתאים ל-Sat או Sun, אז _ נותן Weekday." },
          { en: "Line 19: prints Weekday.", he: "שורה 19: מדפיס Weekday." }
        ],
        output: `Grade: C
Pass
Weekday`
      },
      {
        id: "arr-decl",
        category: "Arrays",
        name: "Arrays & Lists",
        description: { en: "A C# array is a fixed-size list, and List<T> is a dynamic list that grows and shrinks. T is a placeholder for the element type, such as List<string> for texts, and the compiler checks only that type goes in. Array.Sort sorts an array in place, and string.Join joins elements into one text with a separator. An index from the end, ^1, gives the last element without computing length minus one. Without List you would allocate an oversized array or copy on every addition. In C# arrays and lists share index syntax, but only a list changes size. Use List almost always when size changes, and an array for fixed size; do not use the old untyped ArrayList.", he: "מערך ב-C# הוא רשימה בגודל קבוע, ו-List<T> היא רשימה דינמית שגדלה וקטנה. T הוא שם זמני לטיפוס האיברים, כמו List<string> לרשימת טקסטים, והמהדר בודק שרק טיפוס כזה נכנס. Array.Sort ממיין מערך במקום, ו-string.Join מחבר איברים לטקסט אחד עם מפריד. אינדקס מהסוף, ^1, נותן את האיבר האחרון בלי לחשב אורך פחות אחד. בלי List היינו מקצים מערך גדול מדי או מעתיקים בכל הוספה. הייחוד ב-C#: מערך ורשימה חולקים תחביר אינדקס, אבל רק רשימה משנה גודל. משתמשים ב-List כמעט תמיד כשהגודל משתנה, ובמערך לגודל קבוע; לא משתמשים ב-ArrayList הישן בלי טיפוס." },
        code: `// Fixed-size array
int[] nums = { 3, 1, 4, 1, 5 };
Array.Sort(nums);
Console.WriteLine(string.Join(", ", nums));

// List<T> grows as needed
var fruits = new List<string> { "apple", "banana", "cherry" };
fruits.Add("date");
fruits.Remove("apple");

Console.WriteLine(string.Join(", ", fruits));
Console.WriteLine($"Count: {fruits.Count}");
Console.WriteLine($"First: {fruits[0]}, Last: {fruits[^1]}");`,
        steps: [
          { en: "Lines 2-4: sorts and prints 1, 1, 3, 4, 5.", he: "שורות 2-4: nums מערך קבוע, Array.Sort ממיין ל-1, 1, 3, 4, 5, ו-Join מדפיס 1, 1, 3, 4, 5." },
          { en: "Line 7: a dynamic list of three fruits.", he: "שורה 7: fruits רשימה דינמית עם apple, banana, cherry." },
          { en: "Lines 8-9: Add appends date, Remove deletes apple.", he: "שורות 8-9: Add מוסיף date בסוף ו-Remove מוחק apple לפי ערך." },
          { en: "Line 11: prints banana, cherry, date.", he: "שורה 11: מדפיס banana, cherry, date." },
          { en: "Line 12: prints Count: 3.", he: "שורה 12: Count הוא 3, מדפיס Count: 3." },
          { en: "Line 13: first is banana, last via ^1 is date.", he: "שורה 13: fruits[0] הוא banana ו-fruits[^1] הוא date, האחרון." }
        ],
        output: `1, 1, 3, 4, 5
banana, cherry, date
Count: 3
First: banana, Last: date`
      },
      {
        id: "str-ops",
        category: "Strings",
        name: "Strings",
        description: { en: "string in C# is text with built-in methods: ToUpper for capitals, Contains to test presence, Replace to substitute, Length to count characters, Substring to cut a part, Split to break into an array and Join to recombine with a separator. Strings are immutable: every method returns a new string and the original stays, safe when sharing text but expensive when joining in a loop. Without methods you would write loops for every text operation. Indexes start at 0 and Substring(0, 5) takes five characters from the start. In C# string is a built-in keyword type, but behind the scenes it is a class. Use methods to process text; for building long text in a loop use StringBuilder.", he: "string ב-C# הוא טקסט עם שיטות מובנות: ToUpper לאותיות גדולות, Contains לבדיקת הימצאות, Replace להחלפה, Length לספירת תווים, Substring לחיתוך חלק, Split לפיצול למערך ו-Join לחיבור חזרה עם מפריד. מחרוזות אינן ניתנות לשינוי: כל שיטה מחזירה מחרוזת חדשה והמקור נשאר, מה שבטוח כשחולקים טקסט אבל יקר בחיבור בלולאה. בלי שיטות היינו כותבים לולאות לכל פעולת טקסט. אינדקסים מתחילים ב-0 ו-Substring(0, 5) לוקח חמישה תווים מההתחלה. הייחוד ב-C#: string הוא טיפוס מובנה בשפה עם מילת מפתח משלו, אבל מאחורי הקלעים הוא מחלקה. משתמשים בשיטות לעיבוד טקסט; לבניית טקסט ארוך בלולאה משתמשים ב-StringBuilder." },
        code: `string s = "Hello, World!";

Console.WriteLine(s.ToUpper());
Console.WriteLine(s.Contains("World"));
Console.WriteLine(s.Replace("World", "C#"));
Console.WriteLine(s.Length);
Console.WriteLine(s.Substring(0, 5));
Console.WriteLine(string.Join("-", s.Split(", ")));`,
        steps: [
          { en: "Line 1: s is Hello, World!", he: "שורה 1: s הוא Hello, World!" },
          { en: "Line 3: prints HELLO, WORLD!", he: "שורה 3: ToUpper מדפיס HELLO, WORLD!" },
          { en: "Line 4: Contains prints True.", he: "שורה 4: Contains(\"World\") מדפיס True." },
          { en: "Line 5: Replace prints Hello, C#!", he: "שורה 5: Replace מחליף World ב-C# ומדפיס Hello, C#!" },
          { en: "Line 6: Length prints 13; no parentheses, it is a property.", he: "שורה 6: Length מדפיס 13; בלי סוגריים כי זה מאפיין, לא שיטה." },
          { en: "Line 7: Substring prints Hello.", he: "שורה 7: Substring(0, 5) מדפיס Hello." },
          { en: "Line 8: Split then Join prints Hello-World!", he: "שורה 8: Split מפצל לפסיק ורווח ו-Join מחבר במקף: Hello-World!" }
        ],
        output: `HELLO, WORLD!
True
Hello, C#!
13
Hello
Hello-World!`
      },
      {
        id: "class-decl",
        category: "Classes",
        name: "Classes",
        description: { en: "A class is a template for objects with data and behavior. A property such as Name { get; } is a field with controlled access: get means readable, and without set it cannot be changed from outside after creation. protected is reachable by the class and its heirs but not from outside. A constructor is a method with the class name that runs on creation. Inheritance with a colon, Dog : Animal, gives Dog everything Animal has, and base calls the parent constructor. virtual means a method can be replaced in an heir. Without classes, data and operations would be scattered. In C# properties look like fields but are methods behind the scenes, so validation can be added later without breaking calling code. Use a class for something with state and behavior; do not expose public fields when a property fits.", he: "מחלקה (class) היא תבנית לאובייקטים עם נתונים והתנהגות. מאפיין (property) כמו Name { get; } הוא שדה עם גישה מבוקרת: get אומר שאפשר לקרוא, ובלי set אי אפשר לשנות מבחוץ אחרי היצירה. protected נגיש למחלקה וליורשיה אבל לא מבחוץ. בנאי הוא שיטה באותו שם כמו המחלקה שרצה ביצירה. ירושה עם נקודתיים, Dog : Animal, נותנת ל-Dog את כל מה שיש ל-Animal, ו-base קורא לבנאי האב. virtual אומר ששיטה יכולה להיות מוחלפת ביורש. בלי מחלקות נתונים ופעולות היו מפוזרים. הייחוד ב-C#: מאפיינים נראים כמו שדות אבל הם שיטות מאחורי הקלעים, כך שאפשר להוסיף בדיקה בעתיד בלי לשבור קוד קורא. משתמשים במחלקה לדבר עם מצב והתנהגות; לא חושפים שדות ציבוריים כשמאפיין מתאים." },
        code: `public class Animal
{
    public string Name { get; }
    protected string Sound { get; }

    public Animal(string name, string sound)
    {
        Name = name;
        Sound = sound;
    }

    public virtual string Speak() => $"{Name} says {Sound}!";
}

public class Dog : Animal
{
    public Dog(string name) : base(name, "Woof") { }

    public string Fetch() => $"{Name} fetches the ball!";
}

public class Program
{
    public static void Main()
    {
        var dog = new Dog("Rex");
        Console.WriteLine(dog.Speak());
        Console.WriteLine(dog.Fetch());
    }
}`,
        steps: [
          { en: "Lines 1-4: Animal with a read-only Name and protected Sound.", he: "שורות 1-4: Animal עם מאפיין Name לקריאה בלבד ו-Sound מוגן ליורשים." },
          { en: "Lines 6-10: the constructor stores both properties.", he: "שורות 6-10: הבנאי שומר name ו-sound במאפיינים." },
          { en: "Line 12: virtual Speak returns a sentence.", he: "שורה 12: Speak וירטואלית מחזירה משפט עם שם וקול בגוף חץ." },
          { en: "Line 15: Dog inherits Animal.", he: "שורה 15: Dog יורש מ-Animal." },
          { en: "Line 17: Dog's constructor passes Woof to base.", he: "שורה 17: בנאי Dog מעביר שם ו-Woof ל-base, בנאי האב." },
          { en: "Line 19: Fetch exists only on Dog.", he: "שורה 19: Fetch שיטה של Dog בלבד." },
          { en: "Lines 22-30: Main creates Rex and prints both lines.", he: "שורות 22-30: Program עם Main, נקודת ההתחלה בצורה הקלאסית, יוצר Dog בשם Rex ומדפיס Rex says Woof! ואז Rex fetches the ball!" }
        ],
        output: `Rex says Woof!
Rex fetches the ball!`
      },
      {
        id: "advanced-linq",
        category: "Advanced",
        name: "LINQ Queries",
        description: { en: "LINQ is C#'s built-in query language for processing collections, like SQL but inside the code with type checking. Where filters by a condition, Sum adds, ToList materializes a result into a list, Max finds the maximum. A lambda, a small unnamed function such as n => n > 3, defines the condition. Query syntax with from, group by and select groups by a key, here even or odd, and new { } creates an anonymous object with Even and Count fields. A LINQ query is lazy: it does not run until a result is requested, such as Sum or ToList. Without LINQ you would write loops and intermediate variables for every filter and grouping. In C# the same query works on lists, arrays and even databases. Use LINQ for readable data processing; avoid it when modifying a collection while iterating.", he: "LINQ היא שפת שאילתות מובנית ב-C# לעיבוד אוספים, כמו SQL אבל בתוך הקוד ועם בדיקת טיפוסים. Where מסנן לפי תנאי, Sum מחבר, ToList מממש תוצאה לרשימה, Max מוצא מקסימום. למדה, פונקציה קטנה בלי שם כמו n => n > 3, מגדירה את התנאי. תחביר שאילתה עם from, group by ו-select מקבץ לפי מפתח, כאן זוגי או אי-זוגי, ו-new { } יוצר אובייקט אנונימי עם שדות Even ו-Count. שאילתת LINQ עצלה: היא לא רצה עד שמבקשים תוצאה, כמו Sum או ToList. בלי LINQ היינו כותבים לולאות ומשתני ביניים לכל סינון וקיבוץ. הייחוד ב-C#: אותה שאילתה עובדת על רשימות, מערכים ואפילו מסדי נתונים. משתמשים ב-LINQ לעיבוד נתונים קריא; לא משתמשים בו כשצריך לשנות אוסף תוך כדי מעבר." },
        code: `var numbers = new List<int> { 3, 1, 4, 1, 5, 9, 2, 6 };

// Method syntax: filter, transform, aggregate
int sum = numbers.Where(n => n > 3).Sum();
Console.WriteLine($"Sum of n>3: {sum}");

var evens = numbers.Where(n => n % 2 == 0).ToList();
Console.WriteLine($"Evens: {string.Join(", ", evens)}");

// Query syntax, grouped by parity
var groups = from n in numbers
             group n by n % 2 == 0 into g
             select new { Even = g.Key, Count = g.Count() };

foreach (var g in groups)
{
    Console.WriteLine($"Even={g.Even}: {g.Count} numbers");
}

Console.WriteLine($"Max: {numbers.Max()}");`,
        steps: [
          { en: "Line 1: a list of eight numbers.", he: "שורה 1: numbers רשימה של שמונה מספרים." },
          { en: "Line 4: Where keeps 4, 5, 9, 6 and Sum gives 24.", he: "שורה 4: Where משאיר 4, 5, 9, 6 ו-Sum מחבר ל-24." },
          { en: "Line 5: prints Sum of n>3: 24.", he: "שורה 5: מדפיס Sum of n>3: 24." },
          { en: "Lines 7-8: prints Evens: 4, 2, 6.", he: "שורות 7-8: Where זוגיים ו-ToList נותנים [4, 2, 6], נדפס Evens: 4, 2, 6." },
          { en: "Lines 11-13: grouping gives five odds and three evens.", he: "שורות 11-13: group by מקבץ לפי זוגיות: אי-זוגיים 3, 1, 1, 5, 9 הם חמישה, זוגיים 4, 2, 6 הם שלושה." },
          { en: "Lines 15-18: prints both group counts.", he: "שורות 15-18: foreach מדפיס Even=False: 5 numbers ואז Even=True: 3 numbers, לפי סדר הופעת המפתח הראשון." },
          { en: "Line 20: prints Max: 9.", he: "שורה 20: Max מדפיס Max: 9." }
        ],
        output: `Sum of n>3: 24
Evens: 4, 2, 6
Even=False: 5 numbers
Even=True: 3 numbers
Max: 9`
      },
      {
        id: "input-basic",
        category: "Input",
        name: "User Input",
        description: { en: "Console.ReadLine reads a whole line from the keyboard and returns it as text, or null when there is no more input, such as end of file. The ?? operator gives a fallback for null, here Guest or an empty string. Input always arrives as text, even when a number is typed, so it must be converted. int.TryParse tries to convert text to a number and returns true or false instead of throwing an error, and out int age outputs the converted number into a new variable. Without TryParse, int.Parse on non-numeric text crashes with an exception. Without such checking, every user typo brings the program down. In C# the TryParse pattern exists for every numeric and date type. Use it for all user input; do not use Parse on untrusted input.", he: "Console.ReadLine קורא שורה שלמה מהמקלדת ומחזיר אותה כטקסט, או null כשאין יותר קלט, למשל סוף קובץ. האופרטור ?? נותן ערך חלופי במקרה null, כאן Guest או מחרוזת ריקה. קלט תמיד מגיע כטקסט, גם כשמקלידים מספר, אז צריך להמיר. int.TryParse מנסה להמיר טקסט למספר ומחזיר true או false במקום לזרוק שגיאה, ו-out int age מוציא את המספר שהומר למשתנה חדש. בלי TryParse, int.Parse על טקסט לא מספרי קורס עם חריגה. בלי בדיקה כזו כל טעות הקלדה של משתמש מפילה את התוכנית. הייחוד ב-C#: דפוס TryParse קיים לכל טיפוס מספרי ותאריך. משתמשים בו לכל קלט משתמש; לא משתמשים ב-Parse על קלט לא אמין." },
        code: `Console.Write("Your name: ");
string name = Console.ReadLine() ?? "Guest";

Console.Write("Your age: ");
string ageText = Console.ReadLine() ?? "";

// TryParse reports failure instead of throwing
if (int.TryParse(ageText, out int age))
{
    Console.WriteLine($"Hello, {name}! Next year you will be {age + 1}.");
}
else
{
    Console.WriteLine("That is not a number.");
}`,
        steps: [
          { en: "Lines 1-2: reads a name, defaulting to Guest.", he: "שורות 1-2: מבקשים שם וקוראים שורה; אם אין קלט, name הוא Guest." },
          { en: "Lines 4-5: reads age as text.", he: "שורות 4-5: מבקשים גיל וקוראים כטקסט, עם מחרוזת ריקה כחלופה." },
          { en: "Line 8: TryParse converts on success.", he: "שורה 8: TryParse מנסה להמיר; בהצלחה age הוא המספר והתנאי נכון." },
          { en: "Line 10: prints the greeting with age + 1.", he: "שורה 10: מדפיסים ברכה עם age + 1, למשל Alice ו-31." },
          { en: "Lines 12-15: failure prints a message instead of crashing.", he: "שורות 12-15: אם ההמרה נכשלה מדפיסים That is not a number. במקום לקרוס." }
        ],
        output: `Your name: Alice
Your age: 30
Hello, Alice! Next year you will be 31.`
      },
      {
        id: "files-read-write",
        category: "Files",
        name: "Read & Write Files",
        description: { en: "The File class in C# gives one-line file operations: WriteAllText writes text creating or overwriting a file, AppendAllText adds at the end without erasing, ReadAllText reads everything into one string, ReadAllLines reads into an array of lines, and Exists checks whether a file exists. A file stores information on disk after the program closes. \\n inside a string is a newline character. Without these helpers you would open a stream, write, and close manually every time, risking a forgotten close. In C# these operations open and close the file themselves, even if an error occurs midway. Use them for small files; for a huge file read line by line with a stream so it is not all loaded into memory.", he: "מחלקת File ב-C# נותנת פעולות קובץ בשורה אחת: WriteAllText כותב טקסט ויוצר או דורס קובץ, AppendAllText מוסיף בסוף בלי למחוק, ReadAllText קורא הכול למחרוזת אחת, ReadAllLines קורא למערך שורות, ו-Exists בודק אם קובץ קיים. קובץ שומר מידע על הדיסק גם אחרי שהתוכנית נסגרת. \\n בתוך מחרוזת הוא תו ירידת שורה. בלי העזרים האלה היינו פותחים זרם, כותבים, וסוגרים ידנית בכל פעם, עם סיכון לשכוח סגירה. הייחוד ב-C#: הפעולות האלה פותחות וסוגרות את הקובץ לבד, גם אם קורית שגיאה באמצע. משתמשים בהן לקבצים קטנים; לקובץ ענק קוראים שורה שורה בזרם כדי לא לטעון הכול לזיכרון." },
        code: `string path = "notes.txt";

// Write, then append
File.WriteAllText(path, "First line\\n");
File.AppendAllText(path, "Second line\\n");

// Read the whole file at once
string content = File.ReadAllText(path);
Console.Write(content);

// Or line by line
foreach (string line in File.ReadAllLines(path))
{
    Console.WriteLine($"Line: {line}");
}

Console.WriteLine($"Exists: {File.Exists(path)}");`,
        steps: [
          { en: "Line 1: the file path is notes.txt.", he: "שורה 1: path הוא שם הקובץ notes.txt בתיקייה הנוכחית." },
          { en: "Lines 4-5: writes then appends the two lines.", he: "שורות 4-5: WriteAllText כותב First line, ו-AppendAllText מוסיף Second line אחריו." },
          { en: "Lines 8-9: reads and prints both lines.", he: "שורות 8-9: ReadAllText קורא את כל התוכן ו-Console.Write מדפיס אותו כמו שהוא, שתי שורות." },
          { en: "Lines 12-15: prints each line with a prefix.", he: "שורות 12-15: ReadAllLines ו-foreach מדפיסים Line: First line ואז Line: Second line." },
          { en: "Line 17: prints Exists: True.", he: "שורה 17: File.Exists מדפיס Exists: True." }
        ],
        output: `First line
Second line
Line: First line
Line: Second line
Exists: True`
      },
      {
        id: "errors-try",
        category: "Error Handling",
        name: "Try / Catch / Finally",
        description: { en: "An exception is a way to report an error that stops normal flow and jumps to whoever can handle it. throw raises an exception with a message, try wraps code that may fail, catch catches a specific exception type and handles it, and finally always runs, success or failure, making it right for cleanup such as closing a file. ArgumentException means an argument given to a function is invalid. Without exceptions you would check an error code after every call, and it is easy to forget a check and continue with wrong data. In C# you catch an exact exception type, not all of them, so bugs are not hidden. Use exceptions for truly exceptional situations; do not use them for normal flow such as input checking, where TryParse fits.", he: "חריגה (exception) היא דרך לדווח על שגיאה שמפסיקה את הזרימה הרגילה וקופצת למי שיודע לטפל בה. throw זורק חריגה עם הודעה, try עוטף קוד שעלול להיכשל, catch תופס סוג חריגה מסוים ומטפל בו, ו-finally רץ תמיד, הצלחה או כישלון, ולכן מתאים לניקוי כמו סגירת קובץ. ArgumentException אומר שהארגומנט שניתן לפונקציה לא תקין. בלי חריגות היינו בודקים קוד שגיאה אחרי כל קריאה, וקל לשכוח בדיקה ולהמשיך עם נתונים שגויים. הייחוד ב-C#: תופסים סוג מדויק של חריגה, לא את כולן, כדי לא להסתיר באגים. משתמשים בחריגות למצבים חריגים באמת; לא משתמשים בהן לזרימה רגילה כמו בדיקת קלט, שם TryParse מתאים." },
        code: `static int Divide(int a, int b)
{
    if (b == 0)
        throw new ArgumentException("Cannot divide by zero");
    return a / b;
}

try
{
    Console.WriteLine(Divide(10, 2));
    Console.WriteLine(Divide(10, 0));
}
catch (ArgumentException ex)
{
    Console.WriteLine($"Error: {ex.Message}");
}
finally
{
    Console.WriteLine("Done, cleanup runs either way.");
}`,
        steps: [
          { en: "Lines 1-6: Divide throws on a zero divisor.", he: "שורות 1-6: Divide זורק ArgumentException כש-b הוא 0, אחרת מחזיר a / b בחילוק שלמים." },
          { en: "Lines 8-12: prints 5, then the second call throws.", he: "שורות 8-12: בתוך try, Divide(10, 2) מדפיס 5, ואז Divide(10, 0) זורק ועוצר את ה-try." },
          { en: "Lines 13-16: catch prints the error message.", he: "שורות 13-16: catch תופס את החריגה ומדפיס Error: Cannot divide by zero מתוך ex.Message." },
          { en: "Lines 17-20: finally always prints the cleanup line.", he: "שורות 17-20: finally רץ בכל מקרה ומדפיס Done, cleanup runs either way." }
        ],
        output: `5
Error: Cannot divide by zero
Done, cleanup runs either way.`
      },
      {
        id: "sort-search",
        category: "Sorting & Searching",
        name: "Sorting & Searching",
        description: { en: "Sorting arranges values in order, and searching finds a value in a collection. List.Sort sorts in place from smallest to largest, and can take a comparison lambda, a small function comparing two elements, to sort in reverse. Contains checks presence by scanning, BinarySearch searches a sorted list by halving the range each step and returns an index, and Find returns the first element passing a test. Without built-in methods you would write sorting and searching algorithms yourself. Note BinarySearch requires a sorted list; on an unsorted one the result is meaningless. In C# the same methods work on every comparable type. Use Sort and binary search for large sorted data; do not sort just to check one presence, Contains is enough.", he: "מיון הוא סידור ערכים לפי סדר, וחיפוש מוצא ערך באוסף. List.Sort ממיין במקום מהקטן לגדול, ואפשר לתת לו למדה השוואה, פונקציה קטנה שמשווה שני איברים, כדי למיין הפוך. Contains בודק הימצאות בסריקה, BinarySearch מחפש במערך ממוין על ידי חציית הטווח בכל צעד ומחזיר אינדקס, ו-Find מחזיר את האיבר הראשון שעובר בדיקה. בלי שיטות מובנות היינו כותבים אלגוריתמי מיון וחיפוש לבד. שימו לב ש-BinarySearch דורש רשימה ממוינת; על לא ממוינת התוצאה חסרת משמעות. הייחוד ב-C#: אותן שיטות עובדות על כל טיפוס שאפשר להשוות. משתמשים ב-Sort ובחיפוש בינארי לנתונים גדולים ממוינים; לא ממיינים רק כדי לבדוק הימצאות אחת, Contains מספיק." },
        code: `var nums = new List<int> { 3, 1, 4, 1, 5, 9, 2, 6 };

nums.Sort();
Console.WriteLine(string.Join(", ", nums));

// Sort descending with a comparison lambda
nums.Sort((a, b) => b.CompareTo(a));
Console.WriteLine(string.Join(", ", nums));

nums.Sort();
Console.WriteLine($"Contains 5: {nums.Contains(5)}");
Console.WriteLine($"Index of 5: {nums.BinarySearch(5)}");
Console.WriteLine($"First over 4: {nums.Find(n => n > 4)}");`,
        steps: [
          { en: "Line 1: an unsorted list of eight numbers.", he: "שורה 1: nums רשימה לא ממוינת של שמונה מספרים." },
          { en: "Lines 3-4: sorts ascending and prints.", he: "שורות 3-4: Sort ממיין לעולה ומדפיסים 1, 1, 2, 3, 4, 5, 6, 9." },
          { en: "Lines 6-8: the comparison lambda sorts descending.", he: "שורות 6-8: Sort עם למדה (a, b) => b.CompareTo(a) ממיין ליורד: 9, 6, 5, 4, 3, 2, 1, 1." },
          { en: "Line 10: sorts ascending again for binary search.", he: "שורה 10: ממיינים שוב לעולה כדי שחיפוש בינארי יעבוד." },
          { en: "Line 11: prints Contains 5: True.", he: "שורה 11: Contains(5) מדפיס Contains 5: True." },
          { en: "Line 12: prints Index of 5: 5.", he: "שורה 12: BinarySearch(5) מדפיס Index of 5: 5." },
          { en: "Line 13: Find returns 5, the first over 4.", he: "שורה 13: Find מחזיר את הראשון שגדול מ-4, שהוא 5." }
        ],
        output: `1, 1, 2, 3, 4, 5, 6, 9
9, 6, 5, 4, 3, 2, 1, 1
Contains 5: True
Index of 5: 5
First over 4: 5`
      }
    ]
  },
  {
    id: "css",
    name: "CSS",
    color: "hsl(199, 85%, 40%)",
    icon: "SiCss3",
    description: { en: "CSS is the styling language of the web: layout, color, typography and animation, while HTML builds structure. One rule styles every matching element, and media queries adapt the page to phone and computer from the same code. Without CSS every page would be black text on white. Learn it together with HTML for all website building.", he: "CSS היא שפת העיצוב של הרשת: פריסה, צבע, טיפוגרפיה ואנימציה, בעוד HTML בונה מבנה. כלל אחד מעצב את כל האלמנטים המתאימים, ושאילתות מדיה מתאימות את הדף לטלפון ולמחשב מאותו קוד. בלי CSS כל דף היה טקסט שחור על לבן. לומדים אותה יחד עם HTML לכל בניית אתר." },
    tagline: { en: "The Style of the Web", he: "עיצוב הרשת" },
    operations: [
      {
        id: "output-print",
        category: "Selectors & Basics",
        name: "Basic Styling",
        description: { en: "CSS is the styling language of the web: it decides color, size, spacing and position, while HTML decides what is on the page. A CSS rule has a selector choosing elements, such as h1 for all headings or .card for every element with class card, plus declarations in curly braces: property, colon, value and semicolon. rem is a size unit relative to the page's base font size, so enlarging the font in browser settings enlarges the heading too. Without CSS every page would be black text on white with no visual hierarchy. In CSS one rule styles every matching element on every page, and one change updates everything. Use a class for repeated styling and a tag selector for the base; do not style each element separately inside HTML when the design repeats.", he: "CSS היא שפת העיצוב של הרשת: היא קובעת צבע, גודל, מרווח ומיקום, בעוד HTML קובע מה יש בדף. כלל CSS מורכב מבורר (selector) שבוחר אלמנטים, למשל h1 לכל הכותרות או .card לכל אלמנט עם class בשם card, ומהצהרות בתוך סוגריים מסולסלים: מאפיין, נקודתיים, ערך ונקודה-פסיק. rem היא יחידת גודל יחסית לגודל הגופן הבסיסי של הדף, כך שהגדלת הגופן בהגדרות הדפדפן מגדילה גם את הכותרת. בלי CSS כל דף היה טקסט שחור על לבן בלי היררכיה חזותית. הייחוד ב-CSS: כלל אחד מעצב את כל האלמנטים המתאימים בכל הדפים, ושינוי במקום אחד משנה הכול. משתמשים ב-class לעיצוב חוזר ובבורר תגית לבסיס; לא מעצבים כל אלמנט בנפרד בתוך ה-HTML כשאותו עיצוב חוזר." },
        code: `h1 {
  color: #1572b6;
  font-size: 2rem;
  margin-bottom: 8px;
}

p {
  color: #333;
  line-height: 1.6;
}

.card {
  background: #eaf4fb;
  border: 1px solid #1572b6;
  border-radius: 12px;
  padding: 16px 20px;
}`,
        steps: [
          { en: "Line 1: opens a rule for every main heading.", he: "שורה 1: h1 { פותח כלל שיחול על כל כותרת ראשית." },
          { en: "Line 2: sets the text color to blue.", he: "שורה 2: color: #1572b6 צובע את הטקסט בכחול; הקוד הוא ערכי אדום, ירוק וכחול בהקסדצימלי." },
          { en: "Line 3: font size twice the base.", he: "שורה 3: font-size: 2rem גודל כפול מהגופן הבסיסי." },
          { en: "Line 4: outer space below the heading.", he: "שורה 4: margin-bottom: 8px רווח חיצוני מתחת לכותרת." },
          { en: "Lines 7-10: paragraphs get dark gray text and comfortable line height.", he: "שורות 7-10: כלל p צובע פסקאות באפור כהה וקובע line-height: 1.6, גובה שורה של פי 1.6 מהגופן, לקריאות." },
          { en: "Lines 12-17: .card gets a light background, border, rounded corners and padding.", he: "שורות 12-17: .card נותן רקע כחול בהיר, גבול, פינות מעוגלות וריפוד פנימי; הנקודה לפני card אומרת class." }
        ],
        htmlPreview: `<!DOCTYPE html><html><head><style>body{font-family:sans-serif;padding:20px}h1{color:#1572b6;font-size:2rem;margin:0 0 8px}p{color:#333;line-height:1.6}.card{background:#eaf4fb;border:1px solid #1572b6;border-radius:12px;padding:16px 20px}</style></head><body><h1>Hello, CSS!</h1><div class="card"><p>Selectors pick elements, declarations style them.</p></div></body></html>`
      },
      {
        id: "var-decl",
        category: "Variables & Functions",
        name: "CSS Variables",
        description: { en: "A CSS variable, also called a custom property, stores a value under a name starting with two dashes, such as --brand, used with var(--brand). Variables are usually defined on :root, the top element of the page, so they are available everywhere. Without variables, the same brand color would be written in dozens of places, and a rebrand would mean search-and-replace across files with a risk of missing a spot. With a variable you change one line and everything updates. A variable can also be redefined inside a class such as .theme-dark, and everything inside gets the new value, which is how dark themes are built. In CSS variables live at runtime in the browser, not only at build time, so JavaScript or state can change them. Use them for repeated colors, spacing and radii; do not create a variable for a one-off value.", he: "משתנה CSS, שנקרא גם מאפיין מותאם, שומר ערך תחת שם שמתחיל בשני מקפים, כמו --brand, ומשתמשים בו עם var(--brand). מגדירים משתנים בדרך כלל על :root, האלמנט העליון של הדף, כדי שיהיו זמינים בכל מקום. בלי משתנים, אותו צבע מותג היה כתוב בעשרות מקומות, ושינוי מיתוג היה חיפוש והחלפה בכל הקבצים עם סיכון לפספס מקום. עם משתנה משנים שורה אחת והכול מתעדכן. אפשר גם להגדיר משתנה מחדש בתוך מחלקה, כמו .theme-dark, וכל מה שבתוכה מקבל את הערך החדש, וכך בונים ערכת נושא כהה. הייחוד ב-CSS: המשתנים חיים בזמן ריצה בדפדפן, לא רק בזמן בנייה, אז אפשר לשנות אותם עם JavaScript או לפי מצב. משתמשים בהם לצבעים, מרווחים ורדיוסים חוזרים; לא יוצרים משתנה לערך חד-פעמי." },
        code: `:root {
  --brand: #1572b6;
  --brand-dark: #0d4d7a;
  --radius: 12px;
  --space: 16px;
}

.button {
  background: var(--brand);
  color: white;
  border-radius: var(--radius);
  padding: var(--space);
}

/* Redefining a variable restyles everything using it */
.theme-dark {
  --brand: #33a1e0;
}`,
        steps: [
          { en: "Line 1: defines variables on the root element.", he: "שורה 1: :root { מגדיר משתנים על האלמנט העליון, זמינים בכל הדף." },
          { en: "Lines 2-5: brand colors, radius and spacing variables.", he: "שורות 2-5: --brand ו---brand-dark צבעים, --radius פינות מעוגלות, --space מרווח." },
          { en: "Lines 8-13: the button uses the variables for background, radius and padding.", he: "שורות 8-13: .button משתמש ב-var(--brand) לרקע, ב-var(--radius) לפינות וב-var(--space) לריפוד; הערכים באים מההגדרות למעלה." },
          { en: "Lines 16-18: redefining --brand restyles everything inside.", he: "שורות 16-18: .theme-dark מגדיר מחדש את --brand לכחול בהיר יותר; כל כפתור בתוך אלמנט כזה ישתנה בלי לגעת בכלל .button." }
        ],
        htmlPreview: `<!DOCTYPE html><html><head><style>:root{--brand:#1572b6;--radius:12px;--space:16px}body{font-family:sans-serif;padding:20px}.button{display:inline-block;background:var(--brand);color:white;border-radius:var(--radius);padding:var(--space);border:none;font-size:16px;cursor:pointer}.theme-dark{--brand:#33a1e0;margin-top:12px}</style></head><body><button class="button">Brand button</button><br><button class="button theme-dark">Dark theme button</button></body></html>`
      },
      {
        id: "loop-for",
        category: "Animation & Transitions",
        name: "Keyframe Animations",
        description: { en: "A keyframes animation defines motion in stages: what happens at the start, middle and end, and the browser fills in between smoothly. @keyframes pulse defines a heartbeat: normal size, 15 percent larger, and back. transform: scale changes size without moving other elements, and rotate spins. animation attaches an animation to an element with a duration, a pace such as ease-in-out starting and ending slowly, and infinite for endless repetition. Without keyframes you would need JavaScript moving things every frame, heavy and jittery. A spinner is a circle with a border where one side is colored, and rotating it looks like loading. In CSS transform animations run on the graphics card and are therefore smooth. Use them for small feedback and loading; do not animate everything, and respect users who asked for less motion.", he: "אנימציית keyframes מגדירה תנועה בשלבים: מה קורה בתחילת הזמן, באמצע ובסוף, והדפדפן ממלא את הביניים בצורה חלקה. @keyframes pulse מגדיר פעימה: גודל רגיל, גדול ב-15 אחוז, וחזרה. transform: scale משנה גודל בלי להזיז אלמנטים אחרים, ו-rotate מסובב. animation מחבר אנימציה לאלמנט עם משך, קצב כמו ease-in-out שמתחיל ומסיים לאט, ו-infinite לחזרה בלי סוף. בלי keyframes היינו צריכים JavaScript שמשנה מיקום בכל פריים, וזה כבד ומקרטע. ספינר, גלגל טעינה, הוא עיגול עם גבול שצד אחד שלו צבעוני, וסיבוב שלו נראה כמו טעינה. הייחוד ב-CSS: אנימציות transform רצות על כרטיס המסך ולכן חלקות. משתמשים בהן למשוב קטן ולטעינה; לא מנפישים הכול, ומכבדים משתמשים שביקשו פחות תנועה." },
        code: `@keyframes pulse {
  0%   { transform: scale(1); }
  50%  { transform: scale(1.15); }
  100% { transform: scale(1); }
}

@keyframes spin {
  to { transform: rotate(360deg); }
}

.heart {
  display: inline-block;
  animation: pulse 1.2s ease-in-out infinite;
}

.spinner {
  width: 32px;
  height: 32px;
  border: 4px solid #cfe6f5;
  border-top-color: #1572b6;
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
}`,
        steps: [
          { en: "Line 1: defines the pulse animation.", he: "שורה 1: @keyframes pulse פותח הגדרת אנימציה בשם pulse." },
          { en: "Lines 2-4: normal, 1.15x, back to normal.", he: "שורות 2-4: ב-0% גודל רגיל, ב-50% גדול פי 1.15, ב-100% חזרה לרגיל." },
          { en: "Lines 7-9: spin rotates a full 360 degrees.", he: "שורות 7-9: @keyframes spin עם to בלבד: מסובב 360 מעלות; ההתחלה היא המצב הנוכחי." },
          { en: "Lines 11-14: the heart pulses every 1.2 seconds forever.", he: "שורות 11-14: .heart הוא inline-block, כי transform לא עובד טוב על אלמנט שורה רגיל, ומנפיש pulse ב-1.2 שניות בלי סוף." },
          { en: "Lines 16-23: a circular spinner rotating at constant speed.", he: "שורות 16-23: .spinner עיגול 32 פיקסלים עם גבול בהיר וצד עליון כחול, border-radius: 50% עושה אותו עגול, ו-spin מסובב ב-0.8 שניות בקצב קבוע linear." }
        ],
        htmlPreview: `<!DOCTYPE html><html><head><style>@keyframes pulse{0%{transform:scale(1)}50%{transform:scale(1.15)}100%{transform:scale(1)}}@keyframes spin{to{transform:rotate(360deg)}}body{font-family:sans-serif;padding:20px;display:flex;gap:24px;align-items:center}.heart{display:inline-block;font-size:40px;color:#e0245e;animation:pulse 1.2s ease-in-out infinite}.spinner{width:32px;height:32px;border:4px solid #cfe6f5;border-top-color:#1572b6;border-radius:50%;animation:spin 0.8s linear infinite}</style></head><body><span class="heart">&#10084;</span><div class="spinner"></div></body></html>`
      },
      {
        id: "loop-while",
        category: "Animation & Transitions",
        name: "Transitions",
        description: { en: "A transition animates a change between two states: when a property changes, such as on mouse hover, the browser smooths it over time instead of jumping instantly. :hover is the state while the mouse is over the element. Without a transition a color or position change happens at once and looks harsh and cheap; with a 0.3-second transition it feels smooth and professional. translateY(-2px) moves the button two pixels up without affecting its surroundings. The same technique opens a panel: max-height from zero to 200 pixels with overflow: hidden clipping content while opening. In CSS you declare only the end state and duration, and the browser does the in-between. Use transitions for hover feedback and opening areas; do not animate expensive properties like width on many elements.", he: "מעבר (transition) מנפיש שינוי בין שני מצבים: כשמאפיין משתנה, למשל בריחוף עכבר, הדפדפן מחליק את השינוי על פני זמן במקום לקפוץ מיד. :hover הוא מצב כשהעכבר מעל האלמנט. בלי transition שינוי צבע או מיקום קורה בבת אחת ונראה חד וזול; עם transition של 0.3 שניות הוא מרגיש חלק ומקצועי. translateY(-2px) מזיז את הכפתור שני פיקסלים למעלה בלי להשפיע על הסביבה. אותה טכניקה פותחת פאנל: max-height מאפס ל-200 פיקסלים עם overflow: hidden שחותך תוכן בזמן הפתיחה. הייחוד ב-CSS: מצהירים רק על המצב הסופי ועל משך, והדפדפן עושה את הביניים. משתמשים ב-transition למשוב על ריחוף ולפתיחת אזורים; לא מנפישים מאפיינים יקרים כמו width על הרבה אלמנטים." },
        code: `.button {
  background: #1572b6;
  color: white;
  padding: 10px 20px;
  border-radius: 8px;
  /* Animate these properties over 0.3 seconds */
  transition: background 0.3s ease, transform 0.3s ease;
}

.button:hover {
  background: #0d4d7a;
  transform: translateY(-2px);
}

.panel {
  max-height: 0;
  overflow: hidden;
  transition: max-height 0.4s ease;
}

.panel.open {
  max-height: 200px;
}`,
        steps: [
          { en: "Lines 1-8: the button declares which properties transition over 0.3s.", he: "שורות 1-8: .button עם צבע, ריפוד ופינות, ו-transition שאומר: שינויי background ו-transform יוחלקו על 0.3 שניות בקצב ease." },
          { en: "Lines 10-13: hover darkens and lifts, smoothly both ways.", he: "שורות 10-13: .button:hover משנה צבע לכהה ומזיז למעלה; המעבר מחליק את שניהם, ובהסרת העכבר זה חוזר באותה חלקות." },
          { en: "Lines 15-19: a closed panel with zero height and hidden overflow.", he: "שורות 15-19: .panel סגור: max-height אפס ו-overflow hidden מסתיר את התוכן, עם transition על max-height." },
          { en: "Lines 21-23: adding the open class animates the panel open.", he: "שורות 21-23: .panel.open פותח לגובה 200 פיקסלים; הוספת המחלקה open ב-JavaScript תנפיש את הפתיחה." }
        ],
        htmlPreview: `<!DOCTYPE html><html><head><style>body{font-family:sans-serif;padding:20px}.button{background:#1572b6;color:white;padding:10px 20px;border-radius:8px;border:none;font-size:16px;cursor:pointer;transition:background 0.3s ease,transform 0.3s ease}.button:hover{background:#0d4d7a;transform:translateY(-2px)}</style></head><body><button class="button">Hover me</button></body></html>`
      },
      {
        id: "func-decl",
        category: "Variables & Functions",
        name: "CSS Functions",
        description: { en: "CSS functions compute values while the browser draws the page. calc does arithmetic between different units, such as 100% minus 32 pixels, which cannot be a fixed number because screen width changes. clamp takes a minimum, a preferred value and a maximum, giving a font that grows with the screen but never below 1.5rem or above 3rem; vw is a percent of window width. min and max pick the smaller or larger of values. color-mix blends colors. Without these functions you would write many media rules per screen size or use JavaScript for measurements. In CSS the calculation is live, changing with the window with no extra code. Use clamp for fluid typography and calc for layouts; do not complicate arithmetic when a simple fixed value suffices.", he: "פונקציות CSS מחשבות ערכים בזמן שהדפדפן מצייר את הדף. calc עושה חשבון בין יחידות שונות, כמו 100% פחות 32 פיקסלים, מה שאי אפשר לכתוב כמספר קבוע כי רוחב המסך משתנה. clamp לוקח מינימום, ערך מועדף ומקסימום, ונותן גופן שגדל עם המסך אבל לא יורד מתחת ל-1.5rem ולא עולה מעל 3rem; vw הוא אחוז מרוחב החלון. min ו-max בוחרים את הקטן או הגדול מבין ערכים. color-mix מערבב צבעים. בלי הפונקציות האלה היינו כותבים הרבה כללי מדיה לכל גודל מסך או משתמשים ב-JavaScript למדידות. הייחוד ב-CSS: החישוב חי, משתנה עם החלון בלי קוד נוסף. משתמשים ב-clamp לטיפוגרפיה גמישה וב-calc לפריסות; לא מסבכים חשבון כשערך קבוע פשוט מספיק." },
        code: `.container {
  /* Full width minus padding on both sides */
  width: calc(100% - 32px);
  max-width: 960px;
  margin: 0 auto;
}

h1 {
  /* Fluid type: never below 1.5rem, never above 3rem */
  font-size: clamp(1.5rem, 5vw, 3rem);
}

.sidebar {
  width: min(300px, 40%);
}

.hero {
  height: max(50vh, 320px);
  background: color-mix(in srgb, #1572b6 80%, white);
}`,
        steps: [
          { en: "Lines 1-6: a centered container with calculated width.", he: "שורות 1-6: .container רוחב calc(100% - 32px), מקסימום 960 פיקסלים, ו-margin: 0 auto ממרכז אותו אופקית." },
          { en: "Lines 8-11: fluid heading size via clamp.", he: "שורות 8-11: h1 עם clamp: במסך צר 1.5rem, במסך רחב 3rem, ובאמצע 5vw לפי רוחב החלון." },
          { en: "Lines 13-15: sidebar width is the smaller of 300px and 40%.", he: "שורות 13-15: .sidebar רוחב min(300px, 40%): הקטן מבין 300 פיקסלים ו-40 אחוז מהמיכל." },
          { en: "Lines 17-20: hero height is the larger value, with a mixed color background.", he: "שורות 17-20: .hero גובה max(50vh, 320px): לפחות 320 פיקסלים או חצי גובה החלון, הגדול מביניהם, ורקע מעורבב ב-color-mix." }
        ],
        htmlPreview: `<!DOCTYPE html><html><head><style>body{font-family:sans-serif;margin:0}.container{width:calc(100% - 32px);max-width:960px;margin:0 auto;padding:16px 0}h1{font-size:clamp(1.5rem,5vw,3rem);color:#1572b6;margin:0 0 8px}.hero{height:120px;border-radius:12px;background:#3d8fc4;display:flex;align-items:center;justify-content:center;color:white}</style></head><body><div class="container"><h1>Fluid heading</h1><div class="hero">calc, clamp, min, max</div></div></body></html>`
      },
      {
        id: "cond-if",
        category: "Responsive Design",
        name: "Media & Supports Queries",
        description: { en: "A media query applies rules only when a condition about the device is true, such as a narrow screen or dark mode. This is the basis of responsive design, one page adapting to phone and computer from the same code. Without it, a three-column grid on a phone would squash into unreadable text or sideways scrolling. Grid is a two-dimensional layout of rows and columns, and 1fr is an equal share of free space. prefers-color-scheme asks the user's system setting and respects it. @supports applies a rule only if the browser supports a feature, so an old browser simply ignores it instead of breaking. In CSS conditions are live, changing when a phone rotates or a window shrinks, with no JavaScript. Use media queries for width-based layout; do not build a separate mobile site when one page can adapt.", he: "שאילתת מדיה (media query) מחילה כללים רק כשתנאי על המכשיר נכון, כמו רוחב מסך קטן או מצב כהה. זה הבסיס לעיצוב רספונסיבי, דף שמתאים את עצמו לטלפון ולמחשב מאותו קוד. בלי זה, גריד של שלוש עמודות בטלפון היה נמעך לטקסט לא קריא או גלילה הצידה. grid הוא פריסה דו-ממדית בשורות ועמודות, ו-1fr הוא חלק שווה מהמקום הפנוי. prefers-color-scheme שואל את הגדרת המערכת של המשתמש ומכבד אותה. @supports מחיל כלל רק אם הדפדפן תומך בתכונה, כך שדפדפן ישן פשוט מתעלם ולא נשבר. הייחוד ב-CSS: התנאים חיים ומשתנים כשמסובבים טלפון או מקטינים חלון, בלי JavaScript. משתמשים בשאילתות מדיה לפריסה לפי רוחב; לא בונים אתר נפרד למובייל כשאותו דף יכול להתאים." },
        code: `.grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
}

/* Narrow screens get a single column */
@media (max-width: 640px) {
  .grid {
    grid-template-columns: 1fr;
  }
}

/* Respect the user's dark mode setting */
@media (prefers-color-scheme: dark) {
  body {
    background: #121212;
    color: #f0f0f0;
  }
}

/* Only when the browser supports the feature */
@supports (backdrop-filter: blur(8px)) {
  .glass {
    backdrop-filter: blur(8px);
  }
}`,
        steps: [
          { en: "Lines 1-5: a three-column grid for normal screens.", he: "שורות 1-5: .grid שלוש עמודות שוות עם רווח 16 פיקסלים, למסך רגיל." },
          { en: "Lines 8-12: one column on narrow screens.", he: "שורות 8-12: @media (max-width: 640px) מחיל עמודה אחת כשהחלון צר מ-640 פיקסלים, כמו טלפון." },
          { en: "Lines 15-20: dark colors for dark-mode users.", he: "שורות 15-20: @media (prefers-color-scheme: dark) צובע רקע כהה וטקסט בהיר למי שהגדיר מצב כהה במערכת." },
          { en: "Lines 23-27: applies backdrop blur only if supported.", he: "שורות 23-27: @supports בודק תמיכה ב-backdrop-filter, טשטוש רקע, ומחיל רק אם נתמך." }
        ],
        htmlPreview: `<!DOCTYPE html><html><head><style>body{font-family:sans-serif;padding:16px}.grid{display:grid;grid-template-columns:repeat(3,1fr);gap:12px}.grid div{background:#1572b6;color:white;border-radius:8px;padding:20px;text-align:center}@media (max-width:640px){.grid{grid-template-columns:1fr}}</style></head><body><div class="grid"><div>1</div><div>2</div><div>3</div></div><p>Resize the window: under 640px the columns stack.</p></body></html>`
      },
      {
        id: "arr-decl",
        category: "Layout: Flexbox & Grid",
        name: "Flexbox & Grid Layouts",
        description: { en: "Flexbox and Grid are CSS's two layout engines. Flexbox arranges items in one row or column, good for a toolbar: align-items aligns along the cross axis and justify-content distributes along the main axis, with space-between pushing first and last to the edges. Grid arranges rows and columns together, and repeat(auto-fit, minmax(160px, 1fr)) creates as many columns as fit the width, each at least 160 pixels, with no media queries. gap is uniform spacing between items. Without these engines you would position things with floats and tables, broken methods that are hard to maintain. In CSS layout responds to size and content by itself. Use Flexbox for one row and Grid for a gallery or page layout; do not mix without reason.", he: "Flexbox ו-Grid הם שני מנועי הפריסה של CSS. Flexbox מסדר פריטים בשורה או בעמודה אחת, וטוב לסרגל כלים: align-items מיישר לאורך הציר המשני ו-justify-content מפזר לאורך הציר הראשי, space-between דוחף את הראשון והאחרון לקצוות. Grid מסדר בשורות ובעמודות יחד, ו-repeat(auto-fit, minmax(160px, 1fr)) יוצר כמה עמודות שמתאימות לרוחב, כל אחת לפחות 160 פיקסלים, בלי שאילתות מדיה. gap הוא רווח אחיד בין פריטים. בלי המנועים האלה היינו ממקמים דברים עם float וטבלאות, שיטות שבורות וקשות לתחזוקה. הייחוד ב-CSS: הפריסה מגיבה לגודל ולתוכן לבד. משתמשים ב-Flexbox לשורה אחת וב-Grid לגלריה או לפריסת דף; לא מערבבים בלי סיבה." },
        code: `/* Flexbox: one-dimensional row or column */
.toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

/* Grid: two-dimensional, repeats as space allows */
.gallery {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
  gap: 16px;
}

.gallery img {
  width: 100%;
  border-radius: 8px;
}`,
        steps: [
          { en: "Lines 2-7: a flex toolbar spread to the edges.", he: "שורות 2-7: .toolbar הוא flex: פריטים בשורה, ממורכזים אנכית, מפוזרים לקצוות עם space-between ורווח 12." },
          { en: "Lines 10-14: an auto-fitting grid gallery.", he: "שורות 10-14: .gallery הוא grid עם עמודות אוטומטיות: כל עמודה לפחות 160 פיקסלים ומתרחבת שווה, רווח 16. במסך רחב נכנסות יותר עמודות, בצר פחות, בלי קוד נוסף." },
          { en: "Lines 16-19: gallery images fill their column width.", he: "שורות 16-19: תמונות בגלריה תופסות את כל רוחב העמודה עם פינות מעוגלות." }
        ],
        htmlPreview: `<!DOCTYPE html><html><head><style>body{font-family:sans-serif;padding:16px}.toolbar{display:flex;align-items:center;justify-content:space-between;gap:12px;background:#eaf4fb;border-radius:8px;padding:10px 14px;margin-bottom:16px}.gallery{display:grid;grid-template-columns:repeat(auto-fit,minmax(100px,1fr));gap:12px}.gallery div{background:#1572b6;color:white;border-radius:8px;padding:28px 0;text-align:center}</style></head><body><div class="toolbar"><strong>Logo</strong><span>Home</span><span>About</span></div><div class="gallery"><div>A</div><div>B</div><div>C</div><div>D</div></div></body></html>`
      },
      {
        id: "str-ops",
        category: "Typography & Text",
        name: "Typography & Text",
        description: { en: "Typography is text design: font, size, spacing and alignment decide whether reading is pleasant. font-family with fallbacks, Georgia then generic serif, says what to try if the first font is missing. line-height of 1.7 gives air between lines, and text-align: justify aligns both edges like a newspaper, but can create odd gaps in Hebrew and narrow lines. ::before creates generated content before an element, here an opening quote mark, without writing it in HTML. Truncation with an ellipsis needs three properties together: nowrap to prevent wrapping, overflow hidden to hide the excess, and text-overflow: ellipsis. Without it long text breaks layouts. In CSS the text itself stays clean in HTML and all design lives in CSS. Use truncation for list titles; do not truncate important text with no way to see it all.", he: "טיפוגרפיה היא עיצוב טקסט: גופן, גודל, ריווח ויישור קובעים אם נעים לקרוא. font-family עם רשימת חלופות, Georgia ואז serif כללי, אומר מה לנסות אם הגופן הראשון חסר. line-height של 1.7 נותן אוויר בין שורות, ו-text-align: justify מיישר את שני הצדדים כמו בעיתון, אבל עלול ליצור רווחים מוזרים בעברית ובשורות צרות. ::before יוצר תוכן מדומה לפני אלמנט, כאן מרכאות פתיחה לציטוט, בלי לכתוב אותן ב-HTML. חיתוך עם ellipsis, שלוש נקודות, דורש שלושה מאפיינים יחד: nowrap בלי שבירת שורה, overflow hidden להסתרת גלישה, ו-text-overflow: ellipsis. בלי זה טקסט ארוך שובר פריסה. הייחוד ב-CSS: הטקסט עצמו נשאר נקי ב-HTML והעיצוב כולו ב-CSS. משתמשים בחיתוך לכותרות ברשימה; לא חותכים טקסט חשוב בלי דרך לראות את כולו." },
        code: `h1 {
  font-family: Georgia, serif;
  letter-spacing: 0.02em;
  text-transform: uppercase;
}

p {
  font-size: 1rem;
  line-height: 1.7;
  text-align: justify;
}

/* Generated content before an element */
.quote::before {
  content: "\\201C";
  font-size: 2em;
  color: #1572b6;
}

/* Truncate long text with an ellipsis */
.truncate {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}`,
        steps: [
          { en: "Lines 1-5: heading font, letter spacing and uppercase transform.", he: "שורות 1-5: h1 בגופן Georgia עם חלופה, ריווח אותיות קל ו-uppercase שהופך הכול לאותיות גדולות בלי לשנות את הטקסט." },
          { en: "Lines 7-11: paragraph size, line height and justification.", he: "שורות 7-11: פסקה בגודל 1rem, גובה שורה 1.7 ויישור לשני הצדדים." },
          { en: "Lines 14-18: a generated opening quote before quotes.", he: "שורות 14-18: .quote::before מוסיף מרכאת פתיחה גדולה וכחולה לפני ציטוט; \\201C הוא קוד התו של המרכאה." },
          { en: "Lines 21-25: truncation with an ellipsis.", he: "שורות 21-25: .truncate חותך שורה ארוכה בשלוש נקודות בעזרת שלושת המאפיינים יחד." }
        ],
        htmlPreview: `<!DOCTYPE html><html><head><style>body{font-family:sans-serif;padding:20px;max-width:420px}h1{font-family:Georgia,serif;letter-spacing:0.02em;text-transform:uppercase;color:#1572b6;font-size:24px}p{line-height:1.7;text-align:justify}.truncate{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;background:#eaf4fb;padding:8px;border-radius:6px}</style></head><body><h1>Typography</h1><p>Line height and alignment decide how comfortable a paragraph feels to read.</p><div class="truncate">This very long line of text gets cut off with an ellipsis instead of wrapping</div></body></html>`
      },
      {
        id: "class-decl",
        category: "Selectors & Basics",
        name: "Selectors",
        description: { en: "A selector chooses which elements a CSS rule styles. .card selects by class, a label that can go on many elements, and is the main tool. #main-header selects by id, a unique identifier for one element. A descendant selector, nav a, picks every link inside a nav at any depth, and a child selector, ul.menu > li, only direct children. An attribute selector, input[type=\"email\"], picks by attribute and value. Pseudo-classes such as :first-child, :nth-child(even) and :hover pick by position or state. Without precise selectors you would add a class to every element separately. Specificity decides when two rules conflict: id beats class, and class beats a tag. In CSS selection works by structure and state, not only by name. Use classes mainly; do not use id for repeated styling.", he: "בורר (selector) בוחר אילו אלמנטים כלל CSS מעצב. .card בוחר לפי class, תווית שאפשר לשים על הרבה אלמנטים, וזה הכלי העיקרי. #main-header בוחר לפי id, מזהה ייחודי לאלמנט אחד בדף. בורר צאצא, nav a, בוחר כל קישור בתוך ניווט בכל עומק, ובורר ילד, ul.menu > li, רק ילדים ישירים. בורר תכונה, input[type=\"email\"], בוחר לפי תכונה וערך. פסאודו-מחלקות כמו :first-child, :nth-child(even) ו-:hover בוחרות לפי מיקום או מצב. בלי בוררים מדויקים היינו מוסיפים class לכל אלמנט בנפרד. ספציפיות היא כלל ההכרעה כששני כללים מתנגשים: id מנצח class, ו-class מנצח תגית. הייחוד ב-CSS: הבחירה לפי מבנה ומצב, לא רק לפי שם. משתמשים בעיקר ב-class; לא משתמשים ב-id לעיצוב חוזר." },
        code: `/* Class selector: reusable, the workhorse of CSS */
.card { border: 1px solid #ddd; }

/* ID selector: one unique element */
#main-header { position: sticky; top: 0; }

/* Descendant: any link inside the nav */
nav a { text-decoration: none; }

/* Child: only direct list items */
ul.menu > li { display: inline-block; }

/* Attribute selector */
input[type="email"] { border-color: #1572b6; }

/* Pseudo-classes: state and position */
li:first-child { font-weight: bold; }
li:nth-child(even) { background: #f5f9fc; }
a:hover { color: #0d4d7a; }`,
        steps: [
          { en: "Line 2: styles every card class element.", he: "שורה 2: .card { border } מעצב כל אלמנט עם class card." },
          { en: "Line 5: the unique header sticks to the top on scroll.", he: "שורה 5: #main-header עם position: sticky נשאר דבוק לראש המסך בגלילה." },
          { en: "Line 8: removes underlines from nav links only.", he: "שורה 8: nav a מסיר קו תחתון מקישורים בתוך ניווט בלבד." },
          { en: "Line 11: only direct menu items, shown inline.", he: "שורה 11: ul.menu > li רק פריטים ישירים של התפריט, לא רשימות מקוננות, מוצגים בשורה." },
          { en: "Line 14: styles email inputs only.", he: "שורה 14: input[type=\"email\"] צובע גבול של שדות אימייל בלבד." },
          { en: "Lines 17-19: first item bold, even items shaded, hover recolors links.", he: "שורות 17-19: פריט ראשון מודגש, פריטים זוגיים עם רקע בהיר, וקישור בריחוף משנה צבע." }
        ],
        htmlPreview: `<!DOCTYPE html><html><head><style>body{font-family:sans-serif;padding:16px}ul.menu{list-style:none;padding:0}ul.menu>li{display:inline-block;background:#eaf4fb;border-radius:6px;padding:6px 12px;margin-right:8px}li:first-child{font-weight:bold}a{color:#1572b6;text-decoration:none}a:hover{color:#0d4d7a}</style></head><body><ul class="menu"><li>First</li><li>Second</li><li>Third</li></ul><a href="#">A styled link</a></body></html>`
      },
      {
        id: "advanced-has-container",
        category: "Responsive Design",
        name: ":has() & Container Queries",
        description: { en: ":has() is a selector choosing an element by what is inside it, something CSS could not do for many years and needed JavaScript for. .card:has(img) styles a card only if it contains an image, for example with no padding so the image touches the edges. form:has(input:invalid) dims a submit button while any field is invalid, with no code. A container query responds to the component's own size, not the window: you set container-type on the parent, then @container applies rules by its width. Without it, the same widget in a narrow sidebar and a wide area would need window-based rules that do not know where the widget sits. In modern CSS components adapt to their context. Use :has for content-based styling and container queries for reusable components; check browser support for older projects.", he: ":has() הוא בורר שבוחר אלמנט לפי מה שיש בתוכו, משהו ש-CSS לא ידע לעשות שנים רבות ונדרש בשבילו JavaScript. .card:has(img) מעצב כרטיס רק אם יש בו תמונה, למשל בלי ריפוד כדי שהתמונה תיגע בקצוות. form:has(input:invalid) מכבה כפתור שליחה כל עוד שדה אחד לא תקין, בלי קוד. שאילתת מיכל (container query) מגיבה לגודל של הרכיב עצמו ולא של החלון: מגדירים container-type על ההורה, ואז @container מחיל כללים לפי רוחבו. בלי זה, אותו ווידג'ט בסרגל צד צר ובאזור רחב היה צריך כללים לפי חלון, שלא יודעים איפה הווידג'ט נמצא. הייחוד ב-CSS המודרנית: רכיבים מתאימים את עצמם להקשר. משתמשים ב-:has לעיצוב לפי תוכן ובשאילתות מיכל לרכיבים חוזרים; בודקים תמיכת דפדפנים לפרויקט ותיק." },
        code: `/* :has() styles a parent based on what is inside it */
.card:has(img) {
  padding: 0;
  overflow: hidden;
}

form:has(input:invalid) button[type="submit"] {
  opacity: 0.5;
  pointer-events: none;
}

/* Container queries respond to the component, not the viewport */
.sidebar {
  container-type: inline-size;
}

.widget {
  display: flex;
  flex-direction: column;
}

@container (min-width: 400px) {
  .widget {
    flex-direction: row;
    gap: 16px;
  }
}`,
        steps: [
          { en: "Lines 2-5: a card containing an image loses its padding.", he: "שורות 2-5: כרטיס עם תמונה מקבל padding אפס ו-overflow hidden, כדי שהתמונה תמלא את הקצוות. כרטיס בלי תמונה לא מושפע." },
          { en: "Lines 7-10: an invalid field dims and disables submit.", he: "שורות 7-10: טופס עם שדה לא תקין מעמעם את כפתור השליחה וחוסם לחיצה עליו עם pointer-events: none." },
          { en: "Lines 13-15: the sidebar becomes a query container.", he: "שורות 13-15: .sidebar מוגדר כמיכל שאילתה לפי רוחב." },
          { en: "Lines 17-20: the widget defaults to a column.", he: "שורות 17-20: .widget ברירת מחדל בעמודה, מתאים למיכל צר." },
          { en: "Lines 22-27: a wide container switches the widget to a row.", he: "שורות 22-27: כשהמיכל רחב מ-400 פיקסלים, הווידג'ט עובר לשורה עם רווח, גם אם החלון עצמו לא השתנה." }
        ],
        htmlPreview: `<!DOCTYPE html><html><head><style>body{font-family:sans-serif;padding:20px}.card{border:2px solid #1572b6;border-radius:12px;padding:16px;max-width:320px}.card:has(img){padding:0;overflow:hidden}.card p{padding:0 16px 12px}img{display:block;width:100%}</style></head><body><div class="card"><img src="https://picsum.photos/320/120" alt="Random"><p>This card lost its padding because it contains an image.</p></div></body></html>`
      },
      {
        id: "input-basic",
        category: "Interaction States",
        name: "Reacting to User Input",
        description: { en: "State pseudo-classes respond to user actions without JavaScript: :hover when the mouse is over, :focus when a field receives typing, :focus-visible when focus came from the keyboard and needs a clear ring, and :checked when a checkbox is ticked. The sibling selector, +, picks the element immediately after, so ticking a checkbox strikes through the label after it. accent-color colors the checkbox itself in the brand color in one line. Without these states the user gets no feedback about where they are, and keyboard navigation without a focus ring is impossible for people with disabilities. In CSS a whole interaction needs no code. Use :focus-visible for an accessible ring; never remove outline without a clear replacement.", he: "פסאודו-מחלקות מצב מגיבות לפעולות משתמש בלי JavaScript: :hover כשהעכבר מעל, :focus כשהשדה מקבל הקלדה, :focus-visible כשהפוקוס הגיע מהמקלדת וצריך טבעת ברורה, ו-:checked כשצ'קבוקס מסומן. בורר אח, סימן +, בוחר את האלמנט מיד אחרי, כך שסימון צ'קבוקס מוחק בקו את התווית שאחריו. accent-color צובע את הצ'קבוקס עצמו בצבע המותג בשורה אחת. בלי המצבים האלה משתמש לא מקבל משוב איפה הוא נמצא, וניווט מקלדת בלי טבעת פוקוס הוא בלתי אפשרי לאנשים עם מוגבלות. הייחוד ב-CSS: אינטראקציה שלמה בלי קוד. משתמשים ב-:focus-visible לטבעת נגישות; לא מסירים outline בלי חלופה ברורה." },
        code: `button:hover {
  background: #0d4d7a;
}

/* Clear keyboard focus ring for accessibility */
button:focus-visible,
input:focus-visible {
  outline: 3px solid #7cc0ea;
  outline-offset: 2px;
}

input:focus {
  border-color: #1572b6;
}

/* Pure CSS toggle: checkbox state drives the label */
input[type="checkbox"] {
  accent-color: #1572b6;
}

input[type="checkbox"]:checked + label {
  text-decoration: line-through;
  color: #888;
}`,
        steps: [
          { en: "Lines 1-3: a hovered button darkens.", he: "שורות 1-3: כפתור בריחוף מתכהה." },
          { en: "Lines 6-10: a clear focus ring for keyboard users.", he: "שורות 6-10: :focus-visible נותן טבעת כחולה עבה עם רווח, לניווט מקלדת." },
          { en: "Lines 12-14: a focused field gets a blue border.", he: "שורות 12-14: שדה בפוקוס מקבל גבול כחול." },
          { en: "Lines 17-19: accent-color brands the checkbox.", he: "שורות 17-19: accent-color צובע את הצ'קבוקס בכחול המותג." },
          { en: "Lines 21-24: a checked box strikes through its label.", he: "שורות 21-24: צ'קבוקס מסומן מוחק בקו ומאפיר את התווית שאחריו, כמו משימה שהושלמה." }
        ],
        htmlPreview: `<!DOCTYPE html><html><head><style>body{font-family:sans-serif;padding:20px}button{background:#1572b6;color:white;border:none;padding:10px 20px;border-radius:8px;cursor:pointer}button:hover{background:#0d4d7a}input[type=text]{display:block;margin:14px 0;padding:8px;border:1px solid #ccc;border-radius:6px}input:focus{border-color:#1572b6;outline:none}input[type=checkbox]{accent-color:#1572b6}input[type=checkbox]:checked+label{text-decoration:line-through;color:#888}</style></head><body><button>Hover me</button><input type="text" placeholder="Click to focus"><input type="checkbox" id="done"><label for="done">Mark as done</label></body></html>`
      },
      {
        id: "errors-try",
        category: "Variables & Functions",
        name: "Fallback Values",
        description: { en: "CSS is built to forgive: an unknown or unsupported declaration is simply ignored and the rest of the rule keeps working, unlike a programming language where one error stops everything. So you write a safe value first and an advanced one after: an old browser uses the first, a new one overrides with the second. var with a fallback, var(--text-color, #222), gives a default if the variable is undefined. A typo such as widht is silently ignored, which is also a downside: a styling bug is not reported. @supports not applies an alternative only when support is missing, such as flex instead of grid. In CSS this is progressive enhancement: everyone gets a working base and new browsers get more. Use fallbacks for new features; do not trust a typo to reveal itself, check on screen.", he: "CSS בנוי לסלוח: הצהרה לא מוכרת או לא נתמכת פשוט מתעלמים ממנה, ושאר הכלל ממשיך לעבוד, בניגוד לשפת תכנות שבה שגיאה אחת עוצרת הכול. לכן כותבים ערך בטוח קודם וערך מתקדם אחריו: דפדפן ישן ישתמש בראשון, חדש ידרוס בשני. var עם ערך חלופי, var(--text-color, #222), נותן ברירת מחדל אם המשתנה לא הוגדר. טעות כתיב כמו widht מתעלמים ממנה בשקט, וזה גם חיסרון: באג עיצוב לא מדווח. @supports not מחיל חלופה רק כשאין תמיכה, למשל flex במקום grid. הייחוד ב-CSS: שיפור הדרגתי, כולם מקבלים בסיס עובד ודפדפנים חדשים מקבלים יותר. משתמשים בחלופות לתכונות חדשות; לא סומכים על זה ששגיאת כתיב תתגלה לבד, בודקים במסך." },
        code: `.box {
  /* Older browsers use the first line, newer ones the second */
  background: #1572b6;
  background: linear-gradient(135deg, #1572b6, #33a1e0);

  /* var() with a fallback if the variable is missing */
  color: var(--text-color, #222);
  padding: var(--box-padding, 16px);

  /* A typo is simply ignored, the rest still applies */
  widht: 200px;
  width: 200px;
}

@supports not (display: grid) {
  .gallery {
    display: flex;
    flex-wrap: wrap;
  }
}`,
        steps: [
          { en: "Lines 2-4: a plain background first, then a gradient for new browsers.", he: "שורות 2-4: רקע כחול פשוט קודם, ואז מעבר צבע; דפדפן שלא מכיר מעבר נשאר עם הכחול." },
          { en: "Lines 6-8: var fallbacks for color and padding.", he: "שורות 6-8: var עם חלופה: אם --text-color לא הוגדר, הצבע #222; אם --box-padding חסר, הריפוד 16." },
          { en: "Lines 10-12: the widht typo is ignored, the valid width works.", he: "שורות 10-12: widht היא טעות כתיב שמתעלמים ממנה, ו-width התקין שאחריה עובד." },
          { en: "Lines 15-20: flex fallback when grid is unsupported.", he: "שורות 15-20: אם אין תמיכת grid, הגלריה עוברת ל-flex עם גלישת שורות." }
        ],
        htmlPreview: `<!DOCTYPE html><html><head><style>body{font-family:sans-serif;padding:20px}.box{background:#1572b6;background:linear-gradient(135deg,#1572b6,#33a1e0);color:var(--text-color,#fff);padding:var(--box-padding,16px);width:220px;border-radius:12px}</style></head><body><div class="box">Fallbacks keep this box styled everywhere.</div></body></html>`
      }
    ]
  }
];

export const extraOperationsByLanguage: Record<string, Operation[]> = {
  html: [
    {
      id: "input-basic",
      category: "Forms",
      name: "Input Types",
      description: { en: "The type attribute of an input field decides which control the browser shows: search a search field, date a date picker with a calendar, range a slider with min and max, color a color picker, number a numeric field with arrows and bounds. Without these types you would build a calendar and color picker from scratch in JavaScript, with bugs and testing in every browser. With the right type you get a familiar control, a fitting phone keyboard, such as a numeric keypad for number, and built-in validity checking. A label wrapping the field connects the caption without an id. In HTML much behavior comes free from the browser. Use the exact type for the data; do not use type=\"number\" for a phone number or credit card, where arrows and leading zeros hurt.", he: "תכונת type של שדה input קובעת איזה פקד הדפדפן מציג: search שדה חיפוש, date בוחר תאריך עם לוח שנה, range מחוון הזזה עם min ו-max, color בוחר צבע, number שדה מספרי עם חצים וגבולות. בלי הסוגים האלה היינו בונים לוח שנה ובוחר צבע מאפס ב-JavaScript, עם באגים ובדיקות בכל דפדפן. עם type נכון מקבלים פקד מוכר, מקלדת מתאימה בטלפון, למשל מקלדת מספרים לשדה number, ובדיקת תקינות מובנית. label עוטף את השדה ומחבר תווית בלי צורך ב-id. הייחוד ב-HTML: הרבה התנהגות מגיעה מהדפדפן חינם. משתמשים בסוג המדויק לנתון; לא משתמשים ב-type=\"number\" למספר טלפון או לכרטיס אשראי, כי חצים ואפסים מובילים מזיקים שם." },
      code: `<form>
  <label>
    Search
    <input type="search" placeholder="Search...">
  </label>

  <label>
    Birthday
    <input type="date">
  </label>

  <label>
    Volume
    <input type="range" min="0" max="100" value="50">
  </label>

  <label>
    Favorite color
    <input type="color" value="#e34c26">
  </label>

  <label>
    Quantity
    <input type="number" min="1" max="10" value="1">
  </label>
</form>`,
      steps: [
        { en: "Lines 1-5: a search field with a placeholder.", he: "שורות 1-5: טופס עם שדה חיפוש ו-placeholder, טקסט רמז שנעלם בהקלדה." },
        { en: "Lines 7-10: a date picker field.", he: "שורות 7-10: שדה date פותח בוחר תאריך של הדפדפן." },
        { en: "Lines 12-15: a slider from 0 to 100 starting at 50.", he: "שורות 12-15: range מחוון מ-0 עד 100 שמתחיל ב-50." },
        { en: "Lines 17-20: a color picker starting orange.", he: "שורות 17-20: color בוחר צבע שמתחיל בכתום #e34c26." },
        { en: "Lines 22-25: a number field between 1 and 10.", he: "שורות 22-25: number בין 1 ל-10 שמתחיל ב-1, עם חצי הגדלה והקטנה." },
        { en: "Line 26: closes the form.", he: "שורה 26: סגירת הטופס." }
      ],
      htmlPreview: `<!DOCTYPE html><html><head><style>body{font-family:sans-serif;padding:16px}label{display:block;margin:10px 0;font-weight:600}input{display:block;margin-top:4px;padding:6px;border:1px solid #ccc;border-radius:4px}</style></head><body><form><label>Search<input type="search" placeholder="Search..."></label><label>Birthday<input type="date"></label><label>Volume<input type="range" min="0" max="100" value="50"></label><label>Favorite color<input type="color" value="#e34c26"></label><label>Quantity<input type="number" min="1" max="10" value="1"></label></form></body></html>`
    },
    {
      id: "files-read-write",
      category: "Media & Files",
      name: "File Upload & Download",
      description: { en: "File upload uses input type=\"file\": the browser opens the operating system's file picker. accept=\"image/*\" limits selection to images, and multiple allows choosing several files at once. Download uses an ordinary link with the download attribute, telling the browser to save the file instead of navigating to it, optionally under a different name. Without these you would need complex and risky JavaScript for file access; the browser guards security and never lets a page read files without the user's choice. Note accept is only a hint to the picker, not a security check; the server must truly validate the file. In HTML upload and download are built-in features, not libraries. Use accept to help the user; never rely on it for security.", he: "העלאת קובץ נעשית עם input type=\"file\": הדפדפן פותח בוחר קבצים של מערכת ההפעלה. accept=\"image/*\" מגביל את הבחירה לתמונות, ו-multiple מאפשר לבחור כמה קבצים בבת אחת. הורדה נעשית עם קישור רגיל ותכונת download, שאומרת לדפדפן לשמור את הקובץ במקום לנווט אליו, ואפשר גם לתת שם שונה לשמירה. בלי אלה היינו צריכים JavaScript מורכב ומסוכן לגישה לקבצים; הדפדפן שומר על אבטחה ולא נותן לדף לקרוא קבצים בלי בחירת המשתמש. שימו לב ש-accept הוא רק רמז לבוחר, לא בדיקת אבטחה; השרת חייב לבדוק את הקובץ באמת. הייחוד ב-HTML: העלאה והורדה הן תכונות מובנות, לא ספריות. משתמשים ב-accept כדי להקל על המשתמש; לא סומכים עליו לאבטחה." },
      code: `<!-- Pick one or more files, images only -->
<label>
  Upload photos
  <input type="file" accept="image/*" multiple>
</label>

<!-- Download a file instead of navigating to it -->
<a href="/files/report.pdf" download>
  Download the report (PDF)
</a>

<!-- The download name can differ from the real file name -->
<a href="/files/data-2025.csv" download="sales.csv">
  Download sales data
</a>`,
      steps: [
        { en: "Lines 1-5: a file field accepting multiple images.", he: "שורות 1-5: תווית עם שדה קובץ שמקבל תמונות בלבד וכמה קבצים יחד." },
        { en: "Lines 7-10: a download link for the PDF.", he: "שורות 7-10: קישור עם download מוריד את report.pdf במקום לפתוח אותו." },
        { en: "Lines 12-15: saves the file under a friendlier name.", he: "שורות 12-15: download=\"sales.csv\" שומר את data-2025.csv בשם ידידותי יותר." }
      ],
      htmlPreview: `<!DOCTYPE html><html><head><style>body{font-family:sans-serif;padding:16px}label{display:block;margin-bottom:16px;font-weight:600}input{display:block;margin-top:6px}a{display:block;margin:8px 0;color:#e34c26}</style></head><body><label>Upload photos<input type="file" accept="image/*" multiple></label><a href="#">Download the report (PDF)</a><a href="#">Download sales data</a></body></html>`
    },
    {
      id: "errors-try",
      category: "Form Validation",
      name: "Form Validation",
      description: { en: "Built-in HTML form validation checks input before submission, with no JavaScript. required forbids an empty field, minlength demands a minimum length, type=\"email\" checks address shape, pattern is a regular expression, a character template the value must match, title explains the rule in the error message, and min and max bound a number. When the user submits an invalid value, the browser stops, marks the field and shows a message in the user's language. Without it every check would be manual code, and one mistake would let bad data reach the server. Important: browser validation is for convenience only; an attacker can bypass it, so the server must always check again. In HTML a ready, accessible error experience comes free. Use built-in validation as a first line; never rely on it for security.", he: "אימות טופס מובנה ב-HTML בודק קלט לפני שליחה, בלי שורת JavaScript. required אוסר שדה ריק, minlength דורש אורך מינימלי, type=\"email\" בודק מבנה כתובת, pattern הוא ביטוי רגולרי, תבנית תווים שהערך חייב להתאים לה, ו-title מסביר את הכלל בהודעת השגיאה, ו-min ו-max מגבילים מספר. כשהמשתמש לוחץ שליחה עם ערך לא תקין, הדפדפן עוצר, מסמן את השדה ומציג הודעה בשפת המשתמש. בלי זה כל בדיקה הייתה קוד ידני, וטעות אחת הייתה מכניסה נתון שגוי לשרת. חשוב: אימות בדפדפן הוא לנוחות בלבד; תוקף יכול לעקוף אותו, אז השרת חייב לבדוק שוב תמיד. הייחוד ב-HTML: חוויית שגיאה מוכנה ונגישה חינם. משתמשים באימות מובנה כקו ראשון; לא מסתמכים עליו לאבטחה." },
      code: `<form>
  <!-- required: cannot be submitted empty -->
  <label>
    Name
    <input type="text" required minlength="2"
           placeholder="Your name">
  </label>

  <!-- type=email checks the address format -->
  <label>
    Email
    <input type="email" required
           placeholder="your@email.com">
  </label>

  <!-- pattern adds a custom rule, title explains it -->
  <label>
    Username (letters and spaces)
    <input type="text" pattern="[A-Za-z ]+"
           title="Letters and spaces only">
  </label>

  <label>
    Age (18 to 99)
    <input type="number" min="18" max="99" required>
  </label>

  <button type="submit">Sign up</button>
</form>`,
      steps: [
        { en: "Lines 1-7: a required name with minimum length 2.", he: "שורות 1-7: שדה שם חובה עם minlength של 2; שליחה ריקה או עם תו אחד תיעצר." },
        { en: "Lines 9-14: a required email; a missing @ is rejected.", he: "שורות 9-14: שדה אימייל חובה; כתובת בלי @ תידחה על ידי הדפדפן." },
        { en: "Lines 16-21: a pattern allowing only letters and spaces.", he: "שורות 16-21: pattern=\"[A-Za-z ]+\" מתיר רק אותיות אנגליות ורווחים, ו-title מסביר זאת בהודעה." },
        { en: "Lines 23-26: an age between 18 and 99, required.", he: "שורות 23-26: גיל מספרי בין 18 ל-99, חובה." },
        { en: "Lines 28-29: submit button; validation runs before sending.", he: "שורות 28-29: כפתור שליחה וסגירת הטופס; האימות רץ בלחיצה לפני כל שליחה." }
      ],
      htmlPreview: `<!DOCTYPE html><html><head><style>body{font-family:sans-serif;padding:16px}label{display:block;margin:10px 0;font-weight:600}input{display:block;margin-top:4px;padding:6px 10px;border:1px solid #ccc;border-radius:4px;width:220px}button{background:#e34c26;color:#fff;border:none;padding:8px 16px;border-radius:4px;cursor:pointer}</style></head><body><form><label>Name<input type="text" required minlength="2" placeholder="Your name"></label><label>Email<input type="email" required placeholder="your@email.com"></label><label>Username (letters and spaces)<input type="text" pattern="[A-Za-z ]+" title="Letters and spaces only"></label><label>Age (18 to 99)<input type="number" min="18" max="99" required></label><button type="submit">Sign up</button></form><p>Try submitting with an invalid email.</p></body></html>`
    }
  ],
  python: [
    {
      id: "input-basic",
      category: "Input",
      name: "User Input",
      description: { en: "input() reads a line from the keyboard and always returns it as a string, text, even if the user typed a number. The argument is a prompt shown before typing. To do arithmetic you must convert with int() for integers or float() for decimals; adding a string to a number throws an error, and adding two strings just glues them, so \"30\" + \"1\" gives \"301\", not 31. Without input a program always works on the same fixed values. If the user types text instead of a number, int() throws ValueError, so in a real program you wrap it in try. In Python input is simple and built in, no libraries needed. Use it for terminal programs and learning; never trust input without checking.", he: "input() קורא שורה מהמקלדת ומחזיר אותה תמיד כמחרוזת, טקסט, גם אם המשתמש הקליד מספר. הארגומנט הוא בקשה שמוצגת לפני ההקלדה. כדי לעשות חשבון חייבים להמיר עם int() למספר שלם או float() לעשרוני; חיבור מחרוזת למספר זורק שגיאה, וחיבור שתי מחרוזות פשוט מדביק אותן, אז \"30\" + \"1\" נותן \"301\" ולא 31. בלי קלט תוכנית תמיד עובדת על אותם ערכים קבועים. אם המשתמש מקליד טקסט במקום מספר, int() זורק ValueError, ולכן בתוכנית אמיתית עוטפים ב-try. הייחוד ב-Python: input פשוט ומובנה, בלי ספריות. משתמשים בו לתוכניות טרמינל וללימוד; לא סומכים על קלט בלי בדיקה." },
      code: `name = input("Your name: ")
age_text = input("Your age: ")

# input() returns str, so convert before doing math
age = int(age_text)

print(f"Hello, {name}! Next year you will be {age + 1}.")`,
      steps: [
        { en: "Line 1: prompts and reads the name as text.", he: "שורה 1: input(\"Your name: \") מציג בקשה ומחזיר את מה שהוקלד כטקסט לתוך name." },
        { en: "Line 2: reads the age, still as text.", he: "שורה 2: age_text קורא גיל, אבל עדיין כטקסט, למשל \"30\"." },
        { en: "Line 5: converts to the number 30, or throws on text.", he: "שורה 5: int(age_text) ממיר למספר 30; אם הוקלד טקסט, כאן תיזרק שגיאה." },
        { en: "Line 7: prints the greeting with real arithmetic.", he: "שורה 7: f-string מדפיס Hello, Alice! Next year you will be 31. כי age + 1 הוא חשבון אמיתי." }
      ],
      output: `Your name: Alice
Your age: 30
Hello, Alice! Next year you will be 31.`
    },
    {
      id: "files-read-write",
      category: "Files",
      name: "Read & Write Files",
      description: { en: "A file stores information on disk after the program closes. open opens a file: mode \"w\" writes, creating or overwriting, and the default is reading. with is a context manager that closes the file automatically at the end of the block, even if an error occurs midway; without with it is easy to forget close and lose buffered data. encoding=\"utf-8\" sets a character encoding supporting Hebrew, instead of trusting the system default. read reads all content into one string, and looping over the file reads line by line, economical for large files. strip removes spaces and newline from the ends. In Python, with and line-by-line iteration make file work safe and short. Always use with; never open a file without closing it.", he: "קובץ שומר מידע על הדיסק אחרי שהתוכנית נסגרת. open פותח קובץ: מצב \"w\" כותב ויוצר או דורס, וברירת המחדל היא קריאה. with הוא מנהל הקשר שסוגר את הקובץ אוטומטית בסוף הבלוק, גם אם קורית שגיאה באמצע; בלי with קל לשכוח close ולאבד נתונים שנשארו במאגר. encoding=\"utf-8\" קובע קידוד תווים שתומך בעברית, ולא לסמוך על ברירת המחדל של המערכת. read קורא את כל התוכן למחרוזת אחת, ומעבר בלולאה על הקובץ קורא שורה שורה, חסכוני לקבצים גדולים. strip מסיר רווחים וירידת שורה מהקצוות. הייחוד ב-Python: with ומעבר שורה-שורה הופכים עבודה עם קבצים לבטוחה וקצרה. משתמשים ב-with תמיד; לא פותחים קובץ בלי לסגור." },
      code: `# Write to a file
with open("notes.txt", "w", encoding="utf-8") as f:
    f.write("First line\\n")
    f.write("Second line\\n")

# Read the whole file
with open("notes.txt", encoding="utf-8") as f:
    content = f.read()
print(content)

# Or iterate line by line
with open("notes.txt", encoding="utf-8") as f:
    for line in f:
        print("Line:", line.strip())`,
      steps: [
        { en: "Lines 2-4: writes two lines and auto-closes.", he: "שורות 2-4: with פותח notes.txt לכתיבה, כותב שתי שורות עם \\n, וסוגר אוטומטית ביציאה מהבלוק." },
        { en: "Lines 7-9: reads all and prints both lines plus a blank.", he: "שורות 7-9: פותחים לקריאה, read מביא את כל התוכן, ו-print מדפיס שתי שורות ועוד שורה ריקה מה-\\n האחרון." },
        { en: "Lines 12-14: line-by-line printing with strip.", he: "שורות 12-14: מעבר שורה שורה עם strip מדפיס Line: First line ואז Line: Second line." }
      ],
      output: `First line
Second line

Line: First line
Line: Second line`
    },
    {
      id: "errors-try",
      category: "Error Handling",
      name: "Try / Except / Finally",
      description: { en: "An exception reports an error and stops normal flow until handled. raise throws an exception of a specific type, ValueError for an invalid value, with a message. try wraps code that may fail, except catches a specific type and handles it, and finally always runs, for cleanup. Without exceptions you would check an error code after every operation, easily forgetting and continuing with bad data. Converting int(\"thirty\") throws ValueError, exactly what happens when a user types text instead of a number. In Python exceptions are a normal part of the language; even loop internals use them. Catch an exact type, not a bare except that catches everything and hides bugs; do not use exceptions for expected normal flow.", he: "חריגה (exception) מדווחת על שגיאה ועוצרת זרימה רגילה עד שמטפלים בה. raise זורק חריגה מסוג מסוים, ValueError לערך לא תקין, עם הודעה. try עוטף קוד שעלול להיכשל, except תופס סוג מסוים ומטפל, ו-finally רץ תמיד, לניקוי. בלי חריגות היינו בודקים קוד שגיאה אחרי כל פעולה, וקל לשכוח ולהמשיך עם נתון שגוי. המרת int(\"thirty\") זורקת ValueError, וזה בדיוק מה שקורה כשמשתמש מקליד טקסט במקום מספר. הייחוד ב-Python: חריגות הן חלק רגיל מהשפה, אפילו סיום לולאה פנימי משתמש בהן. תופסים סוג מדויק ולא except חשוף שתופס הכול ומסתיר באגים; לא משתמשים בחריגות לזרימה רגילה צפויה." },
      code: `def divide(a, b):
    if b == 0:
        raise ValueError("Cannot divide by zero")
    return a / b

try:
    print(divide(10, 2))
    print(divide(10, 0))
except ValueError as e:
    print(f"Error: {e}")
finally:
    print("Done, cleanup runs either way.")

# Converting user input can fail too
try:
    age = int("thirty")
except ValueError:
    print("That is not a number.")`,
      steps: [
        { en: "Lines 1-4: divide raises on a zero divisor.", he: "שורות 1-4: divide זורק ValueError כש-b הוא 0, אחרת מחזיר a / b, חילוק שנותן עשרוני." },
        { en: "Lines 6-8: prints 5.0, then throws.", he: "שורות 6-8: בתוך try, divide(10, 2) מדפיס 5.0, ואז divide(10, 0) זורק ועוצר את ה-try." },
        { en: "Lines 9-10: except prints the error.", he: "שורות 9-10: except ValueError as e תופס ומדפיס Error: Cannot divide by zero." },
        { en: "Lines 11-12: finally always runs.", he: "שורות 11-12: finally רץ בכל מקרה ומדפיס Done, cleanup runs either way." },
        { en: "Lines 15-18: failed conversion prints a message.", he: "שורות 15-18: int(\"thirty\") נכשל ו-except מדפיס That is not a number." }
      ],
      output: `5.0
Error: Cannot divide by zero
Done, cleanup runs either way.
That is not a number.`
    },
    {
      id: "sort-search",
      category: "Sorting & Searching",
      name: "Sorting & Searching",
      description: { en: "Sorting arranges values in order, and searching finds a value. sorted returns a new sorted list without touching the original, and sort sorts the list itself in place. reverse=True flips the order, and key=len sorts by length instead of value, because key is a function computing each element's comparison key. in checks presence by scanning, index returns the first position and throws if absent, and bisect performs binary search on a sorted list, halving the range each step, returning the insertion position. Without built-in methods you would write sorting yourself and risk bugs; Python's sort is fast and stable, keeping the order of equals. In Python, key turns any complex sort into one line. Use sorted when the original matters and sort when it does not; do not use index without confirming presence.", he: "מיון מסדר ערכים לפי סדר, וחיפוש מוצא ערך. sorted מחזיר רשימה חדשה ממוינת בלי לגעת במקור, ו-sort ממיין את הרשימה עצמה במקום. reverse=True הופך סדר, ו-key=len ממיין לפי אורך במקום לפי ערך, כי key היא פונקציה שמחשבת לכל איבר את מפתח ההשוואה. in בודק הימצאות בסריקה, index מחזיר מיקום ראשון וזורק שגיאה אם לא נמצא, ו-bisect מבצע חיפוש בינארי ברשימה ממוינת, חוצֶה את הטווח בכל צעד, ומחזיר את מיקום ההכנסה. בלי שיטות מובנות היינו כותבים מיון לבד ומסתכנים בבאגים; המיון של Python מהיר ויציב, שומר סדר של שווים. הייחוד ב-Python: key הופך כל מיון מורכב לשורה אחת. משתמשים ב-sorted כשהמקור חשוב וב-sort כשלא; לא משתמשים ב-index בלי לוודא הימצאות." },
      code: `import bisect

nums = [3, 1, 4, 1, 5, 9, 2, 6]

print(sorted(nums))            # new list, original untouched
print(sorted(nums, reverse=True))

words = ["banana", "kiwi", "apple"]
print(sorted(words, key=len))  # sort by length

nums.sort()                    # sorts in place
print(nums)
print(5 in nums)               # membership test
print(nums.index(5))           # first position of 5

# Binary search position in a sorted list
print(bisect.bisect_left(nums, 5))`,
      steps: [
        { en: "Lines 1-3: imports bisect and defines the list.", he: "שורות 1-3: מייבאים bisect ומגדירים nums לא ממוינת." },
        { en: "Line 5: sorted prints a new sorted list.", he: "שורה 5: sorted מדפיס [1, 1, 2, 3, 4, 5, 6, 9] והמקור לא השתנה." },
        { en: "Line 6: prints descending order.", he: "שורה 6: reverse מדפיס [9, 6, 5, 4, 3, 2, 1, 1]." },
        { en: "Lines 8-9: sorts words by length.", he: "שורות 8-9: מיון מילים לפי אורך: kiwi ארבע אותיות, apple חמש, banana שש." },
        { en: "Lines 11-12: sorts in place and prints.", he: "שורות 11-12: nums.sort ממיין במקום ומדפיס את הרשימה הממוינת." },
        { en: "Lines 13-14: membership and index checks.", he: "שורות 13-14: 5 in nums מדפיס True ו-index(5) מדפיס 5." },
        { en: "Line 17: bisect_left returns 5.", he: "שורה 17: bisect_left מחזיר 5, המיקום הראשון של 5 ברשימה הממוינת." }
      ],
      output: `[1, 1, 2, 3, 4, 5, 6, 9]
[9, 6, 5, 4, 3, 2, 1, 1]
['kiwi', 'apple', 'banana']
[1, 1, 2, 3, 4, 5, 6, 9]
True
5
5`
    }
  ],
  javascript: [
    {
      id: "input-basic",
      category: "Input",
      name: "User Input",
      description: { en: "In Node.js, the JavaScript runtime outside the browser, there is no built-in input like Python; you read from the keyboard through the readline module. import brings functions from a module, and createInterface connects stdin, the keyboard, to stdout, the screen. rl.question shows a prompt and returns a Promise, a future result, and await waits for the answer without blocking the program. Top-level await allows await outside a function in a module file. Input arrives as text, and Number converts to a number; non-numeric text gives NaN, a 'not a number' value that must be checked. rl.close closes the interface so the program can end. In JavaScript input is asynchronous because the language is built around events. Use readline for terminal programs; in the browser input comes from forms, not here.", he: "ב-Node.js, סביבת הרצת JavaScript מחוץ לדפדפן, אין input מובן כמו ב-Python; קוראים מהמקלדת דרך מודול readline. import מביא פונקציות ממודול, ו-createInterface מחבר קלט stdin, המקלדת, לפלט stdout, המסך. rl.question מציג בקשה ומחזיר Promise, הבטחה לתוצאה עתידית, ו-await מחכה לתשובה בלי לחסום את התוכנית. top-level await מאפשר await מחוץ לפונקציה בקובץ מודול. קלט מגיע כטקסט, ו-Number ממיר למספר; טקסט לא מספרי נותן NaN, ערך 'לא מספר', שצריך לבדוק. rl.close סוגר את הממשק כדי שהתוכנית תוכל להסתיים. הייחוד ב-JavaScript: קלט הוא אסינכרוני כי השפה בנויה לאירועים. משתמשים ב-readline לתוכניות טרמינל; בדפדפן קלט מגיע מטפסים, לא מכאן." },
      code: `import { createInterface } from "node:readline/promises";
import { stdin, stdout } from "node:process";

const rl = createInterface({ input: stdin, output: stdout });

const name = await rl.question("Your name: ");
const ageText = await rl.question("Your age: ");
rl.close();

// Input arrives as a string, convert before math
const age = Number(ageText);
console.log(\`Hello, \${name}! Next year you will be \${age + 1}.\`);`,
      steps: [
        { en: "Lines 1-2: imports readline and the standard streams.", he: "שורות 1-2: מייבאים createInterface ו-stdin/stdout ממודולי Node." },
        { en: "Line 4: creates the readline interface.", he: "שורה 4: יוצרים ממשק קריאה שמחבר מקלדת למסך." },
        { en: "Lines 6-7: two awaited questions.", he: "שורות 6-7: שתי שאלות עם await: name ואז ageText, כל אחת מחכה להקלדה." },
        { en: "Line 8: closes the interface.", he: "שורה 8: rl.close סוגר את הממשק." },
        { en: "Lines 11-12: converts age and prints the greeting.", he: "שורות 11-12: Number ממיר את הגיל למספר, ואינטרפולציה מדפיסה ברכה עם age + 1." }
      ],
      output: `Your name: Alice
Your age: 30
Hello, Alice! Next year you will be 31.`
    },
    {
      id: "files-read-write",
      category: "Files",
      name: "Read & Write Files",
      description: { en: "In Node.js files are handled through the fs module, here its Promises version, fs/promises, where every operation returns a Promise and you use await. writeFile writes, creating or overwriting, appendFile adds at the end, readFile reads everything. The utf8 encoding says return text, not raw bytes. A file stores information on disk after the program closes. Without await you would get a Promise instead of content and read the file before writing finished. Splitting by \\n breaks lines, and trim removes the final newline so no fake empty line appears. In JavaScript file operations are asynchronous so a server handling many requests is not blocked. Use fs/promises with await; avoid the synchronous versions on a server.", he: "ב-Node.js עובדים עם קבצים דרך מודול fs, וכאן בגרסת Promises שלו, fs/promises, שבה כל פעולה מחזירה Promise ומשתמשים ב-await. writeFile כותב ויוצר או דורס קובץ, appendFile מוסיף בסוף, readFile קורא הכול. קידוד utf8 אומר להחזיר טקסט ולא בתים גולמיים. קובץ שומר מידע על הדיסק אחרי סגירת התוכנית. בלי await היינו מקבלים Promise במקום תוכן וקוראים קובץ לפני שהכתיבה הסתיימה. split לפי \\n מפצל שורות, ו-trim מנקה את ירידת השורה האחרונה כדי שלא תיווצר שורה ריקה מזויפת. הייחוד ב-JavaScript: פעולות קובץ אסינכרוניות כדי לא לחסום שרת שמטפל בהרבה בקשות. משתמשים ב-fs/promises עם await; לא משתמשים בגרסאות הסינכרוניות בשרת." },
      code: `import { writeFile, appendFile, readFile } from "node:fs/promises";

await writeFile("notes.txt", "First line\\n", "utf8");
await appendFile("notes.txt", "Second line\\n", "utf8");

const content = await readFile("notes.txt", "utf8");
console.log(content);

// Split into lines
const lines = content.trim().split("\\n");
lines.forEach((line, i) => console.log(i + 1 + ":", line));`,
      steps: [
        { en: "Line 1: imports the promise file functions.", he: "שורה 1: מייבאים writeFile, appendFile ו-readFile מ-node:fs/promises." },
        { en: "Lines 3-4: writes then appends, each awaited.", he: "שורות 3-4: כותבים First line ואז מוסיפים Second line, כל פעולה עם await." },
        { en: "Lines 6-7: reads all and prints both lines plus a blank.", he: "שורות 6-7: readFile קורא את הכול כטקסט ומדפיס שתי שורות ועוד שורה ריקה." },
        { en: "Lines 10-11: prints numbered lines.", he: "שורות 10-11: מפצלים לשורות ומדפיסים ממוספר: 1: First line, 2: Second line." }
      ],
      output: `First line
Second line

1: First line
2: Second line`
    },
    {
      id: "errors-try",
      category: "Error Handling",
      name: "Try / Catch / Finally",
      description: { en: "An exception reports an error and stops normal flow until handled. throw raises an Error object with a message, try wraps code that may fail, catch catches and handles, and finally always runs for cleanup. err.message is the message text. Without exceptions you would check an error code after every call, easily forgetting. In JavaScript you can throw any value, but the convention is Error because it also keeps the error location. In JavaScript a failed Promise with await is also caught by the same catch. Catch expected errors and handle them; never swallow an error silently without logging it, or a bug vanishes without a trace.", he: "חריגה (exception) מדווחת על שגיאה ועוצרת זרימה רגילה עד שמטפלים בה. throw זורק אובייקט Error עם הודעה, try עוטף קוד שעלול להיכשל, catch תופס ומטפל, ו-finally רץ תמיד לניקוי. err.message הוא טקסט ההודעה. בלי חריגות היינו בודקים קוד שגיאה אחרי כל קריאה וקל לשכוח. ב-JavaScript אפשר לזרוק כל ערך, אבל המוסכמה היא Error כי הוא שומר גם את מיקום השגיאה. הייחוד ב-JavaScript: גם כישלון של Promise עם await נתפס באותו catch. תופסים שגיאות צפויות ומטפלים; לא בולעים שגיאה בשקט בלי לרשום אותה, כי אז באג נעלם בלי עקבות." },
      code: `function divide(a, b) {
    if (b === 0) {
        throw new Error("Cannot divide by zero");
    }
    return a / b;
}

try {
    console.log(divide(10, 2));
    console.log(divide(10, 0));
} catch (err) {
    console.log("Error:", err.message);
} finally {
    console.log("Done, cleanup runs either way.");
}`,
      steps: [
        { en: "Lines 1-6: divide throws on a zero divisor.", he: "שורות 1-6: divide זורק Error כש-b הוא 0 לפי ===, השוואה בלי המרת טיפוס, אחרת מחזיר a / b." },
        { en: "Lines 8-11: prints 5, then throws.", he: "שורות 8-11: בתוך try מדפיסים 5, ואז divide(10, 0) זורק ועוצר את ה-try." },
        { en: "Lines 11-13: catch prints the error.", he: "שורות 11-13: catch מדפיס Error: Cannot divide by zero." },
        { en: "Lines 13-15: finally always runs.", he: "שורות 13-15: finally רץ בכל מקרה ומדפיס Done, cleanup runs either way." }
      ],
      output: `5
Error: Cannot divide by zero
Done, cleanup runs either way.`
    },
    {
      id: "sort-search",
      category: "Sorting & Searching",
      name: "Sorting & Searching",
      description: { en: "Sorting arranges values, and searching finds a value in an array. JavaScript's sort sorts in place, but its default converts to strings and sorts lexicographically, so [10, 9] stays [10, 9] because '1' comes before '9'. For numbers you must pass a comparison function: (a, b) => a - b returns negative if a is smaller, positive if larger, zero if equal. Spread, three dots, copies the array before reverse sorting so the sorted original is preserved. includes checks presence, indexOf returns a position or -1, find returns the first element passing a test and findIndex its position. In JavaScript the lexicographic default sort is a famous trap. Always use a comparison function for numbers; do not sort an array whose order must be kept without copying it.", he: "מיון מסדר ערכים, וחיפוש מוצא ערך במערך. sort של JavaScript ממיין במקום, אבל ברירת המחדל שלו ממירה למחרוזות וממיינת לפי סדר מילוני, אז [10, 9] יתמיין כ-[10, 9] כי '1' לפני '9'. לכן למספרים חייבים פונקציית השוואה: (a, b) => a - b מחזירה שלילי אם a קטן, חיובי אם גדול, ואפס אם שווים. spread, שלוש נקודות, מעתיק מערך לפני מיון הפוך כדי לא לשנות את המקור הממוין. includes בודק הימצאות, indexOf מחזיר מיקום או -1, find מחזיר איבר ראשון שעובר בדיקה ו-findIndex את מיקומו. הייחוד ב-JavaScript: המיון המילוני כברירת מחדל הוא מלכודת מפורסמת. משתמשים תמיד בפונקציית השוואה למספרים; לא ממיינים מערך שצריך לשמור על סדרו בלי העתקה." },
      code: `const nums = [3, 1, 4, 1, 5, 9, 2, 6];

// Default sort is lexicographic, pass a comparator for numbers
nums.sort((a, b) => a - b);
console.log(nums);

const descending = [...nums].sort((a, b) => b - a);
console.log(descending);

console.log(nums.includes(5));
console.log(nums.indexOf(5));
console.log(nums.find(n => n > 4));
console.log(nums.findIndex(n => n > 4));`,
      steps: [
        { en: "Line 1: an unsorted array.", he: "שורה 1: nums מערך לא ממוין." },
        { en: "Lines 4-5: numeric sort and print.", he: "שורות 4-5: sort עם (a, b) => a - b ממיין מספרית ומדפיס [1, 1, 2, 3, 4, 5, 6, 9]." },
        { en: "Lines 7-8: copies and sorts descending.", he: "שורות 7-8: העתקה ב-spread ומיון הפוך מדפיס [9, 6, 5, 4, 3, 2, 1, 1], והמקור נשאר ממוין עולה." },
        { en: "Line 10: includes prints true.", he: "שורה 10: includes(5) מדפיס true." },
        { en: "Line 11: indexOf prints 5.", he: "שורה 11: indexOf(5) מדפיס 5." },
        { en: "Lines 12-13: find and findIndex both give 5.", he: "שורות 12-13: find מחזיר 5, הראשון שגדול מ-4, ו-findIndex מחזיר את מיקומו 5." }
      ],
      output: `[1, 1, 2, 3, 4, 5, 6, 9]
[9, 6, 5, 4, 3, 2, 1, 1]
true
5
5
5`
    }
  ],
  java: [
    {
      id: "input-basic",
      category: "Input",
      name: "User Input",
      description: { en: "Scanner reads keyboard input in Java. System.in is the standard input stream, and Scanner wraps it and can interpret text as numbers. nextLine reads a whole line as text, and nextInt reads an integer and throws an exception if text was typed. A known trap: nextInt leaves the newline character in the buffer, and a following nextLine reads an empty line; here the order is safe because a line is read first and a number after. System.out.print without ln shows a prompt without breaking the line, so typing stays on the same line. printf with %s, %d and %n formats the output. Without Scanner you would read bytes and convert manually. In Java input is explicit and typed, and an input mistake is an exception to handle. Use Scanner for terminal programs; do not mix nextInt and nextLine without clearing the newline.", he: "Scanner קורא קלט מהמקלדת ב-Java. System.in הוא זרם הקלט הסטנדרטי, ו-Scanner עוטף אותו ויודע לפרש טקסט למספרים. nextLine קורא שורה שלמה כטקסט, ו-nextInt קורא מספר שלם וזורק חריגה אם הוקלד טקסט. מלכודת מוכרת: nextInt משאיר את תו ירידת השורה במאגר, ו-nextLine הבא אחריו קורא שורה ריקה; כאן הסדר בטוח כי קוראים שורה קודם ומספר אחר כך. System.out.print בלי ln מציג בקשה בלי לרדת שורה, כך שההקלדה באותה שורה. printf עם %s ו-%d ו-%n מעצב את הפלט. בלי Scanner היינו קוראים בתים וממירים ידנית. הייחוד ב-Java: קלט מפורש ועם טיפוסים, וטעות קלט היא חריגה שצריך לטפל בה. משתמשים ב-Scanner לתוכניות טרמינל; לא מערבבים nextInt ו-nextLine בלי לנקות את ירידת השורה." },
      code: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);

        System.out.print("Your name: ");
        String name = scanner.nextLine();

        System.out.print("Your age: ");
        int age = scanner.nextInt();

        System.out.printf(
            "Hello, %s! Next year you will be %d.%n",
            name, age + 1);
    }
}`,
      steps: [
        { en: "Line 1: imports Scanner.", he: "שורה 1: import מביא את Scanner מ-java.util." },
        { en: "Lines 3-5: Main class and a Scanner on System.in.", he: "שורות 3-5: מחלקה Main עם main, נקודת ההתחלה, ו-Scanner על System.in." },
        { en: "Lines 7-8: prompts and reads a full line.", he: "שורות 7-8: מבקשים שם ו-nextLine קורא שורה שלמה." },
        { en: "Lines 10-11: reads an integer age.", he: "שורות 10-11: מבקשים גיל ו-nextInt קורא מספר; טקסט כאן יזרוק חריגה." },
        { en: "Lines 13-15: prints the greeting with age + 1.", he: "שורות 13-15: printf מדפיס ברכה עם age + 1, למשל Alice ו-31." }
      ],
      output: `Your name: Alice
Your age: 30
Hello, Alice! Next year you will be 31.`
    },
    {
      id: "files-read-write",
      category: "Files",
      name: "Read & Write Files",
      description: { en: "java.nio.file is Java's modern file interface. Path represents a file path, Files.writeString writes text creating or overwriting, Files.readString reads everything into a string, and Files.readAllLines reads into a List<String> of lines. File operations can fail, such as missing permission or a full disk, so they throw IOException, an exception the compiler forces you to handle or declare with throws on main, as here. A file stores information on disk after the program closes. Without these helpers you would open streams and close them manually with try-with-resources. In Java checked exceptions force you to think about file failure in advance. Use Files for small files; for a huge file read line by line with a stream.", he: "java.nio.file הוא ממשק הקבצים המודרני של Java. Path מייצג נתיב לקובץ, Files.writeString כותב טקסט ויוצר או דורס, Files.readString קורא הכול למחרוזת, ו-Files.readAllLines קורא לרשימת שורות List<String>. פעולות קובץ עלולות להיכשל, למשל אין הרשאה או דיסק מלא, ולכן הן זורקות IOException, חריגה שהמהדר מחייב לטפל בה או להצהיר עליה עם throws בחתימת main, כמו כאן. קובץ שומר מידע על הדיסק אחרי סגירת התוכנית. בלי העזרים האלה היינו פותחים זרמים וסוגרים ידנית עם try-with-resources. הייחוד ב-Java: חריגות בדוקות מכריחות לחשוב על כישלון קובץ מראש. משתמשים ב-Files לקבצים קטנים; לקובץ ענק קוראים שורה שורה בזרם." },
      code: `import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.List;

public class Main {
    public static void main(String[] args) throws IOException {
        Path path = Path.of("notes.txt");

        Files.writeString(path, "First line\\nSecond line\\n");

        String content = Files.readString(path);
        System.out.print(content);

        List<String> lines = Files.readAllLines(path);
        for (String line : lines) {
            System.out.println("Line: " + line);
        }
    }
}`,
      steps: [
        { en: "Lines 1-4: imports for the file API.", he: "שורות 1-4: imports ל-IOException, Files, Path ו-List." },
        { en: "Lines 6-8: main declares throws and creates the path.", he: "שורות 6-8: main עם throws IOException, ו-Path.of יוצר נתיב ל-notes.txt." },
        { en: "Line 10: writes two lines.", he: "שורה 10: writeString כותב שתי שורות לקובץ." },
        { en: "Lines 12-13: reads all and prints both lines.", he: "שורות 12-13: readString קורא הכול ו-print מדפיס כמו שהוא, שתי שורות." },
        { en: "Lines 15-18: prints each line with a prefix.", he: "שורות 15-18: readAllLines ו-for-each מדפיסים Line: First line ואז Line: Second line." }
      ],
      output: `First line
Second line
Line: First line
Line: Second line`
    },
    {
      id: "errors-try",
      category: "Error Handling",
      name: "Try / Catch / Finally",
      description: { en: "An exception reports an error and stops normal flow until handled. throw raises an exception, try wraps code that may fail, catch catches an exact type, and finally always runs for cleanup. IllegalArgumentException means an invalid argument, and NumberFormatException occurs when converting non-numeric text with Integer.parseInt. Unchecked exceptions like these are not forced by the compiler, but checked ones like IOException are. Without exceptions you would check an error code after every call, easily forgetting. In Java the exception system has a type hierarchy; you catch exactly what you can handle. Use exceptions for exceptional situations; do not catch generic Exception and swallow it silently.", he: "חריגה (exception) מדווחת על שגיאה ועוצרת זרימה רגילה עד שמטפלים בה. throw זורק חריגה, try עוטף קוד שעלול להיכשל, catch תופס סוג מדויק, ו-finally רץ תמיד לניקוי. IllegalArgumentException אומר שארגומנט לא תקין, ו-NumberFormatException קורית כשממירים טקסט לא מספרי עם Integer.parseInt. חריגות לא בדוקות, כמו אלה, המהדר לא מחייב לתפוס, אבל חריגות בדוקות כמו IOException הוא כן מחייב. בלי חריגות היינו בודקים קוד שגיאה אחרי כל קריאה וקל לשכוח. הייחוד ב-Java: מערכת חריגות עם היררכיית טיפוסים, תופסים בדיוק את מה שיודעים לטפל בו. משתמשים בחריגות למצבים חריגים; לא תופסים Exception כללי ובולעים אותו בשקט." },
      code: `public class Main {
    static int divide(int a, int b) {
        if (b == 0) {
            throw new IllegalArgumentException(
                "Cannot divide by zero");
        }
        return a / b;
    }

    public static void main(String[] args) {
        try {
            System.out.println(divide(10, 2));
            System.out.println(divide(10, 0));
        } catch (IllegalArgumentException e) {
            System.out.println("Error: " + e.getMessage());
        } finally {
            System.out.println("Done, cleanup runs either way.");
        }

        try {
            int age = Integer.parseInt("thirty");
        } catch (NumberFormatException e) {
            System.out.println("That is not a number.");
        }
    }
}`,
      steps: [
        { en: "Lines 2-8: divide throws on a zero divisor.", he: "שורות 2-8: divide זורק IllegalArgumentException כש-b הוא 0, אחרת מחזיר a / b בחילוק שלמים." },
        { en: "Lines 11-14: prints 5, then throws.", he: "שורות 11-14: בתוך try מדפיסים 5, ואז divide(10, 0) זורק ועוצר את ה-try." },
        { en: "Lines 14-16: catch prints the error.", he: "שורות 14-16: catch מדפיס Error: Cannot divide by zero מתוך e.getMessage." },
        { en: "Lines 16-18: finally always runs.", he: "שורות 16-18: finally רץ בכל מקרה ומדפיס Done, cleanup runs either way." },
        { en: "Lines 20-24: failed parsing prints a message.", he: "שורות 20-24: parseInt(\"thirty\") זורק NumberFormatException ו-catch מדפיס That is not a number." }
      ],
      output: `5
Error: Cannot divide by zero
Done, cleanup runs either way.
That is not a number.`
    },
    {
      id: "sort-search",
      category: "Sorting & Searching",
      name: "Sorting & Searching",
      description: { en: "Sorting arranges values, and searching finds a value. Arrays.sort sorts an array in place, Arrays.binarySearch searches a sorted array by halving the range and returns an index, and Collections.sort sorts a list. List.of creates a fixed list that cannot change, so it is wrapped in a new ArrayList to sort it. contains checks presence by scanning. Without built-in methods you would write sorting and searching yourself; Java's sort is fast and stable for objects. Binary search requires a sorted array, otherwise the result is meaningless. In Java there are separate tools for arrays, Arrays, and collections, Collections, but the same idea. Use binary search for large sorted data; do not sort just to check one presence.", he: "מיון מסדר ערכים, וחיפוש מוצא ערך. Arrays.sort ממיין מערך במקום, Arrays.binarySearch מחפש במערך ממוין בחציית טווח ומחזיר אינדקס, ו-Collections.sort ממיין רשימה. List.of יוצר רשימה קבועה שאי אפשר לשנות, אז עוטפים אותה ב-ArrayList חדשה כדי למיין. contains בודק הימצאות בסריקה. בלי שיטות מובנות היינו כותבים מיון וחיפוש לבד; המיון של Java מהיר ויציב לאובייקטים. חיפוש בינארי דורש מערך ממוין, אחרת התוצאה חסרת משמעות. הייחוד ב-Java: כלים נפרדים למערכים, Arrays, ולאוספים, Collections, אבל אותו רעיון. משתמשים בחיפוש בינארי לנתונים גדולים ממוינים; לא ממיינים רק לבדיקת הימצאות אחת." },
      code: `import java.util.ArrayList;
import java.util.Arrays;
import java.util.Collections;
import java.util.List;

public class Main {
    public static void main(String[] args) {
        int[] nums = {3, 1, 4, 1, 5, 9, 2, 6};
        Arrays.sort(nums);
        System.out.println(Arrays.toString(nums));

        // Binary search needs a sorted array
        System.out.println("Index of 5: " +
            Arrays.binarySearch(nums, 5));

        List<String> words =
            new ArrayList<>(List.of("banana", "kiwi", "apple"));
        Collections.sort(words);
        System.out.println(words);
        System.out.println("Contains kiwi: " + words.contains("kiwi"));
    }
}`,
      steps: [
        { en: "Lines 1-4: imports for arrays and collections.", he: "שורות 1-4: imports ל-ArrayList, Arrays, Collections ו-List." },
        { en: "Lines 8-10: sorts and prints the array.", he: "שורות 8-10: מערך nums ממוין ב-Arrays.sort ונדפס [1, 1, 2, 3, 4, 5, 6, 9]." },
        { en: "Lines 13-14: binary search prints index 5.", he: "שורות 13-14: binarySearch מחפש 5 במערך הממוין ומדפיס Index of 5: 5." },
        { en: "Lines 16-19: sorts words alphabetically.", he: "שורות 16-19: רשימת מילים בתוך ArrayList ממוינת אלפביתית: [apple, banana, kiwi]." },
        { en: "Line 20: prints Contains kiwi: true.", he: "שורה 20: contains(\"kiwi\") מדפיס Contains kiwi: true." }
      ],
      output: `[1, 1, 2, 3, 4, 5, 6, 9]
Index of 5: 5
[apple, banana, kiwi]
Contains kiwi: true`
    }
  ],
  cpp: [
    {
      id: "input-basic",
      category: "Input",
      name: "User Input",
      description: { en: "cin reads keyboard input in C++, and cout prints. getline reads a whole line including spaces, while cin >> age reads one value by type, skipping whitespace. Order matters here: a line is read first and a number after, because cin >> leaves the newline in the buffer and a following getline would read an empty line. If the user types text instead of a number, cin enters a failure state and age gets no valid value, so in a real program you check the stream state. endl breaks the line and flushes the buffer. Without input the program always works on fixed values. In C++ the same >> and << operators work for every type, including types you define. Use getline for text with spaces and >> for single values; do not mix them without clearing the buffer.", he: "cin קורא קלט מהמקלדת ב-C++, ו-cout מדפיס. getline קורא שורה שלמה כולל רווחים, בעוד cin >> age קורא ערך אחד לפי טיפוס ומדלג על רווחים. הסדר כאן חשוב: קוראים שורה קודם ומספר אחר כך, כי cin >> משאיר את ירידת השורה במאגר ו-getline הבא היה קורא שורה ריקה. אם המשתמש מקליד טקסט במקום מספר, cin נכנס למצב כישלון ו-age לא מקבל ערך תקין, ולכן בתוכנית אמיתית בודקים את מצב הזרם. endl יורד שורה ומרוקן מאגר. בלי קלט התוכנית תמיד עובדת על ערכים קבועים. הייחוד ב-C++: אותו אופרטור >> ו-<< עובד לכל טיפוס, כולל טיפוסים שמגדירים לבד. משתמשים ב-getline לטקסט עם רווחים וב->> לערכים בודדים; לא מערבבים בלי לנקות מאגר." },
      code: `#include <iostream>
#include <string>
using namespace std;

int main() {
    string name;
    int age;

    cout << "Your name: ";
    getline(cin, name);          // whole line, spaces included

    cout << "Your age: ";
    cin >> age;                  // typed extraction

    cout << "Hello, " << name
         << "! Next year you will be " << age + 1 << "." << endl;
    return 0;
}`,
      steps: [
        { en: "Lines 1-7: includes, main, name and age.", he: "שורות 1-7: כוללים iostream ו-string, פותחים main, ומגדירים name ו-age." },
        { en: "Lines 9-10: prompts and reads a full line.", he: "שורות 9-10: מבקשים שם ו-getline קורא שורה שלמה עם רווחים." },
        { en: "Lines 12-13: reads the age number.", he: "שורות 12-13: מבקשים גיל ו-cin >> age קורא מספר." },
        { en: "Lines 15-17: prints the greeting and finishes.", he: "שורות 15-17: מדפיסים ברכה עם age + 1 ומסיימים ב-return 0." }
      ],
      output: `Your name: Alice
Your age: 30
Hello, Alice! Next year you will be 31.`
    },
    {
      id: "files-read-write",
      category: "Files",
      name: "Read & Write Files",
      description: { en: "File streams in C++ work like cout and cin but against a file: ofstream writes and ifstream reads, both from <fstream>. Opening the stream with a filename creates or overwrites for writing, and success is checked with if (!out), because opening can fail due to permissions or path. cerr is the error stream, separate from normal output, so error messages do not mix with results. close closes and ensures writing to disk; the stream's destructor also closes automatically at scope exit, the RAII principle where a resource is released with the object's lifetime. getline inside while reads line by line to end of file. In C++ the same << and getline syntax works for screen and file. Use streams for files; never forget to check opening.", he: "זרמי קבצים ב-C++ עובדים כמו cout ו-cin אבל מול קובץ: ofstream כותב ו-ifstream קורא, שניהם מ-<fstream>. פתיחת הזרם עם שם קובץ יוצרת או דורסת בכתיבה, ובודקים הצלחה עם if (!out), כי פתיחה עלולה להיכשל בגלל הרשאות או נתיב. cerr הוא זרם השגיאות, נפרד מפלט רגיל, כדי שהודעות שגיאה לא יתערבבו בתוצאות. close סוגר ומוודא כתיבה לדיסק; ההורס של הזרם גם סוגר אוטומטית ביציאה מההיקף, עקרון RAII שבו משאב משתחרר עם סוף חיי האובייקט. getline בתוך while קורא שורה שורה עד סוף קובץ. הייחוד ב-C++: אותו תחביר << ו-getline למסך ולקובץ. משתמשים בזרמים לקבצים; לא שוכחים לבדוק פתיחה." },
      code: `#include <fstream>
#include <iostream>
#include <string>
using namespace std;

int main() {
    ofstream out("notes.txt");
    if (!out) {
        cerr << "Could not open file for writing" << endl;
        return 1;
    }
    out << "First line\\n";
    out << "Second line\\n";
    out.close();

    ifstream in("notes.txt");
    if (!in) {
        cerr << "Could not open file for reading" << endl;
        return 1;
    }
    string line;
    while (getline(in, line)) {
        cout << "Line: " << line << endl;
    }
    return 0;
}`,
      steps: [
        { en: "Lines 1-7: opens an output file stream.", he: "שורות 1-7: כוללים fstream, iostream ו-string, פותחים main ו-ofstream ל-notes.txt." },
        { en: "Lines 8-11: on failure prints to cerr and exits.", he: "שורות 8-11: אם הפתיחה נכשלה מדפיסים שגיאה ל-cerr ויוצאים עם 1." },
        { en: "Lines 12-14: writes two lines and closes.", he: "שורות 12-14: כותבים שתי שורות עם << וסוגרים." },
        { en: "Lines 16-20: opens for reading with a check.", he: "שורות 16-20: פותחים ifstream לקריאה, שוב עם בדיקת כישלון." },
        { en: "Lines 21-24: reads and prints both lines.", he: "שורות 21-24: while עם getline קורא שורה שורה ומדפיס Line: First line ואז Line: Second line." },
        { en: "Line 25: finishes; the stream also auto-closes.", he: "שורה 25: return 0; הזרם נסגר גם אוטומטית ביציאה." }
      ],
      output: `Line: First line
Line: Second line`
    },
    {
      id: "errors-try",
      category: "Error Handling",
      name: "Try / Catch",
      description: { en: "An exception reports an error and stops normal flow until handled. throw raises an exception object, try wraps code that may fail, and catch catches by type. invalid_argument from <stdexcept> means an invalid argument, and e.what() returns its message. You catch by constant reference, const invalid_argument& e, to avoid copying the object. stoi converts a string to a number and throws invalid_argument if there is no number. Without exceptions you would check an error code after every call, as in C, easily forgetting. In C++ an uncaught exception ends the program, and destructors of scoped objects run on the way out, cleaning resources. Use exceptions for exceptional situations; do not throw plain types like int, throw exception classes.", he: "חריגה (exception) מדווחת על שגיאה ועוצרת זרימה רגילה עד שמטפלים בה. throw זורק אובייקט חריגה, try עוטף קוד שעלול להיכשל, ו-catch תופס לפי טיפוס. invalid_argument מ-<stdexcept> אומר שארגומנט לא תקין, ו-e.what() מחזיר את הודעתו. תופסים בהפניה קבועה, const invalid_argument& e, כדי לא להעתיק את האובייקט. stoi ממיר מחרוזת למספר וזורק invalid_argument אם אין מספר. בלי חריגות היינו בודקים קוד שגיאה אחרי כל קריאה, כמו ב-C, וקל לשכוח. הייחוד ב-C++: חריגה שלא נתפסת מסיימת את התוכנית, וההורסים של אובייקטים בהיקף רצים בדרך החוצה ומנקים משאבים. משתמשים בחריגות למצבים חריגים; לא זורקים טיפוסים פשוטים כמו int, זורקים מחלקות חריגה." },
      code: `#include <iostream>
#include <stdexcept>
#include <string>
using namespace std;

int divide(int a, int b) {
    if (b == 0) {
        throw invalid_argument("Cannot divide by zero");
    }
    return a / b;
}

int main() {
    try {
        cout << divide(10, 2) << endl;
        cout << divide(10, 0) << endl;
    } catch (const invalid_argument& e) {
        cout << "Error: " << e.what() << endl;
    }

    try {
        int age = stoi("thirty");
        cout << age << endl;
    } catch (const invalid_argument& e) {
        cout << "That is not a number." << endl;
    }
    return 0;
}`,
      steps: [
        { en: "Lines 1-4: includes for exceptions.", he: "שורות 1-4: כוללים iostream, stdexcept ו-string." },
        { en: "Lines 6-11: divide throws on a zero divisor.", he: "שורות 6-11: divide זורק invalid_argument כש-b הוא 0, אחרת מחזיר a / b." },
        { en: "Lines 13-16: prints 5, then throws.", he: "שורות 13-16: בתוך try מדפיסים 5, ואז divide(10, 0) זורק ועוצר את ה-try." },
        { en: "Lines 16-18: catch prints the error.", he: "שורות 16-18: catch בהפניה קבועה מדפיס Error: Cannot divide by zero." },
        { en: "Lines 20-25: failed conversion prints a message.", he: "שורות 20-25: stoi(\"thirty\") זורק, ו-catch מדפיס That is not a number." }
      ],
      output: `5
Error: Cannot divide by zero
That is not a number.`
    },
    {
      id: "sort-search",
      category: "Sorting & Searching",
      name: "Sorting & Searching",
      description: { en: "The <algorithm> library gives ready operations on ranges, between a begin iterator and an end iterator that is excluded. sort sorts in place, and can take a comparison lambda, a small unnamed function, for descending order. binary_search checks presence in a sorted range by halving and returns true or false, and find scans and returns an iterator to the element or end if absent; it - nums.begin() is the index. boolalpha prints true as a word. Without these algorithms you would write sorting and searching yourself for every structure. In C++ the same algorithms work on vector, array and list through iterators, at no extra cost. Use them instead of manual loops; never use binary_search on an unsorted range.", he: "ספריית <algorithm> נותנת פעולות מוכנות על טווחים, בין איטרטור התחלה לאיטרטור סוף שלא נכלל. sort ממיין במקום, ואפשר לתת לו למדה השוואה, פונקציה קטנה בלי שם, למיון יורד. binary_search בודק הימצאות בטווח ממוין בחציית טווח ומחזיר true או false, ו-find סורק ומחזיר איטרטור לאיבר או end אם לא נמצא; it - nums.begin() הוא האינדקס. boolalpha גורם להדפסת true במילה. בלי האלגוריתמים האלה היינו כותבים מיון וחיפוש לבד לכל מבנה. הייחוד ב-C++: אותם אלגוריתמים עובדים על vector, מערך ורשימה דרך איטרטורים, בלי עלות נוספת. משתמשים בהם במקום לולאות ידניות; לא משתמשים ב-binary_search על טווח לא ממוין." },
      code: `#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

int main() {
    vector<int> nums = {3, 1, 4, 1, 5, 9, 2, 6};

    sort(nums.begin(), nums.end());
    for (int n : nums) cout << n << " ";
    cout << endl;

    // Descending with a lambda comparator
    sort(nums.begin(), nums.end(),
         [](int a, int b) { return a > b; });
    for (int n : nums) cout << n << " ";
    cout << endl;

    sort(nums.begin(), nums.end());
    cout << boolalpha;
    cout << "Contains 5: "
         << binary_search(nums.begin(), nums.end(), 5) << endl;

    auto it = find(nums.begin(), nums.end(), 5);
    cout << "Index of 5: " << (it - nums.begin()) << endl;
    return 0;
}`,
      steps: [
        { en: "Lines 1-6: includes and the vector.", he: "שורות 1-6: כוללים algorithm, iostream ו-vector, פותחים main ומגדירים nums." },
        { en: "Lines 9-11: sorts ascending and prints.", he: "שורות 9-11: sort ממיין עולה ומדפיסים 1 1 2 3 4 5 6 9." },
        { en: "Lines 14-18: the lambda sorts descending.", he: "שורות 14-18: sort עם למדה a > b ממיין יורד: 9 6 5 4 3 2 1 1." },
        { en: "Line 20: sorts ascending again for binary search.", he: "שורה 20: ממיינים שוב עולה לחיפוש בינארי." },
        { en: "Lines 21-23: prints Contains 5: true.", he: "שורות 21-23: boolalpha ובדיקת binary_search מדפיסים Contains 5: true." },
        { en: "Lines 25-27: find prints Index of 5: 5.", he: "שורות 25-27: find מוצא את 5 וההפרש מההתחלה מדפיס Index of 5: 5." }
      ],
      output: `1 1 2 3 4 5 6 9 
9 6 5 4 3 2 1 1 
Contains 5: true
Index of 5: 5`
    }
  ]
};

import type { TrackLesson } from "./track";

/** Python from zero: gradual basics that lead into the advanced Python track. */
export const pythonBasicsLessons: TrackLesson[] = [
  {
    id: "py-basics-install-run",
    title: { en: "Installing, running and your first program", he: "התקנה, הרצה והתוכנית הראשונה" },
    level: "beginner",
    description: {
      en: "Python is a programming language: you write instructions in a text file, and the Python interpreter reads and runs them line by line. Install Python from python.org, then check the installation by running python3 --version in a terminal (on Windows the command is often py --version). Save your code in a file ending with .py, for example hello.py, and run it with python3 hello.py. print shows text or values on the screen, and a line starting with # is a comment that Python ignores, useful for explaining your code to humans. When something goes wrong, Python prints an error message: read its last line first, it names the problem, for example SyntaxError for a typo like a missing quote, or NameError for a name that does not exist.",
      he: "Python היא שפת תכנות: כותבים הוראות בקובץ טקסט, והמפרש של Python קורא ומריץ אותן שורה אחרי שורה. מתקינים את Python מהאתר python.org, ואז בודקים את ההתקנה עם הפקודה python3 --version בטרמינל (ב-Windows הפקודה היא לרוב py --version). שומרים את הקוד בקובץ עם סיומת .py, למשל hello.py, ומריצים אותו עם python3 hello.py. הפקודה print מציגה טקסט או ערכים על המסך, ושורה שמתחילה ב-# היא הערה ש-Python מתעלם ממנה, ושימושית כדי להסביר את הקוד לבני אדם. כשמשהו משתבש, Python מדפיס הודעת שגיאה: קוראים קודם את השורה האחרונה שלה, היא מציינת את הבעיה, למשל SyntaxError על טעות כתיב כמו מרכאות חסרות, או NameError על שם שלא קיים."
    },
    language: "Python",
    code: `# A comment: Python ignores this line completely
print("Hello, Python!")
print("I am learning to program")
print(2 + 3)  # print can also show the result of a calculation`,
    output: `Hello, Python!
I am learning to program
5`,
    exercise: {
      en: "Create hello.py, run it from the terminal, then change it to print your name, your hobby, and the result of 7 * 6. Then delete one closing quote on purpose, run again, and read the last line of the error.",
      he: "צרו קובץ hello.py, הריצו אותו מהטרמינל, ואז שנו אותו כך שידפיס את השם שלכם, תחביב שלכם, ואת התוצאה של 7 * 6. אחר כך מחקו בכוונה מרכאות סוגרות אחת, הריצו שוב, וקראו את השורה האחרונה של השגיאה."
    },
    steps: [
      { en: "Before the code: Install Python from python.org, open a terminal, and run python3 --version. Seeing a version number such as Python 3.12 means the interpreter is ready. On Windows, try py --version if python3 does not work.", he: "לפני הקוד: התקינו את Python מהאתר python.org, פתחו טרמינל, והריצו python3 --version. אם מופיע מספר גרסה כמו Python 3.12, המפרש מוכן. ב-Windows, נסו py --version אם python3 לא עובד." },
      { en: "Before the code: Save the code in a file called hello.py and run it with python3 hello.py. Python reads the file from top to bottom and runs each line in order, which is why the output appears in the same order as the print lines.", he: "לפני הקוד: שמרו את הקוד בקובץ בשם hello.py והריצו אותו עם python3 hello.py. Python קורא את הקובץ מלמעלה למטה ומריץ כל שורה לפי הסדר, ולכן הפלט מופיע באותו סדר כמו שורות ה-print." },
      { en: "Lines 2-4: print with text in quotes shows that exact text. print(2 + 3) has no quotes, so Python first calculates 2 + 3 and then prints the number 5. Quotes mean text, no quotes means code to evaluate.", he: "שורות 2 עד 4: הפקודה print עם טקסט במרכאות מציגה בדיוק את הטקסט הזה. ב-print(2 + 3) אין מרכאות, אז Python קודם מחשב 2 + 3 ואז מדפיס את המספר 5. מרכאות פירושן טקסט, ובלי מרכאות זה קוד שצריך לחשב." },
      { en: "Lines 1 and 4: Lines starting with # are comments for humans. Python skips them, so they never appear in the output. Use comments to explain why the code does something, not to repeat what it does.", he: "שורות 1 ו־4: שורות שמתחילות ב-# הן הערות לבני אדם. Python מדלג עליהן, אז הן לעולם לא מופיעות בפלט. השתמשו בהערות כדי להסביר למה הקוד עושה משהו, לא כדי לחזור על מה שהוא עושה." },
      { en: "Lines 1-4: Errors are normal and helpful. If you forget a closing quote you get a SyntaxError, and if you print a name that was never defined you get a NameError. Read the last line of the message and the line number it points to, fix that one thing, and run again.", he: "שורות 1 עד 4: שגיאות הן דבר רגיל ומועיל. אם שוכחים מרכאות סוגרות מקבלים SyntaxError, ואם מדפיסים שם שמעולם לא הוגדר מקבלים NameError. קראו את השורה האחרונה של ההודעה ואת מספר השורה שהיא מצביעה עליו, תקנו את הדבר האחד הזה, והריצו שוב." },
    ]
  },
  {
    id: "py-basics-variables-types",
    title: { en: "Variables and basic types", he: "משתנים וטיפוסים בסיסיים" },
    level: "beginner",
    description: {
      en: "A variable is a name that points to a value, so you can reuse the value and change it in one place. Every value has a type: int for whole numbers, float for decimal numbers, str for text, bool for True or False, and None for no value yet. The type decides what operations make sense: numbers can be added and multiplied, text can be joined, and dividing with / always gives a float. Use type() when you are unsure what you are holding, because many beginner bugs are really a value of the wrong type.",
      he: "משתנה הוא שם שמצביע על ערך, כדי שאפשר יהיה להשתמש בערך שוב ולשנות אותו במקום אחד. לכל ערך יש טיפוס: int למספרים שלמים, float למספרים עשרוניים, str לטקסט, bool ל-True או False, ו-None כשעדיין אין ערך. הטיפוס קובע אילו פעולות הגיוניות: מספרים אפשר לחבר ולכפול, טקסט אפשר לשרשר, וחילוק עם / תמיד נותן float. השתמשו ב-type() כשלא בטוחים מה מחזיקים, כי הרבה באגים של מתחילים הם בעצם ערך מהטיפוס הלא נכון."
    },
    language: "Python",
    code: `name = "Dana"        # str: text in quotes
age = 18             # int: whole number
price = 9.5          # float: decimal number
is_student = True    # bool: True or False
nickname = None      # None: no value yet

age = age + 1        # a variable can be updated
print(name, age)
print(type(age).__name__, type(price).__name__, type(name).__name__)
print(age + 2, age * 2, age / 2, age // 2, age % 2, age ** 2)
print(is_student, nickname)`,
    output: `Dana 19
int float str
21 38 9.5 9 1 361
True None`,
    exercise: {
      en: "Create variables for a product name, its price, and how many you buy. Print the total cost, then print the type name of each variable.",
      he: "צרו משתנים לשם של מוצר, למחיר שלו, ולכמה יחידות אתם קונים. הדפיסו את המחיר הכולל, ואז הדפיסו את שם הטיפוס של כל משתנה."
    },
    steps: [
      { en: "Line 1: The equals sign assigns: name = \"Dana\" makes the name point to the text Dana. It is not a math equation, it is an instruction that runs when Python reaches that line.", he: "שורה 1: סימן השווה משים ערך: name = \"Dana\" גורם לשם להצביע על הטקסט Dana. זו לא משוואה מתמטית, זו הוראה שרצה כש-Python מגיע לשורה הזאת." },
      { en: "Lines 1-5: Each value has a type. Quotes make a str, a whole number is an int, a number with a decimal point is a float, True and False are bool, and None means no value yet, which is different from zero or empty text.", he: "שורות 1 עד 5: לכל ערך יש טיפוס. מרכאות יוצרות str, מספר שלם הוא int, מספר עם נקודה עשרונית הוא float, הערכים True ו-False הם bool, ו-None פירושו שעדיין אין ערך, וזה שונה מאפס או מטקסט ריק." },
      { en: "Line 7: age = age + 1 reads the current value of age, adds 1, and stores the result back under the same name. That is how counters and scores grow in a program.", he: "שורה 7: השורה age = age + 1 קוראת את הערך הנוכחי של age, מוסיפה 1, ושומרת את התוצאה בחזרה תחת אותו שם. ככה מונים וניקוד גדלים בתוכנית." },
      { en: "Line 9: type(age).__name__ prints the type name, here int, float and str. Checking types is the fastest way to understand why an operation failed or gave a strange result.", he: "שורה 9: הביטוי type(age).__name__ מדפיס את שם הטיפוס, כאן int, float ו-str. בדיקת טיפוסים היא הדרך המהירה להבין למה פעולה נכשלה או נתנה תוצאה מוזרה." },
      { en: "Lines 7 and 10: Arithmetic: + - * work as expected, / always gives a float, // is whole division that drops the remainder, % gives only the remainder, and ** is power. After the update age is 19, so age // 2 is 9 and age % 2 is 1.", he: "שורות 7 ו־10: חשבון: + - * עובדים כצפוי, / תמיד נותן float, // הוא חילוק שלם שזורק את השארית, % נותן רק את השארית, ו-** הוא חזקה. אחרי העדכון age הוא 19, אז age // 2 הוא 9 ו-age % 2 הוא 1." },
    ]
  },
  {
    id: "py-basics-input-output",
    title: { en: "Input, converting types and f-strings", he: "קלט, המרת טיפוסים ו-f-strings" },
    level: "beginner",
    description: {
      en: "input() asks the user a question and returns what they typed, but it always returns a str, even if they typed digits. Before doing math you must convert: int() for whole numbers, float() for decimals, and str() to turn a value back into text. An f-string is text with an f before the quotes and expressions inside curly braces, which is the clearest way to build messages that mix text and values. In this example the typed answers are simulated with fixed values so the code runs anywhere without waiting for a keyboard.",
      he: "הפונקציה input() שואלת את המשתמש שאלה ומחזירה את מה שהוא הקליד, אבל היא תמיד מחזירה str, גם אם הוקלדו ספרות. לפני חישובים חייבים להמיר: int() למספרים שלמים, float() לעשרוניים, ו-str() כדי להחזיר ערך לטקסט. f-string הוא טקסט עם f לפני המרכאות וביטויים בתוך סוגריים מסולסלים, וזו הדרך הברורה ביותר לבנות הודעות שמערבבות טקסט וערכים. בדוגמה הזאת התשובות המוקלדות מדומות עם ערכים קבועים, כדי שהקוד ירוץ בכל מקום בלי לחכות למקלדת."
    },
    language: "Python",
    code: `# In a real program you would write:
# name = input("Your name: ")
# age_text = input("Your age: ")
# Here the typed answers are simulated so the example runs as is:
name = "Dana"
age_text = "18"          # input always returns str, even for digits
age = int(age_text)      # convert to int before doing math
height = float("1.65")   # convert to float

print(f"Hello {name}, next year you will be {age + 1}")
print(f"Height: {height:.2f} m")
print("Age type:", type(age).__name__)`,
    output: `Hello Dana, next year you will be 19
Height: 1.65 m
Age type: int`,
    exercise: {
      en: "Write a program that asks for a price and a quantity with input, converts both, and prints the total with an f-string. Test it with a decimal price like 4.5.",
      he: "כתבו תוכנית ששואלת מחיר וכמות עם input, ממירה את שניהם, ומדפיסה את הסכום הכולל עם f-string. בדקו אותה עם מחיר עשרוני כמו 4.5."
    },
    steps: [
      { en: "Line 2: input(\"Your name: \") shows the question, waits for the user to type and press Enter, and returns the typed text. The text in the parentheses is the prompt, and it usually ends with a space or a colon.", he: "שורה 2: הקריאה input(\"Your name: \") מציגה את השאלה, מחכה שהמשתמש יקליד וילחץ Enter, ומחזירה את הטקסט שהוקלד. הטקסט בסוגריים הוא ההנחיה, והוא בדרך כלל מסתיים ברווח או בנקודתיים." },
      { en: "Lines 6-7: The key trap: input always returns a str. The text \"18\" plus 1 fails, because Python will not add text and a number. Convert first with int(age_text), and only then do math with age.", he: "שורות 6 עד 7: המלכודת המרכזית: input תמיד מחזיר str. הטקסט \"18\" ועוד 1 נכשל, כי Python לא יחבר טקסט ומספר. ממירים קודם עם int(age_text), ורק אז עושים חשבון עם age." },
      { en: "Lines 7-8: float(\"1.65\") converts decimal text to a float, and str(18) would convert a number back to text. If the text is not a valid number, int and float raise ValueError, which a later lesson teaches you to handle.", he: "שורות 7 עד 8: הקריאה float(\"1.65\") ממירה טקסט עשרוני ל-float, ו-str(18) היה ממיר מספר בחזרה לטקסט. אם הטקסט הוא לא מספר תקין, int ו-float זורקים ValueError, ושיעור מאוחר יותר מלמד לטפל בזה." },
      { en: "Line 10: An f-string starts with f before the quotes, and anything inside curly braces is evaluated and inserted: {age + 1} calculates first, then becomes part of the sentence. This reads much better than joining pieces with +.", he: "שורה 10: f-string מתחיל ב-f לפני המרכאות, וכל מה שבתוך סוגריים מסולסלים מחושב ומוכנס: {age + 1} מחשב קודם, ואז הופך לחלק מהמשפט. זה קריא בהרבה מחיבור חלקים עם +." },
      { en: "Line 11: Inside the braces you can also format: {height:.2f} means show the number with exactly two digits after the decimal point, which is how money and measurements are usually printed.", he: "שורה 11: בתוך הסוגריים אפשר גם לעצב: {height:.2f} פירושו להציג את המספר עם בדיוק שתי ספרות אחרי הנקודה העשרונית, וככה בדרך כלל מדפיסים כסף ומידות." },
    ]
  },
  {
    id: "py-basics-conditions",
    title: { en: "Conditions: if, elif, else", he: "תנאים: if, elif, else" },
    level: "beginner",
    description: {
      en: "Conditions let a program choose what to do: if checks a question that is True or False, elif checks another option when the first was False, and else runs when nothing matched. Comparisons such as >=, == and != produce True or False, and and, or, not combine them into bigger questions. The indented block under each line is the part that runs only when that branch is chosen, so indentation is part of the syntax, not decoration.",
      he: "תנאים מאפשרים לתוכנית לבחור מה לעשות: if בודק שאלה שהיא True או False, elif בודק אפשרות נוספת כשהראשונה הייתה False, ו-else רץ כששום דבר לא התאים. השוואות כמו >=, == ו-!= מייצרות True או False, והמילים and, or, not משלבות אותן לשאלות גדולות יותר. הבלוק המוזח מתחת לכל שורה הוא החלק שרץ רק כשהענף הזה נבחר, ולכן ההזחה היא חלק מהתחביר, לא קישוט."
    },
    language: "Python",
    code: `score = 82
age = 17
has_ticket = True

if score >= 90:
    grade = "A"
elif score >= 70:
    grade = "B"
else:
    grade = "C"
print("Grade:", grade)

if age >= 18 and has_ticket:
    print("You may enter alone")
elif has_ticket:
    print("You may enter with an adult")
else:
    print("No ticket, no entry")

print(score >= 70, score == 100, score != 100, not has_ticket)`,
    output: `Grade: B
You may enter with an adult
True False True False`,
    exercise: {
      en: "Write a program that takes a temperature and prints cold below 15, pleasant from 15 to 27, and hot above 27. Then add a condition that prints a warning when it is hot and there is no water.",
      he: "כתבו תוכנית שמקבלת טמפרטורה ומדפיסה קר מתחת ל-15, נעים מ-15 עד 27, וחם מעל 27. אחר כך הוסיפו תנאי שמדפיס אזהרה כשחם ואין מים."
    },
    steps: [
      { en: "Lines 5-10: Python checks the branches from top to bottom and runs only the first one whose condition is True. With score 82, the first check fails, the elif succeeds, so grade becomes B and the else never runs.", he: "שורות 5 עד 10: Python בודק את הענפים מלמעלה למטה ומריץ רק את הראשון שהתנאי שלו True. עם ציון 82, הבדיקה הראשונה נכשלת, ה-elif מצליח, אז grade הופך ל-B וה-else לעולם לא רץ." },
      { en: "Lines 5 and 7: Order matters in a chain: checking >= 70 before >= 90 would catch a score of 95 in the wrong branch. Put the strictest or highest condition first.", he: "שורות 5 ו־7: הסדר חשוב בשרשרת: בדיקת >= 70 לפני >= 90 הייתה תופסת ציון 95 בענף הלא נכון. שימו את התנאי המחמיר או הגבוה ביותר ראשון." },
      { en: "Line 20: Comparisons ask questions: >= means at least, == means equal (two signs, because one sign is assignment), and != means not equal. Each comparison gives True or False, as the last line prints.", he: "שורה 20: השוואות שואלות שאלות: >= פירושו לפחות, == פירושו שווה (שני סימנים, כי סימן אחד הוא השמה), ו-!= פירושו לא שווה. כל השוואה נותנת True או False, כמו שהשורה האחרונה מדפיסה." },
      { en: "Lines 13-16 and 20: and needs both sides True, or needs at least one side True, and not flips the value. Here age >= 18 is False, so the first branch fails even though has_ticket is True, and the elif branch runs.", he: "שורות 13 עד 16 ו־20: המילה and דורשת ששני הצדדים יהיו True, or דורשת לפחות צד אחד True, ו-not הופך את הערך. כאן age >= 18 הוא False, אז הענף הראשון נכשל למרות ש-has_ticket הוא True, וענף ה-elif רץ." },
      { en: "Lines 5-18: The indented lines belong to the branch above them. Mixing tabs and spaces or forgetting to indent causes IndentationError. Use four spaces consistently and let your editor help.", he: "שורות 5 עד 18: השורות המוזחות שייכות לענף שמעליהן. ערבוב של טאבים ורווחים או שכחת הזחה גורמים ל-IndentationError. השתמשו בארבעה רווחים בעקביות ותנו לעורך לעזור." },
    ]
  },
  {
    id: "py-basics-loops",
    title: { en: "Loops: for, while, range, break, continue", he: "לולאות: for, while, range, break, continue" },
    level: "beginner",
    description: {
      en: "Loops repeat work without copying code. A for loop runs once for each item in a sequence, and range produces numbers to count with. A while loop repeats as long as its condition stays True, which fits situations where you do not know in advance how many rounds you need. break stops a loop immediately, and continue skips to the next round. The classic trap is a while loop whose condition never becomes False, so always make sure something inside changes toward stopping.",
      he: "לולאות חוזרות על עבודה בלי להעתיק קוד. לולאת for רצה פעם אחת עבור כל פריט ברצף, ו-range מייצר מספרים לספירה. לולאת while חוזרת כל עוד התנאי שלה נשאר True, וזה מתאים למצבים שלא יודעים מראש כמה סיבובים צריך. הפקודה break עוצרת לולאה מיד, ו-continue מדלגת לסיבוב הבא. המלכודת הקלאסית היא לולאת while שהתנאי שלה לעולם לא הופך ל-False, אז תמיד ודאו שמשהו בפנים משתנה לכיוון עצירה."
    },
    language: "Python",
    code: `for number in range(1, 6):
    print(number, number * number)

countdown = 3
while countdown > 0:
    print("Starting in", countdown)
    countdown = countdown - 1
print("Go!")

for n in range(10):
    if n == 3:
        continue   # skip 3
    if n == 6:
        break      # stop before 6
    print(n)`,
    output: `1 1
2 4
3 9
4 16
5 25
Starting in 3
Starting in 2
Starting in 1
Go!
0
1
2
4
5`,
    exercise: {
      en: "Print the multiplication table of 7 from 7 * 1 to 7 * 10 with a for loop. Then use a while loop to add numbers 1, 2, 3 and so on until the total passes 100, and print the total.",
      he: "הדפיסו את לוח הכפל של 7, מ-7 * 1 עד 7 * 10, עם לולאת for. אחר כך השתמשו בלולאת while כדי לחבר את המספרים 1, 2, 3 וכן הלאה עד שהסכום עובר את 100, והדפיסו את הסכום."
    },
    steps: [
      { en: "Lines 1-2: range(1, 6) produces 1, 2, 3, 4, 5: it starts at the first number and stops before the second. The for loop assigns each number to the variable number in turn and runs the indented block.", he: "שורות 1 עד 2: הקריאה range(1, 6) מייצרת 1, 2, 3, 4, 5: היא מתחילה במספר הראשון ועוצרת לפני השני. לולאת ה-for משימה כל מספר למשתנה number בתורו ומריצה את הבלוק המוזח." },
      { en: "Line 10: range(10) with one argument starts at 0, so it gives 0 to 9. Starting from 0 is normal in Python and matches how list indexes work in a later lesson.", he: "שורה 10: הקריאה range(10) עם ארגומנט אחד מתחילה מ-0, אז היא נותנת 0 עד 9. התחלה מ-0 היא רגילה ב-Python ומתאימה לאופן שבו אינדקסים של רשימות עובדים בשיעור מאוחר יותר." },
      { en: "Lines 4-7: The while loop checks countdown > 0 before every round. Inside, countdown decreases by 1 each time, so after 3, 2, 1 the condition becomes False and the loop ends. Without that decrease it would print forever.", he: "שורות 4 עד 7: לולאת ה-while בודקת countdown > 0 לפני כל סיבוב. בפנים, countdown יורד ב-1 בכל פעם, אז אחרי 3, 2, 1 התנאי הופך ל-False והלולאה מסתיימת. בלי הירידה הזאת היא הייתה מדפיסה לנצח." },
      { en: "Lines 11-12: continue jumps straight to the next round, which is why 3 is missing from the output. It is useful for skipping items you do not care about without wrapping the rest in an extra if.", he: "שורות 11 עד 12: הפקודה continue קופצת ישר לסיבוב הבא, ולכן 3 חסר בפלט. היא שימושית לדילוג על פריטים שלא מעניינים, בלי לעטוף את השאר ב-if נוסף." },
      { en: "Lines 13-14: break leaves the loop completely, which is why nothing from 6 onward is printed. Use break when you found what you were looking for and more rounds would be wasted work.", he: "שורות 13 עד 14: הפקודה break יוצאת מהלולאה לגמרי, ולכן שום דבר מ-6 והלאה לא מודפס. השתמשו ב-break כשמצאתם את מה שחיפשתם וסיבובים נוספים יהיו עבודה מבוזבזת." },
    ]
  },
  {
    id: "py-basics-strings",
    title: { en: "Strings: indexes, slicing and methods", he: "מחרוזות: אינדקסים, חיתוך ומתודות" },
    level: "beginner",
    description: {
      en: "A string is a sequence of characters, so you can read one character by its index and cut out a part with slicing. Indexes start at 0, negative indexes count from the end, and a slice text[start:stop] includes start but not stop. Strings cannot be changed in place: methods like upper, strip and replace return a new string and leave the original alone, so you must save the result if you want to keep it. Common methods clean user input, search inside text, and split a sentence into words.",
      he: "מחרוזת היא רצף של תווים, אז אפשר לקרוא תו אחד לפי האינדקס שלו ולחתוך חלק עם slicing. אינדקסים מתחילים מ-0, אינדקסים שליליים סופרים מהסוף, וחיתוך text[start:stop] כולל את start אבל לא את stop. אי אפשר לשנות מחרוזות במקום: מתודות כמו upper, strip ו-replace מחזירות מחרוזת חדשה ומשאירות את המקורית כמו שהיא, אז חייבים לשמור את התוצאה אם רוצים לשמור אותה. מתודות נפוצות מנקות קלט של משתמש, מחפשות בתוך טקסט, ומפצלות משפט למילים."
    },
    language: "Python",
    code: `text = "  Python is fun  "
clean = text.strip()          # remove spaces from both ends
print(clean)
print(clean[0], clean[-1])    # first and last character
print(clean[0:6], clean[7:9]) # slices: start included, stop excluded
print(clean.upper())
print(clean.replace("fun", "powerful"))
print(len(clean), "Python" in clean)
print(clean.split())`,
    output: `Python is fun
P n
Python is
PYTHON IS FUN
Python is powerful
13 True
['Python', 'is', 'fun']`,
    exercise: {
      en: "Take the text \"  hello world  \", strip it, print it in upper case, print its first and last letters, and replace world with Python. Print the original text at the end to see it did not change.",
      he: "קחו את הטקסט \"  hello world  \", נקו אותו עם strip, הדפיסו אותו באותיות גדולות, הדפיסו את האות הראשונה והאחרונה שלו, והחליפו את world ב-Python. הדפיסו את הטקסט המקורי בסוף כדי לראות שהוא לא השתנה."
    },
    steps: [
      { en: "Lines 1-2: strip() removes spaces from both ends, which is the first thing to do with almost any user input. It returns a new string, so the result is saved in clean and text still has its spaces.", he: "שורות 1 עד 2: המתודה strip() מסירה רווחים משני הקצוות, וזה הדבר הראשון שעושים כמעט עם כל קלט של משתמש. היא מחזירה מחרוזת חדשה, אז התוצאה נשמרת ב-clean וב-text עדיין יש את הרווחים שלו." },
      { en: "Line 4: clean[0] is the first character, P, because indexes start at 0. clean[-1] is the last character, n, because negative indexes count backward from the end, which saves calculating the length.", he: "שורה 4: הביטוי clean[0] הוא התו הראשון, P, כי אינדקסים מתחילים מ-0. הביטוי clean[-1] הוא התו האחרון, n, כי אינדקסים שליליים סופרים אחורה מהסוף, וזה חוסך חישוב של האורך." },
      { en: "Line 5: A slice clean[0:6] takes characters 0 to 5, the word Python, and clean[7:9] takes is. The stop index is excluded, the same rule as range, so the length of a slice is stop minus start.", he: "שורה 5: חיתוך clean[0:6] לוקח תווים 0 עד 5, המילה Python, ו-clean[7:9] לוקח את is. אינדקס הסיום לא נכלל, אותו כלל כמו ב-range, אז האורך של חיתוך הוא סיום פחות התחלה." },
      { en: "Lines 6-7: upper() and replace() also return new strings instead of changing clean. Forgetting to save the result, like writing clean.upper() on its own line, is a classic beginner bug: nothing appears to happen.", he: "שורות 6 עד 7: גם upper() ו-replace() מחזירות מחרוזות חדשות במקום לשנות את clean. שכחה לשמור את התוצאה, כמו כתיבת clean.upper() בשורה משלה, היא באג קלאסי של מתחילים: נראה ששום דבר לא קורה." },
      { en: "Lines 8-9: len(clean) counts characters, \"Python\" in clean checks whether a piece of text appears inside, and split() breaks the string on spaces into a list of words, which leads directly to the next lesson.", he: "שורות 8 עד 9: הקריאה len(clean) סופרת תווים, הביטוי \"Python\" in clean בודק אם חתיכת טקסט מופיעה בפנים, ו-split() מפצל את המחרוזת לפי רווחים לרשימת מילים, מה שמוביל ישירות לשיעור הבא." },
    ]
  },
  {
    id: "py-basics-lists-tuples",
    title: { en: "Lists and tuples", he: "רשימות וטאפלים" },
    level: "beginner",
    description: {
      en: "A list holds many values in order under one name, and you can add, remove and change items as the program runs. Indexes and slicing work like strings, and a for loop visits each item. enumerate gives you the position together with the item, which is cleaner than counting by hand. A tuple is like a list that cannot be changed after creation, which is good for fixed data such as coordinates, and unpacking assigns its items to separate variables in one line.",
      he: "רשימה מחזיקה ערכים רבים לפי סדר תחת שם אחד, ואפשר להוסיף, להסיר ולשנות פריטים בזמן שהתוכנית רצה. אינדקסים וחיתוך עובדים כמו במחרוזות, ולולאת for מבקרת בכל פריט. הפונקציה enumerate נותנת את המיקום יחד עם הפריט, וזה נקי יותר מספירה ידנית. טאפל הוא כמו רשימה שאי אפשר לשנות אחרי היצירה, וזה טוב לנתונים קבועים כמו קואורדינטות, ופירוק משים את הפריטים שלו למשתנים נפרדים בשורה אחת."
    },
    language: "Python",
    code: `fruits = ["apple", "banana"]
fruits.append("orange")       # add to the end
fruits[0] = "pear"            # replace the first item
print(fruits)
print(len(fruits), fruits[0], fruits[-1])

for index, fruit in enumerate(fruits, start=1):
    print(index, fruit)

point = (3, 4)                # tuple: fixed, cannot change
x, y = point                  # unpacking
print(point, x + y)
print(sorted(fruits))`,
    output: `['pear', 'banana', 'orange']
3 pear orange
1 pear
2 banana
3 orange
(3, 4) 7
['banana', 'orange', 'pear']`,
    exercise: {
      en: "Make a list of three tasks, append a fourth, remove one with remove(), and print the list numbered with enumerate. Then store your birth day and month in a tuple and unpack them.",
      he: "צרו רשימה של שלוש משימות, הוסיפו רביעית עם append, הסירו אחת עם remove(), והדפיסו את הרשימה ממוספרת עם enumerate. אחר כך שמרו את יום וחודש הלידה שלכם בטאפל ופרקו אותם למשתנים."
    },
    steps: [
      { en: "Lines 1-2: Square brackets create a list, and append adds an item to the end. Lists grow and shrink while the program runs, unlike a fixed number of separate variables.", he: "שורות 1 עד 2: סוגריים מרובעים יוצרים רשימה, ו-append מוסיף פריט לסוף. רשימות גדלות ומתכווצות בזמן שהתוכנית רצה, בניגוד למספר קבוע של משתנים נפרדים." },
      { en: "Lines 3 and 5: fruits[0] = \"pear\" replaces the item at index 0. Lists can be changed in place, which strings cannot, and fruits[-1] reads the last item without knowing the length.", he: "שורות 3 ו־5: השורה fruits[0] = \"pear\" מחליפה את הפריט באינדקס 0. רשימות אפשר לשנות במקום, מה שאי אפשר במחרוזות, ו-fruits[-1] קורא את הפריט האחרון בלי לדעת את האורך." },
      { en: "Lines 7-8: enumerate(fruits, start=1) gives pairs of position and item, and the loop unpacks each pair into index and fruit. Counting from 1 is for humans; the list itself still starts at index 0.", he: "שורות 7 עד 8: הקריאה enumerate(fruits, start=1) נותנת זוגות של מיקום ופריט, והלולאה מפרקת כל זוג ל-index ול-fruit. הספירה מ-1 היא לבני אדם; הרשימה עצמה עדיין מתחילה באינדקס 0." },
      { en: "Line 10: A tuple uses round brackets and is fixed: point[0] = 9 would raise an error. Use tuples for data that should not change, like a point, a date, or a color.", he: "שורה 10: טאפל משתמש בסוגריים עגולים והוא קבוע: point[0] = 9 היה זורק שגיאה. השתמשו בטאפלים לנתונים שלא אמורים להשתנות, כמו נקודה, תאריך או צבע." },
      { en: "Lines 11 and 13: x, y = point unpacks the tuple into two variables in one line. sorted(fruits) returns a new sorted list and leaves the original order untouched, the same pattern as string methods.", he: "שורות 11 ו־13: השורה x, y = point מפרקת את הטאפל לשני משתנים בשורה אחת. הקריאה sorted(fruits) מחזירה רשימה ממוינת חדשה ומשאירה את הסדר המקורי כמו שהוא, אותו דפוס כמו מתודות של מחרוזות." },
    ]
  },
  {
    id: "py-basics-dicts-sets",
    title: { en: "Dictionaries and sets", he: "מילונים וסטים" },
    level: "beginner",
    description: {
      en: "A dictionary stores values under named keys, like a real dictionary stores meanings under words, so you look data up by name instead of by position. Reading a missing key with square brackets raises KeyError, while get returns a default value instead, which is the safe way to read data that might not exist. A set stores unique values with no order and no duplicates, which makes it perfect for removing repeats and for fast membership checks with in.",
      he: "מילון שומר ערכים תחת מפתחות עם שמות, כמו שמילון אמיתי שומר פירושים תחת מילים, אז מחפשים נתונים לפי שם ולא לפי מיקום. קריאת מפתח חסר עם סוגריים מרובעים זורקת KeyError, בעוד get מחזיר ערך ברירת מחדל במקום, וזו הדרך הבטוחה לקרוא נתונים שאולי לא קיימים. סט שומר ערכים ייחודיים בלי סדר ובלי כפילויות, וזה מושלם להסרת חזרות ולבדיקות חברות מהירות עם in."
    },
    language: "Python",
    code: `person = {"name": "Dana", "age": 18, "city": "Haifa"}
person["age"] = 19            # update an existing key
person["hobby"] = "cooking"   # add a new key
print(person["name"], person["age"])
print(person.get("phone", "no phone"))  # safe read with a default
print("city" in person, "phone" in person)

for key, value in person.items():
    print(key, value)

numbers = {1, 2, 2, 3, 3, 3}  # set: duplicates disappear
print(sorted(numbers), len(numbers))
print(2 in numbers, 9 in numbers)`,
    output: `Dana 19
no phone
True False
name Dana
age 19
city Haifa
hobby cooking
[1, 2, 3] 3
True False`,
    exercise: {
      en: "Build a dictionary for a book with title, author and pages. Print the author with get, try get for a missing translator key with a default, then make a set from a list with duplicate names and print how many unique names there are.",
      he: "בנו מילון לספר עם כותרת, מחבר ומספר עמודים. הדפיסו את המחבר עם get, נסו get למפתח מתרגם חסר עם ברירת מחדל, ואז צרו סט מרשימה עם שמות כפולים והדפיסו כמה שמות ייחודיים יש."
    },
    steps: [
      { en: "Lines 1 and 4: Curly braces with key: value pairs create a dictionary. person[\"name\"] looks up by the key name, so the order of the data does not matter when reading it.", he: "שורות 1 ו־4: סוגריים מסולסלים עם זוגות של מפתח: ערך יוצרים מילון. הביטוי person[\"name\"] מחפש לפי שם המפתח, אז סדר הנתונים לא חשוב כשקוראים אותם." },
      { en: "Lines 2-3: Assigning to a key either updates it if it exists or adds it if it does not. The same line of code does both jobs, which is why person ends up with a new hobby key.", he: "שורות 2 עד 3: השמה למפתח או מעדכנת אותו אם הוא קיים או מוסיפה אותו אם לא. אותה שורת קוד עושה את שתי העבודות, ולכן ל-person נוסף מפתח hobby חדש." },
      { en: "Line 5: person.get(\"phone\", \"no phone\") returns the default instead of crashing when the key is missing. Use square brackets when the key must exist, and get when it might not.", he: "שורה 5: הקריאה person.get(\"phone\", \"no phone\") מחזירה את ברירת המחדל במקום לקרוס כשהמפתח חסר. השתמשו בסוגריים מרובעים כשהמפתח חייב להתקיים, וב-get כשהוא אולי לא קיים." },
      { en: "Lines 6 and 8-9: \"city\" in person checks membership among the keys. The items() loop then visits every key and value pair, in the order the keys were first added.", he: "שורות 6 ו־8 עד 9: הביטוי \"city\" in person בודק חברות בין המפתחות. לולאת items() אחר כך מבקרת בכל זוג של מפתח וערך, בסדר שבו המפתחות נוספו לראשונה." },
      { en: "Lines 11-13: The set {1, 2, 2, 3, 3, 3} keeps each value once, so its length is 3. Sets have no order, so the example prints sorted(numbers) to get a stable output, and 2 in numbers is a fast membership check.", he: "שורות 11 עד 13: הסט {1, 2, 2, 3, 3, 3} שומר כל ערך פעם אחת, אז האורך שלו הוא 3. לסטים אין סדר, אז הדוגמה מדפיסה sorted(numbers) כדי לקבל פלט יציב, ו-2 in numbers היא בדיקת חברות מהירה." },
    ]
  },
  {
    id: "py-basics-functions",
    title: { en: "Functions: parameters, return, scope", he: "פונקציות: פרמטרים, return ו-scope" },
    level: "beginner",
    description: {
      en: "A function packages a piece of logic under a name so you can run it many times with different inputs instead of copying code. Parameters are the inputs listed in the definition, arguments are the values you pass when calling, and a default value makes a parameter optional. return sends a result back to the caller and ends the function; without it, the function returns None. Variables created inside a function are local to it, which keeps functions independent and prevents accidental interference with the rest of the program.",
      he: "פונקציה אורזת חתיכת לוגיקה תחת שם, כדי שאפשר יהיה להריץ אותה פעמים רבות עם קלטים שונים במקום להעתיק קוד. פרמטרים הם הקלטים שרשומים בהגדרה, ארגומנטים הם הערכים שמעבירים בקריאה, וערך ברירת מחדל הופך פרמטר לאופציונלי. הפקודה return שולחת תוצאה בחזרה לקורא ומסיימת את הפונקציה; בלעדיה, הפונקציה מחזירה None. משתנים שנוצרים בתוך פונקציה הם מקומיים לה, וזה שומר על פונקציות עצמאיות ומונע הפרעה מקרית לשאר התוכנית."
    },
    language: "Python",
    code: `def greet(name, greeting="Hello"):
    return f"{greeting}, {name}!"

def add(a, b):
    result = a + b
    return result

message = greet("Dana")          # uses the default greeting
print(message)
print(greet("Noam", "Hi"))       # overrides the default
print(add(3, 4))

value = 10
def show_scope():
    value = 5                    # local variable, separate from outside
    print("inside:", value)

show_scope()
print("outside:", value)`,
    output: `Hello, Dana!
Hi, Noam!
7
inside: 5
outside: 10`,
    exercise: {
      en: "Write a function rectangle_area(width, height) that returns the area, and a function is_even(number) that returns True or False. Call each one at least twice with different arguments and print the results.",
      he: "כתבו פונקציה rectangle_area(width, height) שמחזירה את השטח, ופונקציה is_even(number) שמחזירה True או False. קראו לכל אחת לפחות פעמיים עם ארגומנטים שונים והדפיסו את התוצאות."
    },
    steps: [
      { en: "Lines 1-2 and 8: def defines a function but does not run it. The body runs only when the function is called, like greet(\"Dana\"), and then name receives the argument Dana for that call.", he: "שורות 1 עד 2 ו־8: המילה def מגדירה פונקציה אבל לא מריצה אותה. הגוף רץ רק כשהפונקציה נקראת, כמו greet(\"Dana\"), ואז name מקבל את הארגומנט Dana לאותה קריאה." },
      { en: "Lines 1, 8 and 10: greeting=\"Hello\" is a default value, so greet(\"Dana\") works with one argument, while greet(\"Noam\", \"Hi\") replaces the default. Parameters with defaults must come after parameters without them.", he: "שורות 1, 8 ו־10: הביטוי greeting=\"Hello\" הוא ערך ברירת מחדל, אז greet(\"Dana\") עובד עם ארגומנט אחד, בעוד greet(\"Noam\", \"Hi\") מחליף את ברירת המחדל. פרמטרים עם ברירת מחדל חייבים לבוא אחרי פרמטרים בלי ברירת מחדל." },
      { en: "Lines 2 and 6: return hands a value back, and the caller can store it, print it, or use it in a calculation. Printing inside a function only shows text; returning is what makes a function reusable.", he: "שורות 2 ו־6: הפקודה return מחזירה ערך, והקורא יכול לשמור אותו, להדפיס אותו, או להשתמש בו בחישוב. הדפסה בתוך פונקציה רק מציגה טקסט; החזרה היא מה שהופך פונקציה לשימושית שוב ושוב." },
      { en: "Lines 4-6: In add, result is created inside the function and disappears when it ends. Each call gets fresh local variables, so calls never mix up each other's data.", he: "שורות 4 עד 6: ב-add, המשתנה result נוצר בתוך הפונקציה ונעלם כשהיא מסתיימת. כל קריאה מקבלת משתנים מקומיים חדשים, אז קריאות לעולם לא מערבבות את הנתונים זו של זו." },
      { en: "Lines 13-19: show_scope creates its own local value, so printing inside gives 5 while the outside value stays 10. This separation is called scope, and it is why functions are safe building blocks.", he: "שורות 13 עד 19: הפונקציה show_scope יוצרת value מקומי משלה, אז הדפסה בפנים נותנת 5 בעוד הערך בחוץ נשאר 10. ההפרדה הזאת נקראת scope, וזו הסיבה שפונקציות הן אבני בניין בטוחות." },
    ]
  },
  {
    id: "py-basics-files",
    title: { en: "Files with pathlib and with", he: "קבצים עם pathlib ו-with" },
    level: "intermediate",
    description: {
      en: "Programs need to remember data after they close, and files are the simplest way. pathlib gives you Path objects that join folders and file names cleanly on every operating system, and read_text and write_text handle whole files in one call. When you open a file yourself, use with so Python closes it automatically even if an error happens in the middle. Always pass encoding=\"utf-8\" so Hebrew and other text survive correctly. This example works inside a temporary folder, so it runs anywhere and leaves nothing behind.",
      he: "תוכניות צריכות לזכור נתונים אחרי שהן נסגרות, וקבצים הם הדרך הפשוטה ביותר. הספרייה pathlib נותנת אובייקטי Path שמחברים תיקיות ושמות קבצים בצורה נקייה בכל מערכת הפעלה, ו-read_text ו-write_text מטפלים בקבצים שלמים בקריאה אחת. כשפותחים קובץ בעצמכם, השתמשו ב-with כדי ש-Python יסגור אותו אוטומטית גם אם קורית שגיאה באמצע. תמיד העבירו encoding=\"utf-8\" כדי שעברית וטקסט אחר יישמרו נכון. הדוגמה הזאת עובדת בתוך תיקייה זמנית, אז היא רצה בכל מקום ולא משאירה כלום מאחור."
    },
    language: "Python",
    code: `from pathlib import Path
import tempfile

with tempfile.TemporaryDirectory() as folder:
    path = Path(folder) / "notes.txt"   # join folder and file name
    path.write_text("first line\\nsecond line\\n", encoding="utf-8")

    with path.open("a", encoding="utf-8") as file:  # "a" appends
        file.write("third line\\n")

    text = path.read_text(encoding="utf-8")
    print(text, end="")
    print("exists:", path.exists())
    print("lines:", len(text.splitlines()))
# the temporary folder is deleted here`,
    output: `first line
second line
third line
exists: True
lines: 3`,
    exercise: {
      en: "Write a small program that saves three shopping items to a file shopping.txt next to your script with write_text, then reads it back and prints each line numbered. Run it twice and check what happens to the file.",
      he: "כתבו תוכנית קטנה ששומרת שלושה פריטי קניות לקובץ shopping.txt ליד הסקריפט שלכם עם write_text, ואז קוראת אותו בחזרה ומדפיסה כל שורה ממוספרת. הריצו אותה פעמיים ובדקו מה קורה לקובץ."
    },
    steps: [
      { en: "Line 5: Path(folder) / \"notes.txt\" joins a folder and a file name with the slash operator. pathlib builds the correct path for Windows, macOS and Linux, so you never glue path strings together by hand.", he: "שורה 5: הביטוי Path(folder) / \"notes.txt\" מחבר תיקייה ושם קובץ עם אופרטור הלוכסן. הספרייה pathlib בונה את הנתיב הנכון ל-Windows, macOS ו-Linux, אז לעולם לא מדביקים מחרוזות נתיב ביד." },
      { en: "Line 6: write_text creates the file, or replaces its whole content if it already exists, and writes the given text. The \\n inside the text is a newline character, which is how lines are separated in a file.", he: "שורה 6: המתודה write_text יוצרת את הקובץ, או מחליפה את כל התוכן שלו אם הוא כבר קיים, וכותבת את הטקסט שניתן. הרצף \\n בתוך הטקסט הוא תו שורה חדשה, וככה שורות מופרדות בקובץ." },
      { en: "Lines 8-9: path.open(\"a\") opens the file for appending, so new text goes after the old instead of replacing it. The with block closes the file automatically when the block ends, even if an error occurs inside.", he: "שורות 8 עד 9: הקריאה path.open(\"a\") פותחת את הקובץ להוספה, אז טקסט חדש נכנס אחרי הישן במקום להחליף אותו. בלוק ה-with סוגר את הקובץ אוטומטית כשהבלוק מסתיים, גם אם קורית שגיאה בפנים." },
      { en: "Lines 11-12: read_text reads the whole file back into one string. print(text, end=\"\") avoids adding an extra empty line, because the text already ends with a newline.", he: "שורות 11 עד 12: המתודה read_text קוראת את כל הקובץ בחזרה למחרוזת אחת. הביטוי print(text, end=\"\") נמנע מהוספת שורה ריקה נוספת, כי הטקסט כבר מסתיים בשורה חדשה." },
      { en: "Lines 13-14: exists() checks whether the file is there before you rely on it, and splitlines() counts the lines. In a real project you would use Path(\"notes.txt\") for a file next to your script instead of a temporary folder.", he: "שורות 13 עד 14: המתודה exists() בודקת אם הקובץ שם לפני שמסתמכים עליו, ו-splitlines() סופרת את השורות. בפרויקט אמיתי הייתם משתמשים ב-Path(\"notes.txt\") לקובץ ליד הסקריפט במקום תיקייה זמנית." },
    ]
  },
  {
    id: "py-basics-exceptions",
    title: { en: "Exceptions: try, except, else, finally", he: "חריגות: try, except, else, finally" },
    level: "intermediate",
    description: {
      en: "Some failures are expected: a user types letters where a number belongs, or a file is missing. An exception is Python's way of reporting such a failure, and try/except lets your program react instead of crashing. Put only the risky line in try, name the specific exception you expect in except, use else for code that runs only on success, and finally for cleanup that must always run. Catching every exception with a bare except hides real bugs, so always be specific.",
      he: "חלק מהכישלונות צפויים: משתמש מקליד אותיות במקום שבו שייך מספר, או קובץ חסר. חריגה היא הדרך של Python לדווח על כישלון כזה, ו-try/except מאפשר לתוכנית להגיב במקום לקרוס. שימו רק את השורה המסוכנת ב-try, ציינו ב-except את החריגה הספציפית שאתם מצפים לה, השתמשו ב-else לקוד שרץ רק בהצלחה, וב-finally לניקיון שחייב לרוץ תמיד. תפיסת כל החריגות עם except חשוף מסתירה באגים אמיתיים, אז תמיד היו ספציפיים."
    },
    language: "Python",
    code: `def parse_age(text):
    try:
        age = int(text)        # risky: may raise ValueError
    except ValueError:
        print(f"{text!r} is not a number")
        return None
    else:
        print(f"Age is {age}") # runs only when no exception happened
        return age
    finally:
        print("check finished")  # always runs

print(parse_age("18"))
print(parse_age("abc"))`,
    output: `Age is 18
check finished
18
'abc' is not a number
check finished
None`,
    exercise: {
      en: "Write a function safe_divide(a, b) that returns a / b, but returns None and prints a message when b is zero, catching ZeroDivisionError. Test it with (10, 2) and (10, 0).",
      he: "כתבו פונקציה safe_divide(a, b) שמחזירה a / b, אבל מחזירה None ומדפיסה הודעה כש-b הוא אפס, תוך תפיסת ZeroDivisionError. בדקו אותה עם (10, 2) ועם (10, 0)."
    },
    steps: [
      { en: "Lines 2-3: The try block holds only the risky line, int(text). Keeping try small makes it clear exactly which failure you are prepared for.", he: "שורות 2 עד 3: בלוק ה-try מחזיק רק את השורה המסוכנת, int(text). שמירת try קטן מבהירה בדיוק לאיזה כישלון אתם מוכנים." },
      { en: "Lines 3-6 and 14: When int(\"abc\") fails, Python raises ValueError and jumps straight to the matching except block, skipping the rest of try. The program keeps running instead of crashing with a traceback.", he: "שורות 3 עד 6 ו־14: כש-int(\"abc\") נכשל, Python זורק ValueError וקופץ ישר לבלוק ה-except המתאים, תוך דילוג על שאר ה-try. התוכנית ממשיכה לרוץ במקום לקרוס עם traceback." },
      { en: "Line 4: except ValueError names the exact problem. A bare except would also swallow typos and real bugs, making them almost impossible to find later.", he: "שורה 4: השורה except ValueError מציינת את הבעיה המדויקת. except חשוף היה בולע גם טעויות כתיב ובאגים אמיתיים, והופך אותם לכמעט בלתי אפשריים למציאה מאוחר יותר." },
      { en: "Lines 7-9: The else block runs only when try succeeded, so the success message and the return of age live there. This keeps the happy path separate from error handling.", he: "שורות 7 עד 9: בלוק ה-else רץ רק כשה-try הצליח, אז הודעת ההצלחה והחזרת age חיים שם. זה שומר את המסלול התקין נפרד מטיפול בשגיאות." },
      { en: "Lines 10-11 and 13-14: finally runs in both cases, success and failure, which is why check finished appears twice. Use finally for cleanup like closing files or releasing resources, although with usually does that for files.", he: "שורות 10 עד 11 ו־13 עד 14: הבלוק finally רץ בשני המקרים, הצלחה וכישלון, ולכן check finished מופיע פעמיים. השתמשו ב-finally לניקיון כמו סגירת קבצים או שחרור משאבים, למרות ש-with בדרך כלל עושה את זה לקבצים." },
    ]
  },
  {
    id: "py-basics-classes",
    title: { en: "Classes and objects", he: "מחלקות ואובייקטים" },
    level: "intermediate",
    description: {
      en: "A class is a blueprint that bundles data and the actions that belong to it, and an object is one concrete thing built from that blueprint. __init__ runs when an object is created and stores its starting data on self, which refers to that specific object. Methods are functions inside the class that act on the object's data. Inheritance lets a new class reuse a parent class and change only what differs, so shared behavior is written once.",
      he: "מחלקה היא שרטוט שאורז נתונים ואת הפעולות ששייכות להם, ואובייקט הוא דבר קונקרטי אחד שנבנה מהשרטוט הזה. המתודה __init__ רצה כשאובייקט נוצר ושומרת את נתוני ההתחלה שלו על self, שמתייחס לאובייקט הספציפי הזה. מתודות הן פונקציות בתוך המחלקה שפועלות על נתוני האובייקט. ירושה מאפשרת למחלקה חדשה לעשות שימוש חוזר במחלקת הורה ולשנות רק את מה ששונה, אז התנהגות משותפת נכתבת פעם אחת."
    },
    language: "Python",
    code: `class Dog:
    def __init__(self, name, age):
        self.name = name      # data stored on this object
        self.age = age

    def bark(self):
        return f"{self.name} says woof"

    def birthday(self):
        self.age = self.age + 1

class Puppy(Dog):             # inherits from Dog
    def bark(self):           # overrides the parent version
        return f"{self.name} says yip"

rex = Dog("Rex", 3)
rex.birthday()
print(rex.name, rex.age)
print(rex.bark())

lucky = Puppy("Lucky", 1)     # uses Dog.__init__
print(lucky.bark(), lucky.age)`,
    output: `Rex 4
Rex says woof
Lucky says yip 1`,
    exercise: {
      en: "Create a class BankAccount with owner and balance, a deposit method that adds money, and a describe method that returns a sentence about the account. Create two accounts and deposit different amounts.",
      he: "צרו מחלקה BankAccount עם owner ו-balance, מתודת deposit שמוסיפה כסף, ומתודת describe שמחזירה משפט על החשבון. צרו שני חשבונות והפקידו סכומים שונים."
    },
    steps: [
      { en: "Lines 1-10: class Dog defines the blueprint. Nothing runs yet: the class only describes what data a dog has and what it can do.", he: "שורות 1 עד 10: השורה class Dog מגדירה את השרטוט. שום דבר עדיין לא רץ: המחלקה רק מתארת אילו נתונים יש לכלב ומה הוא יכול לעשות." },
      { en: "Lines 2-4 and 16: Dog(\"Rex\", 3) creates an object and automatically calls __init__ with those values. self is the new object, so self.name stores Rex on this dog, separate from every other dog.", he: "שורות 2 עד 4 ו־16: הקריאה Dog(\"Rex\", 3) יוצרת אובייקט וקוראת אוטומטית ל-__init__ עם הערכים האלה. הפרמטר self הוא האובייקט החדש, אז self.name שומר את Rex על הכלב הזה, בנפרד מכל כלב אחר." },
      { en: "Lines 6-7 and 19: Methods receive self automatically: rex.bark() passes rex as self, so the method reads rex's own name. You never pass self yourself when calling.", he: "שורות 6 עד 7 ו־19: מתודות מקבלות את self אוטומטית: rex.bark() מעביר את rex כ-self, אז המתודה קוראת את השם של rex עצמו. לעולם לא מעבירים את self בעצמכם בקריאה." },
      { en: "Lines 9-10 and 17-18: rex.birthday() changes rex.age from 3 to 4. Data and the actions that change it live together, which keeps a program organized as it grows.", he: "שורות 9 עד 10 ו־17 עד 18: הקריאה rex.birthday() משנה את rex.age מ-3 ל-4. הנתונים והפעולות שמשנות אותם חיים יחד, וזה שומר תוכנית מאורגנת כשהיא גדלה." },
      { en: "Lines 12-14 and 21-22: class Puppy(Dog) inherits everything from Dog, including __init__, and overrides only bark. When a subclass needs extra setup, it calls super().__init__(...) to reuse the parent's work instead of copying it.", he: "שורות 12 עד 14 ו־21 עד 22: השורה class Puppy(Dog) יורשת הכול מ-Dog, כולל __init__, ודורסת רק את bark. כשמחלקת בת צריכה הכנה נוספת, היא קוראת ל-super().__init__(...) כדי לעשות שימוש חוזר בעבודת ההורה במקום להעתיק אותה." },
    ]
  },
  {
    id: "py-basics-modules-venv",
    title: { en: "Modules, pip and virtual environments", he: "מודולים, pip וסביבות וירטואליות" },
    level: "intermediate",
    description: {
      en: "A module is a file of reusable code, and import lets your program use modules from the standard library, from installed packages, or from your own files. The special name __name__ equals \"__main__\" when a file is run directly, which lets a file act both as a program and as an importable module. pip installs external packages, and a virtual environment is a private folder of packages for one project, so different projects can use different versions without breaking each other. This example only imports built-in modules and never runs pip.",
      he: "מודול הוא קובץ של קוד לשימוש חוזר, ו-import מאפשר לתוכנית להשתמש במודולים מהספרייה הסטנדרטית, מחבילות מותקנות, או מהקבצים שלכם. השם המיוחד __name__ שווה ל-\"__main__\" כשקובץ רץ ישירות, וזה מאפשר לקובץ לפעול גם כתוכנית וגם כמודול שאפשר לייבא. הכלי pip מתקין חבילות חיצוניות, וסביבה וירטואלית היא תיקייה פרטית של חבילות לפרויקט אחד, אז פרויקטים שונים יכולים להשתמש בגרסאות שונות בלי לשבור זה את זה. הדוגמה הזאת מייבאת רק מודולים מובנים ולעולם לא מריצה pip."
    },
    language: "Python",
    code: `import math
import json

print(math.sqrt(81))
print(math.floor(3.9))

data = {"name": "Dana", "age": 18}
print(json.dumps(data))       # dictionary to JSON text

print(__name__)
if __name__ == "__main__":
    print("running as main program")`,
    output: `9.0
3
{"name": "Dana", "age": 18}
__main__
running as main program`,
    exercise: {
      en: "Create a file helpers.py with a function double(number), and a main.py that imports it and prints double(21). Add the __name__ check to helpers.py with a small test print, then run both files and compare.",
      he: "צרו קובץ helpers.py עם פונקציה double(number), וקובץ main.py שמייבא אותו ומדפיס double(21). הוסיפו את בדיקת __name__ ל-helpers.py עם הדפסת בדיקה קטנה, ואז הריצו את שני הקבצים והשוו."
    },
    steps: [
      { en: "Lines 1 and 4: import math loads the built-in math module, and math.sqrt calls a function from it. The module name in front keeps clear where each function came from.", he: "שורות 1 ו־4: השורה import math טוענת את מודול math המובנה, ו-math.sqrt קורא לפונקציה ממנו. שם המודול מקדימה מבהיר מאיפה כל פונקציה הגיעה." },
      { en: "Lines 7-8: json.dumps turns a dictionary into JSON text, the format most web services speak. The standard library already includes modules for files, dates, math, JSON and much more, so check it before installing anything.", he: "שורות 7 עד 8: הקריאה json.dumps הופכת מילון לטקסט JSON, הפורמט שרוב שירותי הרשת מדברים בו. הספרייה הסטנדרטית כבר כוללת מודולים לקבצים, תאריכים, מתמטיקה, JSON ועוד הרבה, אז בדקו אותה לפני שמתקינים משהו." },
      { en: "Lines 10-12: When you run a file directly, __name__ is \"__main__\". When another file imports it, __name__ is the module name instead, so code under the if runs only in the first case. That is where you put the program's starting point.", he: "שורות 10 עד 12: כשמריצים קובץ ישירות, __name__ הוא \"__main__\". כשקובץ אחר מייבא אותו, __name__ הוא שם המודול במקום, אז קוד מתחת ל-if רץ רק במקרה הראשון. שם שמים את נקודת ההתחלה של התוכנית." },
      { en: "Before the code: For external packages, create a virtual environment per project: python3 -m venv .venv, then activate it with source .venv/bin/activate on macOS/Linux or .venv\\Scripts\\activate on Windows. Your terminal prompt usually shows (.venv) when it is active.", he: "לפני הקוד: לחבילות חיצוניות, צרו סביבה וירטואלית לכל פרויקט: python3 -m venv .venv, ואז הפעילו אותה עם source .venv/bin/activate ב-macOS/Linux או .venv\\Scripts\\activate ב-Windows. שורת הפקודה בדרך כלל מציגה (.venv) כשהיא פעילה." },
      { en: "Before the code: Inside the active environment, pip install package-name installs a package only for this project, and pip freeze > requirements.txt records the exact versions so the project can be recreated elsewhere. Never run pip installs from inside your program code.", he: "לפני הקוד: בתוך הסביבה הפעילה, pip install package-name מתקין חבילה רק לפרויקט הזה, ו-pip freeze > requirements.txt רושם את הגרסאות המדויקות כדי שאפשר יהיה לשחזר את הפרויקט במקום אחר. לעולם אל תריצו התקנות pip מתוך קוד התוכנית." },
    ]
  },
  {
    id: "py-basics-functions-as-values",
    title: { en: "Functions as values, lambda and closures", he: "פונקציות כערכים, lambda וסגירות" },
    level: "intermediate",
    description: {
      en: "In Python a function is a value like any other: you can pass it to another function, store it in a list, or return it. Writing double without parentheses refers to the function itself, while double(21) calls it. This is how sorted accepts a key function, and how map and filter apply a function to every item. A lambda is a tiny unnamed function for one short expression, and a closure is a function that remembers variables from where it was created. This lesson is the bridge to decorators, which are functions that take a function and return a wrapped one.",
      he: "ב-Python פונקציה היא ערך כמו כל ערך אחר: אפשר להעביר אותה לפונקציה אחרת, לשמור אותה ברשימה, או להחזיר אותה. כתיבת double בלי סוגריים מתייחסת לפונקציה עצמה, בעוד double(21) קורא לה. ככה sorted מקבל פונקציית key, וככה map ו-filter מפעילים פונקציה על כל פריט. lambda היא פונקציה קטנה בלי שם לביטוי קצר אחד, וסגירות היא פונקציה שזוכרת משתנים מהמקום שבו נוצרה. השיעור הזה הוא הגשר לדקורטורים, שהם פונקציות שמקבלות פונקציה ומחזירות אחת עטופה."
    },
    language: "Python",
    code: `def double(number):
    return number * 2

def apply(func, value):
    return func(value)        # call whichever function was passed in

print(apply(double, 21))      # double without () is the function itself

numbers = [5, 2, 8, 1]
words = ["banana", "fig", "apple"]
print(sorted(numbers))
print(sorted(words, key=len))             # sort by length
print(list(map(double, numbers)))         # apply double to each item
print(list(filter(lambda n: n % 2 == 0, numbers)))  # keep even numbers

def make_multiplier(factor):
    def multiply(number):
        return number * factor   # remembers factor: a closure
    return multiply

triple = make_multiplier(3)
print(triple(10))`,
    output: `42
[1, 2, 5, 8]
['fig', 'apple', 'banana']
[10, 4, 16, 2]
[2, 8]
30`,
    exercise: {
      en: "Use sorted with a key to sort the words [\"python\", \"a\", \"code\"] by length, then use filter with a lambda to keep only numbers bigger than 10 from [4, 15, 8, 22]. Finally make a make_adder closure and test it.",
      he: "השתמשו ב-sorted עם key כדי למיין את המילים [\"python\", \"a\", \"code\"] לפי אורך, ואז השתמשו ב-filter עם lambda כדי להשאיר רק מספרים גדולים מ-10 מתוך [4, 15, 8, 22]. לבסוף צרו סגירות make_adder ובדקו אותה."
    },
    steps: [
      { en: "Lines 4-5 and 7: apply(double, 21) passes the function double itself, without parentheses, and inside apply the line func(value) calls it. Adding parentheses too early would pass the result of a call instead of the function.", he: "שורות 4 עד 5 ו־7: הקריאה apply(double, 21) מעבירה את הפונקציה double עצמה, בלי סוגריים, ובתוך apply השורה func(value) קוראת לה. הוספת סוגריים מוקדם מדי הייתה מעבירה את תוצאת הקריאה במקום את הפונקציה." },
      { en: "Line 12: sorted(words, key=len) calls len on each word and sorts by those lengths, giving fig, apple, banana. The key function describes what to compare, not how to sort.", he: "שורה 12: הקריאה sorted(words, key=len) קוראת ל-len על כל מילה וממיינת לפי האורכים האלה, ונותנת fig, apple, banana. פונקציית ה-key מתארת מה להשוות, לא איך למיין." },
      { en: "Line 13: map(double, numbers) applies double to every item, and list(...) collects the results. map returns a lazy iterator, so without list you would print the iterator object instead of the values.", he: "שורה 13: הקריאה map(double, numbers) מפעילה את double על כל פריט, ו-list(...) אוסף את התוצאות. הפונקציה map מחזירה איטרטור עצל, אז בלי list הייתם מדפיסים את אובייקט האיטרטור במקום את הערכים." },
      { en: "Line 14: lambda n: n % 2 == 0 is a one-expression function that returns True for even numbers, and filter keeps only items where it returns True. Use lambda only for tiny logic; anything longer deserves a named def.", he: "שורה 14: הביטוי lambda n: n % 2 == 0 הוא פונקציה של ביטוי אחד שמחזירה True למספרים זוגיים, ו-filter משאיר רק פריטים שבהם היא מחזירה True. השתמשו ב-lambda רק ללוגיקה זעירה; כל דבר ארוך יותר ראוי ל-def עם שם." },
      { en: "Lines 16-19 and 21-22: make_multiplier returns the inner function multiply, which remembers factor even after make_multiplier finished. That memory is a closure, and a decorator is the same idea applied to a whole function: take a function, return a wrapped function.", he: "שורות 16 עד 19 ו־21 עד 22: הפונקציה make_multiplier מחזירה את הפונקציה הפנימית multiply, שזוכרת את factor גם אחרי ש-make_multiplier הסתיימה. הזיכרון הזה הוא סגירות, ודקורטור הוא אותו רעיון מופעל על פונקציה שלמה: לקבל פונקציה, להחזיר פונקציה עטופה." },
    ]
  },
  {
    id: "py-basics-comprehensions-generators",
    title: { en: "List comprehensions: build a list in one line", he: "List comprehensions: לבנות רשימה בשורה אחת" },
    level: "intermediate",
    description: {
      en: "One concept in this lesson: building a list from another list in one readable line. The normal way you already know is three steps: create an empty list, loop, and append each result. That works, but the intention, 'a new list made from that list', is buried in mechanics. A list comprehension says it directly: [expression for item in source]. Read it from the middle: for each item in the source, compute the expression, collect it. Adding if at the end filters before collecting: [expression for item in source if condition] keeps only items where the condition is true. Important: square brackets build the whole list immediately, every value computed and stored in memory before the next line runs. With small data that is exactly what you want, because afterwards you can index it, sort it, and walk it many times. The next lesson asks what happens when the data is huge and building everything at once is the problem. Keep comprehensions short: if the expression needs several lines of logic, a normal loop is clearer, and clarity wins.",
      he: "מושג אחד בשיעור הזה: לבנות רשימה מרשימה אחרת בשורה אחת קריאה. הדרך הרגילה שאתם כבר מכירים היא שלושה צעדים: ליצור רשימה ריקה, לולאה, ולהוסיף כל תוצאה עם append. זה עובד, אבל הכוונה, 'רשימה חדשה שנעשית מהרשימה ההיא', קבורה במכניקה. List comprehension אומר את זה ישירות: [expression for item in source]. קראו מהאמצע: עבור כל פריט במקור, חשבו את הביטוי, אספו אותו. הוספת if בסוף מסננת לפני האיסוף: [expression for item in source if condition] משאיר רק פריטים שבהם התנאי נכון. חשוב: סוגריים מרובעים בונים את כל הרשימה מיד, כל ערך מחושב ונשמר בזיכרון לפני שהשורה הבאה רצה. עם נתונים קטנים זה בדיוק מה שרוצים, כי אחר כך אפשר לגשת באינדקס, למיין, ולעבור עליה הרבה פעמים. השיעור הבא שואל מה קורה כשהנתונים ענקיים ובניית הכול בבת אחת היא הבעיה. שמרו comprehensions קצרים: אם הביטוי צריך כמה שורות לוגיקה, לולאה רגילה ברורה יותר, וקריאות מנצחת."
    },
    language: "Python",
    code: `numbers = [1, 2, 3, 4, 5, 6]

# The normal way: empty list, loop, append
squares_old = []
for n in numbers:
    squares_old.append(n * n)

# The comprehension way: same list, one line
squares = [n * n for n in numbers]
evens = [n for n in numbers if n % 2 == 0]
print(squares_old)
print(squares)
print(evens)`,
    output: `[1, 4, 9, 16, 25, 36]
[1, 4, 9, 16, 25, 36]
[2, 4, 6]`,
    exercise: {
      en: "Build the cubes of numbers 1 to 5 with a comprehension. Then, from ['hi', 'python', 'code', 'a'], keep only words longer than three letters. For each, first write the loop version, then the comprehension, and check both give the same list.",
      he: "בנו את החזקות השלישיות של המספרים 1 עד 5 עם comprehension. אחר כך, מתוך ['hi', 'python', 'code', 'a'], השאירו רק מילים ארוכות משלוש אותיות. לכל אחד, כתבו קודם את גרסת הלולאה, אחר כך את ה-comprehension, ובדקו ששניהם נותנים אותה רשימה."
    },
    steps: [
      { en: "Line 1: numbers is the source list. A comprehension never changes its source; it builds a new list from it.", he: "שורה 1: numbers היא רשימת המקור. Comprehension אף פעם לא משנה את המקור שלו; הוא בונה ממנו רשימה חדשה." },
      { en: "Lines 4-6: The loop version in full. Line 4 creates the empty list, line 5 takes each n in turn, line 6 computes n * n and appends it. After the loop squares_old holds all six squares, in order.", he: "שורות 4 עד 6: גרסת הלולאה במלואה. שורה 4 יוצרת את הרשימה הריקה, שורה 5 לוקחת כל n בתורו, שורה 6 מחשבת n * n ומוסיפה אותו. אחרי הלולאה squares_old מחזיקה את כל ששת הריבועים, לפי הסדר." },
      { en: "Line 9: [n * n for n in numbers] does exactly lines 4-6 in one line. Read from the middle: for n in numbers is the loop, n * n on the left is what gets collected each round. The result is identical, which lines 11-12 prove by printing both.", he: "שורה 9: הביטוי [n * n for n in numbers] עושה בדיוק את שורות 4 עד 6 בשורה אחת. קראו מהאמצע: for n in numbers היא הלולאה, ו-n * n בצד שמאל הוא מה שנאסף בכל סיבוב. התוצאה זהה, ושורות 11 עד 12 מוכיחות זאת בהדפסת שניהם." },
      { en: "Line 10: The if at the end is a filter checked before collecting. n % 2 is the remainder after dividing by 2, so the condition is true only for even n. Trace: n=1 remainder 1, skipped; n=2 remainder 0, collected; n=3 skipped; n=4 collected; n=5 skipped; n=6 collected. evens is [2, 4, 6].", he: "שורה 10: ה-if בסוף הוא מסנן שנבדק לפני האיסוף. הביטוי n % 2 הוא השארית אחרי חילוק ב-2, אז התנאי נכון רק ל-n זוגי. מעקב: n=1 שארית 1, מדולג; n=2 שארית 0, נאסף; n=3 מדולג; n=4 נאסף; n=5 מדולג; n=6 נאסף. הרשימה evens היא [2, 4, 6]." },
      { en: "Lines 11-13: All three lists print fully formed. That is the point and the cost of square brackets: everything was computed and stored before printing. Next lesson: what if you do not want everything at once?", he: "שורות 11 עד 13: שלוש הרשימות מודפסות מוכנות לגמרי. זו הנקודה וגם המחיר של סוגריים מרובעים: הכול חושב ונשמר לפני ההדפסה. השיעור הבא: מה אם לא רוצים את הכול בבת אחת?" },
    ]
  },
  {
    id: "py-basics-next-generator-expression",
    title: { en: "next and generator expressions: one value at a time", he: "next וביטויי גנרטור: ערך אחד בכל פעם" },
    level: "intermediate",
    description: {
      en: "One concept in this lesson: asking for values one at a time instead of building them all. The problem first: a list comprehension over ten million file lines computes and stores ten million results before you use the first one; memory fills and time is wasted on values you may never reach. A sequence that never ends cannot be a list at all. The solution needs two words. An iterable is anything for can walk through, like a list, a string or a range. An iterator is the thing that actually walks: it remembers its current place and hands out the next value when asked. A list is an iterable but not an iterator, because it remembers no place; each for over it starts fresh. A generator is an iterator. The built-in next(iterator) is how you ask: it advances the iterator one step from where it paused and returns that one value. Call it again, you get the following value, because the place was remembered. When nothing is left, next raises StopIteration, the exception that simply means 'finished'; it is a signal, not a failure. next(iterator, default) returns the default instead of raising. A for loop is all of this done for you: it creates an iterator, calls next repeatedly, and catches StopIteration quietly to end, which is why you never see that exception in a normal loop. The simplest generator is a generator expression: the comprehension shape with round brackets instead of square. Creating it computes nothing; each next computes exactly one more value. The price: a generator is consumed as you read it, cannot restart, has no len and no indexing. Use it when data is huge, arrives over time, or you may stop early. Use a list when you need everything, repeatedly, in any order.",
      he: "מושג אחד בשיעור הזה: לבקש ערכים אחד בכל פעם במקום לבנות את כולם. קודם הבעיה: list comprehension על עשרה מיליון שורות קובץ מחשב ושומר עשרה מיליון תוצאות לפני שמשתמשים בראשונה; הזיכרון מתמלא וזמן מתבזבז על ערכים שאולי אף פעם לא תגיעו אליהם. רצף שאף פעם לא נגמר בכלל לא יכול להיות רשימה. הפתרון צריך שתי מילים. Iterable הוא כל דבר ש-for יכול לעבור עליו, כמו רשימה, מחרוזת או range. Iterator הוא הדבר שבאמת הולך: הוא זוכר את מקומו הנוכחי ומוסר את הערך הבא כשמבקשים. רשימה היא iterable אבל לא iterator, כי היא לא זוכרת מקום; כל for עליה מתחיל מחדש. גנרטור הוא iterator. הפונקציה המובנית next(iterator) היא הדרך לבקש: היא מקדמת את האיטרטור צעד אחד מהמקום שבו עצר ומחזירה את הערך האחד הזה. קוראים שוב, מקבלים את הערך שאחריו, כי המקום נזכר. כשלא נשאר כלום, next זורקת StopIteration, החריגה שפירושה פשוט 'נגמר'; זה אות, לא תקלה. הכתיבה next(iterator, default) מחזירה את ברירת המחדל במקום לזרוק. לולאת for היא כל זה נעשה בשבילכם: היא יוצרת איטרטור, קוראת ל-next שוב ושוב, ותופסת StopIteration בשקט כדי לסיים, ולכן אף פעם לא רואים את החריגה הזו בלולאה רגילה. הגנרטור הפשוט ביותר הוא generator expression: צורת ה-comprehension עם סוגריים עגולים במקום מרובעים. יצירתו לא מחשבת כלום; כל next מחשב בדיוק עוד ערך אחד. המחיר: גנרטור נצרך בזמן שקוראים אותו, אי אפשר להתחיל אותו מחדש, אין לו len ואין אינדקס. השתמשו בו כשהנתונים ענקיים, מגיעים עם הזמן, או אולי תעצרו מוקדם. השתמשו ברשימה כשצריך את הכול, שוב ושוב, בכל סדר."
    },
    language: "Python",
    code: `numbers = [1, 2, 3, 4, 5, 6]

# Round brackets: a generator. Nothing is calculated yet.
square_gen = (n * n for n in numbers)
print(next(square_gen))  # ask for one value: computes 1 * 1
print(next(square_gen))  # ask again: remembered its place, 2 * 2
print(list(square_gen))  # collect only what is left
print(list(square_gen))  # already used up: empty

small = (n * 10 for n in [1, 2])
print(next(small))
print(next(small))
print(next(small, "done"))  # finished: default instead of an error

# A for loop asks with next for you, and stops quietly at the end
for value in (n * n for n in [3, 4]):
    print(value)`,
    output: `1
4
[9, 16, 25, 36]
[]
10
20
done
9
16`,
    exercise: {
      en: "Predict before running: gen = (n + 100 for n in [1, 2, 3]); print(next(gen)); print(list(gen)); print(list(gen)). Write what each line prints and why the last list is empty. Then explain in one sentence why next(numbers) fails but next(iter(numbers)) works.",
      he: "נחשו לפני הרצה: gen = (n + 100 for n in [1, 2, 3]); print(next(gen)); print(list(gen)); print(list(gen)). כתבו מה כל שורה מדפיסה ולמה הרשימה האחרונה ריקה. אחר כך הסבירו במשפט אחד למה next(numbers) נכשל אבל next(iter(numbers)) עובד."
    },
    steps: [
      { en: "Line 4: Round brackets make a generator expression. This line computes nothing: square_gen is an iterator waiting before the first value, remembering it will walk numbers and square each n. Compare the previous lesson, where square brackets computed everything on the spot.", he: "שורה 4: סוגריים עגולים יוצרים generator expression. השורה הזו לא מחשבת כלום: square_gen הוא איטרטור שמחכה לפני הערך הראשון, וזוכר שהוא יעבור על numbers ויעלה כל n בריבוע. השוו לשיעור הקודם, שם סוגריים מרובעים חישבו הכול במקום." },
      { en: "Line 5: next(square_gen) means advance one step and give me that value. It takes n=1, computes 1 * 1, returns 1, and remembers it has handed out the value for n=1. The other squares do not exist yet. Note next needs an iterator: next(numbers) would fail because a list remembers no place; iter(numbers) creates an iterator over the list first.", he: "שורה 5: הביטוי next(square_gen) אומר קדם צעד אחד ותן לי את הערך הזה. הוא לוקח n=1, מחשב 1 * 1, מחזיר 1, וזוכר שהוא מסר את הערך עבור n=1. שאר הריבועים עוד לא קיימים. שימו לב ש-next צריכה איטרטור: next(numbers) היה נכשל כי רשימה לא זוכרת מקום; iter(numbers) יוצר קודם איטרטור על הרשימה." },
      { en: "Line 6: The second next does not restart. Because the place was remembered, it takes n=2, computes 2 * 2, returns 4. That remembered place is the whole difference between an iterator and a list.", he: "שורה 6: ה-next השני לא מתחיל מחדש. כי המקום נזכר, הוא לוקח n=2, מחשב 2 * 2, מחזיר 4. המקום השמור הזה הוא כל ההבדל בין איטרטור לרשימה." },
      { en: "Line 7: list(square_gen) keeps calling next until the generator is finished, collecting what remains: 9, 16, 25, 36. The 1 and 4 are missing because they were already handed out. A generator is consumed as you read it.", he: "שורה 7: הביטוי list(square_gen) ממשיך לקרוא ל-next עד שהגנרטור מסתיים, ואוסף את מה שנשאר: 9, 16, 25, 36. הערכים 1 ו-4 חסרים כי הם כבר נמסרו. גנרטור נצרך בזמן שקוראים אותו." },
      { en: "Line 8: Asking the same generator again gives an empty list. It is exhausted and cannot restart; create a new generator expression to walk again. This is the most common generator surprise.", he: "שורה 8: בקשה מאותו גנרטור שוב נותנת רשימה ריקה. הוא נגמר ואי אפשר להתחיל אותו מחדש; צרו generator expression חדש כדי לעבור שוב. זו ההפתעה הנפוצה ביותר עם גנרטורים." },
      { en: "Lines 10-13: small yields 10, then 20. The third next finds nothing left. Without the second argument it would raise StopIteration, the 'finished' signal. With next(small, 'done') it returns 'done' instead, and that prints. Use the default form when 'maybe finished' is a normal case in your code.", he: "שורות 10 עד 13: הגנרטור small מוסר 10, אחר כך 20. ה-next השלישי מגלה שלא נשאר כלום. בלי הארגומנט השני הוא היה זורק StopIteration, אות ה'נגמר'. עם next(small, 'done') הוא מחזיר 'done' במקום זאת, וזה מודפס. השתמשו בצורת ברירת המחדל כש'אולי נגמר' הוא מקרה רגיל בקוד שלכם." },
      { en: "Lines 16-17: for creates the generator, calls next for you, prints 9, calls next, prints 16, calls next, gets StopIteration inside, and ends quietly. Same machinery as lines 5-13, automated. That is why generators work inside for, list and sum with no extra code.", he: "שורות 16 עד 17: לולאת for יוצרת את הגנרטור, קוראת ל-next בשבילכם, מדפיסה 9, קוראת ל-next, מדפיסה 16, קוראת ל-next, מקבלת StopIteration בפנים, ומסתיימת בשקט. אותו מנגנון כמו שורות 5 עד 13, אוטומטי. לכן גנרטורים עובדים בתוך for, list ו-sum בלי קוד נוסף." },
    ]
  },
  {
    id: "py-basics-yield-countdown",
    title: { en: "yield: a function that pauses and resumes", he: "yield: פונקציה שעוצרת וממשיכה" },
    level: "intermediate",
    description: {
      en: "One concept in this lesson: yield, how you build your own generator when a generator expression is too simple. You already know next asks an iterator for one value, and a generator expression can only do one expression per value. Real work often needs several lines per value: a loop, a condition, updating state. yield lets a normal-looking function produce values one at a time. First, what yield is not: it is not return. return hands out one value, the function ends, and its local variables are destroyed. A function containing yield anywhere is a generator function, and calling it runs none of its body: it returns a generator object, an iterator waiting at the first line, with the arguments saved. Each next on that object runs the body until it reaches a yield: the value after yield goes out to the caller, and the function freezes on that exact line, every local variable kept as it was. The next call resumes on the line after the yield, not from the top. When the body finally ends, that next raises StopIteration, or returns your default. Trace countdown(3) below by hand before reading the code: creating it runs nothing. First next: start is 3, the while test passes, yield start hands out 3 and pauses with start still 3. Second next: resume after the yield, start becomes 2, loop repeats, yield hands out 2, pause. Third: start becomes 1, yield 1. Fourth: start becomes 0, the while test fails, the body ends, so next returns the default 'done'. At no point was a list built; only the current start and the current line were remembered. Use yield for reading a huge file line by line, producing values that arrive over time, endless sequences, and multi-step production. Do not use it when the caller needs all values at once, indexing, or a second pass; return a list then.",
      he: "מושג אחד בשיעור הזה: yield, איך בונים גנרטור משלכם כש-generator expression פשוט מדי. אתם כבר יודעים ש-next מבקש מאיטרטור ערך אחד, וש-generator expression יכול לעשות רק ביטוי אחד לכל ערך. עבודה אמיתית צריכה לעתים כמה שורות לכל ערך: לולאה, תנאי, עדכון מצב. המילה yield מאפשרת לפונקציה שנראית רגילה לייצר ערכים אחד בכל פעם. קודם, מה yield הוא לא: הוא לא return. המילה return מוסרת ערך אחד, הפונקציה מסתיימת, והמשתנים המקומיים שלה נהרסים. פונקציה שמכילה yield במקום כלשהו היא פונקציית גנרטור, וקריאה לה לא מריצה שום חלק מהגוף שלה: היא מחזירה אובייקט גנרטור, איטרטור שמחכה בשורה הראשונה, עם הארגומנטים שמורים. כל next על האובייקט הזה מריץ את הגוף עד שהוא מגיע ל-yield: הערך שאחרי yield יוצא החוצה למי שקרא, והפונקציה קופאת על אותה שורה בדיוק, כל משתנה מקומי שמור כמו שהיה. הקריאה הבאה ממשיכה מהשורה שאחרי ה-yield, לא מההתחלה. כשהגוף סוף סוף מסתיים, אותו next זורק StopIteration, או מחזיר את ברירת המחדל שלכם. עקבו אחרי countdown(3) למטה ביד לפני קריאת הקוד: יצירתו לא מריצה כלום. next ראשון: start הוא 3, בדיקת ה-while עוברת, yield start מוסר 3 ועוצר כש-start עדיין 3. next שני: ממשיכים אחרי ה-yield, start הופך ל-2, הלולאה חוזרת, yield מוסר 2, עצירה. שלישי: start הופך ל-1, נמסר 1. רביעי: start הופך ל-0, בדיקת ה-while נכשלת, הגוף מסתיים, אז next מחזיר את ברירת המחדל 'done'. בשום שלב לא נבנתה רשימה; רק start הנוכחי והשורה הנוכחית נזכרו. השתמשו ב-yield לקריאת קובץ ענק שורה אחר שורה, לייצור ערכים שמגיעים עם הזמן, לרצפים אינסופיים, ולייצור רב־שלבי. אל תשתמשו בו כשהקורא צריך את כל הערכים בבת אחת, אינדקס, או מעבר שני; החזירו אז רשימה."
    },
    language: "Python",
    code: `def countdown(start):
    while start > 0:
        yield start        # hand out start, then pause ON this line
        start = start - 1  # runs only when the next value is asked

counter = countdown(3)     # creates the generator, body does NOT run yet
print(next(counter))       # runs until yield: hands out 3, pauses
print(next(counter))       # resumes after yield: start=2, hands out 2
print(next(counter))       # start=1, hands out 1
print(next(counter, "done"))  # start=0, loop ends: default, no error

# A for loop asks with next for you, and stops quietly at the end
for value in countdown(2):
    print(value)

# list() collects a fresh generator fully
print(list(countdown(4)))`,
    output: `3
2
1
done
2
1
[4, 3, 2, 1]`,
    exercise: {
      en: "Write a generator function evens_up_to(limit) that yields the even numbers up to limit. Trace it by hand for limit=6: for each next call write the line it pauses on, the value handed out, and the local variables at that moment. Then call next once more after it ends, once without a default and once with one, and explain the difference in one sentence each.",
      he: "כתבו פונקציית גנרטור evens_up_to(limit) שמוסרת את המספרים הזוגיים עד limit. עקבו אחריה ביד עבור limit=6: לכל קריאת next כתבו על איזו שורה היא עוצרת, איזה ערך נמסר, ומה המשתנים המקומיים באותו רגע. אחר כך קראו next עוד פעם אחרי שהיא מסתיימת, פעם בלי ברירת מחדל ופעם עם אחת, והסבירו את ההבדל במשפט אחד לכל אחת."
    },
    steps: [
      { en: "Lines 1-4: countdown looks like a normal function, but line 3 contains yield, and that one word makes it a generator function. The parameter start is a local variable that will be kept alive between pauses, unlike a normal function where locals die at return.", he: "שורות 1 עד 4: הפונקציה countdown נראית כמו פונקציה רגילה, אבל שורה 3 מכילה yield, והמילה האחת הזו הופכת אותה לפונקציית גנרטור. הפרמטר start הוא משתנה מקומי שיישמר חי בין העצירות, בניגוד לפונקציה רגילה שבה משתנים מקומיים מתים ב-return." },
      { en: "Line 6: counter = countdown(3) runs none of lines 2-4. It only creates a generator object: an iterator that knows start=3 and that its next line to run is the while test on line 2. Calling a generator function is preparation, not execution. This surprises everyone once.", he: "שורה 6: השורה counter = countdown(3) לא מריצה אף אחת משורות 2 עד 4. היא רק יוצרת אובייקט גנרטור: איטרטור שיודע start=3 ושהשורה הבאה שלו לרוץ היא בדיקת ה-while בשורה 2. קריאה לפונקציית גנרטור היא הכנה, לא ביצוע. זה מפתיע את כולם פעם אחת." },
      { en: "Line 7, first next(counter): now the body runs. Line 2 tests 3 > 0, true. Line 3, yield start, sends 3 out to print, and the function pauses on line 3 with start still 3. Line 4 has not run. Printed: 3.", he: "שורה 7, next(counter) ראשון: עכשיו הגוף רץ. שורה 2 בודקת 3 > 0, נכון. שורה 3, yield start, שולחת 3 החוצה ל-print, והפונקציה עוצרת על שורה 3 כש-start עדיין 3. שורה 4 עוד לא רצה. הודפס: 3." },
      { en: "Line 8, second next: execution resumes exactly after the yield, on line 4: start becomes 2. The while loop returns to line 2, 2 > 0 is true, line 3 yields 2 and pauses, start still 2. The function did not restart; it continued from where it froze. Printed: 2.", he: "שורה 8, next שני: הביצוע ממשיך בדיוק אחרי ה-yield, בשורה 4: start הופך ל-2. לולאת ה-while חוזרת לשורה 2, ו-2 > 0 נכון, שורה 3 מוסרת 2 ועוצרת, כש-start עדיין 2. הפונקציה לא התחילה מחדש; היא המשיכה מהמקום שבו קפאה. הודפס: 2." },
      { en: "Line 9, third next: resume on line 4, start becomes 1, line 2 passes, line 3 yields 1, pause with start=1. Same pattern every time: resume, subtract, test, yield, pause. Printed: 1.", he: "שורה 9, next שלישי: ממשיכים בשורה 4, start הופך ל-1, שורה 2 עוברת, שורה 3 מוסרת 1, עצירה כש-start=1. אותו דפוס בכל פעם: ממשיכים, מחסרים, בודקים, מוסרים, עוצרים. הודפס: 1." },
      { en: "Line 10, fourth next: resume on line 4, start becomes 0. Line 2 tests 0 > 0, false, the loop and the body end. No yield is reached, so there is no value to hand out: without a default this next would raise StopIteration, the 'finished' signal from the previous lesson. Here the default 'done' is returned and printed. counter is now exhausted forever.", he: "שורה 10, next רביעי: ממשיכים בשורה 4, start הופך ל-0. שורה 2 בודקת 0 > 0, לא נכון, הלולאה והגוף מסתיימים. לא מגיעים ל-yield, אז אין ערך למסור: בלי ברירת מחדל ה-next הזה היה זורק StopIteration, אות ה'נגמר' מהשיעור הקודם. כאן ברירת המחדל 'done' מוחזרת ומודפסת. האיטרטור counter נגמר עכשיו לתמיד." },
      { en: "Lines 13-14: for value in countdown(2) creates a fresh generator, start=2, and automates the next calls: 2 printed, 1 printed, then StopIteration inside ends the loop quietly. Same countdown, no manual next needed.", he: "שורות 13 עד 14: השורה for value in countdown(2) יוצרת גנרטור חדש, start=2, ומבצעת את קריאות ה-next אוטומטית: 2 מודפס, 1 מודפס, ואז StopIteration בפנים מסיימת את הלולאה בשקט. אותו countdown, בלי next ידני." },
      { en: "Line 17: list(countdown(4)) creates another fresh generator and collects every value: [4, 3, 2, 1]. Use list only when you truly want all values stored; for huge or endless production, consume one at a time with for or next instead.", he: "שורה 17: הביטוי list(countdown(4)) יוצר גנרטור חדש נוסף ואוסף כל ערך: [4, 3, 2, 1]. השתמשו ב-list רק כשבאמת רוצים את כל הערכים שמורים; לייצור ענק או אינסופי, צרכו אחד בכל פעם עם for או next במקום זאת." },
    ]
  }
];

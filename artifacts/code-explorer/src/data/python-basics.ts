import type { TrackLesson } from "./track";

/** Python from zero: gradual basics that lead into the advanced Python track. */
export const pythonBasicsLessons: TrackLesson[] = [
  {
    id: "py-basics-install-run",
    title: { en: "Installing, running and your first program", he: "התקנה, הרצה והתוכנית הראשונה" },
    level: "beginner",
    description: {
      en: "Start from zero. A program is a list of instructions for a computer. Python is a programming language, meaning a set of words and symbols with strict rules for writing those instructions. You write them as plain text in a file whose name ends in .py, for example hello.py. The computer cannot run that text by itself: the Python interpreter, a program you install once, reads your file and carries out the instructions. Installing means downloading that interpreter from python.org and letting its installer put it on your computer. To check it worked, open a terminal, a window where you type commands to the operating system instead of clicking, and type python3 --version. If a version number such as Python 3.12 appears, the interpreter is ready; on Windows the command is often py --version instead. To run your file, type python3 hello.py in the terminal while you are in the folder that holds the file. Python then works from the top line to the bottom line, in order. In the code below, print is a built-in instruction, ready-made inside Python, that shows a value on the screen. Text inside quotes is a string, literal characters to show exactly as written; a number or calculation without quotes is evaluated, meaning Python works out its value first. A comment is text after the symbol #; Python ignores it completely, and it exists only to explain the code to a human reader. Without print you could compute things but see nothing, and without comments a reader must guess why each line exists. When Python cannot follow an instruction it stops and prints an error message, also called a traceback: read its last line first, because it names the kind of problem, for example SyntaxError when the writing itself is invalid, such as a missing closing quote, or NameError when you use a name that was never defined. Use this workflow for every lesson: save, run, read the output, change one thing, run again. Do not install Python again for each project, and do not type code into the terminal line by line when you want to keep it; that is what the .py file is for.",
      he: "מתחילים מאפס. תוכנית היא רשימת הוראות למחשב. Python היא שפת תכנות, כלומר אוסף מילים וסימנים עם כללים נוקשים לכתיבת ההוראות האלה. כותבים אותן כטקסט רגיל בקובץ ששמו מסתיים ב-.py, למשל hello.py. המחשב לא יכול להריץ את הטקסט הזה לבד: המפרש של Python, תוכנה שמתקינים פעם אחת, קורא את הקובץ ומבצע את ההוראות. התקנה פירושה להוריד את המפרש מהאתר python.org ולתת למתקין שלו לשים אותו על המחשב. כדי לבדוק שזה עבד, פותחים טרמינל, חלון שבו מקלידים פקודות למערכת ההפעלה במקום ללחוץ, ומקלידים python3 --version. אם מופיע מספר גרסה כמו Python 3.12, המפרש מוכן; ב-Windows הפקודה היא לרוב py --version במקום זאת. כדי להריץ את הקובץ מקלידים python3 hello.py בטרמינל, כשנמצאים בתיקייה שמחזיקה את הקובץ. אז Python עובד מהשורה העליונה לשורה התחתונה, לפי הסדר. בקוד שלמטה, print היא הוראה מובנית, מוכנה בתוך Python, שמציגה ערך על המסך. טקסט בתוך מרכאות הוא מחרוזת, תווים מילוליים שמציגים בדיוק כפי שנכתבו; מספר או חישוב בלי מרכאות מחושב, כלומר Python מברר קודם את הערך שלו. הערה היא טקסט אחרי הסימן #; Python מתעלם ממנו לגמרי, והוא קיים רק כדי להסביר את הקוד לקורא אנושי. בלי print אפשר היה לחשב דברים אבל לא לראות כלום, ובלי הערות קורא חייב לנחש למה כל שורה קיימת. כש-Python לא יכול לעקוב אחרי הוראה הוא עוצר ומדפיס הודעת שגיאה, שנקראת גם traceback: קוראים קודם את השורה האחרונה שלה, כי היא מציינת את סוג הבעיה, למשל SyntaxError כשהכתיבה עצמה לא תקינה, כמו מרכאות סוגרות חסרות, או NameError כשמשתמשים בשם שמעולם לא הוגדר. השתמשו בזרימת העבודה הזאת בכל שיעור: שומרים, מריצים, קוראים את הפלט, משנים דבר אחד, מריצים שוב. אל תתקינו את Python מחדש לכל פרויקט, ואל תקלידו קוד בטרמינל שורה שורה כשאתם רוצים לשמור אותו; בשביל זה קיים קובץ ה-.py."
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
      { en: "Line 1: This whole line is a comment because it starts with #. Python skips it, so nothing from this line appears in the output. It is there only for the human reader.", he: "שורה 1: כל השורה הזאת היא הערה כי היא מתחילה ב-#. Python מדלג עליה, אז שום דבר מהשורה הזאת לא מופיע בפלט. היא שם רק בשביל הקורא האנושי." },
      { en: "Line 2: print shows the string inside the quotes exactly as written, so the first output line is Hello, Python! The quotes themselves are not printed; they only mark where the text begins and ends.", he: "שורה 2: הפקודה print מציגה את המחרוזת שבתוך המרכאות בדיוק כפי שנכתבה, אז שורת הפלט הראשונה היא Hello, Python! המרכאות עצמן לא מודפסות; הן רק מסמנות היכן הטקסט מתחיל ונגמר." },
      { en: "Line 3: A second print makes a second output line. Python runs lines in order, top to bottom, which is why this sentence appears after the first one and not before it.", he: "שורה 3: print שני יוצר שורת פלט שנייה. Python מריץ שורות לפי הסדר, מלמעלה למטה, ולכן המשפט הזה מופיע אחרי הראשון ולא לפניו." },
      { en: "Line 4: Here there are no quotes around 2 + 3, so Python evaluates the calculation first, gets 5, and prints 5. The text after # on the same line is again a comment and is ignored. If you wrote print with quotes around 2 + 3, it would print the characters 2 + 3 instead of the result.", he: "שורה 4: כאן אין מרכאות סביב 2 + 3, אז Python מחשב קודם את החישוב, מקבל 5, ומדפיס 5. הטקסט אחרי # באותה שורה הוא שוב הערה ומתעלמים ממנו. אם הייתם כותבים print עם מרכאות סביב 2 + 3, זה היה מדפיס את התווים 2 + 3 במקום את התוצאה." },
      { en: "Line 2: Try the error on purpose once: delete the closing quote on this line and run again. Python stops before running anything and the last line of the message says SyntaxError, because the writing itself is broken. Restore the quote and it runs again. Errors point at a line and name a problem; they are information, not punishment.", he: "שורה 2: נסו את השגיאה בכוונה פעם אחת: מחקו את המרכאות הסוגרות בשורה הזאת והריצו שוב. Python עוצר לפני שהוא מריץ משהו, והשורה האחרונה של ההודעה אומרת SyntaxError, כי הכתיבה עצמה שבורה. החזירו את המרכאות וזה רץ שוב. שגיאות מצביעות על שורה ומציינות בעיה; הן מידע, לא עונש." },
    ]
  },
  {
    id: "py-basics-variables-types",
    title: { en: "Variables and basic types", he: "משתנים וטיפוסים בסיסיים" },
    level: "beginner",
    description: {
      en: "A value is one piece of data, such as the number 18 or the text Dana. A variable is a name you attach to a value so later lines can use that value by name instead of repeating it, and so you can change it in one place. Assignment is the act of attaching: in name = \"Dana\", the single equals sign means store the value on the right under the name on the left. It is an instruction that runs when Python reaches the line, not a maths equation claiming both sides are equal forever. Every value also has a type, a category that decides what operations make sense on it. The basic types here are int, a whole number with no decimal point; float, a number with a decimal point; str, short for string, text in quotes; bool, short for boolean, which holds only True or False; and None, a special value meaning no value yet, which is not zero and not empty text. Without variables, every change means hunting through the whole program, and without types Python could not know whether + should add numbers or join text, so it would guess and often guess wrong. The built-in type() asks a value what type it is, and adding .__name__ after it gives the type name as readable text. Arithmetic operators are the symbols for calculation: + add, - subtract, * multiply, / divide and always produce a float, // divide and keep only the whole part, % keep only the remainder, and ** raise to a power. Reading a variable gives its current value, so age = age + 1 means take the current age, add 1, and store the result back under the same name. Use a variable when a value is used more than once or may change; write a plain value directly when it appears once and never changes. Choose names that say what the value is, because age explains itself and x does not.",
      he: "ערך הוא חתיכת נתון אחת, כמו המספר 18 או הטקסט Dana. משתנה הוא שם שמחברים לערך, כדי ששורות מאוחרות יותר יוכלו להשתמש בערך לפי שם במקום לחזור עליו, וכדי שאפשר יהיה לשנות אותו במקום אחד. השמה היא פעולת החיבור: ב-name = \"Dana\", סימן השווה היחיד פירושו לשמור את הערך מימין תחת השם משמאל. זו הוראה שרצה כש-Python מגיע לשורה, לא משוואה מתמטית שטוענת ששני הצדדים שווים לנצח. לכל ערך יש גם טיפוס, קטגוריה שמחליטה אילו פעולות הגיוניות עליו. הטיפוסים הבסיסיים כאן הם int, מספר שלם בלי נקודה עשרונית; float, מספר עם נקודה עשרונית; str, קיצור של string, טקסט במרכאות; bool, קיצור של boolean, שמחזיק רק True או False; ו-None, ערך מיוחד שפירושו שעדיין אין ערך, והוא לא אפס ולא טקסט ריק. בלי משתנים, כל שינוי פירושו לחפש בכל התוכנית, ובלי טיפוסים Python לא היה יודע אם + אמור לחבר מספרים או לשרשר טקסט, אז הוא היה מנחש ולרוב מנחש לא נכון. הפונקציה המובנית type() שואלת ערך מה הטיפוס שלו, והוספת .__name__ אחריה נותנת את שם הטיפוס כטקסט קריא. אופרטורי חשבון הם הסימנים לחישוב: + חיבור, - חיסור, * כפל, / חילוק שתמיד מייצר float, // חילוק שמשאיר רק את החלק השלם, % שמשאיר רק את השארית, ו-** העלאה בחזקה. קריאת משתנה נותנת את הערך הנוכחי שלו, אז age = age + 1 פירושו לקחת את age הנוכחי, להוסיף 1, ולשמור את התוצאה בחזרה תחת אותו שם. השתמשו במשתנה כשערך בשימוש יותר מפעם אחת או עשוי להשתנות; כתבו ערך רגיל ישירות כשהוא מופיע פעם אחת ולעולם לא משתנה. בחרו שמות שאומרים מה הערך, כי age מסביר את עצמו ו-x לא."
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
      { en: "Line 1: Assignment stores the string Dana under the name name. From now on, writing name in code means that text, until a later assignment replaces it.", he: "שורה 1: ההשמה שומרת את המחרוזת Dana תחת השם name. מעכשיו, כתיבת name בקוד פירושה הטקסט הזה, עד שהשמה מאוחרת יותר תחליף אותו." },
      { en: "Line 2: age stores the int 18. There are no quotes, so this is the number eighteen, ready for arithmetic, not the two characters 1 and 8.", he: "שורה 2: המשתנה age שומר את ה-int שהוא 18. אין מרכאות, אז זה המספר שמונה עשרה, מוכן לחשבון, לא שני התווים 1 ו-8." },
      { en: "Line 3: price stores the float 9.5. The decimal point is what makes it a float rather than an int, even if the value were 9.0.", he: "שורה 3: המשתנה price שומר את ה-float שהוא 9.5. הנקודה העשרונית היא מה שהופך אותו ל-float ולא ל-int, גם אם הערך היה 9.0." },
      { en: "Line 4: is_student stores the bool True. Note the capital T: true in lower case is not a Python value and would cause a NameError.", he: "שורה 4: המשתנה is_student שומר את ה-bool שהוא True. שימו לב לאות T הגדולה: true באותיות קטנות הוא לא ערך ב-Python והיה גורם ל-NameError." },
      { en: "Line 5: nickname stores None, meaning deliberately nothing yet. This is how you say a value will exist later, instead of inventing a fake empty name.", he: "שורה 5: המשתנה nickname שומר None, כלומר במכוון עדיין כלום. ככה אומרים שערך יתקיים מאוחר יותר, במקום להמציא שם ריק מזויף." },
      { en: "Line 7: Read this right to left in effect: age currently holds 18, age + 1 is 19, and that 19 is stored back into age. The old 18 is gone. This pattern is how counters, scores and ages grow.", he: "שורה 7: קראו את זה למעשה מימין לשמאל: age מחזיק כרגע 18, הביטוי age + 1 הוא 19, וה-19 הזה נשמר בחזרה לתוך age. ה-18 הישן נעלם. הדפוס הזה הוא איך מונים, ניקוד וגילים גדלים." },
      { en: "Line 8: print receives two values separated by a comma and shows them with a space between: Dana 19. It uses the updated age, proving line 7 really replaced the value.", he: "שורה 8: הפקודה print מקבלת שני ערכים מופרדים בפסיק ומציגה אותם עם רווח ביניהם: Dana 19. היא משתמשת ב-age המעודכן, מה שמוכיח ששורה 7 באמת החליפה את הערך." },
      { en: "Line 9: type(age).__name__ asks the type of the value in age and gives its name as text. The three answers print as int float str, matching lines 2, 3 and 1 in that order. When a result surprises you, printing types like this is the fastest check.", he: "שורה 9: הביטוי type(age).__name__ שואל את הטיפוס של הערך ב-age ונותן את שמו כטקסט. שלוש התשובות מודפסות כ-int float str, בהתאמה לשורות 2, 3 ו-1 בסדר הזה. כשנתקלים בתוצאה מפתיעה, הדפסת טיפוסים ככה היא הבדיקה המהירה ביותר." },
      { en: "Line 10: With age now 19, trace each operator: 19 + 2 is 21, 19 * 2 is 38, 19 / 2 is 9.5 because / always gives a float, 19 // 2 is 9 because only the whole part stays, 19 % 2 is 1 because 19 divided by 2 leaves remainder 1, and 19 ** 2 is 361. That is exactly the output line 21 38 9.5 9 1 361.", he: "שורה 10: כש-age הוא עכשיו 19, עקבו אחרי כל אופרטור: 19 + 2 הוא 21, 19 * 2 הוא 38, 19 / 2 הוא 9.5 כי / תמיד נותן float, 19 // 2 הוא 9 כי רק החלק השלם נשאר, 19 % 2 הוא 1 כי 19 לחלק ל-2 משאיר שארית 1, ו-19 ** 2 הוא 361. זה בדיוק שורת הפלט 21 38 9.5 9 1 361." },
      { en: "Line 11: The bool and the None print as True None, exactly as stored. None printing visibly is useful: it tells you a value was never filled in, instead of silently looking like zero.", he: "שורה 11: ה-bool וה-None מודפסים כ-True None, בדיוק כפי שנשמרו. זה ש-None מודפס בצורה נראית שימושי: הוא אומר לכם שערך מעולם לא מולא, במקום להיראות בשקט כמו אפס." },
    ]
  },
  {
    id: "py-basics-input-output",
    title: { en: "Input, converting types and f-strings", he: "קלט, המרת טיפוסים ו-f-strings" },
    level: "beginner",
    description: {
      en: "So far every value was written into the code by the programmer. Input is data that arrives while the program runs, usually typed by the user, and it is what makes one program useful to many people with different answers. The built-in function input() does three things in order: it shows a prompt, the question text you pass it; it waits while the user types and presses Enter; and it returns, meaning hands back, the typed text as a str. That last part is the trap of this lesson: input always returns a string, even when the user typed digits, because typing produces characters and Python refuses to guess whether 18 was meant as a number, a code, or part of a name. Conversion is turning a value of one type into another type on purpose: int(text) turns whole-number text into an int, float(text) turns decimal text into a float, and str(value) turns a value back into text. Without conversion, age_text + 1 fails with TypeError, because adding text and a number has no agreed meaning; with conversion first, the maths works. If the text is not a valid number, for example int of abc, conversion raises ValueError, an error you will learn to handle in the exceptions lesson. Output also needs care: joining text and values with + forces you to convert every value to str by hand and the sentence breaks into pieces. An f-string solves this: write the letter f immediately before the opening quote, and inside the text put expressions in curly braces; Python evaluates each expression and inserts its value into the sentence. Inside the braces, after a colon, you can add a format instruction; .2f means show a float with exactly two digits after the decimal point. In the code below the typed answers are simulated with fixed strings, so the example runs anywhere without waiting for a keyboard, but each simulated line stands exactly where a real input call would put its result. Use input when the answer belongs to the user; do not use it for values the program already knows.",
      he: "עד עכשיו כל ערך נכתב לתוך הקוד על ידי המתכנת. קלט הוא נתון שמגיע בזמן שהתוכנית רצה, בדרך כלל מוקלד על ידי המשתמש, והוא מה שהופך תוכנית אחת לשימושית לאנשים רבים עם תשובות שונות. הפונקציה המובנית input() עושה שלושה דברים לפי הסדר: היא מציגה הנחיה, טקסט השאלה שמעבירים לה; היא מחכה בזמן שהמשתמש מקליד ולוחץ Enter; והיא מחזירה, כלומר מוסרת בחזרה, את הטקסט שהוקלד כ-str. החלק האחרון הוא המלכודת של השיעור הזה: input תמיד מחזיר מחרוזת, גם כשהמשתמש הקליד ספרות, כי הקלדה מייצרת תווים ו-Python מסרב לנחש אם 18 התכוון למספר, לקוד, או לחלק משם. המרה היא הפיכת ערך מטיפוס אחד לטיפוס אחר במכוון: int(text) הופך טקסט של מספר שלם ל-int, float(text) הופך טקסט עשרוני ל-float, ו-str(value) הופך ערך בחזרה לטקסט. בלי המרה, age_text + 1 נכשל עם TypeError, כי לחיבור טקסט ומספר אין משמעות מוסכמת; עם המרה קודם, החשבון עובד. אם הטקסט הוא לא מספר תקין, למשל int של abc, ההמרה זורקת ValueError, שגיאה שתלמדו לטפל בה בשיעור החריגות. גם פלט צריך תשומת לב: חיבור טקסט וערכים עם + מכריח להמיר כל ערך ל-str ביד והמשפט מתפרק לחלקים. f-string פותר את זה: כותבים את האות f מיד לפני המרכאות הפותחות, ובתוך הטקסט שמים ביטויים בסוגריים מסולסלים; Python מחשב כל ביטוי ומכניס את הערך שלו לתוך המשפט. בתוך הסוגריים, אחרי נקודתיים, אפשר להוסיף הוראת עיצוב; .2f פירושו להציג float עם בדיוק שתי ספרות אחרי הנקודה העשרונית. בקוד שלמטה התשובות המוקלדות מדומות עם מחרוזות קבועות, כדי שהדוגמה תרוץ בכל מקום בלי לחכות למקלדת, אבל כל שורה מדומה עומדת בדיוק במקום שבו קריאת input אמיתית הייתה שמה את התוצאה שלה. השתמשו ב-input כשהתשובה שייכת למשתמש; אל תשתמשו בו לערכים שהתוכנית כבר יודעת."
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
      { en: "Line 2: This commented line is the real form: input shows Your name: , waits for typing, and the returned string is stored in name. The trailing space in the prompt keeps the typing from sticking to the colon.", he: "שורה 2: השורה המוערת הזאת היא הצורה האמיתית: input מציג Your name: , מחכה להקלדה, והמחרוזת המוחזרת נשמרת ב-name. הרווח בסוף ההנחיה מונע מההקלדה להידבק לנקודתיים." },
      { en: "Line 3: Same pattern for age, but notice the variable is called age_text, not age. The name itself warns you: what came back is text, not yet a number.", he: "שורה 3: אותו דפוס לגיל, אבל שימו לב שהמשתנה נקרא age_text, לא age. השם עצמו מזהיר אתכם: מה שחזר הוא טקסט, עדיין לא מספר." },
      { en: "Line 5: Simulation replaces the keyboard: name receives Dana directly, exactly as if the user had typed it. Everything after this line behaves the same as with real input.", he: "שורה 5: הדמיה מחליפה את המקלדת: name מקבל Dana ישירות, בדיוק כאילו המשתמש הקליד את זה. כל מה שאחרי השורה הזאת מתנהג אותו דבר כמו עם קלט אמיתי." },
      { en: "Line 6: age_text holds the string 18, in quotes. It looks like a number but its type is str, so arithmetic on it would fail. This is the state every real input result starts in.", he: "שורה 6: המשתנה age_text מחזיק את המחרוזת 18, במרכאות. היא נראית כמו מספר אבל הטיפוס שלה הוא str, אז חשבון עליה היה נכשל. זה המצב שבו מתחילה כל תוצאת input אמיתית." },
      { en: "Line 7: int(age_text) converts the text 18 into the int 18, stored in the new variable age. Keeping both names makes the before and after visible; in your own code you may reuse one name once you understand the conversion.", he: "שורה 7: הקריאה int(age_text) ממירה את הטקסט 18 ל-int שהוא 18, שנשמר במשתנה החדש age. שמירת שני השמות הופכת את הלפני ואחרי לנראים; בקוד שלכם אפשר להשתמש שוב בשם אחד אחרי שמבינים את ההמרה." },
      { en: "Line 8: float converts the text 1.65 into the float 1.65. Use int when only whole numbers make sense and float when a decimal part is allowed; int of the text 1.65 would raise ValueError.", he: "שורה 8: הפונקציה float ממירה את הטקסט 1.65 ל-float שהוא 1.65. השתמשו ב-int כשעושים היגיון רק מספרים שלמים וב-float כשחלק עשרוני מותר; int של הטקסט 1.65 היה זורק ValueError." },
      { en: "Line 10: The f before the quote makes this an f-string. Python replaces {name} with Dana and evaluates {age + 1} to 19 before inserting it, giving Hello Dana, next year you will be 19. Forget the f and the braces print literally, a classic silent bug.", he: "שורה 10: האות f לפני המרכאות הופכת את זה ל-f-string. Python מחליף את {name} ב-Dana ומחשב את {age + 1} ל-19 לפני הכנסתו, ונותן Hello Dana, next year you will be 19. שוכחים את ה-f והסוגריים מודפסים מילולית, באג שקט קלאסי." },
      { en: "Line 11: Inside {height:.2f}, height is the value and .2f after the colon is the format: exactly two decimal digits. The float 1.65 already has two, so it prints 1.65; a height of 1.7 would print 1.70, which is how measurements and money are normally shown.", he: "שורה 11: בתוך {height:.2f}, הערך height הוא הערך ו-.2f אחרי הנקודתיים הוא העיצוב: בדיוק שתי ספרות עשרוניות. ל-float שהוא 1.65 כבר יש שתיים, אז הוא מודפס 1.65; גובה של 1.7 היה מודפס 1.70, וככה מידות וכסף מוצגים בדרך כלל." },
      { en: "Line 12: Proof of conversion: type(age).__name__ prints int. If this printed str, line 7 never happened and line 10 would have failed instead of printing 19.", he: "שורה 12: הוכחת ההמרה: הביטוי type(age).__name__ מדפיס int. אם זה היה מדפיס str, שורה 7 מעולם לא קרתה ושורה 10 הייתה נכשלת במקום להדפיס 19." },
    ]
  },
  {
    id: "py-basics-conditions",
    title: { en: "Conditions: if, elif, else", he: "תנאים: if, elif, else" },
    level: "beginner",
    description: {
      en: "Until now the program did the same thing every run, top to bottom. A condition is a question whose answer is a bool, True or False, and conditional execution means running a block of lines only when its question is answered True. A block is a group of indented lines that belong together; in Python indentation, the spaces at the start of a line, is part of the syntax, not decoration, and four spaces is the standard step. The chain works like this: if introduces the first question; elif, short for else if, introduces another question that is asked only if every earlier question was False; else introduces the block that runs when nothing matched, and it has no question of its own. Python checks from top to bottom and runs at most one block in the chain, the first whose condition is True, then skips the rest. That order rule is why stricter conditions must come first: checking score >= 70 before score >= 90 would swallow a score of 95 into the lower branch. Comparison operators build the questions: >= at least, <= at most, > greater than, < less than, == equal to, and != not equal to. Note == with two signs asks a question, while = with one sign assigns; mixing them is a common beginner error. Logical operators combine questions: and is True only when both sides are True, or is True when at least one side is True, and not flips True to False and back. Without conditions a program cannot react: every user gets the same grade, the same door decision, the same message. Use if/elif/else when exactly one of several paths should run; use separate if statements when several independent checks may all need to run. Do not write if condition == True; the condition already is True or False, so write it directly.",
      he: "עד עכשיו התוכנית עשתה אותו דבר בכל הרצה, מלמעלה למטה. תנאי הוא שאלה שהתשובה שלה היא bool, כלומר True או False, וביצוע מותנה פירושו להריץ בלוק של שורות רק כשהשאלה שלו נענתה ב-True. בלוק הוא קבוצת שורות מוזחות ששייכות יחד; ב-Python ההזחה, הרווחים בתחילת שורה, היא חלק מהתחביר, לא קישוט, וארבעה רווחים הם הצעד התקני. השרשרת עובדת ככה: if מציג את השאלה הראשונה; elif, קיצור של else if, מציג שאלה נוספת שנשאלת רק אם כל שאלה קודמת הייתה False; else מציג את הבלוק שרץ כששום דבר לא התאים, ואין לו שאלה משלו. Python בודק מלמעלה למטה ומריץ לכל היותר בלוק אחד בשרשרת, הראשון שהתנאי שלו True, ואז מדלג על השאר. כלל הסדר הזה הוא למה תנאים מחמירים יותר חייבים לבוא ראשונים: בדיקת score >= 70 לפני score >= 90 הייתה בולעת ציון 95 לתוך הענף הנמוך יותר. אופרטורי השוואה בונים את השאלות: >= לפחות, <= לכל היותר, > גדול מ, < קטן מ, == שווה ל, ו-!= לא שווה ל. שימו לב ש-== עם שני סימנים שואל שאלה, בעוד = עם סימן אחד משים ערך; ערבוב ביניהם הוא טעות נפוצה של מתחילים. אופרטורים לוגיים משלבים שאלות: and הוא True רק כששני הצדדים True, or הוא True כשלפחות צד אחד True, ו-not הופך True ל-False ובחזרה. בלי תנאים תוכנית לא יכולה להגיב: כל משתמש מקבל אותו ציון, אותה החלטת דלת, אותה הודעה. השתמשו ב-if/elif/else כשמסלול אחד בדיוק מתוך כמה צריך לרוץ; השתמשו במשפטי if נפרדים כשכמה בדיקות עצמאיות עשויות כולן להצטרך לרוץ. אל תכתבו if condition == True; התנאי כבר הוא True או False, אז כתבו אותו ישירות."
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
      { en: "Line 1: score stores 82. Every branch decision below follows from this one value, so keep it in mind while tracing.", he: "שורה 1: המשתנה score שומר 82. כל החלטת ענף למטה נובעת מהערך האחד הזה, אז החזיקו אותו בראש בזמן המעקב." },
      { en: "Line 2: age stores 17, one year below 18. That single year is what will make the combined condition in line 13 fail.", he: "שורה 2: המשתנה age שומר 17, שנה אחת מתחת ל-18. השנה האחת הזאת היא מה שיגרום לתנאי המשולב בשורה 13 להיכשל." },
      { en: "Line 3: has_ticket stores the bool True. A bool variable can be used directly as a condition, with no comparison needed.", he: "שורה 3: המשתנה has_ticket שומר את ה-bool שהוא True. במשתנה bool אפשר להשתמש ישירות כתנאי, בלי צורך בהשוואה." },
      { en: "Line 5: First question: is 82 >= 90? False. Python therefore skips the indented line 6 entirely; grade does not become A.", he: "שורה 5: שאלה ראשונה: האם 82 >= 90? False. לכן Python מדלג לגמרי על שורה 6 המוזחת; grade לא הופך ל-A." },
      { en: "Line 7: Because line 5 was False, the elif question is asked: is 82 >= 70? True. This branch wins, and Python will not even check the else.", he: "שורה 7: כי שורה 5 הייתה False, שאלת ה-elif נשאלת: האם 82 >= 70? True. הענף הזה מנצח, ו-Python אפילו לא יבדוק את ה-else." },
      { en: "Line 8: The winning block runs: grade becomes the string B. Only this one assignment in the chain executes.", he: "שורה 8: הבלוק המנצח רץ: grade הופך למחרוזת B. רק ההשמה האחת הזאת בשרשרת מתבצעת." },
      { en: "Line 9: The else block is skipped because a branch already matched. It exists for scores below 70, which 82 is not.", he: "שורה 9: בלוק ה-else מדולג כי ענף כבר התאים. הוא קיים לציונים מתחת ל-70, ו-82 הוא לא כזה." },
      { en: "Line 11: Execution continues after the chain and prints Grade: B. Whatever branch ran, the lines after the chain always run.", he: "שורה 11: הביצוע ממשיך אחרי השרשרת ומדפיס Grade: B. איזה ענף שלא רץ, השורות שאחרי השרשרת תמיד רצות." },
      { en: "Line 13: Combined question: age >= 18 is False because age is 17, and has_ticket is True. and needs both sides True, so False and True gives False, and line 14 is skipped. One failing side is enough to fail an and.", he: "שורה 13: שאלה משולבת: age >= 18 הוא False כי age הוא 17, ו-has_ticket הוא True. המילה and צריכה את שני הצדדים True, אז False and True נותן False, ושורה 14 מדולגת. צד נכשל אחד מספיק כדי להכשיל and." },
      { en: "Line 15: The elif asks only has_ticket, which is True, so this branch wins even though the person is under 18.", he: "שורה 15: ה-elif שואל רק has_ticket, שהוא True, אז הענף הזה מנצח למרות שהאדם מתחת ל-18." },
      { en: "Line 16: This prints You may enter with an adult, the middle outcome: ticket yes, alone no.", he: "שורה 16: זה מדפיס You may enter with an adult, התוצאה האמצעית: כרטיס כן, לבד לא." },
      { en: "Line 17: The else, no ticket at all, is skipped because line 15 already matched.", he: "שורה 17: ה-else, בכלל בלי כרטיס, מדולג כי שורה 15 כבר התאימה." },
      { en: "Line 20: Four questions printed side by side: 82 >= 70 is True, 82 == 100 is False, 82 != 100 is True, and not has_ticket flips True to False. Output: True False True False. This proves comparisons produce bool values you can store and print, not just use inside if.", he: "שורה 20: ארבע שאלות מודפסות זו לצד זו: 82 >= 70 הוא True, 82 == 100 הוא False, 82 != 100 הוא True, ו-not has_ticket הופך True ל-False. הפלט: True False True False. זה מוכיח שהשוואות מייצרות ערכי bool שאפשר לשמור ולהדפיס, לא רק להשתמש בתוך if." },
    ]
  },
  {
    id: "py-basics-loops",
    title: { en: "Loops: for, while, range, break, continue", he: "לולאות: for, while, range, break, continue" },
    level: "beginner",
    description: {
      en: "A loop repeats a block of lines instead of you copying those lines many times. Copying fails in practice: printing squares up to 1000 would need 1000 copied lines, and changing the rule means editing all of them. Iteration means going through items one by one, and each single pass through the loop body is called a round or iteration. There are two loop kinds, chosen by what you know in advance. A for loop is for when you have a sequence of items to visit: for number in range(1, 6) takes each number in turn, assigns it to the variable number, and runs the indented body. The built-in range produces numbers to count with: range(1, 6) gives 1, 2, 3, 4, 5, starting at the first argument and stopping before the second; range(10) with one argument starts at 0 and gives 0 to 9. Starting at 0 feels odd now but matches list indexes in a later lesson. A while loop is for when you know the stopping condition but not the number of rounds: it checks its condition before every round and repeats while the answer is True. Something inside must move toward making the condition False, here decreasing countdown, or the loop never ends; that runaway is called an infinite loop and is the classic while trap. Two control words adjust a loop from inside: continue abandons the rest of the current round and jumps to the next item, and break leaves the loop completely, ignoring all remaining items. Use for when the items or count are known, while when you repeat until something happens, such as until the user types the right password. Do not use while to count through a known range when for with range says it more clearly, and do not use break as a substitute for a condition you could state up front.",
      he: "לולאה חוזרת על בלוק של שורות במקום שתעתיקו את השורות האלה פעמים רבות. העתקה נכשלת בפועל: הדפסת ריבועים עד 1000 הייתה צריכה 1000 שורות מועתקות, ושינוי הכלל פירושו לערוך את כולן. איטרציה פירושה לעבור על פריטים אחד אחד, וכל מעבר יחיד דרך גוף הלולאה נקרא סיבוב או איטרציה. יש שני סוגי לולאות, שנבחרים לפי מה שיודעים מראש. לולאת for היא כשיש רצף של פריטים לבקר בהם: for number in range(1, 6) לוקח כל מספר בתורו, משים אותו למשתנה number, ומריץ את הגוף המוזח. הפונקציה המובנית range מייצרת מספרים לספירה: range(1, 6) נותן 1, 2, 3, 4, 5, מתחיל בארגומנט הראשון ועוצר לפני השני; range(10) עם ארגומנט אחד מתחיל מ-0 ונותן 0 עד 9. התחלה מ-0 מרגישה מוזר עכשיו אבל מתאימה לאינדקסים של רשימות בשיעור מאוחר יותר. לולאת while היא כשיודעים את תנאי העצירה אבל לא את מספר הסיבובים: היא בודקת את התנאי שלה לפני כל סיבוב וחוזרת כל עוד התשובה היא True. משהו בפנים חייב לנוע לכיוון הפיכת התנאי ל-False, כאן הקטנת countdown, אחרת הלולאה לעולם לא מסתיימת; הבריחה הזאת נקראת לולאה אינסופית והיא מלכודת ה-while הקלאסית. שתי מילות בקרה מתאימות לולאה מבפנים: continue נוטש את שאר הסיבוב הנוכחי וקופץ לפריט הבא, ו-break יוצא מהלולאה לגמרי, תוך התעלמות מכל הפריטים הנותרים. השתמשו ב-for כשהפריטים או הספירה ידועים, ב-while כשחוזרים עד שמשהו קורה, כמו עד שהמשתמש מקליד את הסיסמה הנכונה. אל תשתמשו ב-while כדי לספור דרך טווח ידוע כש-for עם range אומר את זה ברור יותר, ואל תשתמשו ב-break כתחליף לתנאי שיכולתם לציין מראש."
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
      { en: "Line 1: range(1, 6) supplies 1, 2, 3, 4, 5 in order. Each round, the next number is assigned to number and the indented body runs. After 5 the sequence is exhausted and the loop ends by itself.", he: "שורה 1: הקריאה range(1, 6) מספקת 1, 2, 3, 4, 5 לפי הסדר. בכל סיבוב, המספר הבא מושם ל-number והגוף המוזח רץ. אחרי 5 הרצף נגמר והלולאה מסתיימת מעצמה." },
      { en: "Line 2: Trace the five rounds: number 1 prints 1 1, then 2 prints 2 4, 3 prints 3 9, 4 prints 4 16, 5 prints 5 25. The second value is number * number, recomputed fresh each round.", he: "שורה 2: עקבו אחרי חמשת הסיבובים: number שהוא 1 מדפיס 1 1, אחר כך 2 מדפיס 2 4, 3 מדפיס 3 9, 4 מדפיס 4 16, 5 מדפיס 5 25. הערך השני הוא number * number, מחושב מחדש בכל סיבוב." },
      { en: "Line 4: countdown starts at 3. A while loop needs its starting value set before the loop, because the condition on the next line reads it immediately.", he: "שורה 4: המשתנה countdown מתחיל ב-3. לולאת while צריכה את ערך ההתחלה שלה קבוע לפני הלולאה, כי התנאי בשורה הבאה קורא אותו מיד." },
      { en: "Line 5: Before each round Python asks: is countdown > 0? With 3, then 2, then 1 the answer is True and the body runs. When countdown reaches 0 the answer is False and the body is skipped for good.", he: "שורה 5: לפני כל סיבוב Python שואל: האם countdown > 0? עם 3, אחר כך 2, אחר כך 1 התשובה היא True והגוף רץ. כש-countdown מגיע ל-0 התשובה היא False והגוף מדולג לתמיד." },
      { en: "Line 6: Prints Starting in 3, then in later rounds Starting in 2 and Starting in 1. The value printed is whatever countdown holds at that moment.", he: "שורה 6: מדפיס Starting in 3, אחר כך בסיבובים מאוחרים יותר Starting in 2 ו-Starting in 1. הערך המודפס הוא מה ש-countdown מחזיק באותו רגע." },
      { en: "Line 7: This decrease is the line that guarantees the loop ends: 3 becomes 2, 2 becomes 1, 1 becomes 0. Delete it and countdown stays 3 forever, printing Starting in 3 endlessly. Every while loop needs a line like this moving toward the exit.", he: "שורה 7: הירידה הזאת היא השורה שמבטיחה שהלולאה תסתיים: 3 הופך ל-2, 2 הופך ל-1, 1 הופך ל-0. מחקו אותה ו-countdown נשאר 3 לנצח, מדפיס Starting in 3 בלי סוף. כל לולאת while צריכה שורה כזאת שנעה לכיוון היציאה." },
      { en: "Line 8: Go! prints once, after the loop, because this line is not indented. Indentation is exactly how Python knows it is outside the loop.", he: "שורה 8: המילה Go! מודפסת פעם אחת, אחרי הלולאה, כי השורה הזאת לא מוזחת. ההזחה היא בדיוק איך Python יודע שהיא מחוץ ללולאה." },
      { en: "Line 10: range(10) gives 0 to 9, so n takes those values in order unless continue or break intervenes. Watch the output: 0, 1, 2, then a gap, then 4, 5, then nothing.", he: "שורה 10: הקריאה range(10) נותנת 0 עד 9, אז n לוקח את הערכים האלה לפי הסדר אלא אם continue או break מתערבים. שימו לב לפלט: 0, 1, 2, אחר כך פער, אחר כך 4, 5, אחר כך כלום." },
      { en: "Line 11: When n is 3, this condition is True and line 12 runs. For every other n it is False and execution falls through to line 13.", he: "שורה 11: כש-n הוא 3, התנאי הזה הוא True ושורה 12 רצה. לכל n אחר הוא False והביצוע נופל הלאה לשורה 13." },
      { en: "Line 12: continue skips the rest of this round, so print(n) on line 15 never runs for n equal to 3. That is why 3 is missing from the output, while the loop itself carries on with 4.", he: "שורה 12: הפקודה continue מדלגת על שאר הסיבוב הזה, אז print(n) בשורה 15 לעולם לא רץ עבור n שווה ל-3. לכן 3 חסר בפלט, בעוד הלולאה עצמה ממשיכה עם 4." },
      { en: "Line 13: When n reaches 6, this condition is True and line 14 runs. Rounds for 0, 1, 2, 4 and 5 already printed by then.", he: "שורה 13: כש-n מגיע ל-6, התנאי הזה הוא True ושורה 14 רצה. סיבובים עבור 0, 1, 2, 4 ו-5 כבר הודפסו עד אז." },
      { en: "Line 14: break leaves the loop completely. Values 6, 7, 8 and 9 are never printed, not because each was skipped, but because the loop no longer exists. Use break when you found what you needed and further rounds are wasted work.", he: "שורה 14: הפקודה break יוצאת מהלולאה לגמרי. הערכים 6, 7, 8 ו-9 לעולם לא מודפסים, לא כי כל אחד דולג, אלא כי הלולאה כבר לא קיימת. השתמשו ב-break כשמצאתם את מה שהייתם צריכים וסיבובים נוספים הם עבודה מבוזבזת." },
      { en: "Line 15: This print runs only for rounds that survived both checks: n equal to 0, 1, 2, 4, 5. Reading a loop means tracking which rounds reach each line, exactly as traced here.", he: "שורה 15: ההדפסה הזאת רצה רק לסיבובים ששרדו את שתי הבדיקות: n שווה ל-0, 1, 2, 4, 5. קריאת לולאה פירושה לעקוב אילו סיבובים מגיעים לכל שורה, בדיוק כפי שנעקב כאן." },
    ]
  },
  {
    id: "py-basics-strings",
    title: { en: "Strings: indexes, slicing and methods", he: "מחרוזות: אינדקסים, חיתוך ומתודות" },
    level: "beginner",
    description: {
      en: "A string, type str, is text: a sequence of characters, where a character is one letter, digit, space or symbol. Sequence means the characters have an order and positions. A position is called an index, and indexes start at 0, so in Python the first character is at index 0, the second at index 1, and so on. Negative indexes count from the end: -1 is the last character, -2 the one before it. Slicing means cutting out a part of the sequence: text[start:stop] gives the characters from start up to but not including stop, the same stop-excluded rule as range, so the length of a slice is stop minus start. A method is a function that belongs to a value and is called with a dot, as in text.strip(): it acts on that value. The key fact of this lesson is immutability: a string cannot be changed in place. Methods such as strip, which removes spaces from both ends, upper, which makes an upper-case copy, and replace, which swaps one piece of text for another, all return a new string and leave the original untouched. If you do not save the returned string, your work is thrown away and nothing appears to happen; that is the most common string bug. Two more tools: len(text) counts characters, the operator in tests whether a piece of text appears inside another and gives True or False, and split() breaks a string on spaces into a list of words, a type the next lesson explains. Without these tools, cleaning user input, checking whether a message contains a word, or taking the first letter of a name would each need hand-written loops over characters. Use string methods whenever text arrives from a user, a file or the web, because real text has stray spaces and inconsistent case. Do not try to assign into a string by index; build a new string instead.",
      he: "מחרוזת, טיפוס str, היא טקסט: רצף של תווים, כאשר תו הוא אות אחת, ספרה, רווח או סמל. רצף פירושו שלתווים יש סדר ומיקומים. מיקום נקרא אינדקס, ואינדקסים מתחילים מ-0, אז ב-Python התו הראשון נמצא באינדקס 0, השני באינדקס 1, וכן הלאה. אינדקסים שליליים סופרים מהסוף: -1 הוא התו האחרון, -2 הוא זה שלפניו. חיתוך, slicing, פירושו לחתוך חלק מהרצף: text[start:stop] נותן את התווים מ-start עד אבל לא כולל stop, אותו כלל של סיום לא נכלל כמו ב-range, אז האורך של חיתוך הוא סיום פחות התחלה. מתודה היא פונקציה ששייכת לערך ונקראת עם נקודה, כמו ב-text.strip(): היא פועלת על הערך הזה. העובדה המרכזית של השיעור הזה היא אי-שינוי, immutability: אי אפשר לשנות מחרוזת במקום. מתודות כמו strip, שמסירה רווחים משני הקצוות, upper, שיוצרת עותק באותיות גדולות, ו-replace, שמחליפה חתיכת טקסט אחת באחרת, כולן מחזירות מחרוזת חדשה ומשאירות את המקורית כמו שהיא. אם לא שומרים את המחרוזת המוחזרת, העבודה נזרקת ונראה ששום דבר לא קורה; זה באג המחרוזות הנפוץ ביותר. עוד שני כלים: len(text) סופר תווים, האופרטור in בודק אם חתיכת טקסט מופיעה בתוך אחרת ונותן True או False, ו-split() מפצל מחרוזת לפי רווחים לרשימת מילים, טיפוס שהשיעור הבא מסביר. בלי הכלים האלה, ניקוי קלט של משתמש, בדיקה אם הודעה מכילה מילה, או לקיחת האות הראשונה של שם היו כל אחד צריכים לולאות כתובות ביד על תווים. השתמשו במתודות מחרוזת בכל פעם שטקסט מגיע ממשתמש, מקובץ או מהרשת, כי לטקסט אמיתי יש רווחים תועים ורישיות לא עקבית. אל תנסו לשים ערך לתוך מחרוזת לפי אינדקס; בנו מחרוזת חדשה במקום זאת."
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
      { en: "Line 1: text holds two spaces, then Python is fun, then two spaces. Those outer spaces are real characters in the string, exactly the kind of mess user input arrives with.", he: "שורה 1: המשתנה text מחזיק שני רווחים, אחר כך Python is fun, אחר כך שני רווחים. הרווחים החיצוניים האלה הם תווים אמיתיים במחרוזת, בדיוק סוג הבלגן שקלט של משתמש מגיע איתו." },
      { en: "Line 2: text.strip() returns a new string without the outer spaces, and that new string is saved in clean. text itself still has its spaces; strip changed nothing in place.", he: "שורה 2: הביטוי text.strip() מחזיר מחרוזת חדשה בלי הרווחים החיצוניים, והמחרוזת החדשה הזאת נשמרת ב-clean. ב-text עצמו עדיין יש את הרווחים שלו; strip לא שינה כלום במקום." },
      { en: "Line 3: Prints Python is fun with no leading spaces, confirming clean is the trimmed copy.", he: "שורה 3: מדפיס Python is fun בלי רווחים מקדימים, מה שמאשר ש-clean הוא העותק החתוך." },
      { en: "Line 4: clean[0] is P, the first character, because counting starts at 0. clean[-1] is n, the last character, counted from the end. The output is P n. Using -1 saves you from computing len(clean) - 1 by hand.", he: "שורה 4: הביטוי clean[0] הוא P, התו הראשון, כי הספירה מתחילה מ-0. הביטוי clean[-1] הוא n, התו האחרון, נספר מהסוף. הפלט הוא P n. שימוש ב--1 חוסך חישוב של len(clean) - 1 ביד." },
      { en: "Line 5: clean[0:6] takes indexes 0,1,2,3,4,5, spelling Python; index 6, the space, is excluded. clean[7:9] takes indexes 7 and 8, spelling is. Output: Python is. If slices included the stop index, neighbouring slices would overlap and share a character.", he: "שורה 5: הביטוי clean[0:6] לוקח אינדקסים 0,1,2,3,4,5, שמאייתים Python; אינדקס 6, הרווח, לא נכלל. הביטוי clean[7:9] לוקח אינדקסים 7 ו-8, שמאייתים is. הפלט: Python is. אם חיתוכים היו כוללים את אינדקס הסיום, חיתוכים שכנים היו חופפים וחולקים תו." },
      { en: "Line 6: clean.upper() returns PYTHON IS FUN as a new string, printed directly here. clean still holds the mixed-case version, which line 7 proves by using it again.", he: "שורה 6: הביטוי clean.upper() מחזיר PYTHON IS FUN כמחרוזת חדשה, שמודפסת ישירות כאן. clean עדיין מחזיק את גרסת הרישיות המעורבות, ושורה 7 מוכיחה זאת בשימוש בו שוב." },
      { en: "Line 7: clean.replace with fun and powerful returns Python is powerful. Every occurrence of the first text would be replaced, not just the first one. Again, clean itself is unchanged.", he: "שורה 7: הביטוי clean.replace עם fun ו-powerful מחזיר Python is powerful. כל הופעה של הטקסט הראשון הייתה מוחלפת, לא רק הראשונה. שוב, clean עצמו לא השתנה." },
      { en: "Line 8: len(clean) counts 13 characters: 6 for Python, 1 space, 2 for is, 1 space, 3 for fun. The test with in asks whether Python appears inside clean and gives True. Output: 13 True.", he: "שורה 8: הביטוי len(clean) סופר 13 תווים: 6 ל-Python, רווח 1, 2 ל-is, רווח 1, 3 ל-fun. הבדיקה עם in שואלת אם Python מופיע בתוך clean ונותנת True. הפלט: 13 True." },
      { en: "Line 9: clean.split() cuts on spaces and returns a list of three strings, printed as ['Python', 'is', 'fun']. The square brackets and quotes in the output are how Python displays a list of strings; the next lesson explains lists properly.", he: "שורה 9: הביטוי clean.split() חותך לפי רווחים ומחזיר רשימה של שלוש מחרוזות, שמודפסת כ-['Python', 'is', 'fun']. הסוגריים המרובעים והמרכאות בפלט הם איך Python מציג רשימת מחרוזות; השיעור הבא מסביר רשימות כמו שצריך." },
    ]
  },
  {
    id: "py-basics-lists-tuples",
    title: { en: "Lists and tuples", he: "רשימות וטאפלים" },
    level: "beginner",
    description: {
      en: "One variable holding one value breaks down as soon as data comes in groups: three fruits would need three variables, thirty fruits thirty variables, and a loop could not visit them. A list solves this: one ordered collection of values under one name, written with square brackets and commas. Ordered means each item, meaning each single value inside, has an index starting at 0, exactly like characters in a string, and slicing works the same way. Unlike a string, a list is mutable, meaning changeable in place: append adds an item to the end, assigning to an index replaces that item, and the list grows and shrinks while the program runs. len counts items, and a for loop visits each item in order. Often you also need the position, for numbering output; counting by hand with a separate variable is error-prone, so the built-in enumerate supplies pairs of position and item together, and start=1 makes the human numbering begin at 1 while the list indexes still begin at 0. A tuple is the fixed counterpart: round brackets instead of square, same indexing, but no changes allowed after creation. That restriction is a feature for data that must not change, such as a point with x and y coordinates, because any accidental change raises an error instead of silently corrupting the data. Unpacking assigns the items of a tuple or list to separate variables in one line, provided the counts match. The built-in sorted returns a new sorted list and leaves the original order untouched, the same return-a-copy pattern as string methods. Use a list when the collection will change or grow; use a tuple when the group is fixed and its size is part of its meaning. Do not use a list as a substitute for named data; when items have names rather than positions, the next lesson has the right tool.",
      he: "משתנה אחד שמחזיק ערך אחד מתפרק ברגע שנתונים מגיעים בקבוצות: שלושה פירות היו צריכים שלושה משתנים, שלושים פירות שלושים משתנים, ולולאה לא הייתה יכולה לבקר בהם. רשימה פותרת את זה: אוסף מסודר אחד של ערכים תחת שם אחד, נכתב עם סוגריים מרובעים ופסיקים. מסודר פירושו שלכל פריט, כלומר כל ערך יחיד בפנים, יש אינדקס שמתחיל מ-0, בדיוק כמו תווים במחרוזת, וחיתוך עובד אותו דבר. בניגוד למחרוזת, רשימה היא ניתנת לשינוי, mutable, כלומר אפשר לשנות אותה במקום: append מוסיף פריט לסוף, השמה לאינדקס מחליפה את הפריט הזה, והרשימה גדלה ומתכווצת בזמן שהתוכנית רצה. הפונקציה len סופרת פריטים, ולולאת for מבקרת בכל פריט לפי הסדר. לעיתים קרובות צריך גם את המיקום, למספור פלט; ספירה ביד עם משתנה נפרד מועדת לטעויות, אז הפונקציה המובנית enumerate מספקת זוגות של מיקום ופריט יחד, ו-start=1 גורם למספור האנושי להתחיל מ-1 בעוד אינדקסי הרשימה עדיין מתחילים מ-0. טאפל הוא המקבילה הקבועה: סוגריים עגולים במקום מרובעים, אותו אינדוקס, אבל שום שינויים לא מותרים אחרי היצירה. ההגבלה הזאת היא תכונה לנתונים שאסור שישתנו, כמו נקודה עם קואורדינטות x ו-y, כי כל שינוי מקרי זורק שגיאה במקום להשחית את הנתונים בשקט. פירוק, unpacking, משים את הפריטים של טאפל או רשימה למשתנים נפרדים בשורה אחת, בתנאי שהמספרים מתאימים. הפונקציה המובנית sorted מחזירה רשימה ממוינת חדשה ומשאירה את הסדר המקורי כמו שהוא, אותו דפוס של החזרת עותק כמו מתודות מחרוזת. השתמשו ברשימה כשהאוסף ישתנה או יגדל; השתמשו בטאפל כשהקבוצה קבועה והגודל שלה הוא חלק מהמשמעות שלה. אל תשתמשו ברשימה כתחליף לנתונים עם שמות; כשפריטים יש שמות ולא מיקומים, לשיעור הבא יש את הכלי הנכון."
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
      { en: "Line 1: fruits is a list of two strings. Index 0 holds apple and index 1 holds banana. One name now refers to the whole group.", he: "שורה 1: המשתנה fruits הוא רשימה של שתי מחרוזות. אינדקס 0 מחזיק apple ואינדקס 1 מחזיק banana. שם אחד מתייחס עכשיו לכל הקבוצה." },
      { en: "Line 2: append adds orange to the end, so the list becomes apple, banana, orange. Unlike string methods, append changes the list itself and returns None; writing fruits = fruits.append(...) would replace your list with None, a famous bug.", he: "שורה 2: המתודה append מוסיפה orange לסוף, אז הרשימה הופכת ל-apple, banana, orange. בניגוד למתודות מחרוזת, append משנה את הרשימה עצמה ומחזירה None; כתיבת fruits = fruits.append(...) הייתה מחליפה את הרשימה שלכם ב-None, באג מפורסם." },
      { en: "Line 3: Assigning to index 0 replaces apple with pear in place. This is exactly what strings forbid and lists allow, because lists are mutable.", he: "שורה 3: השמה לאינדקס 0 מחליפה את apple ב-pear במקום. זה בדיוק מה שמחרוזות אוסרות ורשימות מאפשרות, כי רשימות ניתנות לשינוי." },
      { en: "Line 4: The whole list prints as ['pear', 'banana', 'orange'], with brackets, quotes and commas showing it is a list of strings. Both changes, append and replace, are visible.", he: "שורה 4: כל הרשימה מודפסת כ-['pear', 'banana', 'orange'], עם סוגריים, מרכאות ופסיקים שמראים שזו רשימת מחרוזות. שני השינויים, append והחלפה, נראים." },
      { en: "Line 5: len(fruits) is 3, fruits[0] is pear, fruits[-1] is orange, the last item without counting. Output: 3 pear orange.", he: "שורה 5: הביטוי len(fruits) הוא 3, fruits[0] הוא pear, fruits[-1] הוא orange, הפריט האחרון בלי לספור. הפלט: 3 pear orange." },
      { en: "Line 7: enumerate(fruits, start=1) produces the pairs (1, pear), (2, banana), (3, orange), and each round unpacks one pair into index and fruit. Without start=1 the numbering would begin at 0, correct for indexes but odd for a printed list for humans.", he: "שורה 7: הקריאה enumerate(fruits, start=1) מייצרת את הזוגות (1, pear), (2, banana), (3, orange), וכל סיבוב מפרק זוג אחד ל-index ול-fruit. בלי start=1 המספור היה מתחיל מ-0, נכון לאינדקסים אבל מוזר לרשימה מודפסת לבני אדם." },
      { en: "Line 8: Three rounds print 1 pear, 2 banana, 3 orange. The position and the item arrive together, so no manual counter can drift out of sync.", he: "שורה 8: שלושה סיבובים מדפיסים 1 pear, 2 banana, 3 orange. המיקום והפריט מגיעים יחד, אז שום מונה ידני לא יכול לצאת מסנכרון." },
      { en: "Line 10: point is a tuple of two ints, (3, 4). Trying point[0] = 9 would raise TypeError, because a tuple is fixed. That protection is the reason to choose a tuple here.", he: "שורה 10: המשתנה point הוא טאפל של שני int, (3, 4). ניסיון point[0] = 9 היה זורק TypeError, כי טאפל קבוע. ההגנה הזאת היא הסיבה לבחור טאפל כאן." },
      { en: "Line 11: Unpacking: x receives 3 and y receives 4 in one line, matching positions. If the tuple had three items and only two variables, Python would raise an error instead of guessing.", he: "שורה 11: פירוק: x מקבל 3 ו-y מקבל 4 בשורה אחת, בהתאמת מיקומים. אם לטאפל היו שלושה פריטים ורק שני משתנים, Python היה זורק שגיאה במקום לנחש." },
      { en: "Line 12: Prints (3, 4) 7: the tuple itself, then x + y computed from the unpacked variables. Unpacking gave the coordinates usable names.", he: "שורה 12: מדפיס (3, 4) 7: הטאפל עצמו, אחר כך x + y מחושב מהמשתנים המפורקים. הפירוק נתן לקואורדינטות שמות שמישים." },
      { en: "Line 13: sorted(fruits) returns a new list in alphabetical order, banana, orange, pear, and prints it. fruits itself keeps its original order pear, banana, orange. If you want the sorted order kept, save the result: fruits = sorted(fruits).", he: "שורה 13: הקריאה sorted(fruits) מחזירה רשימה חדשה בסדר אלפביתי, banana, orange, pear, ומדפיסה אותה. fruits עצמו שומר את הסדר המקורי שלו pear, banana, orange. אם רוצים לשמור את הסדר הממוין, שמרו את התוצאה: fruits = sorted(fruits)." },
    ]
  },
  {
    id: "py-basics-dicts-sets",
    title: { en: "Dictionaries and sets", he: "מילונים וסטים" },
    level: "beginner",
    description: {
      en: "Lists find data by position, but much real data is found by name: a person has a name, an age and a city, and remembering that age is item 1 is fragile and unreadable. A dictionary, type dict, stores pairs: a key, the name you look up by, and a value, the data stored under that key, written key: value inside curly braces. Looking up person[\"name\"] returns the value stored under the key name, wherever it sits. Assigning to a key does double duty: if the key exists its value is replaced, if not, a new pair is added, so one line both updates and extends. The danger is reading a key that does not exist with square brackets: Python raises KeyError and the program stops. The method get is the safe read: person.get(\"phone\", \"no phone\") returns the value if present and the default you supply if absent, with no crash. The operator in tests whether a key exists, and the method items() gives every key and value pair so a for loop can visit the whole dictionary, in the order keys were first added. A set is the second tool in this lesson, for a different problem: duplicates. A set stores unique values only, written with curly braces and no colons; writing the same value twice keeps it once. Sets have no order and no indexes, so you cannot ask for the first item, but membership testing with in is very fast, and converting a list to a set is the standard way to remove repeats. Without dictionaries, named data forces parallel lists that drift apart; without sets, removing duplicates needs manual checking loops. Use a dictionary when data has names, a set when uniqueness or membership is the question, and a list when order and position matter. Do not rely on set order when printing; sort first if stable output matters, as the code does.",
      he: "רשימות מוצאות נתונים לפי מיקום, אבל הרבה נתונים אמיתיים נמצאים לפי שם: לאדם יש שם, גיל ועיר, וזכירה שגיל הוא פריט 1 היא שבירה ולא קריאה. מילון, טיפוס dict, שומר זוגות: מפתח, השם שמחפשים לפיו, וערך, הנתון שנשמר תחת המפתח הזה, נכתב key: value בתוך סוגריים מסולסלים. חיפוש person[\"name\"] מחזיר את הערך שנשמר תחת המפתח name, היכן שהוא לא יושב. השמה למפתח עושה עבודה כפולה: אם המפתח קיים הערך שלו מוחלף, אם לא, זוג חדש נוסף, אז שורה אחת גם מעדכנת וגם מרחיבה. הסכנה היא קריאת מפתח שלא קיים עם סוגריים מרובעים: Python זורק KeyError והתוכנית עוצרת. המתודה get היא הקריאה הבטוחה: person.get(\"phone\", \"no phone\") מחזיר את הערך אם הוא קיים ואת ברירת המחדל שסיפקתם אם הוא נעדר, בלי קריסה. האופרטור in בודק אם מפתח קיים, והמתודה items() נותנת כל זוג של מפתח וערך כדי שלולאת for תוכל לבקר בכל המילון, בסדר שבו המפתחות נוספו לראשונה. סט הוא הכלי השני בשיעור הזה, לבעיה אחרת: כפילויות. סט שומר רק ערכים ייחודיים, נכתב עם סוגריים מסולסלים ובלי נקודתיים; כתיבת אותו ערך פעמיים משאירה אותו פעם אחת. לסטים אין סדר ואין אינדקסים, אז אי אפשר לבקש את הפריט הראשון, אבל בדיקת חברות עם in מהירה מאוד, והמרת רשימה לסט היא הדרך התקנית להסיר חזרות. בלי מילונים, נתונים עם שמות מכריחים רשימות מקבילות שמתרחקות זו מזו; בלי סטים, הסרת כפילויות צריכה לולאות בדיקה ידניות. השתמשו במילון כשנתונים יש שמות, בסט כשייחודיות או חברות היא השאלה, וברשימה כשסדר ומיקום חשובים. אל תסתמכו על סדר של סט כשמדפיסים; מיינו קודם אם פלט יציב חשוב, כמו שהקוד עושה."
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
      { en: "Line 1: person is a dictionary with three pairs: name to Dana, age to 18, city to Haifa. The keys are strings here; values can be any type, and here they mix str and int.", he: "שורה 1: המשתנה person הוא מילון עם שלושה זוגות: name ל-Dana, age ל-18, city ל-Haifa. המפתחות הם מחרוזות כאן; ערכים יכולים להיות כל טיפוס, וכאן הם מערבבים str ו-int." },
      { en: "Line 2: The key age already exists, so its value is replaced: 18 becomes 19. No new pair is created and the dictionary still has three pairs.", he: "שורה 2: המפתח age כבר קיים, אז הערך שלו מוחלף: 18 הופך ל-19. לא נוצר זוג חדש ובמילון עדיין יש שלושה זוגות." },
      { en: "Line 3: The key hobby does not exist yet, so the same assignment syntax adds a fourth pair, hobby to cooking. Update and add are one operation; Python decides by whether the key is present.", he: "שורה 3: המפתח hobby עדיין לא קיים, אז אותו תחביר השמה מוסיף זוג רביעי, hobby ל-cooking. עדכון והוספה הם פעולה אחת; Python מחליט לפי אם המפתח קיים." },
      { en: "Line 4: Two lookups by key print Dana 19. Note the updated age: the lookup returns the current value, not the original 18.", he: "שורה 4: שני חיפושים לפי מפתח מדפיסים Dana 19. שימו לב לגיל המעודכן: החיפוש מחזיר את הערך הנוכחי, לא את ה-18 המקורי." },
      { en: "Line 5: There is no phone key. Square brackets would raise KeyError and stop the program; get returns the default no phone instead, and that prints. Use brackets when a missing key means a bug you want to hear about, get when missing is a normal case.", he: "שורה 5: אין מפתח phone. סוגריים מרובעים היו זורקים KeyError ועוצרים את התוכנית; get מחזיר את ברירת המחדל no phone במקום זאת, וזה מודפס. השתמשו בסוגריים כשמפתח חסר פירושו באג שאתם רוצים לשמוע עליו, ב-get כשחסר הוא מקרה רגיל." },
      { en: "Line 6: Membership among keys: city in person is True, phone in person is False. Output: True False. This checks keys only, not values.", he: "שורה 6: חברות בין מפתחות: city in person הוא True, phone in person הוא False. הפלט: True False. זה בודק רק מפתחות, לא ערכים." },
      { en: "Line 8: items() hands the loop one pair at a time, unpacked into key and value: first name and Dana, then age and 19, then city and Haifa, then hobby and cooking, in the order keys were first added. Note age keeps its original position even though its value changed.", he: "שורה 8: המתודה items() מוסרת ללולאה זוג אחד בכל פעם, מפורק ל-key ול-value: קודם name ו-Dana, אחר כך age ו-19, אחר כך city ו-Haifa, אחר כך hobby ו-cooking, בסדר שבו המפתחות נוספו לראשונה. שימו לב ש-age שומר את המיקום המקורי שלו למרות שערכו השתנה." },
      { en: "Line 9: Four rounds print the four pairs, one per line, exactly as traced on line 8. This loop is how you show or process a whole dictionary without knowing its keys in advance.", he: "שורה 9: ארבעה סיבובים מדפיסים את ארבעת הזוגות, אחד לשורה, בדיוק כפי שנעקב בשורה 8. הלולאה הזאת היא איך מציגים או מעבדים מילון שלם בלי לדעת את המפתחות שלו מראש." },
      { en: "Line 11: The set is written with six numbers but keeps only the unique ones: 1, 2 and 3. The repeated 2 and the repeated 3s collapse silently. No error, no warning; uniqueness is the definition of a set.", he: "שורה 11: הסט נכתב עם שישה מספרים אבל שומר רק את הייחודיים: 1, 2 ו-3. ה-2 החוזר וה-3 החוזרים קורסים בשקט. אין שגיאה, אין אזהרה; ייחודיות היא ההגדרה של סט." },
      { en: "Line 12: sorted(numbers) turns the set into the ordered list [1, 2, 3] for stable printing, and len(numbers) is 3, the unique count. Output: [1, 2, 3] 3. Printing the set directly could show any order.", he: "שורה 12: הביטוי sorted(numbers) הופך את הסט לרשימה המסודרת [1, 2, 3] להדפסה יציבה, ו-len(numbers) הוא 3, ספירת הייחודיים. הפלט: [1, 2, 3] 3. הדפסת הסט ישירות הייתה יכולה להראות כל סדר." },
      { en: "Line 13: Membership in a set: 2 in numbers is True, 9 in numbers is False. With large data this check stays fast in a set, while searching a long list slows down as the list grows; that speed is the second reason sets exist.", he: "שורה 13: חברות בסט: 2 in numbers הוא True, 9 in numbers הוא False. עם נתונים גדולים הבדיקה הזאת נשארת מהירה בסט, בעוד חיפוש ברשימה ארוכה מאט כשהרשימה גדלה; המהירות הזאת היא הסיבה השנייה שסטים קיימים." },
    ]
  },
  {
    id: "py-basics-functions",
    title: { en: "Functions: parameters, return, scope", he: "פונקציות: פרמטרים, return ו-scope" },
    level: "beginner",
    description: {
      en: "When the same logic is needed in several places, copying it means every fix must be made in every copy, and one missed copy becomes a bug. A function packages a piece of logic under a name so it is written once and run many times. Defining is writing the package: the line def greet(name, greeting=\"Hello\"): begins the definition, and the indented lines under it are the body, the instructions that will run later. Defining does not run the body. Calling is using the package: greet(\"Dana\") runs the body now. Parameters are the input names listed in the definition, here name and greeting; arguments are the actual values passed in a call, here Dana. On each call, parameters receive that call's arguments, so the same function works with different data. A default value, written greeting=\"Hello\", makes that parameter optional: omit the argument and the default is used, pass one and it replaces the default. Parameters with defaults must come after parameters without them, because otherwise Python could not tell which argument belongs where. The instruction return ends the function immediately and hands a value back to the caller, who can store it, print it or compute with it. A function with no return hands back None. Printing inside a function only shows text on screen; returning is what makes the result usable elsewhere, and confusing the two is a central beginner trap. Scope is the region where a name exists: variables created inside a function are local, existing only during that call, separate from any same-named variable outside. Each call gets fresh locals, so calls cannot corrupt each other, and this isolation is what makes functions safe building blocks. Use a function when logic repeats or when a named step makes the program read like a summary. Keep each function doing one job; a function that computes, prints, saves and asks is four functions pretending to be one.",
      he: "כשאותה לוגיקה נדרשת בכמה מקומות, העתקתה פירושה שכל תיקון חייב להיעשות בכל עותק, ועותק אחד שהוחמץ הופך לבאג. פונקציה אורזת חתיכת לוגיקה תחת שם כדי שהיא תיכתב פעם אחת ותרוץ פעמים רבות. הגדרה היא כתיבת החבילה: השורה def greet(name, greeting=\"Hello\"): מתחילה את ההגדרה, והשורות המוזחות מתחתיה הן הגוף, ההוראות שירוצו מאוחר יותר. הגדרה לא מריצה את הגוף. קריאה היא שימוש בחבילה: greet(\"Dana\") מריץ את הגוף עכשיו. פרמטרים הם שמות הקלט שרשומים בהגדרה, כאן name ו-greeting; ארגומנטים הם הערכים בפועל שעוברים בקריאה, כאן Dana. בכל קריאה, פרמטרים מקבלים את הארגומנטים של אותה קריאה, אז אותה פונקציה עובדת עם נתונים שונים. ערך ברירת מחדל, נכתב greeting=\"Hello\", הופך את הפרמטר הזה לאופציונלי: משמיטים את הארגומנט וברירת המחדל בשימוש, מעבירים אחד והוא מחליף את ברירת המחדל. פרמטרים עם ברירת מחדל חייבים לבוא אחרי פרמטרים בלעדיה, כי אחרת Python לא היה יכול לדעת איזה ארגומנט שייך לאן. ההוראה return מסיימת את הפונקציה מיד ומוסרת ערך בחזרה לקורא, שיכול לשמור אותו, להדפיס אותו או לחשב איתו. פונקציה בלי return מוסרת בחזרה None. הדפסה בתוך פונקציה רק מציגה טקסט על המסך; החזרה היא מה שהופך את התוצאה לשמישה במקום אחר, ובלבול בין השניים הוא מלכודת מרכזית של מתחילים. Scope, טווח, הוא האזור שבו שם קיים: משתנים שנוצרים בתוך פונקציה הם מקומיים, קיימים רק בזמן אותה קריאה, נפרדים מכל משתנה באותו שם בחוץ. כל קריאה מקבלת מקומיים חדשים, אז קריאות לא יכולות להשחית זו את זו, והבידוד הזה הוא מה שהופך פונקציות לאבני בניין בטוחות. השתמשו בפונקציה כשלוגיקה חוזרת או כשצעד עם שם גורם לתוכנית להיקרא כמו סיכום. שמרו כל פונקציה עושה עבודה אחת; פונקציה שמחשבת, מדפיסה, שומרת ושואלת היא ארבע פונקציות שמעמידות פנים שהן אחת."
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
      { en: "Line 1: This defines greet with two parameters, name and greeting, where greeting has the default Hello. Nothing prints and nothing runs yet; Python only remembers the recipe under the name greet.", he: "שורה 1: זה מגדיר את greet עם שני פרמטרים, name ו-greeting, כאשר ל-greeting יש ברירת המחדל Hello. שום דבר לא מודפס ושום דבר עדיין לא רץ; Python רק זוכר את המתכון תחת השם greet." },
      { en: "Line 2: The body: build the f-string from whatever greeting and name this call received, and return it to the caller. The function ends here; any line after a return in the same body would never run.", he: "שורה 2: הגוף: לבנות את ה-f-string מכל greeting ו-name שהקריאה הזאת קיבלה, ולהחזיר אותו לקורא. הפונקציה מסתיימת כאן; כל שורה אחרי return באותו גוף לעולם לא הייתה רצה." },
      { en: "Line 4: A second definition, add, with parameters a and b and no defaults, so every call must pass exactly two arguments.", he: "שורה 4: הגדרה שנייה, add, עם פרמטרים a ו-b ובלי ברירות מחדל, אז כל קריאה חייבת להעביר בדיוק שני ארגומנטים." },
      { en: "Line 5: result is a local variable holding a + b for this call only. It is created fresh on every call and disappears when the function returns.", he: "שורה 5: המשתנה result הוא משתנה מקומי שמחזיק a + b לקריאה הזאת בלבד. הוא נוצר מחדש בכל קריאה ונעלם כשהפונקציה מחזירה." },
      { en: "Line 6: return result hands the sum back. The caller decides what to do with it; add itself prints nothing, which is why it can be reused inside bigger calculations.", he: "שורה 6: הפקודה return result מוסרת את הסכום בחזרה. הקורא מחליט מה לעשות איתו; add עצמו לא מדפיס כלום, ולכן אפשר להשתמש בו שוב בתוך חישובים גדולים יותר." },
      { en: "Line 8: First call: greet with the single argument Dana. name receives Dana, greeting falls back to its default Hello, the body returns Hello, Dana! and that string is stored in message. Note the call is on the right of the assignment; the returned value is what gets stored.", he: "שורה 8: קריאה ראשונה: greet עם הארגומנט היחיד Dana. הפרמטר name מקבל Dana, greeting נופל לברירת המחדל שלו Hello, הגוף מחזיר Hello, Dana! והמחרוזת הזאת נשמרת ב-message. שימו לב שהקריאה נמצאת מימין להשמה; הערך המוחזר הוא מה שנשמר." },
      { en: "Line 9: Prints the stored message, Hello, Dana! Storing first and printing second proves the function returned a real value, not just screen text.", he: "שורה 9: מדפיס את ההודעה השמורה, Hello, Dana! שמירה קודם והדפסה אחר כך מוכיחות שהפונקציה החזירה ערך אמיתי, לא רק טקסט מסך." },
      { en: "Line 10: Second call with two arguments: name receives Noam and greeting receives Hi, replacing the default. The returned Hi, Noam! is printed directly, without storing. Same function, different data, different result.", he: "שורה 10: קריאה שנייה עם שני ארגומנטים: name מקבל Noam ו-greeting מקבל Hi, מחליף את ברירת המחדל. הערך המוחזר Hi, Noam! מודפס ישירות, בלי שמירה. אותה פונקציה, נתונים שונים, תוצאה שונה." },
      { en: "Line 11: add(3, 4) runs with a equal to 3 and b equal to 4, result becomes 7, return hands back 7, and print shows 7. Trace every call this way: arguments in, body, value out.", he: "שורה 11: הקריאה add(3, 4) רצה עם a שווה ל-3 ו-b שווה ל-4, result הופך ל-7, return מוסר בחזרה 7, ו-print מציג 7. עקבו אחרי כל קריאה ככה: ארגומנטים פנימה, גוף, ערך החוצה." },
      { en: "Line 13: Outside any function, value is assigned 10. This is a global variable, visible to the whole file.", he: "שורה 13: מחוץ לכל פונקציה, value מושם ל-10. זה משתנה גלובלי, נראה לכל הקובץ." },
      { en: "Line 14: Defining show_scope with no parameters. Again, defining runs nothing; the body waits for the call on line 18.", he: "שורה 14: הגדרת show_scope בלי פרמטרים. שוב, הגדרה לא מריצה כלום; הגוף מחכה לקריאה בשורה 18." },
      { en: "Line 15: Inside the function, value = 5 creates a local variable that happens to share the global name. Because assignment inside a function creates a local, the global value is untouched.", he: "שורה 15: בתוך הפונקציה, value = 5 יוצר משתנה מקומי שבמקרה חולק את השם הגלובלי. כי השמה בתוך פונקציה יוצרת מקומי, הערך הגלובלי לא נגע." },
      { en: "Line 16: Prints inside: 5, reading the local value, because inside the function the local name wins.", he: "שורה 16: מדפיס inside: 5, קורא את הערך המקומי, כי בתוך הפונקציה השם המקומי מנצח." },
      { en: "Line 18: The call runs the body once: local value is created, printed, and then discarded as the function ends. There is no return, so the call itself evaluates to None, which nobody stores here.", he: "שורה 18: הקריאה מריצה את הגוף פעם אחת: value מקומי נוצר, מודפס, ואז נזרק כשהפונקציה מסתיימת. אין return, אז הקריאה עצמה מוערכת ל-None, שאף אחד לא שומר כאן." },
      { en: "Line 19: Prints outside: 10. The global survived the function call unchanged. That separation is scope, and it is why a function can use names like result or value without fear of breaking the rest of the program.", he: "שורה 19: מדפיס outside: 10. הגלובלי שרד את קריאת הפונקציה בלי שינוי. ההפרדה הזאת היא scope, ולכן פונקציה יכולה להשתמש בשמות כמו result או value בלי פחד לשבור את שאר התוכנית." },
    ]
  },
  {
    id: "py-basics-files",
    title: { en: "Files with pathlib and with", he: "קבצים עם pathlib ו-with" },
    level: "intermediate",
    description: {
      en: "Variables live in memory and vanish when the program ends. A file is data stored on disk under a name, so it survives after the program closes; saving notes, settings or results requires files. A path is the address of a file: which folders lead to it and what it is called. Different operating systems write paths differently, so gluing folder and file names together with slashes by hand breaks when the program moves. The standard library, the large collection of ready-made modules that comes with Python, includes pathlib, whose Path object represents a path and joins parts with the / operator correctly on every system. A module is a file of reusable code; importing, with from pathlib import Path, brings the Path tool into your program, and import tempfile brings in a tool that creates a temporary folder, a folder that is deleted automatically, used here so the example runs anywhere and leaves nothing behind. Writing text to a file: write_text creates the file or replaces its whole content, while opening with mode a, for append, adds new text after the old. Mode means the way a file is opened: write, append or read. The instruction with opens something that must be closed and guarantees closing when its indented block ends, even if an error occurs inside; an unclosed file can lose data or stay locked, so with is the safe habit. Encoding is the rule that turns characters into bytes on disk; encoding=\"utf-8\" is the universal rule that stores Hebrew and every other language correctly, and omitting it can corrupt text on some systems. Inside file text, the two characters backslash and n, written in code as an escape sequence, represent one newline character, the invisible mark that ends a line. read_text reads the whole file back into one string, exists() asks whether the file is there, and splitlines() breaks text into its lines. Use write_text and read_text for whole small files; open with with when you append or process line by line. Do not store important data only in variables and hope the program never closes.",
      he: "משתנים חיים בזיכרון ונעלמים כשהתוכנית מסתיימת. קובץ הוא נתונים שנשמרים על הדיסק תחת שם, אז הוא שורד אחרי שהתוכנית נסגרת; שמירת הערות, הגדרות או תוצאות דורשת קבצים. נתיב הוא הכתובת של קובץ: אילו תיקיות מובילות אליו ואיך הוא נקרא. מערכות הפעלה שונות כותבות נתיבים אחרת, אז הדבקת שמות תיקיות וקבצים עם לוכסנים ביד נשברת כשהתוכנית עוברת מקום. הספרייה הסטנדרטית, האוסף הגדול של מודולים מוכנים שמגיע עם Python, כוללת את pathlib, שאובייקט ה-Path שלו מייצג נתיב ומחבר חלקים עם אופרטור / נכון בכל מערכת. מודול הוא קובץ של קוד לשימוש חוזר; ייבוא, עם from pathlib import Path, מביא את כלי ה-Path לתוך התוכנית שלכם, ו-import tempfile מביא כלי שיוצר תיקייה זמנית, תיקייה שנמחקת אוטומטית, בשימוש כאן כדי שהדוגמה תרוץ בכל מקום ולא תשאיר כלום מאחור. כתיבת טקסט לקובץ: write_text יוצר את הקובץ או מחליף את כל התוכן שלו, בעוד פתיחה עם מצב a, עבור append, מוסיפה טקסט חדש אחרי הישן. מצב פירושו הדרך שבה קובץ נפתח: כתיבה, הוספה או קריאה. ההוראה with פותחת משהו שחייב להיסגר ומבטיחה סגירה כשבלוק ההזחה שלה מסתיים, גם אם קורית שגיאה בפנים; קובץ לא סגור יכול לאבד נתונים או להישאר נעול, אז with הוא ההרגל הבטוח. קידוד הוא הכלל שהופך תווים לבייטים על הדיסק; encoding=\"utf-8\" הוא הכלל האוניברסלי ששומר עברית וכל שפה אחרת נכון, והשמטתו יכולה להשחית טקסט בחלק מהמערכות. בתוך טקסט קובץ, שני התווים לוכסן הפוך ו-n, שנכתבים בקוד כרצף בריחה, מייצגים תו שורה חדשה אחד, הסימן הבלתי נראה שמסיים שורה. המתודה read_text קוראת את כל הקובץ בחזרה למחרוזת אחת, exists() שואל אם הקובץ שם, ו-splitlines() מפצל טקסט לשורות שלו. השתמשו ב-write_text וב-read_text לקבצים קטנים שלמים; פתחו עם with כשמוסיפים או מעבדים שורה שורה. אל תשמרו נתונים חשובים רק במשתנים ותקוו שהתוכנית לעולם לא תיסגר."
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
      { en: "Line 1: This imports Path from the pathlib module. After this line, the name Path is available; before it, using Path would raise NameError. Imports normally sit at the top of the file so readers see the tools first.", he: "שורה 1: זה מייבא את Path ממודול pathlib. אחרי השורה הזאת, השם Path זמין; לפניה, שימוש ב-Path היה זורק NameError. ייבואים יושבים בדרך כלל בראש הקובץ כדי שקוראים יראו את הכלים קודם." },
      { en: "Line 2: This imports the whole tempfile module, so its tools are reached as tempfile.something. The dot keeps clear which module each tool came from.", he: "שורה 2: זה מייבא את כל מודול tempfile, אז מגיעים לכלים שלו כ-tempfile.something. הנקודה מבהירה מאיזה מודול כל כלי הגיע." },
      { en: "Line 4: The with creates a temporary folder and stores its path in folder for the indented block. When the block ends, the folder and everything in it are deleted automatically. In a real project you would skip this and use a folder of your own.", he: "שורה 4: ה-with יוצר תיקייה זמנית ושומר את הנתיב שלה ב-folder עבור הבלוק המוזח. כשהבלוק מסתיים, התיקייה וכל מה שבה נמחקים אוטומטית. בפרויקט אמיתי הייתם מדלגים על זה ומשתמשים בתיקייה משלכם." },
      { en: "Line 5: Path(folder) / \"notes.txt\" joins the folder and the file name into one path object, stored in path. The file does not exist yet; path is only its address. The / here is path joining, not division.", he: "שורה 5: הביטוי Path(folder) / \"notes.txt\" מחבר את התיקייה ושם הקובץ לאובייקט נתיב אחד, שנשמר ב-path. הקובץ עדיין לא קיים; path הוא רק הכתובת שלו. הלוכסן כאן הוא חיבור נתיב, לא חילוק." },
      { en: "Line 6: write_text creates notes.txt and writes two lines into it, each ended by a newline escape. If the file already existed, its old content would be replaced completely. The utf-8 encoding is stated explicitly so Hebrew would survive too.", he: "שורה 6: המתודה write_text יוצרת את notes.txt וכותבת לתוכו שתי שורות, כל אחת מסתיימת ברצף שורה חדשה. אם הקובץ כבר היה קיים, התוכן הישן שלו היה מוחלף לגמרי. קידוד utf-8 מצוין במפורש כדי שגם עברית תשרוד." },
      { en: "Line 8: This opens the same file in append mode a and names the open file file. Append means writing starts after the existing content instead of erasing it. The with guarantees the file is closed when line 9 finishes, even if writing failed.", he: "שורה 8: זה פותח את אותו קובץ במצב הוספה a וקורא לקובץ הפתוח file. הוספה פירושה שהכתיבה מתחילה אחרי התוכן הקיים במקום למחוק אותו. ה-with מבטיח שהקובץ נסגר כששורה 9 מסתיימת, גם אם הכתיבה נכשלה." },
      { en: "Line 9: Writes third line plus a newline at the end of the file. The file now holds three lines. Note write adds exactly what you give it, including the newline; it does not add one for you like print does.", he: "שורה 9: כותב third line ועוד שורה חדשה בסוף הקובץ. בקובץ יש עכשיו שלוש שורות. שימו לב ש-write מוסיף בדיוק מה שנותנים לו, כולל השורה החדשה; הוא לא מוסיף אחת בשבילכם כמו print." },
      { en: "Line 11: read_text reads the entire file back into one string, text, containing all three lines and their newline characters. Reading after closing the append block matters: the data is safely on disk before it is read.", he: "שורה 11: המתודה read_text קוראת את כל הקובץ בחזרה למחרוזת אחת, text, שמכילה את כל שלוש השורות ותווי השורה החדשה שלהן. קריאה אחרי סגירת בלוק ההוספה חשובה: הנתונים בבטחה על הדיסק לפני שהם נקראים." },
      { en: "Line 12: print(text, end=\"\") shows the three lines. Normally print adds its own newline at the end; end=\"\" replaces that with nothing, because text already ends with a newline and an extra one would print a blank line.", he: "שורה 12: הביטוי print(text, end=\"\") מציג את שלוש השורות. בדרך כלל print מוסיף שורה חדשה משלו בסוף; end=\"\" מחליף את זה בכלום, כי text כבר מסתיים בשורה חדשה ואחת נוספת הייתה מדפיסה שורה ריקה." },
      { en: "Line 13: path.exists() asks the disk whether the file is there and gives True, printed as exists: True. Checking existence before reading is how you avoid crashing on a missing file, a failure the next lesson handles properly.", he: "שורה 13: הביטוי path.exists() שואל את הדיסק אם הקובץ שם ונותן True, מודפס כ-exists: True. בדיקת קיום לפני קריאה היא איך נמנעים מקריסה על קובץ חסר, כישלון שהשיעור הבא מטפל בו כמו שצריך." },
      { en: "Line 14: text.splitlines() breaks the string at its newlines into three line strings, len counts them, and lines: 3 prints. The trailing newline does not create a fourth empty line.", he: "שורה 14: הביטוי text.splitlines() מפצל את המחרוזת בשורות החדשות שלה לשלוש מחרוזות שורה, len סופר אותן, ו-lines: 3 מודפס. השורה החדשה הסופית לא יוצרת שורה ריקה רביעית." },
      { en: "Line 15: This comment marks where the outer with block ended, so the temporary folder was just deleted, file included. That is why re-running the example starts clean every time instead of appending forever.", he: "שורה 15: ההערה הזאת מסמנת היכן בלוק ה-with החיצוני הסתיים, אז התיקייה הזמנית בדיוק נמחקה, כולל הקובץ. לכן הרצה חוזרת של הדוגמה מתחילה נקי בכל פעם במקום להוסיף לנצח." },
    ]
  },
  {
    id: "py-basics-exceptions",
    title: { en: "Exceptions: try, except, else, finally", he: "חריגות: try, except, else, finally" },
    level: "intermediate",
    description: {
      en: "Some failures are not bugs in your logic but facts of the world: a user types letters where a number belongs, a file was deleted, a division by zero is requested. An exception is Python's signal that an operation failed; left alone it stops the program and prints a traceback, the report you met in the first lesson. Handling an exception means catching that signal and reacting in a planned way instead of crashing. The structure has four parts. The try block holds the risky lines, the ones that might raise. The except block names the specific exception type it catches, such as ValueError for a value of the wrong content, and holds the recovery code; it runs only if that exception was raised. The else block runs only if try finished with no exception, keeping the success path separate. The finally block runs always, success or failure, and is for cleanup that must happen either way. The flow when an exception is raised is a jump: Python abandons the rest of try immediately and goes to the matching except, then finally, then continues after the whole structure unless a return already decided the result. Returning from inside except or else still runs finally first; that guarantee is the point of finally. Specificity matters: catching with a bare except, naming no type, also swallows typos and real bugs, hiding them until they explode somewhere confusing. Catch only exceptions you expect and know how to handle; let unexpected ones crash loudly during development so you see them. Without handling, one bad input kills the whole program and loses the user's work. With handling everywhere, real bugs hide. The skill is placing a small try around exactly the risky line, naming the expected failure, and giving the user a clear next step.",
      he: "חלק מהכישלונות הם לא באגים בלוגיקה שלכם אלא עובדות של העולם: משתמש מקליד אותיות במקום שבו שייך מספר, קובץ נמחק, מבוקש חילוק באפס. חריגה, exception, היא האות של Python שפעולה נכשלה; אם משאירים אותה לבד היא עוצרת את התוכנית ומדפיסה traceback, הדוח שפגשתם בשיעור הראשון. טיפול בחריגה פירושו לתפוס את האות הזה ולהגיב בצורה מתוכננת במקום לקרוס. למבנה יש ארבעה חלקים. בלוק try מחזיק את השורות המסוכנות, אלה שעשויות לזרוק. בלוק except מציין את סוג החריגה הספציפי שהוא תופס, כמו ValueError לערך עם תוכן לא נכון, ומחזיק את קוד ההתאוששות; הוא רץ רק אם החריגה הזאת נזרקה. בלוק else רץ רק אם try הסתיים בלי חריגה, ושומר את מסלול ההצלחה נפרד. בלוק finally רץ תמיד, הצלחה או כישלון, והוא לניקיון שחייב לקרות בכל מקרה. הזרימה כשחריגה נזרקת היא קפיצה: Python נוטש את שאר ה-try מיד והולך ל-except המתאים, אחר כך finally, אחר כך ממשיך אחרי כל המבנה אלא אם return כבר החליט את התוצאה. החזרה מתוך except או else עדיין מריצה finally קודם; ההבטחה הזאת היא הנקודה של finally. ספציפיות חשובה: תפיסה עם except חשוף, בלי לציין סוג, בולעת גם טעויות כתיב ובאגים אמיתיים, ומסתירה אותם עד שהם מתפוצצים במקום מבלבל. תפסו רק חריגות שאתם מצפים להן ויודעים לטפל בהן; תנו לבלתי צפויות לקרוס בקול בזמן פיתוח כדי שתראו אותן. בלי טיפול, קלט רע אחד הורג את כל התוכנית ומאבד את עבודת המשתמש. עם טיפול בכל מקום, באגים אמיתיים מתחבאים. המיומנות היא לשים try קטן סביב בדיוק השורה המסוכנת, לציין את הכישלון הצפוי, ולתת למשתמש צעד הבא ברור."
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
      { en: "Line 1: parse_age receives text, whatever the user typed, and promises to return either an int age or None. Naming the function parse, meaning interpret text as data, states its one job.", he: "שורה 1: הפונקציה parse_age מקבלת text, מה שהמשתמש הקליד, ומבטיחה להחזיר או גיל int או None. קריאת הפונקציה parse, כלומר לפרש טקסט כנתון, מציינת את העבודה האחת שלה." },
      { en: "Line 2: The try block opens. Only the risky line goes inside, so it is obvious which failure is being prepared for. Putting ten lines in try would leave you unsure which one failed.", he: "שורה 2: בלוק ה-try נפתח. רק השורה המסוכנת נכנסת פנימה, אז ברור לאיזה כישלון מתכוננים. שימת עשר שורות ב-try הייתה משאירה אתכם לא בטוחים איזו נכשלה." },
      { en: "Line 3: int(text) is the risky conversion from the input lesson. With text 18 it succeeds and age becomes 18. With text abc it raises ValueError and this line never finishes assigning.", he: "שורה 3: הביטוי int(text) הוא ההמרה המסוכנת משיעור הקלט. עם טקסט 18 היא מצליחה ו-age הופך ל-18. עם טקסט abc היא זורקת ValueError והשורה הזאת לעולם לא מסיימת את ההשמה." },
      { en: "Line 4: except ValueError catches exactly that failure type. If some other exception happened, this block would not catch it and the program would still stop, which is correct: you only planned for this failure.", he: "שורה 4: השורה except ValueError תופסת בדיוק את סוג הכישלון הזה. אם חריגה אחרת הייתה קורית, הבלוק הזה לא היה תופס אותה והתוכנית עדיין הייתה עוצרת, וזה נכון: תכננתם רק לכישלון הזה." },
      { en: "Line 5: The recovery message uses the format !r inside the f-string, which shows the text with quotes around it, as 'abc'. The quotes make invisible problems visible, such as spaces the user typed by accident.", he: "שורה 5: הודעת ההתאוששות משתמשת בעיצוב !r בתוך ה-f-string, שמציג את הטקסט עם מרכאות סביבו, כ-'abc'. המרכאות הופכות בעיות בלתי נראות לנראות, כמו רווחים שהמשתמש הקליד בטעות." },
      { en: "Line 6: On failure the function returns None, the agreed signal for no valid age. The caller can test for None instead of crashing. Before this return actually leaves, finally on line 10 still runs.", he: "שורה 6: בכישלון הפונקציה מחזירה None, האות המוסכם לאין גיל תקין. הקורא יכול לבדוק None במקום לקרוס. לפני שההחזרה הזאת באמת יוצאת, finally בשורה 10 עדיין רץ." },
      { en: "Line 7: else runs only when try raised nothing. Success code lives here, separated from both the risky line and the recovery code, so each path reads cleanly.", he: "שורה 7: ה-else רץ רק כשה-try לא זרק כלום. קוד ההצלחה חי כאן, נפרד גם מהשורה המסוכנת וגם מקוד ההתאוששות, אז כל מסלול נקרא בצורה נקייה." },
      { en: "Line 8: On the success path this prints Age is 18. On the failure path this line never runs, because the jump to except skipped it.", he: "שורה 8: במסלול ההצלחה זה מדפיס Age is 18. במסלול הכישלון השורה הזאת לעולם לא רצה, כי הקפיצה ל-except דילגה עליה." },
      { en: "Line 9: Success returns the int age. As with line 6, finally runs before the caller receives it.", he: "שורה 9: ההצלחה מחזירה את גיל ה-int. כמו בשורה 6, finally רץ לפני שהקורא מקבל אותו." },
      { en: "Line 10: finally opens the always block. Whichever path was taken, success return or failure return, control passes through here.", he: "שורה 10: ה-finally פותח את בלוק התמיד. איזה מסלול שלא נלקח, החזרת הצלחה או החזרת כישלון, הבקרה עוברת כאן." },
      { en: "Line 11: Prints check finished. That is why this message appears in both calls in the output. In real code this block closes files, releases locks or logs that an attempt ended.", he: "שורה 11: מדפיס check finished. לכן ההודעה הזאת מופיעה בשתי הקריאות בפלט. בקוד אמיתי הבלוק הזה סוגר קבצים, משחרר נעילות או רושם שניסיון הסתיים." },
      { en: "Line 13: First call, parse_age with 18: try succeeds, else prints Age is 18, finally prints check finished, the function returns 18, and the outer print shows 18. Three output lines from one call, in that order.", he: "שורה 13: קריאה ראשונה, parse_age עם 18: try מצליח, else מדפיס Age is 18, finally מדפיס check finished, הפונקציה מחזירה 18, וה-print החיצוני מציג 18. שלוש שורות פלט מקריאה אחת, בסדר הזה." },
      { en: "Line 14: Second call, parse_age with abc: int raises ValueError, except prints 'abc' is not a number, finally prints check finished, the function returns None, and the outer print shows None. The program survived bad input and reported it clearly; that survival is the whole purpose of the lesson.", he: "שורה 14: קריאה שנייה, parse_age עם abc: הפונקציה int זורקת ValueError, except מדפיס 'abc' is not a number, finally מדפיס check finished, הפונקציה מחזירה None, וה-print החיצוני מציג None. התוכנית שרדה קלט רע ודיווחה עליו בבירור; ההישרדות הזאת היא כל מטרת השיעור." },
    ]
  },
  {
    id: "py-basics-classes",
    title: { en: "Classes and objects", he: "מחלקות ואובייקטים" },
    level: "intermediate",
    description: {
      en: "Dictionaries store data with names, and functions store actions, but a growing program keeps them apart: a dog dictionary here, a bark function there, and nothing stops you passing a cat dictionary to the dog function. A class bundles data and the actions that belong to it into one blueprint. Blueprint means the class describes what every such thing holds and can do, without being one itself. An object, also called an instance, is one concrete thing built from the blueprint: Dog is the class, rex is an object. Attributes are the data stored on an object, such as rex.name; methods are functions defined inside the class that act on an object's data, such as rex.bark(). The special method __init__ runs automatically when an object is created and stores its starting attributes. Its first parameter, self, refers to the specific object being created or acted on; Python passes it automatically on every method call, and you never pass it yourself. Writing self.name = name means store the argument name as an attribute on this object, separate from every other object's name. Inheritance means a new class, the subclass, reuses a parent class and changes only what differs: class Puppy(Dog) gets Dog's __init__ and birthday for free and overrides, meaning replaces, only bark. Overriding works because Python looks for a method on the object's own class first. When a subclass needs extra setup beyond the parent's, it calls super().__init__(...) to run the parent's setup instead of copying it. Without classes, related data and actions scatter and consistency is your manual burden. Use a class when several things share the same shape of data and behavior, such as accounts, dogs or orders. Do not make a class for a single value or a one-off calculation; a variable or function is clearer there.",
      he: "מילונים שומרים נתונים עם שמות, ופונקציות שומרות פעולות, אבל תוכנית גדלה שומרת אותם בנפרד: מילון כלב כאן, פונקציית נביחה שם, ושום דבר לא עוצר אתכם מלהעביר מילון חתול לפונקציית הכלב. מחלקה אורזת נתונים ואת הפעולות ששייכות להם לשרטוט אחד. שרטוט פירושו שהמחלקה מתארת מה כל דבר כזה מחזיק ויכול לעשות, בלי להיות אחד בעצמה. אובייקט, שנקרא גם instance, הוא דבר קונקרטי אחד שנבנה מהשרטוט: Dog היא המחלקה, rex הוא אובייקט. תכונות, attributes, הן הנתונים שנשמרים על אובייקט, כמו rex.name; מתודות הן פונקציות שמוגדרות בתוך המחלקה ופועלות על נתוני אובייקט, כמו rex.bark(). המתודה המיוחדת __init__ רצה אוטומטית כשאובייקט נוצר ושומרת את תכונות ההתחלה שלו. הפרמטר הראשון שלה, self, מתייחס לאובייקט הספציפי שנוצר או שפועלים עליו; Python מעביר אותו אוטומטית בכל קריאת מתודה, ולעולם לא מעבירים אותו בעצמכם. כתיבת self.name = name פירושה לשמור את הארגומנט name כתכונה על האובייקט הזה, בנפרד מהשם של כל אובייקט אחר. ירושה פירושה שמחלקה חדשה, מחלקת הבת, עושה שימוש חוזר במחלקת הורה ומשנה רק את מה ששונה: class Puppy(Dog) מקבלת את __init__ ואת birthday של Dog בחינם ודורסת, כלומר מחליפה, רק את bark. דריסה עובדת כי Python מחפש מתודה במחלקה של האובייקט עצמו קודם. כשמחלקת בת צריכה הכנה נוספת מעבר לזו של ההורה, היא קוראת ל-super().__init__(...) כדי להריץ את הכנת ההורה במקום להעתיק אותה. בלי מחלקות, נתונים ופעולות קשורים מתפזרים ועקביות היא הנטל הידני שלכם. השתמשו במחלקה כשכמה דברים חולקים אותה צורת נתונים והתנהגות, כמו חשבונות, כלבים או הזמנות. אל תיצרו מחלקה לערך יחיד או לחישוב חד-פעמי; משתנה או פונקציה ברורים יותר שם."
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
      { en: "Line 1: class Dog begins the blueprint. Defining a class runs none of its methods; it only records the description under the name Dog.", he: "שורה 1: השורה class Dog מתחילה את השרטוט. הגדרת מחלקה לא מריצה אף אחת מהמתודות שלה; היא רק רושמת את התיאור תחת השם Dog." },
      { en: "Line 2: __init__ is the setup method Python calls automatically at creation. It receives self, the new object, plus the name and age arguments given when the object is built.", he: "שורה 2: המתודה __init__ היא מתודת ההכנה ש-Python קורא לה אוטומטית ביצירה. היא מקבלת את self, האובייקט החדש, ועוד את ארגומנטי name ו-age שניתנים כשהאובייקט נבנה." },
      { en: "Line 3: self.name = name stores the argument as an attribute on this object. The left side with self. is the storage slot on the object; the right side is the incoming value. Confusing the two sides is the first class bug everyone writes.", he: "שורה 3: השורה self.name = name שומרת את הארגומנט כתכונה על האובייקט הזה. הצד השמאלי עם self. הוא חריץ האחסון על האובייקט; הצד הימני הוא הערך הנכנס. בלבול בין שני הצדדים הוא באג המחלקות הראשון שכולם כותבים." },
      { en: "Line 4: Same pattern for age: this object's age attribute receives the age argument. After __init__, the object carries both pieces of data wherever it goes.", he: "שורה 4: אותו דפוס לגיל: תכונת age של האובייקט הזה מקבלת את ארגומנט age. אחרי __init__, האובייקט נושא את שתי חתיכות הנתונים לכל מקום שהוא הולך." },
      { en: "Line 6: bark is a method: a function inside the class whose first parameter is self. It needs no other arguments because everything it uses is already on the object.", he: "שורה 6: המתודה bark היא מתודה: פונקציה בתוך המחלקה שהפרמטר הראשון שלה הוא self. היא לא צריכה ארגומנטים אחרים כי כל מה שהיא משתמשת בו כבר נמצא על האובייקט." },
      { en: "Line 7: Returns a sentence built from this object's own name. Returning instead of printing keeps the method reusable: the caller chooses to print, store or send the sentence.", he: "שורה 7: מחזירה משפט שנבנה מהשם של האובייקט הזה עצמו. החזרה במקום הדפסה שומרת את המתודה לשימוש חוזר: הקורא בוחר להדפיס, לשמור או לשלוח את המשפט." },
      { en: "Line 9: birthday is a second method, showing that one class can hold several actions on the same data.", he: "שורה 9: המתודה birthday היא מתודה שנייה, שמראה שמחלקה אחת יכולה להחזיק כמה פעולות על אותם נתונים." },
      { en: "Line 10: self.age = self.age + 1 reads this object's age, adds one, stores it back on the same object. Other dogs' ages are unaffected, because each object has its own attributes.", he: "שורה 10: השורה self.age = self.age + 1 קוראת את הגיל של האובייקט הזה, מוסיפה אחד, שומרת אותו בחזרה על אותו אובייקט. הגילים של כלבים אחרים לא מושפעים, כי לכל אובייקט יש תכונות משלו." },
      { en: "Line 12: class Puppy(Dog) declares Puppy as a subclass of Dog. The parent in parentheses is the inheritance: Puppy starts with everything Dog has.", he: "שורה 12: השורה class Puppy(Dog) מכריזה על Puppy כמחלקת בת של Dog. ההורה בסוגריים הוא הירושה: Puppy מתחילה עם כל מה שיש ל-Dog." },
      { en: "Line 13: Puppy defines its own bark, overriding Dog's version for puppies only. Dog objects keep the original bark.", he: "שורה 13: המחלקה Puppy מגדירה bark משלה, דורסת את גרסת Dog לגורים בלבד. אובייקטי Dog שומרים את ה-bark המקורי." },
      { en: "Line 14: The puppy version returns yip instead of woof, still using self.name the same way. Only the differing part was rewritten; that economy is the point of inheritance.", he: "שורה 14: גרסת הגור מחזירה yip במקום woof, עדיין משתמשת ב-self.name אותו דבר. רק החלק השונה נכתב מחדש; החיסכון הזה הוא הנקודה של ירושה." },
      { en: "Line 16: Dog(\"Rex\", 3) builds an object: Python creates an empty object, calls __init__ with self as that object, name as Rex and age as 3, then hands the finished object back, stored in rex.", he: "שורה 16: הקריאה Dog(\"Rex\", 3) בונה אובייקט: Python יוצר אובייקט ריק, קורא ל-__init__ עם self כאותו אובייקט, name כ-Rex ו-age כ-3, אחר כך מוסר את האובייקט המוגמר בחזרה, נשמר ב-rex." },
      { en: "Line 17: rex.birthday() calls the method with rex passed automatically as self. Inside, self.age goes from 3 to 4. You write no argument because self is supplied by the dot.", he: "שורה 17: הקריאה rex.birthday() קוראת למתודה עם rex שעובר אוטומטית כ-self. בפנים, self.age הולך מ-3 ל-4. לא כותבים ארגומנט כי self מסופק על ידי הנקודה." },
      { en: "Line 18: Prints Rex 4, reading attributes directly off the object. The age is 4, proving birthday changed the stored data, not a copy.", he: "שורה 18: מדפיס Rex 4, קורא תכונות ישירות מהאובייקט. הגיל הוא 4, מה שמוכיח ש-birthday שינה את הנתונים השמורים, לא עותק." },
      { en: "Line 19: rex.bark() finds bark on Dog, rex's class, runs it with rex as self, and prints Rex says woof.", he: "שורה 19: הקריאה rex.bark() מוצאת את bark ב-Dog, המחלקה של rex, מריצה אותה עם rex כ-self, ומדפיסה Rex says woof." },
      { en: "Line 21: Puppy(\"Lucky\", 1) builds a puppy. Puppy defines no __init__, so Python uses the inherited Dog.__init__, storing name Lucky and age 1 exactly as for a dog. Inheritance supplied the setup for free.", he: "שורה 21: הקריאה Puppy(\"Lucky\", 1) בונה גור. ל-Puppy אין __init__ מוגדר, אז Python משתמש ב-Dog.__init__ היורש, שומר שם Lucky וגיל 1 בדיוק כמו לכלב. הירושה סיפקה את ההכנה בחינם." },
      { en: "Line 22: lucky.bark() finds Puppy's overriding bark first, so it prints Lucky says yip, followed by lucky.age which is 1. Same method name, behavior chosen by the object's class: that is overriding in action.", he: "שורה 22: הקריאה lucky.bark() מוצאת קודם את ה-bark הדורס של Puppy, אז היא מדפיסה Lucky says yip, ואחריו lucky.age שהוא 1. אותו שם מתודה, התנהגות שנבחרת לפי מחלקת האובייקט: זו דריסה בפעולה." },
    ]
  },
  {
    id: "py-basics-modules-venv",
    title: { en: "Modules, pip and virtual environments", he: "מודולים, pip וסביבות וירטואליות" },
    level: "intermediate",
    description: {
      en: "One file containing everything stops working as programs grow: helpers, main logic and tests tangle, and reusing a helper in a second program means copying it. A module is a single Python file of reusable code, and importing is how one file uses another file's tools. You already imported pathlib and tempfile. There are three sources of modules. The standard library comes with Python and covers maths, files, dates, JSON and far more; check it first, because it needs no installation. Your own files become modules automatically: a file helpers.py can be imported by main.py in the same folder. External packages are other people's libraries, installed with pip, the package installer tool that downloads a package and places it where Python can import it. Installing packages globally, into the one shared Python, breaks when two projects need different versions of the same package: upgrading for one silently breaks the other. A virtual environment solves this: a private folder, conventionally named .venv, holding one project's own Python and packages, isolated from other projects. You create it once per project, activate it so terminal commands use it, and record exact versions in requirements.txt so the project can be recreated elsewhere. Every file also has the special variable __name__. When you run a file directly, __name__ equals \"__main__\"; when another file imports it, __name__ equals the module's name. The check if __name__ == \"__main__\": therefore separates code that should run only as the main program, such as starting the app or quick tests, from definitions that should load quietly on import. Without that check, importing a module would run its demo code inside your program. JSON, used in the code, is a text format for structured data that most web services speak; json.dumps turns a dictionary into JSON text. Use modules to split by job, a virtual environment per project that uses external packages, and the main check in any file meant to be both run and imported. Never install packages from inside program code, and never edit files inside .venv by hand.",
      he: "קובץ אחד שמכיל הכול מפסיק לעבוד כשתוכניות גדלות: עזרים, לוגיקה ראשית ובדיקות מסתבכים, ושימוש חוזר בעזר בתוכנית שנייה פירושו להעתיק אותו. מודול הוא קובץ Python יחיד של קוד לשימוש חוזר, וייבוא הוא איך קובץ אחד משתמש בכלים של קובץ אחר. כבר ייבאתם את pathlib ואת tempfile. יש שלושה מקורות של מודולים. הספרייה הסטנדרטית מגיעה עם Python ומכסה מתמטיקה, קבצים, תאריכים, JSON ועוד הרבה; בדקו אותה קודם, כי היא לא צריכה התקנה. הקבצים שלכם הופכים למודולים אוטומטית: קובץ helpers.py יכול להיות מיובא על ידי main.py באותה תיקייה. חבילות חיצוניות הן ספריות של אנשים אחרים, מותקנות עם pip, כלי מתקין החבילות שמוריד חבילה ושם אותה היכן ש-Python יכול לייבא אותה. התקנת חבילות גלובלית, לתוך ה-Python המשותף האחד, נשברת כששני פרויקטים צריכים גרסאות שונות של אותה חבילה: שדרוג לאחד שובר בשקט את האחר. סביבה וירטואלית פותרת את זה: תיקייה פרטית, נקראת לפי מוסכמה .venv, שמחזיקה את ה-Python והחבילות של פרויקט אחד, מבודדת מפרויקטים אחרים. יוצרים אותה פעם אחת לכל פרויקט, מפעילים אותה כדי שפקודות טרמינל ישתמשו בה, ורושמים גרסאות מדויקות ב-requirements.txt כדי שאפשר יהיה לשחזר את הפרויקט במקום אחר. לכל קובץ יש גם המשתנה המיוחד __name__. כשמריצים קובץ ישירות, __name__ שווה ל-\"__main__\"; כשקובץ אחר מייבא אותו, __name__ שווה לשם המודול. הבדיקה if __name__ == \"__main__\": לכן מפרידה קוד שצריך לרוץ רק כתוכנית ראשית, כמו התחלת האפליקציה או בדיקות מהירות, מהגדרות שצריכות להיטען בשקט בייבוא. בלי הבדיקה הזאת, ייבוא מודול היה מריץ את קוד ההדגמה שלו בתוך התוכנית שלכם. JSON, בשימוש בקוד, הוא פורמט טקסט לנתונים מובנים שרוב שירותי הרשת מדברים בו; json.dumps הופך מילון לטקסט JSON. השתמשו במודולים כדי לפצל לפי עבודה, בסביבה וירטואלית לכל פרויקט שמשתמש בחבילות חיצוניות, ובבדיקת ה-main בכל קובץ שמיועד גם לרוץ וגם להיות מיובא. לעולם אל תתקינו חבילות מתוך קוד תוכנית, ולעולם אל תערכו קבצים בתוך .venv ביד."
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
      { en: "Line 1: import math loads the standard library maths module and binds the name math. Its tools are then reached through the dot, as math.sqrt, which keeps clear where each function came from.", he: "שורה 1: השורה import math טוענת את מודול המתמטיקה של הספרייה הסטנדרטית וקושרת את השם math. לכלים שלו מגיעים אז דרך הנקודה, כ-math.sqrt, מה שמבהיר מאיפה כל פונקציה הגיעה." },
      { en: "Line 2: import json loads the JSON module the same way. Both modules ship with Python, so this file runs anywhere with no installation step.", he: "שורה 2: השורה import json טוענת את מודול JSON אותו דבר. שני המודולים מגיעים עם Python, אז הקובץ הזה רץ בכל מקום בלי צעד התקנה." },
      { en: "Line 4: math.sqrt(81) computes the square root and returns the float 9.0, which prints as 9.0, not 9. sqrt always returns a float, even for perfect squares.", he: "שורה 4: הביטוי math.sqrt(81) מחשב את השורש הריבועי ומחזיר את ה-float שהוא 9.0, שמודפס כ-9.0, לא 9. הפונקציה sqrt תמיד מחזירה float, גם לריבועים מושלמים." },
      { en: "Line 5: math.floor(3.9) rounds down to the whole number 3. Floor means toward negative infinity, so floor of -3.1 would be -4, not -3; that difference matters with negative values.", he: "שורה 5: הביטוי math.floor(3.9) מעגל למטה למספר השלם 3. Floor פירושו לכיוון אינסוף שלילי, אז floor של -3.1 היה -4, לא -3; ההבדל הזה חשוב עם ערכים שליליים." },
      { en: "Line 7: data is an ordinary dictionary, the same structure as the dictionaries lesson. Nothing JSON-specific has happened yet.", he: "שורה 7: המשתנה data הוא מילון רגיל, אותו מבנה כמו בשיעור המילונים. שום דבר ספציפי ל-JSON עדיין לא קרה." },
      { en: "Line 8: json.dumps(data) converts the dictionary into JSON text and prints it: a string that looks like a dictionary but with double quotes throughout, because JSON requires double quotes. This text is what you would send to a web service or save to a .json file.", he: "שורה 8: הביטוי json.dumps(data) ממיר את המילון לטקסט JSON ומדפיס אותו: מחרוזת שנראית כמו מילון אבל עם מרכאות כפולות לכל אורכה, כי JSON דורש מרכאות כפולות. הטקסט הזה הוא מה שהייתם שולחים לשירות רשת או שומרים לקובץ .json." },
      { en: "Line 10: Printing __name__ shows __main__, because this file is being run directly. If another file imported this one as a module, this same line would print that module name instead.", he: "שורה 10: הדפסת __name__ מציגה __main__, כי הקובץ הזה רץ ישירות. אם קובץ אחר היה מייבא את זה כמודול, אותה שורה הייתה מדפיסה את שם המודול הזה במקום זאת." },
      { en: "Line 11: The main check asks whether this file is the program being run. Here the answer is True, so line 12 runs. On import the answer would be False and line 12 would be skipped, while the definitions above still load.", he: "שורה 11: בדיקת ה-main שואלת אם הקובץ הזה הוא התוכנית שרצה. כאן התשובה היא True, אז שורה 12 רצה. בייבוא התשובה הייתה False ושורה 12 הייתה מדולגת, בעוד ההגדרות למעלה עדיין נטענות." },
      { en: "Line 12: Prints running as main program. In a real file this indented block is where the program starts: reading input, calling functions, showing results. Keeping it under the check is what makes the file safely importable.", he: "שורה 12: מדפיס running as main program. בקובץ אמיתי הבלוק המוזח הזה הוא היכן התוכנית מתחילה: קריאת קלט, קריאה לפונקציות, הצגת תוצאות. שמירתו מתחת לבדיקה היא מה שהופך את הקובץ לבטוח לייבוא." },
      { en: "Line 1: Before running anything with external packages, set up isolation once per project in the terminal: python3 -m venv .venv creates the private environment folder. The -m flag means run the venv module as a program. This is a terminal command, not code inside your file.", he: "שורה 1: לפני הרצת משהו עם חבילות חיצוניות, הקימו בידוד פעם אחת לכל פרויקט בטרמינל: python3 -m venv .venv יוצר את תיקיית הסביבה הפרטית. הדגל -m פירושו להריץ את מודול venv כתוכנית. זו פקודת טרמינל, לא קוד בתוך הקובץ שלכם." },
      { en: "Line 1: Then activate the environment so pip and python point inside it: source .venv/bin/activate on macOS and Linux, or .venv\\Scripts\\activate on Windows. The prompt usually shows (.venv) while active. Forgetting activation is why a package installs yet import still fails.", he: "שורה 1: אחר כך הפעילו את הסביבה כדי ש-pip ו-python יצביעו לתוכה: source .venv/bin/activate ב-macOS ו-Linux, או .venv\\Scripts\\activate ב-Windows. שורת הפקודה בדרך כלל מציגה (.venv) בזמן פעילות. שכחת הפעלה היא למה חבילה מותקנת אבל ייבוא עדיין נכשל." },
      { en: "Line 1: Inside the active environment, pip install package-name installs only into this project, and pip freeze > requirements.txt records the exact installed versions into a file. Another machine recreates the setup with pip install -r requirements.txt. This example installs nothing; it only shows the workflow around the code.", he: "שורה 1: בתוך הסביבה הפעילה, pip install package-name מתקין רק לתוך הפרויקט הזה, ו-pip freeze > requirements.txt רושם את הגרסאות המותקנות המדויקות לתוך קובץ. מכונה אחרת משחזרת את ההקמה עם pip install -r requirements.txt. הדוגמה הזאת לא מתקינה כלום; היא רק מציגה את זרימת העבודה סביב הקוד." },
    ]
  },
  {
    id: "py-basics-functions-as-values",
    title: { en: "Functions as values, lambda and closures", he: "פונקציות כערכים, lambda וסגירות" },
    level: "intermediate",
    description: {
      en: "Functions so far were called by name and finished. The deeper fact is that a function is itself a value, like a number or a string: it can be stored in a variable, put in a list, passed as an argument to another function, and returned from a function. The distinction that unlocks everything is parentheses. Writing double without parentheses refers to the function itself, the recipe; writing double(21) calls it and produces a result. Passing a function into another function lets the receiver decide when and on what to call it, which is how one general tool can serve many specific jobs. The built-in sorted accepts an optional key argument: a function it calls on each item to get the value to compare by, so key=len sorts words by their lengths instead of alphabetically. The built-in map applies a function to every item of a collection, and filter keeps only items where a function returns True; both are lazy, meaning they produce values on demand rather than immediately, so wrapping them in list(...) collects the results for printing. A lambda is a tiny unnamed function for one short expression, written lambda n: n % 2 == 0, useful exactly where a function argument is needed once and naming a full def would be heavier than the logic. A closure is a function that remembers variables from the scope where it was created, even after that outer function has finished: the inner multiply keeps the factor it was born with. Each call to the maker creates a fresh memory, so different closures hold different factors independently. This is the bridge to decorators in the advanced track: a decorator is a function that takes a function and returns a wrapped function, built entirely from passing functions in and closures remembering them. Use a named def for logic with a name worth reusing or testing; use lambda only for a one-expression rule passed on the spot. Do not write a lambda that needs several lines or a name to be understood.",
      he: "פונקציות עד עכשיו נקראו לפי שם והסתיימו. העובדה העמוקה יותר היא שפונקציה היא בעצמה ערך, כמו מספר או מחרוזת: אפשר לשמור אותה במשתנה, לשים אותה ברשימה, להעביר אותה כארגומנט לפונקציה אחרת, ולהחזיר אותה מפונקציה. ההבחנה שפותחת הכול היא סוגריים. כתיבת double בלי סוגריים מתייחסת לפונקציה עצמה, המתכון; כתיבת double(21) קוראת לה ומייצרת תוצאה. העברת פונקציה לתוך פונקציה אחרת מאפשרת למקבל להחליט מתי ועל מה לקרוא לה, וככה כלי כללי אחד יכול לשרת עבודות ספציפיות רבות. הפונקציה המובנית sorted מקבלת ארגומנט key אופציונלי: פונקציה שהיא קוראת לה על כל פריט כדי לקבל את הערך להשוואה לפיו, אז key=len ממיין מילים לפי האורכים שלהן במקום לפי סדר אלפביתי. הפונקציה המובנית map מפעילה פונקציה על כל פריט של אוסף, ו-filter משאיר רק פריטים שבהם פונקציה מחזירה True; שניהם עצלים, כלומר מייצרים ערכים לפי דרישה ולא מיד, אז עטיפתם ב-list(...) אוספת את התוצאות להדפסה. lambda היא פונקציה קטנה בלי שם לביטוי קצר אחד, נכתבת lambda n: n % 2 == 0, שימושית בדיוק היכן שארגומנט פונקציה נדרש פעם אחת ומתן שם ל-def מלא היה כבד יותר מהלוגיקה. סגירות, closure, היא פונקציה שזוכרת משתנים מהטווח שבו נוצרה, גם אחרי שהפונקציה החיצונית ההיא הסתיימה: multiply הפנימית שומרת את factor שאיתו נולדה. כל קריאה ליוצר יוצרת זיכרון חדש, אז סגירות שונות מחזיקות factor שונים באופן עצמאי. זה הגשר לדקורטורים במסלול המתקדם: דקורטור הוא פונקציה שמקבלת פונקציה ומחזירה פונקציה עטופה, בנוי כולו מהעברת פונקציות פנימה וסגירות שזוכרות אותן. השתמשו ב-def עם שם ללוגיקה עם שם ששווה לעשות בה שימוש חוזר או לבדוק; השתמשו ב-lambda רק לכלל של ביטוי אחד שעובר במקום. אל תכתבו lambda שצריך כמה שורות או שם כדי להיות מובן."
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
      { en: "Line 1: Defining double, a function taking one parameter, number. At this point double is a name referring to a function value, ready to be called or passed around.", he: "שורה 1: הגדרת double, פונקציה שלוקחת פרמטר אחד, number. בנקודה הזאת double הוא שם שמתייחס לערך פונקציה, מוכן להיקרא או לעבור הלאה." },
      { en: "Line 2: Returns twice the input. double(21) would return 42; double alone returns nothing because it is not a call.", he: "שורה 2: מחזירה כפול מהקלט. הקריאה double(21) הייתה מחזירה 42; double לבד לא מחזיר כלום כי זו לא קריאה." },
      { en: "Line 4: Defining apply with parameters func and value. The design expects func to receive a function, not a number; nothing in the syntax enforces that, the caller must honor it.", he: "שורה 4: הגדרת apply עם פרמטרים func ו-value. התכנון מצפה ש-func יקבל פונקציה, לא מספר; שום דבר בתחביר לא אוכף את זה, הקורא חייב לכבד את זה." },
      { en: "Line 5: func(value) calls whichever function arrived, with value as its argument, and returns its result. apply does not know or care that the function is double; that ignorance is what makes it general.", he: "שורה 5: הביטוי func(value) קורא לאיזו פונקציה שהגיעה, עם value כארגומנט שלה, ומחזיר את התוצאה שלה. הפונקציה apply לא יודעת ולא אכפת לה שהפונקציה היא double; הבורות הזאת היא מה שהופך אותה לכללית." },
      { en: "Line 7: apply(double, 21) passes the function double itself, no parentheses, plus the value 21. Inside, func is double, so func(21) computes 42, which prints. Writing apply(double(21), 21) would pass the number 42 as func, and func(value) would fail because a number cannot be called.", he: "שורה 7: הקריאה apply(double, 21) מעבירה את הפונקציה double עצמה, בלי סוגריים, ועוד את הערך 21. בפנים, func הוא double, אז func(21) מחשב 42, שמודפס. כתיבת apply(double(21), 21) הייתה מעבירה את המספר 42 כ-func, ו-func(value) היה נכשל כי אי אפשר לקרוא למספר." },
      { en: "Line 9: numbers is the list 5, 2, 8, 1, deliberately unsorted so sorting and transforming are visible.", he: "שורה 9: המשתנה numbers הוא הרשימה 5, 2, 8, 1, במכוון לא ממוינת כדי שמיון והמרה יהיו נראים." },
      { en: "Line 10: words is banana, fig, apple. Alphabetically apple would come first; by length fig would. The next lines show both orderings.", he: "שורה 10: המשתנה words הוא banana, fig, apple. אלפביתית apple היה בא ראשון; לפי אורך fig היה. השורות הבאות מציגות את שני הסדרים." },
      { en: "Line 11: sorted(numbers) with no key compares the numbers themselves and prints [1, 2, 5, 8]. The original list keeps its order 5, 2, 8, 1, as later lines prove by using it.", he: "שורה 11: הקריאה sorted(numbers) בלי key משווה את המספרים עצמם ומדפיסה [1, 2, 5, 8]. הרשימה המקורית שומרת את הסדר שלה 5, 2, 8, 1, כפי ששורות מאוחרות מוכיחות בשימוש בה." },
      { en: "Line 12: sorted(words, key=len) passes the built-in len function itself as the key. sorted calls len on each word, getting 6, 3, 5, sorts by those lengths, and prints ['fig', 'apple', 'banana']. The key describes what to compare; sorted still does the sorting.", he: "שורה 12: הקריאה sorted(words, key=len) מעבירה את פונקציית len המובנית עצמה כ-key. הפונקציה sorted קוראת ל-len על כל מילה, מקבלת 6, 3, 5, ממיינת לפי האורכים האלה, ומדפיסה ['fig', 'apple', 'banana']. ה-key מתאר מה להשוות; sorted עדיין עושה את המיון." },
      { en: "Line 13: map(double, numbers) will apply double to each item: 10, 4, 16, 2, in the original order. list(...) forces those lazy results into a real list so they print as [10, 4, 16, 2]. Without list, print would show a map object description instead of values.", he: "שורה 13: הביטוי map(double, numbers) יפעיל את double על כל פריט: 10, 4, 16, 2, בסדר המקורי. הביטוי list(...) מכריח את התוצאות העצלות האלה לרשימה אמיתית כדי שיודפסו כ-[10, 4, 16, 2]. בלי list, print היה מציג תיאור של אובייקט map במקום ערכים." },
      { en: "Line 14: filter receives a lambda: for each n, n % 2 == 0 is True only for even numbers. Tracing numbers: 5 gives False and is dropped, 2 gives True and is kept, 8 kept, 1 dropped. list collects [2, 8], which prints.", he: "שורה 14: הפונקציה filter מקבלת lambda: לכל n, הביטוי n % 2 == 0 הוא True רק למספרים זוגיים. מעקב אחרי numbers: 5 נותן False ונזרק, 2 נותן True ונשמר, 8 נשמר, 1 נזרק. הפונקציה list אוספת [2, 8], שמודפס." },
      { en: "Line 16: Defining make_multiplier, a maker function: it takes factor and will return a new function customized by that factor. This is a function whose result is a function.", he: "שורה 16: הגדרת make_multiplier, פונקציית יוצר: היא לוקחת factor ותחזיר פונקציה חדשה מותאמת על ידי ה-factor הזה. זו פונקציה שהתוצאה שלה היא פונקציה." },
      { en: "Line 17: Inside, multiply is defined, taking number. Defining a function inside another is allowed; multiply exists only within this call of the maker, until it is returned.", he: "שורה 17: בפנים, multiply מוגדרת, לוקחת number. הגדרת פונקציה בתוך אחרת מותרת; multiply קיימת רק בתוך הקריאה הזאת של היוצר, עד שהיא מוחזרת." },
      { en: "Line 18: multiply returns number * factor. factor is not multiply's parameter; it comes from the enclosing maker call. Remembering it after the maker ends is exactly what makes multiply a closure.", he: "שורה 18: הפונקציה multiply מחזירה number * factor. המשתנה factor הוא לא הפרמטר של multiply; הוא מגיע מקריאת היוצר הסוגרת. זכירתו אחרי שהיוצר מסתיים היא בדיוק מה שהופך את multiply לסגירות." },
      { en: "Line 19: return multiply hands back the inner function itself, again with no parentheses. The maker finishes, but the returned function carries its remembered factor with it.", he: "שורה 19: הפקודה return multiply מוסרת בחזרה את הפונקציה הפנימית עצמה, שוב בלי סוגריים. היוצר מסתיים, אבל הפונקציה המוחזרת נושאת את ה-factor הזכור שלה איתה." },
      { en: "Line 21: make_multiplier(3) runs the maker with factor 3 and returns a multiply that remembers 3. That returned function is stored in triple, so triple is now a callable function, not a number.", he: "שורה 21: הקריאה make_multiplier(3) מריצה את היוצר עם factor שהוא 3 ומחזירה multiply שזוכרת 3. הפונקציה המוחזרת הזאת נשמרת ב-triple, אז triple הוא עכשיו פונקציה שאפשר לקרוא לה, לא מספר." },
      { en: "Line 22: triple(10) calls the remembered multiply with number 10, computing 10 * 3 from the closure memory, and prints 30. A second maker call with factor 10 would create an independent function remembering 10; the two would never interfere.", he: "שורה 22: הקריאה triple(10) קוראת ל-multiply הזכורה עם number שהוא 10, מחשבת 10 * 3 מזיכרון הסגירות, ומדפיסה 30. קריאת יוצר שנייה עם factor שהוא 10 הייתה יוצרת פונקציה עצמאית שזוכרת 10; השתיים לעולם לא היו מפריעות זו לזו." },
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

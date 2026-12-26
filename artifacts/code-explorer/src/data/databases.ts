import type { TrackLesson } from "./track";

export const databasesTrack: TrackLesson[] = [
  {
    id: "why-databases",
    title: { en: "Why a database: tables, rows, columns and the primary key", he: "למה מסד נתונים: טבלאות, שורות, עמודות ומפתח ראשי" },
    level: "intermediate",
    description: {
      en: "A database stores data so it survives restarts, can be searched fast, and stays consistent even when several programs touch it at once, none of which a plain text file or a Python list guarantees. The relational model organizes data into tables: each table is one kind of thing, each row is one instance, and each column is one attribute with a fixed type, like a spreadsheet with strict rules. Every row needs a primary key, a value that is unique and never empty, because other tables and your code need a stable way to point at exactly that row even if its name changes. SQLite is a library inside your program that keeps the whole database in one file, perfect for apps, tests and small sites. PostgreSQL is a separate server process that many clients connect to over the network, with users, permissions and far better handling of many simultaneous writers. The SQL you learn here is nearly identical in both, so start with SQLite and move up when concurrency or scale demands it.",
      he: "מסד נתונים שומר נתונים כך שהם שורדים הפעלה מחדש, אפשר לחפש בהם מהר, והם נשארים עקביים גם כשכמה תוכניות נוגעות בהם בו זמנית, שום דבר מזה קובץ טקסט רגיל או רשימת Python לא מבטיחים. המודל הרלציוני מארגן נתונים בטבלאות: כל טבלה היא סוג אחד של דבר, כל שורה היא מופע אחד, וכל עמודה היא תכונה אחת עם טיפוס קבוע, כמו גיליון אלקטרוני עם כללים נוקשים. כל שורה צריכה מפתח ראשי (primary key), ערך ייחודי שלעולם אינו ריק, כי טבלאות אחרות והקוד שלכם צריכים דרך יציבה להצביע בדיוק על השורה הזו גם אם השם שלה משתנה. SQLite היא ספרייה בתוך התוכנית שלכם ששומרת את כל מסד הנתונים בקובץ אחד, מושלם לאפליקציות, לבדיקות ולאתרים קטנים. PostgreSQL הוא תהליך שרת נפרד שהרבה לקוחות מתחברים אליו ברשת, עם משתמשים, הרשאות וטיפול טוב בהרבה בהרבה כותבים בו זמנית. ה-SQL שתלמדו כאן כמעט זהה בשניהם, אז התחילו עם SQLite ועברו הלאה כשמקביליות או גודל דורשים זאת."
    },
    language: "Python",
    code: `import sqlite3

# SQLite lives in one file, or only in memory with ":memory:".
# PostgreSQL is a separate server process that many clients connect to.
conn = sqlite3.connect(":memory:")
cur = conn.cursor()

# A table is like a spreadsheet with strict columns.
# id is the primary key: unique per row, never NULL, used to point at a row.
cur.execute("""
    CREATE TABLE users (
        id    INTEGER PRIMARY KEY,
        name  TEXT NOT NULL,
        email TEXT NOT NULL UNIQUE,
        age   INTEGER
    )
""")

# Each INSERT adds one row. We omit id, SQLite assigns 1, 2, 3...
cur.executemany(
    "INSERT INTO users (name, email, age) VALUES (?, ?, ?)",
    [("Noa", "noa@example.com", 31),
     ("Omer", "omer@example.com", 24),
     ("Maya", "maya@example.com", 31)],
)
conn.commit()

for row in cur.execute("SELECT id, name, age FROM users ORDER BY id"):
    print(row)

print("rows:", cur.execute("SELECT COUNT(*) FROM users").fetchone()[0])
conn.close()`,
    output: `(1, 'Noa', 31)
(2, 'Omer', 24)
(3, 'Maya', 31)
rows: 3`,
    exercise: {
      en: "Create a books table with id, title, author and year, insert four books (two by the same author), then print only the titles from after the year 2000, ordered by year. Notice which column you would choose as the primary key and why title is a bad choice.",
      he: "צרו טבלת books עם id, title, author ו-year, הכניסו ארבעה ספרים (שניים מאותו מחבר), ואז הדפיסו רק את הכותרות משנת 2000 ואילך, ממוינות לפי שנה. שימו לב איזו עמודה הייתם בוחרים כמפתח ראשי ולמה title היא בחירה גרועה."
    },
    steps: [
      { en: "Line 5: sqlite3.connect(':memory:') creates a throwaway database in RAM. Pass a filename like 'app.db' instead and the same code creates a real persistent file.", he: "שורה 5: הקריאה sqlite3.connect(':memory:') יוצרת מסד נתונים זמני בזיכרון. העבירו שם קובץ כמו 'app.db' במקום, ואותו קוד יוצר קובץ אמיתי וקבוע." },
      { en: "Lines 10-17: CREATE TABLE fixes the shape of the data up front: column names, types, and rules like NOT NULL and UNIQUE. The database will reject rows that break them.", he: "שורות 10 עד 17: הפקודה CREATE TABLE מקבעת מראש את צורת הנתונים: שמות עמודות, טיפוסים וכללים כמו NOT NULL ו-UNIQUE. מסד הנתונים ידחה שורות שמפרות אותם." },
      { en: "Line 12: INTEGER PRIMARY KEY makes id an auto-assigned row number in SQLite. Names can repeat or change, ids never do, so references stay safe.", he: "שורה 12: ההגדרה INTEGER PRIMARY KEY הופכת את id למספר שורה שמוקצה אוטומטית ב-SQLite. שמות יכולים לחזור על עצמם או להשתנות, מזהים לא, ולכן ההפניות נשארות בטוחות." },
      { en: "Lines 20-25: executemany runs the same INSERT for each tuple. The ? placeholders send values separately from the SQL text, a habit that also prevents SQL injection.", he: "שורות 20 עד 25: הפונקציה executemany מריצה את אותו INSERT לכל tuple. סימני השאלה שולחים ערכים בנפרד מטקסט ה-SQL, הרגל שגם מונע SQL injection." },
      { en: "Line 26: commit() makes the inserts permanent. Until then they live in an open transaction that a crash or rollback would erase.", he: "שורה 26: הקריאה commit() הופכת את ההכנסות לקבועות. עד אז הן חיות בתוך טרנזקציה פתוחה שקריסה או rollback היו מוחקים." },
      { en: "Line 28: SELECT lists the columns you want, ORDER BY sorts the rows. Without ORDER BY the database owes you no particular order, ever.", he: "שורה 28: הפקודה SELECT מונה את העמודות שאתם רוצים, ו-ORDER BY ממיין את השורות. בלי ORDER BY מסד הנתונים לא חייב לכם שום סדר מסוים, לעולם." }
    ]
  },
  {
    id: "create-table-constraints",
    title: { en: "CREATE TABLE: types and constraints that guard your data", he: "CREATE TABLE: טיפוסים ואילוצים ששומרים על הנתונים" },
    level: "intermediate",
    description: {
      en: "The schema is your first line of defense: constraints are rules the database enforces on every insert and update, even when application code has a bug or another program writes directly. NOT NULL forbids missing values, UNIQUE forbids duplicates, CHECK enforces a condition like price >= 0, and DEFAULT fills in a value when the insert omits the column. Types matter too: INTEGER for whole numbers, REAL for decimals, TEXT for strings, and in PostgreSQL also BOOLEAN, DATE and TIMESTAMP, while SQLite is more lenient and may store text in a numeric column if you let it. A common trap is relying only on validation in your app and skipping constraints, which works until the second writer, a script, or a race condition slips bad data in. Another trap is money in REAL columns, where floating point rounding makes 0.1 + 0.2 differ from 0.3; serious systems store money as integer cents or a decimal type. Design the table as if hostile or buggy code will write to it, because eventually it will.",
      he: "הסכמה היא קו ההגנה הראשון שלכם: אילוצים (constraints) הם כללים שמסד הנתונים אוכף על כל הכנסה ועדכון, גם כשלקוד האפליקציה יש באג או כשתוכנית אחרת כותבת ישירות. NOT NULL אוסר ערכים חסרים, UNIQUE אוסר כפילויות, CHECK אוכף תנאי כמו price >= 0, ו-DEFAULT ממלא ערך כשההכנסה משמיטה את העמודה. גם לטיפוסים יש חשיבות: INTEGER למספרים שלמים, REAL לעשרוניים, TEXT למחרוזות, וב-PostgreSQL גם BOOLEAN, DATE ו-TIMESTAMP, בעוד SQLite סלחני יותר ועלול לשמור טקסט בעמודה מספרית אם תאפשרו לו. מלכודת נפוצה היא להסתמך רק על ולידציה באפליקציה ולדלג על אילוצים, מה שעובד עד שהכותב השני, סקריפט, או race condition מכניסים נתונים פגומים. מלכודת נוספת היא כסף בעמודות REAL, שם עיגול של מספרים עשרוניים גורם לכך ש-0.1 + 0.2 שונה מ-0.3; מערכות רציניות שומרות כסף כאגורות שלמות או כטיפוס decimal. עצבו את הטבלה כאילו קוד עוין או באגי יכתוב אליה, כי בסוף זה יקרה."
    },
    language: "Python",
    code: `import sqlite3

conn = sqlite3.connect(":memory:")
cur = conn.cursor()

# Constraints are rules the database itself enforces, even if app code forgets.
cur.execute("""
    CREATE TABLE products (
        id         INTEGER PRIMARY KEY,
        sku        TEXT NOT NULL UNIQUE,          -- no duplicates, never empty
        name       TEXT NOT NULL,
        price      REAL NOT NULL CHECK (price >= 0),
        stock      INTEGER NOT NULL DEFAULT 0,    -- filled in when omitted
        created_at TEXT NOT NULL DEFAULT 'unknown'
    )
""")

cur.execute("INSERT INTO products (sku, name, price) VALUES (?, ?, ?)",
            ("A-100", "Keyboard", 149.90))
conn.commit()
print(cur.execute("SELECT sku, name, price, stock FROM products").fetchone())

bad_rows = [
    ("A-100", "Mouse", 59.0),     # duplicate sku -> UNIQUE fails
    ("B-200", None, 10.0),        # missing name -> NOT NULL fails
    ("C-300", "Cable", -5.0),     # negative price -> CHECK fails
]
for row in bad_rows:
    try:
        cur.execute("INSERT INTO products (sku, name, price) VALUES (?, ?, ?)", row)
        conn.commit()
    except sqlite3.IntegrityError as e:
        conn.rollback()
        print("rejected:", e)

print("rows kept:", cur.execute("SELECT COUNT(*) FROM products").fetchone()[0])
conn.close()`,
    output: `('A-100', 'Keyboard', 149.9, 0)
rejected: UNIQUE constraint failed: products.sku
rejected: NOT NULL constraint failed: products.name
rejected: CHECK constraint failed: price >= 0
rows kept: 1`,
    exercise: {
      en: "Design a students table: id primary key, email UNIQUE and NOT NULL, full_name NOT NULL, grade INTEGER with CHECK between 0 and 100, and enrolled INTEGER DEFAULT 1. Insert one valid row and then prove each constraint by triggering it on purpose and printing the error.",
      he: "עצבו טבלת students: id כמפתח ראשי, email עם UNIQUE ו-NOT NULL, full_name עם NOT NULL, grade מטיפוס INTEGER עם CHECK בין 0 ל-100, ו-enrolled מטיפוס INTEGER עם DEFAULT 1. הכניסו שורה תקינה אחת ואז הוכיחו כל אילוץ על ידי הפעלתו בכוונה והדפסת השגיאה."
    },
    steps: [
      { en: "Lines 9-14: Each column line reads as name, type, then constraints. sku TEXT NOT NULL UNIQUE means text, always present, never repeated.", he: "שורות 9 עד 14: כל שורת עמודה נקראת כשם, טיפוס ואז אילוצים. הביטוי sku TEXT NOT NULL UNIQUE אומר טקסט, תמיד קיים, לעולם לא חוזר." },
      { en: "Line 12: CHECK (price >= 0) is a boolean condition tested on every write. It can reference other columns too, for example CHECK (end_date >= start_date).", he: "שורה 12: האילוץ CHECK (price >= 0) הוא תנאי בוליאני שנבדק בכל כתיבה. הוא יכול להתייחס גם לעמודות אחרות, למשל CHECK (end_date >= start_date)." },
      { en: "Lines 13 and 18-19: DEFAULT 0 filled stock even though the INSERT never mentioned it. Defaults keep inserts short and guarantee sane starting values.", he: "שורות 13 ו־18 עד 19: הערך DEFAULT 0 מילא את stock למרות שה-INSERT לא הזכיר אותו כלל. ערכי ברירת מחדל מקצרים הכנסות ומבטיחים ערכי התחלה הגיוניים." },
      { en: "Lines 32-34: A violated constraint raises sqlite3.IntegrityError with a precise message naming the rule and column. Catch it, roll back, and tell the user what was wrong.", he: "שורות 32 עד 34: אילוץ שהופר זורק sqlite3.IntegrityError עם הודעה מדויקת שמציינת את הכלל והעמודה. תפסו אותה, בצעו rollback, וספרו למשתמש מה היה לא תקין." },
      { en: "Lines 28-34 and 36: Notice the failed inserts left no partial rows behind: rows kept is still 1. Constraints reject the whole statement, not part of it.", he: "שורות 28 עד 34 ו־36: שימו לב שההכנסות הכושלות לא השאירו שורות חלקיות מאחור: מספר השורות נשאר 1. אילוצים דוחים את כל הפקודה, לא חלק ממנה." },
      { en: "Lines 7-16: SQLite type affinity is forgiving, PostgreSQL is strict. Writing clean types and constraints now makes moving to PostgreSQL later almost painless.", he: "שורות 7 עד 16: הטיפוסים ב-SQLite סלחניים, ב-PostgreSQL הם נוקשים. כתיבת טיפוסים ואילוצים נקיים עכשיו הופכת מעבר ל-PostgreSQL בהמשך לכמעט חסר כאב." }
    ]
  },
  {
    id: "insert-update-delete",
    title: { en: "INSERT, UPDATE, DELETE: changing data without wrecking it", he: "INSERT, UPDATE, DELETE: לשנות נתונים בלי להרוס אותם" },
    level: "intermediate",
    description: {
      en: "INSERT adds rows, UPDATE modifies existing rows, and DELETE removes them, and all three are governed by one golden rule: WHERE decides which rows are affected, and without it the statement hits every row in the table. The classic production disaster is an UPDATE or DELETE with a forgotten or wrong WHERE, which silently rewrites or erases the whole table in milliseconds. Build the safe habit shown in the code: first run a SELECT with the exact same WHERE, look at what it matches, then swap in UPDATE or DELETE, and check cur.rowcount afterwards to confirm the number of rows you expected. Prefer updating by primary key when you mean one specific row, because names and emails change and can repeat. Also remember that DELETE removes rows but keeps the table, while DROP TABLE removes the table itself, schema and all. Wrap risky changes in a transaction so a mistake can be rolled back, a topic we go deep on later in this track.",
      he: "הפקודה INSERT מוסיפה שורות, UPDATE משנה שורות קיימות, ו-DELETE מסירה אותן, ושלושתן כפופות לכלל זהב אחד: WHERE מחליט אילו שורות מושפעות, ובלעדיו הפקודה פוגעת בכל שורה בטבלה. האסון הקלאסי בפרודקשן הוא UPDATE או DELETE עם WHERE שנשכח או שגוי, שמשכתב או מוחק בשקט את כל הטבלה בתוך מילישניות. בנו את ההרגל הבטוח שמוצג בקוד: קודם הריצו SELECT עם בדיוק אותו WHERE, הסתכלו מה הוא תופס, ואז החליפו ל-UPDATE או DELETE, ובדקו אחר כך את cur.rowcount כדי לאשר את מספר השורות שציפיתם לו. העדיפו לעדכן לפי מפתח ראשי כשמתכוונים לשורה מסוימת אחת, כי שמות ואימיילים משתנים ויכולים לחזור. זכרו גם ש-DELETE מסיר שורות אבל משאיר את הטבלה, בעוד DROP TABLE מסיר את הטבלה עצמה, כולל הסכמה. עטפו שינויים מסוכנים בטרנזקציה כדי שטעות תוכל להתבטל ב-rollback, נושא שנעמיק בו בהמשך המסלול."
    },
    language: "Python",
    code: `import sqlite3

conn = sqlite3.connect(":memory:")
cur = conn.cursor()
cur.execute("CREATE TABLE tasks (id INTEGER PRIMARY KEY, title TEXT, done INTEGER)")
cur.executemany("INSERT INTO tasks (title, done) VALUES (?, 0)",
                [("Write report",), ("Call supplier",), ("Book flight",)])
conn.commit()

# UPDATE changes existing rows. WHERE picks WHICH rows.
# Without WHERE, UPDATE and DELETE hit EVERY row in the table.
cur.execute("UPDATE tasks SET done = 1 WHERE title = ?", ("Write report",))
print("updated:", cur.rowcount)

# Safe habit: run the same WHERE in a SELECT first, check what it matches,
# then swap SELECT for UPDATE or DELETE.
print("about to delete:", cur.execute(
    "SELECT title FROM tasks WHERE done = 0 AND title LIKE 'Book%'").fetchall())
cur.execute("DELETE FROM tasks WHERE done = 0 AND title LIKE 'Book%'")
print("deleted:", cur.rowcount)
conn.commit()

for row in cur.execute("SELECT id, title, done FROM tasks ORDER BY id"):
    print(row)
conn.close()`,
    output: `updated: 1
about to delete: [('Book flight',)]
deleted: 1
(1, 'Write report', 1)
(2, 'Call supplier', 0)`,
    exercise: {
      en: "Build a products table with name and price, insert five products, raise the price of one product by 10 percent using UPDATE with a WHERE on its id, then delete every product cheaper than 20. Print rowcount after each statement and the final table, and write down what would have happened without each WHERE.",
      he: "בנו טבלת products עם name ו-price, הכניסו חמישה מוצרים, העלו את המחיר של מוצר אחד ב-10 אחוז בעזרת UPDATE עם WHERE על ה-id שלו, ואז מחקו כל מוצר שזול מ-20. הדפיסו rowcount אחרי כל פקודה ואת הטבלה הסופית, וכתבו מה היה קורה בלי כל WHERE."
    },
    steps: [
      { en: "Lines 6-7: INSERT INTO tasks (title, done) names the columns explicitly. Never rely on column order alone, because adding a column later would break silent inserts.", he: "שורות 6 עד 7: הפקודה INSERT INTO tasks (title, done) מציינת את העמודות במפורש. לעולם אל תסתמכו רק על סדר העמודות, כי הוספת עמודה בהמשך תשבור הכנסות שקטות." },
      { en: "Line 12: UPDATE tasks SET done = 1 WHERE title = ? changes only matching rows. SET says what changes, WHERE says where, and confusing the two is where accidents start.", he: "שורה 12: הפקודה UPDATE tasks SET done = 1 WHERE title = ? משנה רק שורות תואמות. SET אומר מה משתנה, WHERE אומר איפה, ובלבול בין השניים הוא המקום שבו תאונות מתחילות." },
      { en: "Lines 13 and 20: cur.rowcount reports how many rows the last UPDATE or DELETE touched. If you expected 1 and it says 4000, roll back immediately instead of committing.", he: "שורות 13 ו־20: התכונה cur.rowcount מדווחת כמה שורות ה-UPDATE או ה-DELETE האחרון נגע בהן. אם ציפיתם ל-1 והיא אומרת 4000, בצעו rollback מיד במקום commit." },
      { en: "Lines 17-19: The preview SELECT uses the identical WHERE as the DELETE that follows. This one habit prevents most accidental mass deletions.", he: "שורות 17 עד 19: ה-SELECT המקדים משתמש בדיוק באותו WHERE כמו ה-DELETE שאחריו. ההרגל האחד הזה מונע את רוב המחיקות ההמוניות בטעות." },
      { en: "Lines 18-19: LIKE 'Book%' matches titles starting with Book, where % means any characters. It is handy for previews but can match more than you think, so preview first.", he: "שורות 18 עד 19: הביטוי LIKE 'Book%' תופס כותרות שמתחילות ב-Book, כאשר % פירושו כל תווים שהם. זה נוח לתצוגה מקדימה אבל יכול לתפוס יותר ממה שחושבים, לכן בדקו קודם." },
      { en: "Line 21: commit() at the end saves both changes together. Without it, closing the connection would discard them.", he: "שורה 21: הקריאה commit() בסוף שומרת את שני השינויים יחד. בלעדיה, סגירת החיבור הייתה זורקת אותם." }
    ]
  },
  {
    id: "select-filtering",
    title: { en: "SELECT in depth: WHERE, ORDER BY, LIMIT, LIKE, IN, BETWEEN", he: "SELECT לעומק: WHERE, ORDER BY, LIMIT, LIKE, IN, BETWEEN" },
    level: "intermediate",
    description: {
      en: "SELECT is how you ask questions, and its clauses have a fixed logical order: FROM picks the table, WHERE filters rows, ORDER BY sorts, and LIMIT caps how many rows come back. WHERE conditions combine with AND, OR and NOT, and parentheses decide grouping, because AND binds tighter than OR, a classic source of quietly wrong results. IN checks membership in a list, BETWEEN checks an inclusive range, and LIKE matches text patterns where % means any run of characters and _ means exactly one character. Two traps deserve respect: comparisons with NULL never equal true, so use IS NULL instead of = NULL, and LIMIT without ORDER BY returns an arbitrary subset, not the top anything. Also select the columns you actually need instead of SELECT *, which breaks code when columns are added and drags unused data over the network. Read a query aloud in clause order and most filtering bugs become obvious before you run it.",
      he: "הפקודה SELECT היא הדרך לשאול שאלות, ולסעיפים שלה יש סדר לוגי קבוע: FROM בוחר את הטבלה, WHERE מסנן שורות, ORDER BY ממיין, ו-LIMIT מגביל כמה שורות חוזרות. תנאי WHERE מתחברים עם AND, OR ו-NOT, וסוגריים מחליטים על הקיבוץ, כי AND נקשר חזק יותר מ-OR, מקור קלאסי לתוצאות שגויות בשקט. IN בודק שייכות לרשימה, BETWEEN בודק טווח כולל קצוות, ו-LIKE תופס תבניות טקסט כאשר % פירושו כל רצף תווים ו-_ פירושו בדיוק תו אחד. שתי מלכודות ראויות לכבוד: השוואות עם NULL לעולם אינן נכונות, לכן השתמשו ב-IS NULL במקום = NULL, ו-LIMIT בלי ORDER BY מחזיר תת קבוצה שרירותית, לא את הראשונים בשום מובן. בחרו גם את העמודות שאתם באמת צריכים במקום SELECT *, ששובר קוד כשמוסיפים עמודות וגורר נתונים מיותרים ברשת. קראו שאילתה בקול לפי סדר הסעיפים ורוב באגי הסינון נעשים ברורים עוד לפני ההרצה."
    },
    language: "SQL",
    code: `-- Setup: six employees in three departments.
CREATE TABLE employees (
    id INTEGER PRIMARY KEY, name TEXT, dept TEXT, salary INTEGER
);
INSERT INTO employees (name, dept, salary) VALUES
 ('Noa','Engineering',18000), ('Omer','Sales',12000),
 ('Maya','Engineering',21000), ('Lior','Sales',9500),
 ('Tal','Engineering',15000), ('Roni','Support',11000);

-- IN: department is one of these. BETWEEN: salary in the inclusive range.
-- NOT LIKE 'R%': name does not start with R. ORDER BY + LIMIT: top 3 paid.
SELECT name, dept, salary
FROM employees
WHERE dept IN ('Engineering', 'Sales')
  AND salary BETWEEN 12000 AND 20000
  AND name NOT LIKE 'R%'
ORDER BY salary DESC
LIMIT 3;

-- LIKE patterns: 'M%' starts with M, '%a' ends with a, '%li%' contains li.
SELECT name FROM employees
WHERE name LIKE 'M%'
ORDER BY name;`,
    output: `name | dept | salary
Noa | Engineering | 18000
Tal | Engineering | 15000
Omer | Sales | 12000
name
Maya`,
    exercise: {
      en: "Using the employees table, write one query for everyone in Engineering or Support earning under 16000, sorted by salary ascending, and another for names containing the letter 'o' anywhere. Then predict each result by hand before running, including who the BETWEEN boundaries would include at exactly 12000 and 20000.",
      he: "בעזרת טבלת employees, כתבו שאילתה אחת לכל מי שב-Engineering או Support ומרוויח מתחת ל-16000, ממוין לפי משכורת עולה, ושאילתה נוספת לשמות שמכילים את האות 'o' בכל מקום. אז חזו כל תוצאה ביד לפני ההרצה, כולל את מי גבולות ה-BETWEEN היו כוללים בדיוק ב-12000 וב-20000."
    },
    steps: [
      { en: "Lines 7 and 14-15: Maya earns 21000, above the BETWEEN ceiling, and Lior earns 9500, below the floor, so both drop out even though their departments match.", he: "שורות 7 ו־14 עד 15: מאיה מרוויחה 21000, מעל תקרת ה-BETWEEN, וליאור מרוויח 9500, מתחת לרצפה, ולכן שניהם נופלים למרות שהמחלקות שלהם מתאימות." },
      { en: "Lines 6 and 15: BETWEEN 12000 AND 20000 includes both endpoints, which is why Omer at exactly 12000 appears. Forgetting inclusivity is a frequent off-by-one bug.", he: "שורות 6 ו־15: הביטוי BETWEEN 12000 AND 20000 כולל את שני הקצוות, ולכן עומר בדיוק ב-12000 מופיע. שכחת ההכללה היא באג off-by-one נפוץ." },
      { en: "Line 14: IN ('Engineering', 'Sales') is shorthand for dept = 'Engineering' OR dept = 'Sales', and it stays readable as the list grows.", he: "שורה 14: הביטוי IN ('Engineering', 'Sales') הוא קיצור ל-dept = 'Engineering' OR dept = 'Sales', והוא נשאר קריא כשהרשימה גדלה." },
      { en: "Lines 17-18: ORDER BY salary DESC sorts highest first, and only then does LIMIT 3 cut the list. Sorting after limiting would give a meaningless top three.", he: "שורות 17 עד 18: הביטוי ORDER BY salary DESC ממיין מהגבוה לנמוך, ורק אז LIMIT 3 חותך את הרשימה. מיון אחרי הגבלה היה נותן שלושה ראשונים חסרי משמעות." },
      { en: "Lines 16 and 22: LIKE is case-insensitive for plain ASCII letters in SQLite but case-sensitive in PostgreSQL, where ILIKE exists for insensitive matching. Know your database.", he: "שורות 16 ו־22: האופרטור LIKE אינו רגיש לאותיות גדולות וקטנות באנגלית פשוטה ב-SQLite, אבל רגיש ב-PostgreSQL, שם קיים ILIKE להתאמה לא רגישה. הכירו את מסד הנתונים שלכם." },
      { en: "Lines 14-16: Every AND condition must hold at once. If you mix AND and OR, add parentheses so the grouping you mean is the grouping the database uses.", he: "שורות 14 עד 16: כל תנאי AND חייב להתקיים בו זמנית. אם אתם מערבבים AND ו-OR, הוסיפו סוגריים כדי שהקיבוץ שאתם מתכוונים אליו יהיה הקיבוץ שמסד הנתונים משתמש בו." }
    ]
  },
  {
    id: "aggregation-group-by",
    title: { en: "Aggregation: COUNT, SUM, AVG, GROUP BY and HAVING", he: "צבירה: COUNT, SUM, AVG, GROUP BY ו-HAVING" },
    level: "advanced",
    description: {
      en: "Aggregation collapses many rows into summary numbers: COUNT counts rows, SUM adds values, AVG averages them, and MIN and MAX find extremes. GROUP BY splits the table into buckets, one per distinct value of the grouping column, and the aggregates are computed separately inside each bucket, turning an orders table into totals per customer. HAVING filters those buckets after grouping, while WHERE filters individual rows before grouping, and mixing them up is the most common aggregation bug: WHERE cannot see SUM(amount) because the sum does not exist yet when rows are filtered. Another trap is selecting a plain column that is neither grouped nor aggregated, which PostgreSQL rejects and SQLite answers with an arbitrary row's value. COUNT(*) counts all rows including NULLs, while COUNT(column) skips NULL values in that column, a difference that matters for optional fields. Finally, AVG ignores NULLs rather than treating them as zero, so decide consciously which behavior your report needs.",
      he: "צבירה (aggregation) מכווצת שורות רבות למספרי סיכום: COUNT סופר שורות, SUM מחבר ערכים, AVG מחשב ממוצע, ו-MIN ו-MAX מוצאים קיצוניים. הפקודה GROUP BY מחלקת את הטבלה לדליים, אחד לכל ערך נפרד של עמודת הקיבוץ, והצבירות מחושבות בנפרד בתוך כל דלי, וכך טבלת הזמנות הופכת לסיכומים לפי לקוח. HAVING מסנן את הדליים אחרי הקיבוץ, בעוד WHERE מסנן שורות בודדות לפני הקיבוץ, ובלבול ביניהם הוא באג הצבירה הנפוץ ביותר: WHERE לא יכול לראות את SUM(amount) כי הסכום עדיין לא קיים כשהשורות מסוננות. מלכודת נוספת היא בחירת עמודה רגילה שאינה מקובצת ואינה צבירה, מה ש-PostgreSQL דוחה ו-SQLite עונה עליו בערך של שורה שרירותית. הפונקציה COUNT(*) סופרת את כל השורות כולל NULL, בעוד COUNT(column) מדלגת על ערכי NULL באותה עמודה, הבדל שחשוב לשדות אופציונליים. לבסוף, AVG מתעלמת מ-NULL במקום להתייחס אליהם כאפס, אז החליטו במודע איזו התנהגות הדוח שלכם צריך."
    },
    language: "SQL",
    code: `-- Seven orders from four customers.
CREATE TABLE orders (id INTEGER PRIMARY KEY, customer TEXT, amount REAL);
INSERT INTO orders (customer, amount) VALUES
 ('Noa',100), ('Noa',250), ('Omer',80), ('Maya',400),
 ('Omer',120), ('Maya',60), ('Tal',90);

-- GROUP BY makes one bucket per customer.
-- COUNT/SUM/AVG are computed inside each bucket separately.
-- HAVING filters whole buckets AFTER grouping (Tal, total 90, drops out).
-- WHERE would filter single orders BEFORE grouping instead.
SELECT customer,
       COUNT(*)            AS orders_count,
       SUM(amount)         AS total,
       ROUND(AVG(amount), 1) AS avg_amount
FROM orders
GROUP BY customer
HAVING SUM(amount) > 150
ORDER BY total DESC;`,
    output: `customer | orders_count | total | avg_amount
Maya | 2 | 460.0 | 230.0
Noa | 2 | 350.0 | 175.0
Omer | 2 | 200.0 | 100.0`,
    exercise: {
      en: "Add a status column idea to the orders table on paper, then write two queries: total amount per customer counting only orders over 100 (filter before grouping), and customers whose average order is over 150 (filter after grouping). Explain in one sentence why each filter belongs in WHERE or HAVING.",
      he: "הוסיפו על הנייר רעיון לעמודת status לטבלת orders, ואז כתבו שתי שאילתות: סכום כולל לפי לקוח שסופר רק הזמנות מעל 100 (סינון לפני קיבוץ), ולקוחות שההזמנה הממוצעת שלהם מעל 150 (סינון אחרי קיבוץ). הסבירו במשפט אחד למה כל סינון שייך ל-WHERE או ל-HAVING."
    },
    steps: [
      { en: "Line 16: GROUP BY customer creates four buckets: Noa, Omer, Maya and Tal. The SELECT then produces one output row per bucket, not per original order.", he: "שורה 16: הביטוי GROUP BY customer יוצר ארבעה דליים: נועה, עומר, מאיה וטל. ה-SELECT מייצר אז שורת פלט אחת לכל דלי, לא לכל הזמנה מקורית." },
      { en: "Lines 4-5 and 12-14: Inside Maya's bucket, COUNT(*) is 2, SUM(amount) is 400 + 60 = 460, and AVG(amount) is 230. Each aggregate sees only its own bucket's rows.", he: "שורות 4 עד 5 ו־12 עד 14: בתוך הדלי של מאיה, COUNT(*) הוא 2, SUM(amount) הוא 400 + 60 = 460, ו-AVG(amount) הוא 230. כל צבירה רואה רק את שורות הדלי שלה." },
      { en: "Lines 5 and 17: HAVING SUM(amount) > 150 removes Tal's bucket because her total is 90. HAVING is the only place that may test an aggregate result.", he: "שורות 5 ו־17: הביטוי HAVING SUM(amount) > 150 מסיר את הדלי של טל כי הסכום שלה הוא 90. HAVING הוא המקום היחיד שיכול לבדוק תוצאת צבירה." },
      { en: "Lines 12-13 and 18: AS orders_count names the computed column, and ORDER BY total can reuse that alias. Aliases make reports readable and sorting simple.", he: "שורות 12 עד 13 ו־18: הביטוי AS orders_count נותן שם לעמודה המחושבת, ו-ORDER BY total יכול להשתמש שוב באותו כינוי. כינויים הופכים דוחות לקריאים ומיון לפשוט." },
      { en: "Line 14: ROUND(AVG(amount), 1) keeps one decimal digit. Without it, averages like 175.0000001 style noise can appear with messier data.", he: "שורה 14: הביטוי ROUND(AVG(amount), 1) משאיר ספרה עשרונית אחת. בלעדיו, ממוצעים עם רעש בסגנון 175.0000001 יכולים להופיע עם נתונים מבולגנים יותר." },
      { en: "Lines 10 and 17: Rule of thumb: WHERE filters rows you could point at, HAVING filters summaries you computed. If the condition mentions SUM, COUNT or AVG, it belongs in HAVING.", he: "שורות 10 ו־17: כלל אצבע: WHERE מסנן שורות שאפשר להצביע עליהן, HAVING מסנן סיכומים שחישבתם. אם התנאי מזכיר SUM, COUNT או AVG, הוא שייך ל-HAVING." }
    ]
  },
  {
    id: "joins-deep",
    title: { en: "JOIN in depth: INNER, LEFT, foreign keys and many-to-many", he: "JOIN לעומק: INNER, LEFT, מפתח זר וקשר רבים לרבים" },
    level: "advanced",
    description: {
      en: "Real data is split across tables so each fact is stored once, and JOIN is how you stitch it back together at query time by matching values, usually a foreign key in one table against the primary key of another. An INNER JOIN keeps only rows that match on both sides, while a LEFT JOIN keeps every row from the left table and fills the right side with NULL when there is no match, which is how you find books with no author or customers with no orders. A foreign key constraint makes the database itself reject a book pointing at an author id that does not exist, although in SQLite you must switch enforcement on per connection with PRAGMA foreign_keys = ON. Many-to-many relationships, like books and tags, cannot live in either table without repeating lists, so they get their own junction table holding pairs of ids. The classic trap is a JOIN that silently multiplies rows: joining orders to order items repeats the order once per item, so a SUM over the joined result double counts unless you aggregate carefully. Always ask of any join: can one left row match many right rows, and what does that do to my counts?",
      he: "נתונים אמיתיים מפוצלים בין טבלאות כדי שכל עובדה תישמר פעם אחת, ו-JOIN הוא הדרך לתפור אותם בחזרה בזמן השאילתה על ידי התאמת ערכים, בדרך כלל מפתח זר (foreign key) בטבלה אחת מול המפתח הראשי של אחרת. INNER JOIN משאיר רק שורות שתואמות בשני הצדדים, בעוד LEFT JOIN משאיר כל שורה מהטבלה השמאלית וממלא את הצד הימני ב-NULL כשאין התאמה, וכך מוצאים ספרים בלי מחבר או לקוחות בלי הזמנות. אילוץ מפתח זר גורם למסד הנתונים עצמו לדחות ספר שמצביע על מזהה מחבר שלא קיים, אם כי ב-SQLite צריך להדליק את האכיפה לכל חיבור עם PRAGMA foreign_keys = ON. קשרי רבים לרבים (many-to-many), כמו ספרים ותגיות, לא יכולים לחיות באף אחת מהטבלאות בלי רשימות חוזרות, ולכן הם מקבלים טבלת קשר משלהם שמחזיקה זוגות של מזהים. המלכודת הקלאסית היא JOIN שמכפיל שורות בשקט: חיבור הזמנות לפריטי הזמנה חוזר על ההזמנה פעם לכל פריט, ולכן SUM על התוצאה המחוברת סופר כפול אלא אם צוברים בזהירות. שאלו תמיד על כל join: האם שורה שמאלית אחת יכולה להתאים להרבה שורות ימניות, ומה זה עושה לספירות שלי?"
    },
    language: "SQL",
    code: `-- Authors and books: many books point at one author (foreign key).
CREATE TABLE authors (id INTEGER PRIMARY KEY, name TEXT);
CREATE TABLE books (
    id INTEGER PRIMARY KEY, title TEXT,
    author_id INTEGER REFERENCES authors(id)
);
-- Books and tags are many-to-many, so pairs live in a junction table.
CREATE TABLE tags (id INTEGER PRIMARY KEY, label TEXT);
CREATE TABLE book_tags (
    book_id INTEGER REFERENCES books(id),
    tag_id  INTEGER REFERENCES tags(id),
    PRIMARY KEY (book_id, tag_id)
);
INSERT INTO authors VALUES (1,'Le Guin'), (2,'Asimov'), (3,'New Writer');
INSERT INTO books VALUES (1,'Earthsea',1), (2,'Foundation',2), (3,'Orphan Draft',NULL);
INSERT INTO tags VALUES (1,'fantasy'), (2,'classic'), (3,'sci-fi');
INSERT INTO book_tags VALUES (1,1), (1,2), (2,2), (2,3);

-- LEFT JOIN keeps every book; the authorless draft shows NULL.
-- INNER JOIN here would silently drop 'Orphan Draft'.
SELECT b.title, a.name
FROM books b
LEFT JOIN authors a ON a.id = b.author_id
ORDER BY b.id;

-- Many-to-many needs two joins through the junction table.
SELECT b.title, t.label
FROM books b
JOIN book_tags bt ON bt.book_id = b.id
JOIN tags t       ON t.id = bt.tag_id
ORDER BY b.title, t.label;`,
    output: `title | name
Earthsea | Le Guin
Foundation | Asimov
Orphan Draft | NULL
title | label
Earthsea | classic
Earthsea | fantasy
Foundation | classic
Foundation | sci-fi`,
    exercise: {
      en: "Write a query listing every author with the number of their books, including authors with zero books, using LEFT JOIN and COUNT(b.id). Then explain why COUNT(*) would give the wrong answer for 'New Writer' and why an INNER JOIN would hide her completely.",
      he: "כתבו שאילתה שמציגה כל מחבר עם מספר הספרים שלו, כולל מחברים עם אפס ספרים, בעזרת LEFT JOIN ו-COUNT(b.id). אז הסבירו למה COUNT(*) היה נותן תשובה שגויה עבור 'New Writer' ולמה INNER JOIN היה מסתיר אותה לגמרי."
    },
    steps: [
      { en: "Line 5: author_id in books is a foreign key: it stores the id of a row in authors instead of copying the author's name into every book.", he: "שורה 5: העמודה author_id בטבלת books היא מפתח זר: היא שומרת את המזהה של שורה ב-authors במקום להעתיק את שם המחבר לכל ספר." },
      { en: "Lines 21-23: ON a.id = b.author_id is the matching rule. Short aliases b and a keep the query readable when both tables have columns named id and name.", he: "שורות 21 עד 23: הביטוי ON a.id = b.author_id הוא כלל ההתאמה. כינויים קצרים b ו-a שומרים על קריאות השאילתה כששתי הטבלאות מכילות עמודות בשם id ו-name." },
      { en: "Lines 15 and 23: LEFT JOIN preserves 'Orphan Draft' with NULL as the author because its author_id is NULL. That NULL is information: this book still needs an author.", he: "שורות 15 ו־23: הפקודה LEFT JOIN שומרת את 'Orphan Draft' עם NULL כמחבר כי ה-author_id שלו הוא NULL. ה-NULL הזה הוא מידע: הספר הזה עדיין צריך מחבר." },
      { en: "Lines 9-13: book_tags holds only pairs of ids, and its composite primary key (book_id, tag_id) prevents tagging the same book twice with the same tag.", he: "שורות 9 עד 13: הטבלה book_tags מחזיקה רק זוגות של מזהים, והמפתח הראשי המורכב שלה (book_id, tag_id) מונע תיוג של אותו ספר פעמיים באותה תגית." },
      { en: "Lines 27-31: The second query joins books to book_tags to tags, so Earthsea appears twice, once per tag. Row multiplication is correct here, but it would corrupt a naive COUNT of books.", he: "שורות 27 עד 31: השאילתה השנייה מחברת books ל-book_tags ל-tags, ולכן Earthsea מופיע פעמיים, פעם לכל תגית. הכפלת השורות נכונה כאן, אבל היא הייתה משחיתה ספירה נאיבית של ספרים." },
      { en: "Lines 5 and 10-11: In SQLite, foreign key enforcement is off unless you run PRAGMA foreign_keys = ON on each connection. PostgreSQL always enforces declared foreign keys.", he: "שורות 5 ו־10 עד 11: ב-SQLite, אכיפת מפתחות זרים כבויה אלא אם מריצים PRAGMA foreign_keys = ON בכל חיבור. PostgreSQL תמיד אוכף מפתחות זרים מוצהרים." }
    ]
  },
  {
    id: "indexes-explain",
    title: { en: "Indexes: how a B-tree speeds reads and taxes writes", he: "אינדקסים: איך B-tree מאיץ קריאות וממסה כתיבות" },
    level: "advanced",
    description: {
      en: "Without an index, finding one row by email means scanning the whole table row by row, which is fine for a hundred rows and painful for ten million. An index is a separate sorted structure, usually a B-tree, that maps column values to row locations, so the database can binary-search its way down in about log2(n) steps instead of reading everything. EXPLAIN QUERY PLAN in SQLite, or EXPLAIN in PostgreSQL, shows the plan the database chose: SCAN means reading every row, SEARCH USING INDEX means jumping straight to matches. The price is paid on writes: every INSERT, UPDATE or DELETE must also maintain each index on the table, and indexes consume disk and memory, so indexing every column makes writes slow and storage fat. Index the columns you filter and join on often, especially foreign keys and lookup fields like email, and beware that wrapping a column in a function, like WHERE LOWER(email) = ..., can prevent index use unless the index matches that expression. Measure with EXPLAIN before and after instead of guessing, because the query planner sometimes rightly ignores an index when most of the table matches anyway.",
      he: "בלי אינדקס, מציאת שורה אחת לפי אימייל פירושה סריקת כל הטבלה שורה אחרי שורה, מה שסביר למאה שורות וכואב לעשרה מיליון. אינדקס הוא מבנה ממוין נפרד, בדרך כלל B-tree, שממפה ערכי עמודה למיקומי שורות, כך שמסד הנתונים יכול לחפש בינארית בדרכו למטה בכ-log2(n) צעדים במקום לקרוא הכול. הפקודה EXPLAIN QUERY PLAN ב-SQLite, או EXPLAIN ב-PostgreSQL, מראה את התוכנית שמסד הנתונים בחר: SCAN פירושו קריאת כל שורה, SEARCH USING INDEX פירושו קפיצה ישר להתאמות. המחיר משולם בכתיבות: כל INSERT, UPDATE או DELETE חייב גם לתחזק כל אינדקס על הטבלה, ואינדקסים צורכים דיסק וזיכרון, ולכן אינדוקס כל עמודה הופך כתיבות לאיטיות ואת האחסון לשמן. אינדקסו את העמודות שאתם מסננים ומחברים לפיהן לעיתים קרובות, במיוחד מפתחות זרים ושדות חיפוש כמו email, והיזהרו שעטיפת עמודה בפונקציה, כמו WHERE LOWER(email) = ..., יכולה למנוע שימוש באינדקס אלא אם האינדקס תואם את הביטוי. מדדו עם EXPLAIN לפני ואחרי במקום לנחש, כי מתכנן השאילתות לפעמים בצדק מתעלם מאינדקס כשרוב הטבלה ממילא מתאימה."
    },
    language: "Python",
    code: `import sqlite3

conn = sqlite3.connect(":memory:")
cur = conn.cursor()
cur.execute("CREATE TABLE users (id INTEGER PRIMARY KEY, email TEXT, name TEXT)")
cur.executemany("INSERT INTO users (email, name) VALUES (?, ?)",
                [("user" + str(i) + "@example.com", "User " + str(i))
                 for i in range(10000)])
conn.commit()

# EXPLAIN QUERY PLAN shows HOW SQLite will find the rows.
# SCAN = read every row. SEARCH ... USING INDEX = jump straight to matches.
print("before index:")
for row in cur.execute(
        "EXPLAIN QUERY PLAN SELECT name FROM users WHERE email = ?",
        ("user9999@example.com",)):
    print(" ", row[3])

# An index is a sorted B-tree: email -> row id. Lookup costs about log2(n)
# steps instead of n, but every INSERT/UPDATE must also update the index.
cur.execute("CREATE INDEX idx_users_email ON users (email)")
conn.commit()

print("after index:")
for row in cur.execute(
        "EXPLAIN QUERY PLAN SELECT name FROM users WHERE email = ?",
        ("user9999@example.com",)):
    print(" ", row[3])

print(cur.execute("SELECT name FROM users WHERE email = ?",
                  ("user9999@example.com",)).fetchone())
conn.close()`,
    output: `before index:
  SCAN users
after index:
  SEARCH users USING INDEX idx_users_email (email=?)
('User 9999',)`,
    exercise: {
      en: "Extend the example: add a city column with only five distinct values across 10000 users, create an index on city, and check EXPLAIN QUERY PLAN for a query filtering by one city. Explain why the planner may still scan, and name two columns in a typical orders table that deserve indexes and one that does not.",
      he: "הרחיבו את הדוגמה: הוסיפו עמודת city עם חמישה ערכים נפרדים בלבד בין 10000 משתמשים, צרו אינדקס על city, ובדקו את EXPLAIN QUERY PLAN לשאילתה שמסננת לפי עיר אחת. הסבירו למה המתכנן עדיין עלול לסרוק, וציינו שתי עמודות בטבלת orders טיפוסית שראויות לאינדקס ואחת שלא."
    },
    steps: [
      { en: "Lines 6-8 and 14-17: The table holds 10000 users, so a SCAN reads up to 10000 rows to find one email. The result is correct either way; only the cost changes.", he: "שורות 6 עד 8 ו־14 עד 17: הטבלה מחזיקה 10000 משתמשים, ולכן SCAN קורא עד 10000 שורות כדי למצוא אימייל אחד. התוצאה נכונה בשני המקרים; רק העלות משתנה." },
      { en: "Lines 17 and 28: row[3] is the human-readable detail column of EXPLAIN QUERY PLAN. SCAN users before, SEARCH users USING INDEX after: that one word is the whole lesson.", he: "שורות 17 ו־28: האיבר row[3] הוא עמודת הפירוט הקריאה של EXPLAIN QUERY PLAN. לפני כן SCAN users, אחר כך SEARCH users USING INDEX: המילה האחת הזו היא כל השיעור." },
      { en: "Lines 19-21: A B-tree keeps emails sorted in balanced pages, so each comparison discards roughly half the remaining candidates, like searching a dictionary.", he: "שורות 19 עד 21: מבנה B-tree שומר אימיילים ממוינים בדפים מאוזנים, ולכן כל השוואה זורקת בערך חצי מהמועמדים הנותרים, כמו חיפוש במילון." },
      { en: "Line 21: CREATE INDEX builds the structure once from existing rows, then the database maintains it automatically on every later write. You never update it by hand.", he: "שורה 21: הפקודה CREATE INDEX בונה את המבנה פעם אחת מהשורות הקיימות, ואז מסד הנתונים מתחזק אותו אוטומטית בכל כתיבה מאוחרת. לעולם לא מעדכנים אותו ביד." },
      { en: "Line 5: The primary key and UNIQUE columns already have indexes behind the scenes, which is why lookups by id are fast without extra work.", he: "שורה 5: למפתח הראשי ולעמודות UNIQUE כבר יש אינדקסים מאחורי הקלעים, ולכן חיפושים לפי id מהירים בלי עבודה נוספת." },
      { en: "Line 21: A multi-column index on (customer_id, created_at) serves filters on customer alone or customer plus date, but not date alone. Column order in the index matters.", he: "שורה 21: אינדקס רב עמודות על (customer_id, created_at) משרת סינונים על לקוח לבד או לקוח פלוס תאריך, אבל לא תאריך לבד. סדר העמודות באינדקס חשוב." }
    ]
  },
  {
    id: "transactions-acid",
    title: { en: "Transactions and ACID: all or nothing, even on crashes", he: "טרנזקציות ו-ACID: הכול או כלום, גם בקריסות" },
    level: "advanced",
    description: {
      en: "A transaction groups several statements into one unit that either commits completely or rolls back completely, so a money transfer can never debit one account without crediting the other, even if the program crashes in between. The guarantees are summed up as ACID: Atomicity means all or nothing, Consistency means constraints hold before and after, Isolation means concurrent transactions do not see each other's half-finished work, and Durability means a committed transaction survives a power failure. Isolation comes in levels, from READ COMMITTED up to SERIALIZABLE, trading speed against anomalies like reading a balance that another transaction is about to change; PostgreSQL defaults to READ COMMITTED, and SQLite effectively serializes writers. The everyday traps are forgetting to commit, leaving a transaction open and locking others out, and doing slow work like network calls inside a transaction while holding locks. Keep transactions short, decide the rollback path before you write the happy path, and let the database, not application hope, keep the books balanced.",
      he: "טרנזקציה מקבצת כמה פקודות ליחידה אחת שמתבצעת במלואה ב-commit או מתבטלת במלואה ב-rollback, כך שהעברת כסף לעולם לא יכולה לחייב חשבון אחד בלי לזכות את האחר, גם אם התוכנית קורסת באמצע. הערבויות מסוכמות כ-ACID: אטומיות (Atomicity) פירושה הכול או כלום, עקביות (Consistency) פירושה שהאילוצים מתקיימים לפני ואחרי, בידוד (Isolation) פירושה שטרנזקציות מקביליות אינן רואות את העבודה החצי גמורה זו של זו, ועמידות (Durability) פירושה שטרנזקציה שבוצעה שורדת הפסקת חשמל. הבידוד מגיע ברמות, מ-READ COMMITTED ועד SERIALIZABLE, ומחליף מהירות מול אנומליות כמו קריאת יתרה שטרנזקציה אחרת עומדת לשנות; PostgreSQL ברירת המחדל שלו היא READ COMMITTED, ו-SQLite למעשה מסדר כותבים בטור. המלכודות היומיומיות הן לשכוח commit, להשאיר טרנזקציה פתוחה ולנעול אחרים בחוץ, ולעשות עבודה איטית כמו קריאות רשת בתוך טרנזקציה תוך החזקת מנעולים. שמרו טרנזקציות קצרות, החליטו על נתיב ה-rollback לפני שאתם כותבים את הנתיב השמח, ותנו למסד הנתונים, לא לתקוות האפליקציה, לשמור על הספרים מאוזנים."
    },
    language: "Python",
    code: `import sqlite3

conn = sqlite3.connect(":memory:")
cur = conn.cursor()
cur.execute("CREATE TABLE accounts (id INTEGER PRIMARY KEY, owner TEXT, balance INTEGER)")
cur.executemany("INSERT INTO accounts VALUES (?, ?, ?)",
                [(1, "Noa", 500), (2, "Omer", 200)])
conn.commit()

def balances():
    return cur.execute("SELECT owner, balance FROM accounts ORDER BY id").fetchall()

# A transaction groups statements into one all-or-nothing unit.
# Transfer 700 from Noa: debit succeeds, then we notice she lacks funds.
cur.execute("BEGIN")
cur.execute("UPDATE accounts SET balance = balance - 700 WHERE id = 1")
cur.execute("UPDATE accounts SET balance = balance + 700 WHERE id = 2")
if cur.execute("SELECT balance FROM accounts WHERE id = 1").fetchone()[0] < 0:
    conn.rollback()   # undo BOTH updates, as if nothing happened
    print("rolled back, insufficient funds")
print("after rollback:", balances())

# A valid transfer of 150: COMMIT makes both updates permanent together.
cur.execute("BEGIN")
cur.execute("UPDATE accounts SET balance = balance - 150 WHERE id = 1")
cur.execute("UPDATE accounts SET balance = balance + 150 WHERE id = 2")
conn.commit()
print("after commit:  ", balances())
conn.close()`,
    output: `rolled back, insufficient funds
after rollback: [('Noa', 500), ('Omer', 200)]
after commit:   [('Noa', 350), ('Omer', 350)]`,
    exercise: {
      en: "Rewrite the transfer as a function transfer(src, dst, amount) that checks the source balance inside the transaction and rolls back on insufficient funds or on any exception. Test it with a valid transfer, an overdraft attempt, and a transfer to a non-existent account, printing balances after each.",
      he: "שכתבו את ההעברה כפונקציה transfer(src, dst, amount) שבודקת את יתרת המקור בתוך הטרנזקציה ומבצעת rollback במשיכת יתר או בכל חריגה. בדקו אותה עם העברה תקינה, ניסיון משיכת יתר, והעברה לחשבון שלא קיים, והדפיסו יתרות אחרי כל אחת."
    },
    steps: [
      { en: "Lines 15 and 24: BEGIN opens the transaction explicitly. In Python's sqlite3, plain INSERT and UPDATE also open one implicitly, which is why commit() mattered in earlier lessons.", he: "שורות 15 ו־24: הפקודה BEGIN פותחת את הטרנזקציה במפורש. ב-sqlite3 של Python, גם INSERT ו-UPDATE רגילים פותחים אחת במשתמע, ולכן commit() היה חשוב בשיעורים קודמים." },
      { en: "Lines 16-18: Inside the transaction, this connection sees its own uncommitted changes, including the negative balance, while other connections still see the old committed state. That is isolation.", he: "שורות 16 עד 18: בתוך הטרנזקציה, החיבור הזה רואה את השינויים הלא מבוצעים שלו, כולל היתרה השלילית, בעוד חיבורים אחרים עדיין רואים את המצב הישן המבוצע. זהו בידוד." },
      { en: "Lines 19 and 21: rollback() undoes both updates at once, restoring 500 and 200. There is no moment where the money exists twice or not at all.", he: "שורות 19 ו־21: הקריאה rollback() מבטלת את שני העדכונים בבת אחת ומחזירה 500 ו-200. אין רגע שבו הכסף קיים פעמיים או בכלל לא." },
      { en: "Lines 25-27: commit() publishes both updates together and, on a real file database, forces them to disk so a crash afterwards cannot lose them. That is durability.", he: "שורות 25 עד 27: הקריאה commit() מפרסמת את שני העדכונים יחד, ובמסד נתונים אמיתי בקובץ כופה אותם לדיסק כך שקריסה אחר כך לא יכולה לאבד אותם. זו עמידות." },
      { en: "Lines 5 and 16: A CHECK (balance >= 0) constraint would have rejected the debit immediately. Constraints plus transactions together are stronger than either alone.", he: "שורות 5 ו־16: אילוץ CHECK (balance >= 0) היה דוחה את החיוב מיד. אילוצים וטרנזקציות יחד חזקים יותר מכל אחד לבדו." },
      { en: "Lines 15-21 and 24-27: Keep transactions short: every second one stays open, other writers may wait on its locks. Never wait for user input or a network call mid-transaction.", he: "שורות 15 עד 21 ו־24 עד 27: שמרו טרנזקציות קצרות: כל שנייה שאחת נשארת פתוחה, כותבים אחרים עלולים לחכות על המנעולים שלה. לעולם אל תחכו לקלט משתמש או לקריאת רשת באמצע טרנזקציה." }
    ]
  },
  {
    id: "normalization",
    title: { en: "Normalization: 1NF, 2NF, 3NF, and when to break the rules", he: "נרמול: 1NF, 2NF, 3NF, ומתי דווקא לשבור את הכללים" },
    level: "advanced",
    description: {
      en: "Normalization is the discipline of storing each fact exactly once, so updates cannot leave contradictory copies behind. First normal form (1NF) demands atomic values: no comma-separated lists or repeating column groups like phone1, phone2, phone3 in one row. Second normal form (2NF) says every non-key column must depend on the whole primary key, which matters with composite keys: in an order-items table, the product name depends only on product_id, so it belongs in products, not repeated on every line. Third normal form (3NF) removes transitive dependencies: the customer's city depends on the customer, not on the order, so it lives in customers and is reached through a join. Skipping this creates update anomalies, where changing a city means hunting down hundreds of copied rows and missing one corrupts reports. Deliberate denormalization still has its place: caching a computed total on the order, or duplicating a product name on an invoice line so history survives later renames, trades storage and update care for speed or correctness of the past. Normalize by default, denormalize on purpose, and document why.",
      he: "נרמול הוא המשמעת של שמירת כל עובדה בדיוק פעם אחת, כדי שעדכונים לא יוכלו להשאיר עותקים סותרים מאחור. הצורה הנורמלית הראשונה (1NF) דורשת ערכים אטומיים: בלי רשימות מופרדות בפסיקים או קבוצות עמודות חוזרות כמו phone1, phone2, phone3 בשורה אחת. הצורה הנורמלית השנייה (2NF) אומרת שכל עמודה שאינה מפתח חייבת להיות תלויה במפתח הראשי כולו, מה שחשוב במפתחות מורכבים: בטבלת פריטי הזמנה, שם המוצר תלוי רק ב-product_id, ולכן הוא שייך ל-products, לא חוזר בכל שורה. הצורה הנורמלית השלישית (3NF) מסירה תלויות טרנזיטיביות: עיר הלקוח תלויה בלקוח, לא בהזמנה, ולכן היא חיה ב-customers ומגיעים אליה דרך join. דילוג על כך יוצר אנומליות עדכון, שבהן שינוי עיר פירושו לצוד מאות שורות מועתקות, ופספוס אחת משחית דוחות. לנרמול הפוך מכוון (denormalization) עדיין יש מקום: שמירת סכום מחושב על ההזמנה, או שכפול שם מוצר בשורת חשבונית כדי שההיסטוריה תשרוד שינויי שם מאוחרים, מחליפים אחסון וזהירות בעדכון תמורת מהירות או נכונות של העבר. נרמלו כברירת מחדל, שברו נרמול בכוונה, ותעדו למה."
    },
    language: "SQL",
    code: `-- BAD design (one wide table) would repeat customer city and product
-- name/price on every order line: change a city, update hundreds of rows.
-- Normalized design: each fact lives in exactly one table.
CREATE TABLE customers (id INTEGER PRIMARY KEY, name TEXT, city TEXT);
CREATE TABLE products  (id INTEGER PRIMARY KEY, name TEXT, price REAL);
CREATE TABLE orders (
    id INTEGER PRIMARY KEY,
    customer_id INTEGER REFERENCES customers(id)
);
-- qty depends on the whole key (order + product): that is 2NF satisfied.
CREATE TABLE order_items (
    order_id   INTEGER REFERENCES orders(id),
    product_id INTEGER REFERENCES products(id),
    qty        INTEGER,
    PRIMARY KEY (order_id, product_id)
);
INSERT INTO customers VALUES (1,'Noa','Haifa'), (2,'Omer','Eilat');
INSERT INTO products  VALUES (1,'Keyboard',150), (2,'Mouse',60);
INSERT INTO orders    VALUES (1,1), (2,2);
INSERT INTO order_items VALUES (1,1,1), (1,2,2), (2,2,1);

-- Joins rebuild the full picture at read time; nothing is stored twice.
SELECT o.id AS order_id, c.name AS customer, c.city,
       p.name AS product, oi.qty, p.price * oi.qty AS line_total
FROM orders o
JOIN customers   c  ON c.id = o.customer_id
JOIN order_items oi ON oi.order_id = o.id
JOIN products    p  ON p.id = oi.product_id
ORDER BY o.id, p.id;`,
    output: `order_id | customer | city | product | qty | line_total
1 | Noa | Haifa | Keyboard | 1 | 150.0
1 | Noa | Haifa | Mouse | 2 | 120.0
2 | Omer | Eilat | Mouse | 1 | 60.0`,
    exercise: {
      en: "Take a messy spreadsheet design for a library: loan_id, member_name, member_email, book_title, book_author, loan_date, all in one table. Split it into normalized tables, name the primary and foreign keys, and write the join that reconstructs the original view. Then give one fact you might deliberately duplicate and why.",
      he: "קחו עיצוב גיליון מבולגן לספרייה: loan_id, member_name, member_email, book_title, book_author, loan_date, הכול בטבלה אחת. פצלו אותו לטבלאות מנורמלות, ציינו את המפתחות הראשיים והזרים, וכתבו את ה-join שמשחזר את התצוגה המקורית. אז תנו עובדה אחת שאולי תשכפלו בכוונה ולמה."
    },
    steps: [
      { en: "Line 4: city appears once per customer in customers, not once per order line. Moving Noa to another city is a single UPDATE, with no copies to miss.", he: "שורה 4: העיר מופיעה פעם אחת לכל לקוח ב-customers, לא פעם לכל שורת הזמנה. העברת נועה לעיר אחרת היא UPDATE אחד, בלי עותקים לפספס." },
      { en: "Lines 11-16, 24 and 28: order_items stores only ids and qty. Product name and price are looked up through the join, so a price change applies everywhere consistently.", he: "שורות 11 עד 16, 24 ו־28: הטבלה order_items שומרת רק מזהים ו-qty. שם המוצר ומחירו נשלפים דרך ה-join, ולכן שינוי מחיר חל בכל מקום בעקביות." },
      { en: "Lines 11-15: qty genuinely depends on both order_id and product_id together: the same product appears with different quantities in different orders. That is exactly what 2NF asks for.", he: "שורות 11 עד 15: הערך qty באמת תלוי גם ב-order_id וגם ב-product_id יחד: אותו מוצר מופיע בכמויות שונות בהזמנות שונות. זה בדיוק מה ש-2NF מבקש." },
      { en: "Lines 26-28: The three joins walk orders to customers, to items, to products. Read performance is recovered with indexes on the foreign keys, not by duplicating data.", he: "שורות 26 עד 28: שלושת ה-joins הולכים מהזמנות ללקוחות, לפריטים, למוצרים. ביצועי קריאה מוחזרים עם אינדקסים על המפתחות הזרים, לא על ידי שכפול נתונים." },
      { en: "Line 24: line_total is computed in the SELECT, not stored. Storing it too would be denormalization: faster reports, but now two places must agree forever.", he: "שורה 24: הערך line_total מחושב ב-SELECT, לא נשמר. שמירתו גם כן הייתה נרמול הפוך: דוחות מהירים יותר, אבל עכשיו שני מקומות חייבים להסכים לנצח." },
      { en: "Lines 1-29: A good test for any column: if this fact changes, how many rows must I touch? In a normalized schema the answer is one.", he: "שורות 1 עד 29: מבחן טוב לכל עמודה: אם העובדה הזו משתנה, בכמה שורות אני חייב לגעת? בסכמה מנורמלת התשובה היא אחת." }
    ]
  },
  {
    id: "python-sqlite-jdbc-pool",
    title: { en: "Connecting from code: sqlite3, parameters vs injection, JDBC and pools", he: "חיבור מהקוד: sqlite3, פרמטרים מול injection, JDBC ו-pool" },
    level: "expert",
    description: {
      en: "Application code should never paste user input into SQL text, because an attacker can close the quote and append their own logic, the classic SQL injection that has emptied real databases. Parameterized queries solve this structurally: the SQL with ? placeholders is sent separately from the values, so the database treats every value as data, never as code, and the attack string in the example simply matches no user. Python's sqlite3 uses ? placeholders, PostgreSQL drivers often use %s, and Java's JDBC uses PreparedStatement with the same ? idea, so the habit transfers across languages. Opening a database connection is expensive, involving sockets, authentication and session setup, which is why servers keep a connection pool, such as HikariCP in Java, holding a small set of ready connections that requests borrow and return. Pool size is a real tuning knob: too small and requests queue, too large and the database drowns in connections, and a leaked connection that is never returned slowly strangles the whole application. Use context managers or try-with-resources so connections and transactions close even when exceptions fly.",
      he: "קוד אפליקציה לעולם לא צריך להדביק קלט משתמש לתוך טקסט SQL, כי תוקף יכול לסגור את המרכאות ולהוסיף לוגיקה משלו, ה-SQL injection הקלאסי שרוקן מסדי נתונים אמיתיים. שאילתות עם פרמטרים פותרות זאת מבנית: ה-SQL עם סימני שאלה נשלח בנפרד מהערכים, ולכן מסד הנתונים מתייחס לכל ערך כנתונים, לעולם לא כקוד, ומחרוזת התקיפה בדוגמה פשוט לא תואמת שום משתמש. המודול sqlite3 של Python משתמש בסימני שאלה, דרייברים של PostgreSQL משתמשים לעיתים קרובות ב-%s, וה-JDBC של Java משתמש ב-PreparedStatement עם אותו רעיון של סימן שאלה, ולכן ההרגל עובר בין שפות. פתיחת חיבור למסד נתונים יקרה, וכוללת sockets, אימות והקמת session, ולכן שרתים מחזיקים connection pool, כמו HikariCP ב-Java, שמחזיק סט קטן של חיבורים מוכנים שבקשות שואלות ומחזירות. גודל ה-pool הוא כפתור כוונון אמיתי: קטן מדי ובקשות עומדות בתור, גדול מדי ומסד הנתונים טובע בחיבורים, וחיבור שדלף ולא הוחזר חונק לאט את כל האפליקציה. השתמשו ב-context managers או ב-try-with-resources כדי שחיבורים וטרנזקציות ייסגרו גם כשחריגות עפות."
    },
    language: "Python",
    code: `import sqlite3

conn = sqlite3.connect(":memory:")
conn.row_factory = sqlite3.Row   # rows behave like dicts: row["name"]
cur = conn.cursor()
cur.execute("CREATE TABLE users (id INTEGER PRIMARY KEY, name TEXT, role TEXT)")
cur.executemany("INSERT INTO users (name, role) VALUES (?, ?)",
                [("Noa", "admin"), ("Omer", "viewer")])
conn.commit()

def find_user(name):
    # The ? is a placeholder. The value travels separately from the SQL text,
    # so it can NEVER change the meaning of the query. This is the defense
    # against SQL injection. Never build SQL with f-strings or + name +.
    return cur.execute(
        "SELECT id, name, role FROM users WHERE name = ?", (name,)
    ).fetchall()

print([dict(r) for r in find_user("Noa")])

# Classic injection attempt: with string building this would return all rows.
attack = "Noa' OR '1'='1"
print("attack result:", [dict(r) for r in find_user(attack)])

# Java JDBC does the same thing with PreparedStatement and ? placeholders.
# Servers also keep a connection pool (for example HikariCP): a small set of
# ready connections reused by many requests, instead of opening a new
# connection, an expensive handshake, for every single query.
conn.close()`,
    output: `[{'id': 1, 'name': 'Noa', 'role': 'admin'}]
attack result: []`,
    exercise: {
      en: "Write a login check function that takes username and password, stores passwords only with a slow salted hash such as hashlib.pbkdf2_hmac with a random salt from secrets, never plain SHA-256, and queries with two ? placeholders. Prove that the injection string from the lesson cannot log in as Noa, and sketch in comments how the same code looks with a Java PreparedStatement inside try-with-resources.",
      he: "כתבו פונקציית בדיקת התחברות שמקבלת שם משתמש וסיסמה, שומרת סיסמאות רק עם hash איטי ומלח אקראי, למשל hashlib.pbkdf2_hmac עם מלח מ-secrets, ולעולם לא SHA-256 רגיל, ושואלת עם שני סימני שאלה. הוכיחו שמחרוזת ה-injection מהשיעור לא יכולה להתחבר כנועה, ושרטטו בהערות איך אותו קוד נראה עם PreparedStatement של Java בתוך try-with-resources."
    },
    steps: [
      { en: "Lines 4, 19 and 23: row_factory = sqlite3.Row makes rows accessible by column name, and dict(r) turns one into a plain dictionary for printing or JSON.", he: "שורות 4, 19 ו־23: ההגדרה row_factory = sqlite3.Row הופכת שורות לנגישות לפי שם עמודה, ו-dict(r) הופך אחת מהן למילון רגיל להדפסה או ל-JSON." },
      { en: "Line 16: The tuple (name,) is the parameter list. The trailing comma matters: (name) is just a string in parentheses, (name,) is a one-element tuple.", he: "שורה 16: ה-tuple בשם (name,) הוא רשימת הפרמטרים. הפסיק בסוף חשוב: (name) הוא רק מחרוזת בסוגריים, (name,) הוא tuple עם איבר אחד." },
      { en: "Lines 16 and 22-23: The attack string is searched literally as a username containing quotes and OR. No such user exists, so the result is an empty list, exactly as it should be.", he: "שורות 16 ו־22 עד 23: מחרוזת התקיפה מחופשת מילולית כשם משתמש שמכיל מרכאות ו-OR. משתמש כזה לא קיים, ולכן התוצאה היא רשימה ריקה, בדיוק כפי שצריך." },
      { en: "Line 16: Placeholders work for values, not for table or column names. If a sort column must come from user choice, validate it against a fixed allow-list in code.", he: "שורה 16: סימני שאלה עובדים לערכים, לא לשמות טבלאות או עמודות. אם עמודת מיון חייבת לבוא מבחירת משתמש, אמתו אותה מול רשימת היתר קבועה בקוד." },
      { en: "Line 25: In Java, PreparedStatement ps = conn.prepareStatement(sql) followed by ps.setString(1, name) is the identical pattern, with indexes starting at 1.", he: "שורה 25: ב-Java, הביטוי PreparedStatement ps = conn.prepareStatement(sql) ואחריו ps.setString(1, name) הוא בדיוק אותו דפוס, עם אינדקסים שמתחילים מ-1." },
      { en: "Lines 26-28: A connection pool lends connections to requests and takes them back. Returning a connection to the pool is not closing it, which is why pools make per-request database access cheap.", he: "שורות 26 עד 28: Connection pool משאיל חיבורים לבקשות ולוקח אותם בחזרה. החזרת חיבור ל-pool אינה סגירתו, ולכן pools הופכים גישה למסד נתונים לכל בקשה לזולה." },
      { en: "Line 29: Always close what you open, ideally with with-blocks in Python or try-with-resources in Java, so an exception cannot leak connections until the pool runs dry.", he: "שורה 29: תמיד סגרו את מה שפתחתם, רצוי עם בלוקי with ב-Python או try-with-resources ב-Java, כדי שחריגה לא תוכל להדליף חיבורים עד שה-pool מתייבש." }
    ]
  },
];

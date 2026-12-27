import type { TrackLesson } from "./track";

export const databasesTrack: TrackLesson[] = [
  {
    id: "why-databases",
    title: { en: "Why a database: tables, rows, columns and the primary key", he: "למה מסד נתונים: טבלאות, שורות, עמודות ומפתח ראשי" },
    level: "intermediate",
    description: {
      en: "A database is a system for storing data so that it survives after the program stops, can be searched and filtered quickly, and stays consistent, meaning correct and non-contradictory, even when several programs or users touch it at the same time. The naive alternatives fail at exactly these points. A Python list or dict lives only in memory and vanishes on restart. A text file or a pile of JSON files persists, but searching means reading and parsing everything yourself, two writers at once can corrupt each other, and nothing stops a buggy program from saving nonsense, like a user with no email or a negative age. A database solves all three: it stores data on disk in an organized way, answers questions with a query language, and enforces rules you declare. The most common kind is the relational database, which organizes data into tables. A table is one kind of thing, like users or orders, similar to a spreadsheet sheet. Each row is one instance, one specific user. Each column is one attribute, one property like name or email, with a declared type, such as TEXT for strings or INTEGER for whole numbers, and the database checks values against those types and rules. The set of table definitions is called the schema, the blueprint of your data. Every table needs a primary key: a column, usually named id, whose value is unique for every row and never empty. It exists because other data needs a stable way to point at exactly one row. Names repeat and change; the id never does, so references stay correct. The special value NULL means 'no value here', unknown or not applicable, and it is different from zero or an empty string. SQL, pronounced 'sequel' or spelled out, is the language used to define tables and ask questions: CREATE TABLE defines, INSERT adds rows, SELECT reads them back. This track uses SQLite, a database library that runs inside your program and keeps everything in a single file, or even only in memory for tests, which makes it perfect for learning, apps and small sites. The larger alternative is PostgreSQL, a separate server process that many clients connect to over the network, with user accounts, permissions and far better handling of many simultaneous writers. The SQL you learn here is nearly identical in both, so the concepts transfer. Start with SQLite; move to a server database when many users must write at once or the data outgrows one machine. Do not reach for a database for tiny temporary data inside one program run, where a list or dict is simpler.",
      he: "מסד נתונים הוא מערכת לשמירת נתונים כך שהם שורדים אחרי שהתוכנית עוצרת, אפשר לחפש ולסנן בהם מהר, והם נשארים עקביים, כלומר נכונים ולא סותרים, גם כשכמה תוכניות או משתמשים נוגעים בהם באותו זמן. החלופות הנאיביות נכשלות בדיוק בנקודות האלה. רשימה או dict ב-Python חיים רק בזיכרון ונעלמים בהפעלה מחדש. קובץ טקסט או ערימת קבצי JSON נשמרים, אבל חיפוש פירושו קריאה ופענוח של הכול בעצמכם, שני כותבים בבת אחת יכולים להשחית זה את זה, ושום דבר לא עוצר תוכנית באגית מלשמור שטויות, כמו משתמש בלי אימייל או גיל שלילי. מסד נתונים פותר את שלושתם: הוא שומר נתונים על דיסק בצורה מאורגנת, עונה על שאלות בשפת שאילתות, ואוכף כללים שאתם מצהירים. הסוג הנפוץ ביותר הוא מסד נתונים רלציוני, שמארגן נתונים בטבלאות. טבלה היא סוג אחד של דבר, כמו משתמשים או הזמנות, בדומה לגיליון בגיליון אלקטרוני. כל שורה היא מופע אחד, משתמש מסוים אחד. כל עמודה היא תכונה אחת, מאפיין אחד כמו שם או אימייל, עם טיפוס מוצהר, כמו TEXT למחרוזות או INTEGER למספרים שלמים, ומסד הנתונים בודק ערכים מול הטיפוסים והכללים האלה. סט הגדרות הטבלאות נקרא סכמה (schema), שרטוט הנתונים שלכם. כל טבלה צריכה מפתח ראשי (primary key): עמודה, בדרך כלל בשם id, שהערך שלה ייחודי לכל שורה ולעולם לא ריק. הוא קיים כי נתונים אחרים צריכים דרך יציבה להצביע בדיוק על שורה אחת. שמות חוזרים ומשתנים; ה-id לעולם לא, ולכן ההפניות נשארות נכונות. הערך המיוחד NULL פירושו 'אין כאן ערך', לא ידוע או לא רלוונטי, והוא שונה מאפס או ממחרוזת ריקה. SQL, שמבוטא 'סיקוול' או באיות מלא, הוא השפה שמשמשת להגדיר טבלאות ולשאול שאלות: CREATE TABLE מגדיר, INSERT מוסיף שורות, SELECT קורא אותן בחזרה. המסלול הזה משתמש ב-SQLite, ספריית מסד נתונים שרצה בתוך התוכנית שלכם ושומרת הכול בקובץ יחיד, או אפילו רק בזיכרון לבדיקות, מה שהופך אותה למושלמת ללמידה, לאפליקציות ולאתרים קטנים. החלופה הגדולה יותר היא PostgreSQL, תהליך שרת נפרד שהרבה לקוחות מתחברים אליו ברשת, עם חשבונות משתמשים, הרשאות וטיפול טוב בהרבה בהרבה כותבים בו זמנית. ה-SQL שתלמדו כאן כמעט זהה בשניהם, ולכן המושגים עוברים. התחילו עם SQLite; עברו למסד נתונים שרת כשמשתמשים רבים חייבים לכתוב בבת אחת או כשהנתונים גדלים מעבר למכונה אחת. אל תפנו למסד נתונים לנתונים זמניים זעירים בתוך הרצת תוכנית אחת, שם רשימה או dict פשוטים יותר."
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
      { en: "Line 1: sqlite3 is Python's built-in module for SQLite. No installation and no server are needed; importing it gives your program a full relational database.", he: "שורה 1: המודול sqlite3 הוא המודול המובנה של Python ל-SQLite. לא צריך התקנה ולא שרת; הייבוא שלו נותן לתוכנית שלכם מסד נתונים רלציוני מלא." },
      { en: "Lines 3-4: The comments contrast the two worlds: SQLite inside your program, one file or memory only, versus PostgreSQL as a separate server process. The SQL in this track works in both, so you are learning the language, not just one tool.", he: "שורות 3 עד 4: ההערות מנגידות את שני העולמות: SQLite בתוך התוכנית שלכם, קובץ אחד או רק זיכרון, מול PostgreSQL כתהליך שרת נפרד. ה-SQL במסלול הזה עובד בשניהם, ולכן אתם לומדים את השפה, לא רק כלי אחד." },
      { en: "Line 5: connect(':memory:') creates a throwaway database in RAM that disappears when the program ends, ideal for lessons and tests. Passing a filename like 'app.db' instead creates or opens a real persistent file, with identical code afterwards.", he: "שורה 5: הקריאה connect(':memory:') יוצרת מסד נתונים זמני בזיכרון שנעלם כשהתוכנית מסתיימת, אידיאלי לשיעורים ובדיקות. העברת שם קובץ כמו 'app.db' במקום יוצרת או פותחת קובץ אמיתי וקבוע, עם קוד זהה אחר כך." },
      { en: "Line 6: A cursor is the object through which you send SQL statements and read results. The connection represents the database session; the cursor does the talking. One connection can have several cursors.", he: "שורה 6: Cursor הוא האובייקט שדרכו שולחים פקודות SQL וקוראים תוצאות. החיבור מייצג את הפגישה עם מסד הנתונים; ה-cursor עושה את הדיבור. לחיבור אחד יכולים להיות כמה cursors." },
      { en: "Lines 8-9: The comments introduce the table idea and the primary key before the code. Keep them in mind while reading the CREATE TABLE: each column line will declare a name, a type, and rules.", he: "שורות 8 עד 9: ההערות מציגות את רעיון הטבלה והמפתח הראשי לפני הקוד. שמרו אותם בראש בזמן קריאת CREATE TABLE: כל שורת עמודה תצהיר שם, טיפוס וכללים." },
      { en: "Lines 10-17: cur.execute sends one SQL statement. The triple-quoted string lets the SQL span several readable lines. CREATE TABLE users begins defining a table named users; the parenthesized list that follows is its columns.", he: "שורות 10 עד 17: הקריאה cur.execute שולחת פקודת SQL אחת. המחרוזת המשולשת מאפשרת ל-SQL להתפרס על כמה שורות קריאות. הפקודה CREATE TABLE users מתחילה להגדיר טבלה בשם users; הרשימה בסוגריים שאחריה היא העמודות שלה." },
      { en: "Line 12: id INTEGER PRIMARY KEY declares the primary key. In SQLite this specific form also makes id auto-assigned: insert a row without an id and SQLite gives it the next integer, 1, 2, 3 and so on. Uniqueness and non-emptiness are enforced by the database itself.", he: "שורה 12: ההגדרה id INTEGER PRIMARY KEY מצהירה את המפתח הראשי. ב-SQLite הצורה המסוימת הזו גם הופכת את id למוקצה אוטומטית: הכניסו שורה בלי id ו-SQLite ייתן לה את המספר השלם הבא, 1, 2, 3 וכן הלאה. ייחודיות ואי-ריקות נאכפות על ידי מסד הנתונים עצמו." },
      { en: "Line 13: name TEXT NOT NULL means the name column holds text and may never be NULL: every user must have a name. NOT NULL is a constraint, a rule the database enforces on every insert and update.", he: "שורה 13: ההגדרה name TEXT NOT NULL אומרת שעמודת השם מחזיקה טקסט ולעולם לא יכולה להיות NULL: לכל משתמש חייב להיות שם. NOT NULL הוא אילוץ (constraint), כלל שמסד הנתונים אוכף על כל הכנסה ועדכון." },
      { en: "Line 14: email TEXT NOT NULL UNIQUE adds uniqueness: no two rows may share an email, so the same person cannot register twice with one address. The database rejects a duplicate insert with an error instead of silently storing it.", he: "שורה 14: ההגדרה email TEXT NOT NULL UNIQUE מוסיפה ייחודיות: שום שתי שורות לא יכולות לחלוק אימייל, ולכן אותו אדם לא יכול להירשם פעמיים עם כתובת אחת. מסד הנתונים דוחה הכנסה כפולה בשגיאה במקום לשמור אותה בשקט." },
      { en: "Line 15: age INTEGER has no NOT NULL, so age may be NULL when unknown. Choosing which columns may be empty is part of schema design: required facts get NOT NULL, optional facts may allow NULL.", he: "שורה 15: לעמודה age INTEGER אין NOT NULL, ולכן age יכול להיות NULL כשלא ידוע. בחירת אילו עמודות יכולות להיות ריקות היא חלק מתכנון הסכמה: עובדות נדרשות מקבלות NOT NULL, עובדות אופציונליות יכולות לאפשר NULL." },
      { en: "Line 19: The comment explains that INSERT adds one row and id is omitted on purpose. The database assigns ids, so application code never invents them and never collides with itself.", he: "שורה 19: ההערה מסבירה ש-INSERT מוסיף שורה אחת ו-id מושמט בכוונה. מסד הנתונים מקצה מזהים, ולכן קוד האפליקציה לעולם לא ממציא אותם ולעולם לא מתנגש עם עצמו." },
      { en: "Lines 20-21: executemany runs the same INSERT statement once per data tuple. The three question marks are placeholders: values are sent separately from the SQL text and substituted safely by the database. This habit also prevents SQL injection, a security topic covered later in this track.", he: "שורות 20 עד 21: הפונקציה executemany מריצה את אותה פקודת INSERT פעם לכל tuple של נתונים. שלושת סימני השאלה הם מצייני מקום (placeholders): ערכים נשלחים בנפרד מטקסט ה-SQL ומוחלפים בבטחה על ידי מסד הנתונים. ההרגל הזה גם מונע SQL injection, נושא אבטחה שמכוסה בהמשך המסלול." },
      { en: "Lines 22-25: The three tuples are the rows: Noa 31, Omer 24, Maya 31. Note Noa and Maya share age 31, which is fine; only id and email must be unique. After this, ids 1, 2, 3 have been assigned in order.", he: "שורות 22 עד 25: שלושת ה-tuples הם השורות: נועה 31, עומר 24, מאיה 31. שימו לב שנועה ומאיה חולקות גיל 31, וזה בסדר; רק id ו-email חייבים להיות ייחודיים. אחרי זה, מזהים 1, 2, 3 הוקצו לפי הסדר." },
      { en: "Line 26: commit() makes the inserts permanent. Until commit, changes live in an open transaction, a unit of work that can still be rolled back; a crash before commit would lose them. Transactions get their own lesson later.", he: "שורה 26: הקריאה commit() הופכת את ההכנסות לקבועות. עד commit, שינויים חיים בתוך טרנזקציה פתוחה, יחידת עבודה שעדיין יכולה להתבטל ב-rollback; קריסה לפני commit הייתה מאבדת אותם. לטרנזקציות יש שיעור משלהן בהמשך." },
      { en: "Lines 28-29: SELECT id, name, age FROM users reads those three columns from every row, and ORDER BY id sorts the result by id ascending. Without ORDER BY, the database promises no particular order, ever, even if small tests look ordered. Each row prints as a Python tuple.", he: "שורות 28 עד 29: הפקודה SELECT id, name, age FROM users קוראת את שלוש העמודות האלה מכל שורה, ו-ORDER BY id ממיין את התוצאה לפי id עולה. בלי ORDER BY, מסד הנתונים לא מבטיח שום סדר מסוים, לעולם, גם אם בדיקות קטנות נראות מסודרות. כל שורה מודפסת כ-tuple של Python." },
      { en: "Line 31: SELECT COUNT(*) FROM users counts rows in the database and returns one row with one number. fetchone() retrieves that row, and [0] takes the number, printing rows: 3. Counting in SQL avoids hauling every row into Python just to count them.", he: "שורה 31: הפקודה SELECT COUNT(*) FROM users סופרת שורות במסד הנתונים ומחזירה שורה אחת עם מספר אחד. הקריאה fetchone() שולפת את השורה הזו, ו-[0] לוקח את המספר, ומדפיס rows: 3. ספירה ב-SQL מונעת גרירת כל שורה ל-Python רק כדי לספור אותן." },
      { en: "Line 32: conn.close() releases the connection cleanly. With ':memory:' this also destroys the database. With a file database, closing after commit leaves the data safely on disk for the next run.", he: "שורה 32: הקריאה conn.close() משחררת את החיבור בצורה נקייה. עם ':memory:' זה גם הורס את מסד הנתונים. עם מסד נתונים בקובץ, סגירה אחרי commit משאירה את הנתונים בבטחה על הדיסק להרצה הבאה." },
    ]
  },
  {
    id: "create-table-constraints",
    title: { en: "CREATE TABLE: types and constraints that guard your data", he: "CREATE TABLE: טיפוסים ואילוצים ששומרים על הנתונים" },
    level: "intermediate",
    description: {
      en: "A schema is the set of table definitions in a database, and constraints are rules declared in the schema that the database itself enforces on every insert and update. This lesson is about designing those rules so bad data cannot enter, even when application code has a bug, a script writes directly, or two writers race. The idea is defense at the last line: validation in your app is good, but the database is the final guard, and it never forgets to check. The main constraint types are these. NOT NULL forbids missing values in a column: a product must have a name. UNIQUE forbids duplicates: no two products share a SKU, where SKU means a stock-keeping unit, the product's catalog code. CHECK enforces a condition that must be true for every row, such as price >= 0 or end_date >= start_date. DEFAULT supplies a value when an insert omits the column, such as stock starting at 0, so inserts stay short and starting values stay sane. PRIMARY KEY, from the previous lesson, combines uniqueness and non-emptiness for row identity. Types matter alongside constraints: INTEGER for whole numbers, REAL for decimal numbers, TEXT for strings, and in PostgreSQL also BOOLEAN for true/false, DATE and TIMESTAMP for dates and times. SQLite is lenient about types, a behavior called type affinity: it may store text in a numeric column if you insist, while PostgreSQL rejects mismatched types strictly. Writing clean types now makes moving between them painless. Two traps deserve emphasis. First, relying only on application validation and skipping constraints works until the second writer arrives: another service, a manual fix, a race condition where two requests check 'email not taken' simultaneously and both insert. The UNIQUE constraint is what actually prevents the duplicate. Second, money in REAL columns: REAL uses binary floating point, where 0.1 + 0.2 is not exactly 0.3, and rounding errors accumulate in prices and balances. Serious systems store money as integer cents, or use a decimal type in PostgreSQL. When a constraint is violated, the database rejects the whole statement and raises an error naming the rule, in Python sqlite3.IntegrityError, leaving no partial row behind. Your code should catch that error, roll back, and translate it into a clear message for the user, rather than crashing or, worse, retrying blindly. Design each table as if buggy or hostile code will write to it, because eventually something will.",
      he: "סכמה היא סט הגדרות הטבלאות במסד נתונים, ואילוצים (constraints) הם כללים שמוצהרים בסכמה ומסד הנתונים עצמו אוכף על כל הכנסה ועדכון. השיעור הזה הוא על תכנון הכללים האלה כדי שנתונים פגומים לא יוכלו להיכנס, גם כשלקוד האפליקציה יש באג, סקריפט כותב ישירות, או שני כותבים מתחרים. הרעיון הוא הגנה בקו האחרון: ולידציה באפליקציה שלכם היא טובה, אבל מסד הנתונים הוא השומר הסופי, והוא לעולם לא שוכח לבדוק. סוגי האילוצים המרכזיים הם אלה. NOT NULL אוסר ערכים חסרים בעמודה: למוצר חייב להיות שם. UNIQUE אוסר כפילויות: שום שני מוצרים לא חולקים SKU, כאשר SKU פירושו stock-keeping unit, קוד הקטלוג של המוצר. CHECK אוכף תנאי שחייב להיות נכון לכל שורה, כמו price >= 0 או end_date >= start_date. DEFAULT מספק ערך כשהכנסה משמיטה את העמודה, כמו מלאי שמתחיל ב-0, כדי שהכנסות יישארו קצרות וערכי התחלה יישארו הגיוניים. PRIMARY KEY, מהשיעור הקודם, משלב ייחודיות ואי-ריקות לזהות שורה. גם לטיפוסים יש חשיבות לצד אילוצים: INTEGER למספרים שלמים, REAL למספרים עשרוניים, TEXT למחרוזות, וב-PostgreSQL גם BOOLEAN לאמת/שקר, DATE ו-TIMESTAMP לתאריכים וזמנים. SQLite סלחני לגבי טיפוסים, התנהגות שנקראת type affinity: הוא עלול לשמור טקסט בעמודה מספרית אם תתעקשו, בעוד PostgreSQL דוחה טיפוסים לא תואמים בנוקשות. כתיבת טיפוסים נקיים עכשיו הופכת מעבר ביניהם לחסר כאב. שתי מלכודות ראויות להדגשה. ראשית, הסתמכות רק על ולידציה באפליקציה ודילוג על אילוצים עובדת עד שהכותב השני מגיע: שירות אחר, תיקון ידני, race condition שבו שתי בקשות בודקות 'האימייל לא תפוס' בו זמנית ושתיהן מכניסות. אילוץ UNIQUE הוא מה שבאמת מונע את הכפילות. שנית, כסף בעמודות REAL: הטיפוס REAL משתמש בנקודה צפה בינארית, שבה 0.1 + 0.2 אינו בדיוק 0.3, ושגיאות עיגול מצטברות במחירים ויתרות. מערכות רציניות שומרות כסף כאגורות שלמות, או משתמשות בטיפוס decimal ב-PostgreSQL. כשאילוץ מופר, מסד הנתונים דוחה את כל הפקודה וזורק שגיאה שמציינת את הכלל, ב-Python זו sqlite3.IntegrityError, בלי להשאיר שורה חלקית מאחור. הקוד שלכם צריך לתפוס את השגיאה הזו, לבצע rollback, ולתרגם אותה להודעה ברורה למשתמש, במקום לקרוס או, גרוע יותר, לנסות שוב בעיוורון. עצבו כל טבלה כאילו קוד באגי או עוין יכתוב אליה, כי בסוף משהו יעשה זאת."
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
      { en: "Lines 1-4: The familiar setup: import sqlite3, open an in-memory database, get a cursor. Everything new in this lesson happens inside the CREATE TABLE and in how errors are handled.", he: "שורות 1 עד 4: ההכנה המוכרת: ייבוא sqlite3, פתיחת מסד נתונים בזיכרון, קבלת cursor. כל מה שחדש בשיעור הזה קורה בתוך CREATE TABLE ובאופן הטיפול בשגיאות." },
      { en: "Line 6: The comment states the philosophy: constraints are enforced by the database itself. Even if every application check is bypassed, these rules still hold, because they live with the data.", he: "שורה 6: ההערה אומרת את הפילוסופיה: אילוצים נאכפים על ידי מסד הנתונים עצמו. גם אם כל בדיקת אפליקציה נעקפת, הכללים האלה עדיין מתקיימים, כי הם חיים עם הנתונים." },
      { en: "Lines 7-9: CREATE TABLE products begins, with id as the auto-assigned primary key, as in the previous lesson. Read each following line as: column name, type, then constraints.", he: "שורות 7 עד 9: הפקודה CREATE TABLE products מתחילה, עם id כמפתח ראשי מוקצה אוטומטית, כמו בשיעור הקודם. קראו כל שורה הבאה כ: שם עמודה, טיפוס, ואז אילוצים." },
      { en: "Line 10: sku TEXT NOT NULL UNIQUE: every product must have a catalog code, and no two products may share one. The inline comment says the same in plain words. A duplicate SKU insert will be rejected later in the code, on purpose.", he: "שורה 10: ההגדרה sku TEXT NOT NULL UNIQUE: לכל מוצר חייב להיות קוד קטלוג, ושום שני מוצרים לא יכולים לחלוק אחד. ההערה בשורה אומרת אותו דבר במילים פשוטות. הכנסת SKU כפולה תידחה בהמשך הקוד, בכוונה." },
      { en: "Line 11: name TEXT NOT NULL: a product without a name is meaningless, so NULL is forbidden. The application may also check this, but the database guarantees it.", he: "שורה 11: ההגדרה name TEXT NOT NULL: מוצר בלי שם הוא חסר משמעות, ולכן NULL אסור. האפליקציה יכולה גם לבדוק את זה, אבל מסד הנתונים מבטיח זאת." },
      { en: "Line 12: price REAL NOT NULL CHECK (price >= 0): price is a decimal number, always present, and the CHECK condition must hold for every row. A negative price insert fails, even if some buggy discount code computes one.", he: "שורה 12: ההגדרה price REAL NOT NULL CHECK (price >= 0): המחיר הוא מספר עשרוני, תמיד קיים, ותנאי ה-CHECK חייב להתקיים לכל שורה. הכנסת מחיר שלילי נכשלת, גם אם קוד הנחה באגי כלשהו מחשב אחד." },
      { en: "Line 13: stock INTEGER NOT NULL DEFAULT 0: when an insert omits stock, the database fills 0. Defaults prevent NULLs in columns that should always have a value, and keep insert statements shorter.", he: "שורה 13: ההגדרה stock INTEGER NOT NULL DEFAULT 0: כשהכנסה משמיטה את stock, מסד הנתונים ממלא 0. ערכי ברירת מחדל מונעים NULL בעמודות שתמיד צריך להיות בהן ערך, ומקצרים פקודות הכנסה." },
      { en: "Lines 14-16: created_at is TEXT with DEFAULT 'unknown', a placeholder default. In real schemas this would be a timestamp defaulting to the current time; here a simple string keeps the lesson focused on the DEFAULT mechanism.", he: "שורות 14 עד 16: העמודה created_at היא TEXT עם DEFAULT 'unknown', ברירת מחדל של מציין מקום. בסכמות אמיתיות זה היה חותמת זמן שברירת המחדל שלה הזמן הנוכחי; כאן מחרוזת פשוטה שומרת את השיעור ממוקד במנגנון DEFAULT." },
      { en: "Lines 18-20: One valid product is inserted: sku A-100, Keyboard, 149.90, with stock and created_at omitted. commit makes it permanent. This row is the survivor that later bad inserts must not disturb.", he: "שורות 18 עד 20: מוצר תקין אחד מוכנס: sku שהוא A-100, Keyboard, 149.90, כש-stock ו-created_at מושמטים. הקריאה commit הופכת אותו לקבוע. השורה הזו היא השורדת שהכנסות רעות מאוחרות לא חייבות להפריע לה." },
      { en: "Line 21: SELECT reads the row back and fetchone returns it: ('A-100', 'Keyboard', 149.9, 0). Notice stock is 0 even though the insert never mentioned it; DEFAULT did its job. The price prints as 149.9 because REAL stores a binary approximation of 149.90.", he: "שורה 21: הפקודה SELECT קוראת את השורה בחזרה ו-fetchone מחזיר אותה: ('A-100', 'Keyboard', 149.9, 0). שימו לב ש-stock הוא 0 למרות שההכנסה לא הזכירה אותו; DEFAULT עשה את עבודתו. המחיר מודפס כ-149.9 כי REAL שומר קירוב בינארי של 149.90." },
      { en: "Lines 23-27: Three deliberately bad rows, each breaking a different rule: duplicate sku A-100 breaks UNIQUE, None name breaks NOT NULL, price -5.0 breaks CHECK. The comments predict each failure before it happens.", he: "שורות 23 עד 27: שלוש שורות רעות בכוונה, כל אחת שוברת כלל אחר: sku כפול A-100 שובר UNIQUE, שם None שובר NOT NULL, מחיר -5.0 שובר CHECK. ההערות חוזות כל כישלון לפני שהוא קורה." },
      { en: "Lines 28-31: Each bad row is attempted inside try, so the expected failure does not crash the program. The insert uses placeholders as always; constraints, not string handling, are what reject these rows.", he: "שורות 28 עד 31: כל שורה רעה מנוסה בתוך try, כדי שהכישלון הצפוי לא יקריס את התוכנית. ההכנסה משתמשת במצייני מקום כרגיל; אילוצים, לא טיפול במחרוזות, הם מה שדוחים את השורות האלה." },
      { en: "Lines 32-34: A violated constraint raises sqlite3.IntegrityError, caught here. conn.rollback() abandons the failed transaction cleanly, and the error message prints, naming the exact rule and column, for example 'UNIQUE constraint failed: products.sku'. In a real app this message becomes a friendly user-facing explanation.", he: "שורות 32 עד 34: אילוץ שהופר זורק sqlite3.IntegrityError, שנתפס כאן. הקריאה conn.rollback() נוטשת את הטרנזקציה הכושלת בצורה נקייה, והודעת השגיאה מודפסת, תוך ציון הכלל והעמודה המדויקים, למשל 'UNIQUE constraint failed: products.sku'. באפליקציה אמיתית ההודעה הזו נעשית הסבר ידידותי למשתמש." },
      { en: "Lines 36-37: The final count prints rows kept: 1. All three bad inserts were rejected completely, with no partial rows and no damage to the valid Keyboard row. That all-or-nothing rejection per statement is the protection constraints buy you.", he: "שורות 36 עד 37: הספירה הסופית מדפיסה rows kept: 1. כל שלוש ההכנסות הרעות נדחו לגמרי, בלי שורות חלקיות ובלי נזק לשורת ה-Keyboard התקינה. הדחייה הזו של הכול-או-כלום לכל פקודה היא ההגנה שאילוצים קונים לכם." },
    ]
  },
  {
    id: "insert-update-delete",
    title: { en: "INSERT, UPDATE, DELETE: changing data without wrecking it", he: "INSERT, UPDATE, DELETE: לשנות נתונים בלי להרוס אותם" },
    level: "intermediate",
    description: {
      en: "This lesson covers the three statements that change data: INSERT adds new rows, UPDATE modifies existing rows, and DELETE removes rows. Reading with SELECT, covered in the next lesson, cannot damage anything; these three can, and one golden rule governs UPDATE and DELETE: the WHERE clause decides which rows are affected, and without WHERE the statement affects every row in the table. That is not a theoretical risk. The classic production disaster is an UPDATE or DELETE with a forgotten or wrong WHERE, which silently rewrites or erases the whole table in milliseconds, faster than anyone can react. The defense is a working habit, shown in the code: before running a destructive statement, run a SELECT with the exact same WHERE and look at what it matches. If the preview shows the rows you intend, swap SELECT for UPDATE or DELETE, keeping the WHERE identical. Afterwards, check cur.rowcount, the number of rows the statement actually touched, and compare it with what you expected; if you expected 1 and it says 4000, roll back immediately instead of committing. A few more distinctions keep you safe. UPDATE uses SET to say what changes and WHERE to say where; confusing the two is where accidents start. Prefer targeting one specific row by its primary key, because names and titles repeat and change, while ids are unique and stable. DELETE removes rows but keeps the table and its schema; DROP TABLE removes the table itself entirely, a much bigger hammer that should never be typed casually. INSERT should name its columns explicitly, INSERT INTO tasks (title, done), rather than relying on column order, because adding a column later would silently break order-dependent inserts or, worse, put values in the wrong columns. Values always travel through placeholders, never string building, for the security reasons covered later. Finally, wrap risky changes in a transaction so a mistake can be rolled back before commit; transactions get a full lesson later in this track, but the habit starts here: preview, execute, verify rowcount, then commit. Use these statements freely for normal application work, where WHERE clauses come from ids and user actions. Be extra careful with hand-written one-off fixes against real data: that is exactly where the preview habit earns its keep.",
      he: "השיעור הזה מכסה את שלוש הפקודות שמשנות נתונים: INSERT מוסיף שורות חדשות, UPDATE משנה שורות קיימות, ו-DELETE מסיר שורות. קריאה עם SELECT, שמכוסה בשיעור הבא, לא יכולה להזיק לכלום; שלוש אלה יכולות, וכלל זהב אחד שולט ב-UPDATE וב-DELETE: סעיף WHERE מחליט אילו שורות מושפעות, ובלי WHERE הפקודה משפיעה על כל שורה בטבלה. זה לא סיכון תיאורטי. האסון הקלאסי בפרודקשן הוא UPDATE או DELETE עם WHERE שנשכח או שגוי, שמשכתב או מוחק בשקט את כל הטבלה בתוך מילישניות, מהר מכפי שמישהו יכול להגיב. ההגנה היא הרגל עבודה, שמוצג בקוד: לפני הרצת פקודה הרסנית, הריצו SELECT עם בדיוק אותו WHERE והסתכלו מה הוא תופס. אם התצוגה המקדימה מראה את השורות שאתם מתכוונים אליהן, החליפו SELECT ב-UPDATE או DELETE, תוך שמירת WHERE זהה. אחר כך בדקו את cur.rowcount, מספר השורות שהפקודה באמת נגעה בהן, והשוו למה שציפיתם; אם ציפיתם ל-1 והוא אומר 4000, בצעו rollback מיד במקום commit. עוד כמה הבחנות שומרות עליכם בטוחים. הפקודה UPDATE משתמשת ב-SET כדי לומר מה משתנה וב-WHERE כדי לומר איפה; בלבול בין השניים הוא המקום שבו תאונות מתחילות. העדיפו לכוון לשורה מסוימת אחת לפי המפתח הראשי שלה, כי שמות וכותרות חוזרים ומשתנים, בעוד מזהים ייחודיים ויציבים. הפקודה DELETE מסירה שורות אבל משאירה את הטבלה והסכמה שלה; DROP TABLE מסיר את הטבלה עצמה לגמרי, פטיש גדול בהרבה שלעולם לא צריך להקליד בקלות דעת. הפקודה INSERT צריכה לציין את עמודותיה במפורש, INSERT INTO tasks (title, done), במקום להסתמך על סדר עמודות, כי הוספת עמודה בהמשך הייתה שוברת בשקט הכנסות שתלויות בסדר או, גרוע יותר, שמה ערכים בעמודות הלא נכונות. ערכים תמיד נוסעים דרך מצייני מקום, לעולם לא בניית מחרוזות, מסיבות האבטחה שמכוסות בהמשך. לבסוף, עטפו שינויים מסוכנים בטרנזקציה כדי שטעות תוכל להתבטל ב-rollback לפני commit; לטרנזקציות יש שיעור מלא בהמשך המסלול, אבל ההרגל מתחיל כאן: תצוגה מקדימה, ביצוע, אימות rowcount, ואז commit. השתמשו בפקודות האלה בחופשיות לעבודת אפליקציה רגילה, שם סעיפי WHERE באים ממזהים ומפעולות משתמש. היו זהירים במיוחד עם תיקונים חד-פעמיים כתובים ביד מול נתונים אמיתיים: זה בדיוק המקום שבו הרגל התצוגה המקדימה מרוויח את קיומו."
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
      { en: "Lines 1-5: Setup plus table creation in one line: tasks has id primary key, title text, and done as an integer flag, 0 for open and 1 for done, since SQLite has no separate boolean type in common use.", he: "שורות 1 עד 5: הכנה ועוד יצירת טבלה בשורה אחת: לטבלת tasks יש id כמפתח ראשי, title כטקסט, ו-done כדגל שלם, 0 לפתוח ו-1 לגמור, מכיוון של-SQLite אין טיפוס בוליאני נפרד בשימוש נפוץ." },
      { en: "Lines 6-7: executemany inserts three tasks. The column list (title, done) is explicit, and done is fixed to 0 in the SQL while titles come through the placeholder. Each tuple has one element, hence the trailing comma in ('Write report',).", he: "שורות 6 עד 7: הפונקציה executemany מכניסה שלוש משימות. רשימת העמודות (title, done) מפורשת, ו-done מקובע ל-0 ב-SQL בעוד כותרות באות דרך מציין המקום. לכל tuple יש איבר אחד, ולכן הפסיק בסוף ב-('Write report',)." },
      { en: "Line 8: commit makes the three inserts permanent before any modifying statements run, so later rollbacks would not undo the setup data.", he: "שורה 8: הקריאה commit הופכת את שלוש ההכנסות לקבועות לפני שפקודות משנות רצות, כדי ש-rollbacks מאוחרים לא יבטלו את נתוני ההכנה." },
      { en: "Lines 10-11: The warning comments: WHERE picks which rows, and without it UPDATE and DELETE hit every row. Read these as the lesson's safety label before the first UPDATE.", he: "שורות 10 עד 11: הערות האזהרה: WHERE בוחר אילו שורות, ובלעדיו UPDATE ו-DELETE פוגעים בכל שורה. קראו אותן כתווית הבטיחות של השיעור לפני ה-UPDATE הראשון." },
      { en: "Line 12: UPDATE tasks SET done = 1 WHERE title = ? marks the 'Write report' task done. SET says the change, done becomes 1; WHERE says the target, only rows whose title matches. The title value travels through a placeholder, not string building.", he: "שורה 12: הפקודה UPDATE tasks SET done = 1 WHERE title = ? מסמנת את משימת 'Write report' כגמורה. SET אומר את השינוי, done נעשה 1; WHERE אומר את היעד, רק שורות שהכותרת שלהן תואמת. ערך הכותרת נוסע דרך מציין מקום, לא בניית מחרוזת." },
      { en: "Line 13: cur.rowcount prints updated: 1, confirming exactly one row changed, as intended. This check is cheap insurance: a surprising rowcount is your signal to roll back rather than commit.", he: "שורה 13: התכונה cur.rowcount מדפיסה updated: 1, ומאשרת בדיוק שורה אחת השתנתה, כמתוכנן. הבדיקה הזו היא ביטוח זול: rowcount מפתיע הוא האות שלכם לבצע rollback במקום commit." },
      { en: "Lines 15-16: The safe-habit comments introduce the preview pattern: same WHERE in a SELECT first, inspect, then swap in the destructive statement. The next lines demonstrate it exactly.", he: "שורות 15 עד 16: הערות ההרגל הבטוח מציגות את דפוס התצוגה המקדימה: אותו WHERE ב-SELECT קודם, בדיקה, ואז החלפה בפקודה ההרסנית. השורות הבאות מדגימות אותו בדיוק." },
      { en: "Lines 17-18: The preview SELECT finds titles of open tasks starting with 'Book', using LIKE 'Book%', where % means any characters. It prints [('Book flight',)], exactly one row, so the DELETE that follows is known to target one row before it runs.", he: "שורות 17 עד 18: ה-SELECT המקדים מוצא כותרות של משימות פתוחות שמתחילות ב-'Book', בעזרת LIKE 'Book%', כאשר % פירושו כל תווים שהם. הוא מדפיס [('Book flight',)], בדיוק שורה אחת, ולכן ידוע שה-DELETE שאחריו מכוון לשורה אחת לפני שהוא רץ." },
      { en: "Line 19: DELETE with the identical WHERE removes that one row. Because the WHERE was previewed, there is no surprise about what disappeared. Note done = 0 is part of the condition, so a completed 'Book...' task would have been spared.", he: "שורה 19: הפקודה DELETE עם WHERE זהה מסירה את השורה האחת הזו. מכיוון שה-WHERE נבדק מראש, אין הפתעה לגבי מה נעלם. שימו לב ש-done = 0 הוא חלק מהתנאי, ולכן משימת 'Book...' גמורה הייתה נחסכת." },
      { en: "Line 20: deleted: 1 confirms the rowcount matches the preview. Preview count and deleted count agreeing is the verification step of the habit.", he: "שורה 20: הפלט deleted: 1 מאשר שה-rowcount תואם את התצוגה המקדימה. הסכמה בין ספירת התצוגה המקדימה לספירת המחיקה היא צעד האימות של ההרגל." },
      { en: "Line 21: commit saves the update and delete together. Before this line, a rollback could still have undone both; after it, they are permanent.", he: "שורה 21: הקריאה commit שומרת את העדכון והמחיקה יחד. לפני השורה הזו, rollback עדיין יכול היה לבטל את שניהם; אחריה, הם קבועים." },
      { en: "Lines 23-25: The final SELECT prints the surviving table: (1, 'Write report', 1) done, (2, 'Call supplier', 0) still open, and no 'Book flight'. The ids also show history: id 3 is gone, and ids are not reused to fill the gap.", he: "שורות 23 עד 25: ה-SELECT הסופי מדפיס את הטבלה ששרדה: (1, 'Write report', 1) גמורה, (2, 'Call supplier', 0) עדיין פתוחה, ואין 'Book flight'. המזהים גם מראים היסטוריה: id 3 נעלם, ומזהים לא בשימוש חוזר למילוי החור." },
    ]
  },
  {
    id: "select-filtering",
    title: { en: "SELECT in depth: WHERE, ORDER BY, LIMIT, LIKE, IN, BETWEEN", he: "SELECT לעומק: WHERE, ORDER BY, LIMIT, LIKE, IN, BETWEEN" },
    level: "intermediate",
    description: {
      en: "SELECT is how you ask a database questions, and filtering is how you ask precise ones. A SELECT statement is built from clauses, named parts, each with one job, and although you write them in a fixed order, it helps to know what each does. FROM names the table to read. WHERE filters rows: only rows where the condition is true survive. ORDER BY sorts the surviving rows, ascending by default, descending with DESC. LIMIT caps how many rows come back. Logically the database filters first, then sorts, then limits, which is why 'top 3 paid' means sort by salary descending and only then take three; limiting before sorting would return an arbitrary three. WHERE conditions combine with AND, meaning both must hold, OR, meaning at least one must hold, and NOT, meaning negation. Parentheses control grouping, and they matter because AND binds tighter than OR, like multiplication before addition in arithmetic: A OR B AND C is read as A OR (B AND C), which is often not what the writer meant. When mixing AND and OR, add parentheses so the grouping you mean is the grouping the database uses. Three operators cover most filtering needs. IN checks membership in a list: dept IN ('Engineering', 'Sales') is shorthand for dept = 'Engineering' OR dept = 'Sales', and stays readable as the list grows. BETWEEN checks an inclusive range: salary BETWEEN 12000 AND 20000 includes both endpoints, so exactly 12000 and exactly 20000 qualify, a detail whose forgetting causes off-by-one bugs. LIKE matches text patterns: % means any run of characters, including none, and _ means exactly one character, so 'M%' means starts with M, '%a' ends with a, and '%li%' contains li. NOT LIKE negates the pattern. Two traps deserve respect. First, NULL comparisons: NULL means unknown, so age = NULL is never true, not even for rows where age is NULL; you must write age IS NULL or IS NOT NULL. Second, LIMIT without ORDER BY returns an arbitrary subset, not the first or best anything, because tables have no inherent order. Also select the columns you actually need instead of SELECT *, which drags unused data and breaks code when columns are added or reordered. A good habit is reading a query aloud in clause order: from this table, keep rows where..., sort by..., take... If that sentence matches your question, the query is probably right. Note this lesson's code is pure SQL, run directly against a database, rather than Python; the same statements work inside Python through execute, as previous lessons showed.",
      he: "הפקודה SELECT היא הדרך לשאול מסד נתונים שאלות, וסינון הוא הדרך לשאול שאלות מדויקות. פקודת SELECT בנויה מסעיפים, חלקים בעלי שם, לכל אחד עבודה אחת, ולמרות שכותבים אותם בסדר קבוע, עוזר לדעת מה כל אחד עושה. FROM מציין את הטבלה לקריאה. WHERE מסנן שורות: רק שורות שבהן התנאי נכון שורדות. ORDER BY ממיין את השורות ששרדו, עולה כברירת מחדל, יורד עם DESC. LIMIT מגביל כמה שורות חוזרות. באופן לוגי מסד הנתונים מסנן קודם, אחר כך ממיין, אחר כך מגביל, ולכן '3 המשתכרים ביותר' פירושו מיון לפי משכורת יורד ורק אז לקיחת שלושה; הגבלה לפני מיון הייתה מחזירה שלושה שרירותיים. תנאי WHERE מתחברים עם AND, כלומר שניהם חייבים להתקיים, OR, כלומר לפחות אחד חייב להתקיים, ו-NOT, כלומר שלילה. סוגריים שולטים בקיבוץ, והם חשובים כי AND נקשר חזק יותר מ-OR, כמו כפל לפני חיבור בחשבון: A OR B AND C נקרא כ-A OR (B AND C), מה שלעיתים קרובות אינו מה שהכותב התכוון. כשמערבבים AND ו-OR, הוסיפו סוגריים כדי שהקיבוץ שאתם מתכוונים אליו יהיה הקיבוץ שמסד הנתונים משתמש בו. שלושה אופרטורים מכסים את רוב צורכי הסינון. IN בודק שייכות לרשימה: dept IN ('Engineering', 'Sales') הוא קיצור ל-dept = 'Engineering' OR dept = 'Sales', ונשאר קריא כשהרשימה גדלה. BETWEEN בודק טווח כולל קצוות: salary BETWEEN 12000 AND 20000 כולל את שני הקצוות, ולכן בדיוק 12000 ובדיוק 20000 מתאימים, פרט ששכחתו גורמת לבאגי off-by-one. LIKE תופס תבניות טקסט: % פירושו כל רצף תווים, כולל אף אחד, ו-_ פירושו בדיוק תו אחד, ולכן 'M%' פירושו מתחיל ב-M, '%a' מסתיים ב-a, ו-'%li%' מכיל li. הביטוי NOT LIKE שולל את התבנית. שתי מלכודות ראויות לכבוד. ראשית, השוואות NULL: הערך NULL פירושו לא ידוע, ולכן age = NULL לעולם לא נכון, אפילו לא לשורות שבהן age הוא NULL; חייבים לכתוב age IS NULL או IS NOT NULL. שנית, LIMIT בלי ORDER BY מחזיר תת-קבוצה שרירותית, לא את הראשונים או הטובים ביותר בשום מובן, כי לטבלאות אין סדר מובנה. בחרו גם את העמודות שאתם באמת צריכים במקום SELECT *, שגורר נתונים מיותרים ושובר קוד כשמוסיפים או מסדרים מחדש עמודות. הרגל טוב הוא לקרוא שאילתה בקול לפי סדר הסעיפים: מהטבלה הזו, שמור שורות שבהן..., מיין לפי..., קח... אם המשפט הזה תואם את השאלה שלכם, השאילתה כנראה נכונה. שימו לב שהקוד בשיעור הזה הוא SQL טהור, שרץ ישירות מול מסד נתונים, ולא Python; אותן פקודות עובדות בתוך Python דרך execute, כפי ששיעורים קודמים הראו."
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
      { en: "Line 1: The setup comment announces the data: six employees across Engineering, Sales and Support. Knowing the data first lets you predict query results by hand, the best way to learn filtering.", he: "שורה 1: הערת ההכנה מכריזה על הנתונים: שישה עובדים ב-Engineering, Sales ו-Support. הכרת הנתונים קודם מאפשרת לחזות תוצאות שאילתה ביד, הדרך הטובה ביותר ללמוד סינון." },
      { en: "Lines 2-4: CREATE TABLE employees defines id, name, dept and salary. This is the same schema style as previous lessons, here written as pure SQL without Python around it.", he: "שורות 2 עד 4: הפקודה CREATE TABLE employees מגדירה id, name, dept ו-salary. זה אותו סגנון סכמה כמו בשיעורים קודמים, כאן כתוב כ-SQL טהור בלי Python סביבו." },
      { en: "Lines 5-8: One INSERT with six value tuples loads the employees. Salaries to remember: Noa 18000, Omer 12000, Maya 21000, Lior 9500, Tal 15000, Roni 11000. The query below will cut this list down step by step.", he: "שורות 5 עד 8: פקודת INSERT אחת עם שישה tuples של ערכים טוענת את העובדים. משכורות לזכור: נועה 18000, עומר 12000, מאיה 21000, ליאור 9500, טל 15000, רוני 11000. השאילתה למטה תחתוך את הרשימה הזו צעד אחרי צעד." },
      { en: "Lines 10-11: The comments preview each operator used in the query: IN for department membership, BETWEEN for the salary range, NOT LIKE for excluding names starting with R, and ORDER BY with LIMIT for the top three. Reading the preview, then the query, connects intention to syntax.", he: "שורות 10 עד 11: ההערות מציגות מראש כל אופרטור שמשמש בשאילתה: IN לשייכות מחלקה, BETWEEN לטווח המשכורת, NOT LIKE להדרת שמות שמתחילים ב-R, ו-ORDER BY עם LIMIT לשלושה הראשונים. קריאת התצוגה המקדימה, ואז השאילתה, מחברת כוונה לתחביר." },
      { en: "Lines 12-13: SELECT name, dept, salary FROM employees chooses three columns from the employees table. The id column is not selected because the question does not need it.", he: "שורות 12 עד 13: הפקודה SELECT name, dept, salary FROM employees בוחרת שלוש עמודות מטבלת employees. עמודת id לא נבחרת כי השאלה לא צריכה אותה." },
      { en: "Line 14: WHERE dept IN ('Engineering', 'Sales') keeps only those two departments, removing Roni in Support. IN is the readable form of two OR conditions on the same column.", he: "שורה 14: הסעיף WHERE dept IN ('Engineering', 'Sales') משאיר רק את שתי המחלקות האלה, ומסיר את רוני ב-Support. האופרטור IN הוא הצורה הקריאה של שני תנאי OR על אותה עמודה." },
      { en: "Line 15: AND salary BETWEEN 12000 AND 20000 additionally requires salary in the inclusive range. Numeric trace: Maya at 21000 is above the ceiling and drops out; Lior at 9500 is below the floor and drops out; Omer at exactly 12000 stays, because BETWEEN includes its endpoints.", he: "שורה 15: הביטוי AND salary BETWEEN 12000 AND 20000 דורש בנוסף משכורת בטווח הכולל. מעקב מספרי: מאיה ב-21000 מעל התקרה ונופלת; ליאור ב-9500 מתחת לרצפה ונופל; עומר בדיוק ב-12000 נשאר, כי BETWEEN כולל את קצוותיו." },
      { en: "Line 16: AND name NOT LIKE 'R%' excludes names starting with R. Nobody surviving the first two conditions starts with R, so this condition changes nothing here; it demonstrates the pattern form. All three AND conditions must hold together for a row to survive.", he: "שורה 16: הביטוי AND name NOT LIKE 'R%' מדיר שמות שמתחילים ב-R. אף אחד ששרד את שני התנאים הראשונים לא מתחיל ב-R, ולכן התנאי הזה לא משנה כלום כאן; הוא מדגים את צורת התבנית. כל שלושת תנאי AND חייבים להתקיים יחד כדי ששורה תשרוד." },
      { en: "Lines 17-18: ORDER BY salary DESC sorts survivors highest salary first, then LIMIT 3 caps the output at three rows. The survivors are Noa 18000, Tal 15000, Omer 12000, exactly the printed result in that order.", he: "שורות 17 עד 18: הביטוי ORDER BY salary DESC ממיין את השורדים ממשכורת גבוהה לנמוכה, ואז LIMIT 3 מגביל את הפלט לשלוש שורות. השורדים הם נועה 18000, טל 15000, עומר 12000, בדיוק התוצאה המודפסת בסדר הזה." },
      { en: "Line 20: The comment catalogs LIKE patterns: 'M%' starts with M, '%a' ends with a, '%li%' contains li anywhere. The position of % is the whole meaning, so read patterns character by character.", he: "שורה 20: ההערה מקטלגת תבניות LIKE: 'M%' מתחיל ב-M, '%a' מסתיים ב-a, '%li%' מכיל li בכל מקום. מיקום ה-% הוא כל המשמעות, ולכן קראו תבניות תו אחרי תו." },
      { en: "Lines 21-23: The second query selects names starting with M, ordered by name. Only Maya matches, so the output is the single name Maya. Note LIKE case sensitivity differs by database: SQLite is case-insensitive for plain English letters, PostgreSQL is case-sensitive and offers ILIKE for insensitive matching.", he: "שורות 21 עד 23: השאילתה השנייה בוחרת שמות שמתחילים ב-M, ממוינים לפי שם. רק מאיה תואמת, ולכן הפלט הוא השם היחיד Maya. שימו לב שרגישות LIKE לאותיות גדולות וקטנות שונה לפי מסד נתונים: SQLite לא רגיש לאותיות אנגליות פשוטות, PostgreSQL רגיש ומציע ILIKE להתאמה לא רגישה." },
    ]
  },
  {
    id: "aggregation-group-by",
    title: { en: "Aggregation: COUNT, SUM, AVG, GROUP BY and HAVING", he: "צבירה: COUNT, SUM, AVG, GROUP BY ו-HAVING" },
    level: "advanced",
    description: {
      en: "Aggregation means collapsing many rows into summary numbers: how many orders, total revenue, average amount, largest order. The functions that do this are called aggregate functions. COUNT counts rows, SUM adds values, AVG averages them, MIN and MAX find the smallest and largest. Used alone, an aggregate summarizes the whole table into one row. The power comes from GROUP BY, which splits the table into buckets, one bucket per distinct value of the grouping column, and computes the aggregates separately inside each bucket. An orders table grouped by customer becomes one summary row per customer: order count, total spent, average order. The output has one row per bucket, not per original row, and that change of grain, what one output row represents, is the key mental shift. Two filters exist and confusing them is the most common aggregation bug. WHERE filters individual rows before grouping: WHERE amount > 100 means only orders over 100 enter the buckets at all. HAVING filters whole buckets after grouping, based on aggregate results: HAVING SUM(amount) > 150 keeps only customers whose total exceeds 150. WHERE cannot mention SUM(amount), because when rows are being filtered the sum does not exist yet; HAVING exists precisely for conditions on summaries. The rule of thumb: if the condition talks about a single row you could point at, it belongs in WHERE; if it talks about a computed summary, it belongs in HAVING. Several traps follow. Selecting a plain column that is neither grouped nor aggregated, like SELECT customer, amount ... GROUP BY customer, asks an ambiguous question, which amount, since the bucket has many; PostgreSQL rejects it, while SQLite silently returns some row's value, which is worse because it looks like an answer. COUNT(*) counts all rows including those with NULLs, while COUNT(column) skips rows where that column is NULL, a real difference for optional fields. AVG ignores NULL values rather than treating them as zero, so an average over present values may not be the average you intended; decide consciously, and use COALESCE, which substitutes a fallback for NULL, when zeros are what you mean. Aliases with AS name the computed columns so reports are readable and ORDER BY can sort by them. Use aggregation for reports, dashboards, totals per category, and finding groups that pass a threshold. Do not aggregate in application code by fetching every row when the database can summarize; that hauls data across the network to do arithmetic the database does better, though for tiny data either way works.",
      he: "צבירה (aggregation) פירושה כיווץ שורות רבות למספרי סיכום: כמה הזמנות, סך הכנסות, סכום ממוצע, ההזמנה הגדולה ביותר. הפונקציות שעושות את זה נקראות פונקציות צבירה. COUNT סופר שורות, SUM מחבר ערכים, AVG מחשב ממוצע, MIN ו-MAX מוצאים את הקטן והגדול ביותר. בשימוש לבד, צבירה מסכמת את כל הטבלה לשורה אחת. הכוח בא מ-GROUP BY, שמחלק את הטבלה לדליים (buckets), דלי אחד לכל ערך נפרד של עמודת הקיבוץ, ומחשב את הצבירות בנפרד בתוך כל דלי. טבלת הזמנות מקובצת לפי לקוח נעשית שורת סיכום אחת לכל לקוח: מספר הזמנות, סך הוצאה, הזמנה ממוצעת. לפלט יש שורה אחת לכל דלי, לא לכל שורה מקורית, ושינוי הגרעין הזה, מה שורת פלט אחת מייצגת, הוא המעבר המחשבתי המרכזי. שני מסננים קיימים ובלבול ביניהם הוא באג הצבירה הנפוץ ביותר. WHERE מסנן שורות בודדות לפני קיבוץ: WHERE amount > 100 פירושו שרק הזמנות מעל 100 נכנסות לדליים בכלל. HAVING מסנן דליים שלמים אחרי קיבוץ, לפי תוצאות צבירה: HAVING SUM(amount) > 150 משאיר רק לקוחות שהסכום שלהם עולה על 150. הסעיף WHERE לא יכול להזכיר SUM(amount), כי כשהשורות מסוננות הסכום עדיין לא קיים; HAVING קיים בדיוק לתנאים על סיכומים. כלל האצבע: אם התנאי מדבר על שורה יחידה שאפשר להצביע עליה, הוא שייך ל-WHERE; אם הוא מדבר על סיכום מחושב, הוא שייך ל-HAVING. כמה מלכודות נובעות. בחירת עמודה רגילה שאינה מקובצת ואינה צבירה, כמו SELECT customer, amount ... GROUP BY customer, שואלת שאלה מעורפלת, איזה amount, כי בדלי יש רבים; PostgreSQL דוחה את זה, בעוד SQLite מחזיר בשקט ערך של שורה כלשהי, מה שגרוע יותר כי זה נראה כמו תשובה. הפונקציה COUNT(*) סופרת את כל השורות כולל אלה עם NULL, בעוד COUNT(column) מדלגת על שורות שבהן העמודה הזו היא NULL, הבדל אמיתי לשדות אופציונליים. הפונקציה AVG מתעלמת מערכי NULL במקום להתייחס אליהם כאפס, ולכן ממוצע על ערכים קיימים עלול לא להיות הממוצע שהתכוונתם; החליטו במודע, והשתמשו ב-COALESCE, שמחליף NULL בערך חלופי, כשאפסים הם מה שאתם מתכוונים. כינויים עם AS נותנים שמות לעמודות המחושבות כדי שדוחות יהיו קריאים ו-ORDER BY יוכל למיין לפיהם. השתמשו בצבירה לדוחות, לוחות מחוונים, סיכומים לפי קטגוריה, ומציאת קבוצות שעוברות סף. אל תצברו בקוד אפליקציה על ידי שליפת כל שורה כשהמסד יכול לסכם; זה גורר נתונים ברשת כדי לעשות חשבון שהמסד עושה טוב יותר, אם כי לנתונים זעירים שני האופנים עובדים."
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
      { en: "Line 1: The setup is seven orders from four customers. Small enough to compute every bucket by hand, which is how you should verify the query's output.", he: "שורה 1: ההכנה היא שבע הזמנות מארבעה לקוחות. קטן מספיק לחשב כל דלי ביד, וזו הדרך לאמת את פלט השאילתה." },
      { en: "Lines 2-5: The orders table and its rows: Noa ordered 100 and 250, Omer 80 and 120, Maya 400 and 60, Tal a single 90. Keep these numbers; the trace below uses them.", he: "שורות 2 עד 5: טבלת orders והשורות שלה: נועה הזמינה 100 ו-250, עומר 80 ו-120, מאיה 400 ו-60, טל 90 יחיד. שמרו את המספרים האלה; המעקב למטה משתמש בהם." },
      { en: "Lines 7-10: The comments explain the whole query before it appears: GROUP BY makes buckets, aggregates compute inside each bucket, HAVING filters buckets after grouping, WHERE would filter single orders before grouping. This before/after distinction is the lesson.", he: "שורות 7 עד 10: ההערות מסבירות את כל השאילתה לפני שהיא מופיעה: GROUP BY יוצר דליים, צבירות מחושבות בתוך כל דלי, HAVING מסנן דליים אחרי קיבוץ, WHERE היה מסנן הזמנות בודדות לפני קיבוץ. ההבחנה לפני/אחרי הזו היא השיעור." },
      { en: "Line 11: SELECT customer picks the grouping column itself, which is allowed because every row in a bucket shares the same customer. One output row will represent one customer.", he: "שורה 11: הפקודה SELECT customer בוחרת את עמודת הקיבוץ עצמה, מה שמותר כי כל שורה בדלי חולקת אותו לקוח. שורת פלט אחת תייצג לקוח אחד." },
      { en: "Line 12: COUNT(*) AS orders_count counts rows in the bucket and names the result orders_count. The AS alias makes the output column readable and lets ORDER BY refer to it later.", he: "שורה 12: הביטוי COUNT(*) AS orders_count סופר שורות בדלי ונותן לתוצאה את השם orders_count. כינוי AS הופך את עמודת הפלט לקריאה ומאפשר ל-ORDER BY להתייחס אליה בהמשך." },
      { en: "Line 13: SUM(amount) AS total adds the amounts inside the bucket. Numeric trace: Maya's bucket holds 400 and 60, so total is 460; Noa's holds 100 and 250, total 350; Omer's 80 and 120, total 200; Tal's single 90, total 90.", he: "שורה 13: הביטוי SUM(amount) AS total מחבר את הסכומים בתוך הדלי. מעקב מספרי: הדלי של מאיה מחזיק 400 ו-60, ולכן total הוא 460; של נועה מחזיק 100 ו-250, total הוא 350; של עומר 80 ו-120, total הוא 200; של טל 90 יחיד, total הוא 90." },
      { en: "Line 14: ROUND(AVG(amount), 1) AS avg_amount averages the bucket and rounds to one decimal digit. Maya: 460 / 2 = 230.0. Without ROUND, messier data produces long decimal noise in reports.", he: "שורה 14: הביטוי ROUND(AVG(amount), 1) AS avg_amount מחשב ממוצע של הדלי ומעגל לספרה עשרונית אחת. מאיה: 460 / 2 = 230.0. בלי ROUND, נתונים מבולגנים יותר מפיקים רעש עשרוני ארוך בדוחות." },
      { en: "Line 15: FROM orders names the source table. Logically, rows flow from here into grouping next, although SELECT is written first; SQL clause order is fixed syntax, not execution order.", he: "שורה 15: הביטוי FROM orders מציין את טבלת המקור. באופן לוגי, שורות זורמות מכאן לקיבוץ הבא, למרות ש-SELECT כתוב קודם; סדר סעיפי SQL הוא תחביר קבוע, לא סדר ביצוע." },
      { en: "Line 16: GROUP BY customer forms four buckets, one per distinct customer value. From here on, aggregates and HAVING operate per bucket, and the output grain is one row per customer.", he: "שורה 16: הביטוי GROUP BY customer יוצר ארבעה דליים, אחד לכל ערך לקוח נפרד. מכאן והלאה, צבירות ו-HAVING פועלים לכל דלי, וגרעין הפלט הוא שורה אחת לכל לקוח." },
      { en: "Line 17: HAVING SUM(amount) > 150 filters buckets by their computed total, removing Tal, whose total 90 does not pass. This condition could not live in WHERE, because SUM(amount) does not exist until after grouping.", he: "שורה 17: הביטוי HAVING SUM(amount) > 150 מסנן דליים לפי הסכום המחושב שלהם, ומסיר את טל, שהסכום שלה 90 לא עובר. התנאי הזה לא יכול היה לחיות ב-WHERE, כי SUM(amount) לא קיים עד אחרי הקיבוץ." },
      { en: "Line 18: ORDER BY total DESC sorts the surviving summary rows by the aliased total, largest first: Maya 460, Noa 350, Omer 200, exactly the printed output. Sorting by an alias keeps the query readable.", he: "שורה 18: הביטוי ORDER BY total DESC ממיין את שורות הסיכום ששרדו לפי total המכונה, הגדול קודם: מאיה 460, נועה 350, עומר 200, בדיוק הפלט המודפס. מיון לפי כינוי שומר את השאילתה קריאה." },
    ]
  },
  {
    id: "joins-deep",
    title: { en: "JOIN: INNER, LEFT and foreign keys", he: "JOIN: INNER, LEFT ומפתח זר" },
    level: "advanced",
    description: {
      en: "Real data is split across tables so each fact is stored once: authors in one table, books in another, with each book pointing at its author. JOIN is how you stitch the pieces back together at query time, matching rows from two tables by a condition, usually equality between a foreign key in one table and the primary key of another. A foreign key is a column whose values are ids of rows in another table: books.author_id holds the id of a row in authors, instead of copying the author's name into every book, where it would be repeated and could drift out of sync when a name changes. Declaring the foreign key with REFERENCES also lets the database enforce it: an insert pointing at a non-existent author id is rejected, protecting you from dangling references. One SQLite caveat: enforcement is off by default and must be switched on per connection with PRAGMA foreign_keys = ON; PostgreSQL always enforces declared foreign keys. The join condition, written after ON, says how rows match: ON a.id = b.author_id pairs each book with the author row whose id it stores. Short table aliases, books b and authors a, keep the query readable when both tables have columns named id and name, and qualified names like b.title say exactly which table a column comes from. The two join kinds in this lesson differ in what happens to unmatched rows. INNER JOIN, also written just JOIN, keeps only rows that match on both sides: a book with no author disappears from the result, silently. LEFT JOIN keeps every row from the left table, the one named before LEFT JOIN, and fills the right side's columns with NULL when there is no match. That makes LEFT JOIN the tool for finding gaps: books without authors, customers without orders, authors without books, where the NULLs are the information you are looking for. Choosing wrongly is a classic silent bug: an INNER JOIN where LEFT was meant drops rows without any error, and reports quietly undercount. The other classic join trap is row multiplication: if one left row matches many right rows, it appears once per match in the result, which is correct for listing, but corrupts naive counts and sums over the joined result, double counting the repeated side. Before writing any join, ask: can one row on the left match many on the right, and what does that do to my counts? The next lesson builds on this with many-to-many relationships, where neither side holds the other's id and a third table stores the pairs.",
      he: "נתונים אמיתיים מפוצלים בין טבלאות כדי שכל עובדה תישמר פעם אחת: מחברים בטבלה אחת, ספרים באחרת, כשכל ספר מצביע על מחברו. JOIN הוא הדרך לתפור את החתיכות בחזרה בזמן השאילתה, בהתאמת שורות משתי טבלאות לפי תנאי, בדרך כלל שוויון בין מפתח זר בטבלה אחת למפתח הראשי של אחרת. מפתח זר (foreign key) הוא עמודה שהערכים שלה הם מזהים של שורות בטבלה אחרת: books.author_id מחזיק את המזהה של שורה ב-authors, במקום להעתיק את שם המחבר לכל ספר, שם הוא היה חוזר ויכול לצאת מסנכרון כששם משתנה. הצהרת המפתח הזר עם REFERENCES גם מאפשרת למסד הנתונים לאכוף אותו: הכנסה שמצביעה על מזהה מחבר שלא קיים נדחית, ומגינה עליכם מהפניות תלויות באוויר. הסתייגות אחת של SQLite: האכיפה כבויה כברירת מחדל וחייבת להיות מודלקת לכל חיבור עם PRAGMA foreign_keys = ON; PostgreSQL תמיד אוכף מפתחות זרים מוצהרים. תנאי ה-join, שכתוב אחרי ON, אומר איך שורות מתאימות: ON a.id = b.author_id מזווג כל ספר עם שורת המחבר שהמזהה שלה הוא שומר. כינויי טבלאות קצרים, books b ו-authors a, שומרים את השאילתה קריאה כששתי הטבלאות מכילות עמודות בשם id ו-name, ושמות מוסמכים כמו b.title אומרים בדיוק מאיזו טבלה עמודה באה. שני סוגי ה-join בשיעור הזה שונים במה שקורה לשורות לא תואמות. INNER JOIN, שכתוב גם רק JOIN, משאיר רק שורות שתואמות בשני הצדדים: ספר בלי מחבר נעלם מהתוצאה, בשקט. LEFT JOIN משאיר כל שורה מהטבלה השמאלית, זו שמצוינת לפני LEFT JOIN, וממלא את עמודות הצד הימני ב-NULL כשאין התאמה. זה הופך את LEFT JOIN לכלי למציאת פערים: ספרים בלי מחברים, לקוחות בלי הזמנות, מחברים בלי ספרים, שם ה-NULL הם המידע שאתם מחפשים. בחירה שגויה היא באג שקט קלאסי: INNER JOIN איפה ש-LEFT היה הכוונה מפיל שורות בלי שום שגיאה, ודוחות סופרים בחסר בשקט. מלכודת ה-join הקלאסית השנייה היא הכפלת שורות: אם שורה שמאלית אחת מתאימה להרבה שורות ימניות, היא מופיעה פעם לכל התאמה בתוצאה, מה שנכון לרישום, אבל משחית ספירות וסכומים נאיביים על התוצאה המחוברת, בספירה כפולה של הצד החוזר. לפני כתיבת כל join, שאלו: האם שורה אחת משמאל יכולה להתאים להרבה מימין, ומה זה עושה לספירות שלי? השיעור הבא נבנה על זה עם קשרי רבים-לרבים, שם אף צד לא מחזיק את מזהה השני וטבלה שלישית שומרת את הזוגות."
    },
    language: "SQL",
    code: `-- Authors and books: many books point at one author (foreign key).
CREATE TABLE authors (id INTEGER PRIMARY KEY, name TEXT);
CREATE TABLE books (
    id INTEGER PRIMARY KEY, title TEXT,
    author_id INTEGER REFERENCES authors(id)
);
INSERT INTO authors VALUES (1,'Le Guin'), (2,'Asimov'), (3,'New Writer');
INSERT INTO books VALUES (1,'Earthsea',1), (2,'Foundation',2), (3,'Orphan Draft',NULL);

-- LEFT JOIN keeps every book; the authorless draft shows NULL.
-- INNER JOIN here would silently drop 'Orphan Draft'.
SELECT b.title, a.name
FROM books b
LEFT JOIN authors a ON a.id = b.author_id
ORDER BY b.id;

-- Same tables, INNER JOIN: only books WITH a matching author survive.
SELECT b.title, a.name
FROM books b
JOIN authors a ON a.id = b.author_id
ORDER BY b.id;`,
    output: `title | name
Earthsea | Le Guin
Foundation | Asimov
Orphan Draft | NULL
title | name
Earthsea | Le Guin
Foundation | Asimov`,
    exercise: {
      en: "Write a query listing every author with the number of their books, including authors with zero books, using LEFT JOIN and COUNT(b.id). Then explain why COUNT(*) would give the wrong answer for 'New Writer' and why an INNER JOIN would hide her completely.",
      he: "כתבו שאילתה שמציגה כל מחבר עם מספר הספרים שלו, כולל מחברים עם אפס ספרים, בעזרת LEFT JOIN ו-COUNT(b.id). אז הסבירו למה COUNT(*) היה נותן תשובה שגויה עבור 'New Writer' ולמה INNER JOIN היה מסתיר אותה לגמרי."
    },
    steps: [
      { en: "Line 1: The comment names the relationship: many books point at one author. That many-to-one shape, many rows referencing one row, is the most common relationship in relational schemas.", he: "שורה 1: ההערה מציינת את הקשר: הרבה ספרים מצביעים על מחבר אחד. צורת רבים-לאחד הזו, הרבה שורות שמפנות לשורה אחת, היא הקשר הנפוץ ביותר בסכמות רלציוניות." },
      { en: "Line 2: authors is a simple table: id primary key and name. The author's name lives here exactly once, no matter how many books they wrote.", he: "שורה 2: הטבלה authors היא טבלה פשוטה: id כמפתח ראשי ו-name. שם המחבר חי כאן בדיוק פעם אחת, לא משנה כמה ספרים הוא כתב." },
      { en: "Lines 3-6: books holds id, title, and author_id, the foreign key. REFERENCES authors(id) declares that author_id values must be ids that exist in authors, so the database can reject a book pointing at author 999 who does not exist, when enforcement is on.", he: "שורות 3 עד 6: הטבלה books מחזיקה id, title, ו-author_id, המפתח הזר. הביטוי REFERENCES authors(id) מצהיר שערכי author_id חייבים להיות מזהים שקיימים ב-authors, ולכן מסד הנתונים יכול לדחות ספר שמצביע על מחבר 999 שלא קיים, כשהאכיפה דלוקה." },
      { en: "Line 7: Three authors are inserted, including 'New Writer' with id 3, who has no books. She exists to test the other direction of unmatched rows in the exercise.", he: "שורה 7: שלושה מחברים מוכנסים, כולל 'New Writer' עם id 3, שאין לה ספרים. היא קיימת כדי לבדוק את הכיוון השני של שורות לא תואמות בתרגיל." },
      { en: "Line 8: Three books: Earthsea by author 1, Foundation by author 2, and Orphan Draft with author_id NULL, meaning no author assigned yet. That NULL row is the test case that separates LEFT JOIN from INNER JOIN.", he: "שורה 8: שלושה ספרים: Earthsea מאת מחבר 1, Foundation מאת מחבר 2, ו-Orphan Draft עם author_id שהוא NULL, כלומר עוד לא שויך מחבר. שורת ה-NULL הזו היא מקרה המבחן שמפריד LEFT JOIN מ-INNER JOIN." },
      { en: "Lines 10-11: The comments predict the difference before the query: LEFT JOIN keeps the orphan with NULL, INNER JOIN would silently drop it. Silent dropping is why join choice deserves a deliberate decision every time.", he: "שורות 10 עד 11: ההערות חוזות את ההבדל לפני השאילתה: LEFT JOIN משאיר את היתום עם NULL, INNER JOIN היה מפיל אותו בשקט. הפלה שקטה היא הסיבה שבחירת join ראויה להחלטה מכוונת בכל פעם." },
      { en: "Lines 12-13: SELECT b.title, a.name FROM books b: books is the left table, aliased b, and the selected columns are qualified with their table aliases so title clearly comes from books and name from authors.", he: "שורות 12 עד 13: הפקודה SELECT b.title, a.name FROM books b: הטבלה books היא הטבלה השמאלית, מכונה b, והעמודות הנבחרות מוסמכות בכינויי הטבלאות שלהן כדי ש-title בבירור בא מ-books ו-name מ-authors." },
      { en: "Line 14: LEFT JOIN authors a ON a.id = b.author_id is the matching rule: pair each book with the author whose id equals the book's author_id. Because it is LEFT, books with no match, the orphan, still appear, with NULL filling a.name.", he: "שורה 14: הביטוי LEFT JOIN authors a ON a.id = b.author_id הוא כלל ההתאמה: לזווג כל ספר עם המחבר שה-id שלו שווה ל-author_id של הספר. מכיוון שזה LEFT, ספרים בלי התאמה, היתום, עדיין מופיעים, כש-NULL ממלא את a.name." },
      { en: "Line 15: ORDER BY b.id makes the output order deterministic, book 1, 2, 3, so the NULL row's position is predictable when comparing with the INNER JOIN result below.", he: "שורה 15: הביטוי ORDER BY b.id הופך את סדר הפלט לקביע, ספר 1, 2, 3, ולכן מיקום שורת ה-NULL ניתן לחיזוי בהשוואה לתוצאת INNER JOIN למטה." },
      { en: "Lines 17-21: The same query with plain JOIN, which means INNER JOIN: only matched pairs survive. The output has two rows; Orphan Draft is gone, with no error and no warning. Numeric trace of the difference: LEFT gave 3 rows, INNER gives 2, and the missing row is exactly the data-quality problem you might be hunting.", he: "שורות 17 עד 21: אותה שאילתה עם JOIN רגיל, שפירושו INNER JOIN: רק זוגות תואמים שורדים. לפלט יש שתי שורות; Orphan Draft נעלם, בלי שגיאה ובלי אזהרה. מעקב מספרי של ההבדל: LEFT נתן 3 שורות, INNER נותן 2, והשורה החסרה היא בדיוק בעיית איכות הנתונים שאולי אתם צדים." },
    ]
  },
  {
    id: "many-to-many-junction",
    title: { en: "Many-to-many and junction tables", he: "רבים-לרבים וטבלאות קשר" },
    level: "advanced",
    description: {
      en: "A many-to-many relationship is one where rows on both sides can be linked to many rows on the other side: a book can have many tags, and a tag can label many books; a student takes many courses, and a course has many students. The previous lesson's foreign key handles many-to-one, where the many side stores the one side's id. Many-to-many cannot be stored that way. Putting a list of tag ids inside the books table, as text like '1,2', breaks everything: you cannot join on it cleanly, cannot enforce that the ids exist, cannot index or filter reliably, and updating one tag means rewriting strings. Putting book_id inside tags fails symmetrically, because a tag would need to repeat once per book. The relational solution is a third table, called a junction table or join table, whose rows are pairs: one row per link, holding the id from each side, like book_tags(book_id, tag_id). Each side then has a many-to-one relationship to the junction table, which foreign keys handle perfectly. The junction table's primary key is typically the pair itself, a composite primary key made of both columns together, which makes duplicate links impossible: the same book cannot be tagged 'classic' twice, because the pair (1, 2) can exist only once. Extra facts about the link itself, such as when the tag was added or a student's grade in a course, belong as additional columns on the junction table, because they describe the pairing, not either side alone. Querying across a many-to-many relationship takes two joins: from books to the junction table on book_id, then from the junction table to tags on tag_id. Row multiplication, warned about in the previous lesson, is expected here: a book with two tags appears twice in the result, once per tag, which is correct for listing but must be remembered when counting books, where COUNT(DISTINCT b.id) counts each book once despite repeated rows. DISTINCT means counting unique values only. Use a junction table whenever both sides can have many of the other. Do not use one for many-to-one, where a plain foreign key is simpler, and do not store comma-separated id lists in a column to avoid the extra table; that shortcut costs you integrity, queryability and sanity. Recognizing the relationship shape, one-to-many versus many-to-many, before designing tables is the core schema-design skill this pair of lessons builds.",
      he: "קשר רבים-לרבים (many-to-many) הוא קשר שבו שורות בשני הצדדים יכולות להיות מקושרות להרבה שורות בצד השני: לספר יכולות להיות הרבה תגיות, ותגית יכולה לסמן הרבה ספרים; תלמיד לוקח הרבה קורסים, ובקורס יש הרבה תלמידים. המפתח הזר מהשיעור הקודם מטפל ברבים-לאחד, שם הצד של הרבים שומר את מזהה הצד של האחד. רבים-לרבים לא יכול להישמר כך. שימת רשימת מזהי תגיות בתוך טבלת books, כטקסט כמו '1,2', שוברת הכול: אי אפשר לעשות join עליה בצורה נקייה, אי אפשר לאכוף שהמזהים קיימים, אי אפשר לאנדקס או לסנן באמינות, ועדכון תגית אחת פירושו שכתוב מחרוזות. שימת book_id בתוך tags נכשלת באופן סימטרי, כי תגית תצטרך לחזור פעם לכל ספר. הפתרון הרלציוני הוא טבלה שלישית, שנקראת טבלת קשר (junction table), שהשורות שלה הן זוגות: שורה אחת לכל קישור, שמחזיקה את המזהה מכל צד, כמו book_tags(book_id, tag_id). לכל צד יש אז קשר רבים-לאחד לטבלת הקשר, שמפתחות זרים מטפלים בו מושלם. המפתח הראשי של טבלת הקשר הוא בדרך כלל הזוג עצמו, מפתח ראשי מורכב שעשוי משתי העמודות יחד, מה שהופך קישורים כפולים לבלתי אפשריים: אותו ספר לא יכול להיות מתויג 'classic' פעמיים, כי הזוג (1, 2) יכול להתקיים רק פעם אחת. עובדות נוספות על הקישור עצמו, כמו מתי התגית נוספה או ציון של תלמיד בקורס, שייכות כעמודות נוספות בטבלת הקשר, כי הן מתארות את הזיווג, לא אף צד לבדו. שאילתה על פני קשר רבים-לרבים לוקחת שני joins: מ-books לטבלת הקשר על book_id, ואז מטבלת הקשר ל-tags על tag_id. הכפלת שורות, שהוזהרה בשיעור הקודם, צפויה כאן: ספר עם שתי תגיות מופיע פעמיים בתוצאה, פעם לכל תגית, מה שנכון לרישום אבל חייב להיזכר בספירת ספרים, שם COUNT(DISTINCT b.id) סופר כל ספר פעם אחת למרות שורות חוזרות. המילה DISTINCT פירושה ספירת ערכים ייחודיים בלבד. השתמשו בטבלת קשר בכל פעם שלשני הצדדים יכולים להיות רבים מהשני. אל תשתמשו באחת לרבים-לאחד, שם מפתח זר רגיל פשוט יותר, ואל תשמרו רשימות מזהים מופרדות בפסיקים בעמודה כדי להימנע מהטבלה הנוספת; הקיצור הזה עולה לכם בשלמות, ביכולת שאילתה ובשפיות. זיהוי צורת הקשר, אחד-לרבים מול רבים-לרבים, לפני תכנון טבלאות הוא כישור תכנון הסכמה המרכזי שזוג השיעורים הזה בונה."
    },
    language: "SQL",
    code: `-- Books and tags are many-to-many, so pairs live in a junction table.
CREATE TABLE books (id INTEGER PRIMARY KEY, title TEXT);
CREATE TABLE tags (id INTEGER PRIMARY KEY, label TEXT);
CREATE TABLE book_tags (
    book_id INTEGER REFERENCES books(id),
    tag_id  INTEGER REFERENCES tags(id),
    PRIMARY KEY (book_id, tag_id)
);
INSERT INTO books VALUES (1,'Earthsea'), (2,'Foundation');
INSERT INTO tags VALUES (1,'fantasy'), (2,'classic'), (3,'sci-fi');
INSERT INTO book_tags VALUES (1,1), (1,2), (2,2), (2,3);

-- Many-to-many needs two joins through the junction table.
SELECT b.title, t.label
FROM books b
JOIN book_tags bt ON bt.book_id = b.id
JOIN tags t       ON t.id = bt.tag_id
ORDER BY b.title, t.label;`,
    output: `title | label
Earthsea | classic
Earthsea | fantasy
Foundation | classic
Foundation | sci-fi`,
    exercise: {
      en: "Add a third book with no tags and rewrite the query with LEFT JOINs so it still appears, with NULL as its label. Then write a query counting tags per book, including zero, and explain where COUNT(t.id) versus COUNT(*) matters.",
      he: "הוסיפו ספר שלישי בלי תגיות ושכתבו את השאילתה עם LEFT JOIN כדי שהוא עדיין יופיע, עם NULL כתגית שלו. אחר כך כתבו שאילתה שסופרת תגיות לכל ספר, כולל אפס, והסבירו איפה COUNT(t.id) מול COUNT(*) חשוב."
    },
    steps: [
      { en: "Line 1: The comment states the relationship shape and the solution together: many-to-many, therefore a junction table. Recognizing the shape is what dictates the design.", he: "שורה 1: ההערה אומרת את צורת הקשר והפתרון יחד: רבים-לרבים, ולכן טבלת קשר. זיהוי הצורה הוא מה שמכתיב את התכנון." },
      { en: "Lines 2-3: The two entity tables, books and tags, each simple: id and a name. Neither contains any reference to the other; all linking lives in the third table.", he: "שורות 2 עד 3: שתי טבלאות הישויות, books ו-tags, כל אחת פשוטה: id ושם. אף אחת לא מכילה שום הפניה לשנייה; כל הקישור חי בטבלה השלישית." },
      { en: "Lines 4-8: book_tags, the junction table, holds only pairs of ids. Each column is a foreign key to its entity table, and the composite PRIMARY KEY (book_id, tag_id) makes each pair unique, so the same link cannot be inserted twice.", he: "שורות 4 עד 8: הטבלה book_tags, טבלת הקשר, מחזיקה רק זוגות של מזהים. כל עמודה היא מפתח זר לטבלת הישות שלה, והמפתח הראשי המורכב PRIMARY KEY (book_id, tag_id) הופך כל זוג לייחודי, ולכן אותו קישור לא יכול להיות מוכנס פעמיים." },
      { en: "Lines 9-10: Two books and three tags are inserted. Note 'classic' will label both books, and each book will carry two tags; that overlap is exactly what many-to-many means.", he: "שורות 9 עד 10: שני ספרים ושלוש תגיות מוכנסים. שימו לב ש-'classic' יסמן את שני הספרים, ולכל ספר יהיו שתי תגיות; החפיפה הזו היא בדיוק המשמעות של רבים-לרבים." },
      { en: "Line 11: Four link rows: Earthsea is fantasy and classic, Foundation is classic and sci-fi. Adding a tag to a book is inserting one pair row; removing it is deleting that row; neither entity table changes.", he: "שורה 11: ארבע שורות קישור: Earthsea הוא fantasy ו-classic, Foundation הוא classic ו-sci-fi. הוספת תגית לספר היא הכנסת שורת זוג אחת; הסרתה היא מחיקת השורה הזו; אף טבלת ישות לא משתנה." },
      { en: "Lines 13-14: The query starts from books, aliased b, selecting book title and tag label, two columns that live in tables with no direct reference between them. The junction table is the bridge.", he: "שורות 13 עד 14: השאילתה מתחילה מ-books, מכונה b, ובוחרת כותרת ספר ותווית תגית, שתי עמודות שחיות בטבלאות בלי הפניה ישירה ביניהן. טבלת הקשר היא הגשר." },
      { en: "Line 15: The first join connects books to book_tags on book_id: each book pairs with its link rows, one per tag it carries. After this join, Earthsea already appears twice, once for each of its two links.", he: "שורה 15: ה-join הראשון מחבר books ל-book_tags על book_id: כל ספר מזדווג עם שורות הקישור שלו, אחת לכל תגית שהוא נושא. אחרי ה-join הזה, Earthsea כבר מופיע פעמיים, פעם לכל אחד משני הקישורים שלו." },
      { en: "Line 16: The second join connects each link row to its tag on tag_id, bringing in the label text. Two hops, books to links to tags, is the standard many-to-many query pattern.", he: "שורה 16: ה-join השני מחבר כל שורת קישור לתגית שלה על tag_id, ומביא את טקסט התווית. שני דילוגים, books לקישורים ל-tags, הוא דפוס שאילתת רבים-לרבים הסטנדרטי." },
      { en: "Lines 17-18: ORDER BY b.title, t.label sorts by book, then tag alphabetically within each book, giving the printed four rows: Earthsea classic, Earthsea fantasy, Foundation classic, Foundation sci-fi. Four rows from two books is row multiplication working as intended; counting books here would need COUNT(DISTINCT b.id) to get 2, not 4.", he: "שורות 17 עד 18: הביטוי ORDER BY b.title, t.label ממיין לפי ספר, ואז תגית אלפביתית בתוך כל ספר, ונותן את ארבע השורות המודפסות: Earthsea classic, Earthsea fantasy, Foundation classic, Foundation sci-fi. ארבע שורות משני ספרים היא הכפלת שורות שעובדת כמתוכנן; ספירת ספרים כאן הייתה צריכה COUNT(DISTINCT b.id) כדי לקבל 2, לא 4." },
    ]
  },
  {
    id: "indexes-explain",
    title: { en: "Indexes: how a B-tree speeds reads and taxes writes", he: "אינדקסים: איך B-tree מאיץ קריאות וממסה כתיבות" },
    level: "advanced",
    description: {
      en: "An index is an auxiliary sorted structure that lets the database find rows by a column value without reading the whole table. Without an index, finding one user by email means a full table scan: reading every row and checking its email, O(n) work that is fine for a hundred rows and painful for ten million, especially when the query runs on every login. With an index on email, the database keeps emails sorted in a B-tree, a balanced tree structure whose nodes hold many keys and whose height stays tiny even for huge tables. Lookup walks down the tree, discarding most of the range at each level, reaching the matching row in about log steps, then fetches the row itself. The B-tree is a cousin of the binary search tree from the algorithms track, widened so each node holds many keys, matching how disks and memory pages are read in blocks. You do not have to guess whether an index is being used. EXPLAIN QUERY PLAN in SQLite, and EXPLAIN in PostgreSQL, prints the query plan, the strategy the database chose: SCAN means reading every row, SEARCH USING INDEX means jumping straight to matches. The query planner, the component that chooses strategies based on table statistics, may deliberately ignore an index when most of the table matches anyway, because jumping row by row through an index is then slower than one sequential scan. Indexes are not free, and their price is paid on writes: every INSERT, UPDATE or DELETE must also maintain each index on the table, updating the sorted structures, and indexes consume disk space and memory. Indexing every column therefore makes writes slow and storage fat. The craft is choosing: index columns you filter and join on often, especially foreign keys and lookup fields like email or username. Primary keys and UNIQUE columns already have indexes behind the scenes, which is why lookup by id is fast with no extra work. A multi-column index on (customer_id, created_at) serves filters on customer alone, or customer plus date, but not date alone, because sorting is by the first column first; column order in the index matters. Wrapping an indexed column in a function, like WHERE LOWER(email) = '...', can prevent index use, because the index stores raw emails, not lowered ones, unless the index is built on that expression. The working method is measure, do not guess: run EXPLAIN before and after adding an index, on realistic data volumes, and keep only indexes that demonstrably help real queries.",
      he: "אינדקס הוא מבנה ממוין עזר שמאפשר למסד הנתונים למצוא שורות לפי ערך עמודה בלי לקרוא את כל הטבלה. בלי אינדקס, מציאת משתמש אחד לפי אימייל פירושה סריקת טבלה מלאה: קריאת כל שורה ובדיקת האימייל שלה, עבודה של O(n) שסבירה למאה שורות וכואבת לעשרה מיליון, במיוחד כשהשאילתה רצה בכל התחברות. עם אינדקס על email, מסד הנתונים שומר אימיילים ממוינים ב-B-tree, מבנה עץ מאוזן שהצמתים שלו מחזיקים מפתחות רבים וגובהו נשאר זעיר גם לטבלאות ענקיות. חיפוש הולך במורד העץ, משליך את רוב הטווח בכל רמה, מגיע לשורה התואמת בערך ב-log צעדים, ואז שולף את השורה עצמה. ה-B-tree הוא בן דוד של עץ החיפוש הבינארי ממסלול האלגוריתמים, מורחב כך שכל צומת מחזיק מפתחות רבים, בהתאמה לאופן שבו דיסקים ודפי זיכרון נקראים בבלוקים. אתם לא צריכים לנחש אם אינדקס בשימוש. הפקודה EXPLAIN QUERY PLAN ב-SQLite, ו-EXPLAIN ב-PostgreSQL, מדפיסה את תוכנית השאילתה, האסטרטגיה שמסד הנתונים בחר: SCAN פירושו קריאת כל שורה, SEARCH USING INDEX פירושו קפיצה ישר להתאמות. מתכנן השאילתות, הרכיב שבוחר אסטרטגיות לפי סטטיסטיקות טבלה, עלול להתעלם בכוונה מאינדקס כשרוב הטבלה ממילא מתאימה, כי קפיצה שורה אחרי שורה דרך אינדקס איטית אז מסריקה רציפה אחת. אינדקסים אינם חינם, והמחיר שלהם משולם בכתיבות: כל INSERT, UPDATE או DELETE חייב גם לתחזק כל אינדקס על הטבלה, בעדכון המבנים הממוינים, ואינדקסים צורכים מקום דיסק וזיכרון. אינדוקס כל עמודה הופך לכן כתיבות לאיטיות ואת האחסון לשמן. המלאכה היא בחירה: אינדקסו עמודות שאתם מסננים ומחברים לפיהן לעיתים קרובות, במיוחד מפתחות זרים ושדות חיפוש כמו email או username. למפתחות ראשיים ולעמודות UNIQUE כבר יש אינדקסים מאחורי הקלעים, ולכן חיפוש לפי id מהיר בלי עבודה נוספת. אינדקס רב-עמודות על (customer_id, created_at) משרת סינונים על לקוח לבד, או לקוח ועוד תאריך, אבל לא תאריך לבד, כי המיון הוא לפי העמודה הראשונה קודם; סדר העמודות באינדקס חשוב. עטיפת עמודה מאונדקסת בפונקציה, כמו WHERE LOWER(email) = '...', יכולה למנוע שימוש באינדקס, כי האינדקס שומר אימיילים גולמיים, לא מונמכים, אלא אם האינדקס בנוי על הביטוי הזה. שיטת העבודה היא למדוד, לא לנחש: הריצו EXPLAIN לפני ואחרי הוספת אינדקס, על נפחי נתונים מציאותיים, ושמרו רק אינדקסים שעוזרים באופן מוכח לשאילתות אמיתיות."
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
      { en: "Lines 1-4: Setup: import sqlite3, in-memory database, cursor. The experiment needs enough rows for scan versus search to differ, which the next lines create.", he: "שורות 1 עד 4: הכנה: ייבוא sqlite3, מסד נתונים בזיכרון, cursor. הניסוי צריך מספיק שורות כדי שסריקה מול חיפוש יבדלו, מה שהשורות הבאות יוצרות." },
      { en: "Line 5: The users table has id primary key, email and name, with no index on email yet. Lookup by id is already indexed through the primary key; lookup by email is not, and that contrast is the experiment.", he: "שורה 5: לטבלת users יש id כמפתח ראשי, email ו-name, בלי אינדקס על email עדיין. חיפוש לפי id כבר מאונדקס דרך המפתח הראשי; חיפוש לפי email לא, והניגוד הזה הוא הניסוי." },
      { en: "Lines 6-9: 10,000 users are inserted, user0@example.com through user9999@example.com, generated by a list comprehension inside executemany. commit makes them permanent. Ten thousand rows is small for a database but plenty to show plan differences.", he: "שורות 6 עד 9: 10,000 משתמשים מוכנסים, user0@example.com עד user9999@example.com, נוצרים על ידי list comprehension בתוך executemany. הקריאה commit הופכת אותם לקבועים. עשרת אלפים שורות זה קטן למסד נתונים אבל מספיק להראות הבדלי תוכנית." },
      { en: "Lines 11-12: The comments define the two plan keywords to watch for: SCAN, read every row, versus SEARCH USING INDEX, jump straight to matches. The whole lesson is watching one word change.", he: "שורות 11 עד 12: ההערות מגדירות את שתי מילות המפתח של התוכנית לשים לב אליהן: SCAN, קריאת כל שורה, מול SEARCH USING INDEX, קפיצה ישר להתאמות. כל השיעור הוא צפייה במילה אחת משתנה." },
      { en: "Lines 13-17: EXPLAIN QUERY PLAN runs on the email lookup for user9999, deliberately the last user, the worst position for a scan. row[3] is the human-readable detail column of the plan. It prints SCAN users: SQLite will read rows one by one until it finds the email, up to 10,000 rows.", he: "שורות 13 עד 17: הפקודה EXPLAIN QUERY PLAN רצה על חיפוש האימייל של user9999, בכוונה המשתמש האחרון, המיקום הגרוע ביותר לסריקה. האיבר row[3] הוא עמודת הפירוט הקריאה של התוכנית. היא מדפיסה SCAN users: SQLite יקרא שורות אחת אחת עד שימצא את האימייל, עד 10,000 שורות." },
      { en: "Lines 19-20: The comments explain the index structure and its price: a sorted B-tree from email to row id, lookup in about log2(n) steps, roughly 14 for 10,000 rows, but every write must maintain it.", he: "שורות 19 עד 20: ההערות מסבירות את מבנה האינדקס ומחירו: B-tree ממוין מאימייל למזהה שורה, חיפוש בערך ב-log2(n) צעדים, בערך 14 ל-10,000 שורות, אבל כל כתיבה חייבת לתחזק אותו." },
      { en: "Lines 21-22: CREATE INDEX idx_users_email ON users (email) builds the index from existing rows, once. From now on the database maintains it automatically on every insert, update and delete; you never update an index by hand. The name idx_users_email follows the convention idx_table_column.", he: "שורות 21 עד 22: הפקודה CREATE INDEX idx_users_email ON users (email) בונה את האינדקס מהשורות הקיימות, פעם אחת. מעכשיו מסד הנתונים מתחזק אותו אוטומטית בכל הכנסה, עדכון ומחיקה; לעולם לא מעדכנים אינדקס ביד. השם idx_users_email עוקב אחרי המוסכמה idx_table_column." },
      { en: "Lines 24-28: The identical EXPLAIN QUERY PLAN now prints SEARCH users USING INDEX idx_users_email (email=?). Same query, same result, completely different strategy: SQLite walks the B-tree to the one matching email instead of scanning 10,000 rows.", he: "שורות 24 עד 28: אותה EXPLAIN QUERY PLAN מדפיסה עכשיו SEARCH users USING INDEX idx_users_email (email=?). אותה שאילתה, אותה תוצאה, אסטרטגיה שונה לגמרי: SQLite הולך ב-B-tree לאימייל התואם האחד במקום לסרוק 10,000 שורות." },
      { en: "Lines 30-32: The actual lookup runs and returns ('User 9999',), proving the index changed only the cost, not the answer. Indexes are a performance tool, never a correctness tool; results must be identical with and without them.", he: "שורות 30 עד 32: החיפוש עצמו רץ ומחזיר ('User 9999',), ומוכיח שהאינדקס שינה רק את העלות, לא את התשובה. אינדקסים הם כלי ביצועים, לעולם לא כלי נכונות; תוצאות חייבות להיות זהות איתם ובלעדיהם." },
    ]
  },
  {
    id: "transactions-acid",
    title: { en: "Transactions and ACID: all or nothing, even on crashes", he: "טרנזקציות ו-ACID: הכול או כלום, גם בקריסות" },
    level: "advanced",
    description: {
      en: "A transaction is a group of SQL statements treated as one indivisible unit: either all of them take effect together at commit, or none of them do, because a rollback undoes the whole group. The problem it solves is partial completion. Transferring money needs two updates, debit one account and credit another; if the program crashes, the power fails, or a check fails between the two, money would vanish or duplicate. Without transactions, every multi-step change is a corruption risk. With them, the database guarantees the group is atomic. That word is the first of four guarantees summarized as ACID. Atomicity: all or nothing, never half a transfer. Consistency: the database moves from one valid state to another, with all constraints, like CHECK (balance >= 0), holding before and after; a transaction that would break a constraint is rejected. Isolation: transactions running concurrently do not see each other's half-finished work; each behaves as if it ran alone, to a degree controlled by the isolation level. Durability: once commit reports success, the change survives crashes and power loss, because it has been forced to disk. Isolation levels trade speed against anomalies, strange effects of concurrency such as reading a balance another transaction is about to change, or two transactions both checking 'enough stock' and both selling the last item. PostgreSQL defaults to READ COMMITTED, where each statement sees data committed before it started; SERIALIZABLE is the strictest, making concurrent transactions behave as if run one after another, at some performance cost and with possible serialization errors your code must retry. SQLite effectively serializes writers, one writing transaction at a time, which is simple and safe but limits write concurrency. Inside a transaction, your own connection sees its uncommitted changes, so you can check intermediate results, like a balance going negative, and decide to roll back, while other connections still see the old committed state. The everyday traps are forgetting to commit, leaving changes invisible to others and locks held; leaving a transaction open while waiting for user input or a network call, blocking other writers the whole time; and assuming a sequence of separate commits is atomic when it is not. Keep transactions short, decide the rollback path before writing the happy path, and let the database, not application hope, keep the books balanced. In Python's sqlite3, INSERT and UPDATE open a transaction implicitly, which is why commit mattered in earlier lessons; BEGIN starts one explicitly, as this lesson shows.",
      he: "טרנזקציה היא קבוצת פקודות SQL שמטופלת כיחידה אחת בלתי ניתנת לחלוקה: או שכולן נכנסות לתוקף יחד ב-commit, או שאף אחת לא, כי rollback מבטל את כל הקבוצה. הבעיה שהיא פותרת היא השלמה חלקית. העברת כסף צריכה שני עדכונים, חיוב חשבון אחד וזיכוי אחר; אם התוכנית קורסת, החשמל נופל, או בדיקה נכשלת בין השניים, כסף היה נעלם או מוכפל. בלי טרנזקציות, כל שינוי רב-שלבי הוא סיכון השחתה. איתן, מסד הנתונים מבטיח שהקבוצה אטומית. המילה הזו היא הראשונה מארבע ערבויות שמסוכמות כ-ACID. אטומיות (Atomicity): הכול או כלום, לעולם לא חצי העברה. עקביות (Consistency): מסד הנתונים עובר ממצב תקין אחד לאחר, כשכל האילוצים, כמו CHECK (balance >= 0), מתקיימים לפני ואחרי; טרנזקציה שהייתה שוברת אילוץ נדחית. בידוד (Isolation): טרנזקציות שרצות במקביל לא רואות את העבודה החצי גמורה זו של זו; כל אחת מתנהגת כאילו רצה לבד, במידה שנשלטת על ידי רמת הבידוד. עמידות (Durability): ברגע ש-commit מדווח הצלחה, השינוי שורד קריסות והפסקות חשמל, כי הוא נכפה לדיסק. רמות בידוד מחליפות מהירות מול אנומליות, אפקטים מוזרים של מקביליות כמו קריאת יתרה שטרנזקציה אחרת עומדת לשנות, או שתי טרנזקציות ששתיהן בודקות 'יש מספיק מלאי' ושתיהן מוכרות את הפריט האחרון. ברירת המחדל של PostgreSQL היא READ COMMITTED, שם כל פקודה רואה נתונים שבוצעו לפני שהתחילה; SERIALIZABLE היא הנוקשה ביותר, וגורמת לטרנזקציות מקביליות להתנהג כאילו רצו אחת אחרי השנייה, במחיר ביצועים מסוים ועם שגיאות סידור אפשריות שהקוד שלכם חייב לנסות שוב. SQLite למעשה מסדר כותבים בטור, טרנזקציית כתיבה אחת בכל פעם, מה שפשוט ובטוח אבל מגביל מקביליות כתיבה. בתוך טרנזקציה, החיבור שלכם רואה את השינויים הלא מבוצעים שלו, ולכן אפשר לבדוק תוצאות ביניים, כמו יתרה שהולכת שלילית, ולהחליט לבצע rollback, בעוד חיבורים אחרים עדיין רואים את המצב הישן המבוצע. המלכודות היומיומיות הן שכחת commit, השארת שינויים בלתי נראים לאחרים ומנעולים מוחזקים; השארת טרנזקציה פתוחה בזמן המתנה לקלט משתמש או לקריאת רשת, תוך חסימת כותבים אחרים כל הזמן; והנחה שרצף של commits נפרדים הוא אטומי כשהוא לא. שמרו טרנזקציות קצרות, החליטו על נתיב ה-rollback לפני כתיבת הנתיב השמח, ותנו למסד הנתונים, לא לתקוות האפליקציה, לשמור על הספרים מאוזנים. ב-sqlite3 של Python, הפקודות INSERT ו-UPDATE פותחות טרנזקציה במשתמע, ולכן commit היה חשוב בשיעורים קודמים; הפקודה BEGIN מתחילה אחת במפורש, כפי שהשיעור הזה מראה."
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
      { en: "Lines 1-5: Setup and an accounts table with id, owner and balance. Note there is no CHECK (balance >= 0) here, deliberately, so the lesson can demonstrate checking inside the transaction; in production you would add that constraint as a second line of defense.", he: "שורות 1 עד 5: הכנה וטבלת accounts עם id, owner ו-balance. שימו לב שאין כאן CHECK (balance >= 0), בכוונה, כדי שהשיעור יוכל להדגים בדיקה בתוך הטרנזקציה; בפרודקשן הייתם מוסיפים את האילוץ הזה כקו הגנה שני." },
      { en: "Lines 6-8: Two accounts are seeded, Noa with 500 and Omer with 200, and committed. Total money in the system is 700, and every transfer must preserve that total.", he: "שורות 6 עד 8: שני חשבונות נזרעים, נועה עם 500 ועומר עם 200, ומבוצעים ב-commit. סך הכסף במערכת הוא 700, וכל העברה חייבת לשמר את הסך הזה." },
      { en: "Lines 10-11: balances() is a helper that reads both accounts in id order. It exists so the state can be printed before and after each transaction, proving what rollback and commit actually did.", he: "שורות 10 עד 11: הפונקציה balances() היא עוזר שקורא את שני החשבונות בסדר id. היא קיימת כדי שהמצב יוכל להיות מודפס לפני ואחרי כל טרנזקציה, תוך הוכחה מה rollback ו-commit באמת עשו." },
      { en: "Lines 13-14: The comments set the scenario: a transaction groups statements into one all-or-nothing unit, and we will attempt to transfer 700 from Noa, who only has 500. The debit will be applied, then the problem noticed, testing whether rollback can undo it.", he: "שורות 13 עד 14: ההערות קובעות את התרחיש: טרנזקציה מקבצת פקודות ליחידה אחת של הכול-או-כלום, וננסה להעביר 700 מנועה, שיש לה רק 500. החיוב ייושם, אחר כך הבעיה תובחן, בבדיקה אם rollback יכול לבטל אותו." },
      { en: "Line 15: BEGIN opens the transaction explicitly. From here until commit or rollback, the two updates form one unit, and other connections do not see their intermediate state.", he: "שורה 15: הפקודה BEGIN פותחת את הטרנזקציה במפורש. מכאן עד commit או rollback, שני העדכונים יוצרים יחידה אחת, וחיבורים אחרים לא רואים את מצב הביניים שלהם." },
      { en: "Lines 16-17: The debit subtracts 700 from Noa, taking her to -200 inside the transaction, and the credit adds 700 to Omer, taking him to 900. At this moment, inside this connection, the books show impossible balances; outside, other connections still see 500 and 200.", he: "שורות 16 עד 17: החיוב מחסיר 700 מנועה, לוקח אותה ל--200 בתוך הטרנזקציה, והזיכוי מוסיף 700 לעומר, לוקח אותו ל-900. ברגע הזה, בתוך החיבור הזה, הספרים מראים יתרות בלתי אפשריות; בחוץ, חיבורים אחרים עדיין רואים 500 ו-200." },
      { en: "Line 18: The check reads Noa's balance inside the transaction, seeing its own uncommitted -200, and detects insufficient funds. Reading your own writes before deciding is a core transaction pattern.", he: "שורה 18: הבדיקה קוראת את יתרת נועה בתוך הטרנזקציה, רואה את ה--200 הלא מבוצע של עצמה, ומזהה חוסר כספים. קריאת הכתיבות של עצמכם לפני החלטה היא דפוס טרנזקציה מרכזי." },
      { en: "Lines 19-20: conn.rollback() undoes both updates at once, debit and credit, as if neither happened. There is no moment, visible to anyone, where money existed twice or not at all. That is atomicity demonstrated.", he: "שורות 19 עד 20: הקריאה conn.rollback() מבטלת את שני העדכונים בבת אחת, חיוב וזיכוי, כאילו אף אחד לא קרה. אין רגע, נראה למישהו, שבו כסף התקיים פעמיים או בכלל לא. זו אטומיות כשהיא מודגמת." },
      { en: "Line 21: balances() prints [('Noa', 500), ('Omer', 200)], the original state, total still 700. The failed transfer left no trace in the data.", he: "שורה 21: הפונקציה balances() מדפיסה [('Noa', 500), ('Omer', 200)], המצב המקורי, הסך עדיין 700. ההעברה הכושלת לא השאירה עקבות בנתונים." },
      { en: "Lines 23-26: A valid transfer of 150 runs the same shape: BEGIN, debit Noa to 350, credit Omer to 350. Inside the transaction the intermediate state is again invisible to others until the decision point.", he: "שורות 23 עד 26: העברה תקינה של 150 רצה באותה צורה: BEGIN, חיוב נועה ל-350, זיכוי עומר ל-350. בתוך הטרנזקציה מצב הביניים שוב בלתי נראה לאחרים עד נקודת ההחלטה." },
      { en: "Line 27: conn.commit() publishes both updates together and, on a real file database, forces them to disk so a crash afterwards cannot lose them. That publishing-plus-durability is what commit means.", he: "שורה 27: הקריאה conn.commit() מפרסמת את שני העדכונים יחד, ובמסד נתונים אמיתי בקובץ כופה אותם לדיסק כך שקריסה אחר כך לא יכולה לאבד אותם. הפרסום-ועוד-עמידות הזה הוא המשמעות של commit." },
      { en: "Lines 28-29: Final balances print [('Noa', 350), ('Omer', 350)], total still 700, and the connection closes. Money moved, none created or destroyed, and the failed attempt in between changed nothing: the transaction guarantee in one output.", he: "שורות 28 עד 29: היתרות הסופיות מדפיסות [('Noa', 350), ('Omer', 350)], הסך עדיין 700, והחיבור נסגר. כסף זז, שום דבר לא נוצר או נהרס, והניסיון הכושל באמצע לא שינה כלום: ערבית הטרנזקציה בפלט אחד." },
    ]
  },
  {
    id: "normalization",
    title: { en: "Normalization: 1NF, 2NF, 3NF, and when to break the rules", he: "נרמול: 1NF, 2NF, 3NF, ומתי דווקא לשבור את הכללים" },
    level: "advanced",
    description: {
      en: "Normalization is the discipline of designing tables so each fact is stored exactly once. A fact is one piece of information, like a customer's city or a product's price. When the same fact is copied into many rows, updates become dangerous: change the city and you must find and update every copy, and missing even one leaves the database contradicting itself, with reports depending on which copy they read. Those failures are called update anomalies, and normalization is how schema design prevents them. The rules are organized as normal forms, levels of strictness. First normal form, 1NF, requires atomic values: each column holds one indivisible value, no comma-separated lists stuffed into a cell, and no repeating column groups like phone1, phone2, phone3. If a customer can have many phones, phones get their own table with one row per phone. Second normal form, 2NF, applies when a primary key is composite, made of several columns: every non-key column must depend on the whole key, not part of it. In order_items with key (order_id, product_id), qty depends on both together, how many of this product in this order, so it belongs there; but product name depends only on product_id, so storing it in order_items would repeat it on every line, violating 2NF. It belongs in products. Third normal form, 3NF, removes transitive dependencies, where a column depends on another non-key column rather than on the key: an orders table storing customer_city repeats a fact about the customer, reachable through customer_id, so city belongs in customers and is fetched with a join. The practical test for any column is: if this fact changes, how many rows must I touch? In a normalized schema the answer is one. The cost of normalization is that reading a full picture requires joins, which is exactly what joins are for, with indexes on foreign keys keeping them fast. Deliberate denormalization, intentionally duplicating a fact, still has legitimate uses: caching a computed order total on the order row for fast reports, or copying the product name and price onto an invoice line so historical invoices survive later renames and price changes, where the copy is not redundancy but a snapshot of the past. The difference is intent and documentation: normalize by default, denormalize on purpose for a measured reason, and write down why, including how the copies are kept consistent. Accidental duplication from lazy design is how databases rot; chosen duplication with a maintenance plan is engineering.",
      he: "נרמול (normalization) הוא המשמעת של תכנון טבלאות כך שכל עובדה נשמרת בדיוק פעם אחת. עובדה היא פיסת מידע אחת, כמו עיר של לקוח או מחיר של מוצר. כשאותה עובדה מועתקת להרבה שורות, עדכונים נעשים מסוכנים: שנו את העיר וחייבים למצוא ולעדכן כל עותק, ופספוס אפילו אחד משאיר את מסד הנתונים סותר את עצמו, עם דוחות שתלויים באיזה עותק הם קוראים. הכישלונות האלה נקראים אנומליות עדכון (update anomalies), ונרמול הוא הדרך שתכנון סכמה מונע אותם. הכללים מאורגנים כצורות נורמליות (normal forms), רמות של נוקשות. הצורה הנורמלית הראשונה, 1NF, דורשת ערכים אטומיים: כל עמודה מחזיקה ערך אחד בלתי ניתן לחלוקה, בלי רשימות מופרדות בפסיקים דחוסות לתא, ובלי קבוצות עמודות חוזרות כמו phone1, phone2, phone3. אם ללקוח יכולים להיות הרבה טלפונים, טלפונים מקבלים טבלה משלהם עם שורה אחת לכל טלפון. הצורה הנורמלית השנייה, 2NF, חלה כשמפתח ראשי הוא מורכב, עשוי מכמה עמודות: כל עמודה שאינה מפתח חייבת להיות תלויה במפתח כולו, לא בחלק ממנו. בטבלת order_items עם מפתח (order_id, product_id), הערך qty תלוי בשניהם יחד, כמה מהמוצר הזה בהזמנה הזו, ולכן הוא שייך שם; אבל שם מוצר תלוי רק ב-product_id, ולכן שמירתו ב-order_items הייתה חוזרת עליו בכל שורה, בהפרת 2NF. הוא שייך ל-products. הצורה הנורמלית השלישית, 3NF, מסירה תלויות טרנזיטיביות, שבהן עמודה תלויה בעמודה אחרת שאינה מפתח ולא במפתח: טבלת orders ששומרת customer_city חוזרת על עובדה על הלקוח, שנגישה דרך customer_id, ולכן העיר שייכת ל-customers ונשלפת עם join. המבחן המעשי לכל עמודה הוא: אם העובדה הזו משתנה, בכמה שורות אני חייב לגעת? בסכמה מנורמלת התשובה היא אחת. עלות הנרמול היא שקריאת תמונה מלאה דורשת joins, וזה בדיוק בשביל מה joins קיימים, כשאינדקסים על מפתחות זרים שומרים אותם מהירים. לנרמול הפוך מכוון (denormalization), שכפול מכוון של עובדה, עדיין יש שימושים לגיטימיים: שמירת סכום הזמנה מחושב בשורת ההזמנה לדוחות מהירים, או העתקת שם ומחיר מוצר לשורת חשבונית כדי שחשבוניות היסטוריות ישרדו שינויי שם ומחיר מאוחרים, שם העותק אינו יתירות אלא תמונת מצב של העבר. ההבדל הוא כוונה ותיעוד: נרמלו כברירת מחדל, שברו נרמול בכוונה מסיבה מדודה, ורשמו למה, כולל איך העותקים נשמרים עקביים. שכפול מקרי מתכנון עצל הוא הדרך שבה מסדי נתונים נרקבים; שכפול נבחר עם תוכנית תחזוקה הוא הנדסה."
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
      { en: "Lines 1-3: The comments contrast the bad design with the normalized one. One wide table repeating city, product name and price on every order line means one city change touches hundreds of rows; the normalized design stores each fact once.", he: "שורות 1 עד 3: ההערות מנגידות את התכנון הרע עם המנורמל. טבלה רחבה אחת שחוזרת על עיר, שם מוצר ומחיר בכל שורת הזמנה אומרת ששינוי עיר אחד נוגע במאות שורות; התכנון המנורמל שומר כל עובדה פעם אחת." },
      { en: "Line 4: customers holds id, name and city. City appears once per customer, not once per order, so Noa moving cities is a single-row UPDATE with no copies to miss. This is 3NF in action: city depends on the customer, so it lives with the customer.", he: "שורה 4: הטבלה customers מחזיקה id, name ו-city. העיר מופיעה פעם אחת לכל לקוח, לא פעם לכל הזמנה, ולכן מעבר של נועה לעיר אחרת הוא UPDATE של שורה אחת בלי עותקים לפספס. זה 3NF בפעולה: העיר תלויה בלקוח, ולכן היא חיה עם הלקוח." },
      { en: "Line 5: products holds id, name and price, each product fact once. A price change updates one row and applies consistently to every future join, instead of hunting copies across order lines.", he: "שורה 5: הטבלה products מחזיקה id, name ו-price, כל עובדת מוצר פעם אחת. שינוי מחיר מעדכן שורה אחת וחל בעקביות על כל join עתידי, במקום לצוד עותקים על פני שורות הזמנה." },
      { en: "Lines 6-9: orders is deliberately thin: its own id and customer_id, a foreign key to customers. An order row says who ordered, and nothing about the customer's city or name, because those facts live in customers and are one join away.", he: "שורות 6 עד 9: הטבלה orders דקה בכוונה: ה-id שלה ו-customer_id, מפתח זר ל-customers. שורת הזמנה אומרת מי הזמין, ושום דבר על עיר או שם הלקוח, כי העובדות האלה חיות ב-customers ונמצאות join אחד משם." },
      { en: "Line 10: The comment names the 2NF check for the next table: qty must depend on the whole composite key, order plus product together, and it does.", he: "שורה 10: ההערה מציינת את בדיקת 2NF לטבלה הבאה: qty חייב להיות תלוי במפתח המורכב כולו, הזמנה ועוד מוצר יחד, והוא כן." },
      { en: "Lines 11-16: order_items is the junction between orders and products, holding order_id, product_id and qty, with the pair as composite primary key. qty genuinely depends on both: the same Mouse appears with qty 2 in order 1 and qty 1 in order 2. Product name and price are absent, because they depend only on product_id and belong in products.", he: "שורות 11 עד 16: הטבלה order_items היא הקשר בין orders ל-products, מחזיקה order_id, product_id ו-qty, כשהזוג הוא מפתח ראשי מורכב. הערך qty באמת תלוי בשניהם: אותו Mouse מופיע עם qty 2 בהזמנה 1 ו-qty 1 בהזמנה 2. שם ומחיר מוצר חסרים, כי הם תלויים רק ב-product_id ושייכים ל-products." },
      { en: "Lines 17-20: Seed data: two customers, two products, two orders, three order lines. Order 1 is Noa buying one Keyboard and two Mice; order 2 is Omer buying one Mouse. Every fact sits in exactly one table.", he: "שורות 17 עד 20: נתוני זרע: שני לקוחות, שני מוצרים, שתי הזמנות, שלוש שורות הזמנה. הזמנה 1 היא נועה קונה Keyboard אחד ושני Mouse; הזמנה 2 היא עומר קונה Mouse אחד. כל עובדה יושבת בדיוק בטבלה אחת." },
      { en: "Line 22: The comment states the read-time bargain: joins rebuild the full picture when reading, so storage stays non-redundant. You pay with join work at read time, recovered by indexes, instead of paying with update anomalies forever.", he: "שורה 22: ההערה אומרת את עסקת זמן הקריאה: joins בונים מחדש את התמונה המלאה בקריאה, ולכן האחסון נשאר לא יתיר. משלמים בעבודת join בזמן קריאה, שמוחזרת על ידי אינדקסים, במקום לשלם באנומליות עדכון לנצח." },
      { en: "Lines 23-24: The SELECT assembles order id, customer name and city, product name, quantity, and a computed line_total, price times qty. line_total is computed, not stored; storing it would be denormalization, faster but now two places must agree forever.", he: "שורות 23 עד 24: הפקודה SELECT מרכיבה מזהה הזמנה, שם ועיר לקוח, שם מוצר, כמות, ו-line_total מחושב, מחיר כפול qty. הערך line_total מחושב, לא נשמר; שמירתו הייתה נרמול הפוך, מהיר יותר אבל עכשיו שני מקומות חייבים להסכים לנצח." },
      { en: "Lines 25-28: Three joins walk the relationships: orders to customers on customer_id, orders to order_items on order id, order_items to products on product_id. Each join follows a foreign key to the table where that fact lives.", he: "שורות 25 עד 28: שלושה joins הולכים על הקשרים: orders ל-customers על customer_id, orders ל-order_items על מזהה הזמנה, order_items ל-products על product_id. כל join עוקב אחרי מפתח זר לטבלה שבה העובדה הזו חיה." },
      { en: "Line 29: ORDER BY o.id, p.id sorts by order then product, giving the printed report: order 1 Keyboard 150.0, order 1 Mouse 120.0 (2 x 60), order 2 Mouse 60.0. The full picture is rebuilt with nothing stored twice, which is normalization's promise kept.", he: "שורה 29: הביטוי ORDER BY o.id, p.id ממיין לפי הזמנה ואז מוצר, ונותן את הדוח המודפס: הזמנה 1 Keyboard ב-150.0, הזמנה 1 Mouse ב-120.0 (2 כפול 60), הזמנה 2 Mouse ב-60.0. התמונה המלאה נבנית מחדש בלי שום דבר נשמר פעמיים, וזו הבטחת הנרמול כשהיא מקוימת." },
    ]
  },
  {
    id: "python-sqlite-jdbc-pool",
    title: { en: "Parameterized queries: stopping SQL injection", he: "שאילתות עם פרמטרים: עצירת SQL injection" },
    level: "expert",
    description: {
      en: "SQL injection is an attack where user input, pasted into SQL text, stops being data and becomes SQL code, letting an attacker change the meaning of your query. It has emptied and leaked real databases for decades, and it remains one of the most common serious vulnerabilities in web applications. The mechanism is simple. If code builds a query by string concatenation, like 'SELECT ... WHERE name = ' + name, then a name containing a quote can close the string early and append logic: the input Noa' OR '1'='1 turns the condition into name = 'Noa' OR '1'='1', and since '1'='1' is always true, the query returns every user, bypassing a login check built this way. Worse inputs can append whole additional statements or extract other tables. The defense is structural, not filtering: parameterized queries, also called prepared statements. You write the SQL with placeholders, question marks in Python's sqlite3, and pass the values separately. The database receives the query structure and the values through different channels, parses the structure first, and treats every value purely as data, never as code. The attack string is then searched literally as a username containing quotes and OR, matches nobody, and returns nothing. No escaping rules to remember, no blacklist to bypass; the separation makes injection impossible by construction. This is why placeholders were used in every lesson of this track from the very first INSERT: the habit is the security. Two limits to know: placeholders work for values, not for table names, column names or sort directions. If a sort column must come from user choice, validate it against a fixed allow-list in your code and insert the validated name, never the raw input. And parameterization protects the query structure; it does not hash passwords, check permissions, or validate that values make sense, which remain your job. The same pattern exists in every language: Java's JDBC, the standard Java database API, uses PreparedStatement with question-mark placeholders and setter methods like setString, with parameter indexes starting at 1; PostgreSQL drivers in Python often use %s placeholders instead of question marks. Learn the pattern once, recognize it everywhere. The rule to carry away is absolute: never build SQL by concatenating or formatting user input into the string, not even 'just this once' for an internal tool. Always placeholders, always values separately. The next lesson covers the other half of connecting from code: connection pools, and why servers reuse connections instead of opening new ones per query.",
      he: "SQL injection היא מתקפה שבה קלט משתמש, שמודבק לתוך טקסט SQL, מפסיק להיות נתונים ונעשה קוד SQL, ומאפשר לתוקף לשנות את משמעות השאילתה שלכם. היא רוקנה והדליפה מסדי נתונים אמיתיים במשך עשורים, ונשארת אחת הפגיעויות החמורות הנפוצות ביותר באפליקציות אינטרנט. המנגנון פשוט. אם קוד בונה שאילתה בשרשור מחרוזות, כמו 'SELECT ... WHERE name = ' + name, אז שם שמכיל מרכאה יכול לסגור את המחרוזת מוקדם ולהוסיף לוגיקה: הקלט Noa' OR '1'='1 הופך את התנאי ל-name = 'Noa' OR '1'='1', ומכיוון ש-'1'='1' תמיד נכון, השאילתה מחזירה כל משתמש, ועוקפת בדיקת התחברות שבנויה כך. קלטים גרועים יותר יכולים להוסיף פקודות שלמות נוספות או לחלץ טבלאות אחרות. ההגנה היא מבנית, לא סינון: שאילתות עם פרמטרים (parameterized queries), שנקראות גם prepared statements. כותבים את ה-SQL עם מצייני מקום, סימני שאלה ב-sqlite3 של Python, ומעבירים את הערכים בנפרד. מסד הנתונים מקבל את מבנה השאילתה ואת הערכים בערוצים שונים, מפענח את המבנה קודם, ומתייחס לכל ערך כנתונים בלבד, לעולם לא כקוד. מחרוזת התקיפה מחופשת אז מילולית כשם משתמש שמכיל מרכאות ו-OR, לא תואמת אף אחד, ולא מחזירה כלום. אין כללי בריחה לזכור, אין רשימה שחורה לעקוף; ההפרדה הופכת injection לבלתי אפשרי לפי בנייה. לכן מצייני מקום שימשו בכל שיעור במסלול הזה מה-INSERT הראשון ממש: ההרגל הוא האבטחה. שני גבולות לדעת: מצייני מקום עובדים לערכים, לא לשמות טבלאות, שמות עמודות או כיווני מיון. אם עמודת מיון חייבת לבוא מבחירת משתמש, אמתו אותה מול רשימת היתר קבועה בקוד שלכם והכניסו את השם המאומת, לעולם לא את הקלט הגולמי. ופרמטריזציה מגינה על מבנה השאילתה; היא לא מגבבת סיסמאות, בודקת הרשאות, או מאמתת שערכים הגיוניים, שנשארים העבודה שלכם. אותו דפוס קיים בכל שפה: ה-JDBC של Java, ממשק מסד הנתונים הסטנדרטי של Java, משתמש ב-PreparedStatement עם מצייני מקום של סימן שאלה ומתודות קביעה כמו setString, כשאינדקסי הפרמטרים מתחילים מ-1; דרייברים של PostgreSQL ב-Python משתמשים לעיתים קרובות במצייני מקום %s במקום סימני שאלה. למדו את הדפוס פעם אחת, זהו אותו בכל מקום. הכלל לקחת הלאה הוא מוחלט: לעולם אל תבנו SQL על ידי שרשור או עיצוב קלט משתמש לתוך המחרוזת, אפילו לא 'רק הפעם' לכלי פנימי. תמיד מצייני מקום, תמיד ערכים בנפרד. השיעור הבא מכסה את החצי השני של חיבור מהקוד: connection pools, ולמה שרתים משתמשים שוב בחיבורים במקום לפתוח חדשים לכל שאילתה."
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

# Java JDBC does the same thing with PreparedStatement and ? placeholders:
#   PreparedStatement ps = conn.prepareStatement(
#       "SELECT id, name, role FROM users WHERE name = ?");
#   ps.setString(1, name);   // parameter indexes start at 1 in JDBC
conn.close()`,
    output: `[{'id': 1, 'name': 'Noa', 'role': 'admin'}]
attack result: []`,
    exercise: {
      en: "Write a login check function that takes username and password, stores passwords only with a slow salted hash such as hashlib.pbkdf2_hmac with a random salt from secrets, never plain SHA-256, and queries with two ? placeholders. Prove that the injection string from the lesson cannot log in as Noa.",
      he: "כתבו פונקציית בדיקת התחברות שמקבלת שם משתמש וסיסמה, שומרת סיסמאות רק עם hash איטי ומלח אקראי, למשל hashlib.pbkdf2_hmac עם מלח מ-secrets, ולעולם לא SHA-256 רגיל, ושואלת עם שני סימני שאלה. הוכיחו שמחרוזת ה-injection מהשיעור לא יכולה להתחבר כנועה."
    },
    steps: [
      { en: "Line 1: sqlite3 again. The security lesson needs no new library; the defense is in how queries are written, not in extra tools.", he: "שורה 1: שוב sqlite3. שיעור האבטחה לא צריך ספרייה חדשה; ההגנה היא באופן שבו שאילתות נכתבות, לא בכלים נוספים." },
      { en: "Lines 3-5: Connection, row_factory, cursor. row_factory = sqlite3.Row makes result rows accessible by column name, row['name'], like dicts, instead of only by position. It is a readability convenience, unrelated to security.", he: "שורות 3 עד 5: חיבור, row_factory, cursor. ההגדרה row_factory = sqlite3.Row הופכת שורות תוצאה לנגישות לפי שם עמודה, row['name'], כמו dicts, במקום רק לפי מיקום. זו נוחות קריאות, לא קשורה לאבטחה." },
      { en: "Lines 6-9: A users table with name and role, seeded with Noa the admin and Omer the viewer, inserted through placeholders and committed. Roles make the stakes concrete: injection here could mean becoming admin.", he: "שורות 6 עד 9: טבלת users עם name ו-role, זרועה בנועה המנהלת ועומר הצופה, מוכנסת דרך מצייני מקום ומבוצעת. תפקידים הופכים את הסיכון למוחשי: injection כאן יכול להיות להפוך למנהל." },
      { en: "Line 11: find_user takes a name, exactly the kind of value that in a real app comes from a login form, fully attacker-controlled. Everything depends on how this value enters the query.", he: "שורה 11: הפונקציה find_user לוקחת שם, בדיוק סוג הערך שבאפליקציה אמיתית בא מטופס התחברות, בשליטת תוקף מלאה. הכול תלוי באופן שבו הערך הזה נכנס לשאילתה." },
      { en: "Lines 12-14: The comments state the defense and the prohibition: placeholder, value travels separately, never f-strings or concatenation. If you remember one comment from this track, make it this one.", he: "שורות 12 עד 14: ההערות אומרות את ההגנה והאיסור: מציין מקום, ערך נוסע בנפרד, לעולם לא f-strings או שרשור. אם אתם זוכרים הערה אחת מהמסלול הזה, שתהיה זו." },
      { en: "Lines 15-17: The query text contains ? where the name belongs, and the tuple (name,) supplies the value separately. The trailing comma matters: (name,) is a one-element tuple, while (name) is just the string in parentheses, which would be treated as a sequence of characters. fetchall returns all matching rows, here zero or one.", he: "שורות 15 עד 17: טקסט השאילתה מכיל ? איפה שהשם שייך, וה-tuple שהוא (name,) מספק את הערך בנפרד. הפסיק בסוף חשוב: (name,) הוא tuple עם איבר אחד, בעוד (name) הוא רק המחרוזת בסוגריים, שהייתה מטופלת כרצף תווים. הפונקציה fetchall מחזירה את כל השורות התואמות, כאן אפס או אחת." },
      { en: "Line 19: A normal lookup for 'Noa' prints her row as a dict: id 1, name Noa, role admin. Parameterization changes nothing for honest input; it only neutralizes hostile input.", he: "שורה 19: חיפוש רגיל עבור 'Noa' מדפיס את השורה שלה כ-dict: id שהוא 1, name שהוא Noa, role שהוא admin. פרמטריזציה לא משנה כלום לקלט כן; היא רק מנטרלת קלט עוין." },
      { en: "Lines 21-22: The attack string Noa' OR '1'='1 is the classic injection payload. With string-built SQL it would produce WHERE name = 'Noa' OR '1'='1', always true, returning every user including the admin.", he: "שורות 21 עד 22: מחרוזת התקיפה Noa' OR '1'='1 היא מטען ה-injection הקלאסי. עם SQL בנוי ממחרוזות היא הייתה מפיקה WHERE name = 'Noa' OR '1'='1', תמיד נכון, ומחזירה כל משתמש כולל המנהל." },
      { en: "Line 23: Through the parameterized find_user, the attack prints attack result: [], an empty list. The whole string, quotes and OR included, was compared literally against usernames, matched nobody, and the query structure never changed. That empty list is the defense working.", he: "שורה 23: דרך find_user עם הפרמטרים, התקיפה מדפיסה attack result: [], רשימה ריקה. כל המחרוזת, כולל מרכאות ו-OR, הושוותה מילולית מול שמות משתמשים, לא תאמה אף אחד, ומבנה השאילתה לעולם לא השתנה. הרשימה הריקה הזו היא ההגנה עובדת." },
      { en: "Lines 25-28: The Java equivalent in comments: PreparedStatement with the same ? placeholder, and setString(1, name) binding the value, with JDBC parameter indexes starting at 1 instead of 0. Same separation of structure and data, same protection.", he: "שורות 25 עד 28: המקבילה ב-Java בהערות: PreparedStatement עם אותו מציין מקום ?, ו-setString(1, name) שקושר את הערך, כשאינדקסי פרמטרים ב-JDBC מתחילים מ-1 במקום 0. אותה הפרדה של מבנה ונתונים, אותה הגנה." },
      { en: "Line 29: The connection closes cleanly. In server code, connections are usually returned to a pool rather than closed, which is the next lesson's topic.", he: "שורה 29: החיבור נסגר בצורה נקייה. בקוד שרת, חיבורים בדרך כלל מוחזרים ל-pool במקום להיסגר, וזה נושא השיעור הבא." },
    ]
  },
  {
    id: "connection-pools",
    title: { en: "Connection pools: reusing expensive connections", he: "Connection pools: שימוש חוזר בחיבורים יקרים" },
    level: "expert",
    description: {
      en: "Opening a database connection is expensive. For a server database like PostgreSQL it involves a network round trip, a handshake where client and server agree on protocol and encryption, authentication of user and password, and session setup on the server, allocating memory and state for your connection. That can take milliseconds to tens of milliseconds, which sounds small until a web server handling hundreds of requests per second opens a fresh connection per request and spends more time connecting than querying, while the database drowns under connection churn. A connection pool solves this by keeping a small set of ready-made connections open and lending them out: a request borrows a connection, runs its queries, and returns it to the pool instead of closing it, so the next request reuses the warm connection immediately. Returning is not closing; the physical connection stays alive in the pool. In Java, the standard pool library is HikariCP, used through JDBC, Java's database API; in Python, frameworks and drivers provide pools similarly, and even with SQLite, reusing one connection is the normal pattern for an application. Pool size, the maximum number of connections kept, is a real tuning knob. Too small, and requests queue waiting for a free connection while the database sits idle. Too large, and the database itself is overwhelmed, because each connection costs server memory and scheduling, and hundreds of simultaneous queries thrash instead of progressing. A common starting point is a small pool, on the order of ten connections per application instance, adjusted by measurement, not by guessing bigger is better. The classic pool disaster is the leak: code borrows a connection and fails to return it, often because an exception skipped the return line, so the pool slowly empties until every request waits forever and the application hangs while the database is perfectly healthy. The defense is structured cleanup that runs even on exceptions: context managers with 'with' in Python, try-with-resources in Java, so returning the connection is automatic rather than remembered. Related discipline: return connections promptly, never hold one while waiting for user input or slow network calls, and keep transactions short, because a borrowed connection inside an open transaction also holds locks. This lesson simulates a tiny pool in Python so the borrow, return, exhaustion and reuse mechanics are visible. The simulation uses SQLite in-memory connections, where opening is cheap; the mechanics are the same, and with a network database the savings are the point. Use a pool whenever many requests or threads share a database. For a single script running a few queries, one plain connection, opened and closed, is simpler and correct.",
      he: "פתיחת חיבור למסד נתונים היא יקרה. למסד נתונים שרת כמו PostgreSQL היא כוללת סיבוב רשת, לחיצת יד (handshake) שבה לקוח ושרת מסכימים על פרוטוקול והצפנה, אימות משתמש וסיסמה, והקמת session בשרת, הקצאת זיכרון ומצב לחיבור שלכם. זה יכול לקחת מילישניות עד עשרות מילישניות, מה שנשמע קטן עד ששרת אינטרנט שמטפל במאות בקשות בשנייה פותח חיבור חדש לכל בקשה ומבלה יותר זמן בחיבור מאשר בשאילתה, בעוד מסד הנתונים טובע בתחלופת חיבורים. Connection pool פותר את זה על ידי שמירת סט קטן של חיבורים מוכנים פתוחים והשאלתם: בקשה שואלת חיבור, מריצה את השאילתות שלה, ומחזירה אותו ל-pool במקום לסגור אותו, ולכן הבקשה הבאה משתמשת שוב בחיבור החם מיד. החזרה אינה סגירה; החיבור הפיזי נשאר חי ב-pool. ב-Java, ספריית ה-pool הסטנדרטית היא HikariCP, בשימוש דרך JDBC, ממשק מסד הנתונים של Java; ב-Python, מסגרות ודרייברים מספקים pools באופן דומה, ואפילו עם SQLite, שימוש חוזר בחיבור אחד הוא הדפוס הרגיל לאפליקציה. גודל ה-pool, מספר החיבורים המרבי שנשמר, הוא כפתור כוונון אמיתי. קטן מדי, ובקשות עומדות בתור מחכות לחיבור פנוי בעוד מסד הנתונים יושב בטל. גדול מדי, ומסד הנתונים עצמו מוצף, כי כל חיבור עולה זיכרון שרת ותזמון, ומאות שאילתות בו זמנית מתרסקות במקום להתקדם. נקודת התחלה נפוצה היא pool קטן, בסדר גודל של עשרה חיבורים למופע אפליקציה, מותאם במדידה, לא בניחוש שגדול יותר טוב יותר. אסון ה-pool הקלאסי הוא הדליפה: קוד שואל חיבור ולא מחזיר אותו, לעיתים קרובות כי חריגה דילגה על שורת ההחזרה, ולכן ה-pool מתרוקן לאט עד שכל בקשה מחכה לנצח והאפליקציה תקועה בעוד מסד הנתונים בריא לגמרי. ההגנה היא ניקוי מובנה שרץ גם בחריגות: context managers עם 'with' ב-Python, try-with-resources ב-Java, כדי שהחזרת החיבור תהיה אוטומטית ולא זכורה. משמעת קשורה: החזירו חיבורים במהירות, לעולם אל תחזיקו אחד בזמן המתנה לקלט משתמש או לקריאות רשת איטיות, ושמרו טרנזקציות קצרות, כי חיבור שאול בתוך טרנזקציה פתוחה גם מחזיק מנעולים. השיעור הזה מסמלץ pool זעיר ב-Python כדי שמכניקת השאילה, החזרה, מיצוי ושימוש חוזר תהיה נראית. הסימולציה משתמשת בחיבורי SQLite בזיכרון, שם פתיחה זולה; המכניקה זהה, ועם מסד נתונים ברשת החיסכון הוא הנקודה. השתמשו ב-pool בכל פעם שבקשות או תהליכונים רבים חולקים מסד נתונים. לסקריפט יחיד שמריץ כמה שאילתות, חיבור רגיל אחד, נפתח ונסגר, פשוט ונכון יותר."
    },
    language: "Python",
    code: `# A tiny connection pool simulation: borrow, use, return, reuse.
import sqlite3
from collections import deque

class Pool:
    def __init__(self, size):
        # Pre-open size connections and keep them ready.
        self.free = deque(sqlite3.connect(":memory:") for _ in range(size))
        self.size = size

    def borrow(self):
        if not self.free:
            return None          # exhausted: caller must wait or fail
        return self.free.popleft()

    def give_back(self, conn):
        self.free.append(conn)   # return to pool, do NOT close it

pool = Pool(2)
a = pool.borrow()
b = pool.borrow()
print("borrowed two, free left:", len(pool.free))
print("third borrow (exhausted):", pool.borrow())

pool.give_back(a)
c = pool.borrow()
print("reused same connection object:", c is a)

# Java servers do this with HikariCP over JDBC: borrow from the pool,
# run PreparedStatements, return the connection in try-with-resources
# so an exception can never leak it and drain the pool.`,
    output: `borrowed two, free left: 0
third borrow (exhausted): None
reused same connection object: True`,
    exercise: {
      en: "Extend the simulation so borrow() raises a clear PoolExhausted error instead of returning None, and wrap usage in a context manager that always gives the connection back, even when the block raises. Prove the pool survives an exception inside the block.",
      he: "הרחיבו את הסימולציה כך ש-borrow() זורק שגיאת PoolExhausted ברורה במקום להחזיר None, ועטפו שימוש ב-context manager שתמיד מחזיר את החיבור, גם כשהבלוק זורק. הוכיחו שה-pool שורד חריגה בתוך הבלוק."
    },
    steps: [
      { en: "Line 1: The comment frames the simulation and its four verbs: borrow, use, return, reuse. Real pools add waiting, timeouts and health checks, but this skeleton is the mechanism.", he: "שורה 1: ההערה ממסגרת את הסימולציה וארבעת הפעלים שלה: לשאול, להשתמש, להחזיר, להשתמש שוב. Pools אמיתיים מוסיפים המתנה, timeouts ובדיקות בריאות, אבל השלד הזה הוא המנגנון." },
      { en: "Lines 2-3: sqlite3 supplies the connections, deque supplies the free-list. A deque is used because borrowing takes from the front and returning adds to the back, both O(1), as in the queue lesson.", he: "שורות 2 עד 3: המודול sqlite3 מספק את החיבורים, deque מספק את רשימת הפנויים. נעשה שימוש ב-deque כי שאילה לוקחת מהחזית והחזרה מוסיפה מאחור, שניהם O(1), כמו בשיעור התור." },
      { en: "Lines 5-9: Pool.__init__ pre-opens size connections and stores them in the free deque. Pre-opening is the point: the expensive connection setup is paid once, up front, not per request. self.size remembers the capacity.", he: "שורות 5 עד 9: המתודה Pool.__init__ פותחת מראש size חיבורים ושומרת אותם ב-deque הפנויים. פתיחה מראש היא הנקודה: הקמת החיבור היקרה משולמת פעם אחת, מראש, לא לכל בקשה. המשתנה self.size זוכר את הקיבולת." },
      { en: "Lines 11-14: borrow returns None when the pool is exhausted, meaning all connections are currently lent out. Real pools usually make the caller wait up to a timeout instead; returning None here makes exhaustion visible in the output. Otherwise popleft hands out the front free connection.", he: "שורות 11 עד 14: המתודה borrow מחזירה None כשה-pool מוצה, כלומר כל החיבורים מושאלים כרגע. Pools אמיתיים בדרך כלל גורמים לקורא לחכות עד timeout במקום; החזרת None כאן הופכת מיצוי לנראה בפלט. אחרת popleft מוסר את החיבור הפנוי הקדמי." },
      { en: "Lines 16-17: give_back appends the connection to the free deque. The comment carries the crucial distinction: return to pool, do not close. Closing would destroy the warm connection the pool exists to preserve.", he: "שורות 16 עד 17: המתודה give_back מוסיפה את החיבור ל-deque הפנויים. ההערה נושאת את ההבחנה המכרעת: להחזיר ל-pool, לא לסגור. סגירה הייתה הורסת את החיבור החם שה-pool קיים כדי לשמר." },
      { en: "Lines 19-22: A pool of 2 is created and both connections are borrowed as a and b. The print confirms free left: 0; the pool is now fully lent out, simulating two requests in flight.", he: "שורות 19 עד 22: נוצר pool של 2 ושני החיבורים נשאלים כ-a ו-b. ההדפסה מאשרת free left: 0; ה-pool עכשיו מושאל לגמרי, בסימולציה של שתי בקשות באוויר." },
      { en: "Line 23: A third borrow prints None: exhausted. In a real server this request would wait, time out, or fail fast, depending on pool configuration; what it must not do is silently open unlimited new connections and overwhelm the database.", he: "שורה 23: שאילה שלישית מדפיסה None: מוצה. בשרת אמיתי הבקשה הזו הייתה מחכה, נגמר לה הזמן, או נכשלת מהר, לפי הגדרת ה-pool; מה שהיא לא חייבת לעשות הוא לפתוח בשקט חיבורים חדשים בלי גבול ולהציף את מסד הנתונים." },
      { en: "Lines 25-27: Connection a is returned, then borrowed again as c, and 'c is a' prints True: literally the same connection object came back, with no new handshake. That identity check is reuse made visible, and it is where the performance saving lives.", he: "שורות 25 עד 27: חיבור a מוחזר, אחר כך נשאל שוב כ-c, והביטוי 'c is a' מדפיס True: ממש אותו אובייקט חיבור חזר, בלי לחיצת יד חדשה. בדיקת הזהות הזו היא שימוש חוזר כשהוא נעשה נראה, ושם חיסכון הביצועים חי." },
      { en: "Lines 29-31: The closing comments map the simulation to production Java: HikariCP manages the pool over JDBC, PreparedStatements run the queries, and try-with-resources guarantees return even on exceptions, preventing the leak that drains pools. Python's 'with' plays the same guaranteeing role.", he: "שורות 29 עד 31: ההערות הסוגרות ממפות את הסימולציה ל-Java בייצור: HikariCP מנהל את ה-pool על JDBC, פקודות PreparedStatement מריצות את השאילתות, ו-try-with-resources מבטיח החזרה גם בחריגות, ומונע את הדליפה שמרוקנת pools. המילה 'with' של Python משחקת אותו תפקיד מבטיח." },
    ]
  },
];

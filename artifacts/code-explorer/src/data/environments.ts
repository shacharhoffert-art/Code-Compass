import type { Localized } from "./learning";

export interface EnvLesson { id: string; title: Localized; level: "intermediate" | "advanced" | "expert"; description: Localized; code: string; output?: string; steps?: Localized[]; exercise: Localized }

export const linuxTrack: EnvLesson[] = [
  {
    id: "env-command-line-navigation",
    title: { en: "The command line and navigation", he: "שורת הפקודה וניווט" },
    level: "intermediate",
    description: {
      en: "The command line is the text interface where you type commands to the shell, the program that reads them and runs other programs. It exists because text commands can be repeated, combined and automated in ways clicking cannot, and because servers usually offer nothing else. The shell always sits in one current directory, the folder your commands act on by default, and navigation means knowing where you are and moving deliberately. pwd prints the current directory, ls lists what is there, and cd changes directory. A path is a folder or file address. An absolute path starts with / and works identically from anywhere, because it starts at the root, the top of the whole filesystem tree. A relative path is resolved from your current directory, so .. means the parent folder of wherever you are, and the same relative command can succeed in one folder and fail in another. That is the classic beginner trap: the command is fine, the place you ran it from is wrong, and pwd is the first diagnostic. The tilde ~ is shorthand the shell expands to your home directory before the command runs. The standard Linux layout puts system configuration in /etc, user files in /home, logs in /var/log and programs in /usr/bin, so knowing the map tells you where to look before you search. Use absolute paths in scripts, where the starting folder is uncertain, and relative paths interactively, where you can see where you stand.",
      he: "שורת הפקודה היא ממשק הטקסט שבו מקלידים פקודות ל־shell, התוכנית שקוראת אותן ומריצה תוכניות אחרות. היא קיימת כי פקודות טקסט אפשר לחזור עליהן, לשלב ולאטמט בדרכים שלחיצות לא מאפשרות, וכי שרתים בדרך כלל לא מציעים שום דבר אחר. ה־shell תמיד נמצא בתיקייה נוכחית אחת, התיקייה שהפקודות שלכם פועלות עליה כברירת מחדל, וניווט פירושו לדעת איפה אתם ולנוע במכוון. הפקודה pwd מדפיסה את התיקייה הנוכחית, ls מציגה מה יש שם, ו־cd מחליפה תיקייה. נתיב הוא כתובת של תיקייה או קובץ. נתיב מוחלט מתחיל ב־/ ועובד זהה מכל מקום, כי הוא מתחיל בשורש, ראש עץ מערכת הקבצים כולו. נתיב יחסי נפתר מהתיקייה הנוכחית שלכם, אז .. אומר תיקיית ההורה של איפה שאתם, ואותה פקודה יחסית יכולה להצליח בתיקייה אחת ולהיכשל באחרת. זו מלכודת המתחילים הקלאסית: הפקודה בסדר, המקום שממנו הרצתם אותה שגוי, ו־pwd היא האבחנה הראשונה. הסימן ~ הוא קיצור שה־shell מרחיב לתיקיית הבית שלכם לפני שהפקודה רצה. המבנה הסטנדרטי של Linux שם הגדרות מערכת ב־/etc, קבצי משתמש ב־/home, לוגים ב־/var/log ותוכניות ב־/usr/bin, כך שהיכרות עם המפה אומרת איפה לחפש לפני שמחפשים. השתמשו בנתיבים מוחלטים בסקריפטים, שם תיקיית ההתחלה לא ודאית, ובנתיבים יחסיים באופן אינטראקטיבי, שם רואים איפה עומדים."
    },
    code: `pwd                       # where am I?
ls                        # list current directory
ls -la                    # long format, including hidden files
cd /home/shachar/projects # absolute path, starts with /
cd ..                     # relative: one level up
cd ~/projects             # ~ is your home directory
cd -                      # jump back to previous directory
ls /etc                   # system configuration lives here`,
    output: `/home/shachar
projects  notes.txt  .bashrc
total 24
drwxr-xr-x  4 shachar shachar 4096 Dec 25 15:00 .
drwxr-xr-x 18 shachar shachar 4096 Dec 25 14:32 ..
-rw-r--r--  1 shachar shachar  220 Dec 25 14:32 .bashrc
drwxr-xr-x  3 shachar shachar 4096 Dec 25 15:00 projects`,
    steps: [
      { en: "Line 1: pwd prints the absolute path of the current directory. The shell always has exactly one, and every relative path you type is resolved from there, so pwd is the first command when something is not found.", he: "שורה 1: הפקודה pwd מדפיסה את הנתיב המוחלט של התיקייה הנוכחית. ל-shell תמיד יש בדיוק אחת, וכל נתיב יחסי שמקלידים נפתר ממנה, אז pwd היא הפקודה הראשונה כשמשהו לא נמצא." },
      { en: "Lines 2-3: ls lists visible entries; ls -la uses long format (-l: permissions, owner, size, date) and shows hidden files (-a) whose names start with a dot, like .bashrc. The . and .. entries are the current and parent directories.", he: "שורות 2 עד 3: הפקודה ls מציגה רשומות גלויות; ls -la משתמשת בפורמט ארוך (-l: הרשאות, בעלים, גודל, תאריך) ומראה קבצים מוסתרים (-a) ששמם מתחיל בנקודה, כמו .bashrc. הרשומות . ו-.. הן התיקייה הנוכחית וההורה." },
      { en: "Lines 4-5: cd /home/shachar/projects is an absolute path: it works identically from anywhere because it starts at the root /. cd .. is relative: .. always means the parent of wherever you are now.", he: "שורות 4 עד 5: הפקודה cd /home/shachar/projects היא נתיב מוחלט: היא עובדת זהה מכל מקום כי היא מתחילה בשורש /. הפקודה cd .. היא יחסית: .. תמיד אומר ההורה של איפה שאתם עכשיו." },
      { en: "Line 6: The tilde ~ is expanded by the shell to your home directory before the command runs, so cd ~/projects means cd /home/shachar/projects. Note it only expands at the start of a word, not inside quotes.", he: "שורה 6: הסימן ~ מורחב על ידי ה-shell לתיקיית הבית שלכם לפני שהפקודה רצה, אז cd ~/projects אומר cd /home/shachar/projects. שימו לב שהוא מורחב רק בתחילת מילה, לא בתוך מרכאות." },
      { en: "Line 7: cd - jumps back to the previous directory, like a back button, and prints where it landed. Repeating cd - toggles between two directories, handy when copying files back and forth.", he: "שורה 7: הפקודה cd - קופצת חזרה לתיקייה הקודמת, כמו כפתור חזרה, ומדפיסה לאן הגיעה. חזרה על cd - מחליפה בין שתי תיקיות, נוח כשמעתיקים קבצים הלוך ושוב." },
      { en: "Line 8: ls /etc works without moving there, because most commands accept a path argument. Knowing the layout helps: /etc for system config, /home for users, /var/log for logs, /usr/bin for programs.", he: "שורה 8: הפקודה ls /etc עובדת בלי לעבור לשם, כי רוב הפקודות מקבלות ארגומנט נתיב. היכרות עם המבנה עוזרת: /etc להגדרות מערכת, /home למשתמשים, /var/log ללוגים, /usr/bin לתוכניות." },
      { en: "Trace the sequence: pwd says you are in /home/shachar, ls -la shows projects and the hidden .bashrc, cd /home/shachar/projects moves by absolute path, cd .. steps back to /home/shachar, cd ~/projects returns by the home shorthand, and cd - toggles back to the previous directory, printing where it landed.", he: "עקבו אחרי הרצף: pwd אומרת שאתם ב־/home/shachar, הפקודה ls -la מראה את projects ואת .bashrc המוסתר, cd /home/shachar/projects עוברת בנתיב מוחלט, cd .. חוזרת צעד ל־/home/shachar, cd ~/projects חוזרת בקיצור הבית, ו־cd - מחליפה חזרה לתיקייה הקודמת ומדפיסה לאן הגיעה." },
    ],
    exercise: {
      en: "From your home directory, print where you are, list hidden files, move into a subfolder with a relative path, then return home with cd and verify with pwd.",
      he: "מתיקיית הבית, הדפיסו איפה אתם, הציגו קבצים מוסתרים, עברו לתת-תיקייה בנתיב יחסי, ואז חזרו הביתה עם cd ואמתו עם pwd."
    }
  },
  {
    id: "env-working-with-files",
    title: { en: "Working with files", he: "עבודה עם קבצים" },
    level: "intermediate",
    description: {
      en: "Working with files from the terminal means creating, copying, moving, reading and deleting them with short commands instead of a graphical file manager. It matters because the same commands work on a server over a remote connection, inside scripts, and on hundreds of files at once, none of which clicking scales to. mkdir creates folders, touch creates an empty file, cp copies, mv moves or renames, and rm deletes. Reading has its own tools because printing a huge file floods the screen: cat prints a whole short file, less pages through a long one screen by screen, head shows the first lines and tail the last lines, where log files, records of events a program writes as it runs, keep their newest entries. tail -f follows a log live, printing each new line as it is appended, until you stop it with Ctrl+C. The one irreversible idea here is deletion: unlike a graphical trash bin, rm deletes immediately and permanently, with no undo, and rm -rf deletes a whole folder tree recursively, meaning including everything inside, without asking. That power is why the lesson comments that command out and insists on listing the target with ls first. Step by step the code creates a folder tree, makes a file, copies and renames it, reads it four ways, then deletes the copy. Use these commands daily; reach for a graphical manager when you need to see thumbnails, not for precision work.",
      he: "עבודה עם קבצים מהטרמינל פירושה ליצור, להעתיק, להעביר, לקרוא ולמחוק אותם בפקודות קצרות במקום במנהל קבצים גרפי. זה חשוב כי אותן פקודות עובדות בשרת דרך חיבור מרוחק, בתוך סקריפטים, ועל מאות קבצים בבת אחת, דברים שלחיצות לא מתרחבות אליהם. הפקודה mkdir יוצרת תיקיות, touch יוצרת קובץ ריק, cp מעתיקה, mv מעבירה או משנה שם, ו־rm מוחקת. לקריאה יש כלים משלה כי הדפסת קובץ ענק מציפה את המסך: cat מדפיסה קובץ קצר שלם, less מדפדפת בארוך מסך אחר מסך, head מראה את השורות הראשונות ו־tail את האחרונות, שם קבצי לוג, רשומות אירועים שתוכנית כותבת תוך כדי ריצה, שומרים את הרשומות החדשות ביותר. הפקודה tail -f עוקבת אחרי לוג חי, מדפיסה כל שורה חדשה כשהיא מתווספת, עד שעוצרים עם Ctrl+C. הרעיון הבלתי הפיך היחיד כאן הוא מחיקה: בניגוד לפח גרפי, rm מוחק מיד ולצמיתות, בלי ביטול, ו־rm -rf מוחק עץ תיקיות שלם באופן רקורסיבי, כלומר כולל הכול בפנים, בלי לשאול. הכוח הזה הוא הסיבה שהשיעור משאיר את הפקודה כהערה ומתעקש להציג קודם את היעד עם ls. צעד צעד הקוד יוצר עץ תיקיות, עושה קובץ, מעתיק ומשנה את שמו, קורא אותו בארבע דרכים, ואז מוחק את העותק. השתמשו בפקודות האלה מדי יום; פנו למנהל גרפי כשצריך לראות תמונות ממוזערות, לא לעבודת דיוק."
    },
    code: `mkdir -p projects/demo     # create folders, parents included
touch notes.txt            # create an empty file
cp notes.txt notes.bak     # copy a file
mv notes.bak archive.txt   # rename or move
cat notes.txt              # print whole file (short files only)
less /var/log/syslog       # page through a long file, q to quit
head -n 5 notes.txt        # first 5 lines
tail -n 20 app.log         # last 20 lines
tail -f app.log            # follow new lines live, Ctrl+C to stop
rm archive.txt             # delete: no trash bin, no undo
# rm -rf build/            # CAUTION: recursive force delete.
                           # Check the path with ls first, always.`,
    output: `$ head -n 5 notes.txt
Shopping list
- coffee
- milk
$ tail -n 3 app.log
15:01:02 INFO  server started on port 8080
15:01:04 INFO  GET / 200
15:01:09 WARN  slow query: 820ms`,
    steps: [
      { en: "Line 1: mkdir -p projects/demo creates both folders in one go; without -p, mkdir fails if the parent does not exist. The -p flag also makes the command succeed silently if the folder already exists, which scripts rely on.", he: "שורה 1: הפקודה mkdir -p projects/demo יוצרת את שתי התיקיות בבת אחת; בלי -p, הפקודה mkdir נכשלת אם ההורה לא קיים. הדגל -p גם גורם לפקודה להצליח בשקט אם התיקייה כבר קיימת, וסקריפטים מסתמכים על זה." },
      { en: "Lines 2-4: touch notes.txt creates an empty file, or updates the timestamp if it exists. cp copies content to a new name, while mv renames or moves; within one filesystem mv is instant because only the directory entry changes.", he: "שורות 2 עד 4: הפקודה touch notes.txt יוצרת קובץ ריק, או מעדכנת את חותמת הזמן אם הוא קיים. הפקודה cp מעתיקה תוכן לשם חדש, בעוד mv משנה שם או מעביר; בתוך מערכת קבצים אחת mv מיידי כי רק רשומת התיקייה משתנה." },
      { en: "Lines 5-6: cat prints the whole file, fine for short files and dangerous for huge ones, where it floods the terminal. less pages through long files with search (/) and quit (q), without loading everything into view at once.", he: "שורות 5 עד 6: הפקודה cat מדפיסה את כל הקובץ, בסדר לקבצים קצרים ומסוכן לענקיים, שם היא מציפה את הטרמינל. הפקודה less מדפדפת בקבצים ארוכים עם חיפוש (/) ויציאה (q), בלי לטעון הכול לתצוגה בבת אחת." },
      { en: "Lines 7-8: head -n 5 and tail -n 20 show the start and end of a file. tail is the log tool: new lines append at the end, so the last lines are the most recent events.", he: "שורות 7 עד 8: הפקודות head -n 5 ו-tail -n 20 מראות את תחילת הקובץ וסופו. הפקודה tail היא כלי הלוגים: שורות חדשות מתווספות בסוף, אז השורות האחרונות הן האירועים האחרונים." },
      { en: "Line 9: tail -f follows the file: it keeps printing lines as they are appended, until Ctrl+C. It watches the file rather than re-reading it, so it is cheap enough to leave running while you reproduce a bug.", he: "שורה 9: הפקודה tail -f עוקבת אחרי הקובץ: היא ממשיכה להדפיס שורות כשהן מתווספות, עד Ctrl+C. היא צופה בקובץ במקום לקרוא אותו מחדש, אז היא זולה מספיק להשאיר רצה בזמן שמשחזרים באג." },
      { en: "Lines 10-12: rm archive.txt deletes immediately with no trash and no undo; the commented rm -rf build/ would delete a whole tree recursively (-r) without asking (-f). That is why the lesson comments it out and insists on ls first.", he: "שורות 10 עד 12: הפקודה rm archive.txt מוחקת מיד בלי פח ובלי ביטול; הפקודה המוערת rm -rf build/ הייתה מוחקת עץ שלם באופן רקורסיבי (-r) בלי לשאול (-f). לכן השיעור משאיר אותה כהערה ומתעקש על ls קודם." },
      { en: "Trace the file's life: mkdir -p creates projects/demo in one go, touch creates notes.txt, cp duplicates it as notes.bak, mv renames that copy to archive.txt, head -n 5 shows its first lines, and rm archive.txt deletes only the copy, leaving notes.txt untouched. The commented rm -rf never runs.", he: "עקבו אחרי חיי הקובץ: mkdir -p יוצרת את projects/demo בבת אחת, touch יוצרת את notes.txt, cp משכפלת אותו כ־notes.bak, mv משנה את שם העותק ל־archive.txt, head -n 5 מראה את שורותיו הראשונות, ו־rm archive.txt מוחקת רק את העותק ומשאירה את notes.txt ללא שינוי. הפקודה המוערת rm -rf לעולם לא רצה." },
    ],
    exercise: {
      en: "In a new practice folder, create two files, copy one, rename the copy, view its first lines with head, then delete only the copy after listing the folder to confirm the name.",
      he: "בתיקיית תרגול חדשה, צרו שני קבצים, העתיקו אחד, שנו את שם העותק, צפו בשורות הראשונות שלו עם head, ואז מחקו רק את העותק אחרי שהצגתם את התיקייה כדי לאמת את השם."
    }
  },
  {
    id: "env-searching-find-grep",
    title: { en: "Searching with find and grep", he: "חיפוש עם find ו-grep" },
    level: "intermediate",
    description: {
      en: "Searching splits into two questions. Where is a file, answered by find, which walks the folder tree and matches names, types, sizes and modification times. And where does text appear inside files, answered by grep, which reads files line by line and prints lines matching a pattern. Together they answer questions like which files changed today and where a function is defined in a codebase, in seconds, where opening files one by one would take an afternoon. A pattern here is a regular expression, a small language for describing text, where most characters match themselves but some, like dot and star, have special meanings. Quoting the pattern matters because the shell would otherwise expand wildcards like *.py itself, in the current folder only, before find ever sees them. grep flags refine the search: -r recurses into subfolders, -n adds line numbers so an editor can jump to the match, -i ignores letter case, and -v inverts, printing lines that do not match. ripgrep, invoked as rg, is the modern faster alternative for code: it respects .gitignore, the file listing what Git should skip, so it ignores build output and caches automatically. The trap is scope: grep -r from your home folder crawls huge caches, so start from the project folder. Use find for metadata, facts about files, and grep or rg for content.",
      he: "חיפוש מתפצל לשתי שאלות. איפה קובץ נמצא, ועליה עונה find, שעובר בעץ התיקיות ומתאים שמות, סוגים, גדלים וזמני שינוי. ואיפה טקסט מופיע בתוך קבצים, ועליה עונה grep, שקורא קבצים שורה אחר שורה ומדפיס שורות שמתאימות לתבנית. יחד הם עונים על שאלות כמו אילו קבצים השתנו היום ואיפה פונקציה מוגדרת בקוד, בשניות, שם פתיחת קבצים אחד אחד הייתה לוקחת אחר צהריים. תבנית כאן היא ביטוי רגולרי, שפה קטנה לתיאור טקסט, שבה רוב התווים מתאימים לעצמם אבל חלק, כמו נקודה וכוכבית, בעלי משמעות מיוחדת. מרכאות סביב התבנית חשובות כי אחרת ה־shell היה מרחיב תווי כלל כמו *.py בעצמו, בתיקייה הנוכחית בלבד, לפני ש־find רואה אותם. דגלי grep מחדדים את החיפוש: ‎-r נכנס רקורסיבית לתת־תיקיות, ‎-n מוסיף מספרי שורות כדי שעורך יקפוץ להתאמה, ‎-i מתעלם מגודל אותיות, ו־‎-v הופך, מדפיס שורות שלא מתאימות. ripgrep, שמופעל כ־rg, הוא החלופה המודרנית והמהירה לקוד: הוא מכבד את .gitignore, הקובץ שמציין מה Git צריך לדלג עליו, כך שהוא מתעלם אוטומטית מפלט בנייה ומטמונים. המלכודת היא היקף: grep -r מתיקיית הבית סורק מטמונים ענקיים, אז התחילו מתיקיית הפרויקט. השתמשו ב־find למטא־נתונים, עובדות על קבצים, וב־grep או rg לתוכן."
    },
    code: `find . -name "*.py"                 # files by name, recursively
find . -type f -mtime -1            # files modified in last day
find . -type f -size +10M           # large files over 10 MB
grep "TODO" notes.txt               # search inside one file
grep -rn "def login" src/           # recursive, with line numbers
grep -ri "error" logs/              # case-insensitive
grep -v "^#" config.txt             # lines that do NOT match
rg "def login"                      # ripgrep: fast, respects .gitignore`,
    output: `$ find . -name "*.py"
./app.py
./utils/helpers.py
$ grep -rn "def login" src/
src/auth.py:42:def login(user, password):
src/routes.py:18:def login_page():`,
    steps: [
      { en: "Line 1: find . -name \"*.py\" walks the directory tree starting at . and prints paths whose name matches the pattern. The quotes matter: they stop the shell from expanding *.py itself before find sees it.", he: "שורה 1: הפקודה find . -name \"*.py\" עוברת בעץ התיקיות החל מ-. ומדפיסה נתיבים ששמם מתאים לתבנית. המרכאות חשובות: הן עוצרות את ה-shell מלהרחיב את *.py בעצמו לפני ש-find רואה אותו." },
      { en: "Line 2: -type f restricts results to regular files, excluding directories. -mtime -1 means modified less than one day ago; the minus sign means less than, so -mtime +7 would mean older than a week.", he: "שורה 2: האפשרות -type f מגבילה תוצאות לקבצים רגילים, בלי תיקיות. האפשרות -mtime -1 אומרת שונה לפני פחות מיום; סימן המינוס אומר פחות מ-, אז -mtime +7 היה אומר ישן יותר משבוע." },
      { en: "Line 3: -size +10M finds files larger than 10 megabytes, the classic way to hunt what filled a disk. Combine tests freely: find . -type f -name \"*.log\" -size +10M applies all of them together.", he: "שורה 3: האפשרות -size +10M מוצאת קבצים גדולים מ-10 מגה-בייט, הדרך הקלאסית לצוד מה מילא דיסק. שלבו בדיקות בחופשיות: find . -type f -name \"*.log\" -size +10M מיישם את כולן יחד." },
      { en: "Line 4: grep \"TODO\" notes.txt prints lines containing the pattern. grep works line by line and the pattern is a regular expression, so characters like . and * have special meanings unless escaped.", he: "שורה 4: הפקודה grep \"TODO\" notes.txt מדפיסה שורות שמכילות את התבנית. הפקודה grep עובדת שורה אחר שורה והתבנית היא ביטוי רגולרי, אז לתווים כמו . ו-* יש משמעות מיוחדת אלא אם בורחים מהם." },
      { en: "Line 5: grep -rn \"def login\" src/ searches recursively (-r) and prefixes each match with its line number (-n), giving file:line:content. That format is exactly what editors use to jump to a match.", he: "שורה 5: הפקודה grep -rn \"def login\" src/ מחפשת באופן רקורסיבי (-r) ומקדימה לכל התאמה את מספר השורה (-n), ונותנת קובץ:שורה:תוכן. הפורמט הזה הוא בדיוק מה שעורכים משתמשים בו כדי לקפוץ להתאמה." },
      { en: "Lines 6-7: -i makes the search case-insensitive, so error matches Error and ERROR. -v inverts the match: grep -v \"^#\" prints lines that do not start with #, a quick way to strip comments from a config.", he: "שורות 6 עד 7: האפשרות -i הופכת את החיפוש ללא רגיש לאותיות, אז error מתאים ל-Error ול-ERROR. האפשרות -v הופכת את ההתאמה: grep -v \"^#\" מדפיס שורות שלא מתחילות ב-#, דרך מהירה להסיר הערות מהגדרות." },
      { en: "Line 8: rg (ripgrep) searches the current project respecting .gitignore, skipping binaries and hidden folders, and is dramatically faster than grep -r on large trees. Same job, modern defaults.", he: "שורה 8: הפקודה rg (ripgrep) מחפשת בפרויקט הנוכחי תוך כיבוד .gitignore, מדלגת על קבצים בינאריים ותיקיות מוסתרות, ומהירה בצורה דרמטית מ-grep -r על עצים גדולים. אותה עבודה, ברירות מחדל מודרניות." },
      { en: "Trace the output: find . -name '*.py' walks from the current folder and prints ./app.py and ./utils/helpers.py. Then grep -rn 'def login' src/ prints two matches with file and line, src/auth.py:42 and src/routes.py:18, telling you the real login function and a similarly named page function both exist.", he: "עקבו אחרי הפלט: find . -name '*.py' עובר מהתיקייה הנוכחית ומדפיס ./app.py ו־./utils/helpers.py. ואז grep -rn 'def login' src/ מדפיס שתי התאמות עם קובץ ושורה, src/auth.py:42 ו־src/routes.py:18, ומספר לכם שגם פונקציית ההתחברות האמיתית וגם פונקציית עמוד בשם דומה קיימות." },
    ],
    exercise: {
      en: "In a project folder, find all files modified today, then grep recursively for a word you know exists and note the file and line number of each match.",
      he: "בתיקיית פרויקט, מצאו את כל הקבצים שהשתנו היום, ואז חפשו עם grep באופן רקורסיבי מילה שאתם יודעים שקיימת ורשמו את הקובץ ומספר השורה של כל התאמה."
    }
  },
  {
    id: "env-pipes-and-redirection",
    title: { en: "Pipes: chaining small tools", he: "צינורות: שרשור כלים קטנים" },
    level: "advanced",
    description: {
      en: "A pipe connects two commands so the output of the first becomes the input of the second, written with the | character. It exists because Unix tools are deliberately small: ls lists, grep filters, wc counts, and none of them alone answers 'how many error lines are in this log', but chained with pipes they do. Every program has standard output, stdout, the stream where normal results go, and standard input, stdin, the stream it reads from; a pipe wires one program's stdout into the next program's stdin, and both run at the same time, passing data as it is produced. Without pipes you would save intermediate files by hand between every step. Filtering a listing, finding a running process and counting matching lines are the everyday shapes. Saving that output into a file instead of the screen is redirection, the next lesson, and the two combine constantly. The mental model to keep: each tool does one job well, and composition, building bigger answers from small tools, is the skill. Use pipes whenever the output of one command is exactly the raw material the next command needs; if you need to keep the intermediate result for later, that is when redirection to a file enters.",
      he: "צינור מחבר שתי פקודות כך שהפלט של הראשונה הופך לקלט של השנייה, ונכתב עם התו |. הוא קיים כי כלי Unix קטנים במכוון: ls מציג, grep מסנן, wc סופר, ואף אחד מהם לבד לא עונה על 'כמה שורות שגיאה יש בלוג הזה', אבל משורשרים בצינורות הם כן. לכל תוכנית יש פלט סטנדרטי, stdout, הזרם שאליו הולכות תוצאות רגילות, וקלט סטנדרטי, stdin, הזרם שממנו היא קוראת; צינור מחבר את ה־stdout של תוכנית אחת ל־stdin של הבאה, ושתיהן רצות בו זמנית ומעבירות נתונים כפי שהם מיוצרים. בלי צינורות הייתם שומרים קבצי ביניים ביד בין כל שלב. סינון רשימה, מציאת תהליך רץ וספירת שורות מתאימות הן הצורות היומיומיות. שמירת הפלט הזה לקובץ במקום למסך היא הפניה, השיעור הבא, והשניים משתלבים כל הזמן. המודל המנטלי לשמור: כל כלי עושה עבודה אחת היטב, והרכבה, בניית תשובות גדולות מכלים קטנים, היא הכישור. השתמשו בצינורות בכל פעם שהפלט של פקודה אחת הוא בדיוק חומר הגלם שהפקודה הבאה צריכה; אם צריך לשמור את תוצאת הביניים למאוחר יותר, שם נכנסת הפניה לקובץ."
    },
    code: `ls -la | grep ".py"              # pipe: filter ls output
ps aux | grep python             # find running python processes
cat app.log | grep ERROR | wc -l # count error lines
`,
    output: `$ cat app.log | grep ERROR | wc -l
7
`,
    steps: [
      { en: "Line 1: In ls -la | grep \".py\", the shell connects ls standard output to grep standard input through a pipe. Both run at the same time, and grep prints only lines containing .py; ls never knows it was filtered.", he: "שורה 1: בפקודה ls -la | grep \".py\", ה-shell מחבר את הפלט הסטנדרטי של ls לקלט הסטנדרטי של grep דרך צינור. שתיהן רצות בו זמנית, ו-grep מדפיס רק שורות שמכילות .py; הפקודה ls לעולם לא יודעת שסוננה." },
      { en: "Line 2: ps aux | grep python lists all processes, then filters to lines mentioning python. The grep process itself often appears in the output, because its own command line contains the word python.", he: "שורה 2: הפקודה ps aux | grep python מציגה את כל התהליכים, ואז מסננת לשורות שמזכירות python. תהליך ה־grep עצמו מופיע לעתים בפלט, כי שורת הפקודה שלו עצמה מכילה את המילה python." },
      { en: "Line 3: Pipes chain: cat app.log | grep ERROR | wc -l sends the log through a filter, then wc -l counts the surviving lines. Each tool does one job, and the composition answers a question none of them answers alone.", he: "שורה 3: צינורות משתלשלים: cat app.log | grep ERROR | wc -l שולח את הלוג דרך מסנן, ואז wc -l סופר את השורות ששרדו. כל כלי עושה עבודה אחת, וההרכבה עונה על שאלה שאף אחד מהם לא עונה עליה לבד." },
      { en: "Trace line 3: cat app.log writes the whole log to its stdout, the pipe feeds it to grep ERROR, which passes only lines containing ERROR, and the second pipe feeds those to wc -l, which counts lines and prints 7. No intermediate file existed at any point.", he: "עקבו אחרי שורה 3: cat app.log כותבת את כל הלוג ל־stdout שלה, הצינור מזין אותו ל־grep ERROR, שמעביר רק שורות שמכילות ERROR, והצינור השני מזין אותן ל־wc -l, שסופר שורות ומדפיס 7. שום קובץ ביניים לא התקיים בשום נקודה." },
    ],
    exercise: {
      en: "List a folder, pipe the result through grep to keep only one file type, and count the matches with wc -l. Then find a running process by piping ps aux through grep.",
      he: "הציגו תיקייה, העבירו את התוצאה דרך grep כדי להשאיר רק סוג קובץ אחד, וספרו את ההתאמות עם wc -l. ואז מצאו תהליך רץ בהעברת ps aux דרך grep."
    }
  },
  {
    id: "env-redirection-and-streams",
    title: { en: "Redirection and streams: stdout, stderr and files", he: "הפניה וזרמים: stdout, stderr וקבצים" },
    level: "advanced",
    description: {
      en: "Redirection sends a command's output to a file instead of the screen, and it rests on streams. Every program has three standard streams: stdin, where input comes from, stdout, where normal output goes, numbered 1, and stderr, where error messages go, numbered 2. Keeping errors separate from results is deliberate: a script can save clean output to a file while errors still reach the screen, or capture errors alone for inspection. The operator > redirects stdout into a file, creating it or truncating it, meaning emptying it first; >> appends to the end, preserving what is there, which is how logs accumulate. Truncation happens when the shell sets up redirection, before the command runs, which is why cat file > file destroys the file: it is emptied before cat reads it. Writing 2> redirects stderr specifically, and 2>&1 means send stderr to wherever stdout currently points, so order matters: > out.txt 2>&1 sends both to the file, while the reverse order sends errors to the screen. tee splits a stream, writing to a file and the screen at once, so you watch a build live and keep its log. xargs solves the opposite shape: some commands take arguments, not stdin, so xargs turns lines of input into arguments for them. Use redirection to save evidence, separate errors, and feed files into commands; use >> whenever losing the old content would hurt.",
      he: "הפניה שולחת פלט של פקודה לקובץ במקום למסך, והיא נשענת על זרמים. לכל תוכנית יש שלושה זרמים סטנדרטיים: stdin, מאיפה קלט בא, stdout, לאן פלט רגיל הולך, ממוספר 1, ו־stderr, לאן הודעות שגיאה הולכות, ממוספר 2. שמירת שגיאות בנפרד מתוצאות היא מכוונת: סקריפט יכול לשמור פלט נקי לקובץ בעוד שגיאות עדיין מגיעות למסך, או לתפוס שגיאות בלבד לבדיקה. האופרטור > מפנה את stdout לקובץ, יוצר אותו או מוחק את תוכנו, כלומר מרוקן אותו קודם; >> מוסיף בסוף, שומר מה שיש שם, וכך לוגים מצטברים. המחיקה קורית כשה־shell מכין את ההפניה, לפני שהפקודה רצה, ולכן cat file > file הורס את הקובץ: הוא מתרוקן לפני ש־cat קורא אותו. כתיבת 2> מפנה את stderr ספציפית, ו־2>&1 פירושו לשלוח את stderr לאן ש־stdout מצביע כרגע, אז הסדר חשוב: > out.txt 2>&1 שולח את שניהם לקובץ, בעוד הסדר ההפוך שולח שגיאות למסך. הפקודה tee מפצלת זרם, כותבת לקובץ ולמסך בבת אחת, כך שצופים בבנייה חי ושומרים את הלוג שלה. הפקודה xargs פותרת את הצורה ההפוכה: פקודות מסוימות מקבלות ארגומנטים, לא stdin, אז xargs הופך שורות קלט לארגומנטים עבורן. השתמשו בהפניה לשמירת ראיות, הפרדת שגיאות, והזנת קבצים לפקודות; השתמשו ב־>> בכל פעם שאיבוד התוכן הישן יכאב."
    },
    code: `echo "hello" > greeting.txt      # overwrite file with stdout
echo "world" >> greeting.txt     # append, keeping hello
cat greeting.txt                 # hello, then world
ls /nope 2> errors.txt           # stderr only, into a file
ls /nope > out.txt 2>&1          # both streams into one file
make 2>&1 | tee build.log        # see output AND save it
find . -name "*.tmp" | xargs ls -l   # lines become arguments`,
    output: `$ cat greeting.txt
hello
world
$ ls /nope 2> errors.txt; cat errors.txt
ls: cannot access '/nope': No such file or directory`,
    steps: [
      { en: "Line 1: echo hello > greeting.txt redirects stdout into the file, truncating it first. If the file held precious content, it is gone before echo even runs.", he: "שורה 1: הפקודה echo hello > greeting.txt מפנה את stdout לקובץ, ומוחקת את תוכנו קודם. אם הקובץ החזיק תוכן יקר, הוא נעלם עוד לפני ש־echo רץ." },
      { en: "Line 2: >> appends world after hello instead of replacing it. Appending is how logs and notes accumulate safely.", he: "שורה 2: האופרטור >> מוסיף את world אחרי hello במקום להחליף אותו. הוספה בסוף היא איך לוגים והערות מצטברים בבטחה." },
      { en: "Line 4: ls /nope 2> errors.txt sends only stderr, stream 2, to the file. Normal output would still reach the screen, and the error is preserved for inspection.", he: "שורה 4: הפקודה ls /nope 2> errors.txt שולחת רק את stderr, זרם 2, לקובץ. פלט רגיל עדיין היה מגיע למסך, והשגיאה נשמרת לבדיקה." },
      { en: "Line 5: Order matters: > out.txt points stdout at the file first, then 2>&1 points stderr at the same place. Reversed, stderr would still go to the screen.", he: "שורה 5: הסדר חשוב: > out.txt מפנה את stdout לקובץ קודם, ואז 2>&1 מפנה את stderr לאותו מקום. בסדר הפוך, stderr עדיין היה הולך למסך." },
      { en: "Line 6: make 2>&1 merges errors into stdout, the pipe feeds both to tee, and tee writes one copy to build.log and one to your screen.", he: "שורה 6: הפקודה make 2>&1 ממזגת שגיאות לתוך stdout, הצינור מזין את שניהם ל־tee, ו־tee כותב עותק אחד ל־build.log ואחד למסך שלכם." },
      { en: "Line 7: find prints matching paths, and xargs turns each line into an argument for ls -l, for commands that take arguments rather than stdin. Filenames with spaces need -print0 and xargs -0.", he: "שורה 7: הפקודה find מדפיסה נתיבים מתאימים, ו־xargs הופך כל שורה לארגומנט עבור ls -l, לפקודות שמקבלות ארגומנטים ולא stdin. שמות קבצים עם רווחים צריכים -print0 ו־xargs -0." },
      { en: "Trace the file: after line 1 greeting.txt contains only hello, after line 2 it contains hello then world, and cat prints both lines. The ls error never touches the screen; it lands in errors.txt and cat reveals it.", he: "עקבו אחרי הקובץ: אחרי שורה 1 הקובץ greeting.txt מכיל רק hello, אחרי שורה 2 הוא מכיל hello ואז world, ו־cat מדפיס את שתי השורות. שגיאת ls לעולם לא נוגעת במסך; היא נוחתת ב־errors.txt ו־cat חושף אותה." },
    ],
    exercise: {
      en: "Write two lines to a file with > then >>, verify with cat, then run a failing command capturing only its error into a second file and display that file.",
      he: "כתבו שתי שורות לקובץ עם > ואז >>, אמתו עם cat, ואז הריצו פקודה נכשלת תוך תפיסת השגיאה שלה בלבד לקובץ שני והציגו את הקובץ הזה."
    }
  },
  {
    id: "env-permissions-and-ownership",
    title: { en: "Permissions and ownership", he: "הרשאות ובעלות" },
    level: "advanced",
    description: {
      en: "Permissions decide who may read, write or execute each file, and ownership decides whose file it is. They exist because Linux is a multi-user system: your private key, a web server's files and system programs share one disk, and the kernel, the core of the operating system, checks permissions on every access. ls -l shows them as three triplets of r, w and x, read, write and execute, for the owner, the group, meaning a named set of users who share access, and others, everyone else. A dash means that permission is absent. chmod changes permissions, either symbolically, like +x to add execute, or numerically, where read counts 4, write 2 and execute 1, summed per triplet, so 600 is owner-only and 755 is a normal program. chown changes owner and group. sudo runs one command as root, the administrator account that bypasses permission checks, after asking your password; it is a scalpel, not a lifestyle. You meet this daily when a script refuses to run until you chmod +x it, or SSH refuses a private key that others can read. The classic bad fix is chmod 777, making a file writable by everyone; it silences the error by removing the protection, and the right fix is almost always granting the one missing permission or correcting the owner. Step by step the code reads a listing, adds execute, sets the three common numeric modes, and checks who you are.",
      he: "הרשאות מחליטות מי רשאי לקרוא, לכתוב או להריץ כל קובץ, ובעלות מחליטה של מי הקובץ. הן קיימות כי Linux היא מערכת מרובת משתמשים: המפתח הפרטי שלכם, קבצי שרת אינטרנט ותוכניות מערכת חולקים דיסק אחד, והקרנל, ליבת מערכת ההפעלה, בודק הרשאות בכל גישה. הפקודה ls -l מראה אותן כשלוש שלשות של r, w ו־x, קריאה, כתיבה והרצה, עבור הבעלים, הקבוצה, כלומר קבוצת משתמשים נקובה שחולקת גישה, ואחרים, כל השאר. מקף אומר שההרשאה חסרה. הפקודה chmod משנה הרשאות, סמלית, כמו +x להוספת הרצה, או מספרית, שם קריאה שווה 4, כתיבה 2 והרצה 1, בסכום לכל שלשה, אז 600 הוא לבעלים בלבד ו־755 הוא תוכנית רגילה. הפקודה chown משנה בעלים וקבוצה. הפקודה sudo מריצה פקודה אחת כ־root, חשבון המנהל שעוקף בדיקות הרשאות, אחרי בקשת הסיסמה שלכם; זה אזמל, לא אורח חיים. פוגשים את זה מדי יום כשסקריפט מסרב לרוץ עד שעושים לו chmod +x, או כש־SSH מסרב למפתח פרטי שאחרים יכולים לקרוא. התיקון הרע הקלאסי הוא chmod 777, הפיכת קובץ לניתן לכתיבה על ידי כולם; הוא משתיק את השגיאה בהסרת ההגנה, והתיקון הנכון הוא כמעט תמיד לתת את ההרשאה החסרה האחת או לתקן את הבעלים. צעד צעד הקוד קורא רשימה, מוסיף הרצה, קובע את שלושת המצבים המספריים הנפוצים, ובודק מי אתם."
    },
    code: `ls -l deploy.sh            # -rw-r--r-- owner group ...
chmod +x deploy.sh         # make it executable
./deploy.sh                # now it runs
chmod 600 ~/.ssh/id_ed25519  # private key: owner read/write only
chmod 644 notes.txt        # owner writes, everyone reads
chmod 755 script.sh        # owner all, others read+execute
whoami                     # which user am I?
id                         # my user id and groups
sudo systemctl restart nginx   # one admin command, asks password
# sudo chown www-data:www-data file.txt  # change owner and group
# Avoid chmod 777: it lets everyone write. Fix the real owner instead.`,
    output: `$ ls -l deploy.sh
-rw-r--r-- 1 shachar shachar 512 Dec 25 15:10 deploy.sh
$ chmod +x deploy.sh && ls -l deploy.sh
-rwxr-xr-x 1 shachar shachar 512 Dec 25 15:10 deploy.sh
$ id
uid=1000(shachar) gid=1000(shachar) groups=1000(shachar),27(sudo)`,
    steps: [
      { en: "Line 1: ls -l deploy.sh shows -rw-r--r--: the first character is the type (- file, d directory), then three rwx triplets for owner, group and others. Here the owner can read and write, everyone else only read, and nobody can execute.", he: "שורה 1: הפקודה ls -l deploy.sh מראה -rw-r--r--: התו הראשון הוא הסוג (- קובץ, d תיקייה), ואז שלוש שלשות rwx לבעלים, לקבוצה ולאחרים. כאן הבעלים יכול לקרוא ולכתוב, כל השאר רק לקרוא, ואף אחד לא יכול להריץ." },
      { en: "Lines 2-3: chmod +x deploy.sh adds the execute bit, turning the listing into -rwxr-xr-x. Only then does ./deploy.sh run; the ./ is needed because the current directory is deliberately not in PATH.", he: "שורות 2 עד 3: הפקודה chmod +x deploy.sh מוסיפה את ביט ההרצה, והופכת את הרשימה ל--rwxr-xr-x. רק אז ./deploy.sh רץ; ה-./ נחוץ כי התיקייה הנוכחית בכוונה לא ב-PATH." },
      { en: "Lines 4-6: Numeric modes encode each triplet as a digit: read 4, write 2, execute 1, summed. So 600 is rw------- (private key), 644 is rw-r--r-- (normal file), 755 is rwxr-xr-x (program or directory).", he: "שורות 4 עד 6: מצבים מספריים מקודדים כל שלשה כספרה: קריאה 4, כתיבה 2, הרצה 1, בסכום. אז 600 הוא rw------- (מפתח פרטי), 644 הוא rw-r--r-- (קובץ רגיל), 755 הוא rwxr-xr-x (תוכנית או תיקייה)." },
      { en: "Line 4: SSH refuses to use a private key that others can read, which is why chmod 600 ~/.ssh/id_ed25519 is a standard step. Permissions are a security boundary, not decoration.", he: "שורה 4: SSH מסרב להשתמש במפתח פרטי שאחרים יכולים לקרוא, ולכן chmod 600 ~/.ssh/id_ed25519 הוא צעד סטנדרטי. הרשאות הן גבול אבטחה, לא קישוט." },
      { en: "Lines 7-8: whoami prints your username; id prints your numeric uid, primary gid and all groups. Group membership is how shared access is granted, for example the sudo group in the output allows admin commands.", he: "שורות 7 עד 8: הפקודה whoami מדפיסה את שם המשתמש שלכם; id מדפיסה את ה-uid המספרי, ה-gid הראשי וכל הקבוצות. חברות בקבוצה היא איך גישה משותפת ניתנת, למשל קבוצת sudo בפלט מאפשרת פקודות מנהל." },
      { en: "Lines 9-11: sudo systemctl restart nginx runs one command as root after asking your password. chown (commented out) changes owner and group, the proper fix when a web server cannot read a file, instead of chmod 777.", he: "שורות 9 עד 11: הפקודה sudo systemctl restart nginx מריצה פקודה אחת כ-root אחרי בקשת הסיסמה שלכם. הפקודה chown (בהערה) משנה בעלים וקבוצה, התיקון הנכון כששרת אינטרנט לא יכול לקרוא קובץ, במקום chmod 777." },
      { en: "Trace deploy.sh: ls -l shows -rw-r--r--, a file the owner can read and write, others only read, nobody execute, so ./deploy.sh would fail. chmod +x adds execute for the owner, the listing becomes -rwxr-xr-x, and now the script runs. The id output shows uid 1000 and membership in the sudo group, which is why sudo works for this user.", he: "עקבו אחרי deploy.sh: הפקודה ls -l מראה -rw-r--r--, קובץ שהבעלים יכול לקרוא ולכתוב, אחרים רק לקרוא, אף אחד לא להריץ, אז ./deploy.sh היה נכשל. הפקודה chmod +x מוסיפה הרצה לבעלים, הרשימה הופכת ל־-rwxr-xr-x, ועכשיו הסקריפט רץ. פלט id מראה uid 1000 וחברות בקבוצת sudo, ולכן sudo עובד למשתמש הזה." },
    ],
    exercise: {
      en: "Create a small shell script that echoes hello, check its permissions with ls -l, make it executable with chmod +x, run it, and explain each rwx triplet in the listing.",
      he: "צרו סקריפט shell קטן שמדפיס hello, בדקו את ההרשאות שלו עם ls -l, הפכו אותו לבר-הרצה עם chmod +x, הריצו אותו, והסבירו כל שלשת rwx ברשימה."
    }
  },
  {
    id: "env-processes",
    title: { en: "Processes and jobs", he: "תהליכים ומשימות" },
    level: "advanced",
    description: {
      en: "A process is one running instance of a program, with its own memory and a numeric process ID, PID, that identifies it to the system. Everything running, your shell, a web server, a sleep timer, is a process, and managing them means seeing what runs, how much CPU and memory it uses, and stopping it cleanly when needed. ps lists processes as a snapshot; top and htop refresh that list live, sorted by resource use, answering what is eating my machine right now. Stopping is done with signals, short messages the kernel delivers to a process. SIGTERM, sent by a plain kill, is a polite request to finish and exit, which a well-written program handles by saving state. SIGKILL, sent by kill -9, is enforced by the kernel instantly; the program gets no chance to clean up, so unsaved data can be lost and it is a last resort. Jobs are the shell's view of processes it started: appending & runs a command in the background so the prompt returns immediately, Ctrl+Z pauses the foreground program, bg resumes it in the background, and fg brings a job back to the foreground where the keyboard reaches it. Without this, one long command would lock your terminal, and a stuck program would mean rebooting. Step by step the code lists, filters, watches, backgrounds, and stops processes. Always try the polite stop first and give it a few seconds.",
      he: "תהליך הוא מופע רץ אחד של תוכנית, עם זיכרון משלו ומזהה תהליך מספרי, PID, שמזהה אותו למערכת. כל מה שרץ, ה־shell שלכם, שרת אינטרנט, טיימר שינה, הוא תהליך, וניהולם פירושו לראות מה רץ, כמה מעבד וזיכרון הוא צורך, ולעצור אותו נקי כשצריך. הפקודה ps מציגה תהליכים כתמונת מצב; top ו־htop מרעננים את הרשימה חי, ממוינת לפי צריכת משאבים, ועונים על מה אוכל את המחשב שלי עכשיו. עצירה נעשית באותות, הודעות קצרות שהקרנל מוסר לתהליך. האות SIGTERM, שנשלח ב־kill רגיל, הוא בקשה מנומסת לסיים ולצאת, שתוכנית כתובה היטב מטפלת בה בשמירת מצב. האות SIGKILL, שנשלח ב־kill -9, נאכף על ידי הקרנל מיד; התוכנית לא מקבלת הזדמנות לנקות, אז נתונים שלא נשמרו עלולים ללכת לאיבוד וזה מוצא אחרון. משימות הן מבט ה־shell על תהליכים שהוא התחיל: הוספת & מריצה פקודה ברקע כך שה־prompt חוזר מיד, Ctrl+Z עוצר זמנית את תוכנית החזית, bg מחדש אותה ברקע, ו־fg מחזיר משימה לחזית שם המקלדת מגיעה אליה. בלי זה, פקודה ארוכה אחת הייתה נועלת את הטרמינל, ותוכנית תקועה הייתה אומרת אתחול מחדש. צעד צעד הקוד מציג, מסנן, צופה, מעביר לרקע ועוצר תהליכים. תמיד נסו קודם את העצירה המנומסת ותנו לה כמה שניות."
    },
    code: `ps aux | head              # all processes
ps aux | grep python       # find one program and its PID
top                        # live view, q to quit
htop                       # friendlier live view, if installed
sleep 60 &                 # run in background, shell stays free
jobs                       # list this shell's background jobs
fg %1                      # bring job 1 to the foreground
# Ctrl+Z pauses, bg resumes it in the background
kill 12345                 # polite stop (SIGTERM) for PID 12345
kill -9 12345              # force stop (SIGKILL), last resort only`,
    output: `$ ps aux | grep python
shachar   4210  2.1  0.8 312340 65412 pts/0  Sl  15:02  0:03 python app.py
$ sleep 60 &
[1] 4387
$ jobs
[1]+  Running                 sleep 60 &`,
    steps: [
      { en: "Lines 1-2: ps aux lists every process: user, PID, CPU and memory percentages, start time and command. Piping to grep python filters to matching lines, and the PID column is what kill needs.", he: "שורות 1 עד 2: הפקודה ps aux מציגה כל תהליך: משתמש, PID, אחוזי מעבד וזיכרון, זמן התחלה ופקודה. צינור ל-grep python מסנן לשורות מתאימות, ועמודת ה-PID היא מה ש-kill צריך." },
      { en: "Lines 3-4: top refreshes a live, sorted view of processes by CPU use; q quits. htop adds colors, scrolling and mouse support. Both answer the question what is eating my machine right now.", he: "שורות 3 עד 4: הפקודה top מרעננת תצוגה חיה וממוינת של תהליכים לפי שימוש במעבד; q יוצא. הפקודה htop מוסיפה צבעים, גלילה ותמיכת עכבר. שתיהן עונות על השאלה מה אוכל את המחשב שלי עכשיו." },
      { en: "Line 5: sleep 60 & starts the command in the background: the shell prints the job number [1] and the PID 4387, then immediately returns the prompt. The process keeps running while you type other commands.", he: "שורה 5: הפקודה sleep 60 & מפעילה את הפקודה ברקע: ה-shell מדפיס את מספר המשימה [1] ואת ה-PID 4387, ואז מחזיר מיד את ה-prompt. התהליך ממשיך לרוץ בזמן שמקלידים פקודות אחרות." },
      { en: "Lines 6-7: jobs lists background jobs belonging to this shell only, unlike ps which shows the whole system. fg %1 brings job 1 back to the foreground, where Ctrl+C and the keyboard reach it again.", he: "שורות 6 עד 7: הפקודה jobs מציגה משימות רקע ששייכות ל-shell הזה בלבד, בניגוד ל-ps שמראה את כל המערכת. הפקודה fg %1 מחזירה את משימה 1 לחזית, שם Ctrl+C והמקלדת מגיעים אליה שוב." },
      { en: "Line 8: Ctrl+Z pauses the foreground program (SIGSTOP) instead of killing it; bg resumes it in the background. This is the classic way to free a terminal from an editor or a long command without losing it.", he: "שורה 8: הצירוף Ctrl+Z עוצר זמנית את תוכנית החזית (SIGSTOP) במקום להרוג אותה; bg מחדש אותה ברקע. זו הדרך הקלאסית לשחרר טרמינל מעורך או מפקודה ארוכה בלי לאבד אותה." },
      { en: "Lines 9-10: kill 12345 sends SIGTERM, a polite request the program can handle by saving state and exiting cleanly. kill -9 sends SIGKILL, which the kernel enforces instantly; the program gets no chance to clean up, so it is a last resort.", he: "שורות 9 עד 10: הפקודה kill 12345 שולחת SIGTERM, בקשה מנומסת שהתוכנית יכולה לטפל בה בשמירת מצב ויציאה נקייה. הפקודה kill -9 שולחת SIGKILL, שהקרנל אוכף מיד; התוכנית לא מקבלת הזדמנות לנקות, אז זה מוצא אחרון." },
      { en: "Trace the background job: sleep 60 & starts a process, the shell prints [1] 4387, job 1 with PID 4387, and returns the prompt immediately. jobs confirms it is Running, fg %1 would bring it forward, and kill 4387 would ask it politely to stop, which for sleep simply ends it.", he: "עקבו אחרי משימת הרקע: sleep 60 & מפעילה תהליך, ה־shell מדפיס [1] 4387, משימה 1 עם PID 4387, ומחזיר את ה־prompt מיד. הפקודה jobs מאשרת שהיא Running, הפקודה fg %1 הייתה מביאה אותה קדימה, ו־kill 4387 היה מבקש ממנה מנומסות לעצור, מה שעבור sleep פשוט מסיים אותה." },
    ],
    exercise: {
      en: "Start sleep 120 in the background, list it with jobs, find its PID with ps, stop it with a plain kill, and confirm with jobs that it is gone.",
      he: "התחילו sleep 120 ברקע, הציגו אותו עם jobs, מצאו את ה-PID שלו עם ps, עצרו אותו עם kill רגיל, ואמתו עם jobs שהוא נעלם."
    }
  },
  {
    id: "env-package-managers",
    title: { en: "Package managers: apt and dnf", he: "מנהלי חבילות: apt ו-dnf" },
    level: "intermediate",
    description: {
      en: "A package is a bundle containing a program plus information about what else it needs, its dependencies, other packages that must be present for it to work. A package manager is the system tool that installs, upgrades and removes packages from repositories, signed collections of packages maintained by your Linux distribution, the flavor of Linux you run, like Ubuntu or Fedora. It exists because installing software by hand means hunting dependencies one by one and never knowing what is outdated; the manager resolves the whole dependency tree, verifies cryptographic signatures proving packages are genuine, and keeps everything updatable with one command. apt serves Debian and Ubuntu; dnf serves Fedora and the RHEL family; the ideas transfer, only names differ. The workflow has a rhythm: refresh the index, the local catalog of available packages and versions, with apt update, because installing from a stale catalog gives old versions or 'package not found'; search and inspect before installing, which needs no administrator rights because it only reads; install, reading the summary of what will change before confirming; upgrade everything regularly for security fixes; and remove, which keeps configuration files so reinstalling is painless, while purge deletes those too. Installing changes the system, so it needs sudo. The trap is adding unknown repositories or random downloaded installers, which can break future upgrades; prefer official repositories. Step by step the code walks the apt rhythm, then shows the dnf equivalents.",
      he: "חבילה היא צרור שמכיל תוכנית ועוד מידע על מה עוד היא צריכה, התלויות שלה, חבילות אחרות שחייבות להיות נוכחות כדי שהיא תעבוד. מנהל חבילות הוא כלי המערכת שמתקין, משדרג ומסיר חבילות ממאגרים, אוספי חבילות חתומים שמתוחזקים על ידי הפצת ה־Linux שלכם, הטעם של Linux שאתם מריצים, כמו Ubuntu או Fedora. הוא קיים כי התקנת תוכנה ביד פירושה ציד תלויות אחת אחת ולעולם לא לדעת מה מיושן; המנהל פותר את כל עץ התלויות, מאמת חתימות קריפטוגרפיות שמוכיחות שחבילות אותנטיות, ושומר הכול ניתן לעדכון בפקודה אחת. apt משרת את Debian ו־Ubuntu; dnf משרת את Fedora ומשפחת RHEL; הרעיונות עוברים, רק השמות שונים. לזרימה יש קצב: מרעננים את האינדקס, הקטלוג המקומי של חבילות וגרסאות זמינות, עם apt update, כי התקנה מקטלוג מיושן נותנת גרסאות ישנות או 'חבילה לא נמצאה'; מחפשים ובודקים לפני התקנה, מה שלא צריך הרשאות מנהל כי זה רק קורא; מתקינים, תוך קריאת סיכום מה ישתנה לפני אישור; משדרגים הכול בקביעות לתיקוני אבטחה; ומסירים, מה ששומר קבצי הגדרות כך שהתקנה מחדש חסרת כאב, בעוד purge מוחק גם אותם. התקנה משנה את המערכת, אז היא צריכה sudo. המלכודת היא הוספת מאגרים לא מוכרים או מתקינים אקראיים שהורדו, שעלולים לשבור שדרוגים עתידיים; העדיפו מאגרים רשמיים. צעד צעד הקוד עובר על קצב apt, ואז מראה את מקבילות dnf."
    },
    code: `sudo apt update            # refresh package index (Debian/Ubuntu)
apt search ripgrep         # search without sudo
apt show ripgrep           # details before installing
sudo apt install ripgrep   # install, dependencies included
sudo apt upgrade           # upgrade installed packages
sudo apt remove ripgrep    # uninstall, keep config files
# Fedora / RHEL family equivalents:
sudo dnf check-update      # see available updates
dnf search ripgrep
sudo dnf install ripgrep
sudo dnf upgrade`,
    output: `$ apt search ripgrep
Sorting... Done
ripgrep/noble 14.1.0-1 amd64
  Line oriented search tool using Rust's regex library
$ sudo apt install ripgrep
The following NEW packages will be installed:
  ripgrep
0 upgraded, 1 newly installed, 0 to remove.`,
    steps: [
      { en: "Line 1: sudo apt update refreshes the local index of available packages and versions from the repositories; it installs nothing. Skipping it is why apt sometimes claims a package does not exist or installs an old version.", he: "שורה 1: הפקודה sudo apt update מרעננת את האינדקס המקומי של חבילות וגרסאות זמינות מהמאגרים; היא לא מתקינה כלום. דילוג עליה הוא הסיבה ש-apt לפעמים טוען שחבילה לא קיימת או מתקין גרסה ישנה." },
      { en: "Lines 2-3: apt search and apt show need no sudo because they only read the index. Checking the description, version and size before installing is cheap insurance against installing the wrong thing.", he: "שורות 2 עד 3: הפקודות apt search ו-apt show לא צריכות sudo כי הן רק קוראות את האינדקס. בדיקת התיאור, הגרסה והגודל לפני התקנה היא ביטוח זול מפני התקנת הדבר הלא נכון." },
      { en: "Line 4: sudo apt install ripgrep downloads the package and every dependency, verifies cryptographic signatures, and registers everything so future upgrades include it. The summary line states exactly what will change before you confirm.", he: "שורה 4: הפקודה sudo apt install ripgrep מורידה את החבילה וכל תלות, מאמתת חתימות קריפטוגרפיות, ורושמת הכול כך ששדרוגים עתידיים יכללו אותה. שורת הסיכום מציינת בדיוק מה ישתנה לפני שמאשרים." },
      { en: "Line 5: sudo apt upgrade upgrades all installed packages to the newest indexed versions, including security fixes. Read the list: if it wants to remove something you rely on, that is the moment to stop and investigate.", he: "שורה 5: הפקודה sudo apt upgrade משדרגת את כל החבילות המותקנות לגרסאות החדשות ביותר באינדקס, כולל תיקוני אבטחה. קראו את הרשימה: אם היא רוצה להסיר משהו שאתם מסתמכים עליו, זה הרגע לעצור ולבדוק." },
      { en: "Line 6: sudo apt remove ripgrep uninstalls the program but keeps its configuration files; apt purge removes those too. Keeping config makes reinstalling painless, which is why remove is the default.", he: "שורה 6: הפקודה sudo apt remove ripgrep מסירה את התוכנית אבל שומרת את קבצי ההגדרות שלה; apt purge מסיר גם אותם. שמירת ההגדרות הופכת התקנה מחדש לחסרת כאב, ולכן remove הוא ברירת המחדל." },
      { en: "Lines 8-10: dnf is the same idea on Fedora and RHEL: check-update lists pending updates, search and install mirror apt. Learning one manager transfers almost entirely to the other; only names differ.", he: "שורות 8 עד 10: הפקודה dnf היא אותו רעיון ב-Fedora וב-RHEL: check-update מציג עדכונים ממתינים, search ו-install משקפים את apt. למידת מנהל אחד עוברת כמעט לגמרי לשני; רק השמות שונים." },
      { en: "Trace installing ripgrep: apt update refreshes the catalog, apt search finds ripgrep 14.1.0 with its description, apt show would detail it, and sudo apt install ripgrep downloads it with any dependencies, reporting '1 newly installed, 0 to remove' before you confirm. From then on, apt upgrade keeps it current with everything else.", he: "עקבו אחרי התקנת ripgrep: הפקודה apt update מרעננת את הקטלוג, apt search מוצאת את ripgrep 14.1.0 עם התיאור שלה, apt show היה מפרט אותה, ו־sudo apt install ripgrep מורידה אותה עם כל תלות, ומדווחת '1 newly installed, 0 to remove' לפני שמאשרים. מאז, apt upgrade שומר אותה עדכנית עם כל השאר." },
    ],
    exercise: {
      en: "Search for a small tool you do not have, read its description with apt show or dnf info, and only then decide whether to install it, noting which extra packages it would pull in.",
      he: "חפשו כלי קטן שאין לכם, קראו את התיאור שלו עם apt show או dnf info, ורק אז החליטו אם להתקין אותו, תוך ציון אילו חבילות נוספות הוא ימשוך."
    }
  },
  {
    id: "env-terminal-editors",
    title: { en: "Editing in the terminal: nano and vim", he: "עריכה בטרמינל: nano ו-vim" },
    level: "intermediate",
    description: {
      en: "A terminal editor edits text files inside the terminal window, with no graphical interface. It exists because on a server, reached remotely, there is no graphical editor, and fixing a configuration file, the text file that controls how a program behaves, must happen right there. nano is the friendly editor: shortcuts are printed at the bottom of the screen, Ctrl+O saves, Ctrl+X exits, Ctrl+W searches, and typing simply types. vim is the powerful modal editor. Modal means the same keys do different things in different modes: in normal mode keys are commands for moving and editing, in insert mode typing inserts text. You press i to enter insert mode, Esc to return to normal mode, and colon commands like :wq, write and quit, or :q!, quit discarding changes, from normal mode. Beginners get stuck in vim because they type text while still in normal mode, where letters trigger commands; the escape is always Esc first, then the colon command. Search with /word and jump between matches with n; substitute everywhere with :%s/old/new/g; undo with u. Step by step the code opens the same file in both editors and lists the keys that matter. Use nano for a quick fix when vim is unfamiliar, and learn vim gradually because it is installed on nearly every server you will ever touch.",
      he: "עורך טרמינל עורך קבצי טקסט בתוך חלון הטרמינל, בלי ממשק גרפי. הוא קיים כי בשרת, שמגיעים אליו מרחוק, אין עורך גרפי, ותיקון קובץ הגדרות, קובץ הטקסט ששולט בהתנהגות תוכנית, חייב לקרות שם ממש. nano הוא העורך הידידותי: קיצורי הדרך מודפסים בתחתית המסך, Ctrl+O שומר, Ctrl+X יוצא, Ctrl+W מחפש, והקלדה פשוט מקלידה. vim הוא העורך החזק שעובד במצבים. מצבים פירושו שאותם מקשים עושים דברים שונים במצבים שונים: במצב רגיל מקשים הם פקודות לתנועה ועריכה, במצב הכנסה הקלדה מכניסה טקסט. לוחצים i להיכנס למצב הכנסה, Esc לחזור למצב רגיל, ופקודות נקודתיים כמו :wq, כתוב וצא, או :q!, צא וזרוק שינויים, מהמצב הרגיל. מתחילים נתקעים ב־vim כי הם מקלידים טקסט בעודם במצב רגיל, שם אותיות מפעילות פקודות; המילוט הוא תמיד קודם Esc, ואז פקודת הנקודתיים. מחפשים עם /word וקופצים בין התאמות עם n; מחליפים בכל מקום עם :%s/old/new/g; מבטלים עם u. צעד צעד הקוד פותח את אותו קובץ בשני העורכים ומציין את המקשים החשובים. השתמשו ב־nano לתיקון מהיר כש־vim לא מוכר, ולמדו vim בהדרגה כי הוא מותקן כמעט בכל שרת שתיגעו בו אי פעם."
    },
    code: `nano notes.txt             # open in nano
# Ctrl+W search, Ctrl+O save, Ctrl+X exit
vim notes.txt              # open in vim (normal mode)
# i        start inserting text
# Esc      back to normal mode
# /word    search for word, n for next match
# :%s/old/new/g   replace all old with new
# u        undo
# :wq      save and quit
# :q!      quit without saving`,
    output: `$ vim notes.txt
# after pressing i, typing, Esc, then :wq
"notes.txt" 3L, 42B written`,
    steps: [
      { en: "Lines 1-2: nano notes.txt opens a friendly editor whose shortcuts are printed at the bottom, where ^ means Ctrl. Ctrl+O writes the file (it asks to confirm the name), Ctrl+X exits, Ctrl+W searches.", he: "שורות 1 עד 2: הפקודה nano notes.txt פותחת עורך ידידותי שקיצורי הדרך שלו מודפסים בתחתית, שם ^ אומר Ctrl. הצירוף Ctrl+O כותב את הקובץ (הוא מבקש לאשר את השם), Ctrl+X יוצא, Ctrl+W מחפש." },
      { en: "Line 3: vim notes.txt opens in normal mode, where keys are commands, not text: typing letters moves or edits instead of inserting. This modal design is why beginners feel stuck, and also why experienced users edit so fast.", he: "שורה 3: הפקודה vim notes.txt פותחת במצב רגיל, שם מקשים הם פקודות, לא טקסט: הקלדת אותיות מזיזה או עורכת במקום להכניס. העיצוב במצבים הזה הוא הסיבה שמתחילים מרגישים תקועים, וגם הסיבה שמשתמשים מנוסים עורכים כל כך מהר." },
      { en: "Lines 4-5: Pressing i enters insert mode, where typing inserts text normally. Esc returns to normal mode. The rhythm of vim is: normal mode to navigate and command, insert mode briefly to type, Esc again.", he: "שורות 4 עד 5: לחיצה על i נכנסת למצב הכנסה, שם הקלדה מכניסה טקסט רגיל. המקש Esc חוזר למצב רגיל. הקצב של vim הוא: מצב רגיל לניווט ופקודות, מצב הכנסה לרגע להקלדה, ושוב Esc." },
      { en: "Lines 6-7: /word searches forward, n jumps to the next match. :%s/old/new/g substitutes on every line (%) and every occurrence per line (g); without g only the first match per line changes.", he: "שורות 6 עד 7: הפקודה /word מחפשת קדימה, n קופץ להתאמה הבאה. הפקודה :%s/old/new/g מחליפה בכל שורה (%) ובכל מופע בשורה (g); בלי g רק ההתאמה הראשונה בכל שורה משתנה." },
      { en: "Lines 8-10: u undoes the last change, and vim keeps a deep undo history. :wq writes and quits; :q! quits discarding changes, the escape hatch when you opened the wrong file or made a mess.", he: "שורות 8 עד 10: המקש u מבטל את השינוי האחרון, ו-vim שומר היסטוריית ביטול עמוקה. הפקודה :wq כותבת ויוצאת; :q! יוצא וזורק שינויים, פתח המילוט כשפתחתם את הקובץ הלא נכון או עשיתם בלגן." },
      { en: "Lines 3 and 9: The exit message \"notes.txt\" 3L, 42B written confirms 3 lines and 42 bytes were saved. On a server over SSH this whole flow is how config files get fixed, since there is no graphical editor.", he: "שורות 3 ו־9: הודעת היציאה \"notes.txt\" 3L, 42B written מאשרת ש-3 שורות ו-42 בייטים נשמרו. בשרת דרך SSH כל הזרימה הזו היא איך קבצי הגדרות מתוקנים, כי אין עורך גרפי." },
      { en: "Trace a vim edit: vim notes.txt opens in normal mode, pressing i enters insert mode, you type a line, Esc returns to normal mode, and :wq writes and quits, printing 'notes.txt 3L, 42B written', confirming 3 lines and 42 bytes were saved. The same edit in nano would be type, Ctrl+O, Enter, Ctrl+X.", he: "מעקב אחרי עריכת vim: הפקודה vim notes.txt פותחת במצב רגיל, לחיצה על i נכנסת למצב הכנסה, מקלידים שורה, Esc חוזר למצב רגיל, ו־:wq כותב ויוצא ומדפיס 'notes.txt 3L, 42B written', מאשר ש־3 שורות ו־42 בייטים נשמרו. אותה עריכה ב־nano הייתה הקלדה, Ctrl+O, Enter, Ctrl+X." },
    ],
    exercise: {
      en: "Create a practice file in nano, save and exit, then reopen it in vim, replace one word everywhere with :%s, save with :wq, and verify the change with cat.",
      he: "צרו קובץ תרגול ב-nano, שמרו וצאו, ואז פתחו אותו שוב ב-vim, החליפו מילה אחת בכל מקום עם :%s, שמרו עם :wq, ואמתו את השינוי עם cat."
    }
  },
  {
    id: "env-environment-variables-shell",
    title: { en: "Environment variables and the shell", he: "משתני סביבה ו-shell" },
    level: "advanced",
    description: {
      en: "An environment variable is a named value the shell holds and passes to programs it launches, like settings handed to each new process. HOME is your home folder, EDITOR is the editor programs should open, and PATH is the colon-separated list of folders the shell searches, in order, when you type a command name; the first match wins, which decides which python3 actually runs when several are installed. A plain variable exists only inside your shell; export marks it for inheritance, so child programs receive a copy in their environment. That is how API keys reach scripts without being written in code, as the automation track taught. echo $HOME prints a value because the shell expands the dollar name before echo runs. which python3 resolves PATH for you and prints the exact file that would execute, the first diagnostic when a command behaves like the wrong version. An alias is a personal shortcut, ll for ls -la, lasting only for the session unless you save it. Lasting settings live in ~/.bashrc, a script every new interactive shell runs at startup; editing it does not affect shells already open, so source ~/.bashrc re-runs it in the current shell. history lists past commands and !! repeats the last one, handy after a permission error as sudo !!, and dangerous if you misremember what ran. Never store secret keys in .bashrc if that file might be shared or committed; it is configuration, not a vault.",
      he: "משתנה סביבה הוא ערך נקוב שה־shell מחזיק ומעביר לתוכניות שהוא מפעיל, כמו הגדרות שמועברות לכל תהליך חדש. HOME הוא תיקיית הבית שלכם, EDITOR הוא העורך שתוכניות צריכות לפתוח, ו־PATH הוא רשימת התיקיות המופרדת בנקודתיים שה־shell מחפש בה, לפי הסדר, כשמקלידים שם פקודה; ההתאמה הראשונה מנצחת, וזה מחליט איזה python3 באמת רץ כשכמה מותקנים. משתנה רגיל קיים רק בתוך ה־shell שלכם; export מסמן אותו לירושה, כך שתוכניות בן מקבלות עותק בסביבה שלהן. כך מפתחות API מגיעים לסקריפטים בלי להיכתב בקוד, כפי שמסלול האוטומציה לימד. הפקודה echo $HOME מדפיסה ערך כי ה־shell מרחיב את שם הדולר לפני ש־echo רץ. הפקודה which python3 פותרת את PATH עבורכם ומדפיסה את הקובץ המדויק שהיה מורץ, האבחנה הראשונה כשפקודה מתנהגת כמו הגרסה הלא נכונה. alias הוא קיצור אישי, ll עבור ls -la, שנמשך רק להפעלה אלא אם שומרים אותו. הגדרות מתמשכות חיות ב־~/.bashrc, סקריפט שכל shell אינטראקטיבי חדש מריץ בהפעלה; עריכתו לא משפיעה על shells שכבר פתוחים, אז source ~/.bashrc מריץ אותו מחדש ב־shell הנוכחי. הפקודה history מציגה פקודות עבר ו־!! חוזר על האחרונה, נוח אחרי שגיאת הרשאות כ־sudo !!, ומסוכן אם זוכרים לא נכון מה רץ. לעולם אל תשמרו מפתחות סודיים ב־.bashrc אם הקובץ עלול להיות משותף או להיכנס ל־commit; זו הגדרה, לא כספת."
    },
    code: `echo $HOME                 # print a variable
echo $PATH                 # where commands are searched
export EDITOR=nano         # visible to programs you launch
export PATH="$HOME/.local/bin:$PATH"   # prepend a folder
which python3              # which file actually runs?
alias ll="ls -la"          # shortcut for this session
history | tail             # recent commands
!!                         # repeat last command (careful!)
# Add lasting settings to ~/.bashrc, then reload:
source ~/.bashrc`,
    output: `$ echo $HOME
/home/shachar
$ which python3
/usr/bin/python3
$ alias ll="ls -la" && ll notes.txt
-rw-r--r-- 1 shachar shachar 42 Dec 25 15:20 notes.txt`,
    steps: [
      { en: "Line 1: echo $HOME prints the variable because the shell expands $HOME before echo runs. The same expansion happens in any command, which is why echo is the quickest way to inspect a variable.", he: "שורה 1: הפקודה echo $HOME מדפיסה את המשתנה כי ה-shell מרחיב את $HOME לפני ש-echo רץ. אותה הרחבה קורית בכל פקודה, ולכן echo היא הדרך המהירה ביותר לבדוק משתנה." },
      { en: "Line 2: PATH is a colon-separated list of directories searched in order when you type a command name. The first match wins, so order decides which python3 actually runs when several are installed.", he: "שורה 2: המשתנה PATH הוא רשימת תיקיות מופרדת בנקודתיים שמחפשים בה לפי הסדר כשמקלידים שם פקודה. ההתאמה הראשונה מנצחת, אז הסדר מחליט איזה python3 באמת רץ כשכמה מותקנים." },
      { en: "Line 3: export EDITOR=nano marks the variable for inheritance: programs you launch receive a copy in their environment. Without export, the variable exists only inside this shell and child programs never see it.", he: "שורה 3: הפקודה export EDITOR=nano מסמנת את המשתנה לירושה: תוכניות שמפעילים מקבלות עותק בסביבה שלהן. בלי export, המשתנה קיים רק בתוך ה-shell הזה ותוכניות בן לעולם לא רואות אותו." },
      { en: "Line 4: export PATH=\"$HOME/.local/bin:$PATH\" prepends a folder, keeping the old value after the colon. The double quotes allow $HOME and $PATH to expand; single quotes would store them literally and break everything.", he: "שורה 4: הפקודה export PATH=\"$HOME/.local/bin:$PATH\" מוסיפה תיקייה בהתחלה, ושומרת את הערך הישן אחרי הנקודתיים. המרכאות הכפולות מאפשרות ל-$HOME ול-$PATH להתרחב; מרכאות יחידות היו שומרות אותם כפשוטם ושוברות הכול." },
      { en: "Line 5: which python3 prints the full path the shell would execute, resolving PATH for you. It is the first diagnostic when a command behaves like the wrong version.", he: "שורה 5: הפקודה which python3 מדפיסה את הנתיב המלא שה-shell היה מריץ, ופותרת את PATH בשבילכם. זו האבחנה הראשונה כשפקודה מתנהגת כמו הגרסה הלא נכונה." },
      { en: "Lines 6-8: alias ll=\"ls -la\" creates a shortcut for this session only. history lists past commands, and !! repeats the last one, powerful with sudo !! after a permission error, and dangerous if you misremember what ran.", he: "שורות 6 עד 8: הפקודה alias ll=\"ls -la\" יוצרת קיצור להפעלה הזו בלבד. הפקודה history מציגה פקודות עבר, ו-!! חוזר על האחרונה, חזק עם sudo !! אחרי שגיאת הרשאות, ומסוכן אם זוכרים לא נכון מה רץ." },
      { en: "Lines 9-10: Settings that must survive go into ~/.bashrc, which every new interactive shell reads. source ~/.bashrc re-runs it in the current shell, applying changes without opening a new terminal.", he: "שורות 9 עד 10: הגדרות שחייבות לשרוד הולכות ל-~/.bashrc, שכל shell אינטראקטיבי חדש קורא. הפקודה source ~/.bashrc מריצה אותו מחדש ב-shell הנוכחי, ומיישמת שינויים בלי לפתוח טרמינל חדש." },
      { en: "Trace the PATH edit: export PATH=\"$HOME/.local/bin:$PATH\" expands $HOME to /home/shachar and $PATH to the old list, then stores the combined value with the new folder first, so commands installed there win over system ones. The double quotes are what allow the expansion; single quotes would store the dollar names literally and break lookup.", he: "עקבו אחרי עריכת PATH: הפקודה export PATH=\"$HOME/.local/bin:$PATH\" מרחיבה את $HOME ל־/home/shachar ואת $PATH לרשימה הישנה, ואז שומרת את הערך המשולב עם התיקייה החדשה ראשונה, כך שפקודות שמותקנות שם מנצחות את פקודות המערכת. המרכאות הכפולות הן מה שמאפשר את ההרחבה; מרכאות יחידות היו שומרות את שמות הדולר כפשוטם ושוברות את החיפוש." },
    ],
    exercise: {
      en: "Print your PATH, create an alias for a command you use often, add it to ~/.bashrc, reload with source, and confirm the alias works in a new terminal too.",
      he: "הדפיסו את PATH, צרו alias לפקודה שאתם משתמשים בה הרבה, הוסיפו אותו ל-~/.bashrc, טענו מחדש עם source, ואמתו שה-alias עובד גם בטרמינל חדש."
    }
  },
  {
    id: "env-git-from-terminal",
    title: { en: "Git from the terminal", he: "Git מהטרמינל" },
    level: "advanced",
    description: {
      en: "Git is a version control system: it records snapshots of a project over time so you can see what changed, undo mistakes, and collaborate without overwriting each other. A repository is a project folder plus a hidden .git folder holding the whole history. A commit is one recorded snapshot with a message and a unique hash, a short fingerprint like 3f9a1c2 identifying it. Git has three areas: the working tree, your actual files; the staging area, where you assemble exactly what the next commit will contain; and the repository, the recorded history. git status shows where you stand across all three, git add copies a file's current version into staging, and git commit records the staged snapshot. A branch is a movable pointer to a commit, so creating one is instant; you develop a feature on its branch in isolation, then merge it back into main, and if both sides changed the same lines Git stops and marks a conflict for you to resolve, never guessing. A remote is a copy of the repository on a server like GitHub, conventionally named origin; push uploads your commits, pull downloads and merges theirs. The terminal workflow is identical on every machine and server, unlike graphical clients. Two disciplines from day one: a .gitignore file listing what Git must never track, like secrets and build output, and reading git status before every commit, because a committed secret lives in history forever.",
      he: "Git היא מערכת ניהול גרסאות: היא מתעדת תמונות מצב של פרויקט לאורך זמן כדי שתוכלו לראות מה השתנה, לבטל טעויות, ולשתף פעולה בלי לדרוס זה את זה. מאגר הוא תיקיית פרויקט ועוד תיקיית .git מוסתרת שמחזיקה את כל ההיסטוריה. commit הוא תמונת מצב מתועדת אחת עם הודעה וגיבוב ייחודי, טביעת אצבע קצרה כמו 3f9a1c2 שמזהה אותה. ל־Git יש שלושה אזורים: עץ העבודה, הקבצים האמיתיים שלכם; אזור ה־staging, שם מרכיבים בדיוק מה ה־commit הבא יכיל; והמאגר, ההיסטוריה המתועדת. הפקודה git status מראה איפה עומדים בכל השלושה, git add מעתיקה את גרסת הקובץ הנוכחית ל־staging, ו־git commit מתעדת את תמונת המצב שב־staging. ענף הוא מצביע נייד ל־commit, אז יצירתו מיידית; מפתחים פיצ'ר בענף שלו בבידוד, ואז ממזגים אותו חזרה ל־main, ואם שני הצדדים שינו את אותן שורות Git עוצר ומסמן קונפליקט לפתרון שלכם, לעולם לא מנחש. remote הוא עותק של המאגר בשרת כמו GitHub, ששמו המקובל origin; push מעלה את ה־commits שלכם, pull מוריד וממזג את שלהם. זרימת העבודה בטרמינל זהה בכל מחשב ושרת, בניגוד ללקוחות גרפיים. שני משמעת מהיום הראשון: קובץ .gitignore שמציין מה Git לעולם לא חייב לעקוב אחריו, כמו סודות ופלט בנייה, וקריאת git status לפני כל commit, כי סוד שנכנס ל־commit חי בהיסטוריה לנצח."
    },
    code: `git init                   # start a repository here
git status                 # what changed, what is staged
git add app.py             # stage one file
git add .                  # stage everything (check status first)
git commit -m "Add login page"
git log --oneline -5       # recent history
git branch feature-login   # create a branch
git switch feature-login   # move to it (older: git checkout)
git switch main
git merge feature-login    # bring the branch back in
git remote add origin git@github.com:user/repo.git
git push -u origin main    # upload, remember the upstream
git pull                   # download and merge remote changes`,
    output: `$ git status
On branch main
Changes not staged for commit:
        modified:   app.py
$ git commit -m "Add login page"
[main 3f9a1c2] Add login page
 1 file changed, 24 insertions(+)`,
    steps: [
      { en: "Lines 1-2: git init creates a hidden .git directory that stores the whole history. From then on git status is your dashboard: current branch, staged changes, unstaged changes and untracked files.", he: "שורות 1 עד 2: הפקודה git init יוצרת תיקיית .git מוסתרת ששומרת את כל ההיסטוריה. מאז git status הוא לוח המחוונים שלכם: ענף נוכחי, שינויים ב-staging, שינויים לא ב-staging וקבצים לא מעוקבים." },
      { en: "Line 3: Git has three areas: working tree, staging area (index) and repository. git add app.py copies the current version into staging, so the next commit contains exactly what you staged, not whatever the file looks like later.", he: "שורה 3: ל-Git יש שלושה אזורים: עץ עבודה, אזור staging (אינדקס) ומאגר. הפקודה git add app.py מעתיקה את הגרסה הנוכחית ל-staging, כך שה-commit הבא מכיל בדיוק מה ששמתם ב-staging, לא איך שהקובץ נראה מאוחר יותר." },
      { en: "Line 4: git add . stages everything, convenient and risky: it can sweep in secrets, build output or huge files. A .gitignore file lists patterns Git should never track, and status before add is the safety check.", he: "שורה 4: הפקודה git add . שמה הכול ב-staging, נוח ומסוכן: היא יכולה לסחוף סודות, פלט בנייה או קבצים ענקיים. קובץ .gitignore מציין תבניות ש-Git לעולם לא צריך לעקוב אחריהן, ו-status לפני add הוא בדיקת הבטיחות." },
      { en: "Lines 5-6: git commit -m records the staged snapshot with a message and prints a short hash like 3f9a1c2, the unique ID of that snapshot. git log --oneline -5 shows the five most recent commits, one line each.", he: "שורות 5 עד 6: הפקודה git commit -m מתעדת את תמונת המצב שב-staging עם הודעה ומדפיסה גיבוב קצר כמו 3f9a1c2, המזהה הייחודי של התמונה הזו. הפקודה git log --oneline -5 מראה את חמשת ה-commits האחרונים, שורה לכל אחד." },
      { en: "Lines 7-8: git branch feature-login creates a branch, which is just a movable pointer to a commit, so it is instant and cheap. git switch moves you onto it; new commits then advance that pointer, leaving main untouched.", he: "שורות 7 עד 8: הפקודה git branch feature-login יוצרת ענף, שהוא רק מצביע נייד ל-commit, אז הוא מיידי וזול. הפקודה git switch מעבירה אתכם אליו; commits חדשים מקדמים אז את המצביע הזה, ומשאירים את main ללא שינוי." },
      { en: "Lines 9-10: git switch main followed by git merge feature-login brings the branch work back. If both sides changed the same lines, Git stops and marks a conflict for you to resolve manually; it never guesses.", he: "שורות 9 עד 10: הפקודה git switch main ואחריה git merge feature-login מחזירה את עבודת הענף. אם שני הצדדים שינו את אותן שורות, Git עוצר ומסמן קונפליקט לפתרון ידני שלכם; הוא לעולם לא מנחש." },
      { en: "Lines 11-13: git remote add origin connects the local repo to a server copy, conventionally named origin. git push -u origin main uploads and remembers the pairing, so later git push and git pull need no arguments.", he: "שורות 11 עד 13: הפקודה git remote add origin מחברת את המאגר המקומי לעותק בשרת, ששמו המקובל origin. הפקודה git push -u origin main מעלה וזוכרת את הזיווג, כך ש-git push ו-git pull מאוחרים לא צריכים ארגומנטים." },
      { en: "Trace the output: git status reports branch main with app.py modified but not staged, so a commit now would record nothing. git add app.py stages it, git commit -m 'Add login page' records the snapshot and prints [main 3f9a1c2] with 1 file changed and 24 insertions, and git log --oneline -5 would list that commit first.", he: "עקבו אחרי הפלט: git status מדווח על ענף main עם app.py ששונה אבל לא ב־staging, אז commit עכשיו לא היה מתעד כלום. הפקודה git add app.py שמה אותו ב־staging, git commit -m 'Add login page' מתעדת את תמונת המצב ומדפיסה [main 3f9a1c2] עם קובץ אחד שהשתנה ו־24 הוספות, ו־git log --oneline -5 הייתה מציגה את ה־commit הזה ראשון." },
    ],
    exercise: {
      en: "In a practice folder, initialize a repo, commit a README, create a branch, change the file there, merge it back into main, and show the result with git log --oneline.",
      he: "בתיקיית תרגול, אתחלו repo, עשו commit ל-README, צרו ענף, שנו בו את הקובץ, מזגו אותו חזרה ל-main, והציגו את התוצאה עם git log --oneline."
    }
  },
  {
    id: "env-virtual-envs-and-tools",
    title: { en: "Python virtual environments with venv and pip", he: "סביבות וירטואליות של Python עם venv ו־pip" },
    level: "expert",
    description: {
      en: "A virtual environment, venv, is a folder containing its own Python and pip, the package installer, isolated from the system Python. It exists because projects disagree: one needs version 2 of a library, another needs version 3, and installing both into one shared Python makes them fight, and can even break operating system tools that rely on the system Python. With a venv per project, pip installs into that project's folder only. Activation is the act of pointing your current shell at the venv: source .venv/bin/activate prepends its bin folder to PATH and marks the prompt with (.venv), so python and pip now mean the project's copies. source is required because the script must modify your shell itself; a child process cannot change its parent. requirements.txt is the recipe: pip freeze writes every installed package with its exact version, and pip install -r requirements.txt on another machine reproduces the same environment. The venv folder itself is disposable and never committed to Git; delete and recreate it whenever it gets strange. The same isolation idea appears for Node versions in nvm, and taken furthest in Docker, where the whole environment becomes a container image; that is the next lesson. The daily trap is installing with pip while no venv is active, polluting the system Python, so check for the (.venv) prompt first.",
      he: "סביבה וירטואלית, venv, היא תיקייה שמכילה Python ו־pip משלה, מתקין החבילות, מבודדת מה־Python של המערכת. היא קיימת כי פרויקטים לא מסכימים: אחד צריך גרסה 2 של ספרייה, אחר צריך גרסה 3, והתקנת שתיהן לתוך Python משותף אחד גורמת להן להילחם, ואף עלולה לשבור כלי מערכת הפעלה שמסתמכים על Python של המערכת. עם venv לכל פרויקט, pip מתקין לתוך תיקיית הפרויקט בלבד. הפעלה היא הפניית ה־shell הנוכחי שלכם ל־venv: הפקודה source .venv/bin/activate מוסיפה את תיקיית bin שלו בהתחלת PATH ומסמנת את ה־prompt ב־(.venv), כך ש־python ו־pip אומרים עכשיו את עותקי הפרויקט. הפקודה source נחוצה כי הסקריפט חייב לשנות את ה־shell עצמו; תהליך בן לא יכול לשנות את ההורה שלו. הקובץ requirements.txt הוא המתכון: pip freeze כותב כל חבילה מותקנת עם הגרסה המדויקת שלה, ו־pip install -r requirements.txt במחשב אחר משחזר את אותה סביבה. תיקיית ה־venv עצמה חד־פעמית ולעולם לא נכנסת ל־commit ב־Git; מחקו וצרו אותה מחדש בכל פעם שהיא נעשית מוזרה. אותו רעיון בידוד מופיע לגרסאות Node ב־nvm, ובצורה הרחוקה ביותר ב־Docker, שם כל הסביבה הופכת ל־image של קונטיינר; זה השיעור הבא. המלכודת היומיומית היא התקנה עם pip כשאין venv פעיל, מה שמזהם את Python של המערכת, אז בדקו קודם את סימון (.venv) ב־prompt."
    },
    code: `python3 -m venv .venv      # create the environment
source .venv/bin/activate  # activate: prompt shows (.venv)
pip install requests       # installs into this venv only
pip freeze > requirements.txt   # record exact versions
pip install -r requirements.txt # reproduce on another machine
deactivate                 # leave the venv
`,
    output: `$ source .venv/bin/activate
(.venv) $ pip install requests
Successfully installed requests-2.32.3 urllib3-2.2.3
(.venv) $ which python
/home/shachar/projects/demo/.venv/bin/python`,
    steps: [
      { en: "Line 1: python3 -m venv .venv creates a folder containing its own python and pip, linked to the system interpreter. The dot prefix keeps it hidden in listings and signals it is generated, not source code.", he: "שורה 1: הפקודה python3 -m venv .venv יוצרת תיקייה שמכילה python ו-pip משלה, מקושרים למפרש המערכת. הקידומת נקודה שומרת אותה מוסתרת ברשימות ומסמנת שהיא נוצרה, לא קוד מקור." },
      { en: "Line 2: source .venv/bin/activate modifies your current shell: it prepends .venv/bin to PATH and sets the (.venv) prompt marker. That is why source is required; running the script as a child process could not change your shell.", he: "שורה 2: הפקודה source .venv/bin/activate משנה את ה-shell הנוכחי שלכם: היא מוסיפה את .venv/bin בהתחלת PATH וקובעת את סימון (.venv) ב-prompt. לכן source נחוץ; הרצת הסקריפט כתהליך בן לא הייתה יכולה לשנות את ה-shell שלכם." },
      { en: "Line 3: With the venv active, pip install requests installs into .venv only, and which python points inside the project. Two projects can now hold different requests versions without interfering.", he: "שורה 3: עם ה-venv פעיל, pip install requests מתקין לתוך .venv בלבד, ו-which python מצביע לתוך הפרויקט. שני פרויקטים יכולים עכשיו להחזיק גרסאות requests שונות בלי להפריע." },
      { en: "Lines 4-5: pip freeze > requirements.txt writes every installed package with its exact version, using the redirection from the pipes lesson. pip install -r requirements.txt on another machine reproduces the same environment.", he: "שורות 4 עד 5: הפקודה pip freeze > requirements.txt כותבת כל חבילה מותקנת עם הגרסה המדויקת שלה, בעזרת ההפניה משיעור הצינורות. הפקודה pip install -r requirements.txt במחשב אחר משחזרת את אותה סביבה." },
      { en: "Line 6: deactivate restores the original PATH and prompt. The venv folder itself is disposable: delete it and recreate from requirements.txt whenever it gets into a strange state, and never commit it to Git.", he: "שורה 6: הפקודה deactivate משחזרת את ה-PATH וה-prompt המקוריים. תיקיית ה-venv עצמה היא חד-פעמית: מחקו אותה וצרו מחדש מ-requirements.txt בכל פעם שהיא נכנסת למצב מוזר, ולעולם אל תעשו לה commit ל-Git." },
      { en: "Trace the session: python3 -m venv .venv creates the folder, source .venv/bin/activate changes the prompt to (.venv), pip install requests installs requests 2.32.3 inside the project only, and which python confirms /home/shachar/projects/demo/.venv/bin/python. pip freeze would now record requests==2.32.3 in requirements.txt, and deactivate returns the shell to the system Python.", he: "עקבו אחרי ההפעלה: python3 -m venv .venv יוצרת את התיקייה, source .venv/bin/activate משנה את ה־prompt ל־(.venv), pip install requests מתקין את requests 2.32.3 בתוך הפרויקט בלבד, ו־which python מאשר /home/shachar/projects/demo/.venv/bin/python. הפקודה pip freeze הייתה מתעדת עכשיו requests==2.32.3 ב־requirements.txt, ו־deactivate מחזירה את ה־shell ל־Python של המערכת." },
    ],
    exercise: {
      en: "Create a venv in a practice folder, activate it, install one small package, save requirements.txt with pip freeze, deactivate, and confirm which python points back to the system.",
      he: "צרו venv בתיקיית תרגול, הפעילו אותו, התקינו חבילה קטנה אחת, שמרו requirements.txt עם pip freeze, צאו מהסביבה, ואמתו ש-which python חוזר להצביע למערכת."
    }
  },
  {
    id: "env-docker-containers",
    title: { en: "Docker containers and version managers: isolation beyond venv", he: "קונטיינרי Docker ומנהלי גרסאות: בידוד מעבר ל־venv" },
    level: "expert",
    description: {
      en: "A venv isolates Python packages, but a project may also depend on the Python version itself, system libraries, or another language runtime. Version managers solve the runtime slice: nvm, Node Version Manager, installs several Node versions side by side and switches between them per project, the same isolation idea as venv applied to the interpreter. Docker goes furthest. An image is a packaged filesystem containing your code, its runtime and system libraries, built from a Dockerfile recipe. A container is a running instance of an image, isolated from the host except for what you explicitly share. Because the image carries its environment, it runs identically on your laptop and a server. Ports need explicit mapping: a web app listening on port 8080 inside the container is unreachable from your browser until docker run -p 8080:8080 maps your machine's port 8080 to the container's, host first, container second. docker ps lists running containers and their port mappings, your first check when a containerized app does not answer. The trade-off is weight: images are larger and slower to build than a venv, and debugging crosses a boundary. Use nvm-style managers for language versions, Docker when the whole environment must travel, and a plain venv when only Python packages differ.",
      he: "venv מבודד חבילות Python, אבל פרויקט עלול להיות תלוי גם בגרסת Python עצמה, בספריות מערכת, או בסביבת ריצה של שפה אחרת. מנהלי גרסאות פותרים את פרוסת סביבת הריצה: nvm, מנהל גרסאות Node, מתקין כמה גרסאות Node זו לצד זו ומחליף ביניהן לכל פרויקט, אותו רעיון בידוד כמו venv מיושם על המפרש. Docker הולך הכי רחוק. image הוא מערכת קבצים ארוזה שמכילה את הקוד שלכם, סביבת הריצה שלו וספריות מערכת, נבנה ממתכון Dockerfile. קונטיינר הוא מופע רץ של image, מבודד מהמארח חוץ ממה שמשתפים במפורש. מכיוון שה־image נושא את סביבתו, הוא רץ זהה במחשב הנייד ובשרת. פורטים צריכים מיפוי מפורש: אפליקציית אינטרנט שמאזינה בפורט 8080 בתוך הקונטיינר לא נגישה מהדפדפן שלכם עד ש־docker run -p 8080:8080 ממפה את פורט 8080 של המחשב שלכם לפורט הקונטיינר, מארח ראשון, קונטיינר שני. הפקודה docker ps מציגה קונטיינרים רצים ואת מיפויי הפורטים שלהם, הבדיקה הראשונה כשאפליקציה בקונטיינר לא עונה. המחיר הוא משקל: images גדולים ואטיים יותר לבנייה מ־venv, ודיבוג חוצה גבול. השתמשו במנהלים בסגנון nvm לגרסאות שפה, ב־Docker כשכל הסביבה חייבת לנסוע, וב־venv פשוט כשחבילות Python בלבד שונות."
    },
    code: `# Node version switching with nvm (concept):
# nvm install 20 && nvm use 20
docker build -t myapp .         # build an image from a Dockerfile
docker run -p 8080:8080 myapp   # run it, map host:container port
docker ps                       # running containers and ports
docker stop <container-id>      # stop it politely`,
    output: `$ docker ps
CONTAINER ID   IMAGE   STATUS         PORTS
a1b2c3d4e5f6   myapp   Up 2 minutes   0.0.0.0:8080->8080/tcp`,
    steps: [
      { en: "Lines 1-2: nvm installs Node 20 alongside other versions and use switches the current shell to it. Like venv activation, it changes what the node command means in this shell.", he: "שורות 1 עד 2: הכלי nvm מתקין את Node 20 לצד גרסאות אחרות ו־use מחליף את ה־shell הנוכחי אליו. כמו הפעלת venv, זה משנה מה פקודת node אומרת ב־shell הזה." },
      { en: "Line 3: docker build -t myapp . builds an image from the Dockerfile in the current folder and names it myapp. The image is the packaged, portable artifact.", he: "שורה 3: הפקודה docker build -t myapp . בונה image מה־Dockerfile בתיקייה הנוכחית וקוראת לו myapp. ה־image הוא התוצר הארוז והנייד." },
      { en: "Line 4: docker run starts a container from the image. The -p 8080:8080 mapping publishes the container port on your machine; without it the app runs but nothing outside can reach it.", he: "שורה 4: הפקודה docker run מפעילה קונטיינר מה־image. המיפוי ‎-p 8080:8080 מפרסם את פורט הקונטיינר במחשב שלכם; בלעדיו האפליקציה רצה אבל שום דבר בחוץ לא יכול להגיע אליה." },
      { en: "Line 5: docker ps lists running containers with status and port mappings. The output shows myapp up for 2 minutes with 8080 mapped, so localhost:8080 should answer.", he: "שורה 5: הפקודה docker ps מציגה קונטיינרים רצים עם סטטוס ומיפויי פורטים. הפלט מראה את myapp פועל 2 דקות עם 8080 ממופה, אז localhost:8080 צריך לענות." },
      { en: "Line 6: docker stop sends a polite termination signal to the container, the same SIGTERM idea as the processes lesson, giving the app a chance to shut down cleanly.", he: "שורה 6: הפקודה docker stop שולחת אות סיום מנומס לקונטיינר, אותו רעיון SIGTERM משיעור התהליכים, ונותנת לאפליקציה הזדמנות להיסגר נקי." },
      { en: "Trace a request: your browser opens localhost:8080, Docker forwards it through the mapping to port 8080 inside the container, the app answers from its packaged environment, and docker ps confirms the container is the one serving it.", he: "עקבו אחרי בקשה: הדפדפן שלכם פותח localhost:8080, Docker מעביר אותה דרך המיפוי לפורט 8080 בתוך הקונטיינר, האפליקציה עונה מהסביבה הארוזה שלה, ו־docker ps מאשר שהקונטיינר הוא זה שמשרת אותה." },
    ],
    exercise: {
      en: "Check whether Docker is available with docker --version, and explain in your own words the difference between an image and a container, and what -p 8080:8080 maps to what.",
      he: "בדקו אם Docker זמין עם docker --version, והסבירו במילים שלכם את ההבדל בין image לקונטיינר, ומה ‎-p 8080:8080 ממפה למה."
    }
  },
  {
    id: "env-ssh-and-servers",
    title: { en: "SSH and remote servers", he: "SSH ושרתים מרוחקים" },
    level: "expert",
    description: {
      en: "SSH, Secure Shell, gives you an encrypted terminal session on a remote server: you type locally, commands run there, and everything crossing the network is encrypted so passwords and data cannot be read in transit. It is how servers are administered, since they usually have no screen or keyboard of their own. Password login works but is weaker and tedious; key-based login replaces it with a key pair, two mathematically linked files created by ssh-keygen. The private key stays on your machine, protected with 600 permissions so only you can read it, and never leaves it. The public key is installed on the server, in its authorized_keys file, by ssh-copy-id, which logs in once with your password to place it. Afterwards, SSH proves your identity by signing a challenge with the private key; the key itself is never sent. An ~/.ssh/config file stores connection details under a short alias, so ssh myserver expands to the full hostname, user and key file, and the same alias works for scp, which copies single files over the SSH connection, and rsync, which syncs whole folders sending only changed parts. On first connection SSH shows the server's host key fingerprint, its identity card, and stores it; if a later connection warns the key changed, stop and verify, because either the server was rebuilt or someone is intercepting you. Step by step the code creates a key, installs it, logs in, copies files both ways, and exits.",
      he: "SSH, קיצור של Secure Shell, נותן הפעלת טרמינל מוצפנת על שרת מרוחק: מקלידים מקומית, פקודות רצות שם, וכל מה שחוצה את הרשת מוצפן כך שסיסמאות ונתונים לא ניתנים לקריאה במעבר. כך מנהלים שרתים, כי בדרך כלל אין להם מסך או מקלדת משלהם. התחברות בסיסמה עובדת אבל חלשה ומייגעת; התחברות במפתח מחליפה אותה בזוג מפתחות, שני קבצים מקושרים מתמטית שנוצרים על ידי ssh-keygen. המפתח הפרטי נשאר במחשב שלכם, מוגן בהרשאות 600 כך שרק אתם יכולים לקרוא אותו, ולעולם לא עוזב אותו. המפתח הציבורי מותקן בשרת, בקובץ authorized_keys שלו, על ידי ssh-copy-id, שמתחבר פעם אחת עם הסיסמה שלכם כדי למקם אותו. אחר כך, SSH מוכיח את זהותכם בחתימת אתגר עם המפתח הפרטי; המפתח עצמו לעולם לא נשלח. קובץ ~/.ssh/config שומר פרטי חיבור תחת alias קצר, כך ש־ssh myserver מתרחב לשם השרת המלא, המשתמש וקובץ המפתח, ואותו alias עובד ל־scp, שמעתיק קבצים בודדים על חיבור ה־SSH, ול־rsync, שמסנכרן תיקיות שלמות ושולח רק חלקים שהשתנו. בחיבור הראשון SSH מראה את טביעת מפתח השרת, תעודת הזהות שלו, ושומר אותה; אם חיבור מאוחר מזהיר שהמפתח השתנה, עצרו ואמתו, כי או שהשרת נבנה מחדש או שמישהו מיירט אתכם. צעד צעד הקוד יוצר מפתח, מתקין אותו, מתחבר, מעתיק קבצים לשני הכיוונים, ויוצא."
    },
    code: `ssh-keygen -t ed25519      # create a key pair (once per machine)
ssh-copy-id user@server.example.com   # install public key on server
ssh user@server.example.com           # log in, no password needed
ssh myserver               # short alias from ~/.ssh/config
scp notes.txt user@server.example.com:~/   # copy a file up
scp user@server.example.com:~/app.log .    # copy a file down
rsync -avz ./site/ user@server.example.com:~/site/  # sync a folder
exit                       # close the remote session
# ~/.ssh/config example:
# Host myserver
#     HostName server.example.com
#     User user
#     IdentityFile ~/.ssh/id_ed25519`,
    output: `$ ssh myserver
Welcome to Ubuntu 24.04 LTS (GNU/Linux 6.8.0 x86_64)
Last login: Thu Dec 25 14:58:11 2026 from 192.168.1.20
user@server:~$ hostname
server
user@server:~$ exit
logout
Connection to server.example.com closed.`,
    steps: [
      { en: "Line 1: ssh-keygen -t ed25519 creates a key pair: id_ed25519, the private key that never leaves your machine, and id_ed25519.pub, the public key you may share freely. ed25519 is the modern, fast and secure default choice.", he: "שורה 1: הפקודה ssh-keygen -t ed25519 יוצרת זוג מפתחות: id_ed25519, המפתח הפרטי שלעולם לא עוזב את המחשב שלכם, ו-id_ed25519.pub, המפתח הציבורי שמותר לשתף בחופשיות. הסוג ed25519 הוא הבחירה המודרנית, המהירה והמאובטחת כברירת מחדל." },
      { en: "Line 2: ssh-copy-id user@server.example.com logs in once with your password and appends your public key to ~/.ssh/authorized_keys on the server. From then on, ssh proves your identity by signing a challenge with the private key; the key itself is never sent.", he: "שורה 2: הפקודה ssh-copy-id user@server.example.com מתחברת פעם אחת עם הסיסמה שלכם ומוסיפה את המפתח הציבורי ל-~/.ssh/authorized_keys בשרת. מאז, ssh מוכיח את זהותכם בחתימת אתגר עם המפתח הפרטי; המפתח עצמו לעולם לא נשלח." },
      { en: "Lines 3 and 8: ssh user@server.example.com opens an encrypted shell on the server; the prompt changes to user@server to show where you are. hostname and exit in the output confirm you really are on the remote machine and then leave it.", he: "שורות 3 ו־8: הפקודה ssh user@server.example.com פותחת shell מוצפן בשרת; ה-prompt משתנה ל-user@server כדי להראות איפה אתם. הפקודות hostname ו-exit בפלט מאשרות שבאמת אתם על המחשב המרוחק ואז עוזבים אותו." },
      { en: "Lines 4 and 9-13: An ~/.ssh/config Host block gives the server an alias: ssh myserver expands to the full hostname, user and identity file. The same alias works in scp, rsync and git remotes, so the details live in exactly one place.", he: "שורות 4 ו־9 עד 13: בלוק Host ב-~/.ssh/config נותן לשרת alias: הפקודה ssh myserver מתרחבת לשם השרת המלא, למשתמש ולקובץ הזהות. אותו alias עובד ב-scp, ב-rsync וב-remotes של git, כך שהפרטים חיים בדיוק במקום אחד." },
      { en: "Lines 5-6: scp notes.txt user@server:~/ copies a file up over the SSH connection; reversing source and destination copies down. The colon is what marks a path as remote; without it, scp would look for a local folder.", he: "שורות 5 עד 6: הפקודה scp notes.txt user@server:~/ מעתיקה קובץ למעלה על חיבור ה-SSH; היפוך מקור ויעד מעתיק למטה. הנקודתיים הן מה שמסמן נתיב כמרוחק; בלעדיהן, scp היה מחפש תיקייה מקומית." },
      { en: "Line 7: rsync -avz ./site/ user@server:~/site/ syncs a folder, sending only changed parts of files, compressed (-z), preserving permissions and times (-a), with verbose output (-v). The trailing slash on the source means copy the contents, not the folder itself.", he: "שורה 7: הפקודה rsync -avz ./site/ user@server:~/site/ מסנכרנת תיקייה, שולחת רק חלקים שהשתנו בקבצים, דחוסים (-z), תוך שמירת הרשאות וזמנים (-a), עם פלט מפורט (-v). הלוכסן בסוף המקור אומר להעתיק את התוכן, לא את התיקייה עצמה." },
      { en: "Lines 2-3: On first connection SSH shows the server host key fingerprint and asks to trust it, storing it in known_hosts. If a later connection warns the key changed, stop: either the server was rebuilt or someone is intercepting the connection.", he: "שורות 2 עד 3: בחיבור הראשון SSH מראה את טביעת מפתח השרת ושואל אם לסמוך עליו, ושומר אותו ב-known_hosts. אם חיבור מאוחר מזהיר שהמפתח השתנה, עצרו: או שהשרת נבנה מחדש או שמישהו מיירט את החיבור." },
      { en: "Trace the session in the output: ssh myserver expands through the config alias, authenticates with the private key without a password prompt, and the prompt becomes user@server, showing you are remote. hostname prints server, exit logs out, and the connection closes. scp notes.txt myserver:~/ would copy a file up over that same connection, the colon marking the remote side.", he: "עקבו אחרי ההפעלה בפלט: ssh myserver מתרחב דרך alias ההגדרות, מאמת עם המפתח הפרטי בלי בקשת סיסמה, וה־prompt הופך ל־user@server, מראה שאתם מרוחקים. הפקודה hostname מדפיסה server, exit מתנתק, והחיבור נסגר. הפקודה scp notes.txt myserver:~/ הייתה מעתיקה קובץ למעלה על אותו חיבור, כאשר הנקודתיים מסמנות את הצד המרוחק." },
    ],
    exercise: {
      en: "Generate an ed25519 key pair if you do not have one, check that the private key has 600 permissions, and write an ~/.ssh/config alias for a server you use or plan to use.",
      he: "צרו זוג מפתחות ed25519 אם אין לכם, בדקו שלמפתח הפרטי יש הרשאות 600, וכתבו alias ב-~/.ssh/config לשרת שאתם משתמשים בו או מתכננים להשתמש בו."
    }
  }
];

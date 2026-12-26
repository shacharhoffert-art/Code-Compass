import type { Localized } from "./learning";

export interface EnvLesson { id: string; title: Localized; level: "intermediate" | "advanced" | "expert"; description: Localized; code: string; output?: string; steps?: Localized[]; exercise: Localized }

export const linuxTrack: EnvLesson[] = [
  {
    id: "env-command-line-navigation",
    title: { en: "The command line and navigation", he: "שורת הפקודה וניווט" },
    level: "intermediate",
    description: {
      en: "The shell always sits in one current directory, and pwd, ls and cd tell you where you are, what is there, and move you around. Use absolute paths starting with / when you need an exact location, and relative paths like ../ or ./ for places near your current one. The classic Linux layout puts config in /etc, user files in /home, and programs in /usr/bin. Pitfall: cd with no argument goes home, and a relative path breaks the moment you run the same command from a different directory.",
      he: "ה-shell תמיד נמצא בתיקייה נוכחית אחת, ו-pwd, ls ו-cd אומרים איפה אתם, מה יש שם, ומעבירים אתכם ממקום למקום. השתמשו בנתיבים מוחלטים שמתחילים ב-/ כשצריך מיקום מדויק, ובנתיבים יחסיים כמו ../ או ./ למקומות קרובים לתיקייה הנוכחית. המבנה הקלאסי של Linux שם הגדרות ב-/etc, קבצי משתמש ב-/home ותוכניות ב-/usr/bin. מלכודת: cd בלי ארגומנט חוזר הביתה, ונתיב יחסי נשבר ברגע שמריצים את אותה פקודה מתיקייה אחרת."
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
      en: "mkdir, touch, cp, mv and rm create, copy, move and delete files, while cat, less, head and tail let you read them without opening an editor. Reach for less on long files and tail -f when watching a log grow in real time. Unlike a graphical trash bin, rm deletes immediately and permanently, so double-check the path before pressing Enter. Pitfall: rm -rf on the wrong directory, especially with a variable or a stray space in the path, can wipe far more than intended, so list the target with ls first.",
      he: "mkdir, touch, cp, mv ו-rm יוצרים, מעתיקים, מעבירים ומוחקים קבצים, בעוד cat, less, head ו-tail מאפשרים לקרוא אותם בלי לפתוח עורך. השתמשו ב-less לקבצים ארוכים וב-tail -f כשעוקבים אחרי לוג שגדל בזמן אמת. בניגוד לפח גרפי, rm מוחק מיד ולצמיתות, אז בדקו שוב את הנתיב לפני שלוחצים Enter. מלכודת: rm -rf על התיקייה הלא נכונה, במיוחד עם משתנה או רווח מיותר בנתיב, עלול למחוק הרבה יותר מהמתוכנן, אז הציגו קודם את היעד עם ls."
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
      en: "find searches by name, size, type or modification time, while grep searches inside file contents line by line. Together they answer questions like which files changed today and where a function name appears in a codebase. ripgrep (rg) is a much faster modern alternative to grep -r that respects .gitignore by default. Pitfall: grep -r from your home directory can crawl huge caches, so start the search from the project folder and narrow with --include when needed.",
      he: "find מחפש לפי שם, גודל, סוג או זמן שינוי, בעוד grep מחפש בתוך תוכן קבצים שורה אחר שורה. יחד הם עונים על שאלות כמו אילו קבצים השתנו היום ואיפה שם פונקציה מופיע בקוד. ripgrep (rg) הוא חלופה מודרנית ומהירה בהרבה ל-grep -r, שמכבדת את .gitignore כברירת מחדל. מלכודת: grep -r מתיקיית הבית עלול לסרוק מטמונים ענקיים, אז התחילו את החיפוש מתיקיית הפרויקט וצמצמו עם --include כשצריך."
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
    ],
    exercise: {
      en: "In a project folder, find all files modified today, then grep recursively for a word you know exists and note the file and line number of each match.",
      he: "בתיקיית פרויקט, מצאו את כל הקבצים שהשתנו היום, ואז חפשו עם grep באופן רקורסיבי מילה שאתם יודעים שקיימת ורשמו את הקובץ ומספר השורה של כל התאמה."
    }
  },
  {
    id: "env-pipes-and-redirection",
    title: { en: "Pipes and redirection", he: "צינורות והפניות" },
    level: "advanced",
    description: {
      en: "A pipe sends one command's output into the next command's input, so small tools combine into powerful one-liners. Redirection saves output to a file: > overwrites, >> appends, and 2> captures error messages separately from normal output. tee writes to a file and the screen at the same time, and xargs turns lines of text into arguments for another command. Pitfall: a single > silently truncates the target file before the command even runs, so use >> when you meant to keep the old content.",
      he: "צינור שולח את הפלט של פקודה אחת לקלט של הבאה, כך שכלים קטנים מתחברים לפקודות שורה אחת חזקות. הפניה שומרת פלט לקובץ: > דורס, >> מוסיף בסוף, ו-2> תופס הודעות שגיאה בנפרד מהפלט הרגיל. tee כותב לקובץ ולמסך בו זמנית, ו-xargs הופך שורות טקסט לארגומנטים לפקודה אחרת. מלכודת: > יחיד מוחק בשקט את תוכן קובץ היעד עוד לפני שהפקודה רצה, אז השתמשו ב->> כשהתכוונתם לשמור את התוכן הישן."
    },
    code: `ls -la | grep ".py"              # pipe: filter ls output
ps aux | grep python             # find running python processes
cat app.log | grep ERROR | wc -l # count error lines
echo "hello" > greeting.txt      # overwrite file
echo "world" >> greeting.txt     # append to file
ls /nope 2> errors.txt           # errors only, into a file
ls /nope > out.txt 2>&1          # both streams into one file
make 2>&1 | tee build.log        # see output AND save it
find . -name "*.tmp" | xargs ls -l   # lines become arguments`,
    output: `$ cat app.log | grep ERROR | wc -l
7
$ ls /nope 2> errors.txt; cat errors.txt
ls: cannot access '/nope': No such file or directory`,
    steps: [
      { en: "Line 1: In ls -la | grep \".py\", the shell connects ls standard output to grep standard input through a pipe. Both run at the same time, and grep prints only lines containing .py; ls never knows it was filtered.", he: "שורה 1: בפקודה ls -la | grep \".py\", ה-shell מחבר את הפלט הסטנדרטי של ls לקלט הסטנדרטי של grep דרך צינור. שתיהן רצות בו זמנית, ו-grep מדפיס רק שורות שמכילות .py; הפקודה ls לעולם לא יודעת שסוננה." },
      { en: "Line 3: Pipes chain: cat app.log | grep ERROR | wc -l sends the log through a filter, then wc -l counts the surviving lines. Each tool does one job, and the composition answers a question none of them answers alone.", he: "שורה 3: צינורות משתלשלים: cat app.log | grep ERROR | wc -l שולח את הלוג דרך מסנן, ואז wc -l סופר את השורות ששרדו. כל כלי עושה עבודה אחת, וההרכבה עונה על שאלה שאף אחד מהם לא עונה עליה לבד." },
      { en: "Line 4: echo \"hello\" > greeting.txt redirects output into a file, creating or truncating it first. The truncation happens when the shell sets up redirection, before echo runs, which is why cat file > file destroys the file.", he: "שורה 4: הפקודה echo \"hello\" > greeting.txt מפנה פלט לקובץ, יוצרת אותו או מוחקת את תוכנו קודם. המחיקה קורית כשה-shell מכין את ההפניה, לפני ש-echo רץ, ולכן cat file > file הורס את הקובץ." },
      { en: "Line 5: echo \"world\" >> greeting.txt appends instead, preserving existing content. Appending is how logs and notes accumulate; overwriting is how they accidentally vanish.", he: "שורה 5: הפקודה echo \"world\" >> greeting.txt מוסיפה בסוף במקום, ושומרת על תוכן קיים. הוספה בסוף היא איך לוגים והערות מצטברים; דריסה היא איך הם נעלמים בטעות." },
      { en: "Line 6: Programs have two output streams: stdout (1) for normal output and stderr (2) for errors. ls /nope 2> errors.txt sends only the error to the file, while normal output would still reach the screen.", he: "שורה 6: לתוכניות יש שני זרמי פלט: stdout (1) לפלט רגיל ו-stderr (2) לשגיאות. הפקודה ls /nope 2> errors.txt שולחת רק את השגיאה לקובץ, בעוד פלט רגיל עדיין היה מגיע למסך." },
      { en: "Line 7: In ls /nope > out.txt 2>&1, order matters: first stdout goes to the file, then 2>&1 points stderr to wherever stdout currently points, the file. Reversed, stderr would still go to the screen.", he: "שורה 7: בפקודה ls /nope > out.txt 2>&1, הסדר חשוב: קודם stdout הולך לקובץ, ואז 2>&1 מפנה את stderr לאן ש-stdout מצביע כרגע, הקובץ. בסדר הפוך, stderr עדיין היה הולך למסך." },
      { en: "Lines 8-9: make 2>&1 | tee build.log merges errors into the pipe, and tee splits the stream: one copy to build.log, one to your screen, so you watch the build live and keep the log. find ... | xargs ls -l instead turns each line of find output into arguments for ls, for commands that take arguments rather than stdin; filenames with spaces need -print0 and xargs -0.", he: "שורות 8 עד 9: הפקודה make 2>&1 | tee build.log ממזגת שגיאות לתוך הצינור, ו-tee מפצל את הזרם: עותק אחד ל-build.log ואחד למסך שלכם, כך שצופים בבנייה חי ושומרים את הלוג. לעומת זאת find ... | xargs ls -l הופך כל שורת פלט של find לארגומנטים עבור ls, לפקודות שמקבלות ארגומנטים ולא stdin; שמות קבצים עם רווחים צריכים -print0 ו-xargs -0." },
    ],
    exercise: {
      en: "List a folder, pipe the result through grep to keep only one file type, count the matches with wc -l, then append that count to a log file with >> and verify it with cat.",
      he: "הציגו תיקייה, העבירו את התוצאה דרך grep כדי להשאיר רק סוג קובץ אחד, ספרו את ההתאמות עם wc -l, ואז הוסיפו את הספירה לקובץ לוג עם >> ואמתו עם cat."
    }
  },
  {
    id: "env-permissions-and-ownership",
    title: { en: "Permissions and ownership", he: "הרשאות ובעלות" },
    level: "advanced",
    description: {
      en: "Every file has an owner, a group, and read, write and execute permissions for owner, group and others, shown by ls -l as rwx triplets. chmod changes permissions, chown changes ownership, and sudo runs a single command as the administrator when you truly need it. You meet this daily when a script refuses to run until you chmod +x it, or a web server cannot read a file it does not own. Pitfall: chmod 777 makes a file writable by everyone and is almost never the right fix, so grant only the permission that is actually missing.",
      he: "לכל קובץ יש בעלים, קבוצה, והרשאות קריאה, כתיבה והרצה לבעלים, לקבוצה ולאחרים, כפי ש-ls -l מציג בשלשות rwx. chmod משנה הרשאות, chown משנה בעלות, ו-sudo מריץ פקודה אחת כמנהל כשבאמת צריך. פוגשים את זה מדי יום כשסקריפט מסרב לרוץ עד שעושים לו chmod +x, או כששרת אינטרנט לא יכול לקרוא קובץ שלא שייך לו. מלכודת: chmod 777 הופך קובץ לניתן לכתיבה על ידי כולם וכמעט אף פעם אינו התיקון הנכון, אז תנו רק את ההרשאה שבאמת חסרה."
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
      en: "Every running program is a process with an ID, and ps, top and htop show what is running and how much CPU and memory it uses. You stop processes by sending signals: kill sends a polite terminate request by default, while kill -9 forces an immediate stop the program cannot clean up after. Jobs started from your shell can run in the background with &, pause with Ctrl+Z, and return with fg or bg. Pitfall: kill -9 on a database or editor can lose unsaved data, so try a plain kill first and give it a few seconds.",
      he: "כל תוכנית רצה היא תהליך עם מזהה, ו-ps, top ו-htop מראים מה רץ וכמה מעבד וזיכרון הוא צורך. עוצרים תהליכים בשליחת אותות: kill שולח כברירת מחדל בקשת סיום מנומסת, בעוד kill -9 כופה עצירה מיידית שהתוכנית לא יכולה לנקות אחריה. משימות שהתחילו מה-shell יכולות לרוץ ברקע עם &, לעצור עם Ctrl+Z, ולחזור עם fg או bg. מלכודת: kill -9 על מסד נתונים או עורך עלול לאבד נתונים שלא נשמרו, אז נסו קודם kill רגיל ותנו לו כמה שניות."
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
      en: "Linux distributions install software from signed repositories through a package manager: apt on Debian and Ubuntu, dnf on Fedora and RHEL family systems. The manager resolves dependencies, verifies signatures, and keeps everything updatable with one command, which beats downloading random installers. Always refresh the package index with apt update before installing, so you get current versions and security fixes. Pitfall: mixing packages from random websites or adding unknown repositories can break upgrades, so prefer the official repositories and check what will be removed before confirming.",
      he: "הפצות Linux מתקינות תוכנה ממאגרים חתומים דרך מנהל חבילות: apt ב-Debian וב-Ubuntu, ו-dnf במערכות Fedora ומשפחת RHEL. המנהל פותר תלויות, מאמת חתימות, ושומר הכול ניתן לעדכון בפקודה אחת, מה שעדיף על הורדת מתקינים אקראיים. תמיד רעננו את אינדקס החבילות עם apt update לפני התקנה, כדי לקבל גרסאות עדכניות ותיקוני אבטחה. מלכודת: ערבוב חבילות מאתרים אקראיים או הוספת מאגרים לא מוכרים עלול לשבור שדרוגים, אז העדיפו את המאגרים הרשמיים ובדקו מה יוסר לפני אישור."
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
      en: "On a server there is no graphical editor, so nano and vim are how you fix config files over SSH. nano is friendly: shortcuts are printed at the bottom, Ctrl+O saves and Ctrl+X exits. vim is modal: press i to insert text, Esc to return to normal mode, then :wq to save and quit or :q! to quit without saving. Pitfall: beginners get stuck in vim because typing goes to commands instead of text, so remember Esc first, then the colon command.",
      he: "בשרת אין עורך גרפי, אז nano ו-vim הם הדרך לתקן קבצי הגדרות דרך SSH. nano ידידותי: קיצורי הדרך מודפסים בתחתית, Ctrl+O שומר ו-Ctrl+X יוצא. vim עובד במצבים: לוחצים i להכנסת טקסט, Esc לחזרה למצב רגיל, ואז :wq לשמירה ויציאה או :q! ליציאה בלי שמירה. מלכודת: מתחילים נתקעים ב-vim כי ההקלדה הולכת לפקודות במקום לטקסט, אז זכרו קודם Esc, ואז פקודת הנקודתיים."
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
      en: "Environment variables pass settings like PATH, HOME and API keys to programs, and export makes a variable visible to child processes. PATH is the list of directories the shell searches for commands, which is why a freshly installed tool sometimes needs its folder added there. Your ~/.bashrc runs at every new interactive shell, making it the home for aliases, prompt tweaks and PATH additions. Pitfall: editing .bashrc does not affect shells that are already open, so run source ~/.bashrc or open a new terminal, and never commit secret keys into it.",
      he: "משתני סביבה מעבירים הגדרות כמו PATH, HOME ומפתחות API לתוכניות, ו-export הופך משתנה לגלוי לתהליכי בן. PATH הוא רשימת התיקיות שה-shell מחפש בהן פקודות, ולכן כלי שהותקן עכשיו לפעמים צריך שהתיקייה שלו תתווסף לשם. הקובץ ~/.bashrc רץ בכל shell אינטראקטיבי חדש, ולכן הוא הבית ל-aliases, להתאמות prompt ולהוספות ל-PATH. מלכודת: עריכת .bashrc לא משפיעה על shells שכבר פתוחים, אז הריצו source ~/.bashrc או פתחו טרמינל חדש, ולעולם אל תשמרו בו מפתחות סודיים בקוד."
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
      en: "Git tracks snapshots of your project: you stage changes with add, record them with commit, and check where you stand with status at any moment. Branches let you develop a feature in isolation and merge it back when it works, while remotes like GitHub sync your work with push and pull. The terminal workflow is the same on every machine and server, unlike graphical clients that differ. Pitfall: committing secrets or huge files pollutes history forever, so keep a .gitignore from day one and read git status before every commit.",
      he: "Git עוקב אחרי תמונות מצב של הפרויקט: מעבירים שינויים ל-staging עם add, מתעדים אותם עם commit, ובודקים איפה עומדים עם status בכל רגע. ענפים מאפשרים לפתח פיצ'ר בבידוד ולמזג אותו חזרה כשהוא עובד, בעוד remotes כמו GitHub מסנכרנים את העבודה עם push ו-pull. זרימת העבודה בטרמינל זהה בכל מחשב ושרת, בניגוד ללקוחות גרפיים ששונים זה מזה. מלכודת: commit של סודות או קבצים ענקיים מזהם את ההיסטוריה לתמיד, אז שמרו .gitignore מהיום הראשון וקראו git status לפני כל commit."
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
    ],
    exercise: {
      en: "In a practice folder, initialize a repo, commit a README, create a branch, change the file there, merge it back into main, and show the result with git log --oneline.",
      he: "בתיקיית תרגול, אתחלו repo, עשו commit ל-README, צרו ענף, שנו בו את הקובץ, מזגו אותו חזרה ל-main, והציגו את התוצאה עם git log --oneline."
    }
  },
  {
    id: "env-virtual-envs-and-tools",
    title: { en: "Virtual environments and tools", he: "סביבות וירטואליות וכלים" },
    level: "expert",
    description: {
      en: "A Python venv isolates a project's packages from the system Python, so two projects can use different versions of the same library without fighting. pip installs into the active environment, and pip freeze records exact versions so teammates can reproduce your setup. The same idea appears in Node with nvm switching Node versions per project, and Docker goes further by packaging the whole environment into a container image. Pitfall: installing with pip while no venv is active pollutes the system Python and can break OS tools, so check for the (venv) prompt before installing.",
      he: "venv של Python מבודד את חבילות הפרויקט מה-Python של המערכת, כך ששני פרויקטים יכולים להשתמש בגרסאות שונות של אותה ספרייה בלי להתנגש. pip מתקין לתוך הסביבה הפעילה, ו-pip freeze מתעד גרסאות מדויקות כדי שחברי צוות יוכלו לשחזר את ההגדרה שלכם. אותו רעיון מופיע ב-Node עם nvm שמחליף גרסאות Node לכל פרויקט, ו-Docker הולך רחוק יותר ואורז את כל הסביבה לתוך image של קונטיינר. מלכודת: התקנה עם pip כשאין venv פעיל מזהמת את Python של המערכת ועלולה לשבור כלי מערכת, אז בדקו את סימון (venv) ב-prompt לפני התקנה."
    },
    code: `python3 -m venv .venv      # create the environment
source .venv/bin/activate  # activate: prompt shows (.venv)
pip install requests       # installs into this venv only
pip freeze > requirements.txt   # record exact versions
pip install -r requirements.txt # reproduce on another machine
deactivate                 # leave the venv
# Node version switching with nvm (concept):
# nvm install 20 && nvm use 20
# Docker basics:
docker build -t myapp .    # build an image from a Dockerfile
docker run -p 8080:8080 myapp   # run it, map the port
docker ps                  # running containers`,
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
      { en: "Lines 7-11: nvm applies the same isolation idea to Node versions, switching per project. Docker goes further: docker build packages code, runtime and system libraries into an image, and docker run starts it as an isolated container.", he: "שורות 7 עד 11: הכלי nvm מיישם את אותו רעיון בידוד על גרסאות Node, ומחליף לכל פרויקט. Docker הולך רחוק יותר: docker build אורז קוד, סביבת ריצה וספריות מערכת לתוך image, ו-docker run מפעיל אותו כקונטיינר מבודד." },
      { en: "Lines 11-12: docker run -p 8080:8080 myapp maps port 8080 on your machine to port 8080 inside the container; without the mapping the app runs but nothing can reach it. docker ps lists running containers and their ports.", he: "שורות 11 עד 12: הפקודה docker run -p 8080:8080 myapp ממפה פורט 8080 במחשב שלכם לפורט 8080 בתוך הקונטיינר; בלי המיפוי האפליקציה רצה אבל שום דבר לא יכול להגיע אליה. הפקודה docker ps מציגה קונטיינרים רצים ואת הפורטים שלהם." },
    ],
    exercise: {
      en: "Create a venv in a practice folder, activate it, install one small package, save requirements.txt with pip freeze, deactivate, and confirm which python points back to the system.",
      he: "צרו venv בתיקיית תרגול, הפעילו אותו, התקינו חבילה קטנה אחת, שמרו requirements.txt עם pip freeze, צאו מהסביבה, ואמתו ש-which python חוזר להצביע למערכת."
    }
  },
  {
    id: "env-ssh-and-servers",
    title: { en: "SSH and remote servers", he: "SSH ושרתים מרוחקים" },
    level: "expert",
    description: {
      en: "SSH gives you an encrypted shell on a remote server, and scp or rsync copies files over the same secure connection. Key-based login replaces passwords: you keep a private key on your machine and install the matching public key on the server with ssh-copy-id. An ~/.ssh/config entry turns a long user@host command into a short alias you can reuse in ssh, scp and git. Pitfall: never share or copy your private key to the server, and if SSH warns that a host key changed, stop and verify before typing yes.",
      he: "SSH נותן shell מוצפן על שרת מרוחק, ו-scp או rsync מעתיקים קבצים על אותו חיבור מאובטח. התחברות במפתח מחליפה סיסמאות: שומרים מפתח פרטי במחשב ומתקינים את המפתח הציבורי המתאים בשרת עם ssh-copy-id. רשומה ב-~/.ssh/config הופכת פקודת user@host ארוכה ל-alias קצר שאפשר להשתמש בו ב-ssh, ב-scp וב-git. מלכודת: לעולם אל תשתפו או תעתיקו את המפתח הפרטי לשרת, ואם SSH מזהיר שמפתח השרת השתנה, עצרו ואמתו לפני שמקלידים yes."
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
    ],
    exercise: {
      en: "Generate an ed25519 key pair if you do not have one, check that the private key has 600 permissions, and write an ~/.ssh/config alias for a server you use or plan to use.",
      he: "צרו זוג מפתחות ed25519 אם אין לכם, בדקו שלמפתח הפרטי יש הרשאות 600, וכתבו alias ב-~/.ssh/config לשרת שאתם משתמשים בו או מתכננים להשתמש בו."
    }
  }
];

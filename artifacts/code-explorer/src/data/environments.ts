import type { Localized } from "./learning";

export interface EnvLesson { id: string; title: Localized; level: "intermediate" | "advanced" | "expert"; description: Localized; code: string; output?: string; exercise: Localized }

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
    exercise: {
      en: "Generate an ed25519 key pair if you do not have one, check that the private key has 600 permissions, and write an ~/.ssh/config alias for a server you use or plan to use.",
      he: "צרו זוג מפתחות ed25519 אם אין לכם, בדקו שלמפתח הפרטי יש הרשאות 600, וכתבו alias ב-~/.ssh/config לשרת שאתם משתמשים בו או מתכננים להשתמש בו."
    }
  }
];

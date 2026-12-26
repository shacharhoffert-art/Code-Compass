import type { Localized } from "./learning";

export interface AutomationLesson {
  id: string;
  title: Localized;
  level: "intermediate" | "advanced" | "expert";
  description: Localized;
  language: string;
  code: string;
  output?: string;
  exercise: Localized;
  steps?: Localized[];
}

export const automationTrack: AutomationLesson[] = [
  {
    id: "automation-mindset",
    title: { en: "Automation thinking: when to automate, and when not to", he: "חשיבת אוטומציה: מתי לאטמט ומתי לא" },
    level: "intermediate",
    description: {
      en: "Automation means writing a program that does a repetitive task for you, exactly the same way every time, without getting tired or forgetting a step. The first skill is not coding, it is deciding: a task is a good candidate when it repeats often, follows clear rules, and has a predictable input and output, like renaming 200 photos or building a weekly report. It is a bad candidate when it happens once, when the rules change every time, or when a mistake is expensive and hard to undo, like deleting files or sending money. A useful rule of thumb compares the time you spend writing and maintaining the script against the time it saves over its whole life, and the code below turns that gut feeling into numbers. Also remember the hidden costs: debugging, edge cases, and the day the input format changes. Start small, automate the boring 80 percent, and keep a human check on the risky 20 percent.",
      he: "אוטומציה פירושה לכתוב תוכנית שעושה עבורכם משימה חוזרת, בדיוק באותה דרך בכל פעם, בלי להתעייף ובלי לשכוח שלב. הכישור הראשון הוא לא קוד אלא החלטה: משימה מתאימה לאוטומציה כשהיא חוזרת הרבה, עוקבת אחרי כללים ברורים, ויש לה קלט ופלט צפויים, כמו שינוי שם ל-200 תמונות או בניית דוח שבועי. היא לא מתאימה כשהיא קורית פעם אחת, כשהכללים משתנים בכל פעם, או כשלטעות יש מחיר גבוה וקשה לבטל אותה, כמו מחיקת קבצים או שליחת כסף. כלל אצבע שימושי משווה את הזמן שתשקיעו בכתיבה ובתחזוקה של הסקריפט מול הזמן שהוא חוסך לאורך כל חייו, והקוד למטה הופך את תחושת הבטן הזו למספרים. זכרו גם את העלויות הנסתרות: דיבוג, מקרי קצה, והיום שבו פורמט הקלט משתנה. התחילו בקטן, אטמטו את 80 האחוז המשעממים, והשאירו בדיקה אנושית על 20 האחוז המסוכנים."
    },
    language: "Python",
    code: `# Should I automate this task? A tiny decision helper.
# The idea: compare total manual time against build + maintenance time.

def evaluate(name, minutes_each, times_per_month, build_hours):
    # Manual cost per year: minutes per run * runs * 12 months, in hours.
    manual_hours_per_year = minutes_each * times_per_month * 12 / 60
    # Maintenance guess: about 20% of build time per year (fixes, changes).
    maintenance_hours = build_hours * 0.2
    # Net saving in the first year.
    saved = manual_hours_per_year - build_hours - maintenance_hours
    verdict = "AUTOMATE" if saved > 0 else "do it manually"
    print(f"{name}: manual {manual_hours_per_year:.1f}h/year, "
          f"build {build_hours}h -> saves {saved:.1f}h in year 1 [{verdict}]")

# Renaming event photos: 30 min, 8 times a month, 2 hours to build.
evaluate("Rename photos", minutes_each=30, times_per_month=8, build_hours=2)
# A one-off cleanup: 10 min, once a month, 3 hours to build. Not worth it.
evaluate("One-off cleanup", minutes_each=10, times_per_month=1, build_hours=3)
# Weekly sales report: 45 min, 4 times a month, 4 hours to build.
evaluate("Weekly report", minutes_each=45, times_per_month=4, build_hours=4)

# Warning signs against automating:
# - The rules are fuzzy ('use your judgment') -> a script cannot guess.
# - A mistake is destructive (delete, send, pay) -> add a human approval step.
# - The task will disappear next month -> manual is cheaper.`,
    output: `Rename photos: manual 48.0h/year, build 2h -> saves 45.6h in year 1 [AUTOMATE]
One-off cleanup: manual 2.0h/year, build 3h -> saves -1.6h in year 1 [do it manually]
Weekly report: manual 36.0h/year, build 4h -> saves 31.2h in year 1 [AUTOMATE]`,
    exercise: {
      en: "List three repetitive tasks from your week. For each one, estimate minutes per run, runs per month and build hours, run them through evaluate(), and write one sentence on what could go wrong if the script makes a mistake.",
      he: "רשמו שלוש משימות חוזרות מהשבוע שלכם. לכל אחת העריכו דקות לכל הרצה, הרצות בחודש ושעות בנייה, הריצו אותן דרך evaluate(), וכתבו משפט אחד על מה עלול להשתבש אם הסקריפט טועה."
    },
    steps: [
      { en: "Line 4: evaluate() receives the task name, how long one manual run takes, how often it happens, and how long building the script would take.", he: "שורה 4: הפונקציה evaluate() מקבלת את שם המשימה, כמה זמן לוקחת הרצה ידנית אחת, באיזו תדירות היא קורית, וכמה זמן ייקח לבנות את הסקריפט." },
      { en: "Line 6: manual_hours_per_year multiplies minutes by runs per month by 12, then divides by 60 to convert minutes into hours.", he: "שורה 6: המשתנה manual_hours_per_year מכפיל דקות בהרצות לחודש וב-12, ואז מחלק ב-60 כדי להמיר דקות לשעות." },
      { en: "Line 8: maintenance_hours assumes fixes and small changes cost about 20 percent of the original build time every year. Scripts are never truly finished.", he: "שורה 8: המשתנה maintenance_hours מניח שתיקונים ושינויים קטנים עולים כ-20 אחוז מזמן הבנייה המקורי בכל שנה. סקריפטים אף פעם לא באמת גמורים." },
      { en: "Lines 10-11: saved is what remains after subtracting build and maintenance from the manual cost. Positive means automation pays off within the first year.", he: "שורות 10 עד 11: המשתנה saved הוא מה שנשאר אחרי חיסור הבנייה והתחזוקה מהעלות הידנית. ערך חיובי אומר שהאוטומציה משתלמת כבר בשנה הראשונה." },
      { en: "Lines 12-13: The f-string prints one readable line per task, with :.1f rounding numbers to one decimal place so the comparison is easy to scan.", he: "שורות 12 עד 13: ה-f-string מדפיס שורה קריאה אחת לכל משימה, כאשר :.1f מעגל מספרים למקום עשרוני אחד כדי שההשוואה תהיה קלה לסריקה." }
    ]
  },
  {
    id: "first-script-argparse",
    title: { en: "Your first real script: argparse and the main guard", he: "הסקריפט האמיתי הראשון: argparse ו-main guard" },
    level: "intermediate",
    description: {
      en: "A script you run more than once should accept arguments from the command line instead of hard-coded values you edit every time. argparse is the standard library module for this: you declare the arguments, and it parses them, validates types, and even generates a --help screen for free. The if __name__ == '__main__' guard at the bottom is what separates a script from a module: code under it runs only when the file is executed directly, not when another file imports it, which makes your functions reusable and testable. Returning an exit code from main() (0 for success, non-zero for failure) lets other tools, cron jobs and CI pipelines know whether your script worked. This skeleton is the shape almost every automation in this track will follow.",
      he: "סקריפט שמריצים יותר מפעם אחת צריך לקבל ארגומנטים משורת הפקודה במקום ערכים קבועים שעורכים בכל פעם. argparse הוא מודול הספרייה הסטנדרטית לכך: מצהירים על הארגומנטים, והוא מפענח אותם, מאמת טיפוסים, ואפילו מייצר מסך --help בחינם. ה-guard של if __name__ == '__main__' בתחתית הוא מה שמפריד בין סקריפט למודול: קוד שמתחתיו רץ רק כשהקובץ מורץ ישירות, ולא כשקובץ אחר מייבא אותו, מה שהופך את הפונקציות שלכם לניתנות לשימוש חוזר ולבדיקה. החזרת קוד יציאה מ-main() (אפס להצלחה, שונה מאפס לכישלון) מאפשרת לכלים אחרים, למשימות cron ולצינורות CI לדעת אם הסקריפט הצליח. השלד הזה הוא הצורה שכמעט כל אוטומציה במסלול הזה תעקוב אחריה."
    },
    language: "Python",
    code: `#!/usr/bin/env python3
"""greet.py - a small script with a proper command line interface."""
import argparse
import sys


def greet(name: str, times: int, shout: bool) -> str:
    """Build the greeting text. Pure function: easy to test."""
    message = f"Hello, {name}!"
    if shout:
        message = message.upper()
    return "\\n".join([message] * times)


def parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser(description="Greet someone politely.")
    # Positional argument: required, no dashes.
    parser.add_argument("name", help="who to greet")
    # Optional argument with a default and an int type check.
    parser.add_argument("--times", type=int, default=1,
                        help="how many times to repeat (default: 1)")
    # A boolean flag: present means True, absent means False.
    parser.add_argument("--shout", action="store_true",
                        help="print in uppercase")
    return parser.parse_args()


def main() -> int:
    args = parse_args()
    if args.times < 1:
        print("error: --times must be at least 1", file=sys.stderr)
        return 2  # non-zero exit code: something was wrong
    print(greet(args.name, args.times, args.shout))
    return 0  # success


# The main guard: runs only when executed directly (python3 greet.py ...),
# NOT when another file does 'import greet'. That keeps greet() reusable.
if __name__ == "__main__":
    raise SystemExit(main())`,
    output: `$ python3 greet.py Shachar --times 2 --shout
HELLO, SHACHAR!
HELLO, SHACHAR!
$ python3 greet.py --help
usage: greet.py [-h] [--times TIMES] [--shout] name

Greet someone politely.

positional arguments:
  name           who to greet

options:
  -h, --help     show this help message and exit
  --times TIMES  how many times to repeat (default: 1)
  --shout        print in uppercase`,
    exercise: {
      en: "Write a script convert.py that takes a temperature in Celsius as a positional argument and an optional --to flag choosing fahrenheit or kelvin, prints the result, and returns exit code 2 with a stderr message for impossible values below absolute zero.",
      he: "כתבו סקריפט convert.py שמקבל טמפרטורה בצלזיוס כארגומנט מיקומי ודגל אופציונלי --to שבוחר fahrenheit או kelvin, מדפיס את התוצאה, ומחזיר קוד יציאה 2 עם הודעה ל-stderr עבור ערכים בלתי אפשריים מתחת לאפס המוחלט."
    },
    steps: [
      { en: "Line 1: The shebang line #!/usr/bin/env python3 lets the file run as ./greet.py on Linux and macOS after chmod +x, without typing python3 first.", he: "שורה 1: שורת ה-shebang ‏#!/usr/bin/env python3 מאפשרת לקובץ לרוץ כ-./greet.py ב-Linux וב-macOS אחרי chmod +x, בלי להקליד python3 קודם." },
      { en: "Lines 7-12: greet() is a pure function: same input, same output, no printing inside. That makes it trivial to unit test and reuse elsewhere.", he: "שורות 7 עד 12: הפונקציה greet() היא פונקציה טהורה: אותו קלט, אותו פלט, בלי הדפסות בפנים. זה הופך אותה לקלה לבדיקה ולשימוש חוזר במקום אחר." },
      { en: "Lines 15-25: parse_args() declares three arguments. argparse automatically checks that --times is an integer and builds the whole --help text from your help strings.", he: "שורות 15 עד 25: הפונקציה parse_args() מצהירה על שלושה ארגומנטים. argparse בודק אוטומטית ש---times הוא מספר שלם ובונה את כל טקסט ה---help ממחרוזות העזרה שלכם." },
      { en: "Lines 28-34: main() validates what argparse cannot know (times must be positive), prints errors to sys.stderr so they do not pollute normal output, and returns an exit code.", he: "שורות 28 עד 34: הפונקציה main() מאמתת מה ש-argparse לא יכול לדעת (times חייב להיות חיובי), מדפיסה שגיאות ל-sys.stderr כדי שלא יזהמו את הפלט הרגיל, ומחזירה קוד יציאה." },
      { en: "Line 40: raise SystemExit(main()) turns the returned integer into the process exit code that the shell, cron or CI will read.", he: "שורה 40: הפקודה raise SystemExit(main()) הופכת את המספר המוחזר לקוד היציאה של התהליך, שאותו ה-shell, cron או CI יקראו." }
    ]
  },
  {
    id: "pathlib-organize-downloads",
    title: { en: "Files and folders with pathlib: organize your Downloads", he: "קבצים ותיקיות עם pathlib: לארגן את תיקיית ההורדות" },
    level: "intermediate",
    description: {
      en: "pathlib is the modern way to work with paths in Python: a Path object knows its name, suffix, parent folder and whether it exists, and the / operator joins paths safely on every operating system. The classic first automation is sorting a messy Downloads folder into subfolders by file type. The pattern is always the same: iterate over the folder with iterdir(), skip directories, look at path.suffix to decide the category, create the target folder with mkdir(parents=True, exist_ok=True), then move the file with shutil.move or path.rename. Two safety habits matter here: never overwrite an existing file silently (check exists() first and add a counter), and print what you are about to do before doing it. Notice that suffix is lowercased, because .JPG and .jpg must land in the same folder.",
      he: "pathlib היא הדרך המודרנית לעבוד עם נתיבים ב-Python: אובייקט Path מכיר את שמו, את הסיומת שלו, את תיקיית האב שלו והאם הוא קיים, והאופרטור / מחבר נתיבים בבטחה בכל מערכת הפעלה. האוטומציה הראשונה הקלאסית היא מיון תיקיית הורדות מבולגנת לתת-תיקיות לפי סוג קובץ. הדפוס תמיד זהה: עוברים על התיקייה עם iterdir(), מדלגים על תיקיות, מסתכלים על path.suffix כדי להחליט על הקטגוריה, יוצרים את תיקיית היעד עם mkdir(parents=True, exist_ok=True), ואז מעבירים את הקובץ עם shutil.move או path.rename. שני הרגלי בטיחות חשובים כאן: לעולם לא לדרוס קובץ קיים בשקט (בודקים exists() קודם ומוסיפים מונה), ולהדפיס מה עומדים לעשות לפני שעושים. שימו לב שהסיומת מומרת לאותיות קטנות, כי .JPG ו-.jpg חייבים לנחות באותה תיקייה."
    },
    language: "Python",
    code: `from pathlib import Path
import shutil

# Path.home() finds the user's home folder on any OS.
DOWNLOADS = Path.home() / "Downloads"

# Map file extensions to category folders.
CATEGORIES = {
    ".jpg": "Images", ".png": "Images", ".gif": "Images",
    ".pdf": "Documents", ".docx": "Documents", ".txt": "Documents",
    ".zip": "Archives", ".mp4": "Videos", ".mp3": "Audio",
}


def unique_destination(folder: Path, filename: str) -> Path:
    """Return a path inside folder that does not exist yet.
    report.pdf -> report (1).pdf -> report (2).pdf ..."""
    destination = folder / filename
    counter = 1
    while destination.exists():
        stem = Path(filename).stem      # name without extension
        suffix = Path(filename).suffix  # the extension, with the dot
        destination = folder / f"{stem} ({counter}){suffix}"
        counter += 1
    return destination


def organize(folder: Path) -> int:
    moved = 0
    for path in folder.iterdir():       # every entry in the folder
        if path.is_dir():
            continue                    # only files, not subfolders
        category = CATEGORIES.get(path.suffix.lower(), "Other")
        target_dir = folder / category
        # parents=True creates missing parents; exist_ok=True means
        # 'no error if it already exists'. Together: safe to repeat.
        target_dir.mkdir(parents=True, exist_ok=True)
        destination = unique_destination(target_dir, path.name)
        print(f"{path.name} -> {category}/")
        shutil.move(str(path), str(destination))
        moved += 1
    return moved


if __name__ == "__main__":
    count = organize(DOWNLOADS)
    print(f"Done. Moved {count} files.")`,
    output: `photo.JPG -> Images/
invoice.pdf -> Documents/
setup.zip -> Archives/
song.mp3 -> Audio/
mystery.xyz -> Other/
Done. Moved 5 files.`,
    exercise: {
      en: "Adapt the script to sort by modification month instead of type: use path.stat().st_mtime with datetime.fromtimestamp to build folders like 2026-12, and make sure running it twice moves zero files the second time.",
      he: "התאימו את הסקריפט למיון לפי חודש שינוי במקום לפי סוג: השתמשו ב-path.stat().st_mtime עם datetime.fromtimestamp כדי לבנות תיקיות כמו 2026-12, וודאו שהרצה שנייה מעבירה אפס קבצים."
    },
    steps: [
      { en: "Line 5: Path.home() / 'Downloads' builds the path with the / operator, which inserts the correct separator for the operating system. No manual string gluing, no missing slash bugs.", he: "שורה 5: הביטוי Path.home() / 'Downloads' בונה את הנתיב עם האופרטור /, שמכניס את המפריד הנכון למערכת ההפעלה. בלי הדבקת מחרוזות ידנית ובלי באגים של לוכסן חסר." },
      { en: "Lines 8-12 and 33: CATEGORIES is a dictionary from extension to folder name. dict.get(key, 'Other') returns the category, or 'Other' for unknown extensions, so nothing is ever skipped silently.", he: "שורות 8 עד 12 ו־33: CATEGORIES הוא מילון מסיומת לשם תיקייה. הביטוי dict.get(key, 'Other') מחזיר את הקטגוריה, או 'Other' לסיומות לא מוכרות, כך ששום קובץ לא מדולג בשקט." },
      { en: "Lines 15-25: unique_destination() checks exists() in a loop and adds (1), (2) and so on. This is the guard that prevents one invoice.pdf from overwriting another.", he: "שורות 15 עד 25: הפונקציה unique_destination() בודקת exists() בלולאה ומוסיפה (1), (2) וכן הלאה. זהו המגן שמונע מקובץ invoice.pdf אחד לדרוס אחר." },
      { en: "Lines 30-32: iterdir() yields every entry once. is_dir() filters out subfolders, including the category folders we are creating while iterating.", he: "שורות 30 עד 32: המתודה iterdir() מחזירה כל פריט פעם אחת. is_dir() מסננת תת-תיקיות, כולל תיקיות הקטגוריה שאנחנו יוצרים תוך כדי המעבר." },
      { en: "Lines 33 and 40: path.suffix.lower() normalizes .JPG to .jpg before the dictionary lookup, and shutil.move does the actual move, even across disks.", he: "שורות 33 ו־40: הביטוי path.suffix.lower() מנרמל .JPG ל-.jpg לפני החיפוש במילון, ו-shutil.move מבצע את ההעברה בפועל, גם בין דיסקים." },
      { en: "Lines 39-40: Printing each move before doing it gives you a log to review, and makes a future --dry-run mode easy to add.", he: "שורות 39 עד 40: הדפסת כל העברה לפני ביצועה נותנת לוג לבדיקה, ומקלה על הוספת מצב --dry-run בעתיד." }
    ]
  },
  {
    id: "safe-rename-dry-run",
    title: { en: "Renaming and sorting files safely with dry-run", he: "שינוי שמות ומיון קבצים בבטחה עם dry-run" },
    level: "advanced",
    description: {
      en: "Bulk renaming is where automation earns its keep and where it can destroy an afternoon: one wrong pattern applied to 500 files is 500 mistakes at machine speed. The professional pattern has three layers. First, plan: build a list of (old, new) pairs without touching the disk. Second, dry-run: print the plan and change nothing, so a human can eyeball it. Third, apply: execute the plan only when an explicit --apply flag is given, checking each target does not already exist. Sorting the file list first makes numbering deterministic, and zero-padding numbers (001, 002) keeps alphabetical order equal to numeric order in every file manager. This plan, preview, apply pattern returns in backups, deployments and database migrations, so learn it here on something harmless.",
      he: "שינוי שמות המוני הוא המקום שבו אוטומציה מצדיקה את עצמה וגם המקום שבו היא יכולה להרוס אחר צהריים שלם: תבנית שגויה אחת על 500 קבצים היא 500 טעויות במהירות מכונה. הדפוס המקצועי כולל שלוש שכבות. ראשית, תכנון: בונים רשימת זוגות (ישן, חדש) בלי לגעת בדיסק. שנית, dry-run: מדפיסים את התוכנית ולא משנים כלום, כדי שאדם יוכל לבדוק אותה בעין. שלישית, ביצוע: מבצעים את התוכנית רק כשניתן דגל --apply מפורש, תוך בדיקה שכל יעד עדיין לא קיים. מיון רשימת הקבצים קודם הופך את המספור לדטרמיניסטי, וריפוד מספרים באפסים (001, 002) שומר על סדר אלפביתי שווה לסדר מספרי בכל מנהל קבצים. דפוס התכנון, התצוגה המקדימה והביצוע חוזר בגיבויים, בפריסות ובמיגרציות מסדי נתונים, אז למדו אותו כאן על משהו לא מזיק."
    },
    language: "Python",
    code: `import argparse
import re
from pathlib import Path


def slugify(stem: str) -> str:
    """'My Photo (final)!!' -> 'my-photo-final'"""
    lowered = stem.lower()
    # Replace every run of non-alphanumeric characters with one dash.
    dashed = re.sub(r"[^a-z0-9]+", "-", lowered)
    return dashed.strip("-")  # no leading or trailing dash


def build_plan(folder: Path, prefix: str) -> list[tuple[Path, Path]]:
    """Plan only. This function never touches the disk."""
    files = sorted(p for p in folder.iterdir() if p.is_file())
    plan = []
    for index, path in enumerate(files, start=1):
        # :03d zero-pads: 1 -> 001, so sorting by name = sorting by number.
        new_name = f"{prefix}-{index:03d}-{slugify(path.stem)}{path.suffix.lower()}"
        plan.append((path, folder / new_name))
    return plan


def apply_plan(plan: list[tuple[Path, Path]]) -> int:
    done = 0
    for old, new in plan:
        if old == new:
            continue
        if new.exists():
            # SAFETY: never overwrite. Skip and report instead.
            print(f"SKIP {old.name}: {new.name} already exists")
            continue
        old.rename(new)
        done += 1
    return done


def main() -> int:
    parser = argparse.ArgumentParser(description="Rename files safely.")
    parser.add_argument("folder", type=Path)
    parser.add_argument("--prefix", default="file")
    parser.add_argument("--apply", action="store_true",
                        help="actually rename (default: dry-run preview)")
    args = parser.parse_args()

    plan = build_plan(args.folder, args.prefix)
    for old, new in plan:
        print(f"{old.name}  ->  {new.name}")
    if not args.apply:
        print(f"\\nDry-run: {len(plan)} files planned, nothing changed.")
        print("Re-run with --apply to do it for real.")
        return 0
    print(f"\\nRenamed {apply_plan(plan)} files.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())`,
    output: `$ python3 rename.py ~/photos --prefix event
IMG 0001.JPG  ->  event-001-img-0001.jpg
My Photo (final).png  ->  event-002-my-photo-final.png
notes.txt  ->  event-003-notes.txt

Dry-run: 3 files planned, nothing changed.
Re-run with --apply to do it for real.`,
    exercise: {
      en: "Add a --undo log: when applying, write each old and new name to rename-log.json, then write a second mode --undo that reads the log and renames everything back, also behind a dry-run preview.",
      he: "הוסיפו לוג --undo: בעת ביצוע, כתבו כל שם ישן וחדש ל-rename-log.json, ואז כתבו מצב שני --undo שקורא את הלוג ומחזיר את כל השמות, גם הוא מאחורי תצוגת dry-run."
    },
    steps: [
      { en: "Lines 6-11: slugify() normalizes a file name: lowercase, every run of punctuation or spaces becomes one dash via the regex [^a-z0-9]+, and strip('-') removes dashes at the edges.", he: "שורות 6 עד 11: הפונקציה slugify() מנרמלת שם קובץ: אותיות קטנות, כל רצף של פיסוק או רווחים הופך למקף אחד בעזרת הביטוי הרגולרי [^a-z0-9]+, ו-strip('-') מסיר מקפים בקצוות." },
      { en: "Lines 14-22: build_plan() only computes pairs of paths. Because it never renames, you can print, test or discard the plan for free. This separation is the core safety idea.", he: "שורות 14 עד 22: הפונקציה build_plan() רק מחשבת זוגות נתיבים. מכיוון שהיא לעולם לא משנה שמות, אפשר להדפיס, לבדוק או לזרוק את התוכנית בחינם. ההפרדה הזו היא רעיון הבטיחות המרכזי." },
      { en: "Lines 16 and 18: sorted() before enumerate() makes numbering stable: the same folder always produces the same plan, so the dry-run you reviewed is the plan that runs.", he: "שורות 16 ו־18: מיון עם sorted() לפני enumerate() הופך את המספור ליציב: אותה תיקייה תמיד מייצרת אותה תוכנית, כך שה-dry-run שבדקתם הוא התוכנית שתרוץ." },
      { en: "Lines 43-44 and 50-53: The default mode is dry-run. Real changes need the explicit --apply flag, so an accidental Enter or a cron job can never rename files by surprise.", he: "שורות 43 עד 44 ו־50 עד 53: מצב ברירת המחדל הוא dry-run. שינויים אמיתיים דורשים דגל --apply מפורש, כך שלחיצת Enter בטעות או משימת cron לעולם לא ישנו שמות בהפתעה." },
      { en: "Lines 30-33: apply_plan() re-checks exists() at execution time, because the folder may have changed between planning and applying. Trust, but verify at the last moment.", he: "שורות 30 עד 33: הפונקציה apply_plan() בודקת שוב exists() בזמן הביצוע, כי התיקייה עלולה להשתנות בין התכנון לביצוע. סמכו, אבל אמתו ברגע האחרון." }
    ]
  },
  {
    id: "csv-json-excel-data",
    title: { en: "Reading CSV, JSON and Excel: processing data", he: "קריאת CSV, JSON ו-Excel: עיבוד נתונים" },
    level: "advanced",
    description: {
      en: "Most business automation is moving data between formats: a CSV export from one system, JSON from an API, an Excel file a human still maintains. Python's standard library covers CSV and JSON with no installs: csv.DictReader turns each row into a dictionary keyed by the header names, and json.load turns a file into regular lists and dictionaries. For Excel, the openpyxl library reads and writes .xlsx files cell by cell, preserving the format people expect. The workflow is always read, transform, write: parse the input into Python objects, filter, group or aggregate with plain loops and dictionaries, then write a clean output file. Two traps to know: numbers in CSV arrive as strings and must be converted with float() or int(), and files from Excel in Hebrew often need encoding='utf-8-sig' so the first column name is not corrupted by a BOM marker.",
      he: "רוב האוטומציה העסקית היא העברת נתונים בין פורמטים: ייצוא CSV ממערכת אחת, JSON מ-API, וקובץ Excel שאדם עדיין מתחזק. הספרייה הסטנדרטית של Python מכסה CSV ו-JSON בלי התקנות: csv.DictReader הופך כל שורה למילון עם שמות הכותרות כמפתחות, ו-json.load הופך קובץ לרשימות ולמילונים רגילים. עבור Excel, הספרייה openpyxl קוראת וכותבת קבצי .xlsx תא אחר תא, תוך שמירה על הפורמט שאנשים מצפים לו. הזרימה תמיד היא קריאה, עיבוד, כתיבה: מפענחים את הקלט לאובייקטי Python, מסננים, מקבצים או מסכמים בלולאות ובמילונים פשוטים, ואז כותבים קובץ פלט נקי. שני מלכודות שכדאי להכיר: מספרים ב-CSV מגיעים כמחרוזות ויש להמיר אותם עם float() או int(), וקבצים מ-Excel בעברית דורשים לעתים encoding='utf-8-sig' כדי ששם העמודה הראשונה לא ייפגם מסמן BOM."
    },
    language: "Python",
    code: `import csv
import json
from collections import defaultdict
from pathlib import Path

# --- 1. READ a CSV export. utf-8-sig strips the BOM Excel adds. ---
sales_path = Path("sales.csv")
totals: dict[str, float] = defaultdict(float)  # missing key starts at 0.0
orders = 0

with sales_path.open(newline="", encoding="utf-8-sig") as f:
    reader = csv.DictReader(f)  # each row is a dict: row["product"]
    for row in reader:
        # CSV values are strings. Convert before doing math!
        amount = float(row["amount"])
        totals[row["product"]] += amount
        orders += 1

# --- 2. TRANSFORM: sort products by revenue, biggest first. ---
ranking = sorted(totals.items(), key=lambda item: item[1], reverse=True)
print(f"Processed {orders} orders")
for product, total in ranking:
    print(f"{product}: {total:,.2f}")

# --- 3. WRITE JSON for the next system in the chain. ---
report = {"orders": orders,
          "revenue_by_product": {name: round(total, 2) for name, total in ranking}}
Path("report.json").write_text(
    json.dumps(report, ensure_ascii=False, indent=2), encoding="utf-8")

# --- 4. WRITE Excel for the humans. Needs: pip install openpyxl ---
# from openpyxl import Workbook
# wb = Workbook()
# ws = wb.active
# ws.title = "Revenue"
# ws.append(["Product", "Revenue"])          # header row
# for product, total in ranking:
#     ws.append([product, round(total, 2)])  # one row per product
# wb.save("report.xlsx")
# Reading is the mirror image: load_workbook("in.xlsx"), then
# iterate ws.iter_rows(values_only=True) to get tuples of cell values.`,
    output: `Processed 128 orders
Chicken burger: 12,450.00
Fries: 6,320.50
Salad: 2,105.75`,
    exercise: {
      en: "Export any table you have as CSV, then write a script that groups it by one column, sums another, writes the result as JSON, and prints the top 3. Handle one deliberately broken row without crashing, and count how many rows you skipped.",
      he: "ייצאו כל טבלה שיש לכם כ-CSV, ואז כתבו סקריפט שמקבץ אותה לפי עמודה אחת, מסכם עמודה אחרת, כותב את התוצאה כ-JSON, ומדפיס את שלושת הראשונים. טפלו בשורה שבורה אחת במכוון בלי לקרוס, וספרו כמה שורות דילגתם."
    },
    steps: [
      { en: "Lines 11-12: csv.DictReader reads the header row and gives each following row as a dictionary, so row['amount'] works regardless of column order. newline='' is the documented way to open CSV files.", he: "שורות 11 עד 12: המחלקה csv.DictReader קוראת את שורת הכותרת ונותנת כל שורה הבאה כמילון, כך ש-row['amount'] עובד בלי תלות בסדר העמודות. הפרמטר newline='' הוא הדרך המתועדת לפתוח קבצי CSV." },
      { en: "Lines 8 and 16: defaultdict(float) means totals[new_product] starts at 0.0 automatically, so the accumulation line needs no if-check for first sight of a product.", he: "שורות 8 ו־16: הביטוי defaultdict(float) אומר ש-totals[new_product] מתחיל אוטומטית ב-0.0, כך ששורת הצבירה לא צריכה בדיקת if לפעם הראשונה שמוצר מופיע." },
      { en: "Line 15: float(row['amount']) converts the string '129.90' into a number. Forgetting this is the classic CSV bug: '9' + '10' gives '910' instead of 19.", he: "שורה 15: הקריאה float(row['amount']) ממירה את המחרוזת '129.90' למספר. לשכוח את זה הוא באג ה-CSV הקלאסי: '9' + '10' נותן '910' במקום 19." },
      { en: "Line 20: sorted with key=lambda item: item[1] sorts the (product, total) pairs by the total, and reverse=True puts the biggest first.", he: "שורה 20: המיון עם key=lambda item: item[1] ממיין את זוגות (מוצר, סכום) לפי הסכום, ו-reverse=True שם את הגדול ביותר ראשון." },
      { en: "Lines 28-29: json.dumps with ensure_ascii=False keeps Hebrew readable in the file instead of \\uXXXX escapes, and indent=2 makes the output human-checkable.", he: "שורות 28 עד 29: הקריאה json.dumps עם ensure_ascii=False שומרת עברית קריאה בקובץ במקום בריחות \\uXXXX, ו-indent=2 הופך את הפלט לניתן לבדיקה אנושית." },
      { en: "Lines 31-41: The openpyxl block is commented because it needs an install, but the pattern mirrors CSV: append rows, save. Read, transform, write stays identical across formats.", he: "שורות 31 עד 41: בלוק ה-openpyxl מוער כי הוא דורש התקנה, אבל הדפוס משקף את CSV: מוסיפים שורות, שומרים. קריאה, עיבוד, כתיבה נשארים זהים בכל הפורמטים." }
    ]
  },
  {
    id: "http-api-requests-secrets",
    title: { en: "HTTP requests and APIs with requests, keys and secrets in env", he: "בקשות HTTP ו-API עם requests, מפתחות וסודות ב-env" },
    level: "advanced",
    description: {
      en: "An API is how programs talk to services: you send an HTTP request to a URL, and the service answers with JSON data. The requests library makes this readable: requests.get for reading, requests.post for creating or sending, headers for authentication, and response.json() to parse the answer. API keys are secrets, and secrets never go in code, because code gets committed to Git, shared and screenshotted. They live in environment variables, read with os.environ, or in a .env file that is listed in .gitignore and loaded locally. Every request needs a timeout, because a hung connection without one can freeze your automation forever, and you must check the status code: 200 means success, 401 means a bad key, 429 means you are sending too fast and must slow down. Respect rate limits: they exist so one script cannot overload a shared service.",
      he: "API הוא הדרך שבה תוכניות מדברות עם שירותים: שולחים בקשת HTTP לכתובת URL, והשירות עונה בנתוני JSON. הספרייה requests הופכת את זה לקריא: requests.get לקריאה, requests.post ליצירה או לשליחה, headers לאימות, ו-response.json() לפענוח התשובה. מפתחות API הם סודות, וסודות לעולם לא נכנסים לקוד, כי קוד נשמר ב-Git, משותף ומצולם. הם חיים במשתני סביבה, נקראים עם os.environ, או בקובץ .env שרשום ב-.gitignore ונטען מקומית. כל בקשה צריכה timeout, כי חיבור תקוע בלי timeout עלול להקפיא את האוטומציה לנצח, וחייבים לבדוק את קוד הסטטוס: 200 אומר הצלחה, 401 אומר מפתח שגוי, 429 אומר שאתם שולחים מהר מדי וצריך להאט. כבדו מגבלות קצב: הן קיימות כדי שסקריפט אחד לא יעמיס על שירות משותף."
    },
    language: "Python",
    code: `import os
import requests  # pip install requests

# Secrets come from the environment, NEVER from the code itself.
# Locally:  export WEATHER_API_KEY="..."   (or a .env file in .gitignore)
# In CI:    set it in the provider's secret settings.
API_KEY = os.environ.get("WEATHER_API_KEY")
if not API_KEY:
    raise SystemExit("Missing WEATHER_API_KEY environment variable")

BASE = "https://api.example-weather.com/v1"


def get_weather(city: str) -> dict:
    response = requests.get(
        f"{BASE}/current",
        params={"city": city, "units": "metric"},   # ?city=...&units=metric
        headers={"Authorization": f"Bearer {API_KEY}"},
        timeout=10,  # seconds. Without this, a hung server hangs you forever.
    )
    # Raises HTTPError for 4xx/5xx, so failures are loud, not silent.
    response.raise_for_status()
    return response.json()  # parsed JSON -> dict


def main() -> int:
    try:
        data = get_weather("Givat Shmuel")
    except requests.HTTPError as error:
        status = error.response.status_code
        if status == 401:
            print("Bad or expired API key")
        elif status == 429:
            print("Rate limited: slow down, wait, then retry")
        else:
            print(f"HTTP error {status}")
        return 1
    except requests.RequestException as error:
        print(f"Network problem: {error}")
        return 1
    print(f"{data['city']}: {data['temp_c']}C, {data['condition']}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())`,
    output: `Givat Shmuel: 21C, Clear`,
    exercise: {
      en: "Pick a free public API that needs no key, fetch one resource with a timeout, print three fields from the JSON, then deliberately break the URL and make your script print a clear error and exit non-zero instead of a traceback.",
      he: "בחרו API ציבורי חינמי שלא צריך מפתח, שלפו משאב אחד עם timeout, הדפיסו שלושה שדות מה-JSON, ואז שברו במכוון את הכתובת וגרמו לסקריפט להדפיס שגיאה ברורה ולצאת בקוד שונה מאפס במקום traceback."
    },
    steps: [
      { en: "Lines 7-9: os.environ.get reads the key from the environment. Failing immediately with a clear message beats a mysterious 401 later, and the key never appears in the file or in Git history.", he: "שורות 7 עד 9: הקריאה os.environ.get קוראת את המפתח מהסביבה. כישלון מיידי עם הודעה ברורה עדיף על 401 מסתורי בהמשך, והמפתח לעולם לא מופיע בקובץ או בהיסטוריית Git." },
      { en: "Line 17: params= builds the query string with correct URL encoding for you, so a city name with spaces or Hebrew cannot break the URL.", he: "שורה 17: הפרמטר params= בונה את מחרוזת השאילתה עם קידוד URL נכון עבורכם, כך ששם עיר עם רווחים או עברית לא יכול לשבור את הכתובת." },
      { en: "Line 18: The Authorization header carries the key as a Bearer token, the most common API auth scheme. Headers travel separately from the URL, so keys do not end up in server access logs as often.", he: "שורה 18: כותרת Authorization נושאת את המפתח כטוקן Bearer, שיטת האימות הנפוצה ביותר ב-API. כותרות נוסעות בנפרד מה-URL, כך שמפתחות פחות נוחתים בלוגי גישה של שרתים." },
      { en: "Line 19: timeout=10 caps the wait at ten seconds. It is the single most important argument in automation code, because unattended scripts must never hang forever.", he: "שורה 19: הפרמטר timeout=10 מגביל את ההמתנה לעשר שניות. זה הארגומנט החשוב ביותר בקוד אוטומציה, כי סקריפטים ללא השגחה לעולם לא צריכים להיתקע לנצח." },
      { en: "Lines 22 and 29-37: raise_for_status() converts error status codes into an HTTPError exception, and main() translates 401 and 429 into human instructions instead of raw tracebacks.", he: "שורות 22 ו־29 עד 37: המתודה raise_for_status() הופכת קודי סטטוס של שגיאה לחריגת HTTPError, ו-main() מתרגמת 401 ו-429 להוראות אנושיות במקום traceback גולמי." }
    ]
  },
  {
    id: "webhooks-small-server",
    title: { en: "Webhooks and a small server: let events come to you", he: "Webhooks ושרת קטן: לתת לאירועים לבוא אליכם" },
    level: "expert",
    description: {
      en: "Polling means asking a service every minute 'anything new?', which wastes requests and still reacts late. A webhook flips the direction: you run a small HTTP server with a public URL, register it with the service, and the service POSTs a JSON payload to you the moment an event happens, like a payment, a form submission or a Git push. Because anyone on the internet can POST to your URL, real webhooks are signed: the sender computes an HMAC signature of the body with a shared secret, and your server recomputes it and rejects anything that does not match, using hmac.compare_digest to avoid timing attacks. Two operational rules: answer fast with 200 and do slow work afterwards, because senders retry when you are slow, and make handlers idempotent, because the same event may legitimately arrive twice.",
      he: "Polling פירושו לשאול שירות בכל דקה 'יש משהו חדש?', מה שמבזבז בקשות ועדיין מגיב באיחור. Webhook הופך את הכיוון: מריצים שרת HTTP קטן עם כתובת ציבורית, רושמים אותו אצל השירות, והשירות שולח אליכם POST עם מטען JSON ברגע שאירוע קורה, כמו תשלום, שליחת טופס או Git push. מכיוון שכל אחד באינטרנט יכול לשלוח POST לכתובת שלכם, webhooks אמיתיים חתומים: השולח מחשב חתימת HMAC של גוף ההודעה עם סוד משותף, והשרת שלכם מחשב אותה מחדש ודוחה כל מה שלא תואם, בעזרת hmac.compare_digest כדי למנוע התקפות תזמון. שני כללי תפעול: ענו מהר עם 200 ועשו עבודה אטית אחר כך, כי שולחים מנסים שוב כשאתם אטיים, והפכו מטפלים לאידמפוטנטיים, כי אותו אירוע עלול להגיע פעמיים באופן לגיטימי."
    },
    language: "Python",
    code: `import hashlib
import hmac
import os
from flask import Flask, abort, request  # pip install flask

app = Flask(__name__)
# Shared secret agreed with the sender. From env, never from code.
WEBHOOK_SECRET = os.environ["WEBHOOK_SECRET"].encode()


def is_valid_signature(body: bytes, signature: str) -> bool:
    """Recompute the HMAC of the raw body and compare safely."""
    expected = hmac.new(WEBHOOK_SECRET, body, hashlib.sha256).hexdigest()
    # compare_digest is constant-time: it does not leak how much matched.
    return hmac.compare_digest(expected, signature)


@app.post("/webhook/orders")
def orders_webhook():
    # 1. Verify BEFORE trusting anything in the payload.
    signature = request.headers.get("X-Signature", "")
    if not is_valid_signature(request.get_data(), signature):
        abort(401)  # forged or corrupted: reject, log, move on

    # 2. Parse the event. Shape depends on the sender's docs.
    event = request.get_json()
    if event.get("type") == "order.paid":
        order_id = event["data"]["order_id"]
        # Idempotent handling: if this order was already processed,
        # doing it again must be harmless (senders retry!).
        print(f"Order {order_id} paid, amount {event['data']['amount']}")
        # send_receipt(order_id)   # slow work goes to a queue in real life

    # 3. Answer fast. A slow 200 looks like failure and triggers retries.
    return {"ok": True}, 200


if __name__ == "__main__":
    # Development only. In production use a real server (gunicorn)
    # behind HTTPS, because the secret and payload travel over the wire.
    app.run(host="127.0.0.1", port=5000)`,
    output: `$ python3 webhook_server.py
 * Running on http://127.0.0.1:5000
# after a signed test event arrives:
Order 1042 paid, amount 189.90
127.0.0.1 - - "POST /webhook/orders HTTP/1.1" 200 -`,
    exercise: {
      en: "Run the server locally, send it a signed test payload with a small requests script that computes the same HMAC, then send a tampered payload and confirm you get 401. Write down what idempotent means for your handler.",
      he: "הריצו את השרת מקומית, שלחו אליו מטען בדיקה חתום עם סקריפט requests קטן שמחשב את אותו HMAC, ואז שלחו מטען מזויף ואמתו שמקבלים 401. כתבו מה אידמפוטנטי אומר עבור המטפל שלכם."
    },
    steps: [
      { en: "Lines 18-19: Flask's @app.post decorator registers the function as the handler for POST requests to /webhook/orders. The function runs once per incoming event.", he: "שורות 18 עד 19: הדקורטור @app.post של Flask רושם את הפונקציה כמטפלת בבקשות POST ל-/webhook/orders. הפונקציה רצה פעם אחת לכל אירוע נכנס." },
      { en: "Line 22: request.get_data() returns the raw body bytes. The signature must be checked on the raw bytes, because re-serializing parsed JSON can change spacing and break the HMAC.", he: "שורה 22: הקריאה request.get_data() מחזירה את בייטי הגוף הגולמיים. את החתימה חייבים לבדוק על הבייטים הגולמיים, כי סריאליזציה מחדש של JSON מפוענח עלולה לשנות רווחים ולשבור את ה-HMAC." },
      { en: "Line 13: hmac.new with the shared secret and SHA-256 recomputes what the sender computed. If even one byte of the payload was changed, the digests differ completely.", he: "שורה 13: הקריאה hmac.new עם הסוד המשותף ו-SHA-256 מחשבת מחדש את מה שהשולח חישב. אם אפילו בייט אחד מהמטען שונה, התקצירים שונים לחלוטין." },
      { en: "Line 15: hmac.compare_digest compares in constant time. A normal == stops at the first difference, and an attacker can measure that timing to guess the signature byte by byte.", he: "שורה 15: הפונקציה hmac.compare_digest משווה בזמן קבוע. השוואת == רגילה עוצרת בהבדל הראשון, ותוקף יכול למדוד את התזמון הזה כדי לנחש את החתימה בייט אחר בייט." },
      { en: "Line 35: Returning 200 quickly tells the sender 'received'. Slow processing belongs in a background queue, otherwise the sender times out and redelivers the same event.", he: "שורה 35: החזרת 200 מהר אומרת לשולח 'התקבל'. עיבוד אטי שייך לתור רקע, אחרת השולח פג זמן ומוסר שוב את אותו אירוע." },
      { en: "Lines 29-32: Idempotent means processing the same event twice has the same effect as once, for example checking 'receipt already sent?' before sending. Retries make duplicates normal, not exceptional.", he: "שורות 29 עד 32: אידמפוטנטי פירושו שעיבוד אותו אירוע פעמיים משפיע כמו פעם אחת, למשל בדיקת 'הקבלה כבר נשלחה?' לפני שליחה. ניסיונות חוזרים הופכים כפילויות לנורמליות, לא ליוצאות דופן." }
    ]
  },
  {
    id: "playwright-browser-automation",
    title: { en: "Browser automation with Playwright", he: "אוטומציית דפדפן עם Playwright" },
    level: "expert",
    description: {
      en: "When a site has no API, browser automation drives a real browser: open pages, click, type, wait for results and read the screen, exactly like a human but tireless. Playwright is the modern tool for this, with auto-waiting built in, so instead of fragile sleep calls you wait for the element or text you actually need. The golden rules: prefer stable selectors like roles, labels and visible text over brittle CSS paths, run headed (visible) while developing and headless in production, and save a screenshot or trace when something fails so you can see what the script saw. Respect the site: check its terms, do not bypass logins, CAPTCHAs or rate limits, and never automate actions on accounts that are not yours. If an official API exists, use it instead: it is faster, stabler and allowed.",
      he: "כשלאתר אין API, אוטומציית דפדפן נוהגת בדפדפן אמיתי: פותחת עמודים, לוחצת, מקלידה, מחכה לתוצאות וקוראת את המסך, בדיוק כמו אדם אבל בלי להתעייף. Playwright הוא הכלי המודרני לכך, עם המתנה אוטומטית מובנית, כך שבמקום קריאות sleep שבירות מחכים לאלמנט או לטקסט שבאמת צריכים. כללי הזהב: העדיפו סלקטורים יציבים כמו תפקידים, תוויות וטקסט גלוי על פני נתיבי CSS שבירים, הריצו עם חלון גלוי בפיתוח ובלי חלון בייצור, ושמרו צילום מסך או trace כשמשהו נכשל כדי לראות מה הסקריפט ראה. כבדו את האתר: בדקו את תנאיו, אל תעקפו התחברויות, CAPTCHA או מגבלות קצב, ולעולם אל תאטמטו פעולות בחשבונות שאינם שלכם. אם קיים API רשמי, השתמשו בו: הוא מהיר יותר, יציב יותר ומותר."
    },
    language: "Python",
    code: `from playwright.sync_api import sync_playwright, TimeoutError
# Setup once:  pip install playwright && playwright install chromium


def check_price(url: str) -> str:
    with sync_playwright() as p:
        # headless=False while developing: watch what the script does.
        browser = p.chromium.launch(headless=True)
        page = browser.new_page()
        try:
            page.goto(url, timeout=30_000)  # milliseconds in Playwright
            # Prefer role/text selectors: they survive redesigns better
            # than deep CSS paths like div > div:nth-child(3) > span.
            page.get_by_role("button", name="Accept cookies").click(timeout=3_000)
        except TimeoutError:
            pass  # no cookie banner this time: fine, continue
        try:
            # Auto-waiting: this waits until the price is visible,
            # instead of a guessed time.sleep(5).
            price = page.get_by_test_id("price").inner_text(timeout=10_000)
        except TimeoutError:
            # Evidence for debugging: what did the page actually show?
            page.screenshot(path="failure.png")
            raise
        finally:
            browser.close()
        return price.strip()


if __name__ == "__main__":
    print(check_price("https://example.com/product/123"))`,
    output: `$ python3 price_check.py
189.90 ILS`,
    exercise: {
      en: "Automate a site you own or a practice site: open it, click through two pages using role or text selectors, extract one piece of text, and save a screenshot. Then change one selector on purpose and read the error Playwright gives you.",
      he: "אטמטו אתר שלכם או אתר תרגול: פתחו אותו, לחצו דרך שני עמודים בעזרת סלקטורי תפקיד או טקסט, חלצו פיסת טקסט אחת, ושמרו צילום מסך. ואז שנו סלקטור אחד במכוון וקראו את השגיאה ש-Playwright נותן."
    },
    steps: [
      { en: "Line 6: sync_playwright() is a context manager that starts the Playwright driver and shuts it down cleanly at the end of the with block, even on errors.", he: "שורה 6: הקריאה sync_playwright() היא מנהל הקשר שמפעיל את דרייבר Playwright וסוגר אותו נקי בסוף בלוק ה-with, גם בשגיאות." },
      { en: "Line 8: launch(headless=True) runs Chromium without a visible window, which is what servers need. Flip it to False while developing so you can watch every click.", he: "שורה 8: הקריאה launch(headless=True) מריצה את Chromium בלי חלון גלוי, מה ששרתים צריכים. הפכו ל-False בפיתוח כדי לצפות בכל לחיצה." },
      { en: "Line 14: get_by_role('button', name=...) finds elements the way a user sees them. It breaks far less often than CSS selectors tied to layout structure.", he: "שורה 14: המתודה get_by_role('button', name=...) מוצאת אלמנטים כפי שמשתמש רואה אותם. היא נשברת הרבה פחות מסלקטורי CSS שקשורים למבנה הפריסה." },
      { en: "Lines 10 and 14-16: The cookie banner click is wrapped in try/except TimeoutError because banners appear inconsistently. Optional steps get short timeouts and forgiving handling.", he: "שורות 10 ו־14 עד 16: לחיצת באנר העוגיות עטופה ב-try/except TimeoutError כי באנרים מופיעים באופן לא עקבי. שלבים אופציונליים מקבלים timeout קצר וטיפול סלחני." },
      { en: "Line 20: inner_text with a timeout auto-waits for the element to exist and be visible. This replaces sleep guesses, the number one cause of flaky browser scripts.", he: "שורה 20: המתודה inner_text עם timeout מחכה אוטומטית שהאלמנט יתקיים ויהיה גלוי. זה מחליף ניחושי sleep, הגורם מספר אחת לסקריפטי דפדפן לא יציבים." },
      { en: "Lines 21-24: On failure, a screenshot is saved before re-raising. Debugging an unattended browser without evidence is guesswork; with failure.png it is a ten-second diagnosis.", he: "שורות 21 עד 24: בכישלון נשמר צילום מסך לפני זריקה מחדש. דיבוג דפדפן ללא השגחה בלי ראיות הוא ניחוש; עם failure.png זו אבחנה של עשר שניות." }
    ]
  },
  {
    id: "bash-scripting-deep",
    title: { en: "Bash scripting in depth: variables, conditions, loops, functions", he: "Bash scripting לעומק: משתנים, תנאים, לולאות, פונקציות" },
    level: "advanced",
    description: {
      en: "Bash is the glue of every Linux system: when the job is running existing commands in sequence, a shell script beats Python for brevity, and it is already installed everywhere. The line set -euo pipefail at the top is what separates a toy from a reliable script: -e exits on the first failing command, -u treats unset variables as errors (catching typos), and pipefail makes a pipeline fail if any stage fails, not just the last. Quote every variable expansion ('$file') so names with spaces do not split into two arguments, use [[ ... ]] for tests, and wrap reusable logic in functions with local variables. Arguments arrive as $1, $2 and $@, and $? holds the previous command's exit code. Know the limit too: once you need real data structures, JSON parsing or complex logic, switch to Python instead of fighting the shell.",
      he: "Bash הוא הדבק של כל מערכת Linux: כשהמשימה היא להריץ פקודות קיימות ברצף, סקריפט shell מנצח את Python בקיצור, והוא כבר מותקן בכל מקום. השורה set -euo pipefail בראש היא מה שמפריד בין צעצוע לסקריפט אמין: -e יוצא בפקודה הנכשלת הראשונה, -u מתייחס למשתנים לא מוגדרים כשגיאות (ותופס שגיאות הקלדה), ו-pipefail גורם לצינור להיכשל אם כל שלב נכשל, לא רק האחרון. שימו מרכאות סביב כל הרחבת משתנה ('$file') כדי ששמות עם רווחים לא יתפצלו לשני ארגומנטים, השתמשו ב-[[ ... ]] לבדיקות, ועטפו לוגיקה חוזרת בפונקציות עם משתנים מקומיים. ארגומנטים מגיעים כ-$1, $2 ו-$@, ו-$? מחזיק את קוד היציאה של הפקודה הקודמת. דעו גם את הגבול: ברגע שצריך מבני נתונים אמיתיים, פענוח JSON או לוגיקה מורכבת, עברו ל-Python במקום להילחם ב-shell."
    },
    language: "Bash",
    code: `#!/usr/bin/env bash
# Strict mode: exit on error, error on unset vars, fail whole pipelines.
set -euo pipefail

# Variables: no spaces around =. Quote expansions: "\${name}".
TARGET_DIR="\${1:-.}"          # first argument, or current dir if missing
LOG_FILE="cleanup.log"

log() {
  # local keeps the variable inside the function.
  local message="$1"
  # date +format builds a timestamp; tee shows AND appends to the log.
  echo "[$(date '+%Y-%m-%d %H:%M:%S')] \${message}" | tee -a "\${LOG_FILE}"
}

count_large_files() {
  local dir="$1"
  # find prints matching files; wc -l counts the lines.
  find "\${dir}" -type f -size +10M | wc -l
}

# Conditionals: [[ ... ]] for tests, -d means 'is a directory'.
if [[ ! -d "\${TARGET_DIR}" ]]; then
  echo "error: \${TARGET_DIR} is not a directory" >&2
  exit 1
fi

log "Scanning \${TARGET_DIR}"
large_count=$(count_large_files "\${TARGET_DIR}")   # command substitution
log "Found \${large_count} files over 10MB"

# Loop over files safely: -print0 + read -d '' survives spaces/newlines.
while IFS= read -r -d '' file; do
  size=$(du -h "\${file}" | cut -f1)
  log "LARGE \${size}  \${file}"
done < <(find "\${TARGET_DIR}" -type f -size +10M -print0)

# Case statement: clean multi-way branching.
case "\${large_count}" in
  0)  log "All clean, nothing to do" ;;
  1)  log "One large file to review" ;;
  *)  log "Several large files: consider archiving" ;;
esac`,
    output: `$ ./scan.sh ~/Downloads
[2026-12-25 16:40:01] Scanning /home/shachar/Downloads
[2026-12-25 16:40:01] Found 2 files over 10MB
[2026-12-25 16:40:01] LARGE 84M  /home/shachar/Downloads/setup.iso
[2026-12-25 16:40:01] LARGE 23M  /home/shachar/Downloads/video.mp4
[2026-12-25 16:40:01] Several large files: consider archiving`,
    exercise: {
      en: "Write a Bash script with strict mode that takes a folder argument, counts files by extension using a loop and an associative array (declare -A), prints a sorted summary, and exits 1 with a stderr message when the folder does not exist.",
      he: "כתבו סקריפט Bash עם strict mode שמקבל ארגומנט תיקייה, סופר קבצים לפי סיומת בעזרת לולאה ומערך אסוציאטיבי (declare -A), מדפיס סיכום ממוין, ויוצא בקוד 1 עם הודעה ל-stderr כשהתיקייה לא קיימת."
    },
    steps: [
      { en: "Line 3: set -euo pipefail turns silent failures into loud ones: the script stops at the first error instead of plowing ahead and, say, deleting in the wrong folder.", he: "שורה 3: הפקודה set -euo pipefail הופכת כישלונות שקטים לרועשים: הסקריפט עוצר בשגיאה הראשונה במקום להמשיך קדימה ו, למשל, למחוק בתיקייה הלא נכונה." },
      { en: "Line 6: The expansion with a default value means: use $1 if given, otherwise the current directory. Combined with -u, this is how optional arguments stay safe.", he: "שורה 6: הרחבה עם ערך ברירת מחדל פירושה: השתמשו ב-$1 אם ניתן, אחרת בתיקייה הנוכחית. בשילוב עם -u, כך ארגומנטים אופציונליים נשארים בטוחים." },
      { en: "Lines 9-14: log() shows the function pattern: local variables, $1 for the first argument, and tee -a to print to the screen and append to the log file at the same time.", he: "שורות 9 עד 14: הפונקציה log() מציגה את דפוס הפונקציה: משתנים מקומיים, $1 לארגומנט הראשון, ו-tee -a להדפסה למסך ולהוספה לקובץ הלוג בו זמנית." },
      { en: "Lines 19 and 29: Command substitution $(...) runs a command and captures its output into a variable, which is how count_large_files returns its count.", he: "שורות 19 ו־29: החלפת פקודה $(...) מריצה פקודה ותופסת את הפלט שלה לתוך משתנה, וכך count_large_files מחזירה את הספירה שלה." },
      { en: "Lines 33-36: The while read loop with -print0 and -d '' is the bulletproof way to iterate files: names with spaces or even newlines cannot break it, unlike a naive for loop over ls output.", he: "שורות 33 עד 36: לולאת while read עם -print0 ו--d '' היא הדרך החסינה לעבור על קבצים: שמות עם רווחים או אפילו שורות חדשות לא יכולים לשבור אותה, בניגוד ללולאת for נאיבית על פלט ls." },
      { en: "Lines 39-43: case handles the 0 / 1 / many summary cleanly, and every message goes through log() so the log file tells the full story later.", he: "שורות 39 עד 43: הפקודה case מטפלת בסיכום 0 / 1 / רבים בצורה נקייה, וכל הודעה עוברת דרך log() כדי שקובץ הלוג יספר את הסיפור המלא בהמשך." }
    ]
  },
  {
    id: "scheduling-cron-systemd",
    title: { en: "Scheduling: cron, systemd timers and Task Scheduler", he: "תזמון: cron, systemd timers ו-Task Scheduler" },
    level: "advanced",
    description: {
      en: "An automation you must remember to run is only half automated. On Linux, cron is the classic scheduler: five fields (minute, hour, day of month, month, day of week) plus the command, edited with crontab -e. Its traps are famous: cron runs with a minimal environment, so PATH is short and relative paths break, which is why scheduled commands use absolute paths and cd into their folder first. systemd timers are the modern alternative: a .timer unit says when, a .service unit says what, and you get journal logging and Persistent=true, which runs a missed job after the machine wakes up. On Windows, Task Scheduler is the equivalent, with triggers, conditions and history in a GUI or via schtasks. Whatever the tool, redirect output to a log file, because a scheduled job that fails silently at 3 a.m. is worse than no job at all.",
      he: "אוטומציה שצריך לזכור להריץ היא רק חצי אוטומציה. ב-Linux, cron הוא המתזמן הקלאסי: חמישה שדות (דקה, שעה, יום בחודש, חודש, יום בשבוע) ועוד הפקודה, בעריכה עם crontab -e. המלכודות שלו מפורסמות: cron רץ עם סביבה מינימלית, אז PATH קצר ונתיבים יחסיים נשברים, ולכן פקודות מתוזמנות משתמשות בנתיבים מוחלטים ועוברות קודם לתיקייה שלהן עם cd. systemd timers הם החלופה המודרנית: יחידת .timer אומרת מתי, יחידת .service אומרת מה, ומקבלים לוגים ב-journal ואת Persistent=true, שמריץ משימה שפוספסה אחרי שהמחשב מתעורר. ב-Windows, Task Scheduler הוא המקבילה, עם טריגרים, תנאים והיסטוריה בממשק גרפי או דרך schtasks. בכל כלי, הפנו פלט לקובץ לוג, כי משימה מתוזמנת שנכשלת בשקט ב-3 לפנות בוקר גרועה מאין משימה בכלל."
    },
    language: "Bash",
    code: `# ---------- cron: edit with  crontab -e ----------
# Format: minute hour day-of-month month day-of-week  command
#   * = every value    */15 = every 15    1-5 = range (Mon-Fri)

# Every day at 07:30: absolute paths, cd first, log everything.
30 7 * * * cd /home/shachar/automations && /usr/bin/python3 report.py >> report.log 2>&1

# Every 15 minutes during work hours, Monday to Friday.
*/15 9-17 * * 1-5 /home/shachar/automations/check.sh >> check.log 2>&1

# Weekly backup, Sunday 03:00.
0 3 * * 0 /home/shachar/automations/backup.sh >> backup.log 2>&1

# Inspect and debug:
#   crontab -l                 list my jobs
#   grep CRON /var/log/syslog  did cron even try to run it?

# ---------- systemd timer: the modern way ----------
# ~/.config/systemd/user/report.service
#   [Unit]
#   Description=Daily report
#   [Service]
#   Type=oneshot
#   WorkingDirectory=/home/shachar/automations
#   ExecStart=/usr/bin/python3 report.py
#
# ~/.config/systemd/user/report.timer
#   [Unit]
#   Description=Run report every morning
#   [Timer]
#   OnCalendar=*-*-* 07:30:00
#   Persistent=true
#   [Install]
#   WantedBy=timers.target
#
# Enable and inspect:
#   systemctl --user enable --now report.timer
#   systemctl --user list-timers
#   journalctl --user -u report.service   # the logs, for free

# ---------- Windows Task Scheduler (equivalent idea) ----------
# GUI: Task Scheduler -> Create Basic Task -> trigger + action.
# CLI: schtasks /create /tn "DailyReport" /tr "python C:\\auto\\report.py" /sc daily /st 07:30`,
    output: `$ crontab -l
30 7 * * * cd /home/shachar/automations && /usr/bin/python3 report.py >> report.log 2>&1
$ systemctl --user list-timers
NEXT                        LEFT     LAST                        UNIT
Fri 2026-12-26 07:30:00 IST 15h left Thu 2026-12-25 07:30:02 IST report.timer`,
    exercise: {
      en: "Schedule a harmless script that appends the date to a log file, once with cron every 2 minutes, watch two runs land in the log, then remove the job. Explain why the script would have failed with a relative path.",
      he: "תזמנו סקריפט לא מזיק שמוסיף את התאריך לקובץ לוג, פעם אחת עם cron כל 2 דקות, צפו בשתי הרצות נוחתות בלוג, ואז הסירו את המשימה. הסבירו למה הסקריפט היה נכשל עם נתיב יחסי."
    },
    steps: [
      { en: "Line 6: The five cron fields read left to right: 30 7 * * * means minute 30, hour 7, every day, every month, every weekday, so daily at 07:30.", he: "שורה 6: חמשת שדות ה-cron נקראים משמאל לימין: 30 7 * * * פירושו דקה 30, שעה 7, כל יום, כל חודש, כל יום בשבוע, כלומר מדי יום ב-07:30." },
      { en: "Line 9: */15 means every 15 units, and 9-17 with 1-5 restricts to work hours on weekdays. Most schedules are combinations of star, step and range.", he: "שורה 9: הביטוי */15 פירושו כל 15 יחידות, ו-9-17 עם 1-5 מגביל לשעות עבודה בימי חול. רוב התזמונים הם שילובים של כוכבית, צעד וטווח." },
      { en: "Line 6: cd plus absolute paths plus >> log 2>&1 is the survival kit for cron's minimal environment: right folder, right python, and both output and errors captured.", he: "שורה 6: השילוב cd ועוד נתיבים מוחלטים ועוד >> log 2>&1 הוא ערכת ההישרדות לסביבה המינימלית של cron: תיקייה נכונה, python נכון, וגם פלט וגם שגיאות נתפסים." },
      { en: "Lines 19-34: A systemd timer splits when (.timer) from what (.service). Persistent=true runs the job after boot if the machine was off at the scheduled time, something cron never does.", he: "שורות 19 עד 34: טיימר systemd מפריד בין מתי (.timer) למה (.service). ההגדרה Persistent=true מריצה את המשימה אחרי אתחול אם המחשב היה כבוי בזמן המתוזמן, משהו ש-cron לעולם לא עושה." },
      { en: "Line 39: journalctl gives you the service logs with timestamps and exit codes, replacing the manual log redirection cron needs.", he: "שורה 39: הפקודה journalctl נותנת את לוגי השירות עם חותמות זמן וקודי יציאה, ומחליפה את הפניית הלוג הידנית ש-cron צריך." },
      { en: "Lines 41-43: Task Scheduler on Windows follows the same trigger plus action model, so the thinking transfers even when the syntax does not.", he: "שורות 41 עד 43: Task Scheduler ב-Windows עוקב אחרי אותו מודל של טריגר ועוד פעולה, כך שהחשיבה עוברת גם כשהתחביר לא." }
    ]
  },
  {
    id: "backups-rsync-zip",
    title: { en: "Backups with rsync, zip and dates", he: "גיבויים עם rsync, zip ותאריכים" },
    level: "advanced",
    description: {
      en: "A backup you have never restored is a hope, not a backup. Two tools cover most needs: rsync mirrors a folder efficiently, copying only what changed, which makes daily backups of large trees fast; and zip archives (Python's zipfile module) create dated snapshots you can keep, move and verify. The 3-2-1 rule is the target: 3 copies, on 2 different media, 1 of them off-site or in the cloud. Safety details matter more than cleverness: rsync --delete makes the destination an exact mirror, which is powerful and dangerous, because an accidental deletion at the source propagates to the backup, so always preview with --dry-run first. Date-stamped names (backup-2026-12-25.zip) sort naturally and make retention simple: keep the last 7, delete older ones deliberately, never by accident.",
      he: "גיבוי שמעולם לא שחזרתם הוא תקווה, לא גיבוי. שני כלים מכסים את רוב הצרכים: rsync משקף תיקייה ביעילות, מעתיק רק מה שהשתנה, מה שהופך גיבויים יומיים של עצים גדולים למהירים; וארכיוני zip (מודול zipfile של Python) יוצרים תמונות מצב מתוארכות שאפשר לשמור, להעביר ולאמת. כלל 3-2-1 הוא היעד: 3 עותקים, על 2 מדיות שונות, 1 מהם מחוץ לאתר או בענן. פרטי בטיחות חשובים יותר מחוכמה: הדגל rsync --delete הופך את היעד למראה מדויקת, מה שחזק ומסוכן, כי מחיקה בטעות במקור מתפשטת לגיבוי, אז תמיד צפו מראש עם --dry-run. שמות עם חותמת תאריך (backup-2026-12-25.zip) ממוינים באופן טבעי והופכים שימור לפשוט: שומרים את 7 האחרונים, מוחקים ישנים יותר במכוון, לעולם לא בטעות."
    },
    language: "Python",
    code: `from datetime import date
from pathlib import Path
import zipfile

SOURCE = Path.home() / "projects"
BACKUP_DIR = Path.home() / "backups"
KEEP_LAST = 7


def make_snapshot() -> Path:
    """Zip the source folder into backup-YYYY-MM-DD.zip"""
    BACKUP_DIR.mkdir(parents=True, exist_ok=True)
    stamp = date.today().isoformat()          # 2026-12-25, sorts well
    archive = BACKUP_DIR / f"backup-{stamp}.zip"
    with zipfile.ZipFile(archive, "w", zipfile.ZIP_DEFLATED) as zf:
        for path in SOURCE.rglob("*"):        # recursive walk
            if path.is_file() and ".venv" not in path.parts:
                # arcname keeps paths relative inside the zip.
                zf.write(path, path.relative_to(SOURCE.parent))
    return archive


def prune_old_backups() -> None:
    """Keep the newest KEEP_LAST snapshots, delete the rest."""
    snapshots = sorted(BACKUP_DIR.glob("backup-*.zip"))
    for old in snapshots[:-KEEP_LAST]:        # all but the last 7
        print(f"Removing old backup {old.name}")
        old.unlink()


if __name__ == "__main__":
    created = make_snapshot()
    size_mb = created.stat().st_size / 1_000_000
    print(f"Created {created.name} ({size_mb:.1f} MB)")
    prune_old_backups()

# The rsync alternative for mirroring (run from Bash / cron):
#   rsync -av --dry-run ~/projects/ /mnt/backup/projects/   # preview!
#   rsync -av ~/projects/ /mnt/backup/projects/             # real run
# -a preserves permissions/times, -v lists files. Add --delete ONLY
# when you truly want an exact mirror: deletions at the source will
# then delete from the backup too. Preview with --dry-run every time
# you change the command.`,
    output: `Created backup-2026-12-25.zip (14.2 MB)
Removing old backup backup-2026-12-17.zip`,
    exercise: {
      en: "Back up a practice folder with the snapshot script, then actually restore it into a different folder and diff the two trees. Add a check that refuses to prune when fewer than KEEP_LAST backups exist.",
      he: "גבו תיקיית תרגול עם סקריפט התמונה, ואז שחזרו אותה בפועל לתיקייה אחרת והשוו את שני העצים עם diff. הוסיפו בדיקה שמסרבת למחוק כשקיימים פחות מ-KEEP_LAST גיבויים."
    },
    steps: [
      { en: "Line 13: date.today().isoformat() produces 2026-12-25. Year-first dates sort alphabetically in chronological order, which the pruning step relies on.", he: "שורה 13: הקריאה date.today().isoformat() מייצרת 2026-12-25. תאריכים עם שנה ראשונה ממוינים אלפביתית בסדר כרונולוגי, ועל כך שלב המחיקה מסתמך." },
      { en: "Lines 16-17: rglob('*') walks the tree recursively. Skipping .venv avoids zipping thousands of package files that pip can reinstall in a minute.", he: "שורות 16 עד 17: המתודה rglob('*') עוברת על העץ רקורסיבית. דילוג על .venv מונע דחיסת אלפי קבצי חבילות ש-pip יכול להתקין מחדש בדקה." },
      { en: "Line 19: zf.write with a relative arcname stores projects/app.py inside the zip instead of the full /home/... path, so restoring anywhere is clean.", he: "שורה 19: הקריאה zf.write עם arcname יחסי שומרת projects/app.py בתוך ה-zip במקום הנתיב המלא /home/..., כך ששחזור לכל מקום נקי." },
      { en: "Lines 25-28: sorted glob plus slicing [:-KEEP_LAST] selects everything except the newest seven. The print before unlink keeps deletions visible in logs.", he: "שורות 25 עד 28: מיון glob ועוד חיתוך [:-KEEP_LAST] בוחר הכול חוץ משבעת החדשים ביותר. ההדפסה לפני unlink שומרת מחיקות גלויות בלוגים." },
      { en: "Lines 38-39: rsync copies only changed blocks, so a nightly mirror of gigabytes finishes in seconds. The trailing slash on the source means 'contents of', a classic rsync gotcha.", he: "שורות 38 עד 39: הכלי rsync מעתיק רק בלוקים שהשתנו, כך שמראה לילית של גיגה-בייטים מסתיימת בשניות. הלוכסן בסוף המקור פירושו 'התוכן של', מלכודת rsync קלאסית." }
    ]
  },
  {
    id: "notifications-telegram-email",
    title: { en: "Alerts and bots: Telegram and email notifications", he: "התראות ובוטים: הודעות Telegram ומייל" },
    level: "expert",
    description: {
      en: "Automation that fails silently is a trap, so every serious script needs a way to tell a human: it finished, it found something, or it broke. Telegram bots are the fastest path: create a bot with BotFather, get a token, and one HTTPS POST sends a message to your phone. Email through SMTP is the universal fallback, using an app password rather than your real password. The design rules: alert on outcomes a human must act on, not on every routine success, or you will train yourself to ignore the alerts; include context in the message (what, where, when, how bad); and never let the notification code crash the main job, so wrap it in its own try/except. The bot token is a secret like any API key: environment variable, never in code, and if it leaks, revoke it in BotFather immediately.",
      he: "אוטומציה שנכשלת בשקט היא מלכודת, אז כל סקריפט רציני צריך דרך לספר לאדם: הוא סיים, הוא מצא משהו, או הוא נשבר. בוטי Telegram הם הדרך המהירה ביותר: יוצרים בוט עם BotFather, מקבלים טוקן, ו-POST אחד ב-HTTPS שולח הודעה לטלפון שלכם. מייל דרך SMTP הוא החלופה האוניברסלית, עם סיסמת אפליקציה במקום הסיסמה האמיתית. כללי העיצוב: התריעו על תוצאות שאדם חייב לפעול לפיהן, לא על כל הצלחה שגרתית, אחרת תאמנו את עצמכם להתעלם מההתראות; כללו הקשר בהודעה (מה, איפה, מתי, כמה חמור); ולעולם אל תתנו לקוד ההתראות להפיל את המשימה העיקרית, אז עטפו אותו ב-try/except משלו. טוקן הבוט הוא סוד כמו כל מפתח API: משתנה סביבה, לעולם לא בקוד, ואם הוא דלף, בטלו אותו ב-BotFather מיד."
    },
    language: "Python",
    code: `import os
import smtplib
from email.message import EmailMessage

import requests

# Both secrets come from the environment.
TELEGRAM_TOKEN = os.environ.get("TELEGRAM_BOT_TOKEN")
TELEGRAM_CHAT_ID = os.environ.get("TELEGRAM_CHAT_ID")


def send_telegram(text: str) -> bool:
    """Send one message to your Telegram chat. Returns success."""
    if not TELEGRAM_TOKEN or not TELEGRAM_CHAT_ID:
        print("Telegram not configured, skipping alert")
        return False
    try:
        response = requests.post(
            f"https://api.telegram.org/bot{TELEGRAM_TOKEN}/sendMessage",
            json={"chat_id": TELEGRAM_CHAT_ID, "text": text},
            timeout=10,
        )
        response.raise_for_status()
        return True
    except requests.RequestException as error:
        # Alerting must never crash the job it is reporting on.
        print(f"Could not send Telegram alert: {error}")
        return False


def send_email(subject: str, body: str) -> bool:
    """Send mail via SMTP with an app password (not your real one)."""
    message = EmailMessage()
    message["Subject"] = subject
    message["From"] = os.environ["SMTP_USER"]
    message["To"] = os.environ["ALERT_EMAIL"]
    message.set_content(body)
    try:
        # Port 465 = implicit TLS from the first byte.
        with smtplib.SMTP_SSL("smtp.gmail.com", 465, timeout=15) as server:
            server.login(os.environ["SMTP_USER"], os.environ["SMTP_APP_PASSWORD"])
            server.send_message(message)
        return True
    except (smtplib.SMTPException, OSError) as error:
        print(f"Could not send email alert: {error}")
        return False


def alert(text: str) -> None:
    """Try the fast channel first, fall back to email."""
    if not send_telegram(text):
        send_email("Automation alert", text)


if __name__ == "__main__":
    alert("Backup finished: backup-2026-12-25.zip (14.2 MB)")`,
    output: `$ python3 notify.py
# (no output means success: the message arrives on your phone)`,
    exercise: {
      en: "Create a Telegram bot with BotFather, store the token and chat id in environment variables, and send yourself a message from a script. Then wire it into an earlier lesson so you get alerted only when that script fails.",
      he: "צרו בוט Telegram עם BotFather, שמרו את הטוקן ומזהה הצ'אט במשתני סביבה, ושלחו לעצמכם הודעה מסקריפט. ואז חברו אותו לשיעור קודם כך שתקבלו התראה רק כשהסקריפט ההוא נכשל."
    },
    steps: [
      { en: "Lines 18-22: The Telegram Bot API is plain HTTPS: POST to /bot<token>/sendMessage with chat_id and text as JSON. No SDK needed, requests is enough.", he: "שורות 18 עד 22: ה-API של בוטי Telegram הוא HTTPS פשוט: POST ל-/bot<token>/sendMessage עם chat_id ו-text כ-JSON. לא צריך SDK, requests מספיק." },
      { en: "Lines 14-16: Missing configuration returns False with a printed note instead of crashing. A laptop without secrets should still run the main job.", he: "שורות 14 עד 16: הגדרה חסרה מחזירה False עם הערה מודפסת במקום לקרוס. מחשב נייד בלי סודות עדיין צריך להריץ את המשימה העיקרית." },
      { en: "Lines 25-28 and 44-46: Each sender catches its own exceptions. The alert path is a side channel; its failure is logged, never propagated into the job being reported on.", he: "שורות 25 עד 28 ו־44 עד 46: כל שולח תופס את החריגות שלו. נתיב ההתראה הוא ערוץ צדדי; הכישלון שלו נרשם בלוג, לעולם לא מתפשט למשימה שעליה מדווחים." },
      { en: "Lines 40-41: SMTP_SSL on port 465 encrypts from the start, and the login uses an app password: a revocable, limited credential instead of your account password.", he: "שורות 40 עד 41: המחלקה SMTP_SSL בפורט 465 מצפינה מההתחלה, וההתחברות משתמשת בסיסמת אפליקציה: אישור מוגבל וניתן לביטול במקום סיסמת החשבון שלכם." },
      { en: "Lines 49-52: alert() composes the channels: Telegram first because it is instant, email as fallback because it is universal. One function for callers, two transports inside.", he: "שורות 49 עד 52: הפונקציה alert() מרכיבה את הערוצים: Telegram קודם כי הוא מיידי, מייל כגיבוי כי הוא אוניברסלי. פונקציה אחת לקרואים, שני ערוצי הובלה בפנים." }
    ]
  },
  {
    id: "logging-errors-retry-backoff",
    title: { en: "Logging, error handling and retry with backoff", he: "לוגים, טיפול בשגיאות ו-retry עם backoff" },
    level: "expert",
    description: {
      en: "print is for humans watching a terminal; logging is for programs running alone at night. The logging module gives you levels (DEBUG, INFO, WARNING, ERROR), timestamps, and simultaneous output to console and file, so a failed 3 a.m. run leaves evidence. Error handling in automation means deciding per failure: retry what is transient (network blips, 503 responses, rate limits), fail fast on what is permanent (bad credentials, invalid input), and never swallow an exception silently. Retries need exponential backoff with jitter: wait 1, 2, 4, 8 seconds plus a random slice, so a struggling server is not hammered by every client at the same instant. Cap the attempts, log each one, and after the last failure, alert a human with the context needed to act.",
      he: "הפקודה print מיועדת לבני אדם שצופים בטרמינל; logging מיועד לתוכניות שרצות לבד בלילה. מודול logging נותן רמות (DEBUG, INFO, WARNING, ERROR), חותמות זמן, ופלט בו זמני למסך ולקובץ, כך שהרצה שנכשלה ב-3 לפנות בוקר משאירה ראיות. טיפול בשגיאות באוטומציה פירושו להחליט לכל כישלון: לנסות שוב מה שחולף (שיבושי רשת, תשובות 503, מגבלות קצב), להיכשל מהר במה שקבוע (אישורים שגויים, קלט לא תקין), ולעולם לא לבלוע חריגה בשקט. ניסיונות חוזרים צריכים backoff מעריכי עם jitter: לחכות 1, 2, 4, 8 שניות ועוד פרוסה אקראית, כדי ששרת מתקשה לא יוכה על ידי כל הלקוחות באותו רגע. הגבילו את מספר הניסיונות, רשמו כל אחד בלוג, ואחרי הכישלון האחרון התריעו לאדם עם ההקשר הדרוש לפעולה."
    },
    language: "Python",
    code: `import logging
import random
import time

import requests

# One setup for the whole script: time, level, message.
# Logs go to a file AND the console, so cron and humans both see them.
logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s %(levelname)s %(message)s",
    handlers=[
        logging.FileHandler("automation.log", encoding="utf-8"),
        logging.StreamHandler(),
    ],
)
logger = logging.getLogger(__name__)

# Retry only transient failures. 401/404 will not fix themselves.
RETRYABLE_STATUS = {429, 500, 502, 503, 504}


def fetch_json(url: str, max_attempts: int = 5) -> dict:
    delay = 1.0  # seconds, doubles after each failure
    for attempt in range(1, max_attempts + 1):
        try:
            response = requests.get(url, timeout=10)
            if response.status_code in RETRYABLE_STATUS:
                raise requests.HTTPError(f"status {response.status_code}",
                                         response=response)
            response.raise_for_status()  # permanent errors: fail fast
            logger.info("Fetched %s on attempt %d", url, attempt)
            return response.json()
        except (requests.ConnectionError, requests.Timeout,
                requests.HTTPError) as error:
            if attempt == max_attempts:
                logger.error("Giving up on %s after %d attempts: %s",
                             url, attempt, error)
                raise
            # Exponential backoff + jitter: 1s, 2s, 4s, 8s (+ random 0-0.5s)
            wait = delay + random.uniform(0, 0.5)
            logger.warning("Attempt %d failed (%s), retrying in %.1fs",
                           attempt, error, wait)
            time.sleep(wait)
            delay *= 2
    raise RuntimeError("unreachable")  # keeps type checkers happy


if __name__ == "__main__":
    data = fetch_json("https://api.example.com/status")
    print(data)`,
    output: `2026-12-25 16:45:01 INFO Fetched https://api.example.com/status on attempt 1
{'status': 'ok', 'uptime_days': 42}`,
    exercise: {
      en: "Point fetch_json at a URL that returns 503 twice before succeeding (or simulate it), watch the backoff timings in the log, then point it at a 404 and confirm it fails immediately with no retries. Explain the difference in one sentence each.",
      he: "כוונו את fetch_json לכתובת שמחזירה 503 פעמיים לפני הצלחה (או דמו זאת), צפו בתזמוני ה-backoff בלוג, ואז כוונו אותה ל-404 ואמתו שהיא נכשלת מיד בלי ניסיונות חוזרים. הסבירו את ההבדל במשפט אחד לכל מקרה."
    },
    steps: [
      { en: "Lines 9-16: basicConfig defines the format once: timestamp, level, message. Two handlers send every record to both a file and the console, so nothing depends on who is watching.", he: "שורות 9 עד 16: הקריאה basicConfig מגדירה את הפורמט פעם אחת: חותמת זמן, רמה, הודעה. שני handlers שולחים כל רשומה גם לקובץ וגם למסך, כך ששום דבר לא תלוי במי צופה." },
      { en: "Line 32: logger.info with %s placeholders defers string formatting until the message is actually emitted, and keeps log calls cheap and consistent.", he: "שורה 32: הקריאה logger.info עם מצייני %s דוחה את עיצוב המחרוזת עד שההודעה באמת נפלטת, ושומרת קריאות לוג זולות ועקביות." },
      { en: "Lines 20 and 28-31: RETRYABLE_STATUS encodes the policy: 429 and 5xx are transient and worth retrying, while raise_for_status makes 401 or 404 fail immediately, because retrying cannot fix them.", he: "שורות 20 ו־28 עד 31: הקבוצה RETRYABLE_STATUS מקודדת את המדיניות: 429 ו-5xx הם חולפים ושווה לנסות שוב, בעוד raise_for_status גורם ל-401 או 404 להיכשל מיד, כי ניסיון חוזר לא יכול לתקן אותם." },
      { en: "Lines 41-45: Backoff doubles the wait each attempt (1, 2, 4, 8 seconds) and jitter adds randomness, so many clients do not retry in lockstep and re-crush the recovering server.", he: "שורות 41 עד 45: ה-backoff מכפיל את ההמתנה בכל ניסיון (1, 2, 4, 8 שניות) וה-jitter מוסיף אקראיות, כך שלקוחות רבים לא מנסים שוב בסנכרון ומוחצים מחדש את השרת המתאושש." },
      { en: "Lines 36-43: Every attempt is logged at WARNING, the final failure at ERROR, and then the exception is re-raised so the caller decides whether to alert, skip or abort.", he: "שורות 36 עד 43: כל ניסיון נרשם ברמת WARNING, הכישלון הסופי ברמת ERROR, ואז החריגה נזרקת מחדש כדי שהקורא יחליט אם להתריע, לדלג או לבטל." },
      { en: "Line 27: A timeout on every request is what makes retry possible at all: without it, one hung connection blocks the loop forever instead of failing into the next attempt.", he: "שורה 27: timeout בכל בקשה הוא מה שהופך ניסיון חוזר לאפשרי בכלל: בלעדיו, חיבור תקוע אחד חוסם את הלולאה לנצח במקום להיכשל לניסיון הבא." }
    ]
  },
  {
    id: "cicd-github-actions-docker",
    title: { en: "CI/CD with GitHub Actions and Docker for automations", he: "CI/CD עם GitHub Actions ו-Docker לאוטומציות" },
    level: "expert",
    description: {
      en: "CI/CD moves your automation from 'works on my machine' to a repeatable pipeline: every push runs tests automatically (CI), and passing code can deploy or run on a schedule (CD). GitHub Actions defines this in a YAML workflow file: triggers (push, pull request, cron schedule, manual button), jobs that run on fresh virtual machines, and steps that check out code, set up Python, install dependencies and run your script. Secrets like API keys go in the repository's encrypted secret settings and are injected as environment variables, never written in the YAML. Docker solves the other half, environment drift: a Dockerfile pins the exact Python version and packages into an image that runs identically on your laptop, a server and CI. Together they mean your scheduled automation runs the same code, in the same environment, with the same secrets handling, every single time.",
      he: "CI/CD מעביר את האוטומציה מ'עובד במחשב שלי' לצינור ניתן לשחזור: כל push מריץ בדיקות אוטומטית (CI), וקוד שעובר יכול להיפרס או לרוץ בתזמון (CD). GitHub Actions מגדיר זאת בקובץ workflow ב-YAML: טריגרים (push, pull request, תזמון cron, כפתור ידני), משימות שרצות על מכונות וירטואליות טריות, ושלבים שמושכים קוד, מגדירים Python, מתקינים תלויות ומריצים את הסקריפט שלכם. סודות כמו מפתחות API נכנסים להגדרות הסודות המוצפנות של המאגר ומוזרקים כמשתני סביבה, לעולם לא נכתבים ב-YAML. Docker פותר את החצי השני, סחף סביבה: Dockerfile מקבע את גרסת Python המדויקת והחבילות לתוך image שרץ זהה במחשב הנייד, בשרת וב-CI. יחד הם אומרים שהאוטומציה המתוזמנת שלכם מריצה את אותו קוד, באותה סביבה, עם אותו טיפול בסודות, בכל פעם מחדש."
    },
    language: "YAML",
    code: `# .github/workflows/daily-report.yml
name: Daily report

on:
  schedule:
    # Cron in UTC! 04:30 UTC = 06:30/07:30 Israel time depending on DST.
    - cron: "30 4 * * *"
  workflow_dispatch:        # also allow a manual run button

jobs:
  report:
    runs-on: ubuntu-latest  # fresh VM every run: no leftover state
    steps:
      - name: Check out the code
        uses: actions/checkout@v4

      - name: Set up Python
        uses: actions/setup-python@v5
        with:
          python-version: "3.12"
          cache: pip        # cache downloads between runs

      - name: Install dependencies
        run: pip install -r requirements.txt

      - name: Run tests first (CI)
        run: pytest -q

      - name: Run the automation (CD)
        env:
          # Secrets are injected, never written in this file.
          WEATHER_API_KEY: \${{ secrets.WEATHER_API_KEY }}
          TELEGRAM_BOT_TOKEN: \${{ secrets.TELEGRAM_BOT_TOKEN }}
        run: python3 report.py

# The Docker half: pin the environment in a Dockerfile.
#   FROM python:3.12-slim
#   WORKDIR /app
#   COPY requirements.txt .
#   RUN pip install --no-cache-dir -r requirements.txt
#   COPY . .
#   CMD ["python3", "report.py"]
# Build and run identically anywhere:
#   docker build -t daily-report .
#   docker run --env-file .env daily-report`,
    output: `$ gh run list --limit 1
STATUS  TITLE          WORKFLOW      BRANCH  EVENT     ID
ok      Daily report   Daily report  main    schedule  1234567890`,
    exercise: {
      en: "Add a workflow to a practice repository that runs your script's tests on every push and the script itself on a daily schedule, with one secret injected from repository settings. Trigger it manually once and read the run log.",
      he: "הוסיפו workflow למאגר תרגול שמריץ את בדיקות הסקריפט שלכם בכל push ואת הסקריפט עצמו בתזמון יומי, עם סוד אחד מוזרק מהגדרות המאגר. הפעילו אותו ידנית פעם אחת וקראו את לוג ההרצה."
    },
    steps: [
      { en: "Lines 4-8: The on block defines triggers: a cron schedule for the daily run plus workflow_dispatch, which adds a manual 'Run workflow' button for testing.", he: "שורות 4 עד 8: בלוק on מגדיר טריגרים: תזמון cron להרצה היומית ועוד workflow_dispatch, שמוסיף כפתור 'Run workflow' ידני לבדיקה." },
      { en: "Lines 6-7: GitHub cron runs in UTC, not local time. Converting carefully, and remembering daylight saving shifts the local hour twice a year, prevents 4 a.m. surprises.", he: "שורות 6 עד 7: ה-cron של GitHub רץ ב-UTC, לא בזמן מקומי. המרה זהירה, וזכירה ששעון קיץ מזיז את השעה המקומית פעמיים בשנה, מונעות הפתעות של 4 לפנות בוקר." },
      { en: "Line 12: runs-on gives a fresh virtual machine per run. Anything your script needs must be installed in the steps, which is exactly what makes the run reproducible.", he: "שורה 12: ההגדרה runs-on נותנת מכונה וירטואלית טרייה לכל הרצה. כל מה שהסקריפט צריך חייב להיות מותקן בשלבים, וזה בדיוק מה שהופך את ההרצה לניתנת לשחזור." },
      { en: "Lines 26-27 and 34: Tests run before the automation step, and a failing step stops the job. Broken code therefore never reaches the scheduled run.", he: "שורות 26 עד 27 ו־34: בדיקות רצות לפני שלב האוטומציה, ושלב נכשל עוצר את המשימה. קוד שבור לכן לעולם לא מגיע להרצה המתוזמנת." },
      { en: "Lines 30-33: Secrets are referenced by name and injected as environment variables. They are masked in logs, and rotating a key means updating one setting, not hunting through code.", he: "שורות 30 עד 33: סודות מוזכרים בשם ומוזרקים כמשתני סביבה. הם מוסתרים בלוגים, והחלפת מפתח פירושה עדכון הגדרה אחת, לא ציד בתוך הקוד." },
      { en: "Lines 36-42: The Dockerfile pins Python 3.12 and the exact requirements into an image, so 'works on my machine' becomes 'works in the image', everywhere the image runs.", he: "שורות 36 עד 42: ה-Dockerfile מקבע Python 3.12 ואת הדרישות המדויקות לתוך image, כך ש'עובד במחשב שלי' הופך ל'עובד ב-image', בכל מקום שה-image רץ." }
    ]
  }
];

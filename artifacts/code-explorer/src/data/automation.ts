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
      en: "Automation means writing a program, called a script when it is a small file you run to do one job, that performs a repetitive task for you in exactly the same way every time. It exists because human repetition is slow, boring and error prone: renaming 200 photos by hand takes an evening and one tired click can misname a file, while a script does the same renaming in seconds and never gets tired. Without automation you pay the full manual cost again on every single run, forever. With it, you pay once to write the script, then almost nothing per run. That trade is the whole lesson: compare the one-time building cost plus maintenance, meaning the future fixes when inputs or rules change, against the manual time saved over the script's whole life. A task is a good candidate when it repeats often, follows clear rules you can write down, and has predictable input and output. It is a bad candidate when it happens once, when the rules are 'use your judgment', or when a mistake is destructive and hard to undo, like deleting files or sending money; there a human approval step stays in the loop. How the code below works, step by step: a function receives how long one manual run takes, how often it happens and how many hours building would take; it converts the manual work into hours per year; it adds a maintenance estimate; it subtracts both costs from the manual total; and it prints a verdict. Watch the hidden costs the numbers only hint at: debugging, meaning hunting why the script misbehaved, edge cases, meaning unusual inputs your rules did not expect, and the day the input format changes. Use this thinking before every automation in this track; do not use it to talk yourself out of a tiny script that also teaches you something, because learning value is real too. Start small: automate the boring 80 percent and keep a human check on the risky 20 percent.",
      he: "אוטומציה פירושה לכתוב תוכנית, שנקראת סקריפט כשמדובר בקובץ קטן שמריצים כדי לבצע עבודה אחת, שמבצעת עבורכם משימה חוזרת בדיוק באותה דרך בכל פעם. היא קיימת כי חזרה אנושית היא איטית, משעממת ומועדת לטעויות: שינוי שם ל־200 תמונות ביד לוקח ערב שלם וקליק אחד עייף יכול לשבש שם, בעוד סקריפט עושה את אותו שינוי בשניות ולעולם לא מתעייף. בלי אוטומציה משלמים את מלוא העלות הידנית שוב בכל הרצה, לנצח. איתה משלמים פעם אחת על כתיבת הסקריפט, ואחר כך כמעט כלום בכל הרצה. ההחלפה הזו היא כל השיעור: משווים את עלות הבנייה החד־פעמית ועוד תחזוקה, כלומר התיקונים העתידיים כשהקלט או הכללים משתנים, מול הזמן הידני שנחסך לאורך כל חיי הסקריפט. משימה מתאימה לאוטומציה כשהיא חוזרת הרבה, עוקבת אחרי כללים ברורים שאפשר לכתוב, ויש לה קלט ופלט צפויים. היא לא מתאימה כשהיא קורית פעם אחת, כשהכלל הוא 'הפעילו שיקול דעת', או כשטעות היא הרסנית וקשה לביטול, כמו מחיקת קבצים או שליחת כסף; שם משאירים שלב אישור אנושי בתוך התהליך. איך הקוד למטה עובד, צעד צעד: פונקציה מקבלת כמה זמן לוקחת הרצה ידנית אחת, באיזו תדירות היא קורית וכמה שעות תיקח הבנייה; היא ממירה את העבודה הידנית לשעות בשנה; מוסיפה הערכת תחזוקה; מחסירה את שתי העלויות מהסך הידני; ומדפיסה פסק דין. שימו לב לעלויות הנסתרות שהמספרים רק רומזים עליהן: דיבוג, כלומר ציד אחרי הסיבה שהסקריפט התנהג לא נכון, מקרי קצה, כלומר קלטים חריגים שהכללים שלכם לא ציפו להם, והיום שבו פורמט הקלט משתנה. השתמשו בחשיבה הזו לפני כל אוטומציה במסלול; אל תשתמשו בה כדי לשכנע את עצמכם לוותר על סקריפט קטן שגם מלמד אתכם משהו, כי גם ללמידה יש ערך אמיתי. התחילו בקטן: אטמטו את 80 האחוז המשעממים והשאירו בדיקה אנושית על 20 האחוז המסוכנים."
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
      { en: "Lines 12-13: The f-string prints one readable line per task, with :.1f rounding numbers to one decimal place so the comparison is easy to scan.", he: "שורות 12 עד 13: ה-f-string מדפיס שורה קריאה אחת לכל משימה, כאשר :.1f מעגל מספרים למקום עשרוני אחד כדי שההשוואה תהיה קלה לסריקה." },
      { en: "Trace with the first call: evaluate('Rename photos', 30, 8, 2) computes 30 times 8 times 12 divided by 60, which is 48.0 manual hours a year. Maintenance is 2 times 0.2, which is 0.4. Saved is 48 minus 2 minus 0.4, which is 45.6, positive, so the verdict printed is AUTOMATE, exactly the first output line.", he: "מעקב עם הקריאה הראשונה: evaluate('Rename photos', 30, 8, 2) מחשבת 30 כפול 8 כפול 12 חלקי 60, כלומר 48.0 שעות ידניות בשנה. התחזוקה היא 2 כפול 0.2, כלומר 0.4. החיסכון הוא 48 פחות 2 פחות 0.4, כלומר 45.6, ערך חיובי, ולכן פסק הדין המודפס הוא AUTOMATE, בדיוק שורת הפלט הראשונה." },
    ]
  },
  {
    id: "first-script-argparse",
    title: { en: "Your first real script: command line arguments with argparse", he: "הסקריפט האמיתי הראשון: ארגומנטים של שורת הפקודה עם argparse" },
    level: "intermediate",
    description: {
      en: "Command line arguments are the words you type after a program's name in the terminal, for example the name and --times 2 in: python3 greet.py Shachar --times 2. They exist so one script can behave differently on each run without you opening the file and editing values inside it. Without them, every change of name, folder or count means editing code, which is slow and risks breaking something that worked. argparse is a module from Python's standard library, meaning it ships with Python and needs no install, whose job is to read those arguments for you. Instead of picking words out of a raw list yourself and checking each one by hand, you declare what you expect: this argument is required, that one is optional with a default value, this flag is either present or absent. argparse then parses the actual command line, meaning it matches what was typed against your declarations, converts values to the type you asked for, reports a clear error when something is missing or wrong, and generates a --help screen from your descriptions for free. Step by step in the code: greet() is the pure logic, a function that only computes and returns text; parse_args() declares three arguments and returns them as one object; main() connects the two, checks a rule argparse cannot know, and prints. This lesson is only about arguments; the next lesson covers the guard at the bottom that decides when main() runs and how success or failure is reported back. Use argparse whenever a script runs more than once with changing inputs; skip it for a throwaway experiment you will run once with fixed values.",
      he: "ארגומנטים של שורת הפקודה הם המילים שמקלידים אחרי שם התוכנית בטרמינל, למשל השם ו־‎--times 2 בפקודה: python3 greet.py Shachar --times 2. הם קיימים כדי שסקריפט אחד יתנהג אחרת בכל הרצה בלי שתפתחו את הקובץ ותערכו ערכים בתוכו. בלעדיהם, כל שינוי של שם, תיקייה או מספר פירושו עריכת קוד, דבר איטי שמסכן שבירת משהו שעבד. argparse הוא מודול מהספרייה הסטנדרטית של Python, כלומר הוא מגיע עם Python ולא דורש התקנה, ותפקידו לקרוא את הארגומנטים האלה עבורכם. במקום לשלוף מילים מרשימה גולמית בעצמכם ולבדוק כל אחת ביד, מצהירים מה מצפים לקבל: הארגומנט הזה חובה, ההוא אופציונלי עם ערך ברירת מחדל, הדגל הזה או נמצא או לא. אז argparse מפענח את שורת הפקודה בפועל, כלומר מתאים את מה שהוקלד להצהרות שלכם, ממיר ערכים לטיפוס שביקשתם, מדווח שגיאה ברורה כשמשהו חסר או שגוי, ומייצר מסך ‎--help מהתיאורים שלכם בחינם. צעד צעד בקוד: greet() היא הלוגיקה הטהורה, פונקציה שרק מחשבת ומחזירה טקסט; parse_args() מצהירה על שלושה ארגומנטים ומחזירה אותם כאובייקט אחד; main() מחברת בין השתיים, בודקת כלל ש־argparse לא יכול לדעת, ומדפיסה. השיעור הזה עוסק רק בארגומנטים; השיעור הבא מכסה את ה־guard בתחתית שמחליט מתי main() רצה ואיך מדווחים הצלחה או כישלון החוצה. השתמשו ב־argparse בכל פעם שסקריפט רץ יותר מפעם אחת עם קלטים משתנים; דלגו עליו בניסוי חד־פעמי שתריצו פעם אחת עם ערכים קבועים."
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


# The next lesson replaces this direct call with the main guard.
main()`,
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
      en: "Write a script convert.py that takes a temperature in Celsius as a positional argument and an optional --to flag choosing fahrenheit or kelvin, and prints the result. Run it with --help and confirm argparse built the help screen from your declarations.",
      he: "כתבו סקריפט convert.py שמקבל טמפרטורה בצלזיוס כארגומנט מיקומי ודגל אופציונלי --to שבוחר fahrenheit או kelvin, ומדפיס את התוצאה. הריצו אותו עם --help ואמתו ש־argparse בנה את מסך העזרה מההצהרות שלכם."
    },
    steps: [
      { en: "Line 1: The shebang line #!/usr/bin/env python3 lets the file run as ./greet.py on Linux and macOS after chmod +x, without typing python3 first.", he: "שורה 1: שורת ה-shebang ‏#!/usr/bin/env python3 מאפשרת לקובץ לרוץ כ-./greet.py ב-Linux וב-macOS אחרי chmod +x, בלי להקליד python3 קודם." },
      { en: "Lines 7-12: greet() is a pure function: same input, same output, no printing inside. That makes it trivial to unit test and reuse elsewhere.", he: "שורות 7 עד 12: הפונקציה greet() היא פונקציה טהורה: אותו קלט, אותו פלט, בלי הדפסות בפנים. זה הופך אותה לקלה לבדיקה ולשימוש חוזר במקום אחר." },
      { en: "Lines 15-25: parse_args() declares three arguments. argparse automatically checks that --times is an integer and builds the whole --help text from your help strings.", he: "שורות 15 עד 25: הפונקציה parse_args() מצהירה על שלושה ארגומנטים. argparse בודק אוטומטית ש---times הוא מספר שלם ובונה את כל טקסט ה---help ממחרוזות העזרה שלכם." },
      { en: "Lines 28-34: main() validates what argparse cannot know (times must be positive), prints errors to sys.stderr so they do not pollute normal output, and returns an exit code.", he: "שורות 28 עד 34: הפונקציה main() מאמתת מה ש-argparse לא יכול לדעת (times חייב להיות חיובי), מדפיסה שגיאות ל-sys.stderr כדי שלא יזהמו את הפלט הרגיל, ומחזירה קוד יציאה." },
      { en: "Trace the command from the output: python3 greet.py Shachar --times 2 --shout. argparse matches Shachar to the positional name, converts the text '2' to the integer 2 for times, and sets shout to True because the flag is present. main() sees times is at least 1, calls greet('Shachar', 2, True), which builds 'HELLO, SHACHAR!' and joins two copies with a newline, and that text is printed.", he: "עקבו אחרי הפקודה מהפלט: python3 greet.py Shachar --times 2 --shout. המודול argparse מתאים את Shachar לארגומנט המיקומי name, ממיר את הטקסט '2' למספר השלם 2 עבור times, וקובע shout ל־True כי הדגל נמצא. הפונקציה main() רואה ש־times הוא לפחות 1, קוראת ל־greet('Shachar', 2, True), שבונה 'HELLO, SHACHAR!' ומחברת שני עותקים בשורה חדשה, והטקסט הזה מודפס." },
    ]
  },
  {
    id: "main-guard-exit-codes",
    title: { en: "The main guard and exit codes: script or module", he: "ה־main guard וקודי יציאה: סקריפט או מודול" },
    level: "intermediate",
    description: {
      en: "A Python file can be used in two ways. Run directly, python3 greet.py, it is a script and should do its job. Imported by another file, import greet, it is a module, a library of functions the other file wants to reuse, and merely importing it should not suddenly print greetings or demand arguments. Without a separation, reusable code and runnable code fight: every import triggers the whole program. The main guard is that separation. Python sets a built-in variable __name__ in every file: when the file runs directly its value is the text '__main__', and when imported its value is the module's name. So if __name__ == '__main__': means run this block only when executed directly. Convention puts the program's starting logic in a main() function and calls it only under the guard, which also makes main() itself testable. The second idea is the exit code, the integer a process reports to whatever launched it when it finishes: 0 means success by universal convention, any non-zero value means failure, and specific values can distinguish causes. The shell, cron and CI pipelines read this code to decide whether to continue, retry or alert, so a script that prints an error but exits 0 lies to automation. Relatedly, normal output goes to stdout while error messages go to stderr, two separate streams, so errors can be captured without polluting results. raise SystemExit(main()) connects them: main returns an integer, SystemExit carries it out as the process exit code. Step by step the code defines greet(), defines main() returning 0 or 2, and guards the call. Use this skeleton for every real script; skip it only for throwaway snippets.",
      he: "קובץ Python יכול לשמש בשתי דרכים. בהרצה ישירה, python3 greet.py, הוא סקריפט וצריך לעשות את עבודתו. בייבוא על ידי קובץ אחר, import greet, הוא מודול, ספריית פונקציות שהקובץ האחר רוצה להשתמש בהן מחדש, וייבוא בלבד לא צריך פתאום להדפיס ברכות או לדרוש ארגומנטים. בלי הפרדה, קוד לשימוש חוזר וקוד להרצה נלחמים: כל ייבוא מפעיל את כל התוכנית. ה־main guard הוא ההפרדה הזו. Python קובע משתנה מובנה __name__ בכל קובץ: כשהקובץ רץ ישירות ערכו הוא הטקסט '__main__', וכשהוא מיובא ערכו הוא שם המודול. אז if __name__ == '__main__': פירושו להריץ את הבלוק הזה רק בהרצה ישירה. המוסכמה שמה את לוגיקת ההתחלה של התוכנית בפונקציית main() וקוראת לה רק מתחת ל־guard, מה שגם הופך את main() עצמה לניתנת לבדיקה. הרעיון השני הוא קוד היציאה, המספר השלם שתהליך מדווח למי שהפעיל אותו כשהוא מסיים: 0 אומר הצלחה במוסכמה אוניברסלית, כל ערך שונה מאפס אומר כישלון, וערכים ספציפיים יכולים להבחין בין סיבות. ה־shell, cron וצינורות CI קוראים את הקוד הזה כדי להחליט אם להמשיך, לנסות שוב או להתריע, אז סקריפט שמדפיס שגיאה אבל יוצא עם 0 משקר לאוטומציה. בהקשר זה, פלט רגיל הולך ל־stdout בעוד הודעות שגיאה הולכות ל־stderr, שני זרמים נפרדים, כך שאפשר לתפוס שגיאות בלי לזהם תוצאות. הפקודה raise SystemExit(main()) מחברת ביניהם: main מחזירה מספר שלם, ו־SystemExit נושא אותו החוצה כקוד יציאת התהליך. צעד צעד הקוד מגדיר את greet(), מגדיר את main() שמחזירה 0 או 2, ושומר על הקריאה ב־guard. השתמשו בשלד הזה לכל סקריפט אמיתי; דלגו עליו רק בקטעים חד־פעמיים."
    },
    language: "Python",
    code: `import sys


def greet(name: str) -> str:
    return f"Hello, {name}!"


def main(argv: list[str]) -> int:
    if len(argv) != 2:
        print("usage: greet.py NAME", file=sys.stderr)
        return 2  # non-zero: the caller can tell it failed
    print(greet(argv[1]))
    return 0  # success


# Runs only when executed directly: python3 greet.py Shachar
# Importing this file (import greet) defines functions, prints nothing.
if __name__ == "__main__":
    raise SystemExit(main(sys.argv))`,
    output: `$ python3 greet.py Shachar
Hello, Shachar!
$ echo $?
0
$ python3 greet.py
usage: greet.py NAME
$ echo $?
2`,
    exercise: {
      en: "Take a script you wrote earlier, move its top-level code into main() returning 0 or a non-zero code on bad input, guard the call, then import it from the Python prompt and confirm nothing runs on import.",
      he: "קחו סקריפט שכתבתם קודם, העבירו את הקוד ברמה העליונה שלו לתוך main() שמחזירה 0 או קוד שונה מאפס על קלט שגוי, שמרו על הקריאה ב־guard, ואז ייבאו אותו מה־prompt של Python ואמתו ששום דבר לא רץ בייבוא."
    },
    steps: [
      { en: "Line 1: import sys gives access to sys.argv, the raw argument list, and sys.stderr, the error stream. The previous lesson used argparse to parse argv; here we read it directly to keep the guard in focus.", he: "שורה 1: הפקודה import sys נותנת גישה ל־sys.argv, רשימת הארגומנטים הגולמית, ול־sys.stderr, זרם השגיאות. השיעור הקודם השתמש ב־argparse לפענוח argv; כאן קוראים אותו ישירות כדי לשמור את המיקוד ב־guard." },
      { en: "Lines 4-5: greet() only computes and returns text. Because it has no side effects, importing the module to reuse greet() is safe and silent.", he: "שורות 4 עד 5: הפונקציה greet() רק מחשבת ומחזירה טקסט. מכיוון שאין לה תופעות לוואי, ייבוא המודול כדי להשתמש שוב ב־greet() בטוח ושקט." },
      { en: "Lines 8-11: main() checks the argument count. On the wrong count it prints usage to sys.stderr, keeping stdout clean for real output, and returns 2 instead of crashing with a traceback.", he: "שורות 8 עד 11: הפונקציה main() בודקת את מספר הארגומנטים. במספר שגוי היא מדפיסה הוראות שימוש ל־sys.stderr, שומרת על stdout נקי לפלט אמיתי, ומחזירה 2 במקום לקרוס עם traceback." },
      { en: "Lines 12-13: On success main() prints the greeting to stdout and returns 0, the universal success code.", he: "שורות 12 עד 13: בהצלחה main() מדפיסה את הברכה ל־stdout ומחזירה 0, קוד ההצלחה האוניברסלי." },
      { en: "Lines 18-19: The guard compares __name__ to '__main__'. Direct execution passes and raise SystemExit(main(sys.argv)) turns the returned integer into the process exit code; import skips the block entirely.", he: "שורות 18 עד 19: ה־guard משווה את __name__ ל־'__main__'. הרצה ישירה עוברת ו־raise SystemExit(main(sys.argv)) הופך את המספר המוחזר לקוד יציאת התהליך; ייבוא מדלג על הבלוק לגמרי." },
      { en: "Trace both runs: python3 greet.py Shachar gives argv of length 2, prints Hello, Shachar! and echo $? shows 0. With no name, argv has length 1, usage goes to stderr, and echo $? shows 2, which a shell script or cron job can branch on.", he: "עקבו אחרי שתי ההרצות: python3 greet.py Shachar נותן argv באורך 2, מדפיס Hello, Shachar! ו־echo $? מראה 0. בלי שם, argv באורך 1, הוראות השימוש הולכות ל־stderr, ו־echo $? מראה 2, שעליו סקריפט shell או משימת cron יכולים להסתעף." },
    ]
  },
  {
    id: "pathlib-organize-downloads",
    title: { en: "Files and folders with pathlib: organize your Downloads", he: "קבצים ותיקיות עם pathlib: לארגן את תיקיית ההורדות" },
    level: "intermediate",
    description: {
      en: "A path is the address of a file or folder, like /home/shachar/Downloads/photo.jpg. pathlib is the standard library module that represents a path as an object, an instance of the class Path, instead of as plain text. That matters because text paths force you to glue strings together and guess separators, and the separator differs between operating systems; a Path object knows its own name, its suffix meaning the extension like .jpg, its parent folder, and whether it exists, and the / operator joins two pieces into a correct path on every system. Without pathlib, sorting a folder means string surgery and manual checks for every file. The classic first automation is organizing a messy Downloads folder into subfolders by file type. Step by step, the code: builds the Downloads path from the home folder; holds a dictionary mapping each extension to a category folder; walks every entry in the folder once; skips entries that are folders; looks up the lowercased suffix in the dictionary, falling back to Other; creates the category folder if needed; chooses a destination name that does not collide with an existing file; prints the planned move; then moves the file. Two safety habits are built in and worth copying everywhere: never overwrite an existing file silently, and print what you are about to do before doing it. Use pathlib for any script that touches files; the older os.path string functions still work, but Path code reads closer to the idea in your head.",
      he: "נתיב הוא הכתובת של קובץ או תיקייה, כמו /home/shachar/Downloads/photo.jpg. המודול pathlib הוא מודול הספרייה הסטנדרטית שמייצג נתיב כאובייקט, מופע של המחלקה Path, במקום כטקסט פשוט. זה חשוב כי נתיבי טקסט מכריחים להדביק מחרוזות ולנחש מפרידים, והמפריד שונה בין מערכות הפעלה; אובייקט Path מכיר את שמו, את הסיומת שלו כלומר ההרחבה כמו .jpg, את תיקיית האב שלו, והאם הוא קיים, והאופרטור / מחבר שני חלקים לנתיב נכון בכל מערכת. בלי pathlib, מיון תיקייה פירושו ניתוחי מחרוזות ובדיקות ידניות לכל קובץ. האוטומציה הראשונה הקלאסית היא ארגון תיקיית הורדות מבולגנת לתת־תיקיות לפי סוג קובץ. צעד צעד, הקוד: בונה את נתיב ההורדות מתיקיית הבית; מחזיק מילון שממפה כל סיומת לתיקיית קטגוריה; עובר על כל פריט בתיקייה פעם אחת; מדלג על פריטים שהם תיקיות; מחפש את הסיומת באותיות קטנות במילון, עם נפילה ל־Other; יוצר את תיקיית הקטגוריה אם צריך; בוחר שם יעד שלא מתנגש עם קובץ קיים; מדפיס את ההעברה המתוכננת; ואז מעביר את הקובץ. שני הרגלי בטיחות בנויים פנימה ושווה להעתיק אותם לכל מקום: לעולם לא לדרוס קובץ קיים בשקט, ולהדפיס מה עומדים לעשות לפני שעושים. השתמשו ב־pathlib לכל סקריפט שנוגע בקבצים; פונקציות המחרוזות הישנות של os.path עדיין עובדות, אבל קוד Path נקרא קרוב יותר לרעיון שבראש שלכם."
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
      { en: "Lines 39-40: Printing each move before doing it gives you a log to review, and makes a future --dry-run mode easy to add.", he: "שורות 39 עד 40: הדפסת כל העברה לפני ביצועה נותנת לוג לבדיקה, ומקלה על הוספת מצב --dry-run בעתיד." },
      { en: "Trace one file: suppose Downloads contains photo.JPG. iterdir() yields its Path, is_dir() is False, suffix is '.JPG' and lower() makes it '.jpg', the dictionary returns 'Images', the Images folder is created if missing, unique_destination returns Downloads/Images/photo.JPG because nothing is there yet, the line 'photo.JPG -> Images/' prints, and shutil.move moves the file. That is the first output line.", he: "מעקב אחרי קובץ אחד: נניח שבהורדות יש photo.JPG. המתודה iterdir() מחזירה את ה־Path שלו, is_dir() הוא False, הסיומת היא '.JPG' ו־lower() הופך אותה ל־'.jpg', המילון מחזיר 'Images', תיקיית Images נוצרת אם חסרה, unique_destination מחזירה Downloads/Images/photo.JPG כי עדיין אין שם כלום, השורה 'photo.JPG -> Images/' מודפסת, ו־shutil.move מעביר את הקובץ. זו שורת הפלט הראשונה." },
    ]
  },
  {
    id: "safe-rename-dry-run",
    title: { en: "Renaming and sorting files safely with dry-run", he: "שינוי שמות ומיון קבצים בבטחה עם dry-run" },
    level: "advanced",
    description: {
      en: "Bulk renaming means changing the names of many files at once by a rule, for example turning camera names into event-001, event-002 and so on. It is where automation earns its keep, and also where it can destroy an afternoon: one wrong rule applied to 500 files is 500 mistakes at machine speed, and undoing them by hand is miserable. The professional pattern taught here has three layers, and each layer is a concept. First, plan: build a list of old-name and new-name pairs in memory without touching the disk, so the plan can be inspected, tested or thrown away for free. Second, dry-run: a mode that prints the plan and changes nothing, so a human can eyeball it before anything real happens; dry-run is the default here, which means doing nothing is what happens when you forget a flag, the safe direction to fail. Third, apply: execute the plan only when an explicit --apply flag is given, re-checking at that moment that each target name is still free. Two smaller ideas support the pattern. A slug is a cleaned-up name made of lowercase letters, digits and dashes, safe for every system and website; slugify() builds one using a regular expression, a pattern language for matching text, here meaning 'any run of characters that are not a letter or digit'. And zero-padding numbers to 001, 002 keeps alphabetical sorting equal to numeric sorting in every file manager, which plain 1, 2, 10 would break. Sorting the file list before numbering makes the plan deterministic, meaning the same folder always produces the same plan, so the preview you approved is the plan that runs. Use this plan, preview, apply pattern for anything destructive or hard to undo, including backups and database changes; for a harmless read-only report it is more ceremony than you need.",
      he: "שינוי שמות המוני פירושו לשנות שמות של קבצים רבים בבת אחת לפי כלל, למשל להפוך שמות מצלמה ל־event-001, event-002 וכן הלאה. זה המקום שבו אוטומציה מצדיקה את עצמה, וגם המקום שבו היא יכולה להרוס אחר צהריים שלם: כלל שגוי אחד על 500 קבצים הוא 500 טעויות במהירות מכונה, וביטול שלהן ביד הוא סבל. הדפוס המקצועי שנלמד כאן כולל שלוש שכבות, וכל שכבה היא מושג. ראשית, תכנון: בונים בזיכרון רשימת זוגות של שם ישן ושם חדש בלי לגעת בדיסק, כך שאפשר לבדוק את התוכנית, לבחון אותה או לזרוק אותה בחינם. שנית, dry-run: מצב שמדפיס את התוכנית ולא משנה כלום, כדי שאדם יבדוק אותה בעין לפני שמשהו אמיתי קורה; dry-run הוא ברירת המחדל כאן, כלומר לא לעשות כלום הוא מה שקורה כששוכחים דגל, וזה הכיוון הבטוח להיכשל בו. שלישית, ביצוע: מבצעים את התוכנית רק כשניתן דגל ‎--apply מפורש, תוך בדיקה מחדש באותו רגע שכל שם יעד עדיין פנוי. שני רעיונות קטנים תומכים בדפוס. slug הוא שם מנוקה שעשוי מאותיות קטנות, ספרות ומקפים, בטוח לכל מערכת ואתר; slugify() בונה אחד בעזרת ביטוי רגולרי, שפת תבניות להתאמת טקסט, שכאן פירושה 'כל רצף של תווים שאינם אות או ספרה'. וריפוד מספרים באפסים ל־001, 002 שומר על מיון אלפביתי ששווה למיון מספרי בכל מנהל קבצים, מה ש־1, 2, 10 פשוטים היו שוברים. מיון רשימת הקבצים לפני המספור הופך את התוכנית לדטרמיניסטית, כלומר אותה תיקייה תמיד מייצרת אותה תוכנית, כך שהתצוגה המקדימה שאישרתם היא התוכנית שתרוץ. השתמשו בדפוס תכנון, תצוגה מקדימה, ביצוע לכל דבר הרסני או קשה לביטול, כולל גיבויים ושינויי מסד נתונים; לדוח קריאה בלבד ולא מזיק זה יותר טקס ממה שצריך."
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
      { en: "Lines 30-33: apply_plan() re-checks exists() at execution time, because the folder may have changed between planning and applying. Trust, but verify at the last moment.", he: "שורות 30 עד 33: הפונקציה apply_plan() בודקת שוב exists() בזמן הביצוע, כי התיקייה עלולה להשתנות בין התכנון לביצוע. סמכו, אבל אמתו ברגע האחרון." },
      { en: "Trace one file: 'My Photo (final).png' is second after sorting, so index is 2. slugify lowercases its stem to 'my photo (final)', replaces each run of non-alphanumeric characters with one dash giving 'my-photo-final-', then strips the trailing dash. The new name becomes event-002-my-photo-final.png, matching the second output line, and because --apply was not given, nothing on disk changed.", he: "מעקב אחרי קובץ אחד: 'My Photo (final).png' הוא שני אחרי המיון, אז index הוא 2. הפונקציה slugify ממירה את הגזע שלו לאותיות קטנות 'my photo (final)', מחליפה כל רצף של תווים שאינם אותיות או ספרות במקף אחד ומקבלת 'my-photo-final-', ואז מסירה את המקף בסוף. השם החדש הופך ל־event-002-my-photo-final.png, כמו שורת הפלט השנייה, ומכיוון ש־‎--apply לא ניתן, שום דבר בדיסק לא השתנה." },
    ]
  },
  {
    id: "csv-json-excel-data",
    title: { en: "Reading CSV: grouping and summing rows", he: "קריאת CSV: קיבוץ וסיכום שורות" },
    level: "advanced",
    description: {
      en: "Most business automation is moving data between formats, because each system speaks its own. This lesson is about the first and most common format: CSV, short for comma-separated values, a plain text file where each line is a row and commas separate the columns, like a spreadsheet saved as text. Almost every system can export CSV, which is why it is the universal hand-off format. Without a script, summing a CSV export means opening it in a spreadsheet and clicking, again every week, with a human chance to select the wrong range. The standard library module csv reads it properly, including tricky cases like commas inside quoted text that a naive split on commas would break. csv.DictReader goes one step further: it reads the header row, the first line naming the columns, and gives you each following row as a dictionary, so row['amount'] works no matter what order the columns are in. Two traps define this lesson. First, every value in a CSV is text, even numbers, so '129.90' must be converted with float() before any math, or adding strings glues them together. Second, Excel often saves CSV files with a BOM, a hidden marker at the very start of the file; opening with encoding='utf-8-sig' strips that marker, otherwise the first column name is silently corrupted and lookups fail. The workflow is read, transform, write: parse the input into Python objects, aggregate, meaning combine many rows into totals, here grouping amounts by product with a defaultdict, a dictionary that creates a starting value of 0.0 for a product it has never seen, then sort the ranking. Writing the result out as JSON and Excel is the next lesson. Use CSV when data is a flat table of rows and columns; do not use it for nested data, meaning data inside data, where JSON fits better.",
      he: "רוב האוטומציה העסקית היא העברת נתונים בין פורמטים, כי כל מערכת מדברת בשפה שלה. השיעור הזה עוסק בפורמט הראשון והנפוץ ביותר: CSV, קיצור של comma-separated values, קובץ טקסט פשוט שבו כל שורה היא רשומה ופסיקים מפרידים בין העמודות, כמו גיליון אלקטרוני שנשמר כטקסט. כמעט כל מערכת יודעת לייצא CSV, ולכן הוא פורמט המסירה האוניברסלי. בלי סקריפט, סיכום ייצוא CSV פירושו לפתוח אותו בגיליון אלקטרוני וללחוץ, שוב בכל שבוע, עם סיכוי אנושי לבחור את הטווח הלא נכון. מודול הספרייה הסטנדרטית csv קורא אותו נכון, כולל מקרים מסובכים כמו פסיקים בתוך טקסט במרכאות שפיצול נאיבי על פסיקים היה שובר. המחלקה csv.DictReader הולכת צעד נוסף: היא קוראת את שורת הכותרת, השורה הראשונה שנותנת שמות לעמודות, ונותנת כל שורה הבאה כמילון, כך ש־row['amount'] עובד בלי תלות בסדר העמודות. שני מלכודות מגדירים את השיעור. ראשית, כל ערך ב־CSV הוא טקסט, גם מספרים, אז '129.90' חייב להיות מומר עם float() לפני כל חישוב, אחרת חיבור מחרוזות מדביק אותן יחד. שנית, Excel שומר לעתים קבצי CSV עם BOM, סמן מוסתר ממש בתחילת הקובץ; פתיחה עם encoding='utf-8-sig' מסירה את הסמן, אחרת שם העמודה הראשונה נפגם בשקט וחיפושים נכשלים. הזרימה היא קריאה, עיבוד, כתיבה: מפענחים את הקלט לאובייקטי Python, מסכמים, כלומר משלבים שורות רבות לסכומים, כאן מקבצים סכומים לפי מוצר עם defaultdict, מילון שיוצר ערך התחלתי 0.0 למוצר שמעולם לא ראה, ואז ממיינים את הדירוג. כתיבת התוצאה כ־JSON וכ־Excel היא השיעור הבא. השתמשו ב־CSV כשהנתונים הם טבלה שטוחה של שורות ועמודות; אל תשתמשו בו לנתונים מקוננים, כלומר נתונים בתוך נתונים, שם JSON מתאים יותר."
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
`,
    output: `Processed 128 orders
Chicken burger: 12,450.00
Fries: 6,320.50
Salad: 2,105.75`,
    exercise: {
      en: "Export any table you have as CSV, then write a script that groups it by one column, sums another, and prints the top 3. Handle one deliberately broken row without crashing, and count how many rows you skipped.",
      he: "ייצאו כל טבלה שיש לכם כ-CSV, ואז כתבו סקריפט שמקבץ אותה לפי עמודה אחת, מסכם עמודה אחרת, ומדפיס את שלושת הראשונים. טפלו בשורה שבורה אחת במכוון בלי לקרוס, וספרו כמה שורות דילגתם."
    },
    steps: [
      { en: "Lines 11-12: csv.DictReader reads the header row and gives each following row as a dictionary, so row['amount'] works regardless of column order. newline='' is the documented way to open CSV files.", he: "שורות 11 עד 12: המחלקה csv.DictReader קוראת את שורת הכותרת ונותנת כל שורה הבאה כמילון, כך ש-row['amount'] עובד בלי תלות בסדר העמודות. הפרמטר newline='' הוא הדרך המתועדת לפתוח קבצי CSV." },
      { en: "Lines 8 and 16: defaultdict(float) means totals[new_product] starts at 0.0 automatically, so the accumulation line needs no if-check for first sight of a product.", he: "שורות 8 ו־16: הביטוי defaultdict(float) אומר ש-totals[new_product] מתחיל אוטומטית ב-0.0, כך ששורת הצבירה לא צריכה בדיקת if לפעם הראשונה שמוצר מופיע." },
      { en: "Line 15: float(row['amount']) converts the string '129.90' into a number. Forgetting this is the classic CSV bug: '9' + '10' gives '910' instead of 19.", he: "שורה 15: הקריאה float(row['amount']) ממירה את המחרוזת '129.90' למספר. לשכוח את זה הוא באג ה-CSV הקלאסי: '9' + '10' נותן '910' במקום 19." },
      { en: "Line 20: sorted with key=lambda item: item[1] sorts the (product, total) pairs by the total, and reverse=True puts the biggest first.", he: "שורה 20: המיון עם key=lambda item: item[1] ממיין את זוגות (מוצר, סכום) לפי הסכום, ו-reverse=True שם את הגדול ביותר ראשון." },
      { en: "Trace one row: suppose a row reads product=Chicken burger, amount=129.90 as text. DictReader gives {'product': 'Chicken burger', 'amount': '129.90'}, float() converts the amount to the number 129.9, and totals['Chicken burger'] grows by that much, starting from 0.0 the first time thanks to defaultdict. After all 128 rows, sorting puts the biggest total first, which is why Chicken burger leads the output.", he: "מעקב אחרי שורה אחת: נניח ששורה אומרת product=Chicken burger, amount=129.90 כטקסט. המחלקה DictReader נותנת {'product': 'Chicken burger', 'amount': '129.90'}, הפונקציה float() ממירה את הסכום למספר 129.9, ו־totals['Chicken burger'] גדל בסכום הזה, החל מ־0.0 בפעם הראשונה בזכות defaultdict. אחרי כל 128 השורות, המיון שם את הסכום הגדול ביותר ראשון, ולכן Chicken burger מוביל בפלט." },
    ]
  },
  {
    id: "json-excel-output",
    title: { en: "Writing JSON and Excel: handing results to the next reader", he: "כתיבת JSON ו־Excel: מסירת תוצאות לקורא הבא" },
    level: "advanced",
    description: {
      en: "After reading and aggregating data, an automation must hand the result to its next reader, and the right format depends on who that reader is. JSON is the format for programs: nested objects and lists as text, which the next script, API or website parses back into data structures exactly. json.dumps converts a Python dictionary to JSON text; ensure_ascii=False keeps Hebrew characters readable instead of escaping them as unicode codes, and indent=2 pretty-prints with two-space indentation so a human can inspect the file. Excel .xlsx is the format for people who live in spreadsheets: the openpyxl library, installed with pip, builds a workbook, the Excel file, containing worksheets, the tabs, and appends rows cell by cell. Without choosing deliberately, you get the classic mismatch: a human receives raw JSON they cannot read, or a program receives an Excel file it must scrape. Step by step the code takes the ranking produced by the previous CSV lesson, builds a report dictionary, writes report.json, then shows the openpyxl block that writes the same ranking as report.xlsx with a header row. Reading Excel back is the mirror image with load_workbook and iter_rows. Use JSON when the consumer is software, Excel when the consumer is a person who will sort, filter or present, and often write both from the same in-memory result, as here, so the two audiences never see different numbers.",
      he: "אחרי קריאה וסיכום נתונים, אוטומציה חייבת למסור את התוצאה לקורא הבא שלה, והפורמט הנכון תלוי במי הקורא הזה. JSON הוא הפורמט לתוכניות: אובייקטים ורשימות מקוננים כטקסט, שהסקריפט הבא, ה־API או האתר מפענחים חזרה למבני נתונים בדיוק. הפונקציה json.dumps ממירה מילון Python לטקסט JSON; הפרמטר ensure_ascii=False שומר תווים עבריים קריאים במקום לברוח מהם כקודי unicode, ו־indent=2 מדפיס יפה עם הזחה של שני רווחים כדי שאדם יוכל לבדוק את הקובץ. קובץ Excel מסוג .xlsx הוא הפורמט לאנשים שחיים בגיליונות אלקטרוניים: הספרייה openpyxl, שמותקנת עם pip, בונה חוברת עבודה, קובץ ה־Excel, שמכילה גיליונות עבודה, הלשוניות, ומוסיפה שורות תא אחר תא. בלי בחירה מכוונת מקבלים את אי־ההתאמה הקלאסית: אדם מקבל JSON גולמי שהוא לא יכול לקרוא, או תוכנית מקבלת קובץ Excel שהיא צריכה לגרד. צעד צעד הקוד לוקח את הדירוג שהשיעור הקודם על CSV ייצר, בונה מילון דוח, כותב report.json, ואז מראה את בלוק openpyxl שכותב את אותו דירוג כ־report.xlsx עם שורת כותרת. קריאת Excel חזרה היא תמונת המראה עם load_workbook ו־iter_rows. השתמשו ב־JSON כשהצרכן הוא תוכנה, ב־Excel כשהצרכן הוא אדם שימיין, יסנן או יציג, ולעתים קרובות כתבו את שניהם מאותה תוצאה בזיכרון, כמו כאן, כדי ששני הקהלים לעולם לא יראו מספרים שונים."
    },
    language: "Python",
    code: `import json
from pathlib import Path

# The ranking from the previous lesson: (product, total revenue).
orders = 128
ranking = [("Chicken burger", 12450.0), ("Fries", 6320.5), ("Salad", 2105.75)]

# --- JSON for the next program in the chain. ---
report = {"orders": orders,
          "revenue_by_product": {name: round(total, 2) for name, total in ranking}}
Path("report.json").write_text(
    json.dumps(report, ensure_ascii=False, indent=2), encoding="utf-8")
print(Path("report.json").read_text(encoding="utf-8"))

# --- Excel for the humans. Needs: pip install openpyxl ---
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
    output: `{
  "orders": 128,
  "revenue_by_product": {
    "Chicken burger": 12450.0,
    "Fries": 6320.5,
    "Salad": 2105.75
  }
}`,
    exercise: {
      en: "Take the ranking from the CSV lesson, write it as JSON and, after installing openpyxl, as Excel with a header row. Open both and confirm the numbers match exactly.",
      he: "קחו את הדירוג משיעור ה־CSV, כתבו אותו כ־JSON ואחרי התקנת openpyxl כ־Excel עם שורת כותרת. פתחו את שניהם ואמתו שהמספרים תואמים בדיוק."
    },
    steps: [
      { en: "Lines 5-6: orders and ranking stand in for the result of the previous lesson, so this lesson can focus only on writing. In a real script they come from the aggregation step.", he: "שורות 5 עד 6: המשתנים orders ו־ranking מייצגים את תוצאת השיעור הקודם, כדי שהשיעור הזה יתמקד רק בכתיבה. בסקריפט אמיתי הם באים משלב הסיכום." },
      { en: "Lines 9-10: The report dictionary is built with a dict comprehension that rounds each total to two decimals, so the file holds clean money values instead of long floating point tails.", he: "שורות 9 עד 10: מילון הדוח נבנה בהבנת מילון שמעגלת כל סכום לשני מקומות עשרוניים, כך שהקובץ מחזיק ערכי כסף נקיים במקום זנבות נקודה צפה ארוכים." },
      { en: "Lines 11-12: json.dumps converts the dictionary to text and write_text saves it as UTF-8. ensure_ascii=False keeps Hebrew readable; indent=2 makes the structure visible to a human checker.", he: "שורות 11 עד 12: הפונקציה json.dumps ממירה את המילון לטקסט ו־write_text שומרת אותו כ־UTF-8. הפרמטר ensure_ascii=False שומר עברית קריאה; indent=2 הופך את המבנה לגלוי לבודק אנושי." },
      { en: "Line 13: Reading the file back and printing it proves what was actually written, the same verify-what-you-produced habit as printing before a file move.", he: "שורה 13: קריאת הקובץ חזרה והדפסתו מוכיחות מה באמת נכתב, אותו הרגל אימות של מה שייצרתם כמו הדפסה לפני העברת קובץ." },
      { en: "Lines 16-24: The openpyxl block is commented because it needs an install, but the pattern is append a header row, append one row per product, save. The numbers written are the same ranking values as the JSON.", he: "שורות 16 עד 24: בלוק openpyxl מוער כי הוא דורש התקנה, אבל הדפוס הוא להוסיף שורת כותרת, להוסיף שורה לכל מוצר, לשמור. המספרים הנכתבים הם אותם ערכי דירוג כמו ב־JSON." },
      { en: "Trace the data: ranking holds three tuples, the comprehension turns them into revenue_by_product with rounded values, dumps renders nested JSON with orders first, and the printed file content matches the output exactly, including 12450.0 keeping its decimal point as a JSON number.", he: "עקבו אחרי הנתונים: ranking מחזיק שלוש שלשות, ההבנה הופכת אותן ל־revenue_by_product עם ערכים מעוגלים, dumps מרנדר JSON מקונן עם orders ראשון, ותוכן הקובץ המודפס תואם את הפלט בדיוק, כולל 12450.0 ששומר את הנקודה העשרונית שלו כמספר JSON." },
    ]
  },
  {
    id: "http-api-requests-secrets",
    title: { en: "HTTP requests and APIs with requests", he: "בקשות HTTP ו-API עם requests" },
    level: "advanced",
    description: {
      en: "An API, short for application programming interface, is the way one program talks to a service over the network: your script sends an HTTP request, a structured message to a URL, and the service answers, usually with JSON, a text format for nested data made of objects, lists, strings and numbers that maps directly onto Python dictionaries and lists. HTTP requests have methods: GET means read something, POST means create or send something. The response carries a status code, a number summarizing the result: 200 means success, 401 means your credentials were rejected, 404 means not found, 429 means you are sending too fast. Without an API you would scrape web pages meant for human eyes, which breaks whenever the design changes; an API is a stable contract meant for programs. The requests library, installed with pip, makes this readable: requests.get for reading, params for the query string, meaning the ?city=... part of the URL, headers for extra information sent alongside, including authentication, and response.json() to parse the answer into Python objects. Every request needs a timeout, a maximum wait in seconds, because without one a hung server can freeze an unattended automation forever. Step by step, the code builds one GET request with parameters, an Authorization header and a timeout, checks the status, and returns the parsed data; main() translates the common error codes into human instructions. Where the API key in that header comes from, and why it must never sit in the code, is the next lesson. Use an official API whenever one exists; it is faster, stabler and allowed, unlike automating a website that forbids it.",
      he: "API, קיצור של application programming interface, הוא הדרך שבה תוכנית אחת מדברת עם שירות דרך הרשת: הסקריפט שלכם שולח בקשת HTTP, הודעה מובנית לכתובת URL, והשירות עונה, בדרך כלל ב־JSON, פורמט טקסט לנתונים מקוננים שעשוי מאובייקטים, רשימות, מחרוזות ומספרים וממפה ישירות למילונים ולרשימות של Python. לבקשות HTTP יש מתודות: GET פירושו לקרוא משהו, POST פירושו ליצור או לשלוח משהו. התשובה נושאת קוד סטטוס, מספר שמסכם את התוצאה: 200 אומר הצלחה, 401 אומר שהאישורים נדחו, 404 אומר לא נמצא, 429 אומר שאתם שולחים מהר מדי. בלי API הייתם מגרדים עמודי אינטרנט שמיועדים לעיני אדם, דבר שנשבר בכל שינוי עיצוב; API הוא חוזה יציב שמיועד לתוכניות. הספרייה requests, שמותקנת עם pip, הופכת את זה לקריא: requests.get לקריאה, params למחרוזת השאילתה, כלומר חלק ה־?city=... של הכתובת, headers למידע נוסף שנשלח לצד הבקשה, כולל אימות, ו־response.json() לפענוח התשובה לאובייקטי Python. כל בקשה צריכה timeout, המתנה מרבית בשניות, כי בלעדיו שרת תקוע עלול להקפיא אוטומציה ללא השגחה לנצח. צעד צעד, הקוד בונה בקשת GET אחת עם פרמטרים, כותרת Authorization ו־timeout, בודק את הסטטוס, ומחזיר את הנתונים המפוענחים; main() מתרגמת את קודי השגיאה הנפוצים להוראות אנושיות. מאיפה מגיע מפתח ה־API בכותרת הזו, ולמה אסור לו לשבת בקוד, זה השיעור הבא. השתמשו ב־API רשמי בכל פעם שקיים אחד; הוא מהיר יותר, יציב יותר ומותר, בניגוד לאוטומציה של אתר שאוסר זאת."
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
      { en: "Line 17: params= builds the query string with correct URL encoding for you, so a city name with spaces or Hebrew cannot break the URL.", he: "שורה 17: הפרמטר params= בונה את מחרוזת השאילתה עם קידוד URL נכון עבורכם, כך ששם עיר עם רווחים או עברית לא יכול לשבור את הכתובת." },
      { en: "Line 18: The Authorization header carries the key as a Bearer token, the most common API auth scheme. Headers travel separately from the URL, so keys do not end up in server access logs as often.", he: "שורה 18: כותרת Authorization נושאת את המפתח כטוקן Bearer, שיטת האימות הנפוצה ביותר ב-API. כותרות נוסעות בנפרד מה-URL, כך שמפתחות פחות נוחתים בלוגי גישה של שרתים." },
      { en: "Line 19: timeout=10 caps the wait at ten seconds. It is the single most important argument in automation code, because unattended scripts must never hang forever.", he: "שורה 19: הפרמטר timeout=10 מגביל את ההמתנה לעשר שניות. זה הארגומנט החשוב ביותר בקוד אוטומציה, כי סקריפטים ללא השגחה לעולם לא צריכים להיתקע לנצח." },
      { en: "Lines 22 and 29-37: raise_for_status() converts error status codes into an HTTPError exception, and main() translates 401 and 429 into human instructions instead of raw tracebacks.", he: "שורות 22 ו־29 עד 37: המתודה raise_for_status() הופכת קודי סטטוס של שגיאה לחריגת HTTPError, ו-main() מתרגמת 401 ו-429 להוראות אנושיות במקום traceback גולמי." },
      { en: "Trace the call get_weather('Givat Shmuel'): requests builds the URL https://api.example-weather.com/v1/current?city=Givat+Shmuel&units=metric, encoding the space for you, attaches the Authorization header and waits at most 10 seconds. A 200 answer with JSON like {'city': 'Givat Shmuel', 'temp_c': 21, 'condition': 'Clear'} becomes a Python dictionary, and main() prints the output line from its three fields.", he: "עקבו אחרי הקריאה get_weather('Givat Shmuel'): הספרייה requests בונה את הכתובת https://api.example-weather.com/v1/current?city=Givat+Shmuel&units=metric, מקודדת את הרווח עבורכם, מצרפת את כותרת Authorization ומחכה לכל היותר 10 שניות. תשובת 200 עם JSON כמו {'city': 'Givat Shmuel', 'temp_c': 21, 'condition': 'Clear'} הופכת למילון Python, ו־main() מדפיסה את שורת הפלט משלושת השדות שלו." },
    ]
  },
  {
    id: "secrets-in-environment",
    title: { en: "Secrets in environment variables, never in code", he: "סודות במשתני סביבה, לעולם לא בקוד" },
    level: "advanced",
    description: {
      en: "A secret is any value that grants access: an API key, a bot token, a password. Secrets must never be written in code, because code gets committed to Git, shared, screenshotted and copied, and a secret in Git history stays exposed even after you delete the line. The standard home for secrets is environment variables, named values the operating system passes to a process when it starts, read in Python through os.environ. Locally you set them in your shell or in a .env file, a small text file of NAME=value lines that your tooling loads, which must be listed in .gitignore so Git never tracks it. In CI and on servers, the platform's secret settings inject them the same way, so the code is identical everywhere and only the environment differs. Step by step the code reads WEATHER_API_KEY with os.environ.get, which returns None when missing instead of crashing with a bare KeyError, checks it immediately, and exits with a clear message naming the missing variable, because failing fast at startup beats a mysterious 401 from the API minutes later. The key is then used in a header but never printed, because logs are another place secrets leak. If a secret does leak, treat it as compromised: revoke and rotate it, meaning issue a new one and invalidate the old, rather than hoping nobody noticed. Use environment variables for every credential, and keep a committed example file listing variable names with fake values so teammates know what to set.",
      he: "סוד הוא כל ערך שמעניק גישה: מפתח API, טוקן בוט, סיסמה. סודות לעולם לא נכתבים בקוד, כי קוד נכנס ל־commit ב־Git, משותף, מצולם ומועתק, וסוד בהיסטוריית Git נשאר חשוף גם אחרי שמוחקים את השורה. הבית הסטנדרטי לסודות הוא משתני סביבה, ערכים נקובים שמערכת ההפעלה מעבירה לתהליך כשהוא מתחיל, ונקראים ב־Python דרך os.environ. מקומית קובעים אותם ב־shell או בקובץ .env, קובץ טקסט קטן של שורות NAME=value שהכלים שלכם טוענים, שחייב להיות רשום ב־.gitignore כדי ש־Git לעולם לא יעקוב אחריו. ב־CI ובשרתים, הגדרות הסודות של הפלטפורמה מזריקות אותם באותה דרך, כך שהקוד זהה בכל מקום ורק הסביבה שונה. צעד צעד הקוד קורא את WEATHER_API_KEY עם os.environ.get, שמחזיר None כשחסר במקום לקרוס עם KeyError חשוף, בודק אותו מיד, ויוצא עם הודעה ברורה שמציינת את המשתנה החסר, כי כישלון מהיר בהפעלה עדיף על 401 מסתורי מה־API דקות מאוחר יותר. המפתח אז משמש בכותרת אבל לעולם לא מודפס, כי לוגים הם מקום נוסף שסודות דולפים ממנו. אם סוד כן דלף, התייחסו אליו כנפרץ: בטלו והחליפו אותו, כלומר הנפיקו חדש ובטלו את הישן, במקום לקוות שאף אחד לא שם לב. השתמשו במשתני סביבה לכל אישור, ושמרו קובץ דוגמה ב־commit שמציין שמות משתנים עם ערכים מזויפים כדי שחברי צוות ידעו מה לקבוע."
    },
    language: "Python",
    code: `import os

# Locally:  export WEATHER_API_KEY="..."   (or a .env file in .gitignore)
# In CI:    set it in the provider's secret settings.
# Never:    API_KEY = "sk-real-key-in-code"   # leaks into Git history
API_KEY = os.environ.get("WEATHER_API_KEY")
if not API_KEY:
    raise SystemExit("Missing WEATHER_API_KEY environment variable")

# Use it in a header, never print it.
headers = {"Authorization": f"Bearer {API_KEY}"}
print("Key loaded from environment, length:", len(API_KEY))
print("Header ready:", "Authorization" in headers)`,
    output: `$ WEATHER_API_KEY=demo-key-123 python3 secrets_demo.py
Key loaded from environment, length: 12
Header ready: True
$ python3 secrets_demo.py
Missing WEATHER_API_KEY environment variable`,
    exercise: {
      en: "Move one credential from a script of yours into an environment variable, add .env to .gitignore, and make the script exit with a clear message when the variable is missing. Confirm the key appears nowhere in the file.",
      he: "העבירו אישור אחד מסקריפט שלכם למשתנה סביבה, הוסיפו .env ל־.gitignore, וגרמו לסקריפט לצאת עם הודעה ברורה כשהמשתנה חסר. אשרו שהמפתח לא מופיע בשום מקום בקובץ."
    },
    steps: [
      { en: "Line 6: os.environ.get reads the variable from the process environment. The value came from the shell, a .env loader or CI settings; the code neither knows nor cares which.", he: "שורה 6: הפקודה os.environ.get קוראת את המשתנה מסביבת התהליך. הערך בא מה־shell, מטוען .env או מהגדרות CI; הקוד לא יודע ולא אכפת לו מאיזה." },
      { en: "Lines 7-8: The missing check runs before any real work and names the exact variable, so the fix is obvious. SystemExit with a message prints it and exits non-zero.", he: "שורות 7 עד 8: בדיקת החסר רצה לפני כל עבודה אמיתית ומציינת את המשתנה המדויק, כך שהתיקון ברור. הפקודה SystemExit עם הודעה מדפיסה אותה ויוצאת בקוד שונה מאפס." },
      { en: "Line 11: The header is built from the loaded key. Headers travel separately from the URL, so the key stays out of most server access logs.", he: "שורה 11: הכותרת נבנית מהמפתח שנטען. כותרות נוסעות בנפרד מה־URL, כך שהמפתח נשאר מחוץ לרוב לוגי הגישה של שרתים." },
      { en: "Lines 12-13: Only the key length and header presence are printed, never the key itself. Logs get shared during debugging, so they must be safe to share.", he: "שורות 12 עד 13: רק אורך המפתח ונוכחות הכותרת מודפסים, לעולם לא המפתח עצמו. לוגים משותפים בזמן דיבוג, אז הם חייבים להיות בטוחים לשיתוף." },
      { en: "Trace both runs: with WEATHER_API_KEY=demo-key-123 set for the command, the length printed is 12 and the header is ready. Without it, get returns None, the check fires, and the script exits with the missing-variable message before building anything.", he: "עקבו אחרי שתי ההרצות: עם WEATHER_API_KEY=demo-key-123 קבוע לפקודה, האורך המודפס הוא 12 והכותרת מוכנה. בלעדיו, get מחזיר None, הבדיקה מופעלת, והסקריפט יוצא עם הודעת המשתנה החסר לפני בניית משהו." },
    ]
  },
  {
    id: "webhooks-small-server",
    title: { en: "Webhooks and a small server: let events come to you", he: "Webhooks ושרת קטן: לתת לאירועים לבוא אליכם" },
    level: "expert",
    description: {
      en: "So far your scripts have asked questions: run, fetch, finish. Polling means asking again and again on a timer, 'anything new?', which wastes requests and still reacts late, up to a full interval after the event. A webhook flips the direction. You run a small HTTP server, a program that waits for incoming requests at a URL, register that URL with a service, and the service sends you a POST request with a JSON payload, meaning the data body of the request, the moment an event happens: a payment, a form submission, a Git push. Flask is a small Python web framework, a library that handles the server plumbing so you only write a function per URL. Because anyone on the internet can POST to your URL, a webhook must prove it really came from the service. That proof is a signature: the sender computes an HMAC, a keyed fingerprint of the exact body bytes using a shared secret only you two know, and sends it in a header; your server recomputes the fingerprint and rejects anything that does not match. Two operational ideas complete the picture. Answer fast with status 200 and do slow work afterwards, because senders retry when you are slow, and a retry means the same event can arrive twice. So handlers must be idempotent, meaning processing the same event twice has the same effect as once, like checking 'receipt already sent?' before sending. Step by step: verify the signature before trusting anything, parse the event, act only on the type you care about, then answer. Use webhooks when a service offers them and timing matters; keep polling for services without webhooks or when a few minutes of delay are fine.",
      he: "עד עכשיו הסקריפטים שלכם שאלו שאלות: רוץ, שלוף, סיים. Polling פירושו לשאול שוב ושוב על טיימר, 'יש משהו חדש?', דבר שמבזבז בקשות ועדיין מגיב באיחור, עד מרווח שלם אחרי האירוע. Webhook הופך את הכיוון. מריצים שרת HTTP קטן, תוכנית שמחכה לבקשות נכנסות בכתובת URL, רושמים את הכתובת אצל שירות, והשירות שולח אליכם בקשת POST עם מטען JSON, כלומר גוף הנתונים של הבקשה, ברגע שאירוע קורה: תשלום, שליחת טופס, Git push. Flask היא מסגרת אינטרנט קטנה של Python, ספרייה שמטפלת בצנרת השרת כך שכותבים רק פונקציה לכל כתובת. מכיוון שכל אחד באינטרנט יכול לשלוח POST לכתובת שלכם, webhook חייב להוכיח שהוא באמת בא מהשירות. ההוכחה היא חתימה: השולח מחשב HMAC, טביעת אצבע עם מפתח של בייטי הגוף המדויקים בעזרת סוד משותף שרק שניכם מכירים, ושולח אותה בכותרת; השרת שלכם מחשב את הטביעה מחדש ודוחה כל מה שלא תואם. שני רעיונות תפעוליים משלימים את התמונה. ענו מהר עם סטטוס 200 ועשו עבודה אטית אחר כך, כי שולחים מנסים שוב כשאתם אטיים, וניסיון חוזר אומר שאותו אירוע יכול להגיע פעמיים. לכן מטפלים חייבים להיות אידמפוטנטיים, כלומר עיבוד אותו אירוע פעמיים משפיע כמו פעם אחת, כמו בדיקת 'הקבלה כבר נשלחה?' לפני שליחה. צעד צעד: מאמתים את החתימה לפני שסומכים על משהו, מפענחים את האירוע, פועלים רק על הסוג שמעניין אתכם, ואז עונים. השתמשו ב־webhooks כששירות מציע אותם והתזמון חשוב; שמרו polling לשירותים בלי webhooks או כשכמה דקות איחור בסדר."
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
      { en: "Lines 29-32: Idempotent means processing the same event twice has the same effect as once, for example checking 'receipt already sent?' before sending. Retries make duplicates normal, not exceptional.", he: "שורות 29 עד 32: אידמפוטנטי פירושו שעיבוד אותו אירוע פעמיים משפיע כמו פעם אחת, למשל בדיקת 'הקבלה כבר נשלחה?' לפני שליחה. ניסיונות חוזרים הופכים כפילויות לנורמליות, לא ליוצאות דופן." },
      { en: "Trace one event: the service POSTs {'type': 'order.paid', 'data': {'order_id': 1042, 'amount': 189.90}} with an X-Signature header. The server recomputes the HMAC of the raw bytes, it matches, the type is order.paid, so it prints 'Order 1042 paid, amount 189.90' and returns 200. The same payload with one digit changed would fail the signature check and get 401 before any parsing is trusted.", he: "מעקב אחרי אירוע אחד: השירות שולח POST עם {'type': 'order.paid', 'data': {'order_id': 1042, 'amount': 189.90}} ועם כותרת X-Signature. השרת מחשב מחדש את ה־HMAC של הבייטים הגולמיים, הוא תואם, הסוג הוא order.paid, אז הוא מדפיס 'Order 1042 paid, amount 189.90' ומחזיר 200. אותו מטען עם ספרה אחת ששונתה היה נכשל בבדיקת החתימה ומקבל 401 לפני שסומכים על פענוח כלשהו." },
    ]
  },
  {
    id: "playwright-browser-automation",
    title: { en: "Browser automation with Playwright", he: "אוטומציית דפדפן עם Playwright" },
    level: "expert",
    description: {
      en: "Browser automation means a program drives a real web browser: opens pages, clicks buttons, types into fields, waits for results and reads the screen, exactly like a human but tireless and precise. It exists for the gap where a site has no API, or the task is inherently visual, like checking what a customer actually sees. Without it, those tasks stay manual or rely on fragile page scraping that cannot handle buttons, logins you own, or content loaded by JavaScript after the page opens. Playwright is the modern tool for this. Its key idea is auto-waiting: instead of guessing with sleep, meaning pausing a fixed number of seconds and hoping the page caught up, you ask for the element or text you need and Playwright waits until it exists and is visible, up to a timeout you set. A selector is how you point at an element; the stable kind describes it the way a user sees it, by role and name, like the button called Accept cookies, while brittle CSS paths describe layout structure and break on redesign. Headed means the browser window is visible, which you want while developing; headless means no window, which servers need. Step by step, the code starts Playwright, launches Chromium, opens a page, dismisses an optional cookie banner if one appears, waits for the price element, reads its text, and on failure saves a screenshot as evidence before re-raising the error. Respect the site: check its terms, never bypass logins, CAPTCHAs or rate limits, and never automate accounts that are not yours. If an official API exists, use it instead; browser automation is the last resort, not the first.",
      he: "אוטומציית דפדפן פירושה שתוכנית נוהגת בדפדפן אינטרנט אמיתי: פותחת עמודים, לוחצת כפתורים, מקלידה בשדות, מחכה לתוצאות וקוראת את המסך, בדיוק כמו אדם אבל בלי להתעייף ובדיוק. היא קיימת לפער שבו לאתר אין API, או שהמשימה חזותית במהותה, כמו בדיקת מה לקוח באמת רואה. בלעדיה, המשימות האלה נשארות ידניות או נשענות על גירוד עמודים שביר שלא מתמודד עם כפתורים, התחברויות שלכם, או תוכן שנטען על ידי JavaScript אחרי שהעמוד נפתח. Playwright הוא הכלי המודרני לכך. הרעיון המרכזי שלו הוא המתנה אוטומטית: במקום לנחש עם sleep, כלומר לעצור מספר קבוע של שניות ולקוות שהעמוד הדביק את הקצב, מבקשים את האלמנט או הטקסט שצריכים ו־Playwright מחכה עד שהוא קיים וגלוי, עד timeout שאתם קובעים. סלקטור הוא הדרך להצביע על אלמנט; הסוג היציב מתאר אותו כפי שמשתמש רואה אותו, לפי תפקיד ושם, כמו הכפתור שנקרא Accept cookies, בעוד נתיבי CSS שבירים מתארים מבנה פריסה ונשברים בעיצוב מחדש. Headed פירושו שחלון הדפדפן גלוי, מה שרוצים בפיתוח; headless פירושו בלי חלון, מה ששרתים צריכים. צעד צעד, הקוד מפעיל את Playwright, משגר את Chromium, פותח עמוד, סוגר באנר עוגיות אופציונלי אם מופיע, מחכה לאלמנט המחיר, קורא את הטקסט שלו, ובכישלון שומר צילום מסך כראיה לפני זריקת השגיאה מחדש. כבדו את האתר: בדקו את תנאיו, לעולם אל תעקפו התחברויות, CAPTCHA או מגבלות קצב, ולעולם אל תאטמטו חשבונות שאינם שלכם. אם קיים API רשמי, השתמשו בו; אוטומציית דפדפן היא המוצא האחרון, לא הראשון."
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
      { en: "Lines 21-24: On failure, a screenshot is saved before re-raising. Debugging an unattended browser without evidence is guesswork; with failure.png it is a ten-second diagnosis.", he: "שורות 21 עד 24: בכישלון נשמר צילום מסך לפני זריקה מחדש. דיבוג דפדפן ללא השגחה בלי ראיות הוא ניחוש; עם failure.png זו אבחנה של עשר שניות." },
      { en: "Trace a successful run: goto loads the product page, the cookie button appears and is clicked within its short 3 second timeout, then get_by_test_id('price') waits until the price is visible and inner_text returns '189.90 ILS', strip removes stray spaces, the browser closes in the finally block, and the printed output is exactly that price.", he: "מעקב אחרי הרצה מוצלחת: goto טוען את עמוד המוצר, כפתור העוגיות מופיע ונלחץ בתוך ה־timeout הקצר של 3 שניות, ואז get_by_test_id('price') מחכה עד שהמחיר גלוי ו־inner_text מחזיר '189.90 ILS', הפונקציה strip מסירה רווחים מיותרים, הדפדפן נסגר בבלוק finally, והפלט המודפס הוא בדיוק המחיר הזה." },
    ]
  },
  {
    id: "bash-scripting-deep",
    title: { en: "Bash scripting in depth: variables, conditions, loops, functions", he: "Bash scripting לעומק: משתנים, תנאים, לולאות, פונקציות" },
    level: "advanced",
    description: {
      en: "Bash is the shell, the command interpreter you type into in a Linux terminal, and also a scripting language: a Bash script is a text file of commands run in sequence. It is the glue of every Linux system because the job is often simply running existing tools in order: find files, count them, log the result. For that, Bash beats Python on brevity and is already installed everywhere; without it you would retype the same command chain daily or write a heavier program to launch other programs. The danger is that Bash, by default, keeps going after errors and treats missing variables as empty, so a typo can turn into acting on the wrong folder. That is why the first real line is strict mode, set -euo pipefail: exit on the first failing command, treat unset variables as errors, and make a pipeline, meaning commands chained with the | operator so one's output feeds the next, fail if any stage fails. Other ideas in this lesson, each defined where it appears in the code: variables hold values and are expanded with a dollar sign; quoting an expansion protects names with spaces from splitting into two arguments; a function groups reusable commands and local keeps its variables private; command substitution captures a command's output into a variable; a conditional tests a condition before acting; a loop repeats work per file; and case branches on several possible values. Know the limit too: once you need real data structures, JSON parsing or complex logic, switch to Python instead of fighting the shell. Use Bash to orchestrate tools, Python to think.",
      he: "Bash הוא ה־shell, מפרש הפקודות שמקלידים לתוכו בטרמינל Linux, וגם שפת סקריפטים: סקריפט Bash הוא קובץ טקסט של פקודות שרצות ברצף. הוא הדבק של כל מערכת Linux כי העבודה היא לעתים פשוט להריץ כלים קיימים בסדר: למצוא קבצים, לספור אותם, לרשום את התוצאה בלוג. לזה, Bash מנצח את Python בקיצור והוא כבר מותקן בכל מקום; בלעדיו הייתם מקלידים מחדש את אותה שרשרת פקודות מדי יום או כותבים תוכנית כבדה יותר כדי להפעיל תוכניות אחרות. הסכנה היא ש־Bash, כברירת מחדל, ממשיך אחרי שגיאות ומתייחס למשתנים חסרים כריקים, כך ששגיאת הקלדה יכולה להפוך לפעולה בתיקייה הלא נכונה. לכן השורה האמיתית הראשונה היא strict mode, הפקודה set -euo pipefail: לצאת בפקודה הנכשלת הראשונה, להתייחס למשתנים לא מוגדרים כשגיאות, ולגרום לצינור, כלומר פקודות משורשרות עם האופרטור | כך שהפלט של אחת מזין את הבאה, להיכשל אם כל שלב נכשל. רעיונות נוספים בשיעור, כל אחד מוגדר במקום שהוא מופיע בקוד: משתנים מחזיקים ערכים ומורחבים עם סימן דולר; מרכאות סביב הרחבה מגינות על שמות עם רווחים מפיצול לשני ארגומנטים; פונקציה מקבצת פקודות חוזרות ו־local שומר על משתניה פרטיים; החלפת פקודה תופסת פלט של פקודה לתוך משתנה; תנאי בודק מצב לפני פעולה; לולאה חוזרת על עבודה לכל קובץ; ו־case מסתעף לפי כמה ערכים אפשריים. דעו גם את הגבול: ברגע שצריך מבני נתונים אמיתיים, פענוח JSON או לוגיקה מורכבת, עברו ל־Python במקום להילחם ב־shell. השתמשו ב־Bash לתזמור כלים, וב־Python לחשיבה."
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
      { en: "Lines 39-43: case handles the 0 / 1 / many summary cleanly, and every message goes through log() so the log file tells the full story later.", he: "שורות 39 עד 43: הפקודה case מטפלת בסיכום 0 / 1 / רבים בצורה נקייה, וכל הודעה עוברת דרך log() כדי שקובץ הלוג יספר את הסיפור המלא בהמשך." },
      { en: "Trace the run in the output: ./scan.sh ~/Downloads sets TARGET_DIR to the Downloads path, the directory test passes, log prints Scanning with a timestamp to screen and file, count_large_files runs find piped to wc -l and captures 2, the loop logs each large file with its size, and case matches the many branch, printing the archiving advice.", he: "עקבו אחרי ההרצה בפלט: הפקודה ./scan.sh ~/Downloads קובעת את TARGET_DIR לנתיב ההורדות, בדיקת התיקייה עוברת, log מדפיסה Scanning עם חותמת זמן למסך ולקובץ, count_large_files מריצה find בצינור ל־wc -l ותופסת 2, הלולאה רושמת כל קובץ גדול עם גודלו, ו־case מתאים לענף הרבים ומדפיס את עצת הארכוב." },
    ]
  },
  {
    id: "scheduling-cron-systemd",
    title: { en: "Scheduling with cron", he: "תזמון עם cron" },
    level: "advanced",
    description: {
      en: "A scheduler is a system service that runs a command for you at chosen times, so an automation does not depend on you remembering to start it. cron is the classic Linux scheduler: you edit a table called the crontab with crontab -e, and each line is five time fields, minute, hour, day of month, month, day of week, followed by the command. A star means every value, a step like */15 means every 15, and a range like 1-5 means Monday to Friday. Without a scheduler, a daily report happens only on days you remember, which quietly defeats the automation. cron's famous trap is its minimal environment: it does not load your shell settings, so PATH, the list of folders searched for commands, is short, and relative paths start from an unexpected folder. That is why scheduled commands use absolute paths, cd into their folder first, and redirect output and errors into a log file, because a job failing silently at 3 a.m. is worse than no job. Step by step, the code shows three cron lines, daily, every 15 minutes in work hours, and weekly, then how to list and debug them. The modern alternative, systemd timers, and the Windows equivalent are the next lesson. Use cron for simple recurring jobs on a machine that stays on; if the machine sleeps or is off at the scheduled moment, cron simply skips that run, which is exactly the gap the next lesson closes.",
      he: "מתזמן הוא שירות מערכת שמריץ פקודה עבורכם בזמנים נבחרים, כך שאוטומציה לא תלויה בכך שתזכרו להפעיל אותה. cron הוא המתזמן הקלאסי של Linux: עורכים טבלה שנקראת crontab עם crontab -e, וכל שורה היא חמישה שדות זמן, דקה, שעה, יום בחודש, חודש, יום בשבוע, ואחריהם הפקודה. כוכבית פירושה כל ערך, צעד כמו */15 פירושו כל 15, וטווח כמו 1-5 פירושו שני עד שישי. בלי מתזמן, דוח יומי קורה רק בימים שאתם זוכרים, מה שמביס בשקט את האוטומציה. המלכודת המפורסמת של cron היא הסביבה המינימלית שלו: הוא לא טוען את הגדרות ה־shell שלכם, אז PATH, רשימת התיקיות שמחפשים בהן פקודות, קצר, ונתיבים יחסיים מתחילים מתיקייה לא צפויה. לכן פקודות מתוזמנות משתמשות בנתיבים מוחלטים, עוברות קודם לתיקייה שלהן עם cd, ומפנות פלט ושגיאות לקובץ לוג, כי משימה שנכשלת בשקט ב־3 לפנות בוקר גרועה מאין משימה. צעד צעד, הקוד מראה שלוש שורות cron, יומית, כל 15 דקות בשעות עבודה, ושבועית, ואז איך להציג ולדבג אותן. החלופה המודרנית, systemd timers, והמקבילה ב־Windows הם השיעור הבא. השתמשו ב־cron למשימות חוזרות פשוטות במחשב שנשאר דלוק; אם המחשב ישן או כבוי ברגע המתוזמן, cron פשוט מדלג על ההרצה, וזה בדיוק הפער שהשיעור הבא סוגר."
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
`,
    output: `$ crontab -l
30 7 * * * cd /home/shachar/automations && /usr/bin/python3 report.py >> report.log 2>&1
`,
    exercise: {
      en: "Schedule a harmless script that appends the date to a log file, once with cron every 2 minutes, watch two runs land in the log, then remove the job. Explain why the script would have failed with a relative path.",
      he: "תזמנו סקריפט לא מזיק שמוסיף את התאריך לקובץ לוג, פעם אחת עם cron כל 2 דקות, צפו בשתי הרצות נוחתות בלוג, ואז הסירו את המשימה. הסבירו למה הסקריפט היה נכשל עם נתיב יחסי."
    },
    steps: [
      { en: "Line 6: The five cron fields read left to right: 30 7 * * * means minute 30, hour 7, every day, every month, every weekday, so daily at 07:30.", he: "שורה 6: חמשת שדות ה-cron נקראים משמאל לימין: 30 7 * * * פירושו דקה 30, שעה 7, כל יום, כל חודש, כל יום בשבוע, כלומר מדי יום ב-07:30." },
      { en: "Line 9: */15 means every 15 units, and 9-17 with 1-5 restricts to work hours on weekdays. Most schedules are combinations of star, step and range.", he: "שורה 9: הביטוי */15 פירושו כל 15 יחידות, ו-9-17 עם 1-5 מגביל לשעות עבודה בימי חול. רוב התזמונים הם שילובים של כוכבית, צעד וטווח." },
      { en: "Line 6: cd plus absolute paths plus >> log 2>&1 is the survival kit for cron's minimal environment: right folder, right python, and both output and errors captured.", he: "שורה 6: השילוב cd ועוד נתיבים מוחלטים ועוד >> log 2>&1 הוא ערכת ההישרדות לסביבה המינימלית של cron: תיקייה נכונה, python נכון, וגם פלט וגם שגיאות נתפסים." },
            { en: "Lines 12 and 15-16: The weekly line 0 3 * * 0 means Sunday at 03:00, because day-of-week 0 is Sunday. When a job does not run, crontab -l proves what is scheduled and grep CRON in the system log proves whether cron even tried, separating schedule problems from script problems.", he: "שורות 12 ו־15 עד 16: השורה השבועית 0 3 * * 0 פירושה יום ראשון ב־03:00, כי יום בשבוע 0 הוא יום ראשון. כשמשימה לא רצה, crontab -l מוכיח מה מתוזמן ו־grep CRON בלוג המערכת מוכיח אם cron בכלל ניסה, ומפריד בין בעיות תזמון לבעיות סקריפט." },
      { en: "Trace the first line: 30 7 * * * means minute 30, hour 7, every day of month, every month, every weekday, so 07:30 daily. At that moment cron changes into the automations folder, runs report.py with the full python path, and appends both normal output and errors to report.log, so the morning check is reading one file.", he: "עקבו אחרי השורה הראשונה: 30 7 * * * פירושו דקה 30, שעה 7, כל יום בחודש, כל חודש, כל יום בשבוע, כלומר 07:30 מדי יום. באותו רגע cron עובר לתיקיית האוטומציות, מריץ את report.py עם נתיב ה־python המלא, ומוסיף גם פלט רגיל וגם שגיאות ל־report.log, כך שבדיקת הבוקר היא קריאת קובץ אחד." },
    ]
  },
  {
    id: "systemd-timers-task-scheduler",
    title: { en: "systemd timers and Task Scheduler: when cron is not enough", he: "systemd timers ו־Task Scheduler: כש־cron לא מספיק" },
    level: "advanced",
    description: {
      en: "cron, from the previous lesson, skips a job if the machine is off or asleep at the scheduled moment, and leaves logging to you. systemd is the service manager on most modern Linux systems, the program that starts and supervises background services, and its timers are the modern scheduler built on top of it. The design splits when from what: a .timer unit, a configuration file describing a schedule, says when; a .service unit describes what to run, including the working directory and the exact command, which removes cron's minimal-environment surprises. A unit is simply one such configuration file. Persistent=true is the headline feature: if the machine was off at the scheduled time, the job runs soon after boot instead of being silently skipped, which is exactly right for a daily report on a laptop. Logging comes free through the journal, systemd's central log, readable with journalctl, including timestamps and exit codes. systemctl --user manages your personal units without administrator rights, list-timers shows the next run, and enable --now both activates the timer and starts it immediately. On Windows, Task Scheduler is the equivalent idea, a trigger plus an action, manageable in a graphical interface or with the schtasks command. Use systemd timers on Linux machines that sleep, cron for simple always-on servers, and Task Scheduler on Windows; the thinking, schedule plus command plus log, is identical.",
      he: "cron, מהשיעור הקודם, מדלג על משימה אם המחשב כבוי או ישן ברגע המתוזמן, ומשאיר את הלוגים לכם. systemd הוא מנהל השירותים ברוב מערכות Linux המודרניות, התוכנית שמפעילה ומפקחת על שירותי רקע, והטיימרים שלו הם המתזמן המודרני שבנוי עליו. העיצוב מפריד בין מתי למה: יחידת .timer, קובץ הגדרות שמתאר תזמון, אומרת מתי; יחידת .service מתארת מה להריץ, כולל תיקיית העבודה והפקודה המדויקת, מה שמסיר את הפתעות הסביבה המינימלית של cron. יחידה היא פשוט קובץ הגדרות אחד כזה. ההגדרה Persistent=true היא התכונה המרכזית: אם המחשב היה כבוי בזמן המתוזמן, המשימה רצה זמן קצר אחרי האתחול במקום להיות מדולגת בשקט, מה שמתאים בדיוק לדוח יומי במחשב נייד. לוגים באים בחינם דרך ה־journal, הלוג המרכזי של systemd, קריא עם journalctl, כולל חותמות זמן וקודי יציאה. הפקודה systemctl --user מנהלת את היחידות האישיות שלכם בלי הרשאות מנהל, list-timers מראה את ההרצה הבאה, ו־enable --now גם מפעיל את הטיימר וגם מתחיל אותו מיד. ב־Windows, Task Scheduler הוא הרעיון המקביל, טריגר ועוד פעולה, ניתן לניהול בממשק גרפי או בפקודת schtasks. השתמשו ב־systemd timers במחשבי Linux שישנים, ב־cron לשרתים פשוטים שדולקים תמיד, וב־Task Scheduler ב־Windows; החשיבה, תזמון ועוד פקודה ועוד לוג, זהה."
    },
    language: "Bash",
    code: `# ~/.config/systemd/user/report.service  (what to run)
#   [Unit]
#   Description=Daily report
#   [Service]
#   Type=oneshot
#   WorkingDirectory=/home/shachar/automations
#   ExecStart=/usr/bin/python3 report.py
#
# ~/.config/systemd/user/report.timer    (when to run it)
#   [Unit]
#   Description=Run report every morning
#   [Timer]
#   OnCalendar=*-*-* 07:30:00
#   Persistent=true
#   [Install]
#   WantedBy=timers.target
#
# Enable and inspect:
systemctl --user enable --now report.timer
systemctl --user list-timers
journalctl --user -u report.service   # the logs, for free

# Windows equivalent: Task Scheduler GUI, or:
# schtasks /create /tn "DailyReport" /tr "python C:\\auto\\report.py" /sc daily /st 07:30`,
    output: `$ systemctl --user list-timers
NEXT                        LEFT     LAST                        UNIT
Fri 2026-12-26 07:30:00 IST 15h left Thu 2026-12-25 07:30:02 IST report.timer`,
    exercise: {
      en: "Convert one cron job of yours into a systemd timer with Persistent=true, list it with list-timers, trigger the service manually once, and read its journal log.",
      he: "המירו משימת cron אחת שלכם לטיימר systemd עם Persistent=true, הציגו אותו עם list-timers, הפעילו את השירות ידנית פעם אחת, וקראו את לוג ה־journal שלו."
    },
    steps: [
      { en: "Lines 1-7: The .service unit says what: Type=oneshot means run once and exit, WorkingDirectory fixes the starting folder, and ExecStart is the exact command with an absolute python path.", he: "שורות 1 עד 7: יחידת .service אומרת מה: Type=oneshot פירושו לרוץ פעם אחת ולצאת, WorkingDirectory קובע את תיקיית ההתחלה, ו־ExecStart הוא הפקודה המדויקת עם נתיב python מוחלט." },
      { en: "Lines 9-16: The .timer unit says when: OnCalendar=*-*-* 07:30:00 means every day at 07:30 local time, readable in a way cron fields are not, and WantedBy=timers.target hooks it into the timer system.", he: "שורות 9 עד 16: יחידת .timer אומרת מתי: OnCalendar=*-*-* 07:30:00 פירושו כל יום ב־07:30 זמן מקומי, קריא בדרך ששדות cron לא, ו־WantedBy=timers.target מחבר אותו למערכת הטיימרים." },
      { en: "Line 14: Persistent=true records the last run time on disk. If 07:30 passed while the machine was off, the service runs shortly after boot instead of waiting a full day.", he: "שורה 14: ההגדרה Persistent=true מתעדת את זמן ההרצה האחרונה בדיסק. אם 07:30 עבר כשהמחשב היה כבוי, השירות רץ זמן קצר אחרי האתחול במקום לחכות יום שלם." },
      { en: "Lines 19-21: enable --now activates the timer for future boots and starts it now, list-timers proves the next run, and journalctl shows the service output with timestamps, replacing manual log redirection.", he: "שורות 19 עד 21: הפקודה enable --now מפעילה את הטיימר לאתחולים עתידיים ומתחילה אותו עכשיו, list-timers מוכיח את ההרצה הבאה, ו־journalctl מראה את פלט השירות עם חותמות זמן, במקום הפניית לוג ידנית." },
      { en: "Line 24: schtasks creates the same daily 07:30 job on Windows: /tn names it, /tr is the command, /sc daily is the schedule and /st the start time.", he: "שורה 24: הפקודה schtasks יוצרת את אותה משימה יומית ב־07:30 ב־Windows: ‎/tn נותן שם, ‎/tr הוא הפקודה, ‎/sc daily הוא התזמון ו־/st זמן ההתחלה." },
      { en: "Trace a missed morning: the laptop is off at 07:30, you open it at 09:00, systemd sees the timer's last run was yesterday and Persistent is true, so report.service runs within moments, and journalctl shows that 09:00 run with its output.", he: "עקבו אחרי בוקר שפוספס: המחשב הנייד כבוי ב־07:30, אתם פותחים אותו ב־09:00, systemd רואה שהרצת הטיימר האחרונה הייתה אתמול ו־Persistent הוא true, אז report.service רץ תוך רגעים, ו־journalctl מראה את הרצת 09:00 עם הפלט שלה." },
    ]
  },
  {
    id: "backups-rsync-zip",
    title: { en: "Backups with rsync, zip and dates", he: "גיבויים עם rsync, zip ותאריכים" },
    level: "advanced",
    description: {
      en: "A backup is a copy of your data kept so that deletion, corruption or a dead disk is an inconvenience instead of a disaster. A snapshot is one dated copy frozen at a moment, like backup-2026-12-25.zip, which you can restore later exactly as things were that day. This lesson builds snapshots with zipfile, the standard library module for zip archives, a compressed bundle of many files in one file. Without dated snapshots, a single mirror copy faithfully copies your mistakes too: delete a file by accident, the next sync deletes it from the backup as well. Snapshots break that chain, because yesterday's archive still holds the file. The 3-2-1 rule is the target: 3 copies, on 2 different media, 1 of them off-site or in the cloud. Step by step, the code stamps today's date in year-first format so names sort chronologically, walks the project tree recursively, meaning including all subfolders, skips the .venv folder of reinstallable packages, writes each file into the archive with a relative path so restoring anywhere is clean, then prunes, meaning deletes, all but the newest seven snapshots. Retention, how many old copies to keep, is a deliberate policy, never an accident. The commented rsync alternative mirrors a folder copying only changed parts, which is faster for large trees, but its --delete flag makes deletions propagate, so preview with --dry-run first, the same safety pattern as the renaming lesson. And the rule above all: a backup you have never restored is a hope, not a backup, so test restores.",
      he: "גיבוי הוא עותק של הנתונים שלכם שנשמר כדי שמחיקה, שיבוש או דיסק מת יהיו אי־נוחות במקום אסון. תמונת מצב היא עותק מתוארך אחד שקפוא ברגע מסוים, כמו backup-2026-12-25.zip, שאפשר לשחזר מאוחר יותר בדיוק כפי שהדברים היו באותו יום. השיעור הזה בונה תמונות מצב עם zipfile, מודול הספרייה הסטנדרטית לארכיוני zip, חבילה דחוסה של קבצים רבים בקובץ אחד. בלי תמונות מצב מתוארכות, עותק מראה יחיד מעתיק בנאמנות גם את הטעויות שלכם: מוחקים קובץ בטעות, הסנכרון הבא מוחק אותו גם מהגיבוי. תמונות מצב שוברות את השרשרת, כי הארכיון של אתמול עדיין מחזיק את הקובץ. כלל 3-2-1 הוא היעד: 3 עותקים, על 2 מדיות שונות, 1 מהם מחוץ לאתר או בענן. צעד צעד, הקוד חותם את תאריך היום בפורמט שנה ראשונה כדי ששמות ימוינו כרונולוגית, עובר על עץ הפרויקט רקורסיבית, כלומר כולל את כל תת־התיקיות, מדלג על תיקיית .venv של חבילות שניתן להתקין מחדש, כותב כל קובץ לארכיון עם נתיב יחסי כדי ששחזור לכל מקום יהיה נקי, ואז גוזם, כלומר מוחק, את כל תמונות המצב חוץ משבע החדשות ביותר. שימור, כמה עותקים ישנים לשמור, הוא מדיניות מכוונת, לעולם לא תאונה. חלופת rsync המוערת משקפת תיקייה ומעתיקה רק חלקים שהשתנו, מה שמהיר יותר לעצים גדולים, אבל דגל ‎--delete שלה גורם למחיקות להתפשט, אז צפו מראש עם ‎--dry-run, אותו דפוס בטיחות משיעור שינוי השמות. והכלל מעל הכול: גיבוי שמעולם לא שחזרתם הוא תקווה, לא גיבוי, אז בדקו שחזורים."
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
      { en: "Lines 38-39: rsync copies only changed blocks, so a nightly mirror of gigabytes finishes in seconds. The trailing slash on the source means 'contents of', a classic rsync gotcha.", he: "שורות 38 עד 39: הכלי rsync מעתיק רק בלוקים שהשתנו, כך שמראה לילית של גיגה-בייטים מסתיימת בשניות. הלוכסן בסוף המקור פירושו 'התוכן של', מלכודת rsync קלאסית." },
      { en: "Trace a run on 2026-12-25: the stamp is '2026-12-25', the archive backup-2026-12-25.zip is created at 14.2 MB, then pruning sorts all snapshots by name, which is also date order, and deletes everything except the newest seven, here backup-2026-12-17.zip, exactly the two output lines.", he: "מעקב אחרי הרצה ב־2026-12-25: החותמת היא '2026-12-25', הארכיון backup-2026-12-25.zip נוצר בגודל 14.2 MB, ואז הגיזום ממיין את כל תמונות המצב לפי שם, שהוא גם סדר תאריכים, ומוחק הכול חוץ משבע החדשות ביותר, כאן backup-2026-12-17.zip, בדיוק שתי שורות הפלט." },
    ]
  },
  {
    id: "notifications-telegram-email",
    title: { en: "Alerts and bots: Telegram and email notifications", he: "התראות ובוטים: הודעות Telegram ומייל" },
    level: "expert",
    description: {
      en: "A notification is a message your automation sends to a human so a person learns about an outcome without watching the script. It exists because automation that fails silently is a trap: the backup stopped three weeks ago and nobody knew. Telegram bots are the fastest path to your phone. A bot is an automated account controlled through an API; you create one by talking to BotFather, Telegram's official bot for making bots, and receive a token, a secret string that proves requests come from your bot, plus a chat id identifying the conversation to message. One HTTPS POST then delivers a message. Email through SMTP, the standard protocol for sending mail, is the universal fallback that works even without Telegram; it uses an app password, a separate revocable password for one program, never your real account password. Design rules matter more than code. Alert on outcomes a human must act on, not every routine success, or you train yourself to ignore alerts. Include context: what happened, where, when, how bad. And never let notification code crash the main job: each sender catches its own errors and returns success or failure, so the side channel cannot kill the work it reports on. The token and passwords are secrets, so they come from environment variables, as the secrets lesson taught, and a leaked token is revoked in BotFather immediately. Use Telegram for instant personal alerts, email when the receiver is not you or a paper trail matters.",
      he: "התראה היא הודעה שהאוטומציה שלכם שולחת לאדם כדי שאדם יידע על תוצאה בלי לצפות בסקריפט. היא קיימת כי אוטומציה שנכשלת בשקט היא מלכודת: הגיבוי נעצר לפני שלושה שבועות ואף אחד לא ידע. בוטי Telegram הם הדרך המהירה ביותר לטלפון שלכם. בוט הוא חשבון אוטומטי שנשלט דרך API; יוצרים אחד בשיחה עם BotFather, הבוט הרשמי של Telegram ליצירת בוטים, ומקבלים טוקן, מחרוזת סודית שמוכיחה שבקשות באות מהבוט שלכם, ועוד מזהה צ'אט שמזהה את השיחה לשליחת הודעה. POST אחד ב־HTTPS אז מוסר הודעה. מייל דרך SMTP, הפרוטוקול הסטנדרטי לשליחת דואר, הוא החלופה האוניברסלית שעובדת גם בלי Telegram; הוא משתמש בסיסמת אפליקציה, סיסמה נפרדת וניתנת לביטול לתוכנית אחת, לעולם לא בסיסמת החשבון האמיתית. כללי עיצוב חשובים יותר מקוד. התריעו על תוצאות שאדם חייב לפעול לפיהן, לא על כל הצלחה שגרתית, אחרת תאמנו את עצמכם להתעלם מהתראות. כללו הקשר: מה קרה, איפה, מתי, כמה חמור. ולעולם אל תתנו לקוד ההתראות להפיל את המשימה העיקרית: כל שולח תופס את שגיאותיו ומחזיר הצלחה או כישלון, כך שהערוץ הצדדי לא יכול להרוג את העבודה שעליה הוא מדווח. הטוקן והסיסמאות הם סודות, אז הם באים ממשתני סביבה, כפי ששיעור הסודות לימד, וטוקן שדלף מבוטל ב־BotFather מיד. השתמשו ב־Telegram להתראות אישיות מיידיות, ובמייל כשהמקבל אינו אתם או כששביל נייר חשוב."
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
      { en: "Lines 49-52: alert() composes the channels: Telegram first because it is instant, email as fallback because it is universal. One function for callers, two transports inside.", he: "שורות 49 עד 52: הפונקציה alert() מרכיבה את הערוצים: Telegram קודם כי הוא מיידי, מייל כגיבוי כי הוא אוניברסלי. פונקציה אחת לקרואים, שני ערוצי הובלה בפנים." },
      { en: "Trace the final call: alert('Backup finished...') first calls send_telegram, which POSTs the text with the chat id to the bot URL and returns True on success, so email is never attempted and the script prints nothing, because the message arriving on your phone is the output. If Telegram were unconfigured, send_telegram would return False and the same text would go out by email instead.", he: "עקבו אחרי הקריאה האחרונה: alert('Backup finished...') קוראת קודם ל־send_telegram, ששולחת POST עם הטקסט ומזהה הצ'אט לכתובת הבוט ומחזירה True בהצלחה, כך שמייל לעולם לא מנוסה והסקריפט לא מדפיס כלום, כי ההודעה שמגיעה לטלפון שלכם היא הפלט. אם Telegram לא היה מוגדר, send_telegram הייתה מחזירה False ואותו טקסט היה יוצא במייל במקום." },
    ]
  },
  {
    id: "logging-errors-retry-backoff",
    title: { en: "Logging, error handling and retry with backoff", he: "לוגים, טיפול בשגיאות ו-retry עם backoff" },
    level: "expert",
    description: {
      en: "Logging is recording what a program did, with timestamps and severity levels, into a file you can read later. print is for a human watching a terminal now; logging is for a program running alone at night, where a failed 3 a.m. run must leave evidence. The logging module gives levels, DEBUG for detail, INFO for normal milestones, WARNING for trouble that recovered, ERROR for failure, and handlers, destinations that each receive every record, here a file and the console together. The second half of the lesson is deciding what a failure means. A transient failure is temporary and may succeed if repeated: a network blip, a 503 server error, a 429 rate limit. A permanent failure will not fix itself: wrong credentials, a 404 not found, invalid input. Retrying permanent failures wastes time and can lock accounts; giving up on transient ones makes automation fragile. So the code retries only a named set of transient statuses plus connection errors, and fails fast on the rest. Retries need backoff, waiting longer between attempts, here doubling 1, 2, 4, 8 seconds, plus jitter, a small random addition, so that many clients do not all retry in the same instant and crush the recovering server again. Attempts are capped, each is logged, and after the last failure the exception is re-raised so the caller can alert a human with context. Never swallow an exception silently: an empty except that hides the error also hides the evidence. Use this pattern for any network call in unattended automation; for a local calculation, plain error handling without retries is enough.",
      he: "לוגים הם תיעוד של מה תוכנית עשתה, עם חותמות זמן ורמות חומרה, לתוך קובץ שאפשר לקרוא מאוחר יותר. הפקודה print מיועדת לאדם שצופה בטרמינל עכשיו; logging מיועד לתוכנית שרצה לבד בלילה, שם הרצה שנכשלה ב־3 לפנות בוקר חייבת להשאיר ראיות. מודול logging נותן רמות, DEBUG לפרטים, INFO לאבני דרך רגילות, WARNING לצרה שהתאוששה, ERROR לכישלון, ו־handlers, יעדים שכל אחד מהם מקבל כל רשומה, כאן קובץ ומסך יחד. החצי השני של השיעור הוא להחליט מה כישלון אומר. כישלון חולף הוא זמני ועשוי להצליח אם חוזרים עליו: שיבוש רשת, שגיאת שרת 503, מגבלת קצב 429. כישלון קבוע לא יתקן את עצמו: אישורים שגויים, 404 לא נמצא, קלט לא תקין. ניסיון חוזר של כישלונות קבועים מבזבז זמן ועלול לנעול חשבונות; ויתור על חולפים הופך אוטומציה לשבירה. לכן הקוד מנסה שוב רק קבוצה נקובה של סטטוסים חולפים ועוד שגיאות חיבור, ונכשל מהר על השאר. ניסיונות חוזרים צריכים backoff, המתנה ארוכה יותר בין ניסיונות, כאן הכפלה 1, 2, 4, 8 שניות, ועוד jitter, תוספת אקראית קטנה, כדי שלקוחות רבים לא ינסו שוב באותו רגע וימחצו שוב את השרת המתאושש. מספר הניסיונות מוגבל, כל אחד נרשם בלוג, ואחרי הכישלון האחרון החריגה נזרקת מחדש כדי שהקורא יוכל להתריע לאדם עם הקשר. לעולם אל תבלעו חריגה בשקט: except ריק שמסתיר את השגיאה מסתיר גם את הראיות. השתמשו בדפוס הזה לכל קריאת רשת באוטומציה ללא השגחה; לחישוב מקומי, טיפול שגיאות פשוט בלי ניסיונות חוזרים מספיק."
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
      { en: "Line 27: A timeout on every request is what makes retry possible at all: without it, one hung connection blocks the loop forever instead of failing into the next attempt.", he: "שורה 27: timeout בכל בקשה הוא מה שהופך ניסיון חוזר לאפשרי בכלל: בלעדיו, חיבור תקוע אחד חוסם את הלולאה לנצח במקום להיכשל לניסיון הבא." },
      { en: "Trace a flaky server: attempt 1 gets 503, which is in RETRYABLE_STATUS, so a WARNING is logged and the code sleeps about 1 second; attempt 2 gets another 503, sleeps about 2 seconds; attempt 3 gets 200, logs INFO Fetched on attempt 3, and returns the JSON. A 404 instead would raise immediately on attempt 1 with no sleep at all.", he: "מעקב אחרי שרת לא יציב: ניסיון 1 מקבל 503, שנמצא ב־RETRYABLE_STATUS, אז נרשמת WARNING והקוד ישן כ־1 שנייה; ניסיון 2 מקבל עוד 503, ישן כ־2 שניות; ניסיון 3 מקבל 200, רושם INFO Fetched on attempt 3, ומחזיר את ה־JSON. לעומת זאת 404 היה זורק מיד בניסיון 1 בלי שינה בכלל." },
    ]
  },
  {
    id: "cicd-github-actions-docker",
    title: { en: "CI/CD with GitHub Actions for automations", he: "CI/CD עם GitHub Actions לאוטומציות" },
    level: "expert",
    description: {
      en: "CI and CD are two habits with one pipeline. CI, continuous integration, means every push to the repository automatically runs the tests, so broken code is caught the day it is written, not the day it is needed. CD, continuous delivery or deployment, means code that passes can then run or ship automatically, here on a daily schedule. GitHub Actions is GitHub's built-in system for this: you describe a workflow in a YAML file, a text format of nested keys and lists stored in the repository, and GitHub runs it on a fresh virtual machine, a temporary computer created for the run and discarded after. A workflow has triggers, events that start it, like a push, a cron schedule or a manual button; jobs, units of work on one machine; and steps, the individual commands or reusable actions inside a job. Secrets, like API keys, are stored in the repository's encrypted settings and injected as environment variables at run time, never written in the YAML, following the secrets lesson. One trap: GitHub's cron clock is UTC, the world reference time zone, so a 07:30 Israel run is written as 04:30 or 05:30 UTC depending on daylight saving. Without CI/CD, your automation runs only on your machine, with whatever versions happen to be installed there, and only while that machine is on. Packaging that exact environment so it runs identically anywhere is Docker, the next lesson. Use Actions when the code already lives on GitHub and the job is periodic or test-like; a job needing your local files or hardware belongs on your own machine instead.",
      he: "CI ו־CD הם שני הרגלים עם צינור אחד. CI, אינטגרציה רציפה, פירושו שכל push למאגר מריץ אוטומטית את הבדיקות, כך שקוד שבור נתפס ביום שהוא נכתב, לא ביום שצריך אותו. CD, מסירה או פריסה רציפה, פירושו שקוד שעובר יכול אז לרוץ או להישלח אוטומטית, כאן בתזמון יומי. GitHub Actions הוא המערכת המובנית של GitHub לכך: מתארים workflow בקובץ YAML, פורמט טקסט של מפתחות ורשימות מקוננים שנשמר במאגר, ו־GitHub מריץ אותו על מכונה וירטואלית טרייה, מחשב זמני שנוצר להרצה ונזרק אחריה. ל־workflow יש טריגרים, אירועים שמפעילים אותו, כמו push, תזמון cron או כפתור ידני; jobs, יחידות עבודה על מכונה אחת; ו־steps, הפקודות הבודדות או הפעולות החוזרות בתוך job. סודות, כמו מפתחות API, נשמרים בהגדרות המוצפנות של המאגר ומוזרקים כמשתני סביבה בזמן הריצה, לעולם לא נכתבים ב־YAML, לפי שיעור הסודות. מלכודת אחת: שעון ה־cron של GitHub הוא UTC, אזור הזמן הייחוס העולמי, אז הרצת 07:30 בישראל נכתבת כ־04:30 או 05:30 UTC תלוי בשעון קיץ. בלי CI/CD, האוטומציה שלכם רצה רק במחשב שלכם, עם הגרסאות שבמקרה מותקנות שם, ורק כשהמחשב דלוק. אריזת אותה סביבה בדיוק כדי שתירוץ זהה בכל מקום היא Docker, השיעור הבא. השתמשו ב־Actions כשהקוד כבר חי ב־GitHub והמשימה תקופתית או דמוית בדיקה; משימה שצריכה את הקבצים המקומיים או החומרה שלכם שייכת למחשב שלכם במקום."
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
        run: python3 report.py`,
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
      { en: "Trace a scheduled run: at 04:30 UTC the schedule trigger starts the report job on a fresh Ubuntu machine, checkout copies your code in, setup-python installs Python 3.12, pip installs the requirements, pytest runs and must pass or the job stops, then report.py runs with the two secrets injected as environment variables. The gh output shows that finished run with status ok.", he: "מעקב אחרי הרצה מתוזמנת: ב־04:30 UTC טריגר התזמון מפעיל את job הדוח על מכונת Ubuntu טרייה, checkout מעתיק את הקוד שלכם פנימה, setup-python מתקין Python 3.12, pip מתקין את הדרישות, pytest רץ וחייב לעבור או שה־job עוצר, ואז report.py רץ עם שני הסודות מוזרקים כמשתני סביבה. פלט ה־gh מראה את ההרצה הגמורה הזו עם סטטוס ok." },
    ]
  },
  {
    id: "docker-for-automations",
    title: { en: "Docker: pin the whole environment in an image", he: "Docker: לקבע את כל הסביבה ב־image" },
    level: "expert",
    description: {
      en: "Environment drift is the slow divergence between machines: your laptop has Python 3.12 and one library version, the server has 3.10 and another, and the script works in one place and fails in the other for reasons invisible in the code. Docker solves this by packaging the environment itself. A Dockerfile is a recipe listing steps: start from a base image, a ready-made filesystem with an operating system and Python, copy your dependency list, install it, copy your code, and declare the command to run. Building the recipe produces an image, an immutable snapshot of that whole filesystem. Running an image creates a container, an isolated process using that filesystem, which behaves identically on your laptop, a server and CI because it carries its environment with it. Copying requirements.txt and installing before copying the code is deliberate layering: Docker caches each step as a layer, so changing your code does not reinstall every package. Secrets stay outside the image, passed at run time with --env-file, because an image gets shared and anything baked into it leaks, the same rule as code. Use Docker when an automation must run identically in several places or depends on exact versions; for a personal script on one machine, a venv is lighter and enough.",
      he: "סחף סביבה הוא ההתרחקות האיטית בין מחשבים: במחשב הנייד שלכם יש Python 3.12 וגרסת ספרייה אחת, בשרת יש 3.10 ואחרת, והסקריפט עובד במקום אחד ונכשל בשני מסיבות בלתי נראות בקוד. Docker פותר זאת באריזת הסביבה עצמה. Dockerfile הוא מתכון שמציין שלבים: להתחיל מ־image בסיס, מערכת קבצים מוכנה עם מערכת הפעלה ו־Python, להעתיק את רשימת התלויות, להתקין אותה, להעתיק את הקוד, ולהצהיר על הפקודה להרצה. בניית המתכון מייצרת image, תמונת מצב בלתי משתנה של כל מערכת הקבצים הזו. הרצת image יוצרת קונטיינר, תהליך מבודד שמשתמש במערכת הקבצים הזו, שמתנהג זהה במחשב הנייד, בשרת וב־CI כי הוא נושא את סביבתו איתו. העתקת requirements.txt והתקנה לפני העתקת הקוד היא שכבות מכוונות: Docker שומר כל שלב במטמון כשכבה, כך ששינוי הקוד לא מתקין מחדש כל חבילה. סודות נשארים מחוץ ל־image, מועברים בזמן ריצה עם ‎--env-file, כי image משותף וכל מה שנאפה לתוכו דולף, אותו כלל כמו בקוד. השתמשו ב־Docker כשאוטומציה חייבת לרוץ זהה בכמה מקומות או תלויה בגרסאות מדויקות; לסקריפט אישי במחשב אחד, venv קל יותר ומספיק."
    },
    language: "Bash",
    code: `# Dockerfile
#   FROM python:3.12-slim
#   WORKDIR /app
#   COPY requirements.txt .
#   RUN pip install --no-cache-dir -r requirements.txt
#   COPY . .
#   CMD ["python3", "report.py"]

# Build the image once, run it identically anywhere:
docker build -t daily-report .
docker run --env-file .env daily-report
docker images          # list built images
docker ps -a           # list containers, including finished ones`,
    output: `$ docker build -t daily-report .
[+] Building 12.4s (9/9) FINISHED
 => naming to docker.io/library/daily-report:latest
$ docker run --env-file .env daily-report
Daily report sent`,
    exercise: {
      en: "Write a Dockerfile for a script of yours, build the image, run it with an env file, and confirm it behaves the same as running the script directly. Change one line of code and rebuild, noting which layers were cached.",
      he: "כתבו Dockerfile לסקריפט שלכם, בנו את ה־image, הריצו אותו עם קובץ env, ואמתו שהוא מתנהג כמו הרצת הסקריפט ישירות. שנו שורת קוד אחת ובנו מחדש, תוך ציון אילו שכבות היו במטמון."
    },
    steps: [
      { en: "Line 2: FROM python:3.12-slim starts from an official slim image with Python 3.12 pinned. Every build everywhere starts from this exact base, which is the point.", he: "שורה 2: הפקודה FROM python:3.12-slim מתחילה מ־image רשמי רזה עם Python 3.12 מקובע. כל בנייה בכל מקום מתחילה מאותו בסיס בדיוק, וזו הנקודה." },
      { en: "Lines 3-5: WORKDIR sets /app as the working folder, then requirements are copied and installed before the code. Because Docker caches layers, code changes later skip the slow install layer.", he: "שורות 3 עד 5: הפקודה WORKDIR קובעת את /app כתיקיית העבודה, ואז הדרישות מועתקות ומותקנות לפני הקוד. מכיוון ש־Docker שומר שכבות במטמון, שינויי קוד מאוחרים מדלגים על שכבת ההתקנה האיטית." },
      { en: "Lines 6-7: COPY . . brings in your code, and CMD declares the default command a container runs. The list form runs python directly without a shell in between.", he: "שורות 6 עד 7: הפקודה COPY . . מכניסה את הקוד שלכם, ו־CMD מצהיר על פקודת ברירת המחדל שקונטיינר מריץ. צורת הרשימה מריצה את python ישירות בלי shell באמצע." },
      { en: "Line 10: docker build -t daily-report . executes the recipe and tags the resulting image with a name. The dot is the build context, the folder whose files COPY may use.", he: "שורה 10: הפקודה docker build -t daily-report . מבצעת את המתכון ומתייגת את ה־image המתקבל בשם. הנקודה היא הקשר הבנייה, התיקייה שהקבצים שלה מותרים ל־COPY." },
      { en: "Line 11: docker run starts a container from the image, injecting secrets from .env at run time. The image itself contains no secrets and is safe to share.", he: "שורה 11: הפקודה docker run מפעילה קונטיינר מה־image, ומזריקה סודות מ־.env בזמן ריצה. ה־image עצמו לא מכיל סודות ובטוח לשיתוף." },
      { en: "Trace a rebuild: after editing report.py, docker build reuses the cached base, requirements copy and install layers, re-runs only COPY . . and finishes in seconds, and the new container runs the updated code in the identical environment.", he: "עקבו אחרי בנייה מחדש: אחרי עריכת report.py, הפקודה docker build משתמשת שוב בשכבות הבסיס, העתקת הדרישות וההתקנה שבמטמון, מריצה מחדש רק COPY . . ומסיימת בשניות, והקונטיינר החדש מריץ את הקוד המעודכן בסביבה הזהה." },
    ]
  }
];

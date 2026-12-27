import type { TrackLesson } from "./track";

export const craftTrack: TrackLesson[] = [
  {
    id: "clean-code-names-small-functions",
    title: { en: "Clean code 1: names that explain, constants instead of magic numbers", he: "קוד נקי 1: שמות שמסבירים, קבועים במקום מספרי קסם" },
    level: "intermediate",
    description: {
      en: "What it is: clean code here means code a reader can understand without reverse-engineering it. This lesson is one technique only: names. A good name answers what a thing is or does: total_price, price, quantity, is_member explain themselves. A magic number is a bare number in code whose meaning is unexplained, like 0.9, 200, 20, 1.17; a named constant gives that number a name and one home, like VAT_RATE = 0.17. Why it exists: code is read far more often than it is written, and the next reader is often you in three months, debugging at night. Without good names / the normal way: calc(a, b, c) forces the reader to decode the whole function to learn that a is price, b is quantity, c is membership, 0.9 is a member discount, 200 is a free-shipping threshold, 20 is a shipping fee and 1.17 is VAT. Worse, when VAT changes, you must hunt every 1.17 in the codebase and guess which ones are tax and which are coincidence. Key terms before the code: a parameter is an input name in the function definition; a constant here is a variable written in CAPITAL letters by convention, meaning do not change it during the run; VAT is value added tax, a percentage added to the price; refactoring means changing structure without changing behavior, and the identical output at the end proves this rename was a refactoring, not a rewrite. How it works: (1) name the function by its result, total_price; (2) name parameters by meaning, and booleans as questions, is_member; (3) name the running value by its role, amount; (4) lift every business number into a named constant at the top with a short comment; (5) write formulas from the names, amount * (1 + VAT_RATE), so the rule reads aloud. Use it when: always, but especially for business rules, thresholds and rates that change over time. Not when: do not name obvious loop counters or tiny local values with long ceremonial names, and do not create a constant for a number used once whose meaning is already clear from context, like round(x, 2). The next lesson takes the same code and splits it into small functions. In the code below: the before function and the renamed after function compute identical results for identical inputs.",
      he: "מה זה: קוד נקי כאן פירושו קוד שקורא יכול להבין בלי לשחזר אותו לאחור. השיעור הזה הוא טכניקה אחת בלבד: שמות. שם טוב עונה מה הדבר הוא או עושה: total_price, price, quantity, is_member מסבירים את עצמם. מספר קסם הוא מספר חשוף בקוד שהמשמעות שלו לא מוסברת, כמו 0.9, 200, 20, 1.17; קבוע עם שם נותן למספר הזה שם ובית אחד, כמו VAT_RATE = 0.17. למה זה קיים: קוד נקרא הרבה יותר פעמים משהוא נכתב, והקורא הבא לרוב הוא אתם בעוד שלושה חודשים, מדבגים בלילה. בלי שמות טובים / בדרך הרגילה: calc(a, b, c) מכריח את הקורא לפענח את כל הפונקציה כדי ללמוד ש-a הוא מחיר, b הוא כמות, c הוא חברות, 0.9 הוא הנחת חבר, 200 הוא סף משלוח חינם, 20 הוא דמי משלוח ו-1.17 הוא מע\"מ. גרוע מכך, כשהמע\"מ משתנה, חייבים לצוד כל 1.17 בקוד ולנחש אילו מהם מס ואילו מקריות. מושגים לפני הקוד: פרמטר הוא שם קלט בהגדרת הפונקציה; קבוע כאן הוא משתנה שנכתב באותיות גדולות לפי מוסכמה, כלומר לא משנים אותו במהלך הריצה; מע\"מ הוא מס ערך מוסף, אחוז שמתווסף למחיר; refactoring פירושו שינוי מבנה בלי שינוי התנהגות, והפלט הזהה בסוף מוכיח ששינוי השם הזה היה refactoring, לא שכתוב. איך זה עובד: (1) נותנים לפונקציה שם לפי התוצאה שלה, total_price; (2) נותנים לפרמטרים שמות לפי משמעות, ולבוליאנים כשאלות, is_member; (3) נותנים לערך הרץ שם לפי תפקידו, amount; (4) מרימים כל מספר עסקי לקבוע עם שם למעלה עם הערה קצרה; (5) כותבים נוסחאות מהשמות, amount * (1 + VAT_RATE), כך שהכלל נקרא בקול. מתי כן: תמיד, אבל במיוחד לכללי עסק, ספים ושיעורים שמשתנים לאורך זמן. מתי לא: לא נותנים למוני לולאה מובנים או לערכים מקומיים קטנים שמות טקסיים ארוכים, ולא יוצרים קבוע למספר שמשמש פעם אחת והמשמעות שלו כבר ברורה מההקשר, כמו round(x, 2). השיעור הבא לוקח את אותו קוד ומפצל אותו לפונקציות קטנות. בקוד למטה: פונקציית הלפני ופונקציית האחרי עם השמות החדשים מחשבות תוצאות זהות לקלטים זהים."
    },
    language: "Python",
    code: `# ---------- BEFORE: cryptic names and magic numbers.
def calc(a, b, c):
    x = a * b
    if c:
        x = x * 0.9
    if x <= 200:
        x = x + 20
    return round(x * 1.17, 2)


# ---------- AFTER: same one function, names say what, constants say why.
VAT_RATE = 0.17               # 17% value added tax
MEMBER_DISCOUNT_RATE = 0.10   # members pay 10% less
FREE_SHIPPING_THRESHOLD = 200 # orders above this ship free
SHIPPING_FEE = 20


def total_price(price, quantity, is_member):
    amount = price * quantity
    if is_member:
        amount = amount * (1 - MEMBER_DISCOUNT_RATE)
    if amount <= FREE_SHIPPING_THRESHOLD:
        amount = amount + SHIPPING_FEE
    return round(amount * (1 + VAT_RATE), 2)


# Same inputs, same results. Only the readability changed.
print("before:", calc(50, 3, True), calc(80, 4, False))
print("after: ", total_price(50, 3, True), total_price(80, 4, False))`,
    output: `before: 181.35 374.4
after:  181.35 374.4`,
    exercise: {
      en: "Take a function you wrote recently. Rename every parameter and variable so a stranger understands it without comments, and extract every unexplained number into a named constant. Run before and after with the same inputs and prove the results are identical.",
      he: "קחו פונקציה שכתבתם לאחרונה. שנו שם לכל פרמטר ומשתנה כך שזר יבין אותו בלי הערות, וחלצו כל מספר לא מוסבר לקבוע עם שם. הריצו לפני ואחרי עם אותם קלטים והוכיחו שהתוצאות זהות."
    },
    steps: [
      { en: "Line 1: a comment announcing the before version: cryptic names and magic numbers. It warns the reader that this half is the problem, not the model to copy.", he: "שורה 1: הערה שמציגה את גרסת הלפני: שמות סתומים ומספרי קסם. היא מזהירה את הקורא שהחצי הזה הוא הבעיה, לא הדגם להעתקה." },
      { en: "Line 2: def calc(a, b, c) defines the before function. calc does not say what is calculated, and a, b, c do not say price, quantity, membership; the reader must decode the body to learn the inputs.", he: "שורה 2: def calc(a, b, c) מגדיר את פונקציית הלפני. calc לא אומר מה מחושב, ו-a, b, c לא אומרים מחיר, כמות, חברות; הקורא חייב לפענח את הגוף כדי ללמוד את הקלטים." },
      { en: "Line 3: x = a * b multiplies the first two inputs into x. Only later lines hint this is a subtotal; x itself carries no meaning, so every use must be re-derived.", he: "שורה 3: x = a * b מכפיל את שני הקלטים הראשונים לתוך x. רק שורות מאוחרות רומזות שזה סכום ביניים; x עצמו לא נושא משמעות, ולכן כל שימוש חייב להיגזר מחדש." },
      { en: "Lines 4-5: if c, multiply x by 0.9. The reader must guess c is a member flag and 0.9 means 10 percent off; neither fact is written anywhere.", he: "שורות 4-5: אם c, מכפילים את x ב-0.9. הקורא חייב לנחש ש-c הוא דגל חבר ו-0.9 פירושו 10 אחוז הנחה; אף עובדה לא כתובה בשום מקום." },
      { en: "Lines 6-7: if x is at most 200, add 20. Again guessing: 200 is probably a free-shipping threshold and 20 a shipping fee, but a typo would look identical.", he: "שורות 6-7: אם x לכל היותר 200, מוסיפים 20. שוב ניחוש: 200 הוא כנראה סף משלוח חינם ו-20 דמי משלוח, אבל שגיאת הקלדה הייתה נראית זהה." },
      { en: "Line 8: return round(x * 1.17, 2) adds 17 percent and rounds to 2 decimals. 1.17 hides VAT; if the rate changes, every 1.17 in the codebase must be found and judged.", he: "שורה 8: return round(x * 1.17, 2) מוסיף 17 אחוז ומעגל ל-2 ספרות עשרוניות. 1.17 מסתיר מע\"מ; אם השיעור משתנה, כל 1.17 בקוד חייב להימצא ולהישפט." },
      { en: "Line 11: a comment announcing the after version: same one function, names say what, constants say why. Splitting into small functions is deliberately left to the next lesson.", he: "שורה 11: הערה שמציגה את גרסת האחרי: אותה פונקציה אחת, שמות אומרים מה, קבועים אומרים למה. פיצול לפונקציות קטנות נשאר בכוונה לשיעור הבא." },
      { en: "Line 12: VAT_RATE = 0.17 names the tax rate once, with a comment. Capital letters signal constant by convention; a rate change now edits this one line.", he: "שורה 12: VAT_RATE = 0.17 נותן שם לשיעור המס פעם אחת, עם הערה. אותיות גדולות מסמנות קבוע לפי מוסכמה; שינוי שיעור עכשיו עורך את השורה האחת הזו." },
      { en: "Line 13: MEMBER_DISCOUNT_RATE = 0.10 states the discount as a rate, 10 percent, instead of the multiplier 0.9. The formula at line 21 will show how it is applied.", he: "שורה 13: MEMBER_DISCOUNT_RATE = 0.10 מציג את ההנחה כשיעור, 10 אחוז, במקום המכפיל 0.9. הנוסחה בשורה 21 תראה איך היא מיושמת." },
      { en: "Line 14: FREE_SHIPPING_THRESHOLD = 200 names the threshold and its direction in the comment: orders above this ship free. The comparison at line 22 now reads as a business rule.", he: "שורה 14: FREE_SHIPPING_THRESHOLD = 200 נותן שם לסף ולכיוונו בהערה: הזמנות מעל זה נשלחות חינם. ההשוואה בשורה 22 נקראת עכשיו ככלל עסקי." },
      { en: "Line 15: SHIPPING_FEE = 20 names the fee added below the threshold. Together lines 12 to 15 are the whole price policy in one readable block.", he: "שורה 15: SHIPPING_FEE = 20 נותן שם לעמלה שמתווספת מתחת לסף. יחד שורות 12 עד 15 הן כל מדיניות המחיר בבלוק קריא אחד." },
      { en: "Line 18: def total_price(price, quantity, is_member) renames function and parameters. A caller reading total_price(50, 3, True) still benefits, and inside, every name explains itself; is_member as a question makes the if at line 20 read naturally.", he: "שורה 18: def total_price(price, quantity, is_member) משנה שם לפונקציה ולפרמטרים. קורא שקורא total_price(50, 3, True) עדיין מרוויח, ובפנים, כל שם מסביר את עצמו; is_member כשאלה הופך את ה-if בשורה 20 לקריא באופן טבעי." },
      { en: "Line 19: amount = price * quantity, the subtotal, named amount because it will change through discount, shipping and tax. The formula needs no comment; the names are the comment.", he: "שורה 19: amount = price * quantity, סכום הביניים, נקרא amount כי הוא ישתנה דרך הנחה, משלוח ומס. הנוסחה לא צריכה הערה; השמות הם ההערה." },
      { en: "Lines 20-21: if is_member, amount is multiplied by 1 minus MEMBER_DISCOUNT_RATE, that is 0.9, but now the reason is written in the code. Non-members skip this and keep the full amount.", he: "שורות 20-21: אם is_member, amount מוכפל ב-1 פחות MEMBER_DISCOUNT_RATE, כלומר 0.9, אבל עכשיו הסיבה כתובה בקוד. לא חברים מדלגים על זה ושומרים את הסכום המלא." },
      { en: "Lines 22-23: if amount is at most FREE_SHIPPING_THRESHOLD, add SHIPPING_FEE. Compare line 6 to 7: same arithmetic, but a reader can verify the rule against the business policy without guessing.", he: "שורות 22-23: אם amount לכל היותר FREE_SHIPPING_THRESHOLD, מוסיפים SHIPPING_FEE. השוו לשורות 6 עד 7: אותו חשבון, אבל קורא יכול לאמת את הכלל מול מדיניות העסק בלי לנחש." },
      { en: "Line 24: return round(amount * (1 + VAT_RATE), 2) adds tax by name and rounds to cents. The 2 stays a bare number because round to 2 decimals is clear from context; not every number is magic.", he: "שורה 24: return round(amount * (1 + VAT_RATE), 2) מוסיף מס לפי שם ומעגל לאגורות. ה-2 נשאר מספר חשוף כי עיגול ל-2 ספרות עשרוניות ברור מההקשר; לא כל מספר הוא קסם." },
      { en: "Line 27: a comment stating the proof obligation: same inputs, same results, only readability changed. Without this check, renaming could silently change behavior.", he: "שורה 27: הערה שמציגה את חובת ההוכחה: אותם קלטים, אותן תוצאות, רק הקריאות השתנתה. בלי הבדיקה הזו, שינוי שם יכול לשנות התנהגות בשקט." },
      { en: "Line 28: prints before results for two cases: member buying 3 at 50, and non-member buying 4 at 80. Two cases cover both branches of the member if.", he: "שורה 28: מדפיסה תוצאות לפני לשני מקרים: חבר קונה 3 ב-50, ולא חבר קונה 4 ב-80. שני מקרים מכסים את שני ענפי ה-if של החבר." },
      { en: "Line 29: prints after results for the identical inputs. Matching numbers, 181.35 and 374.4, prove the rename preserved behavior; that check, ideally automated, separates refactoring from rewriting.", he: "שורה 29: מדפיסה תוצאות אחרי לאותם קלטים בדיוק. מספרים תואמים, 181.35 ו-374.4, מוכיחים ששינוי השם שמר התנהגות; הבדיקה הזו, עדיף אוטומטית, מפרידה בין refactoring לשכתוב." },
      { en: "Lines 18-29, short trace: total_price(50, 3, True): amount 150, member discount to 135, at most 200 so shipping makes 155, VAT makes 181.35. total_price(80, 4, False): amount 320, no discount, above threshold no shipping, VAT 374.4. Identical to calc.", he: "שורות 18-29, מעקב קצר: total_price(50, 3, True): amount שווה 150, הנחת חבר ל-135, לכל היותר 200 ולכן משלוח הופך ל-155, מע\"מ הופך ל-181.35. total_price(80, 4, False): amount שווה 320, אין הנחה, מעל הסף אין משלוח, מע\"מ 374.4. זהה ל-calc." },
    ]
  },
  {
    id: "clean-code-small-functions-refactoring",
    title: { en: "Clean code 2: small functions, one job each", he: "קוד נקי 2: פונקציות קטנות, תפקיד אחד לכל אחת" },
    level: "intermediate",
    description: {
      en: "What it is: a small function does one job, has one reason to change, and can be understood and tested alone. This lesson takes the renamed total_price from the previous lesson, which still did four jobs in one body: subtotal, discount, shipping, tax, and splits each job into its own function. Why it exists: when everything is one function, a bug in shipping can hide inside discount logic, testing one rule requires setting up all rules, and reusing one rule elsewhere means copying lines. Key terms before the code: refactoring is changing structure without changing behavior, proven by identical results; an early return handles the simple case first and returns immediately, keeping the main path flat instead of nested; composition means building the result by passing a value through small functions in order, each transforming it once. How it works: (1) each rule becomes a function named by its job, subtotal, apply_member_discount, add_shipping, add_vat; (2) each takes only the values it needs and returns the new amount; (3) total_price becomes a readable recipe: amount flows through the steps in business order; (4) each step can be tested alone, for example add_shipping(150) adds the fee and add_shipping(300) does not. Without splitting / the normal way: the previous lesson version was already readable, and for four lines that may honestly be enough; splitting pays when rules grow, repeat elsewhere, or need individual tests. The opposite trap is real: dozens of one-line functions with vague names just move confusion around, and splitting so far that reading means jumping between ten files is ceremony, not design. Use small functions when: a step has a name in the business language, is tested or reused separately, or changes for its own reasons. Not when: the step is trivial, used once, and naming it adds a jump without adding meaning. In the code below: four one-job functions, a composing total_price, and a direct test of add_shipping alone.",
      he: "מה זה: פונקציה קטנה עושה תפקיד אחד, יש לה סיבה אחת להשתנות, ואפשר להבין ולבדוק אותה לבד. השיעור הזה לוקח את total_price עם השמות מהשיעור הקודם, שעדיין עשה ארבעה תפקידים בגוף אחד: סכום ביניים, הנחה, משלוח, מס, ומפצל כל תפקיד לפונקציה משלו. למה זה קיים: כשהכול פונקציה אחת, באג במשלוח יכול להתחבא בתוך לוגיקת הנחה, בדיקת כלל אחד דורשת הכנת כל הכללים, ושימוש חוזר בכלל אחד במקום אחר פירושו העתקת שורות. מושגים לפני הקוד: refactoring הוא שינוי מבנה בלי שינוי התנהגות, מוכח בתוצאות זהות; return מוקדם מטפל במקרה הפשוט קודם ומחזיר מיד, ושומר את המסלול הראשי שטוח במקום מקונן; הרכבה (composition) פירושה בניית התוצאה על ידי העברת ערך דרך פונקציות קטנות לפי הסדר, כל אחת משנה אותו פעם אחת. איך זה עובד: (1) כל כלל הופך לפונקציה עם שם לפי תפקידו, subtotal, apply_member_discount, add_shipping, add_vat; (2) כל אחת לוקחת רק את הערכים שהיא צריכה ומחזירה את הסכום החדש; (3) total_price הופך למתכון קריא: amount זורם דרך הצעדים בסדר העסקי; (4) כל צעד ניתן לבדיקה לבד, למשל add_shipping(150) מוסיף את העמלה ו-add_shipping(300) לא. בלי פיצול / בדרך הרגילה: גרסת השיעור הקודם כבר הייתה קריאה, ולארבע שורות זה אולי באמת מספיק; פיצול משתלם כשכללים גדלים, חוזרים במקום אחר, או צריכים בדיקות נפרדות. המלכודת ההפוכה אמיתית: עשרות פונקציות של שורה אחת עם שמות מעורפלים רק מעבירות בלבול ממקום למקום, ופיצול רחוק כל כך שקריאה פירושה קפיצה בין עשרה קבצים הוא טקס, לא תכנון. מתי כן פונקציות קטנות: כשיש לצעד שם בשפת העסק, הוא נבדק או מנוצל שוב בנפרד, או משתנה מסיבות משלו. מתי לא: כשהצעד טריוויאלי, משמש פעם אחת, ומתן שם לו מוסיף קפיצה בלי להוסיף משמעות. בקוד למטה: ארבע פונקציות של תפקיד אחד, total_price מרכיב, ובדיקה ישירה של add_shipping לבד."
    },
    language: "Python",
    code: `# Same rules and constants as the previous lesson, now split so each
# function does one job and can be tested alone.
VAT_RATE = 0.17
MEMBER_DISCOUNT_RATE = 0.10
FREE_SHIPPING_THRESHOLD = 200
SHIPPING_FEE = 20


def subtotal(price, quantity):
    return price * quantity


def apply_member_discount(amount, is_member):
    if not is_member:
        return amount
    return amount * (1 - MEMBER_DISCOUNT_RATE)


def add_shipping(amount):
    if amount > FREE_SHIPPING_THRESHOLD:
        return amount
    return amount + SHIPPING_FEE


def add_vat(amount):
    return amount * (1 + VAT_RATE)


def total_price(price, quantity, is_member):
    # Reads like a sentence: each step is named, the order is obvious.
    amount = subtotal(price, quantity)
    amount = apply_member_discount(amount, is_member)
    amount = add_shipping(amount)
    return round(add_vat(amount), 2)


print("member:    ", total_price(50, 3, True))
print("non-member:", total_price(80, 4, False))
print("shipping check:", add_shipping(150), add_shipping(300))`,
    output: `member:     181.35
non-member: 374.4
shipping check: 170 300`,
    exercise: {
      en: "Split one function you wrote into steps with one job each, keeping names from the previous lesson. Test each small function alone with one normal and one edge input, then prove the combined result matches the original for the same inputs.",
      he: "פצלו פונקציה שכתבתם לצעדים עם תפקיד אחד לכל אחד, תוך שמירת השמות מהשיעור הקודם. בדקו כל פונקציה קטנה לבד עם קלט רגיל אחד וקלט קצה אחד, ואז הוכיחו שהתוצאה המשולבת תואמת את המקור לאותם קלטים."
    },
    steps: [
      { en: "Lines 1-2: comments connecting to the previous lesson: same rules and constants, now split so each function does one job and can be tested alone. Behavior must not change; only structure does.", he: "שורות 1-2: הערות שמחברות לשיעור הקודם: אותם כללים וקבועים, עכשיו מפוצלים כך שכל פונקציה עושה תפקיד אחד וניתנת לבדיקה לבד. ההתנהגות אסור שתשתנה; רק המבנה." },
      { en: "Lines 3-6: the four named constants from the previous lesson, unchanged: VAT rate, discount rate, free-shipping threshold, shipping fee. Small functions below read them instead of receiving them as parameters.", he: "שורות 3-6: ארבעת הקבועים עם השמות מהשיעור הקודם, ללא שינוי: שיעור מע\"מ, שיעור הנחה, סף משלוח חינם, דמי משלוח. הפונקציות הקטנות למטה קוראות אותם במקום לקבל אותם כפרמטרים." },
      { en: "Lines 9-10: subtotal(price, quantity) does exactly one job, multiply, and returns it. Trivial alone, but its name lets total_price read as steps instead of arithmetic.", he: "שורות 9-10: subtotal(price, quantity) עושה בדיוק תפקיד אחד, כפל, ומחזיר אותו. טריוויאלי לבד, אבל השם שלו מאפשר ל-total_price להיקרא כצעדים במקום כחשבון." },
      { en: "Line 13: apply_member_discount(amount, is_member) owns the discount rule only. If discount policy changes, this is the one function to open.", he: "שורה 13: apply_member_discount(amount, is_member) מחזיק את כלל ההנחה בלבד. אם מדיניות ההנחה משתנה, זו הפונקציה האחת לפתוח." },
      { en: "Lines 14-15: early return: if not a member, return amount unchanged immediately. Handling the simple case first keeps the discount formula un-nested and obvious.", he: "שורות 14-15: return מוקדם: אם לא חבר, מחזירים amount ללא שינוי מיד. טיפול במקרה הפשוט קודם שומר את נוסחת ההנחה לא מקוננת ומובנת מאליה." },
      { en: "Line 16: members reach here and get amount times 1 minus the discount rate. One formula, one place, testable with amount 100 and is_member True expecting 90.", he: "שורה 16: חברים מגיעים לכאן ומקבלים amount כפול 1 פחות שיעור ההנחה. נוסחה אחת, מקום אחד, ניתנת לבדיקה עם amount שווה 100 ו-is_member שווה True בציפייה ל-90." },
      { en: "Line 19: add_shipping(amount) owns the shipping rule only. It needs no price, quantity or membership; small input surface means simple tests.", he: "שורה 19: add_shipping(amount) מחזיק את כלל המשלוח בלבד. הוא לא צריך מחיר, כמות או חברות; משטח קלט קטן פירושו בדיקות פשוטות." },
      { en: "Lines 20-21: early return again: above the threshold, return amount unchanged, free shipping. The threshold comparison is written once, here.", he: "שורות 20-21: שוב return מוקדם: מעל הסף, מחזירים amount ללא שינוי, משלוח חינם. השוואת הסף כתובה פעם אחת, כאן." },
      { en: "Line 22: at or below the threshold, return amount plus SHIPPING_FEE. Note the boundary: exactly 200 pays shipping, because free is above 200; a test should pin that edge.", he: "שורה 22: בסף או מתחתיו, מחזירים amount בתוספת SHIPPING_FEE. שימו לב לגבול: בדיוק 200 משלם משלוח, כי חינם הוא מעל 200; בדיקה צריכה לקבע את הקצה הזה." },
      { en: "Lines 25-26: add_vat(amount) owns the tax rule: amount times 1 plus VAT_RATE. When the rate changes, the constant changes; when tax logic changes, this function changes; neither touches discount or shipping.", he: "שורות 25-26: add_vat(amount) מחזיק את כלל המס: amount כפול 1 בתוספת VAT_RATE. כשהשיעור משתנה, הקבוע משתנה; כשליוגיקת המס משתנה, הפונקציה הזו משתנה; אף אחד לא נוגע בהנחה או במשלוח." },
      { en: "Line 29: total_price keeps the same signature as the previous lesson, so callers do not change. Refactoring inside must not break the outside contract.", he: "שורה 29: total_price שומר את אותה חתימה כמו בשיעור הקודם, כך שקוראים לא משתנים. refactoring בפנים אסור שישבור את החוזה החיצוני." },
      { en: "Line 30: a comment: reads like a sentence, each step named, order obvious. The next four lines are that sentence; if order were wrong, for example tax before discount, it would be visible here.", he: "שורה 30: הערה: נקרא כמו משפט, כל צעד עם שם, הסדר מובן מאליו. ארבע השורות הבאות הן המשפט הזה; אם הסדר היה שגוי, למשל מס לפני הנחה, זה היה נראה כאן." },
      { en: "Line 31: amount starts as subtotal(price, quantity). The value entering the pipeline is named amount and will be transformed step by step.", he: "שורה 31: amount מתחיל כ-subtotal(price, quantity). הערך שנכנס לצינור נקרא amount וישונה צעד אחר צעד." },
      { en: "Line 32: amount passes through apply_member_discount with is_member. Discount before shipping matters: a discounted amount can fall below the free-shipping threshold, as the trace shows.", he: "שורה 32: amount עובר דרך apply_member_discount עם is_member. הנחה לפני משלוח חשובה: סכום מונחה יכול ליפול מתחת לסף משלוח חינם, כפי שהמעקב מציג." },
      { en: "Line 33: amount passes through add_shipping. Only the current amount is needed; the function decides fee or free by the threshold rule it owns.", he: "שורה 33: amount עובר דרך add_shipping. צריך רק את הסכום הנוכחי; הפונקציה מחליטה עמלה או חינם לפי כלל הסף שבבעלותה." },
      { en: "Line 34: return round(add_vat(amount), 2): tax is applied last, then rounded to cents for the caller. Same final formula as the previous lesson, now composed.", he: "שורה 34: return round(add_vat(amount), 2): מס מיושם אחרון, ואז מעוגל לאגורות עבור הקורא. אותה נוסחה סופית כמו בשיעור הקודם, עכשיו מורכבת." },
      { en: "Line 37: prints member total for 50, 3, True: 181.35, identical to both previous versions. That identity is the refactoring proof.", he: "שורה 37: מדפיסה סכום חבר עבור 50, 3, True: 181.35, זהה לשתי הגרסאות הקודמות. הזהות הזו היא הוכחת ה-refactoring." },
      { en: "Line 38: prints non-member total for 80, 4, False: 374.4, also identical. Both branches preserved through the split.", he: "שורה 38: מדפיסה סכום לא חבר עבור 80, 4, False: 374.4, גם זהה. שני הענפים נשמרו דרך הפיצול." },
      { en: "Line 39: tests add_shipping alone: 150 becomes 170 with fee, 300 stays 300 free. This direct check was impossible before without running the whole price calculation.", he: "שורה 39: בודקת את add_shipping לבד: 150 הופך ל-170 עם עמלה, 300 נשאר 300 חינם. הבדיקה הישירה הזו הייתה בלתי אפשרית קודם בלי להריץ את כל חישוב המחיר." },
      { en: "Lines 29-39, short trace: member amount flows 150 subtotal, 135 after discount, 155 after shipping, 181.35 after VAT. Non-member flows 320, 320, 320, 374.4. add_shipping alone: 150 to 170, 300 to 300.", he: "שורות 29-39, מעקב קצר: סכום חבר זורם 150 סכום ביניים, 135 אחרי הנחה, 155 אחרי משלוח, 181.35 אחרי מע\"מ. לא חבר זורם 320, 320, 320, 374.4. add_shipping לבד: 150 ל-170, 300 ל-300." },
    ]
  },
  {
    id: "solid-principles",
    title: { en: "SOLID 1: Single Responsibility, Open/Closed, Liskov Substitution", he: "SOLID 1: אחריות יחידה, פתוח/סגור, עקרון ההחלפה של ליסקוב" },
    level: "advanced",
    description: {
      en: "What it is: SOLID is five design principles for object-oriented code, code organized as classes and objects, that keep it flexible when requirements change, which they always do. This lesson covers three of the five; the next lesson covers the other two, Interface Segregation and Dependency Inversion. Why they exist: without them, every change touches working code, and touching working code is how old bugs return. Key terms before the code: a class is a blueprint, an object is one instance built from it; an interface is a contract listing methods a class promises to provide; implements means a class signs that contract; a contract here also includes behavior promises, like area() returns a non-negative number. Principle S, Single Responsibility: a class should have one reason to change, so Invoice holds the amount and InvoicePrinter formats it; a new print layout changes one class, a new tax rule changes the other, never both. Principle O, Open/Closed: code should be open for extension but closed for modification; adding a Triangle means writing a new class, not editing a working total loop and risking old bugs. Principle L, Liskov Substitution: any subclass or implementation must honor the contract of its parent or interface, so callers can trust every Shape to return a sane area; a shape returning -1 or throwing unexpectedly breaks callers that trusted the contract, even if it compiles. How it works together: the total loop talks only to the Shape interface, never to Circle or Rectangle directly, so new shapes join by implementing area(), and Liskov is the promise that makes that trust safe. Without these / the normal way: one Invoice class that calculates, prints, saves and emails changes for four reasons; a total function with if circle, else if rectangle grows with every shape and must be retested each time. Use them when: code will live, grow and be changed by more than one person or over more than one month. Not when: five interfaces for a ten-line script is ceremony, not design; apply SOLID where change actually hurts. In the code below: Invoice and InvoicePrinter show S, Circle and Rectangle behind Shape show O and L, and the loop sums areas without knowing concrete classes.",
      he: "מה זה: SOLID הם חמישה עקרונות תכנון לקוד מונחה עצמים, קוד שמאורגן כמחלקות ואובייקטים, ששומרים אותו גמיש כשהדרישות משתנות, והן תמיד משתנות. השיעור הזה מכסה שלושה מהחמישה; השיעור הבא מכסה את השניים האחרים, הפרדת ממשקים והיפוך תלויות. למה הם קיימים: בלעדיהם, כל שינוי נוגע בקוד עובד, ונגיעה בקוד עובד היא איך באגים ישנים חוזרים. מושגים לפני הקוד: מחלקה היא שרטוט, אובייקט הוא מופע אחד שנבנה ממנה; ממשק (interface) הוא חוזה שרושם מתודות שמחלקה מבטיחה לספק; implements פירושו שמחלקה חותמת על החוזה הזה; חוזה כאן כולל גם הבטחות התנהגות, כמו area() מחזיר מספר לא שלילי. עקרון S, אחריות יחידה: למחלקה צריכה להיות סיבה אחת להשתנות, ולכן Invoice מחזיק את הסכום ו-InvoicePrinter מעצב אותו; פריסת הדפסה חדשה משנה מחלקה אחת, כלל מס חדש משנה את השנייה, אף פעם לא את שתיהן. עקרון O, פתוח/סגור: הקוד צריך להיות פתוח להרחבה אבל סגור לשינוי; הוספת Triangle פירושה כתיבת מחלקה חדשה, לא עריכת לולאת סכום עובדת וסיכון בבאגים ישנים. עקרון L, עקרון ההחלפה של ליסקוב: כל מחלקת בת או מימוש חייב לכבד את החוזה של ההורה או הממשק, כדי שקוראים יוכלו לסמוך על כל Shape שיחזיר שטח הגיוני; צורה שמחזירה -1 או זורקת במפתיע שוברת קוראים שסמכו על החוזה, גם אם היא מתקמפלת. איך זה עובד יחד: לולאת הסכום מדברת רק עם ממשק Shape, אף פעם לא עם Circle או Rectangle ישירות, ולכן צורות חדשות מצטרפות על ידי מימוש area(), וליסקוב הוא ההבטחה שהופכת את האמון הזה לבטוח. בלי אלה / בדרך הרגילה: מחלקת Invoice אחת שמחשבת, מדפיסה, שומרת ושולחת אימייל משתנה מארבע סיבות; פונקציית סכום עם if circle, else if rectangle גדלה עם כל צורה וחייבת להיבדק מחדש בכל פעם. מתי כן: כשקוד יחיה, יגדל וישתנה על ידי יותר מאדם אחד או לאורך יותר מחודש. מתי לא: חמישה ממשקים לסקריפט של עשר שורות זה טקס, לא תכנון; מיישמים SOLID איפה ששינוי באמת כואב. בקוד למטה: Invoice ו-InvoicePrinter מציגים S, Circle ו-Rectangle מאחורי Shape מציגים O ו-L, והלולאה מסכמת שטחים בלי להכיר מחלקות קונקרטיות."
    },
    language: "Java",
    code: `import java.util.List;
import java.util.Locale;

// S - Single Responsibility: Invoice holds data, InvoicePrinter prints it.
//     One reason to change each.
class Invoice {
    private final double amount;
    Invoice(double amount) { this.amount = amount; }
    double amount() { return amount; }
}

class InvoicePrinter {
    void print(Invoice invoice) {
        System.out.printf(Locale.US, "Invoice total: %.2f%n", invoice.amount());
    }
}

// L - Liskov Substitution: every Shape must honor the contract
//     (area() returns a non-negative area), so callers can trust any Shape.
interface Shape {
    double area();
}

// O - Open/Closed: add a new shape by writing a new class,
//     without editing existing, working code.
class Circle implements Shape {
    private final double radius;
    Circle(double radius) { this.radius = radius; }
    public double area() { return Math.PI * radius * radius; }
}

class Rectangle implements Shape {
    private final double width, height;
    Rectangle(double width, double height) {
        this.width = width;
        this.height = height;
    }
    public double area() { return width * height; }
}

public class Main {
    public static void main(String[] args) {
        List<Shape> shapes = List.of(new Circle(2), new Rectangle(3, 4));
        double total = 0;
        for (Shape shape : shapes) {
            total += shape.area();
        }
        System.out.printf(Locale.US, "Total area: %.2f%n", total);

        Invoice invoice = new Invoice(99.9);
        new InvoicePrinter().print(invoice);
    }
}`,
    output: `Total area: 24.57
Invoice total: 99.90`,
    exercise: {
      en: "Add a Triangle class implementing Shape and include it in the list without touching the total loop; that is Open/Closed. Then describe a Shape implementation that would break Liskov, and split one class you know that both calculates and prints into two responsibilities.",
      he: "הוסיפו מחלקת Triangle שמממשת את Shape וכללו אותה ברשימה בלי לגעת בלולאת הסכום; זה פתוח/סגור. אחר כך תארו מימוש Shape שישבור את ליסקוב, ופצלו מחלקה אחת שאתם מכירים שגם מחשבת וגם מדפיסה לשתי אחריויות."
    },
    steps: [
      { en: "Line 1: imports List, the ordered collection type used at line 43 to hold shapes. The list is typed List<Shape>, interface type, not Circle or Rectangle; that choice is Open/Closed in action.", he: "שורה 1: מייבאת את List, טיפוס האוסף המסודר שמשמש בשורה 43 כדי להחזיק צורות. הרשימה מטויפת List<Shape>, טיפוס ממשק, לא Circle או Rectangle; הבחירה הזו היא פתוח/סגור בפעולה." },
      { en: "Line 2: imports Locale, used in printf calls so decimal points print as dots on every machine, regardless of regional settings. Output stability matters for tests.", he: "שורה 2: מייבאת את Locale, שמשמש בקריאות printf כדי שנקודות עשרוניות יודפסו כנקודות בכל מחשב, בלי קשר להגדרות אזור. יציבות פלט חשובה לבדיקות." },
      { en: "Lines 4-5: comments naming principle S and the split: Invoice holds data, InvoicePrinter prints it, one reason to change each. The comment is the design intent the next classes implement.", he: "שורות 4-5: הערות שנותנות שם לעקרון S ולחלוקה: Invoice מחזיק נתונים, InvoicePrinter מדפיס אותם, סיבה אחת להשתנות לכל אחד. ההערה היא כוונת התכנון שהמחלקות הבאות מממשות." },
      { en: "Line 6: class Invoice starts the data-only class. It will know the amount and nothing about printing, files or email.", he: "שורה 6: class Invoice מתחיל את מחלקת הנתונים בלבד. היא תדע את הסכום ושום דבר על הדפסה, קבצים או אימייל." },
      { en: "Line 7: private final double amount stores the value; private hides it from outside, final means it is set once in the constructor and never changes, so an Invoice cannot mutate silently.", he: "שורה 7: private final double amount שומר את הערך; private מסתיר אותו מבחוץ, final פירושו שהוא נקבע פעם אחת בבנאי ואף פעם לא משתנה, כך ש-Invoice לא יכול להשתנות בשקט." },
      { en: "Line 8: the constructor Invoice(double amount) receives the value and stores it in the field with this.amount. Creating an invoice and setting its amount are one atomic step.", he: "שורה 8: הבנאי Invoice(double amount) מקבל את הערך ושומר אותו בשדה עם this.amount. יצירת חשבונית וקביעת הסכום שלה הם צעד אטומי אחד." },
      { en: "Line 9: amount() returns the stored value, the only way outsiders read it. No setter exists, so the data responsibility stays protected.", he: "שורה 9: amount() מחזיר את הערך השמור, הדרך היחידה שבה חיצוניים קוראים אותו. אין setter, ולכן אחריות הנתונים נשארת מוגנת." },
      { en: "Line 10: closes Invoice. Seven lines, one job: hold an amount. That smallness is the principle made visible.", he: "שורה 10: סוגרת את Invoice. שבע שורות, תפקיד אחד: להחזיק סכום. הקטנות הזו היא העיקרון נראה לעין." },
      { en: "Line 12: class InvoicePrinter is the separate printing responsibility. It depends on Invoice data but Invoice knows nothing about it; dependency points one way.", he: "שורה 12: class InvoicePrinter היא אחריות ההדפסה הנפרדת. היא תלויה בנתוני Invoice אבל Invoice לא יודע עליה דבר; התלות מצביעה לכיוון אחד." },
      { en: "Line 13: void print(Invoice invoice) receives an invoice to format; void means it returns nothing, its job is the side effect of printing.", he: "שורה 13: void print(Invoice invoice) מקבל חשבונית לעיצוב; void פירושו שהוא לא מחזיר דבר, התפקיד שלו הוא תופעת הלוואי של הדפסה." },
      { en: "Line 14: printf with Locale.US prints Invoice total with two decimals and a newline, reading invoice.amount(). A layout change edits this line only; amount logic is untouched.", he: "שורה 14: printf עם Locale.US מדפיס Invoice total עם שתי ספרות עשרוניות ושורה חדשה, תוך קריאת invoice.amount(). שינוי פריסה עורך את השורה הזו בלבד; לוגיקת הסכום לא נגועה." },
      { en: "Lines 15-16: close print method and InvoicePrinter class. Printing responsibility is fully contained in these five lines.", he: "שורות 15-16: סוגרות את מתודת print ואת מחלקת InvoicePrinter. אחריות ההדפסה מוכלת לגמרי בחמש השורות האלה." },
      { en: "Lines 18-19: comments naming principle L and its contract: area() returns a non-negative area, so callers can trust any Shape. The contract is behavior, not just a method name.", he: "שורות 18-19: הערות שנותנות שם לעקרון L ולחוזה שלו: area() מחזיר שטח לא שלילי, כך שקוראים יכולים לסמוך על כל Shape. החוזה הוא התנהגות, לא רק שם מתודה." },
      { en: "Line 20: interface Shape declares the contract type. Code that accepts Shape accepts every present and future implementation that honors it.", he: "שורה 20: interface Shape מצהיר את טיפוס החוזה. קוד שמקבל Shape מקבל כל מימוש נוכחי ועתידי שמכבד אותו." },
      { en: "Line 21: double area(); promises a method returning a double, with no body here. Each shape supplies its own formula; callers only know the promise.", he: "שורה 21: double area(); מבטיח מתודה שמחזירה double, בלי גוף כאן. כל צורה מספקת נוסחה משלה; קוראים מכירים רק את ההבטחה." },
      { en: "Line 22: closes the interface. One method is the whole contract; the next lesson explains why small interfaces matter.", he: "שורה 22: סוגרת את הממשק. מתודה אחת היא כל החוזה; השיעור הבא מסביר למה ממשקים קטנים חשובים." },
      { en: "Lines 24-25: comments naming principle O: add a shape by writing a new class, without editing existing working code. Extension by addition, not modification.", he: "שורות 24-25: הערות שנותנות שם לעקרון O: מוסיפים צורה על ידי כתיבת מחלקה חדשה, בלי לערוך קוד עובד קיים. הרחבה על ידי הוספה, לא שינוי." },
      { en: "Line 26: class Circle implements Shape signs the contract; the compiler will now require an area() method, catching a missing implementation early.", he: "שורה 26: class Circle implements Shape חותם על החוזה; המהדר עכשיו ידרוש מתודת area(), ויתפוס מימוש חסר מוקדם." },
      { en: "Line 27: private final double radius stores the circle size immutably, like Invoice amount. Each shape keeps only the data its formula needs.", he: "שורה 27: private final double radius שומר את גודל העיגול בלי שינוי, כמו סכום Invoice. כל צורה שומרת רק את הנתונים שהנוסחה שלה צריכה." },
      { en: "Line 28: Circle constructor receives radius and stores it. new Circle(2) at line 43 passes 2 here.", he: "שורה 28: בנאי Circle מקבל radius ושומר אותו. new Circle(2) בשורה 43 מעביר 2 לכאן." },
      { en: "Line 29: public area() returns Math.PI times radius squared. For radius 2 that is about 12.57, non-negative as the contract requires; public because interface methods are public.", he: "שורה 29: public area() מחזיר Math.PI כפול radius בריבוע. עבור radius שווה 2 זה בערך 12.57, לא שלילי כפי שהחוזה דורש; public כי מתודות ממשק הן public." },
      { en: "Line 30: closes Circle. A complete new shape in five lines, no existing code edited; that is the Open/Closed payoff.", he: "שורה 30: סוגרת את Circle. צורה חדשה שלמה בחמש שורות, שום קוד קיים לא נערך; זה רווח הפתוח/סגור." },
      { en: "Line 32: class Rectangle implements Shape, second implementation of the same contract. The total loop will treat it identically to Circle.", he: "שורה 32: class Rectangle implements Shape, מימוש שני של אותו חוזה. לולאת הסכום תתייחס אליו זהה ל-Circle." },
      { en: "Line 33: private final double width, height stores both sides immutably. Rectangle needs two numbers where Circle needed one; the interface hides that difference.", he: "שורה 33: private final double width, height שומר את שתי הצלעות בלי שינוי. Rectangle צריך שני מספרים היכן ש-Circle הצטרך אחד; הממשק מסתיר את ההבדל הזה." },
      { en: "Lines 34-37: Rectangle constructor receives width and height and stores both. new Rectangle(3, 4) at line 43 passes 3 and 4 here.", he: "שורות 34-37: בנאי Rectangle מקבל width ו-height ושומר את שניהם. new Rectangle(3, 4) בשורה 43 מעביר 3 ו-4 לכאן." },
      { en: "Line 38: area() returns width times height, 12 for 3 by 4. Different formula, same contract, same non-negative promise.", he: "שורה 38: area() מחזיר width כפול height, 12 עבור 3 על 4. נוסחה שונה, אותו חוזה, אותה הבטחה לא שלילית." },
      { en: "Line 39: closes Rectangle. Two implementations exist; neither knows about the other, and neither required editing Shape or the loop.", he: "שורה 39: סוגרת את Rectangle. שני מימושים קיימים; אף אחד לא יודע על האחר, ואף אחד לא דרש עריכת Shape או הלולאה." },
      { en: "Lines 41-42: public class Main and its main method, the program entry point. Everything above was definitions; execution starts here.", he: "שורות 41-42: public class Main ומתודת main שלו, נקודת הכניסה לתוכנית. כל מה שמעל היה הגדרות; ביצוע מתחיל כאן." },
      { en: "Line 43: shapes is a List<Shape> containing a Circle radius 2 and a Rectangle 3 by 4. The list type is the interface, so a Triangle could join this line later without loop changes.", he: "שורה 43: shapes היא List<Shape> שמכילה Circle ברדיוס 2 ו-Rectangle של 3 על 4. טיפוס הרשימה הוא הממשק, ולכן Triangle יוכל להצטרף לשורה הזו אחר כך בלי שינויי לולאה." },
      { en: "Line 44: total starts at 0, the accumulator the loop will add each area into. Starting value matters: 0 is the identity for addition.", he: "שורה 44: total מתחיל ב-0, המצבר שהלולאה תוסיף אליו כל שטח. ערך התחלה חשוב: 0 הוא הזהות לחיבור." },
      { en: "Lines 45-46: for each Shape in shapes, total += shape.area(). The loop calls the contract method only; Circle formula and Rectangle formula run behind it, Liskov trust in action.", he: "שורות 45-46: לכל Shape ב-shapes, total += shape.area(). הלולאה קוראת רק למתודת החוזה; נוסחת Circle ונוסחת Rectangle רצות מאחוריה, אמון ליסקוב בפעולה." },
      { en: "Line 47: closes the loop after both shapes contributed: about 12.57 plus 12 equals about 24.57 in total.", he: "שורה 47: סוגרת את הלולאה אחרי ששתי הצורות תרמו: בערך 12.57 בתוספת 12 שווה בערך 24.57 ב-total." },
      { en: "Line 48: printf prints Total area: 24.57 with two decimals and Locale.US dot. Rounding is display only; total itself kept full precision.", he: "שורה 48: printf מדפיס Total area: 24.57 עם שתי ספרות עשרוניות ונקודת Locale.US. העיגול הוא תצוגה בלבד; total עצמו שמר דיוק מלא." },
      { en: "Line 50: Invoice invoice = new Invoice(99.9) creates the data object. No printing happens here; responsibility separation means creation and display are different steps.", he: "שורה 50: Invoice invoice = new Invoice(99.9) יוצר את אובייקט הנתונים. שום הדפסה לא קורית כאן; הפרדת אחריות אומרת שיצירה ותצוגה הם צעדים שונים." },
      { en: "Line 51: new InvoicePrinter().print(invoice) creates a printer and prints the invoice: Invoice total: 99.90. The printer reads amount through the accessor at line 9.", he: "שורה 51: new InvoicePrinter().print(invoice) יוצר מדפסת ומדפיס את החשבונית: Invoice total: 99.90. המדפסת קוראת סכום דרך הגישה בשורה 9." },
      { en: "Lines 52-53: close main method and Main class. Program ends after printing total area and invoice total, the two output lines.", he: "שורות 52-53: סוגרות את מתודת main ואת מחלקת Main. התוכנית מסתיימת אחרי הדפסת שטח כולל וסכום חשבונית, שתי שורות הפלט." },
      { en: "Lines 43-51, short trace: shapes holds Circle 2 and Rectangle 3 by 4; loop adds 12.57 and 12, prints Total area 24.57; invoice 99.9 prints through the printer as 99.90. S separated printing, O allowed shapes by addition, L made the loop trust area().", he: "שורות 43-51, מעקב קצר: shapes מחזיק Circle 2 ו-Rectangle 3 על 4; הלולאה מוסיפה 12.57 ו-12, מדפיסה Total area 24.57; חשבונית 99.9 מודפסת דרך המדפסת כ-99.90. S הפריד הדפסה, O אפשר צורות על ידי הוספה, L גרם ללולאה לסמוך על area()." },
    ]
  },
  {
    id: "solid-interface-segregation-dependency-inversion",
    title: { en: "SOLID 2: Interface Segregation and Dependency Inversion", he: "SOLID 2: הפרדת ממשקים והיפוך תלויות" },
    level: "advanced",
    description: {
      en: "What it is: the remaining two SOLID principles. You know interfaces as contracts and classes implementing them from the previous lesson. Principle I, Interface Segregation: prefer small focused interfaces over one fat interface. Principle D, Dependency Inversion: high-level code should depend on abstractions, interfaces, not concrete details like a specific bank API. Why they exist: fat interfaces force classes to implement methods they do not need, usually as empty dummy methods or exceptions, and every client of the fat interface must change when any part changes. Concrete dependencies weld business logic to one vendor, one database, one network, making tests slow, expensive or dangerous, like charging a real card in a test. Key terms before the code: a fat interface bundles unrelated abilities, imagine Shape also demanding print(), save() and sendEmail(); a dummy implementation is an empty method written only to satisfy the compiler; an abstraction is the interface describing what is needed without how; concrete means a specific real implementation; dependency injection means receiving a collaborator from outside, here through the constructor, instead of creating it inside; a fake is a test implementation that records or prints instead of doing the real dangerous thing. How I works: Shape promises only area(), PaymentGateway promises only charge(); Circle implements exactly what it needs, no empty methods. How D works: OrderService stores a PaymentGateway interface field, receives it in its constructor, and calls charge() without knowing whether it is a real bank or FakeGateway; production injects the real gateway, tests inject the fake, OrderService never knows the difference. Without these / the normal way: new BankGateway() inside checkout means every test charges or needs network mocking tricks, and swapping banks edits business logic. Use them when: collaborators have real alternatives, tests need fakes, or interfaces start collecting unrelated methods. Not when: an interface with one implementation forever and no test need may be ceremony; the goal is change safety, not interface count. In the code below: two one-method interfaces, Circle and FakeGateway implementing only what they need, and OrderService receiving its gateway from outside.",
      he: "מה זה: שני עקרונות SOLID הנותרים. ממשקים כחוזים ומחלקות שמממשות אותם מכירים מהשיעור הקודם. עקרון I, הפרדת ממשקים: מעדיפים ממשקים קטנים וממוקדים על ממשק שמן אחד. עקרון D, היפוך תלויות: קוד ברמה גבוהה צריך להיות תלוי בהפשטות, ממשקים, לא בפרטים קונקרטיים כמו API בנק ספציפי. למה הם קיימים: ממשקים שמנים מכריחים מחלקות לממש מתודות שהן לא צריכות, לרוב כמתודות דמה ריקות או חריגות, וכל לקוח של הממשק השמן חייב להשתנות כשכל חלק משתנה. תלויות קונקרטיות מרתכות לוגיקה עסקית לספק אחד, מסד נתונים אחד, רשת אחת, והופכות בדיקות לאיטיות, יקרות או מסוכנות, כמו חיוב כרטיס אמיתי בבדיקה. מושגים לפני הקוד: ממשק שמן מאגד יכולות לא קשורות, דמיינו Shape שדורש גם print(), save() ו-sendEmail(); מימוש דמה הוא מתודה ריקה שנכתבת רק כדי לספק את המהדר; הפשטה היא הממשק שמתאר מה צריך בלי איך; קונקרטי פירושו מימוש אמיתי ספציפי; הזרקת תלות פירושה קבלת משתף פעולה מבחוץ, כאן דרך הבנאי, במקום ליצור אותו בפנים; fake הוא מימוש בדיקה שמתעד או מדפיס במקום לעשות את הדבר המסוכן האמיתי. איך I עובד: Shape מבטיח רק area(), PaymentGateway מבטיח רק charge(); Circle מממש בדיוק מה שהוא צריך, בלי מתודות ריקות. איך D עובד: OrderService שומר שדה ממשק PaymentGateway, מקבל אותו בבנאי שלו, וקורא ל-charge() בלי לדעת אם זה בנק אמיתי או FakeGateway; production מזריק את השער האמיתי, בדיקות מזריקות את ה-fake, OrderService אף פעם לא יודע את ההבדל. בלי אלה / בדרך הרגילה: new BankGateway() בתוך checkout אומר שכל בדיקה מחייבת או צריכה טריקי חיקוי רשת, והחלפת בנק עורכת לוגיקה עסקית. מתי כן: כשיש למשתפי פעולה חלופות אמיתיות, בדיקות צריכות fakes, או ממשקים מתחילים לאסוף מתודות לא קשורות. מתי לא: ממשק עם מימוש אחד לנצח ובלי צורך בבדיקה יכול להיות טקס; המטרה היא בטיחות שינוי, לא ספירת ממשקים. בקוד למטה: שני ממשקי מתודה אחת, Circle ו-FakeGateway שמממשים רק מה שהם צריכים, ו-OrderService שמקבל את השער שלו מבחוץ."
    },
    language: "Java",
    code: `import java.util.Locale;

// I - Interface Segregation: one small interface, not a fat one forcing
//     every class to implement methods it does not need.
interface Shape {
    double area();
}

class Circle implements Shape {
    private final double radius;
    Circle(double radius) { this.radius = radius; }
    public double area() { return Math.PI * radius * radius; }
}

// D - Dependency Inversion: OrderService depends on the PaymentGateway
//     abstraction, not on a concrete bank API. Tests inject a fake.
interface PaymentGateway {
    void charge(double amount);
}

class FakeGateway implements PaymentGateway {
    public void charge(double amount) {
        System.out.printf(Locale.US, "Fake charge: %.2f%n", amount);
    }
}

class OrderService {
    private final PaymentGateway gateway;
    OrderService(PaymentGateway gateway) { this.gateway = gateway; }
    void checkout(Invoice invoice) { gateway.charge(invoice.amount()); }
}

class Invoice {
    private final double amount;
    Invoice(double amount) { this.amount = amount; }
    double amount() { return amount; }
}

public class Main {
    public static void main(String[] args) {
        Shape shape = new Circle(2);
        System.out.printf(Locale.US, "Circle area: %.2f%n", shape.area());
        new OrderService(new FakeGateway()).checkout(new Invoice(99.9));
    }
}`,
    output: `Circle area: 12.57
Fake charge: 99.90`,
    exercise: {
      en: "Write a second PaymentGateway that refuses amounts over 50 and inject it into OrderService without editing OrderService. Then sketch a fat interface for a printer-scanner-fax and split it into small interfaces a simple printer can implement honestly.",
      he: "כתבו PaymentGateway שני שמסרב לסכומים מעל 50 והזריקו אותו ל-OrderService בלי לערוך את OrderService. אחר כך שרטטו ממשק שמן למדפסת-סורק-פקס ופצלו אותו לממשקים קטנים שמדפסת פשוטה יכולה לממש ביושר."
    },
    steps: [
      { en: "Line 1: imports Locale so printf decimal points are dots everywhere, keeping the two output lines identical on any machine.", he: "שורה 1: מייבאת את Locale כדי שנקודות עשרוניות ב-printf יהיו נקודות בכל מקום, ושומרות את שתי שורות הפלט זהות בכל מחשב." },
      { en: "Lines 3-4: comments naming principle I: one small interface, not a fat one forcing classes to implement methods they do not need. Dummy empty methods are the smell this prevents.", he: "שורות 3-4: הערות שנותנות שם לעקרון I: ממשק קטן אחד, לא שמן שמכריח מחלקות לממש מתודות שהן לא צריכות. מתודות דמה ריקות הן הריח שזה מונע." },
      { en: "Line 5: interface Shape declares the small contract type, same as the previous lesson, reused here to show segregation: shapes promise area and nothing else.", he: "שורה 5: interface Shape מצהיר את טיפוס החוזה הקטן, כמו בשיעור הקודם, בשימוש חוזר כאן כדי להציג הפרדה: צורות מבטיחות שטח ושום דבר אחר." },
      { en: "Line 6: double area(); is the only promised method. A class implementing Shape owes exactly this; no print, save or email obligations sneak in.", he: "שורה 6: double area(); היא המתודה המובטחת היחידה. מחלקה שמממשת Shape חייבת בדיוק את זה; שום התחייבויות הדפסה, שמירה או אימייל לא מתגנבות פנימה." },
      { en: "Line 7: closes Shape. Small interface, complete contract; clients depending on it are insulated from unrelated changes.", he: "שורה 7: סוגרת את Shape. ממשק קטן, חוזה שלם; לקוחות שתלויים בו מבודדים משינויים לא קשורים." },
      { en: "Line 9: class Circle implements Shape signs the small contract. It will provide area() and owes nothing else, so no dummy methods appear below.", he: "שורה 9: class Circle implements Shape חותם על החוזה הקטן. הוא יספק area() ולא חייב שום דבר אחר, ולכן לא מופיעות מתודות דמה למטה." },
      { en: "Line 10: private final double radius stores the size immutably, the only data Circle needs for its one promised method.", he: "שורה 10: private final double radius שומר את הגודל בלי שינוי, הנתון היחיד ש-Circle צריך למתודה המובטחת האחת שלו." },
      { en: "Line 11: Circle constructor receives and stores radius; new Circle(2) at line 41 passes 2 here.", he: "שורה 11: בנאי Circle מקבל ושומר radius; new Circle(2) בשורה 41 מעביר 2 לכאן." },
      { en: "Line 12: public area() returns pi times radius squared, about 12.57 for radius 2. The single obligation is fulfilled honestly, not stubbed.", he: "שורה 12: public area() מחזיר פאי כפול radius בריבוע, בערך 12.57 עבור radius שווה 2. ההתחייבות היחידה מתקיימת ביושר, לא כדמה." },
      { en: "Line 13: closes Circle. Interface Segregation result: implementation size matches need size.", he: "שורה 13: סוגרת את Circle. תוצאת הפרדת ממשקים: גודל המימוש תואם את גודל הצורך." },
      { en: "Lines 15-16: comments naming principle D: OrderService depends on the PaymentGateway abstraction, not a concrete bank API; tests inject a fake. The next interface is that abstraction.", he: "שורות 15-16: הערות שנותנות שם לעקרון D: OrderService תלוי בהפשטת PaymentGateway, לא ב-API בנק קונקרטי; בדיקות מזריקות fake. הממשק הבא הוא ההפשטה הזו." },
      { en: "Line 17: interface PaymentGateway declares what OrderService needs: the ability to charge. It says nothing about banks, networks, cards or retries; those are concrete details.", he: "שורה 17: interface PaymentGateway מצהיר מה OrderService צריך: היכולת לחייב. הוא לא אומר דבר על בנקים, רשתות, כרטיסים או ניסיונות חוזרים; אלה פרטים קונקרטיים." },
      { en: "Line 18: void charge(double amount); promises charging an amount, returning nothing. Also a segregated one-method interface; I and D reinforce each other.", he: "שורה 18: void charge(double amount); מבטיח חיוב סכום, בלי החזרה. גם ממשק מופרד של מתודה אחת; I ו-D מחזקים זה את זה." },
      { en: "Line 19: closes PaymentGateway. Any class implementing this can be injected into OrderService, real or fake.", he: "שורה 19: סוגרת את PaymentGateway. כל מחלקה שמממשת את זה יכולה להיות מוזרקת ל-OrderService, אמיתית או fake." },
      { en: "Line 21: class FakeGateway implements PaymentGateway, the test double. It satisfies the same contract as a real bank gateway, which is why OrderService cannot tell them apart.", he: "שורה 21: class FakeGateway implements PaymentGateway, כפיל הבדיקה. הוא מספק את אותו חוזה כמו שער בנק אמיתי, ולכן OrderService לא יכול להבדיל ביניהם." },
      { en: "Lines 22-24: charge prints Fake charge with the amount instead of moving money. Tests can assert behavior from output or recorded calls, with zero risk of real charges.", he: "שורות 22-24: charge מדפיס Fake charge עם הסכום במקום להזיז כסף. בדיקות יכולות לאמת התנהגות מפלט או מקריאות מתועדות, עם אפס סיכון לחיובים אמיתיים." },
      { en: "Line 25: closes FakeGateway. A real gateway class would contain network and bank code here; OrderService would not change one line.", he: "שורה 25: סוגרת את FakeGateway. מחלקת שער אמיתית הייתה מכילה כאן קוד רשת ובנק; OrderService לא היה משתנה בשורה אחת." },
      { en: "Line 27: class OrderService is the high-level business logic: checkout an invoice by charging it. It should not know banking details.", he: "שורה 27: class OrderService הוא הלוגיקה העסקית ברמה גבוהה: לעשות checkout לחשבונית על ידי חיובה. הוא לא צריך להכיר פרטי בנקאות." },
      { en: "Line 28: private final PaymentGateway gateway stores the abstraction, interface type, not FakeGateway or BankGateway. This field type is Dependency Inversion written in code.", he: "שורה 28: private final PaymentGateway gateway שומר את ההפשטה, טיפוס ממשק, לא FakeGateway או BankGateway. טיפוס השדה הזה הוא היפוך תלויות כתוב בקוד." },
      { en: "Line 29: the constructor receives the gateway from outside and stores it; this is dependency injection. OrderService never writes new for its collaborator, so callers choose real or fake.", he: "שורה 29: הבנאי מקבל את השער מבחוץ ושומר אותו; זו הזרקת תלות. OrderService אף פעם לא כותב new עבור משתף הפעולה שלו, ולכן קוראים בוחרים אמיתי או fake." },
      { en: "Line 30: checkout(invoice) calls gateway.charge(invoice.amount()). Business logic in one line, payment mechanism behind the interface; swapping gateways cannot break this line.", he: "שורה 30: checkout(invoice) קורא ל-gateway.charge(invoice.amount()). לוגיקה עסקית בשורה אחת, מנגנון תשלום מאחורי הממשק; החלפת שערים לא יכולה לשבור את השורה הזו." },
      { en: "Line 31: closes OrderService. It depends only on PaymentGateway and Invoice, both stable abstractions or data, not on vendors.", he: "שורה 31: סוגרת את OrderService. הוא תלוי רק ב-PaymentGateway וב-Invoice, שניהם הפשטות יציבות או נתונים, לא בספקים." },
      { en: "Lines 33-37: Invoice data class from the previous lesson, amount field, constructor, accessor. checkout needs invoice.amount() at line 30, so the class is included unchanged.", he: "שורות 33-37: מחלקת נתוני Invoice מהשיעור הקודם, שדה סכום, בנאי, גישה. checkout צריך invoice.amount() בשורה 30, ולכן המחלקה כלולה ללא שינוי." },
      { en: "Lines 39-40: Main class and main method, entry point. Definitions above, execution here; wiring of real or fake happens in main, at the edge.", he: "שורות 39-40: מחלקת Main ומתודת main, נקודת כניסה. הגדרות למעלה, ביצוע כאן; חיווט אמיתי או fake קורה ב-main, בקצה." },
      { en: "Line 41: Shape shape = new Circle(2) stores a Circle in an interface-typed variable. The variable promises only area(), exactly the segregated contract.", he: "שורה 41: Shape shape = new Circle(2) שומר Circle במשתנה מטיפוס ממשק. המשתנה מבטיח רק area(), בדיוק החוזה המופרד." },
      { en: "Line 42: prints Circle area: 12.57 by calling shape.area() through the interface. No Circle-specific method is needed or available here.", he: "שורה 42: מדפיסה Circle area: 12.57 על ידי קריאת shape.area() דרך הממשק. שום מתודה ספציפית ל-Circle לא נדרשת או זמינה כאן." },
      { en: "Line 43: new OrderService(new FakeGateway()) injects the fake, then checkout charges invoice 99.9, printing Fake charge: 99.90. Production would inject a real gateway on this line only.", he: "שורה 43: new OrderService(new FakeGateway()) מזריק את ה-fake, ואז checkout מחייב חשבונית 99.9, ומדפיס Fake charge: 99.90. production היה מזריק שער אמיתי בשורה הזו בלבד." },
      { en: "Lines 44-45: close main and Main. Two output lines prove both principles: small interface used, fake injected safely.", he: "שורות 44-45: סוגרות את main ואת Main. שתי שורות פלט מוכיחות את שני העקרונות: ממשק קטן בשימוש, fake מוזרק בבטחה." },
      { en: "Lines 41-43, short trace: Circle behind Shape prints area 12.57; OrderService with FakeGateway checks out 99.9 and prints Fake charge 99.90. I kept contracts small, D kept business logic vendor-free.", he: "שורות 41-43, מעקב קצר: Circle מאחורי Shape מדפיס שטח 12.57; OrderService עם FakeGateway עושה checkout ל-99.9 ומדפיס Fake charge 99.90. I שמר חוזים קטנים, D שמר לוגיקה עסקית חופשית מספקים." },
    ]
  },
  {
    id: "singleton-and-factory",
    title: { en: "Singleton pattern: exactly one instance, when yes and when no", he: "תבנית Singleton: בדיוק מופע אחד, מתי כן ומתי לא" },
    level: "advanced",
    description: {
      en: "What it is: a design pattern is a named, reusable solution shape for a recurring design problem. Singleton is the pattern that guarantees exactly one instance, one object, of a class exists in the whole program, with one global access point to it. Why it exists: some things are truly singular, application configuration, a connection pool managing a fixed set of database connections, where a second instance would split state or waste resources. Key terms before the code: static means belonging to the class itself, shared, not per object; final means assigned once; a private constructor means outside code cannot write new AppConfig() at all; thread-safe means correct even when several threads, parallel lines of execution, touch it at once; the JVM is the Java virtual machine that runs the program and initializes classes; global state means data reachable from everywhere, whose changes affect everyone; eager initialization means creating the instance immediately when the class loads, before anyone asks. How it works: (1) the class creates its one instance in a private static final field; (2) the constructor is private, locking out outside creation; (3) a public static getInstance() returns that same object every time; (4) equality with == proves both callers hold the identical object, not two equal copies. Without it / the normal way: anyone can construct config objects, different parts read different values, and nobody knows which is authoritative. The danger: a singleton is global state in disguise; dependencies become hidden because any code can reach in, tests leak state into each other through the shared object, and running two configurations side by side becomes impossible. Use it when: a second instance would truly be a bug, not merely an inconvenience, and the object is effectively read-only configuration or a coordinated resource. Not when: prefer passing the object as a parameter, dependency injection from the SOLID lessons, which keeps dependencies visible and tests isolated; most supposed singletons are just objects nobody bothered to pass around. In the code below: AppConfig with eager initialization, two getInstance calls, and an identity check proving one instance.",
      he: "מה זה: תבנית תכנון (design pattern) היא צורת פתרון עם שם, ניתנת לשימוש חוזר, לבעיית תכנון חוזרת. Singleton היא התבנית שמבטיחה שקיים בדיוק מופע אחד, אובייקט אחד, של מחלקה בכל התוכנית, עם נקודת גישה גלובלית אחת אליו. למה זה קיים: דברים מסוימים הם באמת יחידים, הגדרות אפליקציה, מאגר חיבורים שמנהל קבוצה קבועה של חיבורי מסד נתונים, שבהם מופע שני יפצל מצב או יבזבז משאבים. מושגים לפני הקוד: static פירושו שייך למחלקה עצמה, משותף, לא לכל אובייקט; final פירושו מוקצה פעם אחת; בנאי פרטי פירושו שקוד חיצוני לא יכול לכתוב new AppConfig() בכלל; בטוח בתהליכונים (thread-safe) פירושו נכון גם כשכמה threads, קווי ביצוע מקבילים, נוגעים בו בבת אחת; ה-JVM הוא המכונה הווירטואלית של Java שמריצה את התוכנית ומאתחלת מחלקות; מצב גלובלי פירושו נתונים נגישים מכל מקום, שהשינויים שלהם משפיעים על כולם; אתחול מוקדם (eager) פירושו יצירת המופע מיד כשהמחלקה נטענת, לפני שמישהו מבקש. איך זה עובד: (1) המחלקה יוצרת את המופע האחד שלה בשדה private static final; (2) הבנאי פרטי, ונועל יצירה חיצונית; (3) getInstance() ציבורי וסטטי מחזיר את אותו אובייקט בכל פעם; (4) שוויון עם == מוכיח ששני הקוראים מחזיקים את האובייקט הזהה, לא שני עותקים שווים. בלי זה / בדרך הרגילה: כל אחד יכול לבנות אובייקטי הגדרות, חלקים שונים קוראים ערכים שונים, ואף אחד לא יודע מי הסמכותי. הסכנה: Singleton הוא מצב גלובלי במסווה; תלויות הופכות מוסתרות כי כל קוד יכול להיכנס פנימה, בדיקות מדליפות מצב אחת לשנייה דרך האובייקט המשותף, והרצת שתי תצורות זו לצד זו הופכת לבלתי אפשרית. מתי כן: כשמופע שני באמת יהיה באג, לא רק אי נוחות, והאובייקט הוא למעשה הגדרות לקריאה בלבד או משאב מתואם. מתי לא: מעדיפים להעביר את האובייקט כפרמטר, הזרקת תלות משיעורי SOLID, ששומרת תלויות נראות ובדיקות מבודדות; רוב ה-Singletons המשוערים הם רק אובייקטים שאף אחד לא טרח להעביר. בקוד למטה: AppConfig עם אתחול מוקדם, שתי קריאות getInstance, ובדיקת זהות שמוכיחה מופע אחד."
    },
    language: "Java",
    code: `// Singleton: exactly one AppConfig for the whole program.
class AppConfig {
    // Created once when the class loads. The JVM guarantees this
    // initialization is thread-safe, so no locks are needed.
    private static final AppConfig INSTANCE = new AppConfig();

    private final String appName = "CodeBridge";

    private AppConfig() {
        // Private: nobody outside can write new AppConfig().
    }

    static AppConfig getInstance() {
        return INSTANCE;
    }

    String appName() {
        return appName;
    }
}

public class Main {
    public static void main(String[] args) {
        AppConfig first = AppConfig.getInstance();
        AppConfig second = AppConfig.getInstance();
        System.out.println("Same instance: " + (first == second));
        System.out.println("App: " + first.appName());
    }
}`,
    output: `Same instance: true
App: CodeBridge`,
    exercise: {
      en: "Write two sentences on a class in a project of yours that looks like a singleton candidate, and whether a second instance would truly be a bug or only an inconvenience. Then refactor the demo to pass AppConfig as a parameter instead and note what became easier to test.",
      he: "כתבו שני משפטים על מחלקה בפרויקט שלכם שנראית מועמדת ל-Singleton, והאם מופע שני באמת יהיה באג או רק אי נוחות. אחר כך שנו את ההדגמה כך ש-AppConfig יועבר כפרמטר וציינו מה הפך לקל יותר לבדיקה."
    },
    steps: [
      { en: "Line 1: a comment stating the guarantee: exactly one AppConfig for the whole program. If that sentence is not truly required, this pattern should not be used.", he: "שורה 1: הערה שמציגה את ההבטחה: בדיוק AppConfig אחד לכל התוכנית. אם המשפט הזה לא באמת נדרש, לא צריך להשתמש בתבנית הזו." },
      { en: "Line 2: class AppConfig starts the singleton class. Everything enforcing singleness lives inside these braces; callers only see getInstance and appName.", he: "שורה 2: class AppConfig מתחיל את מחלקת ה-Singleton. כל מה שאוכף יחידות חי בתוך הסוגריים האלה; קוראים רואים רק getInstance ו-appName." },
      { en: "Lines 3-4: comments: created once when the class loads, JVM initialization is thread-safe, no locks needed. Eager initialization avoids classic double-checked locking complexity.", he: "שורות 3-4: הערות: נוצר פעם אחת כשהמחלקה נטענת, אתחול JVM בטוח בתהליכונים, לא צריך מנעולים. אתחול מוקדם חוסך מורכבות נעילה כפולה קלאסית." },
      { en: "Line 5: private static final AppConfig INSTANCE = new AppConfig() creates the one instance. Private hides it, static shares it at class level, final prevents replacement. The cost: created even if never used, fine for small config.", he: "שורה 5: private static final AppConfig INSTANCE = new AppConfig() יוצר את המופע האחד. private מסתיר אותו, static משתף אותו ברמת מחלקה, final מונע החלפה. המחיר: נוצר גם אם לא משתמשים בו, בסדר לתצורה קטנה." },
      { en: "Line 7: private final String appName holds CodeBridge, the configuration value this singleton carries. Final and private keep it read-only from outside.", he: "שורה 7: private final String appName מחזיק CodeBridge, ערך התצורה שה-Singleton הזה נושא. final ו-private שומרים אותו לקריאה בלבד מבחוץ." },
      { en: "Lines 9-11: private AppConfig() constructor with a comment: nobody outside can write new AppConfig(). This lock is what makes INSTANCE truly the only instance; without it, singleness is just a suggestion.", he: "שורות 9-11: בנאי private AppConfig() עם הערה: אף אחד בחוץ לא יכול לכתוב new AppConfig(). המנעול הזה הוא מה שהופך את INSTANCE באמת למופע היחיד; בלעדיו, יחידות היא רק הצעה." },
      { en: "Lines 13-15: static getInstance() returns INSTANCE, the same object on every call. Static because callers have no instance yet; this method is the single global access point, with all the hidden-dependency risk that brings.", he: "שורות 13-15: static getInstance() מחזיר את INSTANCE, אותו אובייקט בכל קריאה. static כי לקוראים עדיין אין מופע; המתודה הזו היא נקודת הגישה הגלובלית היחידה, עם כל סיכון התלות המוסתרת שזה מביא." },
      { en: "Lines 17-19: appName() returns the stored name, the useful work this config offers. Callers read configuration through the singleton instead of constructing their own.", he: "שורות 17-19: appName() מחזיר את השם השמור, העבודה השימושית שהתצורה הזו מציעה. קוראים קוראים תצורה דרך ה-Singleton במקום לבנות משלהם." },
      { en: "Line 20: closes AppConfig. The whole pattern is these lines: one private instance, private constructor, one access method.", he: "שורה 20: סוגרת את AppConfig. כל התבנית היא השורות האלה: מופע פרטי אחד, בנאי פרטי, מתודת גישה אחת." },
      { en: "Lines 22-23: Main class and main method, entry point where two separate callers will ask for the instance independently.", he: "שורות 22-23: מחלקת Main ומתודת main, נקודת כניסה שבה שני קוראים נפרדים יבקשו את המופע באופן עצמאי." },
      { en: "Line 24: AppConfig first = getInstance() stores the returned object in first. No new appears; creation already happened at class load, line 5.", he: "שורה 24: AppConfig first = getInstance() שומר את האובייקט המוחזר ב-first. שום new לא מופיע; היצירה כבר קרתה בטעינת המחלקה, שורה 5." },
      { en: "Line 25: AppConfig second = getInstance() asks again, as unrelated code elsewhere might. If the pattern works, second points to the identical object as first.", he: "שורה 25: AppConfig second = getInstance() שואל שוב, כפי שקוד לא קשור במקום אחר יכול. אם התבנית עובדת, second מצביע לאובייקט הזהה כמו first." },
      { en: "Line 26: prints Same instance with first == second. In Java, == on objects compares identity, same object in memory, not equal contents; true proves singleness, not similarity.", he: "שורה 26: מדפיסה Same instance עם first == second. ב-Java, == על אובייקטים משווה זהות, אותו אובייקט בזיכרון, לא תוכן שווה; true מוכיח יחידות, לא דמיון." },
      { en: "Line 27: prints App with first.appName(), CodeBridge, showing the shared configuration value both callers would read.", he: "שורה 27: מדפיסה App עם first.appName(), הערך CodeBridge, ומציגה את ערך התצורה המשותף ששני הקוראים יקראו." },
      { en: "Lines 28-29: close main and Main. Output is Same instance: true, then App: CodeBridge.", he: "שורות 28-29: סוגרות את main ואת Main. הפלט הוא Same instance: true, ואז App: CodeBridge." },
      { en: "Lines 24-27, short trace: first and second both receive INSTANCE from line 5; == prints true; appName prints CodeBridge. One object, two references, exactly the guarantee and exactly the global-state risk.", he: "שורות 24-27, מעקב קצר: first ו-second שניהם מקבלים את INSTANCE משורה 5; == מדפיס true; appName מדפיס CodeBridge. אובייקט אחד, שתי הפניות, בדיוק ההבטחה ובדיוק סיכון המצב הגלובלי." },
    ]
  },
  {
    id: "factory-pattern",
    title: { en: "Factory pattern: ask by name, receive a ready object", he: "תבנית Factory: מבקשים לפי שם, מקבלים אובייקט מוכן" },
    level: "advanced",
    description: {
      en: "What it is: Factory is the pattern that hides creation logic behind one method: callers ask for a notification by channel name and receive a ready object through an interface, without knowing the concrete classes or their constructors. It solves a different problem from Singleton in the previous lesson: not how many instances, but who decides which class to build. Why it exists: when the decision of what to create repeats in many places, each place must know every type, and adding a type means hunting every decision site. Key terms before the code: concrete class means a specific implementation like EmailNotification; interface Notification is the contract callers depend on, send(message); a switch expression chooses a value by matching cases, here the channel string; IllegalArgumentException is the exception for an argument the method cannot accept, failing loudly at creation instead of returning null and crashing later at send time. How it works: (1) define the interface all products share; (2) each product class implements it; (3) one factory method maps a name to construction, in exactly one place; (4) callers receive the interface type and use it without naming concrete classes; (5) adding push later means one new class and one new case in the factory, callers unchanged. Without it / the normal way: every caller writes if email new EmailNotification else if sms..., duplicated choice logic that drifts apart. Use it when: creation involves choices, configuration or several related types, and the choice repeats or is likely to grow. Not when: there is exactly one type and a plain constructor would do; a factory with one product is just an extra layer over new, ceremony without payoff. In the code below: Email and SMS notifications behind one interface, a factory switch choosing by channel name, and callers who never name the concrete classes.",
      he: "מה זה: Factory היא התבנית שמסתירה לוגיקת יצירה מאחורי מתודה אחת: קוראים מבקשים התראה לפי שם ערוץ ומקבלים אובייקט מוכן דרך ממשק, בלי להכיר את המחלקות הקונקרטיות או הבנאים שלהן. היא פותרת בעיה שונה מ-Singleton בשיעור הקודם: לא כמה מופעים, אלא מי מחליט איזו מחלקה לבנות. למה זה קיים: כשההחלטה מה ליצור חוזרת במקומות רבים, כל מקום חייב להכיר כל סוג, והוספת סוג פירושה ציד כל אתר החלטה. מושגים לפני הקוד: מחלקה קונקרטית פירושה מימוש ספציפי כמו EmailNotification; ממשק Notification הוא החוזה שקוראים תלויים בו, send(message); ביטוי switch בוחר ערך על ידי התאמת מקרים, כאן מחרוזת הערוץ; IllegalArgumentException היא החריגה לארגומנט שהמתודה לא יכולה לקבל, כישלון רועש בזמן יצירה במקום החזרת null וקריסה מאוחרת בזמן שליחה. איך זה עובד: (1) מגדירים את הממשק שכל המוצרים חולקים; (2) כל מחלקת מוצר מממשת אותו; (3) מתודת factory אחת ממפה שם לבנייה, בדיוק במקום אחד; (4) קוראים מקבלים את טיפוס הממשק ומשתמשים בו בלי לתת שם למחלקות קונקרטיות; (5) הוספת push אחר כך פירושה מחלקה חדשה אחת ומקרה חדש אחד ב-factory, קוראים ללא שינוי. בלי זה / בדרך הרגילה: כל קורא כותב if email new EmailNotification else if sms..., לוגיקת בחירה משוכפלת שמתפצלת. מתי כן: כשהיצירה כוללת בחירות, תצורה או כמה סוגים קשורים, והבחירה חוזרת או צפויה לגדול. מתי לא: כשיש בדיוק סוג אחד ובנאי רגיל יספיק; factory עם מוצר אחד הוא רק שכבה נוספת מעל new, טקס בלי רווח. בקוד למטה: התראות Email ו-SMS מאחורי ממשק אחד, switch של factory שבוחר לפי שם ערוץ, וקוראים שאף פעם לא נותנים שם למחלקות הקונקרטיות."
    },
    language: "Java",
    code: `// Factory: callers ask for a channel by name and receive a ready object,
// without knowing the concrete classes or how they are constructed.
interface Notification {
    void send(String message);
}

class EmailNotification implements Notification {
    public void send(String message) {
        System.out.println("Email: " + message);
    }
}

class SmsNotification implements Notification {
    public void send(String message) {
        System.out.println("SMS: " + message);
    }
}

class NotificationFactory {
    static Notification create(String channel) {
        // The choice of what to build lives in exactly one place.
        // Adding "push" later means one new class and one new case here.
        return switch (channel.toLowerCase()) {
            case "email" -> new EmailNotification();
            case "sms" -> new SmsNotification();
            default -> throw new IllegalArgumentException(
                    "Unknown channel: " + channel);
        };
    }
}

public class Main {
    public static void main(String[] args) {
        Notification welcome = NotificationFactory.create("email");
        welcome.send("Welcome!");
        NotificationFactory.create("sms").send("Your code is 1234");
    }
}`,
    output: `Email: Welcome!
SMS: Your code is 1234`,
    exercise: {
      en: "Add a PushNotification and a push case to the factory, then call create with an unknown channel and observe the exception. Write where the choice of class lived before and after, and one case where a plain constructor would honestly be simpler.",
      he: "הוסיפו PushNotification ומקרה push ל-Factory, ואז קראו ל-create עם ערוץ לא מוכר וצפו בחריגה. כתבו איפה בחירת המחלקה חיה לפני ואחרי, ומקרה אחד שבו בנאי רגיל באמת יהיה פשוט יותר."
    },
    steps: [
      { en: "Lines 1-2: comments stating the pattern: ask by channel name, receive a ready object, without knowing concrete classes or construction. Callers depend on the interface only.", he: "שורות 1-2: הערות שמציגות את התבנית: מבקשים לפי שם ערוץ, מקבלים אובייקט מוכן, בלי להכיר מחלקות קונקרטיות או בנייה. קוראים תלויים רק בממשק." },
      { en: "Line 3: interface Notification declares the product contract type. Everything the factory returns will be this type, whatever concrete class was built.", he: "שורה 3: interface Notification מצהיר את טיפוס חוזה המוצר. כל מה שה-factory מחזיר יהיה הטיפוס הזה, לא משנה איזו מחלקה קונקרטית נבנתה." },
      { en: "Line 4: void send(String message); is the one promised ability. Email, SMS and future push all promise exactly this; how they send stays inside each class.", he: "שורה 4: void send(String message); היא היכולת המובטחת האחת. Email, SMS ו-push עתידי כולם מבטיחים בדיוק את זה; איך הם שולחים נשאר בתוך כל מחלקה." },
      { en: "Line 5: closes the interface. Small contract, same segregation idea as the SOLID lessons.", he: "שורה 5: סוגרת את הממשק. חוזה קטן, אותו רעיון הפרדה כמו בשיעורי SOLID." },
      { en: "Line 7: class EmailNotification implements Notification, first concrete product. Only the factory will name this class; callers will not.", he: "שורה 7: class EmailNotification implements Notification, מוצר קונקרטי ראשון. רק ה-factory ייתן שם למחלקה הזו; קוראים לא." },
      { en: "Lines 8-10: send prints Email: plus the message. A real implementation would talk to a mail server here; the contract to callers would look identical.", he: "שורות 8-10: send מדפיס Email: בתוספת ההודעה. מימוש אמיתי היה מדבר עם שרת דואר כאן; החוזה לקוראים היה נראה זהה." },
      { en: "Line 11: closes EmailNotification. One product complete, interchangeable with any other Notification.", he: "שורה 11: סוגרת את EmailNotification. מוצר אחד שלם, ניתן להחלפה עם כל Notification אחר." },
      { en: "Line 13: class SmsNotification implements Notification, second concrete product with the same contract and different behavior.", he: "שורה 13: class SmsNotification implements Notification, מוצר קונקרטי שני עם אותו חוזה והתנהגות שונה." },
      { en: "Lines 14-16: send prints SMS: plus the message. Same method name and signature as email; polymorphism, one call shape, many behaviors, is what callers rely on.", he: "שורות 14-16: send מדפיס SMS: בתוספת ההודעה. אותו שם מתודה וחתימה כמו email; פולימורפיזם, צורת קריאה אחת, התנהגויות רבות, הוא מה שקוראים סומכים עליו." },
      { en: "Line 17: closes SmsNotification. Adding a third product later follows this exact shape.", he: "שורה 17: סוגרת את SmsNotification. הוספת מוצר שלישי אחר כך עוקבת אחרי הצורה המדויקת הזו." },
      { en: "Line 19: class NotificationFactory holds the creation decision. It is the only place that will name concrete classes, concentrating change.", he: "שורה 19: class NotificationFactory מחזיק את החלטת היצירה. זה המקום היחיד שייתן שם למחלקות קונקרטיות, ומרכז שינוי." },
      { en: "Line 20: static Notification create(String channel) is the factory method: channel name in, ready Notification out. Static because no factory instance state is needed to decide.", he: "שורה 20: static Notification create(String channel) היא מתודת ה-factory: שם ערוץ נכנס, Notification מוכן יוצא. static כי לא צריך מצב מופע factory כדי להחליט." },
      { en: "Lines 21-22: comments: the choice lives in exactly one place; adding push means one new class and one new case here. That sentence is the maintenance promise of the pattern.", he: "שורות 21-22: הערות: הבחירה חיה בדיוק במקום אחד; הוספת push פירושה מחלקה חדשה אחת ומקרה חדש אחד כאן. המשפט הזה הוא הבטחת התחזוקה של התבנית." },
      { en: "Line 23: return switch (channel.toLowerCase()) chooses by lowercased channel, so Email and email both work. The switch expression returns the constructed object directly.", he: "שורה 23: return switch (channel.toLowerCase()) בוחר לפי ערוץ באותיות קטנות, כך שגם Email וגם email עובדים. ביטוי ה-switch מחזיר את האובייקט הבנוי ישירות." },
      { en: "Line 24: case email constructs and returns new EmailNotification. Construction knowledge, which class, which constructor, lives only here.", he: "שורה 24: case email בונה ומחזיר new EmailNotification. ידע הבנייה, איזו מחלקה, איזה בנאי, חי רק כאן." },
      { en: "Line 25: case sms constructs and returns new SmsNotification. Same shape; a push case would be one more line like this.", he: "שורה 25: case sms בונה ומחזיר new SmsNotification. אותה צורה; מקרה push יהיה עוד שורה אחת כזו." },
      { en: "Lines 26-27: default throws IllegalArgumentException naming the unknown channel. Failing loudly at creation beats returning null and crashing later at send time with no context.", he: "שורות 26-27: default זורק IllegalArgumentException עם שם הערוץ הלא מוכר. כישלון רועש בזמן יצירה עדיף על החזרת null וקריסה מאוחרת בזמן שליחה בלי הקשר." },
      { en: "Lines 28-30: close the switch, the create method and the factory class. Decision logic is fully contained in these lines.", he: "שורות 28-30: סוגרות את ה-switch, את מתודת create ואת מחלקת ה-factory. לוגיקת ההחלטה מוכלת לגמרי בשורות האלה." },
      { en: "Lines 32-33: Main class and main method, where callers use the factory without naming concrete classes.", he: "שורות 32-33: מחלקת Main ומתודת main, שבה קוראים משתמשים ב-factory בלי לתת שם למחלקות קונקרטיות." },
      { en: "Line 34: Notification welcome = create(email) receives the interface type. The caller knows it can send; whether it is email internally is the factory business.", he: "שורה 34: Notification welcome = create(email) מקבל את טיפוס הממשק. הקורא יודע שהוא יכול לשלוח; האם זה email בפנים הוא עסק ה-factory." },
      { en: "Line 35: welcome.send(Welcome!) prints Email: Welcome! Polymorphism runs EmailNotification send behind the interface call.", he: "שורה 35: welcome.send(Welcome!) מדפיס Email: Welcome! פולימורפיזם מריץ את send של EmailNotification מאחורי קריאת הממשק." },
      { en: "Line 36: create(sms).send(code) chains creation and use in one line, printing SMS: Your code is 1234. The caller still never named SmsNotification.", he: "שורה 36: create(sms).send(code) משרשר יצירה ושימוש בשורה אחת, ומדפיס SMS: Your code is 1234. הקורא עדיין אף פעם לא נתן שם ל-SmsNotification." },
      { en: "Lines 37-38: close main and Main. Output is the two channel lines in call order.", he: "שורות 37-38: סוגרות את main ואת Main. הפלט הוא שתי שורות הערוץ בסדר הקריאה." },
      { en: "Lines 34-36, short trace: create(email) builds EmailNotification behind Notification, send prints Email Welcome; create(sms) builds SmsNotification, send prints SMS code. Choice centralized, callers interface-only.", he: "שורות 34-36, מעקב קצר: create(email) בונה EmailNotification מאחורי Notification, send מדפיס Email Welcome; create(sms) בונה SmsNotification, send מדפיס SMS code. בחירה מרוכזת, קוראים ממשק בלבד." },
    ]
  },
  {
    id: "observer-and-strategy",
    title: { en: "Observer pattern: many listeners react to one event", he: "תבנית Observer: מאזינים רבים מגיבים לאירוע אחד" },
    level: "advanced",
    description: {
      en: "What it is: Observer is the publish-subscribe pattern: one object, the subject, keeps a list of watchers, also called observers or listeners, and notifies them all when something changes, without knowing who they are or what they do with the news. Why it exists: buttons notify click handlers, price feeds update charts and alerts, and without this pattern the subject must import and call every interested module directly, a tangle where adding one listener edits the subject and risks breaking others. Key terms before the code: subscribe means registering a watcher to be notified; an event is the change being announced, here a price change with old and new values; a callback is a function passed now to be called later when the event happens; in Python functions are first-class values, they can be stored in lists and passed like numbers, so a watcher can be a plain function instead of a whole class hierarchy; a closure is a function that remembers variables from where it was created, here a watcher remembering its threshold. How it works: (1) watchers subscribe by handing the subject a function; (2) the subject state changes; (3) the subject loops over watchers and calls each with the event details; (4) each watcher reacts independently, log, alert, update a chart; (5) new watcher kinds join by subscribing, the subject code never changes. Without it / the normal way: set_price would contain logging, alerting, chart and email code directly, growing with every new reaction and impossible to reuse where only some reactions are wanted. The trap: forgetting to unsubscribe watchers leaks memory and fires stale callbacks into objects that should be gone; long-lived subjects with short-lived watchers need an unsubscribe path. Use it when: one change has many independent reactions, or reactions are added by other teams or plugins. Not when: there is exactly one fixed reaction; a direct function call is clearer than a subscription mechanism. In the code below: PriceTracker is the subject, a logger and a threshold alert subscribe, and two price changes show who fires and when.",
      he: "מה זה: Observer היא תבנית ה-publish-subscribe: אובייקט אחד, הנושא (subject), מחזיק רשימת צופים, שנקראים גם observers או מאזינים, ומודיע לכולם כשמשהו משתנה, בלי לדעת מי הם או מה הם עושים עם החדשות. למה זה קיים: כפתורים מודיעים למטפלי לחיצה, הזנות מחירים מעדכנות גרפים והתראות, ובלי התבנית הזו הנושא חייב לייבא ולקרוא ישירות לכל מודול מעוניין, סבך שבו הוספת מאזין אחד עורכת את הנושא ומסכנת שבירת אחרים. מושגים לפני הקוד: subscribe פירושו רישום צופה לקבלת הודעה; אירוע הוא השינוי שמוכרז, כאן שינוי מחיר עם ערכים ישן וחדש; callback הוא פונקציה שמועברת עכשיו כדי להיקרא אחר כך כשהאירוע קורה; ב-Python פונקציות הן ערכים ממדרגה ראשונה, אפשר לשמור אותן ברשימות ולהעביר אותן כמו מספרים, ולכן צופה יכול להיות פונקציה רגילה במקום היררכיית מחלקות שלמה; closure הוא פונקציה שזוכרת משתנים ממקום יצירתה, כאן צופה שזוכר את הסף שלו. איך זה עובד: (1) צופים נרשמים על ידי מסירת פונקציה לנושא; (2) מצב הנושא משתנה; (3) הנושא עובר על הצופים וקורא לכל אחד עם פרטי האירוע; (4) כל צופה מגיב באופן עצמאי, רושם, מתריע, מעדכן גרף; (5) סוגי צופים חדשים מצטרפים על ידי רישום, קוד הנושא אף פעם לא משתנה. בלי זה / בדרך הרגילה: set_price היה מכיל ישירות קוד רישום, התראה, גרף ואימייל, גדל עם כל תגובה חדשה ובלתי אפשרי לשימוש חוזר היכן שרק חלק מהתגובות רצויות. המלכודת: לשכוח לבטל רישום צופים מדליף זיכרון ומפעיל callbacks מיושנים לתוך אובייקטים שהיו צריכים להיעלם; נושאים ארוכי חיים עם צופים קצרי חיים צריכים מסלול ביטול רישום. מתי כן: כשיש לשינוי אחד תגובות עצמאיות רבות, או תגובות מתווספות על ידי צוותים אחרים או תוספים. מתי לא: כשיש בדיוק תגובה קבועה אחת; קריאת פונקציה ישירה ברורה יותר ממנגנון רישום. בקוד למטה: PriceTracker הוא הנושא, לוגר והתראת סף נרשמים, ושני שינויי מחיר מציגים מי מופעל ומתי."
    },
    language: "Python",
    code: `"""Observer: many listeners react to one event.
The subject notifies watchers without knowing who they are."""


class PriceTracker:
    """The subject. It knows nothing about who is listening."""

    def __init__(self, symbol, price):
        self.symbol = symbol
        self.price = price
        self._watchers = []

    def subscribe(self, watcher):
        self._watchers.append(watcher)

    def set_price(self, new_price):
        if new_price == self.price:
            return  # no change, no event
        old_price, self.price = self.price, new_price
        for watcher in self._watchers:  # notify every observer
            watcher(self.symbol, old_price, new_price)


def log_change(symbol, old, new):
    print(f"[log] {symbol}: {old} -> {new}")


def alert_if_above(threshold):
    # Returns a watcher function that remembers the threshold (a closure).
    def watcher(symbol, old, new):
        if new > threshold:
            print(f"[alert] {symbol} crossed {threshold}: now {new}")
    return watcher


stock = PriceTracker("ACME", 100)
stock.subscribe(log_change)
stock.subscribe(alert_if_above(110))
stock.set_price(105)
stock.set_price(120)`,
    output: `[log] ACME: 100 -> 105
[log] ACME: 105 -> 120
[alert] ACME crossed 110: now 120`,
    exercise: {
      en: "Add an unsubscribe method to PriceTracker and a third watcher that counts how many times the price rose. Unsubscribe the logger after the first change and prove it stays silent on the second, while the counter still runs.",
      he: "הוסיפו מתודת unsubscribe ל-PriceTracker וצופה שלישי שסופר כמה פעמים המחיר עלה. בטלו את רישום הלוגר אחרי השינוי הראשון והוכיחו שהוא נשאר שקט בשני, בזמן שהמונה עדיין רץ."
    },
    steps: [
      { en: "Lines 1-2: a docstring stating the pattern: many listeners react to one event, subject notifies without knowing who they are. That ignorance is the decoupling being bought.", he: "שורות 1-2: docstring שמציג את התבנית: מאזינים רבים מגיבים לאירוע אחד, הנושא מודיע בלי לדעת מי הם. הבורות הזו היא הניתוק שנקנה." },
      { en: "Line 5: class PriceTracker defines the subject, the object whose price changes are the events. It owns price state and the watcher list, nothing about reactions.", he: "שורה 5: class PriceTracker מגדיר את הנושא, האובייקט ששינויי המחיר שלו הם האירועים. הוא מחזיק מצב מחיר ורשימת צופים, שום דבר על תגובות." },
      { en: "Line 6: a class docstring repeating the key property: it knows nothing about who is listening. If this stops being true, the pattern has collapsed into direct calls.", he: "שורה 6: docstring מחלקה שחוזר על התכונה המרכזית: הוא לא יודע דבר על מי מאזין. אם זה מפסיק להיות נכון, התבנית קרסה לקריאות ישירות." },
      { en: "Line 8: __init__(symbol, price) is the constructor receiving the stock symbol and starting price, here ACME and 100 at line 36.", he: "שורה 8: __init__(symbol, price) הוא הבנאי שמקבל את סימול המניה ומחיר התחלה, כאן ACME ו-100 בשורה 36." },
      { en: "Lines 9-10: stores symbol and price on self, the subject state watchers will be told about. self means this particular tracker object.", he: "שורות 9-10: שומר symbol ו-price על self, מצב הנושא שצופים יקבלו עליו הודעה. self פירושו אובייקט המעקב הספציפי הזה." },
      { en: "Line 11: self._watchers starts as an empty list. The underscore signals internal use; outside code should subscribe, not edit the list directly.", he: "שורה 11: self._watchers מתחיל כרשימה ריקה. הקו התחתון מסמן שימוש פנימי; קוד חיצוני צריך להירשם, לא לערוך את הרשימה ישירות." },
      { en: "Lines 13-14: subscribe(watcher) appends the watcher function to the list. That is all registration means here; adding a new kind of listener never requires editing PriceTracker.", he: "שורות 13-14: subscribe(watcher) מוסיף את פונקציית הצופה לרשימה. זה כל מה שרישום אומר כאן; הוספת סוג מאזין חדש אף פעם לא דורשת עריכת PriceTracker." },
      { en: "Line 16: set_price(new_price) is where events are born: state change plus notification in one method, so watchers can never miss a change made through the proper door.", he: "שורה 16: set_price(new_price) הוא המקום שבו אירועים נולדים: שינוי מצב בתוספת הודעה במתודה אחת, כך שצופים אף פעם לא יכולים לפספס שינוי שנעשה דרך הדלת הנכונה." },
      { en: "Lines 17-18: if new_price equals current price, return immediately, no change, no event. Avoiding noise events protects watchers from useless work and alert spam.", he: "שורות 17-18: אם new_price שווה למחיר הנוכחי, מחזירים מיד, אין שינוי, אין אירוע. הימנעות מאירועי רעש מגינה על צופים מעבודה חסרת תועלת ומספאם התראות." },
      { en: "Line 19: old_price, self.price = self.price, new_price saves the old value and installs the new one in one assignment. Watchers need both values to react meaningfully.", he: "שורה 19: old_price, self.price = self.price, new_price שומר את הערך הישן ומתקין את החדש בהקצאה אחת. צופים צריכים את שני הערכים כדי להגיב במשמעות." },
      { en: "Lines 20-21: the notification loop calls each watcher with symbol, old_price, new_price, in subscription order. The subject does not know or care what each does; that is the pattern core.", he: "שורות 20-21: לולאת ההודעה קוראת לכל צופה עם symbol, old_price, new_price, בסדר הרישום. הנושא לא יודע ולא אכפת לו מה כל אחד עושה; זה לב התבנית." },
      { en: "Lines 24-25: log_change is a plain watcher function: it receives symbol, old, new and prints a log line. Any function with this shape can subscribe; no base class required in Python.", he: "שורות 24-25: log_change היא פונקציית צופה רגילה: היא מקבלת symbol, old, new ומדפיסה שורת לוג. כל פונקציה בצורה הזו יכולה להירשם; לא נדרשת מחלקת בסיס ב-Python." },
      { en: "Line 28: alert_if_above(threshold) is a watcher factory: it takes a threshold and returns a watcher customized with it. Different thresholds create independent watchers.", he: "שורה 28: alert_if_above(threshold) הוא מפעל צופים: הוא לוקח סף ומחזיר צופה מותאם איתו. ספים שונים יוצרים צופים עצמאיים." },
      { en: "Line 29: a comment naming the closure: the returned watcher remembers the threshold. Without closure, each alert would need a class or a global variable.", he: "שורה 29: הערה שנותנת שם ל-closure: הצופה המוחזר זוכר את הסף. בלי closure, כל התראה הייתה צריכה מחלקה או משתנה גלובלי." },
      { en: "Lines 30-32: inner watcher(symbol, old, new) checks new above threshold and prints an alert only then. At price 105 with threshold 110 it stays silent; at 120 it fires.", he: "שורות 30-32: watcher פנימי(symbol, old, new) בודק new מעל threshold ומדפיס התראה רק אז. במחיר 105 עם סף 110 הוא נשאר שקט; ב-120 הוא מופעל." },
      { en: "Line 33: return watcher hands the closure out; the threshold variable stays alive inside it even though alert_if_above has finished. That remembered value is the closure.", he: "שורה 33: return watcher מוסר את ה-closure החוצה; משתנה threshold נשאר חי בתוכו אף על פי ש-alert_if_above סיים. הערך הזכור הזה הוא ה-closure." },
      { en: "Line 36: stock = PriceTracker(ACME, 100) creates the subject with starting price 100 and an empty watcher list.", he: "שורה 36: stock = PriceTracker(ACME, 100) יוצר את הנושא עם מחיר התחלה 100 ורשימת צופים ריקה." },
      { en: "Line 37: stock.subscribe(log_change) registers the logger function itself, not a call to it; no parentheses after log_change. It will be called later, per event.", he: "שורה 37: stock.subscribe(log_change) רושם את פונקציית הלוגר עצמה, לא קריאה אליה; אין סוגריים אחרי log_change. היא תיקרא אחר כך, לכל אירוע." },
      { en: "Line 38: stock.subscribe(alert_if_above(110)) first builds a threshold-110 watcher closure, then registers it second. Subscription order decides notification order: log before alert.", he: "שורה 38: stock.subscribe(alert_if_above(110)) קודם בונה closure צופה עם סף 110, ואז רושם אותו שני. סדר הרישום מחליט סדר הודעה: לוג לפני התראה." },
      { en: "Line 39: set_price(105) changes 100 to 105; logger prints, alert watcher checks 105 above 110, false, silent. One event, one visible reaction.", he: "שורה 39: set_price(105) משנה 100 ל-105; לוגר מדפיס, צופה התראה בודק 105 מעל 110, שקר, שקט. אירוע אחד, תגובה נראית אחת." },
      { en: "Line 40: set_price(120) changes 105 to 120; logger prints, then alert fires because 120 crosses 110. Output order log then alert matches subscription order at lines 37 to 38.", he: "שורה 40: set_price(120) משנה 105 ל-120; לוגר מדפיס, ואז התראה מופעלת כי 120 חוצה 110. סדר הפלט לוג ואז התראה תואם סדר רישום בשורות 37 עד 38." },
      { en: "Lines 36-40, short trace: ACME starts 100, two watchers subscribed; 105 logs only; 120 logs and alerts crossed 110. Subject never named logger or alert in its code; they joined by subscribing.", he: "שורות 36-40, מעקב קצר: ACME מתחיל 100, שני צופים רשומים; 105 רושם בלבד; 120 רושם ומתריע חצה 110. הנושא אף פעם לא נתן שם ללוגר או להתראה בקוד שלו; הם הצטרפו על ידי רישום." },
    ]
  },
  {
    id: "strategy-pattern",
    title: { en: "Strategy pattern: swap an algorithm without if/elif chains", he: "תבנית Strategy: החלפת אלגוריתם בלי שרשראות if/elif" },
    level: "advanced",
    description: {
      en: "What it is: Strategy is the pattern where each algorithm, each way of computing something, becomes a small interchangeable unit, and the caller picks which one to plug in, even at runtime while the program runs. It is the mirror of Observer from the previous lesson: Observer varies who reacts, Strategy varies how a computation is done. Why it exists: discount rules, sorting orders, pricing models and export formats multiply over time; choosing among them with a growing if/elif chain inside one function means every new option edits that function and risks breaking existing options. Key terms before the code: a strategy here is a function taking a total and returning a new total, all strategies share that shape so they are interchangeable; a lambda is a small anonymous function written inline; a closure, from the previous lesson, lets percent_off(rate) build a strategy remembering its rate; runtime means while the program is running, as opposed to decisions fixed in code structure. How it works: (1) define the common shape, total in, total out; (2) write each rule as a function of that shape, or a factory returning one with parameters baked in; (3) the context function, checkout, receives a strategy and calls it without knowing which rule it is; (4) swapping behavior is passing a different function, not editing a conditional; (5) new promotions are new functions, old ones untouched. Without it / the normal way: checkout(total, kind) with if kind equals percent, elif fixed, elif none grows forever, and a bug fix for one promotion can break another in the same tangled function. In Python the pattern shrinks beautifully because functions are first-class values; in class-based languages each strategy is often a small class with one method. Use it when: several algorithms for the same job exist, are chosen by configuration, user or data, or new ones keep arriving. Not when: there are two fixed cases that never change; a simple if is clearer, and strategies so tiny that a parameter would do are ceremony. In the code below: three discount strategies, full price, percent off, fixed amount off, plugged into one checkout that never knows which it applied.",
      he: "מה זה: Strategy היא התבנית שבה כל אלגוריתם, כל דרך לחשב משהו, הופך ליחידה קטנה וניתנת להחלפה, והקורא בוחר איזו לחבר, אפילו בזמן ריצה בזמן שהתוכנית רצה. היא המראה של Observer מהשיעור הקודם: Observer משנה מי מגיב, Strategy משנה איך חישוב נעשה. למה זה קיים: כללי הנחה, סדרי מיון, מודלי תמחור ופורמטי ייצוא מתרבים לאורך זמן; בחירה ביניהם עם שרשרת if/elif גדלה בתוך פונקציה אחת אומרת שכל אפשרות חדשה עורכת את הפונקציה הזו ומסכנת שבירת אפשרויות קיימות. מושגים לפני הקוד: אסטרטגיה כאן היא פונקציה שמקבלת סכום ומחזירה סכום חדש, כל האסטרטגיות חולקות את הצורה הזו ולכן ניתנות להחלפה; lambda היא פונקציה אנונימית קטנה שנכתבת בתוך שורה; closure, מהשיעור הקודם, מאפשר ל-percent_off(rate) לבנות אסטרטגיה שזוכרת את השיעור שלה; זמן ריצה פירושו בזמן שהתוכנית רצה, בניגוד להחלטות מקובעות במבנה הקוד. איך זה עובד: (1) מגדירים את הצורה המשותפת, סכום נכנס, סכום יוצא; (2) כותבים כל כלל כפונקציה בצורה הזו, או מפעל שמחזיר אחת עם פרמטרים אפויים בפנים; (3) פונקציית ההקשר, checkout, מקבלת אסטרטגיה וקוראת לה בלי לדעת איזה כלל היא; (4) החלפת התנהגות היא העברת פונקציה אחרת, לא עריכת תנאי; (5) מבצעים חדשים הם פונקציות חדשות, ישנים לא נגועים. בלי זה / בדרך הרגילה: checkout(total, kind) עם if kind שווה percent, elif fixed, elif none גדל לנצח, ותיקון באג למבצע אחד יכול לשבור אחר באותה פונקציה מסובכת. ב-Python התבנית מתכווצת יפה כי פונקציות הן ערכים ממדרגה ראשונה; בשפות מבוססות מחלקות כל אסטרטגיה היא לרוב מחלקה קטנה עם מתודה אחת. מתי כן: כשכמה אלגוריתמים לאותה עבודה קיימים, נבחרים על ידי תצורה, משתמש או נתונים, או חדשים ממשיכים להגיע. מתי לא: כשיש שני מקרים קבועים שלעולם לא משתנים; if פשוט ברור יותר, ואסטרטגיות כל כך קטנות שפרמטר היה מספיק הן טקס. בקוד למטה: שלוש אסטרטגיות הנחה, מחיר מלא, אחוז הנחה, סכום קבוע הנחה, מחוברות ל-checkout אחד שאף פעם לא יודע איזו הוא יישם."
    },
    language: "Python",
    code: `"""Strategy: swap an algorithm at runtime without if/elif chains.
Each discount rule is a small function with the same shape."""


def no_discount(total):
    return total


def percent_off(rate):
    return lambda total: total * (1 - rate)


def fixed_off(amount):
    return lambda total: max(0, total - amount)


def checkout(total, strategy):
    return round(float(strategy(total)), 2)


print("full price:", checkout(200, no_discount))
print("20% off:   ", checkout(200, percent_off(0.20)))
print("30 off:    ", checkout(200, fixed_off(30)))`,
    output: `full price: 200.0
20% off:    160.0
30 off:     170.0`,
    exercise: {
      en: "Add a buy-one-get-one strategy that receives the total and returns half, and plug it into checkout without editing checkout itself. Then write what the if/elif version would have to change to add the same promotion, and where a bug in one promotion could hide in each version.",
      he: "הוסיפו אסטרטגיית אחד פלוס אחד שמקבלת את הסכום ומחזירה חצי, וחברו אותה ל-checkout בלי לערוך את checkout עצמה. אחר כך כתבו מה גרסת ה-if/elif הייתה צריכה לשנות כדי להוסיף את אותו מבצע, ואיפה באג במבצע אחד יכול להתחבא בכל גרסה."
    },
    steps: [
      { en: "Lines 1-2: a docstring stating the pattern and the shared shape: swap algorithm at runtime, each discount rule a small function with the same shape. Same shape is what makes swapping possible.", he: "שורות 1-2: docstring שמציג את התבנית והצורה המשותפת: החלפת אלגוריתם בזמן ריצה, כל כלל הנחה פונקציה קטנה באותה צורה. אותה צורה היא מה שהופך החלפה לאפשרית." },
      { en: "Lines 5-6: no_discount(total) returns total unchanged. Even do nothing is a strategy, so checkout never needs a special case for no promotion.", he: "שורות 5-6: no_discount(total) מחזיר total ללא שינוי. אפילו לא לעשות כלום הוא אסטרטגיה, כך ש-checkout אף פעם לא צריך מקרה מיוחד לאין מבצע." },
      { en: "Line 9: percent_off(rate) is a strategy factory: it takes the rate now and returns a strategy function for later. Rate is configuration baked in at creation.", he: "שורה 9: percent_off(rate) הוא מפעל אסטרטגיות: הוא לוקח את השיעור עכשיו ומחזיר פונקציית אסטרטגיה לאחר כך. שיעור הוא תצורה אפויה ביצירה." },
      { en: "Line 10: return lambda total: total * (1 - rate) builds the strategy: a small anonymous function remembering rate through closure. percent_off(0.20) therefore means 20 percent off whenever called.", he: "שורה 10: return lambda total: total * (1 - rate) בונה את האסטרטגיה: פונקציה אנונימית קטנה שזוכרת rate דרך closure. percent_off(0.20) פירושו לכן 20 אחוז הנחה בכל קריאה." },
      { en: "Line 13: fixed_off(amount) is the parallel factory for a fixed amount discount, same outer shape as percent_off so callers treat them alike.", he: "שורה 13: fixed_off(amount) הוא המפעל המקביל להנחת סכום קבוע, אותה צורה חיצונית כמו percent_off כך שקוראים מתייחסים אליהם באותו אופן." },
      { en: "Line 14: the returned lambda subtracts amount but floors at 0 with max(0, total - amount), so a 30 discount on a 20 total gives 0, never negative. Edge protection lives inside the strategy that needs it.", he: "שורה 14: ה-lambda המוחזר מחסיר amount אבל עוצר ב-0 עם max(0, total - amount), כך שהנחת 30 על סכום 20 נותנת 0, אף פעם לא שלילי. הגנת קצה חיה בתוך האסטרטגיה שצריכה אותה." },
      { en: "Line 17: checkout(total, strategy) is the context: it receives the algorithm as a parameter. It does not receive a kind string to branch on; the decision already happened outside.", he: "שורה 17: checkout(total, strategy) הוא ההקשר: הוא מקבל את האלגוריתם כפרמטר. הוא לא מקבל מחרוזת סוג להסתעף לפיה; ההחלטה כבר קרתה בחוץ." },
      { en: "Line 18: strategy(total) calls whichever function was plugged in, float normalizes the result to a decimal number, round to 2 places money style. checkout does not know which discount it applied, and that ignorance is the design.", he: "שורה 18: strategy(total) קורא לכל פונקציה שחוברה, float מנרמל את התוצאה למספר עשרוני, round ל-2 מקומות בסגנון כסף. checkout לא יודע איזו הנחה הוא יישם, והבורות הזו היא התכנון." },
      { en: "Line 21: checkout(200, no_discount) passes the function itself, no parentheses, and prints full price 200.0. Passing a function as a value is first-class functions in action.", he: "שורה 21: checkout(200, no_discount) מעביר את הפונקציה עצמה, בלי סוגריים, ומדפיס מחיר מלא 200.0. העברת פונקציה כערך היא פונקציות ממדרגה ראשונה בפעולה." },
      { en: "Line 22: checkout(200, percent_off(0.20)) first builds a 20 percent strategy, then plugs it in, printing 160.0. Note the parentheses: percent_off is called to create the strategy.", he: "שורה 22: checkout(200, percent_off(0.20)) קודם בונה אסטרטגיית 20 אחוז, ואז מחבר אותה, ומדפיס 160.0. שימו לב לסוגריים: percent_off נקרא כדי ליצור את האסטרטגיה." },
      { en: "Line 23: checkout(200, fixed_off(30)) plugs in fixed 30 off, printing 170.0. Same checkout, third behavior, zero edits to checkout between lines 21 and 23.", he: "שורה 23: checkout(200, fixed_off(30)) מחבר הנחת 30 קבועה, ומדפיס 170.0. אותו checkout, התנהגות שלישית, אפס עריכות ל-checkout בין שורות 21 ל-23." },
      { en: "Lines 21-23, short trace: total 200 through no_discount stays 200.0; through percent_off 0.20 becomes 160.0; through fixed_off 30 becomes 170.0. Swapping behavior was passing a different function each time.", he: "שורות 21-23, מעקב קצר: סכום 200 דרך no_discount נשאר 200.0; דרך percent_off 0.20 הופך ל-160.0; דרך fixed_off 30 הופך ל-170.0. החלפת התנהגות הייתה העברת פונקציה אחרת בכל פעם." },
    ]
  },
  {
    id: "mvc-layered-architecture",
    title: { en: "MVC and layered architecture for a small app", he: "MVC והפרדת שכבות בארכיטקטורת אפליקציה קטנה" },
    level: "advanced",
    description: {
      en: "What it is: MVC splits an application into three roles so each kind of change has exactly one home. Model owns data and the rules protecting it. View turns data into something a human sees. Controller receives requests, validates them, updates the Model and chooses what the View shows. Why it exists: in one tangled file, a display tweak risks breaking data rules, a data change breaks every screen, and testing a rule requires rendering the whole app. Key terms before the code: a layer is a group of code with one responsibility and controlled dependencies; dependency direction means who may know about whom, here View and Controller may know the Model, but the Model must never import the View or print anything; a dataclass is a Python class decorator that generates the constructor and related boilerplate from field declarations; field(default_factory=list) gives each instance its own new list, avoiding the famous shared mutable default trap; validation at the border means checking user input in the Controller before the Model ever sees it; rendering means turning data into display text or pixels. How it works: (1) user action reaches the Controller as raw input; (2) Controller cleans and validates, rejecting nonsense with an error message; (3) Controller updates the Model through its methods; (4) Controller asks the View to render the new Model state; (5) the rendered text goes back to the user. Without separation / the normal way: the fat controller or smart view, where validation and calculations leak into display code and get duplicated in every screen, so fixing a rule means fixing it five times. The payoff when requirements move: a new mobile interface reuses the same Model with a new View, a database swap touches only the Model layer, business rules test without rendering anything. Use it when: an app has data, rules and more than one screen or interface, which is most real apps. Not when: a tiny script with no interface does not need three layers; discipline matters more than folder names, and for a small app this is three small classes, not a framework. In the code below: Task and TaskStore are the Model, render_tasks is the View, TaskController is the glue, and simulated clicks show add, reject empty, and toggle.",
      he: "מה זה: MVC מחלק אפליקציה לשלושה תפקידים כדי שלכל סוג שינוי יהיה בדיוק בית אחד. Model מחזיק נתונים ואת הכללים שמגינים עליהם. View הופך נתונים למשהו שאדם רואה. Controller מקבל בקשות, מאמת אותן, מעדכן את ה-Model ובוחר מה ה-View מציג. למה זה קיים: בקובץ מסובך אחד, שינוי תצוגה מסכן שבירת כללי נתונים, שינוי נתונים שובר כל מסך, ובדיקת כלל דורשת רינדור כל האפליקציה. מושגים לפני הקוד: שכבה היא קבוצת קוד עם אחריות אחת ותלויות מבוקרות; כיוון תלות פירושו מי יכול לדעת על מי, כאן View ו-Controller יכולים להכיר את ה-Model, אבל ל-Model אסור לייבא את ה-View או להדפיס משהו; dataclass הוא decorator מחלקה ב-Python שמייצר את הבנאי ובוילרפלייט קשור מהצהרות שדות; field(default_factory=list) נותן לכל מופע רשימה חדשה משלו, ומונע את מלכודת ברירת המחדל המשותפת הניתנת לשינוי המפורסמת; אימות בגבול פירושו בדיקת קלט משתמש ב-Controller לפני שה-Model בכלל רואה אותו; רינדור פירושו הפיכת נתונים לטקסט תצוגה או פיקסלים. איך זה עובד: (1) פעולת משתמש מגיעה ל-Controller כקלט גולמי; (2) Controller מנקה ומאמת, דוחה שטויות עם הודעת שגיאה; (3) Controller מעדכן את ה-Model דרך המתודות שלו; (4) Controller מבקש מה-View לרנדר את מצב ה-Model החדש; (5) הטקסט המרונדר חוזר למשתמש. בלי הפרדה / בדרך הרגילה: Controller שמן או View חכם, שבהם אימות וחישובים דולפים לקוד תצוגה ומשוכפלים בכל מסך, ולכן תיקון כלל פירושו לתקן אותו חמש פעמים. הרווח כשהדרישות זזות: ממשק נייד חדש עושה שימוש חוזר באותו Model עם View חדש, החלפת מסד נתונים נוגעת רק בשכבת ה-Model, כללי עסק נבדקים בלי לרנדר כלום. מתי כן: כשלאפליקציה יש נתונים, כללים ויותר ממסך או ממשק אחד, שזה רוב האפליקציות האמיתיות. מתי לא: סקריפט קטן בלי ממשק לא צריך שלוש שכבות; המשמעת חשובה יותר משמות תיקיות, ולאפליקציה קטנה אלה שלוש מחלקות קטנות, לא framework. בקוד למטה: Task ו-TaskStore הם ה-Model, render_tasks הוא ה-View, TaskController הוא הדבק, ולחיצות מסומלצות מציגות הוספה, דחיית ריק, והחלפת מצב."
    },
    language: "Python",
    code: `"""MVC in miniature: Model (data + rules), View (display), Controller (glue).
The Model never prints. The View never decides. The Controller connects them."""
from dataclasses import dataclass, field


# ---------- Model: what the data is, and the rules that protect it.
@dataclass
class Task:
    title: str
    done: bool = False


@dataclass
class TaskStore:
    tasks: list = field(default_factory=list)

    def add(self, title):
        task = Task(title=title)
        self.tasks.append(task)
        return task

    def toggle(self, index):
        self.tasks[index].done = not self.tasks[index].done


# ---------- View: turns data into text. No logic, no decisions.
def render_tasks(tasks):
    if not tasks:
        return "(no tasks yet)"
    lines = []
    for i, task in enumerate(tasks, start=1):
        mark = "x" if task.done else " "
        lines.append(f"{i}. [{mark}] {task.title}")
    return "\\n".join(lines)


# ---------- Controller: receives requests, validates, updates Model, picks View.
class TaskController:
    def __init__(self, store):
        self.store = store

    def add_task(self, raw_title):
        title = raw_title.strip()
        if not title:
            return "Error: title must not be empty"
        self.store.add(title)
        return render_tasks(self.store.tasks)

    def toggle_task(self, number):
        index = number - 1  # users count from 1, lists from 0
        if not 0 <= index < len(self.store.tasks):
            return "Error: no such task"
        self.store.toggle(index)
        return render_tasks(self.store.tasks)


# Simulate a user clicking around in the app.
controller = TaskController(TaskStore())
print(controller.add_task("  Buy milk  "))
print(controller.add_task("Write tests"))
print(controller.add_task("   "))
print(controller.toggle_task(1))`,
    output: `1. [ ] Buy milk
1. [ ] Buy milk
2. [ ] Write tests
Error: title must not be empty
1. [x] Buy milk
2. [ ] Write tests`,
    exercise: {
      en: "Add a delete_task(number) action to the controller with the same validation style, and a second view that renders only unfinished tasks. Notice which layers you touched and which stayed untouched, and write that down.",
      he: "הוסיפו פעולת delete_task(number) ל-Controller באותו סגנון אימות, ו-View שני שמרנדר רק משימות לא גמורות. שימו לב באילו שכבות נגעתם ואילו נשארו ללא שינוי, וכתבו זאת."
    },
    steps: [
      { en: "Lines 1-2: a docstring defining the three roles and the dependency rule: Model never prints, View never decides, Controller connects them. That rule is the architecture in one sentence.", he: "שורות 1-2: docstring שמגדיר את שלושת התפקידים וכלל התלות: Model אף פעם לא מדפיס, View אף פעם לא מחליט, Controller מחבר ביניהם. הכלל הזה הוא הארכיטקטורה במשפט אחד." },
      { en: "Line 3: imports dataclass and field from dataclasses. The Model classes below use them to declare fields without writing boilerplate constructors.", he: "שורה 3: מייבאת dataclass ו-field מתוך dataclasses. מחלקות ה-Model למטה משתמשות בהם כדי להצהיר שדות בלי לכתוב בנאי בוילרפלייט." },
      { en: "Line 6: a comment announcing the Model section: what the data is and rules protecting it. Section comments mirror the layers so readers know which rules apply where.", he: "שורה 6: הערה שמציגה את חלק ה-Model: מה הנתונים וכללים שמגינים עליהם. הערות חלק משקפות את השכבות כדי שקוראים ידעו אילו כללים חלים איפה." },
      { en: "Lines 7-8: @dataclass above class Task generates a constructor from the fields below. Task is one to-do item, pure data, no display logic.", he: "שורות 7-8: @dataclass מעל class Task מייצר בנאי מהשדות למטה. Task הוא פריט מטלה אחד, נתונים טהורים, בלי לוגיקת תצוגה." },
      { en: "Line 9: title: str declares a required text field. Task(title=...) at line 18 must supply it; the type hint documents the shape for readers and tools.", he: "שורה 9: title: str מצהיר שדה טקסט נדרש. Task(title=...) בשורה 18 חייב לספק אותו; רמז הטיפוס מתעד את הצורה לקוראים ולכלים." },
      { en: "Line 10: done: bool = False declares a boolean field defaulting to not done. New tasks start unfinished unless explicitly created done.", he: "שורה 10: done: bool = False מצהיר שדה בוליאני עם ברירת מחדל לא גמור. משימות חדשות מתחילות לא גמורות אלא אם נוצרו במפורש כגמורות." },
      { en: "Lines 13-14: @dataclass class TaskStore is the Model container: it owns the task list and the operations add and toggle. Storage and rules live together here.", he: "שורות 13-14: @dataclass class TaskStore הוא מיכל ה-Model: הוא מחזיק את רשימת המשימות ואת הפעולות add ו-toggle. אחסון וכללים חיים יחד כאן." },
      { en: "Line 15: tasks: list = field(default_factory=list) gives every TaskStore its own empty list. A plain default list would be shared between all instances, the famous Python mutable default trap.", he: "שורה 15: tasks: list = field(default_factory=list) נותן לכל TaskStore רשימה ריקה משלו. רשימת ברירת מחדל רגילה הייתה משותפת לכל המופעים, מלכודת ברירת המחדל הניתנת לשינוי המפורסמת של Python." },
      { en: "Line 17: add(self, title) is a Model operation: create and store a task. It assumes title is already valid; validation happened in the Controller before this call.", he: "שורה 17: add(self, title) היא פעולת Model: ליצור ולשמור משימה. היא מניחה ש-title כבר תקף; האימות קרה ב-Controller לפני הקריאה הזו." },
      { en: "Line 18: task = Task(title=title) builds the data object with done defaulting False. Construction is Model-internal; callers pass a title, not a Task.", he: "שורה 18: task = Task(title=title) בונה את אובייקט הנתונים עם done ברירת מחדל False. בנייה היא פנימית ל-Model; קוראים מעבירים כותרת, לא Task." },
      { en: "Line 19: self.tasks.append(task) stores the new task at the end of the list, preserving creation order for display.", he: "שורה 19: self.tasks.append(task) שומר את המשימה החדשה בסוף הרשימה, ושומר סדר יצירה לתצוגה." },
      { en: "Line 20: return task hands the created object back, useful for callers needing its identity or fields. The Controller here ignores it, but tests often use it.", he: "שורה 20: return task מחזיר את האובייקט שנוצר, שימושי לקוראים שצריכים את הזהות או השדות שלו. ה-Controller כאן מתעלם ממנו, אבל בדיקות לרוב משתמשות בו." },
      { en: "Line 22: toggle(self, index) flips one task done state by list index. Index language is Model-internal; users speak task numbers, translated by the Controller.", he: "שורה 22: toggle(self, index) הופך מצב גמור של משימה אחת לפי אינדקס רשימה. שפת אינדקס היא פנימית ל-Model; משתמשים מדברים מספרי משימות, שמתורגמים על ידי ה-Controller." },
      { en: "Line 23: self.tasks[index].done = not ...done inverts the boolean: False becomes True, True becomes False. One line, the whole state change, no display code involved.", he: "שורה 23: self.tasks[index].done = not ...done הופך את הבוליאני: False הופך ל-True, True הופך ל-False. שורה אחת, כל שינוי המצב, בלי קוד תצוגה מעורב." },
      { en: "Line 26: a comment announcing the View: turns data into text, no logic, no decisions. If a business rule appears below this line, it is in the wrong layer.", he: "שורה 26: הערה שמציגה את ה-View: הופך נתונים לטקסט, בלי לוגיקה, בלי החלטות. אם כלל עסקי מופיע מתחת לשורה הזו, הוא בשכבה הלא נכונה." },
      { en: "Line 27: render_tasks(tasks) receives data and returns display text. It does not receive the store or controller; data in, text out is the View contract.", he: "שורה 27: render_tasks(tasks) מקבל נתונים ומחזיר טקסט תצוגה. הוא לא מקבל את המאגר או ה-controller; נתונים נכנסים, טקסט יוצא הוא חוזה ה-View." },
      { en: "Lines 28-29: empty list renders as (no tasks yet) instead of blank nothing. Handling the empty state in the View keeps Controllers from special-casing display.", he: "שורות 28-29: רשימה ריקה מרונדרת כ-(no tasks yet) במקום כלום ריק. טיפול במצב הריק ב-View מונע מ-Controllers טיפול מיוחד בתצוגה." },
      { en: "Line 30: lines starts as an empty list of display strings, one per task, joined at the end. Building a list then joining beats repeated string concatenation.", he: "שורה 30: lines מתחיל כרשימה ריקה של מחרוזות תצוגה, אחת לכל משימה, מחוברות בסוף. בניית רשימה ואז חיבור מנצחת שרשור מחרוזות חוזר." },
      { en: "Line 31: enumerate(tasks, start=1) pairs each task with a human number starting at 1. Display numbering is a View concern; Model indexes stay 0-based internally.", he: "שורה 31: enumerate(tasks, start=1) מזווג כל משימה עם מספר אנושי שמתחיל ב-1. מספור תצוגה הוא עניין View; אינדקסי Model נשארים מבוססי 0 בפנים." },
      { en: "Line 32: mark is x if task.done else a space. This tiny display decision, how done looks, belongs to the View and nowhere else.", he: "שורה 32: mark הוא x אם task.done אחרת רווח. החלטת התצוגה הקטנה הזו, איך גמור נראה, שייכת ל-View ולשום מקום אחר." },
      { en: "Line 33: lines.append builds one display line like 1. [x] Buy milk from number, mark and title. The f-string is formatting only; no state changes here.", he: "שורה 33: lines.append בונה שורת תצוגה אחת כמו 1. [x] Buy milk ממספר, סימון וכותרת. ה-f-string הוא עיצוב בלבד; שום מצב לא משתנה כאן." },
      { en: "Line 34: return join(lines) with newline separator produces the multi-line text block. The View returns text; printing it is the caller job, keeping View testable.", he: "שורה 34: return join(lines) עם מפריד שורה חדשה מייצר את בלוק הטקסט הרב-שורתי. ה-View מחזיר טקסט; הדפסתו היא תפקיד הקורא, ושומרת את ה-View ניתן לבדיקה." },
      { en: "Line 37: a comment announcing the Controller: receives requests, validates, updates Model, picks View. Four verbs, the whole glue job.", he: "שורה 37: הערה שמציגה את ה-Controller: מקבל בקשות, מאמת, מעדכן Model, בוחר View. ארבעה פעלים, כל תפקיד הדבק." },
      { en: "Line 38: class TaskController holds the glue logic. It knows Model and View; neither knows it exists, dependency direction preserved.", he: "שורה 38: class TaskController מחזיק את לוגיקת הדבק. הוא מכיר Model ו-View; אף אחד מהם לא יודע שהוא קיים, כיוון תלות נשמר." },
      { en: "Lines 39-40: constructor receives the store and saves it as self.store. Injecting the Model from outside, line 58, lets tests supply a fresh store per test.", he: "שורות 39-40: בנאי מקבל את המאגר ושומר אותו כ-self.store. הזרקת ה-Model מבחוץ, שורה 58, מאפשרת לבדיקות לספק מאגר חדש לכל בדיקה." },
      { en: "Line 42: add_task(raw_title) receives raw user input, named raw to signal it is untrusted and uncleaned. Naming input by trust level prevents accidental use.", he: "שורה 42: add_task(raw_title) מקבל קלט משתמש גולמי, נקרא raw כדי לסמן שהוא לא מהימן ולא מנוקה. מתן שם לקלט לפי רמת אמון מונע שימוש מקרי." },
      { en: "Line 43: title = raw_title.strip() removes surrounding spaces, so two spaces around Buy milk become clean Buy milk. Cleaning at the border keeps Model data tidy.", he: "שורה 43: title = raw_title.strip() מסיר רווחים מסביב, כך ששני רווחים סביב Buy milk הופכים ל-Buy milk נקי. ניקוי בגבול שומר נתוני Model מסודרים." },
      { en: "Lines 44-45: if title is empty after stripping, return an error message and change nothing. Validation failure is a Controller answer, not a Model exception or a View decision.", he: "שורות 44-45: אם title ריק אחרי חיתוך, מחזירים הודעת שגיאה ולא משנים כלום. כשל אימות הוא תשובת Controller, לא חריגת Model או החלטת View." },
      { en: "Line 46: self.store.add(title) updates the Model with the clean title. Only now, after validation, does state change.", he: "שורה 46: self.store.add(title) מעדכן את ה-Model עם הכותרת הנקייה. רק עכשיו, אחרי אימות, המצב משתנה." },
      { en: "Line 47: return render_tasks(self.store.tasks) asks the View to render the new state and returns that text. Controller picks the View; View does the formatting.", he: "שורה 47: return render_tasks(self.store.tasks) מבקש מה-View לרנדר את המצב החדש ומחזיר את הטקסט הזה. Controller בוחר את ה-View; View עושה את העיצוב." },
      { en: "Line 49: toggle_task(number) receives a human task number, counting from 1 as displayed. Translation to Model language happens next line.", he: "שורה 49: toggle_task(number) מקבל מספר משימה אנושי, ספירה מ-1 כפי שמוצג. תרגום לשפת Model קורה בשורה הבאה." },
      { en: "Line 50: index = number - 1 converts user counting to list counting, with a comment saying why. Off-by-one translation lives in exactly one place, the Controller border.", he: "שורה 50: index = number - 1 ממיר ספירת משתמש לספירת רשימה, עם הערה שאומרת למה. תרגום סטייה באחד חי בדיוק במקום אחד, גבול ה-Controller." },
      { en: "Lines 51-52: range check: if index is outside 0 to length minus 1, return Error: no such task. The Model toggle at line 23 can then assume a valid index and stay simple.", he: "שורות 51-52: בדיקת טווח: אם index מחוץ ל-0 עד אורך פחות 1, מחזירים Error: no such task. ה-toggle של ה-Model בשורה 23 יכול אז להניח אינדקס תקף ולהישאר פשוט." },
      { en: "Line 53: self.store.toggle(index) flips the task state in the Model. Controller validated and translated; Model changed state; responsibilities stayed separate.", he: "שורה 53: self.store.toggle(index) הופך את מצב המשימה ב-Model. Controller אימת ותרגם; Model שינה מצב; אחריויות נשארו נפרדות." },
      { en: "Line 54: returns the re-rendered task list, so the user sees the new mark immediately. Same View call as line 47, consistent display after every action.", he: "שורה 54: מחזיר את רשימת המשימות מרונדרת מחדש, כך שהמשתמש רואה את הסימון החדש מיד. אותה קריאת View כמו שורה 47, תצוגה עקבית אחרי כל פעולה." },
      { en: "Line 57: a comment: simulate a user clicking around. The lines below are the outside world; everything above was the app structure.", he: "שורה 57: הערה: לדמות משתמש לוחץ מסביב. השורות למטה הן העולם החיצוני; כל מה שמעל היה מבנה האפליקציה." },
      { en: "Line 58: controller = TaskController(TaskStore()) wires a fresh Model into the Controller. Wiring at the edge, main, is where concrete choices belong.", he: "שורה 58: controller = TaskController(TaskStore()) מחווט Model חדש לתוך ה-Controller. חיווט בקצה, main, הוא המקום שבו בחירות קונקרטיות שייכות." },
      { en: "Line 59: add_task with spaces around Buy milk prints 1. [ ] Buy milk: stripped, stored, rendered. Three layers cooperated in one call.", he: "שורה 59: add_task עם רווחים סביב Buy milk מדפיס 1. [ ] Buy milk: נחתך, נשמר, רונדר. שלוש שכבות שיתפו פעולה בקריאה אחת." },
      { en: "Line 60: add_task Write tests prints both tasks numbered 1 and 2, proving state accumulated in the Model between calls.", he: "שורה 60: add_task Write tests מדפיס את שתי המשימות ממוספרות 1 ו-2, ומוכיח שמצב הצטבר ב-Model בין קריאות." },
      { en: "Line 61: add_task with only spaces prints the empty-title error and adds nothing. Validation at the border protected the Model from junk.", he: "שורה 61: add_task עם רווחים בלבד מדפיס את שגיאת הכותרת הריקה ולא מוסיף כלום. אימות בגבול הגן על ה-Model מזבל." },
      { en: "Line 62: toggle_task(1) flips Buy milk to done and prints 1. [x] Buy milk above 2. [ ] Write tests. User number 1 became index 0 inside, invisibly.", he: "שורה 62: toggle_task(1) הופך Buy milk לגמור ומדפיס 1. [x] Buy milk מעל 2. [ ] Write tests. מספר משתמש 1 הפך לאינדקס 0 בפנים, בלי להיראות." },
      { en: "Lines 58-62, short trace: add Buy milk shows one open task; add Write tests shows two; spaces-only is rejected with error; toggle 1 marks Buy milk x. Model held state, View formatted, Controller validated and translated.", he: "שורות 58-62, מעקב קצר: הוספת Buy milk מציגה משימה פתוחה אחת; הוספת Write tests מציגה שתיים; רווחים בלבד נדחים עם שגיאה; toggle 1 מסמן Buy milk ב-x. Model החזיק מצב, View עיצב, Controller אימת ותרגם." },
    ]
  },
  {
    id: "git-branches-merge-conflicts",
    title: { en: "Git 1: branches and merging back into main", he: "Git 1: branches ומיזוג בחזרה ל-main" },
    level: "intermediate",
    description: {
      en: "What it is: a branch is a lightweight movable pointer to a commit, one saved snapshot in Git history. main is the principal branch; a feature branch is a parallel line of commits for one piece of work. Merging joins two histories back together with a merge commit that has two parents. Why branches exist: work in progress should not break the stable line everyone else builds on, and several features should proceed in parallel without stepping on each other. Because a branch is only a pointer, creating one is instant and cheap, unlike copying a whole folder. Key terms before the code: a commit is a snapshot plus a message and a parent pointer; HEAD is where you currently are, usually the tip of your current branch; git switch moves HEAD to a branch and updates your files to match; git pull downloads and integrates the latest main from the remote, the shared copy on a server; staging with git add marks changes for the next commit; the graph log draws history lines joining and splitting. How it works: (1) update main; (2) create and switch to a feature branch; (3) edit, stage, commit in small meaningful steps, each commit moving only your branch pointer; (4) switch back to main; (5) merge the feature branch, Git combines changes automatically when they touch different lines or files; (6) inspect the graph to see the two lines join. Without branches / the normal way: everyone commits straight to main, half-finished work ships, and undoing one feature means untangling it from everyone else changes. Use a branch when: any feature or fix beyond a trivial one-line change, which is nearly always in team work; one branch per feature keeps review and rollback clean. Not when: do not let a branch live for weeks drifting far from main; pull main often or merge it in, because distance is what makes the eventual merge painful, as the next lesson shows. The output below is an example from a small demo repository; hashes and names will differ on your machine. In the code below: branch off, commit a login title, merge back cleanly, and read the graph.",
      he: "מה זה: branch הוא מצביע קל ונייד ל-commit, תמונת מצב שמורה אחת בהיסטוריית Git. main הוא ה-branch הראשי; branch של פיצ'ר הוא קו מקביל של commits לחתיכת עבודה אחת. מיזוג (merge) מאחד שתי היסטוריות בחזרה עם commit מיזוג שיש לו שני הורים. למה branches קיימים: עבודה בתהליך לא צריכה לשבור את הקו היציב שכולם בונים עליו, וכמה פיצ'רים צריכים להתקדם במקביל בלי לדרוך זה על זה. מכיוון ש-branch הוא רק מצביע, יצירתו מיידית וזולה, בניגוד להעתקת תיקייה שלמה. מושגים לפני הקוד: commit הוא תמונת מצב בתוספת הודעה ומצביע הורה; HEAD הוא איפה אתם נמצאים כרגע, בדרך כלל קצה ה-branch הנוכחי שלכם; git switch מזיז את HEAD ל-branch ומעדכן את הקבצים שלכם בהתאם; git pull מוריד ומשלב את ה-main העדכני מה-remote, העותק המשותף על שרת; staging עם git add מסמן שינויים ל-commit הבא; לוג הגרף מצייר קווי היסטוריה שמתאחדים ומתפצלים. איך זה עובד: (1) מעדכנים main; (2) יוצרים ועוברים ל-branch פיצ'ר; (3) עורכים, מוסיפים ל-stage, עושים commit בצעדים קטנים ומשמעותיים, כל commit מזיז רק את מצביע ה-branch שלכם; (4) חוזרים ל-main; (5) ממזגים את branch הפיצ'ר, Git משלב שינויים אוטומטית כשהם נוגעים בשורות או בקבצים שונים; (6) בודקים את הגרף כדי לראות את שני הקווים מתאחדים. בלי branches / בדרך הרגילה: כולם עושים commit ישר ל-main, עבודה חצי גמורה יוצאת, וביטול פיצ'ר אחד פירושו להתיר אותו משינויי כולם. מתי כן branch: כל פיצ'ר או תיקון מעבר לשינוי שורה טריוויאלי, שזה כמעט תמיד בעבודת צוות; branch אחד לכל פיצ'ר שומר סקירה וחזרה לאחור נקיים. מתי לא: לא נותנים ל-branch לחיות שבועות ולהתרחק מ-main; מושכים main לעיתים קרובות או ממזגים אותו פנימה, כי מרחק הוא מה שהופך את המיזוג הסופי לכואב, כפי שהשיעור הבא מציג. הפלט למטה הוא דוגמה מריפו הדגמה קטן; hashes ושמות יהיו שונים במחשב שלכם. בקוד למטה: פותחים branch, עושים commit לכותרת התחברות, ממזגים בחזרה בצורה נקייה, וקוראים את הגרף."
    },
    language: "Bash",
    code: `# 1. Start from an up-to-date main, then branch off for the feature.
git switch main
git pull
git switch -c feature/login

# 2. Work and commit in small, meaningful steps on your branch.
#    (edit app.py: change the title line to include Login)
git add app.py
git commit -m "Add login title"

# 3. Meanwhile main gained a different file change, no overlap.
git switch main
git merge feature/login
# Different lines or files merge automatically, no decision needed.

# 4. Inspect the joined history as a graph.
git log --oneline --graph --decorate -5`,
    output: `$ git merge feature/login
Merge made by the 'ort' strategy.
 app.py | 2 +-
 1 file changed, 1 insertion(+), 1 deletion(-)
$ git log --oneline --graph --decorate -5
*   66fc01d (HEAD -> main) Merge branch 'feature/login'
|\\
| * 373b727 (feature/login) Add login title
* | e569380 Update readme
|/
* 28d3ebf Initial shop`,
    exercise: {
      en: "In a throwaway repository, commit one file, branch, change a line on the branch, change a different file on main, then merge and draw the graph from git log --oneline --graph. Write which commits each branch pointer names before and after the merge.",
      he: "בריפו חד פעמי, עשו commit לקובץ אחד, פתחו branch, שנו שורה ב-branch, שנו קובץ אחר ב-main, ואז מזגו וציירו את הגרף מתוך git log --oneline --graph. כתבו אילו commits כל מצביע branch נותן שם לפני המיזוג ואחריו."
    },
    steps: [
      { en: "Line 1: a comment for step 1: start from up-to-date main, then branch off. Branching from stale main means your feature is built on old code and merging hurts later.", he: "שורה 1: הערה לצעד 1: מתחילים מ-main מעודכן, ואז פותחים branch. פתיחת branch מ-main מיושן אומרת שהפיצ'ר שלכם נבנה על קוד ישן והמיזוג יכאב אחר כך." },
      { en: "Line 2: git switch main moves HEAD to main and updates files to main snapshot. You must be on main before pulling and branching from it.", he: "שורה 2: git switch main מזיז את HEAD ל-main ומעדכן קבצים לתמונת המצב של main. חייבים להיות על main לפני משיכה ופתיחת branch ממנו." },
      { en: "Line 3: git pull downloads the latest main from the remote and integrates it. Now your local main matches the team main, the correct base for new work.", he: "שורה 3: git pull מוריד את ה-main העדכני מה-remote ומשלב אותו. עכשיו ה-main המקומי שלכם תואם את main הצוות, הבסיס הנכון לעבודה חדשה." },
      { en: "Line 4: git switch -c feature/login creates the branch pointer at the current commit and switches to it in one command. From now commits land on feature/login; main stays untouched.", he: "שורה 4: git switch -c feature/login יוצר את מצביע ה-branch ב-commit הנוכחי ועובר אליו בפקודה אחת. מעכשיו commits נוחתים על feature/login; main נשאר ללא שינוי." },
      { en: "Lines 6-7: comments for step 2: work and commit in small meaningful steps; the edit here changes the title line in app.py to include Login. Small commits make review and rollback precise.", he: "שורות 6-7: הערות לצעד 2: עובדים ועושים commit בצעדים קטנים ומשמעותיים; העריכה כאן משנה את שורת הכותרת ב-app.py כך שתכלול Login. commits קטנים הופכים סקירה וחזרה לאחור למדויקות." },
      { en: "Line 8: git add app.py stages the edited file, marking exactly this change for the next commit. Staging lets you commit part of your edits and leave the rest for later.", he: "שורה 8: git add app.py מוסיף את הקובץ הערוך ל-stage, ומסמן בדיוק את השינוי הזה ל-commit הבא. staging מאפשר לעשות commit לחלק מהעריכות ולהשאיר את השאר לאחר כך." },
      { en: "Line 9: git commit -m with message Add login title creates the snapshot and moves feature/login pointer to it. Main pointer did not move; histories have diverged by one commit.", he: "שורה 9: git commit -m עם הודעה Add login title יוצר את תמונת המצב ומזיז את מצביע feature/login אליה. מצביע main לא זז; ההיסטוריות התפצלו ב-commit אחד." },
      { en: "Line 11: a comment: meanwhile main gained a different file change, no overlap. This is the clean-merge case; overlapping same-line changes are the next lesson.", he: "שורה 11: הערה: בינתיים main קיבל שינוי קובץ אחר, בלי חפיפה. זה מקרה המיזוג הנקי; שינויי אותה שורה חופפים הם השיעור הבא." },
      { en: "Line 12: git switch main returns HEAD to main; files update to main snapshot, login title temporarily disappears from the working files because it lives on the feature branch.", he: "שורה 12: git switch main מחזיר את HEAD ל-main; קבצים מתעדכנים לתמונת main, כותרת ההתחברות נעלמת זמנית מהקבצים העובדים כי היא חיה ב-branch הפיצ'ר." },
      { en: "Line 13: git merge feature/login joins the feature history into main. Because changes touched different files, Git combines them automatically and creates a merge commit with two parents.", he: "שורה 13: git merge feature/login מאחד את היסטוריית הפיצ'ר לתוך main. מכיוון ששינויים נגעו בקבצים שונים, Git משלב אותם אוטומטית ויוצר commit מיזוג עם שני הורים." },
      { en: "Line 14: a comment: different lines or files merge automatically, no decision needed. Git only asks a human when both sides changed the same lines, the conflict case.", he: "שורה 14: הערה: שורות או קבצים שונים מתמזגים אוטומטית, לא צריך החלטה. Git מבקש אדם רק כששני הצדדים שינו את אותן שורות, מקרה הקונפליקט." },
      { en: "Line 16: a comment for step 4: inspect joined history as a graph. Verifying the merge shape is part of finishing, not optional decoration.", he: "שורה 16: הערה לצעד 4: לבדוק היסטוריה מאוחדת כגרף. אימות צורת המיזוג הוא חלק מהסיום, לא קישוט אופציונלי." },
      { en: "Line 17: git log --oneline --graph --decorate -5 shows the last five commits, one line each, with branch lines drawn and pointers labeled. HEAD -> main marks where you are; feature/login marks the merged branch tip.", he: "שורה 17: git log --oneline --graph --decorate -5 מציג את חמשת ה-commits האחרונים, שורה אחת לכל אחד, עם קווי branch מצוירים ומצביעים מתויגים. HEAD -> main מסמן איפה אתם; feature/login מסמן את קצה ה-branch הממוזג." },
      { en: "Lines 4-17, short trace: branch feature/login from updated main, commit Add login title moves only that pointer, switch to main, merge creates merge commit joining both lines, graph shows the fork and join. Main now contains the login title.", he: "שורות 4-17, מעקב קצר: branch feature/login מ-main מעודכן, commit Add login title מזיז רק את המצביע הזה, מעבר ל-main, מיזוג יוצר commit מיזוג שמאחד את שני הקווים, גרף מציג את ההתפצלות והאיחוד. main עכשיו מכיל את כותרת ההתחברות." },
    ]
  },
  {
    id: "git-merge-conflicts",
    title: { en: "Git 2: resolving merge conflicts step by step", he: "Git 2: פתרון קונפליקטי מיזוג צעד צעד" },
    level: "intermediate",
    description: {
      en: "What it is: a merge conflict is Git stopping a merge and asking a human to decide, because both branches changed the same lines since they diverged. You know branches and clean merging from the previous lesson; this lesson is only the overlapping case. Why it exists: Git can combine different lines or files automatically, but when main says title = My Shop and the feature says title = Shop - Login for the same line, any automatic choice could silently delete someone work. Refusing to guess is protection, not failure. Key terms before the code: HEAD in the markers means your current branch version, here main; the incoming version is the branch being merged, feature/login; conflict markers are the three marker lines Git writes into the file, <<<<<<<, ======= and >>>>>>>, separating the two versions; UU in git status --short means both sides updated the file; staging the resolved file with git add marks the conflict as resolved; git merge --continue finishes the merge commit after resolution; git merge --abort cancels the whole merge and restores the exact state before it. How it works: (1) merge stops with CONFLICT message, repository is mid-merge, nothing is lost; (2) git status --short lists conflicted files; (3) open each file, read both versions between markers, write the final combined text, delete all three marker lines; (4) git add each resolved file; (5) git merge --continue creates the merge commit; (6) inspect the graph. Without knowing this / the normal way: panic, deleting branches, or picking one side blindly and losing the other change. Two habits prevent most pain: pull main often so your branch never drifts far, and keep commits small so overlaps stay small. Use abort when: the conflict looks hopeless or you merged the wrong branch; aborting is safe and makes experimenting with merges much less scary. Not when: do not resolve by deleting markers without reading both versions, and do not commit marker lines into the file. The output below is an example; hashes and names will differ on your machine. In the code below: a same-line conflict on the shop title, resolved by combining both changes into My Shop - Login.",
      he: "מה זה: קונפליקט מיזוג הוא Git עוצר מיזוג ומבקש מאדם להחליט, כי שני ה-branches שינו את אותן שורות מאז שהתפצלו. branches ומיזוג נקי מכירים מהשיעור הקודם; השיעור הזה הוא רק המקרה החופף. למה זה קיים: Git יכול לשלב שורות או קבצים שונים אוטומטית, אבל כש-main אומר title = My Shop והפיצ'ר אומר title = Shop - Login לאותה שורה, כל בחירה אוטומטית יכולה למחוק בשקט עבודה של מישהו. סירוב לנחש הוא הגנה, לא כישלון. מושגים לפני הקוד: HEAD בסמנים פירושו גרסת ה-branch הנוכחי שלכם, כאן main; הגרסה הנכנסת היא ה-branch שממוזג, feature/login; סמני קונפליקט הם שלוש שורות הסמנים ש-Git כותב לקובץ, <<<<<<<, ======= ו->>>>>>>, שמפרידות בין שתי הגרסאות; UU ב-git status --short פירושו ששני הצדדים עדכנו את הקובץ; הוספת הקובץ הפתור ל-stage עם git add מסמנת את הקונפליקט כפתור; git merge --continue מסיים את commit המיזוג אחרי הפתרון; git merge --abort מבטל את כל המיזוג ומשחזר את המצב המדויק שלפניו. איך זה עובד: (1) מיזוג עוצר עם הודעת CONFLICT, הריפו באמצע מיזוג, שום דבר לא אבד; (2) git status --short רושם קבצים מתנגשים; (3) פותחים כל קובץ, קוראים את שתי הגרסאות בין הסמנים, כותבים את הטקסט המשולב הסופי, מוחקים את שלוש שורות הסמנים; (4) git add לכל קובץ פתור; (5) git merge --continue יוצר את commit המיזוג; (6) בודקים את הגרף. בלי לדעת את זה / בדרך הרגילה: בהלה, מחיקת branches, או בחירת צד אחד בעיוורון ואיבוד השינוי האחר. שני הרגלים מונעים את רוב הכאב: למשוך main לעיתים קרובות כדי שה-branch לא יתרחק, ולשמור commits קטנים כדי שחפיפות יישארו קטנות. מתי כן abort: כשהקונפליקט נראה חסר תקווה או מיזגתם את ה-branch הלא נכון; ביטול בטוח והופך ניסויים במיזוגים להרבה פחות מפחידים. מתי לא: לא פותרים על ידי מחיקת סמנים בלי לקרוא את שתי הגרסאות, ולא עושים commit לשורות סמנים לתוך הקובץ. הפלט למטה הוא דוגמה; hashes ושמות יהיו שונים במחשב שלכם. בקוד למטה: קונפליקט אותה שורה על כותרת החנות, נפתר על ידי שילוב שני השינויים ל-My Shop - Login."
    },
    language: "Bash",
    code: `# Both branches changed the SAME line since they diverged.
git switch main
git merge feature/login
# Git cannot decide between the two versions of that line: conflict.

# 1. See exactly which files conflict (UU = both sides updated).
git status --short

# 2. Open app.py. It now contains conflict markers:
#    <<<<<<< HEAD
#    title = "My Shop"
#    =======
#    title = "Shop - Login"
#    >>>>>>> feature/login
#    Edit it into the final combined version and delete all markers:
#    title = "My Shop - Login"

# 3. Stage the resolved file and finish the merge commit.
git add app.py
git merge --continue

# 4. Inspect the joined history as a graph.
git log --oneline --graph --decorate -5

# Escape hatch, any time before finishing the merge:
# git merge --abort   # back to exactly how things were before the merge`,
    output: `$ git merge feature/login
Auto-merging app.py
CONFLICT (content): Merge conflict in app.py
Automatic merge failed; fix conflicts and then commit the result.
$ git status --short
UU app.py
$ git add app.py
$ git merge --continue
[main 66fc01d] Merge branch 'feature/login'
$ git log --oneline --graph --decorate -5
*   66fc01d (HEAD -> main) Merge branch 'feature/login'
|\\
| * 373b727 (feature/login) Add login title
* | e569380 Rename shop
|/
* 28d3ebf Initial shop`,
    exercise: {
      en: "Create a throwaway repository, commit one line, branch, change that line differently on both branches, and merge to produce a real conflict. Resolve it by combining both versions, finish with git merge --continue, and draw the graph. Then repeat and use git merge --abort instead, confirming the state is restored.",
      he: "צרו ריפו חד פעמי, עשו commit לשורה אחת, פתחו branch, שנו את אותה שורה אחרת בשני ה-branches, ומזגו כדי לייצר קונפליקט אמיתי. פתרו אותו על ידי שילוב שתי הגרסאות, סיימו עם git merge --continue, וציירו את הגרף. אחר כך חזרו והשתמשו ב-git merge --abort במקום זאת, ואשרו שהמצב שוחזר."
    },
    steps: [
      { en: "Line 1: a comment stating the setup: both branches changed the same line since they diverged. Same line is the trigger; different lines would have merged cleanly as in the previous lesson.", he: "שורה 1: הערה שמציגה את ההכנה: שני ה-branches שינו את אותה שורה מאז שהתפצלו. אותה שורה היא הטריגר; שורות שונות היו מתמזגות בצורה נקייה כמו בשיעור הקודם." },
      { en: "Line 2: git switch main puts you on the receiving branch. Conflicts are resolved on the branch you merge into, here main, so HEAD will mean main version in the markers.", he: "שורה 2: git switch main שם אתכם על ה-branch המקבל. קונפליקטים נפתרים על ה-branch שממזגים לתוכו, כאן main, ולכן HEAD יאמר גרסת main בסמנים." },
      { en: "Line 3: git merge feature/login starts the merge and stops with CONFLICT in app.py, as the output shows. The repository is now mid-merge; this is a paused state, not damage.", he: "שורה 3: git merge feature/login מתחיל את המיזוג ועוצר עם CONFLICT ב-app.py, כפי שהפלט מציג. הריפו עכשיו באמצע מיזוג; זה מצב מושהה, לא נזק." },
      { en: "Line 4: a comment: Git cannot decide between the two versions. Naming the reason prevents treating the stop as an error to force through.", he: "שורה 4: הערה: Git לא יכול להחליט בין שתי הגרסאות. מתן שם לסיבה מונע התייחסות לעצירה כשגיאה לכפות דרכה." },
      { en: "Line 6: a comment for step 1: see exactly which files conflict, UU means both sides updated. Start from the list, not from guessing files.", he: "שורה 6: הערה לצעד 1: לראות בדיוק אילו קבצים מתנגשים, UU פירושו שני הצדדים עדכנו. מתחילים מהרשימה, לא מניחוש קבצים." },
      { en: "Line 7: git status --short prints UU app.py, the one conflicted file. In a big merge this list is your work queue; resolve and stage one file at a time.", he: "שורה 7: git status --short מדפיס UU app.py, הקובץ המתנגש האחד. במיזוג גדול הרשימה הזו היא תור העבודה שלכם; פותרים ומוסיפים ל-stage קובץ אחד בכל פעם." },
      { en: "Line 9: a comment for step 2: open app.py, it contains conflict markers. The file on disk now holds both versions plus markers, ready for your edit.", he: "שורה 9: הערה לצעד 2: לפתוח את app.py, הוא מכיל סמני קונפליקט. הקובץ על הדיסק מחזיק עכשיו את שתי הגרסאות בתוספת סמנים, מוכן לעריכה שלכם." },
      { en: "Line 10: <<<<<<< HEAD opens the current branch section. Everything until the equals marker is main version of the line.", he: "שורה 10: <<<<<<< HEAD פותח את חלק ה-branch הנוכחי. כל מה שעד סמן השוויון הוא גרסת main של השורה." },
      { en: "Line 11: title = My Shop is main change: someone renamed the shop. Deleting this blindly would lose that rename.", he: "שורה 11: title = My Shop הוא שינוי main: מישהו שינה את שם החנות. מחיקת זה בעיוורון תאבד את שינוי השם הזה." },
      { en: "Line 12: ======= separates the two versions. Above is ours, current branch; below is theirs, incoming branch. That orientation is worth memorizing.", he: "שורה 12: ======= מפריד בין שתי הגרסאות. מעל הוא שלנו, branch נוכחי; מתחת הוא שלהם, branch נכנס. הכיוון הזה שווה שינון." },
      { en: "Line 13: title = Shop - Login is the feature branch change: login added to the old shop name. Both changes carry intent worth keeping.", he: "שורה 13: title = Shop - Login הוא שינוי branch הפיצ'ר: התחברות נוספה לשם החנות הישן. שני השינויים נושאים כוונה ששווה לשמור." },
      { en: "Line 14: >>>>>>> feature/login closes the incoming section and names its source branch. After this line, normal file content resumes.", he: "שורה 14: >>>>>>> feature/login סוגר את החלק הנכנס ונותן שם ל-branch המקור שלו. אחרי השורה הזו, תוכן קובץ רגיל ממשיך." },
      { en: "Lines 15-16: comments showing the resolution: edit into the final combined version title = My Shop - Login and delete all markers. Combining preserves rename plus login; neither side alone was correct anymore.", he: "שורות 15-16: הערות שמציגות את הפתרון: לערוך לגרסה המשולבת הסופית title = My Shop - Login ולמחוק את כל הסמנים. שילוב שומר שינוי שם בתוספת התחברות; אף צד לבד לא היה נכון יותר." },
      { en: "Line 18: a comment for step 3: stage the resolved file and finish the merge commit. Editing alone does not tell Git you are done; staging does.", he: "שורה 18: הערה לצעד 3: להוסיף את הקובץ הפתור ל-stage ולסיים את commit המיזוג. עריכה לבד לא אומרת ל-Git שסיימתם; staging כן." },
      { en: "Line 19: git add app.py marks the conflict resolved and stages the combined version. Forgetting this add is the most common reason a merge seems stuck.", he: "שורה 19: git add app.py מסמן את הקונפליקט כפתור ומוסיף את הגרסה המשולבת ל-stage. לשכוח את ה-add הזה היא הסיבה הנפוצה ביותר שמיזוג נראה תקוע." },
      { en: "Line 20: git merge --continue creates the merge commit, output shows main with the merge hash. The mid-merge state ends; main now contains both histories and the combined line.", he: "שורה 20: git merge --continue יוצר את commit המיזוג, הפלט מציג main עם hash המיזוג. מצב אמצע המיזוג מסתיים; main עכשיו מכיל את שתי ההיסטוריות ואת השורה המשולבת." },
      { en: "Line 22: a comment for step 4: inspect joined history as a graph. Verification after conflict resolution matters because the combined result is human-made.", he: "שורה 22: הערה לצעד 4: לבדוק היסטוריה מאוחדת כגרף. אימות אחרי פתרון קונפליקט חשוב כי התוצאה המשולבת נעשתה על ידי אדם." },
      { en: "Line 23: git log graph shows merge commit on main, feature commit on the side line, Rename shop on main line, joining at Initial shop. Reading this graph is the fastest way to understand what any merge did.", he: "שורה 23: גרף git log מציג commit מיזוג על main, commit פיצ'ר על הקו הצדדי, Rename shop על קו main, מתאחדים ב-Initial shop. קריאת הגרף הזה היא הדרך המהירה ביותר להבין מה כל מיזוג עשה." },
      { en: "Lines 25-26: comments with the escape hatch: git merge --abort any time before finishing returns to exactly how things were before the merge. Knowing this makes conflicts calm instead of scary.", he: "שורות 25-26: הערות עם דרך המילוט: git merge --abort בכל זמן לפני הסיום מחזיר בדיוק לאיך שהדברים היו לפני המיזוג. לדעת את זה הופך קונפליקטים לרגועים במקום מפחידים." },
      { en: "Lines 3-23, short trace: merge stops on same-line title conflict, status shows UU app.py, markers show My Shop versus Shop - Login, combined edit My Shop - Login is staged, merge --continue commits, graph shows the join.", he: "שורות 3-23, מעקב קצר: מיזוג עוצר על קונפליקט כותרת באותה שורה, status מציג UU app.py, סמנים מציגים My Shop מול Shop - Login, עריכה משולבת My Shop - Login נכנסת ל-stage, merge --continue עושה commit, גרף מציג את האיחוד." },
    ]
  },
  {
    id: "git-rebase-cherry-pick-stash-pr",
    title: { en: "Git 3: rebase, replaying your commits on latest main", he: "Git 3: rebase, ניגון מחדש של ה-commits על main העדכני" },
    level: "advanced",
    description: {
      en: "What it is: rebase replays your branch commits, one by one, on top of the latest main, producing a straight readable history instead of a merge commit. You know branches and merging from previous lessons; rebase is the alternative way to integrate the same changes. Why it exists: a merge commit records that histories joined, which is honest, but many merge commits make history hard to read; rebasing your own feature before merging keeps the story linear: main commits, then your commits, as if you started today. Key terms before the code: origin is the remote, the shared server copy; origin/main is your local snapshot of the remote main, refreshed by git fetch; fetch downloads remote state without touching your files or branches, unlike pull which also integrates; replay means re-applying each commit change onto the new base, creating new commits; a commit hash is the unique id computed from content and parent, so replayed commits get new hashes even with identical changes; rewriting history means replacing commits with new ones, which is exactly what rebase does. How it works: (1) fetch the latest remote state; (2) switch to your feature branch; (3) rebase onto origin/main, Git sets your commits aside, fast-forwards to latest main, replays each commit; (4) a conflict can appear per commit, fix, git add, git rebase --continue, or git rebase --abort to return to safety; (5) your branch now sits on top of current main, ready to merge cleanly or open a pull request. The golden rule: never rebase a branch other people have already pulled, because their copies point at old hashes and your rewritten ones diverge, forcing messy duplicate histories for everyone. Rebase your own branch freely; merge shared ones. Without rebase / the normal way: merging is always safe and preserves exact history; many teams merge only, and that is a legitimate choice. Use rebase when: updating your own unpublished or solo feature branch onto main for a clean linear story. Not when: the branch is shared, already reviewed as-is, or history honesty matters more than linearity. The output below is an example; hashes and names will differ. In the code below: fetch, switch, rebase, with conflict and abort instructions in comments.",
      he: "מה זה: rebase מנגן מחדש את commits ה-branch שלכם, אחד אחד, על גבי ה-main העדכני ביותר, ומייצר היסטוריה ישרה וקריאה במקום commit מיזוג. branches ומיזוג מכירים מהשיעורים הקודמים; rebase הוא הדרך החלופית לשלב את אותם שינויים. למה זה קיים: commit מיזוג מתעד שהיסטוריות התאחדו, וזה כן, אבל הרבה commits מיזוג הופכים היסטוריה לקשה לקריאה; rebase לפיצ'ר שלכם לפני מיזוג שומר את הסיפור לינארי: commits של main, ואז ה-commits שלכם, כאילו התחלתם היום. מושגים לפני הקוד: origin הוא ה-remote, העותק המשותף על השרת; origin/main הוא תמונת המצב המקומית שלכם של main המרוחק, שמתרעננת על ידי git fetch; fetch מוריד מצב מרוחק בלי לגעת בקבצים או ב-branches שלכם, בניגוד ל-pull שגם משלב; ניגון מחדש פירושו יישום מחדש של כל שינוי commit על הבסיס החדש, ויצירת commits חדשים; hash של commit הוא המזהה היחיד שמחושב מתוכן והורה, ולכן commits מנוגנים מחדש מקבלים hashes חדשים גם עם שינויים זהים; שכתוב היסטוריה פירושו החלפת commits בחדשים, וזה בדיוק מה ש-rebase עושה. איך זה עובד: (1) מביאים את מצב ה-remote העדכני עם fetch; (2) עוברים ל-branch הפיצ'ר שלכם; (3) rebase על origin/main, Git שם את ה-commits שלכם בצד, מתקדם מהר ל-main העדכני, מנגן מחדש כל commit; (4) קונפליקט יכול להופיע לכל commit, מתקנים, git add, git rebase --continue, או git rebase --abort כדי לחזור לבטיחות; (5) ה-branch שלכם עכשיו יושב על גבי main נוכחי, מוכן למיזוג נקי או לפתיחת pull request. כלל הזהב: לעולם לא לעשות rebase ל-branch שאנשים אחרים כבר משכו, כי העותקים שלהם מצביעים על hashes ישנים והמשוכתבים שלכם מתפצלים, ומכריחים היסטוריות כפולות ומבולגנות לכולם. עשו rebase ל-branch שלכם בחופשיות; מזגו משותפים. בלי rebase / בדרך הרגילה: מיזוג תמיד בטוח ושומר היסטוריה מדויקת; צוותים רבים רק ממזגים, וזו בחירה לגיטימית. מתי כן rebase: בעדכון branch פיצ'ר לא מפורסם או יחיד שלכם על main לסיפור לינארי נקי. מתי לא: כשה-branch משותף, כבר נסקר כפי שהוא, או כנות היסטוריה חשובה יותר מלינאריות. הפלט למטה הוא דוגמה; hashes ושמות יהיו שונים. בקוד למטה: fetch, מעבר, rebase, עם הוראות קונפליקט וביטול בהערות."
    },
    language: "Bash",
    code: `# --- Rebase: replay my feature commits on top of the latest main.
git fetch origin
git switch feature/login
git rebase origin/main
# Conflict during rebase? Fix the file, then:
#   git add app.py
#   git rebase --continue
# Give up safely with: git rebase --abort
# GOLDEN RULE: only rebase branches nobody else has pulled.`,
    output: `$ git rebase origin/main
Successfully rebased and updated refs/heads/feature/login.`,
    exercise: {
      en: "In a demo repository, make a feature branch, advance main with a different file, and rebase the feature onto main. Draw history before and after, note which commit hashes changed, and write why rebasing a branch a teammate already pulled would hurt them.",
      he: "בריפו הדגמה, צרו branch פיצ'ר, קדמו את main עם קובץ אחר, ועשו rebase לפיצ'ר על main. ציירו היסטוריה לפני ואחרי, ציינו אילו hashes של commits השתנו, וכתבו למה rebase ל-branch שחבר צוות כבר משך יפגע בו."
    },
    steps: [
      { en: "Line 1: a comment defining rebase: replay my feature commits on top of latest main. Replay, not merge, is the mental model: same changes, new base, new commits.", he: "שורה 1: הערה שמגדירה rebase: לנגן מחדש את commits הפיצ'ר שלי על גבי main העדכני. ניגון מחדש, לא מיזוג, הוא המודל המנטלי: אותם שינויים, בסיס חדש, commits חדשים." },
      { en: "Line 2: git fetch origin downloads latest remote state without touching your files, so origin/main is fresh before rebase starts. Rebasing onto stale main would replay onto old code.", he: "שורה 2: git fetch origin מוריד מצב remote עדכני בלי לגעת בקבצים שלכם, ולכן origin/main טרי לפני שה-rebase מתחיל. rebase על main מיושן היה מנגן מחדש על קוד ישן." },
      { en: "Line 3: git switch feature/login moves HEAD to your feature branch, the branch whose commits will be replayed. Rebase rewrites the current branch, so being on the right one matters.", he: "שורה 3: git switch feature/login מזיז את HEAD ל-branch הפיצ'ר שלכם, ה-branch שה-commits שלו ינוגנו מחדש. rebase משכתב את ה-branch הנוכחי, ולכן להיות על הנכון חשוב." },
      { en: "Line 4: git rebase origin/main performs the replay: your commits are set aside, branch moves to latest main, each commit is re-applied creating new hashes. Success output confirms the branch reference updated.", he: "שורה 4: git rebase origin/main מבצע את הניגון מחדש: ה-commits שלכם מושמים בצד, branch זז ל-main העדכני, כל commit מיושם מחדש ויוצר hashes חדשים. פלט הצלחה מאשר שמצביע ה-branch עודכן." },
      { en: "Line 5: a comment: conflict during rebase is possible per commit, because each replayed change meets new main code. This is the same conflict skill from the previous lesson, repeated per commit.", he: "שורה 5: הערה: קונפליקט במהלך rebase אפשרי לכל commit, כי כל שינוי מנוגן מחדש פוגש קוד main חדש. זו אותה מיומנות קונפליקט מהשיעור הקודם, חוזרת לכל commit." },
      { en: "Line 6: commented git add app.py: after fixing a conflicted file, stage it to mark resolution, exactly as in merge conflicts. The comment form means you run it only if a conflict appears.", he: "שורה 6: git add app.py בהערה: אחרי תיקון קובץ מתנגש, מוסיפים אותו ל-stage כדי לסמן פתרון, בדיוק כמו בקונפליקטי מיזוג. צורת ההערה אומרת שמריצים אותו רק אם מופיע קונפליקט." },
      { en: "Line 7: commented git rebase --continue resumes replay with the next commit after resolution. Forgetting continue leaves the repository mid-rebase, paused like mid-merge.", he: "שורה 7: git rebase --continue בהערה ממשיך ניגון מחדש עם ה-commit הבא אחרי פתרון. לשכוח continue משאיר את הריפו באמצע rebase, מושהה כמו באמצע מיזוג." },
      { en: "Line 8: a comment: give up safely with git rebase --abort, returning the branch to exactly its pre-rebase state. Knowing the exit makes rebase experiments safe on your own branch.", he: "שורה 8: הערה: לוותר בבטחה עם git rebase --abort, שמחזיר את ה-branch בדיוק למצבו שלפני ה-rebase. הכרת היציאה הופכת ניסויי rebase לבטוחים על ה-branch שלכם." },
      { en: "Line 9: the golden rule comment: only rebase branches nobody else has pulled. Because hashes change, shared rebasing forces teammates into duplicate histories; this rule is the price of linearity.", he: "שורה 9: הערת כלל הזהב: רק rebase ל-branches שאף אחד אחר לא משך. מכיוון ש-hashes משתנים, rebase משותף מכריח חברי צוות להיסטוריות כפולות; הכלל הזה הוא מחיר הלינאריות." },
      { en: "Lines 2-4, short trace: fetch refreshes origin/main without touching files; switch puts HEAD on feature/login; rebase replays its commits onto latest main with new hashes and prints success. History is now linear, branch ready to merge.", he: "שורות 2-4, מעקב קצר: fetch מרענן את origin/main בלי לגעת בקבצים; switch שם את HEAD על feature/login; rebase מנגן מחדש את ה-commits שלו על main העדכני עם hashes חדשים ומדפיס הצלחה. ההיסטוריה עכשיו לינארית, branch מוכן למיזוג." },
    ]
  },
  {
    id: "git-cherry-pick-stash",
    title: { en: "Git 4: cherry-pick one commit, stash unfinished work", he: "Git 4: cherry-pick ל-commit אחד, stash לעבודה לא גמורה" },
    level: "advanced",
    description: {
      en: "What it is: two small Git tools for moving work precisely. Cherry-pick copies one specific commit change onto another branch. Stash shelves uncommitted work so you can switch branches cleanly and restore it later. You know branches, commits and hashes from previous lessons. Why cherry-pick exists: a hotfix, an urgent small fix, often must land on a release branch without dragging the whole unfinished feature along; merging would bring everything, cherry-pick brings only that change. Why stash exists: Git switch can refuse or carry messy uncommitted changes into the wrong branch; shelving them gives a clean tree for an urgent fix elsewhere. Key terms before the code: a release branch is the line maintained for a shipped version, receiving only fixes; wip means work in progress; the working directory is your files as they are now, the index is the staging area for the next commit; stash pop restores shelved changes and drops the stash entry; a forgotten stash is the classic trap, half-finished code hidden on a shelf nobody checks. How cherry-pick works: (1) switch to the target branch; (2) cherry-pick the commit hash; (3) Git applies that change as a new commit with a new hash, original stays put; same fix on two branches legitimately has two hashes. How stash works: (1) stash push with a message shelves tracked changes; (2) switch away on a clean tree and do the urgent work; (3) switch back; (4) stash pop restores and drops the entry; (5) stash list verifies the shelf is empty. Without these / the normal way: copy-pasting a fix by hand loses the commit message and invites divergence; committing half-finished work just to switch pollutes history. Use cherry-pick when: one commit, clearly bounded, needed elsewhere now. Not when: you find yourself cherry-picking many commits repeatedly; that signals branches should merge or rebase instead. Use stash when: interruption is short and work is not commit-ready. Not when: the shelve will last days; a real commit on a branch is visible, backed up and reviewable, a stash is none of those. Output below is an example; hashes will differ. In the code below: a hotfix copied to release/1.0, then login work shelved, main visited, work restored.",
      he: "מה זה: שני כלי Git קטנים להזזת עבודה בדיוק. Cherry-pick מעתיק שינוי commit ספציפי אחד ל-branch אחר. Stash שם בצד עבודה שלא נעשה לה commit כדי שתוכלו לעבור branch בצורה נקייה ולהחזיר אותה אחר כך. branches, commits ו-hashes מכירים מהשיעורים הקודמים. למה cherry-pick קיים: hotfix, תיקון קטן דחוף, לרוב חייב לנחות על branch שחרור בלי לגרור את כל הפיצ'ר הלא גמור; מיזוג היה מביא הכול, cherry-pick מביא רק את השינוי הזה. למה stash קיים: מעבר branch ב-Git יכול לסרב או לשאת שינויים מבולגנים שלא נעשה להם commit ל-branch הלא נכון; שימתם בצד נותנת עץ נקי לתיקון דחוף במקום אחר. מושגים לפני הקוד: branch שחרור הוא הקו שמתוחזק לגרסה שיצאה, ומקבל רק תיקונים; wip פירושו עבודה בתהליך; תיקיית העבודה היא הקבצים שלכם כפי שהם עכשיו, ה-index הוא אזור ה-staging ל-commit הבא; stash pop משחזר שינויים שהושמו בצד ומשליך את רשומת ה-stash; stash נשכח הוא המלכודת הקלאסית, קוד חצי גמור מוסתר על מדף שאף אחד לא בודק. איך cherry-pick עובד: (1) עוברים ל-branch היעד; (2) cherry-pick ל-hash ה-commit; (3) Git מיישם את השינוי כ-commit חדש עם hash חדש, המקור נשאר במקומו; לאותו תיקון בשני branches יש באופן לגיטימי שני hashes. איך stash עובד: (1) stash push עם הודעה שם בצד שינויים במעקב; (2) עוברים הלאה על עץ נקי ועושים את העבודה הדחופה; (3) חוזרים; (4) stash pop משחזר ומשליך את הרשומה; (5) stash list מאמת שהמדף ריק. בלי אלה / בדרך הרגילה: העתקת תיקון ידנית מאבדת את הודעת ה-commit ומזמינה התפצלות; commit לעבודה חצי גמורה רק כדי לעבור מזהם היסטוריה. מתי כן cherry-pick: כש-commit אחד, מוגבל בבירור, נדרש במקום אחר עכשיו. מתי לא: כשמוצאים את עצמכם עושים cherry-pick להרבה commits שוב ושוב; זה מסמן ש-branches צריכים להתמזג או לעשות rebase במקום זאת. מתי כן stash: כשההפרעה קצרה והעבודה לא מוכנה ל-commit. מתי לא: כשהשימה בצד תימשך ימים; commit אמיתי על branch הוא נראה, מגובה וניתן לסקירה, stash הוא אף אחד מאלה. הפלט למטה הוא דוגמה; hashes יהיו שונים. בקוד למטה: hotfix מועתק ל-release/1.0, ואז עבודת התחברות מושמת בצד, ביקור ב-main, עבודה משוחזרת."
    },
    language: "Bash",
    code: `# --- Cherry-pick: copy ONE commit (a hotfix) onto the current branch.
git switch release/1.0
git cherry-pick a1b2c3d   # replace with the real commit hash
# The change is copied with a NEW hash; the original commit stays put.

# --- Stash: shelve unfinished work, switch away, come back.
git switch feature/login
git stash push -m "wip: half done login form"
git switch main            # now clean, fix the urgent bug here
git switch feature/login
git stash pop              # restore the shelved changes, drop the stash
git stash list             # check nothing was forgotten on the shelf`,
    output: `$ git cherry-pick a1b2c3d
[release/1.0 41fdd4a] Fix typo
 1 file changed, 1 insertion(+)
$ git stash push -m "wip: half done login form"
Saved working directory and index state On feature/login: wip: half done login form
$ git stash pop
Dropped refs/stash@{0} (1f34ad500a1c47363183f021a9246692faa2d250)`,
    exercise: {
      en: "In a demo repository, cherry-pick one fix commit onto a release branch and confirm the same change exists with two different hashes. Then stash an uncommitted change, switch to main and back, pop the stash, and check git stash list is empty.",
      he: "בריפו הדגמה, עשו cherry-pick ל-commit תיקון אחד ל-branch שחרור ואשרו שאותו שינוי קיים עם שני hashes שונים. אחר כך שימו ב-stash שינוי שלא נעשה לו commit, עברו ל-main וחזרה, החזירו את ה-stash עם pop, ובדקו ש-git stash list ריק."
    },
    steps: [
      { en: "Line 1: a comment defining cherry-pick: copy one commit, a hotfix, onto the current branch. One commit is the scope; whole-branch integration is merge or rebase.", he: "שורה 1: הערה שמגדירה cherry-pick: להעתיק commit אחד, hotfix, ל-branch הנוכחי. commit אחד הוא ההיקף; שילוב branch שלם הוא מיזוג או rebase." },
      { en: "Line 2: git switch release/1.0 moves HEAD to the target branch first. Cherry-pick applies onto wherever you currently are, so target selection is this line.", he: "שורה 2: git switch release/1.0 מזיז את HEAD ל-branch היעד קודם. cherry-pick מיישם על איפה שאתם נמצאים כרגע, ולכן בחירת היעד היא השורה הזו." },
      { en: "Line 3: git cherry-pick a1b2c3d copies that commit change here; replace the example hash with the real one from git log. Output shows the new commit on release/1.0 with a different hash, 41fdd4a.", he: "שורה 3: git cherry-pick a1b2c3d מעתיק את שינוי ה-commit הזה לכאן; החליפו את hash הדוגמה באמיתי מתוך git log. הפלט מציג את ה-commit החדש על release/1.0 עם hash שונה, 41fdd4a." },
      { en: "Line 4: a comment: change copied with a new hash, original stays put. Cherry-pick copies the change, not the commit identity; duplicate hashes for one fix are normal and expected.", he: "שורה 4: הערה: שינוי מועתק עם hash חדש, המקור נשאר במקומו. cherry-pick מעתיק את השינוי, לא את זהות ה-commit; hashes כפולים לתיקון אחד הם נורמליים וצפויים." },
      { en: "Line 6: a comment defining stash: shelve unfinished work, switch away, come back. The shelf metaphor is exact: stored, labeled, retrievable, forgettable.", he: "שורה 6: הערה שמגדירה stash: לשים בצד עבודה לא גמורה, לעבור הלאה, לחזור. מטאפורת המדף מדויקת: מאוחסן, מתויג, ניתן לשליפה, ניתן לשכחה." },
      { en: "Line 7: git switch feature/login returns to the branch with unfinished login work before shelving it, so the stash is associated with the right context and message.", he: "שורה 7: git switch feature/login חוזר ל-branch עם עבודת ההתחברות הלא גמורה לפני שימתה בצד, כך שה-stash משויך להקשר ולהודעה הנכונים." },
      { en: "Line 8: git stash push -m with a wip message shelves tracked changes and cleans the working tree. The message is future-you documentation; unlabeled stashes become archaeology.", he: "שורה 8: git stash push -m עם הודעת wip שם בצד שינויים במעקב ומנקה את עץ העבודה. ההודעה היא תיעוד לאתם בעתיד; stashes בלי תווית הופכים לארכיאולוגיה." },
      { en: "Line 9: git switch main now succeeds on a clean tree; the comment says fix the urgent bug here. Without the stash, login edits would have followed you or blocked the switch.", he: "שורה 9: git switch main עכשיו מצליח על עץ נקי; ההערה אומרת לתקן את הבאג הדחוף כאן. בלי ה-stash, עריכות ההתחברות היו עוקבות אחריכם או חוסמות את המעבר." },
      { en: "Line 10: git switch feature/login returns to the original branch after the urgent work. Stash entries are not tied to a branch, but restoring in the original context avoids confusion.", he: "שורה 10: git switch feature/login חוזר ל-branch המקורי אחרי העבודה הדחופה. רשומות stash לא קשורות ל-branch, אבל שחזור בהקשר המקורי מונע בלבול." },
      { en: "Line 11: git stash pop restores the shelved changes and drops the stash entry, output confirms dropped. If restoration conflicts with newer code, Git reports it like a merge conflict to resolve.", he: "שורה 11: git stash pop משחזר את השינויים שהושמו בצד ומשליך את רשומת ה-stash, הפלט מאשר שהושלכה. אם שחזור מתנגש עם קוד חדש יותר, Git מדווח עליו כמו קונפליקט מיזוג לפתרון." },
      { en: "Line 12: git stash list checks the shelf; empty output means nothing forgotten. Making this a habit prevents half-finished work from disappearing into stash archaeology.", he: "שורה 12: git stash list בודק את המדף; פלט ריק פירושו שום דבר לא נשכח. הפיכת זה להרגל מונעת עבודה חצי גמורה מלהיעלם לארכיאולוגיית stash." },
      { en: "Lines 2-11, short trace: switch to release, cherry-pick copies fix as new hash 41fdd4a; switch to feature, stash push shelves login work, visit main clean, return, stash pop restores and drops. Two precise moves, no whole-branch merges.", he: "שורות 2-11, מעקב קצר: מעבר ל-release, cherry-pick מעתיק תיקון כ-hash חדש 41fdd4a; מעבר ל-feature, stash push שם בצד עבודת התחברות, ביקור ב-main נקי, חזרה, stash pop משחזר ומשליך. שתי הזזות מדויקות, בלי מיזוגי branch שלם." },
    ]
  },
  {
    id: "git-pull-requests-code-review",
    title: { en: "Git 5: pull requests and code review", he: "Git 5: pull request וסקירת קוד" },
    level: "advanced",
    description: {
      en: "What it is: a pull request, PR, is a request to merge your branch into another, usually main, with the diff, description, automated checks and review discussion in one place. It is where branches from previous lessons become teamwork. Why it exists: merging straight to main gives nobody a chance to catch bugs, ask why, or learn from the change before it ships; the PR creates a deliberate pause with evidence. Key terms before the code: push uploads your branch commits to the remote; -u sets upstream tracking once, so later push and pull need no arguments; origin is the remote name; gh is the GitHub command-line tool; the diff is the exact line changes being proposed; automated checks are tests and linters run by CI, continuous integration, on every push; code review is a teammate reading the change for logic, edge cases and readability before approval; a rubber stamp is approval without real reading, what giant PRs receive. How it works: (1) push the feature branch; (2) create the PR with a title and a body explaining why, what and how to test; (3) automated checks run; (4) a reviewer reads the diff, comments on code not person, asks questions instead of issuing orders; (5) author addresses comments with new commits; (6) explicit approval, then merge. Without it / the normal way: changes land unreviewed, knowledge stays with one person, and main breaks for everyone at once. Small focused PRs get real reviews because a reviewer can hold the whole change in mind; giant PRs get rubber stamps because nobody can. Use a PR when: any change to shared code, which in a team is nearly everything; even solo, a PR description is documentation for future you. Not when: do not open a PR with no description, failing checks ignored, or unrelated changes bundled; split first, then ask for review. Output below is an example; the URL and number will differ. In the code below: push with upstream, create the PR with why, what and how to test, then the reviewer checklist.",
      he: "מה זה: pull request, בקיצור PR, הוא בקשה למזג את ה-branch שלכם לתוך אחר, בדרך כלל main, עם ה-diff, התיאור, בדיקות אוטומטיות ודיון סקירה במקום אחד. זה המקום שבו branches מהשיעורים הקודמים הופכים לעבודת צוות. למה זה קיים: מיזוג ישר ל-main לא נותן לאף אחד הזדמנות לתפוס באגים, לשאול למה, או ללמוד מהשינוי לפני שהוא יוצא; ה-PR יוצר עצירה מכוונת עם ראיות. מושגים לפני הקוד: push מעלה את commits ה-branch שלכם ל-remote; -u מגדיר מעקב upstream פעם אחת, כך ש-push ו-pull מאוחרים לא צריכים ארגומנטים; origin הוא שם ה-remote; gh הוא כלי שורת הפקודה של GitHub; ה-diff הוא שינויי השורות המדויקים שמוצעים; בדיקות אוטומטיות הן בדיקות ולינטרים שרצים על ידי CI, אינטגרציה רציפה, בכל push; סקירת קוד היא חבר צוות שקורא את השינוי ללוגיקה, מקרי קצה וקריאות לפני אישור; חותמת גומי היא אישור בלי קריאה אמיתית, מה ש-PRs ענקיים מקבלים. איך זה עובד: (1) דוחפים את branch הפיצ'ר; (2) יוצרים את ה-PR עם כותרת וגוף שמסביר למה, מה ואיך לבדוק; (3) בדיקות אוטומטיות רצות; (4) סוקר קורא את ה-diff, מעיר על קוד לא על אדם, שואל שאלות במקום להוציא פקודות; (5) מחבר מטפל בהערות עם commits חדשים; (6) אישור מפורש, ואז מיזוג. בלי זה / בדרך הרגילה: שינויים נוחתים בלי סקירה, ידע נשאר עם אדם אחד, ו-main נשבר לכולם בבת אחת. PRs קטנים וממוקדים מקבלים סקירות אמיתיות כי סוקר יכול להחזיק את כל השינוי בראש; PRs ענקיים מקבלים חותמות גומי כי אף אחד לא יכול. מתי כן PR: כל שינוי לקוד משותף, שבצוות זה כמעט הכול; אפילו לבד, תיאור PR הוא תיעוד לאתם בעתיד. מתי לא: לא פותחים PR בלי תיאור, עם בדיקות נכשלות שמתעלמים מהן, או שינויים לא קשורים מאוגדים; מפצלים קודם, ואז מבקשים סקירה. הפלט למטה הוא דוגמה; ה-URL והמספר יהיו שונים. בקוד למטה: push עם upstream, יצירת PR עם למה, מה ואיך לבדוק, ואז רשימת בדיקת הסוקר."
    },
    language: "Bash",
    code: `# --- Pull request: publish the branch and ask for review.
git push -u origin feature/login
gh pr create --title "Add login form" --body "Why: users asked for login.
What: form, validation, tests. How to test: run pytest tests/test_login.py"

# Code review checklist for the reviewer:
# - Does the change do what the description says, and only that?
# - Are edge cases and error paths handled and tested?
# - Would a new teammate understand the names and structure?
# - Small PRs get real reviews; giant PRs get rubber stamps.`,
    output: `$ gh pr create --title "Add login form" --body "..."
https://github.com/example/shop/pull/42`,
    exercise: {
      en: "Write a pull request description for a change you made recently with why, what and how to test, keeping the diff small enough to review in one sitting. Then review your own diff with the checklist and note one thing you would comment on as a reviewer.",
      he: "כתבו תיאור pull request לשינוי שעשיתם לאחרונה עם למה, מה ואיך לבדוק, תוך שמירת ה-diff קטן מספיק לסקירה בישיבה אחת. אחר כך סקרו את ה-diff שלכם עם רשימת הבדיקה וציינו דבר אחד שהייתם מעירים עליו כסוקרים."
    },
    steps: [
      { en: "Line 1: a comment: pull request means publish the branch and ask for review. Publish first, because reviewers and CI can only see what reached the remote.", he: "שורה 1: הערה: pull request פירושו לפרסם את ה-branch ולבקש סקירה. מפרסמים קודם, כי סוקרים ו-CI יכולים לראות רק מה שהגיע ל-remote." },
      { en: "Line 2: git push -u origin feature/login uploads the branch and sets upstream tracking once. Later pushes and pulls on this branch need no arguments; forgetting -u is harmless, just more typing.", he: "שורה 2: git push -u origin feature/login מעלה את ה-branch ומגדיר מעקב upstream פעם אחת. push ו-pull מאוחרים על ה-branch הזה לא צריכים ארגומנטים; לשכוח -u לא מזיק, רק יותר הקלדה." },
      { en: "Line 3: gh pr create starts the pull request with a title, Add login form, stating what in one line. The body argument begins here and continues on the next line inside the same quoted string.", he: "שורה 3: gh pr create מתחיל את ה-pull request עם כותרת, Add login form, שמציגה מה בשורה אחת. ארגומנט הגוף מתחיל כאן וממשיך בשורה הבאה בתוך אותה מחרוזת במרכאות." },
      { en: "Line 4: the body gives why users asked for login, what form, validation, tests, and how to test with the exact pytest command. A reviewer can verify claims instead of trusting them; output returns the PR URL.", he: "שורה 4: הגוף נותן למה משתמשים ביקשו התחברות, מה טופס, אימות, בדיקות, ואיך לבדוק עם פקודת pytest המדויקת. סוקר יכול לאמת טענות במקום לסמוך עליהן; הפלט מחזיר את כתובת ה-PR." },
      { en: "Line 6: a comment introducing the reviewer checklist. Review quality is a habit with questions, not a talent for spotting typos.", he: "שורה 6: הערה שמציגה את רשימת בדיקת הסוקר. איכות סקירה היא הרגל עם שאלות, לא כישרון לזיהוי שגיאות הקלדה." },
      { en: "Line 7: checklist: does the change do what the description says, and only that? Unrelated changes bundled in a PR hide risk and slow review; split them out.", he: "שורה 7: רשימת בדיקה: האם השינוי עושה מה שהתיאור אומר, ורק את זה? שינויים לא קשורים מאוגדים ב-PR מסתירים סיכון ומאטים סקירה; מפצלים אותם החוצה." },
      { en: "Line 8: checklist: are edge cases and error paths handled and tested? Happy-path code is easy; empty input, failure and boundary behavior is where bugs live.", he: "שורה 8: רשימת בדיקה: האם מקרי קצה ומסלולי שגיאה מטופלים ונבדקים? קוד מסלול שמח הוא קל; קלט ריק, כשל והתנהגות גבול הם המקום שבו באגים חיים." },
      { en: "Line 9: checklist: would a new teammate understand names and structure? Review is also readability insurance for the next reader, often the author in three months.", he: "שורה 9: רשימת בדיקה: האם חבר צוות חדש יבין שמות ומבנה? סקירה היא גם ביטוח קריאות לקורא הבא, לרוב המחבר בעוד שלושה חודשים." },
      { en: "Line 10: checklist: small PRs get real reviews, giant PRs get rubber stamps. Size is a review-quality decision made by the author before anyone reads.", he: "שורה 10: רשימת בדיקה: PRs קטנים מקבלים סקירות אמיתיות, PRs ענקיים מקבלים חותמות גומי. גודל הוא החלטת איכות סקירה שנעשית על ידי המחבר לפני שמישהו קורא." },
      { en: "Lines 2-4, short trace: push publishes feature/login with upstream set; gh pr create opens the request titled Add login form with why, what and how to test; URL returned for reviewers and CI. Then the checklist governs the reading.", he: "שורות 2-4, מעקב קצר: push מפרסם את feature/login עם upstream מוגדר; gh pr create פותח את הבקשה בכותרת Add login form עם למה, מה ואיך לבדוק; URL מוחזר לסוקרים ול-CI. ואז רשימת הבדיקה מנהלת את הקריאה." },
    ]
  },
  {
    id: "regex-extracting-data",
    title: { en: "Regular expressions: groups, repetition, anchors, extracting data from text", he: "ביטויים רגולריים: קבוצות, חזרות, עוגנים וחילוץ נתונים מטקסט" },
    level: "intermediate",
    description: {
      en: "What it is: a regular expression, regex, is a pattern language for describing the shape of text. Instead of splitting and slicing strings by hand, you declare what a log line, phone number or email looks like and let the engine find it. This lesson is one language with four building blocks, learned together because real patterns combine them. Why it exists: text data, logs, files, user input, rarely arrives as clean structured objects; extracting fields by hand with find and slice breaks on the first unexpected variation. Key terms before the code: a character class matches one character of a kind, digit class for digits, word class for letters, digits and underscore; a quantifier says how many times the previous piece may repeat, question mark zero or one, star zero or more, plus one or more, curly braces exact or ranged counts; greedy means a quantifier grabs as much as possible first, which surprises beginners when a pattern swallows half the line; an anchor pins the match position, caret to line start, dollar to line end; a group in parentheses captures the piece it matched for later use; a named group labels that capture so match.group with a name beats counting parentheses; alternation with vertical bar means one of these options; a raw string, r prefix in Python, sends backslashes to the regex engine untouched instead of Python processing them first; MULTILINE makes anchors match at every line start and end, not only the whole text; a backreference in replacement refers to a captured group, so re.sub can rebuild text from captured pieces. How it works: (1) compile the pattern once; (2) the engine scans text trying to match the shape at each position; (3) anchors reject partial fits; (4) groups capture labeled pieces; (5) finditer yields every match in order, search finds the first, sub replaces every match. Without regex / the normal way: manual splitting works for one exact format and shatters on spacing changes, optional parts or junk lines. Use regex when: extracting or validating text with a describable shape, logs, codes, phone-like strings, masking emails in logs. Not when: nested structures like HTML or JSON, where a real parser exists and regex becomes unreadable and wrong; also test on ugly real samples, not only the happy path. In the code below: named groups extract log fields skipping a junk line, a phone pattern with optional parts finds a number inside a sentence, and re.sub masks emails keeping the first letter.",
      he: "מה זה: ביטוי רגולרי, regex, הוא שפת תבניות לתיאור הצורה של טקסט. במקום לפצל ולחתוך מחרוזות ידנית, מצהירים איך נראים שורת לוג, מספר טלפון או אימייל ונותנים למנוע למצוא אותם. השיעור הזה הוא שפה אחת עם ארבע אבני בניין, שנלמדות יחד כי תבניות אמיתיות משלבות אותן. למה זה קיים: נתוני טקסט, לוגים, קבצים, קלט משתמש, לעיתים רחוקות מגיעים כאובייקטים מובנים נקיים; חילוץ שדות ידנית עם find וחיתוך נשבר בווריאציה הלא צפויה הראשונה. מושגים לפני הקוד: מחלקת תווים מתאימה תו אחד מסוג, מחלקת ספרות לספרות, מחלקת מילה לאותיות, ספרות וקו תחתון; כמת אומר כמה פעמים החלק הקודם יכול לחזור, סימן שאלה אפס או אחד, כוכבית אפס או יותר, פלוס אחד או יותר, סוגריים מסולסלים ספירות מדויקות או טווח; חמדני פירושו שכמת תופס כמה שיותר קודם, מה שמפתיע מתחילים כשתבנית בולעת חצי שורה; עוגן מצמיד את מיקום ההתאמה, סימן ^ לתחילת שורה, סימן $ לסוף שורה; קבוצה בסוגריים לוכדת את החלק שהתאים לשימוש מאוחר; קבוצה עם שם מתייגת את הלכידה כך ש-match.group עם שם מנצח ספירת סוגריים; חלופיות עם קו אנכי פירושה אחת מהאפשרויות האלה; מחרוזת raw, קידומת r ב-Python, שולחת לוכסנים אחוריים למנוע ה-regex ללא שינוי במקום ש-Python יעבד אותם קודם; MULTILINE גורם לעוגנים להתאים בכל תחילת וסוף שורה, לא רק לכל הטקסט; הפניה חוזרת בהחלפה מתייחסת לקבוצה שנלכדה, כך ש-re.sub יכול לבנות מחדש טקסט מחלקים שנלכדו. איך זה עובד: (1) מקמפלים את התבנית פעם אחת; (2) המנוע סורק טקסט ומנסה להתאים את הצורה בכל מיקום; (3) עוגנים דוחים התאמות חלקיות; (4) קבוצות לוכדות חלקים מתויגים; (5) finditer מחזיר כל התאמה לפי הסדר, search מוצא את הראשונה, sub מחליף כל התאמה. בלי regex / בדרך הרגילה: פיצול ידני עובד לפורמט מדויק אחד ומתרסק בשינויי רווחים, חלקים אופציונליים או שורות זבל. מתי כן regex: בחילוץ או אימות טקסט עם צורה ניתנת לתיאור, לוגים, קודים, מחרוזות דמויות טלפון, הסוואת אימיילים בלוגים. מתי לא: מבנים מקוננים כמו HTML או JSON, שבהם קיים parser אמיתי ו-regex הופך ללא קריא ושגוי; גם בודקים על דוגמאות אמיתיות ומכוערות, לא רק על המסלול השמח. בקוד למטה: קבוצות עם שם מחלצות שדות לוג תוך דילוג על שורת זבל, תבנית טלפון עם חלקים אופציונליים מוצאת מספר בתוך משפט, ו-re.sub מסווה אימיילים תוך שמירת האות הראשונה."
    },
    language: "Python",
    code: `import re

LOG = """2026-12-25 09:14:02 INFO user=shachar action=login
2026-12-25 09:15:40 WARN user=guest action=login_failed
not a log line at all
2026-12-25 10:01:11 INFO user=shachar action=logout"""

# Named groups (?P<name>...) label each captured piece.
# ^ and $ anchor the pattern to the whole line, so junk lines never match.
# \\d{4} = exactly 4 digits, \\w+ = one or more word characters,
# (INFO|WARN|ERROR) = alternation: one of these options.
pattern = re.compile(
    r"^(?P<date>\\d{4}-\\d{2}-\\d{2}) (?P<time>\\d{2}:\\d{2}:\\d{2}) "
    r"(?P<level>INFO|WARN|ERROR) user=(?P<user>\\w+) action=(?P<action>\\w+)$",
    re.MULTILINE,  # ^ and $ match at every line start/end, not just the text
)

for match in pattern.finditer(LOG):
    print(match.group("date"), match.group("level"),
          match.group("user"), match.group("action"))

# Quantifiers: ? = zero or one, * = zero or more, + = one or more,
# {2,4} = between 2 and 4. Here: an optional country code, then 05X-XXXXXXX.
phone_pattern = re.compile(r"(\\+972-?)?0?5\\d-\\d{7}")
print("phone found:", phone_pattern.search("call me at 052-1234567 today").group())

# re.sub replaces every match. \\1 refers back to the first captured group,
# so we keep the first letter of the name and mask the rest of the email.
text = "Contact shachar@example.com or dana@test.org for help"
masked = re.sub(r"(\\w)\\w*@[\\w.]+", r"\\1***@***", text)
print(masked)`,
    output: `2026-12-25 INFO shachar login
2026-12-25 WARN guest login_failed
2026-12-25 INFO shachar logout
phone found: 052-1234567
Contact s***@*** or d***@*** for help`,
    exercise: {
      en: "Write a pattern with named groups that extracts the day, month and year from dates like 25/12/2026, and reject lines where extra text follows the date by using anchors. Then mask every credit-card-like sequence of 16 digits in a sample text, keeping only the last 4 digits visible.",
      he: "כתבו תבנית עם קבוצות בשם שמחלצת יום, חודש ושנה מתאריכים כמו 25/12/2026, ודחו שורות שבהן טקסט נוסף עוקב אחרי התאריך בעזרת עוגנים. אחר כך הסוו כל רצף דמוי כרטיס אשראי של 16 ספרות בטקסט לדוגמה, והשאירו גלויות רק את 4 הספרות האחרונות."
    },
    steps: [
      { en: "Line 1: imports re, the regular expression module. Compile, finditer, search and sub below all come from it.", he: "שורה 1: מייבאת את re, מודול הביטויים הרגולריים. compile, finditer, search ו-sub למטה כולם מגיעים ממנו." },
      { en: "Lines 3-6: LOG is a multi-line string with three real log lines and one junk line, not a log line at all, in the middle. The junk line is deliberate: the pattern must skip it, proving anchors work.", he: "שורות 3-6: LOG היא מחרוזת רב-שורתית עם שלוש שורות לוג אמיתיות ושורת זבל אחת, not a log line at all, באמצע. שורת הזבל מכוונת: התבנית חייבת לדלג עליה, ומוכיחה שעוגנים עובדים." },
      { en: "Line 8: a comment: named groups label each captured piece. Labels are the readability upgrade over counting anonymous parentheses in a long pattern.", he: "שורה 8: הערה: קבוצות עם שם מתייגות כל חלק שנלכד. תוויות הן שדרוג הקריאות על פני ספירת סוגריים אנונימיים בתבנית ארוכה." },
      { en: "Line 9: a comment: caret and dollar anchor the pattern to the whole line, so junk lines never match. Without anchors, a partial fit inside junk could falsely succeed.", he: "שורה 9: הערה: סימן ^ וסימן $ מעגנים את התבנית לכל השורה, כך ששורות זבל אף פעם לא מתאימות. בלי עוגנים, התאמה חלקית בתוך זבל יכולה להצליח בטעות." },
      { en: "Lines 10-11: comments decoding the pieces: digit class with curly 4 means exactly four digits, word class plus means one or more word characters, alternation INFO or WARN or ERROR means one of these options.", he: "שורות 10-11: הערות שמפענחות את החלקים: מחלקת ספרות עם סוגריים מסולסלים 4 פירושה בדיוק ארבע ספרות, מחלקת מילה פלוס פירושה תו מילה אחד או יותר, חלופיות INFO או WARN או ERROR פירושה אחת מהאפשרויות האלה." },
      { en: "Line 12: pattern = re.compile starts building the pattern object from two string pieces and a flag. Compiling once and reusing beats recompiling per line in real code.", he: "שורה 12: pattern = re.compile מתחיל לבנות את אובייקט התבנית משני חלקי מחרוזת ודגל. קימפול פעם אחת ושימוש חוזר מנצח קימפול מחדש לכל שורה בקוד אמיתי." },
      { en: "Line 13: first raw string piece: caret anchor, named date group of 4 digits, dash, 2 digits, dash, 2 digits, space, named time group similarly with colons. The r prefix sends backslashes to the engine untouched.", he: "שורה 13: חלק מחרוזת raw ראשון: עוגן ^, קבוצת date עם שם של 4 ספרות, מקף, 2 ספרות, מקף, 2 ספרות, רווח, קבוצת time עם שם בדומה עם נקודתיים. קידומת r שולחת לוכסנים אחוריים למנוע ללא שינוי." },
      { en: "Line 14: second piece continues the same pattern: named level group with alternation, literal user=, named user group of word characters, literal action=, named action group, dollar anchor. Literal text like user= must match exactly.", he: "שורה 14: חלק שני ממשיך את אותה תבנית: קבוצת level עם שם וחלופיות, טקסט מילולי user=, קבוצת user עם שם של תווי מילה, טקסט מילולי action=, קבוצת action עם שם, עוגן $. טקסט מילולי כמו user= חייב להתאים בדיוק." },
      { en: "Line 15: re.MULTILINE flag makes caret and dollar match at every line start and end inside LOG, not only the whole text. Without it, only the first and last lines could ever match.", he: "שורה 15: דגל re.MULTILINE גורם ל-^ ול-$ להתאים בכל תחילת וסוף שורה בתוך LOG, לא רק לכל הטקסט. בלעדיו, רק השורה הראשונה והאחרונה היו יכולות אי פעם להתאים." },
      { en: "Line 16: closes the compile call. pattern now holds the whole log-line shape, ready to scan.", he: "שורה 16: סוגרת את קריאת compile. pattern עכשיו מחזיק את כל צורת שורת הלוג, מוכן לסריקה." },
      { en: "Line 18: for match in pattern.finditer(LOG) yields every match in order, three here, skipping the junk line automatically. Each match object carries the named captures.", he: "שורה 18: for match in pattern.finditer(LOG) מחזיר כל התאמה לפי הסדר, שלוש כאן, תוך דילוג אוטומטי על שורת הזבל. כל אובייקט match נושא את הלכידות עם השמות." },
      { en: "Lines 19-20: prints date, level, user and action by group name for each match. Compare reading match.group with a label versus remembering that group 3 was the level; labels survive pattern edits.", he: "שורות 19-20: מדפיסה date, level, user ו-action לפי שם קבוצה לכל התאמה. השוו קריאת match.group עם תווית מול זכירה שקבוצה 3 הייתה ה-level; תוויות שורדות עריכות תבנית." },
      { en: "Lines 22-23: comments listing quantifiers: question zero or one, star zero or more, plus one or more, curly range; then the phone example, optional country code then 05X number. Quantifier choice is where most pattern bugs live.", he: "שורות 22-23: הערות שרושמות כמתים: סימן שאלה אפס או אחד, כוכבית אפס או יותר, פלוס אחד או יותר, טווח סוגריים מסולסלים; ואז דוגמת הטלפון, קידומת מדינה אופציונלית ואז מספר 05X. בחירת כמת היא המקום שבו רוב באגי התבנית חיים." },
      { en: "Line 24: phone_pattern compiles: optional group of +972 with optional dash, optional leading 0, then 5, one digit, dash, exactly 7 digits. Question marks make country code and leading zero optional, so local and international forms both match.", he: "שורה 24: phone_pattern מקמפל: קבוצה אופציונלית של +972 עם מקף אופציונלי, 0 מוביל אופציונלי, ואז 5, ספרה אחת, מקף, בדיוק 7 ספרות. סימני שאלה הופכים קידומת מדינה ואפס מוביל לאופציונליים, כך שגם צורה מקומית וגם בינלאומית מתאימות." },
      { en: "Line 25: search finds the first phone-shaped substring inside a sentence and group() with no argument returns the whole match, 052-1234567. Search scans inside text; anchors are absent here on purpose.", he: "שורה 25: search מוצא את תת-המחרוזת הראשונה בצורת טלפון בתוך משפט ו-group() בלי ארגומנט מחזיר את כל ההתאמה, 052-1234567. search סורק בתוך טקסט; עוגנים נעדרים כאן בכוונה." },
      { en: "Lines 27-28: comments: re.sub replaces every match, backreference 1 refers to the first captured group, keeping first letter and masking the rest of the email. Replacement building from captures is the standard log-scrubbing trick.", he: "שורות 27-28: הערות: re.sub מחליף כל התאמה, הפניה חוזרת 1 מתייחסת לקבוצה הראשונה שנלכדה, שומרת אות ראשונה ומסווה את שאר האימייל. בניית החלפה מלכידות היא טריק ניקוי הלוגים הסטנדרטי." },
      { en: "Line 29: text holds a sentence with two emails, shachar and dana, the masking input. Two occurrences prove sub replaces every match, not just the first.", he: "שורה 29: text מחזיק משפט עם שני אימיילים, shachar ו-dana, קלט ההסוואה. שני מופעים מוכיחים ש-sub מחליף כל התאמה, לא רק את הראשונה." },
      { en: "Line 30: masked = re.sub pattern captures first word character as group 1, then word characters, at sign, word or dot characters; replacement is group 1 plus stars. Each email becomes first letter plus masked rest.", he: "שורה 30: masked = re.sub תבנית לוכדת תו מילה ראשון כקבוצה 1, ואז תווי מילה, סימן כרוכית, תווי מילה או נקודה; החלפה היא קבוצה 1 בתוספת כוכביות. כל אימייל הופך לאות ראשונה בתוספת שאר מוסווה." },
      { en: "Line 31: prints masked sentence: Contact s***@*** or d***@*** for help. Original text unchanged; sub returned a new string, as Python strings are immutable.", he: "שורה 31: מדפיסה משפט מוסווה: Contact s***@*** or d***@*** for help. טקסט מקורי ללא שינוי; sub החזיר מחרוזת חדשה, כי מחרוזות Python אינן ניתנות לשינוי." },
      { en: "Lines 18-31, short trace: finditer yields login INFO shachar, login_failed WARN guest, logout INFO shachar, junk skipped; phone search finds 052-1234567; sub masks both emails keeping s and d. One pattern language, three jobs: extract, find, replace.", he: "שורות 18-31, מעקב קצר: finditer מחזיר login INFO shachar, login_failed WARN guest, logout INFO shachar, זבל מדולג; חיפוש טלפון מוצא 052-1234567; sub מסווה את שני האימיילים תוך שמירת s ו-d. שפת תבניות אחת, שלושה תפקידים: לחלץ, למצוא, להחליף." },
    ]
  },
  {
    id: "text-encodings-broken-files",
    title: { en: "Text and encodings: UTF-8, bytes vs str, broken bytes", he: "טקסט וקידודים: UTF-8, bytes מול str, בייטים שבורים" },
    level: "advanced",
    description: {
      en: "What it is: text on disk and on the network is always bytes, raw numbers 0 to 255. An encoding is the agreement mapping those bytes to characters; UTF-8 is the near-universal modern choice, able to represent every language. In Python, str is decoded text measured in characters, bytes is raw data measured in bytes, and confusing the two is the root of most encoding bugs. Why it exists: computers store numbers, humans read characters, and Hebrew, Arabic, emoji and accented letters need more than the 128 English ASCII characters, so a mapping with variable length was needed; UTF-8 uses 1 byte for English letters and 2 bytes per Hebrew character. Key terms before the code: encode turns str into bytes using an encoding, decode goes back; a round trip is encode then decode returning the original; strict decoding raises UnicodeDecodeError on invalid bytes, failing loudly; errors=replace substitutes a placeholder character and keeps going, lenient decoding; a byte order mark, BOM, is a marker some tools, notably Excel, put at file start, and utf-8-sig encoding strips it; mojibake is garbled text from decoding with the wrong encoding. How it works: (1) text is encoded to bytes for storage or sending; (2) bytes travel or sit in a file, meaningless without knowing the encoding; (3) decoding with the same encoding restores the text exactly; (4) decoding with a wrong encoding garbles or raises. Without explicit encoding / the normal way: Python or the platform guesses, works on your machine, breaks on another with different defaults, especially with Hebrew. Open text files with an explicit encoding argument always. Use strict decoding when: data must be trustworthy, configuration, imports, anything where silent corruption is worse than a crash. Use replace when: logs or user uploads where partial text beats losing everything; choose consciously per file, not by habit. Not when: never slice bytes as if they were characters; cutting UTF-8 bytes mid-character corrupts text, as the exercise shows. In the code below: a Hebrew word shows 4 characters but 8 bytes, a round trip proves reversibility, and broken bytes show strict failure versus lenient replacement.",
      he: "מה זה: טקסט על הדיסק וברשת הוא תמיד bytes, מספרים גולמיים 0 עד 255. קידוד הוא ההסכם שממפה את ה-bytes האלה לתווים; UTF-8 הוא הבחירה המודרנית הכמעט אוניברסלית, שיכול לייצג כל שפה. ב-Python, str הוא טקסט מפוענח שנמדד בתווים, bytes הוא נתונים גולמיים שנמדדים בבייטים, ובלבול בין השניים הוא שורש רוב באגי הקידוד. למה זה קיים: מחשבים שומרים מספרים, בני אדם קוראים תווים, ועברית, ערבית, אימוג'י ואותיות עם סימנים צריכים יותר מ-128 תווי ASCII האנגליים, ולכן נדרש מיפוי באורך משתנה; UTF-8 משתמש בבייט אחד לאותיות אנגליות ושני בייטים לכל תו עברי. מושגים לפני הקוד: encode הופך str ל-bytes בעזרת קידוד, decode חוזר; סיבוב מלא הוא encode ואז decode שמחזיר את המקור; פענוח strict זורק UnicodeDecodeError על בייטים לא תקינים, נכשל ברעש; errors=replace מחליף תו מציין מקום וממשיך, פענוח סלחני; סימן סדר בייטים, BOM, הוא סמן שחלק מהכלים, במיוחד Excel, שמים בתחילת קובץ, וקידוד utf-8-sig מסיר אותו; mojibake הוא טקסט משובש מפענוח בקידוד שגוי. איך זה עובד: (1) טקסט מקודד ל-bytes לאחסון או שליחה; (2) bytes נוסעים או יושבים בקובץ, חסרי משמעות בלי לדעת את הקידוד; (3) פענוח באותו קידוד משחזר את הטקסט בדיוק; (4) פענוח בקידוד שגוי משבש או זורק. בלי קידוד מפורש / בדרך הרגילה: Python או הפלטפורמה מנחשים, עובד במחשב שלכם, נשבר באחר עם ברירות מחדל שונות, במיוחד בעברית. פותחים קבצי טקסט עם ארגומנט encoding מפורש תמיד. מתי כן פענוח strict: כשנתונים חייבים להיות מהימנים, תצורה, ייבואים, כל דבר שבו שחיתות שקטה גרועה מקריסה. מתי כן replace: לוגים או העלאות משתמש שבהם טקסט חלקי עדיף על איבוד הכול; בוחרים במודע לכל קובץ, לא מתוך הרגל. מתי לא: לעולם לא חותכים bytes כאילו היו תווים; חיתוך בייטי UTF-8 באמצע תו משחית טקסט, כפי שהתרגיל מציג. בקוד למטה: מילה בעברית מציגה 4 תווים אבל 8 בייטים, סיבוב מלא מוכיח הפיכות, ובייטים שבורים מציגים כשל strict מול החלפה סלחנית."
    },
    language: "Python",
    code: `import sys

# str is text (characters). bytes is raw data (numbers 0-255).
# encode() turns str into bytes using an encoding; decode() goes back.
word = "שלום"
data = word.encode("utf-8")
print("characters:", len(word), "| utf-8 bytes:", len(data), "| bytes:", list(data))
print("round trip:", data.decode("utf-8"))

# Broken bytes: strict decoding raises, errors="replace" shows a placeholder.
broken = b"price: \\xff\\xfe"
try:
    broken.decode("utf-8")
except UnicodeDecodeError as error:
    print("strict decode failed:", error.reason)
print("lenient decode:", broken.decode("utf-8", errors="replace"))

# Open text files with an explicit encoding, never the platform guess.
# utf-8-sig also strips the byte order mark Excel likes to add.
print("stdout encoding here:", sys.stdout.encoding)`,
    output: `characters: 4 | utf-8 bytes: 8 | bytes: [215, 169, 215, 156, 215, 149, 215, 157]
round trip: שלום
strict decode failed: invalid start byte
lenient decode: price: ��
stdout encoding here: utf-8`,
    exercise: {
      en: "Encode a Hebrew sentence to UTF-8, cut the bytes in half, and decode both halves with errors set to replace to see what happens at the cut. Then open a text file you have with explicit encoding utf-8 and again with utf-8-sig, and write when the second matters.",
      he: "קדדו משפט בעברית ל-UTF-8, חתכו את ה-bytes באמצע, ופענחו את שני החצאים עם errors שמוגדר ל-replace כדי לראות מה קורה בנקודת החיתוך. אחר כך פתחו קובץ טקסט שיש לכם עם encoding מפורש utf-8 ושוב עם utf-8-sig, וכתבו מתי השני חשוב."
    },
    steps: [
      { en: "Line 1: imports sys, used at the last line to show the terminal output encoding. It is a reminder that even printing text involves an encoding step.", he: "שורה 1: מייבאת את sys, שמשמש בשורה האחרונה כדי להציג את קידוד פלט הטרמינל. זו תזכורת שאפילו הדפסת טקסט כוללת צעד קידוד." },
      { en: "Lines 3-4: comments defining the core distinction: str is characters, bytes is raw numbers 0 to 255, encode and decode convert between them using an encoding. Every encoding bug is a confusion somewhere in this square.", he: "שורות 3-4: הערות שמגדירות את ההבחנה המרכזית: str הוא תווים, bytes הוא מספרים גולמיים 0 עד 255, encode ו-decode ממירים ביניהם בעזרת קידוד. כל באג קידוד הוא בלבול איפשהו בריבוע הזה." },
      { en: "Line 5: word holds the Hebrew word shalom as str, four characters. In memory as text, length and indexing count characters, not storage bytes.", he: "שורה 5: word מחזיק את המילה העברית שלום כ-str, ארבעה תווים. בזיכרון כטקסט, אורך ואינדוקס סופרים תווים, לא בייטי אחסון." },
      { en: "Line 6: data = word.encode(utf-8) converts text to bytes with the UTF-8 agreement. This bytes value is what a file or network would actually carry.", he: "שורה 6: data = word.encode(utf-8) ממיר טקסט ל-bytes עם הסכם UTF-8. ערך ה-bytes הזה הוא מה שקובץ או רשת באמת יישאו." },
      { en: "Line 7: prints characters 4, utf-8 bytes 8, and the byte list. Two bytes per Hebrew character is visible: each character became a pair, starting 215, 169 for shin. Slicing these bytes as characters would corrupt the word.", he: "שורה 7: מדפיסה תווים 4, בייטי utf-8 שמונה, ואת רשימת הבייטים. שני בייטים לכל תו עברי נראים: כל תו הפך לזוג, מתחיל 215, 169 עבור שין. חיתוך הבייטים האלה כתווים ישחית את המילה." },
      { en: "Line 8: round trip prints data.decode(utf-8), the original word restored. Encode and decode with matching encoding are exact inverses; nothing was lost.", he: "שורה 8: סיבוב מלא מדפיס data.decode(utf-8), המילה המקורית משוחזרת. encode ו-decode עם קידוד תואם הם הופכיים מדויקים; שום דבר לא אבד." },
      { en: "Line 10: a comment introducing broken bytes: strict raises, replace shows placeholder. The next lines run both policies on identical bad input so the trade-off is concrete.", he: "שורה 10: הערה שמציגה בייטים שבורים: strict זורק, replace מציג מציין מקום. השורות הבאות מריצות את שתי המדיניות על קלט רע זהה כדי שהפשרה תהיה קונקרטית." },
      { en: "Line 11: broken holds bytes price: plus two invalid bytes ff fe, written as hex escapes. These byte values cannot start a valid UTF-8 character, simulating corruption or wrong-encoding data.", he: "שורה 11: broken מחזיק bytes של price: בתוספת שני בייטים לא תקינים ff fe, כתובים כבריחות hex. ערכי הבייט האלה לא יכולים להתחיל תו UTF-8 תקף, ומסמלצים שחיתות או נתוני קידוד שגוי." },
      { en: "Lines 12-13: try block attempts strict decode of broken. It will raise, which is the point: strict mode refuses to invent characters for invalid bytes.", he: "שורות 12-13: בלוק try מנסה פענוח strict של broken. הוא יזרוק, וזו הנקודה: מצב strict מסרב להמציא תווים לבייטים לא תקינים." },
      { en: "Lines 14-15: except UnicodeDecodeError catches it and prints error.reason, invalid start byte. The reason names the problem precisely, useful in import error reports.", he: "שורות 14-15: except UnicodeDecodeError תופס אותו ומדפיס error.reason, invalid start byte. הסיבה נותנת שם לבעיה בדיוק, שימושי בדוחות שגיאת ייבוא." },
      { en: "Line 16: lenient decode with errors=replace prints price: plus placeholder characters. Program survives with partial text; whether that trade is right depends on the data, chosen consciously.", he: "שורה 16: פענוח סלחני עם errors=replace מדפיס price: בתוספת תווי מציין מקום. התוכנית שורדת עם טקסט חלקי; האם הפשרה נכונה תלוי בנתונים, נבחרת במודע." },
      { en: "Lines 18-19: comments with the file rule: explicit encoding always, never platform guess; utf-8-sig strips the Excel byte order mark. Most real encoding bugs are prevented by this one habit.", he: "שורות 18-19: הערות עם כלל הקובץ: קידוד מפורש תמיד, אף פעם לא ניחוש פלטפורמה; utf-8-sig מסיר את סימן סדר הבייטים של Excel. רוב באגי הקידוד האמיתיים נמנעים על ידי ההרגל האחד הזה." },
      { en: "Line 20: prints sys.stdout.encoding, utf-8 here. On a machine where this differed, Hebrew prints could garble or crash, which is why explicit encoding matters beyond files.", he: "שורה 20: מדפיסה sys.stdout.encoding, כאן utf-8. במכונה שבה זה היה שונה, הדפסות עברית יכולות להשתבש או לקרוס, ולכן קידוד מפורש חשוב מעבר לקבצים." },
      { en: "Lines 5-16, short trace: shalom is 4 characters, 8 UTF-8 bytes, round trip restores it; broken bytes fail strict with invalid start byte, lenient decode keeps price: with placeholders. Same bytes, two policies, chosen per data.", he: "שורות 5-16, מעקב קצר: שלום הוא 4 תווים, 8 בייטי UTF-8, סיבוב מלא משחזר אותו; בייטים שבורים נכשלים strict עם invalid start byte, פענוח סלחני שומר price: עם מצייני מקום. אותם בייטים, שתי מדיניות, נבחרות לפי נתונים." },
    ]
  },
  {
    id: "robust-csv-json-parsing",
    title: { en: "Robust CSV and JSON parsing: one bad row must not crash the import", he: "פענוח CSV ו-JSON חסין: שורה רעה אחת אסור שתקריס את הייבוא" },
    level: "advanced",
    description: {
      en: "What it is: robust parsing means treating files from the real world as imperfect: missing values, quoted commas, hand-edited JSON with unquoted keys. You know bytes versus text and encodings from the previous lesson; this lesson assumes text arrived and asks how to survive its content. Why it exists: one broken row crashing a whole import loses every good row too, and splitting CSV lines on commas by hand breaks exactly where a quoted field legitimately contains a comma. Key terms before the code: CSV is comma-separated values, rows of fields, where quoting protects commas inside a field; DictReader reads the header row and gives each row as a dictionary by column name; StringIO makes a string behave like a file, useful for tests and embedded examples; validation here means converting and checking each value, float(price), inside its own try block; JSONDecodeError carries position and message, so reports can point at character 17 instead of vague failure. How it works: (1) let the csv module parse structure, quoting included, never split on commas yourself; (2) validate row by row inside try, convert types explicitly; (3) report and skip bad rows, continue with good ones, count both; (4) for JSON, catch decode errors and report position and message, deciding per use whether one broken file aborts or is quarantined. Without this / the normal way: trusting files blindly means the first empty price crashes the import at row 2 of 10,000, and hand-splitting turns Rice, basmati into two fields and shifts every column. Use robust parsing when: importing user files, spreadsheets, exports from other systems, anything a human edited. Not when: internal data your own code produced and already validated; there, failing loudly on corruption is better than silently skipping, because skipping hides your own bug. The judgment is whose data it is: theirs, be lenient and report; yours, be strict. In the code below: a CSV with a quoted comma and an empty price imports two rows and skips one, then JSON parsing succeeds once and reports the exact error position once.",
      he: "מה זה: פענוח חסין פירושו להתייחס לקבצים מהעולם האמיתי כלא מושלמים: ערכים חסרים, פסיקים במרכאות, JSON שנערך ידנית עם מפתחות בלי מרכאות. bytes מול טקסט וקידודים מכירים מהשיעור הקודם; השיעור הזה מניח שטקסט הגיע ושואל איך לשרוד את התוכן שלו. למה זה קיים: שורה שבורה אחת שמקריסה ייבוא שלם מאבדת גם כל שורה טובה, ופיצול שורות CSV על פסיקים ידנית נשבר בדיוק היכן ששדה במרכאות מכיל פסיק באופן לגיטימי. מושגים לפני הקוד: CSV הוא ערכים מופרדים בפסיקים, שורות של שדות, שבהם מרכאות מגינות על פסיקים בתוך שדה; DictReader קורא את שורת הכותרת ונותן כל שורה כמילון לפי שם עמודה; StringIO גורם למחרוזת להתנהג כמו קובץ, שימושי לבדיקות ודוגמאות מוטמעות; אימות כאן פירושו המרה ובדיקת כל ערך, float(price), בתוך בלוק try משלו; JSONDecodeError נושא מיקום והודעה, כך שדוחות יכולים להצביע על תו 17 במקום כישלון מעורפל. איך זה עובד: (1) נותנים למודול csv לפענח מבנה, כולל מרכאות, אף פעם לא מפצלים על פסיקים בעצמכם; (2) מאמתים שורה שורה בתוך try, ממירים טיפוסים במפורש; (3) מדווחים ומדלגים על שורות רעות, ממשיכים עם טובות, סופרים את שתיהן; (4) עבור JSON, תופסים שגיאות פענוח ומדווחים מיקום והודעה, מחליטים לכל שימוש אם קובץ שבור אחד מבטל או מבודד. בלי זה / בדרך הרגילה: אמון עיוור בקבצים אומר שהמחיר הריק הראשון מקריס את הייבוא בשורה 2 מתוך 10,000, ופיצול ידני הופך Rice, basmati לשני שדות ומזיז כל עמודה. מתי כן פענוח חסין: בייבוא קבצי משתמש, גיליונות, ייצואים ממערכות אחרות, כל דבר שאדם ערך. מתי לא: נתונים פנימיים שהקוד שלכם ייצר וכבר אימת; שם, כישלון רועש על שחיתות עדיף מדילוג שקט, כי דילוג מסתיר את הבאג שלכם. השיפוט הוא של מי הנתונים: שלהם, היו סלחניים ודווחו; שלכם, היו קפדניים. בקוד למטה: CSV עם פסיק במרכאות ומחיר ריק מייבא שתי שורות ומדלג על אחת, ואז פענוח JSON מצליח פעם אחת ומדווח את מיקום השגיאה המדויק פעם אחת."
    },
    language: "Python",
    code: `import csv
import io
import json

# CSV: a quoted field may contain commas. Real files are messy,
# so validate each row instead of trusting it blindly.
csv_text = 'name,price\\n"Rice, basmati",12.5\\nMilk,\\nBread,7\\n'
for row in csv.DictReader(io.StringIO(csv_text)):
    try:
        price = float(row["price"])
        print(row["name"], "->", price)
    except (TypeError, ValueError):
        print(row["name"], "-> SKIPPED, bad price:", repr(row["price"]))

# JSON: catch the parse error and report where it happened,
# instead of crashing the whole program on one broken file.
for text in ['{"name": "Milk", "price": 7}', '{"name": "Milk", price: 7}']:
    try:
        print("parsed:", json.loads(text))
    except json.JSONDecodeError as error:
        print("JSON error at position", error.pos, "-", error.msg)`,
    output: `Rice, basmati -> 12.5
Milk -> SKIPPED, bad price: ''
Bread -> 7.0
parsed: {'name': 'Milk', 'price': 7}
JSON error at position 17 - Expecting property name enclosed in double quotes`,
    exercise: {
      en: "Write an importer that reads a CSV string with name and quantity columns, skips and counts rows with a missing name or non-numeric quantity, and prints a summary with imported and skipped counts. Then feed it a JSON list where one element is broken and report its position without losing the others you can salvage.",
      he: "כתבו מייבא שקורא מחרוזת CSV עם עמודות name ו-quantity, מדלג וסופר שורות עם שם חסר או כמות לא מספרית, ומדפיס סיכום עם ספירות יובאו ודולגו. אחר כך הזינו לו רשימת JSON שבה אלמנט אחד שבור ודווחו על המיקום שלו בלי לאבד את האחרים שאפשר להציל."
    },
    steps: [
      { en: "Line 1: imports csv, the standard CSV parser that understands quoting rules. Using it instead of split on commas is the first robustness decision.", he: "שורה 1: מייבאת את csv, מפענח ה-CSV הסטנדרטי שמבין כללי מרכאות. שימוש בו במקום split על פסיקים הוא החלטת החוסן הראשונה." },
      { en: "Line 2: imports io for StringIO, which wraps a string as a file-like object so DictReader can read the embedded example exactly as it would a real file.", he: "שורה 2: מייבאת את io עבור StringIO, שעוטף מחרוזת כאובייקט דמוי קובץ כדי ש-DictReader יוכל לקרוא את הדוגמה המוטמעת בדיוק כמו קובץ אמיתי." },
      { en: "Line 3: imports json for loads and JSONDecodeError in the second half. Structure parsing is delegated to libraries; validation stays ours.", he: "שורה 3: מייבאת את json עבור loads ו-JSONDecodeError בחצי השני. פענוח מבנה מואצל לספריות; אימות נשאר שלנו." },
      { en: "Lines 5-6: comments: quoted field may contain commas, real files are messy, validate each row instead of trusting blindly. The two rules of the lesson in two lines.", he: "שורות 5-6: הערות: שדה במרכאות יכול להכיל פסיקים, קבצים אמיתיים מבולגנים, מאמתים כל שורה במקום לסמוך בעיוורון. שני כללי השיעור בשתי שורות." },
      { en: "Line 7: csv_text holds header name,price, a quoted Rice, basmati row priced 12.5, a Milk row with empty price, and Bread priced 7. One quoted comma and one bad value are planted deliberately.", he: "שורה 7: csv_text מחזיק כותרת name,price, שורת Rice, basmati במרכאות במחיר 12.5, שורת Milk עם מחיר ריק, ו-Bread במחיר 7. פסיק במרכאות אחד וערך רע אחד נשתלו בכוונה." },
      { en: "Line 8: for row in DictReader over StringIO: header row becomes keys, each following row arrives as a dictionary like name Rice, basmati and price 12.5. The quoted comma did not split the name.", he: "שורה 8: for row in DictReader על StringIO: שורת כותרת הופכת למפתחות, כל שורה הבאה מגיעה כמילון כמו name Rice, basmati ו-price 12.5. הפסיק במרכאות לא פיצל את השם." },
      { en: "Line 9: try opens per-row protection. Each row gets its own try, so one bad row cannot abort the loop or lose later good rows.", he: "שורה 9: try פותח הגנה לכל שורה. כל שורה מקבלת try משלה, כך ששורה רעה אחת לא יכולה לבטל את הלולאה או לאבד שורות טובות מאוחרות." },
      { en: "Line 10: price = float(row price) converts text to number and validates in one step: 12.5 and 7 convert, empty text raises ValueError. Conversion is validation here.", he: "שורה 10: price = float(row price) ממיר טקסט למספר ומאמת בצעד אחד: 12.5 ו-7 מומרים, טקסט ריק זורק ValueError. המרה היא אימות כאן." },
      { en: "Line 11: prints name arrow price for good rows: Rice, basmati to 12.5, later Bread to 7.0. Imported rows are visible, not silently assumed.", he: "שורה 11: מדפיסה שם חץ מחיר לשורות טובות: Rice, basmati ל-12.5, אחר כך Bread ל-7.0. שורות שיובאו נראות, לא מונחות בשקט." },
      { en: "Line 12: except TypeError, ValueError catches conversion failures, missing or non-numeric price. Catching specific errors keeps real bugs, like a typo in code, from being swallowed as data problems.", he: "שורה 12: except TypeError, ValueError תופס כשלי המרה, מחיר חסר או לא מספרי. תפיסת שגיאות ספציפיות מונעת מבאגים אמיתיים, כמו שגיאת הקלדה בקוד, להיבלע כבעיות נתונים." },
      { en: "Line 13: prints SKIPPED with name and repr of bad price, empty quotes visible. Reporting what was skipped, with the offending value, lets a human fix the source file.", he: "שורה 13: מדפיסה SKIPPED עם שם ו-repr של מחיר רע, מרכאות ריקות נראות. דיווח מה דולג, עם הערך הפוגע, מאפשר לאדם לתקן את קובץ המקור." },
      { en: "Lines 15-16: comments for JSON half: catch parse error, report where, instead of crashing whole program on one broken file. Same philosophy, different format.", he: "שורות 15-16: הערות לחצי JSON: לתפוס שגיאת פענוח, לדווח איפה, במקום להקריס תוכנית שלמה על קובץ שבור אחד. אותה פילוסופיה, פורמט שונה." },
      { en: "Line 17: loop over two JSON texts: first valid with quoted keys, second hand-edited with unquoted price key. Same content intent, one syntax error planted.", he: "שורה 17: לולאה על שני טקסטי JSON: ראשון תקף עם מפתחות במרכאות, שני נערך ידנית עם מפתח price בלי מרכאות. אותה כוונת תוכן, שגיאת תחביר אחת נשתלה." },
      { en: "Line 18: try opens per-text protection, so the broken second text cannot undo or hide the successful first parse.", he: "שורה 18: try פותח הגנה לכל טקסט, כך שהטקסט השני השבור לא יכול לבטל או להסתיר את הפענוח הראשון המוצלח." },
      { en: "Line 19: print parsed json.loads(text) converts valid JSON to a Python dictionary and shows it. Keys and values arrive typed: price is number 7, not text.", he: "שורה 19: print parsed json.loads(text) ממיר JSON תקף למילון Python ומציג אותו. מפתחות וערכים מגיעים מטויפים: price הוא מספר 7, לא טקסט." },
      { en: "Line 20: except JSONDecodeError catches the syntax failure specifically. Other exceptions would still surface, because they signal code bugs, not data bugs.", he: "שורה 20: except JSONDecodeError תופס את כשל התחביר במפורש. חריגות אחרות עדיין יצופו, כי הן מסמנות באגי קוד, לא באגי נתונים." },
      { en: "Line 21: prints error position and message: position 17, expecting property name in double quotes. Pointing at the exact character turns a broken file into a fixable file.", he: "שורה 21: מדפיסה מיקום שגיאה והודעה: מיקום 17, מצפה שם מאפיין במרכאות כפולות. הצבעה על התו המדויק הופכת קובץ שבור לקובץ ניתן לתיקון." },
      { en: "Lines 8-21, short trace: CSV imports Rice 12.5, skips Milk empty price with report, imports Bread 7.0; JSON parses Milk price 7, then reports position 17 unquoted key. Good data survived bad neighbors in both formats.", he: "שורות 8-21, מעקב קצר: CSV מייבא Rice 12.5, מדלג על Milk מחיר ריק עם דיווח, מייבא Bread 7.0; JSON מפענח Milk מחיר 7, ואז מדווח מיקום 17 מפתח בלי מרכאות. נתונים טובים שרדו שכנים רעים בשני הפורמטים." },
    ]
  },
  {
    id: "security-passwords-and-secrets",
    title: { en: "Security 1: password hashing with salt, why not MD5", he: "אבטחה 1: hash של סיסמאות עם מלח, למה לא MD5" },
    level: "advanced",
    description: {
      en: "What it is: password hashing is storing a one-way transformed value instead of the password itself, so login can be verified without keeping a secret that can be read back. A hash function turns input into a fixed-size fingerprint; one-way means you cannot reverse it to the password, you can only guess and compare. Why it exists: databases leak, and a leaked plain-text password list gets tried against email and banking accounts within hours, because people reuse passwords. Key terms before the code: MD5 and SHA-256 alone are fast hashes built for speed, an attacker with a graphics card tests billions of guesses per second, and identical passwords give identical hashes that rainbow tables, precomputed hash dictionaries, already know; brute force means trying guesses systematically until one matches; a salt is a random value per user mixed into hashing, making every stored value unique even for identical passwords and making precomputed tables useless; PBKDF2, bcrypt and Argon2 are slow password hash designs, deliberately expensive; iterations repeat the hashing many times so each guess costs real time; verification recomputes with the stored salt and compares; constant-time comparison, compare_digest, always takes the same time, so timing cannot leak how many characters matched; the secrets module generates security-grade randomness, unlike random which is predictable. How it works: (1) on signup, generate a fresh random salt; (2) run the slow hash over password plus salt with high iterations; (3) store iterations, salt and digest together, never the password; (4) on login, recompute with the stored salt and iterations; (5) compare in constant time, match means correct password. Without this / the normal way: plain text leaks everything instantly; fast hash leaks almost as fast for common passwords, as the famous MD5 of password in the output shows. Use slow salted hashing when: storing any user password, always, no exceptions for small apps. Not when: do not invent your own password scheme, do not encrypt passwords reversibly with a key you also store, and do not log passwords. In real projects prefer a maintained library implementing Argon2 or bcrypt; PBKDF2 from the standard library is shown here because it needs no install. In the code below: MD5 weakness printed, then hash and verify with salt and 600,000 iterations, right password True, wrong False.",
      he: "מה זה: hash של סיסמאות הוא שמירת ערך מומר חד-כיווני במקום הסיסמה עצמה, כדי שאפשר יהיה לאמת התחברות בלי לשמור סוד שאפשר לקרוא בחזרה. פונקציית hash הופכת קלט לטביעת אצבע בגודל קבוע; חד-כיווני פירושו שאי אפשר להפוך אותו לסיסמה, אפשר רק לנחש ולהשוות. למה זה קיים: מסדי נתונים דולפים, ורשימת סיסמאות בטקסט גלוי שדלפה מנוסה מול חשבונות אימייל ובנק בתוך שעות, כי אנשים עושים שימוש חוזר בסיסמאות. מושגים לפני הקוד: MD5 ו-SHA-256 לבד הם hash מהירים שנבנו למהירות, תוקף עם כרטיס גרפי בודק מיליארדי ניחושים בשנייה, וסיסמאות זהות נותנות hash זהה שטבלאות rainbow, מילוני hash מחושבים מראש, כבר מכירות; brute force פירושו ניסיון ניחושים באופן שיטתי עד שאחד מתאים; מלח הוא ערך אקראי לכל משתמש שמעורבב ב-hash, והופך כל ערך שמור לייחודי גם לסיסמאות זהות והופך טבלאות מחושבות מראש לחסרות תועלת; PBKDF2, bcrypt ו-Argon2 הם תכנוני hash סיסמאות איטיים, יקרים בכוונה; איטרציות חוזרות על ה-hash פעמים רבות כך שכל ניחוש עולה זמן אמיתי; אימות מחשב מחדש עם המלח השמור ומשווה; השוואה בזמן קבוע, compare_digest, תמיד לוקחת אותו זמן, כך שתזמון לא יכול להדליף כמה תווים התאימו; מודול secrets מייצר אקראיות ברמת אבטחה, בניגוד ל-random שניתן לחיזוי. איך זה עובד: (1) בהרשמה, מייצרים מלח אקראי חדש; (2) מריצים את ה-hash האיטי על סיסמה בתוספת מלח עם איטרציות גבוהות; (3) שומרים איטרציות, מלח ו-digest יחד, אף פעם לא את הסיסמה; (4) בהתחברות, מחשבים מחדש עם המלח והאיטרציות השמורים; (5) משווים בזמן קבוע, התאמה פירושה סיסמה נכונה. בלי זה / בדרך הרגילה: טקסט גלוי מדליף הכול מיד; hash מהיר מדליף כמעט באותה מהירות לסיסמאות נפוצות, כפי ש-MD5 המפורסם של password בפלט מציג. מתי כן hash איטי ממולח: בשמירת כל סיסמת משתמש, תמיד, בלי יוצאים מן הכלל לאפליקציות קטנות. מתי לא: לא ממציאים סכמת סיסמאות משלכם, לא מצפינים סיסמאות באופן הפיך עם מפתח שגם שומרים, ולא רושמים סיסמאות בלוג. בפרויקטים אמיתיים מעדיפים ספרייה מתוחזקת שמממשת Argon2 או bcrypt; PBKDF2 מהספרייה הסטנדרטית מוצג כאן כי הוא לא צריך התקנה. בקוד למטה: חולשת MD5 מודפסת, ואז hash ואימות עם מלח ו-600,000 איטרציות, סיסמה נכונה True, שגויה False."
    },
    language: "Python",
    code: `import hashlib
import hmac
import secrets

# NEVER store passwords as plain text, and never with a fast hash like MD5.
# MD5 of the same password is always identical and can be computed
# billions of times per second, so attackers crack it by brute force.
print("md5('password') =", hashlib.md5(b"password").hexdigest())

ITERATIONS = 600_000  # slow on purpose: each guess costs real time


def hash_password(password):
    # A random salt per user: two users with the same password
    # get different stored values, and precomputed tables are useless.
    salt = secrets.token_bytes(16)
    digest = hashlib.pbkdf2_hmac("sha256", password.encode(), salt, ITERATIONS)
    # Store everything needed to verify later, except the password itself.
    return f"{ITERATIONS}:{salt.hex()}:{digest.hex()}"


def verify_password(password, stored):
    iterations, salt_hex, digest_hex = stored.split(":")
    candidate = hashlib.pbkdf2_hmac(
        "sha256", password.encode(), bytes.fromhex(salt_hex), int(iterations))
    # compare_digest avoids timing attacks (no early exit on first mismatch).
    return hmac.compare_digest(candidate.hex(), digest_hex)


stored = hash_password("correct horse battery staple")
print("stored format: iterations:salt:hash, total length", len(stored))
print("right password:", verify_password("correct horse battery staple", stored))
print("wrong password:", verify_password("hunter2", stored))`,
    output: `md5('password') = 5f4dcc3b5aa765d61d8327deb882cf99
stored format: iterations:salt:hash, total length 104
right password: True
wrong password: False`,
    exercise: {
      en: "Hash the same password twice and print both stored values to see the salt change the result, then verify each one. Write why the salt is stored openly next to the hash and still helps, and what an attacker gains if iterations are set to 1.",
      he: "עשו hash לאותה סיסמה פעמיים והדפיסו את שני הערכים השמורים כדי לראות את המלח משנה את התוצאה, ואז אמתו כל אחד. כתבו למה המלח נשמר בגלוי לצד ה-hash ועדיין עוזר, ומה תוקף מרוויח אם איטרציות מוגדרות ל-1."
    },
    steps: [
      { en: "Line 1: imports hashlib, which provides MD5 for the warning example and pbkdf2_hmac for the correct slow hash. Same module, opposite tools; choosing correctly is the lesson.", he: "שורה 1: מייבאת את hashlib, שמספק MD5 לדוגמת האזהרה ו-pbkdf2_hmac ל-hash האיטי הנכון. אותו מודול, כלים הפוכים; בחירה נכונה היא השיעור." },
      { en: "Line 2: imports hmac for compare_digest, the constant-time comparison used at verification. Ordinary equality would leak timing information.", he: "שורה 2: מייבאת את hmac עבור compare_digest, ההשוואה בזמן קבוע שמשמשת באימות. שוויון רגיל היה מדליף מידע תזמון." },
      { en: "Line 3: imports secrets, the module designed for security-sensitive randomness. Salt generation below must use this, not the predictable random module.", he: "שורה 3: מייבאת את secrets, המודול שתוכנן לאקראיות רגישת אבטחה. יצירת מלח למטה חייבת להשתמש בזה, לא במודול random הניתן לחיזוי." },
      { en: "Lines 5-7: comments stating the prohibitions: never plain text, never fast hash like MD5, identical passwords identical hash, billions of guesses per second, brute force. The warning comes before the demonstration.", he: "שורות 5-7: הערות שמציגות את האיסורים: לעולם לא טקסט גלוי, לעולם לא hash מהיר כמו MD5, סיסמאות זהות hash זהה, מיליארדי ניחושים בשנייה, brute force. האזהרה באה לפני ההדגמה." },
      { en: "Line 8: prints MD5 of password as hex text, the famous constant 5f4dcc... Anyone can look this up; fast and deterministic is exactly wrong for passwords, however fine it is for file checksums.", he: "שורה 8: מדפיסה MD5 של password כטקסט hex, הקבוע המפורסם 5f4dcc... כל אחד יכול לחפש את זה; מהיר ודטרמיניסטי זה בדיוק ההפך ממה שצריך לסיסמאות, כמה שזה בסדר לסכומי בדיקת קבצים." },
      { en: "Line 10: ITERATIONS = 600,000, slow on purpose. One verification takes a noticeable fraction of a second: a user barely feels it once, an attacker feels it billions of times.", he: "שורה 10: ITERATIONS = 600,000, איטי בכוונה. אימות אחד לוקח שבר שנייה מורגש: משתמש בקושי מרגיש זאת פעם אחת, תוקף מרגיש זאת מיליארדי פעמים." },
      { en: "Line 13: defines hash_password(password), the signup-side function: password in, stored string out. The password itself must not appear in the output.", he: "שורה 13: מגדירה את hash_password(password), פונקציית צד ההרשמה: סיסמה נכנסת, מחרוזת שמורה יוצאת. הסיסמה עצמה אסור שתופיע בפלט." },
      { en: "Lines 14-15: comments: random salt per user, same password different stored values, precomputed tables useless. Salt uniqueness is what defeats rainbow tables.", he: "שורות 14-15: הערות: מלח אקראי לכל משתמש, אותה סיסמה ערכים שמורים שונים, טבלאות מחושבות מראש חסרות תועלת. ייחודיות מלח היא מה שמביס טבלאות rainbow." },
      { en: "Line 16: salt = secrets.token_bytes(16) creates 16 fresh random bytes per password. Fresh per user and per password change; reusing salt would re-link identical passwords.", he: "שורה 16: salt = secrets.token_bytes(16) יוצר 16 בייטים אקראיים חדשים לכל סיסמה. חדש לכל משתמש ולכל שינוי סיסמה; שימוש חוזר במלח היה מקשר מחדש סיסמאות זהות." },
      { en: "Line 17: digest = pbkdf2_hmac with sha256, password encoded to bytes, salt, and ITERATIONS. This expensive computation is the protection; guessing must pay it every time.", he: "שורה 17: digest = pbkdf2_hmac עם sha256, סיסמה מקודדת לבייטים, מלח, ו-ITERATIONS. החישוב היקר הזה הוא ההגנה; ניחוש חייב לשלם אותו בכל פעם." },
      { en: "Line 18: a comment: store everything needed to verify later, except the password itself. Salt and iterations are not secret; storing them openly is correct.", he: "שורה 18: הערה: לשמור כל מה שצריך כדי לאמת אחר כך, חוץ מהסיסמה עצמה. מלח ואיטרציות אינם סוד; שמירתם בגלוי היא נכונה." },
      { en: "Line 19: returns iterations, salt hex and digest hex joined by colons as one stored string. Packing parameters with the hash lets iterations rise later without breaking old records.", he: "שורה 19: מחזירה איטרציות, מלח hex ו-digest hex מחוברים בנקודתיים כמחרוזת שמורה אחת. אריזת פרמטרים עם ה-hash מאפשרת לאיטרציות לעלות אחר כך בלי לשבור רשומות ישנות." },
      { en: "Line 22: defines verify_password(password, stored), the login-side function: candidate password and stored string in, True or False out. It never recovers the original password.", he: "שורה 22: מגדירה את verify_password(password, stored), פונקציית צד ההתחברות: סיסמה מועמדת ומחרוזת שמורה נכנסות, True או False יוצא. היא אף פעם לא משחזרת את הסיסמה המקורית." },
      { en: "Line 23: splits stored on colons into iterations, salt_hex, digest_hex. The format written at line 19 is read back here; format and parser must agree.", he: "שורה 23: מפצלת stored על נקודתיים לתוך iterations, salt_hex, digest_hex. הפורמט שנכתב בשורה 19 נקרא בחזרה כאן; פורמט ומפענח חייבים להסכים." },
      { en: "Lines 24-25: candidate recomputes pbkdf2_hmac with the candidate password, salt converted back from hex, and stored iteration count as int. Same inputs give same digest; different password gives unrelated digest.", he: "שורות 24-25: candidate מחשב מחדש pbkdf2_hmac עם הסיסמה המועמדת, מלח מומר בחזרה מ-hex, וספירת איטרציות שמורה כ-int. אותם קלטים נותנים אותו digest; סיסמה שונה נותנת digest לא קשור." },
      { en: "Line 26: a comment: compare_digest avoids timing attacks, no early exit on first mismatch. The comparison method is part of security, not a detail.", he: "שורה 26: הערה: compare_digest מונע מתקפות תזמון, אין יציאה מוקדמת באי-התאמה ראשונה. שיטת ההשוואה היא חלק מהאבטחה, לא פרט." },
      { en: "Line 27: returns hmac.compare_digest of candidate hex versus stored digest hex, True only on exact match, always taking the same time. Login succeeds or fails on this boolean.", he: "שורה 27: מחזירה hmac.compare_digest של candidate hex מול digest hex שמור, True רק בהתאמה מדויקת, תמיד לוקח אותו זמן. התחברות מצליחה או נכשלת על הבוליאני הזה." },
      { en: "Line 30: stored = hash_password with a long passphrase example. This simulates signup; stored is what a database row would hold.", he: "שורה 30: stored = hash_password עם דוגמת ביטוי סיסמה ארוך. זה מסמלץ הרשמה; stored הוא מה ששורת מסד נתונים תחזיק." },
      { en: "Line 31: prints stored format description and total length 104, without printing the stored value itself. Length is stable because salt and digest hex sizes are fixed.", he: "שורה 31: מדפיסה תיאור פורמט שמור ואורך כולל 104, בלי להדפיס את הערך השמור עצמו. אורך יציב כי גדלי מלח ו-digest hex קבועים." },
      { en: "Line 32: verify with the right password prints True. Recomputation matched, login would succeed.", he: "שורה 32: אימות עם הסיסמה הנכונה מדפיס True. חישוב מחדש התאים, התחברות הייתה מצליחה." },
      { en: "Line 33: verify with wrong password hunter2 prints False. Same salt, same iterations, different digest, login rejected without ever knowing the real password.", he: "שורה 33: אימות עם סיסמה שגויה hunter2 מדפיס False. אותו מלח, אותן איטרציות, digest שונה, התחברות נדחית בלי לדעת אי פעם את הסיסמה האמיתית." },
      { en: "Lines 30-33, short trace: signup hashes passphrase with fresh salt and 600,000 iterations into a 104-character stored string; right password recomputes to a match True; wrong password recomputes to mismatch False. MD5 line above shows what not to do.", he: "שורות 30-33, מעקב קצר: הרשמה עושה hash לביטוי סיסמה עם מלח חדש ו-600,000 איטרציות למחרוזת שמורה של 104 תווים; סיסמה נכונה מחשבת מחדש להתאמה True; סיסמה שגויה מחשבת מחדש לאי-התאמה False. שורת MD5 למעלה מציגה מה לא לעשות." },
    ]
  },
  {
    id: "security-secrets-environment-variables",
    title: { en: "Security 2: secrets and environment variables, never in Git", he: "אבטחה 2: סודות ומשתני סביבה, לעולם לא ב-Git" },
    level: "advanced",
    description: {
      en: "What it is: application secrets are values that grant access: API keys, tokens, database passwords, signing keys. This lesson is where they may live: environment variables or a secret manager, never in source code. You met API keys as Authorization headers in the networks lessons; this is how the key reaches the program safely. Why it exists: code is copied, committed, shared, backed up and published; a secret inside code spreads with every copy, and Git history keeps it in old commits even after the line is deleted. Key terms before the code: an environment variable is a named value supplied by the running environment, shell, server configuration or deployment platform, outside the code; os.environ is Python view of those variables; a secret manager is a dedicated service storing secrets with access control and audit logs; rotation means replacing a secret with a new one and invalidating the old, the required response after any leak; failing loudly means crashing at startup with a clear error when a required secret is missing, instead of running broken or insecure. How it works: (1) the operator sets the variable in the environment, different values for development and production; (2) code reads it at startup by name; (3) code uses it in headers or connections, never prints it; (4) the same code runs everywhere, only the environment changes; (5) if leaked, rotate immediately, because history and copies cannot be recalled. Without this / the normal way: a key committed to Git is found by scanners within minutes on public repositories, and deleting the line later does not remove it from old commits, forks or clones. Use environment variables when: local development and simple deployments; use a secret manager when: team size, audit needs or many services make manual variables unmanageable. Not when: never hardcode a fallback production secret in code, never print secrets in logs or error messages, never send them to the browser in client code where anyone can read them. In the code below: the demo key is read from the environment, presence and length are reported without printing the value, and the production fail-loudly variant is shown in comments.",
      he: "מה זה: סודות אפליקציה הם ערכים שמעניקים גישה: מפתחות API, tokens, סיסמאות מסד נתונים, מפתחות חתימה. השיעור הזה הוא איפה מותר להם לחיות: משתני סביבה או מנהל סודות, לעולם לא בקוד מקור. מפתחות API פגשתם ככותרות Authorization בשיעורי הרשתות; זה איך המפתח מגיע לתוכנית בבטחה. למה זה קיים: קוד מועתק, נכנס ל-commit, משותף, מגובה ומפורסם; סוד בתוך קוד מתפשט עם כל עותק, והיסטוריית Git שומרת אותו ב-commits ישנים גם אחרי שהשורה נמחקת. מושגים לפני הקוד: משתנה סביבה הוא ערך עם שם שמסופק על ידי סביבת ההרצה, shell, תצורת שרת או פלטפורמת פריסה, מחוץ לקוד; os.environ הוא תצוגת Python של המשתנים האלה; מנהל סודות הוא שירות ייעודי ששומר סודות עם בקרת גישה ולוגי ביקורת; החלפה (rotation) פירושה החלפת סוד בחדש וביטול הישן, התגובה הנדרשת אחרי כל דליפה; כישלון רועש פירושו קריסה בהפעלה עם שגיאה ברורה כשסוד נדרש חסר, במקום לרוץ שבור או לא בטוח. איך זה עובד: (1) המפעיל מגדיר את המשתנה בסביבה, ערכים שונים לפיתוח ול-production; (2) קוד קורא אותו בהפעלה לפי שם; (3) קוד משתמש בו בכותרות או חיבורים, אף פעם לא מדפיס אותו; (4) אותו קוד רץ בכל מקום, רק הסביבה משתנה; (5) אם דלף, מחליפים מיד, כי היסטוריה ועותקים לא ניתן להחזיר. בלי זה / בדרך הרגילה: מפתח שנכנס ל-Git נמצא על ידי סורקים בתוך דקות בריפו ציבוריים, ומחיקת השורה אחר כך לא מסירה אותו מ-commits ישנים, forks או clones. מתי כן משתני סביבה: פיתוח מקומי ופריסות פשוטות; מתי כן מנהל סודות: כשגודל צוות, צרכי ביקורת או שירותים רבים הופכים משתנים ידניים לבלתי ניתנים לניהול. מתי לא: לעולם לא מקבעים סוד production גיבוי בקוד, לעולם לא מדפיסים סודות בלוגים או הודעות שגיאה, לעולם לא שולחים אותם לדפדפן בקוד לקוח היכן שכל אחד יכול לקרוא אותם. בקוד למטה: מפתח ההדגמה נקרא מהסביבה, נוכחות ואורך מדווחים בלי להדפיס את הערך, וגרסת הכישלון הרועש של production מוצגת בהערות."
    },
    language: "Python",
    code: `import os

# Secrets (API keys, tokens) live in environment variables or a secret
# manager, never in code and never in Git history.
api_key = os.environ.get("CODE_COMPASS_DEMO_API_KEY")

if api_key:
    print("API key loaded from environment: True")
    print("Key length:", len(api_key), "(value itself is never printed)")
else:
    print("API key loaded from environment: False")
    print("Set CODE_COMPASS_DEMO_API_KEY in your shell and rerun.")

# In production, fail loudly if a required secret is missing,
# instead of silently continuing with a wrong or empty key.
# required = os.environ["CODE_COMPASS_DEMO_API_KEY"]  # raises KeyError`,
    output: `API key loaded from environment: False
Set CODE_COMPASS_DEMO_API_KEY in your shell and rerun.`,
    exercise: {
      en: "Set the demo environment variable in your shell, rerun the script, and confirm the output flips without any code change. Then write what you would do in the first hour after discovering an API key was committed to Git, and why deleting the line is not enough.",
      he: "הגדירו את משתנה הסביבה של ההדגמה ב-shell שלכם, הריצו שוב את הסקריפט, ואשרו שהפלט מתהפך בלי שום שינוי קוד. אחר כך כתבו מה תעשו בשעה הראשונה אחרי גילוי שמפתח API נכנס ל-Git, ולמה מחיקת השורה לא מספיקה."
    },
    steps: [
      { en: "Line 1: imports os, which exposes os.environ, the environment variables of the running process. No secret library is needed for the basic pattern.", he: "שורה 1: מייבאת את os, שחושף את os.environ, משתני הסביבה של התהליך הרץ. לא צריך ספריית סודות לדפוס הבסיסי." },
      { en: "Lines 3-4: comments stating the rule: secrets live in environment variables or a secret manager, never in code, never in Git history. History is named because deleting a line does not erase old commits.", he: "שורות 3-4: הערות שמציגות את הכלל: סודות חיים במשתני סביבה או במנהל סודות, לעולם לא בקוד, לעולם לא בהיסטוריית Git. היסטוריה נקראת בשם כי מחיקת שורה לא מוחקת commits ישנים." },
      { en: "Line 5: api_key = os.environ.get with the variable name returns its value, or None if unset. get with no default is the gentle version; production required secrets should fail loudly instead, shown at the end.", he: "שורה 5: api_key = os.environ.get עם שם המשתנה מחזיר את הערך שלו, או None אם לא מוגדר. get בלי ברירת מחדל הוא הגרסה העדינה; סודות נדרשים ב-production צריכים להיכשל ברעש במקום זאת, מוצג בסוף." },
      { en: "Line 7: if api_key checks presence without revealing content. Truthiness distinguishes set-and-nonempty from missing; the value itself stays unprinted.", he: "שורה 7: if api_key בודק נוכחות בלי לחשוף תוכן. אמיתיות מבדילה מוגדר ולא ריק מחסר; הערך עצמו נשאר לא מודפס." },
      { en: "Line 8: prints loaded True when the variable exists. Confirming presence is safe to log; confirming the value never is.", he: "שורה 8: מדפיסה loaded True כשהמשתנה קיים. אישור נוכחות בטוח ללוג; אישור הערך לעולם לא." },
      { en: "Line 9: prints key length only, with a comment in the output that the value is never printed. Length helps diagnose truncated or wrong keys without leaking them.", he: "שורה 9: מדפיסה אורך מפתח בלבד, עם הערה בפלט שהערך אף פעם לא מודפס. אורך עוזר לאבחן מפתחות חתוכים או שגויים בלי להדליף אותם." },
      { en: "Lines 10-12: else branch for missing variable: prints False and the exact instruction to set it in the shell and rerun. A helpful missing-secret message names the variable, never a sample real value.", he: "שורות 10-12: ענף else למשתנה חסר: מדפיס False ואת ההוראה המדויקת להגדיר אותו ב-shell ולהריץ שוב. הודעת סוד חסר מועילה נותנת שם למשתנה, אף פעם לא ערך אמיתי לדוגמה." },
      { en: "Lines 14-15: comments: in production fail loudly if a required secret is missing, instead of silently continuing with a wrong or empty key. Silent continuation turns a configuration error into mysterious API failures later.", he: "שורות 14-15: הערות: ב-production נכשלים ברעש אם סוד נדרש חסר, במקום להמשיך בשקט עם מפתח שגוי או ריק. המשך שקט הופך שגיאת תצורה לכשלי API מסתוריים אחר כך." },
      { en: "Line 16: commented required = os.environ[name] with square brackets raises KeyError immediately if missing. It is commented so the demo runs without setup; production code uncomments this pattern.", he: "שורה 16: required = os.environ[name] בהערה עם סוגריים מרובעים זורק KeyError מיד אם חסר. הוא בהערה כדי שההדגמה תרוץ בלי הכנה; קוד production מוציא את הדפוס הזה מהערה." },
      { en: "Lines 5-12, short trace: variable unset, api_key is None, prints False and set-and-rerun instruction, exactly the output below. After setting it in the shell, same code prints True and length, no code change, proving environment separation.", he: "שורות 5-12, מעקב קצר: משתנה לא מוגדר, api_key הוא None, מדפיס False והוראת הגדרה והרצה מחדש, בדיוק הפלט למטה. אחרי הגדרתו ב-shell, אותו קוד מדפיס True ואורך, בלי שינוי קוד, ומוכיח הפרדת סביבה." },
    ]
  },
  {
    id: "security-injection-xss-permissions",
    title: { en: "Security 3: SQL injection and XSS, input is data, never code", he: "אבטחה 3: SQL injection ו-XSS, קלט הוא נתונים, לעולם לא קוד" },
    level: "expert",
    description: {
      en: "What it is: two classic attacks with one root cause: user input treated as code instead of data. SQL injection rewrites a database query; cross-site scripting, XSS, runs attacker script in other visitors browsers. This lesson is that shared root and its two destination-specific defenses. Why they exist: programs build queries and pages by mixing fixed structure with user values; if the boundary between structure and value is lost, the value becomes structure. Key terms before the code: a payload is the crafted input an attacker sends; a query is an SQL request to the database, WHERE filters rows; a parameterized query sends SQL text and values on separate channels using placeholders like question mark, so the database can never mistake a value for SQL; escaping converts dangerous characters into harmless entities, angle brackets become text the browser displays instead of tags it executes; stored XSS means the script is saved, for example in a comment, and runs for every later visitor; a session cookie from earlier lessons is what XSS often steals, impersonating the victim. How injection works: gluing input into an f-string query lets quotes in the input close the string and add OR 1=1 logic, making WHERE always true and returning every user. How the defense works: placeholder plus separate value tuple, database searches for a user literally named with that attack string, finds none, returns empty. How XSS works: unescaped comment text printed into HTML is parsed as a script tag and executes in readers browsers with their session. How its defense works: html.escape turns angle brackets and quotes into entities, browser displays the tag as visible text. Without these / the normal way: blocklists trying to ban bad words always miss a clever payload, and validation alone cannot help because names legitimately contain quotes; the destination defense must always run. Use parameterized queries when: every database value, always, no exceptions for internal or trusted-seeming input. Use escaping when: every user text inserted into HTML, ideally automatic in your template engine. Not when: never build SQL or HTML by string gluing with user input, even for admin tools; admin accounts are the most valuable targets. In the code below: an in-memory users table, the classic attack returning all rows through the vulnerable query and none through the parameterized one, then a script comment escaped into harmless text.",
      he: "מה זה: שתי מתקפות קלאסיות עם שורש אחד: קלט משתמש שמטופל כקוד במקום כנתונים. SQL injection משכתב שאילתת מסד נתונים; cross-site scripting, בקיצור XSS, מריץ סקריפט תוקף בדפדפנים של מבקרים אחרים. השיעור הזה הוא השורש המשותף הזה ושתי ההגנות הספציפיות ליעד שלו. למה הן קיימות: תוכניות בונות שאילתות ודפים על ידי ערבוב מבנה קבוע עם ערכי משתמש; אם הגבול בין מבנה לערך אובד, הערך הופך למבנה. מושגים לפני הקוד: payload הוא הקלט המעוצב שתוקף שולח; שאילתה היא בקשת SQL למסד הנתונים, WHERE מסנן שורות; שאילתה עם פרמטרים שולחת טקסט SQL וערכים בערוצים נפרדים בעזרת מצייני מקום כמו סימן שאלה, כך שמסד הנתונים לעולם לא יטעה ויחשוב ערך ל-SQL; הברחה (escaping) ממירה תווים מסוכנים לישויות חסרות נזק, סוגריים זוויתיים הופכים לטקסט שהדפדפן מציג במקום תגיות שהוא מריץ; XSS שמור פירושו שהסקריפט נשמר, למשל בתגובה, ורץ לכל מבקר מאוחר יותר; עוגיית session מהשיעורים הקודמים היא מה ש-XSS לרוב גונב, ומתחזה לקורבן. איך injection עובד: הדבקת קלט לשאילתת f-string מאפשרת למרכאות בקלט לסגור את המחרוזת ולהוסיף לוגיקת OR 1=1, מה שהופך WHERE לתמיד נכון ומחזיר כל משתמש. איך ההגנה עובדת: מציין מקום בתוספת שלשת ערכים נפרדת, מסד הנתונים מחפש משתמש ששמו בדיוק מחרוזת המתקפה, לא מוצא אף אחד, מחזיר ריק. איך XSS עובד: טקסט תגובה לא מוברח שמודפס ל-HTML מפוענח כתגית סקריפט ורץ בדפדפני קוראים עם ה-session שלהם. איך ההגנה שלו עובדת: html.escape הופך סוגריים זוויתיים ומרכאות לישויות, הדפדפן מציג את התגית כטקסט נראה. בלי אלה / בדרך הרגילה: רשימות חסימה שמנסות לאסור מילים רעות תמיד מפספסות payload מתוחכם, ואימות לבד לא יכול לעזור כי שמות מכילים מרכאות באופן לגיטימי; הגנת היעד חייבת תמיד לרוץ. מתי כן שאילתות עם פרמטרים: כל ערך מסד נתונים, תמיד, בלי יוצאים מן הכלל לקלט פנימי או שנראה מהימן. מתי כן הברחה: כל טקסט משתמש שמוכנס ל-HTML, עדיף אוטומטית במנוע התבניות שלכם. מתי לא: לעולם לא בונים SQL או HTML על ידי הדבקת מחרוזות עם קלט משתמש, אפילו לכלי מנהל; חשבונות מנהל הם היעדים היקרים ביותר. בקוד למטה: טבלת משתמשים בזיכרון, המתקפה הקלאסית מחזירה את כל השורות דרך השאילתה הפגיעה ואף אחת דרך זו עם הפרמטרים, ואז תגובת סקריפט מוברכת לטקסט חסר נזק."
    },
    language: "Python",
    code: `import html
import sqlite3

db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE users (name TEXT, role TEXT)")
db.executemany("INSERT INTO users VALUES (?, ?)",
               [("shachar", "admin"), ("dana", "user"), ("guest", "user")])

attack = "' OR '1'='1"  # classic SQL injection payload

# VULNERABLE: gluing user input into the query lets the input change
# the meaning of the SQL. The WHERE clause becomes always true.
rows = db.execute(f"SELECT name FROM users WHERE name = '{attack}'").fetchall()
print("vulnerable query returned:", rows)

# SAFE: a ? placeholder sends the value separately from the SQL text.
# The database treats it as data, never as code.
rows = db.execute("SELECT name FROM users WHERE name = ?", (attack,)).fetchall()
print("parameterized query returned:", rows)


# XSS: user text printed into HTML must be escaped, so a script tag
# typed by an attacker is shown as text instead of running in browsers.
comment = "<script>alert('hacked')</script>"
print("escaped comment:", html.escape(comment))`,
    output: `vulnerable query returned: [('shachar',), ('dana',), ('guest',)]
parameterized query returned: []
escaped comment: &lt;script&gt;alert(&#x27;hacked&#x27;)&lt;/script&gt;`,
    exercise: {
      en: "Try an injection payload that comments out the rest of the query and confirm the parameterized version still returns nothing. Then escape a comment containing quotes and angle brackets, and write which defense belongs to SQL injection and which to XSS, one sentence each, and why swapping them would fail.",
      he: "נסו payload של injection שמסמן כהערה את שאר השאילתה ואשרו שהגרסה עם הפרמטרים עדיין מחזירה כלום. אחר כך הבריחו תגובה שמכילה מרכאות וסוגריים זוויתיים, וכתבו איזו הגנה שייכת ל-SQL injection ואיזו ל-XSS, משפט אחד לכל אחת, ולמה החלפה ביניהן תיכשל."
    },
    steps: [
      { en: "Line 1: imports html, whose escape function neutralizes user text for HTML at the end. One import per defense: html for XSS, sqlite3 for injection.", he: "שורה 1: מייבאת את html, שפונקציית escape שלו מנטרלת טקסט משתמש עבור HTML בסוף. ייבוא אחד לכל הגנה: html עבור XSS, sqlite3 עבור injection." },
      { en: "Line 2: imports sqlite3, the built-in database. An in-memory database lets the attack run safely with no server and no real data at risk.", he: "שורה 2: מייבאת את sqlite3, מסד הנתונים המובנה. מסד נתונים בזיכרון מאפשר למתקפה לרוץ בבטחה בלי שרת ובלי נתונים אמיתיים בסיכון." },
      { en: "Line 4: db connects to :memory:, a private temporary database that vanishes when the program ends. Perfect for a security demonstration.", he: "שורה 4: db מתחבר ל-:memory:, מסד נתונים זמני פרטי שנעלם כשהתוכנית מסתיימת. מושלם להדגמת אבטחה." },
      { en: "Line 5: creates users table with name and role text columns. Role is not used in this lesson; it belonged to authorization, next lesson, and shows realistic shape.", he: "שורה 5: יוצרת טבלת users עם עמודות טקסט name ו-role. role לא משמש בשיעור הזה; הוא שייך להרשאות, השיעור הבא, ומציג צורה מציאותית." },
      { en: "Lines 6-7: executemany inserts three users using placeholders question mark, question mark, values passed separately. Even setup code models the safe habit; no string gluing anywhere except the deliberate vulnerable line.", he: "שורות 6-7: executemany מכניס שלושה משתמשים בעזרת מצייני מקום סימן שאלה, סימן שאלה, ערכים מועברים בנפרד. אפילו קוד הכנה מדגים את ההרגל הבטוח; אין הדבקת מחרוזות בשום מקום חוץ מהשורה הפגיעה המכוונת." },
      { en: "Line 9: attack holds the classic payload: quote, space, OR, space, quoted 1 equals quoted 1. Its first quote is designed to close the SQL string in the vulnerable query.", he: "שורה 9: attack מחזיק את ה-payload הקלאסי: מרכאה, רווח, OR, רווח, 1 במרכאות שווה 1 במרכאות. המרכאה הראשונה שלו תוכננה לסגור את מחרוזת ה-SQL בשאילתה הפגיעה." },
      { en: "Lines 11-12: comments warning VULNERABLE: gluing input lets it change SQL meaning, WHERE becomes always true. The label matters; this code is a specimen, never a pattern to copy.", he: "שורות 11-12: הערות שמזהירות VULNERABLE: הדבקת קלט מאפשרת לו לשנות משמעות SQL, WHERE הופך לתמיד נכון. התווית חשובה; הקוד הזה הוא דגימה, אף פעם לא דפוס להעתקה." },
      { en: "Line 13: the f-string query inserts attack directly into SQL text, producing name equals empty OR 1 equals 1, always true, fetchall returns every row. Input became code; that is injection in one line.", he: "שורה 13: שאילתת ה-f-string מכניסה את attack ישירות לטקסט SQL, ומייצרת name שווה ריק OR 1 שווה 1, תמיד נכון, fetchall מחזיר כל שורה. קלט הפך לקוד; זה injection בשורה אחת." },
      { en: "Line 14: prints vulnerable result: all three users, shachar, dana, guest. The attacker asked for one name and received the whole table; in real systems this is data theft.", he: "שורה 14: מדפיסה תוצאה פגיעה: כל שלושת המשתמשים, shachar, dana, guest. התוקף ביקש שם אחד וקיבל את כל הטבלה; במערכות אמיתיות זו גניבת נתונים." },
      { en: "Lines 16-17: comments for the safe version: question mark placeholder sends value separately from SQL text, database treats it as data, never code. Separate channels are the whole defense.", he: "שורות 16-17: הערות לגרסה הבטוחה: מציין מקום סימן שאלה שולח ערך בנפרד מטקסט SQL, מסד הנתונים מתייחס אליו כנתונים, אף פעם לא כקוד. ערוצים נפרדים הם כל ההגנה." },
      { en: "Line 18: parameterized query: SQL text contains placeholder, attack value travels in a separate tuple. Database searches for a user literally named with that attack string and finds none.", he: "שורה 18: שאילתה עם פרמטרים: טקסט SQL מכיל מציין מקום, ערך attack נוסע בשלשה נפרדת. מסד הנתונים מחפש משתמש ששמו בדיוק מחרוזת המתקפה ולא מוצא אף אחד." },
      { en: "Line 19: prints parameterized result: empty list. Same attack input, opposite outcome, because the boundary between code and data was preserved.", he: "שורה 19: מדפיסה תוצאה עם פרמטרים: רשימה ריקה. אותו קלט מתקפה, תוצאה הפוכה, כי הגבול בין קוד לנתונים נשמר." },
      { en: "Lines 22-23: comments for XSS: user text in HTML must be escaped, so a script tag typed by an attacker shows as text instead of running in browsers. Same root, different destination, different defense.", he: "שורות 22-23: הערות עבור XSS: טקסט משתמש ב-HTML חייב להיות מוברח, כך שתגית סקריפט שהוקלדה על ידי תוקף מוצגת כטקסט במקום לרוץ בדפדפנים. אותו שורש, יעד שונה, הגנה שונה." },
      { en: "Line 24: comment holds a script tag payload calling alert hacked. If stored and printed raw into a page, every visitor browser would execute it with their session.", he: "שורה 24: comment מחזיק payload תגית סקריפט שקורא alert hacked. אם יישמר ויודפס גולמי לדף, כל דפדפן מבקר יריץ אותו עם ה-session שלו." },
      { en: "Line 25: prints html.escape(comment): angle brackets and quotes become entities, so the browser displays the tag as visible text. Escaping at output, for the HTML destination, is the defense; input stored as-is can still be shown safely everywhere.", he: "שורה 25: מדפיסה html.escape(comment): סוגריים זוויתיים ומרכאות הופכים לישויות, כך שהדפדפן מציג את התגית כטקסט נראה. הברחה בפלט, ליעד HTML, היא ההגנה; קלט שנשמר כפי שהוא עדיין יכול להיות מוצג בבטחה בכל מקום." },
      { en: "Lines 13-25, short trace: glued query returns all 3 users, parameterized returns empty list, escaped script prints as entities. Input stayed data in both defenses, once by separate channel, once by escaping.", he: "שורות 13-25, מעקב קצר: שאילתה מודבקת מחזירה את כל 3 המשתמשים, עם פרמטרים מחזירה רשימה ריקה, סקריפט מוברח מודפס כישויות. קלט נשאר נתונים בשתי ההגנות, פעם בערוץ נפרד, פעם בהברחה." },
    ]
  },
  {
    id: "security-input-validation-authorization",
    title: { en: "Security 4: input validation and authorization checks", he: "אבטחה 4: אימות קלט ובדיקות הרשאה" },
    level: "expert",
    description: {
      en: "What it is: two border defenses that complement the previous lesson. Input validation checks type, range and format at the border where untrusted input enters, rejecting nonsense early. Authorization checks whether this identified user may perform this action on this object. Why they exist: inner code that trusts every value must defensively re-check everywhere, and logged-in users who can touch everything turn one compromised or curious account into full data access. Key terms before the code: authentication proves who you are, login with password or session cookie; authorization decides what you may do, a separate question asked on every action; ownership means the object belongs to the current user; role is a named permission level like user, editor, admin; a border is any entry point where outside data crosses into your program, form, API, file import; a blocklist bans known-bad patterns and always misses a clever payload, which is why validation complements parameterized queries and escaping rather than replacing them. How validation works: (1) convert type explicitly, int(raw) raises for text; (2) check range, age between 0 and 120; (3) reject with a clear error, inner code then trusts the value. How authorization works: (1) identify the user from the session; (2) for each action, check ownership or role on the server; (3) allow or deny before touching data; hiding a delete button in the interface is cosmetics, the server check is the actual security, because attackers call APIs directly without your interface. Without these / the normal way: age 999 or abc crashes deeper code or corrupts statistics; any logged-in user deletes any post by guessing its id in a request. Use validation when: every external input, with rules matching the field meaning, age, quantity, date, email shape. Use authorization when: every action on owned or privileged objects, checked server-side per request, never cached from login alone. Not when: do not use validation as a substitute for parameterized queries or escaping from the previous lesson; a name field legitimately contains quotes, so destination defenses must always run too. Assume every input is hostile and every user is curious until checks pass. In the code below: parse_age accepts 25, rejects 999 and abc; can_delete allows owner or admin, so Dana deletes her own post but not Shachar post.",
      he: "מה זה: שתי הגנות גבול שמשלימות את השיעור הקודם. אימות קלט בודק טיפוס, טווח ופורמט בגבול שבו קלט לא מהימן נכנס, ודוחה שטויות מוקדם. הרשאה בודקת האם המשתמש המזוהה הזה יכול לבצע את הפעולה הזו על האובייקט הזה. למה הן קיימות: קוד פנימי שסומך על כל ערך חייב לבדוק מחדש בהגנה בכל מקום, ומשתמשים מחוברים שיכולים לגעת בכל דבר הופכים חשבון אחד שנפרץ או סקרן לגישה מלאה לנתונים. מושגים לפני הקוד: אימות זהות מוכיח מי אתם, התחברות עם סיסמה או עוגיית session; הרשאה מחליטה מה מותר לכם לעשות, שאלה נפרדת שנשאלת בכל פעולה; בעלות פירושה שהאובייקט שייך למשתמש הנוכחי; תפקיד הוא רמת הרשאה עם שם כמו user, editor, admin; גבול הוא כל נקודת כניסה שבה נתונים חיצוניים חוצים לתוכנית שלכם, טופס, API, ייבוא קובץ; רשימת חסימה אוסרת דפוסים רעים ידועים ותמיד מפספסת payload מתוחכם, ולכן אימות משלים שאילתות עם פרמטרים והברחה במקום להחליף אותם. איך אימות עובד: (1) ממירים טיפוס במפורש, int(raw) זורק לטקסט; (2) בודקים טווח, גיל בין 0 ל-120; (3) דוחים עם שגיאה ברורה, קוד פנימי אז סומך על הערך. איך הרשאה עובדת: (1) מזהים את המשתמש מה-session; (2) לכל פעולה, בודקים בעלות או תפקיד בשרת; (3) מאפשרים או דוחים לפני נגיעה בנתונים; הסתרת כפתור מחיקה בממשק היא קוסמטיקה, הבדיקה בשרת היא האבטחה האמיתית, כי תוקפים קוראים ל-APIs ישירות בלי הממשק שלכם. בלי אלה / בדרך הרגילה: גיל 999 או abc מקריס קוד עמוק יותר או משחית סטטיסטיקה; כל משתמש מחובר מוחק כל פוסט על ידי ניחוש המזהה שלו בבקשה. מתי כן אימות: כל קלט חיצוני, עם כללים שתואמים את משמעות השדה, גיל, כמות, תאריך, צורת אימייל. מתי כן הרשאה: כל פעולה על אובייקטים בבעלות או מועדפים, נבדקת בצד שרת לכל בקשה, אף פעם לא נשמרת מהתחברות בלבד. מתי לא: לא משתמשים באימות כתחליף לשאילתות עם פרמטרים או הברחה מהשיעור הקודם; שדה שם מכיל מרכאות באופן לגיטימי, ולכן הגנות יעד חייבות תמיד לרוץ גם. הניחו שכל קלט עוין וכל משתמש סקרן עד שבדיקות עוברות. בקוד למטה: parse_age מקבל 25, דוחה 999 ו-abc; can_delete מאפשר בעלים או מנהל, ולכן Dana מוחקת את הפוסט שלה אבל לא את הפוסט של Shachar."
    },
    language: "Python",
    code: `# Input validation: check type and range at the border, reject the rest.
def parse_age(raw):
    age = int(raw)  # raises ValueError for text like "abc"
    if not 0 <= age <= 120:
        raise ValueError("age out of range")
    return age


for raw in ["25", "999", "abc"]:
    try:
        print("age", raw, "->", parse_age(raw))
    except ValueError:
        print("age", raw, "-> rejected")


# Authorization is separate from login: being logged in does not mean
# you may touch everything. Check ownership or role on every action.
def can_delete(current_user, role, owner):
    return current_user == owner or role == "admin"


print("dana deletes her own post:", can_delete("dana", "user", "dana"))
print("dana deletes shachar's post:", can_delete("dana", "user", "shachar"))`,
    output: `age 25 -> 25
age 999 -> rejected
age abc -> rejected
dana deletes her own post: True
dana deletes shachar's post: False`,
    exercise: {
      en: "Add a can_edit check where editors may edit any post but only admins may delete others posts, and test all combinations of owner, editor, admin and stranger. Then add validation for a quantity field that must be a positive whole number and reject floats, text and zero with clear messages.",
      he: "הוסיפו בדיקת can_edit שבה עורכים יכולים לערוך כל פוסט אבל רק מנהלים יכולים למחוק פוסטים של אחרים, ובדקו את כל השילובים של בעלים, עורך, מנהל וזר. אחר כך הוסיפו אימות לשדה כמות שחייב להיות מספר שלם חיובי ודחו מספרים עשרוניים, טקסט ואפס עם הודעות ברורות."
    },
    steps: [
      { en: "Line 1: a comment defining validation: check type and range at the border, reject the rest. Border placement means one check protects all inner code.", he: "שורה 1: הערה שמגדירה אימות: לבדוק טיפוס וטווח בגבול, לדחות את השאר. מיקום בגבול אומר שבדיקה אחת מגינה על כל הקוד הפנימי." },
      { en: "Line 2: def parse_age(raw) receives raw input, named raw because it is untrusted text from outside, not yet a number anyone may use.", he: "שורה 2: def parse_age(raw) מקבל קלט גולמי, נקרא raw כי הוא טקסט לא מהימן מבחוץ, עדיין לא מספר שמישהו יכול להשתמש בו." },
      { en: "Line 3: age = int(raw) converts and validates type in one step; text like abc raises ValueError here at the border instead of crashing deeper logic later.", he: "שורה 3: age = int(raw) ממיר ומאמת טיפוס בצעד אחד; טקסט כמו abc זורק ValueError כאן בגבול במקום להקריס לוגיקה עמוקה יותר אחר כך." },
      { en: "Lines 4-5: range check: if age is outside 0 to 120, raise ValueError with a clear message. A number can be well-typed and still nonsense; type and range are separate checks.", he: "שורות 4-5: בדיקת טווח: אם age מחוץ ל-0 עד 120, זורקים ValueError עם הודעה ברורה. מספר יכול להיות מטויפ היטב ועדיין שטויות; טיפוס וטווח הם בדיקות נפרדות." },
      { en: "Line 6: return age hands back a trusted integer. Callers after this point may compute without re-checking; that trust is what border validation buys.", he: "שורה 6: return age מחזיר מספר שלם מהימן. קוראים אחרי הנקודה הזו יכולים לחשב בלי לבדוק מחדש; האמון הזה הוא מה שאימות גבול קונה." },
      { en: "Line 9: loop over three raw inputs: 25 valid, 999 out of range, abc not a number. One of each outcome proves both checks.", he: "שורה 9: לולאה על שלושה קלטים גולמיים: 25 תקף, 999 מחוץ לטווח, abc לא מספר. אחד מכל תוצאה מוכיח את שתי הבדיקות." },
      { en: "Line 10: try opens per-input protection, so a rejected value does not stop testing the next one, same robust pattern as CSV rows.", he: "שורה 10: try פותח הגנה לכל קלט, כך שערך שנדחה לא עוצר בדיקת הבא, אותו דפוס חסין כמו שורות CSV." },
      { en: "Line 11: prints age raw arrow parsed value on success: age 25 to 25. The arrow shows raw text becoming trusted number.", he: "שורה 11: מדפיסה גיל גולמי חץ ערך מפוענח בהצלחה: age 25 ל-25. החץ מציג טקסט גולמי הופך למספר מהימן." },
      { en: "Lines 12-13: except ValueError prints rejected for both failure kinds. In a real API this becomes a 422 response with a helpful message, not a crash page.", he: "שורות 12-13: except ValueError מדפיס rejected לשני סוגי הכשל. ב-API אמיתי זה הופך לתגובת 422 עם הודעה מועילה, לא דף קריסה." },
      { en: "Lines 16-17: comments separating authorization from login: logged in does not mean may touch everything; check ownership or role on every action. Authentication answered who, authorization answers may.", he: "שורות 16-17: הערות שמפרידות הרשאה מהתחברות: מחובר לא אומר מותר לגעת בכל דבר; בודקים בעלות או תפקיד בכל פעולה. אימות זהות ענה מי, הרשאה עונה מותר." },
      { en: "Line 18: def can_delete(current_user, role, owner) takes exactly the facts the decision needs: who asks, their role, who owns the object. One testable place encodes the rule.", he: "שורה 18: def can_delete(current_user, role, owner) לוקח בדיוק את העובדות שההחלטה צריכה: מי מבקש, התפקיד שלו, מי הבעלים של האובייקט. מקום אחד ניתן לבדיקה מקודד את הכלל." },
      { en: "Line 19: return current_user equals owner or role equals admin. Two independent paths to allow: ownership or privilege; everyone else is denied by default.", he: "שורה 19: return current_user שווה owner או role שווה admin. שני מסלולים עצמאיים לאישור: בעלות או הרשאה מיוחדת; כל השאר נדחים כברירת מחדל." },
      { en: "Line 22: Dana, role user, deleting her own post prints True. Ownership path allows even without admin role.", he: "שורה 22: Dana, תפקיד user, מוחקת את הפוסט שלה מדפיס True. מסלול בעלות מאפשר גם בלי תפקיד מנהל." },
      { en: "Line 23: Dana deleting Shachar post prints False: not owner, not admin. Hiding the button would not stop a direct API call; this server-side check does.", he: "שורה 23: Dana מוחקת את הפוסט של Shachar מדפיס False: לא בעלים, לא מנהל. הסתרת הכפתור לא הייתה עוצרת קריאת API ישירה; הבדיקה הזו בצד שרת כן." },
      { en: "Lines 9-23, short trace: age 25 accepted, 999 rejected by range, abc rejected by type; Dana own post True, Dana other post False. Validation guarded values, authorization guarded actions.", he: "שורות 9-23, מעקב קצר: גיל 25 מתקבל, 999 נדחה על ידי טווח, abc נדחה על ידי טיפוס; פוסט של Dana עצמה True, פוסט אחר של Dana False. אימות שמר ערכים, הרשאה שמרה פעולות." },
    ]
  },
  {
    id: "systematic-debugging-and-tests",
    title: { en: "Systematic debugging: tracebacks, halving the problem, logs", he: "דיבוג שיטתי: traceback, חציית בעיה ולוגים" },
    level: "advanced",
    description: {
      en: "What it is: debugging is a search problem, and systematic search beats staring at code hoping the bug confesses. This lesson is three search tools: reading tracebacks, halving the suspect space, and logs that carry context. Why it exists: random changes and print-and-pray waste hours and often fix symptoms while the cause survives. Key terms before the code: a traceback is Python report of an unhandled error, listing the call chain, frames, that led to it, with the error type and message on the last line; reproducing means triggering the failure reliably with the smallest input that does it, because a bug you cannot reproduce is a bug you cannot verify fixing; halving, also called bisecting, tests the middle of a suspect range so each test discards half the search space, the idea git bisect automates over versions; a log level, INFO, WARNING, ERROR, marks severity so output can be filtered, and logs can stay in production and go to files, unlike scattered prints. How it works: (1) read the traceback bottom up, last line names the error, frames above show the chain, your files usually matter more than library files; (2) reproduce with minimal input; (3) halve: test the middle version, data half, or code path, keep the half that still fails, repeat; (4) log inputs and results together at decision points, so a user report becomes a reproduction case; (5) fix, then verify with the reproduction input. Without this / the normal way: changing code by intuition, checking versions one by one from the start, and deleting prints before production so the next failure is invisible. Use halving when: a boundary exists, worked before and broken now, good input and bad input, half the pipeline on and half off. Use logs when: values over time matter, especially in production where no debugger is attached. Not when: the error message already names the exact line and cause; just fix it, ceremony helps nobody. The next lesson turns fixed bugs into unit tests so they cannot return silently. In the code below: a discount function logs its inputs and result, a traceback last line is extracted, and halving finds the first broken version among eight in three tests.",
      he: "מה זה: דיבוג הוא בעיית חיפוש, וחיפוש שיטתי מנצח בהייה בקוד בתקווה שהבאג יודה. השיעור הזה הוא שלושה כלי חיפוש: קריאת traceback, חציית מרחב החשודים, ולוגים שנושאים הקשר. למה זה קיים: שינויים אקראיים והדפסה ותפילה מבזבזים שעות ולרוב מתקנים תסמינים בזמן שהסיבה שורדת. מושגים לפני הקוד: traceback הוא דוח Python על שגיאה לא מטופלת, שרושם את שרשרת הקריאות, מסגרות, שהובילה אליה, עם סוג השגיאה וההודעה בשורה האחרונה; שחזור פירושו הפעלת הכשל באופן אמין עם הקלט הקטן ביותר שעושה זאת, כי באג שאי אפשר לשחזר הוא באג שאי אפשר לאמת שתוקן; חצייה, נקראת גם bisecting, בודקת את האמצע של טווח חשוד כך שכל בדיקה משליכה חצי ממרחב החיפוש, הרעיון ש-git bisect מאטמט על גרסאות; רמת לוג, INFO, WARNING, ERROR, מסמנת חומרה כדי שאפשר יהיה לסנן פלט, ולוגים יכולים להישאר ב-production וללכת לקבצים, בניגוד להדפסות מפוזרות. איך זה עובד: (1) קוראים traceback מלמטה למעלה, שורה אחרונה נותנת שם לשגיאה, מסגרות מעל מציגות את השרשרת, הקבצים שלכם לרוב חשובים יותר מקבצי ספרייה; (2) משחזרים עם קלט מינימלי; (3) חוצים: בודקים גרסת אמצע, חצי נתונים, או מסלול קוד, שומרים את החצי שעדיין נכשל, חוזרים; (4) רושמים קלטים ותוצאות יחד בנקודות החלטה, כך שדיווח משתמש הופך למקרה שחזור; (5) מתקנים, ואז מאמתים עם קלט השחזור. בלי זה / בדרך הרגילה: שינוי קוד לפי אינטואיציה, בדיקת גרסאות אחד אחד מההתחלה, ומחיקת הדפסות לפני production כך שהכשל הבא בלתי נראה. מתי כן חצייה: כשקיים גבול, עבד לפני ושבור עכשיו, קלט טוב וקלט רע, חצי צינור דלוק וחצי כבוי. מתי כן לוגים: כשערכים לאורך זמן חשובים, במיוחד ב-production היכן שאין debugger מחובר. מתי לא: כשהודעת השגיאה כבר נותנת שם לשורה ולסיבה המדויקות; פשוט מתקנים, טקס לא עוזר לאף אחד. השיעור הבא הופך באגים שתוקנו לבדיקות יחידה כדי שלא יוכלו לחזור בשקט. בקוד למטה: פונקציית הנחה רושמת קלטים ותוצאה, שורה אחרונה של traceback מחולצת, וחצייה מוצאת את הגרסה השבורה הראשונה מתוך שמונה בשלוש בדיקות."
    },
    language: "Python",
    code: `import logging
import sys
import traceback

# Logs beat print(): they carry a level, can be filtered,
# and can be sent to a file without changing the code.
logging.basicConfig(level=logging.INFO, stream=sys.stdout,
                    format="%(levelname)s %(message)s")
log = logging.getLogger("shop")


def apply_discount(price, percent):
    # Bug fixed: percent of the price, not the percent number itself.
    # Before: return price - percent  (200 with 10% gave 190, not 180)
    result = price * (1 - percent / 100)
    log.info("discount: %s with %s%% -> %s", price, percent, result)
    return result


print("discount result:", apply_discount(200, 10))


# Read a traceback from the bottom up: the last line is the error,
# the lines above show the call chain that led to it.
def parse_price(text):
    return float(text)


try:
    parse_price("free!")
except ValueError:
    last_line = traceback.format_exc().strip().splitlines()[-1]
    print("traceback last line:", last_line)


# Halve the problem: if version 1 worked and version 8 is broken,
# test the middle (like git bisect) instead of checking one by one.
works = [True, True, True, True, False, False, False, False]
lo, hi = 0, len(works) - 1  # lo = known good, hi = known bad
while hi - lo > 1:
    mid = (lo + hi) // 2
    print("testing version", mid + 1, "->", "good" if works[mid] else "bad")
    if works[mid]:
        lo = mid
    else:
        hi = mid
print("first broken version:", hi + 1)`,
    output: `INFO discount: 200 with 10% -> 180.0
discount result: 180.0
traceback last line: ValueError: could not convert string to float: 'free!'
testing version 4 -> good
testing version 6 -> bad
testing version 5 -> bad
first broken version: 5`,
    exercise: {
      en: "Take a bug you fixed recently, write the smallest input that reproduces it, and use halving on a list of suspect changes or inputs to isolate it, logging the values at each test. Note how many tests halving needed versus checking one by one.",
      he: "קחו באג שתיקנתם לאחרונה, כתבו את הקלט הקטן ביותר שמשחזר אותו, והשתמשו בחצייה על רשימת שינויים או קלטים חשודים כדי לבודד אותו, תוך רישום הערכים בכל בדיקה. ציינו כמה בדיקות חצייה הצטרכה מול בדיקה אחד אחד."
    },
    steps: [
      { en: "Line 1: imports logging, the structured alternative to print. Levels, filtering and file destinations come from this module.", he: "שורה 1: מייבאת את logging, החלופה המובנית ל-print. רמות, סינון ויעדי קבצים מגיעים מהמודול הזה." },
      { en: "Line 2: imports sys so logging can be directed to sys.stdout, the terminal, explicitly in this demo. In production the destination would often be a file or log service.", he: "שורה 2: מייבאת את sys כדי שאפשר יהיה לכוון לוגים ל-sys.stdout, הטרמינל, במפורש בהדגמה הזו. ב-production היעד לרוב יהיה קובץ או שירות לוגים." },
      { en: "Line 3: imports traceback, used later to capture the full error report as text and read its last line. The module name matches the report name.", he: "שורה 3: מייבאת את traceback, שמשמש אחר כך כדי ללכוד את דוח השגיאה המלא כטקסט ולקרוא את השורה האחרונה שלו. שם המודול תואם את שם הדוח." },
      { en: "Lines 5-6: comments: logs beat print because they carry a level, can be filtered, and can go to a file without code changes. Prints must be deleted; logs can stay.", he: "שורות 5-6: הערות: לוגים מנצחים print כי הם נושאים רמה, ניתנים לסינון, ויכולים ללכת לקובץ בלי שינויי קוד. הדפסות חייבות להימחק; לוגים יכולים להישאר." },
      { en: "Lines 7-8: logging.basicConfig sets level INFO and format level plus message once for the whole program. Raising level to WARNING later silences INFO without deleting code.", he: "שורות 7-8: logging.basicConfig מגדיר רמת INFO ופורמט רמה בתוספת הודעה פעם אחת לכל התוכנית. העלאת רמה ל-WARNING אחר כך משתיקה INFO בלי למחוק קוד." },
      { en: "Line 9: log = getLogger(shop) creates a named logger. Names let you filter by component, shop versus payments, when logs grow.", he: "שורה 9: log = getLogger(shop) יוצר לוגר עם שם. שמות מאפשרים לסנן לפי רכיב, shop מול payments, כשלוגים גדלים." },
      { en: "Line 12: def apply_discount(price, percent) is the function with the fixed bug, our debugging specimen. It computes and logs, then returns.", he: "שורה 12: def apply_discount(price, percent) היא הפונקציה עם הבאג שתוקן, דגימת הדיבוג שלנו. היא מחשבת ורושמת, ואז מחזירה." },
      { en: "Lines 13-14: comments recording the bug: percent of price, not percent number itself; before, 200 with 10 percent gave 190 not 180. Writing the reproduction case in a comment preserves why the formula looks as it does.", he: "שורות 13-14: הערות שמתעדות את הבאג: אחוז מהמחיר, לא מספר האחוז עצמו; לפני, 200 עם 10 אחוז נתן 190 לא 180. כתיבת מקרה השחזור בהערה שומרת למה הנוסחה נראית כפי שהיא." },
      { en: "Line 15: result = price * (1 - percent / 100) is the correct formula: 200 times 0.9 equals 180. The fix is one expression; finding it was the search problem.", he: "שורה 15: result = price * (1 - percent / 100) היא הנוסחה הנכונה: 200 כפול 0.9 שווה 180. התיקון הוא ביטוי אחד; למצוא אותו הייתה בעיית החיפוש." },
      { en: "Line 16: log.info records price, percent and result together with placeholders. When a user reports a wrong total, this context turns mystery into a reproduction case with exact inputs.", he: "שורה 16: log.info מתעד מחיר, אחוז ותוצאה יחד עם מצייני מקום. כשמשתמש מדווח על סכום שגוי, ההקשר הזה הופך תעלומה למקרה שחזור עם קלטים מדויקים." },
      { en: "Line 17: return result hands the discounted price to the caller. Logging did not change behavior; it only observed it.", he: "שורה 17: return result מוסר את המחיר המונחה לקורא. רישום לא שינה התנהגות; הוא רק צפה בה." },
      { en: "Line 20: print discount result calling apply_discount(200, 10). Output order: INFO log line first from inside the function, then result 180.0 from this print.", he: "שורה 20: מדפיסה discount result תוך קריאת apply_discount(200, 10). סדר פלט: שורת לוג INFO קודם מתוך הפונקציה, ואז תוצאה 180.0 מההדפסה הזו." },
      { en: "Lines 23-24: comments: read traceback bottom up, last line is the error, lines above show call chain. Most beginners read top down and drown in library frames.", he: "שורות 23-24: הערות: לקרוא traceback מלמטה למעלה, שורה אחרונה היא השגיאה, שורות מעל מציגות שרשרת קריאות. רוב המתחילים קוראים מלמעלה למטה וטובעים במסגרות ספרייה." },
      { en: "Lines 25-26: parse_price(text) returns float(text), a tiny function that will fail on non-numeric text. Its frame will appear in the traceback chain.", he: "שורות 25-26: parse_price(text) מחזיר float(text), פונקציה קטנה שתיכשל על טקסט לא מספרי. המסגרת שלה תופיע בשרשרת ה-traceback." },
      { en: "Lines 29-30: try calls parse_price with free!, deliberately bad input, the minimal reproduction. A controlled failure teaches reading without a real crash.", he: "שורות 29-30: try קורא ל-parse_price עם free!, קלט רע בכוונה, השחזור המינימלי. כשל מבוקר מלמד קריאה בלי קריסה אמיתית." },
      { en: "Line 31: except ValueError catches the conversion failure specifically. In real debugging you would first let it crash and read the full traceback; catching here is for demonstration.", he: "שורה 31: except ValueError תופס את כשל ההמרה במפורש. בדיבוג אמיתי קודם נותנים לזה לקרוס וקוראים את ה-traceback המלא; תפיסה כאן היא להדגמה." },
      { en: "Line 32: traceback.format_exc captures full traceback text, strip and splitlines, index -1 takes the last line into last_line. That last line is where reading should start.", he: "שורה 32: traceback.format_exc לוכד טקסט traceback מלא, strip ו-splitlines, אינדקס -1 לוקח את השורה האחרונה לתוך last_line. השורה האחרונה הזו היא המקום שבו קריאה צריכה להתחיל." },
      { en: "Line 33: prints traceback last line: ValueError could not convert string to float free!. Error type, message and offending value in one line; frames above would show parse_price called from try.", he: "שורה 33: מדפיסה שורה אחרונה של traceback: ValueError could not convert string to float free!. סוג שגיאה, הודעה וערך פוגע בשורה אחת; מסגרות מעל היו מציגות parse_price נקרא מתוך try." },
      { en: "Lines 36-37: comments introducing halving: version 1 worked, version 8 broken, test the middle like git bisect instead of one by one. A known-good and known-bad boundary is the requirement.", he: "שורות 36-37: הערות שמציגות חצייה: גרסה 1 עבדה, גרסה 8 שבורה, בודקים את האמצע כמו git bisect במקום אחד אחד. גבול ידוע כתקין וידוע כשבוּר הוא הדרישה." },
      { en: "Line 38: works list models eight versions: first four True, last four False, first broken is version 5. In reality each test would run that version; here list lookup stands in.", he: "שורה 38: רשימת works מדגימה שמונה גרסאות: ארבע ראשונות True, ארבע אחרונות False, שבורה ראשונה היא גרסה 5. במציאות כל בדיקה הייתה מריצה את הגרסה הזו; כאן חיפוש ברשימה עומד במקום." },
      { en: "Line 39: lo, hi = 0, 7 indexes: lo known good, hi known bad, with a comment saying so. The invariant, lo good and hi bad, is maintained every loop pass.", he: "שורה 39: lo, hi = 0, 7 אינדקסים: lo ידוע כתקין, hi ידוע כשבוּר, עם הערה שאומרת כך. האינווריאנט, lo תקין ו-hi שבור, נשמר בכל סיבוב לולאה." },
      { en: "Line 40: while hi - lo > 1 continues until boundaries are adjacent; then hi is first bad. Each pass halves the gap, so eight versions need about three tests.", he: "שורה 40: while hi - lo > 1 ממשיך עד שהגבולות סמוכים; אז hi הוא שבור ראשון. כל סיבוב חוצה את הפער, ולכן שמונה גרסאות צריכות בערך שלוש בדיקות." },
      { en: "Line 41: mid = (lo + hi) // 2 computes the middle index with integer division. First pass mid is 3, version 4.", he: "שורה 41: mid = (lo + hi) // 2 מחשב אינדקס אמצע בחלוקה שלמה. סיבוב ראשון mid הוא 3, גרסה 4." },
      { en: "Line 42: prints testing version mid plus 1, human numbering, good or bad from works[mid]. Logging each test makes the search auditable instead of mental.", he: "שורה 42: מדפיסה testing version mid בתוספת 1, מספור אנושי, good או bad מתוך works[mid]. רישום כל בדיקה הופך את החיפוש לניתן לביקורת במקום מנטלי." },
      { en: "Lines 43-44: if works[mid] is good, lo moves up to mid; the broken boundary must be after it. Half the space below is discarded.", he: "שורות 43-44: אם works[mid] תקין, lo זז למעלה ל-mid; גבול השבירה חייב להיות אחריו. חצי המרחב מתחת מושלך." },
      { en: "Lines 45-46: else mid is bad, hi moves down to mid; first broken is at or before it. Either way the gap halves, which is the whole algorithm.", he: "שורות 45-46: אחרת mid שבור, hi זז למטה ל-mid; שבור ראשון הוא בו או לפניו. בכל מקרה הפער נחצה, וזה כל האלגוריתם." },
      { en: "Line 47: prints first broken version hi plus 1, version 5. Three tests pinpointed it; linear checking from version 1 could need seven.", he: "שורה 47: מדפיסה גרסה שבורה ראשונה hi בתוספת 1, גרסה 5. שלוש בדיקות איתרו אותה; בדיקה לינארית מגרסה 1 הייתה עלולה להזדקק לשבע." },
      { en: "Lines 20-47, short trace: discount logs 200, 10 percent, 180.0 and returns it; parse_price free! traceback last line names ValueError; halving tests versions 4 good, 6 bad, 5 bad, concludes first broken 5. Logs, traceback, halving: three searches, no guessing.", he: "שורות 20-47, מעקב קצר: הנחה רושמת 200, 10 אחוז, 180.0 ומחזירה אותו; parse_price עם free! שורה אחרונה של traceback נותנת שם ל-ValueError; חצייה בודקת גרסאות 4 תקין, 6 שבור, 5 שבור, מסיקה שבורה ראשונה 5. לוגים, traceback, חצייה: שלושה חיפושים, בלי ניחוש." },
    ]
  },
  {
    id: "unit-tests-refactoring-safety-net",
    title: { en: "Unit tests: pinning behavior so refactoring is safe", he: "בדיקות יחידה: קיבוע התנהגות כדי ש-refactoring יהיה בטוח" },
    level: "advanced",
    description: {
      en: "What it is: a unit test is a small automated check that one unit, usually one function, behaves as expected for a given input. A suite of such tests is a safety net: it pins down correct behavior so a refactor that breaks something fails loudly and immediately, naming the broken behavior. You know refactoring from clean code lessons and debugging from the previous lesson; tests are how fixes stay fixed. Why it exists: manual re-checking after every change does not scale and gets skipped under pressure; automated checks run in seconds on every change, including changes by teammates months later. Key terms before the code: actual is what the code produced, expected is what it should produce, asserting means declaring they must match; an edge case is a boundary input like 0 percent, 100 percent, empty or maximum, where bugs love to hide; a regression is a bug returning after being fixed, and a regression test is the check added for that exact bug; unittest and pytest are Python test frameworks that discover, run and report tests in real projects; the habit matters more than the framework: behavior pinned down before refactoring. How it works: (1) choose a behavior worth pinning, normal case plus edges; (2) write check name, actual call, expected value; (3) run all checks after every change; (4) a FAIL line names the broken behavior and shows got versus expected; (5) every fixed bug earns a regression check before closing it. Without tests / the normal way: refactoring is brave or reckless depending on memory, and the discount bug from the previous lesson, 200 with 10 percent giving 190, could return silently in a cleanup. Use unit tests when: logic has rules, edges, money, dates, parsing, anything whose wrong answer is costly or subtle. Not when: do not test trivial getters or framework code, and do not write tests that merely mirror implementation line by line; test behavior a user or caller depends on, so refactoring internals keeps tests green. In the code below: apply_discount from the debugging lesson, a tiny check helper standing in for a framework, and three checks covering normal and both percentage edges.",
      he: "מה זה: בדיקת יחידה היא בדיקה אוטומטית קטנה שיחידה אחת, בדרך כלל פונקציה אחת, מתנהגת כצפוי לקלט נתון. חבילת בדיקות כאלה היא רשת ביטחון: היא מקבעת התנהגות נכונה כך ש-refactor ששובר משהו נכשל ברעש ומיד, עם שם להתנהגות השבורה. refactoring מכירים משיעורי קוד נקי ודיבוג מהשיעור הקודם; בדיקות הן איך תיקונים נשארים מתוקנים. למה זה קיים: בדיקה ידנית מחדש אחרי כל שינוי לא מתרחבת ומדולגת תחת לחץ; בדיקות אוטומטיות רצות בשניות בכל שינוי, כולל שינויים של חברי צוות חודשים אחר כך. מושגים לפני הקוד: actual הוא מה שהקוד ייצר, expected הוא מה שהוא צריך לייצר, asserting פירושו הצהרה שהם חייבים להתאים; מקרה קצה הוא קלט גבול כמו 0 אחוז, 100 אחוז, ריק או מקסימום, היכן שבאגים אוהבים להתחבא; regression הוא באג שחוזר אחרי שתוקן, ובדיקת regression היא הבדיקה שנוספה לבאג המדויק הזה; unittest ו-pytest הם frameworks בדיקה של Python שמגלים, מריצים ומדווחים בדיקות בפרויקטים אמיתיים; ההרגל חשוב יותר מה-framework: התנהגות מקובעת לפני refactoring. איך זה עובד: (1) בוחרים התנהגות ששווה לקבע, מקרה רגיל בתוספת קצוות; (2) כותבים check עם שם, קריאה בפועל, ערך צפוי; (3) מריצים את כל הבדיקות אחרי כל שינוי; (4) שורת FAIL נותנת שם להתנהגות השבורה ומציגה got מול expected; (5) כל באג שתוקן מרוויח בדיקת regression לפני סגירתו. בלי בדיקות / בדרך הרגילה: refactoring הוא אמיץ או פזיז תלוי בזיכרון, ובאג ההנחה מהשיעור הקודם, 200 עם 10 אחוז נותן 190, יכול לחזור בשקט בניקוי. מתי כן בדיקות יחידה: כשיש ללוגיקה כללים, קצוות, כסף, תאריכים, פענוח, כל דבר שתשובה שגויה שלו יקרה או עדינה. מתי לא: לא בודקים getters טריוויאליים או קוד framework, ולא כותבים בדיקות שרק משקפות מימוש שורה אחר שורה; בודקים התנהגות שמשתמש או קורא תלויים בה, כך ש-refactoring פנימי שומר בדיקות ירוקות. בקוד למטה: apply_discount משיעור הדיבוג, עזר check קטן שעומד במקום framework, ושלוש בדיקות שמכסות רגיל ושני קצוות האחוז."
    },
    language: "Python",
    code: `# Unit tests are the safety net: they pin down correct behavior
# so a refactor that breaks something fails loudly and immediately.
def apply_discount(price, percent):
    return price * (1 - percent / 100)


def check(name, actual, expected):
    status = "PASS" if actual == expected else "FAIL"
    print(f"{status} {name}: got {actual}, expected {expected}")


check("10% off 200", apply_discount(200, 10), 180.0)
check("0% off 200", apply_discount(200, 0), 200.0)
check("100% off 200", apply_discount(200, 100), 0.0)`,
    output: `PASS 10% off 200: got 180.0, expected 180.0
PASS 0% off 200: got 200.0, expected 200.0
PASS 100% off 200: got 0.0, expected 0.0`,
    exercise: {
      en: "Take a bug you fixed recently and add a check that would have caught it, including one edge case like zero or empty input. Then deliberately break the function, watch the check fail, restore the fix, and note how the failing line names the broken behavior.",
      he: "קחו באג שתיקנתם לאחרונה והוסיפו בדיקה שהייתה תופסת אותו, כולל מקרה קצה אחד כמו אפס או קלט ריק. אחר כך שברו את הפונקציה בכוונה, צפו בבדיקה נכשלת, שחזרו את התיקון, וציינו איך השורה הנכשלת נותנת שם להתנהגות השבורה."
    },
    steps: [
      { en: "Lines 1-2: comments defining the safety net: pin correct behavior so a breaking refactor fails loudly and immediately. Loud and immediate are the two properties manual checking lacks.", he: "שורות 1-2: הערות שמגדירות את רשת הביטחון: לקבע התנהגות נכונה כך ש-refactor שובר נכשל ברעש ומיד. רעש ומיד הם שתי התכונות שחסרות לבדיקה ידנית." },
      { en: "Line 3: def apply_discount(price, percent), the function under test, same fixed formula as the debugging lesson. Small pure function, input to output, ideal unit test target.", he: "שורה 3: def apply_discount(price, percent), הפונקציה הנבדקת, אותה נוסחה מתוקנת כמו בשיעור הדיבוג. פונקציה טהורה קטנה, קלט לפלט, יעד בדיקת יחידה אידיאלי." },
      { en: "Line 4: return price * (1 - percent / 100). The behavior being pinned: percent of price removed, 10 percent of 200 leaves 180, not 190 as the old bug gave.", he: "שורה 4: return price * (1 - percent / 100). ההתנהגות שמקובעת: אחוז מהמחיר מוסר, 10 אחוז מ-200 משאיר 180, לא 190 כפי שהבאג הישן נתן." },
      { en: "Line 7: def check(name, actual, expected) is a miniature test framework: a named behavior, the actual result, the expected result. Real projects use pytest or unittest for discovery and reporting.", he: "שורה 7: def check(name, actual, expected) הוא framework בדיקה מיניאטורי: התנהגות עם שם, התוצאה בפועל, התוצאה הצפויה. פרויקטים אמיתיים משתמשים ב-pytest או unittest לגילוי ודיווח." },
      { en: "Line 8: status is PASS if actual equals expected else FAIL. Equality is the assertion; for floats in real code, approximate comparison is often needed, here values are exact.", he: "שורה 8: status הוא PASS אם actual שווה expected אחרת FAIL. שוויון הוא ההצהרה; עבור floats בקוד אמיתי, לרוב צריך השוואה מקורבת, כאן ערכים מדויקים." },
      { en: "Line 9: prints status, name, got and expected. A failing line therefore names the behavior and shows both values, enough to start debugging without rerunning by hand.", he: "שורה 9: מדפיסה סטטוס, שם, got ו-expected. שורה נכשלת לכן נותנת שם להתנהגות ומציגה את שני הערכים, מספיק כדי להתחיל דיבוג בלי הרצה מחדש ידנית." },
      { en: "Line 12: check 10 percent off 200 expects 180.0, the normal case and the exact regression case from the debugging lesson bug. If that bug returns, this line fails first.", he: "שורה 12: check של 10 אחוז הנחה מ-200 מצפה 180.0, המקרה הרגיל ומקרה ה-regression המדויק מבאג שיעור הדיבוג. אם הבאג הזה חוזר, השורה הזו נכשלת ראשונה." },
      { en: "Line 13: check 0 percent expects 200.0 unchanged, the lower edge. Discount code that breaks no-discount, for example dividing by percent, is caught here.", he: "שורה 13: check של 0 אחוז מצפה 200.0 ללא שינוי, הקצה התחתון. קוד הנחה ששובר אין-הנחה, למשל חלוקה באחוז, נתפס כאן." },
      { en: "Line 14: check 100 percent expects 0.0, the upper edge: everything discounted, nothing negative, no residue. Edge cases are where boundary bugs hide.", he: "שורה 14: check של 100 אחוז מצפה 0.0, הקצה העליון: הכול מונחה, שום דבר לא שלילי, אין שארית. מקרי קצה הם המקום שבו באגי גבול מתחבאים." },
      { en: "Lines 12-14, short trace: three checks print PASS with got matching expected: 180.0, 200.0, 0.0. Break the formula to price minus percent and first check prints FAIL got 190 expected 180, naming the regression immediately.", he: "שורות 12-14, מעקב קצר: שלוש בדיקות מדפיסות PASS עם got תואם expected: 180.0, 200.0, 0.0. שברו את הנוסחה למחיר פחות אחוז והבדיקה הראשונה מדפיסה FAIL got 190 expected 180, ונותנת שם ל-regression מיד." },
    ]
  },
];

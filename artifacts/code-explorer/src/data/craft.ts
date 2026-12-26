import type { TrackLesson } from "./track";

export const craftTrack: TrackLesson[] = [
  {
    id: "clean-code-names-small-functions",
    title: { en: "Clean code: names, small functions, before and after", he: "קוד נקי: שמות, פונקציות קטנות, לפני ואחרי" },
    level: "intermediate",
    description: {
      en: "Code is read far more often than it is written, so clean code is mostly about saving the next reader, who is often you in three months. A good name answers what a thing is or does without needing a comment: total_price and is_member explain themselves, while calc and c force the reader to decode the whole function. Magic numbers like 0.9 and 1.17 are a classic trap, because nobody knows whether they are tax, discount or a typo, so they become named constants that also give you one place to change when the rate changes. Small functions with one job each are easier to test, reuse and fix, because a bug in shipping cannot hide inside the discount logic. The before and after below compute exactly the same result, which is the point: refactoring changes the structure, never the behavior. Beware the opposite trap too, splitting code into dozens of one-line functions with vague names just moves the confusion around.",
      he: "קוד נקרא הרבה יותר פעמים משהוא נכתב, ולכן קוד נקי הוא בעיקר חיסכון לקורא הבא, שלרוב הוא אתם בעוד שלושה חודשים. שם טוב עונה מה הדבר הוא או עושה בלי צורך בהערה: total_price ו-is_member מסבירים את עצמם, בעוד calc ו-c מכריחים את הקורא לפענח את כל הפונקציה. מספרי קסם כמו 0.9 ו-1.17 הם מלכודת קלאסית, כי אף אחד לא יודע אם הם מס, הנחה או שגיאת הקלדה, ולכן הופכים אותם לקבועים עם שם שגם נותנים מקום אחד לשינוי כשהשיעור משתנה. פונקציות קטנות עם תפקיד אחד כל אחת קלות יותר לבדיקה, לשימוש חוזר ולתיקון, כי באג במשלוח לא יכול להתחבא בתוך לוגיקת ההנחה. ה״לפני״ וה״אחרי״ למטה מחשבים בדיוק את אותה תוצאה, וזו הנקודה: refactoring משנה את המבנה, אף פעם לא את ההתנהגות. היזהרו גם מהמלכודת ההפוכה, פיצול הקוד לעשרות פונקציות של שורה אחת עם שמות מעורפלים רק מעביר את הבלבול ממקום למקום."
    },
    language: "Python",
    code: `# ---------- BEFORE: cryptic names, magic numbers, one function, three jobs.
def calc(a, b, c):
    x = a * b
    if c:
        x = x * 0.9
    if x <= 200:
        x = x + 20
    return round(x * 1.17, 2)


# ---------- AFTER: names say what, constants say why, one job per function.
VAT_RATE = 0.17               # 17% value added tax
MEMBER_DISCOUNT_RATE = 0.10   # members pay 10% less
FREE_SHIPPING_THRESHOLD = 200 # orders above this ship free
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


# Same inputs, same results. Only the readability changed.
print("before:", calc(50, 3, True), calc(80, 4, False))
print("after: ", total_price(50, 3, True), total_price(80, 4, False))`,
    output: `before: 181.35 374.4
after:  181.35 374.4`,
    exercise: {
      en: "Take a function you wrote recently, rename every variable so a stranger would understand it, extract every magic number into a named constant, and split it until each function does one thing. Run it before and after with the same inputs to prove the behavior did not change.",
      he: "קחו פונקציה שכתבתם לאחרונה, שנו את שם כל משתנה כך שזר יבין אותו, חלצו כל מספר קסם לקבוע עם שם, ופצלו עד שכל פונקציה עושה דבר אחד. הריצו לפני ואחרי עם אותם קלטים כדי להוכיח שההתנהגות לא השתנתה."
    },
    steps: [
      { en: "Lines 2-8: In calc(), the parameters a, b, c and the numbers 0.9, 200, 20 and 1.17 carry no meaning. The reader must reverse-engineer the business rules from arithmetic.", he: "שורות 2 עד 8: בפונקציה calc() לפרמטרים a, b, c ולמספרים 0.9, 200, 20 ו-1.17 אין משמעות. הקורא חייב לשחזר את כללי העסק מהחשבון." },
      { en: "Lines 12-15: The constants at the top name every rule once. If VAT changes, you edit VAT_RATE in one place instead of hunting for 1.17 across the codebase.", he: "שורות 12 עד 15: הקבועים למעלה נותנים שם לכל כלל פעם אחת. אם המע\"מ משתנה, עורכים את VAT_RATE במקום אחד במקום לצוד את 1.17 בכל הקוד." },
      { en: "Lines 18-35: Each small function does one job and can be tested alone: add_shipping(150) should add the fee, add_shipping(300) should not.", he: "שורות 18 עד 35: כל פונקציה קטנה עושה תפקיד אחד וניתנת לבדיקה לבד: add_shipping(150) צריכה להוסיף את העמלה, add_shipping(300) לא." },
      { en: "Lines 38-43: total_price() reads top to bottom like a recipe, because the step names replace the need for comments explaining the arithmetic.", he: "שורות 38 עד 43: הפונקציה total_price() נקראת מלמעלה למטה כמו מתכון, כי שמות השלבים מחליפים את הצורך בהערות שמסבירות את החשבון." },
      { en: "Lines 47-48: The two print lines prove the refactor is safe: identical outputs for identical inputs. That check, ideally as an automated test, is what separates refactoring from rewriting.", he: "שורות 47 עד 48: שתי שורות ההדפסה מוכיחות שה-refactoring בטוח: פלטים זהים לקלטים זהים. הבדיקה הזו, עדיף כבדיקה אוטומטית, היא מה שמפריד בין refactoring לשכתוב." },
      { en: "Lines 22-25 and 28-31: Notice the early returns in apply_member_discount() and add_shipping(). Handling the simple case first keeps the main path flat instead of nested.", he: "שורות 22 עד 25 ו־28 עד 31: שימו לב ל-return המוקדם ב-apply_member_discount() וב-add_shipping(). טיפול במקרה הפשוט קודם שומר את המסלול הראשי שטוח במקום מקונן." }
    ]
  },
  {
    id: "solid-principles",
    title: { en: "SOLID principles with short examples", he: "עקרונות SOLID עם דוגמאות קצרות" },
    level: "advanced",
    description: {
      en: "SOLID is five design principles that keep object-oriented code flexible when requirements change, which they always do. Single Responsibility says a class should have one reason to change, so printing an invoice lives apart from calculating it. Open/Closed says code should be open for extension but closed for modification: adding a Triangle means writing a new class, not editing a working total function and risking old bugs. Liskov Substitution demands that any subclass honors the contract of its parent, so callers can trust every Shape to return a sane area. Interface Segregation prefers small focused interfaces over one fat interface that forces classes to implement methods they do not need. Dependency Inversion says high-level code should depend on abstractions, not concrete details, which is what lets tests inject a fake payment gateway instead of charging a real card. The trap is applying SOLID everywhere by reflex: five interfaces for a ten-line script is ceremony, not design.",
      he: "SOLID הם חמישה עקרונות תכנון ששומרים קוד מונחה עצמים גמיש כשהדרישות משתנות, והן תמיד משתנות. אחריות יחידה אומרת שלמחלקה צריכה להיות סיבה אחת להשתנות, ולכן הדפסת חשבונית חיה בנפרד מהחישוב שלה. פתוח/סגור אומר שהקוד צריך להיות פתוח להרחבה אבל סגור לשינוי: הוספת משולש פירושה כתיבת מחלקה חדשה, לא עריכת פונקציית סכום עובדת וסיכון בבאגים ישנים. עקרון ההחלפה של ליסקוב דורש שכל מחלקת בת תכבד את החוזה של ההורה, כדי שקוראים יוכלו לסמוך על כל Shape שיחזיר שטח הגיוני. הפרדת ממשקים מעדיפה ממשקים קטנים וממוקדים על ממשק שמן אחד שמכריח מחלקות לממש מתודות שהן לא צריכות. היפוך תלויות אומר שקוד ברמה גבוהה צריך להיות תלוי בהפשטות ולא בפרטים קונקרטיים, וזה מה שמאפשר לבדיקות להזריק שער תשלום מזויף במקום לחייב כרטיס אמיתי. המלכודת היא ליישם SOLID בכל מקום מתוך רפלקס: חמישה ממשקים לסקריפט של עשר שורות זה טקס, לא תכנון."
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

// I - Interface Segregation: one small interface, not a fat one forcing
//     every class to implement methods it does not need.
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
        new OrderService(new FakeGateway()).checkout(invoice);
    }
}`,
    output: `Total area: 24.57
Invoice total: 99.90
Fake charge: 99.90`,
    exercise: {
      en: "Add a Triangle class implementing Shape and include it in the list without touching the total loop. Then write a second PaymentGateway that refuses amounts over 50, and explain which SOLID letter each change demonstrates.",
      he: "הוסיפו מחלקת Triangle שמממשת את Shape וכללו אותה ברשימה בלי לגעת בלולאת הסכום. אחר כך כתבו PaymentGateway שני שמסרב לסכומים מעל 50, והסבירו איזו אות מ-SOLID כל שינוי מדגים."
    },
    steps: [
      { en: "Lines 6-16: Invoice only stores the amount and InvoicePrinter only formats it. A new print layout changes one class, a new tax rule changes the other, never both.", he: "שורות 6 עד 16: המחלקה Invoice רק שומרת את הסכום ו-InvoicePrinter רק מעצבת אותו. פריסת הדפסה חדשה משנה מחלקה אחת, כלל מס חדש משנה את השנייה, אף פעם לא את שתיהן." },
      { en: "Lines 22-24, 28-32 and 34-41: Shape is a one-method interface. Circle and Rectangle implement exactly what they need, with no empty dummy methods, which is Interface Segregation.", he: "שורות 22 עד 24, 28 עד 32 ו־34 עד 41: Shape הוא ממשק של מתודה אחת. Circle ו-Rectangle מממשות בדיוק מה שהן צריכות, בלי מתודות דמה ריקות, וזו הפרדת ממשקים." },
      { en: "Lines 63-67: The total loop talks only to the Shape interface, so a future Triangle joins by implementing area(), without editing the loop. That is Open/Closed in action.", he: "שורות 63 עד 67: לולאת הסכום מדברת רק עם ממשק Shape, ולכן Triangle עתידי מצטרף על ידי מימוש area() בלי לערוך את הלולאה. זהו פתוח/סגור בפעולה." },
      { en: "Lines 20-24 and 65-67: Liskov is the promise behind that loop: every Shape returns a real, non-negative area. A shape that threw an exception or returned -1 would break callers that trusted the contract.", he: "שורות 20 עד 24 ו־65 עד 67: ליסקוב הוא ההבטחה מאחורי הלולאה: כל Shape מחזיר שטח אמיתי ולא שלילי. צורה שזורקת חריגה או מחזירה -1 תשבור קוראים שסמכו על החוזה." },
      { en: "Lines 49-59 and 72: OrderService receives its PaymentGateway through the constructor instead of creating one itself. Production passes the real bank gateway, tests pass FakeGateway, and OrderService never knows the difference.", he: "שורות 49 עד 59 ו־72: המחלקה OrderService מקבלת את ה-PaymentGateway שלה דרך הבנאי במקום ליצור אחד בעצמה. בסביבת production מעבירים את שער הבנק האמיתי, בבדיקות מעבירים FakeGateway, ו-OrderService אף פעם לא יודעת את ההבדל." },
      { en: "Lines 14, 51 and 68: Locale.US in printf guarantees a dot as the decimal separator, so the output is identical on every machine regardless of regional settings.", he: "שורות 14, 51 ו־68: הפרמטר Locale.US ב-printf מבטיח נקודה כמפריד עשרוני, כך שהפלט זהה בכל מחשב בלי קשר להגדרות האזור." }
    ]
  },
  {
    id: "singleton-and-factory",
    title: { en: "Singleton and Factory patterns, when yes and when no", he: "תבניות Singleton ו-Factory, מתי כן ומתי לא" },
    level: "advanced",
    description: {
      en: "Singleton guarantees exactly one instance of a class exists, which fits things that are truly singular, like application configuration or a connection pool. The Java version below uses a private constructor and an eagerly created static instance, which is simple and thread-safe because the JVM initializes it once. The danger is that a singleton is global state in disguise: hidden dependencies, tests that leak state into each other, and code that cannot run two configurations side by side. Factory solves a different problem, hiding creation logic behind one method so callers ask for a notification by name instead of knowing every concrete class and its constructor. That pays off when creation involves choices, configuration or several related types, and it is overkill when there is exactly one type and a plain constructor would do. A good rule: reach for a factory when the decision of what to create keeps repeating, and reach for a singleton only when a second instance would be a bug, not merely an inconvenience.",
      he: "Singleton מבטיח שקיים בדיוק מופע אחד של מחלקה, וזה מתאים לדברים שהם באמת יחידים, כמו הגדרות אפליקציה או מאגר חיבורים. הגרסה ב-Java למטה משתמשת בבנאי פרטי ובמופע סטטי שנוצר מראש, וזה פשוט ובטוח בתהליכונים כי ה-JVM מאתחל אותו פעם אחת. הסכנה היא ש-Singleton הוא מצב גלובלי במסווה: תלויות מוסתרות, בדיקות שמדליפות מצב אחת לשנייה, וקוד שלא יכול להריץ שתי תצורות זו לצד זו. Factory פותר בעיה אחרת, הסתרת לוגיקת היצירה מאחורי מתודה אחת כדי שקוראים יבקשו התראה לפי שם במקום להכיר כל מחלקה קונקרטית ואת הבנאי שלה. זה משתלם כשהיצירה כוללת בחירות, תצורה או כמה סוגים קשורים, וזה מוגזם כשיש בדיוק סוג אחד ובנאי רגיל היה מספיק. כלל טוב: פנו ל-Factory כשההחלטה מה ליצור חוזרת שוב ושוב, ול-Singleton רק כשמופע שני יהיה באג, לא רק אי נוחות."
    },
    language: "Java",
    code: `// Singleton: exactly one AppConfig for the whole program.
class AppConfig {
    // Created once when the class loads. The JVM guarantees this
    // initialization is thread-safe, so no locks are needed.
    private static final AppConfig INSTANCE = new AppConfig();

    private final String appName = "Code Compass";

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

// Factory: callers ask for a channel by name and receive a ready object,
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
        AppConfig first = AppConfig.getInstance();
        AppConfig second = AppConfig.getInstance();
        System.out.println("Same instance: " + (first == second));
        System.out.println("App: " + first.appName());

        Notification welcome = NotificationFactory.create("email");
        welcome.send("Welcome!");
        NotificationFactory.create("sms").send("Your code is 1234");
    }
}`,
    output: `Same instance: true
App: Code Compass
Email: Welcome!
SMS: Your code is 1234`,
    exercise: {
      en: "Add a PushNotification and a push case to the factory, then call create with an unknown channel and observe the exception. Write two sentences on a class in a project of yours that looks like a singleton candidate, and whether a second instance would truly be a bug.",
      he: "הוסיפו PushNotification ומקרה push ל-Factory, ואז קראו ל-create עם ערוץ לא מוכר וצפו בחריגה. כתבו שני משפטים על מחלקה בפרויקט שלכם שנראית מועמדת ל-Singleton, והאם מופע שני באמת יהיה באג."
    },
    steps: [
      { en: "Lines 5 and 9-11: The private constructor is the lock: outside code cannot create AppConfig at all, so the only instance is the static INSTANCE field.", he: "שורות 5 ו־9 עד 11: הבנאי הפרטי הוא המנעול: קוד חיצוני לא יכול ליצור AppConfig בכלל, ולכן המופע היחיד הוא השדה הסטטי INSTANCE." },
      { en: "Lines 13-15 and 55-57: getInstance() always returns that same object, which the == comparison in main proves: first and second point to one object in memory.", he: "שורות 13 עד 15 ו־55 עד 57: המתודה getInstance() תמיד מחזירה את אותו אובייקט, וההשוואה עם == ב-main מוכיחה זאת: first ו-second מצביעים לאובייקט אחד בזיכרון." },
      { en: "Lines 3-5: Eager initialization avoids the classic double-checked locking complexity. The cost is creating the object even if it is never used, which is fine for a small config.", he: "שורות 3 עד 5: אתחול מוקדם חוסך את מורכבות הנעילה הכפולה הקלאסית. המחיר הוא יצירת האובייקט גם אם לא משתמשים בו, וזה בסדר עבור תצורה קטנה." },
      { en: "Lines 40-51 and 60-62: NotificationFactory.create() centralizes the string-to-class decision. Callers depend on the Notification interface, so swapping implementations never touches calling code.", he: "שורות 40 עד 51 ו־60 עד 62: המתודה NotificationFactory.create() מרכזת את ההחלטה ממחרוזת למחלקה. הקוראים תלויים בממשק Notification, ולכן החלפת מימושים אף פעם לא נוגעת בקוד הקורא." },
      { en: "Lines 47-48: The default case throws immediately on an unknown channel. Failing loudly at creation beats returning null and crashing later at send time.", he: "שורות 47 עד 48: מקרה ה-default זורק מיד על ערוץ לא מוכר. כישלון רועש בזמן היצירה עדיף על החזרת null וקריסה מאוחרת בזמן השליחה." },
      { en: "Lines 2-20 and 40-51: When not to: a singleton makes unit tests share state and hides who depends on it, so prefer passing the object as a parameter. A factory with one product type is just an extra layer over new.", he: "שורות 2 עד 20 ו־40 עד 51: מתי לא: Singleton גורם לבדיקות יחידה לחלוק מצב ומסתיר מי תלוי בו, ולכן עדיף להעביר את האובייקט כפרמטר. Factory עם סוג מוצר אחד הוא רק שכבה נוספת מעל new." }
    ]
  },
  {
    id: "observer-and-strategy",
    title: { en: "Observer and Strategy patterns", he: "תבניות Observer ו-Strategy" },
    level: "advanced",
    description: {
      en: "Observer is the publish-subscribe idea: one object, the subject, keeps a list of watchers and notifies them all when something changes, without knowing who they are or what they do with the news. It is how buttons notify click handlers, how a price feed updates charts and alerts, and how you avoid a tangle where the subject imports and calls every interested module directly. Strategy solves the mirror problem: instead of a growing if/elif chain choosing how to compute something, each algorithm becomes a small interchangeable unit, and the caller picks which one to plug in, even at runtime. In Python both patterns shrink beautifully because functions are first-class values, so a watcher or a strategy can be a plain function or a closure instead of a whole class hierarchy. The traps are forgetting to unsubscribe watchers, which leaks memory and fires stale callbacks, and creating strategies so tiny that a simple parameter would have been clearer.",
      he: "Observer הוא רעיון ה-publish-subscribe: אובייקט אחד, הנושא, מחזיק רשימת צופים ומודיע לכולם כשמשהו משתנה, בלי לדעת מי הם או מה הם עושים עם החדשות. כך כפתורים מודיעים למטפלי לחיצה, כך הזנת מחירים מעדכנת גרפים והתראות, וכך נמנעים מסבך שבו הנושא מייבא וקורא ישירות לכל מודול מעוניין. Strategy פותר את הבעיה ההפוכה: במקום שרשרת if/elif גדלה שבוחרת איך לחשב משהו, כל אלגוריתם הופך ליחידה קטנה וניתנת להחלפה, והקורא בוחר איזו לחבר, אפילו בזמן ריצה. ב-Python שתי התבניות מתכווצות יפה כי פונקציות הן ערכים ממדרגה ראשונה, ולכן צופה או אסטרטגיה יכולים להיות פונקציה רגילה או closure במקום היררכיית מחלקות שלמה. המלכודות הן לשכוח לבטל רישום של צופים, מה שמדליף זיכרון ומפעיל callbacks מיושנים, וליצור אסטרטגיות כל כך קטנות שפרמטר פשוט היה ברור יותר."
    },
    language: "Python",
    code: `"""Observer: many listeners react to one event.
Strategy: swap an algorithm at runtime without if/elif chains."""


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
stock.set_price(120)


# --- Strategy: each discount rule is a small function with the same shape.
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
    output: `[log] ACME: 100 -> 105
[log] ACME: 105 -> 120
[alert] ACME crossed 110: now 120
full price: 200.0
20% off:    160.0
30 off:     170.0`,
    exercise: {
      en: "Add an unsubscribe method to PriceTracker and a third watcher that counts how many times the price rose. Then add a buy-one-get-one strategy that receives the total and returns half, and plug it into checkout without editing checkout itself.",
      he: "הוסיפו מתודת unsubscribe ל-PriceTracker וצופה שלישי שסופר כמה פעמים המחיר עלה. אחר כך הוסיפו אסטרטגיית אחד פלוס אחד שמקבלת את הסכום ומחזירה חצי, וחברו אותה ל-checkout בלי לערוך את checkout עצמה."
    },
    steps: [
      { en: "Lines 11 and 13-14: PriceTracker stores watchers in a plain list. subscribe() only appends, so adding a new kind of listener never requires editing the tracker.", he: "שורות 11 ו־13 עד 14: המחלקה PriceTracker שומרת צופים ברשימה רגילה. המתודה subscribe() רק מוסיפה, ולכן הוספת סוג מאזין חדש אף פעם לא דורשת עריכת המעקב." },
      { en: "Lines 16-21: set_price() first checks whether anything actually changed, then loops over the watchers and calls each with the symbol, old price and new price.", he: "שורות 16 עד 21: המתודה set_price() בודקת קודם אם משהו באמת השתנה, ואז עוברת על הצופים וקוראת לכל אחד עם הסימול, המחיר הישן והמחיר החדש." },
      { en: "Lines 28-33 and 38: alert_if_above(110) is a closure factory: it returns a watcher that remembers the threshold 110. Each call creates an independent watcher with its own threshold.", he: "שורות 28 עד 33 ו־38: הפונקציה alert_if_above(110) היא מפעל closures: היא מחזירה צופה שזוכר את הסף 110. כל קריאה יוצרת צופה עצמאי עם סף משלו." },
      { en: "Lines 37-40: At 105 only the logger speaks. At 120 both watchers fire, in subscription order, which is why the alert line comes after the log line.", he: "שורות 37 עד 40: ב-105 רק הלוגר מדבר. ב-120 שני הצופים מופעלים, בסדר הרישום, ולכן שורת ההתראה באה אחרי שורת הלוג." },
      { en: "Lines 44-53: Each strategy is a function taking a total and returning a total. percent_off and fixed_off build such functions with the rate or amount baked in.", he: "שורות 44 עד 53: כל אסטרטגיה היא פונקציה שמקבלת סכום ומחזירה סכום. percent_off ו-fixed_off בונות פונקציות כאלה עם השיעור או הסכום אפויים בפנים." },
      { en: "Lines 56-57 and 60-62: checkout() does not know which discount it applies. Swapping behavior is passing a different function, not editing a conditional, so new promotions cannot break old ones.", he: "שורות 56 עד 57 ו־60 עד 62: הפונקציה checkout() לא יודעת איזו הנחה היא מיישמת. החלפת התנהגות היא העברת פונקציה אחרת, לא עריכת תנאי, ולכן מבצעים חדשים לא יכולים לשבור ישנים." }
    ]
  },
  {
    id: "mvc-layered-architecture",
    title: { en: "MVC and layered architecture for a small app", he: "MVC והפרדת שכבות בארכיטקטורת אפליקציה קטנה" },
    level: "advanced",
    description: {
      en: "MVC splits an application into three roles so each kind of change has exactly one home. The Model owns the data and the rules that protect it, the View only turns data into something a human sees, and the Controller receives requests, validates them, updates the Model and chooses what the View shows. The payoff appears when requirements move: a new mobile interface reuses the same Model, a database swap touches only the Model layer, and business rules can be tested without rendering anything. The classic violation is the fat controller or the smart view, where validation and calculations leak into display code and then get duplicated in every screen. Keep dependencies pointing one way, View and Controller may know the Model, but the Model must never import the View or print anything. For a small app this is three small classes, not a framework, and the discipline matters more than the folder names.",
      he: "MVC מחלק אפליקציה לשלושה תפקידים כדי שלכל סוג שינוי יהיה בדיוק בית אחד. ה-Model מחזיק את הנתונים ואת הכללים שמגינים עליהם, ה-View רק הופך נתונים למשהו שאדם רואה, וה-Controller מקבל בקשות, מאמת אותן, מעדכן את ה-Model ובוחר מה ה-View מציג. הרווח מופיע כשהדרישות זזות: ממשק נייד חדש עושה שימוש חוזר באותו Model, החלפת מסד נתונים נוגעת רק בשכבת ה-Model, וכללי עסק ניתנים לבדיקה בלי לרנדר כלום. ההפרה הקלאסית היא Controller שמן או View חכם, שבהם אימות וחישובים דולפים לקוד תצוגה ואז משוכפלים בכל מסך. שמרו על תלויות שמצביעות לכיוון אחד, View ו-Controller יכולים להכיר את ה-Model, אבל ה-Model אסור לו לייבא את ה-View או להדפיס משהו. לאפליקציה קטנה אלה שלוש מחלקות קטנות, לא framework, והמשמעת חשובה יותר משמות התיקיות."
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
      { en: "Lines 7-23: Task and TaskStore are the Model. They know what a task is and how to add or toggle one, but they contain no print and no formatting.", he: "שורות 7 עד 23: המחלקות Task ו-TaskStore הן ה-Model. הן יודעות מהי משימה ואיך להוסיף או להחליף מצב שלה, אבל אין בהן הדפסה ועיצוב." },
      { en: "Line 15: field(default_factory=list) gives every TaskStore its own empty list. A plain default list would be shared between all instances, a famous Python trap.", he: "שורה 15: הביטוי field(default_factory=list) נותן לכל TaskStore רשימה ריקה משלו. רשימת ברירת מחדל רגילה הייתה משותפת לכל המופעים, מלכודת Python מפורסמת." },
      { en: "Lines 27-34: render_tasks() is the View: data in, text out. It decides how a done task looks, the [x] mark, but never changes the data.", he: "שורות 27 עד 34: הפונקציה render_tasks() היא ה-View: נתונים נכנסים, טקסט יוצא. היא מחליטה איך משימה גמורה נראית, סימון ה-[x], אבל אף פעם לא משנה את הנתונים." },
      { en: "Lines 42-47: The Controller trims whitespace and rejects an empty title before the Model ever sees it. Input validation at the border keeps the Model clean.", he: "שורות 42 עד 47: ה-Controller חותך רווחים ודוחה כותרת ריקה לפני שה-Model בכלל רואה אותה. אימות קלט בגבול שומר את ה-Model נקי." },
      { en: "Lines 49-54: toggle_task() translates between the user world, counting from 1, and the list world, counting from 0, and guards against out-of-range numbers.", he: "שורות 49 עד 54: המתודה toggle_task() מתרגמת בין עולם המשתמש, ספירה מ-1, לעולם הרשימה, ספירה מ-0, ושומרת מפני מספרים מחוץ לטווח." },
      { en: "Lines 1-62: Because the layers are separate, the same TaskStore could power a web page, a CLI or a mobile app. Only the View and Controller would change.", he: "שורות 1 עד 62: מכיוון שהשכבות נפרדות, אותו TaskStore יכול להפעיל דף אינטרנט, CLI או אפליקציה ניידת. רק ה-View וה-Controller ישתנו." }
    ]
  },
  {
    id: "git-branches-merge-conflicts",
    title: { en: "Git in depth 1: branches, merge, resolving conflicts step by step", he: "Git לעומק 1: branches, merge ופתרון קונפליקטים צעד צעד" },
    level: "intermediate",
    description: {
      en: "A branch is a lightweight movable pointer to a commit, which is why creating one is instant and why the standard workflow is one branch per feature or fix. You work on your branch, commit in small steps, then merge it back into main so the histories join. A merge conflict is not an error or a failure: it simply means both branches changed the same lines and Git refuses to guess which version you want. Resolving it is a calm routine: run git status to see the conflicted files, open each one, choose or combine the two versions between the markers, delete the markers, stage the file and finish the merge. The output below is an example from a small demo repository, so hashes and names will differ on your machine. Two habits prevent most pain: pull main often so your branch never drifts far, and never panic-delete anything, because git merge --abort returns you to the state before the merge.",
      he: "Branch הוא מצביע קל ונייד ל-commit, ולכן יצירתו מיידית ולכן זרימת העבודה הסטנדרטית היא branch אחד לכל פיצ'ר או תיקון. עובדים על ה-branch שלכם, עושים commit בצעדים קטנים, ואז ממזגים אותו חזרה ל-main כדי שההיסטוריות יתאחדו. קונפליקט מיזוג הוא לא שגיאה או כישלון: הוא פשוט אומר ששני ה-branches שינו את אותן שורות ו-Git מסרב לנחש איזו גרסה אתם רוצים. הפתרון הוא שגרה רגועה: מריצים git status כדי לראות את הקבצים המתנגשים, פותחים כל אחד, בוחרים או משלבים את שתי הגרסאות בין הסמנים, מוחקים את הסמנים, מוסיפים את הקובץ ל-stage ומסיימים את המיזוג. הפלט למטה הוא דוגמה מריפו הדגמה קטן, ולכן ה-hashes והשמות יהיו שונים במחשב שלכם. שני הרגלים מונעים את רוב הכאב: למשוך את main לעיתים קרובות כדי שה-branch לא יתרחק, ולעולם לא למחוק בבהלה, כי git merge --abort מחזיר אתכם למצב שלפני המיזוג."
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

# 3. Meanwhile, main moved too: someone renamed the shop on the same line.
git switch main
git merge feature/login
# Git cannot decide between the two versions of that line: conflict.

# 4. See exactly which files conflict (UU = both sides updated).
git status --short

# 5. Open app.py. It now contains conflict markers:
#    <<<<<<< HEAD
#    title = "My Shop"
#    =======
#    title = "Shop - Login"
#    >>>>>>> feature/login
#    Edit it into the final combined version and delete all markers:
#    title = "My Shop - Login"

# 6. Stage the resolved file and finish the merge commit.
git add app.py
git merge --continue

# 7. Inspect the joined history as a graph.
git log --oneline --graph --decorate -5

# Escape hatch, any time before finishing the merge:
# git merge --abort   # back to exactly how things were before step 3`,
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
      en: "Create a throwaway repository, commit one line, branch, change that line differently on both branches, and merge to produce a real conflict. Resolve it by combining both versions, finish with git merge --continue, and draw the graph from git log --oneline --graph.",
      he: "צרו ריפו חד פעמי, עשו commit לשורה אחת, פתחו branch, שנו את אותה שורה אחרת בשני ה-branches, ומזגו כדי לייצר קונפליקט אמיתי. פתרו אותו על ידי שילוב שתי הגרסאות, סיימו עם git merge --continue, וציירו את הגרף מתוך git log --oneline --graph."
    },
    steps: [
      { en: "Line 4: git switch -c feature/login creates the branch and moves to it in one command. From now on your commits land on the branch, and main stays untouched.", he: "שורה 4: הפקודה git switch -c feature/login יוצרת את ה-branch ועוברת אליו בפקודה אחת. מעכשיו ה-commits שלכם נוחתים על ה-branch, ו-main נשאר ללא שינוי." },
      { en: "Lines 7 and 11-14: The conflict happens because both branches edited the same line since they diverged. Changes to different lines or different files merge automatically.", he: "שורות 7 ו־11 עד 14: הקונפליקט קורה כי שני ה-branches ערכו את אותה שורה מאז שהתפצלו. שינויים בשורות שונות או בקבצים שונים מתמזגים אוטומטית." },
      { en: "Lines 16-17: git status --short shows UU for app.py, meaning both sides updated it. That short code tells you exactly which files need your decision.", he: "שורות 16 עד 17: הפקודה git status --short מציגה UU עבור app.py, כלומר שני הצדדים עדכנו אותו. הקוד הקצר הזה אומר בדיוק אילו קבצים צריכים את ההחלטה שלכם." },
      { en: "Lines 19-26: Inside the file, the part between <<<<<<< HEAD and ======= is your current branch, and the part below is the incoming branch. Your job is to write the final text and remove all three marker lines.", he: "שורות 19 עד 26: בתוך הקובץ, החלק בין <<<<<<< HEAD לבין ======= הוא ה-branch הנוכחי שלכם, והחלק מתחת הוא ה-branch הנכנס. התפקיד שלכם הוא לכתוב את הטקסט הסופי ולהסיר את שלוש שורות הסמנים." },
      { en: "Lines 29-30: git add marks the conflict as resolved, and git merge --continue creates the merge commit. Forgetting the add is the most common reason a merge seems stuck.", he: "שורות 29 עד 30: הפקודה git add מסמנת את הקונפליקט כפתור, ו-git merge --continue יוצר את commit המיזוג. לשכוח את ה-add היא הסיבה הנפוצה ביותר שמיזוג נראה תקוע." },
      { en: "Line 33: The graph log shows the two lines of history joining at the merge commit. Reading this graph is the fastest way to understand what any merge actually did.", he: "שורה 33: לוג הגרף מציג את שני קווי ההיסטוריה מתאחדים ב-commit המיזוג. קריאת הגרף הזה היא הדרך המהירה ביותר להבין מה מיזוג באמת עשה." },
      { en: "Lines 35-36: If the conflict looks hopeless, git merge --abort cancels the whole merge safely. Knowing the escape hatch makes experimenting with merges much less scary.", he: "שורות 35 עד 36: אם הקונפליקט נראה חסר תקווה, git merge --abort מבטל את כל המיזוג בבטחה. הכרת דרך המילוט הופכת ניסויים במיזוגים להרבה פחות מפחידים." }
    ]
  },
  {
    id: "git-rebase-cherry-pick-stash-pr",
    title: { en: "Git in depth 2: rebase, cherry-pick, stash, pull requests and code review", he: "Git לעומק 2: rebase, cherry-pick, stash, pull request וסקירת קוד" },
    level: "advanced",
    description: {
      en: "Rebase replays your branch commits on top of the latest main, producing a straight, readable history instead of a merge commit, at the price of rewriting commit hashes. That price is exactly why the golden rule exists: never rebase a branch that other people have already pulled, because their copies will diverge from your rewritten ones. Cherry-pick copies one specific commit onto another branch, perfect for applying a hotfix to a release branch without dragging the whole feature along. Stash shelves uncommitted work so you can switch branches for an urgent fix and pop it back afterwards, though a forgotten stash is a classic way to lose track of half-finished code. The pull request is where all of this becomes teamwork: a small, focused branch, a description explaining why, automated tests running, and a reviewer checking logic and readability before the merge. The output below is an example, and hashes, branch names and the GitHub CLI responses will differ in your repository.",
      he: "Rebase מנגן מחדש את ה-commits של ה-branch שלכם על גבי ה-main העדכני ביותר, ומייצר היסטוריה ישרה וקריאה במקום commit מיזוג, במחיר של שכתוב ה-hashes של ה-commits. המחיר הזה הוא בדיוק הסיבה לכלל הזהב: לעולם לא לעשות rebase ל-branch שאנשים אחרים כבר משכו, כי העותקים שלהם יתפצלו מהמשוכתבים שלכם. Cherry-pick מעתיק commit ספציפי אחד ל-branch אחר, מושלם להחלת hotfix על branch שחרור בלי לגרור את כל הפיצ'ר. Stash שם בצד עבודה שלא נעשה לה commit כדי שתוכלו לעבור branch לתיקון דחוף ולהחזיר אותה אחר כך, אם כי stash נשכח הוא דרך קלאסית לאבד מעקב אחר קוד חצי גמור. ה-pull request הוא המקום שבו כל זה הופך לעבודת צוות: branch קטן וממוקד, תיאור שמסביר למה, בדיקות אוטומטיות שרצות, וסוקר שבודק לוגיקה וקריאות לפני המיזוג. הפלט למטה הוא דוגמה, וה-hashes, שמות ה-branches ותגובות ה-GitHub CLI יהיו שונים בריפו שלכם."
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
# GOLDEN RULE: only rebase branches nobody else has pulled.

# --- Cherry-pick: copy ONE commit (a hotfix) onto the current branch.
git switch release/1.0
git cherry-pick a1b2c3d   # replace with the real commit hash
# The change is copied with a NEW hash; the original commit stays put.

# --- Stash: shelve unfinished work, switch away, come back.
git switch feature/login
git stash push -m "wip: half done login form"
git switch main            # now clean, fix the urgent bug here
git switch feature/login
git stash pop              # restore the shelved changes, drop the stash
git stash list             # check nothing was forgotten on the shelf

# --- Pull request: publish the branch and ask for review.
git push -u origin feature/login
gh pr create --title "Add login form" --body "Why: users asked for login.
What: form, validation, tests. How to test: run pytest tests/test_login.py"

# Code review checklist for the reviewer:
# - Does the change do what the description says, and only that?
# - Are edge cases and error paths handled and tested?
# - Would a new teammate understand the names and structure?
# - Small PRs get real reviews; giant PRs get rubber stamps.`,
    output: `$ git rebase origin/main
Successfully rebased and updated refs/heads/feature/login.
$ git cherry-pick a1b2c3d
[release/1.0 41fdd4a] Fix typo
 1 file changed, 1 insertion(+)
$ git stash push -m "wip: half done login form"
Saved working directory and index state On feature/login: wip: half done login form
$ git stash pop
Dropped refs/stash@{0} (1f34ad500a1c47363183f021a9246692faa2d250)
$ gh pr create --title "Add login form" --body "..."
https://github.com/example/shop/pull/42`,
    exercise: {
      en: "In a demo repository, make a feature branch, advance main, and rebase the feature onto main. Then stash an uncommitted change, switch to main and back, pop the stash, and cherry-pick one commit onto a release branch. Finally write a pull request description for the feature with why, what and how to test.",
      he: "בריפו הדגמה, צרו branch של פיצ'ר, קדמו את main, ועשו rebase לפיצ'ר על main. אחר כך שימו ב-stash שינוי שלא נעשה לו commit, עברו ל-main וחזרה, החזירו את ה-stash עם pop, ועשו cherry-pick ל-commit אחד ל-branch שחרור. לבסוף כתבו תיאור pull request לפיצ'ר עם למה, מה ואיך לבדוק."
    },
    steps: [
      { en: "Line 2: git fetch downloads the latest remote state without touching your files, so origin/main is fresh before the rebase starts.", he: "שורה 2: הפקודה git fetch מורידה את מצב ה-remote העדכני בלי לגעת בקבצים שלכם, ולכן origin/main טרי לפני שה-rebase מתחיל." },
      { en: "Lines 4-8: Rebase replays each of your commits one by one on the new base. A conflict can appear per commit, and you resolve, add and continue, or abort to return to safety.", he: "שורות 4 עד 8: Rebase מנגן כל אחד מה-commits שלכם אחד אחד על הבסיס החדש. קונפליקט יכול להופיע לכל commit, ואתם פותרים, מוסיפים וממשיכים, או מבטלים כדי לחזור לבטיחות." },
      { en: "Lines 4 and 9: Because rebase rewrites hashes, rebasing a shared branch forces everyone else into messy duplicate histories. Rebase your own branch freely, merge shared ones.", he: "שורות 4 ו־9: מכיוון ש-rebase משכתב hashes, rebase ל-branch משותף מכריח את כולם להיסטוריות כפולות ומבולגנות. עשו rebase ל-branch שלכם בחופשיות, ומזגו משותפים." },
      { en: "Lines 12-14: Cherry-pick copies the change, not the commit identity. The same fix on two branches has two different hashes, which is normal and expected.", he: "שורות 12 עד 14: Cherry-pick מעתיק את השינוי, לא את זהות ה-commit. לאותו תיקון בשני branches יש שני hashes שונים, וזה נורמלי וצפוי." },
      { en: "Lines 18 and 21-22: stash push shelves tracked changes with a message, and stash pop restores and removes the entry. git stash list is your reminder to check the shelf before it becomes archaeology.", he: "שורות 18 ו־21 עד 22: הפקודה stash push שמה בצד שינויים במעקב עם הודעה, ו-stash pop משחזר ומסיר את הרשומה. הפקודה git stash list היא התזכורת שלכם לבדוק את המדף לפני שהוא הופך לארכיאולוגיה." },
      { en: "Lines 25-27: git push -u sets the upstream once, so later pushes and pulls need no arguments. The pull request then shows the diff, runs checks and collects review comments in one place.", he: "שורות 25 עד 27: הפקודה git push -u מגדירה את ה-upstream פעם אחת, ולכן push ו-pull מאוחרים לא צריכים ארגומנטים. ה-pull request אז מציג את ה-diff, מריץ בדיקות ואוסף הערות סקירה במקום אחד." },
      { en: "Lines 29-33: A good review comments on the code, not the person, asks questions instead of issuing orders, and approves explicitly when the change is ready.", he: "שורות 29 עד 33: סקירה טובה מעירה על הקוד, לא על האדם, שואלת שאלות במקום להוציא פקודות, ומאשרת במפורש כשהשינוי מוכן." }
    ]
  },
  {
    id: "regex-extracting-data",
    title: { en: "Regular expressions: groups, repetition, anchors, extracting data from text", he: "ביטויים רגולריים: קבוצות, חזרות, עוגנים וחילוץ נתונים מטקסט" },
    level: "intermediate",
    description: {
      en: "A regular expression is a pattern language for describing the shape of text, so instead of splitting and slicing strings by hand you declare what a log line, a phone number or an email looks like and let the engine find it. The building blocks are character classes like digits and word characters, quantifiers that say how many times something may repeat, anchors that pin the match to the start or end of a line, and groups that capture the pieces you actually want. Named groups are the readability upgrade, because match.group with a name beats counting parentheses. Two traps matter in practice: greedy quantifiers grab as much as possible, which surprises beginners when a pattern swallows half the line, and regex is the wrong tool for nested structures like HTML or JSON, where a real parser exists. Always write patterns as raw strings in Python so backslashes reach the engine untouched, and test on ugly real samples, not only on the happy path.",
      he: "ביטוי רגולרי הוא שפת תבניות לתיאור הצורה של טקסט, ולכן במקום לפצל ולחתוך מחרוזות ידנית אתם מצהירים איך נראים שורת לוג, מספר טלפון או אימייל ונותנים למנוע למצוא אותם. אבני הבניין הן מחלקות תווים כמו ספרות ותווי מילה, כמתים שאומרים כמה פעמים משהו יכול לחזור, עוגנים שמצמידים את ההתאמה לתחילת שורה או לסופה, וקבוצות שלוכדות את החלקים שאתם באמת רוצים. קבוצות עם שם הן שדרוג הקריאות, כי match.group עם שם מנצח ספירת סוגריים. שתי מלכודות חשובות בפועל: כמתים חמדנים תופסים כמה שיותר, מה שמפתיע מתחילים כשתבנית בולעת חצי שורה, ו-regex הוא הכלי הלא נכון למבנים מקוננים כמו HTML או JSON, שבהם קיים parser אמיתי. תמיד כתבו תבניות כמחרוזות raw ב-Python כדי שהלוכסנים האחוריים יגיעו למנוע ללא שינוי, ובדקו על דוגמאות אמיתיות ומכוערות, לא רק על המסלול השמח."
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
      { en: "Lines 13-14: The r prefix makes raw strings, so the backslash in the digit class reaches the regex engine exactly as written instead of being processed by Python first.", he: "שורות 13 עד 14: הקידומת r יוצרת מחרוזות raw, ולכן הלוכסן האחורי במחלקת הספרות מגיע למנוע ה-regex בדיוק כפי שנכתב במקום להיות מעובד קודם על ידי Python." },
      { en: "Lines 5 and 13-15: Anchors ^ and $ plus re.MULTILINE force the whole line to fit the shape. That is why the junk line is skipped instead of partially matching.", he: "שורות 5 ו־13 עד 15: העוגנים ^ ו-$ יחד עם re.MULTILINE מכריחים את כל השורה להתאים לצורה. לכן שורת הזבל מדולגת במקום להתאים חלקית." },
      { en: "Lines 13-14: Curly quantifiers state exact counts: a four-digit year, two-digit month. The plus quantifier means one or more, which fits usernames and actions of any length.", he: "שורות 13 עד 14: כמתי סוגריים מסולסלים קובעים ספירות מדויקות: שנה של ארבע ספרות, חודש של שתיים. הכמת פלוס פירושו אחד או יותר, וזה מתאים לשמות משתמש ופעולות בכל אורך." },
      { en: "Lines 13-14 and 18-20: finditer yields every match in order, and named groups let you read match.group by label. Compare that with counting anonymous parentheses in a long pattern.", he: "שורות 13 עד 14 ו־18 עד 20: הפונקציה finditer מחזירה כל התאמה לפי הסדר, וקבוצות בשם מאפשרות לקרוא match.group לפי תווית. השוו זאת לספירת סוגריים אנונימיים בתבנית ארוכה." },
      { en: "Line 24: In the phone pattern, the question mark makes the country code group and the leading zero optional, so local and international forms both match.", he: "שורה 24: בתבנית הטלפון, סימן השאלה הופך את קבוצת קידומת המדינה ואת האפס המוביל לאופציונליים, ולכן גם צורה מקומית וגם בינלאומית מתאימות." },
      { en: "Lines 29-30: re.sub with a backreference rebuilds text from captured pieces: keep the first letter, mask the rest. This is the standard trick for scrubbing emails and IDs from logs.", he: "שורות 29 עד 30: הפונקציה re.sub עם הפניה חוזרת בונה מחדש טקסט מחלקים שנלכדו: שומרים את האות הראשונה, מסווים את השאר. זה הטריק הסטנדרטי לניקוי אימיילים ומזהים מלוגים." }
    ]
  },
  {
    id: "text-encodings-broken-files",
    title: { en: "Working with text and encodings: UTF-8, bytes vs str, broken CSV and JSON", he: "עבודה עם טקסט וקידודים: UTF-8, bytes מול str, קבצי CSV ו-JSON שבורים" },
    level: "advanced",
    description: {
      en: "Text on disk is always bytes, and an encoding is the agreement about how those bytes map to characters, with UTF-8 as the near-universal modern choice. In Python, str is decoded text you can measure in characters, bytes is raw data you measure in bytes, and confusing the two is the root of most encoding bugs, especially with Hebrew where one character takes two UTF-8 bytes. Decoding with the wrong encoding or hitting corrupted bytes raises UnicodeDecodeError in strict mode, while errors set to replace keeps the program alive at the cost of placeholder characters, a trade-off you should choose consciously per file. Real CSV and JSON files are equally imperfect: missing prices, quoted commas, unquoted keys, so robust code validates row by row, skips or reports bad records, and never lets one broken line crash the whole import. Open text files with an explicit encoding argument, and remember utf-8-sig for files that arrive from Excel with a byte order mark.",
      he: "טקסט על הדיסק הוא תמיד bytes, וקידוד הוא ההסכם איך ה-bytes האלה ממפים לתווים, כש-UTF-8 הוא הבחירה המודרנית הכמעט אוניברסלית. ב-Python, str הוא טקסט מפוענח שמודדים בתווים, bytes הוא נתונים גולמיים שמודדים בבייטים, ובלבול בין השניים הוא שורש רוב באגי הקידוד, במיוחד בעברית שבה תו אחד תופס שני בייטים ב-UTF-8. פענוח בקידוד שגוי או פגיעה בבייטים פגומים זורק UnicodeDecodeError במצב strict, בעוד errors שמוגדר ל-replace שומר את התוכנית בחיים במחיר תווי מציין מקום, פשרה שצריך לבחור במודע לכל קובץ. קבצי CSV ו-JSON אמיתיים פגומים באותה מידה: מחירים חסרים, פסיקים במרכאות, מפתחות בלי מרכאות, ולכן קוד חסין מאמת שורה שורה, מדלג או מדווח על רשומות רעות, ולעולם לא נותן לשורה שבורה אחת להקריס את כל הייבוא. פתחו קבצי טקסט עם ארגומנט encoding מפורש, וזכרו את utf-8-sig לקבצים שמגיעים מ-Excel עם סימן סדר בייטים."
    },
    language: "Python",
    code: `import csv
import io
import json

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
    output: `characters: 4 | utf-8 bytes: 8 | bytes: [215, 169, 215, 156, 215, 149, 215, 157]
round trip: שלום
strict decode failed: invalid start byte
lenient decode: price: ��
Rice, basmati -> 12.5
Milk -> SKIPPED, bad price: ''
Bread -> 7.0
parsed: {'name': 'Milk', 'price': 7}
JSON error at position 17 - Expecting property name enclosed in double quotes`,
    exercise: {
      en: "Write an importer that reads a CSV string with name and quantity columns, skips and counts rows with a missing name or a non-numeric quantity, and prints a summary. Then encode a Hebrew sentence to UTF-8, cut the bytes in half, and decode both halves with errors set to replace to see what happens at the cut.",
      he: "כתבו מייבא שקורא מחרוזת CSV עם עמודות name ו-quantity, מדלג וסופר שורות עם שם חסר או כמות לא מספרית, ומדפיס סיכום. אחר כך קדדו משפט בעברית ל-UTF-8, חתכו את ה-bytes באמצע, ופענחו את שני החצאים עם errors שמוגדר ל-replace כדי לראות מה קורה בנקודת החיתוך."
    },
    steps: [
      { en: "Lines 7-9: The Hebrew word has 4 characters but 8 UTF-8 bytes, two per character. Any code that slices bytes as if they were characters will corrupt such text.", he: "שורות 7 עד 9: למילה בעברית יש 4 תווים אבל 8 בייטים ב-UTF-8, שניים לכל תו. כל קוד שחותך bytes כאילו היו תווים ישחית טקסט כזה." },
      { en: "Lines 8 and 10: encode and decode are exact inverses when the encoding matches. The round trip line proves nothing was lost between str and bytes.", he: "שורות 8 ו־10: הפונקציות encode ו-decode הן הופכיות מדויקות כשהקידוד מתאים. שורת הסיבוב המלא מוכיחה ששום דבר לא אבד בין str ל-bytes." },
      { en: "Lines 13-18: Strict decoding fails loudly on the invalid bytes, which is right for data you must trust. Lenient decoding with replace is right for logs or user uploads where partial text beats a crash.", he: "שורות 13 עד 18: פענוח strict נכשל ברעש על הבייטים הלא תקינים, וזה נכון לנתונים שחייבים לסמוך עליהם. פענוח סלחני עם replace נכון ללוגים או להעלאות משתמש שבהם טקסט חלקי עדיף על קריסה." },
      { en: "Lines 22-23: csv.DictReader understands quoted fields, so the comma inside the rice name does not split the row. Splitting lines on commas by hand would break exactly there.", he: "שורות 22 עד 23: המחלקה csv.DictReader מבינה שדות במרכאות, ולכן הפסיק בתוך שם האורז לא מפצל את השורה. פיצול שורות על פסיקים ידנית היה נשבר בדיוק שם." },
      { en: "Lines 22-28: Each row is validated inside its own try block. The milk row with an empty price is reported and skipped, and the import continues with the bread.", he: "שורות 22 עד 28: כל שורה מאומתת בתוך בלוק try משלה. שורת החלב עם מחיר ריק מדווחת ומדולגת, והייבוא ממשיך עם הלחם." },
      { en: "Lines 32-36: json.JSONDecodeError carries the position and message, so your error report can point at character 17 instead of a vague failure. The unquoted key is the classic hand-edited JSON mistake.", he: "שורות 32 עד 36: החריגה json.JSONDecodeError נושאת את המיקום וההודעה, ולכן דוח השגיאה שלכם יכול להצביע על תו 17 במקום כישלון מעורפל. המפתח בלי מרכאות הוא הטעות הקלאסית של JSON שנערך ידנית." }
    ]
  },
  {
    id: "security-passwords-and-secrets",
    title: { en: "Security for developers 1: password hashing, salt, why not MD5, secrets and environment variables", he: "אבטחה למפתחים 1: hash של סיסמאות, מלח, למה לא MD5, סודות ומשתני סביבה" },
    level: "advanced",
    description: {
      en: "Passwords must never be stored as plain text, because databases leak, and a leaked password list gets tried against email and banking accounts within hours. They also must not be stored with fast hashes like MD5 or SHA-256 alone: those were built for speed, so an attacker with a graphics card can test billions of guesses per second, and identical passwords produce identical hashes that rainbow tables already know. The correct tool is a slow, salted password hash such as PBKDF2, bcrypt or Argon2, where a random per-user salt makes every stored value unique and a high iteration count makes each guess expensive. Verification recomputes the hash with the stored salt and compares in constant time, so the answer never leaks through timing. Application secrets like API keys follow the same principle of separation: they live in environment variables or a secret manager, never in code and never in Git history, where deleting the line later does not remove it from old commits.",
      he: "סיסמאות אסור לעולם לשמור כטקסט גלוי, כי מסדי נתונים דולפים, ורשימת סיסמאות שדלפה מנוסה מול חשבונות אימייל ובנק בתוך שעות. אסור גם לשמור אותן עם hash מהיר כמו MD5 או SHA-256 לבד: אלה נבנו למהירות, ולכן תוקף עם כרטיס גרפי יכול לבדוק מיליארדי ניחושים בשנייה, וסיסמאות זהות מייצרות hash זהה שטבלאות rainbow כבר מכירות. הכלי הנכון הוא hash סיסמאות איטי וממולח כמו PBKDF2, bcrypt או Argon2, שבו מלח אקראי לכל משתמש הופך כל ערך שמור לייחודי ומספר איטרציות גבוה הופך כל ניחוש ליקר. האימות מחשב מחדש את ה-hash עם המלח השמור ומשווה בזמן קבוע, כדי שהתשובה לא תדלוף דרך תזמון. סודות אפליקציה כמו מפתחות API עוקבים אחרי אותו עיקרון הפרדה: הם חיים במשתני סביבה או במנהל סודות, אף פעם לא בקוד ואף פעם לא בהיסטוריית Git, שבה מחיקת השורה מאוחר יותר לא מסירה אותה מ-commits ישנים."
    },
    language: "Python",
    code: `import hashlib
import hmac
import os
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
print("wrong password:", verify_password("hunter2", stored))

# Secrets (API keys, tokens) live in environment variables, never in code
# and never in Git. In production, fail loudly if the variable is missing.
api_key = os.environ.get("CODE_COMPASS_DEMO_API_KEY")
print("API key loaded from environment:", bool(api_key))`,
    output: `md5('password') = 5f4dcc3b5aa765d61d8327deb882cf99
stored format: iterations:salt:hash, total length 104
right password: True
wrong password: False
API key loaded from environment: False`,
    exercise: {
      en: "Hash the same password twice and print both stored values to see the salt change the result, then verify each one. Set the demo environment variable in your shell, rerun the script, and confirm the last line flips to True without any code change.",
      he: "עשו hash לאותה סיסמה פעמיים והדפיסו את שני הערכים השמורים כדי לראות את המלח משנה את התוצאה, ואז אמתו כל אחד. הגדירו את משתנה הסביבה של ההדגמה ב-shell שלכם, הריצו שוב את הסקריפט, ואשרו שהשורה האחרונה מתהפכת ל-True בלי שום שינוי קוד."
    },
    steps: [
      { en: "Lines 6-9: The MD5 line shows the core problem: the hash of a common password is a famous constant anyone can look up. Fast and deterministic is exactly wrong for passwords.", he: "שורות 6 עד 9: שורת ה-MD5 מציגה את הבעיה המרכזית: ה-hash של סיסמה נפוצה הוא קבוע מפורסם שכל אחד יכול לחפש. מהיר ודטרמיניסטי זה בדיוק ההפך ממה שצריך לסיסמאות." },
      { en: "Line 17: secrets.token_bytes(16) creates a fresh random salt per password. The secrets module, not random, is the one designed for security-sensitive values.", he: "שורה 17: הפונקציה secrets.token_bytes(16) יוצרת מלח אקראי חדש לכל סיסמה. המודול secrets, לא random, הוא זה שתוכנן לערכים רגישי אבטחה." },
      { en: "Lines 11, 18 and 25-26: pbkdf2_hmac with 600,000 iterations makes one verification take a noticeable fraction of a second. A user barely feels it once, an attacker feels it billions of times.", he: "שורות 11, 18 ו־25 עד 26: הפונקציה pbkdf2_hmac עם 600,000 איטרציות גורמת לאימות אחד לקחת שבר שנייה מורגש. משתמש בקושי מרגיש זאת פעם אחת, תוקף מרגיש זאת מיליארדי פעמים." },
      { en: "Lines 20, 24 and 32: The stored string packs iterations, salt and digest together, so verification needs nothing else and the iteration count can rise later without breaking old records.", he: "שורות 20, 24 ו־32: המחרוזת השמורה אורזת איטרציות, מלח ו-digest יחד, ולכן האימות לא צריך שום דבר אחר ומספר האיטרציות יכול לעלות מאוחר יותר בלי לשבור רשומות ישנות." },
      { en: "Lines 23-28: verify_password recomputes and compares with hmac.compare_digest, which always takes the same time. A normal equality check exits at the first differing character and leaks information through timing.", he: "שורות 23 עד 28: הפונקציה verify_password מחשבת מחדש ומשווה עם hmac.compare_digest, שתמיד לוקח אותו זמן. בדיקת שוויון רגילה יוצאת בתו השונה הראשון ומדליפה מידע דרך תזמון." },
      { en: "Lines 36-39: The API key comes from os.environ, so the same code runs everywhere and only the environment changes. If a key ever reaches Git, rotate it immediately: history keeps copies.", he: "שורות 36 עד 39: מפתח ה-API מגיע מ-os.environ, ולכן אותו קוד רץ בכל מקום ורק הסביבה משתנה. אם מפתח אי פעם מגיע ל-Git, החליפו אותו מיד: ההיסטוריה שומרת עותקים." }
    ]
  },
  {
    id: "security-injection-xss-permissions",
    title: { en: "Security for developers 2: SQL injection, XSS, permissions, input validation", he: "אבטחה למפתחים 2: SQL injection, XSS, הרשאות ואימות קלט" },
    level: "expert",
    description: {
      en: "Most classic web attacks share one root cause: user input being treated as code instead of data. SQL injection happens when input is glued into a query string, letting an attacker rewrite the logic of the query, while parameterized queries send the value separately so the database can never mistake it for SQL. Cross-site scripting is the browser twin: unescaped user text printed into HTML runs as script in other visitors browsers, stealing sessions, while escaping turns the same text into harmless visible characters. Input validation adds a border check on type, range and format, rejecting nonsense early, but it complements parameterized queries and escaping rather than replacing them, because blocklists always miss a clever payload. Authorization is the fourth leg: logging in proves who you are, not what you may touch, so every action must check ownership or role on the server, never trusting buttons hidden in the interface. Assume every input is hostile until it has passed exactly the checks its destination requires.",
      he: "רוב מתקפות האינטרנט הקלאסיות חולקות שורש אחד: קלט משתמש שמטופל כקוד במקום כנתונים. SQL injection קורה כשקלט מודבק למחרוזת שאילתה, ומאפשר לתוקף לשכתב את לוגיקת השאילתה, בעוד שאילתות עם פרמטרים שולחות את הערך בנפרד כדי שמסד הנתונים לעולם לא יטעה ויחשוב אותו ל-SQL. Cross-site scripting הוא התאום בדפדפן: טקסט משתמש לא מוברח שמודפס ל-HTML רץ כסקריפט בדפדפנים של מבקרים אחרים וגונב sessions, בעוד הברחה הופכת את אותו טקסט לתווים נראים וחסרי נזק. אימות קלט מוסיף בדיקת גבול על טיפוס, טווח ופורמט ודוחה שטויות מוקדם, אבל הוא משלים שאילתות עם פרמטרים והברחה במקום להחליף אותם, כי רשימות חסימה תמיד מפספסות payload מתוחכם. הרשאות הן הרגל הרביעית: התחברות מוכיחה מי אתם, לא במה מותר לכם לגעת, ולכן כל פעולה חייבת לבדוק בעלות או תפקיד בשרת, בלי לסמוך על כפתורים מוסתרים בממשק. הניחו שכל קלט עוין עד שעבר בדיוק את הבדיקות שהיעד שלו דורש."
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
print("escaped comment:", html.escape(comment))


# Input validation: check type and range at the border, reject the rest.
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
    output: `vulnerable query returned: [('shachar',), ('dana',), ('guest',)]
parameterized query returned: []
escaped comment: &lt;script&gt;alert(&#x27;hacked&#x27;)&lt;/script&gt;
age 25 -> 25
age 999 -> rejected
age abc -> rejected
dana deletes her own post: True
dana deletes shachar's post: False`,
    exercise: {
      en: "Extend the demo: try an injection payload that comments out the rest of the query, confirm the parameterized version still returns nothing, and add a can_edit check where editors may edit any post but only admins may delete others posts. Write which defense belongs to which attack in one sentence each.",
      he: "הרחיבו את ההדגמה: נסו payload של injection שמסמן כהערה את שאר השאילתה, אשרו שהגרסה עם הפרמטרים עדיין מחזירה כלום, והוסיפו בדיקת can_edit שבה עורכים יכולים לערוך כל פוסט אבל רק מנהלים יכולים למחוק פוסטים של אחרים. כתבו איזו הגנה שייכת לאיזו מתקפה במשפט אחד לכל אחת."
    },
    steps: [
      { en: "Lines 9 and 13-14: The f-string query turns the attack text into SQL logic: name equals empty OR 1 equals 1, which is always true, so every user row comes back.", he: "שורות 9 ו־13 עד 14: השאילתה עם f-string הופכת את טקסט המתקפה ללוגיקת SQL: שם שווה ריק או 1 שווה 1, שתמיד נכון, ולכן כל שורות המשתמשים חוזרות." },
      { en: "Lines 9 and 18-19: The question mark placeholder keeps code and data on separate channels. The database searches for a user literally named with that attack string, finds none, and returns an empty list.", he: "שורות 9 ו־18 עד 19: מציין המקום של סימן השאלה שומר קוד ונתונים בערוצים נפרדים. מסד הנתונים מחפש משתמש ששמו בדיוק מחרוזת המתקפה, לא מוצא אף אחד, ומחזיר רשימה ריקה." },
      { en: "Lines 24-25: html.escape converts angle brackets and quotes into entities. The browser displays the script tag as text instead of executing it, which neutralizes stored XSS in comments.", he: "שורות 24 עד 25: הפונקציה html.escape ממירה סוגריים זוויתיים ומרכאות לישויות. הדפדפן מציג את תגית הסקריפט כטקסט במקום להריץ אותה, מה שמנטרל XSS שמור בתגובות." },
      { en: "Lines 29-33: parse_age validates at the border: int conversion rejects text, the range check rejects impossible ages. Validating early means inner code can trust the value.", he: "שורות 29 עד 33: הפונקציה parse_age מאמתת בגבול: המרה ל-int דוחה טקסט, בדיקת הטווח דוחה גילים בלתי אפשריים. אימות מוקדם אומר שקוד פנימי יכול לסמוך על הערך." },
      { en: "Lines 18, 25 and 29-33: Validation is not a substitute for parameterization or escaping. An age field can be range-checked, but a name field legitimately contains quotes, so the destination defense must always run.", he: "שורות 18, 25 ו־29 עד 33: אימות אינו תחליף לפרמטרים או להברחה. שדה גיל אפשר לבדוק בטווח, אבל שדה שם מכיל מרכאות באופן לגיטימי, ולכן הגנת היעד חייבת תמיד לרוץ." },
      { en: "Lines 45-46 and 49-50: can_delete encodes the authorization rule in one testable place: owner or admin. Hiding the delete button in the UI is cosmetics, this server-side check is the actual security.", he: "שורות 45 עד 46 ו־49 עד 50: הפונקציה can_delete מקודדת את כלל ההרשאה במקום אחד ניתן לבדיקה: בעלים או מנהל. הסתרת כפתור המחיקה בממשק היא קוסמטיקה, הבדיקה הזו בצד השרת היא האבטחה האמיתית." }
    ]
  },
  {
    id: "systematic-debugging-and-tests",
    title: { en: "Systematic debugging: reading tracebacks, halving the problem, logs, unit tests as a refactoring safety net", he: "דיבוג שיטתי: קריאת traceback, חציית בעיה, לוגים ובדיקות יחידה כרשת ביטחון לרפקטורינג" },
    level: "advanced",
    description: {
      en: "Debugging is a search problem, and systematic search beats staring at code hoping the bug confesses. Start by reading the traceback from the bottom up: the last line names the error and its message, and the frames above show the exact call chain that produced it, with your own files usually more interesting than library files. Then reproduce the failure with the smallest input that triggers it, because a bug you cannot reproduce is a bug you cannot verify fixing. Halving is the core move: test the middle of the suspect range, whether that is versions, data or code paths, and each test discards half the search space, the same idea git bisect automates. Logs with levels beat scattered prints because they can stay in production, be filtered by severity and carry context without a debugger attached. Finally, every fixed bug deserves a unit test, and a suite of such tests is the safety net that makes refactoring brave instead of reckless.",
      he: "דיבוג הוא בעיית חיפוש, וחיפוש שיטתי מנצח בהייה בקוד בתקווה שהבאג יודה. התחילו בקריאת ה-traceback מלמטה למעלה: השורה האחרונה נותנת שם לשגיאה ולהודעה שלה, והמסגרות מעל מציגות את שרשרת הקריאות המדויקת שייצרה אותה, כשהקבצים שלכם לרוב מעניינים יותר מקבצי ספרייה. אחר כך שחזרו את הכישלון עם הקלט הקטן ביותר שמפעיל אותו, כי באג שאי אפשר לשחזר הוא באג שאי אפשר לאמת שתוקן. חצייה היא המהלך המרכזי: בדקו את האמצע של הטווח החשוד, בין אם אלה גרסאות, נתונים או מסלולי קוד, וכל בדיקה משליכה חצי ממרחב החיפוש, אותו רעיון ש-git bisect מאטמט. לוגים עם רמות מנצחים הדפסות מפוזרות כי הם יכולים להישאר ב-production, להיות מסוננים לפי חומרה ולשאת הקשר בלי debugger מחובר. לבסוף, כל באג שתוקן ראוי לבדיקת יחידה, וחבילת בדיקות כאלה היא רשת הביטחון שהופכת refactoring לאמיץ במקום לפזיז."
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


# Unit tests are the safety net: they pin down correct behavior
# so a refactor that breaks something fails loudly and immediately.
def check(name, actual, expected):
    status = "PASS" if actual == expected else "FAIL"
    print(f"{status} {name}: got {actual}, expected {expected}")


check("10% off 200", apply_discount(200, 10), 180.0)
check("0% off 200", apply_discount(200, 0), 200.0)
check("100% off 200", apply_discount(200, 100), 0.0)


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
PASS 10% off 200: got 180.0, expected 180.0
INFO discount: 200 with 0% -> 200.0
PASS 0% off 200: got 200.0, expected 200.0
INFO discount: 200 with 100% -> 0.0
PASS 100% off 200: got 0.0, expected 0.0
traceback last line: ValueError: could not convert string to float: 'free!'
testing version 4 -> good
testing version 6 -> bad
testing version 5 -> bad
first broken version: 5`,
    exercise: {
      en: "Take a bug you fixed recently, write the smallest input that reproduced it, and add a check that would have caught it, including one edge case like zero or empty input. Then deliberately break the function, watch the check fail, restore the fix, and note how the log line helped you see the values involved.",
      he: "קחו באג שתיקנתם לאחרונה, כתבו את הקלט הקטן ביותר ששחזר אותו, והוסיפו בדיקה שהייתה תופסת אותו, כולל מקרה קצה אחד כמו אפס או קלט ריק. אחר כך שברו את הפונקציה בכוונה, צפו בבדיקה נכשלת, שחזרו את התיקון, וציינו איך שורת הלוג עזרה לכם לראות את הערכים המעורבים."
    },
    steps: [
      { en: "Lines 7-8: logging.basicConfig sets the level and format once for the whole program. INFO messages show during development, and raising the level to WARNING later silences them without deleting code.", he: "שורות 7 עד 8: הפונקציה logging.basicConfig מגדירה רמה ופורמט פעם אחת לכל התוכנית. הודעות INFO מוצגות בפיתוח, והעלאת הרמה ל-WARNING מאוחר יותר משתיקה אותן בלי למחוק קוד." },
      { en: "Lines 12-17: The log line inside apply_discount records inputs and result together. When a user reports a wrong total, that context is what turns a mystery into a reproduction case.", he: "שורות 12 עד 17: שורת הלוג בתוך apply_discount מתעדת קלטים ותוצאה יחד. כשמשתמש מדווח על סכום שגוי, ההקשר הזה הוא מה שהופך תעלומה למקרה שחזור." },
      { en: "Lines 27-29: The three checks cover the normal case and both edges, 0 percent and 100 percent. Edge cases are where discount, boundary and empty-input bugs love to hide.", he: "שורות 27 עד 29: שלוש הבדיקות מכסות את המקרה הרגיל ואת שני הקצוות, 0 אחוז ו-100 אחוז. מקרי קצה הם המקום שבו באגי הנחה, גבול וקלט ריק אוהבים להתחבא." },
      { en: "Lines 22-24 and 27-29: In a real project these checks become unittest or pytest tests that run on every change. The habit matters more than the framework: behavior pinned down before refactoring.", he: "שורות 22 עד 24 ו־27 עד 29: בפרויקט אמיתי הבדיקות האלה הופכות לבדיקות unittest או pytest שרצות בכל שינוי. ההרגל חשוב יותר מה-framework: התנהגות מקובעת לפני refactoring." },
      { en: "Lines 38-42: traceback.format_exc() captures the full traceback as text, and its last line is the error type and message. In a real crash you read that line first, then walk up the frames to your code.", he: "שורות 38 עד 42: הפונקציה traceback.format_exc() לוכדת את ה-traceback המלא כטקסט, והשורה האחרונה שלו היא סוג השגיאה וההודעה. בקריסה אמיתית קוראים את השורה הזו קודם, ואז מטפסים במסגרות אל הקוד שלכם." },
      { en: "Lines 47-56: The halving loop keeps a known-good and a known-bad boundary and tests the middle. Three tests pinpoint the first broken version out of eight, where linear checking could need seven.", he: "שורות 47 עד 56: לולאת החצייה מחזיקה גבול ידוע כתקין וגבול ידוע כשבוּר ובודקת את האמצע. שלוש בדיקות מאתרות את הגרסה השבורה הראשונה מתוך שמונה, היכן שבדיקה לינארית הייתה עלולה להזדקק לשבע." },
      { en: "Lines 45-56: The same halving works on data and code: disable half the pipeline, feed half the input, comment out half the suspects, and let each result shrink the search.", he: "שורות 45 עד 56: אותה חצייה עובדת על נתונים וקוד: השביתו חצי מהצינור, הזינו חצי מהקלט, סמנו כהערה חצי מהחשודים, ותנו לכל תוצאה לכווץ את החיפוש." }
    ]
  }
];

import type { PythonLesson } from "./learning";

export const pythonAdvancedLessons: PythonLesson[] = [
  {
    id: "py-adv-descriptors",
    title: { en: "Descriptors: __get__, __set__, __set_name__", he: "Descriptors: __get__, __set__, __set_name__" },
    level: "expert",
    description: {
      en: "A descriptor is an object placed on a class that intercepts attribute access on instances through __get__ and __set__, and __set_name__ tells it the attribute name it was assigned to. Use descriptors to build reusable validation, lazy loading or unit conversion once, instead of repeating property boilerplate in every class; property, classmethod and staticmethod are all descriptors under the hood. The classic trap is storing the value on the descriptor itself, which shares it across all instances, so store per-instance data in the instance __dict__ instead.",
      he: "Descriptor הוא אובייקט שיושב על המחלקה ומיירט גישה למאפיינים של מופעים דרך __get__ ו-__set__, ו-__set_name__ מודיע לו לאיזה שם מאפיין הוא שויך. משתמשים ב-descriptors כדי לבנות פעם אחת ולידציה, טעינה עצלה או המרת יחידות לשימוש חוזר, במקום לחזור על קוד property בכל מחלקה; גם property, classmethod ו-staticmethod הם descriptors מתחת למכסה המנוע. המלכודת הקלאסית היא לשמור את הערך על ה-descriptor עצמו, מה שמשתף אותו בין כל המופעים, ולכן שומרים נתונים לכל מופע ב-__dict__ של המופע."
    },
    code: `class Positive:
    def __set_name__(self, owner, name):
        self.name = name

    def __get__(self, obj, objtype=None):
        if obj is None:            # accessed on the class
            return self
        return obj.__dict__[self.name]

    def __set__(self, obj, value):
        if value <= 0:
            raise ValueError(f"{self.name} must be positive")
        obj.__dict__[self.name] = value  # per instance, not shared

class Product:
    price = Positive()
    stock = Positive()

    def __init__(self, price, stock):
        self.price = price
        self.stock = stock

p = Product(25, 3)
print(p.price, p.stock)
try:
    p.stock = 0
except ValueError as e:
    print(e)
print(type(Product.price).__name__)`,
    output: `25 3
stock must be positive
Positive`,
    steps: [
      { en: "Lines 2-3 and 15-17: When the class Product is created, Python calls Positive.__set_name__ once for price and once for stock, so each descriptor instance learns which attribute name it guards. That is why the error message can say stock and not just value.", he: "שורות 2 עד 3 ו־15 עד 17: כשהמחלקה Product נוצרת, Python קורא ל-Positive.__set_name__ פעם אחת עבור price ופעם אחת עבור stock, כך שכל מופע descriptor לומד על איזה שם מאפיין הוא שומר. לכן הודעת השגיאה יכולה לומר stock ולא סתם value." },
      { en: "Lines 10 and 19-21: In __init__, the line self.price = price does not write into the instance directly. Because Positive defines __set__, Python routes the assignment to Positive.__set__ with the product object and the value.", he: "שורות 10 ו־19 עד 21: ב-__init__, השורה self.price = price לא כותבת ישירות למופע. מכיוון ש-Positive מגדיר __set__, Python מנתב את ההשמה ל-Positive.__set__ עם אובייקט המוצר והערך." },
      { en: "Lines 10-12: __set__ first validates: a value of zero or less raises ValueError before anything is stored, so an invalid price can never enter the object. Validation at assignment time means every later read can trust the data.", he: "שורות 10 עד 12: המתודה __set__ קודם מאמתת: ערך אפס או פחות זורק ValueError לפני שמשהו נשמר, כך שמחיר לא תקין לעולם לא נכנס לאובייקט. ולידציה בזמן ההשמה פירושה שכל קריאה מאוחרת יכולה לסמוך על הנתונים." },
      { en: "Lines 13 and 16-17: The value is stored in obj.__dict__[self.name], the instance dictionary, under the attribute name. If it were stored on self (the descriptor), all products would share one price, because there is only one descriptor object per class attribute.", he: "שורות 13 ו־16 עד 17: הערך נשמר ב-obj.__dict__[self.name], המילון של המופע, תחת שם המאפיין. אילו נשמר על self (ה-descriptor), כל המוצרים היו משתפים מחיר אחד, כי יש רק אובייקט descriptor אחד לכל מאפיין מחלקה." },
      { en: "Lines 5-8, 24 and 29: Reading p.price calls __get__, which looks the name up in the instance __dict__ and returns it. Reading Product.price instead passes obj=None, and the code returns the descriptor itself, which is why the last line prints Positive.", he: "שורות 5 עד 8, 24 ו־29: קריאת p.price קוראת ל-__get__, שמחפש את השם ב-__dict__ של המופע ומחזיר אותו. קריאת Product.price במקום זאת מעבירה obj=None, והקוד מחזיר את ה-descriptor עצמו, ולכן השורה האחרונה מדפיסה Positive." },
      { en: "Lines 10-13 and 25-28: The try block assigns p.stock = 0, __set__ raises, and the except prints the message. Notice the old stock value survives, because the raise happened before the store.", he: "שורות 10 עד 13 ו־25 עד 28: בלוק ה-try משים p.stock = 0, המתודה __set__ זורקת, וה-except מדפיס את ההודעה. שימו לב שערך ה-stock הישן שורד, כי הזריקה קרתה לפני השמירה." },
    ],
    exercise: {
      en: "Write a descriptor NonEmptyString that rejects empty or whitespace-only values, use it for a User name and city, and prove two users do not share values.",
      he: "כתבו descriptor בשם NonEmptyString שדוחה ערכים ריקים או כאלה שמכילים רק רווחים, השתמשו בו לשם ולעיר של User, והוכיחו ששני משתמשים לא משתפים ערכים."
    }
  },
  {
    id: "py-adv-metaclasses",
    title: { en: "Metaclasses and __init_subclass__", he: "Metaclasses ו-__init_subclass__" },
    level: "expert",
    description: {
      en: "A metaclass is the class of a class: it runs when the class is created, so it can validate, register or rewrite classes before any instance exists. For most registration and validation jobs __init_subclass__ on a base class is simpler and enough, and a full metaclass is worth it only when you must control class creation itself, like ORMs and frameworks do. The trap is cleverness that nobody on the team can debug, plus metaclass conflicts when combining bases with different metaclasses.",
      he: "Metaclass הוא המחלקה של מחלקה: הוא רץ כשהמחלקה נוצרת, ולכן יכול לאמת, לרשום או לשכתב מחלקות לפני שקיים בכלל מופע. לרוב משימות הרישום והוולידציה מספיק __init_subclass__ על מחלקת בסיס, והוא פשוט יותר, ו-metaclass מלא שווה את זה רק כשצריך לשלוט ביצירת המחלקה עצמה, כמו ש-ORM ופריימוורקים עושים. המלכודת היא חוכמה שאף אחד בצוות לא יכול לדבג, וגם קונפליקטים של metaclass כשמשלבים מחלקות בסיס עם metaclass שונה."
    },
    code: `class Plugin:
    registry = {}

    def __init_subclass__(cls, *, kind=None, **kwargs):
        super().__init_subclass__(**kwargs)
        if kind:
            Plugin.registry[kind] = cls

class EmailPlugin(Plugin, kind="email"):
    pass

class SmsPlugin(Plugin, kind="sms"):
    pass

class StrictMeta(type):
    def __new__(mcls, name, bases, namespace):
        if name != "Service" and "run" not in namespace:
            raise TypeError(f"{name} must define run()")
        return super().__new__(mcls, name, bases, namespace)

class Service(metaclass=StrictMeta):
    pass

class Backup(Service):
    def run(self):
        return "backup done"

print(sorted(Plugin.registry))
print(Plugin.registry["email"].__name__)
print(Backup().run())
try:
    class Broken(Service):
        pass
except TypeError as e:
    print(e)`,
    output: `['email', 'sms']
EmailPlugin
backup done
Broken must define run()`,
    steps: [
      { en: "Lines 4-7 and 9: Plugin defines __init_subclass__, a hook Python runs automatically whenever a subclass of Plugin is defined. The kind keyword in class EmailPlugin(Plugin, kind=\"email\") is passed straight into that hook.", he: "שורות 4 עד 7 ו־9: המחלקה Plugin מגדירה __init_subclass__, וו ש-Python מריץ אוטומטית בכל פעם שמוגדרת תת-מחלקה של Plugin. מילת המפתח kind בשורה class EmailPlugin(Plugin, kind=\"email\") עוברת ישירות לוו הזה." },
      { en: "Lines 6-7, 9 and 12: Inside the hook, cls is the new subclass itself, so Plugin.registry[kind] = cls registers the class object, not an instance. Registration happens at import time, before any code creates a plugin.", he: "שורות 6 עד 7, 9 ו־12: בתוך הוו, cls היא תת-המחלקה החדשה עצמה, ולכן Plugin.registry[kind] = cls רושם את אובייקט המחלקה, לא מופע. הרישום קורה בזמן הייבוא, לפני ששום קוד יוצר plugin." },
      { en: "Lines 15-19: StrictMeta inherits from type, which makes it a metaclass: the class that creates other classes. Its __new__ receives the name, base classes and namespace (the body) of every class being created with it.", he: "שורות 15 עד 19: המחלקה StrictMeta יורשת מ-type, מה שהופך אותה ל-metaclass: המחלקה שיוצרת מחלקות אחרות. המתודה __new__ שלה מקבלת את השם, מחלקות הבסיס וה-namespace (גוף המחלקה) של כל מחלקה שנוצרת איתה." },
      { en: "Lines 17-18: The check name != \"Service\" lets the base class itself exist without run, but every subclass must contain run in its own namespace. Checking the namespace, not inherited attributes, forces each subclass to define its own.", he: "שורות 17 עד 18: הבדיקה name != \"Service\" מאפשרת למחלקת הבסיס עצמה להתקיים בלי run, אבל כל תת-מחלקה חייבת להכיל run ב-namespace שלה. בדיקת ה-namespace, ולא מאפיינים בירושה, מכריחה כל תת-מחלקה להגדיר משלה." },
      { en: "Lines 24-26 and 30: Backup defines run, so class creation succeeds and Backup().run() works normally. The metaclass only intervened at definition time and adds no runtime cost to method calls.", he: "שורות 24 עד 26 ו־30: המחלקה Backup מגדירה run, אז יצירת המחלקה מצליחה ו-Backup().run() עובד רגיל. ה-metaclass התערב רק בזמן ההגדרה ולא מוסיף עלות זמן ריצה לקריאות מתודה." },
      { en: "Lines 16-18 and 31-35: Defining Broken inside try triggers StrictMeta.__new__, which raises TypeError before the class object even exists. That is the power and the danger: errors appear at import, far from where the class would be used.", he: "שורות 16 עד 18 ו־31 עד 35: הגדרת Broken בתוך try מפעילה את StrictMeta.__new__, שזורק TypeError עוד לפני שאובייקט המחלקה קיים. זה הכוח וגם הסכנה: שגיאות מופיעות בייבוא, רחוק מהמקום שבו המחלקה הייתה בשימוש." },
    ],
    exercise: {
      en: "Build a Command base class that auto-registers subclasses by a name keyword, then write a small dispatcher that runs a command by name and rejects duplicates.",
      he: "בנו מחלקת בסיס Command שרושמת אוטומטית תת-מחלקות לפי מילת מפתח name, ואז כתבו dispatcher קטן שמריץ פקודה לפי שם ודוחה כפילויות."
    }
  },
  {
    id: "py-adv-protocols-abc",
    title: { en: "Protocols, ABCs and structural duck typing", he: "פרוטוקולים, ABC ו-duck typing מבני" },
    level: "advanced",
    description: {
      en: "An ABC with abstract methods forces subclasses to implement an interface and refuses to instantiate incomplete classes, which suits a hierarchy you own. A typing Protocol describes the shape you need, so any object with matching methods fits without inheriting anything, which is duck typing made explicit and checkable by type checkers. The trap is runtime_checkable: isinstance against a protocol only checks that methods exist, not their signatures or behavior.",
      he: "מחלקת ABC עם מתודות מופשטות מכריחה תת-מחלקות לממש ממשק ומסרבת ליצור מופע ממחלקה לא שלמה, וזה מתאים להיררכיה שבבעלותכם. פרוטוקול של typing מתאר את הצורה שאתם צריכים, כך שכל אובייקט עם מתודות מתאימות נכנס בלי לרשת כלום, וזה duck typing שהופך למפורש וניתן לבדיקה על ידי בודקי טיפוסים. המלכודת היא runtime_checkable: בדיקת isinstance מול פרוטוקול בודקת רק שהמתודות קיימות, לא את החתימות או ההתנהגות שלהן."
    },
    code: `from abc import ABC, abstractmethod
from typing import Protocol, runtime_checkable

class Storage(ABC):
    @abstractmethod
    def save(self, key, value):
        ...

class MemoryStorage(Storage):  # implements save, so it can be instantiated
    def __init__(self):
        self.data = {}

    def save(self, key, value):
        self.data[key] = value
        return len(self.data)

@runtime_checkable
class Closeable(Protocol):
    def close(self) -> str:
        ...

class FileLike:          # no inheritance at all
    def close(self):
        return "closed"

store = MemoryStorage()
print(store.save("user", "admin"))
print(store.data)
print(isinstance(FileLike(), Closeable))  # shape matches, no inheritance
try:
    Storage()
except TypeError:
    print("Storage cannot be instantiated")`,
    output: `1
{'user': 'admin'}
True
Storage cannot be instantiated`,
    steps: [
      { en: "Lines 4-7: Storage inherits from ABC and marks save with @abstractmethod. That combination tells Python: this class is a contract, and any subclass that does not implement save cannot be instantiated either.", he: "שורות 4 עד 7: המחלקה Storage יורשת מ-ABC ומסמנת את save עם @abstractmethod. השילוב אומר ל-Python: המחלקה הזו היא חוזה, וכל תת-מחלקה שלא מממשת את save לא יכולה להפוך למופע גם היא." },
      { en: "Lines 9-15 and 26-27: MemoryStorage implements save, storing into a plain dict and returning the new size. Because it fulfills the contract, MemoryStorage() works, and store.save(\"user\", \"admin\") returns 1, the number of keys.", he: "שורות 9 עד 15 ו־26 עד 27: המחלקה MemoryStorage מממשת את save, שומרת במילון רגיל ומחזירה את הגודל החדש. מכיוון שהיא מקיימת את החוזה, MemoryStorage() עובד, ו-store.save(\"user\", \"admin\") מחזיר 1, מספר המפתחות." },
      { en: "Lines 17-20: Closeable is a Protocol: it only describes a shape, a close method returning str. The @runtime_checkable decorator allows isinstance checks against it, which protocols normally forbid.", he: "שורות 17 עד 20: המחלקה Closeable היא Protocol: היא רק מתארת צורה, מתודת close שמחזירה str. הדקורטור @runtime_checkable מאפשר בדיקות isinstance מולה, מה שפרוטוקולים בדרך כלל אוסרים." },
      { en: "Lines 22-24 and 29: FileLike inherits from nothing, yet isinstance(FileLike(), Closeable) is True because it has a close method. That is structural typing: what matters is the shape, not the family tree.", he: "שורות 22 עד 24 ו־29: המחלקה FileLike לא יורשת מכלום, ובכל זאת isinstance(FileLike(), Closeable) הוא True כי יש לה מתודת close. זה טיפוס מבני: מה שחשוב הוא הצורה, לא עץ המשפחה." },
      { en: "Lines 19 and 29: The runtime check only verifies that close exists, not that it takes no arguments or returns str. A type checker like mypy verifies the full signature statically, which is where protocols earn their keep.", he: "שורות 19 ו־29: בדיקת זמן הריצה מאמתת רק ש-close קיימת, לא שהיא לא מקבלת ארגומנטים או מחזירה str. בודק טיפוסים כמו mypy מאמת את החתימה המלאה באופן סטטי, ושם הפרוטוקולים מרוויחים את לחמם." },
      { en: "Lines 5-6 and 30-33: Finally, Storage() raises TypeError because abstract methods remain unimplemented. The error happens at construction, catching the mistake immediately instead of later when save is called.", he: "שורות 5 עד 6 ו־30 עד 33: לבסוף, Storage() זורק TypeError כי נשארו מתודות מופשטות לא ממומשות. השגיאה קורית בבנייה, ותופסת את הטעות מיד במקום מאוחר יותר כשקוראים ל-save." },
    ],
    exercise: {
      en: "Define a Protocol Drawable with a draw() method, pass three unrelated classes that satisfy it into one render_all function, and annotate it so a type checker would catch a missing draw.",
      he: "הגדירו פרוטוקול Drawable עם מתודת draw(), העבירו שלוש מחלקות לא קשורות שמקיימות אותו לפונקציית render_all אחת, וסמנו טיפוסים כך שבודק טיפוסים יתפוס draw חסר."
    }
  },
  {
    id: "py-adv-typing-advanced",
    title: { en: "Advanced typing: Protocol, TypedDict, Literal, overload, Generic", he: "Typing מתקדם: Protocol, TypedDict, Literal, overload, Generic" },
    level: "expert",
    description: {
      en: "TypedDict gives dictionaries a checked shape, Literal restricts a value to exact options, overload declares several call signatures for one function, and TypeVar with Generic makes containers and functions reusable without losing type information. Reach for these when plain annotations stop catching real bugs, especially at API boundaries where data arrives as dicts and strings. The trap is believing annotations run at runtime: they do not validate anything by themselves, so untrusted input still needs real validation code.",
      he: "TypedDict נותן למילונים צורה בדוקה, Literal מגביל ערך לאפשרויות מדויקות, overload מצהיר על כמה חתימות קריאה לפונקציה אחת, ו-TypeVar עם Generic הופך מכולות ופונקציות לשימוש חוזר בלי לאבד מידע טיפוסים. פונים לכלים האלה כשהערות טיפוס רגילות מפסיקות לתפוס באגים אמיתיים, במיוחד בגבולות API שבהם נתונים מגיעים כמילונים ומחרוזות. המלכודת היא להאמין שהערות טיפוס רצות בזמן ריצה: הן לא מאמתות כלום בעצמן, ולכן קלט לא אמין עדיין צריך קוד ולידציה אמיתי."
    },
    code: `from types import SimpleNamespace
from typing import Generic, Literal, Protocol, TypedDict, TypeVar, overload

T = TypeVar("T")

class Box(Generic[T]):  # Box[int] and Box[str] stay distinct for checkers
    def __init__(self, value: T):
        self.value = value

class User(TypedDict):
    name: str
    role: Literal["admin", "viewer"]

class Named(Protocol):
    name: str

def greet(item: Named) -> str:
    return f"hello {item.name}"

@overload  # checker-only declarations, never run
def parse(value: str) -> int: ...
@overload
def parse(value: int) -> str: ...
def parse(value):
    return int(value) if isinstance(value, str) else str(value)

user: User = {"name": "Noa", "role": "admin"}
print(user)
print(Box(42).value, Box("py").value)
print(parse("7"), parse(7), type(parse(7)).__name__)
print(greet(SimpleNamespace(name="Noa")))`,
    output: `{'name': 'Noa', 'role': 'admin'}
42 py
7 7 str
hello Noa`,
    steps: [
      { en: "Lines 4, 6-8 and 29: T = TypeVar(\"T\") declares a placeholder type. Box(Generic[T]) means a Box remembers what it holds: Box(42) is a Box[int] and Box(\"py\") is a Box[str], so a checker knows .value is int in one and str in the other.", he: "שורות 4, 6 עד 8 ו־29: השורה T = TypeVar(\"T\") מצהירה על טיפוס מציין מקום. הביטוי Box(Generic[T]) אומר ש-Box זוכר מה הוא מחזיק: Box(42) הוא Box[int] ו-Box(\"py\") הוא Box[str], כך שבודק יודע ש-.value הוא int באחד ו-str בשני." },
      { en: "Lines 10-12 and 27: User is a TypedDict, so the dict must have exactly a name of type str and a role that is one of the two Literal values. Writing role: \"superuser\" would be flagged by a checker even though Python runs it happily.", he: "שורות 10 עד 12 ו־27: המחלקה User היא TypedDict, אז למילון חייבים להיות בדיוק name מטיפוס str ו-role שהוא אחד משני ערכי ה-Literal. כתיבת role: \"superuser\" תסומן על ידי בודק למרות ש-Python מריץ את זה בשמחה." },
      { en: "Lines 14-18 and 31: Named is a Protocol requiring a name attribute. greet accepts anything with a name, including SimpleNamespace(name=\"Noa\"), which was never designed to inherit from anything.", he: "שורות 14 עד 18 ו־31: המחלקה Named היא Protocol שדורש מאפיין name. הפונקציה greet מקבלת כל דבר עם name, כולל SimpleNamespace(name=\"Noa\"), שמעולם לא תוכנן לרשת ממשהו." },
      { en: "Lines 20-23: The two @overload lines are declarations for the type checker only; they have no bodies and never run. They say: str in gives int out, int in gives str out, so callers get precise return types.", he: "שורות 20 עד 23: שתי שורות ה-@overload הן הצהרות לבודק הטיפוסים בלבד; אין להן גוף והן לעולם לא רצות. הן אומרות: str נכנס נותן int יוצא, int נכנס נותן str יוצא, כך שקוראים מקבלים טיפוסי החזרה מדויקים." },
      { en: "Lines 24-25 and 30: The real parse below the overloads is the only implementation that runs. isinstance decides the direction at runtime, converting \"7\" to 7 and 7 to \"7\", which the print confirms with type(parse(7)).__name__.", he: "שורות 24 עד 25 ו־30: הפונקציה parse האמיתית מתחת ל-overloads היא המימוש היחיד שרץ. הבדיקה isinstance מחליטה את הכיוון בזמן ריצה, ממירה \"7\" ל-7 ו-7 ל-\"7\", מה שההדפסה מאשרת עם type(parse(7)).__name__." },
      { en: "Lines 1-31: Nothing here validates data at runtime: annotations are erased in practice. If user came from JSON over the network, you would still need real checks, or a library like pydantic that turns annotations into validation.", he: "שורות 1 עד 31: שום דבר כאן לא מאמת נתונים בזמן ריצה: הערות הטיפוס נמחקות בפועל. אם user הגיע מ-JSON ברשת, עדיין הייתם צריכים בדיקות אמיתיות, או ספרייה כמו pydantic שהופכת הערות טיפוס לוולידציה." },
    ],
    exercise: {
      en: "Model an API response as a TypedDict with a Literal status, write a Generic first_or_none function, and add an overload so get_setting returns str or int depending on the key type.",
      he: "מדלו תגובת API כ-TypedDict עם status מסוג Literal, כתבו פונקציית first_or_none גנרית, והוסיפו overload כך ש-get_setting מחזירה str או int לפי טיפוס המפתח."
    }
  },
  {
    id: "py-adv-metaprogramming",
    title: { en: "Metaprogramming: __getattr__, __getattribute__, vars and dir", he: "מטא-תכנות: __getattr__, __getattribute__, vars ו-dir" },
    level: "expert",
    description: {
      en: "__getattribute__ runs on every attribute access, while __getattr__ runs only when normal lookup fails, which makes it perfect for proxies, config objects and lazy attributes backed by a dict. vars() shows the real __dict__ and dir() shows what completion and help will offer, so override __dir__ when dynamic attributes should be discoverable. The trap is recursion: touching self.something inside __getattribute__ before it exists loops forever, so go through super() or object.__getattribute__ carefully.",
      he: "המתודה __getattribute__ רצה בכל גישה למאפיין, בעוד __getattr__ רצה רק כשחיפוש רגיל נכשל, וזה הופך אותה למושלמת ל-proxy, לאובייקטי config ולמאפיינים עצלים שמגובים במילון. הפונקציה vars() מראה את ה-__dict__ האמיתי ו-dir() מראה מה השלמה אוטומטית ועזרה יציעו, ולכן דורסים את __dir__ כשמאפיינים דינמיים צריכים להיות ניתנים לגילוי. המלכודת היא רקורסיה: נגיעה ב-self.something בתוך __getattribute__ לפני שהוא קיים נכנסת ללולאה אינסופית, ולכן עוברים דרך super() או object.__getattribute__ בזהירות."
    },
    code: `class Config:
    def __init__(self):
        super().__setattr__("_data", {"host": "localhost", "port": 8000})

    def __getattribute__(self, name):
        if name == "version":          # virtual attribute
            return "1.0"
        return super().__getattribute__(name)

    def __getattr__(self, name):       # only when lookup fails
        try:
            return self._data[name]
        except KeyError:
            raise AttributeError(name) from None

    def __setattr__(self, name, value):
        self._data[name] = value

    def __dir__(self):
        return sorted(set(super().__dir__()) | set(self._data))

c = Config()
c.debug = True
print(c.host, c.port, c.debug, c.version)
print(vars(c))
print(hasattr(c, "missing"))
print([n for n in dir(c) if not n.startswith("_")])`,
    output: `localhost 8000 True 1.0
{'_data': {'host': 'localhost', 'port': 8000, 'debug': True}}
False
['debug', 'host', 'port']`,
    steps: [
      { en: "Lines 2-3: __init__ stores the real data in a dict called _data, using super().__setattr__ to bypass the class's own __setattr__. Without that bypass, even creating _data would try to write into _data, which does not exist yet.", he: "שורות 2 עד 3: המתודה __init__ שומרת את הנתונים האמיתיים במילון בשם _data, בעזרת super().__setattr__ כדי לעקוף את __setattr__ של המחלקה עצמה. בלי העקיפה, אפילו יצירת _data הייתה מנסה לכתוב לתוך _data, שעדיין לא קיים." },
      { en: "Lines 5-8 and 24: __getattribute__ runs on every single attribute access, including c.host and even c._data. Here it intercepts only the name version and returns a virtual value that is stored nowhere; everything else delegates to super().", he: "שורות 5 עד 8 ו־24: המתודה __getattribute__ רצה בכל גישה למאפיין, כולל c.host ואפילו c._data. כאן היא מיירטת רק את השם version ומחזירה ערך וירטואלי שלא שמור בשום מקום; כל השאר מואצל ל-super()." },
      { en: "Lines 10-12 and 24: When normal lookup fails, for example c.host is not a real attribute, Python falls back to __getattr__. It looks the name up in _data, turning dict keys into attribute access.", he: "שורות 10 עד 12 ו־24: כשחיפוש רגיל נכשל, למשל c.host אינו מאפיין אמיתי, Python נופל חזרה ל-__getattr__. היא מחפשת את השם ב-_data, והופכת מפתחות מילון לגישה כמאפיין." },
      { en: "Lines 13-14 and 26: If the key is missing too, __getattr__ raises AttributeError, which is the signal Python expects. That is why hasattr(c, \"missing\") cleanly returns False instead of crashing with KeyError.", he: "שורות 13 עד 14 ו־26: אם גם המפתח חסר, __getattr__ זורקת AttributeError, האות ש-Python מצפה לו. לכן hasattr(c, \"missing\") מחזיר False בצורה נקייה במקום לקרוס עם KeyError." },
      { en: "Lines 16-17, 23 and 25: __setattr__ redirects every assignment like c.debug = True into the _data dict. That is why vars(c), which shows the real __dict__, contains only _data with debug inside it.", he: "שורות 16 עד 17, 23 ו־25: המתודה __setattr__ מנתבת כל השמה כמו c.debug = True לתוך מילון _data. לכן vars(c), שמראה את ה-__dict__ האמיתי, מכיל רק את _data עם debug בתוכו." },
      { en: "Lines 19-20 and 27: __dir__ merges the normal attribute names with the dict keys, so tab completion and dir(c) reveal host, port and debug even though they are not real attributes. Discoverability is part of a good dynamic API.", he: "שורות 19 עד 20 ו־27: המתודה __dir__ ממזגת את שמות המאפיינים הרגילים עם מפתחות המילון, כך שהשלמה אוטומטית ו-dir(c) חושפים את host, port ו-debug למרות שאינם מאפיינים אמיתיים. יכולת גילוי היא חלק מ-API דינמי טוב." },
    ],
    exercise: {
      en: "Write a LazyProxy that loads its real object on first attribute access via __getattr__, forwards calls, and prints a message exactly once when loading happens.",
      he: "כתבו LazyProxy שטוען את האובייקט האמיתי שלו בגישה הראשונה למאפיין דרך __getattr__, מעביר קריאות הלאה, ומדפיס הודעה בדיוק פעם אחת כשהטעינה קורית."
    }
  },
  {
    id: "py-adv-memory-gc",
    title: { en: "Memory and GC: refcounting, gc, weakref, __slots__", he: "זיכרון ו-GC: ספירת הפניות, gc, weakref, __slots__" },
    level: "expert",
    description: {
      en: "CPython frees most objects by reference counting the moment the last reference drops, and a cyclic garbage collector in the gc module cleans up reference cycles that refcounting alone cannot. weakref lets you observe or cache objects without keeping them alive, and __slots__ removes the per-instance __dict__, saving memory when you create huge numbers of small objects. The traps are cycles with __del__, weakrefs to slotted classes without a __weakref__ slot, and assuming __slots__ helps when you only have a handful of instances.",
      he: "CPython משחרר את רוב האובייקטים בספירת הפניות ברגע שההפניה האחרונה נופלת, ואוסף זבל מחזורי במודול gc מנקה מעגלי הפניות שספירת הפניות לבדה לא יכולה. weakref מאפשר לצפות באובייקטים או לשמור אותם במטמון בלי להחזיק אותם בחיים, ו-__slots__ מסיר את ה-__dict__ של כל מופע וחוסך זיכרון כשמייצרים כמויות עצומות של אובייקטים קטנים. המלכודות הן מעגלים עם __del__, הפניות חלשות למחלקות עם slots בלי slot בשם __weakref__, וההנחה ש-__slots__ עוזר כשיש רק קומץ מופעים."
    },
    code: `import gc
import sys
import weakref

class Node:
    __slots__ = ("name", "next", "__weakref__")

    def __init__(self, name):
        self.name = name
        self.next = None

a = Node("a")
b = Node("b")
a.next = b
b.next = a                 # a reference cycle
ref = weakref.ref(a)

print("has __dict__:", hasattr(a, "__dict__"))
try:
    a.extra = 1
except AttributeError:
    print("slots reject new attributes")

data = []
before = sys.getrefcount(data)
alias = data
print("refcount delta:", sys.getrefcount(data) - before)

gc.disable()
del a, b
print("cycle alive before gc:", ref() is not None)
gc.collect()
print("cycle alive after gc:", ref() is not None)
gc.enable()`,
    output: `has __dict__: False
slots reject new attributes
refcount delta: 1
cycle alive before gc: True
cycle alive after gc: False`,
    steps: [
      { en: "Lines 6 and 19-22: __slots__ = (\"name\", \"next\", \"__weakref__\") tells Python to reserve fixed slots instead of a per-instance __dict__. That saves memory per object, and as a side effect a.extra = 1 raises AttributeError because there is nowhere to put it.", he: "שורות 6 ו־19 עד 22: השורה __slots__ = (\"name\", \"next\", \"__weakref__\") אומרת ל-Python לשמור מקומות קבועים במקום __dict__ לכל מופע. זה חוסך זיכרון לכל אובייקט, ותופעת לוואי היא ש-a.extra = 1 זורק AttributeError כי אין איפה לשים אותו." },
      { en: "Lines 6 and 16: The __weakref__ entry in slots is what allows weakref.ref(a) to work at all. A weak reference observes the object without increasing its reference count, so it never keeps the object alive by itself.", he: "שורות 6 ו־16: הרשומה __weakref__ ב-slots היא מה שמאפשר ל-weakref.ref(a) לעבוד בכלל. הפניה חלשה צופה באובייקט בלי להגדיל את ספירת ההפניות שלו, אז היא לעולם לא מחזיקה את האובייקט בחיים בעצמה." },
      { en: "Lines 14-15: a.next = b and b.next = a create a cycle: each node references the other. Reference counting alone can never free them, because each count stays above zero even after you delete your variables.", he: "שורות 14 עד 15: השורות a.next = b ו-b.next = a יוצרות מעגל: כל צומת מפנה לשני. ספירת הפניות לבדה לעולם לא יכולה לשחרר אותם, כי כל ספירה נשארת מעל אפס גם אחרי שמוחקים את המשתנים שלכם." },
      { en: "Lines 24-27: sys.getrefcount(data) shows the count including the temporary reference from the call itself. Assigning alias = data adds exactly one reference, so the delta printed is 1. Deleting alias would drop it back.", he: "שורות 24 עד 27: הפונקציה sys.getrefcount(data) מראה את הספירה כולל ההפניה הזמנית מהקריאה עצמה. ההשמה alias = data מוסיפה בדיוק הפניה אחת, ולכן ההפרש המודפס הוא 1. מחיקת alias הייתה מורידה אותו חזרה." },
      { en: "Lines 29-31: With gc.disable() and del a, b, the cycle is still alive: ref() returns the object. This proves refcounting did not free it and nothing else ran to clean up.", he: "שורות 29 עד 31: עם gc.disable() ו-del a, b, המעגל עדיין חי: ref() מחזיר את האובייקט. זה מוכיח שספירת ההפניות לא שחררה אותו ושום דבר אחר לא רץ כדי לנקות." },
      { en: "Lines 32-33: gc.collect() runs the cyclic collector, which finds objects reachable only from each other and frees them. After it, ref() returns None. In normal code the collector runs automatically; disabling it is only for this demonstration.", he: "שורות 32 עד 33: הפונקציה gc.collect() מריצה את האוסף המחזורי, שמוצא אובייקטים שנגישים רק זה מזה ומשחרר אותם. אחריה, ref() מחזיר None. בקוד רגיל האוסף רץ אוטומטית; ביטולו הוא רק להדגמה הזו." },
    ],
    exercise: {
      en: "Build a cache that stores values through weakref so entries vanish when the object dies, then compare memory of 100000 slotted objects against regular ones with tracemalloc or sys.getsizeof.",
      he: "בנו מטמון ששומר ערכים דרך weakref כך שרשומות נעלמות כשהאובייקט מת, ואז השוו זיכרון של 100000 אובייקטים עם slots מול אובייקטים רגילים בעזרת tracemalloc או sys.getsizeof."
    }
  },
  {
    id: "py-adv-concurrency-models",
    title: { en: "Concurrency models: GIL, threads vs processes vs asyncio", he: "מודלי מקביליות: GIL, threads מול processes מול asyncio" },
    level: "advanced",
    description: {
      en: "The GIL lets only one thread run Python bytecode at a time, so threads shine for IO-bound waiting, processes give true CPU parallelism at the cost of pickling and startup, and asyncio multiplexes huge numbers of IO tasks on one thread with explicit await points. Choose by bottleneck: waiting on network or disk means threads or asyncio, crunching numbers means processes or native extensions. The trap is reaching for threads to speed up CPU work and getting slower code plus race conditions, or blocking the event loop with one synchronous call.",
      he: "ה-GIL מאפשר רק ל-thread אחד להריץ bytecode של Python בכל רגע, ולכן threads מצטיינים בהמתנה לקלט ופלט, processes נותנים מקביליות CPU אמיתית במחיר של pickling והפעלה, ו-asyncio מרבב כמויות עצומות של משימות קלט ופלט על thread אחד עם נקודות await מפורשות. בוחרים לפי צוואר הבקבוק: המתנה לרשת או לדיסק פירושה threads או asyncio, וחישובים כבדים פירושם processes או הרחבות native. המלכודת היא לפנות ל-threads כדי להאיץ עבודת CPU ולקבל קוד איטי יותר ועוד race conditions, או לחסום את לולאת האירועים בקריאה סינכרונית אחת."
    },
    code: `import asyncio
from concurrent.futures import ProcessPoolExecutor, ThreadPoolExecutor

def square(n):            # CPU-bound: wants its own process
    return n * n

def fetch(n):             # IO-bound stand-in: threads are fine
    return n * 10

async def afetch(n):      # IO-bound: asyncio, one thread
    await asyncio.sleep(0)
    return n * 10

async def main():
    return await asyncio.gather(*(afetch(n) for n in range(4)))

if __name__ == "__main__":
    with ThreadPoolExecutor(max_workers=4) as pool:
        print("threads:  ", list(pool.map(fetch, range(4))))
    with ProcessPoolExecutor(max_workers=2) as pool:
        print("processes:", list(pool.map(square, range(4))))
    print("asyncio:  ", asyncio.run(main()))`,
    output: `threads:   [0, 10, 20, 30]
processes: [0, 1, 4, 9]
asyncio:   [0, 10, 20, 30]`,
    steps: [
      { en: "Lines 7-8 and 10-12: fetch and afetch both multiply by 10, but they model different work: fetch stands for blocking IO in a thread, afetch waits with await so the event loop can switch to another task meanwhile.", he: "שורות 7 עד 8 ו־10 עד 12: הפונקציות fetch ו-afetch שתיהן מכפילות ב-10, אבל הן מדמות עבודה שונה: fetch מייצגת קלט ופלט חוסם ב-thread, ו-afetch ממתינה עם await כדי שלולאת האירועים תוכל לעבור למשימה אחרת בינתיים." },
      { en: "Lines 18-19: ThreadPoolExecutor.map runs fetch across 4 threads and returns results in input order, not completion order. Threads help here because IO waits release the GIL, letting other threads progress.", he: "שורות 18 עד 19: המתודה ThreadPoolExecutor.map מריצה את fetch על פני 4 threads ומחזירה תוצאות בסדר הקלט, לא בסדר הסיום. Threads עוזרים כאן כי המתנה לקלט ופלט משחררת את ה-GIL ומאפשרת ל-threads אחרים להתקדם." },
      { en: "Lines 4-5 and 20-21: ProcessPoolExecutor starts separate Python processes, each with its own GIL, so square truly runs in parallel on multiple cores. The cost: arguments and results must be pickled and sent between processes.", he: "שורות 4 עד 5 ו־20 עד 21: המחלקה ProcessPoolExecutor מפעילה תהליכי Python נפרדים, כל אחד עם GIL משלו, כך ש-square באמת רץ במקביל על כמה ליבות. המחיר: ארגומנטים ותוצאות חייבים לעבור pickling ולהישלח בין תהליכים." },
      { en: "Lines 4-5: That pickling is why square is defined at module top level: worker processes import it by name. A lambda or a nested function would fail to pickle and raise an error.", he: "שורות 4 עד 5: ה-pickling הזה הוא הסיבה ש-square מוגדרת ברמת המודול העליונה: תהליכי העבודה מייבאים אותה לפי שם. פונקציית lambda או פונקציה מקוננת הייתה נכשלת ב-pickling וזורקת שגיאה." },
      { en: "Lines 17 and 20-21: The if __name__ == \"__main__\" guard matters with processes: on some platforms workers re-import the module, and without the guard they would start pools of their own, recursively.", he: "שורות 17 ו־20 עד 21: השומר if __name__ == \"__main__\" חשוב עם processes: בחלק מהפלטפורמות העובדים מייבאים מחדש את המודול, ובלי השומר הם היו מפעילים מאגרים משלהם, באופן רקורסיבי." },
      { en: "Lines 14-15 and 22: In main, asyncio.gather schedules all four afetch coroutines and awaits them together on one thread. asyncio.run creates the event loop, runs main to completion, and closes the loop.", he: "שורות 14 עד 15 ו־22: ב-main, הפונקציה asyncio.gather מתזמנת את ארבע קורוטינות ה-afetch וממתינה להן יחד על thread אחד. הפונקציה asyncio.run יוצרת את לולאת האירועים, מריצה את main עד הסוף, וסוגרת את הלולאה." },
    ],
    exercise: {
      en: "Time a CPU-bound loop and a sleep-based IO simulation under threads, processes and asyncio, then explain each result in one sentence using the GIL.",
      he: "מדדו זמן של לולאה כבדה ב-CPU ושל הדמיית קלט ופלט מבוססת sleep תחת threads, processes ו-asyncio, והסבירו כל תוצאה במשפט אחד בעזרת ה-GIL."
    }
  },
  {
    id: "py-adv-asyncio-advanced",
    title: { en: "Advanced asyncio: TaskGroup, timeout, cancellation, queues", he: "asyncio מתקדם: TaskGroup, timeout, ביטול ותורים" },
    level: "expert",
    description: {
      en: "TaskGroup gives structured concurrency: child tasks cannot outlive the block, and if one fails the siblings are cancelled and errors surface together. asyncio.timeout turns a deadline into cancellation, queues decouple producers from workers, and well-behaved code always re-raises CancelledError after cleanup. The trap is swallowing CancelledError or creating fire-and-forget tasks with create_task and never awaiting them, which hides exceptions and leaks work past shutdown.",
      he: "TaskGroup נותן מקביליות מובנית: משימות בנות לא יכולות לחיות מעבר לבלוק, ואם אחת נכשלת האחיות מבוטלות והשגיאות צפות יחד. הפונקציה asyncio.timeout הופכת דדליין לביטול, תורים מנתקים יצרנים מעובדים, וקוד מנומס תמיד מעלה מחדש CancelledError אחרי ניקוי. המלכודת היא לבלוע CancelledError או ליצור משימות שגר ושכח עם create_task ולא לחכות להן לעולם, מה שמסתיר חריגות ומשאיר עבודה דולפת אחרי כיבוי."
    },
    code: `import asyncio

async def worker(name, queue, results):
    while True:
        item = await queue.get()
        if item is None:
            queue.task_done()
            return
        await asyncio.sleep(0)      # let the other worker share
        results.append(f"{name}:{item}")
        queue.task_done()

async def slow():
    try:
        await asyncio.sleep(10)
    except asyncio.CancelledError:
        print("slow task cancelled, cleaning up")
        raise                       # never swallow cancellation

async def main():
    queue = asyncio.Queue()
    results = []
    for item in ["a", "b", None, None]:
        queue.put_nowait(item)
    async with asyncio.TaskGroup() as tg:
        tg.create_task(worker("w1", queue, results))
        tg.create_task(worker("w2", queue, results))
    print(results)
    try:
        async with asyncio.timeout(0.01):
            await slow()
    except TimeoutError:
        print("timed out")

asyncio.run(main())`,
    output: `['w1:a', 'w2:b']
slow task cancelled, cleaning up
timed out`,
    steps: [
      { en: "Lines 6-8 and 23-24: The queue is prefilled with two jobs and two None sentinels. A sentinel is a signal value: when a worker receives None it knows there is no more work and returns, instead of waiting forever.", he: "שורות 6 עד 8 ו־23 עד 24: התור ממולא מראש בשתי משימות ובשני ערכי None כזקיפים. זקיף הוא ערך איתות: כשעובד מקבל None הוא יודע שאין עוד עבודה וחוזר, במקום לחכות לנצח." },
      { en: "Lines 4-5, 7 and 11: Each worker loops on await queue.get(), which suspends that worker without blocking the thread until an item arrives. queue.task_done() reports completion, which queue.join() could wait on.", he: "שורות 4 עד 5, 7 ו־11: כל עובד מסתובב על await queue.get(), שמשהה את העובד הזה בלי לחסום את ה-thread עד שפריט מגיע. הפונקציה queue.task_done() מדווחת על סיום, שעליו queue.join() יכול לחכות." },
      { en: "Lines 9 and 25-28: await asyncio.sleep(0) inside the worker yields control to the event loop for one tick. Without it, the first worker could grab both jobs; with it, w1 takes a and w2 takes b, as the output shows.", he: "שורות 9 ו־25 עד 28: השורה await asyncio.sleep(0) בתוך העובד מוותרת על השליטה ללולאת האירועים לתקתוק אחד. בלעדיה, העובד הראשון היה יכול לתפוס את שתי המשימות; איתה, w1 לוקח את a ו-w2 את b, כפי שהפלט מראה." },
      { en: "Lines 25-27: async with asyncio.TaskGroup() starts both workers as tasks and waits for all of them at the end of the block. If one raised, the group would cancel the other and re-raise, so no task is ever left running unnoticed.", he: "שורות 25 עד 27: הבלוק async with asyncio.TaskGroup() מפעיל את שני העובדים כמשימות ומחכה לכולן בסוף הבלוק. אם אחת הייתה זורקת, הקבוצה הייתה מבטלת את השנייה וזורקת מחדש, כך ששום משימה לא נשארת רצה בלי שישימו לב." },
      { en: "Lines 15 and 29-33: asyncio.timeout(0.01) sets a deadline of 10 milliseconds around slow(), which sleeps 10 seconds. When the deadline passes, the loop cancels the task, injecting CancelledError at the await point.", he: "שורות 15 ו־29 עד 33: הפונקציה asyncio.timeout(0.01) קובעת דדליין של 10 מילישניות סביב slow(), שישנה 10 שניות. כשהדדליין עובר, הלולאה מבטלת את המשימה ומזריקה CancelledError בנקודת ה-await." },
      { en: "Lines 16-18 and 32-33: slow catches CancelledError only to print a cleanup message, then re-raises with a bare raise. Swallowing it would break the timeout, because timeout converts the cancellation into TimeoutError only if it propagates.", he: "שורות 16 עד 18 ו־32 עד 33: הפונקציה slow תופסת CancelledError רק כדי להדפיס הודעת ניקוי, ואז זורקת מחדש עם raise חשוף. בליעתה הייתה שוברת את ה-timeout, כי timeout ממיר את הביטול ל-TimeoutError רק אם הוא מתפשט הלאה." },
    ],
    exercise: {
      en: "Build a producer that enqueues 10 jobs and three workers under a TaskGroup, add a per-job timeout, and make one job fail so you can observe sibling cancellation.",
      he: "בנו יצרן שמכניס 10 משימות לתור ושלושה עובדים תחת TaskGroup, הוסיפו timeout לכל משימה, וגרמו למשימה אחת להיכשל כדי לצפות בביטול האחיות."
    }
  },
  {
    id: "py-adv-networking",
    title: { en: "Networking: sockets, HTTP clients and a tiny server", he: "רשתות: sockets, לקוחות HTTP ושרת קטן" },
    level: "advanced",
    description: {
      en: "Sockets are the raw byte pipes under everything, HTTP clients like urllib in the standard library or httpx outside it add requests, headers and JSON on top, and http.server lets you spin up a tiny real server for tests and learning. Always pass explicit timeouts, check status codes, and treat every byte from the network as untrusted input that needs validation. The trap is assuming one recv equals one message: TCP is a stream with no message boundaries, so protocols must frame their data with lengths or delimiters.",
      he: "Sockets הם צינורות הבייטים הגולמיים מתחת לכל דבר, לקוחות HTTP כמו urllib בספרייה הסטנדרטית או httpx מחוצה לה מוסיפים בקשות, כותרות ו-JSON מעליהם, ו-http.server מאפשר להרים שרת אמיתי קטן לבדיקות וללמידה. תמיד מעבירים timeout מפורש, בודקים קודי סטטוס, ומתייחסים לכל בייט מהרשת כקלט לא אמין שצריך ולידציה. המלכודת היא להניח ש-recv אחד שווה הודעה אחת: TCP הוא זרם בלי גבולות הודעות, ולכן פרוטוקולים חייבים למסגר נתונים עם אורכים או מפרידים."
    },
    code: `import json
import threading
import urllib.request
from http.server import BaseHTTPRequestHandler, HTTPServer

class Handler(BaseHTTPRequestHandler):
    def do_GET(self):
        body = json.dumps({"status": "ok", "path": self.path}).encode()
        self.send_response(200)
        self.send_header("Content-Type", "application/json")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def log_message(self, *args):
        pass

server = HTTPServer(("127.0.0.1", 0), Handler)  # port 0 = free port
threading.Thread(target=server.serve_forever, daemon=True).start()
try:
    url = f"http://127.0.0.1:{server.server_port}/health"
    with urllib.request.urlopen(url, timeout=5) as response:
        print(response.status)
        print(json.loads(response.read()))
    # httpx equivalent: httpx.get(url, timeout=5).json()
finally:
    server.shutdown()
    server.server_close()`,
    output: `200
{'status': 'ok', 'path': '/health'}`,
    steps: [
      { en: "Lines 6-8 and 21: Handler subclasses BaseHTTPRequestHandler and defines do_GET, so the server calls it for every GET request. self.path holds the requested path, here /health, and it is echoed back in the JSON.", he: "שורות 6 עד 8 ו־21: המחלקה Handler יורשת מ-BaseHTTPRequestHandler ומגדירה do_GET, אז השרת קורא לה על כל בקשת GET. המאפיין self.path מחזיק את הנתיב המבוקש, כאן /health, והוא מוחזר ב-JSON." },
      { en: "Lines 9-13: The response is built by hand: send_response(200) writes the status line, send_header adds Content-Type and Content-Length, end_headers finishes the header block, and wfile.write sends the body bytes.", he: "שורות 9 עד 13: התגובה נבנית ביד: send_response(200) כותב את שורת הסטטוס, send_header מוסיף Content-Type ו-Content-Length, הפונקציה end_headers מסיימת את בלוק הכותרות, ו-wfile.write שולח את בייטי הגוף." },
      { en: "Lines 8 and 11: Content-Length matters because HTTP needs to know where the body ends on a stream connection. json.dumps(...).encode() turns the dict into a JSON string and then into bytes, the only thing a socket can send.", he: "שורות 8 ו־11: הכותרת Content-Length חשובה כי HTTP צריך לדעת איפה הגוף מסתיים על חיבור זרם. הביטוי json.dumps(...).encode() הופך את המילון למחרוזת JSON ואז לבייטים, הדבר היחיד ש-socket יכול לשלוח." },
      { en: "Lines 18 and 21: HTTPServer((\"127.0.0.1\", 0), Handler) binds to localhost with port 0, meaning the operating system picks any free port. server.server_port then reveals the chosen port, avoiding clashes with other programs.", he: "שורות 18 ו־21: הקריאה HTTPServer((\"127.0.0.1\", 0), Handler) נקשרת ל-localhost עם פורט 0, כלומר מערכת ההפעלה בוחרת כל פורט פנוי. אחר כך server.server_port חושף את הפורט שנבחר, ומונע התנגשויות עם תוכניות אחרות." },
      { en: "Line 19: serve_forever runs in a daemon thread because it blocks: it loops accepting connections. daemon=True means the thread will not keep the process alive when the main code finishes.", he: "שורה 19: המתודה serve_forever רצה ב-thread מסוג daemon כי היא חוסמת: היא מסתובבת ומקבלת חיבורים. הערך daemon=True אומר שה-thread לא יחזיק את התהליך בחיים כשהקוד הראשי מסתיים." },
      { en: "Lines 21-24: urllib.request.urlopen performs a real HTTP request with an explicit timeout of 5 seconds, so a hung server cannot freeze the program forever. The with block closes the response, and json.loads parses the bytes back into a dict.", he: "שורות 21 עד 24: הפונקציה urllib.request.urlopen מבצעת בקשת HTTP אמיתית עם timeout מפורש של 5 שניות, כך ששרת תקוע לא יכול להקפיא את התוכנית לנצח. בלוק ה-with סוגר את התגובה, ו-json.loads מפענח את הבייטים חזרה למילון." },
      { en: "Lines 19 and 26-28: The finally block always runs server.shutdown() and server_close(), even if the request fails. shutdown stops the serve_forever loop from another thread, which is exactly why the server had to run in its own thread.", he: "שורות 19 ו־26 עד 28: בלוק ה-finally תמיד מריץ server.shutdown() ו-server_close(), גם אם הבקשה נכשלת. המתודה shutdown עוצרת את לולאת serve_forever מ-thread אחר, וזו בדיוק הסיבה שהשרת היה חייב לרוץ ב-thread משלו." },
    ],
    exercise: {
      en: "Extend the server with a POST /echo endpoint that returns the JSON it received, then call it with urllib and with a raw socket, framing the request by hand.",
      he: "הרחיבו את השרת עם נקודת POST /echo שמחזירה את ה-JSON שקיבלה, ואז קראו לה עם urllib ועם socket גולמי, עם מסגור הבקשה ביד."
    }
  },
  {
    id: "py-adv-profiling",
    title: { en: "Profiling and performance: cProfile, timeit, tracemalloc", he: "פרופיילינג וביצועים: cProfile, timeit, tracemalloc" },
    level: "advanced",
    description: {
      en: "Measure before optimizing: cProfile shows where time actually goes across functions, timeit benchmarks small snippets fairly, and tracemalloc tracks where memory is allocated. Optimize the hot spot the profiler names, then measure again to prove the change helped, because intuition about bottlenecks is usually wrong. The traps are microbenchmarks that ignore caching and real data sizes, and profiler overhead that distorts very fast functions.",
      he: "מודדים לפני שממטבים: cProfile מראה לאן הזמן באמת הולך בין פונקציות, timeit מודד קטעים קטנים בהגינות, ו-tracemalloc עוקב אחרי הקצאות זיכרון. ממטבים את הנקודה החמה שהפרופיילר מצביע עליה, ואז מודדים שוב כדי להוכיח שהשינוי עזר, כי אינטואיציה על צווארי בקבוק בדרך כלל טועה. המלכודות הן מיקרו-בנצ'מרקים שמתעלמים ממטמון ומגדלי נתונים אמיתיים, והתקורה של הפרופיילר שמעוותת פונקציות מהירות מאוד."
    },
    code: `import cProfile
import timeit
import tracemalloc

def total_squares(n):
    return sum(i * i for i in range(n))

def total_squares_loop(n):
    total = 0
    for i in range(n):
        total += i * i
    return total

print(total_squares(1000), total_squares_loop(1000))

profiler = cProfile.Profile()
profiler.enable()
total_squares(10000)
profiler.disable()
calls = {e.code.co_name: e.callcount for e in profiler.getstats()
         if hasattr(e.code, "co_name")}
print("profiled calls:", calls["total_squares"])

best = min(timeit.repeat(lambda: total_squares(1000), number=100, repeat=3))
print("timeit measured seconds > 0:", best > 0)  # print best locally

tracemalloc.start()
data = [i * i for i in range(10000)]
current, peak = tracemalloc.get_traced_memory()
tracemalloc.stop()
print("peak traced bytes > 0:", peak > 0, "items:", len(data))`,
    output: `332833500 332833500
profiled calls: 1
timeit measured seconds > 0: True
peak traced bytes > 0: True items: 10000`,
    steps: [
      { en: "Lines 5-6, 8-12 and 14: total_squares uses a generator expression inside sum, so values are produced one at a time and never stored. total_squares_loop does the same work with an explicit loop; both print the same result, which proves correctness before speed is discussed.", he: "שורות 5 עד 6, 8 עד 12 ו־14: הפונקציה total_squares משתמשת בביטוי גנרטור בתוך sum, כך שערכים נוצרים אחד אחד ולעולם לא נשמרים. הפונקציה total_squares_loop עושה את אותה עבודה בלולאה מפורשת; שתיהן מדפיסות את אותה תוצאה, מה שמוכיח נכונות לפני שמדברים על מהירות." },
      { en: "Lines 16-22: cProfile.Profile records every function call between enable() and disable(). getstats returns entries per function; the dict comprehension extracts call counts by function name, showing total_squares ran exactly once.", he: "שורות 16 עד 22: המחלקה cProfile.Profile מתעדת כל קריאת פונקציה בין enable() ל-disable(). המתודה getstats מחזירה רשומות לכל פונקציה; ה-comprehension של המילון מחלץ ספירות קריאות לפי שם פונקציה, ומראה ש-total_squares רצה בדיוק פעם אחת." },
      { en: "Lines 16-22: In a real profile you would sort by cumulative time to find the hot spot, the function where total time concentrates. Optimizing anything else first is guessing, and usually wasted effort.", he: "שורות 16 עד 22: בפרופיל אמיתי הייתם ממיינים לפי זמן מצטבר כדי למצוא את הנקודה החמה, הפונקציה שבה הזמן הכולל מתרכז. מיטוב של כל דבר אחר קודם הוא ניחוש, ובדרך כלל מאמץ מבוזבז." },
      { en: "Line 24: timeit.repeat runs the lambda 100 times per repeat, 3 repeats, and returns the total seconds for each. Taking min is deliberate: the fastest run is the one least disturbed by other programs on the machine.", he: "שורה 24: הפונקציה timeit.repeat מריצה את ה-lambda מאה פעמים בכל חזרה, 3 חזרות, ומחזירה את סך השניות של כל אחת. לקיחת min היא מכוונת: ההרצה המהירה ביותר היא זו שהכי פחות הופרעה על ידי תוכניות אחרות במחשב." },
      { en: "Lines 24-25: The code prints only whether the measured time is above zero, not the number itself, because timings differ on every machine. Printing raw seconds would make the lesson output unstable and unverifiable.", he: "שורות 24 עד 25: הקוד מדפיס רק אם הזמן הנמדד מעל אפס, לא את המספר עצמו, כי זמנים שונים בכל מחשב. הדפסת שניות גולמיות הייתה הופכת את פלט השיעור ללא יציב ולבלתי ניתן לאימות." },
      { en: "Lines 27-31: tracemalloc.start begins tracking allocations; get_traced_memory returns current and peak bytes. Building a list of 10000 squares allocates real memory, unlike the generator version, and peak captures the highest point.", he: "שורות 27 עד 31: הפונקציה tracemalloc.start מתחילה לעקוב אחרי הקצאות; get_traced_memory מחזירה בייטים נוכחיים ושיא. בניית רשימה של 10000 ריבועים מקצה זיכרון אמיתי, בניגוד לגרסת הגנרטור, והשיא תופס את הנקודה הגבוהה ביותר." },
    ],
    exercise: {
      en: "Profile a function that builds a big string with += in a loop versus join, use timeit to compare them at three sizes, and report which one wins and why.",
      he: "עשו פרופיילינג לפונקציה שבונה מחרוזת גדולה עם += בלולאה מול join, השתמשו ב-timeit להשוואה בשלושה גדלים, ודווחו מי מנצח ולמה."
    }
  },
  {
    id: "py-adv-testing-advanced",
    title: { en: "Advanced testing: fixtures, parametrize, mocking, property-based", he: "בדיקות מתקדמות: fixtures, parametrize, mocking ובדיקות מבוססות תכונות" },
    level: "advanced",
    description: {
      en: "Fixtures give tests clean setup and teardown, parametrize runs one test over many cases, mocking replaces slow or external collaborators, and property-based testing with hypothesis checks invariants over generated inputs instead of hand-picked examples. The runnable code below mirrors those pytest and hypothesis ideas with the standard library, so the patterns transfer directly. The traps are over-mocking until the test only verifies your mocks, and example-only tests that never touch empty, huge or negative inputs.",
      he: "Fixtures נותנים לבדיקות הכנה וניקוי נקיים, parametrize מריץ בדיקה אחת על מקרים רבים, mocking מחליף שותפים איטיים או חיצוניים, ובדיקות מבוססות תכונות עם hypothesis בודקות אינווריאנטים על קלטים מיוצרים במקום דוגמאות שנבחרו ביד. הקוד הרץ למטה משקף את רעיונות pytest ו-hypothesis בעזרת הספרייה הסטנדרטית, כך שהדפוסים עוברים ישירות. המלכודות הן mocking מוגזם עד שהבדיקה מאמתת רק את ה-mocks שלכם, ובדיקות דוגמאות בלבד שלעולם לא נוגעות בקלט ריק, ענק או שלילי."
    },
    code: `import random
from contextlib import contextmanager
from unittest.mock import Mock

@contextmanager
def user_db():                 # pytest fixture idea: setup + teardown
    db = {"u1": "Noa"}
    yield db
    db.clear()

cases = [(2, 3, 5), (0, 0, 0), (-1, 1, 0)]  # parametrize idea
for a, b, expected in cases:
    assert a + b == expected
print("parametrized cases passed:", len(cases))

with user_db() as db:
    print("fixture user:", db["u1"])

api = Mock()
api.fetch_user.return_value = {"id": 1, "name": "Noa"}
print(api.fetch_user(1))
api.fetch_user.assert_called_once_with(1)
print("mock call verified")

rng = random.Random(42)        # hypothesis idea: check an invariant
for _ in range(200):
    xs = [rng.randint(-50, 50) for _ in range(rng.randint(0, 20))]
    assert sorted(xs) == sorted(sorted(xs))
    assert len(sorted(xs)) == len(xs)
print("property checks passed: 200")
# In pytest: @pytest.fixture, @pytest.mark.parametrize
# In hypothesis: @given(st.lists(st.integers()))`,
    output: `parametrized cases passed: 3
fixture user: Noa
{'id': 1, 'name': 'Noa'}
mock call verified
property checks passed: 200`,
    steps: [
      { en: "Lines 5-9: user_db is a context manager built with @contextmanager: code before yield is setup, the yielded dict is the fixture value, and code after yield is teardown. pytest fixtures work the same way, with the test receiving the yielded value as an argument.", he: "שורות 5 עד 9: הפונקציה user_db היא מנהל הקשר שנבנה עם @contextmanager: קוד לפני yield הוא הכנה, המילון שנמסר הוא ערך ה-fixture, וקוד אחרי yield הוא ניקוי. Fixtures של pytest עובדים באותו אופן, כשהבדיקה מקבלת את הערך שנמסר כארגומנט." },
      { en: "Lines 11-14: The cases list mirrors parametrize: one assertion logic, several input and expected pairs, including zero and a negative. In pytest each pair becomes its own test, so a failure names the exact case.", he: "שורות 11 עד 14: רשימת cases משקפת את parametrize: לוגיקת טענה אחת, כמה זוגות קלט וציפייה, כולל אפס ושלילי. ב-pytest כל זוג הופך לבדיקה משלו, כך שכישלון מציין את המקרה המדויק." },
      { en: "Lines 9 and 16-17: with user_db() as db gives the test its data, and leaving the block clears the dict even if an assertion fails inside. Isolation means one test can never pollute the next through shared state.", he: "שורות 9 ו־16 עד 17: השורה with user_db() as db נותנת לבדיקה את הנתונים שלה, והיציאה מהבלוק מנקה את המילון גם אם טענה נכשלת בפנים. בידוד אומר שבדיקה אחת לעולם לא יכולה לזהם את הבאה דרך מצב משותף." },
      { en: "Lines 19-21: Mock() creates a fake api object where any attribute access returns another mock. Setting api.fetch_user.return_value programs the answer, so the test runs without network, database or waiting.", he: "שורות 19 עד 21: הקריאה Mock() יוצרת אובייקט api מזויף שבו כל גישה למאפיין מחזירה mock נוסף. הגדרת api.fetch_user.return_value מתכנתת את התשובה, כך שהבדיקה רצה בלי רשת, מסד נתונים או המתנה." },
      { en: "Line 22: assert_called_once_with(1) verifies the interaction, not just the result: the code under test must call fetch_user exactly once with that argument. Overusing this style is the trap; it locks tests to implementation details.", he: "שורה 22: הקריאה assert_called_once_with(1) מאמתת את האינטראקציה, לא רק את התוצאה: הקוד הנבדק חייב לקרוא ל-fetch_user בדיוק פעם אחת עם הארגומנט הזה. שימוש יתר בסגנון הזה הוא המלכודת; הוא נועל בדיקות לפרטי מימוש." },
      { en: "Lines 25-30: The property check generates 200 random lists with a fixed seed, so failures are reproducible. Instead of expected values, it asserts invariants: sorting twice equals sorting once, and sorting never changes the length.", he: "שורות 25 עד 30: בדיקת התכונות מייצרת 200 רשימות אקראיות עם זרע קבוע, כך שכישלונות ניתנים לשחזור. במקום ערכים צפויים, היא טוענת אינווריאנטים: מיון פעמיים שווה למיון פעם אחת, ומיון לעולם לא משנה את האורך." },
    ],
    exercise: {
      en: "Write pytest tests for a discount function using a fixture and parametrize, mock its payment gateway, and add a hypothesis property that the final price is never negative and never above the original.",
      he: "כתבו בדיקות pytest לפונקציית הנחה בעזרת fixture ו-parametrize, עשו mock לשער התשלום שלה, והוסיפו תכונת hypothesis שהמחיר הסופי לעולם לא שלילי ולעולם לא מעל המקורי."
    }
  },
  {
    id: "py-adv-security-packaging",
    title: { en: "Security and packaging: secrets, hashing, validation, pyproject", he: "אבטחה ואריזה: secrets, גיבוב, ולידציה ו-pyproject" },
    level: "advanced",
    description: {
      en: "Use the secrets module for tokens, salted slow hashes like pbkdf2 or argon2 for passwords, constant-time comparison for digests, and strict validation at every input boundary before data reaches your logic. Packaging lives in pyproject.toml, where project metadata and console entry points turn a folder of modules into an installable, publishable package. The traps are inventing your own crypto, using random or plain sha256 for passwords, and shipping a package whose entry point was never actually installed and run.",
      he: "משתמשים במודול secrets לטוקנים, בגיבובים איטיים עם מלח כמו pbkdf2 או argon2 לסיסמאות, בהשוואה בזמן קבוע לתקצירים, ובוולידציה קפדנית בכל גבול קלט לפני שהנתונים מגיעים ללוגיקה שלכם. האריזה חיה ב-pyproject.toml, שם מטא-נתוני הפרויקט ונקודות כניסה לקונסול הופכים תיקיית מודולים לחבילה שניתן להתקין ולפרסם. המלכודות הן להמציא קריפטוגרפיה משלכם, להשתמש ב-random או ב-sha256 רגיל לסיסמאות, ולשחרר חבילה שנקודת הכניסה שלה מעולם לא הותקנה והורצה באמת."
    },
    code: `import hashlib
import hmac
import secrets
import tomllib

def clean_username(raw):
    name = raw.strip().lower()
    if not name.isalnum() or not 3 <= len(name) <= 20:
        raise ValueError("invalid username")
    return name

print(clean_username("  Noa42 "))
print(hashlib.sha256(b"code-compass").hexdigest()[:16])

token = secrets.token_urlsafe(32)
print("token length:", len(token))

salt = secrets.token_bytes(16)
digest = hashlib.pbkdf2_hmac("sha256", b"correct horse", salt, 100_000)
again = hashlib.pbkdf2_hmac("sha256", b"correct horse", salt, 100_000)
print("digest bytes:", len(digest))
print("password verifies:", hmac.compare_digest(digest, again))

pyproject = """
[project]
name = "code-compass"
version = "1.0.0"

[project.scripts]
compass = "compass.cli:main"
"""
config = tomllib.loads(pyproject)
print(config["project"]["name"], config["project"]["version"])
print(config["project"]["scripts"])`,
    output: `noa42
b33e2606a2cbd454
token length: 43
digest bytes: 32
password verifies: True
code-compass 1.0.0
{'compass': 'compass.cli:main'}`,
    steps: [
      { en: "Lines 6-10 and 12: clean_username normalizes first with strip and lower, then validates: alphanumeric only, length between 3 and 20. Normalizing before validating means \"  Noa42 \" and \"noa42\" are the same user, and spaces or symbols are rejected outright.", he: "שורות 6 עד 10 ו־12: הפונקציה clean_username מנרמלת קודם עם strip ו-lower, ואז מאמתת: אלפאנומרי בלבד, אורך בין 3 ל-20. נרמול לפני ולידציה אומר ש-\"  Noa42 \" ו-\"noa42\" הם אותו משתמש, ורווחים או סמלים נדחים מיד." },
      { en: "Line 13: hashlib.sha256 of a fixed input always gives the same digest, shown truncated to 16 hex characters. That determinism is fine for checksums and fingerprints, but exactly wrong for passwords, where identical passwords must not look identical.", he: "שורה 13: הפונקציה hashlib.sha256 על קלט קבוע תמיד נותנת את אותו תקציר, המוצג חתוך ל-16 תווי hex. הדטרמיניזם הזה בסדר לסכומי ביקורת ולטביעות אצבע, אבל בדיוק לא נכון לסיסמאות, שם סיסמאות זהות אסור שייראו זהות." },
      { en: "Lines 15-16: secrets.token_urlsafe(32) draws 32 random bytes from the operating system cryptographic source and encodes them URL-safely, giving a 43 character token. The random module is predictable and must never be used for tokens or passwords.", he: "שורות 15 עד 16: הפונקציה secrets.token_urlsafe(32) שואבת 32 בייטים אקראיים ממקור ההצפנה של מערכת ההפעלה ומקודדת אותם בבטחה ל-URL, ונותנת טוקן של 43 תווים. המודול random צפוי ואסור להשתמש בו לטוקנים או סיסמאות." },
      { en: "Lines 18-19: For the password, secrets.token_bytes(16) creates a unique salt, and pbkdf2_hmac runs 100000 iterations of HMAC-SHA256. The salt defeats rainbow tables, and the iteration count makes each guess deliberately expensive for an attacker.", he: "שורות 18 עד 19: לסיסמה, secrets.token_bytes(16) יוצר מלח ייחודי, ו-pbkdf2_hmac מריץ 100000 איטרציות של HMAC-SHA256. המלח מביס טבלאות rainbow, ומספר האיטרציות הופך כל ניחוש ליקר במכוון עבור תוקף." },
      { en: "Lines 20 and 22: Verification recomputes the digest from the candidate password and the stored salt, then compares with hmac.compare_digest. That comparison takes constant time, so an attacker cannot learn how many leading bytes matched from response timing.", he: "שורות 20 ו־22: האימות מחשב מחדש את התקציר מהסיסמה המועמדת ומהמלח השמור, ואז משווה עם hmac.compare_digest. ההשוואה הזו לוקחת זמן קבוע, כך שתוקף לא יכול ללמוד מכמה בייטים מובילים התאימו לפי זמן התגובה." },
      { en: "Lines 24-34: tomllib.loads parses the pyproject text into nested dicts, the same structure build tools read. The [project.scripts] entry maps the command name compass to the function compass.cli:main, which becomes a real executable after pip install.", he: "שורות 24 עד 34: הפונקציה tomllib.loads מפענחת את טקסט ה-pyproject למילונים מקוננים, אותו מבנה שכלי בנייה קוראים. הרשומה [project.scripts] ממפה את שם הפקודה compass לפונקציה compass.cli:main, שהופכת לקובץ הרצה אמיתי אחרי pip install." },
    ],
    exercise: {
      en: "Write a pyproject.toml for a small CLI with an entry point, build and install it into a fresh virtualenv, and add input validation plus a secrets-based token check to its main command.",
      he: "כתבו pyproject.toml לכלי CLI קטן עם נקודת כניסה, בנו והתקינו אותו לתוך virtualenv חדש, והוסיפו ולידציית קלט ובדיקת טוקן מבוססת secrets לפקודה הראשית שלו."
    }
  }
];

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

class MemoryStorage(Storage):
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
print(isinstance(FileLike(), Closeable))
try:
    Storage()
except TypeError:
    print("Storage cannot be instantiated")`,
    output: `1
{'user': 'admin'}
True
Storage cannot be instantiated`,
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

class Box(Generic[T]):
    def __init__(self, value: T):
        self.value = value

class User(TypedDict):
    name: str
    role: Literal["admin", "viewer"]

class Named(Protocol):
    name: str

def greet(item: Named) -> str:
    return f"hello {item.name}"

@overload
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
    exercise: {
      en: "Write a pyproject.toml for a small CLI with an entry point, build and install it into a fresh virtualenv, and add input validation plus a secrets-based token check to its main command.",
      he: "כתבו pyproject.toml לכלי CLI קטן עם נקודת כניסה, בנו והתקינו אותו לתוך virtualenv חדש, והוסיפו ולידציית קלט ובדיקת טוקן מבוססת secrets לפקודה הראשית שלו."
    }
  }
];

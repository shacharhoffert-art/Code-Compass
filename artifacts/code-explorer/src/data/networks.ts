import type { TrackLesson } from "./track";

export const networksTrack: TrackLesson[] = [
  {
    id: "networks-how-internet-works",
    title: { en: "IP addresses, ports, client and server: reading a URL", he: "כתובות IP, פורטים, לקוח ושרת: קריאת URL" },
    level: "intermediate",
    description: {
      en: "What it is: the addressing system of a network. An IP address is a numeric address of a machine, for example 192.168.1.10. A port is a numbered door on that machine, so several services can live on one machine: 443 is the usual door for HTTPS (web pages over an encrypted connection) and 22 for SSH (remote terminal). The client is the side that starts the conversation, usually a browser or app; the server is the side that waits, listens on a port and answers. The same computer can be a client in one moment and a server in the next. Why it exists: without an address and a door, a message has nowhere to go, like a letter with no building and no apartment number. Without it / the normal way: people do not type IP addresses, they type a URL, a text address such as https://recipes.example.com:443/search?q=rice, so the browser must first split it into parts. How it works: (1) the scheme, https, says which protocol (set of speaking rules) to use and implies the default port; (2) the host, recipes.example.com, names the machine; (3) the port, 443, picks the service on that machine; (4) the path, /search, says what is wanted on that service; (5) the query, q=rice, adds extra details. Key terms before the code: a private IP works only inside a home or office network, a public IP is reachable across the internet, and 127.0.0.1, called loopback, always means this very computer. Use it when: debugging why a service does not answer, check host and port first, because the right machine with the wrong port is the right building with the wrong apartment door. Not when: do not hardcode a private IP into code that must run elsewhere, it will not be reachable there. In the code below: urlparse splits a URL into named parts, then ipaddress classifies three addresses.",
      he: "מה זה: מערכת הכתובות של רשת. כתובת IP היא כתובת מספרית של מכונה, למשל 192.168.1.10. פורט (port) הוא דלת ממוספרת על אותה מכונה, כך שכמה שירותים יכולים לחיות על מכונה אחת: 443 הוא הדלת הרגילה של HTTPS (דפי אינטרנט בחיבור מוצפן) ו-22 של SSH (טרמינל מרוחק). הלקוח (client) הוא הצד שמתחיל את השיחה, בדרך כלל דפדפן או אפליקציה; השרת (server) הוא הצד שמחכה, מאזין על פורט ועונה. אותו מחשב יכול להיות לקוח ברגע אחד ושרת ברגע הבא. למה זה קיים: בלי כתובת ובלי דלת, להודעה אין לאן ללכת, כמו מכתב בלי בניין ובלי מספר דירה. בלי זה / בדרך הרגילה: אנשים לא מקלידים כתובות IP, הם מקלידים URL, כתובת טקסט כמו https://recipes.example.com:443/search?q=rice, ולכן הדפדפן חייב קודם לפרק אותה לחלקים. איך זה עובד: (1) ה-scheme, כאן https, אומר באיזה פרוטוקול (מערכת כללי דיבור) להשתמש ומרמז על הפורט המוגדר כברירת מחדל; (2) ה-host, כאן recipes.example.com, נותן שם למכונה; (3) הפורט, 443, בוחר את השירות על אותה מכונה; (4) ה-path, כאן /search, אומר מה רוצים מהשירות; (5) ה-query, כאן q=rice, מוסיף פרטים נוספים. מושגים לפני הקוד: IP פרטי (private) עובד רק בתוך רשת ביתית או משרדית, IP ציבורי (public) נגיש מכל האינטרנט, ו-127.0.0.1, שנקרא loopback, תמיד אומר המחשב הזה עצמו. מתי כן: כשמדבגים למה שירות לא עונה, בודקים קודם host ופורט, כי המכונה הנכונה עם הפורט הלא נכון היא הבניין הנכון עם דלת הדירה הלא נכונה. מתי לא: לא מקבעים IP פרטי בקוד שצריך לרוץ במקום אחר, שם הוא לא יהיה נגיש. בקוד למטה: urlparse מפרק URL לחלקים עם שמות, ואז ipaddress מסווג שלוש כתובות."
    },
    language: "Python",
    code: `# What happens when you type an address in the browser?
from urllib.parse import urlparse
import ipaddress

url = "https://recipes.example.com:443/search?q=rice"
parts = urlparse(url)

# A URL is a set of instructions: scheme (how to talk), host (where),
# port (which door on that machine), path (what), query (extra details).
print("scheme:", parts.scheme)
print("host:", parts.hostname)
print("port:", parts.port)
print("path:", parts.path)
print("query:", parts.query)
print()

# An IP address identifies a machine. Private addresses work only inside
# a home or office network, public ones work across the whole internet,
# and 127.0.0.1 (loopback) always means 'this very computer'.
for address in ["192.168.1.10", "8.8.8.8", "127.0.0.1"]:
    ip = ipaddress.ip_address(address)
    if ip.is_loopback:
        kind = "loopback (this computer)"
    elif ip.is_private:
        kind = "private (local network only)"
    else:
        kind = "public (reachable on the internet)"
    print(address, "->", kind)`,
    output: `scheme: https
host: recipes.example.com
port: 443
path: /search
query: q=rice

192.168.1.10 -> private (local network only)
8.8.8.8 -> public (reachable on the internet)
127.0.0.1 -> loopback (this computer)`,
    exercise: {
      en: "Take three URLs you use every day and run them through urlparse. For each, write the scheme, host, port (or the default port when none is written: http 80, https 443) and path. Then classify your home computer address, 127.0.0.1 and one public address as private, loopback or public, and say who can reach each one.",
      he: "קחו שלוש כתובות URL שאתם משתמשים בהן כל יום והריצו אותן דרך urlparse. לכל אחת רשמו scheme, host, port (או ה-port המוגדר כברירת מחדל כשלא כתוב: http הוא 80, https הוא 443) ו-path. אחר כך סווגו את כתובת המחשב הביתי, את 127.0.0.1 וכתובת ציבורית אחת כ-private, loopback או public, ואמרו מי יכול להגיע לכל אחת."
    },
    steps: [
      { en: "Line 1: a comment, not code. It states the question the example answers: what an address typed in a browser actually contains. Next, the imports bring the two tools used below.", he: "שורה 1: הערה, לא קוד. היא מציגה את השאלה שהדוגמה עונה עליה: מה באמת מכילה כתובת שמקלידים בדפדפן. אחריה הייבואים מביאים את שני הכלים שישמשו בהמשך." },
      { en: "Line 2: imports urlparse from urllib.parse, a built-in function that splits a URL string into named parts. It is imported here because line 6 needs it; without it we would cut the string by hand and guess where the host ends.", he: "שורה 2: מייבאת את urlparse מתוך urllib.parse, פונקציה מובנית שמפצלת מחרוזת URL לחלקים עם שמות. היא מיובאת כאן כי שורה 6 צריכה אותה; בלעדיה היינו חותכים את המחרוזת ידנית ומנחשים איפה נגמר ה-host." },
      { en: "Line 3: imports ipaddress, a built-in module that parses an IP address and answers questions about it. Line 21 uses it, so it must be loaded before the loop runs.", he: "שורה 3: מייבאת את ipaddress, מודול מובנה שמפענח כתובת IP ועונה על שאלות לגביה. שורה 21 משתמשת בו, ולכן הוא חייב להיטען לפני שהלולאה רצה." },
      { en: "Line 5: stores one example URL in the variable url. Every part is written out on purpose, including port 443, so each printed line below has a visible source in this string.", he: "שורה 5: שומרת URL לדוגמה במשתנה url. כל חלק כתוב במפורש, כולל פורט 443, כך שלכל שורה מודפסת בהמשך יש מקור נראה במחרוזת הזו." },
      { en: "Line 6: calls urlparse(url) and stores the result in parts. The value passed in is the string from line 5; the value that comes out is an object whose attributes (scheme, hostname, port, path, query) lines 10 to 14 print one by one.", he: "שורה 6: קוראת ל-urlparse(url) ושומרת את התוצאה ב-parts. הערך שנכנס הוא המחרוזת משורה 5; הערך שיוצא הוא אובייקט שהמאפיינים שלו (scheme, hostname, port, path, query) מודפסים בשורות 10 עד 14 אחד אחד." },
      { en: "Lines 8-9: comments explaining the five parts before they are printed, so the output below is readable: scheme is how to talk, host is where, port is which door, path is what, query is extra details.", he: "שורות 8-9: הערות שמסבירות את חמשת החלקים לפני שהם מודפסים, כדי שהפלט למטה יהיה קריא: scheme הוא איך לדבר, host הוא לאן, port הוא איזו דלת, path הוא מה, query הוא פרטים נוספים." },
      { en: "Line 10: prints parts.scheme, the value https. This matters because the scheme also decides the default port when the URL omits it: http means 80, https means 443. Next line prints the host.", he: "שורה 10: מדפיסה את parts.scheme, הערך https. זה חשוב כי ה-scheme גם קובע את הפורט המוגדר כברירת מחדל כשה-URL משמיט אותו: http פירושו 80, https פירושו 443. השורה הבאה מדפיסה את ה-host." },
      { en: "Line 11: prints parts.hostname, recipes.example.com, lowercased and without the port. This is the only part that names a machine; it is what DNS (next lessons) will translate into an IP address.", he: "שורה 11: מדפיסה את parts.hostname, הערך recipes.example.com, באותיות קטנות ובלי הפורט. זה החלק היחיד שנותן שם למכונה; אותו DNS (בשיעורים הבאים) יתרגם לכתובת IP." },
      { en: "Line 12: prints parts.port, the number 443 read from the URL. If the URL had no port written, this would print None, and the browser would use the scheme default from line 10 instead.", he: "שורה 12: מדפיסה את parts.port, המספר 443 שנקרא מה-URL. אם ב-URL לא היה פורט כתוב, כאן היה מודפס None, והדפדפן היה משתמש בברירת המחדל של ה-scheme משורה 10." },
      { en: "Line 13: prints parts.path, /search. The path is not used to find the machine; it is sent to the server later, inside the request, to say which page or resource is wanted.", he: "שורה 13: מדפיסה את parts.path, הערך /search. ה-path לא משמש למציאת המכונה; הוא נשלח לשרת אחר כך, בתוך הבקשה, כדי לומר איזה דף או משאב רוצים." },
      { en: "Line 14: prints parts.query, q=rice, the extra details after the question mark, here the search word. Like the path, only the server sees it, never DNS. Line 15 prints an empty line to separate the two halves of the output.", he: "שורה 14: מדפיסה את parts.query, הערך q=rice, הפרטים הנוספים אחרי סימן השאלה, כאן מילת החיפוש. כמו ה-path, רק השרת רואה אותו, אף פעם לא DNS. שורה 15 מדפיסה שורה ריקה כדי להפריד בין שני חצאי הפלט." },
      { en: "Lines 17-19: comments defining the three kinds of IP address before the loop classifies them: private inside a local network, public across the internet, loopback meaning this computer.", he: "שורות 17-19: הערות שמגדירות את שלושת סוגי כתובות ה-IP לפני שהלולאה מסווגת אותן: private בתוך רשת מקומית, public בכל האינטרנט, loopback שפירושו המחשב הזה." },
      { en: "Line 20: starts a loop over three example addresses as strings. Each pass puts one string into address: first 192.168.1.10, then 8.8.8.8, then 127.0.0.1. The indented lines 21 to 28 run once per address.", he: "שורה 20: מתחילה לולאה על שלוש כתובות לדוגמה כמחרוזות. כל סיבוב שם מחרוזת אחת ב-address: קודם 192.168.1.10, אחר כך 8.8.8.8, אחר כך 127.0.0.1. השורות המוזחות 21 עד 28 רצות פעם אחת לכל כתובת." },
      { en: "Line 21: converts the string address into an IP object with ipaddress.ip_address(address) and stores it in ip. This conversion is why the next lines can ask is_loopback and is_private instead of checking text by hand, which is fragile.", he: "שורה 21: ממירה את המחרוזת address לאובייקט IP בעזרת ipaddress.ip_address(address) ושומרת אותו ב-ip. ההמרה הזו היא הסיבה שהשורות הבאות יכולות לשאול is_loopback ו-is_private במקום לבדוק טקסט ידנית, שזה שברירי." },
      { en: "Lines 22-23: if ip.is_loopback is true, kind becomes the loopback label. This check comes first on purpose: 127.0.0.1 is also technically private, and the more specific answer is the useful one when you run a local server.", he: "שורות 22-23: אם ip.is_loopback נכון, kind מקבל את תווית ה-loopback. הבדיקה הזו ראשונה בכוונה: 127.0.0.1 הוא טכנית גם private, והתשובה הספציפית יותר היא השימושית כשמריצים שרת מקומי." },
      { en: "Lines 24-25: elif means this runs only when line 22 was false. If ip.is_private is true, kind becomes the private label; this is the branch 192.168.1.10 takes.", he: "שורות 24-25: elif אומר שזה רץ רק כששורה 22 הייתה שקרית. אם ip.is_private נכון, kind מקבל את תווית ה-private; זה הענף ש-192.168.1.10 לוקחת." },
      { en: "Lines 26-27: else catches everything left, here 8.8.8.8, and labels it public. After exactly one of lines 23, 25 or 27, kind always holds one label, ready for the print.", he: "שורות 26-27: else תופס כל מה שנשאר, כאן 8.8.8.8, ומתייג אותו public. אחרי בדיוק אחת מהשורות 23, 25 או 27, ב-kind תמיד יש תווית אחת, מוכנה להדפסה." },
      { en: "Line 28: prints the original string, an arrow and the label, for example 192.168.1.10 -> private (local network only). Then the loop returns to line 20 for the next address, or ends after the third.", he: "שורה 28: מדפיסה את המחרוזת המקורית, חץ ותווית, למשל 192.168.1.10 -> private (local network only). אחר כך הלולאה חוזרת לשורה 20 לכתובת הבאה, או מסתיימת אחרי השלישית." },
      { en: "Lines 5-28, short trace: url enters urlparse at line 6 and comes out as parts; lines 10 to 14 print https, recipes.example.com, 443, /search, q=rice. Then the loop prints private for 192.168.1.10, public for 8.8.8.8 and loopback for 127.0.0.1, exactly the output below.", he: "שורות 5-28, מעקב קצר: url נכנס ל-urlparse בשורה 6 ויוצא כ-parts; שורות 10 עד 14 מדפיסות https, recipes.example.com, 443, /search, q=rice. אחר כך הלולאה מדפיסה private ל-192.168.1.10, public ל-8.8.8.8 ו-loopback ל-127.0.0.1, בדיוק הפלט למטה." },
    ]
  },
  {
    id: "networks-page-load-journey",
    title: { en: "The journey of one page load: DNS, TCP, TLS, HTTP", he: "המסע של טעינת דף אחד: DNS, TCP, TLS, HTTP" },
    level: "beginner",
    description: {
      en: "What it is: the ordered sequence of stages between typing an address and seeing a page. You already know the parts of a URL from the previous lesson: scheme, host, port, path, query. This lesson is about what the browser does with them, in which order. Why it exists: each stage solves one problem and the next stage depends on it, so knowing the order turns a vague site does not work into a precise question: which stage failed? Without it / the normal way: if you debug in random order, you can spend an hour checking page code while the name never even translated to an address. Key terms before the code, in order of first use: DNS is the system that translates a host name into an IP address; TCP is the protocol that opens a reliable connection to that IP and port and delivers data complete and in order; TLS is the encryption layer wrapped around that connection, and it is the S in HTTPS; HTTP is the request and response language spoken inside, for example GET /search?q=rice, where GET means read this; HTML is the page document the server sends back, and CSS, JS and images are extra files the browser then fetches the same way. How it works: (1) DNS translates the host name; (2) TCP connects to the IP and port; (3) TLS encrypts and checks the server identity; (4) the browser sends the HTTP request with path and query, which only the server sees; (5) the server replies. Use it when: any network failure, walk the stages from 1 upward and stop at the first failure. Not when: a page loads but looks wrong; then stages 1 to 4 worked and the problem is in the content, not the journey. In the code below: the five stages are built as strings from the host, port and request line, then printed in order.",
      he: "מה זה: רצף השלבים המסודר בין הקלדת כתובת לבין ראיית דף. את חלקי ה-URL כבר מכירים מהשיעור הקודם: scheme, host, port, path, query. השיעור הזה הוא על מה שהדפדפן עושה איתם, ובאיזה סדר. למה זה קיים: כל שלב פותר בעיה אחת והשלב הבא תלוי בו, ולכן הכרת הסדר הופכת אתר לא עובד מעורפל לשאלה מדויקת: איזה שלב נכשל? בלי זה / בדרך הרגילה: אם מדבגים בסדר אקראי, אפשר לבזבז שעה בבדיקת קוד הדף בזמן שהשם בכלל לא תורגם לכתובת. מושגים לפני הקוד, לפי סדר הופעה: DNS הוא המערכת שמתרגמת שם host לכתובת IP; TCP הוא הפרוטוקול שפותח חיבור אמין לאותו IP ופורט ומוסר נתונים שלמים ובסדר; TLS הוא שכבת ההצפנה שעוטפת את החיבור, והוא ה-S ב-HTTPS; HTTP הוא שפת הבקשה והתגובה שמדוברת בפנים, למשל GET /search?q=rice, כאשר GET פירושו קרא את זה; HTML הוא מסמך הדף שהשרת שולח בחזרה, ו-CSS, JS ותמונות הם קבצים נוספים שהדפדפן מביא אחר כך באותה דרך. איך זה עובד: (1) DNS מתרגם את שם ה-host; (2) TCP מתחבר ל-IP ולפורט; (3) TLS מצפין ובודק את זהות השרת; (4) הדפדפן שולח את בקשת ה-HTTP עם path ו-query, שרק השרת רואה; (5) השרת עונה. מתי כן: בכל כשל רשת, עוברים על השלבים מ-1 למעלה ועוצרים בכשל הראשון. מתי לא: דף נטען אבל נראה שגוי; אז שלבים 1 עד 4 עבדו והבעיה בתוכן, לא במסע. בקוד למטה: חמשת השלבים נבנים כמחרוזות מה-host, מהפורט ומשורת הבקשה, ומודפסים לפי הסדר."
    },
    language: "Python",
    code: `# The five stages between pressing Enter and seeing a page.
# Each stage must succeed before the next one can start.
url_host = "recipes.example.com"
url_port = 443
request_line = "GET /search?q=rice"

steps = [
    f"1. DNS turns {url_host} into an IP address",
    f"2. The browser opens a TCP connection to that IP, port {url_port}",
    "3. TLS encrypts the connection (that is the S in HTTPS)",
    f"4. The browser sends an HTTP request: {request_line}",
    "5. The server replies with HTML, then CSS, JS and images follow",
]
for step in steps:
    print(step)

print()
print("Debug in this order: name, connection, encryption, request, response.")
print("A failure in an early stage makes the later stages impossible.")`,
    output: `1. DNS turns recipes.example.com into an IP address
2. The browser opens a TCP connection to that IP, port 443
3. TLS encrypts the connection (that is the S in HTTPS)
4. The browser sends an HTTP request: GET /search?q=rice
5. The server replies with HTML, then CSS, JS and images follow

Debug in this order: name, connection, encryption, request, response.
A failure in an early stage makes the later stages impossible.`,
    exercise: {
      en: "A friend says a site does not load and the browser shows a certificate warning. Which stage failed, which stages already succeeded, and why does it make no sense to check the page HTML first? Then repeat for the error name not resolved.",
      he: "חבר אומר שאתר לא נטען והדפדפן מציג אזהרת תעודה. איזה שלב נכשל, אילו שלבים כבר הצליחו, ולמה אין טעם לבדוק קודם את ה-HTML של הדף? אחר כך חזרו על כך עבור השגיאה שהשם לא תורגם."
    },
    steps: [
      { en: "Lines 1-2: comments stating the idea: five stages, each must succeed before the next starts. That dependency is the whole lesson, so it is written before any code.", he: "שורות 1-2: הערות שמציגות את הרעיון: חמישה שלבים, כל אחד חייב להצליח לפני שהבא מתחיל. התלות הזו היא כל השיעור, ולכן היא כתובה לפני כל קוד." },
      { en: "Line 3: stores the host name from the previous lesson URL in url_host. Only the host goes to DNS in stage 1; the path and query are not part of this variable on purpose.", he: "שורה 3: שומרת את שם ה-host מה-URL של השיעור הקודם ב-url_host. רק ה-host הולך ל-DNS בשלב 1; ה-path וה-query לא חלק מהמשתנה הזה בכוונה." },
      { en: "Line 4: stores port 443, the HTTPS door, in url_port. Stage 2 will connect to the IP that DNS returns plus this port; an IP without a port is a building without an apartment.", he: "שורה 4: שומרת את פורט 443, דלת ה-HTTPS, ב-url_port. שלב 2 יתחבר ל-IP ש-DNS יחזיר בתוספת הפורט הזה; IP בלי פורט הוא בניין בלי דירה." },
      { en: "Line 5: stores the HTTP request line, GET /search?q=rice. GET is the method meaning read, /search is the path and q=rice is the query; this text is sent only in stage 4, inside the encrypted connection.", he: "שורה 5: שומרת את שורת בקשת ה-HTTP, הערך GET /search?q=rice. GET היא השיטה שפירושה קרא, /search הוא ה-path ו-q=rice הוא ה-query; הטקסט הזה נשלח רק בשלב 4, בתוך החיבור המוצפן." },
      { en: "Line 7: opens the list steps. A list keeps the stages in order, which is exactly the property being taught; lines 8 to 12 fill it, line 13 closes it.", he: "שורה 7: פותחת את הרשימה steps. רשימה שומרת את השלבים לפי סדר, וזו בדיוק התכונה הנלמדת; שורות 8 עד 12 ממלאות אותה, שורה 13 סוגרת אותה." },
      { en: "Line 8: stage 1 as an f-string: the value of url_host is inserted, producing 1. DNS turns recipes.example.com into an IP address. If this stage fails, there is no address to connect to at all.", he: "שורה 8: שלב 1 כ-f-string: הערך של url_host מוכנס פנימה, ומתקבל 1. DNS turns recipes.example.com into an IP address. אם השלב הזה נכשל, אין בכלל כתובת להתחבר אליה." },
      { en: "Line 9: stage 2 inserts url_port, producing the TCP connection line with port 443. TCP needs both values from before: the IP from stage 1 and this port.", he: "שורה 9: שלב 2 מכניס את url_port, ומייצר את שורת חיבור ה-TCP עם פורט 443. TCP צריך את שני הערכים מקודם: את ה-IP משלב 1 ואת הפורט הזה." },
      { en: "Line 10: stage 3, TLS encryption, a plain string because no variable is needed. It runs after TCP connects and before any HTTP text moves, so the request itself is already encrypted.", he: "שורה 10: שלב 3, הצפנת TLS, מחרוזת רגילה כי לא צריך משתנה. הוא רץ אחרי ש-TCP מתחבר ולפני שכל טקסט HTTP זז, כך שהבקשה עצמה כבר מוצפנת." },
      { en: "Line 11: stage 4 inserts request_line from line 5. Notice the path and query appear only here: DNS in stage 1 never saw them, only the server receives them now.", he: "שורה 11: שלב 4 מכניס את request_line משורה 5. שימו לב שה-path וה-query מופיעים רק כאן: DNS בשלב 1 אף פעם לא ראה אותם, רק השרת מקבל אותם עכשיו." },
      { en: "Line 12: stage 5, the server reply: HTML first, then the browser repeats the journey for CSS, JS and images. One page load is therefore many small journeys, not one.", he: "שורה 12: שלב 5, תגובת השרת: קודם HTML, אחר כך הדפדפן חוזר על המסע עבור CSS, JS ותמונות. טעינת דף אחת היא לכן הרבה מסעות קטנים, לא אחד." },
      { en: "Lines 14-15: the loop takes each string from steps in list order into step and prints it. Because the list order is the stage order, the output reads as the journey from 1 to 5.", he: "שורות 14-15: הלולאה לוקחת כל מחרוזת מ-steps לפי סדר הרשימה לתוך step ומדפיסה אותה. מכיוון שסדר הרשימה הוא סדר השלבים, הפלט נקרא כמסע מ-1 עד 5." },
      { en: "Line 17: prints an empty line, separating the journey from the debugging rule that follows, so the output has two readable blocks.", he: "שורה 17: מדפיסה שורה ריקה, שמפרידה בין המסע לבין כלל הדיבוג שאחריו, כך שבפלט יש שני בלוקים קריאים." },
      { en: "Line 18: prints the debugging order: name, connection, encryption, request, response. These five words are stages 1 to 5 in short form, the checklist to walk when a site fails.", he: "שורה 18: מדפיסה את סדר הדיבוג: שם, חיבור, הצפנה, בקשה, תגובה. חמש המילים האלה הן שלבים 1 עד 5 בקיצור, רשימת הבדיקה שעוברים עליה כשאתר נכשל." },
      { en: "Line 19: prints the dependency rule: an early failure makes later stages impossible. That is why you stop at the first failed stage instead of checking everything.", he: "שורה 19: מדפיסה את כלל התלות: כשל מוקדם הופך שלבים מאוחרים לבלתי אפשריים. לכן עוצרים בשלב הנכשל הראשון במקום לבדוק הכול." },
      { en: "Lines 3-15, short trace: url_host, url_port and request_line hold recipes.example.com, 443 and GET /search?q=rice; lines 8 to 12 build five strings with those values inserted; the loop prints them 1 to 5, then lines 18 to 19 print the debugging rule.", he: "שורות 3-15, מעקב קצר: url_host, url_port ו-request_line מחזיקים recipes.example.com, 443 ו-GET /search?q=rice; שורות 8 עד 12 בונות חמש מחרוזות עם הערכים האלה מוכנסים; הלולאה מדפיסה אותן מ-1 עד 5, ואז שורות 18 עד 19 מדפיסות את כלל הדיבוג." },
    ]
  },
  {
    id: "networks-dns",
    title: { en: "DNS records: A and CNAME, following an alias to an address", he: "רשומות DNS: A ו-CNAME, מעקב אחר כינוי עד כתובת" },
    level: "intermediate",
    description: {
      en: "What it is: DNS is the phone book of the internet. It translates names humans remember, like www.example.com, into the IP addresses machines actually connect to; this translation is called resolving a name, and the program that asks is called a resolver. Why it exists: IP addresses change when a server moves, but the name people type must keep working, so one layer must map stable names to current addresses. Without it / the normal way: everyone would memorize numbers, and every server move would break every bookmark and every hardcoded address at once. Key terms before the code: a record is one entry in the phone book. An A record maps a name directly to an IPv4 address (the four-number kind, like 203.0.113.10). A CNAME record maps a name to another name; that other name is an alias target, a nickname pointing at the real name, and it must be resolved again until an A record is found. A subdomain like api.example.com is simply a different name with its own record, possibly a different server. dig is a terminal tool that shows raw DNS records; socket.gethostbyname() is the Python way to ask the operating system resolver. How it works: (1) ask for the name; (2) if the answer is a CNAME, ask again for the target name; (3) repeat until an A record gives a numeric address; (4) connect to that address. Use it when: a name must survive server moves, point the A record at the new machine and keep the name; use a CNAME when several names should follow one main name automatically. Not when: do not put a CNAME where an address is required directly, and do not expect the path or query of a URL to matter here, DNS only knows the host name. In the code below: a dictionary simulates the records, and resolve() follows the alias chain with a loop, using documentation IP addresses so no real network is needed.",
      he: "מה זה: DNS הוא ספר הטלפונים של האינטרנט. הוא מתרגם שמות שבני אדם זוכרים, כמו www.example.com, לכתובות ה-IP שמכונות באמת מתחברות אליהן; התרגום הזה נקרא פתרון שם (resolving), והתוכנית ששואלת נקראת resolver. למה זה קיים: כתובות IP משתנות כששרת עובר מקום, אבל השם שאנשים מקלידים חייב להמשיך לעבוד, ולכן שכבה אחת חייבת למפות שמות יציבים לכתובות עדכניות. בלי זה / בדרך הרגילה: כולם היו משננים מספרים, וכל מעבר שרת היה שובר בבת אחת כל סימנייה וכל כתובת מקובעת בקוד. מושגים לפני הקוד: רשומה (record) היא שורה אחת בספר הטלפונים. רשומת A ממפה שם ישירות לכתובת IPv4 (הסוג עם ארבעה מספרים, כמו 203.0.113.10). רשומת CNAME ממפה שם לשם אחר; השם האחר הוא יעד כינוי (alias), כינוי שמצביע על השם האמיתי, וצריך לפתור אותו שוב עד שמוצאים רשומת A. תת-דומיין (subdomain) כמו api.example.com הוא פשוט שם אחר עם רשומה משלו, אולי שרת אחר. dig הוא כלי טרמינל שמציג רשומות DNS גולמיות; socket.gethostbyname() היא הדרך ב-Python לשאול את ה-resolver של מערכת ההפעלה. איך זה עובד: (1) שואלים על השם; (2) אם התשובה היא CNAME, שואלים שוב על שם היעד; (3) חוזרים עד שרשומת A נותנת כתובת מספרית; (4) מתחברים לאותה כתובת. מתי כן: כששם חייב לשרוד מעברי שרת, מכוונים את רשומת ה-A למכונה החדשה ושומרים על השם; משתמשים ב-CNAME כשכמה שמות צריכים לעקוב אוטומטית אחר שם ראשי אחד. מתי לא: לא שמים CNAME במקום שנדרשת כתובת ישירות, ולא מצפים שה-path או ה-query של URL ישנו כאן, DNS מכיר רק את שם ה-host. בקוד למטה: מילון מסמלץ את הרשומות, ו-resolve() עוקבת אחר שרשרת הכינויים בלולאה, עם כתובות IP של תיעוד כך שלא צריך רשת אמיתית."
    },
    language: "Python",
    code: `# A tiny simulated DNS: no real network, same logic.
# Real checks you can run yourself:
#   dig example.com A            (terminal: raw records)
#   dig www.example.com CNAME    (terminal: follow the alias)
#   socket.gethostbyname("example.com")   (Python: ask the OS resolver)

# name -> (record type, value)
# 203.0.113.x is a documentation range, reserved for examples like this.
RECORDS = {
    "www.example.com": ("CNAME", "example.com"),
    "example.com": ("A", "203.0.113.10"),
    "api.example.com": ("A", "203.0.113.11"),
}


def resolve(name):
    current = name
    while True:
        record_type, value = RECORDS[current]
        print(f"{current}: {record_type} -> {value}")
        if record_type == "A":
            return value
        current = value  # CNAME: an alias, so resolve the real name next


print("Following an alias to an address:")
ip = resolve("www.example.com")
print("final IP:", ip)
print()
print("A different subdomain is a different record:")
resolve("api.example.com")`,
    output: `Following an alias to an address:
www.example.com: CNAME -> example.com
example.com: A -> 203.0.113.10
final IP: 203.0.113.10

A different subdomain is a different record:
api.example.com: A -> 203.0.113.11`,
    exercise: {
      en: "Add a record blog.example.com as a CNAME to www.example.com and resolve it, counting the hops until the A record. Then run dig on a real domain you know and write its A record value; if dig shows a CNAME first, follow it by hand to the final address.",
      he: "הוסיפו רשומה blog.example.com כ-CNAME אל www.example.com ופתרו אותה, תוך ספירת הקפיצות עד רשומת ה-A. אחר כך הריצו dig על דומיין אמיתי שאתם מכירים וכתבו את ערך רשומת ה-A שלו; אם dig מציג קודם CNAME, עקבו אחריו ידנית עד הכתובת הסופית."
    },
    steps: [
      { en: "Lines 1-5: comments, not code. They name the real tools that do what the simulation does: dig in a terminal shows raw records, and socket.gethostbyname() in Python asks the operating system resolver. The simulation exists so the logic is visible without depending on the real network.", he: "שורות 1-5: הערות, לא קוד. הן נותנות שם לכלים האמיתיים שעושים מה שהסימולציה עושה: dig בטרמינל מציג רשומות גולמיות, ו-socket.gethostbyname() ב-Python שואל את ה-resolver של מערכת ההפעלה. הסימולציה קיימת כדי שהלוגיקה תיראה בלי תלות ברשת האמיתית." },
      { en: "Lines 7-8: comments defining the data shape used below: each name maps to a pair of record type and value, and 203.0.113.x is a documentation range, addresses reserved for examples that never belong to a real server.", he: "שורות 7-8: הערות שמגדירות את צורת הנתונים שבהמשך: כל שם ממופה לזוג של סוג רשומה וערך, ו-203.0.113.x הוא טווח תיעוד, כתובות שמורות לדוגמאות שלעולם לא שייכות לשרת אמיתי." },
      { en: "Line 9: opens the dictionary RECORDS, the simulated phone book. Lines 10 to 12 are its three entries, line 13 closes it. A dictionary fits because DNS lookup is exactly key to value: name in, record out.", he: "שורה 9: פותחת את המילון RECORDS, ספר הטלפונים המסומלץ. שורות 10 עד 12 הן שלוש הרשומות שלו, שורה 13 סוגרת אותו. מילון מתאים כי חיפוש DNS הוא בדיוק מפתח לערך: שם נכנס, רשומה יוצאת." },
      { en: "Line 10: www.example.com maps to a CNAME whose value is another name, example.com. There is no numeric address here yet, so resolving www must continue to the next name.", he: "שורה 10: www.example.com ממופה ל-CNAME שהערך שלו הוא שם אחר, example.com. עדיין אין כאן כתובת מספרית, ולכן פתרון www חייב להמשיך לשם הבא." },
      { en: "Line 11: example.com maps to an A record with the numeric address 203.0.113.10. This is the end of the chain that started at line 10: name, alias, address.", he: "שורה 11: example.com ממופה לרשומת A עם הכתובת המספרית 203.0.113.10. זה סוף השרשרת שהתחילה בשורה 10: שם, כינוי, כתובת." },
      { en: "Line 12: api.example.com has its own A record, 203.0.113.11, a different address from line 11. A subdomain is a separate name, so the API can live on a different machine from the website.", he: "שורה 12: ל-api.example.com יש רשומת A משלו, 203.0.113.11, כתובת שונה משורה 11. תת-דומיין הוא שם נפרד, ולכן ה-API יכול לחיות על מכונה שונה מהאתר." },
      { en: "Line 16: defines resolve(name), the function that turns one name into a final IP address. It is defined before it is called at lines 27 and 31, because Python needs the definition first.", he: "שורה 16: מגדירה את resolve(name), הפונקציה שהופכת שם אחד לכתובת IP סופית. היא מוגדרת לפני שהיא נקראת בשורות 27 ו-31, כי Python צריך את ההגדרה קודם." },
      { en: "Line 17: copies the requested name into current. Two variables are needed because name stays the original question, while current changes each hop along the alias chain.", he: "שורה 17: מעתיקה את השם המבוקש לתוך current. צריך שני משתנים כי name נשאר השאלה המקורית, בעוד current משתנה בכל קפיצה לאורך שרשרת הכינויים." },
      { en: "Line 18: starts an endless loop, while True, because we do not know in advance how many alias hops there will be. The loop ends only at the return on line 22, when an A record is found.", he: "שורה 18: מתחילה לולאה אינסופית, while True, כי לא יודעים מראש כמה קפיצות כינוי יהיו. הלולאה מסתיימת רק ב-return בשורה 22, כשנמצאת רשומת A." },
      { en: "Line 19: looks up RECORDS[current] and unpacks the pair into record_type and value. First pass: current is www.example.com, so record_type is CNAME and value is example.com.", he: "שורה 19: מחפשת את RECORDS[current] ומפרקת את הזוג לתוך record_type ו-value. סיבוב ראשון: current הוא www.example.com, ולכן record_type הוא CNAME ו-value הוא example.com." },
      { en: "Line 20: prints the hop just found, for example www.example.com: CNAME -> example.com. Printing each hop makes the chain visible; real resolvers do the same steps silently.", he: "שורה 20: מדפיסה את הקפיצה שזה עתה נמצאה, למשל www.example.com: CNAME -> example.com. הדפסת כל קפיצה הופכת את השרשרת לנראית; resolvers אמיתיים עושים את אותם צעדים בשקט." },
      { en: "Lines 21-22: if the record type is A, value is a numeric address, so return it and the function ends. This is the only exit from the loop; on the second pass value is 203.0.113.10.", he: "שורות 21-22: אם סוג הרשומה הוא A, הערך הוא כתובת מספרית, ולכן מחזירים אותו והפונקציה מסתיימת. זו היציאה היחידה מהלולאה; בסיבוב השני value הוא 203.0.113.10." },
      { en: "Line 23: reached only for a CNAME: current becomes value, the target name example.com, and the loop returns to line 19 to look that name up. Without this line the loop would ask about www forever.", he: "שורה 23: מגיעים אליה רק עבור CNAME: current הופך ל-value, שם היעד example.com, והלולאה חוזרת לשורה 19 כדי לחפש את השם הזה. בלי השורה הזו הלולאה הייתה שואלת על www לנצח." },
      { en: "Line 26: prints a heading so the first demonstration, following an alias, is separated in the output from the second one at line 31.", he: "שורה 26: מדפיסה כותרת כדי שההדגמה הראשונה, מעקב אחר כינוי, תופרד בפלט מהשנייה בשורה 31." },
      { en: "Line 27: calls resolve with www.example.com and stores the returned address in ip. During this call lines 20 prints two hops, then line 22 returns 203.0.113.10 into ip.", he: "שורה 27: קוראת ל-resolve עם www.example.com ושומרת את הכתובת המוחזרת ב-ip. במהלך הקריאה שורה 20 מדפיסה שתי קפיצות, ואז שורה 22 מחזירה 203.0.113.10 לתוך ip." },
      { en: "Line 28: prints final IP: 203.0.113.10, proving the caller received the numeric address, not the alias. This address is what a TCP connection would use next.", he: "שורה 28: מדפיסה final IP: 203.0.113.10, ומוכיחה שהקורא קיבל את הכתובת המספרית, לא את הכינוי. זו הכתובת שחיבור TCP ישתמש בה בהמשך." },
      { en: "Lines 29-30: an empty line and a heading introduce the second demonstration: a subdomain is a different record, not a variation of the first name.", he: "שורות 29-30: שורה ריקה וכותרת מציגות את ההדגמה השנייה: תת-דומיין הוא רשומה אחרת, לא וריאציה של השם הראשון." },
      { en: "Line 31: calls resolve with api.example.com and ignores the return value, because the printed hop is the point: one pass, A record immediately, 203.0.113.11, no alias chain.", he: "שורה 31: קוראת ל-resolve עם api.example.com ומתעלמת מהערך המוחזר, כי הקפיצה המודפסת היא הנקודה: סיבוב אחד, רשומת A מיד, 203.0.113.11, בלי שרשרת כינויים." },
      { en: "Lines 17-28, short trace: name and current start as www.example.com; pass one finds CNAME to example.com, line 23 sets current to example.com; pass two finds A 203.0.113.10, line 22 returns it; line 28 prints it as the final IP.", he: "שורות 17-28, מעקב קצר: name ו-current מתחילים כ-www.example.com; סיבוב אחד מוצא CNAME אל example.com, שורה 23 קובעת current ל-example.com; סיבוב שני מוצא A עם 203.0.113.10, שורה 22 מחזירה אותו; שורה 28 מדפיסה אותו כ-IP הסופי." },
    ]
  },
  {
    id: "networks-dns-cache-ttl",
    title: { en: "DNS caching and TTL: why changes take time to spread", he: "מטמון DNS ו-TTL: למה שינויים לוקחים זמן להתפשט" },
    level: "intermediate",
    description: {
      en: "What it is: caching means remembering an answer and reusing it instead of asking again. You know from the previous lesson that resolving a name can take several hops: CNAME alias, then A record with the address. This lesson adds the memory layer on top of that. Why it exists: asking DNS for every single page, image and API call would be slow and would overload DNS servers, so answers are reused for a while. Key terms before the code: a cache is the stored copy of past answers; a cache hit means the answer was found in the cache and no network query was needed; a cold cache is empty, a warm cache already holds answers; TTL, time to live, is the number of seconds a record may be reused before it must be asked again, and every DNS record carries one. How it works: (1) check the cache first; (2) if the name is there and still inside its TTL, return it immediately; (3) if not, resolve the chain as before and store the final address in the cache under the original name asked for; (4) after the TTL expires, the entry is dropped and the next lookup asks again. Without it / the normal way: no cache means a DNS round trip before almost every connection, slower pages and far more load. The trap: after you move a server and update DNS, visitors with a warm cache keep going to the old address until their TTL expires, so your test can hit the old machine while the code and the new record are both correct. Use it when: a long TTL for stable records that rarely change, fast and cheap; a short TTL, like 60 seconds, before and during a planned move, so changes spread quickly at the cost of more queries. Not when: do not blame your code for stale answers before checking whether a cache is still inside its TTL; dig shows what DNS says now, while your machine may still believe the cached answer. In the code below: the same records as before, each with a TTL, plus a cache dictionary checked before resolving.",
      he: "מה זה: מטמון (cache) פירושו לזכור תשובה ולהשתמש בה שוב במקום לשאול מחדש. מהשיעור הקודם יודעים שפתרון שם יכול לקחת כמה קפיצות: כינוי CNAME, ואז רשומת A עם הכתובת. השיעור הזה מוסיף את שכבת הזיכרון מעל זה. למה זה קיים: לשאול DNS על כל דף, תמונה וקריאת API יהיה איטי ויעמיס על שרתי DNS, ולכן תשובות מנוצלות שוב לזמן מה. מושגים לפני הקוד: מטמון הוא העותק השמור של תשובות עבר; פגיעת מטמון (cache hit) פירושה שהתשובה נמצאה במטמון ולא נדרשה שאילתת רשת; מטמון קר הוא ריק, מטמון חם כבר מחזיק תשובות; TTL, זמן חיים (time to live), הוא מספר השניות שמותר להשתמש ברשומה שוב לפני שחייבים לשאול מחדש, ולכל רשומת DNS יש אחד. איך זה עובד: (1) בודקים קודם את המטמון; (2) אם השם שם ועדיין בתוך ה-TTL שלו, מחזירים אותו מיד; (3) אם לא, פותרים את השרשרת כמו קודם ושומרים את הכתובת הסופית במטמון תחת השם המקורי שביקשו; (4) אחרי שה-TTL פג, הרשומה נמחקת והחיפוש הבא שואל מחדש. בלי זה / בדרך הרגילה: בלי מטמון יש סיבוב DNS לפני כמעט כל חיבור, דפים איטיים יותר והרבה יותר עומס. המלכודת: אחרי שמעבירים שרת ומעדכנים DNS, מבקרים עם מטמון חם ממשיכים לכתובת הישנה עד שה-TTL שלהם פג, ולכן הבדיקה שלכם יכולה לפגוע במכונה הישנה בזמן שהקוד והרשומה החדשה שניהם נכונים. מתי כן: TTL ארוך לרשומות יציבות שמשתנות לעיתים רחוקות, מהיר וזול; TTL קצר, כמו 60 שניות, לפני ובמהלך מעבר מתוכנן, כדי ששינויים יתפשטו מהר במחיר יותר שאילתות. מתי לא: לא מאשימים את הקוד בתשובות מיושנות לפני שבודקים אם מטמון עדיין בתוך ה-TTL שלו; dig מראה מה DNS אומר עכשיו, בעוד המכונה שלכם אולי עדיין מאמינה לתשובה מהמטמון. בקוד למטה: אותן רשומות כמו קודם, לכל אחת TTL, בתוספת מילון מטמון שנבדק לפני הפתרון."
    },
    language: "Python",
    code: `# Same simulated records as the previous lesson, now with a TTL
# (time to live, in seconds) and a cache that reuses fresh answers.
RECORDS = {
    "www.example.com": ("CNAME", "example.com", 300),
    "example.com": ("A", "203.0.113.10", 300),
    "api.example.com": ("A", "203.0.113.11", 60),
}
cache = {}


def resolve(name):
    # Cache first: inside the TTL, the answer is reused, no query.
    if name in cache:
        print(f"{name}: cache hit -> {cache[name]} (no network query)")
        return cache[name]
    current = name
    while True:
        record_type, value, ttl = RECORDS[current]
        print(f"{current}: {record_type} -> {value} (TTL {ttl}s)")
        if record_type == "A":
            cache[name] = value  # remember under the original name
            return value
        current = value


print("First lookup (cold cache):")
resolve("www.example.com")
print()
print("Second lookup (warm cache):")
resolve("www.example.com")
print()
print("A different subdomain is a different record:")
resolve("api.example.com")`,
    output: `First lookup (cold cache):
www.example.com: CNAME -> example.com (TTL 300s)
example.com: A -> 203.0.113.10 (TTL 300s)

Second lookup (warm cache):
www.example.com: cache hit -> 203.0.113.10 (no network query)

A different subdomain is a different record:
api.example.com: A -> 203.0.113.11 (TTL 60s)`,
    exercise: {
      en: "The api record has TTL 60 and the www chain TTL 300. You move both servers at noon. For each name, what is the longest time a visitor can still reach the old address, and why? Then write why lowering the TTL a day before a planned move is a standard trick.",
      he: "לרשומת api יש TTL של 60 ולשרשרת www יש TTL של 300. אתם מעבירים את שני השרתים בצהריים. לכל שם, מהו הזמן הארוך ביותר שמבקר עדיין יכול להגיע לכתובת הישנה, ולמה? אחר כך כתבו למה הורדת TTL יום לפני מעבר מתוכנן היא טריק סטנדרטי."
    },
    steps: [
      { en: "Lines 1-2: comments connecting this lesson to the previous one: same records, now each carries a TTL and a cache reuses fresh answers. Nothing here runs; it tells you what changed.", he: "שורות 1-2: הערות שמחברות את השיעור הזה לקודם: אותן רשומות, עכשיו לכל אחת יש TTL ומטמון שמשתמש שוב בתשובות טריות. שום דבר כאן לא רץ; זה אומר מה השתנה." },
      { en: "Line 3: opens RECORDS. Each value is now a triple instead of a pair: record type, value, TTL in seconds. Lines 4 to 6 are the entries, line 7 closes the dictionary.", he: "שורה 3: פותחת את RECORDS. כל ערך הוא עכשיו שלשה במקום זוג: סוג רשומה, ערך, TTL בשניות. שורות 4 עד 6 הן הרשומות, שורה 7 סוגרת את המילון." },
      { en: "Line 4: www.example.com is a CNAME to example.com with TTL 300, meaning this alias answer may be reused for 300 seconds, five minutes, before asking again.", he: "שורה 4: www.example.com הוא CNAME אל example.com עם TTL של 300, כלומר מותר להשתמש בתשובת הכינוי הזו שוב במשך 300 שניות, חמש דקות, לפני ששואלים מחדש." },
      { en: "Line 5: example.com is an A record, 203.0.113.10, also TTL 300. If this address changes, anyone who cached it can keep using the old one for up to five minutes.", he: "שורה 5: example.com הוא רשומת A, הערך 203.0.113.10, גם TTL של 300. אם הכתובת הזו משתנה, כל מי ששמר אותה במטמון יכול להמשיך להשתמש בישנה עד חמש דקות." },
      { en: "Line 6: api.example.com is an A record with TTL 60, only one minute. The shorter TTL means changes to the API address spread faster, at the cost of asking DNS more often.", he: "שורה 6: api.example.com הוא רשומת A עם TTL של 60, דקה אחת בלבד. ה-TTL הקצר יותר אומר ששינויים בכתובת ה-API מתפשטים מהר יותר, במחיר שאילת DNS לעיתים קרובות יותר." },
      { en: "Line 8: creates cache as an empty dictionary, the cold cache. Keys will be names asked for, values the final IP addresses; it fills up as resolve runs.", he: "שורה 8: יוצרת את cache כמילון ריק, המטמון הקר. המפתחות יהיו שמות שביקשו, הערכים כתובות ה-IP הסופיות; הוא מתמלא ככל ש-resolve רצה." },
      { en: "Line 11: defines resolve(name) again, now with the cache check added at its start. The chain-following part from the previous lesson is unchanged below.", he: "שורה 11: מגדירה שוב את resolve(name), עכשיו עם בדיקת המטמון בתחילתה. חלק מעקב השרשרת מהשיעור הקודם לא השתנה למטה." },
      { en: "Line 12: a comment stating the order: cache first. The order matters, because checking the records first would make the cache pointless.", he: "שורה 12: הערה שמציגה את הסדר: מטמון קודם. הסדר חשוב, כי בדיקת הרשומות קודם הייתה הופכת את המטמון לחסר טעם." },
      { en: "Line 13: if name in cache checks whether this exact name was resolved before. On the first www lookup it is false, on the second it is true; that difference is the whole demonstration.", he: "שורה 13: התנאי if name in cache בודק אם השם המדויק הזה נפתר בעבר. בחיפוש www הראשון זה שקר, בשני זה נכון; ההבדל הזה הוא כל ההדגמה." },
      { en: "Line 14: prints the cache hit with the stored address. The words no network query are the point: no hop lines follow, unlike the first lookup.", he: "שורה 14: מדפיסה את פגיעת המטמון עם הכתובת השמורה. המילים no network query הן הנקודה: לא באות אחריהן שורות קפיצה, בניגוד לחיפוש הראשון." },
      { en: "Line 15: returns the cached address immediately, skipping the whole chain loop below. Same answer, one step instead of two hops.", he: "שורה 15: מחזירה את הכתובת מהמטמון מיד, ומדלגת על כל לולאת השרשרת למטה. אותה תשובה, צעד אחד במקום שתי קפיצות." },
      { en: "Line 16: reached only on a cache miss: current starts as the requested name, exactly as in the previous lesson, ready to follow aliases.", he: "שורה 16: מגיעים אליה רק בהחמצת מטמון: current מתחיל כשם המבוקש, בדיוק כמו בשיעור הקודם, מוכן לעקוב אחר כינויים." },
      { en: "Line 17: the endless loop again, ending only when an A record returns at line 22. How many passes depends on the alias chain length.", he: "שורה 17: שוב הלולאה האינסופית, שמסתיימת רק כשרשומת A מחזירה בשורה 22. מספר הסיבובים תלוי באורך שרשרת הכינויים." },
      { en: "Line 18: unpacks three values now: record_type, value and ttl. First pass gives CNAME, example.com, 300; second pass gives A, 203.0.113.10, 300.", he: "שורה 18: מפרקת עכשיו שלושה ערכים: record_type, value ו-ttl. סיבוב ראשון נותן CNAME, example.com, 300; סיבוב שני נותן A, 203.0.113.10, 300." },
      { en: "Line 19: prints the hop including its TTL, for example example.com: A -> 203.0.113.10 (TTL 300s), so you can see how long this answer may be reused.", he: "שורה 19: מדפיסה את הקפיצה כולל ה-TTL שלה, למשל example.com: A -> 203.0.113.10 (TTL 300s), כך שרואים כמה זמן מותר להשתמש בתשובה הזו שוב." },
      { en: "Lines 20-22: on an A record, line 21 stores the address in cache under name, the original name asked for, not under current, the last alias. That is why the second www lookup hits at line 13 in one step. Line 22 returns the address.", he: "שורות 20-22: ברשומת A, שורה 21 שומרת את הכתובת ב-cache תחת name, השם המקורי שביקשו, לא תחת current, הכינוי האחרון. לכן חיפוש www השני פוגע בשורה 13 בצעד אחד. שורה 22 מחזירה את הכתובת." },
      { en: "Line 23: for a CNAME, current becomes the target name and the loop repeats from line 17. Note the simulation keeps the cache entry until the program ends; a real cache also drops it when the TTL expires.", he: "שורה 23: עבור CNAME, current הופך לשם היעד והלולאה חוזרת משורה 17. שימו לב שהסימולציה שומרת את רשומת המטמון עד סוף התוכנית; מטמון אמיתי גם מוחק אותה כשה-TTL פג." },
      { en: "Lines 26-27: heading plus first resolve of www with a cold cache: line 13 is false, so two hop lines print and line 21 fills the cache.", he: "שורות 26-27: כותרת ו-resolve ראשון של www עם מטמון קר: שורה 13 שקרית, ולכן מודפסות שתי שורות קפיצה ושורה 21 ממלאת את המטמון." },
      { en: "Lines 28-30: empty line, heading, second resolve of the same name. Now line 13 is true, so only the cache hit line prints and line 15 returns at once.", he: "שורות 28-30: שורה ריקה, כותרת, resolve שני של אותו שם. עכשיו שורה 13 נכונה, ולכן מודפסת רק שורת פגיעת המטמון ושורה 15 מחזירה מיד." },
      { en: "Lines 31-33: empty line, heading, resolve of api.example.com. It is not in the cache, so it resolves normally in one hop and prints its shorter TTL of 60s.", he: "שורות 31-33: שורה ריקה, כותרת, resolve של api.example.com. הוא לא במטמון, ולכן נפתר כרגיל בקפיצה אחת ומדפיס את ה-TTL הקצר שלו, 60 שניות." },
      { en: "Lines 13-22, short trace: first www lookup misses the cache, follows CNAME then A, stores 203.0.113.10 under www; second www lookup hits and returns it with no query; api misses, resolves in one hop to 203.0.113.11 with TTL 60.", he: "שורות 13-22, מעקב קצר: חיפוש www ראשון מחמיץ את המטמון, עוקב אחר CNAME ואז A, שומר 203.0.113.10 תחת www; חיפוש www שני פוגע ומחזיר אותו בלי שאילתה; api מחמיץ, נפתר בקפיצה אחת ל-203.0.113.11 עם TTL של 60." },
    ]
  },
  {
    id: "networks-tcp-vs-udp",
    title: { en: "TCP vs UDP: handshake, reliability vs speed", he: "TCP מול UDP: handshake, אמינות מול מהירות" },
    level: "intermediate",
    description: {
      en: "What it is: TCP and UDP are the two main ways programs send data over IP, and this lesson is one decision: which promise do you need? A packet is one chunk of data travelling on the network. TCP opens a connection first, then delivers data complete and in order. UDP sends independent packets with no connection and no promise. Why they exist: IP itself only tries to deliver packets; it does not guarantee arrival, order or uniqueness, so programs need a layer above IP that either adds those guarantees or deliberately skips them for speed. Key terms before the code: a socket is the program-side endpoint of a network conversation, like a phone handset for one call; bind means claiming an address and port; listen means waiting for clients; accept means taking one waiting client and getting a dedicated socket for it; a handshake is the opening exchange that sets up a connection, in TCP three messages named SYN, SYN-ACK, ACK; an acknowledgment is a confirmation that data arrived; loopback, 127.0.0.1, is this computer talking to itself, used here so the example needs no real network; a thread is a second line of execution inside one program, needed because the server must wait while the client connects. How TCP works: (1) handshake opens the connection; (2) every byte is numbered; (3) the receiver acknowledges; (4) lost data is resent; (5) the application receives a stream, a continuous flow with no message boundaries. How UDP works: (1) each packet carries its destination; (2) no handshake, no acknowledgment, no resending; (3) a packet may arrive late, out of order, twice, or never. Without TCP / the normal way: a web page or file with a missing chunk is corruption, so completeness wins. Without UDP: live video, games and voice would freeze waiting for late data that is already useless, so a small glitch beats a freeze. DNS mostly uses UDP because one small question and one small answer do not justify a whole connection. Use TCP when missing data is unacceptable; use UDP when late data is worthless and the application can handle loss itself. Not when: do not pick UDP just because it sounds faster for ordinary request-response work. In the code below: both protocols run against loopback, TCP with a server thread, then UDP with two sockets, so you can compare the connection dance with fire-and-forget.",
      he: "מה זה: TCP ו-UDP הן שתי הדרכים העיקריות שתוכניות שולחות בהן נתונים מעל IP, והשיעור הזה הוא החלטה אחת: איזו הבטחה צריכים? חבילה (packet) היא גוש אחד של נתונים שנוסע ברשת. TCP פותח קודם חיבור, ואז מוסר נתונים שלמים ובסדר. UDP שולח חבילות עצמאיות בלי חיבור ובלי הבטחה. למה הן קיימות: IP עצמו רק מנסה למסור חבילות; הוא לא מבטיח הגעה, סדר או יחידות, ולכן תוכניות צריכות שכבה מעל IP שמוסיפה את ההבטחות האלה או מדלגת עליהן בכוונה בשביל מהירות. מושגים לפני הקוד: socket הוא נקודת הקצה בצד התוכנית של שיחת רשת, כמו שפופרת טלפון לשיחה אחת; bind פירושו לתפוס כתובת ופורט; listen פירושו לחכות ללקוחות; accept פירושו לקחת לקוח ממתין אחד ולקבל socket ייעודי עבורו; handshake הוא חילופי הפתיחה שמקימים חיבור, ב-TCP שלוש הודעות בשם SYN, SYN-ACK, ACK; אישור קבלה (acknowledgment) הוא אישור שנתונים הגיעו; loopback, הכתובת 127.0.0.1, הוא המחשב הזה מדבר עם עצמו, ומשמש כאן כדי שהדוגמה לא תצטרך רשת אמיתית; thread הוא קו ביצוע שני בתוך תוכנית אחת, נדרש כי השרת חייב לחכות בזמן שהלקוח מתחבר. איך TCP עובד: (1) handshake פותח את החיבור; (2) כל בית ממוספר; (3) המקבל מאשר קבלה; (4) נתון שאבד נשלח שוב; (5) האפליקציה מקבלת זרם (stream), זרימה רציפה בלי גבולות הודעה. איך UDP עובד: (1) כל חבילה נושאת את היעד שלה; (2) אין handshake, אין אישור קבלה, אין שליחה חוזרת; (3) חבילה יכולה להגיע באיחור, לא בסדר, פעמיים, או אף פעם. בלי TCP / בדרך הרגילה: דף אינטרנט או קובץ עם גוש חסר הוא שחיתות, ולכן שלמות מנצחת. בלי UDP: וידאו חי, משחקים וקול היו קופאים בהמתנה לנתון מאוחר שכבר חסר תועלת, ולכן תקלה קטנה עדיפה על קיפאון. DNS משתמש בעיקר ב-UDP כי שאלה קטנה אחת ותשובה קטנה אחת לא מצדיקות חיבור שלם. מתי כן: TCP כשנתון חסר לא מקובל; UDP כשנתון מאוחר חסר ערך והאפליקציה יכולה לטפל באובדן בעצמה. מתי לא: לא בוחרים UDP רק כי הוא נשמע מהיר יותר לעבודת בקשה-תגובה רגילה. בקוד למטה: שני הפרוטוקולים רצים מול loopback, TCP עם thread שרת, ואז UDP עם שני sockets, כדי להשוות את ריקוד החיבור מול שגר ושכח."
    },
    language: "Python",
    code: `import socket
import threading

# --- TCP: connection first, then ordered and reliable data. ---
# SOCK_STREAM means TCP. The server binds, listens, and accepts.
port_box = {}
ready = threading.Event()


def tcp_server():
    with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as server:
        server.bind(("127.0.0.1", 0))  # port 0: the OS picks a free port
        server.listen(1)
        port_box["port"] = server.getsockname()[1]
        ready.set()
        # accept() waits for a client. The SYN, SYN-ACK, ACK handshake
        # happens inside this call, before any of your data moves.
        conn, _address = server.accept()
        with conn:
            data = conn.recv(1024)
            conn.sendall(b"TCP reply: got '" + data + b"', complete and in order")


thread = threading.Thread(target=tcp_server, daemon=True)
thread.start()
ready.wait(timeout=2)

# create_connection performs the client side of the handshake.
with socket.create_connection(("127.0.0.1", port_box["port"]), timeout=2) as client:
    client.sendall(b"hello")
    print(client.recv(1024).decode())
thread.join(timeout=2)

# --- UDP: no connection, no handshake, no guarantee. ---
# SOCK_DGRAM means UDP. Every packet carries its own destination.
with socket.socket(socket.AF_INET, socket.SOCK_DGRAM) as server, \\
        socket.socket(socket.AF_INET, socket.SOCK_DGRAM) as client:
    server.bind(("127.0.0.1", 0))
    server.settimeout(2)
    client.settimeout(2)
    # connect() on UDP sends nothing and does no handshake. It only
    # remembers the default destination, so send() needs no address.
    client.connect(server.getsockname())
    client.send(b"hello")
    data, address = server.recvfrom(1024)  # who sent this packet?
    server.connect(address)
    server.send(b"UDP reply: got '" + data + b"', no handshake, no guarantee")
    print(client.recv(1024).decode())

print()
print("TCP: web, files, databases. Missing data is resent automatically.")
print("UDP: live video, games, DNS. Late data is useless data.")`,
    output: `TCP reply: got 'hello', complete and in order
UDP reply: got 'hello', no handshake, no guarantee

TCP: web, files, databases. Missing data is resent automatically.
UDP: live video, games, DNS. Late data is useless data.`,
    exercise: {
      en: "Send three messages in a row over the UDP socket and print them in the order they arrive, then add a sequence number to each message and write what your code would need to do if message 2 never arrived. Repeat the thinking for a chat app and for a live sports stream, and justify TCP or UDP for each.",
      he: "שלחו שלוש הודעות ברצף מעל socket ה-UDP והדפיסו אותן בסדר שבו הן מגיעות, ואז הוסיפו מספר סידורי לכל הודעה וכתבו מה הקוד שלכם יצטרך לעשות אם הודעה 2 לעולם לא מגיעה. חזרו על החשיבה עבור אפליקציית צ'אט ועבור שידור ספורט חי, והצדיקו TCP או UDP לכל אחד."
    },
    steps: [
      { en: "Line 1: imports socket, the module for network endpoints. Every socket created below comes from it; without this line lines 11, 29 and 37 have nothing to call.", he: "שורה 1: מייבאת את socket, המודול לנקודות קצה ברשת. כל socket שנוצר למטה מגיע ממנו; בלי השורה הזו לשורות 11, 29 ו-37 אין מה לקרוא." },
      { en: "Line 2: imports threading, because the TCP server must wait in accept() while the client code runs. One program, two lines of execution: server thread and main thread.", he: "שורה 2: מייבאת את threading, כי שרת ה-TCP חייב לחכות ב-accept() בזמן שקוד הלקוח רץ. תוכנית אחת, שני קווי ביצוע: thread שרת ו-thread ראשי." },
      { en: "Lines 4-5: comments announcing the TCP half and the key constant: SOCK_STREAM means TCP, a stream socket. The server will bind, listen and accept, in that order.", he: "שורות 4-5: הערות שמציגות את חצי ה-TCP ואת הקבוע המרכזי: SOCK_STREAM פירושו TCP, socket של זרם. השרת יעשה bind, listen ו-accept, בסדר הזה." },
      { en: "Line 6: creates port_box, an empty dictionary used as a shared box: the server thread will put the chosen port into it, and the main thread will read it at line 29. A dictionary works because both threads see the same object.", he: "שורה 6: יוצרת את port_box, מילון ריק שמשמש קופסה משותפת: thread השרת ישים בו את הפורט שנבחר, וה-thread הראשי יקרא אותו בשורה 29. מילון עובד כי שני ה-threads רואים את אותו אובייקט." },
      { en: "Line 7: creates ready, an event flag that starts unset. The server sets it at line 15 when it is listening; the main thread waits for it at line 26, so the client never connects before the server exists.", he: "שורה 7: יוצרת את ready, דגל אירוע שמתחיל לא מוגדר. השרת מגדיר אותו בשורה 15 כשהוא מאזין; ה-thread הראשי מחכה לו בשורה 26, כך שהלקוח אף פעם לא מתחבר לפני שהשרת קיים." },
      { en: "Line 10: defines tcp_server(), the function the server thread will run. Defining it does not run it; line 25 starts it in a thread.", he: "שורה 10: מגדירה את tcp_server(), הפונקציה ש-thread השרת יריץ. ההגדרה לא מריצה אותה; שורה 25 מתחילה אותה ב-thread." },
      { en: "Line 11: creates a TCP socket: AF_INET means IPv4 addresses, SOCK_STREAM means TCP. The with block guarantees the socket closes when the function ends, even on error.", he: "שורה 11: יוצרת socket של TCP: AF_INET פירושו כתובות IPv4, SOCK_STREAM פירושו TCP. בלוק ה-with מבטיח שה-socket נסגר כשהפונקציה מסתיימת, גם בשגיאה." },
      { en: "Line 12: bind claims 127.0.0.1 and port 0. Port 0 is a request: operating system, pick any free port. That avoids clashing with a real service in tests and demos. Next, listen marks it as waiting.", he: "שורה 12: bind תופס את 127.0.0.1 ואת פורט 0. פורט 0 הוא בקשה: מערכת הפעלה, בחרי כל פורט פנוי. זה מונע התנגשות עם שירות אמיתי בבדיקות ובהדגמות. אחר כך listen מסמן אותו כממתין." },
      { en: "Line 13: listen(1) switches the socket from a plain endpoint to a waiting server socket, allowing a queue of 1 pending client. Without it, accept on line 18 would fail.", he: "שורה 13: listen(1) הופך את ה-socket מנקודת קצה רגילה ל-socket שרת ממתין, עם תור של לקוח ממתין אחד. בלעדיו, accept בשורה 18 היה נכשל." },
      { en: "Line 14: getsockname() returns the actual address and port the system chose; index [1] takes the port number and stores it in port_box for the client. This is how the client learns where to connect.", he: "שורה 14: getsockname() מחזיר את הכתובת והפורט האמיתיים שהמערכת בחרה; אינדקס [1] לוקח את מספר הפורט ושומר אותו ב-port_box עבור הלקוח. כך הלקוח לומד לאן להתחבר." },
      { en: "Line 15: ready.set() raises the flag. From this moment the main thread waiting at line 26 may continue, because the server is truly listening and the port is known.", he: "שורה 15: ready.set() מרים את הדגל. מרגע זה ה-thread הראשי שמחכה בשורה 26 יכול להמשיך, כי השרת באמת מאזין והפורט ידוע." },
      { en: "Lines 16-17: comments explaining that the SYN, SYN-ACK, ACK handshake happens inside the next line, accept(), before any application data moves. You do not write the handshake yourself; the operating system does it.", he: "שורות 16-17: הערות שמסבירות שה-handshake של SYN, SYN-ACK, ACK קורה בתוך השורה הבאה, accept(), לפני שכל נתון אפליקציה זז. לא כותבים את ה-handshake בעצמכם; מערכת ההפעלה עושה אותו." },
      { en: "Line 18: accept() waits until a client connects, then returns conn, a new socket dedicated to this one client, and the client address, stored in _address because we do not need it. The listening socket stays free for other clients.", he: "שורה 18: accept() מחכה עד שלקוח מתחבר, ואז מחזיר את conn, socket חדש ייעודי ללקוח האחד הזה, ואת כתובת הלקוח, שנשמרת ב-_address כי לא צריכים אותה. ה-socket המאזין נשאר פנוי ללקוחות אחרים." },
      { en: "Line 19: with conn guarantees this client socket closes after the reply, which also signals the client that no more data is coming on this connection.", he: "שורה 19: with conn מבטיח ש-socket הלקוח הזה נסגר אחרי התשובה, מה שגם מסמן ללקוח שלא יבואו עוד נתונים בחיבור הזה." },
      { en: "Line 20: conn.recv(1024) waits for up to 1024 bytes from the client and stores them in data. Here it receives the bytes of hello sent at line 30. Note recv can return fewer bytes than sent; TCP is a stream, not messages.", he: "שורה 20: conn.recv(1024) מחכה לעד 1024 בייטים מהלקוח ושומר אותם ב-data. כאן הוא מקבל את הבייטים של hello שנשלחו בשורה 30. שימו לב ש-recv יכול להחזיר פחות בייטים ממה שנשלח; TCP הוא זרם, לא הודעות." },
      { en: "Line 21: conn.sendall sends the reply bytes, gluing data into the middle, so the client receives TCP reply: got 'hello', complete and in order. sendall keeps sending until everything is out, unlike a single send which may send only part.", he: "שורה 21: conn.sendall שולח את בייטי התשובה, עם data מודבק באמצע, כך שהלקוח מקבל TCP reply: got 'hello', complete and in order. sendall ממשיך לשלוח עד שהכול בחוץ, בניגוד ל-send יחיד שעלול לשלוח רק חלק." },
      { en: "Line 24: creates the thread object for tcp_server without starting it. daemon=True means this thread will not keep the program alive if the main thread finishes first.", he: "שורה 24: יוצרת את אובייקט ה-thread עבור tcp_server בלי להתחיל אותו. daemon=True פירושו שה-thread הזה לא ישאיר את התוכנית בחיים אם ה-thread הראשי מסתיים קודם." },
      { en: "Line 25: thread.start() actually runs tcp_server in parallel. From here, server lines 11 to 18 run while the main thread continues to line 26.", he: "שורה 25: thread.start() באמת מריץ את tcp_server במקביל. מכאן, שורות שרת 11 עד 18 רצות בזמן שה-thread הראשי ממשיך לשורה 26." },
      { en: "Line 26: ready.wait(timeout=2) pauses the main thread until the server sets the flag at line 15, at most 2 seconds. This prevents the race where the client connects before the server listens and gets refused.", he: "שורה 26: ready.wait(timeout=2) עוצר את ה-thread הראשי עד שהשרת מגדיר את הדגל בשורה 15, לכל היותר 2 שניות. זה מונע את המרוץ שבו הלקוח מתחבר לפני שהשרת מאזין ומקבל סירוב." },
      { en: "Line 28: a comment: create_connection on the next line performs the client side of the handshake. The handshake cost is one round trip before data flows; that is the price of reliability, and HTTP keeps connections alive to avoid paying it repeatedly.", he: "שורה 28: הערה: create_connection בשורה הבאה מבצע את צד הלקוח של ה-handshake. מחיר ה-handshake הוא סיבוב הלוך וחזור אחד לפני שנתונים זורמים; זה מחיר האמינות, ו-HTTP משאיר חיבורים חיים כדי לא לשלם אותו שוב ושוב." },
      { en: "Line 29: socket.create_connection connects to 127.0.0.1 and the port from port_box, with a 2 second timeout, and returns the client socket. This call triggers the handshake that the server accept at line 18 completes.", he: "שורה 29: socket.create_connection מתחבר ל-127.0.0.1 ולפורט מתוך port_box, עם timeout של 2 שניות, ומחזיר את socket הלקוח. הקריאה הזו מפעילה את ה-handshake שה-accept של השרת בשורה 18 משלים." },
      { en: "Line 30: client.sendall(b'hello') sends the five bytes hello; the b prefix means bytes, not text, because sockets move bytes. The server recv at line 20 receives exactly this.", he: "שורה 30: client.sendall(b'hello') שולח את חמשת הבייטים hello; הקידומת b פירושה bytes, לא טקסט, כי sockets מזיזים בייטים. ה-recv של השרת בשורה 20 מקבל בדיוק את זה." },
      { en: "Line 31: client.recv(1024) receives the reply bytes, decode() turns them into text, and print shows TCP reply: got 'hello', complete and in order. Then the with block closes the client socket.", he: "שורה 31: client.recv(1024) מקבל את בייטי התשובה, decode() הופך אותם לטקסט, ו-print מציג TCP reply: got 'hello', complete and in order. אחר כך בלוק ה-with סוגר את socket הלקוח." },
      { en: "Line 32: thread.join(timeout=2) waits up to 2 seconds for the server thread to finish cleanly, so the UDP half starts with no leftover thread still holding resources.", he: "שורה 32: thread.join(timeout=2) מחכה עד 2 שניות ש-thread השרת יסיים בצורה נקייה, כך שחצי ה-UDP מתחיל בלי thread שנשאר ומחזיק משאבים." },
      { en: "Lines 34-35: comments announcing the UDP half: no connection, no handshake, no guarantee, and SOCK_DGRAM means UDP. DGRAM is short for datagram, one independent packet.", he: "שורות 34-35: הערות שמציגות את חצי ה-UDP: אין חיבור, אין handshake, אין הבטחה, ו-SOCK_DGRAM פירושו UDP. DGRAM הוא קיצור של datagram, חבילה עצמאית אחת." },
      { en: "Lines 36-37: creates two UDP sockets in one with statement, server and client, both closed automatically at the end. Notice there is no thread and no accept: UDP needs neither, because there is no connection to accept.", he: "שורות 36-37: יוצרת שני sockets של UDP במשפט with אחד, server ו-client, שניהם נסגרים אוטומטית בסוף. שימו לב שאין thread ואין accept: UDP לא צריך אף אחד מהם, כי אין חיבור לקבל." },
      { en: "Line 38: server.bind claims 127.0.0.1 and a free port chosen by the system, same port 0 trick as line 12. For UDP, bind is the whole setup; there is no listen step.", he: "שורה 38: server.bind תופס את 127.0.0.1 ופורט פנוי שהמערכת בוחרת, אותו טריק פורט 0 כמו שורה 12. עבור UDP, bind הוא כל ההכנה; אין שלב listen." },
      { en: "Lines 39-40: both sides set a 2 second timeout. Network code without a timeout can wait forever on a packet that never comes, and UDP packets genuinely can never come; this rule returns in every later lesson.", he: "שורות 39-40: שני הצדדים מגדירים timeout של 2 שניות. קוד רשת בלי timeout יכול לחכות לנצח לחבילה שלעולם לא תבוא, וחבילות UDP באמת יכולות לא לבוא לעולם; הכלל הזה חוזר בכל שיעור בהמשך." },
      { en: "Lines 41-42: comments warning about a trap: connect() on UDP, next line, sends nothing and does no handshake. It only remembers a default destination, unlike TCP where connect is the handshake.", he: "שורות 41-42: הערות שמזהירות ממלכודת: connect() על UDP, בשורה הבאה, לא שולח דבר ולא עושה handshake. הוא רק זוכר יעד ברירת מחדל, בניגוד ל-TCP שבו connect הוא ה-handshake." },
      { en: "Line 43: client.connect(server.getsockname()) remembers the server address and port as the default destination, so line 44 can send without repeating the address. Nothing travels on the network in this line.", he: "שורה 43: client.connect(server.getsockname()) זוכר את כתובת ופורט השרת כיעד ברירת מחדל, כך ששורה 44 יכולה לשלוח בלי לחזור על הכתובת. שום דבר לא נוסע ברשת בשורה הזו." },
      { en: "Line 44: client.send(b'hello') sends one UDP packet containing hello to the remembered destination. Unlike TCP sendall, this is one packet: it arrives whole or not at all.", he: "שורה 44: client.send(b'hello') שולח חבילת UDP אחת שמכילה hello ליעד הזכור. בניגוד ל-sendall של TCP, זו חבילה אחת: היא מגיעה שלמה או בכלל לא." },
      { en: "Line 45: server.recvfrom(1024) receives the packet into data and also returns address, who sent it. UDP needs recvfrom, not plain recv, because with no connection the sender identity must come with each packet.", he: "שורה 45: server.recvfrom(1024) מקבל את החבילה לתוך data ומחזיר גם address, מי שלח אותה. UDP צריך recvfrom, לא recv רגיל, כי בלי חיבור זהות השולח חייבת לבוא עם כל חבילה." },
      { en: "Line 46: server.connect(address) remembers the client as its default destination, using the address learned at line 45, so the reply at line 47 needs no address argument.", he: "שורה 46: server.connect(address) זוכר את הלקוח כיעד ברירת המחדל שלו, בעזרת הכתובת שנלמדה בשורה 45, כך שהתשובה בשורה 47 לא צריכה ארגומנט כתובת." },
      { en: "Line 47: server.send sends the reply packet with data glued in: UDP reply: got 'hello', no handshake, no guarantee. One packet back, no acknowledgment will confirm it arrived.", he: "שורה 47: server.send שולח את חבילת התשובה עם data מודבק בפנים: UDP reply: got 'hello', no handshake, no guarantee. חבילה אחת בחזרה, שום אישור קבלה לא יאשר שהיא הגיעה." },
      { en: "Line 48: client.recv(1024) receives the reply packet, decode makes it text, print shows it. Plain recv is enough here because connect at line 43 already fixed who we talk to.", he: "שורה 48: client.recv(1024) מקבל את חבילת התשובה, decode הופך אותה לטקסט, print מציג אותה. recv רגיל מספיק כאן כי connect בשורה 43 כבר קיבע עם מי מדברים." },
      { en: "Line 50: prints an empty line separating the two demonstrations from the summary rule that follows.", he: "שורה 50: מדפיסה שורה ריקה שמפרידה בין שתי ההדגמות לבין כלל הסיכום שאחריו." },
      { en: "Line 51: prints the TCP rule: web, files, databases; missing data is resent automatically. If losing a chunk would corrupt the result, this is your protocol.", he: "שורה 51: מדפיסה את כלל ה-TCP: אינטרנט, קבצים, מסדי נתונים; נתון חסר נשלח שוב אוטומטית. אם אובדן גוש ישחית את התוצאה, זה הפרוטוקול שלכם." },
      { en: "Line 52: prints the UDP rule: live video, games, DNS; late data is useless data. If a late chunk has no value, do not pay to resend it.", he: "שורה 52: מדפיסה את כלל ה-UDP: וידאו חי, משחקים, DNS; נתון מאוחר הוא נתון חסר תועלת. אם לגוש מאוחר אין ערך, לא משלמים כדי לשלוח אותו שוב." },
      { en: "Lines 24-48, short trace: server thread binds a free port, stores it, sets ready; client connects, handshake completes in accept, hello goes client to server, reply returns and prints. Then UDP: client sends one packet, server learns the sender from recvfrom, replies, client prints. Two replies, same hello, opposite promises.", he: "שורות 24-48, מעקב קצר: thread השרת תופס פורט פנוי, שומר אותו, מגדיר ready; הלקוח מתחבר, ה-handshake משתלם ב-accept, hello הולך מלקוח לשרת, התשובה חוזרת ומודפסת. אחר כך UDP: הלקוח שולח חבילה אחת, השרת לומד את השולח מ-recvfrom, עונה, הלקוח מדפיס. שתי תשובות, אותו hello, הבטחות הפוכות." },
    ]
  },
  {
    id: "networks-http-deep-dive",
    title: { en: "HTTP requests and responses: methods, status codes, headers, body", he: "בקשות ותגובות HTTP: שיטות, קודי סטטוס, כותרות וגוף" },
    level: "advanced",
    description: {
      en: "What it is: HTTP is the text language of requests and responses on the web. The client sends a request: a method (what to do), a path (on what), headers (metadata, extra facts about the message) and sometimes a body (the data itself). The server answers with a response: a status code (a number saying how it went), headers and a body. Why it exists: after DNS, TCP and TLS from the earlier lessons, both sides still need one shared format so any browser can talk to any server. Without it / the normal way: each site would invent its own format and no generic client, cache or tool could understand it. Key terms before the code: GET reads and must never change anything, because browsers, crawlers (programs that scan pages) and automatic retries may repeat it without asking; POST creates or submits data; PUT replaces, PATCH partly updates, DELETE removes. Status codes fall into families: 2xx success, 3xx redirect (look elsewhere), 4xx the client made a mistake, like 404 not found or 401 unauthorized (you must identify yourself first), 5xx the server failed; reading the family first tells you whose problem it is. A header is a name and value pair: Content-Type says what the body is, for example application/json; Content-Length says how many bytes the body has, so the receiver knows where it ends; Authorization carries credentials (proof of identity). JSON is a text format for structured data, objects and lists, used as the body here. A handler is the function that receives a request and produces the response. How it works: (1) client sends method, path, headers, body; (2) server matches the method to a handler; (3) handler reads the body if present; (4) server sends status, headers, body. Use it when: building or calling any web API or page; branch on the status code in code, not on message text, because text may be reworded. Not when: do not use GET for actions that change data, like deleting through a link; a crawler following links could trigger it. In the code below: a tiny local server answers a read, a creation and a missing path, and a client function prints each status.",
      he: "מה זה: HTTP היא שפת הטקסט של בקשות ותגובות באינטרנט. הלקוח שולח בקשה: שיטה (method, מה לעשות), נתיב (path, על מה), כותרות (headers, מטא-נתונים, עובדות נוספות על ההודעה) ולפעמים גוף (body, הנתונים עצמם). השרת עונה בתגובה: קוד סטטוס (מספר שאומר איך הלך), כותרות וגוף. למה זה קיים: אחרי DNS, TCP ו-TLS מהשיעורים הקודמים, שני הצדדים עדיין צריכים פורמט משותף אחד כדי שכל דפדפן יוכל לדבר עם כל שרת. בלי זה / בדרך הרגילה: כל אתר היה ממציא פורמט משלו ושום לקוח, מטמון או כלי גנרי לא היה מבין אותו. מושגים לפני הקוד: GET קורא ואסור לו לשנות שום דבר, כי דפדפנים, זחלנים (crawlers, תוכניות שסורקות דפים) וניסיונות חוזרים אוטומטיים עלולים לחזור עליו בלי לשאול; POST יוצר או שולח נתונים; PUT מחליף, PATCH מעדכן חלקית, DELETE מוחק. קודי סטטוס נופלים למשפחות: 2xx הצלחה, 3xx הפניה (חפש במקום אחר), 4xx הלקוח טעה, כמו 404 לא נמצא או 401 לא מורשה (קודם צריך להזדהות), 5xx השרת נכשל; קריאת המשפחה קודם אומרת של מי הבעיה. כותרת היא זוג שם וערך: Content-Type אומר מהו הגוף, למשל application/json; Content-Length אומר כמה בייטים יש בגוף, כדי שהמקבל ידע איפה הוא נגמר; Authorization נושא פרטי הזדהות (הוכחת זהות). JSON הוא פורמט טקסט לנתונים מובנים, אובייקטים ורשימות, ומשמש כאן כגוף. handler הוא הפונקציה שמקבלת בקשה ומייצרת את התגובה. איך זה עובד: (1) הלקוח שולח שיטה, נתיב, כותרות, גוף; (2) השרת מתאים את השיטה ל-handler; (3) ה-handler קורא את הגוף אם יש; (4) השרת שולח סטטוס, כותרות, גוף. מתי כן: בבנייה או בקריאה לכל API או דף אינטרנט; בקוד מסתעפים לפי קוד הסטטוס, לא לפי טקסט ההודעה, כי טקסט עלול להיות מנוסח מחדש. מתי לא: לא משתמשים ב-GET לפעולות שמשנות נתונים, כמו מחיקה דרך קישור; זחלן שעוקב אחר קישורים עלול להפעיל אותה. בקוד למטה: שרת מקומי קטן עונה לקריאה, ליצירה ולנתיב חסר, ופונקציית לקוח מדפיסה כל סטטוס."
    },
    language: "Python",
    code: `import http.client
import json
import threading
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer


class Handler(BaseHTTPRequestHandler):
    def log_message(self, *args):
        pass  # silence the default request logging

    def send_json(self, status, payload, extra_headers=None):
        body = json.dumps(payload).encode()
        self.send_response(status)
        self.send_header("Content-Type", "application/json")
        self.send_header("Content-Length", str(len(body)))
        for name, value in (extra_headers or {}).items():
            self.send_header(name, value)
        self.end_headers()
        self.wfile.write(body)

    def do_GET(self):
        if self.path == "/recipes":
            self.send_json(200, {"recipes": ["Chicken and rice"]})
        else:
            self.send_json(404, {"error": "not found"})

    def do_POST(self):
        length = int(self.headers.get("Content-Length", 0))
        data = json.loads(self.rfile.read(length) or b"{}")
        self.send_json(201, {"created": data.get("title", "")})


server = ThreadingHTTPServer(("127.0.0.1", 0), Handler)
port = server.server_address[1]
threading.Thread(target=server.serve_forever, daemon=True).start()


def request(method, path, body=None):
    conn = http.client.HTTPConnection("127.0.0.1", port, timeout=2)
    payload = json.dumps(body) if body else None
    all_headers = {"Content-Type": "application/json"}
    conn.request(method, path, body=payload, headers=all_headers)
    response = conn.getresponse()
    text = response.read().decode()
    print(f"{method} {path} -> {response.status} {response.reason} {text}")
    conn.close()


request("GET", "/recipes")                          # 200: read succeeded
request("POST", "/recipes", {"title": "Shakshuka"})  # 201: created
request("GET", "/missing")                          # 404: no such path
server.shutdown()`,
    output: `GET /recipes -> 200 OK {"recipes": ["Chicken and rice"]}
POST /recipes -> 201 Created {"created": "Shakshuka"}
GET /missing -> 404 Not Found {"error": "not found"}`,
    exercise: {
      en: "Add a DELETE handler that answers 200 with a deleted message for /recipes/1 and 404 for any other path, then call it twice. Write which status family each of your three original calls belongs to and whose problem a 404 is versus a 500.",
      he: "הוסיפו handler של DELETE שעונה 200 עם הודעת מחיקה עבור /recipes/1 ו-404 לכל נתיב אחר, וקראו לו פעמיים. כתבו לאיזו משפחת סטטוס שייכת כל אחת משלוש הקריאות המקוריות, ושל מי הבעיה ב-404 מול 500."
    },
    steps: [
      { en: "Line 1: imports http.client, the built-in HTTP client. Lines 39 to 46 use it to send requests; this is the client side of the conversation.", he: "שורה 1: מייבאת את http.client, לקוח ה-HTTP המובנה. שורות 39 עד 46 משתמשות בו כדי לשלוח בקשות; זה צד הלקוח של השיחה." },
      { en: "Line 2: imports json, to turn Python dictionaries into JSON text and back. The server uses it at lines 12 and 29, the client at line 40.", he: "שורה 2: מייבאת את json, כדי להפוך מילוני Python לטקסט JSON ובחזרה. השרת משתמש בו בשורות 12 ו-29, הלקוח בשורה 40." },
      { en: "Line 3: imports threading, because the server must run in the background while the client code below sends requests, same pattern as the TCP lesson.", he: "שורה 3: מייבאת את threading, כי השרת חייב לרוץ ברקע בזמן שקוד הלקוח למטה שולח בקשות, אותו דפוס כמו בשיעור TCP." },
      { en: "Line 4: imports BaseHTTPRequestHandler, the base class that parses incoming HTTP for us, and ThreadingHTTPServer, the server that listens and hands each request to our handler class.", he: "שורה 4: מייבאת את BaseHTTPRequestHandler, מחלקת הבסיס שמפענחת HTTP נכנס עבורנו, ואת ThreadingHTTPServer, השרת שמאזין ומעביר כל בקשה למחלקת ה-handler שלנו." },
      { en: "Line 7: defines Handler, our server logic, inheriting the parsing machinery from BaseHTTPRequestHandler. We only write the methods that decide responses: send_json, do_GET, do_POST.", he: "שורה 7: מגדירה את Handler, לוגיקת השרת שלנו, שיורשת את מנגנון הפענוח מ-BaseHTTPRequestHandler. אנחנו כותבים רק את המתודות שמחליטות תגובות: send_json, do_GET, do_POST." },
      { en: "Lines 8-9: log_message normally prints every request to the terminal; overriding it with pass silences that, so the output shows only our three result lines.", he: "שורות 8-9: log_message בדרך כלל מדפיסה כל בקשה לטרמינל; דריסתה עם pass משתיקה את זה, כך שהפלט מציג רק את שלוש שורות התוצאה שלנו." },
      { en: "Line 11: defines send_json(status, payload, extra_headers=None), one shared place that builds every response. Centralizing it means status, headers and body can never be assembled inconsistently.", he: "שורה 11: מגדירה את send_json(status, payload, extra_headers=None), מקום משותף אחד שבונה כל תגובה. הריכוז אומר שסטטוס, כותרות וגוף אף פעם לא יורכבו בצורה לא עקבית." },
      { en: "Line 12: json.dumps(payload) turns the dictionary into JSON text and encode() turns that text into bytes, stored in body. Sockets move bytes, so this conversion must happen before writing at line 19.", he: "שורה 12: json.dumps(payload) הופך את המילון לטקסט JSON ו-encode() הופך את הטקסט לבייטים, שנשמרים ב-body. sockets מזיזים בייטים, ולכן ההמרה חייבת לקרות לפני הכתיבה בשורה 19." },
      { en: "Line 13: send_response(status) writes the status line, for example HTTP/1.1 200 OK. The status number passed in, 200, 201 or 404, is the first thing the client reads.", he: "שורה 13: send_response(status) כותב את שורת הסטטוס, למשל HTTP/1.1 200 OK. מספר הסטטוס שהועבר פנימה, 200, 201 או 404, הוא הדבר הראשון שהלקוח קורא." },
      { en: "Line 14: sends the Content-Type header saying the body is JSON. Without it the client would have to guess the format from the text.", he: "שורה 14: שולחת את כותרת Content-Type שאומרת שהגוף הוא JSON. בלעדיה הלקוח היה צריך לנחש את הפורמט מהטקסט." },
      { en: "Line 15: sends Content-Length with the exact byte count of body, as text because headers are text. Without it the client cannot know where the body ends on a connection that stays open.", he: "שורה 15: שולחת Content-Length עם ספירת הבייטים המדויקת של body, כטקסט כי כותרות הן טקסט. בלעדיו הלקוח לא יכול לדעת איפה הגוף נגמר בחיבור שנשאר פתוח." },
      { en: "Lines 16-17: loops over any extra headers the caller passed and sends each one. The or {} part means: if extra_headers is None, loop over an empty dictionary instead of crashing. The next lesson uses this for Set-Cookie.", he: "שורות 16-17: עוברת על כל כותרות נוספות שהקורא העביר ושולחת כל אחת. החלק or {} אומר: אם extra_headers הוא None, עוברים על מילון ריק במקום לקרוס. השיעור הבא משתמש בזה עבור Set-Cookie." },
      { en: "Line 18: end_headers() writes the empty line that separates headers from body in HTTP. Everything before it was metadata; everything after is data.", he: "שורה 18: end_headers() כותב את השורה הריקה שמפרידה כותרות מגוף ב-HTTP. כל מה שלפניה היה מטא-נתונים; כל מה שאחריה הוא נתונים." },
      { en: "Line 19: self.wfile.write(body) sends the JSON bytes to the client. wfile is the outgoing stream of this connection; after this line the response is complete.", he: "שורה 19: self.wfile.write(body) שולח את בייטי ה-JSON ללקוח. wfile הוא זרם היוצא של החיבור הזה; אחרי השורה הזו התגובה שלמה." },
      { en: "Line 21: defines do_GET, called automatically for GET requests. The naming is the routing: BaseHTTPRequestHandler turns the method name into a method call, GET to do_GET, POST to do_POST.", he: "שורה 21: מגדירה את do_GET, שנקראת אוטומטית לבקשות GET. השם הוא הניתוב: BaseHTTPRequestHandler הופך את שם השיטה לקריאת מתודה, GET ל-do_GET, POST ל-do_POST." },
      { en: "Line 22: checks self.path, the path from the request line. Only /recipes is a known resource in this tiny server; everything else falls to the else.", he: "שורה 22: בודקת את self.path, הנתיב משורת הבקשה. רק /recipes הוא משאב מוכר בשרת הקטן הזה; כל השאר נופל ל-else." },
      { en: "Line 23: for /recipes, send_json answers 200, success, with a JSON list containing one recipe title. This is the response the first client call prints.", he: "שורה 23: עבור /recipes, send_json עונה 200, הצלחה, עם רשימת JSON שמכילה כותרת מתכון אחת. זו התגובה שהקריאה הראשונה של הלקוח מדפיסה." },
      { en: "Lines 24-25: any other GET path answers 404 with an error object. 404 is a client mistake family code: the server is fine, the path does not exist.", he: "שורות 24-25: כל נתיב GET אחר עונה 404 עם אובייקט שגיאה. 404 הוא קוד ממשפחת טעות הלקוח: השרת בסדר, הנתיב לא קיים." },
      { en: "Line 27: defines do_POST, called for POST requests. Creating data is a separate handler from reading, because the method already told us the intent.", he: "שורה 27: מגדירה את do_POST, שנקראת לבקשות POST. יצירת נתונים היא handler נפרד מקריאה, כי השיטה כבר אמרה לנו את הכוונה." },
      { en: "Line 28: reads the Content-Length header the client sent and converts it to int, defaulting to 0 if absent. This number says exactly how many body bytes to read next.", he: "שורה 28: קוראת את כותרת Content-Length שהלקוח שלח וממירה אותה ל-int, עם ברירת מחדל 0 אם היא חסרה. המספר הזה אומר בדיוק כמה בייטי גוף לקרוא בהמשך." },
      { en: "Line 29: self.rfile.read(length) reads exactly that many bytes from the incoming stream, or b'{}' if none, and json.loads parses them into the dictionary data. Reading exactly length bytes matters: reading until close would hang on keep-alive connections.", he: "שורה 29: self.rfile.read(length) קורא בדיוק את מספר הבייטים הזה מהזרם הנכנס, או b'{}' אם אין, ו-json.loads מפענח אותם למילון data. קריאת בדיוק length בייטים חשובה: קריאה עד סגירה הייתה נתקעת בחיבורים שנשארים פתוחים." },
      { en: "Line 30: answers 201, created, echoing the title from the request body. 201 is more precise than 200 here: something new now exists because of this request.", he: "שורה 30: עונה 201, נוצר, ומהדהדת את הכותרת מגוף הבקשה. 201 מדויק יותר מ-200 כאן: משהו חדש קיים עכשיו בגלל הבקשה הזו." },
      { en: "Line 33: creates the server bound to 127.0.0.1 and a free port, using Handler for requests. Threading means each request gets its own thread, so one slow client does not block others.", he: "שורה 33: יוצרת את השרת קשור ל-127.0.0.1 ולפורט פנוי, עם Handler לבקשות. Threading אומר שכל בקשה מקבלת thread משלה, כך שלקוח איטי אחד לא חוסם אחרים." },
      { en: "Line 34: reads the chosen port from server.server_address[1] into port, so the client function knows where to connect, same trick as the TCP lesson.", he: "שורה 34: קוראת את הפורט שנבחר מ-server.server_address[1] לתוך port, כדי שפונקציית הלקוח תדע לאן להתחבר, אותו טריק כמו בשיעור TCP." },
      { en: "Line 35: starts serve_forever in a background daemon thread. The server now waits for requests while the main thread continues to define and run the client.", he: "שורה 35: מתחילה את serve_forever ב-thread רקע מסוג daemon. השרת עכשיו מחכה לבקשות בזמן שה-thread הראשי ממשיך להגדיר ולהריץ את הלקוח." },
      { en: "Line 38: defines request(method, path, body=None), the client helper. One helper for all calls means the three demonstrations differ only in method, path and body, which is the point.", he: "שורה 38: מגדירה את request(method, path, body=None), עזר הלקוח. עזר אחד לכל הקריאות אומר ששלוש ההדגמות שונות רק בשיטה, בנתיב ובגוף, וזו הנקודה." },
      { en: "Line 39: opens an HTTP connection to 127.0.0.1 and port with a 2 second timeout. No request has been sent yet; this is the TCP connection stage.", he: "שורה 39: פותחת חיבור HTTP ל-127.0.0.1 ולפורט עם timeout של 2 שניות. עדיין לא נשלחה בקשה; זה שלב חיבור ה-TCP." },
      { en: "Line 40: turns the body dictionary into JSON text if a body was given, else None. GET calls pass no body, so payload is None for them; the POST passes the title dictionary.", he: "שורה 40: הופכת את מילון הגוף לטקסט JSON אם ניתן גוף, אחרת None. קריאות GET לא מעבירות גוף, ולכן payload הוא None עבורן; ה-POST מעביר את מילון הכותרת." },
      { en: "Line 41: builds the request headers, here only Content-Type application/json, telling the server how to read the body we may send. Headers describe the message; they are not the message.", he: "שורה 41: בונה את כותרות הבקשה, כאן רק Content-Type application/json, שאומר לשרת איך לקרוא את הגוף שאולי נשלח. כותרות מתארות את ההודעה; הן לא ההודעה." },
      { en: "Line 42: conn.request actually sends method, path, body and headers over the connection. For the POST this produces a request line POST /recipes plus the JSON body the server reads at lines 28 to 29.", he: "שורה 42: conn.request באמת שולח שיטה, נתיב, גוף וכותרות מעל החיבור. עבור ה-POST זה מייצר שורת בקשה POST /recipes בתוספת גוף ה-JSON שהשרת קורא בשורות 28 עד 29." },
      { en: "Line 43: conn.getresponse() waits for and parses the server reply into response, with status, reason and headers already separated for us.", he: "שורה 43: conn.getresponse() מחכה לתגובת השרת ומפענח אותה לתוך response, עם סטטוס, סיבה וכותרות כבר מופרדים עבורנו." },
      { en: "Line 44: response.read() reads the body bytes and decode() makes them text, stored in text. Content-Length from line 15 is what tells the client exactly how much to read.", he: "שורה 44: response.read() קורא את בייטי הגוף ו-decode() הופך אותם לטקסט, שנשמר ב-text. Content-Length משורה 15 הוא מה שאומר ללקוח בדיוק כמה לקרוא." },
      { en: "Line 45: prints method, path, status, reason and body in one line, for example GET /recipes -> 200 OK followed by the JSON. This line creates the whole visible output.", he: "שורה 45: מדפיסה שיטה, נתיב, סטטוס, סיבה וגוף בשורה אחת, למשל GET /recipes -> 200 OK ואחריו ה-JSON. השורה הזו יוצרת את כל הפלט הנראה." },
      { en: "Line 46: conn.close() closes this connection. Each request call opens a fresh one; real clients reuse connections, but fresh ones keep the example simple and independent.", he: "שורה 46: conn.close() סוגר את החיבור הזה. כל קריאת request פותחת חיבור חדש; לקוחות אמיתיים עושים שימוש חוזר בחיבורים, אבל חדשים שומרים את הדוגמה פשוטה ועצמאית." },
      { en: "Line 49: first call, GET /recipes with no body. The server takes the line 22 branch and answers 200 with the recipe list, printed by line 45.", he: "שורה 49: קריאה ראשונה, GET /recipes בלי גוף. השרת לוקח את ענף שורה 22 ועונה 200 עם רשימת המתכונים, שמודפסת בשורה 45." },
      { en: "Line 50: second call, POST /recipes with the title Shakshuka as body. The server reads the body at lines 28 to 29 and answers 201 created with that title echoed.", he: "שורה 50: קריאה שנייה, POST /recipes עם הכותרת Shakshuka כגוף. השרת קורא את הגוף בשורות 28 עד 29 ועונה 201 נוצר עם הכותרת הזו מהודהדת." },
      { en: "Line 51: third call, GET /missing. The path matches nothing, so lines 24 to 25 answer 404. Same server, same method as line 49, different path, different family of result.", he: "שורה 51: קריאה שלישית, GET /missing. הנתיב לא מתאים לכלום, ולכן שורות 24 עד 25 עונות 404. אותו שרת, אותה שיטה כמו שורה 49, נתיב שונה, משפחת תוצאה שונה." },
      { en: "Line 52: server.shutdown() stops the background server thread cleanly, so the program ends instead of waiting forever for more requests.", he: "שורה 52: server.shutdown() עוצר את thread השרת ברקע בצורה נקייה, כך שהתוכנית מסתיימת במקום לחכות לנצח לבקשות נוספות." },
      { en: "Lines 49-51, short trace: GET /recipes returns 200 with the list; POST with title Shakshuka returns 201 created; GET /missing returns 404 not found. Method plus path decided the handler, status family told whose problem it was.", he: "שורות 49-51, מעקב קצר: GET /recipes מחזיר 200 עם הרשימה; POST עם הכותרת Shakshuka מחזיר 201 נוצר; GET /missing מחזיר 404 לא נמצא. שיטה בתוספת נתיב החליטו את ה-handler, משפחת הסטטוס אמרה של מי הבעיה." },
    ]
  },
  {
    id: "networks-http-cookies-session",
    title: { en: "Cookies and sessions: how a stateless protocol remembers you", he: "עוגיות ו-session: איך פרוטוקול בלי זיכרון זוכר אתכם" },
    level: "advanced",
    description: {
      en: "What it is: a cookie is a small name and value pair that the server asks the browser to store and send back on later requests. A session is the server-side memory of who you are after login, identified by a random id inside a cookie. Why it exists: HTTP is stateless, meaning each request arrives with no memory of previous requests; the server genuinely forgets you between clicks. Without a cookie / the normal way: you would type your password on every page, or the server would have to guess who you are from your IP address, which breaks when many people share one address. Key terms before the code: Set-Cookie is the response header that asks the browser to store a cookie; Cookie is the request header the browser sends it back in; HttpOnly is a cookie attribute meaning page JavaScript cannot read it, which limits damage if a script is injected into the page; Path=/ means send this cookie for every path on the site; 401 means unauthorized, identify yourself first. How it works: (1) you log in; (2) the server creates a session record on its side and replies with Set-Cookie carrying only a random session id; (3) the browser stores it and attaches Cookie to later requests automatically; (4) the server looks the id up and knows which user this is; (5) logout deletes the server-side record, so the id becomes worthless. The real data lives on the server, the cookie is only a key. That is also the danger: whoever presents the key is treated as you, so stealing the session cookie means impersonating the user until the session expires. Use it when: login state, preferences and carts on websites. Not when: do not store the password itself, or sensitive data, inside a cookie, and do not trust cookie values the client could have edited; trust only the server-side record the id points to. In the code below: the same tiny server as the previous lesson, now with /login setting a session cookie and /me checking it, so the first call fails with 401 and the call after login succeeds.",
      he: "מה זה: עוגייה (cookie) היא זוג קטן של שם וערך שהשרת מבקש מהדפדפן לשמור ולשלוח בחזרה בבקשות הבאות. session הוא זיכרון בצד השרת של מי אתם אחרי התחברות, שמזוהה על ידי מזהה אקראי בתוך עוגייה. למה זה קיים: HTTP הוא stateless, כלומר כל בקשה מגיעה בלי זיכרון של בקשות קודמות; השרת באמת שוכח אתכם בין לחיצות. בלי עוגייה / בדרך הרגילה: הייתם מקלידים סיסמה בכל דף, או שהשרת היה צריך לנחש מי אתם מכתובת ה-IP, מה שנשבר כשאנשים רבים חולקים כתובת אחת. מושגים לפני הקוד: Set-Cookie היא כותרת התגובה שמבקשת מהדפדפן לשמור עוגייה; Cookie היא כותרת הבקשה שבה הדפדפן שולח אותה בחזרה; HttpOnly הוא מאפיין עוגייה שפירושו ש-JavaScript בדף לא יכול לקרוא אותה, מה שמגביל נזק אם סקריפט מוזרק לדף; Path=/ פירושו שלח את העוגייה הזו לכל נתיב באתר; 401 פירושו לא מורשה, קודם הזדהו. איך זה עובד: (1) מתחברים; (2) השרת יוצר רשומת session בצד שלו ועונה עם Set-Cookie שנושאת רק מזהה session אקראי; (3) הדפדפן שומר אותה ומצרף Cookie לבקשות הבאות אוטומטית; (4) השרת מחפש את המזהה ויודע איזה משתמש זה; (5) התנתקות מוחקת את הרשומה בצד השרת, כך שהמזהה הופך לחסר ערך. הנתונים האמיתיים חיים על השרת, העוגייה היא רק מפתח. זו גם הסכנה: מי שמציג את המפתח מטופל כמוכם, ולכן גניבת עוגיית ה-session פירושה התחזות למשתמש עד שה-session פג. מתי כן: מצב התחברות, העדפות ועגלות קניות באתרים. מתי לא: לא שומרים את הסיסמה עצמה, או נתונים רגישים, בתוך עוגייה, ולא סומכים על ערכי עוגייה שהלקוח יכול היה לערוך; סומכים רק על הרשומה בצד השרת שהמזהה מצביע עליה. בקוד למטה: אותו שרת קטן מהשיעור הקודם, עכשיו עם /login שמגדיר עוגיית session ו-/me שבודק אותה, כך שהקריאה הראשונה נכשלת ב-401 והקריאה אחרי ההתחברות מצליחה."
    },
    language: "Python",
    code: `import http.client
import json
import threading
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer


class Handler(BaseHTTPRequestHandler):
    def log_message(self, *args):
        pass  # silence the default request logging

    def send_json(self, status, payload, extra_headers=None):
        body = json.dumps(payload).encode()
        self.send_response(status)
        self.send_header("Content-Type", "application/json")
        self.send_header("Content-Length", str(len(body)))
        for name, value in (extra_headers or {}).items():
            self.send_header(name, value)
        self.end_headers()
        self.wfile.write(body)

    def do_GET(self):
        cookie = self.headers.get("Cookie", "")
        if self.path == "/login":
            # HttpOnly: JavaScript cannot read it. Path=/: send everywhere.
            self.send_json(200, {"message": "logged in"},
                           {"Set-Cookie": "session=abc123; HttpOnly; Path=/"})
        elif self.path == "/me":
            if "session=abc123" in cookie:
                self.send_json(200, {"user": "demo"})
            else:
                self.send_json(401, {"error": "no session cookie"})
        else:
            self.send_json(404, {"error": "not found"})


server = ThreadingHTTPServer(("127.0.0.1", 0), Handler)
port = server.server_address[1]
threading.Thread(target=server.serve_forever, daemon=True).start()


def request(path, headers=None):
    conn = http.client.HTTPConnection("127.0.0.1", port, timeout=2)
    conn.request("GET", path, headers=headers or {})
    response = conn.getresponse()
    text = response.read().decode()
    print(f"GET {path} -> {response.status} {response.reason} {text}")
    cookie = response.getheader("Set-Cookie")
    conn.close()
    return cookie


request("/me")                       # 401: no cookie yet, server forgets us
cookie = request("/login")           # server sets the session cookie
request("/me", headers={"Cookie": cookie.split(";")[0]})  # now 200
server.shutdown()`,
    output: `GET /me -> 401 Unauthorized {"error": "no session cookie"}
GET /login -> 200 OK {"message": "logged in"}
GET /me -> 200 OK {"user": "demo"}`,
    exercise: {
      en: "Change the session value the server expects and confirm /me returns 401 again even with a cookie present. Then write in two sentences why stealing the session cookie is as good as stealing the password for that session, and what HttpOnly does and does not protect against.",
      he: "שנו את ערך ה-session שהשרת מצפה לו ואשרו ש-/me מחזיר שוב 401 גם כשיש עוגייה. אחר כך כתבו בשני משפטים למה גניבת עוגיית ה-session שווה לגניבת הסיסמה עבור אותו session, ומפני מה HttpOnly מגן ומפני מה לא."
    },
    steps: [
      { en: "Lines 1-4: the same imports as the previous lesson: http.client for the client, json for bodies, threading for the background server, and the two server classes. Nothing new is needed for cookies; they are just headers.", he: "שורות 1-4: אותם ייבואים כמו בשיעור הקודם: http.client ללקוח, json לגופים, threading לשרת ברקע, ושתי מחלקות השרת. לא צריך שום דבר חדש לעוגיות; הן רק כותרות." },
      { en: "Line 7: defines Handler again, inheriting HTTP parsing from BaseHTTPRequestHandler. Only do_GET is needed here because login and identity check are both reads in this demo.", he: "שורה 7: מגדירה שוב את Handler, שיורשת פענוח HTTP מ-BaseHTTPRequestHandler. כאן צריך רק do_GET כי התחברות ובדיקת זהות הן שתיהן קריאות בהדגמה הזו." },
      { en: "Lines 8-9: silences the default request logging with pass, so the output shows only the three result lines from the client.", he: "שורות 8-9: משתיקה את רישום הבקשות המוגדר כברירת מחדל עם pass, כך שהפלט מציג רק את שלוש שורות התוצאה מהלקוח." },
      { en: "Line 11: send_json builds every response in one place, including optional extra headers. That extra_headers parameter is exactly how Set-Cookie will be sent at lines 25 to 26.", he: "שורה 11: send_json בונה כל תגובה במקום אחד, כולל כותרות נוספות אופציונליות. הפרמטר extra_headers הזה הוא בדיוק איך Set-Cookie יישלח בשורות 25 עד 26." },
      { en: "Line 12: turns the payload dictionary into JSON bytes in body, ready to write after the headers. The body says logged in or user demo; the cookie travels in a header, not in the body.", he: "שורה 12: הופכת את מילון ה-payload לבייטי JSON ב-body, מוכנים לכתיבה אחרי הכותרות. הגוף אומר logged in או user demo; העוגייה נוסעת בכותרת, לא בגוף." },
      { en: "Line 13: writes the status line with the given status: 200 for login and for recognized /me, 401 for unrecognized /me, 404 for unknown paths.", he: "שורה 13: כותבת את שורת הסטטוס עם הסטטוס הנתון: 200 להתחברות ול-/me מזוהה, 401 ל-/me לא מזוהה, 404 לנתיבים לא מוכרים." },
      { en: "Lines 14-15: sends Content-Type application/json and Content-Length with the body byte count, so the client knows the format and exactly how much to read.", he: "שורות 14-15: שולחת Content-Type application/json ו-Content-Length עם ספירת בייטי הגוף, כדי שהלקוח ידע את הפורמט ובדיוק כמה לקרוא." },
      { en: "Lines 16-17: sends each extra header. For the login response this loop sends Set-Cookie; for other responses extra_headers is None and the loop runs over an empty dictionary.", he: "שורות 16-17: שולחת כל כותרת נוספת. עבור תגובת ההתחברות הלולאה הזו שולחת Set-Cookie; עבור תגובות אחרות extra_headers הוא None והלולאה רצה על מילון ריק." },
      { en: "Line 18: end_headers writes the empty line separating headers from body. Set-Cookie must come before this line, which is why headers are sent first.", he: "שורה 18: end_headers כותב את השורה הריקה שמפרידה כותרות מגוף. Set-Cookie חייב לבוא לפני השורה הזו, ולכן כותרות נשלחות קודם." },
      { en: "Line 19: writes the JSON body bytes to the client, completing the response. The browser reads headers first, stores any cookie, then reads this body.", he: "שורה 19: כותבת את בייטי גוף ה-JSON ללקוח, ומשלימה את התגובה. הדפדפן קורא קודם כותרות, שומר כל עוגייה, ואז קורא את הגוף הזה." },
      { en: "Line 21: do_GET handles every GET request here; the path decides whether it is login, identity check or unknown. Real login is usually POST, because passwords must not travel in a URL.", he: "שורה 21: do_GET מטפלת בכל בקשת GET כאן; הנתיב מחליט אם זו התחברות, בדיקת זהות או לא מוכר. התחברות אמיתית היא בדרך כלל POST, כי סיסמאות אסור שייסעו ב-URL." },
      { en: "Line 22: reads the Cookie header from the request into cookie, defaulting to empty text if the browser sent none. This one line is the server asking: did you bring your key?", he: "שורה 22: קוראת את כותרת Cookie מהבקשה לתוך cookie, עם ברירת מחדל טקסט ריק אם הדפדפן לא שלח אף אחת. השורה האחת הזו היא השרת שואל: הבאתם את המפתח שלכם?" },
      { en: "Line 23: if the path is /login, this branch runs. In a real app credentials would be checked here first; the demo skips straight to issuing the session cookie.", he: "שורה 23: אם הנתיב הוא /login, הענף הזה רץ. באפליקציה אמיתית פרטי הזדהות היו נבדקים כאן קודם; ההדגמה קופצת ישר להנפקת עוגיית ה-session." },
      { en: "Line 24: a comment explaining the two attributes on the next lines: HttpOnly blocks JavaScript reading, Path=/ sends the cookie for every path. Attributes are instructions to the browser, not part of the value.", he: "שורה 24: הערה שמסבירה את שני המאפיינים בשורות הבאות: HttpOnly חוסם קריאת JavaScript, Path=/ שולח את העוגייה לכל נתיב. מאפיינים הם הוראות לדפדפן, לא חלק מהערך." },
      { en: "Lines 25-26: answers 200 logged in and passes the Set-Cookie extra header: session=abc123 is the name and random-looking id, then the attributes. In real code abc123 must be long, random and unpredictable, generated per login.", he: "שורות 25-26: עונה 200 logged in ומעבירה את כותרת Set-Cookie הנוספת: session=abc123 הוא השם והמזהה שנראה אקראי, ואז המאפיינים. בקוד אמיתי abc123 חייב להיות ארוך, אקראי ולא צפוי, מיוצר לכל התחברות." },
      { en: "Line 27: elif the path is /me, the identity check branch. This is the protected page that needs the cookie from login.", he: "שורה 27: elif הנתיב הוא /me, ענף בדיקת הזהות. זה הדף המוגן שצריך את העוגייה מההתחברות." },
      { en: "Line 28: checks whether the exact session pair appears in the Cookie header text from line 22. A real server looks the id up in its session store instead of comparing to one fixed value.", he: "שורה 28: בודקת אם זוג ה-session המדויק מופיע בטקסט כותרת Cookie משורה 22. שרת אמיתי מחפש את המזהה במאגר ה-session שלו במקום להשוות לערך קבוע אחד." },
      { en: "Line 29: cookie recognized, so answer 200 with the user. The server now knows who this is, even though HTTP itself remembered nothing; the cookie carried the key.", he: "שורה 29: העוגייה זוהתה, ולכן עונים 200 עם המשתמש. השרת עכשיו יודע מי זה, אף על פי ש-HTTP עצמו לא זכר דבר; העוגייה נשאה את המפתח." },
      { en: "Lines 30-31: no valid cookie, so answer 401 with an error. This is the first call in the output: the server treats us as a stranger until login.", he: "שורות 30-31: אין עוגייה תקפה, ולכן עונים 401 עם שגיאה. זו הקריאה הראשונה בפלט: השרת מתייחס אלינו כזרים עד ההתחברות." },
      { en: "Lines 32-33: any other path answers 404, same as the previous lesson. Unknown path and unknown identity are different problems with different codes.", he: "שורות 32-33: כל נתיב אחר עונה 404, כמו בשיעור הקודם. נתיב לא מוכר וזהות לא מוכרת הן בעיות שונות עם קודים שונים." },
      { en: "Lines 36-38: creates the server on 127.0.0.1 with a free port, reads the port into port, and starts serving in a background thread, exactly as before.", he: "שורות 36-38: יוצרת את השרת על 127.0.0.1 עם פורט פנוי, קוראת את הפורט לתוך port, ומתחילה להגיש ב-thread רקע, בדיוק כמו קודם." },
      { en: "Line 41: defines the client helper request(path, headers=None). It returns the Set-Cookie header value, because the caller needs to play the browser role and send it back.", he: "שורה 41: מגדירה את עזר הלקוח request(path, headers=None). הוא מחזיר את ערך כותרת Set-Cookie, כי הקורא צריך לשחק את תפקיד הדפדפן ולשלוח אותה בחזרה." },
      { en: "Line 42: opens a connection to the local server with a 2 second timeout. A fresh connection each call proves the memory is in the cookie, not in the connection.", he: "שורה 42: פותחת חיבור לשרת המקומי עם timeout של 2 שניות. חיבור חדש בכל קריאה מוכיח שהזיכרון בעוגייה, לא בחיבור." },
      { en: "Line 43: sends the GET request with the given headers, or an empty dictionary. On the third call these headers carry the Cookie pair back to the server.", he: "שורה 43: שולחת את בקשת ה-GET עם הכותרות הנתונות, או מילון ריק. בקריאה השלישית הכותרות האלה נושאות את זוג ה-Cookie בחזרה לשרת." },
      { en: "Line 44: waits for the response and parses it into response, status and headers separated. The Set-Cookie header, if any, is inside response now.", he: "שורה 44: מחכה לתגובה ומפענחת אותה לתוך response, סטטוס וכותרות מופרדים. כותרת Set-Cookie, אם יש, נמצאת עכשיו בתוך response." },
      { en: "Line 45: reads the body bytes and decodes them to text for printing. The body is the JSON message; identity information was in the headers.", he: "שורה 45: קוראת את בייטי הגוף ומפענחת אותם לטקסט להדפסה. הגוף הוא הודעת ה-JSON; מידע הזהות היה בכותרות." },
      { en: "Line 46: prints GET, path, status, reason and body, producing the three output lines: 401, then 200 logged in, then 200 user demo.", he: "שורה 46: מדפיסה GET, נתיב, סטטוס, סיבה וגוף, ומייצרת את שלוש שורות הפלט: 401, אחר כך 200 logged in, אחר כך 200 user demo." },
      { en: "Line 47: response.getheader('Set-Cookie') extracts the cookie instruction from the response headers into cookie, or None if the server set none. This is the browser storing step, done by hand.", he: "שורה 47: response.getheader('Set-Cookie') מחלץ את הוראת העוגייה מכותרות התגובה לתוך cookie, או None אם השרת לא הגדיר אף אחת. זה שלב השמירה של הדפדפן, נעשה ידנית." },
      { en: "Line 48: closes the connection. The cookie value survives in the variable, which is the point: memory lives in the stored cookie, not in an open connection.", he: "שורה 48: סוגרת את החיבור. ערך העוגייה שורד במשתנה, וזו הנקודה: הזיכרון חי בעוגייה השמורה, לא בחיבור פתוח." },
      { en: "Line 49: returns the cookie header value to the caller, so line 53 can save it and line 54 can send the pair back.", he: "שורה 49: מחזירה את ערך כותרת העוגייה לקורא, כדי ששורה 53 תוכל לשמור אותו ושורה 54 תוכל לשלוח את הזוג בחזרה." },
      { en: "Line 52: first call, GET /me with no headers. cookie at line 22 is empty, line 28 fails, answer 401. The server has forgotten us, because it never knew us.", he: "שורה 52: קריאה ראשונה, GET /me בלי כותרות. cookie בשורה 22 ריק, שורה 28 נכשלת, תשובה 401. השרת שכח אותנו, כי הוא אף פעם לא הכיר אותנו." },
      { en: "Line 53: GET /login; the response carries Set-Cookie, returned by line 49 and stored in cookie. The value includes attributes after semicolons, meant for the browser.", he: "שורה 53: GET /login; התגובה נושאת Set-Cookie, שמוחזר בשורה 49 ונשמר ב-cookie. הערך כולל מאפיינים אחרי נקודות-פסיק, שמיועדים לדפדפן." },
      { en: "Line 54: GET /me again, now sending Cookie with cookie.split(';')[0], only the session=abc123 pair before the first semicolon. Attributes are not sent back; only the pair is. Line 28 now matches and the answer is 200.", he: "שורה 54: GET /me שוב, עכשיו עם Cookie שמכיל cookie.split(';')[0], רק זוג session=abc123 שלפני הנקודה-פסיק הראשונה. מאפיינים לא נשלחים בחזרה; רק הזוג. שורה 28 עכשיו מתאימה והתשובה היא 200." },
      { en: "Line 55: server.shutdown() stops the background server so the program can end cleanly.", he: "שורה 55: server.shutdown() עוצר את שרת הרקע כדי שהתוכנית תוכל להסתיים בצורה נקייה." },
      { en: "Lines 52-54, short trace: /me without cookie gives 401; /login gives 200 plus Set-Cookie session=abc123; /me with Cookie session=abc123 gives 200 user demo. Same server, same path, the cookie made the difference.", he: "שורות 52-54, מעקב קצר: /me בלי עוגייה נותן 401; /login נותן 200 בתוספת Set-Cookie עם session=abc123; /me עם Cookie בשם session=abc123 נותן 200 user demo. אותו שרת, אותו נתיב, העוגייה עשתה את ההבדל." },
    ]
  },
  {
    id: "networks-rest-api-design",
    title: { en: "REST APIs: resources, JSON, endpoints, versions and errors", he: "REST API: משאבים, JSON, נקודות קצה, גרסאות ושגיאות" },
    level: "advanced",
    description: {
      en: "What it is: REST is a design style for web APIs. An API is the set of requests one program offers to other programs. In REST, resources, the nouns of your system like recipes or users, live at predictable URLs, and HTTP methods are the verbs: GET /recipes/3 reads recipe 3, DELETE /recipes/3 removes it, POST /recipes creates a new one. An endpoint is one such address plus method combination. Why it exists: every client, web, mobile or another server, already understands HTTP methods and status codes from the previous lessons, so a REST API needs almost no new language to learn. Without it / the normal way: endpoints become invented actions like /getRecipe or /deleteRecipeNow, each with its own rules, routes multiply, and every client must learn your private dialect. Key terms before the code: a collection is the list address, /v1/recipes; an item is one member, /v1/recipes/3; validation means checking input before accepting it; 422 means the request was well-formed JSON but semantically wrong, for example a missing title, different from 400 for broken JSON; 405 means the route exists but the method is not allowed there; versioning, the /v1/ in the path, lets a /v2/ change response shapes later without breaking old apps; pagination, splitting long lists into pages, is why lists are wrapped in an object like {recipes: [...]} instead of returned bare, so page information can be added later. How it works: (1) split the path into version, resource, optional id; (2) match method and shape to one operation; (3) validate input before changing anything; (4) answer with the right status and a consistent JSON shape; (5) for errors, always the same shape: a stable machine-readable code clients branch on, plus a human message. Use it when: designing any API other programs will call, especially when clients you do not control must keep working across your changes. Not when: a single internal function call does not need URLs and status codes; REST is for boundaries between programs. In the code below: a tiny in-memory router, no real server, shows list, create, read, validation error, missing resource, delete, and a v2 shape beside v1.",
      he: "מה זה: REST הוא סגנון תכנון ל-API של אינטרנט. API הוא קבוצת הבקשות שתוכנית אחת מציעה לתוכניות אחרות. ב-REST, משאבים (resources), שמות העצם של המערכת כמו מתכונים או משתמשים, חיים בכתובות URL צפויות, ושיטות HTTP הן הפעלים: GET /recipes/3 קורא את מתכון 3, DELETE /recipes/3 מוחק אותו, POST /recipes יוצר חדש. נקודת קצה (endpoint) היא שילוב אחד כזה של כתובת ושיטה. למה זה קיים: כל לקוח, אינטרנט, נייד או שרת אחר, כבר מבין שיטות HTTP וקודי סטטוס מהשיעורים הקודמים, ולכן REST API כמעט לא צריך שפה חדשה ללמוד. בלי זה / בדרך הרגילה: נקודות קצה הופכות לפעולות מומצאות כמו /getRecipe או /deleteRecipeNow, לכל אחת כללים משלה, נתיבים מתרבים, וכל לקוח חייב ללמוד את הניב הפרטי שלכם. מושגים לפני הקוד: אוסף (collection) הוא כתובת הרשימה, /v1/recipes; פריט (item) הוא חבר אחד, /v1/recipes/3; אימות (validation) פירושו בדיקת קלט לפני קבלתו; 422 פירושו שהבקשה הייתה JSON תקין אבל שגויה מבחינת משמעות, למשל כותרת חסרה, שונה מ-400 עבור JSON שבור; 405 פירושו שהנתיב קיים אבל השיטה לא מותרת שם; גרסאות, ה-/v1/ בנתיב, מאפשרות ל-/v2/ לשנות צורות תגובה אחר כך בלי לשבור אפליקציות ישנות; חלוקה לעמודים (pagination), פיצול רשימות ארוכות לעמודים, היא הסיבה שרשימות עטופות באובייקט כמו {recipes: [...]} במקום לחזור חשופות, כדי שאפשר יהיה להוסיף מידע עמודים אחר כך. איך זה עובד: (1) מפצלים את הנתיב לגרסה, משאב, מזהה אופציונלי; (2) מתאימים שיטה וצורה לפעולה אחת; (3) מאמתים קלט לפני שמשנים משהו; (4) עונים עם הסטטוס הנכון וצורת JSON עקבית; (5) לשגיאות, תמיד אותה צורה: קוד יציב שמכונה קוראת ולקוחות מסתעפים לפיו, בתוספת הודעה לבני אדם. מתי כן: בתכנון כל API שתוכניות אחרות יקראו לו, במיוחד כשלקוחות שלא בשליטתכם חייבים להמשיך לעבוד לאורך השינויים שלכם. מתי לא: קריאת פונקציה פנימית אחת לא צריכה כתובות URL וקודי סטטוס; REST הוא לגבולות בין תוכניות. בקוד למטה: מנתב קטן בזיכרון, בלי שרת אמיתי, מציג רשימה, יצירה, קריאה, שגיאת אימות, משאב חסר, מחיקה, וצורת v2 לצד v1."
    },
    language: "Python",
    code: `import json

# A REST API in miniature: resources are nouns, methods are verbs.
recipes = {
    1: {"id": 1, "title": "Chicken and rice", "minutes": 45},
    2: {"id": 2, "title": "Tomato soup", "minutes": 20},
}
next_id = 3


def error(status, code, message):
    # One error shape everywhere: clients branch on 'code', humans read
    # 'message'. Never make clients parse free text to decide what to do.
    return status, {"error": {"code": code, "message": message}}


def handle(method, path, body=None):
    global next_id
    parts = [piece for piece in path.split("/") if piece]

    # Version 2 renamed title -> name. Old clients keep using v1 safely.
    if parts == ["v2", "recipes"] and method == "GET":
        renamed = [{"id": r["id"], "name": r["title"]} for r in recipes.values()]
        return 200, {"recipes": renamed}

    if len(parts) < 2 or parts[0] != "v1" or parts[1] != "recipes":
        return error(404, "not_found", "Unknown route")

    if len(parts) == 2:  # the collection: /v1/recipes
        if method == "GET":
            return 200, {"recipes": list(recipes.values())}
        if method == "POST":
            if not body or "title" not in body:
                return error(422, "validation_error", "title is required")
            recipe = {"id": next_id, "title": body["title"],
                      "minutes": body.get("minutes", 30)}
            recipes[next_id] = recipe
            next_id += 1
            return 201, recipe

    if len(parts) == 3 and parts[2].isdigit():  # one item: /v1/recipes/3
        recipe_id = int(parts[2])
        if method == "GET":
            if recipe_id in recipes:
                return 200, recipes[recipe_id]
            return error(404, "recipe_not_found", f"No recipe {recipe_id}")
        if method == "DELETE":
            if recipes.pop(recipe_id, None) is not None:
                return 200, {"deleted": recipe_id}
            return error(404, "recipe_not_found", f"No recipe {recipe_id}")

    return error(405, "method_not_allowed", f"{method} not allowed here")


calls = [
    ("GET", "/v1/recipes", None),
    ("POST", "/v1/recipes", {"title": "Shakshuka", "minutes": 25}),
    ("GET", "/v1/recipes/3", None),
    ("POST", "/v1/recipes", {"minutes": 10}),       # missing title: 422
    ("GET", "/v1/recipes/99", None),                # missing resource: 404
    ("DELETE", "/v1/recipes/2", None),
    ("GET", "/v2/recipes", None),                   # new shape, same data
]
for method, path, body in calls:
    status, payload = handle(method, path, body)
    print(method, path, "->", status, json.dumps(payload, sort_keys=True))`,
    output: `GET /v1/recipes -> 200 {"recipes": [{"id": 1, "minutes": 45, "title": "Chicken and rice"}, {"id": 2, "minutes": 20, "title": "Tomato soup"}]}
POST /v1/recipes -> 201 {"id": 3, "minutes": 25, "title": "Shakshuka"}
GET /v1/recipes/3 -> 200 {"id": 3, "minutes": 25, "title": "Shakshuka"}
POST /v1/recipes -> 422 {"error": {"code": "validation_error", "message": "title is required"}}
GET /v1/recipes/99 -> 404 {"error": {"code": "recipe_not_found", "message": "No recipe 99"}}
DELETE /v1/recipes/2 -> 200 {"deleted": 2}
GET /v2/recipes -> 200 {"recipes": [{"id": 1, "name": "Chicken and rice"}, {"id": 3, "name": "Shakshuka"}]}`,
    exercise: {
      en: "Add a PATCH /v1/recipes/{id} endpoint that updates only the fields sent in the body, returns 422 when minutes is negative, and 404 for a missing id. Then write the three example calls a client developer would need in your documentation: success, validation error, and not found.",
      he: "הוסיפו נקודת קצה PATCH /v1/recipes/{id} שמעדכנת רק את השדות שנשלחו בגוף, מחזירה 422 כש-minutes שלילי, ו-404 למזהה חסר. אחר כך כתבו את שלוש קריאות הדוגמה שמפתח לקוח יצטרך בתיעוד שלכם: הצלחה, שגיאת אימות, ולא נמצא."
    },
    steps: [
      { en: "Line 1: imports json, used only at line 66 to print payloads as JSON text. The router itself works with Python dictionaries, which is what JSON becomes after parsing.", he: "שורה 1: מייבאת את json, שמשמש רק בשורה 66 כדי להדפיס payload-ים כטקסט JSON. המנתב עצמו עובד עם מילוני Python, שזה מה ש-JSON הופך להיות אחרי פענוח." },
      { en: "Line 3: a comment stating the whole design rule: resources are nouns, methods are verbs. Every route below follows it; no /getRecipe style actions appear.", he: "שורה 3: הערה שמציגה את כלל התכנון כולו: משאבים הם שמות עצם, שיטות הן פעלים. כל נתיב למטה עוקב אחריו; לא מופיעות פעולות בסגנון /getRecipe." },
      { en: "Lines 4-7: recipes is a dictionary from id to recipe dictionary, the in-memory database. Two recipes exist at the start, ids 1 and 2, each with id, title and minutes fields in the same shape.", he: "שורות 4-7: recipes הוא מילון ממזהה למילון מתכון, מסד הנתונים בזיכרון. שני מתכונים קיימים בהתחלה, מזהים 1 ו-2, לכל אחד שדות id, title ו-minutes באותה צורה." },
      { en: "Line 8: next_id starts at 3, the id the next created recipe will receive. Keeping it separate means ids are never reused, even after deletions.", he: "שורה 8: next_id מתחיל ב-3, המזהה שהמתכון הבא שייווצר יקבל. שמירתו בנפרד אומרת שמזהים אף פעם לא מנוצלים שוב, גם אחרי מחיקות." },
      { en: "Line 11: defines error(status, code, message), the one place that builds every error response. One shape everywhere is a design promise to clients.", he: "שורה 11: מגדירה את error(status, code, message), המקום האחד שבונה כל תגובת שגיאה. צורה אחת בכל מקום היא הבטחת תכנון ללקוחות." },
      { en: "Lines 12-13: comments explaining the split: code is for machines to branch on, message is for humans to read. Clients must never parse free text to decide what to do, because text gets reworded.", he: "שורות 12-13: הערות שמסבירות את החלוקה: code הוא למכונות להסתעף לפיו, message הוא לבני אדם לקרוא. לקוחות אסור שיפענחו טקסט חופשי כדי להחליט מה לעשות, כי טקסט מנוסח מחדש." },
      { en: "Line 14: returns a pair: the status number and a dictionary {error: {code, message}}. Every handle path below returns this same pair shape, success or failure, so the caller at line 65 always unpacks two values.", he: "שורה 14: מחזירה זוג: מספר הסטטוס ומילון {error: {code, message}}. כל מסלול ב-handle למטה מחזיר את אותה צורת זוג, הצלחה או כישלון, כך שהקורא בשורה 65 תמיד מפרק שני ערכים." },
      { en: "Line 17: defines handle(method, path, body=None), the router. It receives exactly what an HTTP request carries, method, path and parsed body, and returns status plus payload; a real server would wrap this with sockets.", he: "שורה 17: מגדירה את handle(method, path, body=None), המנתב. הוא מקבל בדיוק מה שבקשת HTTP נושאת, שיטה, נתיב וגוף מפוענח, ומחזיר סטטוס בתוספת payload; שרת אמיתי היה עוטף את זה ב-sockets." },
      { en: "Line 18: global next_id declares that this function may change the outer next_id variable at line 38. Without it, line 38 would create a local variable and ids would repeat.", he: "שורה 18: global next_id מצהיר שהפונקציה הזו יכולה לשנות את משתנה next_id החיצוני בשורה 38. בלעדיו, שורה 38 הייתה יוצרת משתנה מקומי ומזהים היו חוזרים." },
      { en: "Line 19: splits the path on slashes and drops empty pieces, so /v1/recipes/3 becomes the list [v1, recipes, 3]. Routing becomes simple list comparisons: version, resource, optional id. Real frameworks do this job with nicer syntax.", he: "שורה 19: מפצלת את הנתיב על לוכסנים ומשליכה חלקים ריקים, כך ש-/v1/recipes/3 הופך לרשימה [v1, recipes, 3]. הניתוב הופך להשוואות רשימה פשוטות: גרסה, משאב, מזהה אופציונלי. frameworks אמיתיים עושים את העבודה הזו עם תחביר נעים יותר." },
      { en: "Line 21: a comment: version 2 renamed the field title to name. This is the kind of change that breaks old clients if done in place, which is why it lives under /v2/.", he: "שורה 21: הערה: גרסה 2 שינתה את שם השדה title ל-name. זה סוג השינוי ששובר לקוחות ישנים אם עושים אותו במקום, ולכן הוא חי תחת /v2/." },
      { en: "Line 22: checks for exactly the v2 collection route with GET. It is checked before the v1 guard at line 26, otherwise v2 would be rejected as unknown.", he: "שורה 22: בודקת בדיוק את נתיב אוסף v2 עם GET. הוא נבדק לפני שומר ה-v1 בשורה 26, אחרת v2 היה נדחה כלא מוכר." },
      { en: "Line 23: builds renamed, a list where each recipe becomes {id, name} taking name from the old title field. Same data, new shape; minutes is dropped in v2, showing shapes may differ per version.", he: "שורה 23: בונה את renamed, רשימה שבה כל מתכון הופך ל-{id, name} כשה-name נלקח משדה title הישן. אותם נתונים, צורה חדשה; minutes מושמט ב-v2, מה שמראה שצורות יכולות להיות שונות לכל גרסה." },
      { en: "Line 24: returns 200 with the list wrapped as {recipes: renamed}. The wrapping object is where pagination information would go later without breaking clients.", he: "שורה 24: מחזירה 200 עם הרשימה עטופה כ-{recipes: renamed}. האובייקט העוטף הוא המקום שבו מידע חלוקה לעמודים ילך אחר כך בלי לשבור לקוחות." },
      { en: "Lines 26-27: the guard: if the path is too short, or version is not v1, or resource is not recipes, return 404 not_found. Everything below this line may assume a v1 recipes route.", he: "שורות 26-27: השומר: אם הנתיב קצר מדי, או הגרסה אינה v1, או המשאב אינו recipes, מחזירים 404 not_found. כל מה שמתחת לשורה הזו יכול להניח נתיב recipes של v1." },
      { en: "Line 29: if parts has exactly 2 pieces, this is the collection route /v1/recipes. Collection and item are different resources, so they get different handling blocks.", he: "שורה 29: אם ב-parts יש בדיוק 2 חלקים, זה נתיב האוסף /v1/recipes. אוסף ופריט הם משאבים שונים, ולכן הם מקבלים בלוקי טיפול שונים." },
      { en: "Lines 30-31: GET on the collection returns 200 with all recipes as a list wrapped in {recipes: [...]}. list(recipes.values()) turns the dictionary values into a list in insertion order.", he: "שורות 30-31: GET על האוסף מחזיר 200 עם כל המתכונים כרשימה עטופה ב-{recipes: [...]}. list(recipes.values()) הופך את ערכי המילון לרשימה בסדר ההכנסה." },
      { en: "Line 32: POST on the collection means create a new member. Same address as GET, different verb, different operation; that is the REST idea in one line.", he: "שורה 32: POST על האוסף פירושו ליצור חבר חדש. אותה כתובת כמו GET, פועל שונה, פעולה שונה; זה רעיון ה-REST בשורה אחת." },
      { en: "Lines 33-34: validation before creation: if body is missing or has no title, return 422 validation_error. Nothing was changed yet, so a rejected request leaves the data clean.", he: "שורות 33-34: אימות לפני יצירה: אם body חסר או אין בו title, מחזירים 422 validation_error. שום דבר עוד לא שונה, ולכן בקשה שנדחתה משאירה את הנתונים נקיים." },
      { en: "Lines 35-36: builds the new recipe dictionary: id from next_id, title from the body, minutes from the body or default 30 if absent. The server assigns the id, never the client.", he: "שורות 35-36: בונה את מילון המתכון החדש: id מ-next_id, title מהגוף, minutes מהגוף או ברירת מחדל 30 אם חסר. השרת מקצה את המזהה, אף פעם לא הלקוח." },
      { en: "Line 37: stores the recipe in the dictionary under its id, so later GET /v1/recipes/3 can find it. Until this line, the recipe existed only as a local variable.", he: "שורה 37: שומרת את המתכון במילון תחת המזהה שלו, כדי ש-GET /v1/recipes/3 מאוחר יותר יוכל למצוא אותו. עד השורה הזו, המתכון היה קיים רק כמשתנה מקומי." },
      { en: "Line 38: next_id increases by 1, so the next creation gets 4. This is the line that needed the global declaration at line 18.", he: "שורה 38: next_id גדל ב-1, כך שהיצירה הבאה מקבלת 4. זו השורה שהצטרכה את הצהרת global בשורה 18." },
      { en: "Line 39: returns 201 with the created recipe, including its new id. The client learns the id from the response instead of guessing it.", he: "שורה 39: מחזירה 201 עם המתכון שנוצר, כולל המזהה החדש שלו. הלקוח לומד את המזהה מהתגובה במקום לנחש אותו." },
      { en: "Line 41: if parts has 3 pieces and the third is digits, this is an item route like /v1/recipes/3. isdigit rejects /v1/recipes/abc here, which then falls through to 405 at line 52 in this miniature.", he: "שורה 41: אם ב-parts יש 3 חלקים והשלישי הוא ספרות, זה נתיב פריט כמו /v1/recipes/3. isdigit דוחה כאן את /v1/recipes/abc, שנופל אז ל-405 בשורה 52 במיניאטורה הזו." },
      { en: "Line 42: converts the id text to int recipe_id, because dictionary keys are numbers. Path pieces always arrive as text; converting once here keeps comparisons below simple.", he: "שורה 42: ממירה את טקסט המזהה ל-int בשם recipe_id, כי מפתחות המילון הם מספרים. חלקי נתיב תמיד מגיעים כטקסט; המרה אחת כאן שומרת את ההשוואות למטה פשוטות." },
      { en: "Lines 43-45: GET on an item: if the id exists, return 200 with that recipe dictionary. This is the read-one operation clients use after creating or listing.", he: "שורות 43-45: GET על פריט: אם המזהה קיים, מחזירים 200 עם מילון המתכון הזה. זו פעולת קריאת האחד שלקוחות משתמשים בה אחרי יצירה או רשימה." },
      { en: "Line 46: GET for a missing id returns 404 recipe_not_found with the id in the message. The code is specific, recipe_not_found, so clients can tell it apart from an unknown route.", he: "שורה 46: GET למזהה חסר מחזיר 404 recipe_not_found עם המזהה בהודעה. הקוד ספציפי, recipe_not_found, כך שלקוחות יכולים להבדיל אותו מנתיב לא מוכר." },
      { en: "Line 47: DELETE on an item route. Same address as GET item, different verb. No body is needed; the id in the path says what to remove.", he: "שורה 47: DELETE על נתיב פריט. אותה כתובת כמו GET פריט, פועל שונה. לא צריך גוף; המזהה בנתיב אומר מה להסיר." },
      { en: "Line 48: recipes.pop(recipe_id, None) removes and returns the recipe, or None if absent. One call both deletes and tells us whether it existed.", he: "שורה 48: recipes.pop(recipe_id, None) מסיר ומחזיר את המתכון, או None אם איננו. קריאה אחת גם מוחקת וגם אומרת לנו אם הוא היה קיים." },
      { en: "Line 49: if something was removed, return 200 with {deleted: id}, confirming exactly what was deleted. Some APIs return 204 no content instead; either is fine if consistent.", he: "שורה 49: אם משהו הוסר, מחזירים 200 עם {deleted: id}, שמאשר בדיוק מה נמחק. חלק מה-APIs מחזירים 204 בלי תוכן במקום זאת; כל אחד מהם בסדר אם הוא עקבי." },
      { en: "Line 50: DELETE for a missing id returns the same 404 recipe_not_found as GET. Whether deleting twice should be 404 or success is a design choice; here it is consistent and documented by the code.", he: "שורה 50: DELETE למזהה חסר מחזיר את אותו 404 recipe_not_found כמו GET. האם מחיקה פעמיים צריכה להיות 404 או הצלחה היא בחירת תכנון; כאן היא עקבית ומתועדת בקוד." },
      { en: "Line 52: anything reaching here matched a route shape but no method, so 405 method_not_allowed. The resource exists, the verb does not; saying so saves client developers an hour of guessing.", he: "שורה 52: כל מה שמגיע לכאן התאים לצורת נתיב אבל לא לשיטה, ולכן 405 method_not_allowed. המשאב קיים, הפועל לא; אמירת זאת חוסכת למפתחי לקוח שעה של ניחושים." },
      { en: "Lines 55-63: calls is the demonstration script: seven method, path, body triples in order: list, create Shakshuka, read id 3, create without title, read missing 99, delete id 2, list v2. Order matters because later calls see earlier changes.", he: "שורות 55-63: calls הוא תסריט ההדגמה: שבע שלשות של שיטה, נתיב, גוף לפי הסדר: רשימה, יצירת Shakshuka, קריאת מזהה 3, יצירה בלי כותרת, קריאת 99 החסר, מחיקת מזהה 2, רשימת v2. הסדר חשוב כי קריאות מאוחרות רואות שינויים מוקדמים." },
      { en: "Line 64: the loop unpacks each triple into method, path, body, one call per pass, in list order. State carries over: the Shakshuka created in call 2 exists for call 3.", he: "שורה 64: הלולאה מפרקת כל שלשה לתוך method, path, body, קריאה אחת לכל סיבוב, לפי סדר הרשימה. המצב עובר הלאה: ה-Shakshuka שנוצרה בקריאה 2 קיימת לקריאה 3." },
      { en: "Line 65: status, payload = handle(...) runs the router and unpacks the pair every path returns. This is the moment routing, validation and state change actually happen for this call.", he: "שורה 65: status, payload = handle(...) מריץ את המנתב ומפרק את הזוג שכל מסלול מחזיר. זה הרגע שבו ניתוב, אימות ושינוי מצב באמת קורים לקריאה הזו." },
      { en: "Line 66: prints method, path, status and the payload as JSON with sorted keys, so output order is stable and readable. Seven passes produce the seven output lines.", he: "שורה 66: מדפיסה שיטה, נתיב, סטטוס ואת ה-payload כ-JSON עם מפתחות ממוינים, כך שסדר הפלט יציב וקריא. שבעה סיבובים מייצרים את שבע שורות הפלט." },
      { en: "Lines 55-66, short trace: list shows ids 1 and 2; POST creates Shakshuka as id 3 with 201; GET 3 reads it; POST without title gets 422; GET 99 gets 404; DELETE 2 removes Tomato soup; v2 list shows ids 1 and 3 with name instead of title.", he: "שורות 55-66, מעקב קצר: רשימה מציגה מזהים 1 ו-2; POST יוצר Shakshuka כמזהה 3 עם 201; GET 3 קורא אותו; POST בלי כותרת מקבל 422; GET 99 מקבל 404; DELETE 2 מסיר Tomato soup; רשימת v2 מציגה מזהים 1 ו-3 עם name במקום title." },
    ]
  },
  {
    id: "networks-consuming-apis-python",
    title: { en: "Calling APIs with requests: timeout, retry, rate limits, API keys", he: "קריאה ל-API עם requests: timeout, retry, הגבלת קצב ומפתחות API" },
    level: "advanced",
    description: {
      en: "What it is: consuming an API means your program is the client calling another program's endpoints, here with the requests library, a popular Python package you install with pip. The happy path is one line; production code is mostly about what happens when the other side is slow, busy or down. Why it exists: your program does not control the network or the other server, so failures are normal events to handle, not rare surprises. Key terms before the code: a timeout is a maximum waiting time after which you give up instead of hanging forever; requests accepts a pair, connect timeout and read timeout, bounding each phase separately; a retry is trying again after a failure; backoff means waiting longer between retries, 1, 2, 4 seconds, often with jitter, a little randomness so many clients do not retry in lockstep; a rate limit is a server rule capping how many requests you may send in a period, answered with status 429 too many requests; Retry-After is a response header where the server tells you exactly how long to wait; an API key is a secret string identifying your application, sent in the Authorization header as Bearer plus the key; an environment variable is a named value supplied by the running environment, outside the code, where secrets belong; idempotency means repeating a request has the same effect as doing it once, and an idempotency key is a unique id the server uses to deduplicate retries. How it works: (1) read the key from the environment; (2) send the request with headers and a timeout; (3) on 200, use the data; (4) on 429 or 5xx, wait as Retry-After says or back off, then retry, a limited number of times; (5) on other 4xx, stop, because the request itself is wrong and retrying changes nothing. Without timeouts / the normal way: a stuck connection hangs your program forever. Without polite retry: hammering a rate-limited API makes the limit worse, and blindly retrying a POST that creates something can create duplicates when the first response was lost. Use retry when: the failure can plausibly succeed later and the operation is safe to repeat. Not when: never commit API keys to Git or print them in logs, and never retry 401 or 404 hoping they change. In the code below: a local demo API rate-limits the first call with 429 and Retry-After, and the client waits and succeeds on the second attempt.",
      he: "מה זה: צריכת API פירושה שהתוכנית שלכם היא הלקוח שקורא לנקודות הקצה של תוכנית אחרת, כאן עם ספריית requests, חבילת Python פופולרית שמתקינים עם pip. המסלול השמח הוא שורה אחת; קוד production הוא בעיקר על מה שקורה כשהצד השני איטי, עסוק או למטה. למה זה קיים: התוכנית שלכם לא שולטת ברשת או בשרת האחר, ולכן כשלים הם אירועים רגילים לטפל בהם, לא הפתעות נדירות. מושגים לפני הקוד: timeout הוא זמן המתנה מרבי שאחריו מוותרים במקום להיתקע לנצח; requests מקבל זוג, timeout של חיבור ו-timeout של קריאה, שמגביל כל שלב בנפרד; retry הוא ניסיון נוסף אחרי כשל; backoff פירושו המתנה ארוכה יותר בין ניסיונות, 1, 2, 4 שניות, לרוב עם jitter, מעט אקראיות כדי שלקוחות רבים לא ינסו שוב באותו קצב בדיוק; הגבלת קצב (rate limit) היא כלל שרת שמגביל כמה בקשות מותר לשלוח בתקופה, ונענה בסטטוס 429 יותר מדי בקשות; Retry-After היא כותרת תגובה שבה השרת אומר בדיוק כמה לחכות; מפתח API הוא מחרוזת סודית שמזהה את האפליקציה שלכם, נשלחת בכותרת Authorization כ-Bearer בתוספת המפתח; משתנה סביבה הוא ערך עם שם שמסופק על ידי סביבת ההרצה, מחוץ לקוד, ושם סודות שייכים; idempotency פירושו שחזרה על בקשה יש לה אותו אפקט כמו לעשות אותה פעם אחת, ומפתח idempotency הוא מזהה יחיד שהשרת משתמש בו כדי למנוע כפילויות מניסיונות חוזרים. איך זה עובד: (1) קוראים את המפתח מהסביבה; (2) שולחים את הבקשה עם כותרות ו-timeout; (3) ב-200, משתמשים בנתונים; (4) ב-429 או 5xx, מחכים כפי ש-Retry-After אומר או עושים backoff, ואז מנסים שוב, מספר מוגבל של פעמים; (5) ב-4xx אחר, עוצרים, כי הבקשה עצמה שגויה וניסיון חוזר לא משנה כלום. בלי timeout / בדרך הרגילה: חיבור תקוע תוקע את התוכנית לנצח. בלי retry מנומס: הלימה ב-API מוגבל קצב מחמירה את ההגבלה, וניסיון חוזר עיוור של POST שיוצר משהו יכול ליצור כפילויות כשהתגובה הראשונה אבדה. מתי כן retry: כשהכשל יכול באופן סביר להצליח אחר כך והפעולה בטוחה לחזרה. מתי לא: לעולם לא מכניסים מפתחות API ל-Git או מדפיסים אותם בלוגים, ולעולם לא מנסים שוב 401 או 404 בתקווה שישתנו. בקוד למטה: API הדגמה מקומי מגביל קצב בקריאה הראשונה עם 429 ו-Retry-After, והלקוח מחכה ומצליח בניסיון השני."
    },
    language: "Python",
    code: `import json
import os
import threading
import time
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

import requests  # pip install requests

# A local demo API: the first /data call is rate limited (429),
# the second succeeds. The demo key is 'demo-key'.
attempts = {"count": 0}


class Handler(BaseHTTPRequestHandler):
    def log_message(self, *args):
        pass

    def send_json(self, status, payload, extra_headers=None):
        body = json.dumps(payload).encode()
        self.send_response(status)
        self.send_header("Content-Type", "application/json")
        self.send_header("Content-Length", str(len(body)))
        for name, value in (extra_headers or {}).items():
            self.send_header(name, value)
        self.end_headers()
        self.wfile.write(body)

    def do_GET(self):
        if self.path == "/health":
            self.send_json(200, {"status": "ok"})
        elif self.headers.get("Authorization") != "Bearer demo-key":
            self.send_json(401, {"error": "bad API key"})
        else:
            attempts["count"] += 1
            if attempts["count"] == 1:
                self.send_json(429, {"error": "rate limited"},
                               {"Retry-After": "0"})
            else:
                self.send_json(200, {"recipes": 3})


server = ThreadingHTTPServer(("127.0.0.1", 0), Handler)
base = f"http://127.0.0.1:{server.server_address[1]}"
threading.Thread(target=server.serve_forever, daemon=True).start()

# Secrets come from the environment, never from source code.
api_key = os.environ.get("RECIPES_API_KEY", "demo-key")
headers = {"Authorization": f"Bearer {api_key}", "Accept": "application/json"}

for attempt in range(1, 4):
    # timeout=(connect, read): both phases are bounded, no hanging forever.
    response = requests.get(base + "/data", headers=headers, timeout=(2, 5))
    print(f"attempt {attempt}: HTTP {response.status_code}")
    if response.status_code == 200:
        print("data:", response.json())
        break
    if response.status_code in (429, 500, 502, 503):
        # Honor Retry-After when present, else back off: 1s, 2s, 4s...
        wait = float(response.headers.get("Retry-After", 2 ** (attempt - 1)))
        print(f"  server asked us to slow down, waiting {wait:.0f}s")
        time.sleep(min(wait, 2))  # capped here so the demo stays fast
    else:
        response.raise_for_status()  # 4xx client errors: retrying will not help

server.shutdown()`,
    output: `attempt 1: HTTP 429
  server asked us to slow down, waiting 0s
attempt 2: HTTP 200
data: {'recipes': 3}`,
    exercise: {
      en: "Change the demo server to return 500 twice before succeeding and watch the backoff waits grow. Then make it return 401 and confirm the code stops immediately. Write one sentence on why retrying a 401 is pointless while retrying a 429 is correct, and one on why retrying a creating POST can duplicate data.",
      he: "שנו את שרת ההדגמה כך שיחזיר 500 פעמיים לפני הצלחה וצפו בזמני ההמתנה של ה-backoff גדלים. אחר כך גרמו לו להחזיר 401 ואשרו שהקוד עוצר מיד. כתבו משפט אחד למה ניסיון חוזר של 401 הוא חסר טעם בעוד ניסיון חוזר של 429 הוא נכון, ומשפט אחד למה ניסיון חוזר של POST יוצר יכול לשכפל נתונים."
    },
    steps: [
      { en: "Lines 1-4: imports json for bodies, os for environment variables, threading for the background demo server, and time for sleeping between retries. Each import is used below; nothing decorative.", he: "שורות 1-4: מייבאות json לגופים, os למשתני סביבה, threading לשרת ההדגמה ברקע, ו-time לשינה בין ניסיונות חוזרים. כל ייבוא משמש למטה; שום דבר לא לקישוט." },
      { en: "Line 5: imports the server classes for the demo API. The demo server exists so the client behavior, timeout and retry, can be shown without depending on a real external API.", he: "שורה 5: מייבאת את מחלקות השרת עבור API ההדגמה. שרת ההדגמה קיים כדי שהתנהגות הלקוח, timeout ו-retry, תוכל להיראות בלי תלות ב-API חיצוני אמיתי." },
      { en: "Line 7: imports requests, the client library this lesson teaches. The comment notes it is installed with pip; the next lesson shows urllib, which needs no install.", he: "שורה 7: מייבאת את requests, ספריית הלקוח שהשיעור הזה מלמד. ההערה מציינת שמתקינים אותה עם pip; השיעור הבא מציג את urllib, שלא צריך התקנה." },
      { en: "Lines 9-10: comments describing the demo contract: first /data call is rate limited with 429, second succeeds, demo key is demo-key. Knowing the script makes the client output predictable.", he: "שורות 9-10: הערות שמתארות את חוזה ההדגמה: קריאת /data הראשונה מוגבלת קצב עם 429, השנייה מצליחה, מפתח ההדגמה הוא demo-key. הכרת התסריט הופכת את פלט הלקוח לצפוי." },
      { en: "Line 11: attempts is a dictionary holding a counter starting at 0. A dictionary is used so the handler method can mutate the count and the change persists between requests.", he: "שורה 11: attempts הוא מילון שמחזיק מונה שמתחיל ב-0. משתמשים במילון כדי שמתודת ה-handler תוכל לשנות את הספירה והשינוי יישאר בין בקשות." },
      { en: "Line 14: defines Handler, the demo API logic, inheriting HTTP parsing. Only do_GET is needed because the client only reads in this lesson.", he: "שורה 14: מגדירה את Handler, לוגיקת API ההדגמה, שיורשת פענוח HTTP. צריך רק do_GET כי הלקוח רק קורא בשיעור הזה." },
      { en: "Lines 15-16: silences default request logging, so output shows only the client attempt lines we print ourselves.", he: "שורות 15-16: משתיקה את רישום הבקשות המוגדר כברירת מחדל, כך שהפלט מציג רק את שורות הניסיון של הלקוח שאנחנו מדפיסים בעצמנו." },
      { en: "Line 18: send_json builds every demo response in one place: status, payload and optional extra headers, the same helper as previous lessons.", he: "שורה 18: send_json בונה כל תגובת הדגמה במקום אחד: סטטוס, payload וכותרות נוספות אופציונליות, אותו עזר כמו בשיעורים הקודמים." },
      { en: "Lines 19-26: turns payload into JSON bytes, writes status line, Content-Type and Content-Length headers, any extra headers, the separating empty line, then the body bytes. Retry-After will travel through the extra headers loop at lines 23 to 24.", he: "שורות 19-26: הופכת payload לבייטי JSON, כותבת שורת סטטוס, כותרות Content-Type ו-Content-Length, כל כותרות נוספות, את השורה הריקה המפרידה, ואז את בייטי הגוף. Retry-After ייסע דרך לולאת הכותרות הנוספות בשורות 23 עד 24." },
      { en: "Line 28: do_GET handles each GET request to the demo API. The path and the Authorization header decide which of the three answers below is sent.", he: "שורה 28: do_GET מטפלת בכל בקשת GET ל-API ההדגמה. הנתיב וכותרת Authorization מחליטים איזו משלוש התשובות למטה נשלחת." },
      { en: "Lines 29-30: /health answers 200 ok without a key. Health endpoints like this are how systems check a service is alive; the next lesson calls it with urllib.", he: "שורות 29-30: /health עונה 200 ok בלי מפתח. נקודות קצה של בריאות כאלה הן איך מערכות בודקות ששירות חי; השיעור הבא קורא לה עם urllib." },
      { en: "Lines 31-32: if the Authorization header is not exactly Bearer demo-key, answer 401 bad API key. This is the failure retrying cannot fix: the key itself is wrong.", he: "שורות 31-32: אם כותרת Authorization אינה בדיוק Bearer demo-key, עונים 401 bad API key. זה הכשל ש-retry לא יכול לתקן: המפתח עצמו שגוי." },
      { en: "Line 34: attempts count increases by 1 for each authorized /data call. First call makes it 1, second makes it 2; that count drives the rate limit simulation.", he: "שורה 34: ספירת attempts גדלה ב-1 לכל קריאת /data מורשית. קריאה ראשונה הופכת אותה ל-1, שנייה ל-2; הספירה הזו מניעה את סימולציית הגבלת הקצב." },
      { en: "Lines 35-37: on the first authorized call, answer 429 rate limited with extra header Retry-After 0, meaning wait 0 seconds. A real API would send a real wait like 30 or 60.", he: "שורות 35-37: בקריאה המורשית הראשונה, עונים 429 rate limited עם כותרת נוספת Retry-After 0, כלומר חכו 0 שניות. API אמיתי היה שולח המתנה אמיתית כמו 30 או 60." },
      { en: "Lines 38-39: from the second authorized call on, answer 200 with {recipes: 3}. The rate limit window has passed, in the simulation by construction.", he: "שורות 38-39: מהקריאה המורשית השנייה והלאה, עונים 200 עם {recipes: 3}. חלון הגבלת הקצב עבר, בסימולציה לפי הבנייה." },
      { en: "Line 42: creates the demo server on 127.0.0.1 with a free port. Local only, so the lesson runs anywhere with no account and no real API key.", he: "שורה 42: יוצרת את שרת ההדגמה על 127.0.0.1 עם פורט פנוי. מקומי בלבד, כך שהשיעור רץ בכל מקום בלי חשבון ובלי מפתח API אמיתי." },
      { en: "Line 43: base is the root URL built from the chosen port, for example http://127.0.0.1:54321. Client calls append /data to it at line 52.", he: "שורה 43: base הוא כתובת ה-URL השורשית שנבנית מהפורט שנבחר, למשל http://127.0.0.1:54321. קריאות הלקוח מוסיפות לה /data בשורה 52." },
      { en: "Line 44: starts the demo server in a background daemon thread, so the client code below can call it while it listens.", he: "שורה 44: מתחילה את שרת ההדגמה ב-thread רקע מסוג daemon, כדי שקוד הלקוח למטה יוכל לקרוא לו בזמן שהוא מאזין." },
      { en: "Line 46: a comment stating the secret rule before the line that follows it: secrets come from the environment, never from source code that gets committed and shared.", he: "שורה 46: הערה שמציגה את כלל הסוד לפני השורה שאחריה: סודות מגיעים מהסביבה, אף פעם לא מקוד מקור שנכנס ל-commit ומשותף." },
      { en: "Line 47: reads RECIPES_API_KEY from the environment into api_key, falling back to demo-key only so this lesson runs without setup. In production there must be no fallback secret in code; fail loudly if the variable is missing.", he: "שורה 47: קוראת את RECIPES_API_KEY מהסביבה לתוך api_key, עם נפילה ל-demo-key רק כדי שהשיעור הזה ירוץ בלי הכנה. ב-production אסור שיהיה סוד גיבוי בקוד; נכשלים ברעש אם המשתנה חסר." },
      { en: "Line 48: builds request headers: Authorization Bearer plus the key, proving identity, and Accept application/json, telling the server which format we want back. The key is never printed, so logs stay safe to share.", he: "שורה 48: בונה כותרות בקשה: Authorization Bearer בתוספת המפתח, שמוכיח זהות, ו-Accept application/json, שאומר לשרת איזה פורמט אנחנו רוצים בחזרה. המפתח אף פעם לא מודפס, כך שלוגים נשארים בטוחים לשיתוף." },
      { en: "Line 50: the retry loop runs at most 3 attempts, numbered 1, 2, 3. A limit is essential: retrying forever turns a down API into a hung program.", he: "שורה 50: לולאת ה-retry רצה לכל היותר 3 ניסיונות, ממוספרים 1, 2, 3. הגבלה חיונית: ניסיון חוזר לנצח הופך API למטה לתוכנית תקועה." },
      { en: "Line 51: a comment explaining the timeout pair on the next line: connect phase and read phase are bounded separately, so neither can hang forever.", he: "שורה 51: הערה שמסבירה את זוג ה-timeout בשורה הבאה: שלב החיבור ושלב הקריאה מוגבלים בנפרד, כך שאף אחד לא יכול להיתקע לנצח." },
      { en: "Line 52: requests.get sends GET to base plus /data with our headers and timeout=(2, 5): at most 2 seconds to connect, 5 to read. The result, whatever status, lands in response; requests does not raise for 429 by itself.", he: "שורה 52: requests.get שולח GET ל-base בתוספת /data עם הכותרות שלנו ו-timeout=(2, 5): לכל היותר 2 שניות להתחבר, 5 לקרוא. התוצאה, בכל סטטוס, נוחתת ב-response; requests לא זורק עבור 429 בעצמו." },
      { en: "Line 53: prints the attempt number and status code, producing attempt 1: HTTP 429, then attempt 2: HTTP 200. This line makes the retry visible instead of silent.", he: "שורה 53: מדפיסה את מספר הניסיון וקוד הסטטוס, ומייצרת attempt 1: HTTP 429, אחר כך attempt 2: HTTP 200. השורה הזו הופכת את ה-retry לנראה במקום שקט." },
      { en: "Lines 54-56: on 200, print the parsed JSON data and break out of the loop. response.json() parses the body for us; break means success ends retrying immediately.", he: "שורות 54-56: ב-200, מדפיסים את נתוני ה-JSON המפוענחים ויוצאים מהלולאה עם break. response.json() מפענח את הגוף עבורנו; break אומר שהצלחה מסיימת retry מיד." },
      { en: "Line 57: only 429 and the listed 5xx codes enter the retry branch, because only they can plausibly succeed later: rate limit passes, server recovers. Other codes fall to the else.", he: "שורה 57: רק 429 וקודי ה-5xx הרשומים נכנסים לענף ה-retry, כי רק הם יכולים באופן סביר להצליח אחר כך: הגבלת קצב עוברת, שרת מתאושש. קודים אחרים נופלים ל-else." },
      { en: "Line 58: a comment: honor Retry-After when present, else exponential backoff 1, 2, 4 seconds. The server instruction beats our guess, because the server knows its own limit window.", he: "שורה 58: הערה: לכבד Retry-After כשקיים, אחרת backoff מעריכי 1, 2, 4 שניות. הוראת השרת מנצחת את הניחוש שלנו, כי השרת מכיר את חלון ההגבלה שלו." },
      { en: "Line 59: wait is the Retry-After header as a float if present, else 2 to the power of attempt minus 1: attempt 1 waits 1, attempt 2 waits 2, attempt 3 waits 4. Here Retry-After is 0, so wait is 0.", he: "שורה 59: wait הוא כותרת Retry-After כ-float אם קיימת, אחרת 2 בחזקת attempt פחות 1: ניסיון 1 מחכה 1, ניסיון 2 מחכה 2, ניסיון 3 מחכה 4. כאן Retry-After הוא 0, ולכן wait הוא 0." },
      { en: "Line 60: prints how long we will wait, so a human watching logs sees the client slowing down on purpose, not freezing. Output: server asked us to slow down, waiting 0s.", he: "שורה 60: מדפיסה כמה זמן נחכה, כדי שאדם שצופה בלוגים יראה את הלקוח מאט בכוונה, לא קופא. פלט: server asked us to slow down, waiting 0s." },
      { en: "Line 61: time.sleep pauses for wait seconds, capped at 2 in this demo so a huge Retry-After cannot stall the lesson. Real code usually honors the full wait or gives up past a budget. Then the loop retries.", he: "שורה 61: time.sleep עוצר ל-wait שניות, מוגבל ל-2 בהדגמה הזו כדי ש-Retry-After ענק לא יתקע את השיעור. קוד אמיתי בדרך כלל מכבד את ההמתנה המלאה או מוותר מעבר לתקציב. אחר כך הלולאה מנסה שוב." },
      { en: "Lines 62-63: any other status, like 401 or 404, calls raise_for_status(), which raises an exception immediately. Retrying a wrong key or wrong path would fail identically forever, so surfacing it at once is correct.", he: "שורות 62-63: כל סטטוס אחר, כמו 401 או 404, קורא ל-raise_for_status(), שזורק חריגה מיד. ניסיון חוזר של מפתח שגוי או נתיב שגוי היה נכשל זהה לנצח, ולכן הצפתו מיד היא נכונה." },
      { en: "Line 65: server.shutdown() stops the demo server after the client finished, so the program ends cleanly.", he: "שורה 65: server.shutdown() עוצר את שרת ההדגמה אחרי שהלקוח סיים, כך שהתוכנית מסתיימת בצורה נקייה." },
      { en: "Lines 50-56, short trace: attempt 1 gets 429 with Retry-After 0, prints waiting 0s, sleeps 0; attempt 2 gets 200, prints data recipes 3 and breaks. Two calls, one polite wait, success.", he: "שורות 50-56, מעקב קצר: ניסיון 1 מקבל 429 עם Retry-After 0, מדפיס waiting 0s, ישן 0; ניסיון 2 מקבל 200, מדפיס data recipes 3 ויוצא. שתי קריאות, המתנה מנומסת אחת, הצלחה." },
    ]
  },
  {
    id: "networks-urllib-standard-library",
    title: { en: "Calling APIs with urllib: the standard library, no installs", he: "קריאה ל-API עם urllib: הספרייה הסטנדרטית, בלי התקנות" },
    level: "advanced",
    description: {
      en: "What it is: urllib is the HTTP client built into Python's standard library, the set of modules that ship with Python itself, so it needs no installation. You already know the client job from the previous lesson: send a request with headers and a timeout, read status and body, handle failures. This lesson is the same job with the built-in tool, and where it feels different. Why it exists: scripts on locked-down machines, installers and small tools often cannot pip install anything, and for one simple call a dependency is not worth it. Key terms before the code: a Request object packages the URL and headers before sending; urlopen opens that request and returns a response you read bytes from; unlike requests, urllib raises an exception, HTTPError, for 4xx and 5xx statuses instead of returning the response, so error handling is try/except shaped; timeout still applies and still matters, exactly as before. How it works: (1) build a Request with URL and headers; (2) urlopen with a timeout sends it; (3) read the body bytes and decode JSON yourself with json.loads; (4) the with block closes the connection. Without requests / the normal way: everything is a few more manual steps, building the request, decoding bytes, catching HTTPError, but nothing is impossible. Use urllib when: zero installs matter, the call is simple, or you are writing a script that must run anywhere Python runs. Use requests when: you call APIs often and want sessions, friendlier JSON handling, retries and clearer errors; the timeout, retry and rate-limit rules from the previous lesson apply unchanged to both. Not when: do not mix the two libraries in one codebase without a reason; pick one style so error handling stays predictable. In the code below: a tiny local health endpoint answers, and urllib calls it and prints status and parsed JSON.",
      he: "מה זה: urllib הוא לקוח ה-HTTP המובנה בספרייה הסטנדרטית של Python, קבוצת המודולים שמגיעים עם Python עצמו, ולכן הוא לא צריך התקנה. את עבודת הלקוח כבר מכירים מהשיעור הקודם: לשלוח בקשה עם כותרות ו-timeout, לקרוא סטטוס וגוף, לטפל בכשלים. השיעור הזה הוא אותה עבודה עם הכלי המובנה, ואיפה זה מרגיש שונה. למה זה קיים: סקריפטים על מכונות נעולות, מתקינים וכלים קטנים לרוב לא יכולים לעשות pip install לשום דבר, ועבור קריאה פשוטה אחת תלות לא שווה את זה. מושגים לפני הקוד: אובייקט Request אורז את ה-URL והכותרות לפני השליחה; urlopen פותח את הבקשה הזו ומחזיר תגובה שקוראים ממנה בייטים; בניגוד ל-requests, urllib זורק חריגה, HTTPError, עבור סטטוסי 4xx ו-5xx במקום להחזיר את התגובה, ולכן טיפול בשגיאות הוא בצורת try/except; timeout עדיין חל ועדיין חשוב, בדיוק כמו קודם. איך זה עובד: (1) בונים Request עם URL וכותרות; (2) urlopen עם timeout שולח אותו; (3) קוראים את בייטי הגוף ומפענחים JSON בעצמכם עם json.loads; (4) בלוק ה-with סוגר את החיבור. בלי requests / בדרך הרגילה: הכול כמה צעדים ידניים נוספים, בניית הבקשה, פענוח בייטים, תפיסת HTTPError, אבל שום דבר לא בלתי אפשרי. מתי כן urllib: כשאפס התקנות חשוב, הקריאה פשוטה, או כותבים סקריפט שחייב לרוץ בכל מקום ש-Python רץ. מתי כן requests: כשקוראים ל-APIs לעיתים קרובות ורוצים sessions, טיפול JSON ידידותי יותר, retries ושגיאות ברורות יותר; כללי ה-timeout, ה-retry והגבלת הקצב מהשיעור הקודם חלים ללא שינוי על שניהם. מתי לא: לא מערבבים את שתי הספריות בקוד אחד בלי סיבה; בוחרים סגנון אחד כדי שטיפול בשגיאות יישאר צפוי. בקוד למטה: נקודת קצה מקומית קטנה של בריאות עונה, ו-urllib קורא לה ומדפיס סטטוס ו-JSON מפוענח."
    },
    language: "Python",
    code: `import json
import threading
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from urllib.request import Request, urlopen


class Handler(BaseHTTPRequestHandler):
    def log_message(self, *args):
        pass

    def do_GET(self):
        body = json.dumps({"status": "ok"}).encode()
        self.send_response(200)
        self.send_header("Content-Type", "application/json")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)


server = ThreadingHTTPServer(("127.0.0.1", 0), Handler)
base = f"http://127.0.0.1:{server.server_address[1]}"
threading.Thread(target=server.serve_forever, daemon=True).start()

# urllib is built into Python: more manual steps, zero installs.
request = Request(base + "/health", headers={"Accept": "application/json"})
with urlopen(request, timeout=5) as response:
    print("urllib health:", response.status, json.loads(response.read()))

server.shutdown()`,
    output: `urllib health: 200 {'status': 'ok'}`,
    exercise: {
      en: "Call a path the demo server does not special-case and observe that urllib raises HTTPError for 4xx instead of returning a response, unlike requests. Wrap the call in try/except, print the error code, and write when you would choose urllib over requests and when the opposite.",
      he: "קראו לנתיב ששרת ההדגמה לא מטפל בו במיוחד וצפו ש-urllib זורק HTTPError עבור 4xx במקום להחזיר תגובה, בניגוד ל-requests. עטפו את הקריאה ב-try/except, הדפיסו את קוד השגיאה, וכתבו מתי תבחרו urllib על פני requests ומתי ההפך."
    },
    steps: [
      { en: "Line 1: imports json, needed at line 12 to build the demo body and at line 27 to parse the response body ourselves. urllib does not parse JSON for you; that manual step is part of the lesson.", he: "שורה 1: מייבאת את json, נדרש בשורה 12 כדי לבנות את גוף ההדגמה ובשורה 27 כדי לפענח את גוף התגובה בעצמנו. urllib לא מפענח JSON עבורכם; הצעד הידני הזה הוא חלק מהשיעור." },
      { en: "Line 2: imports threading so the demo server can listen in the background while the urllib client call runs in the main thread.", he: "שורה 2: מייבאת את threading כדי ששרת ההדגמה יוכל להאזין ברקע בזמן שקריאת לקוח ה-urllib רצה ב-thread הראשי." },
      { en: "Line 3: imports the server classes for the tiny health endpoint. The server side is unchanged from previous lessons; only the client library is new.", he: "שורה 3: מייבאת את מחלקות השרת עבור נקודת קצה הבריאות הקטנה. צד השרת לא השתנה מהשיעורים הקודמים; רק ספריית הלקוח חדשה." },
      { en: "Line 4: imports Request and urlopen from urllib.request, the two pieces of the built-in client: Request packages what to send, urlopen sends it. This import always works, no pip install needed.", he: "שורה 4: מייבאת את Request ואת urlopen מתוך urllib.request, שני החלקים של הלקוח המובנה: Request אורז מה לשלוח, urlopen שולח אותו. הייבוא הזה תמיד עובד, לא צריך pip install." },
      { en: "Line 7: defines Handler for the demo health endpoint, inheriting HTTP parsing. One do_GET is enough because every GET gets the same ok answer here.", he: "שורה 7: מגדירה את Handler עבור נקודת קצה הבריאות של ההדגמה, שיורשת פענוח HTTP. do_GET אחד מספיק כי כל GET מקבל כאן את אותה תשובת ok." },
      { en: "Lines 8-9: silences default request logging, so the only output line is the urllib result printed at line 27.", he: "שורות 8-9: משתיקה את רישום הבקשות המוגדר כברירת מחדל, כך ששורת הפלט היחידה היא תוצאת ה-urllib שמודפסת בשורה 27." },
      { en: "Line 11: do_GET runs for the client's GET request. The path is not checked in this miniature; /health is the intended call.", he: "שורה 11: do_GET רצה עבור בקשת ה-GET של הלקוח. הנתיב לא נבדק במיניאטורה הזו; /health היא הקריאה המיועדת." },
      { en: "Line 12: builds the body bytes: dictionary {status: ok} to JSON text to bytes. The client will reverse exactly this at line 27.", he: "שורה 12: בונה את בייטי הגוף: מילון {status: ok} לטקסט JSON לבייטים. הלקוח יהפוך בדיוק את זה בשורה 27." },
      { en: "Line 13: send_response(200) writes the success status line. urllib treats 200 as a normal response; a 404 here would raise HTTPError on the client instead.", he: "שורה 13: send_response(200) כותב את שורת סטטוס ההצלחה. urllib מתייחס ל-200 כתגובה רגילה; 404 כאן היה זורק HTTPError אצל הלקוח במקום זאת." },
      { en: "Lines 14-15: Content-Type says the body is JSON, Content-Length says its byte count, so the client knows the format and how much to read.", he: "שורות 14-15: Content-Type אומר שהגוף הוא JSON, Content-Length אומר את ספירת הבייטים שלו, כדי שהלקוח ידע את הפורמט וכמה לקרוא." },
      { en: "Line 16: end_headers writes the empty line separating headers from body, required before the body bytes can follow.", he: "שורה 16: end_headers כותב את השורה הריקה שמפרידה כותרות מגוף, נדרש לפני שבייטי הגוף יכולים לבוא." },
      { en: "Line 17: wfile.write(body) sends the JSON bytes to the client, completing the response the urllib call is waiting for.", he: "שורה 17: wfile.write(body) שולח את בייטי ה-JSON ללקוח, ומשלים את התגובה שקריאת ה-urllib מחכה לה." },
      { en: "Line 20: creates the demo server on 127.0.0.1 with a free port, local only, so the example needs no account and no external service.", he: "שורה 20: יוצרת את שרת ההדגמה על 127.0.0.1 עם פורט פנוי, מקומי בלבד, כך שהדוגמה לא צריכה חשבון ושירות חיצוני." },
      { en: "Line 21: base is the root URL with the chosen port inserted, ready for the client to append /health at line 25.", he: "שורה 21: base הוא כתובת ה-URL השורשית עם הפורט שנבחר מוכנס, מוכן ללקוח להוסיף /health בשורה 25." },
      { en: "Line 22: starts the server in a background daemon thread; it now waits while the main thread builds and sends the urllib request.", he: "שורה 22: מתחילה את השרת ב-thread רקע מסוג daemon; הוא עכשיו מחכה בזמן שה-thread הראשי בונה ושולח את בקשת ה-urllib." },
      { en: "Line 24: a comment summarizing the trade-off before the client code: built into Python, more manual steps, zero installs. That sentence is the decision rule for choosing urllib.", he: "שורה 24: הערה שמסכמת את הפשרה לפני קוד הלקוח: מובנה ב-Python, יותר צעדים ידניים, אפס התקנות. המשפט הזה הוא כלל ההחלטה לבחירת urllib." },
      { en: "Line 25: builds a Request object for base plus /health with an Accept header asking for JSON. Nothing is sent yet; Request only packages URL and headers, unlike requests.get which sends immediately.", he: "שורה 25: בונה אובייקט Request עבור base בתוספת /health עם כותרת Accept שמבקשת JSON. שום דבר עדיין לא נשלח; Request רק אורז URL וכותרות, בניגוד ל-requests.get ששולח מיד." },
      { en: "Line 26: urlopen(request, timeout=5) sends the request and returns the response, bounded by a 5 second timeout. The with block guarantees the connection closes after line 27, even on error.", he: "שורה 26: urlopen(request, timeout=5) שולח את הבקשה ומחזיר את התגובה, מוגבל ב-timeout של 5 שניות. בלוק ה-with מבטיח שהחיבור נסגר אחרי שורה 27, גם בשגיאה." },
      { en: "Line 27: prints response.status, the number 200, and json.loads(response.read()): read() gets body bytes, json.loads parses them into the dictionary {status: ok}. Compare requests, where response.json() did both steps in one call.", he: "שורה 27: מדפיסה את response.status, המספר 200, ואת json.loads(response.read()): read() מקבל בייטי גוף, json.loads מפענח אותם למילון {status: ok}. השוו ל-requests, שבו response.json() עשה את שני הצעדים בקריאה אחת." },
      { en: "Line 29: server.shutdown() stops the demo server so the program ends cleanly instead of listening forever.", he: "שורה 29: server.shutdown() עוצר את שרת ההדגמה כדי שהתוכנית תסתיים בצורה נקייה במקום להאזין לנצח." },
      { en: "Lines 25-27, short trace: Request packages GET /health with Accept JSON; urlopen sends it with timeout 5; server answers 200 with {status: ok}; line 27 prints urllib health: 200 and the parsed dictionary.", he: "שורות 25-27, מעקב קצר: Request אורז GET /health עם Accept JSON; urlopen שולח אותו עם timeout 5; השרת עונה 200 עם {status: ok}; שורה 27 מדפיסה urllib health: 200 ואת המילון המפוענח." },
    ]
  },
  {
    id: "networks-build-http-server",
    title: { en: "Build a small HTTP server in Python, then see what a framework adds", he: "בניית שרת HTTP קטן ב-Python, ואז מה framework מוסיף" },
    level: "advanced",
    description: {
      en: "What it is: building one small HTTP server by hand, mainly the router: the part that matches an incoming method and path to the right handler function. You know requests, methods, status codes and headers from earlier lessons; this lesson is the server side deciding who answers. Why it exists: every framework, Flask, FastAPI and the rest, does the same jobs underneath: accept a connection, parse the request, match the path to a handler, write status, headers and body back. Building it once removes the magic, so framework behavior stops being mystery when it breaks. Key terms before the code: routing is matching method plus path pattern to a handler; a pattern segment in braces like {id} captures one path segment as a named parameter, so /recipes/7 gives id 7; a decorator, the @route line above a function, registers that function in a table without changing it; dispatch is the function that walks the table and calls the matching handler; the query string is the part after the question mark, parsed by parse_qs into a dictionary of lists because a key can repeat; middleware is code that runs around handlers, for logging or authentication, which frameworks add; validation is checking input shape and types before trusting it. How it works: (1) decorators register routes in a list at startup; (2) a request arrives, the handler class reads method, path and body; (3) dispatch splits pattern and path into segments and compares piece by piece, capturing braced pieces; (4) the matched handler returns status and dictionary; (5) one shared place turns that into bytes with headers; (6) no match returns a JSON 404. Without a framework / the normal way: manual routing works and a tiny internal tool may need nothing more, but every feature, validation, authentication, uploads, sessions, error pages, becomes code you own and must secure. A framework adds exactly those layers: decorator routing, request parsing, validation, middleware, testing helpers and battle-tested edge cases. Use hand-built when: learning, or a truly tiny tool. Use a framework when: real users, security-sensitive input, or growth is expected; hand-rolling security code a framework already solved is the opposite trap. In the code below: a router with path parameters and query handling serves five calls locally, then comments name what Flask and FastAPI would replace.",
      he: "מה זה: בניית שרת HTTP קטן אחד ביד, בעיקר המנתב (router): החלק שמתאים שיטה ונתיב נכנסים לפונקציית ה-handler הנכונה. בקשות, שיטות, קודי סטטוס וכותרות מכירים מהשיעורים הקודמים; השיעור הזה הוא צד השרת שמחליט מי עונה. למה זה קיים: כל framework, Flask, FastAPI והשאר, עושה את אותן עבודות מתחת לפני השטח: מקבל חיבור, מפענח את הבקשה, מתאים את הנתיב ל-handler, כותב בחזרה סטטוס, כותרות וגוף. בנייה פעם אחת מסירה את הקסם, כך שהתנהגות framework מפסיקה להיות תעלומה כשהיא נשברת. מושגים לפני הקוד: ניתוב (routing) הוא התאמת שיטה בתוספת תבנית נתיב ל-handler; מקטע תבנית בסוגריים מסולסלים כמו {id} לוכד מקטע נתיב אחד כפרמטר עם שם, כך ש-/recipes/7 נותן id שווה 7; decorator, שורת ה-@route מעל פונקציה, רושם את הפונקציה בטבלה בלי לשנות אותה; dispatch הוא הפונקציה שעוברת על הטבלה וקוראת ל-handler המתאים; מחרוזת השאילתה (query string) היא החלק אחרי סימן השאלה, מפוענחת על ידי parse_qs למילון של רשימות כי מפתח יכול לחזור; middleware הוא קוד שרץ סביב handlers, לרישום או הזדהות, ש-frameworks מוסיפים; אימות הוא בדיקת צורת קלט וטיפוסים לפני שסומכים עליו. איך זה עובד: (1) decorators רושמים נתיבים ברשימה בהפעלה; (2) בקשה מגיעה, מחלקת ה-handler קוראת שיטה, נתיב וגוף; (3) dispatch מפצל תבנית ונתיב למקטעים ומשווה חלק אחר חלק, תוך לכידת חלקים בסוגריים; (4) ה-handler שהתאים מחזיר סטטוס ומילון; (5) מקום משותף אחד הופך את זה לבייטים עם כותרות; (6) אין התאמה מחזיר 404 ב-JSON. בלי framework / בדרך הרגילה: ניתוב ידני עובד וכלי פנימי קטן אולי לא צריך יותר, אבל כל תכונה, אימות, הזדהות, העלאות, sessions, דפי שגיאה, הופכת לקוד שבבעלותכם וחייבים לאבטח. framework מוסיף בדיוק את השכבות האלה: ניתוב עם decorators, פענוח בקשות, אימות, middleware, עזרי בדיקה ומקרי קצה שנבדקו בקרב. מתי כן ידני: למידה, או כלי באמת קטן. מתי כן framework: משתמשים אמיתיים, קלט רגיש אבטחתית, או צמיחה צפויה; כתיבה ידנית של קוד אבטחה ש-framework כבר פתר היא המלכודת ההפוכה. בקוד למטה: מנתב עם פרמטרי נתיב וטיפול ב-query מגיש חמש קריאות מקומית, ואז הערות נותנות שם למה ש-Flask ו-FastAPI היו מחליפים."
    },
    language: "Python",
    code: `import json
import threading
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from urllib.error import HTTPError
from urllib.parse import parse_qs, urlparse
from urllib.request import Request, urlopen

# Manual routing: a list of (method, pattern, handler).
# A pattern segment in braces, like {id}, captures one path segment.
ROUTES = []


def route(method, pattern):
    def decorator(handler):
        ROUTES.append((method, pattern, handler))
        return handler
    return decorator


@route("GET", "/")
def home(params, query, body):
    return 200, {"message": "recipes API", "version": 1}


@route("GET", "/recipes/{id}")
def one_recipe(params, query, body):
    recipe_id = int(params["id"])
    short = query.get("format", ["full"])[0] == "short"
    if short:
        return 200, {"id": recipe_id}
    return 200, {"id": recipe_id, "title": "Chicken and rice", "minutes": 45}


@route("POST", "/recipes")
def create_recipe(params, query, body):
    return 201, {"created": body.get("title", ""), "id": 4}


def dispatch(method, raw_path, body):
    parsed = urlparse(raw_path)
    path_parts = [piece for piece in parsed.path.split("/") if piece]
    query = parse_qs(parsed.query)
    for route_method, pattern, handler in ROUTES:
        pattern_parts = [piece for piece in pattern.split("/") if piece]
        if route_method != method or len(pattern_parts) != len(path_parts):
            continue
        params = {}
        matched = True
        for pattern_piece, path_piece in zip(pattern_parts, path_parts):
            if pattern_piece.startswith("{"):
                params[pattern_piece[1:-1]] = path_piece
            elif pattern_piece != path_piece:
                matched = False
                break
        if matched:
            return handler(params, query, body)
    return 404, {"error": {"code": "not_found", "message": "Unknown route"}}


class Handler(BaseHTTPRequestHandler):
    def log_message(self, *args):
        pass

    def handle_method(self, method):
        length = int(self.headers.get("Content-Length", 0))
        raw = self.rfile.read(length) if length else b""
        body = json.loads(raw) if raw else {}
        status, payload = dispatch(method, self.path, body)
        data = json.dumps(payload).encode()
        self.send_response(status)
        self.send_header("Content-Type", "application/json")
        self.send_header("Content-Length", str(len(data)))
        self.end_headers()
        self.wfile.write(data)

    def do_GET(self):
        self.handle_method("GET")

    def do_POST(self):
        self.handle_method("POST")


server = ThreadingHTTPServer(("127.0.0.1", 0), Handler)
base = f"http://127.0.0.1:{server.server_address[1]}"
threading.Thread(target=server.serve_forever, daemon=True).start()


def call(method, path, body=None):
    data = json.dumps(body).encode() if body else None
    request = Request(base + path, data=data, method=method,
                      headers={"Content-Type": "application/json"})
    try:
        with urlopen(request, timeout=2) as response:
            print(method, path, "->", response.status, response.read().decode())
    except HTTPError as error:  # urllib raises for 4xx and 5xx
        print(method, path, "->", error.code, error.read().decode())


call("GET", "/")
call("GET", "/recipes/7")
call("GET", "/recipes/7?format=short")
call("POST", "/recipes", {"title": "Shakshuka"})
call("GET", "/nope")
server.shutdown()

# What a framework adds on top of exactly this skeleton:
# - Flask: @app.get("/recipes/<int:id>") replaces ROUTES and dispatch,
#   plus request parsing, templates, sessions and a dev server.
# - FastAPI: the same, plus type based validation and automatic docs.
# You still own the same decisions: routes, status codes, error shape.`,
    output: `GET / -> 200 {"message": "recipes API", "version": 1}
GET /recipes/7 -> 200 {"id": 7, "title": "Chicken and rice", "minutes": 45}
GET /recipes/7?format=short -> 200 {"id": 7}
POST /recipes -> 201 {"created": "Shakshuka", "id": 4}
GET /nope -> 404 {"error": {"code": "not_found", "message": "Unknown route"}}`,
    exercise: {
      en: "Add a DELETE /recipes/{id} route and a route that returns 405 when the path matches but the method does not. Then list three things your server still lacks that Flask would give you, and one thing you now understand better because you built the router yourself.",
      he: "הוסיפו נתיב DELETE /recipes/{id} ונתיב שמחזיר 405 כשהנתיב מתאים אבל השיטה לא. אחר כך רשמו שלושה דברים שעדיין חסרים בשרת שלכם ש-Flask היה נותן לכם, ודבר אחד שאתם עכשיו מבינים טוב יותר כי בניתם את המנתב בעצמכם."
    },
    steps: [
      { en: "Lines 1-6: imports: json for bodies, threading for the background server, the server classes, HTTPError because urllib raises it for 4xx and 5xx, parse_qs and urlparse for splitting paths and queries, and Request plus urlopen for the client calls at the end.", he: "שורות 1-6: ייבואים: json לגופים, threading לשרת ברקע, מחלקות השרת, HTTPError כי urllib זורק אותו עבור 4xx ו-5xx, parse_qs ו-urlparse לפיצול נתיבים ושאילתות, ו-Request בתוספת urlopen לקריאות הלקוח בסוף." },
      { en: "Lines 8-10: comments define manual routing as a list of method, pattern, handler triples, with braced segments capturing values; ROUTES starts as that empty list, filled by decorators below.", he: "שורות 8-10: הערות מגדירות ניתוב ידני כרשימת שלשות של שיטה, תבנית, handler, עם מקטעים בסוגריים שלוכדים ערכים; ROUTES מתחיל כרשימה הריקה הזו, ומתמלא על ידי decorators למטה." },
      { en: "Lines 13-17: route(method, pattern) returns a decorator; the decorator appends the triple to ROUTES and returns the handler unchanged. That tiny table from pattern to function is the heart of every web framework.", he: "שורות 13-17: route(method, pattern) מחזיר decorator; ה-decorator מוסיף את השלשה ל-ROUTES ומחזיר את ה-handler ללא שינוי. הטבלה הקטנה הזו מתבנית לפונקציה היא הלב של כל web framework." },
      { en: "Lines 20-22: @route registers GET / to home; home ignores params, query and body and returns status 200 with a message dictionary. Handlers return status plus dictionary, never socket bytes; one shared place formats them later.", he: "שורות 20-22: @route רושם GET / אל home; home מתעלם מ-params, query ו-body ומחזיר סטטוס 200 עם מילון הודעה. handlers מחזירים סטטוס בתוספת מילון, אף פעם לא בייטי socket; מקום משותף אחד מעצב אותם אחר כך." },
      { en: "Lines 25-27: @route registers GET /recipes/{id}; one_recipe converts params id text to int recipe_id. The capture arrives as text because paths are text; converting here is the handler job a framework validator would do for you.", he: "שורות 25-27: @route רושם GET /recipes/{id}; one_recipe ממיר את טקסט params id ל-int בשם recipe_id. הלכידה מגיעה כטקסט כי נתיבים הם טקסט; ההמרה כאן היא עבודת ה-handler שמאמת של framework היה עושה עבורכם." },
      { en: "Line 28: short is true when the query format equals short. query.get returns a list, because parse_qs values are lists, so index [0] takes the first value, defaulting to full. Forgetting the list is a classic beginner bug.", he: "שורה 28: short נכון כש-query format שווה short. query.get מחזיר רשימה, כי ערכי parse_qs הם רשימות, ולכן אינדקס [0] לוקח את הערך הראשון, עם ברירת מחדל full. לשכוח את הרשימה הוא באג מתחילים קלאסי." },
      { en: "Lines 29-31: short format returns only the id; otherwise the full recipe with title and minutes. Same handler, two shapes decided by the query, both status 200.", he: "שורות 29-31: פורמט short מחזיר רק את המזהה; אחרת את המתכון המלא עם כותרת ודקות. אותו handler, שתי צורות שמוחלטות על ידי ה-query, שתיהן סטטוס 200." },
      { en: "Lines 34-36: @route registers POST /recipes; create_recipe returns 201 with the title from the body and a fixed id 4. In a real app the id would come from a database; here it shows the response shape.", he: "שורות 34-36: @route רושם POST /recipes; create_recipe מחזיר 201 עם הכותרת מהגוף ומזהה קבוע 4. באפליקציה אמיתית המזהה היה מגיע ממסד נתונים; כאן הוא מציג את צורת התגובה." },
      { en: "Lines 39-42: dispatch(method, raw_path, body) is the router brain: urlparse splits path from query, path_parts is the segment list, and parse_qs turns format=short into a dictionary of lists for handlers.", he: "שורות 39-42: dispatch(method, raw_path, body) הוא מוח המנתב: urlparse מפריד נתיב מ-query, path_parts הוא רשימת המקטעים, ו-parse_qs הופך format=short למילון של רשימות עבור handlers." },
      { en: "Lines 43-46: loops over registered routes; pattern_parts splits each pattern; if method differs or segment counts differ, continue skips this route quickly. /recipes/7 has two segments, so / never matches it.", he: "שורות 43-46: עוברת על נתיבים רשומים; pattern_parts מפצל כל תבנית; אם השיטה שונה או ספירות המקטעים שונות, continue מדלג על הנתיב הזה במהירות. ל-/recipes/7 יש שני מקטעים, ולכן / אף פעם לא מתאים לו." },
      { en: "Lines 47-48: params starts empty and matched starts true for this candidate route. Each segment comparison below either fills params, or flips matched to false.", he: "שורות 47-48: params מתחיל ריק ו-matched מתחיל נכון עבור נתיב מועמד זה. כל השוואת מקטע למטה או ממלאת את params, או הופכת את matched לשקר." },
      { en: "Lines 49-51: zip pairs pattern and path segments; a braced pattern piece captures the path piece into params under the name inside braces, so {id} with 7 gives params id equals 7 as text.", he: "שורות 49-51: zip מזווג מקטעי תבנית ונתיב; חלק תבנית בסוגריים לוכד את חלק הנתיב לתוך params תחת השם שבתוך הסוגריים, כך ש-{id} עם 7 נותן params id שווה 7 כטקסט." },
      { en: "Lines 52-54: a plain pattern piece must equal the path piece exactly; otherwise matched becomes false and break stops comparing this route. recipes must match recipes, literally.", he: "שורות 52-54: חלק תבנית רגיל חייב להיות שווה בדיוק לחלק הנתיב; אחרת matched הופך לשקר ו-break עוצר את השוואת הנתיב הזה. recipes חייב להתאים ל-recipes, מילולית." },
      { en: "Lines 55-56: if every segment matched, call the handler with params, query and body and return its status and dictionary. Dispatch ends here; the first matching route wins.", he: "שורות 55-56: אם כל מקטע התאים, קוראים ל-handler עם params, query ו-body ומחזירים את הסטטוס והמילון שלו. dispatch מסתיים כאן; הנתיב המתאים הראשון מנצח." },
      { en: "Line 57: no route matched, so return 404 with the standard error shape from the REST lesson: code not_found plus message. Unknown paths are a designed answer, not a crash.", he: "שורה 57: שום נתיב לא התאים, ולכן מחזירים 404 עם צורת השגיאה הסטנדרטית משיעור REST: קוד not_found בתוספת הודעה. נתיבים לא מוכרים הם תשובה מתוכננת, לא קריסה." },
      { en: "Lines 60-62: Handler connects the socket world to dispatch; log_message silenced as before so output stays clean.", he: "שורות 60-62: Handler מחבר את עולם ה-socket ל-dispatch; log_message מושתק כמו קודם כדי שהפלט יישאר נקי." },
      { en: "Lines 64-67: handle_method reads Content-Length, reads exactly that many body bytes, parses JSON into body or empty dictionary. This is the request parsing a framework would do for every route.", he: "שורות 64-67: handle_method קורא Content-Length, קורא בדיוק את מספר בייטי הגוף הזה, מפענח JSON לתוך body או מילון ריק. זה פענוח הבקשה ש-framework היה עושה לכל נתיב." },
      { en: "Line 68: status, payload = dispatch(method, self.path, body) hands the parsed request to the router and receives the decision. From here down, formatting only.", he: "שורה 68: status, payload = dispatch(method, self.path, body) מעביר את הבקשה המפוענחת למנתב ומקבל את ההחלטה. מכאן למטה, עיצוב בלבד." },
      { en: "Lines 69-74: payload becomes JSON bytes; status line, Content-Type and Content-Length headers, empty line, body bytes are written. Keeping this in one place means handlers never touch sockets and stay easy to test directly.", he: "שורות 69-74: payload הופך לבייטי JSON; שורת סטטוס, כותרות Content-Type ו-Content-Length, שורה ריקה, בייטי גוף נכתבים. שמירת זה במקום אחד אומרת ש-handlers אף פעם לא נוגעים ב-sockets ונשארים קלים לבדיקה ישירה." },
      { en: "Lines 76-80: do_GET and do_POST both delegate to handle_method with their method name. Adding DELETE later is three lines here plus a route; frameworks hide even this.", he: "שורות 76-80: do_GET ו-do_POST שניהם מאצילים ל-handle_method עם שם השיטה שלהם. הוספת DELETE אחר כך היא שלוש שורות כאן בתוספת נתיב; frameworks מסתירים אפילו את זה." },
      { en: "Lines 83-85: server created on loopback with a free port, base URL built, serving started in a background thread. ThreadingHTTPServer gives each request its own thread; real deployment still puts a proper server like gunicorn or uvicorn in front.", he: "שורות 83-85: שרת נוצר על loopback עם פורט פנוי, כתובת base נבנית, הגשה מתחילה ב-thread רקע. ThreadingHTTPServer נותן לכל בקשה thread משלה; פריסה אמיתית עדיין שמה שרת ראוי כמו gunicorn או uvicorn מלפנים." },
      { en: "Lines 88-91: call(method, path, body) is the client helper: body dictionary becomes JSON bytes or None, Request packages URL, data, method and Content-Type header. Same urllib client as the previous lesson.", he: "שורות 88-91: call(method, path, body) הוא עזר הלקוח: מילון גוף הופך לבייטי JSON או None, Request אורז URL, data, שיטה וכותרת Content-Type. אותו לקוח urllib כמו בשיעור הקודם." },
      { en: "Lines 92-94: try block sends with urlopen and a 2 second timeout, prints method, path, status and decoded body. Success statuses, 200 and 201, land here.", he: "שורות 92-94: בלוק try שולח עם urlopen ו-timeout של 2 שניות, מדפיס שיטה, נתיב, סטטוס וגוף מפוענח. סטטוסי הצלחה, 200 ו-201, נוחתים כאן." },
      { en: "Lines 95-96: except HTTPError catches 4xx and 5xx, because urllib raises instead of returning them; error.code and the error body are printed in the same format. Knowing which library raises prevents silent error-handling bugs.", he: "שורות 95-96: except HTTPError תופס 4xx ו-5xx, כי urllib זורק במקום להחזיר אותם; error.code וגוף השגיאה מודפסים באותו פורמט. לדעת איזו ספרייה זורקת מונע באגים שקטים בטיפול בשגיאות." },
      { en: "Lines 99-103: five calls in order: GET / home, GET /recipes/7 full, GET /recipes/7?format=short short, POST /recipes creating Shakshuka, GET /nope unknown. Each exercises a different router path.", he: "שורות 99-103: חמש קריאות לפי הסדר: GET / בית, GET /recipes/7 מלא, GET /recipes/7?format=short קצר, POST /recipes יוצר Shakshuka, GET /nope לא מוכר. כל אחת מפעילה מסלול מנתב שונה." },
      { en: "Line 104: server.shutdown() stops the background server so the program ends after the five calls.", he: "שורה 104: server.shutdown() עוצר את שרת הרקע כדי שהתוכנית תסתיים אחרי חמש הקריאות." },
      { en: "Lines 106-110: comments naming what a framework adds on this exact skeleton: Flask decorator routing replaces ROUTES and dispatch, FastAPI adds type-based validation and automatic docs. The decisions, routes, status codes, error shape, remain yours either way.", he: "שורות 106-110: הערות שנותנות שם למה ש-framework מוסיף על השלד המדויק הזה: ניתוב decorator של Flask מחליף את ROUTES ו-dispatch, FastAPI מוסיף אימות מבוסס טיפוסים ותיעוד אוטומטי. ההחלטות, נתיבים, קודי סטטוס, צורת שגיאה, נשארות שלכם בכל מקרה." },
      { en: "Lines 99-103, short trace: / returns 200 recipes API; /recipes/7 captures id 7 and returns the full recipe; with format=short only id 7; POST returns 201 created Shakshuka id 4; /nope matches nothing and returns 404 not_found through the HTTPError path.", he: "שורות 99-103, מעקב קצר: / מחזיר 200 recipes API; /recipes/7 לוכד id 7 ומחזיר את המתכון המלא; עם format=short רק id 7; POST מחזיר 201 נוצר Shakshuka מזהה 4; /nope לא מתאים לכלום ומחזיר 404 not_found דרך מסלול HTTPError." },
    ]
  },
  {
    id: "networks-https-tls",
    title: { en: "HTTPS and TLS: encryption, certificates, and warnings you must not ignore", he: "HTTPS ו-TLS: הצפנה, תעודות, ואזהרות שאסור להתעלם מהן" },
    level: "advanced",
    description: {
      en: "What it is: HTTPS is HTTP inside a TLS encrypted connection. TLS, Transport Layer Security, gives three guarantees at once: privacy, nobody on the path can read the traffic; integrity, nobody can quietly modify it; authentication, the server proves it really is the site named in the address. Why it exists: plain HTTP sends passwords, cookies and pages as readable text, so anyone on the network path, cafe Wi-Fi, provider, attacker, could read or alter them. Key terms before the code: encryption scrambles data so only the two ends can read it; a certificate is a signed document binding a domain name to a public key, one half of a key pair whose private half stays secret on the server; a certificate authority, CA, is an organization your system already trusts to sign certificates after checking ownership; the trust store is your system list of trusted authorities; the handshake is the opening exchange where identity is checked and fresh session keys, temporary encryption keys for this connection, are agreed; verify=False in requests means accept any certificate, skipping identity checking; a man in the middle is an attacker sitting between you and the server, relaying traffic while reading it; self-signed means the server signed its own certificate, proving nothing to strangers. How it works: (1) TCP connects; (2) server presents its certificate; (3) client checks the signature chain to a trusted authority, that the name matches the host dialed, and that today is inside the validity dates; (4) both sides agree fresh session keys; (5) HTTP travels encrypted inside. Any check failure means identity is unproven, not that the site is merely imperfect. Without TLS / the normal way: encryption without identity is a private line to a stranger; verify=False keeps encryption but removes the identity check, so an attacker can present any certificate and read everything. Expired certificates, wrong names and self-signed certificates on public sites are real incidents to fix, not obstacles to click through. Use HTTPS when: always for public sites and APIs, especially login, cookies and payment. Not when: plain HTTP is acceptable only for local development on loopback; for an internal service with a private authority, pass that authority bundle to verify instead of disabling verification. In the code below: Python secure defaults are inspected, the four handshake checks are listed, and certificate expiry is tested with dates.",
      he: "מה זה: HTTPS הוא HTTP בתוך חיבור מוצפן TLS. TLS, אבטחת שכבת התעבורה, נותן שלוש הבטחות בבת אחת: פרטיות, אף אחד בדרך לא יכול לקרוא את התעבורה; שלמות, אף אחד לא יכול לשנות אותה בשקט; אימות זהות, השרת מוכיח שהוא באמת האתר ששמו בכתובת. למה זה קיים: HTTP רגיל שולח סיסמאות, עוגיות ודפים כטקסט קריא, ולכן כל אחד בדרך הרשת, Wi-Fi של בית קפה, ספק, תוקף, יכול לקרוא או לשנות אותם. מושגים לפני הקוד: הצפנה מערבבת נתונים כך שרק שני הקצוות יכולים לקרוא אותם; תעודה היא מסמך חתום שקושר שם דומיין למפתח ציבורי, חצי אחד של זוג מפתחות שהחצי הפרטי שלו נשאר סודי על השרת; רשות תעודות, CA, היא ארגון שהמערכת שלכם כבר סומכת עליו לחתום על תעודות אחרי בדיקת בעלות; מאגר האמון הוא רשימת הרשויות המהימנות של המערכת; handshake הוא חילופי הפתיחה שבהם הזהות נבדקת ומוסכמים מפתחות session טריים, מפתחות הצפנה זמניים לחיבור הזה; verify=False ב-requests פירושו לקבל כל תעודה, לדלג על בדיקת זהות; man in the middle הוא תוקף שיושב ביניכם לבין השרת, מעביר תעבורה תוך קריאתה; self-signed פירושו שהשרת חתם על התעודה של עצמו, מה שלא מוכיח דבר לזרים. איך זה עובד: (1) TCP מתחבר; (2) השרת מציג את התעודה שלו; (3) הלקוח בודק את שרשרת החתימות לרשות מהימנה, שהשם תואם את ה-host שחויג, והיום בתוך תאריכי התוקף; (4) שני הצדדים מסכימים על מפתחות session טריים; (5) HTTP נוסע מוצפן בפנים. כל כשל בבדיקה פירושו שהזהות לא הוכחה, לא שהאתר סתם לא מושלם. בלי TLS / בדרך הרגילה: הצפנה בלי זהות היא קו פרטי לזר; verify=False משאיר הצפנה אבל מסיר את בדיקת הזהות, כך שתוקף יכול להציג כל תעודה ולקרוא הכול. תעודות שפגו, שמות שגויים ותעודות self-signed באתרים ציבוריים הם אירועים אמיתיים לתקן, לא מכשולים ללחוץ דרכם. מתי כן HTTPS: תמיד לאתרים ו-APIs ציבוריים, במיוחד התחברות, עוגיות ותשלום. מתי לא: HTTP רגיל מקובל רק לפיתוח מקומי על loopback; עבור שירות פנימי עם רשות פרטית, מעבירים את חבילת הרשות הזו ל-verify במקום להשבית אימות. בקוד למטה: ברירות המחדל הבטוחות של Python נבדקות, ארבע בדיקות ה-handshake רשומות, ותפוגת תעודה נבדקת עם תאריכים."
    },
    language: "Python",
    code: `import ssl
from datetime import date

# create_default_context() is the safe starting point: it loads the
# trusted certificate authorities of your system and turns every check on.
context = ssl.create_default_context()
print("verify_mode:", context.verify_mode.name)  # CERT_REQUIRED: must verify
print("check_hostname:", context.check_hostname)  # name must match the host
print("minimum TLS:", context.minimum_version.name)  # system floor, TLS 1.2+
print()

print("What the TLS handshake proves before any HTTP is sent:")
checks = [
    "1. Certificate is signed by an authority your system trusts",
    "2. The name on the certificate matches the host you asked for",
    "3. Today is inside the certificate validity dates",
    "4. Both sides agree on fresh session keys for encryption",
]
for check in checks:
    print(check)
print()


def cert_status(not_after, today):
    if today <= not_after:
        return "valid"
    return "EXPIRED: browsers will block, fix the renewal, do not bypass"


print("expires 2027-01-01, checked 2026-12-25:",
      cert_status(date(2027, 1, 1), date(2026, 12, 25)))
print("expires 2026-12-01, checked 2026-12-25:",
      cert_status(date(2026, 12, 1), date(2026, 12, 25)))
print()
print("requests.get(url, timeout=5)            # verify=True by default: correct")
print("requests.get(url, verify=False)         # accepts ANY certificate: unsafe")
print("Encryption without identity is a private line to a stranger.")`,
    output: `verify_mode: CERT_REQUIRED
check_hostname: True
minimum TLS: MINIMUM_SUPPORTED

What the TLS handshake proves before any HTTP is sent:
1. Certificate is signed by an authority your system trusts
2. The name on the certificate matches the host you asked for
3. Today is inside the certificate validity dates
4. Both sides agree on fresh session keys for encryption

expires 2027-01-01, checked 2026-12-25: valid
expires 2026-12-01, checked 2026-12-25: EXPIRED: browsers will block, fix the renewal, do not bypass

requests.get(url, timeout=5)            # verify=True by default: correct
requests.get(url, verify=False)         # accepts ANY certificate: unsafe
Encryption without identity is a private line to a stranger.`,
    exercise: {
      en: "Open a site you use, view its certificate in the browser, and write down the issuer, the names it covers and the expiry date. Then find one place in code you have seen, or in a tutorial, that uses verify=False or an insecure flag, and write what the correct fix would be instead.",
      he: "פתחו אתר שאתם משתמשים בו, צפו בתעודה שלו בדפדפן, ורשמו את המנפיק, את השמות שהיא מכסה ואת תאריך התפוגה. אחר כך מצאו מקום אחד בקוד שראיתם, או במדריך, שמשתמש ב-verify=False או בדגל לא בטוח, וכתבו מה התיקון הנכון יהיה במקום זאת."
    },
    steps: [
      { en: "Line 1: imports ssl, Python module for TLS connections and their settings. The context object created at line 6 comes from here.", he: "שורה 1: מייבאת את ssl, מודול Python לחיבורי TLS ולהגדרותיהם. אובייקט ה-context שנוצר בשורה 6 מגיע מכאן." },
      { en: "Line 2: imports date from datetime, used at lines 30 to 33 to compare certificate expiry dates with a check date, without needing a real certificate.", he: "שורה 2: מייבאת את date מתוך datetime, שמשמש בשורות 30 עד 33 כדי להשוות תאריכי תפוגת תעודה לתאריך בדיקה, בלי צורך בתעודה אמיתית." },
      { en: "Lines 4-5: comments: create_default_context is the safe starting point because it loads trusted authorities and turns every check on. Starting safe and loosening deliberately beats starting open.", he: "שורות 4-5: הערות: create_default_context הוא נקודת ההתחלה הבטוחה כי הוא טוען רשויות מהימנות ומפעיל כל בדיקה. להתחיל בטוח ולהרפות בכוונה מנצח להתחיל פתוח." },
      { en: "Line 6: context = ssl.create_default_context() loads the system trust store, so your code trusts the same authorities as the browser and stays updated with the operating system.", he: "שורה 6: context = ssl.create_default_context() טוען את מאגר האמון של המערכת, כך שהקוד שלכם סומך על אותן רשויות כמו הדפדפן ונשאר מעודכן עם מערכת ההפעלה." },
      { en: "Line 7: prints verify_mode, which is CERT_REQUIRED: a missing or invalid certificate aborts the connection. Alternative modes exist for special cases, not as a fix for errors.", he: "שורה 7: מדפיסה את verify_mode, שהוא CERT_REQUIRED: תעודה חסרה או לא תקפה מבטלת את החיבור. מצבים חלופיים קיימים למקרים מיוחדים, לא כתיקון לשגיאות." },
      { en: "Line 8: prints check_hostname True: the certificate name is compared with the host you dialed. A valid certificate for a different site proves nothing about this connection.", he: "שורה 8: מדפיסה check_hostname True: שם התעודה מושווה עם ה-host שחייגתם אליו. תעודה תקפה לאתר אחר לא מוכיחה דבר על החיבור הזה." },
      { en: "Line 9: prints minimum TLS version, MINIMUM_SUPPORTED: the floor comes from system TLS configuration, in practice TLS 1.2 or newer, so old versions with known attacks are refused. Raising that floor over time is normal maintenance.", he: "שורה 9: מדפיסה את גרסת ה-TLS המינימלית, MINIMUM_SUPPORTED: הרצפה מגיעה מהגדרות ה-TLS של המערכת, בפועל TLS 1.2 או חדש יותר, כך שגרסאות ישנות עם מתקפות ידועות מסורבות. העלאת הרצפה הזו לאורך זמן היא תחזוקה רגילה." },
      { en: "Line 10: prints an empty line separating the settings block from the handshake checks block in the output.", he: "שורה 10: מדפיסה שורה ריקה שמפרידה בין בלוק ההגדרות לבלוק בדיקות ה-handshake בפלט." },
      { en: "Line 12: prints the heading: what the TLS handshake proves before any HTTP is sent. Order matters: identity and encryption first, request after.", he: "שורה 12: מדפיסה את הכותרת: מה ה-handshake של TLS מוכיח לפני שכל HTTP נשלח. הסדר חשוב: זהות והצפנה קודם, בקשה אחר כך." },
      { en: "Lines 13-18: checks is a list of the four proofs in order: trusted signature, name matches host, dates valid today, fresh session keys agreed. All four must pass; three out of four is failure.", he: "שורות 13-18: checks היא רשימת ארבע ההוכחות לפי הסדר: חתימה מהימנה, שם תואם host, תאריכים תקפים היום, מפתחות session טריים מוסכמים. כל הארבע חייבות לעבור; שלוש מתוך ארבע זה כשל." },
      { en: "Lines 19-20: the loop prints each check string in list order, producing the numbered block in the output.", he: "שורות 19-20: הלולאה מדפיסה כל מחרוזת בדיקה לפי סדר הרשימה, ומייצרת את הבלוק הממוספר בפלט." },
      { en: "Line 21: empty line separating handshake checks from the expiry demonstration below.", he: "שורה 21: שורה ריקה שמפרידה בין בדיקות ה-handshake להדגמת התפוגה למטה." },
      { en: "Line 24: defines cert_status(not_after, today), a tiny model of the date check: expiry date and check date in, verdict out. Real TLS also checks signatures and names; this isolates the date part.", he: "שורה 24: מגדירה את cert_status(not_after, today), מודל קטן של בדיקת התאריך: תאריך תפוגה ותאריך בדיקה נכנסים, פסק דין יוצא. TLS אמיתי בודק גם חתימות ושמות; זה מבודד את חלק התאריך." },
      { en: "Lines 25-26: if today is on or before the expiry date, return valid. The boundary day itself still counts as valid.", he: "שורות 25-26: אם היום הוא בתאריך התפוגה או לפניו, מחזירים valid. יום הגבול עצמו עדיין נחשב תקף." },
      { en: "Line 27: otherwise return the expired verdict with the correct action: browsers will block, fix the renewal, do not bypass. The message teaches the response, not just the fact.", he: "שורה 27: אחרת מחזירים את פסק התפוגה עם הפעולה הנכונה: דפדפנים יחסמו, תקנו את החידוש, אל תעקפו. ההודעה מלמדת את התגובה, לא רק את העובדה." },
      { en: "Lines 30-31: prints a certificate expiring 2027-01-01 checked on 2026-12-25, then cert_status verdict valid. Dates are constructed with date(year, month, day) so comparison is real date logic, not text.", he: "שורות 30-31: מדפיסה תעודה שפגה ב-2027-01-01 ונבדקת ב-2026-12-25, ואז פסק cert_status שהוא valid. תאריכים נבנים עם date(year, month, day) כך שההשוואה היא לוגיקת תאריך אמיתית, לא טקסט." },
      { en: "Lines 32-33: same check date, expiry 2026-12-01 already passed, so the verdict is the expired message. One changed input flips the result; that is the whole date check.", he: "שורות 32-33: אותו תאריך בדיקה, תפוגה 2026-12-01 כבר עברה, ולכן הפסק הוא הודעת התפוגה. קלט אחד ששונה הופך את התוצאה; זו כל בדיקת התאריך." },
      { en: "Line 34: empty line before the final rule block, keeping output readable in three sections.", he: "שורה 34: שורה ריקה לפני בלוק הכלל הסופי, ששומרת את הפלט קריא בשלושה חלקים." },
      { en: "Line 35: prints the correct requests call as text: verify defaults to True, identity checked. It is printed, not executed, because this lesson inspects settings, not a real site.", he: "שורה 35: מדפיסה את קריאת ה-requests הנכונה כטקסט: verify ברירת מחדל True, זהות נבדקת. היא מודפסת, לא מבוצעת, כי השיעור הזה בודק הגדרות, לא אתר אמיתי." },
      { en: "Line 36: prints the dangerous call, verify=False accepts any certificate. For an internal service the fix is passing your private authority bundle to verify, keeping identity checking with your own trusted root.", he: "שורה 36: מדפיסה את הקריאה המסוכנת, verify=False מקבל כל תעודה. עבור שירות פנימי התיקון הוא להעביר את חבילת הרשות הפרטית שלכם ל-verify, ולשמור על בדיקת זהות עם שורש אמון משלכם." },
      { en: "Line 37: prints the summary sentence: encryption without identity is a private line to a stranger. If you remember one line, this is the reason warnings must not be ignored.", he: "שורה 37: מדפיסה את משפט הסיכום: הצפנה בלי זהות היא קו פרטי לזר. אם זוכרים שורה אחת, זו הסיבה שאסור להתעלם מאזהרות." },
      { en: "Lines 6-33, short trace: default context prints CERT_REQUIRED, check_hostname True, minimum TLS from system; four handshake checks print in order; expiry 2027 checked in 2026 is valid, expiry 2026-12-01 checked 2026-12-25 is expired.", he: "שורות 6-33, מעקב קצר: context ברירת מחדל מדפיס CERT_REQUIRED, check_hostname True, TLS מינימלי מהמערכת; ארבע בדיקות handshake מודפסות לפי הסדר; תפוגה 2027 שנבדקת ב-2026 היא תקפה, תפוגה 2026-12-01 שנבדקת ב-2026-12-25 פגה." },
    ]
  },
  {
    id: "networks-websocket-realtime",
    title: { en: "WebSocket and real time, vs polling and SSE", he: "WebSocket וזמן אמת, מול polling ו-SSE" },
    level: "expert",
    description: {
      en: "What it is: three strategies for real-time updates, and this lesson is one decision: which direction does data flow, and how fresh must it be? Plain HTTP is request and response, so the server cannot speak first; every real-time feature works around that. Key terms before the code: polling means the client asks every few seconds whether anything changed; long polling means the server holds that request open until an event or a timeout, giving near-push behavior on plain HTTP; Server-Sent Events, SSE, keep one HTTP connection open and the server pushes text events down it, server to client only; WebSocket upgrades an HTTP connection into a full-duplex channel, both sides send whenever they want; upgrade means starting as HTTP then switching protocol on the same connection; a heartbeat is a small periodic message proving a connection is still alive; stateful means the server must remember each open connection and its state; Last-Event-ID is an SSE feature where the client tells the server the last event it saw, so reconnection can resume without gaps; RFC 6455 is the WebSocket specification document. How each works: polling repeats ordinary requests on a timer, simple and robust, but wastes requests, adds average delay of half the interval, and scales badly when thousands of clients ask in sync. SSE opens once, the server pushes each event immediately, and proxies, authentication and automatic reconnection come almost free because it is plain HTTP, but the client cannot send on that connection. WebSocket handshakes once, the server proves it understood the upgrade by hashing the client key with a fixed magic string, then messages flow both ways at once, at the cost of stateful connections that complicate load balancing, reconnection and heartbeats. Without the right choice / the normal way: reaching for WebSocket by default buys complexity you may not need; polling a chat adds delay and load; SSE cannot carry client messages. Use polling when updates are rare, SSE when updates flow one way like feeds, notifications and progress, WebSocket when it is a true two-way conversation like chat, multiplayer games and collaborative editing. Not when: do not add real-time at all if a refresh button honestly suffices. In the code below: the WebSocket handshake proof is computed from the specification example, then one minute with events at seconds 7, 23 and 41 is simulated under all three strategies.",
      he: "מה זה: שלוש אסטרטגיות לעדכוני זמן אמת, והשיעור הזה הוא החלטה אחת: באיזה כיוון נתונים זורמים, וכמה טריים הם חייבים להיות? HTTP רגיל הוא בקשה ותגובה, ולכן השרת לא יכול לדבר ראשון; כל תכונת זמן אמת עוקפת את זה. מושגים לפני הקוד: polling פירושו שהלקוח שואל כל כמה שניות אם משהו השתנה; long polling פירושו שהשרת מחזיק את הבקשה פתוחה עד אירוע או timeout, ונותן התנהגות כמעט כמו push על HTTP רגיל; Server-Sent Events, בקיצור SSE, משאירים חיבור HTTP אחד פתוח והשרת דוחף אירועי טקסט דרכו, מהשרת ללקוח בלבד; WebSocket משדרג חיבור HTTP לערוץ דו-כיווני מלא, שני הצדדים שולחים מתי שהם רוצים; שדרוג (upgrade) פירושו להתחיל כ-HTTP ואז להחליף פרוטוקול על אותו חיבור; פעימת לב (heartbeat) היא הודעה קטנה תקופתית שמוכיחה שחיבור עדיין חי; בעל מצב (stateful) פירושו שהשרת חייב לזכור כל חיבור פתוח ואת המצב שלו; Last-Event-ID הוא תכונת SSE שבה הלקוח אומר לשרת את האירוע האחרון שראה, כך שחיבור מחדש יכול להמשיך בלי פערים; RFC 6455 הוא מסמך מפרט ה-WebSocket. איך כל אחד עובד: polling חוזר על בקשות רגילות בטיימר, פשוט וחסין, אבל מבזבז בקשות, מוסיף עיכוב ממוצע של חצי המרווח, ומתרחב רע כשאלפי לקוחות שואלים בתיאום. SSE נפתח פעם אחת, השרת דוחף כל אירוע מיד, ו-proxies, הזדהות וחיבור מחדש אוטומטי מגיעים כמעט בחינם כי זה HTTP רגיל, אבל הלקוח לא יכול לשלוח בחיבור הזה. WebSocket עושה handshake פעם אחת, השרת מוכיח שהבין את השדרוג על ידי גיבוב מפתח הלקוח עם מחרוזת קסם קבועה, ואז הודעות זורמות לשני הכיוונים בבת אחת, במחיר חיבורים בעלי מצב שמסבכים איזון עומסים, חיבור מחדש ופעימות לב. בלי הבחירה הנכונה / בדרך הרגילה: קפיצה ל-WebSocket כברירת מחדל קונה מורכבות שאולי לא צריך; polling לצ'אט מוסיף עיכוב ועומס; SSE לא יכול לשאת הודעות לקוח. מתי כן: polling כשעדכונים נדירים, SSE כשעדכונים זורמים בכיוון אחד כמו פידים, התראות והתקדמות, WebSocket כשזו שיחה דו-כיוונית אמיתית כמו צ'אט, משחקים מרובי משתתפים ועריכה שיתופית. מתי לא: לא מוסיפים זמן אמת בכלל אם כפתור רענון באמת מספיק. בקוד למטה: הוכחת ה-handshake של WebSocket מחושבת מדוגמת המפרט, ואז דקה אחת עם אירועים בשניות 7, 23 ו-41 מסומלצת תחת שלוש האסטרטגיות."
    },
    language: "Python",
    code: `import base64
import hashlib

# A WebSocket starts as HTTP, then upgrades. The server proves it
# understood the upgrade by hashing the client key with a fixed magic
# string from RFC 6455. This is the worked example from the spec itself.
client_key = "dGhlIHNhbXBsZSBub25jZQ=="
magic = "258EAFA5-E914-47DA-95CA-C5AB0DC85B11"
accept = base64.b64encode(
    hashlib.sha1((client_key + magic).encode()).digest()
).decode()
print("Sec-WebSocket-Accept:", accept)
print()

# Simulate one minute: events happen at seconds 7, 23 and 41.
events = [7, 23, 41]
poll_interval = 5

# Polling: ask every 5 seconds. An event waits until the next poll.
polls = 60 // poll_interval
detected_at = [((event + poll_interval - 1) // poll_interval) * poll_interval
               for event in events]
delays = [detected - event for detected, event in zip(detected_at, events)]
print(f"Polling every {poll_interval}s: {polls} requests in a minute, "
      f"events seen at {detected_at}, average delay {sum(delays) / len(delays):.1f}s")

# SSE: one open HTTP connection, the server pushes each event at once.
print(f"SSE: 1 connection, events pushed at {events}, delay about 0s, "
      "server to client only")

# WebSocket: one upgraded connection, messages flow both ways at once.
print(f"WebSocket: 1 connection, events at {events}, delay about 0s, "
      "both directions")
print()
print("Choose the simplest that fits: rare updates -> polling,")
print("one-way stream -> SSE, true two-way conversation -> WebSocket.")`,
    output: `Sec-WebSocket-Accept: s3pPLMBiTxaQ9kYGzzhZRbK+xOo=

Polling every 5s: 12 requests in a minute, events seen at [10, 25, 45], average delay 3.0s
SSE: 1 connection, events pushed at [7, 23, 41], delay about 0s, server to client only
WebSocket: 1 connection, events at [7, 23, 41], delay about 0s, both directions

Choose the simplest that fits: rare updates -> polling,
one-way stream -> SSE, true two-way conversation -> WebSocket.`,
    exercise: {
      en: "Change the poll interval to 1 second and to 15 seconds and compare requests per minute against average delay. Then pick a feature you know, like a delivery tracker or a chat, choose polling, SSE or WebSocket for it, and defend the choice with the direction of the data and how fresh it must be.",
      he: "שנו את מרווח ה-polling לשנייה אחת ול-15 שניות והשוו בקשות לדקה מול עיכוב ממוצע. אחר כך בחרו תכונה שאתם מכירים, כמו מעקב משלוח או צ'אט, בחרו עבורה polling, SSE או WebSocket, והגנו על הבחירה בעזרת כיוון הנתונים וכמה טריים הם חייבים להיות."
    },
    steps: [
      { en: "Line 1: imports base64, which encodes binary data as text. The handshake proof at lines 9 to 11 is binary hash bytes that must travel in an HTTP header, so base64 makes it header-safe text.", he: "שורה 1: מייבאת את base64, שמקודד נתונים בינאריים כטקסט. הוכחת ה-handshake בשורות 9 עד 11 היא בייטי גיבוב בינאריים שחייבים לנסוע בכותרת HTTP, ולכן base64 הופך אותה לטקסט בטוח לכותרת." },
      { en: "Line 2: imports hashlib, which provides the SHA-1 hash function used at line 10. SHA-1 here is only a protocol proof, not security encryption.", he: "שורה 2: מייבאת את hashlib, שמספק את פונקציית הגיבוב SHA-1 שמשמשת בשורה 10. SHA-1 כאן הוא רק הוכחת פרוטוקול, לא הצפנת אבטחה." },
      { en: "Lines 4-6: comments explaining the upgrade: WebSocket starts as HTTP, the server proves it understood by hashing the client key with a fixed magic string from RFC 6455, and this is the worked example from the specification itself, so the expected answer is known.", he: "שורות 4-6: הערות שמסבירות את השדרוג: WebSocket מתחיל כ-HTTP, השרת מוכיח שהבין על ידי גיבוב מפתח הלקוח עם מחרוזת קסם קבועה מ-RFC 6455, וזו הדוגמה המחושבת מהמפרט עצמו, כך שהתשובה הצפויה ידועה." },
      { en: "Line 7: client_key is the example key the client sends in the Sec-WebSocket-Key header, a base64 nonce, a random value used once. It is not a password and proves nothing about identity.", he: "שורה 7: client_key הוא מפתח הדוגמה שהלקוח שולח בכותרת Sec-WebSocket-Key, nonce ב-base64, ערך אקראי שמשמש פעם אחת. הוא לא סיסמה ולא מוכיח דבר על זהות." },
      { en: "Line 8: magic is the fixed string from the specification, identical for every WebSocket server on earth. Its only job is to make the proof unmistakably WebSocket-shaped, not a generic HTTP reply.", he: "שורה 8: magic היא המחרוזת הקבועה מהמפרט, זהה לכל שרת WebSocket בעולם. התפקיד היחיד שלה הוא להפוך את ההוכחה לבעלת צורת WebSocket מובהקת, לא תגובת HTTP גנרית." },
      { en: "Lines 9-11: accept is computed inside out: client_key plus magic are joined, encode makes bytes, sha1 hashes them, digest gives raw hash bytes, b64encode makes header text, decode makes a Python string. The value is s3pPLMBiTxaQ9kYGzzhZRbK+xOo= for this example.", he: "שורות 9-11: accept מחושב מבפנים החוצה: client_key בתוספת magic מחוברים, encode הופך לבייטים, sha1 מגבב אותם, digest נותן בייטי גיבוב גולמיים, b64encode הופך לטקסט כותרת, decode הופך למחרוזת Python. הערך הוא s3pPLMBiTxaQ9kYGzzhZRbK+xOo= לדוגמה הזו." },
      { en: "Line 12: prints Sec-WebSocket-Accept with the computed value. A real client compares this with its own calculation; a match proves the server speaks WebSocket, nothing about encryption or identity, TLS still handles those.", he: "שורה 12: מדפיסה Sec-WebSocket-Accept עם הערך המחושב. לקוח אמיתי משווה את זה לחישוב שלו; התאמה מוכיחה שהשרת מדבר WebSocket, שום דבר על הצפנה או זהות, TLS עדיין מטפל באלה." },
      { en: "Line 13: empty line separating the handshake proof from the one-minute simulation below.", he: "שורה 13: שורה ריקה שמפרידה בין הוכחת ה-handshake לסימולציית הדקה האחת למטה." },
      { en: "Line 15: a comment setting the simulation: one minute, events at seconds 7, 23 and 41. Fixed event times make the three strategies comparable on identical input.", he: "שורה 15: הערה שמגדירה את הסימולציה: דקה אחת, אירועים בשניות 7, 23 ו-41. זמני אירוע קבועים הופכים את שלוש האסטרטגיות להשוואה על קלט זהה." },
      { en: "Line 16: events holds the three event seconds as a list. Every strategy below is judged on how quickly these exact moments reach the client.", he: "שורה 16: events מחזיק את שלוש שניות האירוע כרשימה. כל אסטרטגיה למטה נשפטת על כמה מהר הרגעים המדויקים האלה מגיעים ללקוח." },
      { en: "Line 17: poll_interval is 5 seconds, how often the polling client asks. Shorter means fresher but more requests; the exercise explores that trade-off.", he: "שורה 17: poll_interval הוא 5 שניות, כל כמה זמן לקוח ה-polling שואל. קצר יותר פירושו טרי יותר אבל יותר בקשות; התרגיל חוקר את הפשרה הזו." },
      { en: "Line 19: a comment stating polling behavior: ask every 5 seconds, an event waits until the next poll. That waiting is the delay computed next.", he: "שורה 19: הערה שמציגה התנהגות polling: שואלים כל 5 שניות, אירוע מחכה ל-poll הבא. ההמתנה הזו היא העיכוב שמחושב בהמשך." },
      { en: "Line 20: polls = 60 // 5 = 12 requests in a minute, integer division. Most carry no news; at scale, clients times frequency is the whole cost problem.", he: "שורה 20: polls = 60 // 5 = 12 בקשות בדקה, חלוקה שלמה. רובן לא נושאות חדשות; בקנה מידה גדול, לקוחות כפול תדירות הוא כל בעיית העלות." },
      { en: "Lines 21-22: detected_at rounds each event up to the next poll moment with ceiling division: 7 becomes 10, 23 becomes 25, 41 becomes 45. That rounding is exactly how a polling client experiences time, everything discovered late, in batches.", he: "שורות 21-22: detected_at מעגל כל אירוע למעלה לרגע ה-poll הבא בחלוקה עם עיגול למעלה: 7 הופך ל-10, 23 ל-25, 41 ל-45. העיגול הזה הוא בדיוק איך לקוח polling חווה זמן, הכול מתגלה באיחור, במנות." },
      { en: "Line 23: delays subtracts event from detected for each pair via zip: 3, 2 and 4 seconds. These feed the average in the next print.", he: "שורה 23: delays מחסיר אירוע מזמן גילוי לכל זוג בעזרת zip: 3, 2 ו-4 שניות. אלה מזינים את הממוצע בהדפסה הבאה." },
      { en: "Lines 24-25: prints the polling verdict: every 5s, 12 requests, events seen at 10, 25, 45, average delay 3.0s. Numbers first, then the alternatives can beat them.", he: "שורות 24-25: מדפיסה את פסק ה-polling: כל 5 שניות, 12 בקשות, אירועים נראים ב-10, 25, 45, עיכוב ממוצע 3.0 שניות. מספרים קודם, ואז החלופות יכולות לנצח אותם." },
      { en: "Line 27: a comment for SSE: one open HTTP connection, server pushes each event at once. No repeated asking, no waiting for a timer.", he: "שורה 27: הערה עבור SSE: חיבור HTTP אחד פתוח, השרת דוחף כל אירוע בבת אחת. אין שאילה חוזרת, אין המתנה לטיימר." },
      { en: "Lines 28-29: prints SSE: 1 connection, events pushed at 7, 23, 41, delay about 0, server to client only. The limitation is printed with the benefit, because direction decides.", he: "שורות 28-29: מדפיסה SSE: חיבור אחד, אירועים נדחפים ב-7, 23, 41, עיכוב בערך 0, מהשרת ללקוח בלבד. המגבלה מודפסת עם היתרון, כי הכיוון מחליט." },
      { en: "Line 31: a comment for WebSocket: one upgraded connection, messages both ways at once. This is the only option here where the client can also push instantly.", he: "שורה 31: הערה עבור WebSocket: חיבור משודרג אחד, הודעות לשני הכיוונים בבת אחת. זו האפשרות היחידה כאן שבה הלקוח יכול גם לדחוף מיד." },
      { en: "Lines 32-33: prints WebSocket: 1 connection, events at 7, 23, 41, delay about 0, both directions. Same freshness as SSE, plus the return channel, plus stateful complexity not shown in numbers.", he: "שורות 32-33: מדפיסה WebSocket: חיבור אחד, אירועים ב-7, 23, 41, עיכוב בערך 0, שני הכיוונים. אותה טריות כמו SSE, בתוספת ערוץ החזרה, בתוספת מורכבות בעלת מצב שלא מוצגת במספרים." },
      { en: "Line 34: empty line before the decision rule, separating simulation results from the conclusion.", he: "שורה 34: שורה ריקה לפני כלל ההחלטה, שמפרידה תוצאות סימולציה מהמסקנה." },
      { en: "Lines 35-36: prints the rule: choose the simplest that fits; rare updates polling, one-way stream SSE, true two-way conversation WebSocket. Long polling is the middle ground: server holds the request until an event, near-push on plain HTTP.", he: "שורות 35-36: מדפיסה את הכלל: בחרו את הפשוט ביותר שמתאים; עדכונים נדירים polling, זרם חד-כיווני SSE, שיחה דו-כיוונית אמיתית WebSocket. Long polling הוא דרך הביניים: השרת מחזיק את הבקשה עד אירוע, כמעט push על HTTP רגיל." },
      { en: "Lines 16-33, short trace: events 7, 23, 41; polling sees them at 10, 25, 45 with 12 requests and 3.0s average delay; SSE and WebSocket see them at 7, 23, 41 with 1 connection; only WebSocket also sends back instantly.", he: "שורות 16-33, מעקב קצר: אירועים 7, 23, 41; polling רואה אותם ב-10, 25, 45 עם 12 בקשות ועיכוב ממוצע 3.0 שניות; SSE ו-WebSocket רואים אותם ב-7, 23, 41 עם חיבור אחד; רק WebSocket גם שולח בחזרה מיד." },
    ]
  },
  {
    id: "networks-network-diagnostics",
    title: { en: "Network diagnostics: ping, curl, netstat and ss, reading errors", he: "אבחון רשת: ping, curl, netstat ו-ss, קריאת שגיאות" },
    level: "expert",
    description: {
      en: "What it is: network diagnostics is isolating which layer failed, using one tool per question, instead of guessing. You know the layers from earlier lessons: DNS name, TCP connection to IP and port, TLS identity, HTTP request and response, application logic. Why it exists: it does not work can mean five different failures with five different fixes; the skill is proving which layer works and which does not, bottom up. Key terms before the code: ping asks whether a machine answers at all and measures round trip time, the time for a packet to go and return, in milliseconds; dig asks whether a name resolves and shows DNS records; curl is a command-line HTTP client, and curl -v, verbose, shows the full conversation including DNS, connection, TLS and headers; ss shows sockets on this machine, and ss -tlnp lists listening TCP ports with the owning process, the modern replacement for the older netstat; a proxy is a front server that forwards requests to a backend, the real application server behind it; a firewall filters packets by rules and often drops them silently; 502 Bad Gateway means the proxy works but the backend behind it does not; connection refused means the machine answered and said nothing listens on that port; a timeout means silence, packets dropped somewhere. How it works: (1) name: dig the host; (2) reachability: ping the address; (3) port: ss on the server, or connect and read refused versus timeout; (4) protocol: curl -v and watch where it stops; (5) application: status code and logs. Change one thing at a time and write down what each test proved. Without this / the normal way: restarting things at random, changing code while DNS is stale, and hours lost. A 404 from curl is good news in disguise: DNS, TCP, TLS and HTTP all worked, so the bug is path or application, not network. Listening on 127.0.0.1 means local only, while 0.0.0.0 means all interfaces; that one detail explains most works on my machine but not from outside mysteries. Use it when: any network-shaped failure, before changing code. Not when: the page loads with wrong content; then the network layers already proved themselves and you debug the application. In the code below: fixed sample output in the same shape as the real tools is parsed with regex, then symptoms are mapped to layer and next command. Run the real commands yourself: ping, dig, curl -v, ss -tlnp.",
      he: "מה זה: אבחון רשת הוא בידוד איזו שכבה נכשלה, עם כלי אחד לכל שאלה, במקום לנחש. את השכבות מכירים מהשיעורים הקודמים: שם DNS, חיבור TCP ל-IP ופורט, זהות TLS, בקשת ותגובת HTTP, לוגיקת אפליקציה. למה זה קיים: לא עובד יכול לומר חמישה כשלים שונים עם חמישה תיקונים שונים; הכישור הוא להוכיח איזו שכבה עובדת ואיזו לא, מלמטה למעלה. מושגים לפני הקוד: ping שואל האם מכונה עונה בכלל ומודד זמן סיבוב, הזמן לחבילה ללכת ולחזור, במילישניות; dig שואל האם שם מתורגם ומציג רשומות DNS; curl הוא לקוח HTTP משורת הפקודה, ו-curl -v, מפורט, מציג את השיחה המלאה כולל DNS, חיבור, TLS וכותרות; ss מציג sockets במכונה הזו, ו-ss -tlnp רושם פורטי TCP מאזינים עם התהליך הבעלים, המחליף המודרני של netstat הישן; proxy הוא שרת קדמי שמעביר בקשות ל-backend, שרת האפליקציה האמיתי מאחוריו; firewall מסנן חבילות לפי כללים ולרוב משליך אותן בשקט; 502 Bad Gateway פירושו שה-proxy עובד אבל ה-backend מאחוריו לא; connection refused פירושו שהמכונה ענתה ואמרה ששום דבר לא מאזין על אותו פורט; timeout פירושו שתיקה, חבילות נופלות איפשהו. איך זה עובד: (1) שם: dig ל-host; (2) נגישות: ping לכתובת; (3) פורט: ss על השרת, או חיבור וקריאת refused מול timeout; (4) פרוטוקול: curl -v וצפייה איפה זה עוצר; (5) אפליקציה: קוד סטטוס ולוגים. משנים דבר אחד בכל פעם וכותבים מה כל בדיקה הוכיחה. בלי זה / בדרך הרגילה: הפעלה מחדש של דברים באקראי, שינוי קוד בזמן ש-DNS מיושן, ושעות אבודות. שגיאת 404 מ-curl היא חדשות טובות במסווה: DNS, TCP, TLS ו-HTTP כולם עבדו, ולכן הבאג הוא נתיב או אפליקציה, לא רשת. האזנה על 127.0.0.1 פירושה מקומי בלבד, בעוד 0.0.0.0 פירושו כל הממשקים; הפרט האחד הזה מסביר את רוב תעלומות העובד אצלי אבל לא מבחוץ. מתי כן: בכל כשל בצורת רשת, לפני שינוי קוד. מתי לא: הדף נטען עם תוכן שגוי; אז שכבות הרשת כבר הוכיחו את עצמן ומדבגים את האפליקציה. בקוד למטה: פלט לדוגמה קבוע באותה צורה כמו הכלים האמיתיים מפוענח עם regex, ואז תסמינים ממופים לשכבה ולפקודה הבאה. הריצו את הפקודות האמיתיות בעצמכם: ping, dig, curl -v, ss -tlnp."
    },
    language: "Python",
    code: `import re

# Fixed sample output, same shape as the real tools, so parsing is exact.
# Run the real commands yourself: ping, dig, curl -v, ss -tlnp.
samples = {
    "ping": "64 bytes from 203.0.113.10: icmp_seq=1 ttl=64 time=12.3 ms",
    "curl": "HTTP/2 404\\ncontent-type: text/html",
    "ss": 'LISTEN 0 4096 127.0.0.1:8000 0.0.0.0:* users:(("python3",pid=1234,fd=3))',
}

ping_ms = float(re.search(r"time=([0-9.]+) ms", samples["ping"]).group(1))
print(f"ping: host answers, round trip {ping_ms} ms -> machine is reachable")

status = int(re.search(r"HTTP/[0-9.]+ ([0-9]+)", samples["curl"]).group(1))
print(f"curl: HTTP {status} -> server is up, the path is wrong, not the network")

port = re.search(r"127.0.0.1:([0-9]+)", samples["ss"]).group(1)
process = re.search(r'users:\\(\\("([^"]+)"', samples["ss"]).group(1)
print(f"ss: {process} is listening on 127.0.0.1:{port} -> local only, "
      "not reachable from outside")
print()

# The symptom usually names the layer. Diagnose bottom up:
# name, reachability, port, protocol, application.
cases = [
    ("Name or service not known", "DNS layer", "dig example.com A"),
    ("Connection refused", "port layer, nothing listening", "ss -tlnp"),
    ("Connection timed out", "packets dropped, often firewall", "ping, then check firewall rules"),
    ("HTTP 502 Bad Gateway", "proxy up, backend down", "curl the backend directly, read its logs"),
    ("Certificate has expired", "TLS layer", "renew the certificate, never bypass the warning"),
]
for symptom, layer, next_step in cases:
    print(f"{symptom} -> {layer} -> next: {next_step}")`,
    output: `ping: host answers, round trip 12.3 ms -> machine is reachable
curl: HTTP 404 -> server is up, the path is wrong, not the network
ss: python3 is listening on 127.0.0.1:8000 -> local only, not reachable from outside

Name or service not known -> DNS layer -> next: dig example.com A
Connection refused -> port layer, nothing listening -> next: ss -tlnp
Connection timed out -> packets dropped, often firewall -> next: ping, then check firewall rules
HTTP 502 Bad Gateway -> proxy up, backend down -> next: curl the backend directly, read its logs
Certificate has expired -> TLS layer -> next: renew the certificate, never bypass the warning`,
    exercise: {
      en: "Start any local server, then run ss -tlnp and curl -v against it and identify the listening line, the connection line and the status line. Then stop the server, run curl again, and write which layer the new error belongs to and how you know.",
      he: "הפעילו כל שרת מקומי, ואז הריצו ss -tlnp ו-curl -v מולו וזהו את שורת ההאזנה, את שורת החיבור ואת שורת הסטטוס. אחר כך עצרו את השרת, הריצו curl שוב, וכתבו לאיזו שכבה השגיאה החדשה שייכת ואיך אתם יודעים."
    },
    steps: [
      { en: "Line 1: imports re, the regular expression module, used to pull one fact out of each tool output. Reading output precisely beats eyeballing a wall of text, especially in logs.", he: "שורה 1: מייבאת את re, מודול הביטויים הרגולריים, שמשמש לשליפת עובדה אחת מכל פלט כלי. קריאת פלט בדיוק מנצחת מבט חטוף בקיר טקסט, במיוחד בלוגים." },
      { en: "Lines 3-4: comments: fixed sample output, same shape as real tools, so parsing is exact and repeatable; and the real commands to run yourself: ping, dig, curl -v, ss -tlnp.", he: "שורות 3-4: הערות: פלט לדוגמה קבוע, באותה צורה כמו הכלים האמיתיים, כך שהפענוח מדויק וניתן לחזרה; והפקודות האמיתיות להריץ בעצמכם: ping, dig, curl -v, ss -tlnp." },
      { en: "Line 5: opens samples, a dictionary from tool name to one output line. Three tools, three questions: ping reachability, curl HTTP status, ss listening process.", he: "שורה 5: פותחת את samples, מילון משם כלי לשורת פלט אחת. שלושה כלים, שלוש שאלות: נגישות ping, סטטוס HTTP של curl, תהליך מאזין של ss." },
      { en: "Line 6: the ping sample: 64 bytes from 203.0.113.10, sequence 1, ttl 64, time 12.3 ms. The time value is the fact line 11 extracts; the reply existing at all proves reachability.", he: "שורה 6: דוגמת ה-ping: 64 בייטים מ-203.0.113.10, רצף 1, ttl 64, זמן 12.3 מילישניות. ערך הזמן הוא העובדה ששורה 11 מחלצת; עצם קיום התשובה מוכיח נגישות." },
      { en: "Line 7: the curl sample: HTTP/2 404 and a content-type header. Status 404 is the fact line 14 extracts; it proves the whole network path worked and only the path was wrong.", he: "שורה 7: דוגמת ה-curl: HTTP/2 404 וכותרת content-type. סטטוס 404 הוא העובדה ששורה 14 מחלצת; הוא מוכיח שכל מסלול הרשת עבד ורק הנתיב היה שגוי." },
      { en: "Line 8: the ss sample: LISTEN on 127.0.0.1 port 8000, process python3 with pid 1234. Port and process are the facts lines 17 to 18 extract; 127.0.0.1 means local only.", he: "שורה 8: דוגמת ה-ss: LISTEN על 127.0.0.1 פורט 8000, תהליך python3 עם pid 1234. פורט ותהליך הם העובדות ששורות 17 עד 18 מחלצות; 127.0.0.1 פירושו מקומי בלבד." },
      { en: "Line 9: closes the samples dictionary. From here, each tool output is parsed and interpreted in turn, bottom layer first.", he: "שורה 9: סוגרת את מילון samples. מכאן, כל פלט כלי מפוענח ומפורש בתורו, שכבה תחתונה קודם." },
      { en: "Line 11: regex finds time= followed by a number and ms in the ping sample; group(1) is the captured number text 12.3, float converts it to ping_ms. One fact, precisely located.", he: "שורה 11: regex מוצא time= ואחריו מספר ו-ms בדוגמת ה-ping; group(1) הוא טקסט המספר שנלכד, 12.3, float ממיר אותו ל-ping_ms. עובדה אחת, ממוקמת בדיוק." },
      { en: "Line 12: prints the interpretation: host answers, round trip 12.3 ms, machine is reachable. The conclusion is printed with the evidence, which is how diagnostic notes should read.", he: "שורה 12: מדפיסה את הפירוש: המארח עונה, סיבוב 12.3 מילישניות, המכונה נגישה. המסקנה מודפסת עם הראיה, כך הערות אבחון צריכות להיקרא." },
      { en: "Line 14: regex finds HTTP/ then version then the status number in the curl sample; int converts 404 to status. Version-agnostic pattern, because HTTP/1.1 and HTTP/2 both occur.", he: "שורה 14: regex מוצא HTTP/ ואז גרסה ואז מספר הסטטוס בדוגמת ה-curl; int ממיר 404 ל-status. תבנית שלא תלויה בגרסה, כי גם HTTP/1.1 וגם HTTP/2 מופיעים." },
      { en: "Line 15: prints the interpretation: HTTP 404, server is up, path is wrong, not the network. This one line can save an hour of checking cables and DNS.", he: "שורה 15: מדפיסה את הפירוש: HTTP 404, השרת למעלה, הנתיב שגוי, לא הרשת. השורה האחת הזו יכולה לחסוך שעה של בדיקת כבלים ו-DNS." },
      { en: "Line 17: regex finds 127.0.0.1: followed by digits in the ss sample; group(1) is port 8000 as text. The address part matters as much as the port: loopback only.", he: "שורה 17: regex מוצא 127.0.0.1: ואחריו ספרות בדוגמת ה-ss; group(1) הוא פורט 8000 כטקסט. חלק הכתובת חשוב כמו הפורט: loopback בלבד." },
      { en: "Line 18: regex finds users:(( then captures the quoted process name, python3, into process. Knowing which process listens ends arguments about whether your server or an old one owns the port.", he: "שורה 18: regex מוצא users:(( ואז לוכד את שם התהליך במרכאות, python3, לתוך process. לדעת איזה תהליך מאזין מסיים ויכוחים אם השרת שלכם או ישן מחזיק את הפורט." },
      { en: "Lines 19-20: prints ss interpretation: python3 listening on 127.0.0.1:8000, local only, not reachable from outside. If outside access was expected, bind address is the bug, not the code logic.", he: "שורות 19-20: מדפיסה פירוש ss: python3 מאזין על 127.0.0.1:8000, מקומי בלבד, לא נגיש מבחוץ. אם ציפו לגישה מבחוץ, כתובת ה-bind היא הבאג, לא לוגיקת הקוד." },
      { en: "Line 21: empty line separating tool parsing from the symptom decision table below.", he: "שורה 21: שורה ריקה שמפרידה בין פענוח כלים לטבלת החלטות התסמינים למטה." },
      { en: "Lines 23-24: comments stating the method: the symptom usually names the layer; diagnose bottom up: name, reachability, port, protocol, application. That order is the checklist.", he: "שורות 23-24: הערות שמציגות את השיטה: התסמין בדרך כלל נקרא על שם השכבה; מאבחנים מלמטה למעלה: שם, נגישות, פורט, פרוטוקול, אפליקציה. הסדר הזה הוא רשימת הבדיקה." },
      { en: "Line 25: opens cases, a list of triples: symptom, layer, next command. A decision table you can extend from real incidents is how diagnostics becomes habit.", he: "שורה 25: פותחת את cases, רשימת שלשות: תסמין, שכבה, פקודה הבאה. טבלת החלטות שאפשר להרחיב מאירועים אמיתיים היא איך אבחון הופך להרגל." },
      { en: "Line 26: name or service not known maps to DNS layer, next dig example.com A. No address was ever found, so nothing later in the journey even started.", he: "שורה 26: name or service not known ממופה לשכבת DNS, הבא dig example.com A. שום כתובת לא נמצאה מעולם, ולכן שום דבר מאוחר במסע אפילו לא התחיל." },
      { en: "Line 27: connection refused maps to port layer, nothing listening, next ss -tlnp on the server. Refused is fast and explicit: the machine answered and said no.", he: "שורה 27: connection refused ממופה לשכבת פורט, שום דבר לא מאזין, הבא ss -tlnp על השרת. refused הוא מהיר ומפורש: המכונה ענתה ואמרה לא." },
      { en: "Line 28: connection timed out maps to packets dropped, often firewall, next ping then firewall rules. Timeout is silence, a very different hunt from refused.", he: "שורה 28: connection timed out ממופה לחבילות שנופלות, לרוב firewall, הבא ping ואז כללי firewall. timeout הוא שתיקה, ציד שונה מאוד מ-refused." },
      { en: "Line 29: HTTP 502 Bad Gateway maps to proxy up, backend down, next curl the backend directly and read its logs. The front door works; do not debug the front door.", he: "שורה 29: HTTP 502 Bad Gateway ממופה ל-proxy למעלה, backend למטה, הבא curl ל-backend ישירות וקריאת הלוגים שלו. דלת הכניסה עובדת; לא מדבגים את דלת הכניסה." },
      { en: "Line 30: certificate expired maps to TLS layer, next renew the certificate, never bypass the warning. From the HTTPS lesson: identity unproven is a stop, not a click-through.", he: "שורה 30: certificate expired ממופה לשכבת TLS, הבא חידוש התעודה, לעולם לא עקיפת האזהרה. משיעור HTTPS: זהות לא מוכחה היא עצירה, לא לחיצה דרך." },
      { en: "Line 31: closes the cases list. Five symptoms cover most first reports; each already names its layer and next step.", he: "שורה 31: סוגרת את רשימת cases. חמישה תסמינים מכסים את רוב הדיווחים הראשונים; כל אחד כבר נותן שם לשכבה שלו ולצעד הבא." },
      { en: "Line 32: the loop unpacks each triple into symptom, layer, next_step, one case per pass in list order, bottom layers first.", he: "שורה 32: הלולאה מפרקת כל שלשה לתוך symptom, layer, next_step, מקרה אחד לכל סיבוב לפי סדר הרשימה, שכבות תחתונות קודם." },
      { en: "Line 33: prints symptom, arrow, layer, arrow, next command. Five passes produce the five decision lines in the output, ready to copy into your own runbook.", he: "שורה 33: מדפיסה תסמין, חץ, שכבה, חץ, פקודה הבאה. חמישה סיבובים מייצרים את חמש שורות ההחלטה בפלט, מוכנות להעתקה ל-runbook משלכם." },
      { en: "Lines 11-33, short trace: ping 12.3 ms proves reachability; curl 404 proves server up, path wrong; ss shows python3 on 127.0.0.1:8000 local only; then five symptoms map to DNS, port, firewall, backend and TLS with their next commands.", he: "שורות 11-33, מעקב קצר: ping של 12.3 מילישניות מוכיח נגישות; curl 404 מוכיח שרת למעלה, נתיב שגוי; ss מציג python3 על 127.0.0.1:8000 מקומי בלבד; ואז חמישה תסמינים ממופים ל-DNS, פורט, firewall, backend ו-TLS עם הפקודות הבאות שלהם." },
    ]
  },
];

import type { TrackLesson } from "./track";

export const networksTrack: TrackLesson[] = [
  {
    id: "networks-how-internet-works",
    title: { en: "How the internet works: IP, ports, client and server", he: "איך האינטרנט עובד: IP, פורטים, שרת ולקוח" },
    level: "intermediate",
    description: {
      en: "Every device on a network has an IP address, a numeric address like 192.168.1.10, and every service on that device listens on a port, a numbered door like 443 for HTTPS or 22 for SSH. The client is the side that starts the conversation, usually your browser or app, and the server is the side that waits, listens, and answers, and the same computer can be both at different moments. When you type an address, the browser first asks DNS to translate the name into an IP, then opens a TCP connection to that IP and port, wraps it in TLS encryption for HTTPS, and only then sends the HTTP request for the page. A common trap is confusing the name with the address: the name is for humans, the IP is for machines, and one name can point to many IPs while many names can share one IP. Another trap is forgetting the port, because the right IP with the wrong port is like arriving at the right building and knocking on the wrong apartment door. The code below takes a URL apart piece by piece and shows the full journey of one page load.",
      he: "לכל מכשיר ברשת יש כתובת IP, כתובת מספרית כמו 192.168.1.10, ולכל שירות על אותו מכשיר יש port, דלת ממוספרת כמו 443 עבור HTTPS או 22 עבור SSH. הלקוח הוא הצד שמתחיל את השיחה, בדרך כלל הדפדפן או האפליקציה שלכם, והשרת הוא הצד שמחכה, מאזין ועונה, ואותו מחשב יכול להיות שניהם ברגעים שונים. כשמקלידים כתובת, הדפדפן קודם מבקש מ-DNS לתרגם את השם ל-IP, אחר כך פותח חיבור TCP לאותו IP ולאותו port, עוטף אותו בהצפנת TLS עבור HTTPS, ורק אז שולח את בקשת ה-HTTP עבור הדף. מלכודת נפוצה היא לבלבל בין השם לכתובת: השם הוא בשביל בני אדם, ה-IP הוא בשביל מכונות, ושם אחד יכול להצביע על הרבה כתובות IP בזמן שהרבה שמות חולקים IP אחד. מלכודת נוספת היא לשכוח את ה-port, כי IP נכון עם port לא נכון זה כמו להגיע לבניין הנכון ולדפוק על דלת הדירה הלא נכונה. הקוד למטה מפרק URL לחלקים ומראה את המסע המלא של טעינת דף אחד."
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
    print(address, "->", kind)

print()
print("Journey of one page load:")
steps = [
    "1. DNS turns recipes.example.com into an IP address",
    "2. The browser opens a TCP connection to that IP, port 443",
    "3. TLS encrypts the connection (that is the S in HTTPS)",
    "4. The browser sends an HTTP request: GET /search?q=rice",
    "5. The server replies with HTML, then CSS, JS and images follow",
]
for step in steps:
    print(step)`,
    output: `scheme: https
host: recipes.example.com
port: 443
path: /search
query: q=rice

192.168.1.10 -> private (local network only)
8.8.8.8 -> public (reachable on the internet)
127.0.0.1 -> loopback (this computer)

Journey of one page load:
1. DNS turns recipes.example.com into an IP address
2. The browser opens a TCP connection to that IP, port 443
3. TLS encrypts the connection (that is the S in HTTPS)
4. The browser sends an HTTP request: GET /search?q=rice
5. The server replies with HTML, then CSS, JS and images follow`,
    exercise: {
      en: "Take three URLs you use every day and run them through urlparse. For each one write down the scheme, host, port (or the default port when none is written) and path, then explain in one sentence which part DNS cares about and which part only the server sees.",
      he: "קחו שלושה כתובות URL שאתם משתמשים בהן כל יום והריצו אותן דרך urlparse. לכל אחת רשמו את ה-scheme, ה-host, ה-port (או ה-port המוגדר כברירת מחדל כשלא כתוב אחד) וה-path, ואז הסבירו במשפט אחד איזה חלק מעניין את DNS ואיזה חלק רואה רק השרת."
    },
    steps: [
      { en: "Lines 5-6: urlparse() splits the URL into named pieces, so you never have to cut strings by hand and guess where the host ends.", he: "שורות 5 עד 6: הפונקציה urlparse() מפצלת את ה-URL לחלקים עם שמות, כך שלא צריך לחתוך מחרוזות ידנית ולנחש איפה נגמר ה-host." },
      { en: "Lines 5, 10 and 12: The scheme decides the protocol and the default port: http means port 80, https means port 443, even when the URL does not write the port.", he: "שורות 5, 10 ו־12: ה-scheme קובע את הפרוטוקול ואת ה-port המוגדר כברירת מחדל: http פירושו port 80, ו-https פירושו port 443, גם כשה-URL לא כותב את ה-port." },
      { en: "Lines 21, 22 and 24: ipaddress.ip_address() parses an address and answers questions about it, like is_private and is_loopback, instead of fragile text checks.", he: "שורות 21, 22 ו־24: הפונקציה ipaddress.ip_address() מפענחת כתובת ועונה על שאלות לגביה, כמו is_private ו-is_loopback, במקום בדיקות טקסט שבריריות." },
      { en: "Lines 22-25: Loopback is checked first because 127.0.0.1 is also technically private, and the more specific answer is the useful one when debugging a local server.", he: "שורות 22 עד 25: ה-loopback נבדק ראשון כי 127.0.0.1 הוא טכנית גם private, והתשובה הספציפית יותר היא השימושית כשמדבגים שרת מקומי." },
      { en: "Lines 32-38: The five journey steps are the order to debug in: name, connection, encryption, request, response. A failure in an early step makes later steps impossible.", he: "שורות 32 עד 38: חמשת שלבי המסע הם גם סדר הדיבוג: שם, חיבור, הצפנה, בקשה, תגובה. כשל בשלב מוקדם הופך שלבים מאוחרים לבלתי אפשריים." },
      { en: "Lines 13-14, 33 and 36: Notice that DNS only translates the host name. The path and query are sent to the server inside the HTTP request, after the connection already exists.", he: "שורות 13 עד 14, 33 ו־36: שימו לב ש-DNS מתרגם רק את שם ה-host. ה-path וה-query נשלחים לשרת בתוך בקשת ה-HTTP, אחרי שהחיבור כבר קיים." }
    ]
  },
  {
    id: "networks-dns",
    title: { en: "DNS: A and CNAME records, caching, socket and dig", he: "DNS: רשומות A ו-CNAME, מטמון, socket ו-dig" },
    level: "intermediate",
    description: {
      en: "DNS is the phone book of the internet: it translates names humans remember, like www.example.com, into the IP addresses machines actually connect to. An A record maps a name directly to an IPv4 address, while a CNAME record maps a name to another name, an alias that must then be resolved again until an A record is found. Every record carries a TTL, a time to live in seconds, and resolvers cache the answer for that long, which makes repeat lookups fast but also means a changed record can keep sending people to the old address until the cache expires. That caching is the classic trap after moving a server: you updated DNS, your test still hits the old machine, and the code was never wrong. In Python, socket.gethostbyname() asks the operating system resolver, and in the terminal dig example.com A shows the raw records, their TTL, and which server answered. The code below simulates a resolver with an alias chain and a cache, using documentation IP addresses, so the logic is visible without depending on the real network.",
      he: "DNS הוא ספר הטלפונים של האינטרנט: הוא מתרגם שמות שבני אדם זוכרים, כמו www.example.com, לכתובות ה-IP שמכונות באמת מתחברות אליהן. רשומת A ממפה שם ישירות לכתובת IPv4, בעוד רשומת CNAME ממפה שם לשם אחר, כינוי שצריך לפתור שוב עד שמוצאים רשומת A. לכל רשומה יש TTL, זמן חיים בשניות, וה-resolvers שומרים את התשובה במטמון למשך הזמן הזה, מה שהופך חיפושים חוזרים למהירים אבל גם אומר שרשומה שהשתנתה יכולה להמשיך לשלוח אנשים לכתובת הישנה עד שהמטמון פג. המטמון הזה הוא המלכודת הקלאסית אחרי העברת שרת: עדכנתם את ה-DNS, הבדיקה עדיין פוגעת במכונה הישנה, והקוד מעולם לא היה שגוי. ב-Python, הפונקציה socket.gethostbyname() שואלת את ה-resolver של מערכת ההפעלה, ובטרמינל הפקודה dig example.com A מראה את הרשומות הגולמיות, את ה-TTL שלהן, ואיזה שרת ענה. הקוד למטה מסמלץ resolver עם שרשרת כינויים ומטמון, בעזרת כתובות IP של תיעוד, כך שהלוגיקה נראית בלי תלות ברשת האמיתית."
    },
    language: "Python",
    code: `# A tiny simulated DNS resolver: no real network, same logic.
# Real checks you can run yourself:
#   dig example.com A            (terminal: raw records and TTL)
#   dig www.example.com CNAME    (terminal: follow the alias)
#   socket.gethostbyname("example.com")   (Python: ask the OS resolver)

# name -> (record type, value, TTL in seconds)
# 203.0.113.x is a documentation range, reserved for examples like this.
RECORDS = {
    "www.example.com": ("CNAME", "example.com", 300),
    "example.com": ("A", "203.0.113.10", 300),
    "api.example.com": ("A", "203.0.113.11", 60),
}
cache = {}


def resolve(name):
    # Cache first: inside the TTL, the answer is reused with no query.
    if name in cache:
        print(f"{name}: cache hit -> {cache[name]} (no network query)")
        return cache[name]
    current = name
    while True:
        record_type, value, ttl = RECORDS[current]
        print(f"{current}: {record_type} -> {value} (TTL {ttl}s)")
        if record_type == "A":
            cache[name] = value  # remember until the TTL expires
            return value
        current = value  # CNAME: an alias, so resolve the real name next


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
      en: "Add a record blog.example.com as a CNAME to www.example.com and resolve it, counting how many hops the chain takes. Then run dig on a real domain you know, find its A record and TTL, and write what would happen to visitors in the first minutes after its IP changes.",
      he: "הוסיפו רשומה blog.example.com כ-CNAME אל www.example.com ופתרו אותה, תוך ספירת כמה קפיצות השרשרת לוקחת. אחר כך הריצו dig על דומיין אמיתי שאתם מכירים, מצאו את רשומת ה-A ואת ה-TTL שלו, וכתבו מה יקרה למבקרים בדקות הראשונות אחרי שה-IP שלו משתנה."
    },
    steps: [
      { en: "Lines 9-13: RECORDS is a dictionary from name to a tuple of type, value and TTL, which is exactly the information a real DNS answer carries.", he: "שורות 9 עד 13: המילון RECORDS ממפה שם לשלשה של סוג, ערך ו-TTL, וזה בדיוק המידע שתשובת DNS אמיתית נושאת." },
      { en: "Lines 19-21: resolve() checks the cache before anything else, because a fresh cached answer is both faster and less load on DNS servers.", he: "שורות 19 עד 21: הפונקציה resolve() בודקת את המטמון לפני הכול, כי תשובה טרייה מהמטמון היא גם מהירה יותר וגם פחות עומס על שרתי DNS." },
      { en: "Lines 23-29: The while loop follows CNAME aliases: each alias replaces current with the target name, until an A record finally gives a numeric address.", he: "שורות 23 עד 29: לולאת ה-while עוקבת אחרי כינויי CNAME: כל כינוי מחליף את current בשם היעד, עד שרשומת A נותנת סוף סוף כתובת מספרית." },
      { en: "Lines 27-28: The final IP is cached under the original name the user asked for, not under the last alias in the chain, so the next lookup is one step.", he: "שורות 27 עד 28: ה-IP הסופי נשמר במטמון תחת השם המקורי שהמשתמש ביקש, לא תחת הכינוי האחרון בשרשרת, כך שהחיפוש הבא הוא צעד אחד." },
      { en: "Lines 10-12: A short TTL like 60 seconds makes changes spread quickly but causes more queries, while a long TTL is fast and cheap but slow to change. That trade-off is a real operational decision.", he: "שורות 10 עד 12: TTL קצר כמו 60 שניות גורם לשינויים להתפשט מהר אבל יוצר יותר שאילתות, בעוד TTL ארוך הוא מהיר וזול אבל איטי לשינוי. הפשרה הזו היא החלטה תפעולית אמיתית." },
      { en: "Lines 3-5: dig shows you what DNS actually says, while gethostbyname shows what your machine believes after caching. When they disagree, caching is usually the reason.", he: "שורות 3 עד 5: הפקודה dig מראה מה DNS באמת אומר, בעוד gethostbyname מראה מה המכונה שלכם מאמינה אחרי מטמון. כשהם לא מסכימים, המטמון הוא בדרך כלל הסיבה." }
    ]
  },
  {
    id: "networks-tcp-vs-udp",
    title: { en: "TCP vs UDP: handshake, reliability vs speed", he: "TCP מול UDP: handshake, אמינות מול מהירות" },
    level: "intermediate",
    description: {
      en: "TCP and UDP are the two main ways programs send data over IP, and they make opposite promises. TCP opens a connection with a three step handshake, SYN, SYN-ACK, ACK, then numbers every byte, waits for acknowledgments, resends what was lost, and delivers data complete and in order, like a phone call where both sides keep confirming they heard each other. UDP sends independent packets with no connection, no acknowledgment and no resending, like postcards: faster and simpler, but a packet can arrive late, out of order, twice, or never. The choice is about what a late packet is worth: in a web page or a file, missing data is corruption, so TCP wins, while in live video, games and voice, data that arrives late is useless, so UDP wins and the app prefers a small glitch over a freeze. DNS mostly uses UDP because one small question and one small answer do not justify a whole connection. The code below runs both protocols against your own computer on loopback, so you can see the connection dance of TCP next to the fire and forget style of UDP.",
      he: "TCP ו-UDP הן שתי הדרכים העיקריות שתוכניות שולחות בהן נתונים מעל IP, והן מבטיחות הבטחות הפוכות. TCP פותח חיבור עם handshake של שלושה צעדים, SYN, SYN-ACK, ACK, ואז ממספר כל בית, מחכה לאישורי קבלה, שולח שוב מה שאבד, ומוסר נתונים שלמים ובסדר, כמו שיחת טלפון שבה שני הצדדים ממשיכים לאשר שהם שמעו זה את זה. UDP שולח חבילות עצמאיות בלי חיבור, בלי אישור קבלה ובלי שליחה חוזרת, כמו גלויות: מהיר ופשוט יותר, אבל חבילה יכולה להגיע באיחור, לא בסדר, פעמיים, או אף פעם. הבחירה היא בשאלה מה שווה חבילה מאוחרת: בדף אינטרנט או בקובץ, נתון חסר הוא שחיתות, אז TCP מנצח, בעוד בווידאו חי, במשחקים ובקול, נתון שמגיע באיחור הוא חסר תועלת, אז UDP מנצח והאפליקציה מעדיפה תקלה קטנה על פני קיפאון. DNS משתמש בעיקר ב-UDP כי שאלה קטנה אחת ותשובה קטנה אחת לא מצדיקות חיבור שלם. הקוד למטה מריץ את שני הפרוטוקולים מול המחשב שלכם על loopback, כך שתראו את ריקוד החיבור של TCP ליד סגנון השגר ושכח של UDP."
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
with socket.socket(socket.AF_INET, socket.SOCK_DGRAM) as server, \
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
      { en: "Lines 12 and 38: Binding to port 0 asks the operating system for any free port, which is the safe trick for tests and demos that must never clash with a real service.", he: "שורות 12 ו־38: חיבור ל-port 0 מבקש ממערכת ההפעלה כל port פנוי, וזה הטריק הבטוח לבדיקות ולהדגמות שאסור שיתנגשו עם שירות אמיתי." },
      { en: "Lines 13 and 18: listen() plus accept() is the server half of TCP: listen marks the socket as waiting, and accept returns a new socket dedicated to one client.", he: "שורות 13 ו־18: השילוב listen() ו-accept() הוא חצי השרת של TCP: הפונקציה listen מסמנת את ה-socket כממתין, ו-accept מחזירה socket חדש המוקדש ללקוח אחד." },
      { en: "Lines 16-18 and 28-29: The handshake costs one round trip before data flows. That is the price of reliability, and protocols like HTTP keep connections alive to avoid paying it again and again.", he: "שורות 16 עד 18 ו־28 עד 29: ה-handshake עולה סיבוב אחד של הלוך וחזור לפני שנתונים זורמים. זה מחיר האמינות, ופרוטוקולים כמו HTTP משאירים חיבורים חיים כדי לא לשלם אותו שוב ושוב." },
      { en: "Lines 43 and 45-46: UDP has no accept and no real connection. recvfrom tells you who sent each packet, and connect() on a UDP socket only remembers a default destination without sending anything, unlike the TCP handshake.", he: "שורות 43 ו־45 עד 46: ל-UDP אין accept ואין חיבור אמיתי. הפונקציה recvfrom אומרת לכם מי שלח כל חבילה, ו-connect() על socket של UDP רק זוכר יעד ברירת מחדל בלי לשלוח דבר, בניגוד ל-handshake של TCP." },
      { en: "Lines 39-40: Both sides set a timeout, because network code without a timeout can wait forever on a packet that will never come. That rule will return in every later lesson.", he: "שורות 39 עד 40: שני הצדדים מגדירים timeout, כי קוד רשת בלי timeout יכול לחכות לנצח לחבילה שלעולם לא תבוא. הכלל הזה יחזור בכל שיעור בהמשך." },
      { en: "Lines 20-21 and 30-31: TCP is a stream, not messages: one sendall can arrive as two recv calls or half of one. Protocols on top of TCP must define their own message boundaries, as HTTP does with headers and Content-Length.", he: "שורות 20 עד 21 ו־30 עד 31: TCP הוא זרם, לא הודעות: sendall אחד יכול להגיע כשתי קריאות recv או כחצי קריאה. פרוטוקולים מעל TCP חייבים להגדיר גבולות הודעה משלהם, כפי ש-HTTP עושה עם כותרות ו-Content-Length." }
    ]
  },
  {
    id: "networks-http-deep-dive",
    title: { en: "HTTP in depth: requests, methods, status codes, headers, cookies", he: "HTTP לעומק: בקשות, שיטות, קודי סטטוס, כותרות ועוגיות" },
    level: "advanced",
    description: {
      en: "HTTP is a text protocol of requests and responses: the client sends a method, a path, headers and maybe a body, and the server answers with a status code, headers and a body. The method says what you want to do, GET reads, POST creates, PUT or PATCH updates, DELETE removes, and safe methods like GET must never change anything, because browsers, crawlers and retries may repeat them without asking. Status codes fall into families, 2xx success, 3xx redirect, 4xx the client made a mistake like 404 not found or 401 unauthorized, and 5xx the server failed, and reading the family first tells you whose problem it is. Headers carry metadata in both directions, Content-Type says what the body is, Authorization carries credentials, and Set-Cookie asks the browser to store a small value and send it back on later requests. HTTP itself is stateless and forgets you between requests, so a session cookie holds a random id while the real session data lives on the server, which is why stealing that cookie means impersonating the user. The code below runs a tiny local server and walks through a 401, a login that sets a cookie, an authorized request, a creation and a 404.",
      he: "HTTP הוא פרוטוקול טקסט של בקשות ותגובות: הלקוח שולח שיטה, נתיב, כותרות ואולי גוף, והשרת עונה עם קוד סטטוס, כותרות וגוף. השיטה אומרת מה רוצים לעשות, GET קורא, POST יוצר, PUT או PATCH מעדכן, DELETE מוחק, ושיטות בטוחות כמו GET אסור שישנו שום דבר, כי דפדפנים, זחלנים וניסיונות חוזרים עלולים לחזור עליהן בלי לשאול. קודי סטטוס נופלים למשפחות, 2xx הצלחה, 3xx הפניה, 4xx הלקוח טעה כמו 404 לא נמצא או 401 לא מורשה, ו-5xx השרת נכשל, וקריאת המשפחה קודם אומרת לכם של מי הבעיה. כותרות נושאות מטא-נתונים בשני הכיוונים, Content-Type אומר מהו הגוף, Authorization נושא פרטי הזדהות, ו-Set-Cookie מבקש מהדפדפן לשמור ערך קטן ולשלוח אותו בחזרה בבקשות הבאות. HTTP עצמו הוא stateless ושוכח אתכם בין בקשות, אז עוגיית session מחזיקה מזהה אקראי בזמן שנתוני ה-session האמיתיים חיים על השרת, ולכן גניבת העוגייה הזו פירושה התחזות למשתמש. הקוד למטה מריץ שרת מקומי קטן ועובר דרך 401, התחברות שמגדירה עוגייה, בקשה מורשית, יצירה ו-404."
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
            # HttpOnly: JavaScript cannot read it. Path=/: send it everywhere.
            self.send_json(200, {"message": "logged in"},
                           {"Set-Cookie": "session=abc123; HttpOnly; Path=/"})
        elif self.path == "/me":
            if "session=abc123" in cookie:
                self.send_json(200, {"user": "demo"})
            else:
                self.send_json(401, {"error": "no session cookie"})
        else:
            self.send_json(404, {"error": "not found"})

    def do_POST(self):
        length = int(self.headers.get("Content-Length", 0))
        data = json.loads(self.rfile.read(length) or b"{}")
        self.send_json(201, {"created": data.get("title", "")})


server = ThreadingHTTPServer(("127.0.0.1", 0), Handler)
port = server.server_address[1]
threading.Thread(target=server.serve_forever, daemon=True).start()


def request(method, path, body=None, headers=None):
    conn = http.client.HTTPConnection("127.0.0.1", port, timeout=2)
    payload = json.dumps(body) if body else None
    all_headers = {"Content-Type": "application/json"}
    all_headers.update(headers or {})
    conn.request(method, path, body=payload, headers=all_headers)
    response = conn.getresponse()
    text = response.read().decode()
    print(f"{method} {path} -> {response.status} {response.reason} {text}")
    cookie = response.getheader("Set-Cookie")
    conn.close()
    return cookie


request("GET", "/me")                       # 401: no cookie yet
cookie = request("GET", "/login")           # server sets the session cookie
request("GET", "/me", headers={"Cookie": cookie.split(";")[0]})  # now 200
request("POST", "/recipes", {"title": "Chicken and rice"})       # 201 created
request("GET", "/missing")                  # 404: the client asked wrong
server.shutdown()`,
    output: `GET /me -> 401 Unauthorized {"error": "no session cookie"}
GET /login -> 200 OK {"message": "logged in"}
GET /me -> 200 OK {"user": "demo"}
POST /recipes -> 201 Created {"created": "Chicken and rice"}
GET /missing -> 404 Not Found {"error": "not found"}`,
    exercise: {
      en: "Add a DELETE handler that returns 200 with a deleted message only when the session cookie is present, and 401 otherwise. Then call it twice with the cookie and write in one sentence why the second call is a design question: should deleting something already gone be 200, 404, or either, as long as it is consistent?",
      he: "הוסיפו handler של DELETE שמחזיר 200 עם הודעת מחיקה רק כשעוגיית ה-session קיימת, ו-401 אחרת. אחר כך קראו לו פעמיים עם העוגייה וכתבו במשפט אחד למה הקריאה השנייה היא שאלת תכנון: האם מחיקת משהו שכבר איננו צריכה להיות 200, 404, או כל אחד מהם, כל עוד זה עקבי?"
    },
    steps: [
      { en: "Lines 7, 21 and 35: BaseHTTPRequestHandler dispatches by method name: a GET request calls do_GET, a POST calls do_POST. That naming convention is the whole routing table here.", he: "שורות 7, 21 ו־35: המחלקה BaseHTTPRequestHandler מנתבת לפי שם השיטה: בקשת GET קוראת ל-do_GET, ובקשת POST קוראת ל-do_POST. מוסכמת השמות הזו היא כל טבלת הניתוב כאן." },
      { en: "Lines 14-15: send_json always sets Content-Type and Content-Length. Without Content-Length the client cannot know where the body ends on a kept-alive connection.", he: "שורות 14 עד 15: הפונקציה send_json תמיד מגדירה Content-Type ו-Content-Length. בלי Content-Length הלקוח לא יכול לדעת איפה הגוף נגמר בחיבור שנשאר פתוח." },
      { en: "Lines 25-26: The login response carries Set-Cookie with HttpOnly, so the browser stores and returns the cookie but page JavaScript cannot read it, which limits damage from script injection.", he: "שורות 25 עד 26: תגובת ההתחברות נושאת Set-Cookie עם HttpOnly, כך שהדפדפן שומר ומחזיר את העוגייה אבל JavaScript בדף לא יכול לקרוא אותה, מה שמגביל נזק מהזרקת סקריפט." },
      { en: "Lines 26 and 62: The client sends back only the name=value part before the semicolon. Attributes like HttpOnly and Path are instructions for the browser, not part of the cookie value.", he: "שורות 26 ו־62: הלקוח שולח בחזרה רק את חלק ה-name=value שלפני הנקודה-פסיק. תכונות כמו HttpOnly ו-Path הן הוראות לדפדפן, לא חלק מערך העוגייה." },
      { en: "Lines 36-37: POST reads exactly Content-Length bytes from rfile before parsing JSON. Reading blindly until the connection closes would hang on keep-alive connections.", he: "שורות 36 עד 37: ה-POST קורא בדיוק Content-Length בתים מ-rfile לפני פענוח ה-JSON. קריאה עיוורת עד שהחיבור נסגר הייתה נתקעת בחיבורים שנשארים פתוחים." },
      { en: "Lines 31, 33 and 38: The status codes tell the story: 401 means authenticate first, 201 means a resource was created, 404 means the path does not exist. Clients should branch on the code, not on the message text.", he: "שורות 31, 33 ו־38: קודי הסטטוס מספרים את הסיפור: 401 פירושו הזדהו קודם, 201 פירושו שנוצר משאב, 404 פירושו שהנתיב לא קיים. לקוחות צריכים להסתעף לפי הקוד, לא לפי טקסט ההודעה." }
    ]
  },
  {
    id: "networks-rest-api-design",
    title: { en: "REST APIs: resources, JSON, endpoints, versions and errors", he: "REST API: משאבים, JSON, נקודות קצה, גרסאות ושגיאות" },
    level: "advanced",
    description: {
      en: "A REST API exposes resources, the nouns of your system like recipes or users, at predictable URLs, and uses HTTP methods as the verbs, so GET /recipes/3 reads one recipe and DELETE /recipes/3 removes it. The trap is designing endpoints as actions like /getRecipe or /deleteRecipeNow, which multiplies routes and breaks the shared language every client already understands. Data travels as JSON, and a good response is boring in the best way: the same field names everywhere, ids always present, and lists wrapped consistently so pagination can be added later without breaking clients. Errors deserve the same design care as success, with the right status code plus a stable machine readable code and a human message, because clients branch on codes, not on sentences that may be reworded. Versioning, often /v1/ in the path, lets you change the shape of responses in /v2/ without breaking old apps that still expect the old fields. The code below is a tiny in-memory router that shows creation, validation errors, a missing resource, deletion, and a v2 shape living next to v1.",
      he: "REST API חושף משאבים, שמות העצם של המערכת שלכם כמו מתכונים או משתמשים, בכתובות URL צפויות, ומשתמש בשיטות HTTP כפעלים, כך ש-GET /recipes/3 קורא מתכון אחד ו-DELETE /recipes/3 מוחק אותו. המלכודת היא לתכנן נקודות קצה כפעולות כמו /getRecipe או /deleteRecipeNow, מה שמכפיל נתיבים ושובר את השפה המשותפת שכל לקוח כבר מבין. נתונים נוסעים כ-JSON, ותגובה טובה היא משעממת במובן הטוב: אותם שמות שדות בכל מקום, מזהים תמיד נוכחים, ורשימות עטופות בעקביות כך שאפשר להוסיף חלוקה לעמודים אחר כך בלי לשבור לקוחות. שגיאות ראויות לאותה תשומת לב בתכנון כמו הצלחה, עם קוד הסטטוס הנכון בתוספת קוד יציב שמכונה יכולה לקרוא והודעה לבני אדם, כי לקוחות מסתעפים לפי קודים, לא לפי משפטים שאולי ינוסחו מחדש. גרסאות, לרוב /v1/ בנתיב, מאפשרות לשנות את צורת התגובות ב-/v2/ בלי לשבור אפליקציות ישנות שעדיין מצפות לשדות הישנים. הקוד למטה הוא מנתב קטן בזיכרון שמראה יצירה, שגיאות אימות, משאב חסר, מחיקה, וצורת v2 שחיה לצד v1."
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
      { en: "Line 19: Splitting the path into parts turns routing into simple list comparisons: version, resource, optional id. Real frameworks do the same job with nicer syntax.", he: "שורה 19: פיצול הנתיב לחלקים הופך את הניתוב להשוואות רשימה פשוטות: גרסה, משאב, מזהה אופציונלי. frameworks אמיתיים עושים את אותה עבודה עם תחביר נעים יותר." },
      { en: "Lines 29-39 and 41-50: The collection route and the item route are different resources, so they get different handling: list and create on one, read and delete on the other.", he: "שורות 29 עד 39 ו־41 עד 50: נתיב האוסף ונתיב הפריט הם משאבים שונים, אז הם מקבלים טיפול שונה: רשימה ויצירה באחד, קריאה ומחיקה בשני." },
      { en: "Lines 33-35: Validation happens before creation and returns 422, which means the request was well formed JSON but semantically wrong. That is different from 400 for broken JSON.", he: "שורות 33 עד 35: האימות קורה לפני היצירה ומחזיר 422, שפירושו שהבקשה הייתה JSON תקין אבל שגויה מבחינת משמעות. זה שונה מ-400 עבור JSON שבור." },
      { en: "Lines 11-14: The error helper guarantees one shape for every failure, with a stable code like recipe_not_found that clients can safely branch on forever.", he: "שורות 11 עד 14: פונקציית העזר error מבטיחה צורה אחת לכל כשל, עם קוד יציב כמו recipe_not_found שלקוחות יכולים להסתעף לפיו בבטחה לנצח." },
      { en: "Line 52: A wrong method on a known route returns 405, not 404. The resource exists, the verb does not, and saying so saves client developers an hour of guessing.", he: "שורה 52: שיטה שגויה על נתיב מוכר מחזירה 405, לא 404. המשאב קיים, הפועל לא, ואמירת זאת חוסכת למפתחי לקוח שעה של ניחושים." },
      { en: "Lines 22-24: The v2 route reshapes the same data instead of changing v1 in place. Renaming a field in place is the classic way to break every installed app at once.", he: "שורות 22 עד 24: נתיב ה-v2 מעצב מחדש את אותם נתונים במקום לשנות את v1 במקום. שינוי שם של שדה במקום הוא הדרך הקלאסית לשבור כל אפליקציה מותקנת בבת אחת." }
    ]
  },
  {
    id: "networks-consuming-apis-python",
    title: { en: "Consuming APIs from Python: urllib, requests, timeout, retry, rate limits", he: "צריכת API מ-Python: urllib, requests, timeout, retry ו-rate limit" },
    level: "advanced",
    description: {
      en: "Calling an API looks like one line, but production code is mostly about what happens when the other side is slow, busy, or down. Always pass a timeout, because without one a stuck connection can hang your program forever, and requests accepts a pair for connect and read timeouts so each phase is bounded separately. Retry only failures that can succeed later, like 429 too many requests and 5xx server errors, wait between attempts with growing backoff, and honor the Retry-After header when the server sends one, because hammering a rate limited API makes the limit worse, not better. Never retry blindly a POST that creates something unless the API supports idempotency keys, or a retry after a lost response can create duplicates. API keys are secrets: read them from an environment variable, send them in a header, never commit them to git and never print them in logs. The code below runs a local API that rate limits the first call, then shows requests retrying politely and urllib, from the standard library, making the same kind of call with no installs at all.",
      he: "קריאה ל-API נראית כמו שורה אחת, אבל קוד production הוא בעיקר על מה שקורה כשהצד השני איטי, עסוק, או למטה. תמיד העבירו timeout, כי בלעדיו חיבור תקוע יכול לתקוע את התוכנית שלכם לנצח, ו-requests מקבל זוג עבור timeout של חיבור ושל קריאה כך שכל שלב מוגבל בנפרד. נסו שוב רק כשלים שיכולים להצליח אחר כך, כמו 429 יותר מדי בקשות ושגיאות שרת 5xx, חכו בין ניסיונות עם backoff גדל, וכבדו את כותרת Retry-After כשהשרת שולח אחת, כי הלימה ב-API מוגבל קצב מחמירה את ההגבלה, לא משפרת אותה. לעולם אל תנסו שוב בעיוורון POST שיוצר משהו אלא אם ה-API תומך במפתחות idempotency, או שניסיון חוזר אחרי תגובה שאבדה יכול ליצור כפילויות. מפתחות API הם סודות: קראו אותם ממשתנה סביבה, שלחו אותם בכותרת, לעולם אל תכניסו אותם ל-git ולעולם אל תדפיסו אותם בלוגים. הקוד למטה מריץ API מקומי שמגביל קצב בקריאה הראשונה, ואז מראה את requests מנסה שוב בנימוס ואת urllib, מהספרייה הסטנדרטית, עושה את אותו סוג קריאה בלי שום התקנות."
    },
    language: "Python",
    code: `import json
import os
import threading
import time
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from urllib.request import Request, urlopen

import requests  # pip install requests (urllib below needs no install)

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

# The same idea with urllib, built into Python. More verbose, zero installs.
request = Request(base + "/health", headers={"Accept": "application/json"})
with urlopen(request, timeout=5) as response:
    print("urllib health:", response.status, json.loads(response.read()))

server.shutdown()`,
    output: `attempt 1: HTTP 429
  server asked us to slow down, waiting 0s
attempt 2: HTTP 200
data: {'recipes': 3}
urllib health: 200 {'status': 'ok'}`,
    exercise: {
      en: "Change the demo server to return 500 twice before succeeding and watch the backoff waits grow. Then make it return 401 and confirm the code stops immediately, and write one sentence explaining why retrying a 401 is pointless while retrying a 429 is correct.",
      he: "שנו את שרת ההדגמה כך שיחזיר 500 פעמיים לפני הצלחה וצפו בזמני ההמתנה של ה-backoff גדלים. אחר כך גרמו לו להחזיר 401 ואשרו שהקוד עוצר מיד, וכתבו משפט אחד שמסביר למה ניסיון חוזר של 401 הוא חסר טעם בעוד ניסיון חוזר של 429 הוא נכון."
    },
    steps: [
      { en: "Lines 48-49: The API key is read from an environment variable with a demo fallback, and sent in the Authorization header. It is never printed, so logs stay safe to share.", he: "שורות 48 עד 49: מפתח ה-API נקרא ממשתנה סביבה עם ברירת מחדל להדגמה, ונשלח בכותרת Authorization. הוא לעולם לא מודפס, כך שלוגים נשארים בטוחים לשיתוף." },
      { en: "Line 53: timeout=(2, 5) bounds connecting to 2 seconds and reading to 5. A single timeout number in requests is only the read side, which surprises many people.", he: "שורה 53: הערך timeout=(2, 5) מגביל חיבור ל-2 שניות וקריאה ל-5. מספר timeout יחיד ב-requests הוא רק צד הקריאה, מה שמפתיע אנשים רבים." },
      { en: "Lines 58 and 63-64: Only 429 and 5xx are retried, because only they can plausibly succeed later. A 401 or 404 will fail identically forever, so raise_for_status surfaces it at once.", he: "שורות 58 ו־63 עד 64: רק 429 ו-5xx מנוסים שוב, כי רק הם יכולים באופן סביר להצליח אחר כך. שגיאת 401 או 404 תיכשל זהה לנצח, אז raise_for_status מציף אותה מיד." },
      { en: "Lines 37-38 and 60-62: Retry-After is the server telling you exactly how long to wait. Respecting it is both polite and the fastest way out of a rate limit.", he: "שורות 37 עד 38 ו־60 עד 62: הכותרת Retry-After היא השרת אומר לכם בדיוק כמה לחכות. כיבודה הוא גם מנומס וגם הדרך המהירה ביותר לצאת מהגבלת קצב." },
      { en: "Lines 60-62: Without Retry-After, exponential backoff waits 1, 2, 4 seconds. Adding a little random jitter in real code stops many clients from retrying in lockstep.", he: "שורות 60 עד 62: בלי Retry-After, backoff מעריכי מחכה 1, 2, 4 שניות. הוספת מעט jitter אקראי בקוד אמיתי עוצרת לקוחות רבים מלנסות שוב באותו קצב בדיוק." },
      { en: "Lines 67-69: urllib does the same job with more manual steps: build a Request, open it with a timeout, decode JSON yourself. requests is worth installing when you call APIs often.", he: "שורות 67 עד 69: הספרייה urllib עושה את אותה עבודה עם יותר צעדים ידניים: בונים Request, פותחים אותו עם timeout, מפענחים JSON בעצמכם. כדאי להתקין requests כשקוראים ל-APIs לעיתים קרובות." }
    ]
  },
  {
    id: "networks-build-http-server",
    title: { en: "Build a small HTTP server in Python, then see what a framework adds", he: "בניית שרת HTTP קטן ב-Python, ואז מה framework מוסיף" },
    level: "advanced",
    description: {
      en: "Building one small server by hand removes the magic from every framework you will ever use, because underneath they all do the same jobs: accept a connection, parse the request line and headers, match the path to a handler, and write a status, headers and body back. Manual routing means comparing path segments yourself, extracting parameters like the id in /recipes/7, parsing the query string, and remembering the boring details like Content-Length and a JSON error for unknown paths. It works, and for a tiny internal tool it may even be enough, but every new feature, validation, authentication, file uploads, sessions, error pages, becomes code you own and must secure. A framework like Flask or FastAPI adds exactly those layers: decorator routing, request parsing, validation, middleware, testing helpers and battle tested edge cases. The trap is reaching for a framework before understanding the request and response cycle, which turns every bug into mystery, or the opposite trap, hand rolling security sensitive code that a framework already solved. The code below builds a router with path parameters and a 404, serves it locally, and calls it like a real client.",
      he: "בניית שרת קטן אחד ביד מסירה את הקסם מכל framework שתשתמשו בו אי פעם, כי מתחת לפני השטח כולם עושים את אותן עבודות: מקבלים חיבור, מפענחים את שורת הבקשה והכותרות, מתאימים את הנתיב ל-handler, וכותבים בחזרה סטטוס, כותרות וגוף. ניתוב ידני פירושו להשוות מקטעי נתיב בעצמכם, לחלץ פרמטרים כמו המזהה ב-/recipes/7, לפענח את מחרוזת השאילתה, ולזכור את הפרטים המשעממים כמו Content-Length ושגיאת JSON לנתיבים לא מוכרים. זה עובד, ולכלי פנימי קטן זה אולי אפילו מספיק, אבל כל תכונה חדשה, אימות, הזדהות, העלאת קבצים, sessions, דפי שגיאה, הופכת לקוד שבבעלותכם וחייבים לאבטח. framework כמו Flask או FastAPI מוסיף בדיוק את השכבות האלה: ניתוב עם decorators, פענוח בקשות, אימות, middleware, עזרי בדיקה ומקרי קצה שנבדקו בקרב. המלכודת היא לקפוץ ל-framework לפני שמבינים את מחזור הבקשה והתגובה, מה שהופך כל באג לתעלומה, או המלכודת ההפוכה, לכתוב ביד קוד רגיש אבטחתית ש-framework כבר פתר. הקוד למטה בונה מנתב עם פרמטרי נתיב ו-404, מגיש אותו מקומית, וקורא לו כמו לקוח אמיתי."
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
      { en: "Lines 13-17: The route decorator only registers the handler in a list. That tiny idea, a table from pattern to function, is the heart of every web framework.", he: "שורות 13 עד 17: ה-decorator בשם route רק רושם את ה-handler ברשימה. הרעיון הקטן הזה, טבלה מתבנית לפונקציה, הוא הלב של כל web framework." },
      { en: "Lines 39-57: dispatch splits both the pattern and the real path into segments and compares them piece by piece, capturing braced segments as named parameters.", he: "שורות 39 עד 57: הפונקציה dispatch מפצלת גם את התבנית וגם את הנתיב האמיתי למקטעים ומשווה אותם חלק אחר חלק, תוך לכידת מקטעים בסוגריים מסולסלים כפרמטרים עם שמות." },
      { en: "Lines 28 and 42: parse_qs turns format=short into a dictionary of lists, because a query key can repeat. Forgetting the list and treating it as a string is a classic beginner bug.", he: "שורות 28 ו־42: הפונקציה parse_qs הופכת את format=short למילון של רשימות, כי מפתח שאילתה יכול לחזור. לשכוח את הרשימה ולהתייחס אליה כמחרוזת הוא באג מתחילים קלאסי." },
      { en: "Lines 20-36 and 64-74: Handlers return a status and a dictionary, and one shared place turns that into bytes with headers. Keeping handlers free of socket code makes them easy to test directly.", he: "שורות 20 עד 36 ו־64 עד 74: ה-handlers מחזירים סטטוס ומילון, ומקום משותף אחד הופך את זה לבתים עם כותרות. שמירת ה-handlers חופשיים מקוד socket הופכת אותם לקלים לבדיקה ישירה." },
      { en: "Lines 93-96: urllib raises HTTPError for 4xx and 5xx instead of returning a response, unlike requests. Knowing which library raises and which returns prevents silent error handling bugs.", he: "שורות 93 עד 96: הספרייה urllib זורקת HTTPError עבור 4xx ו-5xx במקום להחזיר תגובה, בניגוד ל-requests. לדעת איזו ספרייה זורקת ואיזו מחזירה מונע באגים שקטים בטיפול בשגיאות." },
      { en: "Lines 83-85: ThreadingHTTPServer handles each request in its own thread, so one slow client does not block everyone. A real deployment still puts a proper server like gunicorn or uvicorn in front.", he: "שורות 83 עד 85: המחלקה ThreadingHTTPServer מטפלת בכל בקשה ב-thread משלה, כך שלקוח איטי אחד לא חוסם את כולם. פריסה אמיתית עדיין שמה שרת ראוי כמו gunicorn או uvicorn מלפנים." }
    ]
  },
  {
    id: "networks-https-tls",
    title: { en: "HTTPS and TLS: encryption, certificates, and warnings you must not ignore", he: "HTTPS ו-TLS: הצפנה, תעודות, ואזהרות שאסור להתעלם מהן" },
    level: "advanced",
    description: {
      en: "HTTPS is HTTP inside a TLS encrypted connection, and TLS gives three guarantees at once: privacy, so nobody on the path can read the traffic, integrity, so nobody can quietly modify it, and authentication, so the server proves it really is the site named in the address. Authentication comes from a certificate, a signed document binding a domain name to a public key, issued by a certificate authority your system already trusts, with an expiry date that forces regular renewal. During the handshake the client checks the chain of signatures, that the name on the certificate matches the host, and that the certificate is still valid, and any failure means the identity is unproven, not that the site is merely imperfect. That is why ignoring warnings or passing verify=False in requests is dangerous: it keeps the encryption but removes the identity check, so an attacker on the network can present any certificate and read everything through a man in the middle. Expired certificates, wrong names and self signed certificates on public sites are real incidents to fix, not obstacles to click through. The code below inspects the secure defaults Python gives you and shows the checks a certificate must pass.",
      he: "HTTPS הוא HTTP בתוך חיבור מוצפן TLS, ו-TLS נותן שלוש הבטחות בבת אחת: פרטיות, כך שאף אחד בדרך לא יכול לקרוא את התעבורה, שלמות, כך שאף אחד לא יכול לשנות אותה בשקט, ואימות זהות, כך שהשרת מוכיח שהוא באמת האתר ששמו בכתובת. אימות הזהות מגיע מתעודה, מסמך חתום שקושר שם דומיין למפתח ציבורי, שהונפק על ידי רשות תעודות שהמערכת שלכם כבר סומכת עליה, עם תאריך תפוגה שמכריח חידוש קבוע. במהלך ה-handshake הלקוח בודק את שרשרת החתימות, שהשם על התעודה תואם את ה-host, ושהתעודה עדיין בתוקף, וכל כשל פירושו שהזהות לא הוכחה, לא שהאתר סתם לא מושלם. לכן התעלמות מאזהרות או העברת verify=False ב-requests היא מסוכנת: היא משאירה את ההצפנה אבל מסירה את בדיקת הזהות, כך שתוקף ברשת יכול להציג כל תעודה ולקרוא הכול דרך man in the middle. תעודות שפגו, שמות שגויים ותעודות self signed באתרים ציבוריים הם אירועים אמיתיים לתקן, לא מכשולים ללחוץ דרכם. הקוד למטה בודק את ברירות המחדל הבטוחות ש-Python נותן לכם ומראה את הבדיקות שתעודה חייבת לעבור."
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
      { en: "Line 6: create_default_context() loads the system trust store, so your code trusts the same authorities as the browser and stays updated with the operating system.", he: "שורה 6: הפונקציה create_default_context() טוענת את מאגר האמון של המערכת, כך שהקוד שלכם סומך על אותן רשויות כמו הדפדפן ונשאר מעודכן עם מערכת ההפעלה." },
      { en: "Line 7: CERT_REQUIRED means a missing or invalid certificate aborts the connection. The alternative modes exist for special cases, not as a fix for errors.", he: "שורה 7: הערך CERT_REQUIRED פירושו שתעודה חסרה או לא תקפה מבטלת את החיבור. המצבים החלופיים קיימים למקרים מיוחדים, לא כתיקון לשגיאות." },
      { en: "Line 8: check_hostname compares the certificate name with the host you dialed. A valid certificate for a different site proves nothing about this connection.", he: "שורה 8: ההגדרה check_hostname משווה את שם התעודה עם ה-host שחייגתם אליו. תעודה תקפה לאתר אחר לא מוכיחה דבר על החיבור הזה." },
      { en: "Line 9: MINIMUM_SUPPORTED means the floor comes from your system TLS configuration, in practice TLS 1.2 or newer, so old versions with known attacks are refused. Raising that floor over time is normal maintenance, like renewing the certificate itself.", he: "שורה 9: הערך MINIMUM_SUPPORTED פירושו שהרצפה מגיעה מהגדרות ה-TLS של המערכת שלכם, בפועל TLS 1.2 או חדש יותר, כך שגרסאות ישנות עם מתקפות ידועות מסורבות. העלאת הרצפה הזו לאורך זמן היא תחזוקה רגילה, כמו חידוש התעודה עצמה." },
      { en: "Lines 24-27 and 30-33: Expiry is a feature, not bureaucracy: short lived certificates limit the damage of a stolen key and force automation, which is why free automated renewal exists.", he: "שורות 24 עד 27 ו־30 עד 33: תפוגה היא תכונה, לא בירוקרטיה: תעודות קצרות חיים מגבילות את נזקו של מפתח גנוב ומכריחות אוטומציה, ולכן קיים חידוש אוטומטי חינמי." },
      { en: "Lines 35-36: For an internal service with a private authority, the correct fix is passing that authority bundle to verify, not verify=False. You keep identity checking, with your own trusted root.", he: "שורות 35 עד 36: עבור שירות פנימי עם רשות פרטית, התיקון הנכון הוא להעביר את חבילת הרשות הזו ל-verify, לא verify=False. שומרים על בדיקת הזהות, עם שורש אמון משלכם." }
    ]
  },
  {
    id: "networks-websocket-realtime",
    title: { en: "WebSocket and real time, vs polling and SSE", he: "WebSocket וזמן אמת, מול polling ו-SSE" },
    level: "expert",
    description: {
      en: "Plain HTTP is request and response, so the server cannot speak first, and every real time feature is a strategy for working around that. Polling is the simplest: the client asks every few seconds whether anything changed, which is easy and robust but wastes requests, adds average delay of half the interval, and scales badly when thousands of clients ask in sync. Server-Sent Events, SSE, keep one HTTP connection open and let the server push text events down it, which fits feeds, notifications and progress updates perfectly, but the client still cannot send on that connection. WebSocket upgrades an HTTP connection into a full duplex channel where both sides send messages whenever they want, which is what chat, multiplayer games and collaborative editing need, at the cost of stateful connections that complicate load balancing, reconnection and heartbeats. The trap is reaching for WebSocket by default: if updates flow one way, SSE is simpler, and if updates are rare, honest polling may be plenty. The code below computes the WebSocket handshake proof from the specification example and simulates one minute of events under all three strategies.",
      he: "HTTP רגיל הוא בקשה ותגובה, אז השרת לא יכול לדבר ראשון, וכל תכונת זמן אמת היא אסטרטגיה לעקוף את זה. Polling הוא הפשוט ביותר: הלקוח שואל כל כמה שניות אם משהו השתנה, מה שקל וחסין אבל מבזבז בקשות, מוסיף עיכוב ממוצע של חצי המרווח, ומתרחב רע כשאלפי לקוחות שואלים בתיאום. Server-Sent Events, בקיצור SSE, משאירים חיבור HTTP אחד פתוח ונותנים לשרת לדחוף אירועי טקסט דרכו, מה שמתאים בדיוק לפידים, להתראות ולעדכוני התקדמות, אבל הלקוח עדיין לא יכול לשלוח בחיבור הזה. WebSocket משדרג חיבור HTTP לערוץ דו-כיווני מלא שבו שני הצדדים שולחים הודעות מתי שהם רוצים, וזה מה שצ'אט, משחקים מרובי משתתפים ועריכה שיתופית צריכים, במחיר של חיבורים עם מצב שמסבכים איזון עומסים, חיבור מחדש ופעימות לב. המלכודת היא לקפוץ ל-WebSocket כברירת מחדל: אם עדכונים זורמים בכיוון אחד, SSE פשוט יותר, ואם עדכונים נדירים, polling כנה אולי מספיק לגמרי. הקוד למטה מחשב את הוכחת ה-handshake של WebSocket מדוגמת המפרט ומסמלץ דקה אחת של אירועים תחת שלוש האסטרטגיות."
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
      { en: "Lines 7-11: The accept value is a SHA-1 hash of the client key plus a fixed magic string, base64 encoded. It proves the server speaks WebSocket, it is not encryption or authentication.", he: "שורות 7 עד 11: ערך ה-accept הוא גיבוב SHA-1 של מפתח הלקוח בתוספת מחרוזת קסם קבועה, מקודד base64. הוא מוכיח שהשרת מדבר WebSocket, הוא לא הצפנה ולא אימות זהות." },
      { en: "Lines 21-22: The ceiling division formula rounds each event up to the next poll moment, which is exactly how a polling client experiences time: everything is discovered late, in batches.", he: "שורות 21 עד 22: נוסחת החלוקה עם עיגול למעלה מעגלת כל אירוע לרגע ה-poll הבא, וזו בדיוק הדרך שבה לקוח polling חווה זמן: הכול מתגלה באיחור, במנות." },
      { en: "Lines 19-25: Polling cost grows with clients times frequency, even when nothing happens. Most of those 12 requests carried no news, and at scale that waste is the whole problem.", he: "שורות 19 עד 25: עלות ה-polling גדלה עם לקוחות כפול תדירות, גם כששום דבר לא קורה. רוב 12 הבקשות האלה לא נשאו חדשות, ובקנה מידה גדול הבזבוז הזה הוא כל הבעיה." },
      { en: "Lines 27-29: SSE rides on plain HTTP, so proxies, authentication and automatic reconnection with Last-Event-ID come almost free, which is why it wins for one-way streams.", he: "שורות 27 עד 29: הטכנולוגיה SSE רוכבת על HTTP רגיל, אז proxies, הזדהות וחיבור מחדש אוטומטי עם Last-Event-ID מגיעים כמעט בחינם, ולכן היא מנצחת לזרמים חד-כיווניים." },
      { en: "Lines 31-33: A WebSocket connection is stateful: the server must remember every open socket, send heartbeats to detect dead ones, and handle reconnect storms after a deploy.", he: "שורות 31 עד 33: חיבור WebSocket הוא בעל מצב: השרת חייב לזכור כל socket פתוח, לשלוח פעימות לב כדי לזהות מתים, ולטפל בסערות חיבור מחדש אחרי פריסה." },
      { en: "Lines 19-25 and 35-36: Long polling is the middle ground worth knowing: the server holds the request open until an event or a timeout, giving near push behavior on plain HTTP infrastructure.", he: "שורות 19 עד 25 ו־35 עד 36: Long polling הוא דרך הביניים ששווה להכיר: השרת מחזיק את הבקשה פתוחה עד אירוע או timeout, ונותן התנהגות כמעט כמו push על תשתית HTTP רגילה." }
    ]
  },
  {
    id: "networks-network-diagnostics",
    title: { en: "Network diagnostics: ping, curl, netstat and ss, reading errors", he: "אבחון רשת: ping, curl, netstat ו-ss, קריאת שגיאות" },
    level: "expert",
    description: {
      en: "When something network shaped breaks, the skill is isolating the layer, because each tool answers exactly one question and guessing wastes hours. ping asks whether a machine answers at all and how long the round trip takes, dig asks whether the name resolves, curl -v shows the full HTTP conversation including DNS, connection, TLS and headers, and ss -tlnp, the modern replacement for netstat, shows which process is actually listening on which port on this machine. The error message usually names the layer: name or service not known is DNS, connection refused means the machine answered but nothing listens on that port, a timeout means packets are being dropped somewhere, often a firewall, and 502 from a proxy means the front door works but the backend behind it does not. Work from the bottom up, name, reachability, port, protocol, application, and change one thing at a time while writing down what each test proved. The code below parses fixed sample output in the same shape as the real tools and maps common symptoms to the layer and the next command to run.",
      he: "כשמשהו בצורת רשת נשבר, הכישור הוא לבודד את השכבה, כי כל כלי עונה בדיוק על שאלה אחת וניחושים מבזבזים שעות. הפקודה ping שואלת האם מכונה עונה בכלל וכמה זמן לוקח הסיבוב, dig שואל האם השם מתורגם, curl -v מראה את שיחת ה-HTTP המלאה כולל DNS, חיבור, TLS וכותרות, ו-ss -tlnp, המחליף המודרני של netstat, מראה איזה תהליך באמת מאזין על איזה port במכונה הזו. הודעת השגיאה בדרך כלל נקראת על שם השכבה: name or service not known הוא DNS, connection refused פירושו שהמכונה ענתה אבל שום דבר לא מאזין על אותו port, timeout פירושו שחבילות נופלות איפשהו, לרוב firewall, ו-502 מ-proxy פירושו שדלת הכניסה עובדת אבל ה-backend מאחוריה לא. עבדו מלמטה למעלה, שם, נגישות, port, פרוטוקול, אפליקציה, ושנו דבר אחד בכל פעם תוך כתיבה מה כל בדיקה הוכיחה. הקוד למטה מפענח פלט לדוגמה קבוע באותה צורה כמו הכלים האמיתיים וממפה תסמינים נפוצים לשכבה ולפקודה הבאה להריץ."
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
      { en: "Lines 11, 14 and 17-18: Each regex pulls one fact out of one tool output: round trip time from ping, status from curl, port and process from ss. Reading output precisely beats eyeballing a wall of text.", he: "שורות 11, 14 ו־17 עד 18: כל regex שולף עובדה אחת מפלט כלי אחד: זמן סיבוב מ-ping, סטטוס מ-curl, port ותהליך מ-ss. קריאת פלט בדיוק מנצחת מבט חטוף בקיר טקסט." },
      { en: "Lines 7 and 14-15: A 404 from curl is good news in disguise: DNS, TCP, TLS and HTTP all worked, so the bug is in the path or the application, not the network.", he: "שורות 7 ו־14 עד 15: שגיאת 404 מ-curl היא חדשות טובות במסווה: DNS, TCP, TLS ו-HTTP כולם עבדו, אז הבאג הוא בנתיב או באפליקציה, לא ברשת." },
      { en: "Lines 8 and 19-20: Listening on 127.0.0.1 means local only, while 0.0.0.0 means all interfaces. That one detail explains most works on my machine but not from outside mysteries.", he: "שורות 8 ו־19 עד 20: האזנה על 127.0.0.1 פירושה מקומי בלבד, בעוד 0.0.0.0 פירושו כל הממשקים. הפרט האחד הזה מסביר את רוב תעלומות העובד אצלי אבל לא מבחוץ." },
      { en: "Lines 27-28: Connection refused is fast and explicit, the machine answered and said no. A timeout is silence, which points at dropped packets, routing or a firewall, a very different hunt.", he: "שורות 27 עד 28: השגיאה connection refused היא מהירה ומפורשת, המכונה ענתה ואמרה לא. Timeout הוא שתיקה, מה שמצביע על חבילות שנופלות, ניתוב או firewall, ציד שונה מאוד." },
      { en: "Lines 4, 8 and 19-20: netstat is the older name for the same job ss does today. Knowing both matters because old servers, containers and documentation still speak netstat.", he: "שורות 4, 8 ו־19 עד 20: הכלי netstat הוא השם הישן לאותה עבודה ש-ss עושה היום. להכיר את שניהם חשוב כי שרתים ישנים, containers ותיעוד עדיין מדברים netstat." },
      { en: "Lines 25-33: The cases list is a decision table you can extend: symptom, layer, next command. Writing your own version from real incidents is how diagnostics becomes a habit.", he: "שורות 25 עד 33: רשימת המקרים היא טבלת החלטות שאפשר להרחיב: תסמין, שכבה, פקודה הבאה. כתיבת גרסה משלכם מאירועים אמיתיים היא איך אבחון הופך להרגל." }
    ]
  }
];

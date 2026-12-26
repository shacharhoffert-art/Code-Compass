import type { QuizQuestion } from "./quiz";

/** Questions from the topic tracks: algorithms, databases, networks, craft. */
export const topicQuizQuestions: QuizQuestion[] = [
  {
    id: "t-algo-1", language: "Python", languageId: "python", difficulty: "medium",
    code: `stack = []
stack.append("a")
stack.append("b")
print(stack.pop(), stack[-1])`,
    question: "What is printed?",
    options: ["a b", "b a", "b b", "a a"],
    correctAnswer: 1,
    explanation: "A stack is LIFO: pop removes the last item pushed (b), leaving a on top."
  },
  {
    id: "t-algo-2", language: "Python", languageId: "python", difficulty: "medium",
    code: `from collections import deque
q = deque(["first", "second"])
q.append("third")
print(q.popleft(), list(q))`,
    question: "What is printed?",
    options: ["third ['first', 'second']", "first ['second', 'third']", "first ['third', 'second']", "second ['first', 'third']"],
    correctAnswer: 1,
    explanation: "A queue is FIFO: popleft removes the oldest item. deque does this in O(1), unlike list.pop(0) which shifts everything."
  },
  {
    id: "t-algo-3", language: "Python", languageId: "python", difficulty: "hard",
    code: `def find(nums, target):
    lo, hi = 0, len(nums) - 1
    steps = 0
    while lo <= hi:
        steps += 1
        mid = (lo + hi) // 2
        if nums[mid] == target:
            return mid, steps
        if nums[mid] < target:
            lo = mid + 1
        else:
            hi = mid - 1
    return -1, steps

print(find([2, 5, 8, 12, 16, 23, 38, 56], 23))`,
    question: "What does binary search return here?",
    options: ["(5, 2)", "(5, 6)", "(4, 3)", "(-1, 3)"],
    correctAnswer: 0,
    explanation: "23 is at index 5. First mid is index 3 (12, too small, so lo moves to 4), then mid is index 5 and 23 is found: 2 steps instead of scanning all 8."
  },
  {
    id: "t-algo-4", language: "Java", languageId: "java", difficulty: "medium",
    code: `import java.util.*;

Map<String, Integer> scores = new HashMap<>();
scores.put("Dana", 90);
scores.put("Dana", 95);
System.out.println(scores.size() + " " + scores.get("Dana"));`,
    question: "What is printed?",
    options: ["2 90", "1 95", "2 95", "1 90"],
    correctAnswer: 1,
    explanation: "A HashMap holds one value per key. Putting Dana again replaces 90 with 95, so size stays 1."
  },
  {
    id: "t-algo-5", language: "Python", languageId: "python", difficulty: "easy",
    code: `nums = [5, 2, 9, 1]
nums.sort()
print(nums, sorted([3, 1, 2]))`,
    question: "What is printed?",
    options: ["[1, 2, 5, 9] [1, 2, 3]", "[5, 2, 9, 1] [1, 2, 3]", "None [1, 2, 3]", "[1, 2, 5, 9] None"],
    correctAnswer: 0,
    explanation: "list.sort() sorts in place and returns None; sorted() builds a new list. Here nums itself is printed after sorting."
  },
  {
    id: "t-db-1", language: "Python", languageId: "python", difficulty: "medium",
    code: `import sqlite3
db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE t (name TEXT, score INT)")
db.executemany("INSERT INTO t VALUES (?, ?)",
               [("Dana", 90), ("Noam", 70), ("Maya", 90)])
rows = db.execute(
    "SELECT name FROM t WHERE score = 90 ORDER BY name").fetchall()
print(rows)`,
    question: "What is printed?",
    options: ["[('Dana',), ('Maya',)]", "[('Maya',), ('Dana',)]", "[('Dana', 90), ('Maya', 90)]", "[('Noam',)]"],
    correctAnswer: 0,
    explanation: "Only Dana and Maya scored 90, and ORDER BY name sorts them alphabetically. Each row is a tuple with one column."
  },
  {
    id: "t-db-2", language: "Python", languageId: "python", difficulty: "hard",
    code: `name = "x' OR '1'='1"
# Unsafe:  f"SELECT * FROM users WHERE name = '{name}'"
# Safe:    "SELECT * FROM users WHERE name = ?", (name,)
print("safe version treats the input as...")`,
    question: "Why is the parameterized version safe against SQL injection?",
    options: [
      "It escapes quotes automatically in the string",
      "The value is sent separately and never parsed as SQL",
      "It only works for short inputs",
      "It encrypts the query"
    ],
    correctAnswer: 1,
    explanation: "With placeholders, the database parses the SQL structure first and treats the value purely as data, so quotes inside it cannot change the query."
  },
  {
    id: "t-db-3", language: "Java", languageId: "java", difficulty: "hard",
    code: `// users: id, name        orders: id, user_id, total
// SELECT u.name, COUNT(o.id)
// FROM users u LEFT JOIN orders o ON o.user_id = u.id
// GROUP BY u.name;`,
    question: "A user with no orders appears in the result with what count?",
    options: ["They do not appear", "0", "1", "NULL"],
    correctAnswer: 1,
    explanation: "LEFT JOIN keeps every user; COUNT(o.id) counts only matching orders, and COUNT of no matches is 0 (COUNT(*) would give 1)."
  },
  {
    id: "t-net-1", language: "Python", languageId: "python", difficulty: "easy",
    code: `status = 404
print(200 <= status < 300, 400 <= status < 500)`,
    question: "What is printed, and what does 404 mean?",
    options: [
      "True False, success",
      "False True, client error: not found",
      "False False, server error",
      "True True, redirect"
    ],
    correctAnswer: 1,
    explanation: "2xx is success, 4xx is a client error. 404 specifically means the requested resource was not found."
  },
  {
    id: "t-net-2", language: "JavaScript", languageId: "javascript", difficulty: "medium",
    code: `const res = { status: 201, ok: true };
const created = res.status === 201;
console.log(created, res.ok);`,
    question: "What does HTTP 201 mean?",
    options: ["OK, nothing changed", "Created: a new resource was made", "Redirect", "Server error"],
    correctAnswer: 1,
    explanation: "201 Created is the standard success answer to a POST that creates something, often with a Location header for the new resource."
  },
  {
    id: "t-net-3", language: "Python", languageId: "python", difficulty: "medium",
    code: `import json
data = json.loads('{"name": "Dana", "tags": ["a", "b"]}')
print(data["name"], len(data["tags"]), type(data))`,
    question: "What is printed?",
    options: [
      "Dana 2 <class 'dict'>",
      "Dana 1 <class 'list'>",
      "Error: invalid JSON",
      "{'name': 'Dana'} 2 <class 'str'>"
    ],
    correctAnswer: 0,
    explanation: "json.loads parses JSON text into Python objects: an object becomes a dict, an array becomes a list."
  },
  {
    id: "t-craft-1", language: "Python", languageId: "python", difficulty: "medium",
    code: `import re
text = "Order 123, total 45.90, id A-77"
print(re.findall(r"\\d+", text))`,
    question: "What does findall return?",
    options: ["['123', '45', '90', '77']", "['123', '45.90', '77']", "[123, 45, 90, 77]", "['Order', 'total', 'id']"],
    correctAnswer: 0,
    explanation: "The pattern matches runs of digits only, so 45.90 splits into 45 and 90, and A-77 contributes 77. Results are strings."
  },
  {
    id: "t-craft-2", language: "Python", languageId: "python", difficulty: "hard",
    code: `import hashlib
a = hashlib.sha256("secret".encode()).hexdigest()
b = hashlib.sha256("secret".encode()).hexdigest()
print(a == b, len(a))`,
    question: "What is printed, and why is plain SHA-256 still wrong for passwords?",
    options: [
      "True 64, because it is too fast and unsalted",
      "False 64, because hashes are random",
      "True 32, because it can be decrypted",
      "False 128, because it needs a key"
    ],
    correctAnswer: 0,
    explanation: "SHA-256 is deterministic and 64 hex chars, but passwords need a slow, salted hash like bcrypt or Argon2 so guessing is expensive."
  },
  {
    id: "t-craft-3", language: "Java", languageId: "java", difficulty: "medium",
    code: `String s = "hello";
String t = s;
t = t.toUpperCase();
System.out.println(s + " " + t);`,
    question: "What is printed?",
    options: ["HELLO HELLO", "hello HELLO", "hello hello", "Error: strings are final"],
    correctAnswer: 1,
    explanation: "Strings are immutable: toUpperCase creates a new String and rebinds t. s still points at the original hello."
  },
  {
    id: "t-craft-4", language: "Python", languageId: "python", difficulty: "hard",
    code: `def fib(n, memo={}):
    if n < 2:
        return n
    if n not in memo:
        memo[n] = fib(n - 1) + fib(n - 2)
    return memo[n]

print(fib(10), len(memo))`,
    question: "What is printed?",
    options: ["55 9", "55 10", "34 9", "55 0"],
    correctAnswer: 0,
    explanation: "fib(10) is 55. Memo stores results for n=2..10, which is 9 entries; base cases 0 and 1 return before storing."
  },
  {
    id: "t-net-4", language: "Python", languageId: "python", difficulty: "hard",
    code: `methods = {"GET": "read", "POST": "create",
           "PUT": "replace", "DELETE": "remove"}
print(methods["GET"], "GET" in methods)`,
    question: "Which REST statement is true?",
    options: [
      "GET may change server state if needed",
      "GET should be safe and idempotent: reading only",
      "POST is always idempotent",
      "DELETE returns 404 on success"
    ],
    correctAnswer: 1,
    explanation: "GET is defined as safe: it must not change state, so caches and retries are harmless. POST is generally not idempotent."
  },
];

import type { Operation } from "./languages";

/**
 * Advanced comparison topics.
 *
 * Each topic is one record keyed by language id, and every language in the
 * topic uses the SAME operation id. That is what lets compare.tsx line the
 * six implementations up side by side in one matrix row, while all.ts merges
 * them into each language page and the search index.
 *
 * Topics: references/pointers, dynamic lists, hash maps, deep OOP,
 * generics/templates, memory management, concurrency, lambdas/streams and
 * custom sorting/searching, across Python, JavaScript, Java, C++, C and C#.
 */
const advancedTopics: Record<string, Operation>[] = [
  // ------------------------------------------------------------------
  // references-and-pointers
  // ------------------------------------------------------------------
  {
    python: {
      id: "references-and-pointers",
      category: "Advanced",
      name: "References: Names Point at Objects",
      description: "Python has no pointers you can do arithmetic on. Every name is a label attached to an object on the heap, assignment copies the label, not the object, so two names can mutate the same list. Immutable values like ints and strings behave like copies because rebinding a name never changes the object. None is a real object meaning 'no value', tested with 'is'.",
      code: `# Names are labels pointing at objects, not boxes holding them
a = [1, 2, 3]
b = a              # b points at the SAME list, nothing is copied
b.append(4)
print(a)           # changed through b
print(a is b)      # identity: literally the same object

c = list(a)        # an explicit copy gets its own object
c.append(5)
print(a, c)

x = 10
y = x
y = 20             # rebinds y only; ints are immutable
print(x, y)

nothing = None     # Python's null: an object meaning "no value"
print(nothing is None)`,
      output: `[1, 2, 3, 4]
True
[1, 2, 3, 4] [1, 2, 3, 4, 5]
10 20
True`,
      steps: [
        "Assignment copies the reference (the label), never the object itself",
        "Mutating through one name is visible through every other name for that object",
        "list(a), a[:] or copy.copy make a real, separate copy when you need one",
        "Immutable values (int, str, tuple) feel like copies because they cannot change in place",
        "Test for None with 'is None', not equality, because None is a single shared object",
      ],
    },
    javascript: {
      id: "references-and-pointers",
      category: "Advanced",
      name: "References: Objects vs Primitives",
      description: "Primitives (number, string, boolean) are copied by value, while objects and arrays are handled through references: assignment copies the reference, so two variables can mutate one shared object. There is no pointer arithmetic and no way to take an address. null means 'intentionally empty', undefined means 'not set yet', and typeof null === 'object' is a famous historical bug.",
      code: `// Objects and arrays are shared by reference
const a = [1, 2, 3];
const b = a;           // same array, not a copy
b.push(4);
console.log(a);
console.log(a === b);  // identity: same object

const c = [...a];      // spread makes a shallow copy
c.push(5);
console.log(a, c);

// Primitives are copied by value
let x = 10;
let y = x;
y = 20;
console.log(x, y);

// null = intentionally empty, undefined = never set
let nothing = null;
console.log(nothing === null, typeof nothing); // "object" is a legacy bug`,
      output: `[ 1, 2, 3, 4 ]
true
[ 1, 2, 3, 4 ] [ 1, 2, 3, 4, 5 ]
10 20
true object`,
      steps: [
        "Assignment of an object or array copies the reference, so both names share one object",
        "Spread [...a] or {...obj} makes a shallow copy: nested objects are still shared",
        "Primitives are copied by value, changing the copy never touches the original",
        "=== on objects compares identity, not contents; two equal-looking arrays are not ===",
        "Use null for 'deliberately no value' and check it with === null",
      ],
    },
    java: {
      id: "references-and-pointers",
      category: "Advanced",
      name: "References, Heap and null",
      description: "Java splits the world in two: primitives (int, double, boolean) live as plain values and are copied on assignment, while every object lives on the heap and variables hold references to it, copied by value. That is why a method can mutate your list but can never reseat your variable. == compares references, equals compares contents, and null is a reference pointing at nothing, the source of NullPointerException.",
      code: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        // Primitives: copied by value
        int x = 10;
        int y = x;
        y = 20;
        System.out.println(x + " " + y);

        // Objects live on the heap; variables hold references
        List<String> a = new ArrayList<>(List.of("Dana", "Noam"));
        List<String> b = a;        // copies the reference, not the list
        b.add("Maya");
        System.out.println(a);     // changed through b
        System.out.println(a == b); // same object

        List<String> c = new ArrayList<>(a); // a real copy
        c.add("Tom");
        System.out.println(a + " / " + c);

        // == compares references, equals compares contents
        String s1 = new String("hi");
        String s2 = new String("hi");
        System.out.println((s1 == s2) + " " + s1.equals(s2));

        String nothing = null;     // reference to no object
        System.out.println(nothing == null);
        // nothing.length() would throw NullPointerException
    }
}`,
      output: `10 20
[Dana, Noam, Maya]
true
[Dana, Noam, Maya] / [Dana, Noam, Maya, Tom]
false true
true`,
      steps: [
        "Primitives are values: assignment and method calls copy them",
        "Objects are always on the heap; a variable holds a reference, and that reference is copied by value",
        "Mutating an object through one reference is visible through all references to it",
        "Use == only for identity and primitives; use equals for content comparison",
        "null means 'points at nothing'; calling a method on it throws NullPointerException",
      ],
    },
    cpp: {
      id: "references-and-pointers",
      category: "Advanced",
      name: "Values, References and Pointers",
      description: "C++ gives you all three: values that copy, references that alias an existing object and can never be reseated or null, and raw pointers that hold an address, can be null, can be reseated and support arithmetic. Local values live on the stack and die at scope exit, new allocates on the heap until delete, and modern code prefers smart pointers and references over raw owning pointers.",
      code: `#include <iostream>
#include <vector>
using namespace std;

int main() {
    cout << boolalpha;
    // Value: assignment copies
    int x = 10;
    int y = x;
    y = 20;
    cout << x << " " << y << "\\n";

    // Reference: an alias, cannot be null or reseated
    vector<int> a = {1, 2, 3};
    vector<int>& ref = a;
    ref.push_back(4);
    cout << a.size() << " " << a.back() << "\\n";

    // Pointer: holds an address, * dereferences it
    int* p = &x;
    *p = 42;                       // write through the pointer
    cout << x << "\\n";

    int* nothing = nullptr;        // the modern null pointer
    cout << (nothing == nullptr) << "\\n";

    // Heap object: lives until delete (prefer unique_ptr in real code)
    int* heap = new int(7);
    cout << *heap << "\\n";
    delete heap;
    heap = nullptr;                // avoid a dangling pointer
}`,
      output: `10 20
4 4
42
true
7`,
      steps: [
        "A value variable owns its data; assignment copies it",
        "A reference is a permanent alias: no null, no reseating, no dereference syntax",
        "A pointer stores an address; & takes an address and * follows it",
        "Stack objects die at scope exit, heap objects from new live until delete",
        "Prefer references and smart pointers; raw pointers should not own memory",
      ],
    },
    c: {
      id: "references-and-pointers",
      category: "Advanced",
      name: "Pointers: Addresses You Control",
      description: "C exposes memory directly: & gives the address of a variable, * follows a pointer to the value, and pointer arithmetic walks arrays element by element. Passing a pointer is how a function mutates the caller's variable. malloc allocates on the heap and every block needs a matching free. NULL marks 'points at nothing' and dereferencing it, or a freed block, is undefined behavior.",
      code: `#include <stdio.h>
#include <stdlib.h>

// C passes by value, so pass an address to mutate the caller's int
void increment(int *n) {
    (*n)++;
}

int main(void) {
    int x = 10;              // lives on the stack
    int *p = &x;             // p holds the address of x
    *p = 42;                 // write through the pointer
    printf("%d\\n", x);

    increment(&x);
    printf("%d\\n", x);

    int arr[] = {1, 2, 3};
    int *first = arr;        // array name decays to &arr[0]
    printf("%d %d\\n", *first, *(first + 2)); // arithmetic steps by element

    int *heap = malloc(sizeof(int));  // heap block, you own it
    if (heap == NULL) return 1;
    *heap = 7;
    printf("%d\\n", *heap);
    free(heap);
    heap = NULL;             // dangling pointer made harmless
    printf("%s\\n", heap == NULL ? "null" : "set");
    return 0;
}`,
      output: `42
43
1 3
7
null`,
      steps: [
        "&x is the address of x; *p is the value stored at the address p holds",
        "Functions receive copies, so pass &x when the function must change x",
        "Arrays decay to a pointer to element 0, and p + i steps i elements, not i bytes",
        "malloc memory lives on the heap until free; leaking or double-freeing is a bug",
        "Set freed pointers to NULL and never dereference NULL or freed memory",
      ],
    },
    csharp: {
      id: "references-and-pointers",
      category: "Advanced",
      name: "Value Types, Reference Types and ref",
      description: "C# makes the split explicit in the type system: value types (int, double, struct, enum) copy on assignment, reference types (class, string, arrays, List) live on the heap and variables hold references. The ref keyword passes a variable itself so a method can replace the caller's value. Raw pointers exist only inside unsafe blocks; everyday code uses references and null checks.",
      code: `using System;
using System.Collections.Generic;

class Program
{
    // ref passes the variable itself, not a copy of its value
    static void Increment(ref int n) => n++;

    static void Main()
    {
        // Value type: copied on assignment
        int x = 10;
        int y = x;
        y = 20;
        Console.WriteLine(x + " " + y);

        // Reference type: both variables point at one list on the heap
        var a = new List<string> { "Dana", "Noam" };
        var b = a;
        b.Add("Maya");
        Console.WriteLine(string.Join(", ", a));
        Console.WriteLine(object.ReferenceEquals(a, b));

        Increment(ref x);    // x itself changes
        Console.WriteLine(x);

        string? nothing = null;  // nullable reference, checked by compiler
        Console.WriteLine(nothing == null);
        // nothing.Length would throw NullReferenceException
    }
}`,
      output: `10 20
Dana, Noam, Maya
True
11
True`,
      steps: [
        "Value types (int, struct) copy on assignment and on method calls",
        "Reference types (class, List, string) share one heap object through copied references",
        "ref, out and in let a method work on the caller's variable itself",
        "ReferenceEquals tests identity; Equals and == on strings compare contents",
        "Nullable reference types (string?) let the compiler warn about possible null",
      ],
    },
  },
  // ------------------------------------------------------------------
  // dynamic-list
  // ------------------------------------------------------------------
  {
    python: {
      id: "dynamic-list",
      category: "Arrays",
      name: "Dynamic List in Depth",
      description: "A Python list is a dynamic array of references that grows automatically, over-allocating spare capacity so append is amortized O(1). It mixes types freely, supports negative indexes and slicing, and insert/remove in the middle shift elements so they cost O(n). Sorting is in place with sort, or returns a new list with sorted, and a key function decides the order.",
      code: `names = ["Dana", "Noam", "Maya"]
names.append("Tom")          # amortized O(1): spare capacity is preallocated
names.insert(1, "Lior")      # O(n): everything after shifts right
names.remove("Noam")         # removes first match, O(n)
last = names.pop()           # pop from the end is O(1)
print(names, "popped:", last)
print("len:", len(names), "first:", names[0], "last:", names[-1])

scores = [70, 95, 80, 95]
scores.sort(reverse=True)    # in place; sorted(scores) returns a copy
print(scores)
print("index of 80:", scores.index(80))
print("slice:", scores[1:3]) # a new list, end index excluded

mixed = [1, "two", 3.0]      # allowed, but usually a design smell
print(mixed)`,
      output: `['Dana', 'Lior', 'Maya'] popped: Tom
len: 3 first: Dana last: Maya
[95, 95, 80, 70]
index of 80: 2
slice: [95, 80]
[1, 'two', 3.0]`,
      steps: [
        "append is amortized O(1) because the list over-allocates capacity as it grows",
        "insert and remove in the middle are O(n): elements after the gap shift",
        "pop() from the end is O(1), pop(0) is O(n); use collections.deque for queues",
        "Negative indexes count from the end and slices copy a range, end excluded",
        "sort mutates in place, sorted returns a new list; both accept key and reverse",
      ],
    },
    javascript: {
      id: "dynamic-list",
      category: "Arrays",
      name: "Dynamic Array in Depth",
      description: "A JavaScript array is a dynamic, heterogeneous list backed by the engine's own growable storage. push/pop at the end are fast, splice inserts and removes anywhere at O(n) shifting cost, and slice copies a range without mutating. The classic trap is sort: without a comparator it converts to strings, so [10, 9] sorts as [10, 9]. at(-1) reads from the end.",
      code: `const names = ["Dana", "Noam", "Maya"];
names.push("Tom");              // fast: append at the end
names.splice(1, 0, "Lior");     // insert at index 1, shifts the rest
names.splice(names.indexOf("Noam"), 1); // remove one element
const last = names.pop();
console.log(names, "popped:", last);
console.log("length:", names.length, "last:", names.at(-1));

const scores = [70, 95, 80, 95];
scores.sort((a, b) => b - a);   // numeric comparator is mandatory
console.log(scores);
console.log([10, 9, 100].sort());       // default sort is lexicographic
console.log("slice:", scores.slice(1, 3)); // copy, original untouched
console.log("includes 80:", scores.includes(80));`,
      output: `[ 'Dana', 'Lior', 'Maya' ] popped: Tom
length: 3 last: Maya
[ 95, 95, 80, 70 ]
[ 10, 100, 9 ]
slice: [ 95, 80 ]
includes 80: true`,
      steps: [
        "push and pop at the end are the cheap operations; shift/unshift reindex everything",
        "splice(index, deleteCount, ...items) inserts and removes anywhere, mutating in place",
        "slice copies a range, end excluded, and leaves the original alone",
        "Always pass a comparator to sort numbers, the default compares as strings",
        "at(-1) reads the last element; length is a property, not a method",
      ],
    },
    java: {
      id: "dynamic-list",
      category: "Arrays",
      name: "ArrayList in Depth",
      description: "ArrayList is a resizable array: it keeps a backing array with spare capacity and grows by about 1.5x when full, copying elements, so add is amortized O(1) while inserting in the middle shifts elements at O(n). Program against the List interface, use ensureCapacity when you know the final size, and remember remove(int) removes by index while remove(Object) removes by value, a classic overload trap with List<Integer>.",
      code: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        List<String> names = new ArrayList<>();
        names.add("Dana");            // amortized O(1)
        names.add("Noam");
        names.add("Maya");
        names.add(1, "Lior");         // insert: shifts right, O(n)
        names.remove("Noam");         // remove by value
        String last = names.remove(names.size() - 1);
        System.out.println(names + " popped: " + last);
        System.out.println("size: " + names.size() + " first: " + names.get(0));

        List<Integer> scores = new ArrayList<>(List.of(70, 95, 80, 95));
        Collections.sort(scores, Comparator.reverseOrder());
        System.out.println(scores);
        System.out.println("index of 80: " + scores.indexOf(80));

        // Overload trap: remove(1) is by INDEX, remove(Integer) by value
        scores.remove(1);
        scores.remove(Integer.valueOf(80));
        System.out.println(scores);

        // Known final size? Reserve capacity to avoid repeated copying
        List<String> big = new ArrayList<>();
        ((ArrayList<String>) big).ensureCapacity(10_000);
        big.add("ready");
        System.out.println(big);
    }
}`,
      output: `[Dana, Lior] popped: Maya
size: 2 first: Dana
[95, 95, 80, 70]
index of 80: 2
[95, 70]
[ready]`,
      steps: [
        "ArrayList wraps a backing array and grows it by roughly 1.5x when full",
        "add at the end is amortized O(1); add/remove in the middle shift elements, O(n)",
        "Declare variables as List<T> and choose ArrayList or LinkedList at construction",
        "Beware remove(int) versus remove(Object) on a List<Integer>",
        "ensureCapacity avoids repeated copying when the final size is known",
      ],
    },
    cpp: {
      id: "dynamic-list",
      category: "Arrays",
      name: "std::vector in Depth",
      description: "std::vector is a contiguous dynamic array storing elements by value. push_back is amortized O(1) because capacity typically doubles, but growth reallocates and moves every element, invalidating iterators, pointers and references into the vector. reserve prevents reallocations when the size is known, insert/erase in the middle shift elements, and operator[] is unchecked while at() throws.",
      code: `#include <algorithm>
#include <iostream>
#include <string>
#include <vector>
using namespace std;

int main() {
    vector<string> names;
    names.reserve(100);              // one allocation, no regrowth copies
    cout << "capacity reserved: " << (names.capacity() >= 100) << "\\n";

    names.push_back("Dana");
    names.push_back("Noam");
    names.push_back("Maya");
    names.insert(names.begin() + 1, "Lior"); // shifts right, O(n)
    names.erase(names.begin() + 2);          // erase "Noam"
    string last = names.back();
    names.pop_back();
    for (const string& n : names) cout << n << " ";
    cout << "popped: " << last << "\\n";

    vector<int> scores = {70, 95, 80, 95};
    sort(scores.begin(), scores.end(), greater<int>());
    for (int s : scores) cout << s << " ";
    cout << "\\nsize: " << scores.size() << " at(1): " << scores.at(1) << "\\n";
    // scores[99] is undefined behavior; scores.at(99) throws out_of_range
}`,
      output: `capacity reserved: 1
Dana Lior popped: Maya
95 95 80 70 
size: 4 at(1): 95`,
      steps: [
        "vector stores elements contiguously by value, like a smart C array",
        "Growth doubles capacity and moves elements, invalidating iterators and references",
        "reserve(n) allocates once when you know roughly how many elements are coming",
        "insert and erase in the middle shift elements and cost O(n)",
        "operator[] is unchecked and fast; at() bounds-checks and throws",
      ],
    },
    c: {
      id: "dynamic-list",
      category: "Arrays",
      name: "Dynamic Array by Hand (malloc/realloc)",
      description: "C has no built-in list, so you build one: a struct holding a heap pointer, length and capacity, doubling capacity with realloc when full. That gives the same amortized O(1) append as ArrayList or vector, and shows exactly what they do under the hood. Every path must free the buffer, realloc must go through a temporary pointer, and removing from the middle shifts elements with memmove.",
      code: `#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    int *data;      // heap buffer, owned by the list
    size_t len;     // elements in use
    size_t cap;     // allocated slots
} IntList;

int push(IntList *list, int value) {
    if (list->len == list->cap) {
        size_t new_cap = list->cap ? list->cap * 2 : 4; // double when full
        int *tmp = realloc(list->data, new_cap * sizeof(int));
        if (tmp == NULL) return 0;   // old buffer still valid
        list->data = tmp;
        list->cap = new_cap;
    }
    list->data[list->len++] = value;
    return 1;
}

void remove_at(IntList *list, size_t index) {
    memmove(&list->data[index], &list->data[index + 1],
            (list->len - index - 1) * sizeof(int)); // shift left over the gap
    list->len--;
}

int cmp_desc(const void *a, const void *b) {
    int x = *(const int *)a, y = *(const int *)b;
    return (y > x) - (y < x);
}

int main(void) {
    IntList scores = {NULL, 0, 0};
    int values[] = {70, 95, 80, 95, 60};
    for (size_t i = 0; i < 5; i++) push(&scores, values[i]);
    printf("len=%zu cap=%zu\\n", scores.len, scores.cap);

    remove_at(&scores, 4);           // drop the 60
    qsort(scores.data, scores.len, sizeof(int), cmp_desc);
    for (size_t i = 0; i < scores.len; i++) printf("%d ", scores.data[i]);
    printf("\\n");

    free(scores.data);               // one owner, one free
    scores.data = NULL;
    return 0;
}`,
      output: `len=5 cap=8
95 95 80 70 `,
      steps: [
        "Keep data, len and cap together; cap is allocated slots, len is elements used",
        "Doubling capacity on growth makes append amortized O(1), same trick as vector",
        "realloc through a temporary pointer so failure does not lose the old buffer",
        "Removing in the middle shifts the tail left with memmove, O(n)",
        "The list owns its buffer: exactly one free, then NULL the pointer",
      ],
    },
    csharp: {
      id: "dynamic-list",
      category: "Arrays",
      name: "List<T> in Depth",
      description: "List<T> is a resizable array with the same growth strategy as ArrayList: a backing array that doubles when full, amortized O(1) Add, O(n) Insert and Remove in the middle. Capacity is visible and settable, LINQ layers queries on top, and index-from-end syntax ^1 plus ranges make slicing tidy. Prefer List<T> over ArrayList, which is untyped and boxes value types.",
      code: `using System;
using System.Collections.Generic;

class Program
{
    static void Main()
    {
        var names = new List<string> { "Dana", "Noam", "Maya" };
        names.Add("Tom");              // amortized O(1)
        names.Insert(1, "Lior");       // shifts right, O(n)
        names.Remove("Noam");          // by value; RemoveAt(index) by position
        string last = names[^1];       // index from the end
        names.RemoveAt(names.Count - 1);
        Console.WriteLine(string.Join(", ", names) + " popped: " + last);
        Console.WriteLine("count: " + names.Count + " first: " + names[0]);

        var scores = new List<int> { 70, 95, 80, 95 };
        scores.Sort((a, b) => b.CompareTo(a)); // descending
        Console.WriteLine(string.Join(", ", scores));
        Console.WriteLine("index of 80: " + scores.IndexOf(80));

        // Capacity is explicit: reserve once for a known final size
        var big = new List<string>();
        big.Capacity = 10_000;
        big.Add("ready");
        Console.WriteLine(big[0] + ", capacity " + big.Capacity);
    }
}`,
      output: `Dana, Lior, Maya popped: Tom
count: 3 first: Dana
95, 95, 80, 70
index of 80: 2
ready, capacity 10000`,
      steps: [
        "List<T> doubles its backing array when full, so Add is amortized O(1)",
        "Insert and Remove in the middle shift elements and cost O(n)",
        "Count is elements used, Capacity is allocated slots; set it to avoid regrowth",
        "^1 indexes from the end and ranges like list[1..3] slice a copy",
        "Use generic List<T>, never the old untyped ArrayList that boxes values",
      ],
    },
  },
  // ------------------------------------------------------------------
  // hash-map
  // ------------------------------------------------------------------
  {
    python: {
      id: "hash-map",
      category: "Arrays",
      name: "Dict: Hash Map with Insertion Order",
      description: "A dict is a hash table: the key's hash picks a bucket, collisions are resolved internally, and lookup, insert and delete are average O(1). Since Python 3.7 dicts remember insertion order, keys must be hashable (strings, numbers, tuples, not lists), and get with a default avoids KeyError. Counter and defaultdict from collections cover counting and grouping without manual checks.",
      code: `from collections import Counter, defaultdict

ages = {"Dana": 30, "Noam": 25}
ages["Maya"] = 28               # insert: hash of "Maya" picks a bucket
ages["Dana"] = 31               # same key overwrites, order stays
print(ages)                     # insertion order is preserved
print("Noam:", ages["Noam"], "Tom:", ages.get("Tom", "unknown"))
print("has Maya:", "Maya" in ages)
del ages["Noam"]
print(list(ages.keys()))

# Counting pattern: Counter does the hash-map bookkeeping
words = "the cat the dog the".split()
print(Counter(words))

# Grouping pattern: defaultdict creates the list on first touch
groups = defaultdict(list)
for name in ["Dana", "David", "Maya"]:
    groups[name[0]].append(name)
print(dict(groups))`,
      output: `{'Dana': 31, 'Noam': 25, 'Maya': 28}
Noam: 25 Tom: unknown
has Maya: True
['Dana', 'Maya']
Counter({'the': 3, 'cat': 1, 'dog': 1})
{'D': ['Dana', 'David'], 'M': ['Maya']}`,
      steps: [
        "The key's hash selects a bucket, giving average O(1) lookup, insert and delete",
        "Keys must be hashable: str, int and tuple yes, list and dict no",
        "Dicts preserve insertion order; updating a key does not move it",
        "get(key, default) avoids KeyError, and 'key in dict' tests membership",
        "Counter counts and defaultdict groups without manual existence checks",
      ],
    },
    javascript: {
      id: "hash-map",
      category: "Arrays",
      name: "Map vs Object",
      description: "Map is the real hash map: keys can be any value including objects, size is tracked, and iteration follows insertion order. Plain objects only allow string and symbol keys, inherit prototype properties, and coerce numeric keys to strings, so they suit fixed-shape records while Map suits dynamic key-value data. WeakMap keys must be objects and do not prevent garbage collection.",
      code: `const ages = new Map();
ages.set("Dana", 30);
ages.set("Noam", 25);
ages.set("Maya", 28);
ages.set("Dana", 31);          // overwrite, insertion order unchanged
console.log("size:", ages.size);
console.log("Dana:", ages.get("Dana"), "Tom:", ages.get("Tom"));
console.log("has Maya:", ages.has("Maya"));
ages.delete("Noam");

// Keys can be objects, impossible with a plain object
const user = { id: 7 };
ages.set(user, "admin");
console.log("role:", ages.get(user));

for (const [name, age] of ages) {
  if (typeof name === "string") console.log(name, age);
}

// Counting with get-or-default
const counts = new Map();
for (const w of "the cat the".split(" ")) {
  counts.set(w, (counts.get(w) ?? 0) + 1);
}
console.log([...counts.entries()]);`,
      output: `size: 3
Dana: 31 Tom: undefined
has Maya: true
role: admin
Dana 31
Maya 28
[ [ 'the', 2 ], [ 'cat', 1 ] ]`,
      steps: [
        "Map accepts any key type, tracks size, and iterates in insertion order",
        "Plain objects coerce keys to strings and inherit prototype keys like toString",
        "get returns undefined for a missing key; use has to distinguish stored undefined",
        "Object keys in a Map match by identity, so keep the exact object reference",
        "WeakMap holds object keys weakly, ideal for per-object metadata and caches",
      ],
    },
    java: {
      id: "hash-map",
      category: "Arrays",
      name: "HashMap in Depth",
      description: "HashMap stores entries in buckets chosen by hashCode, resolving collisions with lists that turn into trees when a bucket gets crowded, for average O(1) operations. Iteration order is deliberately unspecified, so sort keys or use LinkedHashMap for insertion order and TreeMap for sorted order. Correct behavior depends on the equals/hashCode contract: equal objects must have equal hash codes, and mutating a key after insertion loses the entry.",
      code: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Map<String, Integer> ages = new HashMap<>();
        ages.put("Dana", 30);
        ages.put("Noam", 25);
        ages.put("Maya", 28);
        ages.put("Dana", 31);              // overwrite same key
        System.out.println("size: " + ages.size());
        System.out.println("Dana: " + ages.get("Dana")
            + " Tom: " + ages.getOrDefault("Tom", -1));
        System.out.println("has Maya: " + ages.containsKey("Maya"));
        ages.remove("Noam");

        // HashMap order is unspecified: sort keys for stable output
        List<String> keys = new ArrayList<>(ages.keySet());
        Collections.sort(keys);
        System.out.println(keys);

        // Counting idiom: merge combines old and new values
        Map<String, Integer> counts = new HashMap<>();
        for (String w : "the cat the dog the".split(" ")) {
            counts.merge(w, 1, Integer::sum);
        }
        System.out.println("the: " + counts.get("the"));

        // Need order? LinkedHashMap keeps insertion, TreeMap sorts by key
        Map<String, Integer> sorted = new TreeMap<>(ages);
        System.out.println(sorted);
    }
}`,
      output: `size: 3
Dana: 31 Tom: -1
has Maya: true
[Dana, Maya]
the: 3
{Dana=31, Maya=28}`,
      steps: [
        "hashCode picks the bucket and equals confirms the key inside it",
        "Average O(1) get/put; a flooded bucket degrades, so good hash codes matter",
        "Iteration order is unspecified in HashMap; LinkedHashMap and TreeMap add order",
        "getOrDefault, putIfAbsent, merge and computeIfAbsent cover the common patterns",
        "Never mutate a key's equals/hashCode fields while it sits in the map",
      ],
    },
    cpp: {
      id: "hash-map",
      category: "Arrays",
      name: "unordered_map in Depth",
      description: "std::unordered_map is a hash table with average O(1) operations and no iteration order, while std::map is a balanced tree with O(log n) operations and sorted keys. The famous trap is operator[]: reading a missing key silently inserts a default value, so use find or at for lookups. Custom key types need a hash specialization plus operator==.",
      code: `#include <iostream>
#include <map>
#include <string>
#include <unordered_map>
using namespace std;

int main() {
    unordered_map<string, int> ages;
    ages["Dana"] = 30;
    ages["Noam"] = 25;
    ages.emplace("Maya", 28);
    ages["Dana"] = 31;                 // overwrite
    cout << "size: " << ages.size() << "\\n";
    cout << "Dana: " << ages.at("Dana") << "\\n"; // at throws if missing

    // operator[] INSERTS a default for missing keys: a classic bug
    cout << "Tom via []: " << ages["Tom"] << " size now: " << ages.size() << "\\n";
    ages.erase("Tom");
    ages.erase("Noam");

    // find does not insert; compare against end()
    auto it = ages.find("Maya");
    cout << "Maya found: " << (it != ages.end() ? it->second : -1) << "\\n";

    // Counting: here operator[] default-insert is exactly what we want
    unordered_map<string, int> counts;
    for (const char* w : {"the", "cat", "the", "dog", "the"}) counts[w]++;
    cout << "the: " << counts["the"] << "\\n";

    // Need sorted iteration? Copy into std::map (tree, O(log n))
    map<string, int> sorted(ages.begin(), ages.end());
    for (const auto& [name, age] : sorted) cout << name << "=" << age << " ";
    cout << "\\n";
}`,
      output: `size: 3
Dana: 31
Tom via []: 0 size now: 4
Maya found: 28
the: 3
Dana=31 Maya=28 `,
      steps: [
        "unordered_map hashes keys for average O(1); map keeps keys sorted at O(log n)",
        "operator[] inserts a default value for missing keys, even when only reading",
        "Use find or contains for lookups that must not modify the map",
        "at(key) throws out_of_range for a missing key instead of inserting",
        "Custom keys need std::hash and operator==, or lookups silently fail",
      ],
    },
    c: {
      id: "hash-map",
      category: "Arrays",
      name: "Hash Table by Hand (Chaining)",
      description: "C has no map type, so libraries build one: an array of buckets, a hash function mapping a key to a bucket index, and a linked list per bucket for collisions, called chaining. This small table shows the whole idea behind dict, HashMap and unordered_map. Real implementations also resize and rehash when the load factor grows, and free every node and key copy on destruction.",
      code: `#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define BUCKETS 16

typedef struct Entry {
    char *key;              // owned copy
    int value;
    struct Entry *next;     // collision chain
} Entry;

typedef struct { Entry *buckets[BUCKETS]; } Map;

// djb2: a small, decent string hash
static unsigned hash_key(const char *s) {
    unsigned h = 5381;
    while (*s) h = h * 33 + (unsigned char)*s++;
    return h;
}

static char *copy_str(const char *s) {
    size_t n = strlen(s) + 1;
    char *copy = malloc(n);
    if (copy) memcpy(copy, s, n);
    return copy;
}

void map_put(Map *map, const char *key, int value) {
    unsigned bucket = hash_key(key) % BUCKETS;
    for (Entry *e = map->buckets[bucket]; e; e = e->next) {
        if (strcmp(e->key, key) == 0) { e->value = value; return; }
    }
    Entry *entry = malloc(sizeof(Entry));
    entry->key = copy_str(key);
    entry->value = value;
    entry->next = map->buckets[bucket];  // prepend to the chain
    map->buckets[bucket] = entry;
}

int map_get(Map *map, const char *key, int fallback) {
    unsigned bucket = hash_key(key) % BUCKETS;
    for (Entry *e = map->buckets[bucket]; e; e = e->next) {
        if (strcmp(e->key, key) == 0) return e->value;
    }
    return fallback;
}

void map_destroy(Map *map) {
    for (int i = 0; i < BUCKETS; i++) {
        Entry *e = map->buckets[i];
        while (e) { Entry *next = e->next; free(e->key); free(e); e = next; }
    }
}

int main(void) {
    Map ages = {{NULL}};
    map_put(&ages, "Dana", 30);
    map_put(&ages, "Noam", 25);
    map_put(&ages, "Maya", 28);
    map_put(&ages, "Dana", 31);          // overwrite, no duplicate
    printf("Dana: %d\\n", map_get(&ages, "Dana", -1));
    printf("Maya: %d\\n", map_get(&ages, "Maya", -1));
    printf("Tom: %d\\n", map_get(&ages, "Tom", -1));
    map_destroy(&ages);                  // free every node and key
    return 0;
}`,
      output: `Dana: 31
Maya: 28
Tom: -1`,
      steps: [
        "A hash function turns the key into a bucket index: hash % bucket_count",
        "Collisions share a bucket as a linked list, called chaining",
        "Lookup hashes, then walks one short chain comparing keys with strcmp",
        "Average O(1) while chains stay short; real tables resize and rehash as they fill",
        "The table owns copies of keys and nodes, so destroy frees all of them",
      ],
    },
    csharp: {
      id: "hash-map",
      category: "Arrays",
      name: "Dictionary<K,V> in Depth",
      description: "Dictionary<K,V> is a hash table with average O(1) operations, keyed by GetHashCode and Equals. The indexer throws KeyNotFoundException for a missing key, so TryGetValue is the safe lookup pattern, and TryAdd refuses to overwrite. Iteration order is not part of the contract, so sort keys when order matters, and use ConcurrentDictionary when several threads share the map.",
      code: `using System;
using System.Collections.Generic;

class Program
{
    static void Main()
    {
        var ages = new Dictionary<string, int>
        {
            ["Dana"] = 30,
            ["Noam"] = 25,
        };
        ages["Maya"] = 28;
        ages["Dana"] = 31;                 // overwrite same key
        Console.WriteLine("count: " + ages.Count);

        // Indexer throws on a missing key; TryGetValue is the safe pattern
        if (ages.TryGetValue("Dana", out int danaAge))
            Console.WriteLine("Dana: " + danaAge);
        Console.WriteLine("has Tom: " + ages.ContainsKey("Tom"));
        Console.WriteLine("added Tom: " + ages.TryAdd("Tom", 40));
        Console.WriteLine("re-add Tom: " + ages.TryAdd("Tom", 99));
        ages.Remove("Noam");

        // Order is not contractual: sort keys for stable output
        var keys = new List<string>(ages.Keys);
        keys.Sort();
        Console.WriteLine(string.Join(", ", keys));

        // Counting idiom with GetValueOrDefault
        var counts = new Dictionary<string, int>();
        foreach (string w in "the cat the dog the".Split(' '))
            counts[w] = counts.GetValueOrDefault(w) + 1;
        Console.WriteLine("the: " + counts["the"]);
    }
}`,
      output: `count: 3
Dana: 31
has Tom: False
added Tom: True
re-add Tom: False
Dana, Maya, Tom
the: 3`,
      steps: [
        "Keys are located by GetHashCode, then confirmed with Equals",
        "The indexer throws for missing keys; TryGetValue returns false instead",
        "TryAdd inserts only when absent, assignment always overwrites",
        "Iteration order is an implementation detail, sort keys when it matters",
        "Use ConcurrentDictionary for thread-safe access without manual locking",
      ],
    },
  },
  // ------------------------------------------------------------------
  // classes-oop-deep
  // ------------------------------------------------------------------
  {
    python: {
      id: "classes-oop-deep",
      category: "Classes",
      name: "Classes, Inheritance and Protocols",
      description: "Python classes combine encapsulation by convention (a leading underscore means private), properties that validate on assignment, inheritance with super, and duck typing: a Protocol describes the required methods structurally, so any class with a speak method qualifies without inheriting anything. dataclasses generate constructors and equality for plain data holders.",
      code: `from dataclasses import dataclass
from typing import Protocol


class Speaker(Protocol):          # structural contract, no inheritance needed
    def speak(self) -> str: ...


class Animal:
    def __init__(self, name: str, age: int):
        self.name = name
        self._age = 0
        self.age = age            # goes through the validating property

    @property
    def age(self) -> int:
        return self._age

    @age.setter
    def age(self, value: int):
        if value < 0:
            raise ValueError("age cannot be negative")
        self._age = value

    def speak(self) -> str:
        return "..."


class Dog(Animal):                # inheritance plus override
    def speak(self) -> str:
        return "Woof"


@dataclass
class Point:                      # generated __init__, __eq__, __repr__
    x: int
    y: int


def announce(speaker: Speaker) -> None:   # accepts anything with speak()
    print(speaker.speak())


dog = Dog("Rex", 4)
print(dog.name, dog.age)
announce(dog)                     # polymorphism through duck typing
print(isinstance(dog, Animal), Point(1, 2) == Point(1, 2))`,
      output: `Rex 4
Woof
True True`,
      steps: [
        "__init__ is the constructor; self is the instance, passed explicitly",
        "A leading underscore marks private by convention, properties add validation",
        "Subclasses override methods and call the parent version through super()",
        "Protocol gives structural typing: matching methods matter, not the family tree",
        "@dataclass generates constructor, repr and equality for data classes",
      ],
    },
    javascript: {
      id: "classes-oop-deep",
      category: "Classes",
      name: "Classes, Private Fields and Inheritance",
      description: "JavaScript classes are syntax over prototypes: extends wires the prototype chain, super calls the parent constructor, and #name fields are truly private, enforced by the engine. There are no interfaces; polymorphism is duck typing, any object with the right method works. Getters and setters validate access, and static members belong to the class itself.",
      code: `class Animal {
  #age;                              // truly private field
  constructor(name, age) {
    this.name = name;
    this.age = age;                  // through the setter
  }
  get age() { return this.#age; }
  set age(value) {
    if (value < 0) throw new RangeError("age cannot be negative");
    this.#age = value;
  }
  speak() { return "..."; }
  static kingdom() { return "Animalia"; }
}

class Dog extends Animal {
  speak() { return "Woof"; }         // override
}

const dog = new Dog("Rex", 4);
console.log(dog.name, dog.age);
console.log(dog.speak());
console.log(dog instanceof Animal, Animal.kingdom());

// Duck typing: no interface needed, the method is enough
const robot = { speak: () => "Beep" };
for (const speaker of [dog, robot]) console.log(speaker.speak());`,
      output: `Rex 4
Woof
true Animalia
Woof
Beep`,
      steps: [
        "class syntax sits on prototypes; extends links the prototype chain",
        "#field is genuinely private, unlike the _field naming convention",
        "super(...) must run before using this in a subclass constructor",
        "Getters and setters intercept property access for validation",
        "No interfaces: polymorphism works by duck typing on method shape",
      ],
    },
    java: {
      id: "classes-oop-deep",
      category: "Classes",
      name: "Abstract Classes, Interfaces, Records",
      description: "Java OOP is built on contracts: an interface declares what a type can do (with default methods since Java 8), an abstract class shares state and partial implementation, and final fields plus private state give encapsulation. Records are immutable data carriers with generated equals, hashCode and toString, and sealed classes restrict who may extend them, which makes switch over subtypes exhaustive.",
      code: `import java.util.*;

interface Speaker {
    String speak();                       // contract, no state
    default String shout() {              // default method with a body
        return speak().toUpperCase() + "!";
    }
}

abstract class Animal implements Speaker {
    private final String name;            // encapsulated, set once
    private int age;

    protected Animal(String name, int age) {
        this.name = name;
        setAge(age);
    }

    public String name() { return name; }
    public int age() { return age; }

    public final void setAge(int age) {   // validation in one place
        if (age < 0) throw new IllegalArgumentException("negative age");
        this.age = age;
    }
}

class Dog extends Animal {
    Dog(String name, int age) { super(name, age); } // constructor chaining
    @Override public String speak() { return "Woof"; }
}

record Point(int x, int y) {}             // immutable, equals/hashCode free

public class Main {
    public static void main(String[] args) {
        List<Speaker> speakers = List.of(new Dog("Rex", 4));
        for (Speaker s : speakers) System.out.println(s.shout());

        Animal dog = new Dog("Rex", 4);
        System.out.println(dog.name() + " " + dog.age());
        System.out.println(new Point(1, 2).equals(new Point(1, 2)));
    }
}`,
      output: `WOOF!
Rex 4
true`,
      steps: [
        "Interfaces declare contracts and may carry default methods; classes implement many",
        "Abstract classes share fields and code but cannot be instantiated directly",
        "Private fields with validating setters give real encapsulation",
        "Constructors chain with super(...), and @Override lets the compiler check you",
        "Records are immutable data carriers; sealed classes limit the subtype family",
      ],
    },
    cpp: {
      id: "classes-oop-deep",
      category: "Classes",
      name: "Virtual Functions and Abstract Classes",
      description: "C++ polymorphism is opt-in: only virtual functions dispatch through the dynamic type, an abstract class declares pure virtual functions, and a virtual destructor is mandatory when deleting through a base pointer. Objects have value semantics by default, so polymorphism needs pointers or references, ideally unique_ptr. Access control (private/protected/public) is enforced at compile time.",
      code: `#include <iostream>
#include <memory>
#include <string>
#include <vector>
using namespace std;

class Animal {
    string name_;                    // private state
    int age_;
public:
    Animal(string name, int age) : name_(move(name)), age_(age) {
        if (age_ < 0) throw invalid_argument("negative age");
    }
    virtual ~Animal() = default;     // required for base-pointer deletion
    virtual string speak() const = 0; // pure virtual: abstract class
    const string& name() const { return name_; }
    int age() const { return age_; }
};

class Dog : public Animal {
public:
    Dog(string name, int age) : Animal(move(name), age) {}
    string speak() const override { return "Woof"; } // override is checked
};

int main() {
    // Polymorphism through base pointers, ownership via unique_ptr
    vector<unique_ptr<Animal>> animals;
    animals.push_back(make_unique<Dog>("Rex", 4));
    for (const auto& animal : animals) {
        cout << animal->name() << " " << animal->age()
             << " says " << animal->speak() << "\\n";
    }
    cout << "is a Dog: " << (dynamic_cast<Dog*>(animals[0].get()) != nullptr)
         << "\\n";
}`,
      output: `Rex 4 says Woof
is a Dog: 1`,
      steps: [
        "Only virtual functions dispatch by dynamic type; the rest bind statically",
        "A pure virtual function (= 0) makes the class abstract, like an interface",
        "Always give polymorphic base classes a virtual destructor",
        "override makes the compiler verify you really override a base function",
        "Store polymorphic objects via unique_ptr, never by value, to avoid slicing",
      ],
    },
    c: {
      id: "classes-oop-deep",
      category: "Classes",
      name: "OOP by Hand: Structs and Function Pointers",
      description: "C has no classes, but the pattern is buildable: a struct holds the state, functions take a pointer to it as the explicit this, and a table of function pointers acts as a vtable for polymorphism. Embedding a base struct as the first member emulates inheritance, since a pointer to the derived struct can be cast to the base. Create/destroy function pairs replace constructors and destructors.",
      code: `#include <stdio.h>
#include <stdlib.h>
#include <string.h>

// "Interface": a vtable of function pointers
typedef struct Animal Animal;
struct Animal {
    const char *name;
    int age;
    const char *(*speak)(const Animal *self); // virtual method
};

typedef struct {
    Animal base;        // embedded base = inheritance, must come first
    int good_boy;
} Dog;

static const char *dog_speak(const Animal *self) {
    (void)self;
    return "Woof";
}

// Constructor: allocate and initialize, caller owns the result
static Dog *dog_create(const char *name, int age) {
    Dog *dog = malloc(sizeof(Dog));
    if (dog == NULL) return NULL;
    dog->base.name = name;
    dog->base.age = age;
    dog->base.speak = dog_speak;   // install the vtable entry
    dog->good_boy = 1;
    return dog;
}

int main(void) {
    Dog *rex = dog_create("Rex", 4);
    if (rex == NULL) return 1;

    Animal *animal = &rex->base;   // upcast: base is the first member
    printf("%s %d says %s\\n", animal->name, animal->age,
           animal->speak(animal)); // polymorphic dispatch
    printf("good boy: %d\\n", rex->good_boy);

    free(rex);                     // destructor: release what create made
    return 0;
}`,
      output: `Rex 4 says Woof
good boy: 1`,
      steps: [
        "A struct is the object; functions take an explicit self pointer",
        "Function pointers in the struct form a vtable for polymorphic calls",
        "Embedding the base struct first allows safe upcasting to the base type",
        "create/destroy pairs replace constructors and destructors, with manual free",
        "No access control: encapsulation is a convention, or opaque structs in headers",
      ],
    },
    csharp: {
      id: "classes-oop-deep",
      category: "Classes",
      name: "Abstract Classes, Interfaces, Records",
      description: "C# separates contracts (interfaces, which a class can implement many of) from shared implementation (abstract classes, single inheritance). Properties with private setters encapsulate state cleanly, virtual/override make polymorphism explicit, and sealed stops further inheritance. Records give immutable data with value equality, and pattern matching switches over subtypes readably.",
      code: `using System;
using System.Collections.Generic;

interface ISpeaker
{
    string Speak();
    string Shout() => Speak().ToUpper() + "!"; // default interface method
}

abstract class Animal : ISpeaker
{
    public string Name { get; }               // read-only property
    private int _age;

    protected Animal(string name, int age)
    {
        Name = name;
        Age = age;
    }

    public int Age
    {
        get => _age;
        set => _age = value >= 0
            ? value
            : throw new ArgumentOutOfRangeException(nameof(value));
    }

    public abstract string Speak();           // subclasses must implement
}

sealed class Dog : Animal                     // sealed: no further subclasses
{
    public Dog(string name, int age) : base(name, age) { }
    public override string Speak() => "Woof";
}

record Point(int X, int Y);                   // value equality built in

class Program
{
    static void Main()
    {
        var speakers = new List<ISpeaker> { new Dog("Rex", 4) };
        foreach (ISpeaker s in speakers) Console.WriteLine(s.Shout());

        Animal dog = new Dog("Rex", 4);
        Console.WriteLine(dog.Name + " " + dog.Age);
        Console.WriteLine(new Point(1, 2) == new Point(1, 2));
    }
}`,
      output: `WOOF!
Rex 4
True`,
      steps: [
        "Interfaces are contracts, possibly with default methods; implement as many as needed",
        "Abstract classes share state and code; inheritance itself is single",
        "Properties with validating setters encapsulate fields without boilerplate",
        "virtual and override are explicit, and sealed closes a class to inheritance",
        "Records compare by value and suit immutable data transfer objects",
      ],
    },
  },
  // ------------------------------------------------------------------
  // generics-templates
  // ------------------------------------------------------------------
  {
    python: {
      id: "generics-templates",
      category: "Advanced",
      name: "Typing and Generics (Checked by Tools)",
      description: "Python generics live in type hints: list[int], dict[str, int] and Generic[T] describe shapes for editors and checkers like mypy, but the interpreter does not enforce them at runtime, so a wrong type still runs until it breaks. That trades compile-time safety for flexibility, and duck typing means a function accepts anything with the right methods, annotated with a Protocol.",
      code: `from typing import Generic, TypeVar

T = TypeVar("T")


class Box(Generic[T]):            # generic container, T is a placeholder
    def __init__(self, value: T):
        self._value = value

    def get(self) -> T:
        return self._value


def first(items: list[T]) -> T:   # same T in and out
    return items[0]


def total(scores: dict[str, int]) -> int:
    return sum(scores.values())


print(Box(42).get())
print(Box("Dana").get())
print(first([10, 20, 30]))
print(total({"Dana": 90, "Noam": 80}))

# Hints are not enforced at runtime: mypy would flag this, Python runs it
wrong: list[int] = ["not", "ints"]
print(wrong)`,
      output: `42
Dana
10
170
['not', 'ints']`,
      steps: [
        "Built-in generics list[int] and dict[str, int] annotate container shapes",
        "TypeVar plus Generic[T] make your own reusable generic classes and functions",
        "Annotations are documentation for tools; the runtime ignores them",
        "Run mypy or pyright in CI to actually get the type-safety benefit",
        "Protocol annotations describe required methods instead of a concrete class",
      ],
    },
    javascript: {
      id: "generics-templates",
      category: "Advanced",
      name: "No Generics: Duck Typing and JSDoc",
      description: "JavaScript has no generics because it has no static types to parameterize: one function naturally works for numbers, strings or objects as long as the operations make sense, which is duck typing. TypeScript adds generics on top and erases them at compile time, and plain JavaScript can borrow the same checking through JSDoc @template annotations that editors understand.",
      code: `// One function, every type: nothing to parameterize
function first(items) {
  return items[0];
}
console.log(first([10, 20, 30]));
console.log(first(["Dana", "Noam"]));

// Duck typing: works for anything with a length and numeric indexes,
// and for anything that can be compared with >
function maxOf(items) {
  return items.reduce((best, x) => (x > best ? x : best));
}
console.log(maxOf([3, 9, 4]));
console.log(maxOf(["dana", "noam", "maya"]));

// A generic-feeling container via a factory function
function makeBox(value) {
  return { get: () => value };
}
console.log(makeBox(42).get(), makeBox("Dana").get());

/**
 * In an editor, JSDoc gives the same checking as TypeScript generics:
 * @template T
 * @param {T[]} items
 * @returns {T}
 */`,
      output: `10
Dana
9
noam
42 Dana`,
      steps: [
        "Dynamic typing means one implementation already serves every type",
        "Duck typing: if it supports the operations used, it is acceptable",
        "The cost is no compile-time check; wrong types fail at runtime instead",
        "JSDoc @template annotations give editors generic-aware checking",
        "TypeScript is the usual answer when a codebase wants real generics",
      ],
    },
    java: {
      id: "generics-templates",
      category: "Advanced",
      name: "Generics, Bounds and Type Erasure",
      description: "Generics move type errors from runtime ClassCastException to compile time: a List<String> simply cannot accept an Integer. Bounded type parameters like <T extends Comparable<T>> promise capabilities, and wildcards with PECS handle producer and consumer flexibility. The implementation uses type erasure, so at runtime List<String> and List<Integer> are both just List, primitives need wrappers, and new T() is impossible.",
      code: `import java.util.*;

class Box<T> {                       // T is a type parameter
    private final T value;
    Box(T value) { this.value = value; }
    T get() { return value; }
}

public class Main {
    // Bounded type parameter: T must be comparable to itself
    static <T extends Comparable<T>> T max(List<T> items) {
        T best = items.get(0);
        for (T item : items) if (item.compareTo(best) > 0) best = item;
        return best;
    }

    public static void main(String[] args) {
        Box<Integer> numberBox = new Box<>(42);   // diamond infers the type
        Box<String> nameBox = new Box<>("Dana");
        System.out.println(numberBox.get() + " " + nameBox.get());

        System.out.println(max(List.of(3, 9, 4)));
        System.out.println(max(List.of("dana", "noam", "maya")));

        List<String> names = new ArrayList<>();
        names.add("Dana");
        // names.add(42);            // compile error, caught before runtime
        System.out.println(names.get(0).length()); // no cast needed

        // Type erasure: both are just List at runtime
        System.out.println(names.getClass() == new ArrayList<Integer>().getClass());
    }
}`,
      output: `42 Dana
9
noam
4
true`,
      steps: [
        "Type parameters are checked by the compiler; wrong types never reach runtime",
        "Bounds like <T extends Comparable<T>> promise methods the code may call",
        "The diamond operator <> infers type arguments from the assignment",
        "Type erasure removes T at runtime, so instanceof List<String> is illegal",
        "Primitives cannot be type arguments; use Integer, Double and friends",
      ],
    },
    cpp: {
      id: "generics-templates",
      category: "Advanced",
      name: "Templates: Code Generated per Type",
      description: "Templates are compile-time code generation: the compiler stamps out a separate, fully typed version of a function or class for each type used, with no runtime cost and no boxing. That power enables the whole STL, and C++20 concepts constrain template parameters so misuse fails with a readable error. The trade-offs are longer compile times, code bloat, and definitions that usually live in headers.",
      code: `#include <concepts>
#include <iostream>
#include <string>
#include <vector>
using namespace std;

template <typename T>
class Box {
    T value_;
public:
    explicit Box(T value) : value_(move(value)) {}
    const T& get() const { return value_; }
};

// Constrained template: T must support ordering
template <typename T>
    requires totally_ordered<T>
T max_of(const vector<T>& items) {
    T best = items[0];
    for (const T& item : items) if (item > best) best = item;
    return best;
}

int main() {
    Box<int> number_box(42);          // compiler generates Box<int>
    Box<string> name_box("Dana");     // and a separate Box<string>
    cout << number_box.get() << " " << name_box.get() << "\\n";

    cout << max_of(vector<int>{3, 9, 4}) << "\\n";
    cout << max_of(vector<string>{"dana", "noam", "maya"}) << "\\n";

    // Class template argument deduction: types inferred from arguments
    vector scores = {70, 95, 80};     // vector<int>
    cout << scores.size() << "\\n";
}`,
      output: `42 Dana
9
noam
3`,
      steps: [
        "Each instantiation is real, separately compiled code for that exact type",
        "No boxing and no virtual dispatch: templates cost nothing at runtime",
        "Concepts (C++20) state requirements and produce readable error messages",
        "Definitions normally live in headers so the compiler can instantiate them",
        "Argument deduction infers types, as in vector scores = {70, 95, 80}",
      ],
    },
    c: {
      id: "generics-templates",
      category: "Advanced",
      name: "Generic Code with void* and Macros",
      description: "C has no generics, so generic code is built from void* pointers plus element size and callbacks, exactly how qsort works: it moves bytes without knowing the type. Macros give a second, textual kind of genericity, but they evaluate arguments multiple times and ignore scope and types. _Generic (C11) adds type-based selection. The cost is total loss of compile-time type checking.",
      code: `#include <stdio.h>
#include <string.h>

// Generic swap: works on any type, moves raw bytes
void swap_any(void *a, void *b, size_t size) {
    unsigned char buffer[64];
    memcpy(buffer, a, size);
    memcpy(a, b, size);
    memcpy(b, buffer, size);
}

// Macro "generic": textual substitution, arguments evaluated twice
#define MAX(a, b) ((a) > (b) ? (a) : (b))

// _Generic: pick an expression by the argument's type (C11)
#define TYPE_NAME(x) _Generic((x), int: "int", double: "double", \
                              default: "other")

int main(void) {
    int x = 10, y = 20;
    swap_any(&x, &y, sizeof(int));
    printf("%d %d\\n", x, y);

    double p = 1.5, q = 2.5;
    swap_any(&p, &q, sizeof(double));
    printf("%.1f %.1f\\n", p, q);

    printf("max: %d\\n", MAX(3, 9));
    int i = 5;
    int biggest = MAX(i++, 3);   // i++ is evaluated twice inside the macro
    printf("MAX(i++, 3) = %d, i = %d\\n", biggest, i);

    printf("%s %s\\n", TYPE_NAME(42), TYPE_NAME(3.14));
    return 0;
}`,
      output: `20 10
2.5 1.5
max: 9
MAX(i++, 3) = 6, i = 7
int double`,
      steps: [
        "void* plus an element size lets one function handle any type as raw bytes",
        "Callbacks supply the type-specific part, as qsort does with its comparator",
        "Macros are textual: MAX(i++, 3) increments twice, a classic trap",
        "_Generic selects by type at compile time, a small step toward generics",
        "Nothing checks that the pointer and size match; mistakes corrupt memory",
      ],
    },
    csharp: {
      id: "generics-templates",
      category: "Advanced",
      name: "Generics with Constraints, Reified at Runtime",
      description: "C# generics are reified: the runtime knows the actual type argument, so typeof(T), new T() with a new() constraint, and per-type static fields all work, and value types are not boxed. Constraints (where T : class, struct, IComparable<T>, new()) promise capabilities to the compiler. This is the key difference from Java's type erasure.",
      code: `using System;
using System.Collections.Generic;

class Box<T>
{
    private readonly T _value;
    public Box(T value) => _value = value;
    public T Get() => _value;
    public string TypeName() => typeof(T).Name; // runtime knows T
}

class Program
{
    // Constraint: T must be comparable to itself
    static T Max<T>(List<T> items) where T : IComparable<T>
    {
        T best = items[0];
        foreach (T item in items)
            if (item.CompareTo(best) > 0) best = item;
        return best;
    }

    // new() constraint: T must have a parameterless constructor
    static T Create<T>() where T : new() => new T();

    static void Main()
    {
        var numberBox = new Box<int>(42);
        var nameBox = new Box<string>("Dana");
        Console.WriteLine(numberBox.Get() + " " + nameBox.Get());
        Console.WriteLine(numberBox.TypeName() + " " + nameBox.TypeName());

        Console.WriteLine(Max(new List<int> { 3, 9, 4 }));
        Console.WriteLine(Max(new List<string> { "dana", "noam", "maya" }));

        var list = Create<List<int>>();
        list.Add(7);
        Console.WriteLine(list[0]);
    }
}`,
      output: `42 Dana
Int32 String
9
noam
7`,
      steps: [
        "Type arguments are checked at compile time and known at runtime (reified)",
        "Constraints promise capabilities: interfaces, class/struct, new()",
        "Value types in generics are not boxed, unlike the old ArrayList",
        "typeof(T) and per-instantiation static fields work because T is real",
        "Variance (out/in) on interfaces controls safe producer/consumer use",
      ],
    },
  },
  // ------------------------------------------------------------------
  // memory-management
  // ------------------------------------------------------------------
  {
    python: {
      id: "memory-management",
      category: "Advanced",
      name: "Reference Counting, Cycles and Weak References",
      description: "CPython frees objects by reference counting the moment the last reference disappears, plus a cyclic garbage collector for reference loops that counting alone cannot reclaim. Weak references observe an object without keeping it alive, perfect for caches. Files and sockets are not memory, so they need explicit closing through context managers rather than waiting for the collector.",
      code: `import gc
import sys
import weakref


class Node:
    pass


node = Node()
print("refcount at least 2:", sys.getrefcount(node) >= 2)
weak = weakref.ref(node)       # observes without keeping alive
print("alive:", weak() is not None)

del node                       # count hits zero: freed immediately
print("after del:", weak())

# A cycle keeps counts above zero; the cyclic GC reclaims it
a, b = Node(), Node()
a.partner, b.partner = b, a
weak_a = weakref.ref(a)
del a, b
gc.collect()
print("cycle collected:", weak_a() is None)

# Non-memory resources: close deterministically with a context manager
with open(__file__) as f:
    first_line = f.readline().strip()
print("file closed automatically:", f.closed)`,
      output: `refcount at least 2: True
alive: True
after del: None
cycle collected: True
file closed automatically: True`,
      steps: [
        "Reference counting frees most objects instantly when the last name goes away",
        "Reference cycles need the cyclic garbage collector, which runs periodically",
        "weakref observes an object without extending its lifetime, ideal for caches",
        "__del__ timing is unreliable; never use it to close files or sockets",
        "Use with blocks for resources that must be released deterministically",
      ],
    },
    javascript: {
      id: "memory-management",
      category: "Advanced",
      name: "Garbage Collection, WeakMap and Leaks",
      description: "JavaScript engines collect unreachable objects with tracing garbage collectors; there is no free and no deterministic destruction. Leaks happen when something reachable still references what you forgot: forgotten timers, event listeners, closures capturing large data, and ever-growing caches. WeakMap and WeakRef hold references that do not keep objects alive, which is the standard fix for per-object metadata and caches.",
      code: `// WeakMap: metadata attached to an object, gone when the object is
const metadata = new WeakMap();
let user = { name: "Dana" };
metadata.set(user, { visits: 3 });
console.log("visits:", metadata.get(user).visits);

// WeakRef: observe without keeping alive
const cache = new Map();
function remember(key, value) {
  cache.set(key, new WeakRef(value)); // cache does not pin the value
}
let report = { rows: 1000 };
remember("report", report);
console.log("cached rows:", cache.get("report").deref().rows);

// A closure keeps everything it captures alive
function makeCounter() {
  let count = 0;               // retained as long as the function lives
  return () => ++count;
}
const counter = makeCounter();
console.log(counter(), counter());

// Dropping the last strong reference makes objects collectable.
// user = null; report = null;  // engine reclaims them on its schedule
console.log("no manual free exists in JavaScript");`,
      output: `visits: 3
cached rows: 1000
1 2
no manual free exists in JavaScript`,
      steps: [
        "Tracing GC frees anything unreachable from roots like globals and the stack",
        "Collection timing is the engine's choice; never rely on it for cleanup",
        "WeakMap and WeakRef do not keep objects alive, preventing cache leaks",
        "Closures retain captured variables for as long as the function is reachable",
        "Common leaks: uncleared intervals, listeners, and unbounded global caches",
      ],
    },
    java: {
      id: "memory-management",
      category: "Advanced",
      name: "Heap, Garbage Collection and Weak References",
      description: "Objects live on the heap and a generational garbage collector reclaims unreachable ones, optimized for the observation that most objects die young. You never free memory, but you can still leak by keeping references in static collections or forgotten listeners, and non-memory resources like files and connections need try-with-resources. WeakReference and SoftReference let caches yield under memory pressure, and System.gc is only a hint.",
      code: `import java.lang.ref.WeakReference;
import java.util.*;

public class Main {
    static class Report {
        final int rows;
        Report(int rows) { this.rows = rows; }
    }

    public static void main(String[] args) {
        // Strong reference: keeps the object alive
        Report report = new Report(1000);
        WeakReference<Report> weak = new WeakReference<>(report);
        System.out.println("rows: " + weak.get().rows);

        // A static collection that only grows is the classic Java leak
        List<Report> leak = new ArrayList<>();
        leak.add(report);
        System.out.println("pinned by list: " + (weak.get() != null));
        leak.clear();                    // dropping references enables GC

        report = null;                   // now only the weak reference remains
        System.gc();                     // a hint, never a guarantee
        System.out.println("gc requested; weak may clear at any time");

        // Files/connections are not memory: close them deterministically
        try (var scanner = new Scanner("Dana 30")) {
            System.out.println(scanner.next() + " " + scanner.nextInt());
        } // close() runs here, guaranteed
    }
}`,
      output: `rows: 1000
pinned by list: true
gc requested; weak may clear at any time
Dana 30`,
      steps: [
        "The generational GC assumes most objects die young and collects accordingly",
        "Unreachable means no path from GC roots: stacks, statics, JNI handles",
        "Leaks are reachable-but-forgotten objects, often in static collections",
        "WeakReference and SoftReference support caches that yield to memory pressure",
        "try-with-resources closes files and connections; GC only handles memory",
      ],
    },
    cpp: {
      id: "memory-management",
      category: "Advanced",
      name: "RAII and Smart Pointers",
      description: "C++ ties resource lifetime to scope: destructors run deterministically at scope exit, even during exception unwinding, which is RAII. unique_ptr expresses sole ownership at zero cost, shared_ptr shares ownership through a reference count, and weak_ptr observes without owning, breaking cycles. The rule of zero says prefer types that manage themselves so your class needs no destructor at all.",
      code: `#include <iostream>
#include <memory>
#include <string>
using namespace std;

struct File {
    string name;
    explicit File(string n) : name(move(n)) { cout << "open " << name << "\\n"; }
    ~File() { cout << "close " << name << "\\n"; }  // deterministic cleanup
};

struct Node {
    string name;
    shared_ptr<Node> next;   // owns
    weak_ptr<Node> prev;     // observes: breaks the ownership cycle
    explicit Node(string n) : name(move(n)) {}
    ~Node() { cout << "destroy " << name << "\\n"; }
};

int main() {
    {
        auto file = make_unique<File>("data.txt"); // sole owner
        cout << "using " << file->name << "\\n";
    } // destructor runs here, exactly at scope exit

    {
        auto a = make_shared<Node>("a");
        auto b = make_shared<Node>("b");
        a->next = b;
        b->prev = a;         // shared_ptr here would leak both nodes
        if (auto parent = b->prev.lock())
            cout << "b prev is " << parent->name << "\\n";
    }
    cout << "done\\n";
}`,
      output: `open data.txt
using data.txt
close data.txt
b prev is a
destroy a
destroy b
done`,
      steps: [
        "RAII: acquisition in the constructor, release in the destructor, tied to scope",
        "Destructors run during exception unwinding too, so cleanup cannot be skipped",
        "unique_ptr is sole ownership with zero overhead; prefer it by default",
        "shared_ptr counts owners; weak_ptr observes and breaks cycles",
        "Rule of zero: compose self-managing members and write no destructor",
      ],
    },
    c: {
      id: "memory-management",
      category: "Advanced",
      name: "Manual Memory: Ownership Discipline",
      description: "In C every malloc needs exactly one free on every path, including error paths, and the bugs are legendary: leaks, double-free, use-after-free and buffer overflows. The discipline is one clear owner per block, NULL checks after allocation, freeing in reverse order, and NULLing pointers after free. AddressSanitizer and valgrind catch what code review misses, so run them in development and CI.",
      code: `#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    char *name;     // owned
    int *scores;    // owned
    size_t count;
} Student;

// Constructor: allocate everything, unwind cleanly on failure
Student *student_create(const char *name, size_t count) {
    Student *s = malloc(sizeof(Student));
    if (s == NULL) return NULL;
    s->name = malloc(strlen(name) + 1);
    s->scores = calloc(count, sizeof(int)); // zero-initialized
    if (s->name == NULL || s->scores == NULL) {
        free(s->name);      // free(NULL) is a safe no-op
        free(s->scores);
        free(s);
        return NULL;
    }
    strcpy(s->name, name);
    s->count = count;
    return s;
}

// Destructor: release in reverse order, exactly once
void student_destroy(Student *s) {
    if (s == NULL) return;
    free(s->scores);
    free(s->name);
    free(s);
}

int main(void) {
    Student *dana = student_create("Dana", 3);
    if (dana == NULL) return 1;
    dana->scores[0] = 90;
    dana->scores[1] = 85;
    printf("%s: %d %d %d\\n", dana->name,
           dana->scores[0], dana->scores[1], dana->scores[2]);
    student_destroy(dana);
    dana = NULL;            // use-after-free now crashes loudly, not silently
    printf("freed and nulled\\n");
    return 0;
}`,
      output: `Dana: 90 85 0
freed and nulled`,
      steps: [
        "Every allocation has one owner and exactly one free on every path",
        "Check malloc/calloc for NULL and unwind partial construction on failure",
        "calloc zeroes memory; realloc grows; free(NULL) is safe",
        "NULL pointers after free so accidental reuse fails loudly",
        "Build with -fsanitize=address or run valgrind to catch leaks and overflows",
      ],
    },
    csharp: {
      id: "memory-management",
      category: "Advanced",
      name: "Generational GC and IDisposable",
      description: "The .NET garbage collector is generational and compacting: short-lived objects are collected cheaply in generation 0, survivors are promoted, and large objects get their own heap. Memory needs no manual work, but unmanaged resources (files, sockets, handles) implement IDisposable and belong in using blocks for deterministic release. Finalizers are a last-resort safety net, and WeakReference supports caches that yield under pressure.",
      code: `using System;
using System.IO;

class Report : IDisposable
{
    private bool _disposed;
    public int Rows { get; } = 1000;

    public void Dispose()
    {
        if (_disposed) return;         // Dispose must be idempotent
        _disposed = true;
        Console.WriteLine("report resources released");
        GC.SuppressFinalize(this);     // no finalizer needed anymore
    }
}

class Program
{
    static void Main()
    {
        // using = deterministic Dispose at scope exit, even on exception
        using (var report = new Report())
        {
            Console.WriteLine("rows: " + report.Rows);
        }

        // WeakReference: cache entry that does not pin the object
        var weak = new WeakReference<Report>(new Report());
        Console.WriteLine("weak target alive now: " + weak.TryGetTarget(out _));

        // Generation of a fresh object is 0; survivors get promoted
        var fresh = new object();
        Console.WriteLine("generation: " + GC.GetGeneration(fresh));

        // Strings and arrays are GC memory; files are not, hence using
        using var reader = new StringReader("Dana");
        Console.WriteLine(reader.ReadLine());
    }
}`,
      output: `rows: 1000
report resources released
weak target alive now: True
generation: 0
Dana`,
      steps: [
        "Generational GC collects short-lived generation 0 objects most often",
        "Compaction moves survivors together, so allocation stays a pointer bump",
        "IDisposable plus using gives deterministic release of unmanaged resources",
        "Dispose must be idempotent and suppress the finalizer when done",
        "WeakReference caches yield under memory pressure instead of leaking",
      ],
    },
  },
  // ------------------------------------------------------------------
  // concurrency-threads
  // ------------------------------------------------------------------
  {
    python: {
      id: "concurrency-threads",
      category: "Advanced",
      name: "Threads, the GIL and Locks",
      description: "CPython threads share memory but the Global Interpreter Lock lets only one thread execute Python bytecode at a time, so threads speed up I/O-bound work, not CPU-bound work; use multiprocessing for CPU parallelism and asyncio for massive I/O concurrency. Shared counters still race because increment is several bytecodes, so protect them with a Lock, or better, avoid shared mutable state.",
      code: `import threading

counter = 0
lock = threading.Lock()


def increment(times: int) -> None:
    global counter
    for _ in range(times):
        with lock:              # counter += 1 is read-modify-write, not atomic
            counter += 1


threads = [threading.Thread(target=increment, args=(25_000,))
           for _ in range(4)]
for t in threads:
    t.start()
for t in threads:
    t.join()                    # wait for all workers to finish

print("counter:", counter)      # exactly 100000 thanks to the lock
print("threads help I/O waits; the GIL blocks CPU parallelism")`,
      output: `counter: 100000
threads help I/O waits; the GIL blocks CPU parallelism`,
      steps: [
        "Threads share memory; the GIL serializes bytecode execution in CPython",
        "Use threads for I/O-bound waits, multiprocessing for CPU-bound work",
        "counter += 1 is not atomic, so unsynchronized increments lose updates",
        "A Lock around the critical section makes the result exact",
        "join() waits for completion; prefer concurrent.futures for task pools",
      ],
    },
    javascript: {
      id: "concurrency-threads",
      category: "Advanced",
      name: "Single Thread, Event Loop, Workers",
      description: "JavaScript runs your code on one thread with an event loop: async operations wait elsewhere and their callbacks queue as microtasks and macrotasks, so there are no data races on shared variables, but a long synchronous loop freezes everything. Promise.all runs independent async work concurrently and preserves result order. True CPU parallelism needs Web Workers (browser) or worker_threads (Node), communicating by message passing.",
      code: `// Simulated async work: each task waits, none blocks the thread
function fetchScore(name, delay) {
  return new Promise((resolve) =>
    setTimeout(() => resolve(name + "=" + delay), delay));
}

async function main() {
  console.log("start");

  // Concurrent: total wait is the slowest task, order is preserved
  const results = await Promise.all([
    fetchScore("Dana", 30),
    fetchScore("Noam", 10),
    fetchScore("Maya", 20),
  ]);
  console.log(results);

  // Sequential awaits would add the delays together instead
  const one = await fetchScore("Tom", 5);
  console.log(one);
  console.log("done: no locks needed, one thread runs this code");
}

main();`,
      output: `start
[ 'Dana=30', 'Noam=10', 'Maya=20' ]
Tom=5
done: no locks needed, one thread runs this code`,
      steps: [
        "One thread runs JavaScript; the event loop schedules callbacks when waits finish",
        "No shared-memory races, but blocking the thread freezes UI and timers",
        "Promise.all starts independent work together and preserves result order",
        "Awaiting in a loop serializes work that could have run concurrently",
        "CPU-heavy work belongs in Web Workers or Node worker_threads, via messages",
      ],
    },
    java: {
      id: "concurrency-threads",
      category: "Advanced",
      name: "Threads, synchronized and ExecutorService",
      description: "Java threads truly run in parallel on multiple cores, so shared mutable state needs coordination: synchronized blocks and methods provide mutual exclusion and visibility, volatile guarantees visibility without atomicity, and java.util.concurrent offers atomics, locks and thread pools. Prefer ExecutorService over raw threads, and virtual threads when tasks mostly block on I/O. counter++ without protection loses updates under contention.",
      code: `import java.util.*;
import java.util.concurrent.*;
import java.util.concurrent.atomic.AtomicInteger;

public class Main {
    private static int plain = 0;
    private static final Object LOCK = new Object();

    public static void main(String[] args) throws Exception {
        AtomicInteger atomic = new AtomicInteger();

        // A pool of 4 platform threads; try-with-resources shuts it down
        try (ExecutorService pool = Executors.newFixedThreadPool(4)) {
            List<Future<?>> futures = new ArrayList<>();
            for (int t = 0; t < 4; t++) {
                futures.add(pool.submit(() -> {
                    for (int i = 0; i < 25_000; i++) {
                        synchronized (LOCK) { plain++; } // mutual exclusion
                        atomic.incrementAndGet();        // lock-free atomic
                    }
                }));
            }
            for (Future<?> f : futures) f.get(); // wait and surface errors
        }
        System.out.println("synchronized: " + plain);
        System.out.println("atomic: " + atomic.get());
    }
}`,
      output: `synchronized: 100000
atomic: 100000`,
      steps: [
        "Threads run truly in parallel, so unsynchronized counter++ loses updates",
        "synchronized gives mutual exclusion plus visibility of writes",
        "volatile gives visibility only; it does not make compound actions atomic",
        "AtomicInteger and friends provide lock-free thread-safe counters",
        "ExecutorService manages pools; virtual threads suit blocking I/O tasks",
      ],
    },
    cpp: {
      id: "concurrency-threads",
      category: "Advanced",
      name: "std::thread, mutex and lock_guard",
      description: "std::thread runs functions in parallel with shared memory, and the language makes data races undefined behavior, not just wrong answers. A mutex plus lock_guard (RAII locking) protects critical sections exception-safely, atomic<T> handles lock-free counters, and condition variables coordinate waiting. Every thread must be joined or detached before its std::thread object is destroyed, or the program terminates.",
      code: `#include <atomic>
#include <iostream>
#include <mutex>
#include <thread>
#include <vector>
using namespace std;

int main() {
    int plain = 0;
    mutex m;
    atomic<int> atomic_counter{0};

    auto work = [&] {
        for (int i = 0; i < 25'000; i++) {
            {
                lock_guard<mutex> guard(m); // RAII: unlocks at scope exit
                plain++;
            }
            atomic_counter.fetch_add(1);    // lock-free, race-free
        }
    };

    vector<thread> threads;
    for (int t = 0; t < 4; t++) threads.emplace_back(work);
    for (thread& t : threads) t.join();     // must join before destruction

    cout << "mutex: " << plain << "\\n";
    cout << "atomic: " << atomic_counter.load() << "\\n";
    cout << "hardware threads: " << (thread::hardware_concurrency() > 0)
         << "\\n";
}`,
      output: `mutex: 100000
atomic: 100000
hardware threads: 1`,
      steps: [
        "A data race is undefined behavior in C++, not merely a stale value",
        "lock_guard locks in its constructor and unlocks in its destructor",
        "atomic<T> gives race-free counters without a mutex",
        "Join every thread (or use jthread, which joins automatically in C++20)",
        "Share less: message passing and immutable data avoid most locking",
      ],
    },
    c: {
      id: "concurrency-threads",
      category: "Advanced",
      name: "POSIX Threads and Mutexes",
      description: "C concurrency usually means POSIX threads: pthread_create starts a thread running a function, pthread_join waits for it, and pthread_mutex protects shared data. There are no atomics in classic C (C11 added stdatomic.h), no closures, so arguments travel as a void* to a struct you own, and forgetting to join or lock is undefined behavior. Compile with -pthread.",
      code: `#include <pthread.h>
#include <stdio.h>

static int counter = 0;
static pthread_mutex_t lock = PTHREAD_MUTEX_INITIALIZER;

static void *increment(void *arg) {
    long times = *(long *)arg;      // argument arrives as void*
    for (long i = 0; i < times; i++) {
        pthread_mutex_lock(&lock);  // counter++ is read-modify-write
        counter++;
        pthread_mutex_unlock(&lock);
    }
    return NULL;
}

int main(void) {
    pthread_t threads[4];
    long times = 25000;
    for (int t = 0; t < 4; t++)
        pthread_create(&threads[t], NULL, increment, &times);
    for (int t = 0; t < 4; t++)
        pthread_join(threads[t], NULL); // wait for each worker

    printf("counter: %d\\n", counter);  // exactly 100000 with the mutex
    pthread_mutex_destroy(&lock);
    return 0;
}`,
      output: `counter: 100000`,
      steps: [
        "pthread_create runs a function on a new thread; arguments pass as void*",
        "pthread_join waits for completion and collects the return value",
        "A mutex makes the read-modify-write of counter++ safe",
        "The argument struct must outlive the thread that reads it",
        "Compile and link with -pthread; C11 stdatomic.h adds atomic types",
      ],
    },
    csharp: {
      id: "concurrency-threads",
      category: "Advanced",
      name: "Tasks, lock and Interlocked",
      description: "C# concurrency centers on Task and async/await for I/O, plus the thread pool for CPU work through Task.Run and Parallel. Shared counters need lock for compound actions or Interlocked for single atomic operations, and volatile alone does not make increment safe. ConcurrentDictionary and friends provide thread-safe collections, and CancellationToken propagates cooperative cancellation.",
      code: `using System;
using System.Threading;
using System.Threading.Tasks;

class Program
{
    private static int _plain;
    private static int _atomic;
    private static readonly object Gate = new object();

    static async Task Main()
    {
        var tasks = new Task[4];
        for (int t = 0; t < 4; t++)
        {
            tasks[t] = Task.Run(() =>
            {
                for (int i = 0; i < 25_000; i++)
                {
                    lock (Gate) { _plain++; }          // mutual exclusion
                    Interlocked.Increment(ref _atomic); // lock-free atomic
                }
            });
        }
        await Task.WhenAll(tasks);   // wait for all workers, surface errors

        Console.WriteLine("lock: " + _plain);
        Console.WriteLine("interlocked: " + _atomic);
    }
}`,
      output: `lock: 100000
interlocked: 100000`,
      steps: [
        "Task.Run queues CPU work on the thread pool; async/await suits I/O waits",
        "lock provides mutual exclusion and memory visibility for compound actions",
        "Interlocked performs single atomic operations without locking",
        "volatile ensures visibility only, it does not make ++ atomic",
        "Prefer ConcurrentDictionary and immutable data over manual locking",
      ],
    },
  },
  // ------------------------------------------------------------------
  // lambdas-streams
  // ------------------------------------------------------------------
  {
    python: {
      id: "lambdas-streams",
      category: "Advanced",
      name: "Lambda, Comprehensions and Functional Tools",
      description: "Python lambdas are single-expression anonymous functions, most useful as key functions for sorted, min and max. For transforming collections, comprehensions and generator expressions are the idiomatic pipeline: readable, lazy when in parentheses, and faster than map/filter with lambdas. functools.reduce folds a sequence to one value, though a plain loop or sum is often clearer.",
      code: `from functools import reduce

students = [("Dana", 90), ("Noam", 70), ("Maya", 95), ("Tom", 60)]

# Lambda as a sorting key: by score, descending
by_score = sorted(students, key=lambda s: s[1], reverse=True)
print(by_score)

# Comprehension pipeline: filter, then transform
passing_names = [name for name, score in students if score >= 70]
print(passing_names)

# Generator expression: lazy, values computed on demand
total = sum(score for _, score in students)
print("total:", total, "average:", total / len(students))

# map/filter exist, but comprehensions usually read better
doubled = list(map(lambda s: s[1] * 2, students))
print(doubled)
print("product:", reduce(lambda acc, s: acc * s[1], students, 1))`,
      output: `[('Maya', 95), ('Dana', 90), ('Noam', 70), ('Tom', 60)]
['Dana', 'Noam', 'Maya']
total: 315 average: 78.75
[180, 140, 190, 120]
product: 35910000`,
      steps: [
        "Lambda is one expression; anything bigger deserves a named def",
        "key=lambda s: s[1] tells sorted, min and max what to compare",
        "List comprehensions filter and transform in one readable expression",
        "Generator expressions are lazy and feed sum, any, all directly",
        "reduce folds to one value; prefer sum or a loop when clearer",
      ],
    },
    javascript: {
      id: "lambdas-streams",
      category: "Advanced",
      name: "Arrow Functions and Array Pipelines",
      description: "Arrow functions are concise lambdas that capture this from the surrounding scope, unlike regular functions. Array methods chain into pipelines: filter keeps, map transforms, reduce folds, and sort needs a comparator for anything but strings. Each step allocates a new array, which is fine for clarity and usually fast enough; reach for a single loop when profiling says so.",
      code: `const students = [
  { name: "Dana", score: 90 },
  { name: "Noam", score: 70 },
  { name: "Maya", score: 95 },
  { name: "Tom", score: 60 },
];

// Pipeline: filter, sort a copy, then map to names
const passing = students
  .filter((s) => s.score >= 70)
  .sort((a, b) => b.score - a.score)
  .map((s) => s.name);
console.log(passing);

const total = students.reduce((sum, s) => sum + s.score, 0);
console.log("total:", total, "average:", total / students.length);

const best = students.reduce((a, b) => (b.score > a.score ? b : a));
console.log("best:", best.name, best.score);

// Arrow functions capture this lexically
const team = {
  label: "Winners",
  announce(names) {
    return names.map((n) => this.label + ": " + n);
  },
};
console.log(team.announce(passing));`,
      output: `[ 'Maya', 'Dana', 'Noam' ]
total: 315 average: 78.75
best: Maya 95
[ 'Winners: Maya', 'Winners: Dana', 'Winners: Noam' ]`,
      steps: [
        "Arrow functions capture this from the enclosing scope",
        "filter, map and reduce chain into readable collection pipelines",
        "sort mutates and needs a numeric comparator; copy first if order matters",
        "reduce folds with an accumulator and an explicit starting value",
        "Each pipeline step allocates; optimize only when measurements demand it",
      ],
    },
    java: {
      id: "lambdas-streams",
      category: "Advanced",
      name: "Lambdas and Streams",
      description: "A Java lambda implements a functional interface, and method references like String::length shorthand the common cases. Streams pipeline collections declaratively: intermediate operations (filter, map, sorted) are lazy and fused, a terminal operation (collect, sum, forEach) triggers the work, and a stream can be consumed only once. Prefer streams for transformation pipelines, loops for stateful logic.",
      code: `import java.util.*;
import java.util.stream.*;

public class Main {
    record Student(String name, int score) {}

    public static void main(String[] args) {
        List<Student> students = List.of(
            new Student("Dana", 90), new Student("Noam", 70),
            new Student("Maya", 95), new Student("Tom", 60));

        // Pipeline: filter, sort descending, map to names, collect
        List<String> passing = students.stream()
            .filter(s -> s.score() >= 70)
            .sorted(Comparator.comparingInt(Student::score).reversed())
            .map(Student::name)              // method reference
            .toList();
        System.out.println(passing);

        int total = students.stream().mapToInt(Student::score).sum();
        System.out.println("total: " + total
            + " average: " + (double) total / students.size());

        Optional<Student> best = students.stream()
            .max(Comparator.comparingInt(Student::score));
        best.ifPresent(s -> System.out.println("best: " + s.name() + " " + s.score()));

        // Grouping collector: one pass, map of lists
        Map<Boolean, List<String>> split = students.stream().collect(
            Collectors.partitioningBy(s -> s.score() >= 70,
                Collectors.mapping(Student::name, Collectors.toList())));
        System.out.println("passing: " + split.get(true));
    }
}`,
      output: `[Maya, Dana, Noam]
total: 315 average: 78.75
best: Maya 95
passing: [Dana, Noam, Maya]`,
      steps: [
        "A lambda implements a functional interface such as Predicate or Function",
        "Method references (Student::name) shorthand lambdas that just call a method",
        "Intermediate stream operations are lazy; the terminal one runs the pipeline",
        "A stream is single-use: reusing it throws IllegalStateException",
        "Collectors build lists, maps and summaries in one terminal pass",
      ],
    },
    cpp: {
      id: "lambdas-streams",
      category: "Advanced",
      name: "Lambdas, Algorithms and Ranges",
      description: "C++ lambdas are anonymous function objects with explicit captures: [&] captures by reference, [=] by value, and mixing them up causes dangling references or stale copies. Standard algorithms (sort, transform, accumulate) take lambdas as policy, and C++20 ranges compose lazy views with the pipe operator, so filter and transform chains allocate nothing until consumed.",
      code: `#include <algorithm>
#include <iostream>
#include <numeric>
#include <ranges>
#include <string>
#include <vector>
using namespace std;

struct Student { string name; int score; };

int main() {
    vector<Student> students = {{"Dana", 90}, {"Noam", 70},
                                {"Maya", 95}, {"Tom", 60}};

    // Sort with a lambda comparator, descending by score
    sort(students.begin(), students.end(),
         [](const Student& a, const Student& b) { return a.score > b.score; });
    for (const Student& s : students) cout << s.name << " ";
    cout << "\\n";

    // Ranges pipeline: lazy views, nothing allocated per step
    auto passing = students
        | views::filter([](const Student& s) { return s.score >= 70; })
        | views::transform([](const Student& s) { return s.name; });
    for (const string& name : passing) cout << name << " ";
    cout << "\\n";

    int total = accumulate(students.begin(), students.end(), 0,
        [](int sum, const Student& s) { return sum + s.score; });
    cout << "total: " << total << "\\n";

    // Captures: by reference sees later changes, by value snapshots
    int threshold = 70;
    auto by_ref = [&threshold](int score) { return score >= threshold; };
    auto by_val = [threshold](int score) { return score >= threshold; };
    threshold = 95;
    cout << by_ref(90) << " " << by_val(90) << "\\n";
}`,
      output: `Maya Dana Noam Tom 
Maya Dana Noam 
total: 315
0 1`,
      steps: [
        "A lambda is a function object; captures decide what it may access",
        "[&] captures by reference (beware dangling), [=] copies at creation",
        "Algorithms like sort and accumulate take lambdas as policy parameters",
        "Ranges views are lazy and composable with the pipe operator",
        "Generic lambdas (auto parameters) work for several types at once",
      ],
    },
    c: {
      id: "lambdas-streams",
      category: "Advanced",
      name: "No Lambdas: Function Pointers and Callbacks",
      description: "C has no lambdas or closures, so behavior is passed as function pointers and state travels explicitly through a context pointer. That is exactly how qsort and bsearch work, and how you build filter/map/reduce by hand: a loop, a callback, and a void* context. The pattern is verbose but transparent, and it is the foundation every other language's lambda compiles down to.",
      code: `#include <stdio.h>
#include <stdlib.h>

typedef struct { const char *name; int score; } Student;

// Comparator callback for qsort: descending by score
static int by_score_desc(const void *a, const void *b) {
    const Student *x = a, *y = b;
    return (y->score > x->score) - (y->score < x->score);
}

// Filter with a predicate callback plus explicit context (no closures)
typedef int (*Predicate)(const Student *s, void *context);

static size_t filter(const Student *in, size_t n, Student *out,
                     Predicate keep, void *context) {
    size_t kept = 0;
    for (size_t i = 0; i < n; i++)
        if (keep(&in[i], context)) out[kept++] = in[i];
    return kept;
}

static int score_at_least(const Student *s, void *context) {
    int threshold = *(int *)context;   // captured state, passed by hand
    return s->score >= threshold;
}

int main(void) {
    Student students[] = {{"Dana", 90}, {"Noam", 70},
                          {"Maya", 95}, {"Tom", 60}};
    size_t n = sizeof students / sizeof students[0];

    qsort(students, n, sizeof(Student), by_score_desc);
    for (size_t i = 0; i < n; i++) printf("%s ", students[i].name);
    printf("\\n");

    Student passing[4];
    int threshold = 70;
    size_t kept = filter(students, n, passing, score_at_least, &threshold);
    for (size_t i = 0; i < kept; i++) printf("%s ", passing[i].name);
    printf("\\n");

    int total = 0;
    for (size_t i = 0; i < n; i++) total += students[i].score;
    printf("total: %d\\n", total);
    return 0;
}`,
      output: `Maya Dana Noam Tom 
Maya Dana Noam 
total: 315`,
      steps: [
        "Function pointers pass behavior; there are no closures to capture state",
        "A void* context pointer carries what a lambda would have captured",
        "qsort and bsearch are the standard library's callback-driven algorithms",
        "Filter, map and reduce are loops plus callbacks, built by hand",
        "Comparators must return negative/zero/positive without subtraction overflow",
      ],
    },
    csharp: {
      id: "lambdas-streams",
      category: "Advanced",
      name: "Lambdas and LINQ Pipelines",
      description: "C# lambdas convert to delegates (Func, Action, Predicate) or to expression trees that providers like EF Core translate to SQL. LINQ chains Where, OrderByDescending, Select and Aggregate into declarative pipelines with deferred execution: nothing runs until enumeration, and each enumeration re-runs the query, so materialize with ToList when you need a snapshot.",
      code: `using System;
using System.Collections.Generic;
using System.Linq;

record Student(string Name, int Score);

class Program
{
    static void Main()
    {
        var students = new List<Student>
        {
            new("Dana", 90), new("Noam", 70),
            new("Maya", 95), new("Tom", 60),
        };

        // Deferred pipeline: runs when enumerated, here by ToList
        List<string> passing = students
            .Where(s => s.Score >= 70)
            .OrderByDescending(s => s.Score)
            .Select(s => s.Name)
            .ToList();
        Console.WriteLine(string.Join(", ", passing));

        int total = students.Sum(s => s.Score);
        Console.WriteLine("total: " + total
            + " average: " + students.Average(s => s.Score));

        Student best = students.MaxBy(s => s.Score);
        Console.WriteLine("best: " + best.Name + " " + best.Score);

        // Lambda stored in a delegate variable, captures included
        int threshold = 70;
        Func<Student, bool> isPassing = s => s.Score >= threshold;
        Console.WriteLine("passing count: " + students.Count(isPassing));
    }
}`,
      output: `Maya, Dana, Noam
total: 315 average: 78.75
best: Maya 95
passing count: 3`,
      steps: [
        "Lambdas become delegates, or expression trees when the target demands it",
        "LINQ operators chain: Where filters, Select maps, Aggregate folds",
        "Execution is deferred until enumeration; ToList materializes a snapshot",
        "Captured variables are shared, so later changes affect the lambda",
        "MaxBy, Sum and Average cover common reductions without manual loops",
      ],
    },
  },
  // ------------------------------------------------------------------
  // sorting-custom-comparators
  // ------------------------------------------------------------------
  {
    python: {
      id: "sorting-custom-comparators",
      category: "Sorting & Searching",
      name: "Custom Sort Keys and Binary Search",
      description: "Python sorts by a key function instead of a comparator: return a tuple to sort by several fields, negate numbers for descending, and rely on sort stability to keep equal elements in original order. Timsort is O(n log n) worst case and near O(n) on partly sorted data. The bisect module binary-searches a sorted list in O(log n), and insort keeps it sorted on insertion.",
      code: `import bisect

students = [("Dana", 90), ("Noam", 70), ("Maya", 90), ("Tom", 60)]

# Key tuple: score descending (negated), then name ascending
ranked = sorted(students, key=lambda s: (-s[1], s[0]))
print(ranked)

# Stability: equal scores keep their original relative order
by_score_only = sorted(students, key=lambda s: -s[1])
print([name for name, _ in by_score_only])

scores = sorted(score for _, score in students)
print(scores)
pos = bisect.bisect_left(scores, 90)   # first slot where 90 belongs
print("first 90 at:", pos)
print("contains 70:", scores[bisect.bisect_left(scores, 70)] == 70)

bisect.insort(scores, 80)              # insert keeping sorted order
print(scores)`,
      output: `[('Dana', 90), ('Maya', 90), ('Noam', 70), ('Tom', 60)]
['Dana', 'Maya', 'Noam', 'Tom']
[60, 70, 90, 90]
first 90 at: 2
contains 70: True
[60, 70, 80, 90, 90]`,
      steps: [
        "A key function computes what to compare, once per element",
        "Tuples sort field by field; negate a number for descending order",
        "Sorting is stable: equal keys keep their original relative order",
        "bisect binary-searches a sorted list in O(log n) comparisons",
        "insort inserts in position, but the shift itself is still O(n)",
      ],
    },
    javascript: {
      id: "sorting-custom-comparators",
      category: "Sorting & Searching",
      name: "Comparators and Binary Search",
      description: "JavaScript sort takes a comparator returning negative, zero or positive; returning a boolean or forgetting the comparator are the classic bugs, since the default compares string conversions. Modern engines sort stably. There is no built-in binary search, so write it over a sorted array for O(log n) lookups, and copy before sorting when the original order must survive.",
      code: `const students = [
  { name: "Dana", score: 90 },
  { name: "Noam", score: 70 },
  { name: "Maya", score: 90 },
  { name: "Tom", score: 60 },
];

// Comparator: score descending, then name ascending
const ranked = [...students].sort((a, b) =>
  b.score - a.score || a.name.localeCompare(b.name));
console.log(ranked.map((s) => s.name + ":" + s.score));

console.log([10, 9, 100].sort());            // default: string order
console.log([10, 9, 100].sort((a, b) => a - b)); // numeric comparator

// Binary search over a sorted array: O(log n)
function binarySearch(sorted, target) {
  let lo = 0, hi = sorted.length - 1;
  while (lo <= hi) {
    const mid = (lo + hi) >> 1;
    if (sorted[mid] === target) return mid;
    if (sorted[mid] < target) lo = mid + 1;
    else hi = mid - 1;
  }
  return -1;
}

const scores = students.map((s) => s.score).sort((a, b) => a - b);
console.log(scores);
console.log("index of 70:", binarySearch(scores, 70));
console.log("index of 55:", binarySearch(scores, 55));`,
      output: `[ 'Dana:90', 'Maya:90', 'Noam:70', 'Tom:60' ]
[ 10, 100, 9 ]
[ 9, 10, 100 ]
[ 60, 70, 90, 90 ]
index of 70: 1
index of 55: -1`,
      steps: [
        "A comparator returns negative, zero or positive, never a boolean",
        "Chain criteria with || : first nonzero comparison decides",
        "The default sort compares strings, so numbers need (a, b) => a - b",
        "sort mutates in place; spread-copy first to preserve the original",
        "Binary search halves the range each step, but requires sorted input",
      ],
    },
    java: {
      id: "sorting-custom-comparators",
      category: "Sorting & Searching",
      name: "Comparator Chains and Binary Search",
      description: "Java comparators compose: Comparator.comparing extracts a key, reversed flips it, thenComparing breaks ties, and comparingInt avoids boxing. List.sort is stable for objects, while Arrays.sort on primitives uses a fast dual-pivot quicksort that is not stable. Collections.binarySearch needs the list sorted by the same comparator and returns a negative insertion point when the value is absent.",
      code: `import java.util.*;

public class Main {
    record Student(String name, int score) {}

    public static void main(String[] args) {
        List<Student> students = new ArrayList<>(List.of(
            new Student("Dana", 90), new Student("Noam", 70),
            new Student("Maya", 90), new Student("Tom", 60)));

        // Comparator chain: score descending, then name ascending
        Comparator<Student> ranking =
            Comparator.comparingInt(Student::score).reversed()
                      .thenComparing(Student::name);
        students.sort(ranking);
        System.out.println(students);

        List<Integer> scores = new ArrayList<>(List.of(90, 70, 90, 60));
        Collections.sort(scores);
        System.out.println(scores);
        System.out.println("index of 70: " + Collections.binarySearch(scores, 70));
        int missing = Collections.binarySearch(scores, 55);
        System.out.println("55 absent, insertion point: " + (-missing - 1));

        // Natural ordering needs Comparable; strings already have it
        List<String> names = new ArrayList<>(List.of("Noam", "Dana", "Maya"));
        Collections.sort(names);
        System.out.println(names);
    }
}`,
      output: `[Student[name=Dana, score=90], Student[name=Maya, score=90], Student[name=Noam, score=70], Student[name=Tom, score=60]]
[60, 70, 90, 90]
index of 70: 1
55 absent, insertion point: 0
[Dana, Maya, Noam]`,
      steps: [
        "Comparator.comparing extracts keys; reversed and thenComparing compose",
        "comparingInt and friends avoid boxing primitive keys",
        "List.sort is stable; primitive Arrays.sort is faster but not stable",
        "binarySearch requires the same ordering used to sort the list",
        "A negative result encodes the insertion point: -result - 1",
      ],
    },
    cpp: {
      id: "sorting-custom-comparators",
      category: "Sorting & Searching",
      name: "std::sort, stable_sort and lower_bound",
      description: "std::sort is an introsort, O(n log n) average and worst case, but not stable; stable_sort preserves the order of equal elements at some memory cost. Comparators must define a strict weak ordering, returning a < b style results, because returning <= breaks the algorithm's assumptions and can crash. lower_bound and binary_search search sorted ranges in O(log n).",
      code: `#include <algorithm>
#include <iostream>
#include <string>
#include <vector>
using namespace std;

struct Student { string name; int score; };

int main() {
    vector<Student> students = {{"Dana", 90}, {"Noam", 70},
                                {"Maya", 90}, {"Tom", 60}};

    // Comparator: score descending, then name ascending
    sort(students.begin(), students.end(),
         [](const Student& a, const Student& b) {
             if (a.score != b.score) return a.score > b.score;
             return a.name < b.name;
         });
    for (const Student& s : students) cout << s.name << ":" << s.score << " ";
    cout << "\\n";

    vector<int> scores = {90, 70, 90, 60};
    sort(scores.begin(), scores.end());
    for (int s : scores) cout << s << " ";
    cout << "\\n";

    auto it = lower_bound(scores.begin(), scores.end(), 90);
    cout << "first 90 at: " << (it - scores.begin()) << "\\n";
    cout << "contains 70: " << binary_search(scores.begin(), scores.end(), 70)
         << "\\n";
    cout << "contains 55: " << binary_search(scores.begin(), scores.end(), 55)
         << "\\n";
    // Comparator rule: strict weak ordering, never return a <= b
}`,
      output: `Dana:90 Maya:90 Noam:70 Tom:60 
60 70 90 90 
first 90 at: 2
contains 70: 1
contains 55: 0`,
      steps: [
        "std::sort is introsort: quicksort with heapsort and insertion fallbacks",
        "stable_sort keeps equal elements in original order, using extra memory",
        "Comparators must be strict weak orderings: a < b, never a <= b",
        "lower_bound finds the first position where a value could be inserted",
        "binary_search answers membership in O(log n) on a sorted range",
      ],
    },
    c: {
      id: "sorting-custom-comparators",
      category: "Sorting & Searching",
      name: "qsort and bsearch with Comparators",
      description: "qsort sorts any array given the element size and a comparator returning negative, zero or positive, moving raw bytes without knowing the type. It is not guaranteed stable. The classic comparator bug is returning a - b, which overflows for extreme values; compare with (a > b) - (a < b) instead. bsearch binary-searches an array sorted by the same comparator.",
      code: `#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct { const char *name; int score; } Student;

// Score descending, then name ascending. No subtraction: it can overflow.
static int ranking(const void *a, const void *b) {
    const Student *x = a, *y = b;
    if (x->score != y->score)
        return (y->score > x->score) - (y->score < x->score);
    return strcmp(x->name, y->name);
}

static int cmp_int(const void *a, const void *b) {
    int x = *(const int *)a, y = *(const int *)b;
    return (x > y) - (x < y);
}

int main(void) {
    Student students[] = {{"Dana", 90}, {"Noam", 70},
                          {"Maya", 90}, {"Tom", 60}};
    size_t n = sizeof students / sizeof students[0];
    qsort(students, n, sizeof(Student), ranking);
    for (size_t i = 0; i < n; i++)
        printf("%s:%d ", students[i].name, students[i].score);
    printf("\\n");

    int scores[] = {90, 70, 90, 60};
    qsort(scores, 4, sizeof(int), cmp_int);
    for (int i = 0; i < 4; i++) printf("%d ", scores[i]);
    printf("\\n");

    int target = 70;
    int *found = bsearch(&target, scores, 4, sizeof(int), cmp_int);
    printf("70 at index: %ld\\n", found ? found - scores : -1L);
    target = 55;
    found = bsearch(&target, scores, 4, sizeof(int), cmp_int);
    printf("55 found: %s\\n", found ? "yes" : "no");
    return 0;
}`,
      output: `Dana:90 Maya:90 Noam:70 Tom:60 
60 70 90 90 
70 at index: 1
55 found: no`,
      steps: [
        "qsort needs base pointer, count, element size and a comparator",
        "Comparators return negative, zero or positive for less, equal, greater",
        "Never return a - b: signed overflow makes extreme values compare wrong",
        "qsort is not guaranteed stable; equal elements may swap order",
        "bsearch requires the array sorted by the same comparator",
      ],
    },
    csharp: {
      id: "sorting-custom-comparators",
      category: "Sorting & Searching",
      name: "OrderBy Chains and BinarySearch",
      description: "LINQ ordering composes declaratively: OrderByDescending then ThenBy, stable by contract, returning a new sequence without mutating the source. List.Sort with a Comparison delegate is faster and in place but not stable. BinarySearch on a sorted list returns the index or the bitwise complement of the insertion point, and the comparer must match the sort order.",
      code: `using System;
using System.Collections.Generic;
using System.Linq;

record Student(string Name, int Score);

class Program
{
    static void Main()
    {
        var students = new List<Student>
        {
            new("Dana", 90), new("Noam", 70),
            new("Maya", 90), new("Tom", 60),
        };

        // LINQ: stable, declarative, source untouched
        var ranked = students
            .OrderByDescending(s => s.Score)
            .ThenBy(s => s.Name)
            .Select(s => s.Name + ":" + s.Score);
        Console.WriteLine(string.Join(", ", ranked));

        // List.Sort: in place, not stable, comparison delegate
        var scores = new List<int> { 90, 70, 90, 60 };
        scores.Sort();
        Console.WriteLine(string.Join(", ", scores));
        Console.WriteLine("index of 70: " + scores.BinarySearch(70));
        int missing = scores.BinarySearch(55);
        Console.WriteLine("55 absent, insertion point: " + ~missing);
    }
}`,
      output: `Dana:90, Maya:90, Noam:70, Tom:60
60, 70, 90, 90
index of 70: 1
55 absent, insertion point: 0`,
      steps: [
        "OrderBy/OrderByDescending plus ThenBy chain criteria declaratively",
        "LINQ ordering is stable and does not mutate the source collection",
        "List.Sort is in place and faster, but equal elements may reorder",
        "BinarySearch needs the list sorted with the same comparer",
        "A negative result is the complement of the insertion point: ~result",
      ],
    },
  },
];

/** Advanced operations grouped by language id, ready to merge in all.ts. */
export const advancedOperationsByLanguage: Record<string, Operation[]> = {};

for (const topic of advancedTopics) {
  for (const [langId, operation] of Object.entries(topic)) {
    (advancedOperationsByLanguage[langId] ??= []).push(operation);
  }
}

// Snippet sources for "Python to Java Cheat Sheet (Interactive)".
// Tuple: [id, topic, title, python, java, gotcha, docs?]
// Targets: Java 17, WPILib 2026.2.1 (Commands v2). FRC Python side is RobotPy-style and illustrative only.
export const TOPICS = ["Basics","Numbers & Types","Strings","Control Flow","Methods","Classes & OOP","Collections","Errors","Functional","Modules & Tools","FRC / WPILib"];
export const HELLO_PY = `print("Hello, World!")`;
export const HELLO_JAVA = `public class HelloWorld {
    public static void main(String[] args) {
        System.out.println("Hello, World!");
    }
}`;
export const ENTRIES: [string,string,string,string,string,string,string?][] = [
["comments","Basics","Comments",
`# one-line comment
x = 5  # trailing note`,
`// one-line comment
int x = 5;  // trailing note`,
"Python uses `#`, Java uses `//` (or `/* ... */` for many lines)."],
["print-input","Basics","Input and print",
`name = input("Name? ")
print("Hi", name)`,
`import java.util.Scanner;

Scanner sc = new Scanner(System.in);
System.out.print("Name? ");
String name = sc.nextLine();
System.out.println("Hi " + name);`,
"`println` adds a new line, `print` does not. Statements like these must live inside a method such as `main`. Robots never read the keyboard, they read controllers."],
["variables","Basics","Variables and static types",
`score = 10
name = "Ada"
speed = 0.5
running = True`,
`int score = 10;
String name = "Ada";
double speed = 0.5;
boolean running = true;`,
"Every Java variable has a type that never changes, and every statement ends with `;`. `True` becomes `true`."],
["var","Basics","var (type inference)",
`x = 5
x = "five"   # allowed`,
`var x = 5;
// x = "five";  // ERROR: x is an int forever`,
"`var` lets Java guess the type once. It is still static: you cannot put a String into an int variable later."],
["constants","Basics","Constants and final",
`MAX_SPEED = 0.8   # just a naming convention`,
`public static final double kMaxSpeed = 0.8;`,
"`final` makes Java enforce it: reassigning is a compile error. WPILib teams name constants with a leading `k`."],
["ternary","Basics","One-line if (ternary)",
`label = "fast" if speed > 0.5 else "slow"`,
`String label = speed > 0.5 ? "fast" : "slow";`,
"Java order is `condition ? whenTrue : whenFalse`."],

["primitives","Numbers & Types","Primitives vs wrappers",
`count = 5
nums = [1, 2, 3]
missing = None`,
`int count = 5;
Integer boxed = count;
ArrayList<Integer> nums = new ArrayList<>();
Integer missing = null;`,
"Lowercase `int`, `double`, `boolean` are plain values (never null). Capitalized `Integer`, `Double`, `Boolean` are objects, and collections need them: `ArrayList<Integer>`, never `ArrayList<int>`."],
["number-types","Numbers & Types","int overflow, long, double",
`big = 2 ** 31
tiny = 0.1 + 0.2`,
`long big = 2147483648L;
int wrap = Integer.MAX_VALUE + 1;
double tiny = 0.1 + 0.2;`,
"Python ints grow forever. A Java `int` stops at 2,147,483,647 and silently wraps to a negative number. Use `long` for big values."],
["int-division","Numbers & Types","Integer division and casting",
`a = 7 // 2
b = 7 / 2
c = int(3.9)`,
`int a = 7 / 2;
double b = 7 / 2.0;
int c = (int) 3.9;`,
"In Java `7 / 2` is `3`. If both sides are ints, the answer is an int. Make one side a double to keep decimals. `(int)` chops decimals off."],
["floor-div","Numbers & Types","Negative division and modulo",
`-7 // 2   # -4
-7 % 2    # 1`,
`Math.floorDiv(-7, 2)   // -4
Math.floorMod(-7, 2)   // 1`,
"Plain `-7 / 2` is `-3` and `-7 % 2` is `-1` in Java. Use `floorDiv` and `floorMod` for Python's answers."],
["convert","Numbers & Types","Converting text and numbers",
`n = int("42")
s = str(n)
f = float("2.5")`,
`int n = Integer.parseInt("42");
String s = String.valueOf(n);
double f = Double.parseDouble("2.5");`,
"Bad text throws `NumberFormatException`, just like Python raises `ValueError`."],
["booleans","Numbers & Types","and / or / not and truthiness",
`ok = x > 0 and not done
ready = a or b`,
`boolean ok = x > 0 && !done;
boolean ready = a || b;`,
"Java has no truthiness: `if (list)` or `if (x)` for an int will not compile. Conditions must be real booleans. Also no chained `0 < x < 10`."],
["math","Numbers & Types","Math functions",
`import math
r = math.sqrt(16)
p = 2 ** 10
big = max(3, 9)
d = abs(-4)`,
`double r = Math.sqrt(16);
double p = Math.pow(2, 10);
int big = Math.max(3, 9);
int d = Math.abs(-4);`,
"`^` in Java is XOR, not a power. `Math` needs no import."],
["char","Numbers & Types","char vs String",
`letter = "a"`,
`char letter = 'a';
String word = "a";`,
"Single quotes make one `char`, double quotes make a `String`. Python treats both the same."],
["increment","Numbers & Types","++ and --",
`x += 1
x -= 1
x += 2`,
`x++;
x--;
x += 2;`,
"Java has `++` and `--`, Python does not. `+=` works in both."],

["fstring","Strings","f-strings vs concatenation",
`name = "Ada"
age = 12
print(f"{name} is {age}")`,
`String name = "Ada";
int age = 12;
System.out.println(name + " is " + age);`,
"No f-strings in Java. Join pieces with `+`, and Java converts numbers to text for you."],
["format","Strings","Formatting numbers",
`print(f"{x:.2f} / {n:03d}")`,
`System.out.printf("%.2f / %03d%n", x, n);
String s = String.format("%.2f", x);`,
"`%d` int, `%f` double, `%s` anything, `%n` new line. Using `%d` with a double throws an exception."],
["string-methods","Strings","Common string methods",
`s = "Hello"
n = len(s)
c = s[0]
part = s[1:4]
up = s.upper()
has = "ell" in s`,
`String s = "Hello";
int n = s.length();
char c = s.charAt(0);
String part = s.substring(1, 4);
String up = s.toUpperCase();
boolean has = s.contains("ell");`,
"No slicing and no negative indexes. Remember `length()` has parentheses for Strings, `.length` does not for arrays, and `size()` is for lists."],
["split-join","Strings","split and join",
`parts = "a,b,c".split(",")
line = "-".join(parts)`,
`String[] parts = "a,b,c".split(",");
String line = String.join("-", parts);`,
"Java's `split` takes a regex, so `split(\".\")` does not do what you think."],
["stringbuilder","Strings","Building strings in a loop",
`out = ""
for i in range(3):
    out += str(i)`,
`StringBuilder out = new StringBuilder();
for (int i = 0; i < 3; i++) {
    out.append(i);
}
String result = out.toString();`,
"Java Strings never change. `+=` in a big loop makes many copies, so use `StringBuilder`."],
["equals","Strings","== vs .equals()",
`if name == "Ada":
    print("hi")`,
`if (name.equals("Ada")) {
    System.out.println("hi");
}`,
"In Java `==` on Strings asks 'same object?', not 'same letters?'. Always use `.equals()`. Writing `\"Ada\".equals(name)` also avoids a crash when `name` is null."],
["compare","Strings","Comparing order",
`"apple" < "banana"`,
`"apple".compareTo("banana") < 0`,
"`<` only works on numbers in Java. `compareTo` returns negative, zero or positive."],

["if-elif","Control Flow","if / elif / else",
`if score >= 90:
    grade = "A"
elif score >= 80:
    grade = "B"
else:
    grade = "C"`,
`String grade;
if (score >= 90) {
    grade = "A";
} else if (score >= 80) {
    grade = "B";
} else {
    grade = "C";
}`,
"Parentheses around the condition, braces around the block, and `elif` becomes `else if`."],
["chained","Control Flow","Chained comparison",
`if 0 < x < 10:
    print("ok")`,
`if (x > 0 && x < 10) {
    System.out.println("ok");
}`,
"Java cannot chain comparisons. Split them with `&&`."],
["switch","Control Flow","match vs switch",
`match day:
    case 1:
        print("Mon")
    case 2 | 3:
        print("Tue/Wed")
    case _:
        print("Other")`,
`switch (day) {
    case 1 -> System.out.println("Mon");
    case 2, 3 -> System.out.println("Tue/Wed");
    default -> System.out.println("Other");
}`,
"The arrow form has no fall-through. Older `case 1:` style needs a `break;` or it runs into the next case."],
["switch-expr","Control Flow","switch that gives back a value",
`name = {1: "Mon", 2: "Tue"}.get(day, "?")`,
`String name = switch (day) {
    case 1 -> "Mon";
    case 2 -> "Tue";
    default -> "?";
};`,
"A switch expression ends with `;` and must cover every case, so add `default`."],
["for-range","Control Flow","for i in range(n)",
`for i in range(5):
    print(i)`,
`for (int i = 0; i < 5; i++) {
    System.out.println(i);
}`,
"Java's for has three parts: start; keep-going test; step. `i < 5` means stop before 5, just like `range(5)`."],
["range-step","Control Flow","range with start, step, countdown",
`for i in range(2, 10, 2):
    print(i)
for i in range(5, 0, -1):
    print(i)`,
`for (int i = 2; i < 10; i += 2) {
    System.out.println(i);
}
for (int i = 5; i > 0; i--) {
    System.out.println(i);
}`,
"Counting down flips the test (`>`) and the step (`i--`). Off-by-one mistakes are easy: check the last value."],
["foreach","Control Flow","for item in list",
`for name in names:
    print(name)`,
`for (String name : names) {
    System.out.println(name);
}`,
"Read the colon as 'in'. Do not add or remove list items inside this loop or Java throws `ConcurrentModificationException`."],
["enumerate","Control Flow","enumerate",
`for i, name in enumerate(names):
    print(i, name)`,
`for (int i = 0; i < names.size(); i++) {
    System.out.println(i + " " + names.get(i));
}`,
"No `enumerate` or `zip`: use an index loop and `get(i)`."],
["while","Control Flow","while and do-while",
`while count < 3:
    count += 1

while True:
    count -= 1
    if count <= 0:
        break`,
`while (count < 3) {
    count++;
}

do {
    count--;
} while (count > 0);`,
"Java has a real `do { } while ( );` that always runs once. Do not forget the `;` after it. `break` and `continue` work the same."],

["function","Methods","def vs method with types",
`def add(a, b):
    return a + b

print(add(2, 3))`,
`public static int add(int a, int b) {
    return a + b;
}

System.out.println(add(2, 3));`,
"Say the return type before the name and a type for each parameter. In a real file, these methods live inside a class, and the `println` call lives inside `main`."],
["void","Methods","Methods that return nothing",
`def greet(name):
    print("Hi", name)`,
`public static void greet(String name) {
    System.out.println("Hi " + name);
}`,
"`void` means 'returns nothing'. Any other return type must return on every path."],
["overload","Methods","Default arguments vs overloading",
`def drive(speed, turn=0.0):
    print(speed, turn)`,
`static void drive(double speed, double turn) {
    System.out.println(speed + " " + turn);
}

static void drive(double speed) {
    drive(speed, 0.0);
}`,
"Java has no default values and no keyword arguments. Write several methods with the same name and different parameters."],
["varargs","Methods","*args vs varargs",
`def total(*nums):
    return sum(nums)`,
`static int total(int... nums) {
    int sum = 0;
    for (int n : nums) {
        sum += n;
    }
    return sum;
}`,
"`int...` gives you an array inside the method. Only the last parameter can be varargs."],
["multi-return","Methods","Returning several values",
`def min_max(xs):
    return min(xs), max(xs)

result = min_max(data)
print(result[0], result[1])`,
`record MinMax(int lo, int hi) {}

static MinMax minMax(int[] xs) {
    int lo = xs[0];
    int hi = xs[0];
    for (int x : xs) {
        lo = Math.min(lo, x);
        hi = Math.max(hi, x);
    }
    return new MinMax(lo, hi);
}

MinMax result = minMax(data);
System.out.println(result.lo() + " " + result.hi());`,
"A Java method returns exactly one thing. Make a small `record` to hold the pieces."],
["pass-by-value","Methods","What a method can change",
`def reset(xs):
    xs = []        # caller unaffected

def add_one(xs):
    xs.append(1)   # caller sees it`,
`static void reset(ArrayList<Integer> xs) {
    xs = new ArrayList<>();   // caller unaffected
}

static void addOne(ArrayList<Integer> xs) {
    xs.add(1);                // caller sees it
}`,
"Same rule as Python for objects. But a method can never change a caller's `int` or `double`: it only gets a copy."],

["class","Classes & OOP","class, __init__, self",
`class Robot:
    def __init__(self, name):
        self.name = name
        self.speed = 0.0

    def go(self, speed):
        self.speed = speed

bot = Robot("Rex")
bot.go(0.5)`,
`public class Robot {
    String name;
    double speed = 0.0;

    public Robot(String name) {
        this.name = name;
    }

    public void go(double speed) {
        this.speed = speed;
    }
}

Robot bot = new Robot("Rex");
bot.go(0.5);`,
"Declare fields at the top of the class. The constructor has the class's name and no return type. `self` becomes `this` (and is not listed as a parameter). Create objects with `new`. The last two lines belong inside a method."],
["access","Classes & OOP","Access modifiers",
`class Bank:
    def __init__(self):
        self._balance = 0   # please do not touch
        self.owner = "Ada"`,
`public class Bank {
    private double balance = 0;   // only this class
    protected int level = 1;      // subclasses + same package
    public String owner = "Ada";  // everyone
    int note = 0;                 // no word: same package
}`,
"Python relies on manners (`_name`). Java enforces it with `private`, `protected` and `public`. Make fields `private` by default."],
["getter","Classes & OOP","@property vs getters and setters",
`class Arm:
    def __init__(self):
        self._angle = 0

    @property
    def angle(self):
        return self._angle

    @angle.setter
    def angle(self, value):
        self._angle = max(0, value)`,
`public class Arm {
    private double angle = 0;

    public double getAngle() {
        return angle;
    }

    public void setAngle(double value) {
        angle = Math.max(0, value);
    }
}`,
"Python's `arm.angle` becomes `arm.getAngle()` and `arm.setAngle(5)`. Java never hides a method call behind a plain name."],
["static","Classes & OOP","static members",
`class Counter:
    total = 0

    @staticmethod
    def reset():
        Counter.total = 0`,
`public class Counter {
    static int total = 0;

    static void reset() {
        total = 0;
    }
}`,
"`static` means 'belongs to the class, not to one object'. A static method cannot use `this` or instance fields."],
["final","Classes & OOP","final fields, methods, classes",
`class Config:
    MAX = 10   # convention only`,
`public final class Config {
    public static final int MAX = 10;
}`,
"`final` variable: set once. `final` method: cannot be overridden. `final` class: cannot be extended. A final list can still have items added."],
["inherit","Classes & OOP","Inheritance and super",
`class Animal:
    def __init__(self, name):
        self.name = name

    def speak(self):
        return "..."

class Dog(Animal):
    def __init__(self, name):
        super().__init__(name)

    def speak(self):
        return "Woof"`,
`public class Animal {
    protected String name;

    public Animal(String name) {
        this.name = name;
    }

    public String speak() {
        return "...";
    }
}

public class Dog extends Animal {
    public Dog(String name) {
        super(name);
    }

    @Override
    public String speak() {
        return "Woof";
    }
}`,
"`(Animal)` becomes `extends Animal`. `super(name)` must be the first line of the constructor. `@Override` makes the compiler check you really are overriding. Each public class gets its own file."],
["abstract","Classes & OOP","Abstract classes",
`from abc import ABC, abstractmethod

class Shape(ABC):
    @abstractmethod
    def area(self):
        pass

class Square(Shape):
    def __init__(self, s):
        self.s = s

    def area(self):
        return self.s * self.s`,
`public abstract class Shape {
    public abstract double area();
}

public class Square extends Shape {
    private double s;

    public Square(double s) {
        this.s = s;
    }

    @Override
    public double area() {
        return s * s;
    }
}`,
"An abstract method has no body and ends with `;`. You cannot do `new Shape()`, only `new Square(2)`."],
["interface","Classes & OOP","Protocols vs interfaces",
`from typing import Protocol

class Drivable(Protocol):
    def drive(self, speed): ...

class Tank:
    def drive(self, speed):
        print("tank", speed)`,
`public interface Drivable {
    void drive(double speed);
}

public class Tank implements Drivable {
    @Override
    public void drive(double speed) {
        System.out.println("tank " + speed);
    }
}`,
"Python checks by shape (duck typing). Java requires you to say `implements`. A class can extend one class but implement many interfaces. WPILib's `Subsystem` is an interface."],
["tostring","Classes & OOP","__str__ vs toString",
`def __str__(self):
    return f"Robot {self.name}"`,
`@Override
public String toString() {
    return "Robot " + name;
}`,
"`println(bot)` calls `toString()` for you."],
["instanceof","Classes & OOP","isinstance vs instanceof",
`if isinstance(pet, Dog):
    print(pet.name)`,
`if (pet instanceof Dog dog) {
    System.out.println(dog.name);
}`,
"`instanceof Dog dog` checks and gives you a ready-made `Dog` variable. The older way is a cast: `Dog d = (Dog) pet;`."],
["enum","Classes & OOP","Enum",
`from enum import Enum

class Mode(Enum):
    MANUAL = 1
    AUTO = 2

m = Mode.AUTO`,
`public enum Mode {
    MANUAL,
    AUTO
}

Mode m = Mode.AUTO;`,
"`Mode.values()` lists all constants. A `switch` over an enum uses bare names: `case AUTO ->`."],
["record","Classes & OOP","Tuples and dataclasses vs records",
`from dataclasses import dataclass

@dataclass(frozen=True)
class Point:
    x: int
    y: int

p = Point(3, 4)
print(p.x)`,
`public record Point(int x, int y) {}

Point p = new Point(3, 4);
System.out.println(p.x());`,
"Java has no tuples. A `record` is a tiny read-only class with constructor, getters, `equals` and `toString` built in. Getters are `p.x()`, not `p.x`."],
["null","Classes & OOP","None vs null",
`result = None
if result is None:
    print("empty")`,
`String result = null;
if (result == null) {
    System.out.println("empty");
}`,
"Calling a method on `null` crashes with `NullPointerException`. Only objects can be null, never `int` or `double`."],
["identity","Classes & OOP","is vs ==, and equality",
`a = [1]
b = [1]
print(a == b)   # True
print(a is b)   # False`,
`ArrayList<Integer> a = new ArrayList<>(List.of(1));
ArrayList<Integer> b = new ArrayList<>(List.of(1));
System.out.println(a.equals(b));   // true
System.out.println(a == b);        // false`,
"Python `==` is Java `.equals()`. Python `is` is Java `==`. Numbers and `boolean`s are the one exception: `==` is correct for them."],
["generics","Classes & OOP","Generics",
`from typing import Generic, TypeVar

T = TypeVar("T")

class Box(Generic[T]):
    def __init__(self, item):
        self.item = item`,
`public class Box<T> {
    private T item;

    public Box(T item) {
        this.item = item;
    }

    public T get() {
        return item;
    }
}

Box<String> b = new Box<>("hi");`,
"The `<T>` is the type placeholder. Python only hints at it, Java enforces it. Only objects fit: `Box<Integer>`, not `Box<int>`."],

["list","Collections","list vs ArrayList",
`nums = [3, 1, 2]
nums.append(4)
print(nums[0])
nums[1] = 9
print(len(nums))
print(2 in nums)`,
`ArrayList<Integer> nums = new ArrayList<>(List.of(3, 1, 2));
nums.add(4);
System.out.println(nums.get(0));
nums.set(1, 9);
System.out.println(nums.size());
System.out.println(nums.contains(2));`,
"Add `import java.util.*;` at the top. No `[ ]` for ArrayList: use `get`, `set`, `size`. `List.of(...)` makes a list you cannot change."],
["list-remove","Collections","remove: value or position?",
`nums.remove(8)    # removes the VALUE 8
del nums[1]       # removes by position`,
`nums.remove(Integer.valueOf(8));  // by value
nums.remove(1);                    // by index!`,
"On `ArrayList<Integer>`, `remove(8)` removes the item at position 8. Wrap it with `Integer.valueOf` to remove the value."],
["array","Collections","Fixed-size arrays",
`scores = [90, 80, 70]
print(scores[0], len(scores))`,
`int[] scores = {90, 80, 70};
System.out.println(scores[0] + " " + scores.length);`,
"Arrays never grow. `[ ]` indexing works here. Use `.length` (no parentheses). Print with `Arrays.toString(scores)`."],
["grid","Collections","2D lists",
`grid = [[0] * 3 for _ in range(2)]
grid[1][2] = 5`,
`int[][] grid = new int[2][3];
grid[1][2] = 5;`,
"`new int[2][3]` is 2 rows and 3 columns, all zeros."],
["dict","Collections","dict vs HashMap",
`ages = {"Ada": 12}
ages["Bo"] = 13
print(ages["Ada"])
print("Bo" in ages)
del ages["Bo"]`,
`HashMap<String, Integer> ages = new HashMap<>();
ages.put("Ada", 12);
ages.put("Bo", 13);
System.out.println(ages.get("Ada"));
System.out.println(ages.containsKey("Bo"));
ages.remove("Bo");`,
"A missing key gives `null`, not `KeyError`. A HashMap has no guaranteed order: use `LinkedHashMap` to keep insertion order."],
["map-default","Collections","Default values and counting",
`print(ages.get("Zed", 0))
counts[w] = counts.get(w, 0) + 1`,
`System.out.println(ages.getOrDefault("Zed", 0));
counts.merge(w, 1, Integer::sum);`,
"`merge` says: if missing, store 1; otherwise add 1 to what is there."],
["map-loop","Collections","Looping over a dict",
`for name, age in ages.items():
    print(name, age)`,
`for (Map.Entry<String, Integer> e : ages.entrySet()) {
    System.out.println(e.getKey() + " " + e.getValue());
}`,
"`entrySet()` gives key-value pairs. `keySet()` and `values()` give just one side."],
["set","Collections","set vs HashSet",
`seen = {1, 2}
seen.add(3)
print(2 in seen)
seen.discard(1)`,
`HashSet<Integer> seen = new HashSet<>(List.of(1, 2));
seen.add(3);
System.out.println(seen.contains(2));
seen.remove(1);`,
"Same idea: no duplicates, quick `contains`. No `{1, 2}` shortcut."],
["comprehension","Collections","List comprehension vs loop",
`squares = [x * x for x in nums if x % 2 == 0]`,
`ArrayList<Integer> squares = new ArrayList<>();
for (int x : nums) {
    if (x % 2 == 0) {
        squares.add(x * x);
    }
}`,
"No comprehensions. A plain loop is the clearest Java translation: make an empty list, loop, filter, add."],
["streams","Collections","Comprehension vs streams",
`total = sum(x * x for x in nums)
loud = [s.upper() for s in words]`,
`int total = nums.stream().mapToInt(x -> x * x).sum();
List<String> loud = words.stream().map(String::toUpperCase).toList();`,
"A stream is a pipeline: `.stream()` then steps like `.filter(...)` and `.map(...)`, then a finishing step like `.toList()`. Use plain loops until streams feel natural."],
["sorting","Collections","sort and sorted",
`nums.sort()
words.sort(key=len)
nums.sort(reverse=True)`,
`Collections.sort(nums);
words.sort(Comparator.comparing(String::length));
nums.sort(Comparator.reverseOrder());`,
"`key=` becomes a `Comparator`. Java's `list.sort` changes the list in place (there is no `sorted()` copy)."],
["slice","Collections","Slicing lists",
`first_two = nums[0:2]`,
`List<Integer> firstTwo = nums.subList(0, 2);`,
"`subList` is a window onto the original list, not a copy. End index is not included, same as Python."],
["minmax","Collections","sum, min, max",
`print(sum(nums), max(nums), min(nums))`,
`int sum = 0;
for (int n : nums) {
    sum += n;
}
System.out.println(sum + " " + Collections.max(nums) + " " + Collections.min(nums));`,
"No built-in `sum()` for lists. A loop or `nums.stream().mapToInt(n -> n).sum()` does it."],

["try","Errors","try / except vs try / catch",
`try:
    n = int(text)
except ValueError:
    n = 0
finally:
    print("done")`,
`int n;
try {
    n = Integer.parseInt(text);
} catch (NumberFormatException e) {
    n = 0;
} finally {
    System.out.println("done");
}`,
"`except` becomes `catch`, and `(Type e)` always names the variable. `finally` is identical."],
["throw","Errors","raise vs throw",
`def set_speed(s):
    if s > 1:
        raise ValueError("too fast")`,
`static void setSpeed(double s) {
    if (s > 1) {
        throw new IllegalArgumentException("too fast");
    }
}`,
"`raise` becomes `throw new ...`. `IllegalArgumentException` is Java's usual 'bad input' error."],
["checked","Errors","Checked exceptions",
`def load():
    return open("a.txt").read()`,
`static String load() throws IOException {
    return Files.readString(Path.of("a.txt"));
}`,
"Python lets any code fail silently until it crashes. Java makes you either `catch` risky calls (files, network) or promise `throws` in the signature. Imports: `java.io.IOException`, `java.nio.file.Files`, `java.nio.file.Path`."],
["with","Errors","with vs try-with-resources",
`with open("a.txt") as f:
    first = f.readline()`,
`try (BufferedReader r = Files.newBufferedReader(Path.of("a.txt"))) {
    String first = r.readLine();
} catch (IOException e) {
    e.printStackTrace();
}`,
"The resource goes in parentheses after `try` and is closed automatically, like `with`."],
["error-names","Errors","Python errors and their Java twins",
`xs[10]        # IndexError
int("x")      # ValueError
z = 1 / 0     # ZeroDivisionError
d["k"]        # KeyError`,
`xs.get(10);              // IndexOutOfBoundsException
Integer.parseInt("x");   // NumberFormatException
int z = 1 / 0;           // ArithmeticException
map.get("k");            // no error: gives null`,
"`1.0 / 0` with doubles is `Infinity`, not an error. A forgotten null check becomes `NullPointerException` later."],

["lambda","Functional","lambda",
`double = lambda x: x * 2
print(double(4))`,
`Function<Integer, Integer> doubler = x -> x * 2;
System.out.println(doubler.apply(4));`,
"Java lambdas use an arrow and need a type: here `Function<Integer, Integer>` from `java.util.function`. You call it with a method (`apply`), not `doubler(4)`."],
["method-ref","Functional","Method references",
`names = list(map(str.upper, words))
for w in words:
    print(w)`,
`List<String> names = words.stream().map(String::toUpperCase).toList();
words.forEach(System.out::println);`,
"`Class::method` is a shortcut for a lambda that just calls that method."],
["runnable","Functional","Passing code to a method",
`def run_twice(action):
    action()
    action()

run_twice(lambda: print("hi"))`,
`static void runTwice(Runnable action) {
    action.run();
    action.run();
}

runTwice(() -> System.out.println("hi"));`,
"Pick the interface that fits: `Runnable` (no input, `run()`), `Supplier<T>` (`get()`), `Consumer<T>` (`accept(x)`), `Predicate<T>` (`test(x)`). WPILib's `run(...)` on a subsystem takes a `Runnable`."],
["supplier","Functional","A lambda that gives back a number",
`get_speed = lambda: random.random()
print(get_speed())`,
`DoubleSupplier getSpeed = () -> Math.random();
System.out.println(getSpeed.getAsDouble());`,
"`DoubleSupplier` (from `java.util.function`) is used all over FRC code for 'read the joystick later', and you call it with `getAsDouble()`."],

["imports","Modules & Tools","import",
`from random import randint
from math import *`,
`import java.util.Random;
import java.util.*;`,
"`java.lang` (String, Math, System) is imported for you. `*` imports every class in a package. You import classes, not functions."],
["package","Modules & Tools","Modules vs packages and files",
`# robot/drive.py
from robot.util import clamp`,
`// robot/Drive.java
package robot;

import robot.util.Util;`,
"The `package` line must match the folder. A public class lives in a file with exactly the same name (`Drive.java`)."],
["random","Modules & Tools","random",
`import random
roll = random.randint(1, 6)
pick = random.choice(names)`,
`Random rng = new Random();
int roll = rng.nextInt(6) + 1;
String pick = names.get(rng.nextInt(names.size()));`,
"`nextInt(6)` gives 0 to 5 (the top is excluded), so add 1."],
["run","Modules & Tools","Running your program",
`python main.py`,
`javac Main.java
java Main`,
"Java compiles first (`javac`), then runs (`java`). Compile errors stop everything before any output. In FRC, Gradle runs the compiler for you: `./gradlew build`, `./gradlew deploy`.",
"https://docs.wpilib.org/en/stable/docs/software/advanced-gradlerio/gradlew-tasks.html"],

["frc-layout","FRC / WPILib","Project layout (command-based)",
`# RobotPy-style project (illustrative)
robot.py
robotcontainer.py
constants.py
subsystems/
commands/`,
`Main.java
Robot.java
RobotContainer.java
Constants.java
subsystems/
commands/`,
"`Robot` runs the main loop, `RobotContainer` creates subsystems and button bindings, `Constants` holds numbers, and `subsystems/` and `commands/` hold your classes.",
"https://docs.wpilib.org/en/stable/docs/software/commandbased/structuring-command-based-project.html"],
["frc-main","FRC / WPILib","Main.java is your main()",
`# RobotPy-style (illustrative)
import wpilib

if __name__ == "__main__":
    wpilib.run(Robot)`,
`import edu.wpi.first.wpilibj.RobotBase;

public final class Main {
    public static void main(String... args) {
        RobotBase.startRobot(Robot::new);
    }
}`,
"This is the Hello World of an FRC project. `Robot::new` is a method reference that builds your `Robot`. You almost never edit this file.",
"https://github.wpilib.org/allwpilib/docs/release/java/edu/wpi/first/wpilibj/RobotBase.html"],
["frc-constants","FRC / WPILib","Constants class",
`# constants.py (illustrative)
class OperatorConstants:
    DRIVER_CONTROLLER_PORT = 0

class DriveConstants:
    LEFT_MOTOR_PORT = 0
    RIGHT_MOTOR_PORT = 1`,
`public final class Constants {
    public static class OperatorConstants {
        public static final int kDriverControllerPort = 0;
    }

    public static class DriveConstants {
        public static final int kLeftMotorPort = 0;
        public static final int kRightMotorPort = 1;
    }
}`,
"WPILib suggests one `Constants` class for speeds, ports and gains. Use it as `DriveConstants.kLeftMotorPort`. Check your robot's real wiring before using these port numbers.",
"https://docs.wpilib.org/en/stable/docs/software/commandbased/structuring-command-based-project.html"],
["frc-subsystem","FRC / WPILib","Tank-drive subsystem",
`# RobotPy-style (illustrative)
class DriveSubsystem(commands2.Subsystem):
    def __init__(self):
        super().__init__()
        self.left = wpilib.PWMSparkMax(0)
        self.right = wpilib.PWMSparkMax(1)
        self.right.setInverted(True)
        self.drive = wpilib.drive.DifferentialDrive(self.left, self.right)

    def tank_drive(self, left, right):
        self.drive.tankDrive(left, right)

    def tank_drive_command(self, left, right):
        return self.run(lambda: self.tank_drive(left(), right()))`,
`public class DriveSubsystem extends SubsystemBase {
    private final PWMSparkMax m_leftMotor = new PWMSparkMax(DriveConstants.kLeftMotorPort);
    private final PWMSparkMax m_rightMotor = new PWMSparkMax(DriveConstants.kRightMotorPort);
    private final DifferentialDrive m_robotDrive = new DifferentialDrive(m_leftMotor, m_rightMotor);

    public DriveSubsystem() {
        m_rightMotor.setInverted(true);
    }

    public void tankDrive(double left, double right) {
        m_robotDrive.tankDrive(left, right);
    }

    public Command tankDriveCommand(DoubleSupplier left, DoubleSupplier right) {
        return run(() -> tankDrive(left.getAsDouble(), right.getAsDouble()));
    }
}`,
"Imports: `edu.wpi.first.wpilibj2.command.SubsystemBase`, `...command.Command`, `edu.wpi.first.wpilibj.drive.DifferentialDrive`, `edu.wpi.first.wpilibj.motorcontrol.PWMSparkMax`, `java.util.function.DoubleSupplier`. `run(Runnable)` makes a command that repeats the lambda and requires this subsystem. One side is inverted because the motors face opposite ways. PWM motors are shown for simplicity; CAN controllers use vendor classes.",
"https://docs.wpilib.org/en/stable/docs/software/commandbased/subsystems.html"],
["frc-tank","FRC / WPILib","tankDrive details",
`# RobotPy-style (illustrative)
self.right.setInverted(True)
self.drive.tankDrive(l, r)
self.drive.tankDrive(l, r, False)`,
`m_rightMotor.setInverted(true);
m_robotDrive.tankDrive(l, r);
m_robotDrive.tankDrive(l, r, false);`,
"`tankDrive(left, right)` squares inputs by default for finer control at low speed. The third argument `false` turns that off. Values are -1.0 to 1.0, and tiny inputs under 0.02 are zeroed (deadband).",
"https://docs.wpilib.org/en/stable/docs/software/hardware-apis/motors/wpi-drive-classes.html"],
["frc-container","FRC / WPILib","RobotContainer and the default drive command",
`# RobotPy-style (illustrative)
class RobotContainer:
    def __init__(self):
        self.drive = DriveSubsystem()
        self.controller = commands2.button.CommandXboxController(0)
        self.drive.setDefaultCommand(
            self.drive.tank_drive_command(
                lambda: -self.controller.getLeftY(),
                lambda: -self.controller.getRightY()))`,
`public class RobotContainer {
    private final DriveSubsystem m_drive = new DriveSubsystem();
    private final CommandXboxController m_driverController =
        new CommandXboxController(OperatorConstants.kDriverControllerPort);

    public RobotContainer() {
        configureBindings();
    }

    private void configureBindings() {
        m_drive.setDefaultCommand(
            m_drive.tankDriveCommand(
                () -> -m_driverController.getLeftY(),
                () -> -m_driverController.getRightY()));
    }
}`,
"The `() -> ...` lambdas are DoubleSuppliers: the joystick is read every cycle, not once. A default command runs whenever nothing else uses the subsystem. Pushing a stick forward gives a negative value, hence the minus signs (check on your controller). Import `edu.wpi.first.wpilibj2.command.button.CommandXboxController`.",
"https://docs.wpilib.org/en/stable/docs/software/commandbased/binding-commands-to-triggers.html"],
["frc-button","FRC / WPILib","Button bindings with run lambdas",
`# RobotPy-style (illustrative)
self.controller.a().whileTrue(
    self.drive.run(lambda: self.drive.tank_drive(0.3, 0.3)))
self.controller.y().whileTrue(
    self.drive.run(lambda: self.drive.tank_drive(-0.3, -0.3)))`,
`m_driverController.a().whileTrue(
    m_drive.run(() -> m_drive.tankDrive(0.3, 0.3)));
m_driverController.y().whileTrue(
    m_drive.run(() -> m_drive.tankDrive(-0.3, -0.3)));`,
"`a()` gives a Trigger. `whileTrue` starts the command when pressed and cancels it on release. `onTrue` starts once per press. Put these lines in `configureBindings()`.",
"https://docs.wpilib.org/en/stable/docs/software/commandbased/binding-commands-to-triggers.html"],
];

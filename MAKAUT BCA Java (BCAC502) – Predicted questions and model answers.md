# MAKAUT BCA Java (BCAC502) – Predicted questions and model answers

Dec 14, 2026 · @Bhaskar

## Exam pattern

The BCAC502 paper is 70 marks in 3 hours and has three groups. The questions below are sorted into the same groups.

| Group | What you answer | Marks each | Total |
| --- | --- | --- | --- |
| Group A | 10 of 11 questions | 1 | 10 |
| Group B | 3 of 5 questions | 5 | 15 |
| Group C | 3 of 5 questions | 15, usually split 7+8 or 5+5+5 | 45 |

## Group A: 1-mark questions

Answer 10 of 11 in the exam.

| Question | Answer |
| --- | --- |
| File extension of a compiled Java program | .class |
| Size of int | 4 bytes (32 bits) |
| Default value of elements in `new int[]` | 0 |
| Purpose of the `final` keyword | Makes a constant, stops overriding (method) or inheritance (class) |
| Keyword used to re-throw an exception in a catch block | throw |
| Interface that makes objects serializable | java.io.Serializable |
| Methods for inter-thread communication | wait(), notify(), notifyAll() |
| Default access modifier for a class | Package-private (default, no keyword) |
| Class with utility methods for sorting and searching arrays | java.util.Arrays |
| Block that runs whether or not an exception occurs | finally |
| Main method signature | public static void main(String\[\] args) |
| Use of String\[\] args in main | Passing command-line arguments at run time |
| Mutable string class | StringBuilder (also StringBuffer) |
| Inheritance not supported through classes | Multiple inheritance |
| Class that cannot be instantiated | Abstract class |
| A source file with `public class TestClass` must be named | TestClass.java |
| JRE stands for | Java Runtime Environment |
| What calls a thread's run() method | The start() method |
| Wrapping data and code into one unit | Encapsulation |
| Not a valid Java data type | bool (Java uses boolean) |
| JIT compiler | Turns bytecode into native machine code at run time |
| Operator for bitwise AND | & |
| Default value of an int instance variable | 0 |

## Group B: 5-mark questions

Answer 3 of 5 in the exam. Group C topics marked from 5 marks can also come up here.

### Exception handling, throw vs throws, custom exception (5 marks, most likely)

- **Checked** (IOException) are checked at compile time; **unchecked** (ArithmeticException) are RuntimeException subclasses.
- try = risky code, catch = handler, finally = always runs.
- **throw** throws one exception inside a method; **throws** declares exceptions in the method signature.
- final = keyword, finally = block, finalize() = called by the garbage collector.

```java
class InvalidAgeException extends Exception {
    InvalidAgeException(String m) {
        super(m);
    }
}

static void check(int age) throws InvalidAgeException {
    if (age < 0)
        throw new InvalidAgeException("Negative age");
}

// try {
//     check(-5);
// } catch (InvalidAgeException e) {
//     System.out.println(e.getMessage());
// } finally {
//     System.out.println("Done");
// }
```

### OOP concepts, procedural vs OOP, Student class program (5 marks, most likely)

- **Four pillars:** encapsulation, abstraction, inheritance, polymorphism.
- **Procedural vs OOP:** functions vs objects, top-down vs bottom-up, global data vs data hiding.
- Java is not purely OOP because it has primitive types and static members.

```java
class Student {
    int roll;
    String name;

    Student(int r, String n) {
        roll = r;
        name = n;
    }

    void display() {
        System.out.println(roll + " " + name);
    }
}
```

### Access modifiers and packages (5 marks, strong chance)

private (class only) < default (package) < protected (package + subclasses) < public (everywhere). Packages: `package p;` and `import p.*;`.

### Data types and operators (5 marks, strong chance)

int is 4 bytes, long 8, char 2, double 8. Bitwise: `5 & 3 = 1`, `5 | 3 = 7`, `5 ^ 3 = 6`, `5 << 1 = 10`.

### File write and read program (5 marks, in syllabus)

Write with FileWriter, read back with BufferedReader + FileReader; byte streams (FileInputStream) vs character streams (FileReader).

```java
FileWriter fw = new FileWriter("output.txt");
for (int i = 1; i <= 5; i++)
    fw.write(sc.nextLine() + "\n");
fw.close();

BufferedReader br = new BufferedReader(new FileReader("output.txt"));
String line;
while ((line = br.readLine()) != null)
    System.out.println(line);
br.close();
```

### Serialization (1–5 marks, in syllabus)

The class implements `Serializable` (a marker interface); write with `ObjectOutputStream.writeObject()`, read with `ObjectInputStream.readObject()`; `transient` fields are not saved.

### static, final, BigInteger (1–5 marks, in syllabus)

- **static:** one shared copy per class; main is static so the JVM can call it before any object exists.
- **final:** constant variable, method that cannot be overridden, class that cannot be inherited.
- **BigInteger:** integers larger than long.

### Short programs: Fibonacci, Armstrong, perfect number, leap year, area of a circle (5 marks each)

```java
import java.util.Scanner;

public class ShortPrograms {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        // 1. Fibonacci series up to n terms
        int n = sc.nextInt(), a = 0, b = 1;
        for (int i = 1; i <= n; i++) {
            System.out.print(a + " ");
            int c = a + b;
            a = b;
            b = c;
        }
        System.out.println();

        // 2. Armstrong number (e.g. 153 = 1^3 + 5^3 + 3^3)
        int num = sc.nextInt(), t = num, sum = 0, digits = String.valueOf(num).length();
        while (t > 0) {
            sum += Math.pow(t % 10, digits);
            t /= 10;
        }
        System.out.println(num + (sum == num ? " is" : " is not") + " an Armstrong number");

        // 3. Perfect number (e.g. 28 = 1 + 2 + 4 + 7 + 14)
        int p = sc.nextInt(), s = 0;
        for (int i = 1; i < p; i++)
            if (p % i == 0)
                s += i;
        System.out.println(p + (s == p ? " is" : " is not") + " a perfect number");

        // 4. Leap year using if-else
        int y = sc.nextInt();
        if ((y % 4 == 0 && y % 100 != 0) || y % 400 == 0)
            System.out.println(y + " is a leap year");
        else
            System.out.println(y + " is not a leap year");

        // 5. Area of a circle using the Math class
        double r = sc.nextDouble();
        System.out.println("Area = " + Math.PI * Math.pow(r, 2));
    }
}
```

### Swap two variables (5 marks, asked in 2025)

With and without a third variable:

```java
int x = 5, y = 9, temp;

// using a third variable
temp = x;
x = y;
y = temp;

// without a third variable
x = x + y;
y = x - y;
x = x - y;
```

## Group C: 15-mark questions

Answer 3 of 5 in the exam. Each question is usually split into parts (7+8 or 5+5+5), so Group B topics can also appear as a part.

### Overloading vs overriding (5–15 marks, most likely)

- **Overloading:** same method name, different parameters, same class, resolved at compile time.
- **Overriding:** subclass redefines a parent method with the same signature, resolved at run time.
- final, static and private methods cannot be overridden; visibility cannot be reduced.

```java
// ========== 1. METHOD OVERLOADING ==========
// Same class, same method name, DIFFERENT parameters

class Calc {
    // add() with two int values
    int add(int a, int b) {
        return a + b;
    }

    // add() again, but with two double values -> OVERLOADED
    double add(double a, double b) {
        return a + b;
    }
}

// ========== 2. METHOD OVERRIDING ==========
// Parent and child class, same method name, SAME parameters

class Animal {
    // parent version
    void sound() {
        System.out.println("Animal");
    }
}

class Dog extends Animal {
    // child version replaces the parent version -> OVERRIDDEN
    @Override
    void sound() {
        System.out.println("Dog barks");
    }
}

// ========== TESTING BOTH ==========

public class Main {
    public static void main(String[] args) {
        // Overloading: compiler picks add() by the argument types
        Calc c = new Calc();
        System.out.println(c.add(2, 3));      // int version, prints 5
        System.out.println(c.add(2.5, 3.5));  // double version, prints 6.0

        // Overriding: JVM picks sound() by the actual object (Dog)
        Animal a = new Dog();
        a.sound();                            // prints Dog barks
    }
}
```

### Abstract class vs interface, Shape/area() program (5–7 marks, most likely)

- **Abstract class:** abstract and concrete methods, constructors, any variables; a class extends only one.
- **Interface:** abstract methods (default/static from Java 8), only public static final variables; a class implements many.
- **Abstraction** hides how; **encapsulation** hides data (private fields with getters and setters).

```java
abstract class Shape {
    abstract double area();
}

class Rectangle extends Shape {
    double l = 4, b = 5;

    double area() {
        return l * b;
    }
}

class Circle extends Shape {
    double r = 3;

    double area() {
        return Math.PI * r * r;
    }
}
```

### Multithreading, two threads program, synchronization (5–8 marks, most likely)

- Two ways to create a thread: extend `Thread` or implement `Runnable`; call `start()`, not `run()`.
- Lifecycle: New → Runnable → Running → Waiting/Blocked → Dead.
- `synchronized` lets one thread at a time use shared code; `wait()`, `notify()`, `notifyAll()` let threads talk to each other.

```java
class T1 extends Thread {
    public void run() {
        for (int i = 1; i <= 5; i++)
            System.out.println(i);
    }
}

class T2 implements Runnable {
    public void run() {
        for (char c = 'A'; c <= 'E'; c++)
            System.out.println(c);
    }
}

// new T1().start();
// new Thread(new T2()).start();
```

### Inheritance, super, multiple inheritance via interfaces (5–15 marks, most likely)

- Types through classes: single, multilevel, hierarchical. Multiple inheritance only through interfaces.
- `super()` calls the parent's constructor (first line); constructors run parent first, then child.

```java
class A {
    A() {
        System.out.println("A");
    }
}

class B extends A {
    B() {
        super();
        System.out.println("B");
    }
}

interface P {
    void print();
}

interface S {
    void show();
}

class Doc implements P, S {
    public void print() {
    }

    public void show() {
    }
}
```

### Java features, JVM and platform independence, Java vs C/C++ (5–8 marks, most likely)

- **Features:** simple, object-oriented, platform independent, secure, robust, multithreaded, portable.
- **Flow:** .java → javac → .class bytecode → JVM → machine code. The same bytecode runs on any OS with a JVM.
- **JDK** = JRE + tools; **JRE** = JVM + libraries.
- **vs C/C++:** no pointers, automatic garbage collection, multiple inheritance only through interfaces.

### Constructors and object initialization (8 marks, strong chance)

Default, parameterized and copy constructors; `this()` calls another constructor in the same class, `super()` calls the parent's; either must be the first line.

### Arrays, sort and binary search program (7 marks, strong chance)

`Arrays.sort(a)`, `Arrays.binarySearch(a, key)`, `Arrays.toString(a)`. An array has a fixed size and can hold primitives; an ArrayList grows and holds objects only.

```java
int[] a = {42, 7, 19, 3};

Arrays.sort(a);
// [3, 7, 19, 42]

System.out.println(Arrays.binarySearch(a, 19));
// 2
```

### StringBuffer and StringBuilder program (8 marks, strong chance)

String is immutable; StringBuffer is mutable and synchronized; StringBuilder is mutable and fastest (not synchronized).

```java
StringBuilder sb = new StringBuilder("Java");
sb.append(" 17").reverse();
```

### Primitive types and wrapper classes (7–15 marks, strong chance)

int ↔ Integer, char ↔ Character and so on. Autoboxing: `Integer i = 10;` Unboxing: `int x = i;` Parsing: `Integer.parseInt("12")`.

## Papers analysed

| Exam | Paper code | Course |
| --- | --- | --- |
| Dec 2025 (2025-26) | BCAC502 | BCA Sem 5, Object Oriented Programming with Java |
| 2025-26 (even sem) | SEC202 | BCA Sem 2, Object Oriented Programming using Java |
| Dec 2023 (2023-24) | BCAC301 | BCA Sem 3, Object Oriented Programming (Java) |
| Dec 2022 (2022-23) | BCAC301 | BCA Sem 3, Object Oriented Programming (Java) |
| 2018-19 | BCAE-602B | BCA Sem 6, Object Oriented Programming with Java |

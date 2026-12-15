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

**throw in simple terms:** Java raises some errors on its own, like dividing by zero. `throw` lets you raise an error yourself when you spot a problem, like someone under 18 trying to vote. It works like a referee's whistle: the program stops at that line and jumps straight to `catch`.

**throws** is just a warning label on the method, telling the caller that this error may come out of it.

```java
import java.io.FileNotFoundException;  // checked exceptions need an import

public class Vote {

    // ========== 1. ArithmeticException (UNCHECKED) ==========
    // We raise it ourselves with throw
    static void checkAge(int age) throws ArithmeticException {
        if (age < 18) {
            throw new ArithmeticException("Not eligible to vote !");
        }
        System.out.println("Eligible to vote");
    }

    // ========== 2. NullPointerException (UNCHECKED) ==========
    // No throw needed: Java raises it by itself
    // when we call a method on a null name
    static void checkName(String name) {
        System.out.println("Name: " + name.toUpperCase());
    }

    // ========== 3. FileNotFoundException (CHECKED) ==========
    // Checked, so "throws" in the signature is COMPULSORY here
    static void checkVoterId(int id) throws FileNotFoundException {
        if (id == 0) {  // 0 means no voter ID card
            throw new FileNotFoundException("Voter Id card not found !");
        }
        System.out.println("Voter ID card found");
    }

    // ========== TRY, CATCH, FINALLY ==========
    static void vote(int age, String name, int id) {
        try {
            checkAge(age);
            checkName(name);
            checkVoterId(id);
            System.out.println("You can vote");
        } catch (ArithmeticException e) {
            System.out.println("Age error: " + e.getMessage());
        } catch (NullPointerException e) {
            System.out.println("Name error: name is missing (null)");
        } catch (FileNotFoundException e) {
            System.out.println("ID error: " + e.getMessage());
        } finally {
            System.out.println("--- check finished ---");  // always runs
        }
    }

    public static void main(String[] args) {
        vote(20, "Amit", 101);  // everything is fine
        vote(15, "Riya", 102);  // age error
        vote(25, null, 103);    // name error
        vote(30, "Rahul", 0);   // voter ID error
    }
}

// ========== OUTPUT ==========
// Eligible to vote
// Name: AMIT
// Voter ID card found
// You can vote
// --- check finished ---
// Age error: Not eligible to vote !
// --- check finished ---
// Eligible to vote
// Name error: name is missing (null)
// --- check finished ---
// Eligible to vote
// Name: RAHUL
// ID error: Voter Id card not found !
// --- check finished ---
```

### OOP concepts, procedural vs OOP, Student class program (5 marks, most likely)

- **Four pillars:** encapsulation, abstraction, inheritance, polymorphism.
- **Procedural vs OOP:** functions vs objects, top-down vs bottom-up, global data vs data hiding.
- Java is not purely OOP because it has primitive types and static members.

```java
// ========== 1. CLASS ==========
// A class is a blueprint: data + methods in one unit

class Student {
    // Data members (fields)
    int roll;
    String name;

    // Constructor: runs when an object is created
    Student(int r, String n) {
        roll = r;
        name = n;
    }

    // Method: shows the data of one student
    void display() {
        System.out.println(roll + " " + name);
    }
}

// ========== 2. OBJECTS ==========
// Each object has its own copy of roll and name

public class Main {
    public static void main(String[] args) {
        Student s1 = new Student(1, "Amit");
        Student s2 = new Student(2, "Riya");

        s1.display();  // prints 1 Amit
        s2.display();  // prints 2 Riya
    }
}
```

**The four pillars with one shop app** (sales, purchases and billing):

#### Encapsulation: shop example

```java
// ENCAPSULATION = keep data private, allow changes only through methods

class Product {
    // private: nobody outside this class can change these directly
    private String name;
    private int stock;
    private double price;

    Product(String name, int stock, double price) {
        this.name = name;
        this.stock = stock;
        this.price = price;
    }

    // getter: lets others READ the stock, not change it
    public int getStock() {
        return stock;
    }

    // SALE: stock goes down, only if there is enough
    public void sell(int qty) {
        if (qty <= stock) {
            stock = stock - qty;
            System.out.println("Sold " + qty + " " + name);
        } else {
            System.out.println("Not enough stock");
        }
    }

    // PURCHASE: stock goes up
    public void purchase(int qty) {
        stock = stock + qty;
        System.out.println("Bought " + qty + " " + name);
    }
}

public class Main {
    public static void main(String[] args) {
        Product rice = new Product("Rice", 10, 50);

        rice.sell(3);       // Sold 3 Rice
        rice.sell(20);      // Not enough stock
        rice.purchase(5);   // Bought 5 Rice
        System.out.println("Stock: " + rice.getStock());  // Stock: 12

        // rice.stock = -5;  // ERROR: stock is private, data is protected
    }
}

// ========== OUTPUT ==========
// Sold 3 Rice
// Not enough stock
// Bought 5 Rice
// Stock: 12
```

#### Abstraction: shop example

```java
// ABSTRACTION = show WHAT it does, hide HOW it does it

// The interface only says WHAT: "a bill can give a total"
interface Billing {
    double total(double price, int qty);
}

// The HOW (GST calculation) is hidden inside this class
class GstBilling implements Billing {
    public double total(double price, int qty) {
        double amount = price * qty;
        double gst = amount * 0.18;  // 18% GST
        return amount + gst;
    }
}

public class Main {
    public static void main(String[] args) {
        // The shop only calls total(), it does not know about GST
        Billing bill = new GstBilling();
        System.out.println("Bill total: Rs." + bill.total(50, 2));
    }
}

// ========== OUTPUT ==========
// Bill total: Rs.118.0   (100 + 18% GST)
```

#### Inheritance: shop example

```java
// INHERITANCE = a child class reuses the code of a parent class

// PARENT: what every sale and purchase has in common
class Transaction {
    String item;
    int qty;
    double price;

    Transaction(String item, int qty, double price) {
        this.item = item;
        this.qty = qty;
        this.price = price;
    }

    double amount() {
        return qty * price;
    }
}

// CHILD 1: gets item, qty, price and amount() for free
class Sale extends Transaction {
    Sale(String item, int qty, double price) {
        super(item, qty, price);  // send the values to the parent
    }

    void show() {
        System.out.println("Sale: " + qty + " " + item + " = Rs." + amount());
    }
}

// CHILD 2: reuses the same parent code
class Purchase extends Transaction {
    Purchase(String item, int qty, double price) {
        super(item, qty, price);
    }

    void show() {
        System.out.println("Purchase: " + qty + " " + item + " = Rs." + amount());
    }
}

public class Main {
    public static void main(String[] args) {
        new Sale("Rice", 2, 50).show();
        new Purchase("Sugar", 10, 40).show();
    }
}

// ========== OUTPUT ==========
// Sale: 2 Rice = Rs.100.0
// Purchase: 10 Sugar = Rs.400.0
```

#### Polymorphism: shop example

```java
// POLYMORPHISM = one name, many forms

// ========== 1. COMPILE-TIME: OVERLOADING ==========
// Same method name, different parameters

class Bill {
    // total without discount
    double total(double price, int qty) {
        return price * qty;
    }

    // total WITH discount -> OVERLOADED
    double total(double price, int qty, double discount) {
        return price * qty - discount;
    }
}

// ========== 2. RUN-TIME: OVERRIDING ==========
// Same method in parent and child, child version wins

class Transaction {
    void process() {
        System.out.println("Processing transaction");
    }
}

class Sale extends Transaction {
    @Override
    void process() {
        System.out.println("Sale: stock goes down, money comes in");
    }
}

class Purchase extends Transaction {
    @Override
    void process() {
        System.out.println("Purchase: stock goes up, money goes out");
    }
}

public class Main {
    public static void main(String[] args) {
        // Overloading: picked by the arguments
        Bill b = new Bill();
        System.out.println(b.total(50, 2));      // 100.0
        System.out.println(b.total(50, 2, 10));  // 90.0

        // Overriding: picked by the actual object
        Transaction t;
        t = new Sale();
        t.process();
        t = new Purchase();
        t.process();
    }
}

// ========== OUTPUT ==========
// 100.0
// 90.0
// Sale: stock goes down, money comes in
// Purchase: stock goes up, money goes out
```

### Access modifiers and packages (5 marks, strong chance)

private (class only) < default (package) < protected (package + subclasses) < public (everywhere). Packages: `package p;` and `import p.*;`.

### Data types and operators (5 marks, strong chance)

int is 4 bytes, long 8, char 2, double 8. Bitwise: `5 & 3 = 1`, `5 | 3 = 7`, `5 ^ 3 = 6`, `5 << 1 = 10`.

### File write and read program (5 marks, in syllabus)

Write with FileWriter, read back with BufferedReader + FileReader; byte streams (FileInputStream) vs character streams (FileReader).

```java
import java.io.*;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) throws IOException {
        Scanner sc = new Scanner(System.in);

        // ========== 1. WRITE TO THE FILE ==========
        // FileWriter creates output.txt, or overwrites it
        FileWriter fw = new FileWriter("output.txt");
        for (int i = 1; i <= 5; i++)
            fw.write(sc.nextLine() + "\n");  // save 5 lines typed by the user
        fw.close();                          // close, or data may not be saved

        // ========== 2. READ FROM THE FILE ==========
        // BufferedReader reads one full line at a time
        BufferedReader br = new BufferedReader(new FileReader("output.txt"));
        String line;
        while ((line = br.readLine()) != null)  // null means end of file
            System.out.println(line);
        br.close();
    }
}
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

        // ========== 1. FIBONACCI SERIES ==========
        // Each term is the sum of the previous two
        // Input 5 -> prints 0 1 1 2 3
        int n = sc.nextInt(), a = 0, b = 1;
        for (int i = 1; i <= n; i++) {
            System.out.print(a + " ");
            int c = a + b;  // next term
            a = b;          // move both values one step ahead
            b = c;
        }
        System.out.println();

        // ========== 2. ARMSTRONG NUMBER ==========
        // Sum of (each digit ^ number of digits) = the number
        // Input 153 -> 1^3 + 5^3 + 3^3 = 153, so it is Armstrong
        int num = sc.nextInt(), t = num, sum = 0, digits = String.valueOf(num).length();
        while (t > 0) {
            sum += Math.pow(t % 10, digits);  // t % 10 gives the last digit
            t /= 10;                          // remove the last digit
        }
        System.out.println(num + (sum == num ? " is" : " is not") + " an Armstrong number");

        // ========== 3. PERFECT NUMBER ==========
        // Sum of its divisors (except itself) = the number
        // Input 28 -> 1 + 2 + 4 + 7 + 14 = 28, so it is perfect
        int p = sc.nextInt(), s = 0;
        for (int i = 1; i < p; i++)
            if (p % i == 0)  // i divides p exactly
                s += i;
        System.out.println(p + (s == p ? " is" : " is not") + " a perfect number");

        // ========== 4. LEAP YEAR ==========
        // Divisible by 4 but not by 100, OR divisible by 400
        // Input 2024 -> leap year, input 1900 -> not a leap year
        int y = sc.nextInt();
        if ((y % 4 == 0 && y % 100 != 0) || y % 400 == 0)
            System.out.println(y + " is a leap year");
        else
            System.out.println(y + " is not a leap year");

        // ========== 5. AREA OF A CIRCLE ==========
        // Area = PI * r * r, using the Math class
        // Input 3 -> prints Area = 28.27 (approx.)
        double r = sc.nextDouble();
        System.out.println("Area = " + Math.PI * Math.pow(r, 2));
    }
}
```

### Swap two variables (5 marks, asked in 2025)

With and without a third variable:

```java
public class Main {
    public static void main(String[] args) {
        int x = 5, y = 9, temp;

        // ========== 1. USING A THIRD VARIABLE ==========
        temp = x;  // temp = 5 (keep x safe)
        x = y;     // x = 9
        y = temp;  // y = 5
        System.out.println(x + " " + y);  // prints 9 5

        // ========== 2. WITHOUT A THIRD VARIABLE ==========
        // Now x = 9 and y = 5, so this swaps them back
        x = x + y;  // x = 14 (the sum)
        y = x - y;  // y = 14 - 5 = 9
        x = x - y;  // x = 14 - 9 = 5
        System.out.println(x + " " + y);  // prints 5 9
    }
}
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

#### gpay example

```java
// ========== 1. METHOD OVERLOADING ==========
// Same class, same method name, DIFFERENT parameters

class GPay {
    // pay() using a UPI ID
    void pay(String upiId, double amount) {
        System.out.println("Paid Rs." + amount + " to UPI ID " + upiId);
    }

    // pay() using a phone number -> OVERLOADED (different type)
    void pay(long phoneNumber, double amount) {
        System.out.println("Paid Rs." + amount + " to phone " + phoneNumber);
    }

    // pay() using a QR code and a note -> OVERLOADED (one more parameter)
    void pay(String qrCode, double amount, String note) {
        System.out.println("Paid Rs." + amount + " via QR " + qrCode + " | Note: " + note);
    }
}

// ========== 2. METHOD OVERRIDING ==========
// Parent and child classes, same method name, SAME parameters

class PaymentMethod {
    // parent version
    void processPayment(double amount) {
        System.out.println("Processing payment of Rs." + amount);
    }
}

class UpiPayment extends PaymentMethod {
    // child version replaces the parent version -> OVERRIDDEN
    @Override
    void processPayment(double amount) {
        System.out.println("UPI: Enter UPI PIN, Rs." + amount + " debited from bank");
    }
}

class CardPayment extends PaymentMethod {
    // OVERRIDDEN again, for card
    @Override
    void processPayment(double amount) {
        System.out.println("Card: OTP verified, Rs." + amount + " charged to card");
    }
}

class WalletPayment extends PaymentMethod {
    // OVERRIDDEN again, for wallet
    @Override
    void processPayment(double amount) {
        System.out.println("Wallet: Rs." + amount + " deducted from wallet balance");
    }
}

// ========== TESTING BOTH ==========

public class GPayDemo {
    public static void main(String[] args) {
        // Overloading: compiler picks pay() by the arguments
        GPay g = new GPay();
        g.pay("bhaskar@okaxis", 500);  // UPI ID
        g.pay(9876543210L, 250);       // phone number
        g.pay("QR123", 120, "Chai");   // QR code + note

        // Overriding: JVM picks processPayment() by the actual object
        PaymentMethod p;

        p = new UpiPayment();
        p.processPayment(500);         // UPI version

        p = new CardPayment();
        p.processPayment(1500);        // Card version

        p = new WalletPayment();
        p.processPayment(99);          // Wallet version
    }
}

// ========== OUTPUT ==========
// Paid Rs.500.0 to UPI ID bhaskar@okaxis
// Paid Rs.250.0 to phone 9876543210
// Paid Rs.120.0 via QR QR123 | Note: Chai
// UPI: Enter UPI PIN, Rs.500.0 debited from bank
// Card: OTP verified, Rs.1500.0 charged to card
// Wallet: Rs.99.0 deducted from wallet balance
```

### Abstract class vs interface, Shape/area() program (5–7 marks, most likely)

- **Abstract class:** abstract and concrete methods, constructors, any variables; a class extends only one.
- **Interface:** abstract methods (default/static from Java 8), only public static final variables; a class implements many.
- **Abstraction** hides how; **encapsulation** hides data (private fields with getters and setters).

```java
// ========== 1. ABSTRACT CLASS ==========
// Cannot create an object of it: new Shape() is an error

abstract class Shape {
    abstract double area();  // abstract method: no body
}

// Each child class MUST give its own body for area()

class Rectangle extends Shape {
    double l = 4, b = 5;

    @Override
    double area() {
        return l * b;  // length * breadth
    }
}

class Circle extends Shape {
    double r = 3;

    @Override
    double area() {
        return Math.PI * r * r;  // PI * r * r
    }
}

// ========== 2. INTERFACE ==========
// Same idea, but uses "implements" and the method is public

interface HasArea {
    double area();  // public and abstract by default
}

class Square implements HasArea {
    double side = 2;

    @Override
    public double area() {
        return side * side;
    }
}

// ========== TESTING BOTH ==========

public class Main {
    public static void main(String[] args) {
        Shape s1 = new Rectangle();
        Shape s2 = new Circle();
        HasArea s3 = new Square();

        System.out.println(s1.area());  // prints 20.0
        System.out.println(s2.area());  // prints 28.27 (approx.)
        System.out.println(s3.area());  // prints 4.0
    }
}
```

### Multithreading, two threads program, synchronization (5–8 marks, most likely)

- Two ways to create a thread: extend `Thread` or implement `Runnable`; call `start()`, not `run()`.
- Lifecycle: New → Runnable → Running → Waiting/Blocked → Dead.
- `synchronized` lets one thread at a time use shared code; `wait()`, `notify()`, `notifyAll()` let threads talk to each other.

```java
// ========== WAY 1: EXTEND THE THREAD CLASS ==========

class T1 extends Thread {
    // run() holds the work of this thread: print 1 to 5
    public void run() {
        for (int i = 1; i <= 5; i++)
            System.out.println(i);
    }
}

// ========== WAY 2: IMPLEMENT RUNNABLE ==========
// Better when the class already extends another class

class T2 implements Runnable {
    // work of this thread: print A to E
    public void run() {
        for (char c = 'A'; c <= 'E'; c++)
            System.out.println(c);
    }
}

// ========== STARTING BOTH THREADS ==========

public class Main {
    public static void main(String[] args) {
        // Way 1: call start() directly
        new T1().start();

        // Way 2: put the Runnable inside a Thread, then start()
        new Thread(new T2()).start();

        // Both run together, so numbers and letters can mix
        // in a different order each time
    }
}
```

### Inheritance, super, multiple inheritance via interfaces (5–15 marks, most likely)

- Types through classes: single, multilevel, hierarchical. Multiple inheritance only through interfaces.
- `super()` calls the parent's constructor (first line); constructors run parent first, then child.

```java
// ========== 1. SINGLE INHERITANCE and super() ==========
// Child class B extends parent class A

class A {
    A() {
        System.out.println("A");
    }
}

class B extends A {
    B() {
        super();  // calls the parent constructor, must be first
        System.out.println("B");
    }
}

// ========== 2. MULTIPLE INHERITANCE ==========
// A class cannot extend two classes,
// but it can implement two interfaces

interface P {
    void print();
}

interface S {
    void show();
}

class Doc implements P, S {
    // body for the method of interface P
    public void print() {
        System.out.println("Printing");
    }

    // body for the method of interface S
    public void show() {
        System.out.println("Showing");
    }
}

// ========== TESTING BOTH ==========

public class Main {
    public static void main(String[] args) {
        new B();      // prints A, then B (parent runs first)

        Doc d = new Doc();
        d.print();    // prints Printing
        d.show();     // prints Showing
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
import java.util.Arrays;

public class Main {
    public static void main(String[] args) {
        int[] a = {42, 7, 19, 3};

        // ========== 1. SORT ==========
        // Puts the array in ascending order
        Arrays.sort(a);
        System.out.println(Arrays.toString(a));  // prints [3, 7, 19, 42]

        // ========== 2. BINARY SEARCH ==========
        // The array MUST be sorted first
        // Returns the index, or a negative number if not found
        System.out.println(Arrays.binarySearch(a, 19));  // prints 2
    }
}
```

### StringBuffer and StringBuilder program (8 marks, strong chance)

String is immutable; StringBuffer is mutable and synchronized; StringBuilder is mutable and fastest (not synchronized).

```java
public class Main {
    public static void main(String[] args) {
        // ========== 1. STRING (IMMUTABLE) ==========
        // concat() makes a new String, s itself does not change
        String s = "Java";
        s.concat(" 17");
        System.out.println(s);   // prints Java

        // ========== 2. STRINGBUILDER (MUTABLE, FASTEST) ==========
        // The same object changes, not synchronized
        StringBuilder sb = new StringBuilder("Java");
        sb.append(" 17");        // sb is now "Java 17"
        sb.reverse();            // sb is now "71 avaJ"
        System.out.println(sb);  // prints 71 avaJ

        // ========== 3. STRINGBUFFER (MUTABLE, SYNCHRONIZED) ==========
        // Same methods as StringBuilder, but thread-safe
        StringBuffer sf = new StringBuffer("Java");
        sf.append(" 17");
        System.out.println(sf);  // prints Java 17
    }
}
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

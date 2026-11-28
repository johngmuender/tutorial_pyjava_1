package frc.robot.bridge;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.function.DoubleSupplier;

/** Plain Java (no WPILib) versions of the Python ideas in Lesson 1. Run it with: java PythonToJavaDemo */
public class PythonToJavaDemo {

  // ---- Classes, constructors, this vs self, access modifiers ----
  static class Motor {
    private final String m_name; // like self._name, but the compiler enforces "private"
    private double m_speed = 0.0;

    public Motor(String name) { // constructor: same name as the class, no return type
      this.m_name = name; // "this" is like "self", but you never list it as a parameter
    }

    public void set(double speed) {
      this.m_speed = speed;
    }

    public double get() {
      return m_speed;
    }

    public String getName() {
      return m_name;
    }
  }

  // ---- Methods and return types ----
  static double clamp(double value, double low, double high) {
    return Math.max(low, Math.min(high, value));
  }

  static void shout(String text) { // void = returns nothing (Python's None)
    System.out.println(text.toUpperCase() + "!");
  }

  static double applyDeadband(double value, double deadband) {
    if (Math.abs(value) < deadband) {
      return 0.0;
    }
    return value;
  }

  // ---- Lambdas: a method that takes "a function that returns a double" ----
  static double readTwice(DoubleSupplier source) {
    return source.getAsDouble() + source.getAsDouble();
  }

  static double half(Motor m) { // used as a method reference below
    return m.get() / 2;
  }

  public static void main(String[] args) {
    // Variables and types
    int count = 3; // count = 3
    double speed = 0.75; // speed = 0.75
    boolean enabled = true; // enabled = True  (lowercase!)
    String name = "left"; // name = "left"   (double quotes only)
    final int kMaxMotors = 6; // like a constant: cannot be reassigned
    int whole = (int) 3.9; // int(3.9) -> 3 : a "cast"
    double ratio = 7 / 2; // integer division! 3.0, not 3.5
    double ratio2 = 7 / 2.0; // 3.5
    System.out.println(count + " " + speed + " " + enabled + " " + name + " " + kMaxMotors);
    System.out.println("cast=" + whole + " intDivision=" + ratio + " realDivision=" + ratio2);

    // Objects and null (None)
    Motor left = new Motor("left");
    left.set(0.5);
    System.out.println(left.getName() + " -> " + left.get());
    Motor nothing = null; // None
    System.out.println("is null? " + (nothing == null));

    // Methods
    System.out.println(clamp(1.7, -1.0, 1.0));
    System.out.println(applyDeadband(0.04, 0.1));
    shout("hello");

    // Collections: list and dict
    List<Double> speeds = new ArrayList<>(); // speeds = []
    speeds.add(0.1);
    speeds.add(0.9);
    Map<String, Integer> ports = new HashMap<>(); // ports = {}
    ports.put("left", 0);
    ports.put("right", 1);
    for (double s : speeds) { // for s in speeds:
      System.out.println("speed " + s);
    }
    System.out.println("right port = " + ports.get("right") + ", size = " + speeds.size());

    // Lambdas and method references
    DoubleSupplier fixed = () -> 0.25; // fixed = lambda: 0.25
    System.out.println(readTwice(fixed));
    System.out.println(readTwice(() -> left.get())); // lambda
    System.out.println(readTwice(left::get)); // method reference to an existing method
    List<Motor> motors = new ArrayList<>();
    motors.add(left);
    motors.add(new Motor("right"));
    motors.forEach(m -> System.out.println("lambda: " + m.getName()));
    motors.forEach(PythonToJavaDemo::describe);

    // Exceptions
    try { // try:
      Integer.parseInt("not a number");
    } catch (NumberFormatException e) { // except ValueError as e:
      System.out.println("caught: " + e.getMessage());
    } finally { // finally:
      System.out.println("cleanup");
    }
    System.out.println(half(left));
  }

  static void describe(Motor m) {
    System.out.println("method ref: " + m.getName());
  }
}

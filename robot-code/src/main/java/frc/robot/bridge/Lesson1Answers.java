package frc.robot.bridge;

/** Answer key for the three Lesson 1 exercises, as runnable Java. */
public class Lesson1Answers {

  // Exercise 2: Python was
  //   def apply_deadband(value, deadband):
  //       if abs(value) < deadband:
  //           return 0.0
  //       return value
  static double applyDeadband(double value, double deadband) {
    if (Math.abs(value) < deadband) {
      return 0.0;
    }
    return value;
  }

  public static void main(String[] args) {
    // Exercise 1
    double speed = 0.8;
    String name = "left";
    int count = 4;
    boolean enabled = true;
    System.out.println(speed + " " + name + " " + count + " " + enabled);

    // Exercise 2
    System.out.println(applyDeadband(0.04, 0.1)); // 0.0
    System.out.println(applyDeadband(0.5, 0.1)); // 0.5
    System.out.println(applyDeadband(-0.3, 0.1)); // -0.3

    // Exercise 3
    System.out.println(7 / 2); // 3
    System.out.println(7 / 2.0); // 3.5
    System.out.println((int) 3.9); // 3
    System.out.println(10 / 4 * 2.0); // 4.0
  }
}

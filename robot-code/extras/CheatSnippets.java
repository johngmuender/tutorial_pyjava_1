import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.function.DoubleSupplier;
import java.util.function.DoubleUnaryOperator;

/** Compile check for cheat-sheet snippets that are not in the Gradle project. */
public class CheatSnippets {
  static void runIt(Runnable action) {
    action.run();
  }

  static void tankDrive(double left, double right) {
    tankDrive(left, right, true);
  }

  static void tankDrive(double left, double right, boolean squared) {
    System.out.println(left + " " + right + " " + squared);
  }

  public static void main(String[] args) {
    String text = "12x";
    int n;
    try {
      n = Integer.parseInt(text);
    } catch (NumberFormatException e) {
      n = 0;
    } finally {
      System.out.println("done");
    }
    System.out.println(n);

    DoubleSupplier speed = () -> 0.25;
    DoubleUnaryOperator twice = x -> x * 2;
    System.out.println(speed.getAsDouble() + " " + twice.applyAsDouble(4));
    runIt(() -> System.out.println("ran"));

    List<Double> speeds = new ArrayList<>();
    speeds.add(0.1);
    System.out.println(speeds.size() + " " + speeds.get(0));
    for (double s : speeds) {
      System.out.println(s);
    }
    Map<String, Integer> ports = new HashMap<>();
    ports.put("right", 1);
    System.out.println(ports.get("right") + " " + ports.containsKey("left"));
    int[] point = {20, 0};
    System.out.println(point[0]);
    tankDrive(0.5, 0.5);
    int lives = 2;
    while (lives > 0) {
      lives -= 1;
    }
    for (int i = 0; i < 3; i++) {
      System.out.println(i);
    }
    System.out.println(7 / 2 + " " + 7 / 2.0 + " " + Math.pow(2, 3));
  }
}

package frc.robot.bridge;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Random;

/** Java versions of ideas from the 100 Days of Code projects (Snake, Pong, high-score file). */
public class Day50Bridge {

  /** Python: class Shape(Turtle) base. Here a plain base class with a position. */
  static class Shape {
    protected int x;
    protected int y;

    public Shape(int x, int y) {
      this.x = x;
      this.y = y;
    }

    public void goTo(int newX, int newY) {
      this.x = newX;
      this.y = newY;
    }

    public int getY() {
      return y;
    }
  }

  /** Python: class Paddle(Turtle) with super().__init__() */
  static class Paddle extends Shape {
    public static final int kStep = 20; // like a class constant PADDLE_STEP = 20

    public Paddle(int startX) {
      super(startX, 0); // super().__init__(...)
    }

    public void up() {
      goTo(x, y + kStep);
    }

    public void down() {
      goTo(x, y - kStep);
    }

    @Override
    public String toString() { // like __str__
      return "Paddle(" + x + ", " + y + ")";
    }
  }

  /** Python: class Snake with self.segments = [] */
  static class Snake {
    private final List<int[]> m_segments = new ArrayList<>();

    public Snake() {
      for (int i = 0; i < 3; i++) { // for i in range(3):
        m_segments.add(new int[] {-20 * i, 0});
      }
    }

    public void move() {
      for (int i = m_segments.size() - 1; i > 0; i--) { // for i in range(len-1, 0, -1)
        m_segments.get(i)[0] = m_segments.get(i - 1)[0];
        m_segments.get(i)[1] = m_segments.get(i - 1)[1];
      }
      m_segments.get(0)[0] += 20;
    }

    public int length() {
      return m_segments.size();
    }

    public int headX() {
      return m_segments.get(0)[0];
    }
  }

  /** Python: with open("data.txt") as f: int(f.read()) inside try/except */
  static int readHighScore(Path file) {
    try {
      return Integer.parseInt(Files.readString(file).trim());
    } catch (IOException | NumberFormatException e) { // except (OSError, ValueError):
      return 0;
    }
  }

  public static void main(String[] args) throws IOException {
    Paddle paddle = new Paddle(350);
    paddle.up();
    paddle.up();
    paddle.down();
    System.out.println(paddle + " y=" + paddle.getY());

    Snake snake = new Snake();
    snake.move();
    System.out.println("snake length " + snake.length() + " head x " + snake.headX());

    Path file = Path.of("/tmp/day50_data.txt");
    System.out.println("missing file -> " + readHighScore(Path.of("/tmp/definitely_missing.txt")));
    Files.writeString(file, "42\n");
    System.out.println("file -> " + readHighScore(file));

    // f-strings, range, random, dict loop, truthiness, string compare
    int score = 7;
    System.out.println("Score: " + score + " | " + String.format("Score: %d, %.1f", score, 2.55));
    System.out.println("Score: %d".formatted(score));
    Random rng = new Random(1);
    int roll = rng.nextInt(6) + 1; // random.randint(1, 6)
    System.out.println("roll in range: " + (roll >= 1 && roll <= 6));
    Map<String, Integer> ports = new HashMap<>();
    ports.put("left", 0);
    ports.put("right", 1);
    for (Map.Entry<String, Integer> e : ports.entrySet()) { // for k, v in ports.items():
      System.out.println(e.getKey() + "=" + e.getValue());
    }
    List<Integer> empty = new ArrayList<>();
    if (empty.isEmpty()) { // if not empty:
      System.out.println("empty list");
    }
    String dir = "up";
    System.out.println("up".equals(dir) + " " + (2 * 3 + 1) + " " + Math.pow(2, 3) + " " + 7 % 3);
    List<Integer> squares = new ArrayList<>(); // [n * n for n in range(4)]
    for (int n = 0; n < 4; n++) {
      squares.add(n * n);
    }
    System.out.println(squares);
    System.out.println(String.valueOf(3) + Integer.parseInt("5") + Double.parseDouble("2.5") + "abc".length());
  }
}

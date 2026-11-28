export interface LessonExercise {
  id: string;
  number: number;
  title: string;
  badge: string;
  prompt: string;
  starterLabel: string;
  starterCode: string;
  starterLang: 'python' | 'java';
  hint: string;
  answerCode: string;
  expectedOutput: string;
  explanation: string[];
  predictionInputs?: { expr: string; answer: string }[];
}

export interface LessonMeta {
  number: number;
  slug: string;
  title: string;
  subtitle: string;
  pythonBridge: string;
  status: 'live' | 'coming-soon';
  summary: string;
  skills: string[];
}

export const LEARNING_PATH: LessonMeta[] = [
  {
    number: 1,
    slug: 'lesson-1',
    title: 'From Python Scripts to Your First Java Program',
    subtitle: 'Static types, methods, division traps, and running Java',
    pythonBridge: 'Day 1–20 Python: variables, functions, math & main loops',
    status: 'live',
    summary:
      'Bridge straight from Python scripts into Java 17 by translating variables, static types, return types, methods, and integer division. You will compare runnable plain-Java demos from the robot-code folder, complete three hands-on exercises with an answer key, and see how Hello World scales up to an FRC robot project.',
    skills: ['public class & main', 'int / double / boolean / String', 'static methods', 'Integer division & casting'],
  },
  {
    number: 2,
    slug: 'lesson-2',
    title: 'Strings, Control Flow, and Loops Without Indentation',
    subtitle: 'Braces, switch arrows, for-loops, and .equals()',
    pythonBridge: 'Day 1–30 Python: if/elif, range(), string slicing, game loops',
    status: 'coming-soon',
    summary:
      'Trade Python indentation and colons for curly braces, parentheses, and semicolons. You will translate if/elif/else chains, modern arrow switch expressions, classic three-part for-loops, enhanced for-each loops, and learn why Java Strings require .equals() instead of == and StringBuilder inside loops.',
    skills: ['if / else if / else', 'switch -> arrows', 'for & for-each loops', '.equals() & StringBuilder'],
  },
  {
    number: 3,
    slug: 'lesson-3',
    title: 'Classes, Constructors, and Inheritance (Snake & Pong in Java)',
    subtitle: 'Turning your Turtle classes into strongly typed Java objects',
    pythonBridge: 'Day 20–23 Python: Snake & Pong Paddle(Turtle) OOP',
    status: 'coming-soon',
    summary:
      'Rebuild the exact OOP patterns you wrote for Snake and Pong in Day50Bridge.java. You will map __init__ and self to Java constructors and this, enforce encapsulation with private and public, inherit with extends and super(...), and annotate @Override on methods like toString().',
    skills: ['Fields & constructors', 'this vs self', 'extends & super()', 'private / public / @Override'],
  },
  {
    number: 4,
    slug: 'lesson-4',
    title: 'Collections, Exceptions, and Reading High-Score Files',
    subtitle: 'ArrayList, HashMap, checked IOException, and try-with-resources',
    pythonBridge: 'Day 24–30 Python: lists, dicts, high-score file I/O, try/except',
    status: 'coming-soon',
    summary:
      'Move beyond fixed-size arrays into ArrayList<T>, HashMap<K, V>, and HashSet<T> while avoiding the primitive-vs-wrapper trap (Integer vs int). You will also port your Snake high-score file loader using Files.readString, try/catch for IOException and NumberFormatException, and automatic cleanup with try-with-resources.',
    skills: ['ArrayList & HashMap', 'Primitives vs wrappers', 'try / catch / finally', 'Files.readString & try-with-resources'],
  },
  {
    number: 5,
    slug: 'lesson-5',
    title: 'Lambdas, DoubleSupplier, and Passing Behavior',
    subtitle: 'The secret sauce behind every WPILib command binding',
    pythonBridge: 'Day 27–35 Python: lambda callbacks & Tkinter button commands',
    status: 'coming-soon',
    summary:
      'Just like Tkinter buttons take a function to call later when clicked, FRC robot code passes Java lambdas that run every 20 ms cycle. You will master () -> ... arrow lambdas, Runnable for actions, DoubleSupplier for live joystick readings, and concise method references like m_drive::creep and Robot::new.',
    skills: ['() -> arrow lambdas', 'Runnable & DoubleSupplier', 'Method references (::)', 'Deferred joystick reads'],
  },
  {
    number: 6,
    slug: 'lesson-6',
    title: 'Capstone: Command-Based Tank Drive with WPILib 2026.2.1',
    subtitle: 'DriveSubsystem, RobotContainer, and building with GradleRIO',
    pythonBridge: 'Everything combined -> real FRC robot code!',
    status: 'coming-soon',
    summary:
      'Put every Java skill together in the full WPILib 2026.2.1 Gradle project inside /robot-code. You will wire up Constants, build DriveSubsystem extending SubsystemBase with PWMSparkMax motors and DifferentialDrive.tankDrive (inverting the mirrored right motor), bind a CommandXboxController default tank-drive command plus an A-button creep trigger in RobotContainer, and build with ./gradlew build.',
    skills: ['SubsystemBase & PWMSparkMax', 'DifferentialDrive.tankDrive', 'CommandXboxController', './gradlew build'],
  },
];

export const LESSON_1_EXERCISES: LessonExercise[] = [
  {
    id: 'ex-1',
    number: 1,
    title: 'Type-Tag Your Robot Variables',
    badge: 'Variables & Types',
    prompt:
      'Translate these four Python variables into statically typed Java variables inside main, then print all four on one line separated by spaces.',
    starterLabel: 'Python starting code',
    starterLang: 'python',
    starterCode: `speed = 0.8
name = "left"
count = 4
enabled = True
print(speed, name, count, enabled)`,
    hint: 'Decimal numbers use `double`, text uses `String` (capital S, double quotes), whole numbers use `int`, and booleans use lowercase `true` / `false`. Join them in `System.out.println(...)` with `+ " " +`.',
    answerCode: `double speed = 0.8;
String name = "left";
int count = 4;
boolean enabled = true;
System.out.println(speed + " " + name + " " + count + " " + enabled);`,
    expectedOutput: `0.8 left 4 true`,
    explanation: [
      'Every variable declares its exact type (`double`, `String`, `int`, `boolean`) before the name.',
      'Java booleans are lowercase (`true`, `false`), unlike Python (`True`, `False`).',
      'Every statement ends with a semicolon `;`, and `+` joins values into one String for `System.out.println`.',
    ],
  },
  {
    id: 'ex-2',
    number: 2,
    title: 'Translate apply_deadband into a Java Method',
    badge: 'Methods & Math',
    prompt:
      'Joysticks rarely rest at exact 0.0 — tiny drift like 0.04 would make a robot creep slowly. Translate this Python deadband helper into a Java `static` method named `applyDeadband` and test it with `(0.04, 0.1)`, `(0.5, 0.1)`, and `(-0.3, 0.1)`.',
    starterLabel: 'Python starting code',
    starterLang: 'python',
    starterCode: `def apply_deadband(value, deadband):
    if abs(value) < deadband:
        return 0.0
    return value`,
    hint: 'Declare `static double applyDeadband(double value, double deadband)`. Use `Math.abs(value)` (no import needed), wrap the `if` condition in parentheses `( )`, and wrap the block in braces `{ }`.',
    answerCode: `static double applyDeadband(double value, double deadband) {
  if (Math.abs(value) < deadband) {
    return 0.0;
  }
  return value;
}

// Inside main:
System.out.println(applyDeadband(0.04, 0.1)); // 0.0
System.out.println(applyDeadband(0.5, 0.1));  // 0.5
System.out.println(applyDeadband(-0.3, 0.1)); // -0.3`,
    expectedOutput: `0.0
0.5
-0.3`,
    explanation: [
      'In Java, method names use `camelCase` (`applyDeadband`) instead of Python `snake_case` (`apply_deadband`).',
      'You state the return type (`double`) before the method name and a type for every parameter.',
      'Java has `Math.abs(...)` built into `java.lang` — no `import math` required.',
    ],
  },
  {
    id: 'ex-3',
    number: 3,
    title: 'Predict the Division Trap',
    badge: 'Numbers & Casting',
    prompt:
      'Java does NOT have Python’s `//` operator — plain `/` does integer division whenever both sides are `int`! Predict what each of these four Java lines prints BEFORE revealing the answer key.',
    starterLabel: 'Java lines to predict',
    starterLang: 'java',
    starterCode: `System.out.println(7 / 2);
System.out.println(7 / 2.0);
System.out.println((int) 3.9);
System.out.println(10 / 4 * 2.0);`,
    hint: 'Watch line 4 carefully! Java evaluates `*` and `/` left to right, so `10 / 4` happens FIRST with two ints before `* 2.0` ever sees it.',
    predictionInputs: [
      { expr: '7 / 2', answer: '3' },
      { expr: '7 / 2.0', answer: '3.5' },
      { expr: '(int) 3.9', answer: '3' },
      { expr: '10 / 4 * 2.0', answer: '4.0' },
    ],
    answerCode: `System.out.println(7 / 2);        // 3
System.out.println(7 / 2.0);      // 3.5
System.out.println((int) 3.9);    // 3
System.out.println(10 / 4 * 2.0); // 4.0`,
    expectedOutput: `3
3.5
3
4.0`,
    explanation: [
      '`7 / 2` has two `int`s, so Java drops the `.5` and gives `3` (like Python `7 // 2`).',
      '`7 / 2.0` has a `double` on the right, so Java promotes `7` to `7.0` and gives `3.5`.',
      '`(int) 3.9` casts by chopping off decimals (truncating toward zero), NOT rounding — so `3`.',
      '`10 / 4 * 2.0` evaluates left-to-right: `10 / 4` is integer `2`, THEN `2 * 2.0` is `4.0` (not `5.0`!).',
    ],
  },
];

export const LESSON_1_CODE = {
  helloJava: `public class Hello {
  static double half(double x) {
    return x / 2;
  }

  public static void main(String[] args) {
    int count = 3;
    System.out.println("count is " + count);
    System.out.println(half(5));
  }
}`,
  helloPy: `def half(x):
    return x / 2

count = 3
print("count is", count)
print(half(5))`,
  day50PaddlePy: `class Paddle(Turtle):
    STEP = 20

    def __init__(self, start_x):
        super().__init__()
        self.goto(start_x, 0)

    def up(self):
        self.goto(self.xcor(), self.ycor() + self.STEP)`,
  day50PaddleJava: `static class Paddle extends Shape {
  public static final int kStep = 20;

  public Paddle(int startX) {
    super(startX, 0);
  }

  public void up() {
    goTo(x, y + kStep);
  }
}`,
  capstoneDriveSubsystem: `public class DriveSubsystem extends SubsystemBase {
  private final PWMSparkMax m_leftMotor = new PWMSparkMax(DriveConstants.kLeftMotorPort);
  private final PWMSparkMax m_rightMotor = new PWMSparkMax(DriveConstants.kRightMotorPort);
  private final DifferentialDrive m_drive = new DifferentialDrive(m_leftMotor, m_rightMotor);

  public DriveSubsystem() {
    // The right side is mounted mirrored, so flip it so "forward" is forward on both sides.
    m_rightMotor.setInverted(true);
  }

  public void tankDrive(double left, double right) {
    m_drive.tankDrive(left, right);
  }

  public void creep() {
    m_drive.tankDrive(0.3, 0.3);
  }
}`,
  capstoneRobotContainer: `public class RobotContainer {
  private final DriveSubsystem m_drive = new DriveSubsystem();

  private final CommandXboxController m_driverController =
      new CommandXboxController(OperatorConstants.kDriverControllerPort);

  public RobotContainer() {
    configureBindings();
  }

  private void configureBindings() {
    // Runs every 20 ms whenever nothing else is using the drivetrain.
    // Pushing a stick forward gives a negative Y value, so we flip the sign.
    m_drive.setDefaultCommand(
        m_drive.run(
            () -> m_drive.tankDrive(-m_driverController.getLeftY(), -m_driverController.getRightY())));

    // Hold A to creep forward slowly (method reference). Release and the default command returns.
    m_driverController.a().whileTrue(m_drive.run(m_drive::creep));
  }
}`,
};

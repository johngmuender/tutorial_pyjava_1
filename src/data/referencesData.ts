export interface WpilibReference {
  title: string;
  url: string;
  category: string;
  summary: string;
  relatedIds: string[];
}

export const WPILIB_REFERENCES: WpilibReference[] = [
  {
    title: 'Structuring a Command-Based Robot Project',
    url: 'https://docs.wpilib.org/en/stable/docs/software/commandbased/structuring-command-based-project.html',
    category: 'Architecture & Constants',
    summary:
      'How an FRC Java project splits code across Main.java, Robot.java, RobotContainer.java, Constants.java, subsystems/, and commands/.',
    relatedIds: ['frc-layout', 'frc-constants'],
  },
  {
    title: 'WPILib Subsystems (SubsystemBase & run)',
    url: 'https://docs.wpilib.org/en/stable/docs/software/commandbased/subsystems.html',
    category: 'Subsystems',
    summary:
      'Building DriveSubsystem by extending SubsystemBase and using subsystem.run(Runnable) to create commands that require the subsystem.',
    relatedIds: ['frc-subsystem'],
  },
  {
    title: 'WPILib Drive Classes (DifferentialDrive & tankDrive)',
    url: 'https://docs.wpilib.org/en/stable/docs/software/hardware-apis/motors/wpi-drive-classes.html',
    category: 'Drivetrain',
    summary:
      'How DifferentialDrive.tankDrive(left, right) works: -1.0 to 1.0 speeds, default input squaring, 0.02 deadband, and inverting one side.',
    relatedIds: ['frc-tank'],
  },
  {
    title: 'Binding Commands to Triggers (CommandXboxController)',
    url: 'https://docs.wpilib.org/en/stable/docs/software/commandbased/binding-commands-to-triggers.html',
    category: 'Controllers & Triggers',
    summary:
      'Setting default commands with DoubleSupplier lambdas and binding buttons with triggers like a().whileTrue(...) and onTrue(...).',
    relatedIds: ['frc-container', 'frc-button'],
  },
  {
    title: 'GradleRIO Tasks (./gradlew build & deploy)',
    url: 'https://docs.wpilib.org/en/stable/docs/software/advanced-gradlerio/gradlew-tasks.html',
    category: 'Build & Deploy',
    summary:
      'Compiling Java robot code locally with ./gradlew build and deploying to a roboRIO with ./gradlew deploy.',
    relatedIds: ['run'],
  },
  {
    title: 'RobotBase Java API (RobotBase.startRobot)',
    url: 'https://github.wpilib.org/allwpilib/docs/release/java/edu/wpi/first/wpilibj/RobotBase.html',
    category: 'WPILib Javadoc',
    summary:
      'The official Javadoc for RobotBase.startRobot(Robot::new) — the real main() entry point inside Main.java.',
    relatedIds: ['frc-main'],
  },
];

export const REPO_BASE_URL = 'https://github.com/johngmuender/tutorial_pyjava_1';

export const ROBOT_CODE_FILES = [
  {
    path: 'robot-code/extras/Hello.java',
    role: 'Plain Java starter (Lesson 1)',
    note: 'Run with javac & java — no WPILib needed.',
  },
  {
    path: 'robot-code/src/main/java/frc/robot/bridge/PythonToJavaDemo.java',
    role: 'Plain Java Python-to-Java demo',
    note: 'Covers types, Motor class, lists, maps, lambdas, and try/catch.',
  },
  {
    path: 'robot-code/src/main/java/frc/robot/bridge/Day50Bridge.java',
    role: '100 Days of Code Day 50 bridge',
    note: 'Java versions of Pong Paddle, Snake segments, and high-score file I/O.',
  },
  {
    path: 'robot-code/src/main/java/frc/robot/bridge/Lesson1Answers.java',
    role: 'Lesson 1 Answer Key',
    note: 'Runnable Java solutions for Exercises 1, 2, and 3.',
  },
  {
    path: 'robot-code/src/main/java/frc/robot/Constants.java',
    role: 'FRC Constants',
    note: 'Controller port (0) and left/right PWM motor ports (0, 1).',
  },
  {
    path: 'robot-code/src/main/java/frc/robot/subsystems/DriveSubsystem.java',
    role: 'Capstone Tank-Drive Subsystem',
    note: 'PWMSparkMax + DifferentialDrive.tankDrive + creep().',
  },
  {
    path: 'robot-code/src/main/java/frc/robot/RobotContainer.java',
    role: 'Capstone Controller & Bindings',
    note: 'CommandXboxController default tank-drive command + A-button creep.',
  },
  {
    path: 'robot-code/src/main/java/frc/robot/DriveAlternatives.java',
    role: 'Commands.run Alternative',
    note: 'Shows Commands.run(...) alongside subsystem.run(...).',
  },
];

import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  CheckCircle2,
  Code2,
  Copy,
  Cpu,
  Download,
  Eye,
  EyeOff,
  HelpCircle,
  Lightbulb,
  Lock,
  Rocket,
  Terminal,
} from 'lucide-react';
import {
  LEARNING_PATH,
  LESSON_1_CODE,
  LESSON_1_EXERCISES,
  LessonExercise,
} from '../data/lessonsData';
import { REPO_BASE_URL } from '../data/referencesData';
import { highlightCode, renderInlineCode } from '../utils/syntaxHighlight';
import { RouteKey } from './Navbar';

interface LessonsPageProps {
  mode: 'path' | 'lesson1';
  onNavigate: (route: RouteKey) => void;
}

const ExerciseCard: React.FC<{ exercise: LessonExercise }> = ({ exercise }) => {
  const [showHint, setShowHint] = useState(false);
  const [showAnswer, setShowAnswer] = useState(false);
  const [copied, setCopied] = useState(false);
  const [predictions, setPredictions] = useState<Record<number, string>>({});

  const handleCopyAnswer = async () => {
    try {
      await navigator.clipboard.writeText(exercise.answerCode);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1500);
    } catch {
      // Ignore if clipboard unavailable
    }
  };

  return (
    <article className="exercise-card" data-exercise-id={exercise.id}>
      <div className="exercise-head">
        <div className="exercise-badges">
          <span className="exercise-num">EXERCISE {exercise.number}</span>
          <span className="exercise-topic-pill">{exercise.badge}</span>
        </div>
        {showAnswer && (
          <span className="explored-chip">
            <CheckCircle2 size={13} />
            <span>Answer Key Open</span>
          </span>
        )}
      </div>

      <h3>{exercise.title}</h3>
      <p className="exercise-prompt">{renderInlineCode(exercise.prompt)}</p>

      <div className="lesson-code-box">
        <div className="code-pane-bar">
          <span className={`phase-badge ${exercise.starterLang === 'python' ? 'phase-py' : 'phase-java'}`}>
            {exercise.starterLabel}
          </span>
        </div>
        <pre className="code-pre">
          <code>{highlightCode(exercise.starterCode, exercise.starterLang)}</code>
        </pre>
      </div>

      {/* Interactive self-prediction grid for Exercise 3 */}
      {exercise.predictionInputs && (
        <div className="predict-grid">
          {exercise.predictionInputs.map((item, idx) => {
            const val = (predictions[idx] ?? '').trim();
            const hasVal = val.length > 0;
            const isCorrect = val === item.answer;
            return (
              <label key={item.expr} className="predict-item">
                <code className="predict-expr">{item.expr}</code>
                <div className="predict-input-wrap">
                  <input
                    type="text"
                    placeholder="Your guess..."
                    value={predictions[idx] ?? ''}
                    onChange={(e) =>
                      setPredictions((prev) => ({ ...prev, [idx]: e.target.value }))
                    }
                    className={
                      showAnswer && hasVal ? (isCorrect ? 'is-right' : 'is-wrong') : ''
                    }
                  />
                  {showAnswer && (
                    <span className={`predict-badge ${isCorrect ? 'is-right' : 'is-info'}`}>
                      = {item.answer}
                    </span>
                  )}
                </div>
              </label>
            );
          })}
        </div>
      )}

      <div className="exercise-actions">
        <button
          type="button"
          className="btn-ghost"
          onClick={() => setShowHint((h) => !h)}
        >
          <Lightbulb size={15} />
          <span>{showHint ? 'Hide Hint' : 'Need a Hint?'}</span>
        </button>

        <button
          type="button"
          className={showAnswer ? 'btn-secondary' : 'btn-primary'}
          onClick={() => setShowAnswer((a) => !a)}
          data-testid={`reveal-${exercise.id}`}
        >
          {showAnswer ? <EyeOff size={15} /> : <Eye size={15} />}
          <span>{showAnswer ? 'Hide Answer Key' : 'Reveal Answer Key'}</span>
        </button>
      </div>

      {showHint && (
        <div className="hint-callout">
          <HelpCircle size={16} />
          <p>{renderInlineCode(exercise.hint)}</p>
        </div>
      )}

      {showAnswer && (
        <div className="answer-panel">
          <div className="answer-panel-head">
            <span className="phase-badge phase-java">JAVA 17 SOLUTION (Lesson1Answers.java)</span>
            <button type="button" className="copy-pill" onClick={handleCopyAnswer}>
              {copied ? <Check size={13} /> : <Copy size={13} />}
              <span>{copied ? 'Copied' : 'Copy'}</span>
            </button>
          </div>

          <pre className="code-pre">
            <code>{highlightCode(exercise.answerCode, 'java')}</code>
          </pre>

          <div className="output-strip">
            <span className="output-label">
              <Terminal size={13} /> Output
            </span>
            <pre>{exercise.expectedOutput}</pre>
          </div>

          <ul className="answer-notes">
            {exercise.explanation.map((line, i) => (
              <li key={i}>{renderInlineCode(line)}</li>
            ))}
          </ul>
        </div>
      )}
    </article>
  );
};

export const LessonsPage: React.FC<LessonsPageProps> = ({ mode, onNavigate }) => {
  if (mode === 'path') {
    return (
      <div className="page-enter">
        <section className="page-header-band">
          <div className="container">
            <span className="section-eyebrow">6-LESSON FRC LEARNING PATH</span>
            <h1>From Day 50 Python to Command-Based Tank Drive</h1>
            <p>
              Six focused lessons take you from your first Java <code className="inline-code">main</code> method all
              the way to a real, compilable <strong>WPILib 2026.2.1</strong> robot project with{' '}
              <code className="inline-code">DriveSubsystem</code> and{' '}
              <code className="inline-code">CommandXboxController</code>.
            </p>
          </div>
        </section>

        <section className="section-block">
          <div className="container">
            <div className="lesson-path-list">
              {LEARNING_PATH.map((lesson) => (
                <article
                  key={lesson.number}
                  className={`path-card ${lesson.status === 'live' ? 'is-live' : 'is-soon'}`}
                >
                  <div className="path-card-rail">
                    <div className="path-number">{lesson.number}</div>
                    {lesson.number < LEARNING_PATH.length && <div className="path-line" />}
                  </div>

                  <div className="path-card-body">
                    <div className="path-card-top">
                      <span className="bridge-tag">{lesson.pythonBridge}</span>
                      {lesson.status === 'live' ? (
                        <span className="status-live-pill">
                          <Rocket size={12} /> Full Lesson + 3 Exercises
                        </span>
                      ) : (
                        <span className="status-soon-pill">
                          <Lock size={12} /> Coming Soon
                        </span>
                      )}
                    </div>

                    <h2>
                      Lesson {lesson.number}: {lesson.title}
                    </h2>
                    <p className="path-summary">{lesson.summary}</p>

                    <div className="skill-chips">
                      {lesson.skills.map((skill) => (
                        <span key={skill} className="skill-chip">
                          {skill}
                        </span>
                      ))}
                    </div>

                    {lesson.status === 'live' && (
                      <div className="path-card-cta">
                        <button
                          type="button"
                          className="btn-primary"
                          onClick={() => onNavigate('lesson1')}
                        >
                          <BookOpen size={16} />
                          <span>Open Lesson 1</span>
                          <ArrowRight size={16} />
                        </button>
                        <button
                          type="button"
                          className="btn-ghost"
                          onClick={() => onNavigate('cheatsheet')}
                        >
                          <Code2 size={16} />
                          <span>Practice in Cheat Sheet</span>
                        </button>
                      </div>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      </div>
    );
  }

  // FULL LESSON 1 VIEW
  return (
    <div className="page-enter">
      <section className="page-header-band lesson-header-band">
        <div className="container">
          <button
            type="button"
            className="back-breadcrumb"
            onClick={() => onNavigate('lessons')}
          >
            <ArrowLeft size={15} />
            <span>All 6 Lessons</span>
          </button>

          <div className="lesson-hero-badges">
            <span className="lesson-num-pill">LESSON 1 OF 6</span>
            <span className="status-live-pill">
              <Rocket size={12} /> Interactive + Answer Key
            </span>
          </div>

          <h1>From Python Scripts to Your First Java Program</h1>
          <p>
            You already know how to build Snake, Pong, and Tkinter apps in Python. In Lesson 1, you&apos;ll translate
            your core instincts — variables, functions, division, and running code — into <strong>Java 17</strong>{' '}
            using real runnable files from <code className="inline-code">/robot-code</code>.
          </p>
        </div>
      </section>

      <section className="section-block">
        <div className="container lesson-layout">
          <div className="lesson-main">
            {/* Step 1: Hello.java */}
            <div className="lesson-section-card">
              <span className="step-kicker">PART 1 · STRUCTURE</span>
              <h2>1. Why Java Wraps Everything in a Class</h2>
              <p>
                In Python, you open a <code className="inline-code">.py</code> file and immediately start writing
                lines. In Java, every piece of code lives inside a <code className="inline-code">class</code> whose
                name matches the filename (<code className="inline-code">Hello.java</code> →{' '}
                <code className="inline-code">public class Hello</code>), and execution begins inside{' '}
                <code className="inline-code">public static void main(String[] args)</code>. Look at{' '}
                <code className="inline-code">robot-code/extras/Hello.java</code> side-by-side with Python:
              </p>

              <div className="sbs-grid lesson-sbs">
                <div className="code-pane pane-py">
                  <div className="code-pane-bar">
                    <span className="phase-badge phase-py">PYTHON</span>
                  </div>
                  <pre className="code-pre">
                    <code>{highlightCode(LESSON_1_CODE.helloPy, 'python')}</code>
                  </pre>
                </div>

                <div className="code-pane pane-java">
                  <div className="code-pane-bar">
                    <span className="phase-badge phase-java">robot-code/extras/Hello.java</span>
                  </div>
                  <pre className="code-pre">
                    <code>{highlightCode(LESSON_1_CODE.helloJava, 'java')}</code>
                  </pre>
                </div>
              </div>

              <div className="key-takeaways">
                <div>
                  <strong>
                    Curly braces <code className="inline-code">{'{ }'}</code>
                  </strong>{' '}
                  replace indentation to mark blocks (though good indentation still makes your code readable!).
                </div>
                <div>
                  <strong>
                    Semicolons <code className="inline-code">;</code>
                  </strong>{' '}
                  end every statement. Forgetting one is the #1 compiler error you&apos;ll see in your first week — and
                  the compiler tells you the exact line!
                </div>
                <div>
                  <strong>Compile, then run:</strong> run <code className="inline-code">javac Hello.java</code> then{' '}
                  <code className="inline-code">java Hello</code> (in FRC projects, Gradle runs the compiler for you
                  with <code className="inline-code">./gradlew build</code>).
                </div>
              </div>
            </div>

            {/* Step 2: Static Types & Division */}
            <div className="lesson-section-card">
              <span className="step-kicker">PART 2 · TYPES &amp; NUMBERS</span>
              <h2>
                2. Static Types, <code className="inline-code">final</code> Constants &amp; the Division Trap
              </h2>
              <p>
                In Python, a variable is a sticky note you can move to any value. In Java, a variable is a{' '}
                <strong>labeled box</strong>: once you declare{' '}
                <code className="inline-code">double speed = 0.75;</code>, it holds a{' '}
                <code className="inline-code">double</code> forever. That sounds strict at first, until it saves your
                robot from crashing mid-match because someone typed a motor speed as{' '}
                <code className="inline-code">&quot;fast&quot;</code> instead of{' '}
                <code className="inline-code">0.8</code>.
              </p>

              <div className="type-table-wrap">
                <table className="type-table">
                  <thead>
                    <tr>
                      <th>Python</th>
                      <th>Java 17</th>
                      <th>Watch Out For</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><code>count = 3</code></td>
                      <td><code>int count = 3;</code></td>
                      <td>Whole numbers up to ~2.14 billion (use <code>long</code> for bigger).</td>
                    </tr>
                    <tr>
                      <td><code>speed = 0.75</code></td>
                      <td><code>double speed = 0.75;</code></td>
                      <td>Standard decimal type for motor speeds, angles, and timers.</td>
                    </tr>
                    <tr>
                      <td><code>enabled = True</code></td>
                      <td><code>boolean enabled = true;</code></td>
                      <td>Lowercase <code>true</code> / <code>false</code> — no truthiness for ints or lists!</td>
                    </tr>
                    <tr>
                      <td><code>name = &quot;left&quot;</code></td>
                      <td><code>String name = &quot;left&quot;;</code></td>
                      <td>Capital <code>S</code>, double quotes only, compare with <code>.equals()</code>.</td>
                    </tr>
                    <tr>
                      <td><code>MAX_MOTORS = 6</code></td>
                      <td><code>final int kMaxMotors = 6;</code></td>
                      <td><code>final</code> locks the value; WPILib names constants with a leading <code>k</code>.</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="callout-warn">
                <strong>The Classic Division Trap:</strong> Java has NO <code className="inline-code">//</code>{' '}
                operator. When both sides of <code className="inline-code">/</code> are{' '}
                <code className="inline-code">int</code>, Java drops the remainder automatically:{' '}
                <code className="inline-code">7 / 2</code> evaluates to <code className="inline-code">3</code>, NOT{' '}
                <code className="inline-code">3.5</code>! Make at least one side a{' '}
                <code className="inline-code">double</code> (<code className="inline-code">7 / 2.0</code>) whenever you
                want decimals, and use <code className="inline-code">(int) 3.9</code> to chop decimals off
                deliberately.
              </div>
            </div>

            {/* Step 3: Day 50 Bridge */}
            <div className="lesson-section-card">
              <span className="step-kicker">PART 3 · DAY 50 PYTHON BRIDGE</span>
              <h2>
                3. Your Pong <code className="inline-code">Paddle</code> Already Looks Like Java
              </h2>
              <p>
                Remember building Pong in 100 Days of Code? Inside{' '}
                <code className="inline-code">robot-code/src/main/java/frc/robot/bridge/Day50Bridge.java</code>, we
                ported <code className="inline-code">Paddle</code>, <code className="inline-code">Snake</code>, and
                high-score file loading straight into Java so you can see how familiar it really is:
              </p>

              <div className="sbs-grid lesson-sbs">
                <div className="code-pane pane-py">
                  <div className="code-pane-bar">
                    <span className="phase-badge phase-py">DAY 22 PONG (PYTHON)</span>
                  </div>
                  <pre className="code-pre">
                    <code>{highlightCode(LESSON_1_CODE.day50PaddlePy, 'python')}</code>
                  </pre>
                </div>

                <div className="code-pane pane-java">
                  <div className="code-pane-bar">
                    <span className="phase-badge phase-java">Day50Bridge.java (JAVA 17)</span>
                  </div>
                  <pre className="code-pre">
                    <code>{highlightCode(LESSON_1_CODE.day50PaddleJava, 'java')}</code>
                  </pre>
                </div>
              </div>
            </div>

            {/* 3 EXERCISES */}
            <div className="exercises-block" id="lesson-1-exercises">
              <div className="section-head">
                <span className="section-eyebrow">HANDS-ON PRACTICE</span>
                <h2>3 Lesson 1 Exercises (With Reveal-able Answer Key)</h2>
                <p>
                  Try each exercise on paper or inside <code className="inline-code">/robot-code</code>, check a hint
                  if you want a nudge, then reveal the exact runnable solution from{' '}
                  <code className="inline-code">Lesson1Answers.java</code>.
                </p>
              </div>

              <div className="exercises-stack">
                {LESSON_1_EXERCISES.map((ex) => (
                  <ExerciseCard key={ex.id} exercise={ex} />
                ))}
              </div>
            </div>

            {/* Capstone Sneak Peek */}
            <div className="lesson-section-card capstone-peek">
              <span className="step-kicker">WHERE THIS LEADS · LESSON 6 CAPSTONE</span>
              <h2>
                <Cpu size={20} className="accent-java" /> Sneak Peek: Real FRC Tank-Drive Code
              </h2>
              <p>
                By Lesson 6, these exact Java building blocks power the real WPILib 2026.2.1 drivetrain in{' '}
                <code className="inline-code">/robot-code</code>. Notice you can already read almost every line:{' '}
                <code className="inline-code">private final</code> fields, constructors,{' '}
                <code className="inline-code">void</code> methods, <code className="inline-code">double</code>{' '}
                parameters, and lambdas!
              </p>

              <div className="sbs-grid lesson-sbs">
                <div className="code-pane pane-java">
                  <div className="code-pane-bar">
                    <span className="phase-badge phase-java">DriveSubsystem.java</span>
                  </div>
                  <pre className="code-pre">
                    <code>{highlightCode(LESSON_1_CODE.capstoneDriveSubsystem, 'java')}</code>
                  </pre>
                </div>

                <div className="code-pane pane-java">
                  <div className="code-pane-bar">
                    <span className="phase-badge phase-java">RobotContainer.java</span>
                  </div>
                  <pre className="code-pre">
                    <code>{highlightCode(LESSON_1_CODE.capstoneRobotContainer, 'java')}</code>
                  </pre>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT SIDEBAR */}
          <aside className="lesson-sidebar">
            <div className="sidebar-card">
              <h3>Run Lesson 1 Locally</h3>
              <p>
                Download <code className="inline-code">/robot-code</code> and run the plain Java demos with JDK 17 — no
                robot required:
              </p>
              <pre className="cmd-block">
                <code>{`cd robot-code/extras
javac Hello.java && java Hello

# Run Lesson 1 answer key:
cd ../src/main/java
javac frc/robot/bridge/Lesson1Answers.java
java frc.robot.bridge.Lesson1Answers`}</code>
              </pre>
              <div className="sidebar-actions">
                <a href="./downloads/robot-code.zip" download="robot-code.zip" className="btn-primary btn-sm">
                  <Download size={15} />
                  <span>Download robot-code.zip</span>
                </a>
                <a
                  href={`${REPO_BASE_URL}/tree/main/robot-code`}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-ghost btn-sm"
                >
                  <span>Browse /robot-code on GitHub</span>
                </a>
              </div>
            </div>

            <div className="sidebar-card">
              <h3>Up Next in the Path</h3>
              <ul className="upcoming-list">
                {LEARNING_PATH.slice(1).map((l) => (
                  <li key={l.number}>
                    <span className="upcoming-num">L{l.number}</span>
                    <div>
                      <strong>{l.title}</strong>
                      <span>Coming soon</span>
                    </div>
                  </li>
                ))}
              </ul>
              <button
                type="button"
                className="btn-secondary btn-sm full-width"
                onClick={() => onNavigate('lessons')}
              >
                <span>View Full 6-Lesson Summaries</span>
              </button>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
};

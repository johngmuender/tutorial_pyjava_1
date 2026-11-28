import React from 'react';
import {
  ArrowRight,
  BookOpen,
  Code2,
  Cpu,
  Download,
  FileCode2,
  Layers,
  Lock,
  Rocket,
  ShieldCheck,
  Sparkles,
  Terminal,
  Wrench,
} from 'lucide-react';
import { LEARNING_PATH } from '../data/lessonsData';
import { RouteKey } from './Navbar';
import { RobotTankDemo } from './RobotTankDemo';

interface LandingPageProps {
  onNavigate: (route: RouteKey) => void;
  onJumpToFrc: () => void;
}

const DAY50_BRIDGES = [
  {
    py: 'Snake & Pong Turtle classes',
    java: 'DriveSubsystem extends SubsystemBase',
    desc: 'You already know __init__, self, and inheritance. Java just spells them constructors, this, and extends.',
    icon: <Cpu size={18} />,
    accent: 'cyan',
  },
  {
    py: 'Tkinter button callbacks',
    java: 'a().whileTrue(m_drive.run(...))',
    desc: 'Passing a function to run later when a button is pressed? In FRC Java, that’s a () -> lambda or method reference!',
    icon: <Sparkles size={18} />,
    accent: 'amber',
  },
  {
    py: 'High-score with open() + try/except',
    java: 'try (BufferedReader ...) catch (IOException e)',
    desc: 'Safe file reading and error handling carry straight over — Java just checks risky code at compile time.',
    icon: <FileCode2 size={18} />,
    accent: 'emerald',
  },
  {
    py: 'Python lists, dicts & functions',
    java: 'ArrayList<T>, HashMap<K,V> & static methods',
    desc: 'Same data structures and problem-solving superpowers, now with type labels that catch typos before match time.',
    icon: <Layers size={18} />,
    accent: 'violet',
  },
];

export const LandingPage: React.FC<LandingPageProps> = ({ onNavigate, onJumpToFrc }) => {
  return (
    <div className="page-enter">
      {/* HERO */}
      <section className="hero-section">
        <div className="container hero-grid">
          <div className="hero-copy">
            <div className="hero-kicker">
              <span className="kicker-dot" />
              <span>PAST DAY 50 OF PYTHON? WELCOME TO FRC JAVA</span>
            </div>

            <h1 className="hero-title">
              You already code <span className="text-py">Python</span>.
              <br />
              Let&apos;s make a robot move in <span className="text-java">Java</span>.
            </h1>

            <p className="hero-subtitle">
              Built for 12–14 year olds who already crushed Snake, Pong, OOP, file I/O, Tkinter, and APIs in Python
              and are stepping into <strong>FIRST Robotics Competition (FRC)</strong> code with{' '}
              <strong>WPILib 2026.2.1</strong>. Watch 85+ real Python snippets morph line-by-line into Java, then
              build a real tank-drive robot.
            </p>

            <div className="hero-cta-row">
              <button
                type="button"
                className="btn-primary btn-lg"
                onClick={() => onNavigate('cheatsheet')}
              >
                <Code2 size={18} />
                <span>Interactive Cheat Sheet</span>
                <ArrowRight size={17} />
              </button>

              <button
                type="button"
                className="btn-secondary btn-lg"
                onClick={() => onNavigate('lesson1')}
              >
                <BookOpen size={18} />
                <span>Start Lesson 1</span>
              </button>

              <a
                href="./downloads/robot-code.zip"
                download="robot-code.zip"
                className="btn-ghost btn-lg"
              >
                <Download size={17} />
                <span>Robot Code (.zip)</span>
              </a>
            </div>

            <div className="hero-trust-strip">
              <span>
                <ShieldCheck size={15} /> Zero sign-ins or trackers
              </span>
              <span>
                <Terminal size={15} /> Real WPILib 2026.2.1 (Java 17)
              </span>
              <span>
                <Wrench size={15} /> Verified with ./gradlew build
              </span>
            </div>
          </div>

          <div className="hero-visual">
            <RobotTankDemo />
          </div>
        </div>
      </section>

      {/* STATS BAND */}
      <section className="stats-band">
        <div className="container stats-grid">
          <button type="button" className="stat-card" onClick={() => onNavigate('cheatsheet')}>
            <span className="stat-num accent-py">86</span>
            <span className="stat-label">Animated Morph Snippets</span>
            <span className="stat-sub">Hello World + 85 Python → Java mappings</span>
          </button>

          <button type="button" className="stat-card" onClick={() => onNavigate('lessons')}>
            <span className="stat-num accent-java">6</span>
            <span className="stat-label">Step-by-Step Lessons</span>
            <span className="stat-sub">From Hello.java to command-based tank drive</span>
          </button>

          <button type="button" className="stat-card" onClick={onJumpToFrc}>
            <span className="stat-num accent-emerald">7</span>
            <span className="stat-label">WPILib FRC Patterns</span>
            <span className="stat-sub">PWMSparkMax, DifferentialDrive & triggers</span>
          </button>

          <button type="button" className="stat-card" onClick={() => onNavigate('references')}>
            <span className="stat-num accent-violet">2026.2.1</span>
            <span className="stat-label">WPILib Target</span>
            <span className="stat-sub">Official docs + downloadable Gradle project</span>
          </button>
        </div>
      </section>

      {/* DAY 50 BRIDGE SECTION */}
      <section className="section-block">
        <div className="container">
          <div className="section-head">
            <span className="section-eyebrow">YOU ARE NOT STARTING FROM ZERO</span>
            <h2>Your Python skills already unlock FRC robot code</h2>
            <p>
              Everything you built in 100 Days of Code maps directly to Java 17 and WPILib. You already think like a
              programmer — now you just add static types, braces, and robot hardware.
            </p>
          </div>

          <div className="bridge-grid">
            {DAY50_BRIDGES.map((item) => (
              <div key={item.py} className={`bridge-card accent-border-${item.accent}`}>
                <div className={`bridge-icon icon-${item.accent}`}>{item.icon}</div>
                <div className="bridge-mapping">
                  <span className="bridge-py">{item.py}</span>
                  <span className="bridge-arrow">→</span>
                  <code className="bridge-java">{item.java}</code>
                </div>
                <p>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6-LESSON PREVIEW */}
      <section className="section-block section-tinted">
        <div className="container">
          <div className="section-head-row">
            <div>
              <span className="section-eyebrow">THE 6-LESSON PIT ROADMAP</span>
              <h2>From print(&quot;Hello, World!&quot;) to Tank Drive</h2>
            </div>
            <button type="button" className="btn-secondary" onClick={() => onNavigate('lessons')}>
              <span>Explore Learning Path</span>
              <ArrowRight size={16} />
            </button>
          </div>

          <div className="roadmap-preview-grid">
            {LEARNING_PATH.map((lesson) => (
              <div
                key={lesson.number}
                className={`roadmap-mini-card ${lesson.status === 'live' ? 'is-live' : 'is-soon'}`}
              >
                <div className="roadmap-mini-top">
                  <span className="lesson-num-pill">LESSON {lesson.number}</span>
                  {lesson.status === 'live' ? (
                    <span className="status-live-pill">
                      <Rocket size={12} /> Ready Now
                    </span>
                  ) : (
                    <span className="status-soon-pill">
                      <Lock size={12} /> Coming Soon
                    </span>
                  )}
                </div>
                <h3>{lesson.title}</h3>
                <p>{lesson.subtitle}</p>
                {lesson.status === 'live' && (
                  <button
                    type="button"
                    className="mini-launch-link"
                    onClick={() => onNavigate('lesson1')}
                  >
                    <span>Start Lesson 1 + 3 Exercises</span>
                    <ArrowRight size={14} />
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

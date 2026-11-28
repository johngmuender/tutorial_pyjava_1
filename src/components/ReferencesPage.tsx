import React from 'react';
import {
  AlertTriangle,
  ArrowRight,
  BookMarked,
  Download,
  ExternalLink,
  FolderGit2,
  Terminal,
  Wrench,
} from 'lucide-react';
import {
  REPO_BASE_URL,
  ROBOT_CODE_FILES,
  WPILIB_REFERENCES,
} from '../data/referencesData';

interface ReferencesPageProps {
  onJumpToFrc: () => void;
}

export const ReferencesPage: React.FC<ReferencesPageProps> = ({ onJumpToFrc }) => {
  return (
    <div className="page-enter">
      <section className="page-header-band">
        <div className="container">
          <span className="section-eyebrow">OFFICIAL WPILIB 2026.2.1 DOCS &amp; STARTER PROJECT</span>
          <h1>References &amp; Downloadable Robot Code</h1>
          <p>
            Every FRC API on this site is verified against the official WPILib 2026.2.1 documentation and compiled
            inside the included GradleRIO project.
          </p>
        </div>
      </section>

      <section className="section-block">
        <div className="container">
          {/* CRITICAL WPILIB 2026.2.1 VERSION NOTICE */}
          <div className="version-banner" role="note">
            <div className="version-banner-icon">
              <AlertTriangle size={22} />
            </div>
            <div>
              <h2>Target Version: WPILib 2026.2.1 (Java 17 · Commands v2)</h2>
              <p>
                All robot code and FRC cheat-sheet entries on this site target <strong>WPILib 2026.2.1</strong> using
                the Commands v2 style (<code className="inline-code">SubsystemBase</code>,{' '}
                <code className="inline-code">subsystem.run(...)</code>,{' '}
                <code className="inline-code">CommandXboxController</code>).{' '}
                <strong>WPILib 2027 is still in alpha and uses a different command style</strong>, so stick with
                WPILib 2026.2.1 when following these lessons and building{' '}
                <code className="inline-code">/robot-code</code>.
              </p>
              <p className="version-subnote">
                Note: The Python side of the FRC cheat-sheet entries is illustrative RobotPy-style only. Always verify
                your team&apos;s real PWM/CAN port numbers and motor inversions before deploying to hardware!
              </p>
            </div>
          </div>

          {/* OFFICIAL DOCS GRID */}
          <div className="section-head-row refs-head">
            <div>
              <span className="section-eyebrow">CITED IN THE CHEAT SHEET</span>
              <h2>Official WPILib Documentation</h2>
            </div>
            <button type="button" className="btn-secondary" onClick={onJumpToFrc}>
              <span>View FRC Entries in Cheat Sheet</span>
              <ArrowRight size={16} />
            </button>
          </div>

          <div className="refs-grid">
            {WPILIB_REFERENCES.map((ref) => (
              <a
                key={ref.url}
                href={ref.url}
                target="_blank"
                rel="noreferrer"
                className="ref-card"
              >
                <div className="ref-card-top">
                  <span className="ref-category">
                    <BookMarked size={13} />
                    {ref.category}
                  </span>
                  <ExternalLink size={15} className="ref-ext" />
                </div>
                <h3>{ref.title}</h3>
                <p>{ref.summary}</p>
                <span className="ref-url mono">{ref.url.replace('https://', '')}</span>
              </a>
            ))}
          </div>

          {/* DOWNLOADABLE /robot-code PROJECT */}
          <div className="robot-code-panel">
            <div className="robot-code-head">
              <div>
                <span className="section-eyebrow">INCLUDED IN THIS REPO</span>
                <h2>
                  <FolderGit2 size={22} className="accent-py" /> The{' '}
                  <code className="inline-code">/robot-code</code> WPILib 2026.2.1 Project
                </h2>
                <p>
                  Includes the full GradleRIO tank-drive project (<code className="inline-code">DriveSubsystem</code>,{' '}
                  <code className="inline-code">RobotContainer</code>, <code className="inline-code">Constants</code>,{' '}
                  <code className="inline-code">DriveAlternatives</code>) plus the plain-Java Day-50 bridge demos (
                  <code className="inline-code">Hello.java</code>,{' '}
                  <code className="inline-code">PythonToJavaDemo.java</code>,{' '}
                  <code className="inline-code">Day50Bridge.java</code>,{' '}
                  <code className="inline-code">Lesson1Answers.java</code>). Pre-verified with{' '}
                  <code className="inline-code">./gradlew build</code>.
                </p>
              </div>
              <div className="robot-code-cta">
                <a href="./downloads/robot-code.zip" download="robot-code.zip" className="btn-primary">
                  <Download size={17} />
                  <span>Download robot-code.zip</span>
                </a>
                <a
                  href={`${REPO_BASE_URL}/tree/main/robot-code`}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-secondary"
                >
                  <span>Browse on GitHub</span>
                  <ExternalLink size={15} />
                </a>
              </div>
            </div>

            <div className="robot-files-grid">
              {ROBOT_CODE_FILES.map((file) => (
                <a
                  key={file.path}
                  href={`${REPO_BASE_URL}/blob/main/${file.path}`}
                  target="_blank"
                  rel="noreferrer"
                  className="robot-file-card"
                >
                  <div className="robot-file-role">{file.role}</div>
                  <code className="robot-file-path">{file.path}</code>
                  <p>{file.note}</p>
                </a>
              ))}
            </div>

            <div className="build-commands-box">
              <div className="build-cmd-col">
                <h4>
                  <Wrench size={15} className="accent-java" /> Build the Full WPILib Robot Project
                </h4>
                <pre className="cmd-block">
                  <code>{`cd robot-code
JAVA_HOME=<path-to-jdk17> ./gradlew build
# First build downloads WPILib 2026.2.1 dependencies`}</code>
                </pre>
              </div>

              <div className="build-cmd-col">
                <h4>
                  <Terminal size={15} className="accent-py" /> Run Plain-Java Demos (No WPILib Needed)
                </h4>
                <pre className="cmd-block">
                  <code>{`cd robot-code/src/main/java
javac frc/robot/bridge/Day50Bridge.java
java frc.robot.bridge.Day50Bridge`}</code>
                </pre>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

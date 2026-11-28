import React, { useEffect, useRef, useState } from 'react';
import { Gamepad2, RotateCcw } from 'lucide-react';

const DEADBAND = 0.02;

function applyDeadband(val: number): number {
  return Math.abs(val) < DEADBAND ? 0 : val;
}

export const RobotTankDemo: React.FC = () => {
  const [leftInput, setLeftInput] = useState(0.55);
  const [rightInput, setRightInput] = useState(0.55);
  const [pose, setPose] = useState({ x: 150, y: 112, angle: -Math.PI / 2, wheelL: 0, wheelR: 0 });
  const [creepHeld, setCreepHeld] = useState(false);
  const inputsRef = useRef({ left: leftInput, right: rightInput, creep: creepHeld });

  useEffect(() => {
    inputsRef.current = { left: leftInput, right: rightInput, creep: creepHeld };
  }, [leftInput, rightInput, creepHeld]);

  useEffect(() => {
    let rafId = 0;
    let last = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const { left, right, creep } = inputsRef.current;
      const effL = creep ? 0.3 : applyDeadband(left);
      const effR = creep ? 0.3 : applyDeadband(right);

      if (effL !== 0 || effR !== 0) {
        setPose((prev) => {
          const linear = ((effL + effR) / 2) * 85;
          const angular = ((effL - effR) / 2) * 3.1;
          const nextAngle = prev.angle + angular * dt;
          let nextX = prev.x + Math.cos(nextAngle) * linear * dt;
          let nextY = prev.y + Math.sin(nextAngle) * linear * dt;

          // Wrap softly inside the mini FRC arena bounds
          if (nextX < 28) nextX = 272;
          if (nextX > 272) nextX = 28;
          if (nextY < 26) nextY = 194;
          if (nextY > 194) nextY = 26;

          return {
            x: nextX,
            y: nextY,
            angle: nextAngle,
            wheelL: (prev.wheelL + effL * dt * 90) % 16,
            wheelR: (prev.wheelR + effR * dt * 90) % 16,
          };
        });
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const effLeft = creepHeld ? 0.3 : applyDeadband(leftInput);
  const effRight = creepHeld ? 0.3 : applyDeadband(rightInput);
  const deg = (pose.angle * 180) / Math.PI + 90;

  const setPreset = (l: number, r: number) => {
    setCreepHeld(false);
    setLeftInput(l);
    setRightInput(r);
  };

  return (
    <div className="tank-demo-card">
      <div className="tank-demo-header">
        <div className="tank-demo-title">
          <Gamepad2 size={16} className="accent-java" />
          <span>LIVE TANK-DRIVE SIM</span>
          <span className="rsl-pill">
            <span className="rsl-dot-sm" />
            RSL ON
          </span>
        </div>
        <button
          type="button"
          className="mini-ghost-btn"
          onClick={() => {
            setPreset(0, 0);
            setPose({ x: 150, y: 112, angle: -Math.PI / 2, wheelL: 0, wheelR: 0 });
          }}
          title="Recenter robot"
        >
          <RotateCcw size={13} />
          <span>Reset</span>
        </button>
      </div>

      <div className="tank-arena-wrap">
        <svg viewBox="0 0 300 220" className="tank-arena-svg" role="img" aria-label="Interactive FRC tank drive robot field">
          <defs>
            <pattern id="frc-grid" width="24" height="24" patternUnits="userSpaceOnUse">
              <path d="M 24 0 L 0 0 0 24" fill="none" stroke="currentColor" strokeOpacity="0.11" strokeWidth="1" />
            </pattern>
            <linearGradient id="bumperGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#ff6b2b" />
              <stop offset="100%" stopColor="#f59e0b" />
            </linearGradient>
          </defs>

          {/* Field surface */}
          <rect x="6" y="6" width="288" height="208" rx="14" className="arena-bg" />
          <rect x="6" y="6" width="288" height="208" rx="14" fill="url(#frc-grid)" className="arena-grid-lines" />

          {/* Alliance lines */}
          <line x1="150" y1="10" x2="150" y2="210" stroke="#22d3ee" strokeOpacity="0.24" strokeDasharray="5 5" strokeWidth="1.5" />
          <circle cx="150" cy="110" r="28" fill="none" stroke="#ff6b2b" strokeOpacity="0.22" strokeWidth="1.5" />
          <text x="18" y="24" className="arena-label">WPILib 2026.2.1 FIELD</text>
          <text x="242" y="204" className="arena-label">PWM 0 / 1</text>

          {/* FRC Robot Chassis */}
          <g transform={`translate(${pose.x.toFixed(1)}, ${pose.y.toFixed(1)}) rotate(${deg.toFixed(1)})`}>
            {/* Subtle glow */}
            <circle cx="0" cy="0" r="28" fill="#22d3ee" fillOpacity="0.09" />

            {/* Left wheels */}
            <rect x="-22" y="-17" width="6" height="13" rx="2" fill="#0f172a" stroke="#22d3ee" strokeWidth="1.4" />
            <rect x="-22" y="4" width="6" height="13" rx="2" fill="#0f172a" stroke="#22d3ee" strokeWidth="1.4" />

            {/* Right wheels */}
            <rect x="16" y="-17" width="6" height="13" rx="2" fill="#0f172a" stroke="#ff6b2b" strokeWidth="1.4" />
            <rect x="16" y="4" width="6" height="13" rx="2" fill="#0f172a" stroke="#ff6b2b" strokeWidth="1.4" />

            {/* Bumpers */}
            <rect x="-17" y="-21" width="34" height="42" rx="8" fill="url(#bumperGrad)" />
            <rect x="-13" y="-17" width="26" height="34" rx="5" fill="#0f172a" />

            {/* Direction chevron (front of robot) */}
            <polygon points="0,-14 -7,-5 7,-5" fill="#22d3ee" />

            {/* Team #9999 plate & blinking RSL */}
            <text x="0" y="7" textAnchor="middle" fill="#f8fafc" fontSize="8" fontWeight="700" fontFamily="monospace">
              9999
            </text>
            <circle cx="8" cy="12" r="3" fill="#ff6b2b" className="svg-rsl-blink" />
          </g>
        </svg>
      </div>

      {/* Tactile dual sticks */}
      <div className="tank-controls">
        <label className="stick-slider">
          <span className="stick-head">
            <span>Left Stick (-getLeftY)</span>
            <strong className="mono accent-py">{effLeft.toFixed(2)}</strong>
          </span>
          <input
            type="range"
            min={-1}
            max={1}
            step={0.05}
            value={leftInput}
            onChange={(e) => {
              setCreepHeld(false);
              setLeftInput(parseFloat(e.target.value));
            }}
          />
        </label>

        <label className="stick-slider">
          <span className="stick-head">
            <span>Right Stick (-getRightY)</span>
            <strong className="mono accent-java">{effRight.toFixed(2)}</strong>
          </span>
          <input
            type="range"
            min={-1}
            max={1}
            step={0.05}
            value={rightInput}
            onChange={(e) => {
              setCreepHeld(false);
              setRightInput(parseFloat(e.target.value));
            }}
          />
        </label>
      </div>

      <div className="tank-presets">
        <button type="button" className="preset-btn" onClick={() => setPreset(0.7, 0.7)}>
          Forward
        </button>
        <button type="button" className="preset-btn" onClick={() => setPreset(-0.6, 0.6)}>
          Spin Left
        </button>
        <button
          type="button"
          className={`preset-btn ${creepHeld ? 'is-held' : ''}`}
          onMouseDown={() => setCreepHeld(true)}
          onMouseUp={() => setCreepHeld(false)}
          onMouseLeave={() => setCreepHeld(false)}
          onTouchStart={() => setCreepHeld(true)}
          onTouchEnd={() => setCreepHeld(false)}
          onClick={() => setPreset(0.3, 0.3)}
        >
          Hold A: creep()
        </button>
        <button type="button" className="preset-btn" onClick={() => setPreset(0, 0)}>
          Stop
        </button>
      </div>

      <div className="tank-code-readout">
        <code>
          {creepHeld ? (
            <>
              <span className="tok-type">m_drive</span>.creep();{' '}
              <span className="tok-comment">// tankDrive(0.30, 0.30)</span>
            </>
          ) : (
            <>
              <span className="tok-type">m_drive</span>.tankDrive(
              <span className="accent-py">{effLeft.toFixed(2)}</span>,{' '}
              <span className="accent-java">{effRight.toFixed(2)}</span>);
            </>
          )}
        </code>
      </div>
    </div>
  );
};

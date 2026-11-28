import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Check,
  Copy,
  ExternalLink,
  Pause,
  Play,
  RotateCcw,
  SkipBack,
  SkipForward,
  Zap,
} from 'lucide-react';
import { CheatSheetEntry, TOPIC_ACCENT } from '../data/cheatsheetData';
import { buildMorphPlan, CodeToken, countAddedCharsForStep } from '../utils/morphEngine';
import { classifyToken, highlightCode, renderInlineCode } from '../utils/syntaxHighlight';

interface MorphCardProps {
  entry: CheatSheetEntry;
  sideBySide: boolean;
  isExplored: boolean;
  onExplored: (id: string) => void;
  featured?: boolean;
}

function renderTokenGroup(tokens: CodeToken[], lang: 'python' | 'java', keyPrefix: string) {
  return tokens.map((tok, i) => {
    const cls = classifyToken(tok.text, lang);
    if (!cls) return <React.Fragment key={`${keyPrefix}-${i}`}>{tok.text}</React.Fragment>;
    return (
      <span key={`${keyPrefix}-${i}`} className={cls}>
        {tok.text}
      </span>
    );
  });
}

function splitLeadingIndent(tokens: CodeToken[]): { indent: CodeToken[]; rest: CodeToken[] } {
  let idx = 0;
  while (idx < tokens.length && tokens[idx].isWhitespace) {
    idx++;
  }
  return { indent: tokens.slice(0, idx), rest: tokens.slice(idx) };
}

export const MorphCard: React.FC<MorphCardProps> = ({
  entry,
  sideBySide,
  isExplored,
  onExplored,
  featured = false,
}) => {
  const plan = useMemo(() => buildMorphPlan(entry.python, entry.java), [entry.python, entry.java]);

  // step 0 = pure Python, 1..morphSteps = morphing diff, totalSteps = clean Java
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [typedChars, setTypedChars] = useState(Number.POSITIVE_INFINITY);
  const [copiedKey, setCopiedKey] = useState<'java' | 'python' | null>(null);
  const timerRef = useRef<number | null>(null);

  const clearTimer = () => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  };

  // Mark explored once user reaches clean Java
  useEffect(() => {
    if (step === plan.totalSteps && !isExplored) {
      onExplored(entry.id);
    }
  }, [step, plan.totalSteps, isExplored, onExplored, entry.id]);

  // Typewriter + auto-advance animation loop when playing
  useEffect(() => {
    clearTimer();
    if (!playing) return;

    if (step === 0) {
      timerRef.current = window.setTimeout(() => {
        setStep(1);
        setTypedChars(0);
      }, 220);
      return clearTimer;
    }

    if (step <= plan.morphSteps) {
      const targetChars = countAddedCharsForStep(plan, step);
      if (typedChars < targetChars) {
        const chunk = targetChars > 55 ? 3 : targetChars > 24 ? 2 : 1;
        const delay = targetChars > 40 ? 22 : 34;
        timerRef.current = window.setTimeout(() => {
          setTypedChars((prev) => Math.min(targetChars, prev + chunk));
        }, delay);
      } else {
        // Hold briefly so student can read the struck-through Python & highlighted Java
        const pauseMs = step === plan.morphSteps ? 900 : 620;
        timerRef.current = window.setTimeout(() => {
          if (step < plan.morphSteps) {
            setStep(step + 1);
            setTypedChars(0);
          } else {
            setStep(plan.totalSteps);
            setTypedChars(Number.POSITIVE_INFINITY);
            setPlaying(false);
          }
        }, pauseMs);
      }
      return clearTimer;
    }

    setPlaying(false);
    return clearTimer;
  }, [playing, step, typedChars, plan]);

  useEffect(() => clearTimer, []);

  const handlePlayToggle = () => {
    if (playing) {
      setPlaying(false);
      return;
    }
    if (step >= plan.totalSteps) {
      setStep(1);
      setTypedChars(0);
      setPlaying(true);
    } else if (step === 0) {
      setStep(1);
      setTypedChars(0);
      setPlaying(true);
    } else {
      const target = countAddedCharsForStep(plan, step);
      if (typedChars >= target) {
        if (step < plan.morphSteps) {
          setStep(step + 1);
          setTypedChars(0);
        } else {
          setStep(plan.totalSteps);
          setTypedChars(Number.POSITIVE_INFINITY);
          return;
        }
      }
      setPlaying(true);
    }
  };

  const handleStepForward = () => {
    setPlaying(false);
    setTypedChars(Number.POSITIVE_INFINITY);
    setStep((prev) => Math.min(plan.totalSteps, prev + 1));
  };

  const handleStepBack = () => {
    setPlaying(false);
    setTypedChars(Number.POSITIVE_INFINITY);
    setStep((prev) => Math.max(0, prev - 1));
  };

  const handleReset = () => {
    setPlaying(false);
    setTypedChars(Number.POSITIVE_INFINITY);
    setStep(0);
  };

  const handleCopy = async (lang: 'java' | 'python') => {
    const text = lang === 'java' ? entry.java : entry.python;
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(lang);
      window.setTimeout(() => setCopiedKey(null), 1500);
    } catch {
      // Clipboard may be unavailable in restricted contexts
    }
  };

  const phaseLabel =
    step === 0
      ? 'PYTHON'
      : step === plan.totalSteps
        ? 'JAVA READY'
        : `MORPHING ${step}/${plan.morphSteps}`;

  const phaseClass =
    step === 0 ? 'phase-py' : step === plan.totalSteps ? 'phase-java' : 'phase-morph';

  const progressPct = Math.round((step / plan.totalSteps) * 100);
  const accent = TOPIC_ACCENT[entry.topic] ?? 'cyan';

  const renderMorphStage = () => {
    if (step === 0) {
      return highlightCode(entry.python, 'python');
    }
    if (step === plan.totalSteps) {
      return highlightCode(entry.java, 'java');
    }

    let remainingCharsForCurrentStep = typedChars;
    let cursorPlaced = false;
    const totalStepChars = countAddedCharsForStep(plan, step);
    const shouldShowCaret = playing && typedChars < totalStepChars;

    return plan.hunks.map((hunk, hIdx) => {
      if (hunk.kind === 'keep') {
        return (
          <span key={`k-${hIdx}`} className="morph-keep">
            {renderTokenGroup(hunk.tokens ?? [], 'java', `k-${hIdx}`)}
          </span>
        );
      }

      const hunkStep = hunk.step ?? 1;
      const removed = hunk.removed ?? [];
      const added = hunk.added ?? [];

      // Future step: still show original Python untouched
      if (hunkStep > step) {
        return (
          <React.Fragment key={`f-${hIdx}`}>
            {renderTokenGroup(removed, 'python', `f-${hIdx}`)}
          </React.Fragment>
        );
      }

      const isCurrentStep = hunkStep === step;
      const { indent, rest: addedBody } =
        added.length > 0 && !(removed.length > 0 && removed[0].isWhitespace)
          ? splitLeadingIndent(added)
          : { indent: [] as CodeToken[], rest: added };

      // Split off trailing newline from highlight span so the highlight box hugs only code
      let trailingNewline = '';
      let bodyTokens = addedBody;
      if (bodyTokens.length > 0 && bodyTokens[bodyTokens.length - 1].isNewline) {
        trailingNewline = '\n';
        bodyTokens = bodyTokens.slice(0, -1);
      }

      // Slice added tokens if this is the active step being typed in
      let visibleAddedText = '';
      let showTrailingNewline = trailingNewline.length > 0;
      if (isCurrentStep) {
        const fullIndent = indent.map((t) => t.text).join('');
        const fullBody = bodyTokens.map((t) => t.text).join('');
        remainingCharsForCurrentStep = Math.max(0, remainingCharsForCurrentStep - fullIndent.length);
        const take = Math.min(fullBody.length, remainingCharsForCurrentStep);
        visibleAddedText = fullBody.slice(0, take);
        remainingCharsForCurrentStep = Math.max(0, remainingCharsForCurrentStep - fullBody.length);
        if (trailingNewline) {
          showTrailingNewline = remainingCharsForCurrentStep > 0;
          remainingCharsForCurrentStep = Math.max(0, remainingCharsForCurrentStep - 1);
        }
      }

      const bodyText = isCurrentStep ? visibleAddedText : bodyTokens.map((t) => t.text).join('');
      const hasAddedVisible = bodyText.length > 0;
      const showCaretHere = isCurrentStep && shouldShowCaret && !cursorPlaced && remainingCharsForCurrentStep === 0;
      if (showCaretHere) cursorPlaced = true;

      const hasVisibleRemoved = removed.some((t) => !t.isNewline);

      return (
        <React.Fragment key={`c-${hIdx}`}>
          {indent.length > 0 && <span>{indent.map((t) => t.text).join('')}</span>}
          {hasVisibleRemoved && (
            <span className={`morph-del ${isCurrentStep ? 'is-active' : 'is-past'}`}>
              {removed.map((t) => t.text).join('')}
            </span>
          )}
          {hasVisibleRemoved && hasAddedVisible && !bodyText.startsWith('\n') && (
            <span className="morph-gap"> </span>
          )}
          {hasAddedVisible && (
            <span className={`morph-add ${isCurrentStep ? 'is-active' : 'is-past'}`}>
              {bodyText}
            </span>
          )}
          {showCaretHere && <span className="morph-caret" aria-hidden="true" />}
          {showTrailingNewline && '\n'}
        </React.Fragment>
      );
    });
  };

  return (
    <article
      id={`entry-${entry.id}`}
      className={`morph-card ${featured ? 'is-featured' : ''} ${isExplored ? 'is-explored' : ''}`}
      data-entry-id={entry.id}
    >
      <div className="morph-card-head">
        <div className="morph-meta">
          <span className="entry-num">
            {entry.isHelloWorld ? 'START HERE' : `#${String(entry.index).padStart(2, '0')}`}
          </span>
          <span className={`topic-chip topic-${accent}`}>{entry.topic}</span>
          {isExplored && (
            <span className="explored-chip" title="Morphed to Java!">
              <Check size={12} />
              <span>Java!</span>
            </span>
          )}
        </div>

        <div className="morph-head-actions">
          {entry.docs && (
            <a
              href={entry.docs}
              target="_blank"
              rel="noreferrer"
              className="docs-pill"
              title="Open official WPILib docs"
            >
              <span>WPILib Docs</span>
              <ExternalLink size={12} />
            </a>
          )}
          <button
            type="button"
            className="copy-pill"
            onClick={() => handleCopy('java')}
            title="Copy Java snippet"
          >
            {copiedKey === 'java' ? <Check size={13} /> : <Copy size={13} />}
            <span>{copiedKey === 'java' ? 'Copied' : 'Copy Java'}</span>
          </button>
        </div>
      </div>

      <h3 className="morph-title">{entry.title}</h3>

      {sideBySide ? (
        <div className="sbs-grid">
          <div className="code-pane pane-py">
            <div className="code-pane-bar">
              <span className="phase-badge phase-py">PYTHON</span>
              <button
                type="button"
                className="pane-copy-btn"
                onClick={() => handleCopy('python')}
                aria-label="Copy Python code"
              >
                {copiedKey === 'python' ? <Check size={13} /> : <Copy size={13} />}
              </button>
            </div>
            <pre className="code-pre">
              <code>{highlightCode(entry.python, 'python')}</code>
            </pre>
          </div>

          <div className="code-pane pane-java">
            <div className="code-pane-bar">
              <span className="phase-badge phase-java">JAVA 17</span>
              <button
                type="button"
                className="pane-copy-btn"
                onClick={() => handleCopy('java')}
                aria-label="Copy Java code"
              >
                {copiedKey === 'java' ? <Check size={13} /> : <Copy size={13} />}
              </button>
            </div>
            <pre className="code-pre">
              <code>{highlightCode(entry.java, 'java')}</code>
            </pre>
          </div>
        </div>
      ) : (
        <div className="morph-stage-wrap">
          <div className="morph-stage-bar">
            <span className={`phase-badge ${phaseClass}`}>{phaseLabel}</span>
            <div className="morph-legend">
              {step > 0 && step < plan.totalSteps && (
                <>
                  <span className="legend-del">removed Python</span>
                  <span className="legend-add">new Java</span>
                </>
              )}
            </div>
            <span className="step-counter mono">
              {step}/{plan.totalSteps}
            </span>
          </div>

          <div className="morph-progress-track" aria-hidden="true">
            <div className="morph-progress-fill" style={{ width: `${progressPct}%` }} />
          </div>

          <pre className="code-pre morph-pre">
            <code>{renderMorphStage()}</code>
          </pre>

          <div className="morph-controls">
            <button
              type="button"
              className="ctrl-btn ctrl-primary"
              onClick={handlePlayToggle}
              data-action="play"
            >
              {playing ? <Pause size={15} /> : <Play size={15} />}
              <span>{playing ? 'Pause' : step >= plan.totalSteps ? 'Replay' : 'Play'}</span>
            </button>

            <button
              type="button"
              className="ctrl-btn"
              onClick={handleStepForward}
              disabled={step >= plan.totalSteps}
              data-action="step"
            >
              <SkipForward size={15} />
              <span>Step</span>
            </button>

            <button
              type="button"
              className="ctrl-btn"
              onClick={handleStepBack}
              disabled={step <= 0}
              data-action="back"
            >
              <SkipBack size={15} />
              <span>Back</span>
            </button>

            <button
              type="button"
              className="ctrl-btn"
              onClick={handleReset}
              disabled={step === 0 && !playing}
              data-action="reset"
            >
              <RotateCcw size={15} />
              <span>Reset</span>
            </button>
          </div>
        </div>
      )}

      <div className="gotcha-box">
        <Zap size={15} className="gotcha-icon" />
        <p>{renderInlineCode(entry.gotcha)}</p>
      </div>
    </article>
  );
};

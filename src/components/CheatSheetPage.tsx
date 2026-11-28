import React, { useMemo, useState } from 'react';
import { Columns2, Search, Sparkles, Wand2, X } from 'lucide-react';
import {
  ALL_ENTRIES,
  ALL_TOPICS,
  HELLO_WORLD_ENTRY,
  MAPPING_ENTRIES,
} from '../data/cheatsheetData';
import { MorphCard } from './MorphCard';

interface CheatSheetPageProps {
  initialTopic?: string;
  exploredIds: Set<string>;
  onExplored: (id: string) => void;
}

export const CheatSheetPage: React.FC<CheatSheetPageProps> = ({
  initialTopic = 'All',
  exploredIds,
  onExplored,
}) => {
  const [query, setQuery] = useState('');
  const [activeTopic, setActiveTopic] = useState<string>(initialTopic);
  const [sideBySide, setSideBySide] = useState(false);

  const topicCounts = useMemo(() => {
    const counts: Record<string, number> = { All: ALL_ENTRIES.length };
    for (const topic of ALL_TOPICS) {
      counts[topic] = ALL_ENTRIES.filter((e) => e.topic === topic).length;
    }
    return counts;
  }, []);

  const matchesFilter = (entry: (typeof ALL_ENTRIES)[number]) => {
    if (activeTopic !== 'All' && entry.topic !== activeTopic) return false;
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return (
      entry.title.toLowerCase().includes(q) ||
      entry.topic.toLowerCase().includes(q) ||
      entry.python.toLowerCase().includes(q) ||
      entry.java.toLowerCase().includes(q) ||
      entry.gotcha.toLowerCase().includes(q) ||
      entry.id.toLowerCase().includes(q)
    );
  };

  const showHelloWorld = useMemo(
    () => matchesFilter(HELLO_WORLD_ENTRY),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [query, activeTopic],
  );

  const filteredMappings = useMemo(
    () => MAPPING_ENTRIES.filter(matchesFilter),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [query, activeTopic],
  );

  const totalShown = (showHelloWorld ? 1 : 0) + filteredMappings.length;

  return (
    <div className="page-enter">
      <section className="cheatsheet-hero">
        <div className="container">
          <div className="cheatsheet-hero-top">
            <div>
              <span className="section-eyebrow">INTERACTIVE PYTHON → JAVA MORPH LAB</span>
              <h1>Watch Python Morph Into Java</h1>
              <p>
                Every card starts as Python. Hit <strong>Play</strong> to watch removed Python tokens get
                struck through while new Java tokens type in and light up — or use{' '}
                <strong>Step / Back / Reset</strong> at your own pace.
              </p>
            </div>
            <div className="progress-card">
              <div className="progress-card-top">
                <Sparkles size={15} className="accent-java" />
                <span>Morphs Mastered</span>
              </div>
              <div className="progress-big mono">
                {exploredIds.size} <span>/ {ALL_ENTRIES.length}</span>
              </div>
              <div className="progress-mini-bar">
                <div
                  className="progress-mini-fill"
                  style={{ width: `${Math.round((exploredIds.size / ALL_ENTRIES.length) * 100)}%` }}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* STICKY TOOLBAR */}
      <div className="cs-toolbar-wrap">
        <div className="container cs-toolbar">
          <div className="cs-toolbar-row">
            <div className="search-box">
              <Search size={17} className="search-icon" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search 86 snippets (e.g. tankDrive, ArrayList, lambda, ==, for)..."
                aria-label="Search cheat sheet snippets"
              />
              {query && (
                <button
                  type="button"
                  className="search-clear"
                  onClick={() => setQuery('')}
                  aria-label="Clear search"
                >
                  <X size={15} />
                </button>
              )}
            </div>

            <div className="view-toggle-group" role="group" aria-label="Code view mode">
              <button
                type="button"
                className={`toggle-pill ${!sideBySide ? 'is-active' : ''}`}
                onClick={() => setSideBySide(false)}
                aria-pressed={!sideBySide}
              >
                <Wand2 size={15} />
                <span>Morph</span>
              </button>
              <button
                type="button"
                className={`toggle-pill ${sideBySide ? 'is-active' : ''}`}
                onClick={() => setSideBySide(true)}
                aria-pressed={sideBySide}
                data-testid="side-by-side-toggle"
              >
                <Columns2 size={15} />
                <span>Side-by-Side</span>
              </button>
            </div>
          </div>

          <div className="topic-filter-bar" role="tablist" aria-label="Filter by topic">
            <button
              type="button"
              role="tab"
              aria-selected={activeTopic === 'All'}
              className={`filter-chip ${activeTopic === 'All' ? 'is-active' : ''}`}
              onClick={() => setActiveTopic('All')}
            >
              <span>All</span>
              <span className="chip-count">{topicCounts.All}</span>
            </button>

            {ALL_TOPICS.map((topic) => (
              <button
                key={topic}
                type="button"
                role="tab"
                aria-selected={activeTopic === topic}
                className={`filter-chip ${activeTopic === topic ? 'is-active' : ''} ${topic === 'FRC / WPILib' ? 'is-frc' : ''}`}
                onClick={() => setActiveTopic(topic)}
              >
                <span>{topic}</span>
                <span className="chip-count">{topicCounts[topic]}</span>
              </button>
            ))}
          </div>

          <div className="results-bar">
            <span>
              Showing <strong>{totalShown}</strong> of {ALL_ENTRIES.length} snippets
              {activeTopic !== 'All' && (
                <>
                  {' '}
                  in <strong>{activeTopic}</strong>
                </>
              )}
              {query.trim() && (
                <>
                  {' '}
                  matching &ldquo;<strong>{query.trim()}</strong>&rdquo;
                </>
              )}
            </span>
            {(activeTopic !== 'All' || query.trim() !== '') && (
              <button
                type="button"
                className="clear-filters-btn"
                onClick={() => {
                  setActiveTopic('All');
                  setQuery('');
                }}
              >
                Clear filters
              </button>
            )}
          </div>
        </div>
      </div>

      {/* CARDS */}
      <section className="cs-cards-section">
        <div className="container">
          {totalShown === 0 ? (
            <div className="empty-state">
              <h3>No snippets matched that search</h3>
              <p>
                Try searching for a Python keyword like <code className="inline-code">def</code>,{' '}
                <code className="inline-code">dict</code>, <code className="inline-code">lambda</code>, or{' '}
                <code className="inline-code">tankDrive</code>.
              </p>
              <button
                type="button"
                className="btn-primary"
                onClick={() => {
                  setActiveTopic('All');
                  setQuery('');
                }}
              >
                Reset Search &amp; Topic
              </button>
            </div>
          ) : (
            <>
              {showHelloWorld && (
                <div className="hello-spotlight">
                  <MorphCard
                    entry={HELLO_WORLD_ENTRY}
                    sideBySide={sideBySide}
                    isExplored={exploredIds.has(HELLO_WORLD_ENTRY.id)}
                    onExplored={onExplored}
                    featured
                  />
                </div>
              )}

              <div className={`entries-grid ${sideBySide ? 'is-sbs' : ''}`}>
                {filteredMappings.map((entry) => (
                  <MorphCard
                    key={entry.id}
                    entry={entry}
                    sideBySide={sideBySide}
                    isExplored={exploredIds.has(entry.id)}
                    onExplored={onExplored}
                  />
                ))}
              </div>
            </>
          )}
        </div>
      </section>
    </div>
  );
};

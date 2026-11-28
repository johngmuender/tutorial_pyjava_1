export interface CodeToken {
  text: string;
  isNewline: boolean;
  isWhitespace: boolean;
}

export interface MorphHunk {
  kind: 'keep' | 'change';
  tokens?: CodeToken[]; // for 'keep'
  removed?: CodeToken[]; // Python tokens removed in 'change'
  added?: CodeToken[]; // Java tokens added in 'change'
  step?: number; // 1-based step index for 'change' hunks
}

export interface MorphPlan {
  hunks: MorphHunk[];
  morphSteps: number; // number of active diff steps (1..morphSteps)
  totalSteps: number; // morphSteps + 1 (final step is clean Java)
}

const TOKEN_RE =
  /\n|[ \t]+|#[^\n]*|\/\/[^\n]*|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|[A-Za-z_][A-Za-z0-9_]*|\d+(?:\.\d+)?[LlFf]?|==|!=|<=|>=|->|::|\+\+|--|\+=|-=|\*=|\/=|&&|\|\||\.\.\.|[^\sA-Za-z0-9_]/g;

export function tokenizeCode(code: string): CodeToken[] {
  const tokens: CodeToken[] = [];
  const matches = code.match(TOKEN_RE);
  if (!matches) return tokens;
  for (const text of matches) {
    tokens.push({
      text,
      isNewline: text === '\n',
      isWhitespace: /^[ \t]+$/.test(text),
    });
  }
  return tokens;
}

function lcsDiff(a: CodeToken[], b: CodeToken[]): Array<{ kind: 'keep' | 'del' | 'add'; token: CodeToken }> {
  const n = a.length;
  const m = b.length;

  // Use flat Int32Array for fast, low-memory LCS
  const stride = m + 1;
  const dp = new Int32Array((n + 1) * stride);

  for (let i = n - 1; i >= 0; i--) {
    const ai = a[i].text;
    const row = i * stride;
    const nextRow = (i + 1) * stride;
    for (let j = m - 1; j >= 0; j--) {
      if (ai === b[j].text) {
        dp[row + j] = dp[nextRow + j + 1] + 1;
      } else {
        const down = dp[nextRow + j];
        const right = dp[row + j + 1];
        dp[row + j] = down >= right ? down : right;
      }
    }
  }

  const ops: Array<{ kind: 'keep' | 'del' | 'add'; token: CodeToken }> = [];
  let i = 0;
  let j = 0;
  const isPunctOrSpace = (t: CodeToken) =>
    t.isWhitespace || t.isNewline || /^[\(\)\[\]\{\},.:;]$/.test(t.text);

  while (i < n && j < m) {
    if (a[i].text === b[j].text) {
      // If this is punctuation/whitespace and skipping b[j] preserves the exact same LCS length,
      // prefer matching later so tokens stay grouped with adjacent matching identifiers/strings
      // (e.g. keeping `("Hello, World!")` intact instead of matching `main(`).
      if (isPunctOrSpace(a[i]) && dp[i * stride + (j + 1)] === dp[i * stride + j]) {
        ops.push({ kind: 'add', token: b[j] });
        j++;
      } else {
        ops.push({ kind: 'keep', token: a[i] });
        i++;
        j++;
      }
    } else if (dp[(i + 1) * stride + j] >= dp[i * stride + j + 1]) {
      ops.push({ kind: 'del', token: a[i] });
      i++;
    } else {
      ops.push({ kind: 'add', token: b[j] });
      j++;
    }
  }
  while (i < n) {
    ops.push({ kind: 'del', token: a[i++] });
  }
  while (j < m) {
    ops.push({ kind: 'add', token: b[j++] });
  }
  return ops;
}

function splitTokensByLine(tokens: CodeToken[]): CodeToken[][] {
  const lines: CodeToken[][] = [];
  let current: CodeToken[] = [];
  for (const tok of tokens) {
    current.push(tok);
    if (tok.isNewline) {
      lines.push(current);
      current = [];
    }
  }
  if (current.length > 0) {
    lines.push(current);
  }
  return lines;
}

export function buildMorphPlan(python: string, java: string): MorphPlan {
  const pyTokens = tokenizeCode(python);
  const javaTokens = tokenizeCode(java);
  const ops = lcsDiff(pyTokens, javaTokens);

  // Merge adjacent ops into keep / change hunks
  const rawHunks: MorphHunk[] = [];
  let idx = 0;
  while (idx < ops.length) {
    if (ops[idx].kind === 'keep') {
      const kept: CodeToken[] = [];
      while (idx < ops.length && ops[idx].kind === 'keep') {
        kept.push(ops[idx].token);
        idx++;
      }
      rawHunks.push({ kind: 'keep', tokens: kept });
    } else {
      const removed: CodeToken[] = [];
      const added: CodeToken[] = [];
      while (idx < ops.length && ops[idx].kind !== 'keep') {
        if (ops[idx].kind === 'del') removed.push(ops[idx].token);
        else added.push(ops[idx].token);
        idx++;
      }

      // If a change block has multi-line additions (like Hello World's class + main wrapper),
      // split pure-addition prefix lines so each structural line animates cleanly in sequence!
      const addedLines = splitTokensByLine(added);
      if (addedLines.length > 1 && removed.length > 0) {
        // Prefix full lines that end with newline become their own pure-add steps,
        // and the final line pairs with the removed tokens (e.g. ~~print~~ -> System.out.println)
        for (let k = 0; k < addedLines.length - 1; k++) {
          rawHunks.push({ kind: 'change', removed: [], added: addedLines[k] });
        }
        rawHunks.push({
          kind: 'change',
          removed,
          added: addedLines[addedLines.length - 1],
        });
      } else if (addedLines.length > 1 && removed.length === 0) {
        for (const line of addedLines) {
          rawHunks.push({ kind: 'change', removed: [], added: line });
        }
      } else {
        rawHunks.push({ kind: 'change', removed, added });
      }
    }
  }

  // Assign step numbers to change hunks (cap around 5 steps for long snippets so Step feels snappy)
  const changeIndices: number[] = [];
  rawHunks.forEach((h, i) => {
    if (h.kind === 'change') {
      // Skip whitespace-only trivial changes from consuming their own dedicated step if other changes exist
      const hasVisibleRemoved = (h.removed ?? []).some((t) => !t.isWhitespace && !t.isNewline);
      const hasVisibleAdded = (h.added ?? []).some((t) => !t.isWhitespace && !t.isNewline);
      if (hasVisibleRemoved || hasVisibleAdded) {
        changeIndices.push(i);
      }
    }
  });

  if (changeIndices.length === 0) {
    // Fallback if only whitespace changed
    rawHunks.forEach((h, i) => {
      if (h.kind === 'change') {
        h.step = 1;
        changeIndices.push(i);
      }
    });
  } else {
    const maxSteps = 5;
    const stepCount = Math.min(maxSteps, Math.max(1, changeIndices.length));

    changeIndices.forEach((hunkIdx, order) => {
      const assignedStep = Math.min(
        stepCount,
        Math.floor((order * stepCount) / changeIndices.length) + 1,
      );
      rawHunks[hunkIdx].step = assignedStep;
    });

    // Attach any whitespace-only change hunks to the nearest assigned step
    let lastStep = 1;
    for (const h of rawHunks) {
      if (h.kind === 'change') {
        if (h.step !== undefined) {
          lastStep = h.step;
        } else {
          h.step = lastStep;
        }
      }
    }
  }

  const morphSteps = rawHunks.reduce(
    (max, h) => (h.kind === 'change' && h.step ? Math.max(max, h.step) : max),
    1,
  );

  return {
    hunks: rawHunks,
    morphSteps,
    totalSteps: morphSteps + 1, // final step = Clean Java (removed tokens collapsed)
  };
}

export function countAddedCharsForStep(plan: MorphPlan, step: number): number {
  let total = 0;
  for (const h of plan.hunks) {
    if (h.kind === 'change' && h.step === step && h.added) {
      for (const tok of h.added) {
        total += tok.text.length;
      }
    }
  }
  return total;
}

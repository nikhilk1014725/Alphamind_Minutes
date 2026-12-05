// ONE shloka (chant) card for every Leela film and Short. Owner rule 2026-11-30 (PRINCIPLES 76).
// Why it exists: every composition used to carry its own ChantCard tied to the (often very short) voice clip,
// so the Devanagari flashed for 0.6-2 s and the highlight ran on word count, not on the voice.
//   - Show window  : [line.start - LEAD, hold end]; hold end = max(line.end + TAIL, line.start + PER_WORD x words),
//                    never past (next chant line start - GAP) and never past the story end (endCap).
//   - Highlight    : words are weighted by Devanagari character count; word k lights when the voice reaches the
//                    cumulative share before it, inside [line.start, line.end]. After the voice ends all words stay lit.
//   - Panel        : solid dark panel + gold border so it reads over any background.
// tools/shloka_check.py reads the constants below; keep the names and the `const X = number;` form.
import React from 'react';
import {AbsoluteFill} from 'remotion';

export type ShlokaLine = {id: string; say: string; cap: string; chant?: boolean; start: number; end: number};

export const SHLOKA_LEAD = 0.3; // card appears this long before the voice starts
export const SHLOKA_TAIL = 0.5; // card stays this long after the voice ends
export const SHLOKA_PER_WORD = 0.42; // minimum read time per word, from the voice start
export const SHLOKA_GAP = 0.2; // card ends this long before the next chant line starts
export const SHLOKA_FADE_IN = 0.3;
export const SHLOKA_FADE_OUT = 0.4;

const LIT = '#ffdf7a';
const DIM = '#a89984';
const GOLD = '#d9a93a';

export const shlokaTokens = (say: string): string[] => say.trim().split(/\s+/).filter(Boolean);

export const shlokaWindow = (lines: ShlokaLine[], ln: ShlokaLine, endCap?: number) => {
  const words = shlokaTokens(ln.say).length;
  const start = Math.max(0, ln.start - SHLOKA_LEAD);
  let end = Math.max(ln.end + SHLOKA_TAIL, ln.start + SHLOKA_PER_WORD * words);
  const nxt = lines.filter((l) => l.chant && l.start > ln.start).sort((a, b) => a.start - b.start)[0];
  if (nxt) end = Math.min(end, nxt.start - SHLOKA_GAP);
  if (endCap !== undefined) end = Math.min(end, endCap);
  return {start, end: Math.max(end, start + 0.1)};
};

/** The chant line whose card is on screen at time t (seconds), or undefined. Picked by the card window, not by the narration line. */
export const activeShloka = (lines: ShlokaLine[], t: number, endCap?: number): ShlokaLine | undefined => {
  let hit: ShlokaLine | undefined;
  for (const l of lines) {
    if (!l.chant) continue;
    const w = shlokaWindow(lines, l, endCap);
    if (t >= w.start && t < w.end) hit = l; // later chant line wins in an overlap
  }
  return hit;
};

/** true while a card is up: hide the top-left overlay text then. */
export const shlokaVisible = (lines: ShlokaLine[], t: number, endCap?: number): boolean => !!activeShloka(lines, t, endCap);

/** Sung-share boundaries: weight = Devanagari character count of each word (min 1). Returns start fraction of each word. */
export const shlokaStarts = (tokens: string[]): number[] => {
  const w = tokens.map((x) => Math.max(1, Array.from(x.replace(/[“”"'‘’।॥|]/g, '')).length));
  const total = w.reduce((a, b) => a + b, 0) || 1;
  let acc = 0;
  return w.map((x) => {
    const s = acc / total;
    acc += x;
    return s;
  });
};

const splitCap = (cap: string): {source: string; meaning: string} => {
  const i = cap.indexOf(' — ');
  if (i >= 0) return {source: cap.slice(0, i).trim(), meaning: cap.slice(i + 3).trim().replace(/^['"‘“]|['"’”]$/g, '')};
  const j = cap.indexOf('; sense:');
  if (j >= 0) return {source: cap.slice(0, j).trim(), meaning: cap.slice(j + 8).trim()};
  return {source: cap.trim(), meaning: ''};
};

export const ShlokaCard: React.FC<{
  lines: ShlokaLine[];
  t: number; // seconds on the composition clock
  gloss?: Record<string, string>; // SHLOKA_GLOSS of the composition (id -> English meaning)
  format?: 'film' | 'short';
  top?: number;
  endCap?: number; // story end (s): the card never runs into the outro
}> = ({lines, t, gloss, format = 'film', top, endCap}) => {
  const ln = activeShloka(lines, t, endCap);
  if (!ln) return null;
  const win = shlokaWindow(lines, ln, endCap);
  const span = win.end - win.start;
  const fin = Math.min(SHLOKA_FADE_IN, span * 0.4);
  const fout = Math.min(SHLOKA_FADE_OUT, span * 0.4);
  const o = Math.max(0, Math.min(1, (t - win.start) / fin, (win.end - t) / fout));

  const short = format === 'short';
  const split = splitCap(ln.cap);
  const meaning = gloss?.[ln.id] ?? split.meaning;
  const source = split.source;

  const tokens = shlokaTokens(ln.say);
  const starts = shlokaStarts(tokens);
  const dur = Math.max(0.2, ln.end - ln.start);
  const lit = (k: number) => t >= ln.start + starts[k] * dur;

  // keep verse breaks (danda) so a long shloka stays readable
  const rows: number[][] = [[]];
  tokens.forEach((tk, k) => {
    rows[rows.length - 1].push(k);
    if (/[।॥]$/.test(tk.replace(/[”"’']+$/, ''))) rows.push([]);
  });
  const verseRows = rows.filter((r) => r.length);

  return (
    <AbsoluteFill style={{pointerEvents: 'none', zIndex: 900}}>
      <div
        style={{
          position: 'absolute',
          left: short ? 48 : 110,
          right: short ? 48 : 110,
          top: top ?? (short ? 210 : 70),
          opacity: o,
          display: 'flex',
          justifyContent: 'center',
        }}
      >
        <div
          style={{
            background: 'rgba(10, 6, 16, 0.8)',
            border: `3px solid ${GOLD}`,
            borderRadius: 20,
            padding: short ? '22px 30px 24px' : '22px 44px 26px',
            textAlign: 'center',
            boxShadow: '0 12px 34px rgba(0,0,0,0.75)',
            maxWidth: short ? 984 : 1700,
          }}
        >
          {source && (
            <div style={{fontFamily: 'Baskerville, Georgia, serif', fontSize: short ? 21 : 23, letterSpacing: 2, color: '#f6d68a', textTransform: 'uppercase', marginBottom: 10}}>
              {source}
            </div>
          )}
          <div style={{fontFamily: "'Shobhika', 'Devanagari MT', serif", fontSize: short ? 40 : 44, lineHeight: 1.45}}>
            {verseRows.map((row, ri) => (
              <div key={ri}>
                {row.map((k) => (
                  <span key={k} style={{color: lit(k) ? LIT : DIM, marginRight: short ? 9 : 12}}>
                    {tokens[k]}
                  </span>
                ))}
              </div>
            ))}
          </div>
          {meaning && (
            <div style={{fontFamily: 'Baskerville, Georgia, serif', fontSize: short ? 25 : 27, color: '#ecdcc0', marginTop: 14, lineHeight: 1.38}}>
              “{meaning}”
            </div>
          )}
        </div>
      </div>
    </AbsoluteFill>
  );
};

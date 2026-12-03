# Recommended Project Instruction Updates (From 51-Video Maya Study — 2026-11-28)

These are the exact instruction updates derived from verifying all 51 local Maya Effects videos (16 long-form, 35 Shorts; 20 newly added) without modifying the active project files.

## 1. `channel/agents/voice-playbook.md`
- Update baseline from the 3-film `2026-11-18` study to the 51-video `2026-11-28` medians (12 narrated films + 33 Shorts; 6 non-narrative/ultra-short outliers excluded):
  - Pitch: **114 Hz** (films) / **115 Hz** (Shorts)
  - Pitch range per line: **10.2 st** (films) / **9.7 st** (Shorts); whole file: **13.3 st** / **11.7 st**
  - Words/min: **125 wpm** (films) / **133 wpm** (Shorts)
  - Pauses > 1 s: **1.5** (films) / **0** (Shorts)
  - Loudness spread (p10-p90): **2.7 dB** (films) / **2.3 dB** (Shorts)
  - Energy share: soft **11% / 10%**, intense **3% / 0%**
  - Melody share: flat **26% / 26%**, dramatic **27% / 25%**
- Add voice-to-visual sync rules:
  - Light and shade comes from melody (~10 st), not shouting — tag Knox with dramatic melody rather than `~intense`.
  - Picture changes land in the breath/pause > 0.6 s between lines (35% films / 63% Shorts).
  - Intense lines get **one big continuous visual move** (double motion score 13.8 vs 5.8, fewer beats 1.6 vs 1.9 per 10 s), never rapid choppy cuts.
  - Soft lines keep gentle motion (2.1 beats/10 s), never dead static freezes.

## 2. `channel/agents/visual-direction-playbook.md` & `channel/agents/visual-director.md`
- Enforce 20-code visual vocabulary (`visual-catalogue.md`) with **92% (films) / 89% (Shorts) literal mapping (`LIT`)**.
- Beat cadence: **~10 beats/min (films)** and **~18 beats/min (Shorts)** with hard cuts **≤ 0.5/min (films)** and **≤ 1.5/min (Shorts)** via dissolves, slow pushes, prop entrances, orbs, and `<Actor>` moves.
- **Shorts = `ACT` > `TWO`:** Top-third Shorts run **52% `ACT` / 24% `TWO`** vs bottom-third **30% `ACT` / 41% `TWO`**.
- **Hook & payoff loop:** Unnamed person starts `dim`/obscured (`LEAD`) before naming; cost lists get 1 picture per item in order; hook question sits on a face (`CU`) or symbol (`SYMBOL`); answer returns to the exact opening tableau/symbol.
- **Shorts home picture & repeated symbol:** Anchor each Short with 1 returning "home" set (2-4x) and 1 repeated physical symbol (2-4x).
- **Avoid 2026-11-28 weak patterns:** No 0:30-0:50 language-menu/book cold opens, no 18 s static trailer end cards, no >30% zero-beat explainer stretches.

## 3. `channel/agents/scripter.md`, `script-auditor.md`, `story-playbook.md`
- **Write for the picture:** Every line must contain 1 concrete, drawable verb, noun, face, or place; leave clean sentence stops so pauses (>0.6 s) give the editor breath-points for visual beats.
- **Shorts:** Prefer physical verbs (`ACT`) over talking two-shots (`TWO`), anchor to 1 home picture + 1 repeated symbol, avoid Episode N series and static trailer endings.
- **Script Auditor check:** Flag abstract lines that cannot be literally shown (`LIT`), long zero-beat explainer stretches, and talk-heavy Shorts (`TWO` > `ACT`).

## 4. `channel/agents/editor.md`
- Land visual beats inside breath pauses between lines (>0.6 s pause).
- Keep hard cuts ≤ 0.5/min (films) and ≤ 1.5/min (Shorts) using dissolves, camera pushes, and `<Actor>` moves; start verb actions (`ACT`) on the spoken verb.
- Intense peaks = ONE big continuous move (push/shake/shockwave), never rapid choppy cuts; soft lines = gentle subtle motion, no static hold > 6 s.

## 5. `channel/PRINCIPLES.md` & `CLAUDE.md`
- Reference `maya-study-2026-11-28/` (`REPORT.md`, `analysis-films.md`, `analysis-shorts.md`, `visual-catalogue.md`, `voice-analysis.md`) as the 51-video craft baseline superseding the 31-video `2026-11-18` numbers while preserving all Leela owner rules (frame 0 action hook before shloka in films, frame 0 characters+title in Shorts, Knox-only, no flat black silhouettes → `dim`, -14 LUFS, free-tier only).

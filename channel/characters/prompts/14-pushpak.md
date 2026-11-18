# Prompt 14: PUSHPAK VIMANA (set piece, not a person; paste 00-shared-preamble.md first, then this)

SUBJECT = Pushpak, Ravana's golden flying chariot (our own design, soft style). Kind in REGISTRY: `vehicle`. Code: its own file `channel/studio/src/soft/Pushpak.tsx` (component `Pushpak`), test file `PushpakTest.tsx`.
REFERENCE (study only, never copy): channel/characters/refs/maya-ravana-pushpak.png

Also read: channel/characters/README.md, section "Quality bar for new characters" (tips 5 to 8 apply to the ornament and the checks).

DESIGN (our own, from generic motifs):
- Boat-shaped golden body with a curved prow and stern.
- A pavilion or dome roof on top, with pillars that have tiered crowns.
- Wheels or a lotus base at the bottom.
- Pennants in red and green on poles.
- Hanging medallions and pearl garlands along the edge.
- One feather-like wing on each side.
- Palette: gold, vermilion, deep green, cream. Flat colours.
- Ornament: dot rows and borders in 2 sizes. Never cover the seats or the edges of the pillars.

DELIVER in channel/characters/drafts/pushpak/:
- sheet-outline.png and sheet-nooutline.png: side view, three-quarter view, front view, and a flying pose tilted up. All labelled.
- pushpak-hero-outline.png: 1920x1080 over clouds at sunset, with soft glow.
- pushpak-small.png: about 250 px wide.
- pushpak-silhouette.png.

CHECKS (look at each still with the Read tool):
- Compare with the Maya reference side by side. Say what is weaker.
- Check the small still and the silhouette. Is it still clearly a flying golden boat?
- Old stills must keep their md5. Check Hanuman and Ravana stills, and older shots.

FINISH: `npx tsc --noEmit` in channel/studio. Add a row to channel/characters/REGISTRY.md with status `draft`. No commit. No video render.

REPORT (plain English, under 100 words): what you built, still paths, weakest points, tsc result, md5 result, and any unclear points (do not guess).

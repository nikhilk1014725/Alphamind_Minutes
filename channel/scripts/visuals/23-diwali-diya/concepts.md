# Visual concepts: 23-diwali-diya (REBUILD with the v2 look; winner draft 4)

Read first: winner.json, verdict.md, `scripts/week06/23-diwali-diya.json` + `studio/public/23-diwali-diya/timeline.json` (the built script and cached Knox voice), PRINCIPLES 1/2/16/17, KIT.md, editor-playbook 3, visual_registry.json, visual-upgrade-2026-11-02.md, the plan and cards of video 26 (`visuals_interview.tsx`), and the v1 sheet `audit/23-diwali-diya/sheet.jpg`.

**What v1 looks like (the thing to beat).** Small 900x620 card high on the screen, narrator bottom left, empty floor, caption tiny card text ("Farq bas ek teeli ka" at about a sixth of the caption size), the same layout on all 7 lines. This plan replaces all 8 pictures with new cards; nothing from v1 is reused except the colours and the idea of a clay diya and a doorway (same topic, so the drawing helpers `Diya` and `Doorway` in `visuals_diwali.tsx` may be exported and redrawn at hero size).

**Which words.** The plan follows the built script and the cached voice: line 5 (my i4) reads "Ek diye se doosra, ..." (verdict fix 1 is already applied in `week06` and `timeline.json`); `winner.json` still has the old "Ek se doosra". The voice is not touched.

**Numbering.** 0-based (i0 to i7). `verdict.md` counts from 1: its "line 2" is my i1 (Pehle chip), its "line 5" is my i4 (clipped line, already fixed), its "line 7" is my i6 (speech bubble, Roman text only).

**Frame budget.** 1080 x 1920. Top chip ends near y 160, caption sits near y 1465, usable area about 1080 x 1200 (y 200 to 1400). A "hero" card is 960 wide, about 1120 tall, at x 60, y 190 (same as video 26's `Hero`). Text on cards: chips at least 96 px, any other line at least 72 px (the old cards used about 40 px).

**Kit limits used (owner note).** The cast cannot flip, cannot raise an arm on command and cannot slide in. So the narrator never does any of those. What the narrator CAN do: stand, breathe, blink, talk, a tiny head tilt, and be drawn at any position and size inside a card (a `Person` at a chosen x, y, scale), with a cheap `filter: brightness()` to look dim or lit. Acting is done by where he stands, how big he is, how the light falls on him, and by his teal sleeve and hand (a drawing inside the card, not the cast) doing the match.

## Step A. One idea

**The one thing the viewer must understand:** one matchstick lights one diya, and that one small light turns a dark doorway into a bright one, which is a reason worth telling the children.

**Three whole-video concepts**

1. **One diya, one doorstep (pick).** A single clay diya on a doorstep is the hero of every picture. The camera starts on the dark and lit doorway side by side, goes into the dark, strikes the match, follows the light out onto the lane, up the steps, over the whole house, and ends with a parent and child. The diya is the only light source in every frame, so the viewer always knows where the light comes from.
2. **The flame relay.** A glowing drop of light travels through diagrams: match, diya, lane, row, house, child's hand. Easy to build, but the viewer never sees the same doorway before and after (the winner's own angle), and a travelling dot becomes an abstract icon by line 3.
3. **The lane from above.** A plan-view map of a street where houses light up one at a time. Pretty, but frame 0 cannot show "dark door versus lit door" (the premise), the objects are tiny dots, and the parent and child line has nowhere to stand.

**Pick: 1.** Concept 2 loses because the pictures turn into icons and the before and after of one doorway disappears. Concept 3 loses because frame 0 does not state the premise (rule 16) and the pictures are small. Concept 1 gives the exact picture the script promises (a dark doorway, one diya, a row, the house at night) and a real before and after.

**Persistent object:** the same clay diya (same shape, same colours, same single flame). Unlit and lit twins on the doorstep at frame 0, small and unlit on the step in i1, struck alight by the match in i2, the lowest of six on the steps in i4, the bottom-left of the house outline in i5, on a low stool between parent and child in i6, big in the foreground of the sunrise in i7. A marigold toran (a row of orange dots with small green leaves) over the doorway ties the festival to every door picture.

## Step B. Line by line

Score key (0 to 2 each): Says it / Fills / Phone / Differs / Moves with a cause / Topic-only / Buildable. Shown as `[S,F,P,D,M,T,B]=total`. "Landing" is where the key word falls in the line as a fraction of the line (estimated from character position; if `features.words` is on, snap to the real word time). Lines run at 30 fps: i0 138 f, i1 107, i2 106, i3 113, i4 106, i5 103, i6 119, i7 93.

### i0 "Andhera darwaaza aur jalta diya, farq bas ek teeli ka hai." (landing: teeli, about 0.78)
Sound off, the viewer must see: "same doorway, dark and lit, and only a matchstick between them".
- **A (pick) Split with the matchstick as the seam.** A full-bleed hero (960 x 1120) cut down the middle: left is the dark doorway (cold navy, unlit diya on the step, toran dull brown), right is the same doorway warm (door glowing, lit diya, toran bright orange). A big matchstick (about 560 px tall) stands on the seam held by a teal-sleeved hand from the bottom edge, its flame burning. The seam moves with the words: it slides right while "andhera darwaaza" is spoken (the dark side grows, the match leans with it), slides left on "jalta diya" (the lit side grows), settles to the middle, and on "teeli" the match flame flares with a ring and two sparkles. Each half is a whole doorway with its own diya (nothing is cut in half). Card text "Ek teeli ka farq" (4 words, 80 px). `[2,2,2,2,1,2,1]=12`
- B. One giant matchstick head igniting, the dark door small behind it. Fills well, but frame 0 would not show both doorways, so it does not state the premise. `[1,2,2,2,1,2,2]=12`
- C. Two stacked panels (dark door on top, lit door below), match between, simply the v1 card made bigger. `[2,2,2,2,0,2,2]=12` but nothing moves with a cause and it keeps the v1 look.

All three tie at 12. Broken by rule 16 (frame 0 must state the premise: only A shows both doorways). Dropped: B (cover does not show the pair), C (static copy of v1).

### i1 "Pehle: amavasya ki raat, darwaaza andhere mein." (landing: andhere, about 0.70)
Sound off: "a moonless night, a house, its door is pure black".
- **A (pick) Wide, the house at night.** Hero shows the whole house front: a flat roof with a parapet, one dark arched door (about 260 x 380) in the middle with the dull toran over it, a stone step, a small neighbour house at the left with one lit window. A moonless sky with a dotted empty ring where the moon would be and about 14 twinkling stars. On "andhere" the neighbour's last lit window goes out (cause), the stars dim a little and a dark vignette closes in on the door (effect). The narrator stands small (about 300 px) on the step at the right of the door, dimmed to look cold, tiny against the dark door. Card text: chip "Pehle" (110 px) and "Amavasya ki raat" (72 px). `[2,2,2,2,2,2,1]=13`
- B. Macro: the black arch fills the whole frame, stars reflected on its edge. Strong black, but no night, no house, and it looks like i2's door. `[1,2,2,1,1,2,2]=11`
- C. A strip of moon phases ending on an empty circle, door below. Says "new moon" but it is a calendar-style card (generic), small, and the door is tiny. `[1,1,2,2,2,1,1]=10`

Dropped: B (no night, near-twin of i2), C (generic calendar card, small door).

### i2 "Ek diya jalta hai, aur darwaaza roshni se bhar jaata hai." (landing: roshni, about 0.55)
Sound off: "a flame arrives, the dark door fills with gold".
- **A (pick) Macro, the doorway floods.** The door now fills the frame (arch about 700 x 900), the same toran over it, the unlit diya large (about 220 px wide) on the step. A teal sleeve and hand come in from the right edge holding a burning match, bring it to the wick; the wick catches (ring), the flame grows with squash, and the hand leaves. On "roshni" light floods out from the flame: a warm radial reveal expands over about 14 frames and fills the door interior from the bottom up, the stones get a golden rim, the toran turns bright. Camera pushes in on the flame. Chip "Ek diya" first, then it swaps to a glowing "Roshni" (140 px). `[2,2,2,2,2,2,1]=13`
- B. The narrator stands in front of the door and lights the diya. The stage cast cannot raise an arm, so the lighting would not be shown. `[1,1,2,1,1,2,2]=10`
- C. The door as a glass that fills with gold from the bottom, no diya. Pretty effect, no cause (nothing lights it). `[1,2,2,2,1,1,2]=11`

Dropped: B (cast cannot act the lighting; also repeats i1's narrator), C (effect without a cause or a diya).

### i3 "Maana jaata hai, yahi roshni Lakshmi ji ko raasta dikhati hai." (landing: raasta, about 0.72)
Sound off: "the light makes a path that leads into the door".
- **A (pick) Plan view, the lane from above.** Straight down on a narrow lane (about 360 px wide) between two rooftop blocks (water tank discs, parapet lines). The house is at the top, its door a gap in the roof slab. A warm fan of light spills from the door down the lane; chevrons stream upward inside it (toward the door); a soft golden lotus-shaped glow (her symbol: no face, no figure) enters at the bottom of the lane and climbs the lit path to the doorstep, ring on arrival. The narrator is a hair disc with teal shoulders beside the door (optional, small). Chip "Maana jaata hai" (64 px hedge) and the big word "Raasta" (150 px). `[2,2,2,2,2,2,1]=13`
- B. Street-level view with the glow spreading on the ground like a carpet (the v1 card, bigger). Close to i2's door view and i5's house view. `[2,2,2,1,1,2,1]=11`
- C. A route diagram with a dotted arrow "bahar" to the door. Generic and small. `[1,1,1,2,2,1,2]=10`

Dropped: B (door at street level again right after i2), C (generic map).

### i4 "Ek diye se doosra, aur poori kataar jal uthti hai." (landing: kataar, about 0.55)
Sound off: "one flame passes to the next until the whole row burns".
- **A (pick) Diagram, a staircase of diyas (diagonal).** Side view of six stone steps climbing from the lower left to a door at the top right (door half visible, dark). One diya on each step, about 150 px wide, so the row runs diagonally across the whole hero. The lowest one is already lit (the diya from i2). A small flame hops in an arc from each diya to the next (projectile), and each landing lights that diya with a pop. When the sixth lands, all flames flare together, a glow swell fills the steps and the door at the top lights up. Chip "Poori kataar" (110 px). `[2,2,2,2,2,2,1]=13`
- B. A straight front row of seven diyas on a wall, lighting left to right like dominoes. Easy, but the row is about 330 px tall, so it does not fill the frame. `[2,1,2,2,2,2,2]=13`
- C. A round rangoli with diyas in a ring, lit one by one. Another overhead view right after i3's plan view. `[2,2,2,0,2,2,1]=11`

Tie A and B at 13. Broken by the owner goal (fill 60 to 85% of the frame): A wins. Dropped: B (low, wide strip leaves the frame empty above and below), C (plan view twice in a row).

### i5 "Kaha jaata hai, yahi andhere par roshni ki jeet hai." (landing: jeet, about 0.79)
Sound off: "the whole house is outlined in light and the dark has lost".
- **A (pick) Wide, the whole house lit.** The same house as i1 (so the viewer sees "same house, same night, now different"). It starts with the door arch and the step diyas already lit (continuing from i4), then about 30 small diyas light along the window frames and the roof parapet in order (left to right), each with a tiny flame. On "jeet" a ring bursts from the house, a warm halo swells behind it, the dark vignette at the corners lifts and the word "Jeet" pops (150 px) with a sparkle. The narrator stands in the lit doorway (about 280 px, warm and bright now). Chip "Kaha jaata hai" (64 px hedge) plus "Jeet". `[2,2,2,2,2,2,1]=13`
- B. A giant word "Jeet" with a flame as the dot of the j. Readable but there is no house, no darkness losing. `[1,2,2,2,2,1,2]=12`
- C. Abstract tug of war: a dark cloud on the left pushed back by gold light on the right. Says "wins", but it is not about a diya or a home. `[2,2,1,2,2,1,2]=12`

Dropped: B (a word without the picture the line promises), C (abstract, not this topic's objects).

### i6 "Is Diwali, diya jalate hue bachchon ko yeh vajah bataiye." (landing: vajah, about 0.75)
Sound off: "a parent and a child with a diya, and the parent tells them something about a lit door".
- **A (pick) Diagram of telling: parent, child, diya, bubble.** A warm room hero (cream wall, a floor line at the cast's ground, 1140 tall). The narrator (stage, left, 500 px) and a new small child (stage, right, about 330 px, new cast look) stand either side of a low stool with the diya between them. On "jalate" the diya's flame kindles. A big speech bubble (about 700 x 460) with its tail to the narrator pops over the top and holds a tiny doorway with a diya, unlit. On "vajah" a spark arcs from the real diya into the bubble and lights the mini doorway (the reason travels from the flame to the child's idea). Chip "Bachchon ko vajah". `[2,2,2,2,2,2,1]=13`
- B. Macro of two hands, one in the narrator's teal sleeve and one small, holding a match to a diya, with a bubble above. Warm and very close, but it never shows a child or someone talking. `[1,2,2,2,2,2,2]=13`
- C. The bubble alone, filling the frame, with the lit doorway in it. No person, no diya being lit. `[1,2,2,2,1,2,2]=12`

Tie A and B at 13. Broken by the line: it is about telling a child, so a parent, a child and a talking mouth (the stage narrator's mouth follows the voice) win. Dropped: B (hands only, no talking or child), C (no people, no cause).

### i7 "Roz 1 minute. Kal se behtar." (landing: behtar, about 0.61)
Sound off: "the diya is still burning, a new day starts".
- **A (pick) Transform, the diya meets the sunrise.** The existing sunrise scene with the shared end card on top (brand, Subscribe). In the foreground a big diya (about 300 px) sits on a ledge at the lower right, flame swaying; the sun clears the hills behind it. On "behtar" the flame grows to about 1.35x with a sparkle and light rays pulse (flame turns into daylight: the same light, a day later). A small gold pill "Kal se behtar" pops next to the diya. The narrator stands at the left, talking. `[1,1,2,2,2,2,2]=12`
- B. Three diya flames of growing size labelled with days. Needs invented day labels and reads like a steps card (generic). `[2,2,2,2,2,1,1]=12`
- C. The plain v1 end card with the narrator waving, nothing topic-specific. `[0,1,2,2,1,0,2]=8`

Tie A and B at 12. Broken by rules 1 and 4 (generic steps card, invented day labels). Dropped: B (invented labels, steps-card feel), C (generic end card).

**Totals:** i0 12, i1 13, i2 13, i3 13, i4 13, i5 13, i6 13, i7 12. No line is under 10 (no weak warning). The two 12s are honest: i0 is a graphic seam with one real cause (the flare), i7 is a sign-off and "1 minute" is not pictured.

## Step C. Frame 0 (rule 16)
Finished picture at t = 0, nothing scaling up from zero (`InstantCtx` makes the hero full size; hand, match and flames start drawn):
- Full-bleed split hero 960 x 1120 (y 190 to 1310): dark doorway on the left (navy wall, black arch, unlit diya, brown toran), the same doorway on the right glowing (gold interior, lit diya with flame, bright orange toran). Seam at the middle.
- A teal sleeve and hand rise from the bottom edge and hold a big burning matchstick on the seam, flame already lit and flickering.
- Big card text at the top: **"Ek teeli ka farq"** (80 px, on a dark pill). Topic chip and first caption as usual. No empty boxes, no blank slots.
- It differs from other covers: nobody else has a doorway cut in dark and gold with a match at the seam. The diya and toran say Diwali before a word is read.

## Step D. Character (narrator = "Mitra", `cast.tsx`)
Only stand, breathe, blink, talk, tiny tilt, drawn at a chosen place and size. No flip, no arm raise, no slide-in. A card that draws the narrator itself puts a `<Sequence from={-8} layout="none">` around `Person` (as video 26's `Candidate`) so the blink never lands on frame 0; cards do not get the voice level, so the mouth there moves on a sine during the line.

| Line | What the narrator does |
|---|---|
| i0 | No body. His teal sleeve and brown hand hold the match on the seam (the narrator is the one who strikes the premise). Hand slides along the bottom with the seam. |
| i1 | Drawn inside the card, small (about 300 px), standing on the step at the right of the black door, dimmed cold. A tiny figure facing the dark: lonely, waiting. |
| i2 | No body. The same teal sleeve and hand bring the match and light the diya (the figure that waited in the dark is the one who lights it). |
| i3 | From above: a hair disc and teal shoulders beside the doorstep (optional); shoulders warm up when the lotus glow arrives. |
| i4 | None on purpose. The flame is the actor on this line. |
| i5 | Drawn inside the card, in the doorway, about 280 px, bright and warm, talking. After the dim step of i1 this is his arrival. |
| i6 | Stage narrator at the left (500 px), a new child at the right (about 330 px). Mouth follows the voice. Bigger than anywhere else, the one close, human line. |
| i7 | Stage narrator at the left, talking, in front of the sunrise. A wave only if the editor's build supports it; the plan does not depend on it. |

Across the video his role, size, place and lighting change on almost every line (hand, tiny dim, hand, from above, none, in the door, big with a child, endcard). He is never the same standing figure at bottom left on every line.

## Step E. Critique pass

**Round 1 (as a stranger):**
1. Sound off, could someone guess the point? i0 yes (dark door, lit door, a match). i1 yes (moonless night, black door, last window goes out). i2 yes. i3 mostly yes (a light path into a door; the caption names Lakshmi). i4 yes. i5 yes. i6 yes (parent, child, bubble with a lit door). i7 loosely (new day, flame still burning). Accepted: i7 is the sign-off.
2. Any layout twice in a row? i1 (house from a distance) and i2 (door filling the frame) both show the door in a dark wall. **Changed:** i1 has the sky and the house at about 60% with the door small; i2 has no sky and the door, hand and flood fill the frame, and the hand enters. i4 (steps, side view) and i5 (house front) differ. i0 and i2 both have the teal hand and match: kept on purpose as a callback (same hand, same match).
3. Text longer than 4 words or small? Longest is "Ek teeli ka farq" (4). A hedge chip and a one-word key word split the others (3 + 1). All at least 64 px, chips at least 96 px. **Changed:** i3 and i5 first had the card text "Lakshmi ji ka raasta" and "Roshni ki jeet", which read as plain facts. They now carry a small "Maana jaata hai" / "Kaha jaata hai" hedge chip next to the big word.
4. Anything from another topic? None of the registry's other kinds are used. The sunrise scene and `endcard` are shared kit pieces (as in video 26), not another topic's cards. Generic cards: zero of 8. The v1 card kinds (`doorway_split` and the others) are replaced, not reused.
5. Too much for 25 to 30 s? i2 had a strike (sparks), a catch and a flood. **Changed:** the match arrives already burning (no strike), leaving catch and flood. i4 had six hops; kept at five (the first diya is already lit). i1 first had the dotted moon ring drawing itself and the window going out; the ring is now a static slow-rotating dotted outline and the window is the only event.

**Round 2:** (a) Numbers on cards: none ("Roz 1 minute" is the script's own line and the shared end card; the steps and diyas are not counted on screen), so rule 4 is safe. (b) Facts: nothing on a card states a belief as a fact without a hedge; the lotus glow is a symbol, not a figure of a goddess, and the picture shows no history, no science and no firecrackers. (c) Time budget: every line now has at most two beats and one always-on motion. No more changes.

**Always-on motion (so nothing is frozen over about 0.6 s):** flame sway and glow breathe on every lit diya (sines, out of phase), star twinkle in i1, slow rotation of the dotted ring, chevrons streaming in i3, floating embers (two or three tiny sparks) from lit diyas, and a 3 to 5% camera push or drift on every hero.

## Build sheet for the editor

New kinds (all tags `diwali-diya`, `wisdom`, none generic): `dw_split_match`, `dw_night_house`, `dw_match_light`, `dw_lane_plan`, `dw_step_row`, `dw_house_lit`, `dw_parent_child`, `dw_dawn_diya`. File `visuals_diwali.tsx` can be rewritten (v1 kinds can stay registered but unused, or be removed). `show` flags: `castFront: true` on i6 and i7 only; `cast: []` on i0 to i5 (the hero covers the stage; the narrator on i1 and i5 is drawn inside the card); i7 `scene: sunrise`, i6 `scene: room`, i0 to i5 any (the 60 px side margins show it).

Shared pieces to write once:
- `Hero` (copy from `visuals_interview.tsx`, it is not exported; or move to `vkit.tsx`), `Ping`, `Pill`.
- `Diya` (exists, redraw at scale up to 3x; flame sway as sines, `lit` 0 to 1 with squash on catch).
- `DoorArch` with marigold toran (dots plus leaves), `dark` and `lit` states (0 to 1); used in i0, i1, i2, i4, i5.
- `NightHouse` (flat roof, parapet, door, two windows, step) with a `lights` prop (list of lit diya positions) shared by i1 and i5.
- `HandMatch`: teal sleeve (`#1f8a8a`), brown hand (`#c68863`), match with a burning flame; used in i0 and i2.
- `FlameHop` (small projectile spark that lights the target diya on landing) for i4 and i6.
- New cast look `bachcha` in `cast.tsx`: skin `#d19a73`, top `#e76f51`, bottom `#2f3e5c`, hair `#1d1a1a`, style `short`, height 330.

Per-line beats (fractions of the line, 30 fps):
- **i0 (138 f):** 0.10 to 0.36 seam 480 to 620 (dark side grows); 0.38 to 0.60 seam to 340 (lit side grows); 0.62 to 0.76 back to 480; 0.78 flare (flame 1.7x for 6 f, ring, 2 sparkles, "teeli" gold).
- **i1 (107 f):** chip "Pehle" springs in at f 4; "Amavasya ki raat" at 0.18; 0.70 window out, stars to 60%, vignette closes, door swells 3%.
- **i2 (106 f):** 0.12 to 0.30 hand and burning match arrive; 0.34 wick catches (ring, flame 0 to 1.2 to 1); 0.40 to 0.50 hand leaves; 0.52 flood (radial reveal 0 to 900 px over 14 f), chip swaps "Ek diya" to "Roshni".
- **i3 (113 f):** chip at 0.05; 0.30 to 0.60 fan extends to the bottom edge, chevrons appear; 0.35 to 0.95 lotus glow climbs the path; 0.72 "Raasta" pops (glow is mid-path); 0.95 ring at the door.
- **i4 (106 f):** hops depart at 0.075 + 0.1k, land at 0.15, 0.25, 0.35, 0.45, 0.55 (flight 8 f); 0.58 all flames flare, glow swell, door lights; chip "Poori kataar" at 0.50.
- **i5 (103 f):** chip at 0.04; windows 0.05 to 0.25, roof parapet left to right 0.25 to 0.70; 0.79 ring, halo, vignette lifts, "Jeet" pops with sparkle.
- **i6 (119 f):** 0.22 diya kindles; 0.45 chip slides in; 0.58 bubble pops; 0.65 to 0.75 spark arcs from the diya to the bubble; 0.75 mini doorway lights (ring).
- **i7 (93 f):** 0.45 pill "Kal se behtar" pops; 0.61 flame 1.35x, sparkle, rays pulse.

Dimming the narrator in i1: `filter: brightness(0.45)` on his group (cheap; fallback: a night-coloured rectangle with `mix-blend-mode: multiply`).

## Open questions
1. **Tall hero card.** `Hero` lives inside `visuals_interview.tsx` and is not exported. The editor must copy it or move it to a shared file. i6 uses H 1140 so the card bottom meets the ground line (y 1330); the others use 1120.
2. **Child cast entry.** `bachcha` is a new look in `cast.tsx` (editor-playbook 3.4 allows a new cast member). The stage places a second cast member at x 760 and pops it in with the kit's spring; if the pop looks wrong on a still hero, set it instant. I did not test it.
3. **Lotus glow in i3.** The lotus is a symbol of Lakshmi, not a figure. If the owner or auditor prefers no religious symbol, use a plain golden orb (the picture still works).
4. **Landing times are estimates** from character position. If `features.words` is on (needs `tools/word_times.py 23-diwali-diya`), snap each landing to the real word.
5. **Night backdrop.** The 60 px side margins of the dark hero cards show the daylight `city` scene. A small `night` scene (indigo sky, ground) would match the mood. Optional, not planned.
6. **Feature flag suggestion** (the day's plan decides): only `frame0` is on in the script today. If the plan allows one more flag, `sfx` fits this video best (match whoosh, flame pop, chime on the flood and on "jeet"). `camera` is optional because every hero already has its own push or drift.
7. **Thumbnail.** `thumbs/23-diwali-diya.png` was made for v1 and the audit already warns the script changed. The v2 cover is a different picture. Thumbnails are paused (rule 12); if they resume, re-make it from the new frame 0.

# Visual concepts: 20-padhne-ki-habit (REBUILD with the v2 look)

Read first: `scripts/week05/20-padhne-ki-habit.json` (the audited, current words), `winner.json` and `verdict.md`, PRINCIPLES 1/2/16/17, KIT.md, editor-playbook 3, visual_registry.json, visual-upgrade-2026-11-02.md, and the only existing plan (`visuals/26-interview-kamra-awaaz`, plus `visuals_interview.tsx` for the card pattern).

**Words used.** The spoken lines are the week05 file (verdict fixes already in): line 1 reads "Log maante hain, bade log jo padhte hain, wahi padhna chahiye." (the voice no longer says "Myth"), line 2 has "aksar", line 5 has "jaldi". `winner.json` still carries the older wording. I changed nothing in either.

**Numbering.** Lines are 0-based (i0 to i7), same as video 26's plan. Times are seconds from the start of that line's own sequence, taken from `timeline.json` (voice is cached, Gemini Knox). Word times inside a line are **syllable estimates (about 0.15 s off)**, not aligned words. Line 0's sequence starts 0.35 s before the voice does; I added that. Sequence lengths in frames at 30 fps: i0 94, i1 104, i2 141, i3 72, i4 111, i5 72, i6 125, i7 92.

**Frame budget.** 1080 x 1920. Hero card 960 wide at x 60, y 190, 1000 tall (to y 1190; i5 goes 1100). That is about 74% of the 1080 x 1200 usable area (81% on i5). Narrator corner: when the cast stands in front (`castFront`), keep card-local x < 260, y > 670 clear and nothing important in x 100 to 360, y 560 to 700 (mood bubbles live there). Caption box starts near y 1400.

**Colour code (one grammar for the whole video).** Cold grey-blue heavy books = "chahiye" books (the ones you think you should read). One warm orange book with a gold ribbon = "pasand" (the one you like). Every picture is readable with the sound off by this code alone.

## Step A. One idea

**The one thing the viewer must understand:** read the book that pulls you, not the one you think you should; drop a boring one without shame, any reading counts, and even one minute a day is a start. (The pull is the script's own opinion, worded as "Meri raay"; the pictures never claim it as a fact.)

**Three whole-video concepts**
1. **The orange book among grey books.** One warm orange book with a gold ribbon is carried through all 8 lines among cold grey heavy books. It is a tiny seed at frame 0, gets pulled by a magnet, is the story in the pile, flips its pages, is picked from the shelf and rises like the sun at the end.
2. **The tug.** A golden thread ties the reader to the book that pulls him. Strong on "kheenche", but abstract on every other line (the grey book, the comic, the shop) and the thread has nothing to pull against in lines 3 to 7. It also makes the narrator the thing that moves, and our cast cannot slide or lean.
3. **A reading meter.** A progress bar or battery that drains on the dull book and charges on the liked one. Easy to build, but it is a generic "meter" card (rule 1 caps those at 25%) and the viewer would never see a book doing anything.

**Pick: 1.** Concept 2 loses because the cast cannot show the pull and the object is gone after line 2. Concept 3 loses because it is generic and shows numbers instead of books. Concept 1 gives the sound-off viewer a colour rule (grey = should, orange = like) that every line repeats.

**Persistent object:** the orange book with the gold ribbon ("aapki kitaab"). i0 tiny seed at the narrator's feet; i1 hops when the stamp lands; i2 the hero (pulled to a magnet); i3 stands glowing beside the dull book; i4 the storybook in the pile; i5 open and flipping; i6 the book picked from the shelf; i7 the rising sun. The kit's one allowed face (`Eyes`, playbook rule 9) goes on the **grey boring book in i3**, so "boring" is a face, and the orange book stays a plain object that glows.

## Step B. Line by line

Score key (0 to 2 each): Says it / Fills / Phone / Differs / Moves with a cause / Topic-only / Buildable. Shown as `[S,F,P,D,M,T,B]=total`.

### i0 "Har achhi kitaab aapke liye achhi nahi hoti." (lands on "nahi"; the medal also pings on each "achhi")
Sound off, the viewer must see: "a famous good book, and this reader is not sure it is for him".
- **A (pick) Macro-wide, one giant bestseller.** A cold grey-blue shelf wall sits dimmed behind. In front, one thick grey book is pulled half out toward us (about 560 x 740 px) with a big gold medal on its cover. The narrator stands small at bottom left with a sweat drop and a "?" . The tiny orange book leans at his feet. Title text "Achhi, par aapki?" at the top. The medal pings on each "achhi" (about f16 and f55) and **drops off the cover on "nahi"** (about f65, a real arc with a spin), so the book looks plain. `[2,2,2,2,2,2,1]=13`
- B. Wide wall of identical heavy books each with a seal. Books too small, seals tiny, no hero. `[1,2,1,2,1,2,2]=11`
- C. Split: gold-medal book left, a big question bubble over the narrator right. Mostly text. `[2,1,2,2,1,1,2]=11`

Dropped: B (no hero object, nothing big enough to read), C (text carries the point, generic split).

### i1 "Log maante hain, bade log jo padhte hain, wahi padhna chahiye." (lands on "chahiye"; stamp text "Myth")
Sound off: "everyone copies what the big names read, and that is a myth".
- **A (pick) Diagram, leader and copies.** Dark navy card, a stage spotlight cone. A "bade log" figure (big silhouette with a gold name tag) stands on a small podium holding a heavy grey book. Below him a row of 3 small readers, each pops up with the same grey book one by one on "wahi padhna" (f57 to f78). The narrator stands at the left end of the row, empty-handed. On "chahiye" (f78) a big red "Myth" stamp slams across the picture (starts at 2.2x, ImpactRing, frame shake that dies by f95). The shock hops the orange book once on the floor at bottom right. Card text "Bade log" (name tag) and "Myth". `[2,1,2,2,2,2,1]=12`
- B. Big word: giant "MYTH" stamp on a pile of heavy books with a label. The words carry the point and the pile is generic. `[1,2,2,2,2,1,2]=12`
- C. Overhead of a queue of people all walking toward the same book. Everything small, hard to read. `[2,1,1,2,2,2,1]=11`

Dropped: B (works, but a stamp on a pile could sit in any "myth" video; A shows WHO is being copied), C (tiny people).
Note: "Myth" is a loanword in Roman letters; the voice no longer says it, the picture keeps it as the verdict said (see Open questions).

### i2 "Meri raay: jo kitaab aapko kheenche, wahi aap aksar khatam karte hain." (lands on "kheenche", then "khatam"; the longest line, 4.7 s)
Sound off: "one book is magnetic to you, and you finish that one".
- **A (pick) Transform, the wall magnet.** Warm cream card. A big red-and-silver horseshoe magnet is fixed on the right (about 320 px wide) with small arcs humming. On a table to the left: 3 grey books and the orange book at the far left. Through "jo kitaab aapko" the field arcs sweep and only the orange book glows brighter. On "kheenche" (f53) the orange book leaps in an arc (spin, it passes over the grey ones, which only shiver) and clicks onto the magnet (squash, ImpactRing). On "khatam" (f98) a green "Khatam" seal and a tick stamp onto its cover. The magnet moves **sideways**, not from the top, so it does not repeat i3. Card text "Kheenche" (label on the magnet) and "Khatam". `[2,2,2,2,2,2,1]=13`
- B. Split before/after: grey book's bookmark stuck near page one, orange book's bookmark at the end. Shows "khatam" well, but loses "kheenche" and is two small pictures. `[2,1,1,2,1,2,1]=10`
- C. A warm beam from the book to the narrator's face. Abstract, and the cast cannot react. `[1,1,2,2,2,2,1]=11`

Dropped: B (loses the pull and small), C (abstract, no visible effect on the reader).

### i3 "Boring kitaab chhodne mein koi sharm nahi." (lands on "sharm", then "nahi"; short, 2.4 s)
Sound off: "it is fine to put the dull book down".
- **A (pick) Macro, set the dull book down.** Pale green-grey card. A big grey book (about 520 x 640) with the kit `Eyes` on its cover, half-asleep, "Zzz" drifting. A hand and forearm (card drawn, teal sleeve like the narrator's, **not the cast**) lowers it from the top onto a soft cushion (f0 to f34), a thud squash at contact. A red tag "Sharm" is stuck on the cover; on "sharm" it shivers, on "nahi" (f51) a thick marker line strikes through it, the tag flutters off, a green tick pops. The orange book stands glowing at the right edge. Narrator: in the card, right side (see Step D). Card text "Sharm nahi" (tag struck, "nahi" in green). `[2,2,2,2,1,2,1]=12`
- B. Big word "SHARM NAHI" with a crossed-out blushing face. No book, no object to learn from. `[1,2,2,2,1,1,2]=11`
- C. The narrator under a stack of heavy books, then the stack drops off. A fun idea, but the cast cannot act it, so the stack just slides. `[2,1,1,2,2,2,1]=11`

Dropped: B (no book), C (needs a cast move the kit does not have).

### i4 "Kahani, comic ya kuch bhi, padhna toh padhna hai." (lands on the second "padhna")
Sound off: "a story, a comic or a magazine all count".
- **A (pick) Plan, flat lay seen from above.** Wood-table tint. A fan of three items drops onto the table, each with a growing contact shadow and a thud: the orange storybook on "Kahani" (f14), a yellow comic with a speech bubble on "comic" (f28), a pink magazine on "kuch bhi" (f46). A big gold tick pops on each as it lands. Along the top a banner builds word by word: "Padhna" (f58), "=" (f72), "Padhna" (f80). Items about 330 x 440 each, fan covers most of the card. Narrator in front at bottom left (left corner kept clear). `[2,2,2,2,2,2,1]=13`
- B. A tower of the three items stacked taller each time. Good fill, but ticks are lost and "all equal" is not said. `[1,2,2,1,2,2,2]=12`
- C. Hub diagram: giant "PADHNA" in the middle with three arrows from tiny items. Items too small. `[1,1,2,2,1,1,2]=10`

Dropped: B (no tick, "any reading counts" not shown), C (small items, text-led).

### i5 "Pasand ki kitaab mein panne jaldi palatte hain." (lands on "palatte"; 2.4 s)
Sound off: "pages fly when you like the book".
- **A (pick) Macro, the open orange book.** Deep warm-brown card so the glow pops. The orange book lies open face-on, about 900 x 700, ribbon fluttering. Pages flip lazily at first (one per 8 frames), on "jaldi" (f35) the flips speed up (one per 3 frames) with wind lines and a glow flare, on "palatte" (f44) a burst of pages fans out with sparkles, then keeps flipping gently so nothing freezes. Chip "Jaldi palatte" pops on "jaldi". Narrator hidden behind this card. `[2,2,2,2,2,2,1]=13`
- B. Split: grey book's page barely lifts and sags, orange book flurries. Repeats i3's grey book. `[2,1,2,1,2,2,1]=11`
- C. Page fan like a deck of cards in an arc. Looks nice but does not say "fast". `[1,2,1,2,2,2,1]=10`

Dropped: B (repeats the grey book from two lines ago), C (no sense of speed).

### i6 "Tip: aaj dukaan ya library mein jo kitaab pasand aaye, utha lijiye." (lands on "pasand", the pick on "utha lijiye"; 4.2 s)
Sound off: "go to a shop or a library and pick the one you like".
- **A (pick) Wide, the shopfront.** Sky-blue card. A shop front with a striped awning and a signboard "Dukaan" over a two-row shelf of grey books with the orange one in the middle row. On "library" (f29) the awning and board flip to an arched library window with a lamp and a board "Library" (swap on the narrowest frame of a squash, never a fade). On "pasand" (f63) the grey spines dim and the orange one glows and leans out. A big card-drawn hand enters from the right, pinches it on "utha" (f86) and lifts it out; on "lijiye" (f98) the book swings toward us, growing 1.6x, with sparkles. Chip "Utha lijiye". The script's note "scene is a market" is kept: "dukaan" is on screen twice. Narrator in the card, bottom right (see Step D). Phone scores 1 only because three text items (sign, swapped sign, chip) share one picture; each is 96 px or more. `[2,2,1,2,2,2,1]=12`
- B. Macro of a row of spines with a pinching hand. Strong, but it is a close-up right after i5's close-up. `[2,2,1,1,2,2,2]=12`
- C. Overhead bookshop map with a dotted route to one book. Small, and pins instead of pictures. `[1,1,1,2,2,2,1]=10`

Dropped: B (two close-ups in a row, and no "dukaan" sign), C (a map, too small).

### i7 "Roz 1 minute. Kal se behtar." (lands on "behtar"; end card, 3.1 s)
Sound off: "a little every day, better tomorrow".
- **A (pick) Wide, sunrise with the orange book.** The shared end card (AlphaMind, Minutes, Subscribe) sits at the top as usual (y 330 to 720). Below it the open orange book stands on the horizon, a thin gold ring behind it (no digits). The ring fills **once** on "1 minute" (f14 to f36, one full turn), then on "behtar" (f50) the book lifts and a sun disc rises from behind it with rays turning and sparkles; the rays keep turning to the end so the last second is alive. Card text "Kal se behtar". Narrator at bottom left, happy. `[1,2,2,2,2,2,1]=12`
- B. Three book stacks growing taller day by day. Reads well, but it is the "climbing tiles" idea of video 26's last line. `[2,2,2,1,2,1,2]=12`
- C. Big "1 MIN" in a ring with the book inside. The digit is spoken so it is allowed, but the picture is a generic timer. `[1,2,2,2,2,1,2]=12`

Dropped: B (borrowed layout from video 26), C (generic timer, no sunrise).

**Totals:** i0 13, i1 12, i2 13, i3 12, i4 13, i5 13, i6 12, i7 12. No line is under 10. Composition order: macro-wide, diagram, transform, macro, plan, macro, wide, wide; no two neighbours share a type except i6 and i7 (both wide, but a shopfront and a sunrise, with a hero card change between them).

## Step C. Frame 0 (rule 16)
Finished picture at t = 0, nothing scaling up from zero (`features.frame0` is already on in the script):
- Hero card 960 x 1000 at x 60, y 190, cool grey-blue tint. Behind: a dimmed shelf wall of grey spines in three rows. Front: one thick grey book pulled half out (about 560 x 740 at card x 360 to 920) with the big gold medal already on, mid-glint.
- Big title at the top: **"Achhi, par aapki?"** in 2 lines (about 92 px, dark ink).
- Narrator standing at bottom left, already fully drawn (no pop), a sweat drop beside the head and a "?" bubble above it (both outside the head so the front-drawn cast does not hide them).
- The tiny orange book (about 110 x 150) leans at his feet with its gold ribbon hanging: the seed of the persistent object.
- Top chip and the first caption are already in place. No empty boxes, no tick strip, no second card.
- Different from other covers: a giant bestseller with a falling-off medal and a sweating reader; nobody else has it.

## Step D. Character (narrator = "Mitra", `cast.tsx`)
**Kit limits (video 26):** no flip, no raised arm, no slide-in, so none is planned. What the narrator CAN do is: talk with the voice, breathe, blink, tilt the head a little, and be drawn in a different place and size. Acting here is done by **position, role and the drawn mood marks around him** (all drawn outside his head, because the front-drawn cast hides anything behind it). The mood arc is: unsure, doubting, aha, relieved, glad.

| Line | What the narrator does |
|---|---|
| i0 | Bottom left (cast in front), small. **Unsure:** sweat drop slides beside his head from f10, "?" bubble pops above it on the first "achhi". |
| i1 | Bottom left, first in the queue of readers, empty-handed. **Doubting:** "?" over his head from f57; on the stamp hit (f78) it turns into a gold sparkle (**aha**). |
| i2 | Bottom left, watching the magnet. A gold sparkle beside his head when the "Khatam" seal lands (f98). **Pleased.** |
| i3 | **In the card, right side** (about 520 px tall, drawn like video 26's `Candidate`), standing next to the cushion while the hand puts the book down. A small relief puff at f51 on "nahi". **Relieved.** Mouth stays still (in-card figures get no voice level). |
| i4 | Bottom left (cast in front), the fan is kept off his corner. Ticks pop next to the items he is looking at. **Calm.** |
| i5 | **Hidden** behind the full-bleed macro card. A break from the character on purpose. |
| i6 | **In the card, bottom right**, a customer in front of the shop door (about 480 px), the shop is the hero, the hand is card-drawn. Mouth still. **Curious.** |
| i7 | Bottom left (cast in front), a gold sparkle at his head on "behtar". **Glad.** (The built-in end card wave is only for the plain `endcard` kind; this line uses a new kind, so no wave is planned.) |

Narrator positions: left (i0, i1, i2, i4, i7), right inside the card (i3, i6), hidden (i5). Not a statue, but also honest: the cast is limited, so most of the acting is in the cards.

## Step E. Critique pass

**Round 1 (as a stranger):**
1. Sound off, could someone guess the point? i0 yes (medal falls off a giant book), i1 yes, i2 yes, i3 yes, i4 yes, i5 yes (flipping pages), i6 yes, i7 loosely (a sun rising after one ring turn). Accepted for i7 (sign-off line).
2. Any layout twice in a row? **Found:** i2 had the magnet lowering from the top and i3 had the hand lowering from the top, two "something comes down from above" in a row. **Changed:** i2's magnet is now fixed on the right wall and the book flies sideways in an arc. i3 keeps the top-down hand.
3. Text size and length? Longest line is "Achhi, par aapki?" (3 words). Smallest text is the "Dukaan/Library" sign and chips, 96 px or more. **Editor rule: card text at least 64 px at 1080 wide, chips and stamps 80 px or more** (same as video 26).
4. Anything borrowed from another topic? The old video-20 kinds (shelf_unsure, myth_galat_stamp, book_magnet, dull_book_down, story_comic_mag, pages_flip_glow, library_pick) are **not reused**; all 8 are new drawings. Only `endcard` is shared. Generic cards: 0 of 8. The shopkeeper is not used.
5. Too much for 25 to 30 s? **Found:** i2 had a "pages read" track under the magnet (hero fell to 460 px tall) and i1 had 5 copy figures. **Changed:** i2 lost the track (the "Khatam" seal on the book says "finished"), i1 has 3 copies. Narrator in-card on only two lines.
Also fixed: the narrator was bottom-left on 6 lines, so i3 and i6 moved into the card, and i5 hides him. Also fixed: i7 first had two lines of text on the ring ("Roz 1 minute"); the ring now has no text.

**Round 2:** (a) Numbers on cards: none, so rule 4 is safe (the ring has no digits; the spoken "1" is only in the sound). (b) Roman Hinglish: "Myth" and "Library" are Roman loanwords. (c) One face on a prop: only the grey book in i3. (d) Frame 0 has every part drawn at progress 0. (e) Frozen stretches: each line has an idle track (medal glint and sweat drop i0, spotlight sway i1, magnet arcs i2, Zzz and ribbon flutter i3, shadows i4, page flips i5, hand and glow i6, rays i7). (f) The swap in i6 happens on the narrowest frame of a squash. No more changes.

## What the editor must build (shared pieces, then 8 new card kinds)
Shared: a **Hero** card (960 wide, 1000 tall, optional 1100, tint prop) exported from a new `visuals_reading2.tsx` (copy the pattern in `visuals_interview.tsx`, where it is not exported); a **book** drawing (closed, front or spine, cold-grey and orange variants, gold ribbon, optional `Eyes`); a card-drawn **hand and forearm** (teal sleeve); a **Stamp**; `Ping` and `Pill`; the in-card narrator (copy `Candidate` from `visuals_interview.tsx`).
Kinds (register each with tag `reading-choice`, new names so nothing collides with the old ones): `pd_thick_book` (i0), `pd_myth_queue` (i1), `pd_magnet_pick` (i2), `pd_dull_down` (i3), `pd_flat_three` (i4), `pd_pages_glow` (i5), `pd_shop_pick` (i6), `pd_sunrise_book` (i7, includes the shared `EndCard`). In the script JSON: `show.kind` per line, `castFront: true` on i0, i1, i2, i4, i7 (not i3, i5, i6), and the `visual` notes updated.

## Open questions
1. **"Myth" in English.** The stamp in i1 is the only English word on a card. The verdict said to keep it. If the auditor reads rule 2 strictly, swap it for "Galat soch" (3 words total still fits). No other change.
2. **Words.** If the owner wants the older `winner.json` wording back (spoken "Myth", no "aksar"), nothing in the pictures changes except i1's stamp could land on "Myth" instead of "chahiye".
3. **Tall hero + frame 0.** Same open point as video 26: the 900 x 620 kit card is too small, so a Hero card is needed, and its first frame must be fully drawn (use `InstantCtx`). `frame0` is already on in this script.
4. **In-card narrator has no voice level.** On i3 and i6 the mouth stays still. If the owner minds, keep the default cast in front on those two lines and give up the right-side position.
5. **Hand drawing.** The kit has no hands, so i3 and i6 use a card-drawn hand and a teal sleeve. If it looks off-model, use a plain gloved hand in one colour.
6. **Scenes.** The script gives a new scene on almost every line, so there are 7 yellow wipes in 27 s. The hero cards cover most of the scene, so it matters less. The scene on i6 must stay a market (script note). I did not edit scenes; the editor may merge neighbours if the wipes feel busy.
7. **Camera flag.** Per-line `camera` values are suggestions only. The plan works with `frame0` as the only flag, because every line has its own motion.
8. **Beat times** are syllable estimates. Check on the contact sheet and nudge by a few frames; `word_times.py` is not run.

# Live thumbnail swap, 2026-11-28 (owner approved D1, D4, D5 in `decision.md`)

Thumbnail-only change. No re-upload. Nothing here is on YouTube yet: the publisher uploads them in Studio.
All files: 1280x720 JPG, under 175 KB (limit 2 MB). Each was checked at phone size (320x180 and 160x90) in `sheet.jpg`.

| File | Video id | Film (title) | What it shows | Size |
|---|---|---|---|---|
| `kumbhakarna.jpg` | tg0yG87SwH4 | Why Kumbhakarna Slept for 6 Months | NEW. Split face-off: Kumbhakarna (just woken, angry, night-blue side) vs Ravana (ten heads, war-red side). Text "भाई ग़लत है!" = his verdict in the film (lines 01.08, 06.04-06.05, 07.02). Replaces the raw video frame. | 168 KB |
| `ravana-B.jpg` | XQupdvKr5IU | How Ravana Really Fell \| उसका आख़िरी दिन — रावण का अंत | Variant B (big faces: ten-headed Ravana vs calm Rama, split frame). Text changed "रावण का अंत" -> "सिर फिर उगे!" (old text repeated the Hindi title); English line "THE FINAL BATTLE" removed (spaced letters unreadable on phone). Film lines 10.04-10.08: heads grew back. | 171 KB |
| `ramsetu-A.jpg` | gFjZZSNAYow | Why Ram Prayed 3 Days to the Sea \| तीन दिन की विनती और राम सेतु | Variant A as approved: Rama facing Samudra Dev over the sea, "तीन दिन की विनती". English line "WHY RAM PRAYED TO THE SEA" removed (it repeated the English title); text moved down so it no longer hits the name badges. | 166 KB |
| `lanka-test-2.jpg` | DRtiBhANBPM | Who Was the Stain on the Lanka? \| लंका का कलंक कौन? | Test & compare variant 2. Same big split faces as the live one (Ravana vs Vibhishana); text "भाई या धर्म?" instead of "कलंक कौन?" (which repeats the title). | 169 KB |
| `lanka-test-3.jpg` | DRtiBhANBPM | same | Test & compare variant 3. Full-stage version: Ravana points at Vibhishana (hands joined). Text "तू कलंक है!" = Ravana's own line in the film (01.07). English sub-line removed. | 148 KB |
| `sheet.jpg` | - | - | Contact sheet: all 5 at full size + 320x180 + 160x90. | 918 KB |

Lanka Test & compare variant 1 = the current live thumbnail (`../film-r-vibhishana-leela.png`, "कलंक कौन?"), unchanged.

## Notes for the owner / publisher
- `ramsetu-A.jpg`: "तीन दिन की विनती" is the same words as the Hindi half of the title. Kept because the owner approved variant A by those words. If the rule "text must not repeat the title" should win, ask for a new text (a bow-raised picture would be needed for a "फिर धनुष उठा" text; the current picture shows Rama pointing, not drawing the bow).
- Name badges were made about 25-30% bigger (2026-11-28 fix). At 320x180 they are readable but still small; the main 3-4 words read clearly.

## Fix 2026-11-28: Devanagari shaping
The first render had broken matras: ी and े looked like ो ("तोन दिन को विनतो", "उगो") and श्री looked like श्रा. Cause: the system font stack (`'Kohinoor Devanagari', ...`) did not shape correctly in this headless render. Fix: Mukta ExtraBold (SIL OFL 1.1, copied out of macOS's own Mukta-Devanagari.ttc) is bundled at `studio/public/fonts/Mukta-ExtraBold.ttf`. It loads before each still is taken (`studio/src/leela/thumbFont.ts`), and the fill, outline and shadow all use it. All 5 files were re-rendered and every akshara was read at full size against the source text.
Old live film thumbnails (`../film-r-vibhishana-leela.png` "कलंक कौन?", `../film-r-ravana-end.png` "आख़िरी दिन", `../film-r-ram-setu.png` "राम सेतु") were checked the same way: they are shaped correctly.

## How they were made (to re-render)
Remotion stills, one at a time, from `channel/studio` (Leela rig, canonical `CAST` presets, no change to Figure.tsx / Cast.tsx):
`npx remotion still src/index.ts <id> out.png` with ids `LiveKumbhakarna`, `LiveRavanaB`, `LiveRamSetuA`, `LiveLankaTest2`, `LiveLankaTest3` (registered in `studio/src/Root.tsx`). New component: `studio/src/leela/KumbhThumb.tsx`. `RavLeelaThumbB`, `RamSetuThumbA`, `VibLeelaThumbA/B` got optional text props (defaults = old output, so old thumbnails render the same). PNG -> JPG (quality 90) with PIL. Devanagari font: `thumbFont.ts` (bundled Mukta ExtraBold); Rav/RamSetu/Vib thumbs also take an optional `badge` scale.

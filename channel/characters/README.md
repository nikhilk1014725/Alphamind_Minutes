# Character library (one common place for every character and creature)

Owner (2026-11-16): "koi common jagah jahan actual characters ko save karte hain, aur subagents ko bolenge ki jo bhi characters final honge wahan rakhte rehna."

## Where things live
| What | Where |
|---|---|
| **The registry (start here)** | `channel/characters/REGISTRY.md`: one row per character or creature: status, code file, component/preset name, still, used in |
| Draft stills (work in progress, not yet approved) | `channel/characters/drafts/<name>/` (e.g. `garuda-fan.png`, `sheet.png`) |
| **Approved stills (final look, owner said yes)** | `channel/characters/approved/<name>/` (copy the final sheet/stills here and keep the same file names) |
| Reference images (study only, never copy) | `channel/characters/refs/` (Maya Effects frames live in `channel/creative/maya-ref/`) |
| **The code of a character** | New work (2026-11-18): `channel/studio/src/leela/` — rig `Figure.tsx`, human/god/vanara presets in `Cast.tsx`, creatures in `Creatures.tsx`; sheets via the `LeelaCastSheets` / `LeelaCreatures` compositions, stills in `drafts/leela/`. Old looks (`studio/src/soft/`, v2 cast, Epic Miniature) are for old videos only. The registry says the exact file and preset name. |

## Rules for every agent (and the main chat)
1. **Before making or changing a character, read `REGISTRY.md`.** Reuse an approved character; never redraw one that is `approved` without the owner's yes.
2. **When you make a character:** put the stills in `drafts/<name>/`, add or update its row in `REGISTRY.md` with status `draft`, the code file, the component or preset name, and the still paths.
3. **Only the owner's words move a character to `approved`.** Then the main chat copies the stills into `approved/<name>/`, sets the status to `approved (owner, <date>)` in the registry, and notes which films use it.
4. **Never copy another channel's characters, puppets, poses or music.** Study references only.
5. Old shots must keep rendering identically: new looks are opt-in (`orn`, new components), never edits to what a published video used.
6. Do not delete a character; mark it `retired` in the registry with a reason.

## Leela cast only for new work (owner, 2026-11-18; replaces "only the v2 cast")
Every new film and Short uses the Leela cast (`studio/src/leela/`), drawn lit with warm back-glow, natural human stance, never black silhouettes for characters. A missing character = a new preset in `Cast.tsx` (or a creature in `Creatures.tsx`) on the same rig, never an old puppet. Style rules: `channel/agents/leela-style-guide.md`; PRINCIPLES 38-39.

## Quality bar for new characters (owner, 2026-11-16)
Owner approved these tips. Every agent that draws a character follows them. Each one is checked by looking at the still, not by guessing.
1. **Limbs:** tapered segments, never equal-width sticks. Show the elbow and knee bend with a curve. Give each limb a darker shade on one side, so it has volume.
2. **Hands and feet:** mitten or simple shape, with a clear grip or plant. Feet must touch the ground in walk, leap and bow. No floating legs.
3. **Animal head in profile:** a round skull and a short muzzle. Keep the mane spikes small, few and inside the outline, so the silhouette reads as the animal and not as a lion or hedgehog.
4. **Faces:** readable at 250 px. Show the mood with brow and mouth, not with detail that is lost when small.
5. **Costume:** fold lines and a pattern that repeats on the dhoti or skirt. Add a hem fringe. No flat bands.
6. **Ornament:** dot rows and borders in 2 or 3 sizes. Never cover the face, the hands or the weapon grip.
7. **Crowds and small roles:** at 60 px high, the character needs a bold silhouette and one clear prop.
8. **Checks before reporting:** look at the outline sheet AND the no-outline sheet after the last change. Check the figure at 250 px and as a silhouette. Compare with the Maya reference side by side. Give the md5 check result for the old stills.
9. **Honest report:** list the weakest parts in plain words. Do not say "done" until the checks above are done.

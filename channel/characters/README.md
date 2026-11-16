# Character library (one common place for every character and creature)

Owner (2026-11-16): "koi common jagah jahan actual characters ko save karte hain, aur subagents ko bolenge ki jo bhi characters final honge wahan rakhte rehna."

## Where things live
| What | Where |
|---|---|
| **The registry (start here)** | `channel/characters/REGISTRY.md`: one row per character or creature: status, code file, component/preset name, still, used in |
| Draft stills (work in progress, not yet approved) | `channel/characters/drafts/<name>/` (e.g. `garuda-fan.png`, `sheet.png`) |
| **Approved stills (final look, owner said yes)** | `channel/characters/approved/<name>/` (copy the final sheet/stills here and keep the same file names) |
| Reference images (study only, never copy) | `channel/characters/refs/` (Maya Effects frames live in `channel/creative/maya-ref/`) |
| **The code of a character** | `channel/studio/src/soft/` (rig kinds in `SoftPuppet.tsx` + `Ornate.tsx` presets; creatures as their own file, e.g. `soft/Garuda.tsx`, `soft/Vanara.tsx`). The registry says the exact file and component name. |

## Rules for every agent (and the main chat)
1. **Before making or changing a character, read `REGISTRY.md`.** Reuse an approved character; never redraw one that is `approved` without the owner's yes.
2. **When you make a character:** put the stills in `drafts/<name>/`, add or update its row in `REGISTRY.md` with status `draft`, the code file, the component or preset name, and the still paths.
3. **Only the owner's words move a character to `approved`.** Then the main chat copies the stills into `approved/<name>/`, sets the status to `approved (owner, <date>)` in the registry, and notes which films use it.
4. **Never copy another channel's characters, puppets, poses or music.** Study references only.
5. Old shots must keep rendering identically: new looks are opt-in (`orn`, new components), never edits to what a published video used.
6. Do not delete a character; mark it `retired` in the registry with a reason.

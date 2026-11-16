# Character registry (keep this table current; see README.md)

Status words: `draft` (made, owner has not said yes) / `approved (owner, date)` / `in use (accepted by default in a published video, owner has not re-approved the new look)` / `needs redo (owner said it is not good enough)` / `retired`.

| Name | Kind | Status | Code (file : name) | Still(s) | Used in |
|---|---|---|---|---|---|
| Rama | human, rig kind `ram` | in use (plain soft look); ornate preset = draft (owner has seen it, no yes yet) | soft/SoftPuppet.tsx : `ram`; soft/Ornate.tsx preset | out/vib-stills/characters.png, out/vib-stills/ornate-cast-1.png | Indrajit film, Vibhishana film (planned) |
| Lakshmana | human, `laks` | in use; ornate = draft | SoftPuppet.tsx : `laks` | out/vib-stills/characters.png | Indrajit film, Indrajit Shorts |
| Sita | human, `sita` | in use | SoftPuppet.tsx : `sita` | stage stills of the Indrajit film | Indrajit film |
| Indra | human, `indra` | in use | SoftPuppet.tsx : `indra` | | Indrajit film |
| Indrajit (adult and young) | human, `indy` | in use; ornate = draft | SoftPuppet.tsx : `indy` | thumbs/film-r-indrajit-v2.png | Indrajit film |
| Hanuman | vanara, `hanu` | in use; ornate = draft; **needs redo** (front-facing round face reads like a cat; Maya's Hanuman, refs/maya-hanuman-5.png and -6.png, has a profile monkey head, outline, ring joints; see creative/ornate-look-notes.md) | SoftPuppet.tsx : `hanu` | out/vib-stills/characters.png | Indrajit film |
| Vibhishana | human, `vib` | in use; ornate = draft | SoftPuppet.tsx : `vib` | out/vib-stills/characters.png | Indrajit film (cameo), Vibhishana film |
| Ravana | human, `ravan` | in use; ornate = draft | SoftPuppet.tsx : `ravan` | out/vib-stills/characters.png | Indrajit film |
| Brahma | god, `brahma` | in use; ornate = draft | SoftPuppet.tsx : `brahma` | | Indrajit film |
| Jambavan / counsellor | human, `jamb` | in use | SoftPuppet.tsx : `jamb` | | Vibhishana film (planned) |
| **Garuda** | creature | draft (2026-11-16 sample: fan, perch, front poses; owner has not said yes; the old one was "needs redo") | soft/Garuda.tsx : `Garuda` (new, opt-in); old: stage/props2.tsx : `Garuda` (untouched, still used by Indrajit film) | channel/characters/drafts/garuda/ (garuda-fan, garuda-perch, garuda-front, garuda-small) | Indrajit film (old look only) |
| **Vanara (monkey soldier)** | creature | draft (2026-11-16 sample: stand, run loop, leap, hold trunk, throw, sit, spear soldier, crowd of 5, crowd of 30 at 60 px; owner has not said yes; the old army looked like cats, now a langur build: flat face, brow, round ears, long arms, tail) | soft/Vanara.tsx : `Vanara` (new, opt-in; variants `leader` / `soldier` / `crowd`); test: soft/VanaraTest.tsx (stills only); old army (stage/props2.tsx `Army`) untouched | channel/characters/drafts/vanara/ (vanara-stand, vanara-run, vanara-run-loop-4keys, vanara-leap, vanara-hold-trunk, vanara-throw-boulder, vanara-sit, vanara-soldier-spear, vanara-crowd-5, vanara-crowd30-60px, vanara-small-proof-250px) | not used by any film yet (Indrajit film armies still use the old `Army`) |
| Crow (Kakbhushundi style) | creature | not built | soft/Crow.tsx (planned) | | future |
| Naga / serpent coils | creature | not built | soft/Naga.tsx (planned) | | Indrajit film naga-pash (plain) |
| Elephant, horse | creature | not built | planned | | future |

## Not built yet (owner 2026-11-16: "konse characters abhi tak cover nahi kiye jo Maya ne acche banaye hain"). Priority = what the next films need. Status for all: `not built`.
Source: the Maya Effects Kakbhushundi video (credits, transcript and 4 frames only; I did not see every frame), our Ramayana plan (`ideas/epic-stories.md`) and the Mahabharat lane.
| Priority | Character | Why | Needs |
|---|---|---|---|
| 1 | Sugriva, Angada, Jambavan, counsellors (distinct faces) | Vibhishana film (vanara court), Sundara and Yuddha films | vanara anatomy first (Vanara job) |
| 1 | Shiva (cobra on neck, trident, matted hair, crescent, Nandi bull, lingam) | Maya has it; Puranas lane | new god preset + Nandi + lingam prop |
| 1 | Narada (veena, rishi), Valmiki, generic rishi/guru/Brahmin, Lomasha | many Ramayan stories need sages | rishi presets (beard, jata, rudraksha, veena) |
| 2 (prompt 02 ready) | Ravana with ten heads (ref refs/maya-ravana-ten-heads.png), Kumbhakarna, Mandodari, Surpanakha, Maricha and the golden deer | next film: Ravana's end; Aranya Kanda | ten-head crown rig, giant scale, queen preset, deer creature |
| 2 | Baby Rama and children, Kausalya, Dasharatha, Kaikeyi, Bharata | Bala and Ayodhya Kanda | child proportions, royal women/king presets |
| 2 | Vishnu (four arms), Lakshmi, Hiranyakashipu and Narasimha, Durga | Puranas lane, Maya's Narasimha | multi-arm rig, lion-man creature |
| 2 | Garuda, Jatayu, Sampati, Crow (Kakbhushundi), swans | creature pass | see Garuda/Crow jobs |
| 3 | Naga / Shesha serpent coils, elephant, horse, cow, deer | armies and scenery | creature pass |
| 3 | Mahabharat: Karna (old pilot look needs the soft/ornate redo), Arjuna, Krishna, Bhishma, Draupadi, Drona, Duryodhana, Yudhishthira | Mahabharat films | presets on the soft rig |
| 3 | Poet-saints and historical figures (Tulsidas, Kamban), Thai Nang Yai style figures | only if a film needs them | presets |
Also not good enough yet: our sets (plain ground), vehicles (chariots, Pushpak, Indra's chariot), temples (lingam shrine), banyan and trees, sea and rivers, fire and altar, weapons (bows, maces, Brahmastra arrow), armour, and crowd scenes at scale.
Prompt queue and ready-to-paste prompts: `channel/characters/prompts/` (`QUEUE.md`). References for Pushpak vimana, the golden deer and Surpanakha are saved in `channel/characters/refs/`.

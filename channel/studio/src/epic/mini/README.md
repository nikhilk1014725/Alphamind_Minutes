# Epic Miniature (standard look for epic-story videos, PRINCIPLES rule 19)

Composition `EpicMini` (props: `id`, `mute`). Reads `public/<id>/timeline.json`, `voice.wav`, `music.wav`.
Render: `npx remotion render src/index.ts EpicMini out.mp4 --concurrency=1 --props='{"id":"<id>"}'`.
Cast sheet preview: composition `MiniLineup`.

Files
- `theme.ts` palettes (day, dusk, night, map), lanes, colours.
- `sky.tsx` sky, sun, clouds, birds, haze, flags, domes, arches, trees, grass.
- `frame.tsx` border, mark, caption tablet, place plaque, tags, the ember.
- `Person.tsx` characters: ram, lakshman, sita, surp, ravan, minister. Tiers `vana` (matted hair) and `raja` (crowns). Poses, moods (incl. `quiet`).
- `props.tsx` hut, tulsi, diya, pot, mat, boulder, tent, fire, lamp, Lanka fort, chhatra, throne, silhouettes.
- `scenes.tsx` clearing, arch window, camp, court, map.
- `shots.tsx` the 10 shots of video 29 (`SHOTS`, `CAMS`). `MiniVideo.tsx` has the per-line plaques (`PLAQUES`).

New epic video: plan it with the visual director (`agents/visual-director.md`, "Epic stories"), write its shots in a new file
(copy `shots.tsx` as the pattern: one component per script line, `CAMS`, `PLAQUES`), and register it in `registry.ts` under the video id.
`MiniVideo` picks the shots by id. The shared `EndCard` is drawn on the last line.

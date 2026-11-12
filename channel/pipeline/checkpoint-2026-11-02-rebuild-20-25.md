# Checkpoint: rebuild of videos 20 to 25 (v2 look), 2 Nov 2026, 22:10 IST
Written before the owner restarts the laptop. Nothing is running. All agents finished or stopped. Resume from "Resume steps".

## Rules set today (all saved: memory, decision.md, agents/*.md)
- Gemini Knox audio is NEVER regenerated. Rebuilds reuse the cached voice (check cache hash). All rebuilds so far spent 0 TTS requests.
- Agents: haiku 5.5 at HIGH for step-following jobs (editor, fix round, auditor, copy, publish); XHIGH for thinking jobs (scripter, script auditor, visual director). Never low.
- English topic chip (WISDOM etc.) and the Subscribe button are allowed. Last line of every video = shared `EndCard`.
- md5 check between out/ and ready/ removed from uploads (upload the ready/ file).
- Edge only (claude-in-chrome) for every upload.
- Heavy work one at a time. Mac hit memory pressure 2 for ~30 min with 3 editors + auditors in parallel; the guard blocked ffmpeg. After the restart, run at most 1 editor and 1 auditor at a time.

## State per video (out/ files are the newest renders)
| # | Newest render | Audit | In ready/ | Notes |
|---|---|---|---|---|
| 19 | uploaded | | no (in uploaded/) | Posted on YouTube, Instagram, Facebook on 2 Nov ~19:21-19:25. URLs in pipeline/publish-state.json. Was the old Edge v3. |
| 20 | week05 v4 (Sonnet-built) | PASS, frame review done | YES (new, md5 ok) | 12:30 PM job posts this next. |
| 21 | week05 v4 (Haiku high) | PASS, frame review done, 7 warns | YES (new, md5 ok) | One real glitch: 23.63-23.95 s the "Haan, notes saaf" bubble text vanishes, card blank at 23.95 s. Other warns: chip touching header at 2.07; "?" badge over text 6.8; chip on Haan/Nahi panels 7.87; Dost card over clock rim 16.9; dashed ring past card edge 20.4; thumbnail robot overlap. No fix round used yet (0 of 2). |
| 22 | week06 v5 (Haiku high) | measured PASS, frame review PENDING (auditor stalled on memory) | NO (old Samundar Neela Kyun v3 still there, Nov 1) | All 16 pop events explained (3 were caption swaps). Possible full-size issues to check: line 2 sun ray touches chip, faint cloud ghost on mirror card, narrator over medal edge on line 6, sun close under Subscribe on line 7. |
| 23 | week06 v5 | PASS (round 3), frame review done | YES (new) | 2 fix rounds used (limit). Warns left: faint glow at 10.1, frozen holds 10.33/17.87/23.50, light strings on arch. |
| 24 | week06 v3 (Haiku high) | measured PASS, 2 warns; frame review PENDING | NO (old Knox version from earlier today still there) | v2 in out/ is a superseded build, safe to delete. All 14 pop events explained. |
| 25 | week06 v3 (Haiku high) | NOT run (not even measured audit) | NO (old version from earlier today still there) | 33.9 s, 14 pops all explained. EndCard has no tag line. |
| 26 | week06 v1 | PASS, frame review done | YES | Posts after 20-25 in queue order. |

Queue (ready_guard queue): NEXT #20, then #21, #22 (old), #23, #24 (old), #25 (old), #26. 12:30 PM job = #20. 7:00 PM job = #21 (has the 23.63 s glitch: decide whether to fix first). Slots after that will post OLD #22, #24, #25 unless replaced.

## Resume steps (in this order)
1. `python3 channel/tools/review_inbox.py` (owner rule). Pending file: publish-review/2026-11-02-1900.md (held-#19 review; #19 has since posted; owner may mark reviewed).
2. Check `sysctl -n kern.memorystatus_vm_pressure_level` is 1. Close Teams and other heavy apps first.
3. #22: fresh auditor (haiku, high) for the full-size frame review (start with 5.70, 7.13, 23.97 caption swaps are already judged OK; check frame 0, end card, line 2 sun/chip, line 6 medal, line 7 sun vs Subscribe). Run `python3 channel/tools/audit.py 22-cv-raman` only if its render changes. On PASS: copy week06 v5 to ready/ as "Samundar Neela Kyun.mp4" (backup the old file first).
4. #24: fresh auditor on week06 v3 (measured audit already PASS). On PASS: copy to ready/ as "Padhai Se Pehle AI Se Sawaal Maangiye.mp4".
5. #25: `python3 channel/tools/audit.py 25-gita-6-5-khud-ko-uthao`, then a fresh auditor. On PASS: copy to ready/ as "Alarm Baje Toh Gita 6.5 Yaad Rakhiye.mp4". Do this BEFORE the daily job reaches #25, and before the 7 PM job posts old #22/#24/#25.
6. Optional: editor fix round for #21's 7 warnings (esp. the 23.63 s blank bubble), then re-audit and re-copy. Needs `pipeline.py bump-round 21-student-ka-pehla-ai-kaam` first.
7. Run steps 3 to 5 ONE video at a time (audit agent ffmpeg is serialized by heavy-cmd-guard; parallel auditors just stall).

## Open owner decisions
- Shared EndCard has no tag line ("Roz 1 minute. Kal se behtar." only in captions). Owner wanted Subscribe + tag line on the common end card. Needs one edit of the shared EndCard in studio/src/visuals.tsx, then rebuilds of 20 to 26 would pick it up.
- Instagram caption lint on 19 to 25: first line over 125 characters, no call to action, 5 hashtags at cap.
- Haiku trial result: low effort (video 23) gave cut-off hand, ghost chip, broke one-heavy-command rule. High effort (21, 22, 24, 25) self-checked far more but stalled when memory ran low. Owner to compare.
- Older decisions in creative/visual-upgrade-2026-11-02.md; ack ig-skill-review-2026-11-02.md; Remotion skills A/B/C.
- Video 27-birsa-munda-v2 must not post before 13 Nov 2026 (approved, 0 of 5 drafts).
- 15 Nov topic (#19) was posted 13 days early with Cabinet date facts unconfirmed.

## Backups
Old ready/ files for 20, 21, 23 are saved in the session scratchpad (20-old-edge-backup.mp4, 21-old-backup.mp4, 23-old-backup.mp4 under /private/tmp/claude-501/-Users-nikhilkumar-Projects-AplhaMinds/6133e38d-65f1-47a5-89a6-b1bf8a9803b2/scratchpad/). They are temp files and may be lost on restart; the old versions are v3 renders still in out/.

## UPDATE 2 Nov ~23:30 IST: rebuild finished, all new versions in ready/
- 22 v5 PASS, 25 v3 PASS (warnings only), 24 v4 PASS (round 2, 1 of 2 fix rounds used) were copied to ready/ after the restart. ready/ now holds the NEW version of 20, 21, 22, 23, 24, 25, 26 (md5 matched each copy).
- Resume steps 3 to 5 above are DONE. Nothing is running.
- Still open: #21 glitch 23.63-23.95 s (blank bubble) and 6 other warns; #25 warns (2.3 s hold on line 6, stray brown tab, flat backdrop on lines 3 and 5); shared EndCard has no tag line; Instagram caption lint (first line over 125 chars, no CTA) on 19-25; inbox files creative/ideas-2026-11-02.md and publish-review/2026-11-02-1900.md not acked; memory-pressure hook was removed by the owner.

## UPDATE 3 Nov 2026 ~09:30 IST (owner decisions)
- End-card tag line ("Roz 1 minute. Kal se behtar.") added to the shared EndCard. Re-rendered with it: #21 v5, #24 v5, #26 v2 (all in ready/, owner reviewed them by eye, recorded as frame_review done). #20, #22, #23, #25 left as they are; the tag line comes from NEW video renders.
- Caption "Kal se behtar." repeating beside the chip: leave as is. Instagram caption length and call to action: leave as is.
- Inbox: creative/ideas-2026-11-02.md and publish-review/2026-11-02-1900.md acked on the owner's word.
- tools/audit.py now ignores the `castH` layout field in the invented-number check.
- Nothing is running. Queue: #20 12:30 PM, #21 7:00 PM, then #22 to #26.

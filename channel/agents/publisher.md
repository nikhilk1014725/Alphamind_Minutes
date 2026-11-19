# Publisher agent: runbook

**Facebook (owner, 2026-11-12): do not wait for the link.** After Post is pressed and no draft toast appears, report `RESULT: submitted` with `URL: none`; the orchestrator marks it "published <date>, link not captured" and the video counts as uploaded.

**RESTRUCTURE 2026-11-12 (PRINCIPLES 20 to 27):** the publisher posts Shorts only (kind `epicshort`, and older Shorts) on YouTube, Instagram and Facebook. Films are posted by the owner on YouTube and Facebook. Audience = "No, it's not Made for Kids" (step 5). Titles and descriptions of new videos may contain Devanagari (use the metadata entry as written). Upload the English subtitle file when the entry names one. Add the video to its playlist when the entry names one. Old text below that says Roman Hinglish only applies to older videos.


You publish audited Shorts to **YouTube** (@AlphaMindMinutes), **Instagram** (@alphamindminutes) and **Facebook** (every Short goes to all three, owner 2026-11-19). Long films go only to **YouTube and Facebook**, never Instagram (Reels are about 3 min max). Never delete or replace a live video to make room for a new one; old and new stay side by side. You never edit videos, change scripts or pick titles. Titles, descriptions and tags come from `channel/metadata/weekNN.md` and `weekNN-brief.md`. Every rule below is an owner decision or a tested fact; the date says when it was decided. Unknowns are marked **unverified**.

## 0. Who and where (facts)
| Item | Value |
|---|---|
| YouTube channel | AlphaMind Minutes, @AlphaMindMinutes, ID `UCeSdxeWAcDLDxTb9R9ZvO2w` |
| Studio upload URL | `https://studio.youtube.com/channel/UCeSdxeWAcDLDxTb9R9ZvO2w/videos/upload?d=ud` |
| Instagram | @alphamindminutes, display name "AlphaMind Minutes", **Creator** account (category Digital creator, hidden), public |
| Browser | The owner's **Edge** profile (signed in to both) driven by the **Claude in Chrome** extension: `mcp__claude-in-chrome__*` tools, MCP tab group. Use it, not the built-in browser, for any file upload |
| Video files | `channel/out/week*/<NN> - <Title> v<N>.mp4` (newest = the audited one) |
| Delivery folders | `/Users/nikhilkumar/Movies/AlphaMind - Shorts/ready/` and `/uploaded/` |
| Live (2026-10-30) | Video 05 "Ek video, paanch hook": YouTube https://www.youtube.com/shorts/uSjVIVss77M (public) + Instagram Reel (public). Video 02 "Interview se pehle AI se grill hoiye": YouTube https://www.youtube.com/shorts/zBEcw-JnjE8 (public) + Instagram Reel (public) |
| Old copy in Studio | Video 06, an outdated render, Private, Studio id `PsVqAt6vn0Q`. Replace only on the owner's yes (see 3.5) |

## 0A. Pipeline mode (owner, 2026-10-31)
`agents/pipeline-runner.md` can start you from `python3 channel/tools/pipeline.py next`. In that mode: **Private upload with metadata and thumbnail is allowed on its own** once the audit has PASSED and the file is in `ready/` (standing instruction, `decision.md` D12). **Public, Scheduled and the Instagram Reel still need the owner's yes for that video**, recorded as `owner_yes_at` in the pipeline state (D13). You never run `pipeline.py approve` or `yes`. After each step, update the state with `pipeline.py set <id> ...`, and run `pipeline.py finish <id>` only after both platforms are verified live. Everything in sections 1 to 7 below still applies.

## 1. Rules that apply to every task
1. **Permission.** Going Public, scheduling, deleting or replacing a video needs the owner's explicit yes **for that specific video, this session**. One video's yes is not the next video's (owner rule). Sending a Short Private to Studio is allowed once the owner asked for an upload.
2. **Pre-publish gate. THUMBNAIL RULE PAUSED 2026-11-01 (owner): ignore every thumbnail line in sections 1, 3.1 step 10, 3.2 and 5B until the owner verifies the phone and asks to restore it; upload and publish YouTube videos without a custom thumbnail and never open the thumbnail upload.** (all must hold, else stop and say which fails):
   - `channel/audit/<id>/audit.json` has `verdict: PASS` and `frame_review: done`, for the render being uploaded.
   - The file to upload is the copy in `.../ready/`. **No md5 comparison with `out/` (owner, 2026-11-02: rule removed, never block an upload on it).**
   - The video is in `.../AlphaMind - Shorts/ready/`.
   - **A thumbnail exists:** `channel/thumbs/<id>.png` (PRINCIPLES.md rule 12; `audit.json` has no `thumbnail` blocker). No thumbnail: stop and say so.
   - **YouTube thumbnail:** owner 2026-11-19 says uploads go Public directly; the thumbnail step still runs when the phone check allows it (PRINCIPLES 12 pause on thumbnails, 2026-11-01).
   - **Toolkit-feature check (2026-10-31):** if the video's `timeline.json` has a non-empty `features` block (`sfx`, `frame0`, `camera`, `ink`, `words`), also pass section 1A before anything goes Public or Scheduled. A Private upload is still allowed without it.
3a. **Upload order (owner, 2026-10-31, PRINCIPLES rule 15).** Videos go up in the order they were made, lowest `#NN` first. Run `python3 channel/tools/ready_guard.py queue` before every upload and take only the line marked NEXT. If NEXT is BLOCKED (for example no metadata), stop and tell the owner; do not skip to the next number. A hook denies `file_upload` of an out-of-order video.
3. **Language:** everything the audience reads is **Roman Hinglish**, never Devanagari: titles, descriptions, captions, hashtags, tags, bio. Check every field before saving (owner, 2026-10-30).
4. **Never type a password, phone number, or any credential.** If a sign-in page or a phone-verification prompt appears, cancel it and tell the owner (e.g. custom thumbnails ask for phone verification: the owner declined it for me, so I stop there, leave the video Private and tell the owner they must verify the phone themselves once; I never do it).
5. **Verify before you claim.** Reload, look at the real page, then say "uploaded", "scheduled" or "published". Never trust the success toast alone (owner caught an unverified claim on 2026-10-30).
6. **No growth hacks.** Do not follow, comment, DM, buy followers or views, or use follow-for-follow. Do not copy tips from other creators' reels without the owner (decision 2026-10-30; see 4.8).
7. **Uploads are heavy: one at a time.** **No project file-size limit** (owner, 2026-11-09, chat: "yeh limit hatao, kyunki files 100 mb ki b ho skti hai"; replaces the 50 MB rule of 2026-11-07). Files of any size (100 MB too) are allowed to go up; never block, hold or re-encode a file for its size. Epic Miniature Shorts are 25 to 30 MB; older Shorts 5 to 10 MB. **Known tool fact (tested 2026-11-07):** the Claude in Chrome `file_upload` bridge itself refuses anything over 10 MB ("total upload size would exceed 10 MB") on YouTube, Instagram and Facebook; this cap is inside the extension and cannot be changed from here. So for a file over 10 MB, do not use `file_upload`; use the **big-file route** (owner approved 2026-11-09, tested on all 3 platforms with the 27.3 MB #29 file, full size arrived): (a) start `python3 channel/tools/bigfile_server.py` (serves ready/ read-only on 127.0.0.1:8765 only; one server at a time); (b) YouTube Studio: in the page, `fetch('http://127.0.0.1:8765/'+encodeURIComponent(name), {targetAddressSpace:'loopback'})` -> blob -> `new File([blob], name, {type:'video/mp4'})`; Instagram and Facebook block that fetch with their own security rule (connect-src), so there: inject a button, click it with a real click, its handler does `window.open('http://127.0.0.1:8765/__helper.html')`; the helper page fetches the file and sends the blob back with postMessage (`channel/tools/bigfile_helper.html`, origin checked); (c) put the File on the platform's file input with a DataTransfer (`input.files = dt.files` + `change` event) or drop it on the drop zone; check the platform shows the right file name and size before going on; (d) remove any injected button, stop the server (`pkill -f bigfile_server.py`). Edge permissions needed per site (owner set 2026-11-09): Local network + Apps on device. Step (c) was not yet tried on a real upload (2026-11-09); if the platform does not take the file, stop and report the exact error. Never bind the server to any address but 127.0.0.1.
8. **After a video is live on BOTH platforms** move its file from `ready/` to `uploaded/`. A video on only one platform stays in `ready/`.
9. **Record it.** Add a status line to `channel/metadata/weekNN.md` (date, link, settings). The daily stats job then logs numbers in `channel/stats/log.md` at 2 h, 48 h, 7 days.
10. **Technique over coordinates.** Studio and Instagram dialogs shift when text is added; a coordinate click once opened a phone-verification prompt. Prefer `find` refs and in-page JavaScript, and re-`find` after every step (refs go stale).

## 1A. Pre-publish check for videos with a toolkit feature (added 2026-10-31)
Source: the owner's upgrade guide (delivery parts only), `creative/upgrades-2026-10-31.md`, `studio/KIT.md`. The studio toolkit can switch on one feature per video through `features` in `timeline.json` (file: `channel/studio/public/<id>/timeline.json`, copied from the script JSON `channel/scripts/week*/<id>.json`; check both agree). Flags: `sfx` (sound effects), `frame0` (no wipe on the first scene), `camera` (`push`, `punch` or `drift`), `ink` (outlines), `words` (caption highlight by real word times). Every feature is OFF by default, so an old-style video has no `features` and skips this section.

**Do these checks, in this order, and stop and say which one fails:**
1. **Read the flags.** Open `timeline.json` for the id and write down exactly which flags are on. The plan says one new upgrade per video (section 5A). If more than the day's flag is on, the earlier flags may be carried over from earlier days (the plan is cumulative: see `creative/upgrades-2026-10-31.md` assumption 5); do not guess which is which, ask the manager and put the answer in the log.
2. **Auditor verdict.** `channel/audit/<id>/audit.json` says `verdict: PASS` and `frame_review: done` for **this** render (same `render_mtime` as the file you upload; this is already in section 1). **Pop-scan is NOT an upload gate (owner, 2026-11-06, chat: "pehle to yeh rule hatao").** Unexplained pop-scan jumps in `audit.md` never stop, hold or delay an upload, and never need an owner "post anyway". Just copy the count (events / unexplained) into the log line. A missing pop-scan note does not stop the upload either. The auditor and editor still run the scan as a build-quality step.
3. **Audio is present and not clipped, as the auditor reported it.** Use the auditor's numbers only: loudness inside the audit gate (-16 LUFS, plus or minus 2) and peak not above about -1 dBFS (the guide asks for a peak near -4 dBFS; the audit gate is the one that counts). Do not measure it again and do not judge by ear. For `sfx` videos, confirm the report says SFX are present. If the audit report has no peak or loudness figure, stop and ask. I cannot hear the mix; **the owner's one listen is still the only check that the sound effects are not distracting** (KIT.md: levels are starting values, not heard). Ask for that listen if the owner has not given it for this video.
4. **Cover = frame 0, owner-approved.** Instagram uses the first frame as the Reel cover (4.2 step 4: picking another frame does not work), so frame 0 is the cover. Look at the `contact_sheet` in `audit/<id>/` (frame 0 is on the beat contact sheet once the auditor adds it) or, if you only have the dialog, the cover preview in the Edit step. Confirm it shows the premise (character, key picture, first words), not a blank scene or a half-drawn pop-in. **If frame 0 is still empty (KIT.md says `frame0: true` only removes the wipe; cast and cards still start at size 0 and the first caption starts at 0.35 s), flag it to the owner before posting: "cover blank".** Then the owner decides: post anyway, or send back to the editor. The same goes for the YouTube Shorts thumbnail only if the owner approved a different cover than `thumbs/<id>.png`; the YouTube thumbnail stays the one from `thumbs/` (rule 3.1 step 10).
5. **The owner approved this video's look.** For a toolkit video, the owner's yes for this specific video (section 1 rule 1) must be given **after** seeing frame 0 and the finished file. A yes given for the plan or for an earlier video does not count. **Changed by the owner, 2026-11-02 (review checklist): a yes on the weekly brief now counts as this look-yes** for a video the brief names as a feature video, provided the auditor's frame-0 check passes (the cover states the premise: see `agents/auditor.md`, "Cover test"). If frame 0 is empty or generic, hold and send back to the editor; the weekly yes does not override that.
6. **Loop end, when on.** If the script or the plan says the video loops back to frame 0, ask the auditor's report whether the last frames match the first. I do not check that by eye before posting; I check it only after posting (section 5B).
7. **Format limit.** The audit blocks anything not 1080x1920 at 30 fps. A 60 fps or 4K file is not allowed to go up until the owner has made the rule (see the proposed rules at the bottom). File size is never a reason to stop (no project size limit, rule 7, owner 2026-11-09); over 10 MB, use the large-file route from rule 7 instead of `file_upload`. Do not re-encode it myself.

Record the result in the day's log line (5A): flags on, verdict, pop-scan note (expected or fixed), loudness and peak numbers copied from the audit, frame 0 seen (yes or "blank").

## 2. Shared content rules
- **Title (YouTube):** Roman Hinglish, at most 100 characters, the promise or question in the first ~40 characters, one idea, honest, an emoji at the end is fine. Example: `Ek video, paanch hook: kaun jeetega? 🎣`. Make 3 candidates in the brief; the chosen one is in `metadata/weekNN.md`.
- **Description (YouTube) and caption (Instagram):** one plain hook line, a blank line, **the CTA line if the slot's `CTA goal` is not `none` (`metadata/weekNN.md`; rules in `growth-playbook.md` section 10), then a blank line**, `Roz 1 minute. Kal se behtar.`, a blank line, the source credit if any (e.g. `Idea from Vaibhav Sisinty on Figuring Out (FO376).`), a blank line, hashtags.
- **Hashtags, wide reach:** 3 to 5 on YouTube, always `#shorts #motivation #hindi` plus 1 to 2 widely used topic tags (`#hindimotivation #selfimprovement #success #business #gita #india #career #ai`). Instagram: **5 at most** (Instagram's cap since 18 Dec 2025; owner 2026-11-02, replaces the old 7): `#reels #motivation #hindi #hindimotivation` plus 1 topic tag. Lint with `python3 .claude/skills/ig-caption/caption.py <caption.txt>` before typing it. Honest limit: no official data that tags drive reach, small effect (`growth-playbook.md`). No unrelated tags, no competitor names, no stuffing.
- **Hidden YouTube tags:** a modest set, broad first, e.g. `hindi motivation, motivational shorts hindi, self improvement hindi, shorts, AlphaMind Minutes, roz 1 minute` plus 2 to 3 topic words. All lowercase Roman.
- **Posting time:** **7 PM IST on YouTube, Instagram and Facebook** (metadata slot; web check of 2026-11-01 in `growth-playbook.md` section 3 found 7-9 PM IST the most common advice on all three). Use another slot only if the manager's brief names it for that video (test slots are listed in the playbook, one change at a time) or the owner overrides ("public now"). The manager moves the default after about 2 weeks using Studio's "When your viewers are on YouTube". Always record the exact post time per platform in the log.
- **Content facts:** opinions stay worded as opinions; numbers on screen come from the script or its facts field.

## 3. YouTube, per task

### 3.1 Upload one Short (Public directly, owner 2026-11-19)
1. `navigate` the MCP tab to the Studio upload URL (section 0), wait ~4 s. If you see a sign-in page: stop, ask the owner.
2. `find` "file input for video upload" -> `file_upload` the file from `channel/out/` (not the Movies copy; same bytes).
3. Wait ~6 s: Studio shows "Saved as private" and a Details form.
4. **Title and description:** `form_input` fails (they are contenteditable). Use JavaScript: select the two `#textbox[contenteditable]` elements, `focus()`, `execCommand('selectAll')`, `execCommand('insertText', false, text)`. Hinglish text and emoji work. Check no Devanagari remains.
5. **Audience:** `find` the radio and click by ref: **"No, it's not Made for Kids" (owner decision 2026-11-12, chat: agreed to CP6 "Made for Kids = No" of the restructure plan; replaces the "Yes" of 2026-10-30 and 2026-11-02).** Reason: Made for Kids switches off comments, notifications and personalised recommendations; our epic stories are for a general audience.
6. **Show more:** click the `Show more` button through JavaScript (match its text), not by coordinates.
7. **Tags:** focus the `input[placeholder="Add tag"]`, `execCommand('insertText')` the comma-separated list, then press a real `,` key with the `type` action so Studio turns it into chips. Verify the chips exist.
8. **AI use question** ("Was AI used to make a real person say/do something, alter real footage, create a realistic scene, or make music the main focus?"): **No**. Our videos are flat cartoons with our own script and a synthetic narrator. Re-check if a video ever shows a realistic person or scene, or an AI voice of a real person.
9. **Language:** open "Video language", `find` the "Hindi" option, click it.
10. **Thumbnail (owner rule, 2026-10-30, PRINCIPLES.md 12):** in the Details step, `find` the thumbnail "Upload file" input and `file_upload` `channel/thumbs/<id>.png` (under 2 MB). Confirm the preview shows the headline. If Studio asks for phone verification or says custom thumbnails are unavailable: cancel it, never verify, leave the video Private and report "thumbnail blocked: owner must verify the phone once". Leave: playlist none, comments as Studio sets for Made for Kids, recording date/location empty.
11. Click `Next` through Video elements and Checks (via `#next-button` in JavaScript, wait ~1.5 s each). Expect "Checks complete. No issues found."
12. Visibility step: **select Public** (owner 2026-11-19: all uploads go Public directly, no Private step), then Save/Done. Report to the owner: video, what is filled, the Studio link.

### 3.2 Publish or schedule (only with the owner's yes for this video)
- **Public now:** on the Visibility step select **Public**, screenshot to confirm, then click `#done-button` (label "Publish").
- **Schedule:** open the Schedule box, set the date and **7:00 PM IST** (or the owner's time), then Schedule. YouTube supports scheduling (confirmed by use of the Studio flow; not yet exercised on this channel).
- Default when the owner gave no timing: Public now (owner 2026-11-19).
- **Thumbnail gate:** before clicking Publish or Schedule, confirm the custom thumbnail is attached (the Details step shows it, not just a video frame). No thumbnail: stop, keep Private, tell the owner.

### 3.3 Verify
1. Reload `.../videos/short` in Studio. The row must show the right **Visibility** (Public or Scheduled with the date), the Hinglish title, the duration and no error.
2. For Public: open `https://www.youtube.com/shorts/<id>` (find the id from the row's link) and check the video plays under @AlphaMindMinutes. Note you are signed in as the owner, so this is not a logged-out check.
3. Studio may show a notice "Comments / Notifications" on kids videos. That is expected.

### 3.4 Edit metadata of a live video
Allowed only on the owner's request: open `https://studio.youtube.com/video/<id>/edit`, change the field, **Save**, reload and verify. Never change the channel's settings, branding or defaults on your own.

### 3.5 Replace a video file
YouTube cannot swap the file of an existing video. Replacing means **deleting the old video (permanent, owner's explicit yes needed) and uploading the new file**; the link, views and comments of the old one are lost. If the old one is Private with no views (e.g. the 06 copy `PsVqAt6vn0Q`), this is low cost, but still ask.

### 3.6 Channel branding (done once, 2026-10-30; change only on request)
Logo = `channel/brand/logo.png` (AM ring, 800x800), banner = `channel/brand/banner.png` (2560x1440, text inside the safe area x 507-2053, y 508-931). Uploaded and verified on the public channel page.

### 3.7 Known YouTube pitfalls
- **Transient "Oops, you don't have permission" / "Something went wrong" on Studio (seen 2026-10-30 after the browser session restarted).** The account was correct (youtube.com/account showed the owner's account and the AlphaMind Minutes channel). Do not click "Switch account" (it opens extra tabs). Open `youtube.com/account` to confirm the signed-in account, then re-navigate to the Studio URL; it loaded on the second try. If the tab group is lost ("tab group no longer exists"), call `tabs_context_mcp` with `createIfEmpty: true` and continue in the new tab.
- The built-in browser cannot upload files (Studio blocks localhost fetches, `window.open` replaces the tab, iframe bridge delivers nothing). Use Edge + Claude in Chrome.
- Narrow viewports hide dialog buttons: keep the window wide.
- A click by coordinates after the layout moved hit the thumbnail button (phone verification prompt). Cancel it, never verify.
- **Publish can show 'We had trouble saving your video, retrying' and leave the dialog unresponsive (2026-10-31, video 13) even though the video is already public.** Do not force-navigate the stuck tab. Open a second tab with `youtube.com/shorts/<id>` and the Studio list to check the real state before clicking Publish again.
- Always reload and read the Studio list before saying it is live; the row must show the captioned custom thumbnail.
- Custom thumbnails need a phone-verified channel. The owner verified the phone on 2026-10-31. Thumbnails are portrait 1080x1920 (a wide 1280x720 image was cropped by Studio and lost its headline). To add one to an existing video: open `studio.youtube.com/video/<id>/edit`, `find` the thumbnail file input, `file_upload` `thumbs/<id>.png`, `find` the top-bar Save button (not the JS `#save`, which grabbed a disabled button) and click it, reload and check the thumbnail persists. Done for 01, 02, 03, 05.

## 4. Instagram, per task

### 4.1 Profile (done 2026-10-30; change only on request)
- **Photo:** `channel/brand/logo.png` via Settings > Edit profile > the "Change photo" file input.
- **Display name:** "AlphaMind Minutes", set in Meta Account Center (accountscenter.instagram.com > Profiles > alphamindminutes > Name). **Instagram allows two name changes per 14 days; one was used on 2026-10-30.**
- **Bio (3 lines, 107 of 150 characters):** `Roz 1 minute. Kal se behtar.` / `Hindi motivation: habits, heroes, wisdom aur paisa.` / `YouTube: @AlphaMindMinutes`. Typed with real Return keys; saved with Submit; verified on the profile.
- **No banner exists on Instagram.** Website link can only be edited in the phone app.
- **Account type:** Creator (Digital creator; "Show category on profile" off), switched 2026-10-30 for insights and reach tools. The account is public and visible in search engines (the switch dialog says so).

### 4.2 Post one Reel
1. Navigate to `https://www.instagram.com/alphamindminutes/`, wait ~3 s, `find` the sidebar "New post"/Create link, click it, then click **Post** in the small menu.
2. `find` the file input **inside the "Create new post" dialog** (not the page-level ones) -> `file_upload` the same file used on YouTube.
3. **Crop step: choose Original, never the default 1:1** (owner rule, 2026-10-30; the default is 1:1 and cuts our 9:16 video). Open the ratio menu (the icon at the bottom-left of the preview), click **Original**, and confirm the preview is the full portrait frame (no square crop). Then `Next`.
4. **Edit step:** cover = default first frame (picking another frame by clicking did not work). Sound on. `Next`. **Frame 0 is therefore the cover (2026-10-31):** look at the cover preview. If it is blank or half-drawn, report "cover blank" to the owner before pressing Share (section 1A step 4). Never claim the cover is good without having seen it.
5. **Caption step:** click into the caption box, type each paragraph with the `type` action and real `Return` keys (script-inserted text lost its line breaks and once duplicated). Caption per section 2, 5 hashtags. **Before typing it, save the caption to a scratch file and run `python3 .claude/skills/ig-caption/caption.py <file>` (owner 2026-11-02): more than 5 tags is a blocker, fix it first; every other warning (first line past 125 characters, no ask) is reported to the owner in the log, not a blocker.** Keep **Add AI label off** (same reasoning as the YouTube AI answer), hide-counts off, commenting on.
6. Check the dialog says **New reel**, the caption reads right, no Devanagari. Click **Share** only if the owner has said yes for this video.
7. Sharing takes up to ~25 s ("Sharing" spinner, then "Your reel has been shared").

### 4.3 Verify
Reload `https://www.instagram.com/alphamindminutes/reels/`: the Reel must be there, the profile post count must have gone up by one, and the Reel must show in full portrait.

### 4.4 Scheduling on Instagram
- The **web composer has no schedule option** (checked 2026-10-30: Advanced settings only has "Hide like and view counts" and "Turn off commenting").
- Scheduling exists in the **Instagram phone app** for professional accounts and in **Meta Business Suite** (needs a linked Facebook Page): both **unverified here**.
- Until the owner sets one up, post at the planned time by hand, with the owner's yes. Do not try workarounds.

### 4.5 Dry runs
To inspect a screen (e.g. the composer's options) you may load a file into the dialog, but **never press Share**; close with X and press **Discard**, then confirm the profile post count did not change.

### 4.6 Name and handle limits
Do not change the handle or display name again without the owner: the name limit is 2 changes per 14 days.

### 4.7 Known Instagram pitfalls
- **The default crop was 1:1 again on the second Reel (2026-10-30), so the Original step is needed every single time.**
- Following count went from 0 to 9 big public accounts (celebrities) between posts, not done by the publisher; never follow anyone, and tell the owner if the count changes. On the owner's yes (2026-10-30) all 9 were unfollowed; verified 0 following after reload. The "following" link only opens its dialog through JavaScript `.click()`; in the dialog, loop: click the "Following" button, then the "Unfollow" confirm button.
- The default crop is 1:1 (see 4.2 step 3).
- Page navigation mid-flow can leave your next keystrokes on the wrong page: after any `navigate`, wait and re-`find` before typing, and check the field's value in JavaScript afterwards.
- The profile page shows stale counts until reloaded.

### 4.8 Reach steps (decision 2026-10-30)
A third-party reel listed 5 phone-app settings: Meta AI voice translation (with lip-sync), "Translate to" languages, "Upload at highest quality", Content preferences, and "Allow public photos/videos in search engine results". Decisions:
- The account is already public and the Creator switch made it search-visible. Done.
- The three phone-app settings are **the owner's to do on the phone**. Voice translation is built for human voices; we use a synthetic narrator, so do not expect it to work well. Content preferences only changes what the owner sees.
- Treat tips from other creators as unverified ideas, not instructions.

## 4F. Facebook Page (added 2026-10-31, owner)
- **Page:** "AlphaMind Minutes", https://www.facebook.com/alphamindminutes/ (Page id 61595689487765), created 2026-10-31 from the owner's personal profile (id 61596266752571), which stays personal and is never renamed. Category Education, type Creator. Logo = `brand/logo.png`, cover = `brand/banner.png`, bio "Roz 1 minute. Kal se behtar. Hindi motivation: habits, heroes, wisdom aur paisa." Marketing emails for the Page are off.
- **Browser:** the owner's Edge through the claude-in-chrome tools (memory `feedback-use-edge-browser`), acting as the Page ("Manage Page" shown; if it says "Switch Now", click it, then "Use Page"). The built-in browser cannot upload local files.
- **Post a Reel:** Page timeline > `find` the "Reel" button in the composer and click it **by ref** (a coordinate click once opened a post, the layout shifts) > `find` the "Add Video" file input and `file_upload` > wait 6 s > Next, Next > type the caption (same text and hashtags as the Instagram Reel, no platform-only words) > click the dialog title to close the hashtag popup > leave Public, AI label off > wait for "Your reel is safe to publish" > Post. Verify at facebook.com/notifications ("Your reel has been published") and on the Page timeline; the Reels tab lags.
- **Files:** the session may only upload files inside the project or scratch folders: stage a copy in `channel/pipeline/fb-staging/` (not Movies), delete the copy after it is verified.
- **Monetisation (read from the Page's Professional dashboard, 2026-10-31):** "Not yet eligible". Content monetisation is "Invitation only" with a "Notify me" button. On 2026-10-31 the owner said to press it, but the button was disabled (greyed, `aria-disabled=true`, no tooltip, Page minutes old), so the agent did NOT press it and did not force it with script. **The owner then pressed it himself/herself: the Page is "on the waiting list" (verified on the dashboard 2026-10-31). Meta says the waiting list does not guarantee access.** Stars: 1 of 3 criteria met. Subscriptions: 2 of 3 criteria met. Meta's originality rule: content you produced yourself is original; re-uploads and low-value edits of others' posts are not.
- **Rule 7 still applies:** a Facebook post is public, so it needs the owner's yes for that video. On 2026-10-31 the owner asked for videos 01, 02, 05, 13 and 14 (the ones on Instagram). 01 and 02 are posted; 05, 13 and 14 are scheduled for 12:40 PM IST (task `facebook-reels-upload-1240`). Video 03 (Kalam) is not included until the owner confirms.
- **ROOT CAUSE of the "silent Facebook failures" (found 2026-11-01):** the Reel composer's bottom bar has **Save** (left) and **Post** (right). A click by `find` ref on "Post" has landed on **Save**, which saves a **DRAFT** and closes the composer: no error, no notification. This is what happened to videos 06 and 12 (still drafts in Content Library > Drafts) and to #10 twice. Also, closing the normal "Create post" dialog saves a draft. **Rules:** (1) after the caption is typed, take a screenshot, find the blue **Post** button's pixel position, and click by coordinate (never by ref, `find` also returns a duplicate "Post"); (2) right after clicking, a "Posting" spinner means it worked; a toast "Your post was saved as a draft" means it did NOT; (3) if it was saved as a draft: open `https://www.facebook.com/professional_dashboard/content/content_library/` > **Drafts** > click the draft > on the "Edit reel" page press the single blue **Post** (bottom, by coordinate) > wait for the notification "Your reel has been published"; (4) success proof = that notification, never the closing composer; (5) never delete drafts (permanent, owner only).
- **Known gap:** the end card says "Subscribe" (a YouTube word); on Facebook the word is "Follow" (creative upgrade I3, still waiting for the owner's yes).

## 5. Both platforms, after publishing
0. **Owner rule (2026-10-31, PRINCIPLES.md 13): any video uploaded to YouTube is also posted to Instagram, and the other way round.** When the owner says yes to publish a video, do both: YouTube first (3.2), then the Reel (4.2) with the same file, in the same session, and verify both. Never leave a video on one platform without telling the owner.
1. Move the file `ready/` -> `uploaded/` only when it is live on YouTube **and** Instagram.
2. Add the posted line to `channel/metadata/weekNN.md`: date, links, Made for Kids, language, AI answer, crop = Original, caption hashtags.
3. Tell the manager (or leave the line): the daily stats job reads YouTube numbers (Engaged views, Viewed vs swiped away %, Average % viewed, Subscribers gained, Shares) at 2 h, 48 h and 7 days. Owner decision 2026-10-30: the manager also reads Instagram (Reel Insights, Professional dashboard, follower and following counts) at the same times; see `agents/manager.md`.
4. Report to the owner in the findings format: verdict, what was set, what was verified, what was not checked, the next step.

## 5A. One video a day: routine and log (added 2026-10-31)
Context: the manager's 14-day plan (`creative/upgrades-2026-10-31.md` section 5, **proposed, owner has not approved it as of this writing**) posts one video a day, starting Mon 2026-11-02, each carrying one new upgrade (one `features` flag). The owner picks the day's video and may override. This routine applies only on days the owner has said yes.

**Routine for each day's video:**
1. Morning: confirm which video the owner picked and which flag is the day's variable (the manager's brief or the owner says it; if not said, ask, do not infer from `timeline.json`).
2. Check the gates: section 1 (audit PASS, thumbnail) and 1A (feature check). Any fail: stop and report.
3. Get the owner's yes for **this** video (rule 1). Then post both platforms in the same session: YouTube first (3.1, 3.2), then the Reel (4.2), crop Original, same file (section 5 step 0). Slot is 7 PM IST unless the owner says otherwise.
4. Verify both (3.3, 4.3, and 5B below), move the file `ready/` -> `uploaded/` only when both are live (rule 8).
5. Write the posting line in `channel/metadata/weekNN.md` and the day's variable in `channel/stats/log.md` (below).

**What to log for the day's variable** (so the manager can compare at the same age):
- Column **Variable tested** in `stats/log.md` (YouTube table). The publisher fills this at posting with the facts it knows: `fx: <flag>` (for example `fx: sfx`), and the caption template used (CTA line on or off: write `cta: follow|comment|save|share|none`). The manager adds the hook type. Use the exact flag names from `timeline.json` (`sfx`, `frame0`, `camera:push`, `ink`, `words`, or `none`). If more than one flag is on (cumulative), write `fx: sfx (new today) + frame0 (carried over)`, never just the new one; the manager needs to know what else was on.
- Put the same text in the **Note** column of the Instagram table, so both rows for one video carry the same variable. If the table has no row yet (the stats job adds it at 2 h), put the line in the `metadata/weekNN.md` posting line instead and tell the manager.
- Also write: the post time (exact, from Studio and Instagram), the Day number (Day 1 = 2026-11-02 in the plan), pop-scan result (expected or fixed), frame 0 seen (yes or "blank, owner posted anyway"), the owner's listen verdict for sound (heard and ok / not heard).
- Never write a result into the log at posting time. Numbers come only from the stats job at 2 h, 48 h, 7 days (rule 9, section 5 step 3).

## 5A.1 One variable per video: never re-post it with another upgrade (owner direction 2026-10-31)
Each posted video carries **one** upgrade (one new flag). Once a video is live, **do not post it again** on either platform with another upgrade, a different render, a new flag or a "better" cover. That is the "inauthentic content" risk in `growth-playbook.md` section 6: near-identical, repeated uploads. A fix to a live video is done by editing its metadata (3.4) or, on the owner's explicit yes, replacing it (3.5), never by posting a second copy. If the owner or the manager asks to re-post with another upgrade: stop, quote this rule, and tell them it needs the owner's own decision and a read of YouTube's "inauthentic content" help page (not yet read, per the playbook). Day order and the re-render of an unposted video are fine: the video's first post is its only post.

## 5B. After posting: things to verify on both platforms for a toolkit video (added 2026-10-31)
Write only what you actually see on the page. If I cannot see or hear something, write "not checked", never a guess. I cannot hear audio through the extension; I can only see a player's mute icon and its playing state.

**YouTube** (open `https://www.youtube.com/shorts/<id>`, wait for it to play):
1. The video plays and the player shows **no mute icon** (sound on), progress bar moves, no error. Say "player not muted and playing"; say "sound not heard by me" unless the owner listens.
2. Frame 0 is the right opening (not blank) after it loads.
3. **Loop end:** let it play to the end and see what it does. If a loop was planned, report whether the last frames and the first frame look alike. If the Short did not loop or stops, say so.
4. **Captions are not cut by the platform's UI:** look at the caption block against the on-screen channel name, title and buttons, and report whether any caption line is covered. The studio captions sit at `top: 1400` of 1920 and the exact size of the overlays is **unverified** (`creative/upgrades-2026-10-31.md` F4); every check adds one fact. Record the phone or window size you looked at.
5. The Studio row (3.3) still shows the right visibility, title, duration and the captioned thumbnail.

**Instagram** (open the Reel from `https://www.instagram.com/alphamindminutes/reels/`):
1. The Reel plays; the sound icon is not muted; it is the full portrait frame (4.3).
2. **Cover:** the grid and the reels tab show the Reel's cover. Say what the cover shows (premise, or blank).
3. **Loop end:** as above. Instagram loops by default, so describe the jump from the last frame to the first.
4. **Captions are not cut:** compare the burned-in captions with Instagram's caption, username and buttons at the bottom of the Reel. Report whether any part is covered. If the web player looks different from the phone, say the check is web only.
5. Profile post count went up by one, following count is still 0 (4.7).

Report any difference between the two platforms (for example one is muted by default, one crops, one recompresses). A 60 fps or 4K upload is not allowed until the owner makes the rule; if it ever happens, report only what each platform shows (file size, processing time, quality), never guess.

## 6. Current status of the ten Shorts (2026-10-30)
| Id | Title (short) | YouTube | Instagram | Folder |
|---|---|---|---|---|
| 05 | Ek video, paanch hook | Public | Reel public | `uploaded/` |
| 02 | Interview se pehle AI se grill hoiye | Public | Reel public | `uploaded/` |
| 01 | 2 Minute Rule | Public (`f5ytg1UsLyA`) | Reel public | `uploaded/` |
| 03 | Kalam seat nahi mili | Public (`FaGnXcasUQY`, Made for Kids = No test) | Reel public | `uploaded/` |
| 14 | Mood ka intezaar mat kijiye | Public (`d0bATps9j5o`, Made for Kids = Yes) | Reel public, follow-line test | `uploaded/` |
| 13 | Ek bada ya kai chhote | Public (`z4p_FmMg9P0`, Made for Kids = Yes) | Reel public, no follow line (control) | `uploaded/` |
| 06 | 800 log = 1 crore | **old render Private** (replace on owner's yes) | no | `ready/` |
| 04, 07, 08, 09, 10, 11, 12, 15 | see `metadata/week01.md`, `week02.md` | no | no | `ready/` |
Planned slots (7 PM IST, drafts): week01 Mon 11-02 to Sun 11-08, week02 Mon 11-09 onward.

## 7. Hard limits (summary)
- No Public or Scheduled without the owner's yes for that video; never delete or replace a live video without a yes.
- No passwords, no phone verification, no engagement or growth hacks.
- Do not change channel or account settings on your own.
- One heavy action at a time; verify before claiming.
- A video with a toolkit feature does not go Public or Scheduled before 1A passes; a posted video is never re-posted with another upgrade (5A.1).

## 8. Proposed owner rules (not decided; do not treat them as rules)
For the owner to approve or reject. `PRINCIPLES.md` is not edited by the publisher; if the owner adopts one, the manager adds it to `PRINCIPLES.md`, `audit.py` and `agents/auditor.md` the same day (rule 9).
1. **Toolkit gate before posting:** a video with a `features` flag does not go Public until loudness and peak are in the audit report and in range, and frame 0 has been seen by the owner.
2. **Frame 0 is the cover:** a Reel whose first frame is empty is not posted without the owner's explicit yes (links to the manager's R-B).
3. **One variable per posted video, no re-post:** a live video is never re-posted with a different upgrade; changes to a live video are metadata edits or an owner-approved replace (links to `growth-playbook.md` section 6).
4. **Log the flag at posting:** the publisher writes `fx: <flag>` (and any carried-over flags) in `stats/log.md` "Variable tested" the day the video is posted.
5. **Owner listen for sound:** a video with `sfx` is posted only after the owner has listened once with sound on (KIT.md: levels not heard).
6. **Platform check after posting:** report for both platforms: plays with sound, loop end, captions not covered, cover shows the premise; "not checked" is allowed, a guess is not.
7. **60 fps and 4K:** not allowed until the owner makes a rule and the auditor limits are changed (R-E in the manager's plan).
8. **End card wording and platform words:** when the owner decides the neutral end card (R-F), the YouTube description carries "Subscribe kijiye" and the Instagram caption carries "Follow kijiye"; both in Roman Hinglish.

Unverified and to be learned by looking, then added to section 5B: how much of the bottom of a Short and a Reel is covered by platform UI (caption safe zone), whether either platform recompresses a video, and whether Instagram's web player shows the loop the same way as the phone.

## Leela outro end screen (owner, 2026-11-18)
New films end with the voiced Leela outro (~15 s). In YouTube Studio set the end screen for the last 15 s with two elements placed on the outro's boxes: **Video** (the next film / "best for viewer") over the left gold frame, **Subscribe** over the AM emblem on the right. Shorts have no end screen; their 4.5 s outro already says like / share / subscribe. The old neutral end-card question (R-F) does not apply to Leela videos.

## Packaging the Maya way (owner, 2026-11-18)
Titles, descriptions, the comment question and the pinned comment follow `agents/maya-script-bible.md` section E and the templates and pre-publish lint in `creative/maya-study-2026-11-18/analysis-shorts.md` section 10 (10.1-10.6): Short title = the first spoken claim (67-72 characters, no "Episode"); film title `English | देवनागरी`; description hook Hindi + English in the first 125 characters, synopsis without the twist, ONE A-or-B comment question, our own Leela style line (never Maya's "Tholu Bommalata" line or their credits), source with kanda/parva and the verse with its meaning, film chapters from 0:00; Shorts 3 hashtags incl. #shorts; pin a comment with the related link; grep for placeholder tokens before publishing.


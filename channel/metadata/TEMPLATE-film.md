# Metadata template for a film or epic Short (PRINCIPLES 22, 23; `audit.py` checks Title, Source, Chapters)
Copy this block into `metadata/weekNN.md`, change `NN`, fill every line. Never invent a verse or a number.

## NN — <Film or Short name>
- File: out/weekNN/NN - <name> v1.mp4, script <n> lines (channel/scripts/weekNN/NN-<id>.json), kind film|epicshort, voice <engine>, length <s>, audit <PASS>.
- Title: <English one-line twist> | <देवनागरी line>
- Description:
  <Hindi hook line>
  <English hook line>

  <3 to 5 lines: the story in our words, from the source. Opinions worded as opinions.>

  Source: <text, kaand or parva, edition> (for example Valmiki Ramayana, Yuddha Kanda)
  Verses: <2 to 4 lines, each with its reference> (film only)

  Chapters (film only; first stamp must be 0:00)
  0:00 <हिंदी | English>
  0:40 <हिंदी | English>

  <One question for the viewer, Hindi and English.>
  Film: <title and link> (Shorts only: the film this was cut from)
- Hashtags (YouTube): #Mahabharat #IndianMythology #Hindi (three first; film adds the text name)
- Hashtags (Instagram, Facebook): #reels #mahabharat #hindi
- Hidden tags: <20 to 30 search phrases, English and Hindi, story name, text name, kaand>
- Captions: subs/<id>.en.srt (tools/make_srt.py)
- Playlist: Full-Length Films | Gods and Avatars | Epic Untold
- Audience: No, it's not Made for Kids
- Status: built, audit PASS, copied to ready/
- Thumbnail (film): thumbs/<id>.png 1280x720 (composition FilmThumb)

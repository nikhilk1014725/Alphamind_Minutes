#!/bin/zsh
# One-shot job (owner rule 2026-12-03): after film #74 goes live, set Related Video on Shorts #75-#78.
export PATH="/Users/nikhilkumar/.nvm/versions/node/v24.16.0/bin:/usr/local/bin:/opt/homebrew/bin:/usr/bin:/bin"
cd /Users/nikhilkumar/Projects/AplhaMinds
LOG=channel/stats/related-video-74.log
echo "start $(date)" >> $LOG
code=$(curl -s -o /dev/null -w "%{http_code}" "https://www.youtube.com/oembed?url=https://youtu.be/YaxhFVfRapw&format=json")
if [ "$code" != "200" ]; then echo "film not public yet (HTTP $code); nothing done" >> $LOG; exit 0; fi
claude -p --chrome --model haiku --permission-mode bypassPermissions "You are the publisher for AlphaMind Minutes (read channel/agents/publisher.md). Film #74 https://youtu.be/YaxhFVfRapw is now Public. In YouTube Studio (owner's signed-in Edge via Claude in Chrome tools), open each Short and set Related Video = 'Sita Dharti Mein Kyun Samaa Gayi? | Valmiki Ramayan' then Save: #75 Sv-wl1PyCjE, #76 3dk4IcSXUtE, #77 OzUAnf7v4kU, #78 ZRqxErBMuYg (https://studio.youtube.com/video/<id>/edit). Change nothing else. Never type passwords. Re-open each and confirm the chip shows the film. Then in channel/metadata/week08.md blocks 75-78 replace the 'Related Video pending' line with 'Related Video = film #74 set <date time IST> (scheduled job)', and update entries 75-78 in channel/pipeline/publish-state.json the same way. Print a short Roman Hinglish report: per Short set/failed." >> $LOG 2>&1
echo "end $(date)" >> $LOG
launchctl bootout gui/$(id -u)/com.alphamind.related-video-74 2>/dev/null; rm -f ~/Library/LaunchAgents/com.alphamind.related-video-74.plist

// Devanagari font for thumbnails (2026-11-28). The system stack ('Kohinoor Devanagari', ...) mis-shaped matras in the
// headless render (ी and े came out like ो, श्री like श्रा). Mukta ExtraBold (SIL OFL 1.1, extracted from macOS's
// Mukta-Devanagari.ttc) is bundled in public/fonts and loaded before the still is taken. Fill, stroke and shadow
// layers all use THUMB_DEV, so every layer is shaped by the same font.
import {useState, useEffect} from 'react';
import {continueRender, delayRender, staticFile} from 'remotion';

export const THUMB_DEV = "'MuktaThumb','Noto Sans Devanagari',sans-serif";

let loaded: Promise<void> | null = null;
const load = () => {
  if (!loaded) {
    const f = new FontFace('MuktaThumb', `url(${staticFile('fonts/Mukta-ExtraBold.ttf')}) format('truetype')`, {weight: '100 900'});
    loaded = f.load().then((ff) => { document.fonts.add(ff); });
  }
  return loaded;
};

export const useThumbFont = () => {
  const [handle] = useState(() => delayRender('Loading Mukta ExtraBold'));
  useEffect(() => {
    load().then(() => continueRender(handle)).catch((e) => { console.error(e); continueRender(handle); });
  }, [handle]);
};

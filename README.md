# #018 Music Time Machine — Intermediate

Pick any year from 1950 to 2029 and explore its musical era: context, defining sounds, and a 4-track playlist. Track titles are a fictional **SAMPLE CATALOGUE**, and every track is a short melody **generated live with WebAudio** in an era-inspired style — no real recordings or artists.

## Features
- Year slider, year input with validation (1950–2029), and decade timeline buttons
- 8 eras (1950s–2020s), each with tags, a short factual summary, and its generated-sound description
- Per-era playlist: deterministic generated melodies (same track always sounds the same) using era tempo, scale, root note, and waveform
- Play/stop with now-playing indicator; travelling to another year stops playback
- Clear error if WebAudio is unavailable

## How to run
Open `index.html` in any modern browser (double-click), pick a year, press Play on a track. No server or internet needed.

## Tech
Three files (index.html, style.css, script.js): vanilla JavaScript, WebAudio API, inline SVG logo. No external fonts, images, libraries, APIs, or audio files.

## Honest limits
- Era summaries are brief generalisations for learning; real music history is far richer and regionally varied.
- Generated melodies evoke an era's tempo/scale/timbre only — they are not recreations of any real song.

Built by MITHAIGHAR TOUFIQ

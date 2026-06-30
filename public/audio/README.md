# Audio Placeholder

Background music is off by default and currently uses a tiny procedural ambient Web Audio patch in `components/layout/AmbientAudio.tsx`.

To use a real audio file later:

1. Add an original or licensed file here, for example `public/audio/ambient-loop.mp3`.
2. Replace the procedural oscillator logic in `AmbientAudio.tsx` with an `<audio>` element or `Audio` object.
3. Keep user-click activation. Do not autoplay.
4. Keep the visible play/pause control and local preference storage.

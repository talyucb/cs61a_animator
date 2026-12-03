// The synthesizer behind sound.gleam: each note is one oscillator with a short
// fade in and out, so notes don't click.

const WAVEFORMS = ["sine", "square", "sawtooth", "triangle"];
// Seconds to fade a note in and out.
const FADE = 0.01;
// Each note's peak volume, kept low so many overlapping notes don't distort.
const VOLUME = 0.15;

let audio = null;
let muted = false;

// Browsers only allow sound after the user interacts with the page, so the
// audio context is created (or resumed) on the first click or key press. (Tests
// load this module in Node, which has no document.)
function unlock() {
  if (!audio) audio = new AudioContext();
  if (audio.state === "suspended") audio.resume();
}
if (typeof document !== "undefined") {
  document.addEventListener("pointerdown", unlock);
  document.addEventListener("keydown", unlock);
}

export function setMuted(m) {
  muted = m;
}

// Play a MIDI pitch now for `seconds` seconds on waveform number `instrument`.
export function playNote(pitch, seconds, instrument) {
  if (muted || !audio || audio.state !== "running") return;
  const now = audio.currentTime;
  const length = Math.max(seconds, 2 * FADE);
  const osc = audio.createOscillator();
  const gain = audio.createGain();
  osc.type = WAVEFORMS[instrument] ?? "sine";
  osc.frequency.value = 440 * Math.pow(2, (pitch - 69) / 12);
  gain.gain.setValueAtTime(0, now);
  gain.gain.linearRampToValueAtTime(VOLUME, now + FADE);
  gain.gain.setValueAtTime(VOLUME, now + length - FADE);
  gain.gain.linearRampToValueAtTime(0, now + length);
  osc.connect(gain).connect(audio.destination);
  osc.start(now);
  osc.stop(now + length);
}

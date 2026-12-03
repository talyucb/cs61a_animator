//# sourceMappingURL=sound.mjs.map
import { setNotes as set_notes } from "./canvas.mjs";
import { CustomType as $CustomType } from "./gleam.mjs";
import { setMuted as set_muted } from "./sound_ffi.mjs";

export { set_muted, set_notes };

export class Note extends $CustomType {
  constructor(pitch, start, duration, instrument) {
    super();
    this.pitch = pitch;
    this.start = start;
    this.duration = duration;
    this.instrument = instrument;
  }
}
export const Note$Note = (pitch, start, duration, instrument) =>
  new Note(pitch, start, duration, instrument);
export const Note$isNote = (value) => value instanceof Note;
export const Note$Note$pitch = (value) => value.pitch;
export const Note$Note$0 = (value) => value.pitch;
export const Note$Note$start = (value) => value.start;
export const Note$Note$1 = (value) => value.start;
export const Note$Note$duration = (value) => value.duration;
export const Note$Note$2 = (value) => value.duration;
export const Note$Note$instrument = (value) => value.instrument;
export const Note$Note$3 = (value) => value.instrument;

/**
 * The most notes a finished drawing may contain.
 */
export const note_limit = 1000;

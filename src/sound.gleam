//// Notes that a drawing plays in time with its animation. The canvas clock
//// (canvas.mjs) decides when each note starts, and sound_ffi.mjs synthesizes it
//// with the Web Audio API.

/// One note: a MIDI pitch (60 is middle C), its start time and duration in tenths
/// of a second (the same units as a Path's times), and its instrument's waveform
/// (0 = sine, 1 = square, 2 = sawtooth, 3 = triangle).
pub type Note {
  Note(pitch: Int, start: Float, duration: Float, instrument: Int)
}

/// The most notes a finished drawing may contain.
pub const note_limit = 1000

/// Replace the notes that play as the animation clock passes their start times.
/// Notes the clock has already passed don't play again.
@external(javascript, "./canvas.mjs", "setNotes")
pub fn set_notes(notes: List(Note)) -> Nil

/// Turn all sound off (True) or back on (False).
@external(javascript, "./sound_ffi.mjs", "setMuted")
pub fn set_muted(muted: Bool) -> Nil

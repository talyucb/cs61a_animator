//// The library of saved drawings. A drawing is a name and the source of its draw
//// function.

import examples
import gleam/dynamic/decode
import gleam/json
import gleam/list
import gleam/result

// ── localStorage (data_ffi.mjs) ───────────────────────────────────────────────

/// The string stored in localStorage under key, or an Error if there isn't one.
@external(javascript, "./data_ffi.mjs", "storageGet")
pub fn storage_get(key: String) -> Result(String, Nil)

/// Store value in localStorage under key, replacing anything already there. If that
/// isn't possible, this logs the reason to the browser console.
@external(javascript, "./data_ffi.mjs", "storageSet")
pub fn storage_set(key: String, value: String) -> Nil

// ── The new-drawing prompt (data_ffi.mjs) ─────────────────────────────────────

/// Prompt the user to name a new drawing; "" (empty string) means they
/// cancelled or left it blank.
@external(javascript, "./data_ffi.mjs", "promptDrawingName")
pub fn prompt_drawing_name() -> String

// ── The library ───────────────────────────────────────────────────────────────

/// All saved drawings (name and source, in menu order) and the name of the one
/// open in the editor.
pub type Library {
  Library(drawings: List(#(String, String)), current: String)
}

const library_key = "library"

/// The library as saved in localStorage, or one holding just the examples if
/// there is no saved library (or it can't be read).
pub fn load() -> Library {
  let saved =
    storage_get(library_key)
    |> result.try(fn(text) {
      json.parse(text, library_decoder()) |> result.replace_error(Nil)
    })
  case saved {
    Ok(Library(drawings: [_, ..], current: current) as library) ->
      case list.key_find(library.drawings, current) {
        Ok(_) -> library
        Error(_) -> Library(..library, current: first_name(library.drawings))
      }
    _ -> Library(examples.all, first_name(examples.all))
  }
}

/// Save the library to localStorage.
pub fn save(library: Library) -> Nil {
  json.object([
    #("current", json.string(library.current)),
    #(
      "drawings",
      json.array(library.drawings, fn(drawing) {
        json.object([
          #("name", json.string(drawing.0)),
          #("source", json.string(drawing.1)),
        ])
      }),
    ),
  ])
  |> json.to_string
  |> storage_set(library_key, _)
}

/// The source of the named drawing, or "" if there is none.
pub fn source_of(library: Library, name: String) -> String {
  result.unwrap(list.key_find(library.drawings, name), "")
}

fn first_name(drawings: List(#(String, String))) -> String {
  case drawings {
    [#(name, _), ..] -> name
    [] -> ""
  }
}

fn library_decoder() -> decode.Decoder(Library) {
  let drawing = {
    use name <- decode.field("name", decode.string)
    use source <- decode.field("source", decode.string)
    decode.success(#(name, source))
  }
  use current <- decode.field("current", decode.string)
  use drawings <- decode.field("drawings", decode.list(drawing))
  decode.success(Library(drawings, current))
}

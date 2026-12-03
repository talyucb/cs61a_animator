//// Drawing a program: call its draw function on the shape slider's value and
//// convert the list it returns into the Paths the animator renders.
////
//// The user's integers become the Float fields the geometry needs.

import errors.{type EvalError, BadDrawing, PathLimit}
import evaluator.{type GlobalFrame, type Value, VData, VFunc, VInt, VList}
import gleam/int
import gleam/list
import gleam/result
import limits
import mutable_dict
import shape.{type Path, type Point, type Shape, Line, Path, Point}
import sound.{type Note, Note}

/// Call the program's draw function on shape_slider, returning its list of
/// paths or the evaluation error, so the app can show failures.
pub fn try_draw(
  shape_slider: Int,
  global: GlobalFrame,
) -> Result(List(Path), EvalError) {
  case evaluator.run("draw", [VInt(shape_slider)], global) {
    Ok(VList(items)) ->
      // The step allowance bounds what evaluation can build, but the
      // renderer redraws every path each frame, so a finished drawing is
      // also capped.
      case list.length(items) > limits.path_limit {
        True -> Error(PathLimit)
        False -> list.try_map(items, to_path)
      }
    Ok(_) -> Error(BadDrawing("return value of draw is not a list"))
    Error(err) -> Error(err)
  }
}

/// Everything a drawing makes: each path with its color (a CSS color string),
/// and the notes it plays.
pub type Drawing {
  Drawing(paths: List(#(Path, String)), notes: List(Note))
}

/// Whether the program defines drawdyn, the interactive version of draw.
pub fn is_dynamic(global: GlobalFrame) -> Bool {
  case mutable_dict.get(global, "drawdyn") {
    Ok(VFunc(_)) -> True
    _ -> False
  }
}

/// Like try_draw, but calls drawdyn(shape_slider, mouse_x, mouse_y) instead if the
/// program defines it, and the list may also hold set_color, play_note, and
/// set_instrument values. Each path gets the color of the last set_color before
/// it (default_color if none), and each note the instrument of the last
/// set_instrument before it (0, a sine wave, if none).
pub fn try_draw_full(
  shape_slider: Int,
  mouse_x: Int,
  mouse_y: Int,
  global: GlobalFrame,
  default_color: String,
) -> Result(Drawing, EvalError) {
  let #(name, args) = case is_dynamic(global) {
    True -> #("drawdyn", [VInt(shape_slider), VInt(mouse_x), VInt(mouse_y)])
    False -> #("draw", [VInt(shape_slider)])
  }
  case evaluator.run(name, args, global) {
    Ok(VList(items)) ->
      case list.length(items) > limits.path_limit {
        True -> Error(PathLimit)
        False -> collect(items, default_color, 0, 0, [], [])
      }
    Ok(_) -> Error(BadDrawing("return value of " <> name <> " is not a list"))
    Error(err) -> Error(err)
  }
}

fn collect(
  items: List(Value),
  color: String,
  instrument: Int,
  note_count: Int,
  paths: List(#(Path, String)),
  notes: List(Note),
) -> Result(Drawing, EvalError) {
  case items {
    [] -> Ok(Drawing(list.reverse(paths), list.reverse(notes)))
    [VData("SetColor", [VInt(r), VInt(g), VInt(b)]), ..rest] ->
      collect(rest, rgb(r, g, b), instrument, note_count, paths, notes)
    [VData("SetInstrument", [VInt(n)]), ..rest] ->
      collect(rest, color, n, note_count, paths, notes)
    [VData("Note", [VInt(pitch), VInt(start), VInt(duration)]), ..rest] ->
      case note_count >= sound.note_limit {
        True ->
          Error(BadDrawing(
            "too many notes (at most " <> int.to_string(sound.note_limit) <> ")",
          ))
        False -> {
          let note =
            Note(pitch, int.to_float(start), int.to_float(duration), instrument)
          collect(rest, color, instrument, note_count + 1, paths, [
            note,
            ..notes
          ])
        }
      }
    [item, ..rest] -> {
      use path <- result.try(to_path(item))
      collect(
        rest,
        color,
        instrument,
        note_count,
        [#(path, color), ..paths],
        notes,
      )
    }
  }
}

fn rgb(r: Int, g: Int, b: Int) -> String {
  "rgb("
  <> int.to_string(r)
  <> ","
  <> int.to_string(g)
  <> ","
  <> int.to_string(b)
  <> ")"
}

fn to_path(v: Value) -> Result(Path, EvalError) {
  case v {
    VData("Path", [shape, VInt(start), VInt(end), VInt(thickness)]) -> {
      use s <- result.try(to_shape(shape))
      Ok(Path(
        s,
        int.to_float(start),
        int.to_float(end),
        int.to_float(thickness),
      ))
    }
    _ -> Error(BadDrawing("some element is not a well-formed path"))
  }
}

fn to_shape(v: Value) -> Result(Shape, EvalError) {
  case v {
    VData("Line", [start, end]) -> {
      use a <- result.try(to_point(start))
      use b <- result.try(to_point(end))
      Ok(Line(a, b))
    }
    _ -> Error(BadDrawing("a Path's shape must be a recognized shape"))
  }
}

fn to_point(v: Value) -> Result(Point, EvalError) {
  case v {
    VData("Point", [VInt(x), VInt(y)]) ->
      Ok(Point(int.to_float(x), int.to_float(y)))
    _ -> Error(BadDrawing("expected a Point"))
  }
}

//// Animator -- an application for program-generated drawings.

import builtins
import data.{type Library, Library}
import drawing
import editor
import errors
import gleam/dynamic/decode
import gleam/float
import gleam/int
import gleam/list
import gleam/result
import limits
import lustre
import lustre/attribute as attr
import lustre/effect.{type Effect}
import lustre/element.{type Element}
import lustre/element/html
import lustre/element/keyed
import lustre/event
import parser
import render
import sound

/// Your app's public address, once you've deployed it in Problem 13, such as
/// "https://your-username.github.io/animator/".
pub const public_url = ""

/// Set to True if you would like your app's URL included in the course gallery.
pub const include_app_in_gallery = True

/// A link to your video from Problem 14, which anyone with the link can watch.
pub const video_url = ""

/// Set to True if you would like your video included in the course gallery.
pub const include_video_in_gallery = False

const default_code = "// Loop conductor.
//   up/down     = melody pitch (the whole 8-note pattern moves up or down the scale)
//   left/right  = bass note (each step to the right is a new root, low on the left)
// An 8-step pattern loops at a steady tempo, with the bass on every other step.
fn drawdyn(shape_slider: Int, mouse_x: Int, mouse_y: Int) -> List(Path) {
  let melody_step = { 500 - mouse_y } / 125
  let bass_step = { mouse_x + 500 } / 125
  list.flatten([
    guides(mouse_x, mouse_y),
    pattern_shape(mouse_x, mouse_y, 0),
    beats(0, 160, melody_step, bass_step),
  ])
}

// C major pentatonic across three octaves.
fn nth(xs: List(Int), i: Int) -> Int {
  case xs {
    [] -> 60
    [x, ..rest] ->
      case i <= 0 {
        True -> x
        False -> nth(rest, i - 1)
      }
  }
}

fn scale(i: Int) -> Int {
  nth([48, 50, 52, 55, 57, 60, 62, 64, 67, 69, 72, 74, 76, 79, 81, 84], i)
}

// The looping pattern, in steps up the scale from the melody's starting note.
fn pattern(i: Int) -> Int {
  nth([0, 2, 4, 2, 5, 4, 2, 1], i % 8)
}

// A crosshair through the cursor: a blue line across for the melody, an orange
// line up and down for the bass.
fn guides(mx: Int, my: Int) -> List(Path) {
  [
    set_color(70, 140, 255),
    Path(Line(Point(-480, my), Point(480, my)), 0, 0, 1),
    set_color(255, 150, 60),
    Path(Line(Point(mx, -480), Point(mx, 480)), 0, 0, 1),
  ]
}

// The pattern's shape drawn as a little melody line next to the cursor.
fn pattern_shape(mx: Int, my: Int, i: Int) -> List(Path) {
  case i == 7 {
    True -> []
    False -> {
      let a = Point(mx + 20 + i * 18, my - pattern(i) * 12)
      let b = Point(mx + 38 + i * 18, my - pattern(i + 1) * 12)
      [set_color(160, 210, 255), Path(Line(a, b), 0, 0, 3), ..pattern_shape(mx, my, i + 1)]
    }
  }
}

// 160 steps of 3 tenths of a second (about 48 seconds, 20 loops). Moving the mouse
// re-runs this and changes only the steps still to come, so the loop retunes
// itself as you move.
fn beats(k: Int, n: Int, melody_step: Int, bass_step: Int) -> List(Path) {
  case k == n {
    True -> []
    False -> {
      let t = k * 3
      let melody = [set_instrument(0), play_note(scale(melody_step + 5 + pattern(k)), t, 3)]
      let bass = case k % 2 == 0 {
        True -> [set_instrument(3), play_note(scale(bass_step) - 12, t, 6)]
        False -> []
      }
      list.flatten([melody, bass, beats(k + 1, n, melody_step, bass_step)])
    }
  }
}
"

// ── Model ──────────────────────────────────────────────────────────────────────

pub type Model {
  Model(
    // The code in the editor.
    source: String,
    // Whether the code editor is shown.
    code_open: Bool,
    output: String,
    // The value passed to the draw function.
    shape_slider: Int,
    // The most steps an evaluation may take before it fails.
    step_limit: Int,
    // The animation speed, as a multiple of normal speed.
    speed: Float,
    // The saved drawings and which one is open.
    library: Library,
    // Bumped to rebuild the drawing menu when its selection must be reset.
    menu_version: Int,
    // The mouse's last position over the canvas, in world coordinates.
    mouse_x: Int,
    mouse_y: Int,
    // Whether the code defines drawdyn, which redraws as the mouse moves.
    dynamic: Bool,
    // Whether sound is off.
    muted: Bool,
  )
}

pub type Msg {
  SetCode(String)
  SetShapeSlider(Int)
  SetStepLimit(Int)
  SetSpeed(Float)
  SelectDrawing(String)
  NewDrawing(String)
  NewDrawingRequested
  ResetClock
  ToggleMute
  MouseMoved(x: Int, y: Int)

  // Layout controls
  ToggleCode
}

// ── Init ───────────────────────────────────────────────────────────────────────

pub fn init(_flags: Nil) -> #(Model, Effect(Msg)) {
  let library = data.load()
  let source = data.source_of(library, library.current)
  #(
    Model(
      source: source,
      code_open: True,
      output: "",
      shape_slider: 10,
      step_limit: 250_000,
      speed: 1.0,
      library: library,
      menu_version: 0,
      mouse_x: 0,
      mouse_y: 0,
      dynamic: False,
      muted: False,
    ),
    // Effects that happen automatically at the start go here.
    effect.batch([
      editor.mount(source, SetCode),
      effect.from(fn(dispatch) { dispatch(SetCode(source)) }),
    ]),
  )
}

// Parse and evaluate the model's code (drawdyn if it defines one, otherwise
// draw), returning whether it defines drawdyn, along with its paths and notes on
// success, or a human-readable message on failure.
fn run_source(model: Model) -> #(Bool, Result(drawing.Drawing, String)) {
  case parser.parse_program(model.source, builtins.global_frame()) {
    Error(msg) -> #(False, Error(msg))
    Ok(program) -> #(
      drawing.is_dynamic(program),
      drawing.try_draw_full(
        model.shape_slider,
        model.mouse_x,
        model.mouse_y,
        program,
        "white",
      )
        // Convert Error(EvalError) to Error(String) with a useful error message.
        |> result.map_error(errors.error_message),
    )
  }
}

// ── Update ─────────────────────────────────────────────────────────────────────

pub fn update(model: Model, msg: Msg) -> #(Model, Effect(Msg)) {
  case msg {
    ToggleCode -> #(Model(..model, code_open: !model.code_open), effect.none())

    // After each keystroke in the editor, evaluate user code and report errors.
    SetCode(text) -> {
      let model =
        Model(..model, source: text, library: with_source(model, text))
      data.save(model.library)
      run_and_draw(model, True, False)
    }

    NewDrawingRequested -> #(
      model,
      effect.from(fn(dispatch) {
        dispatch(NewDrawing(data.prompt_drawing_name()))
      }),
    )

    ResetClock -> #(model, effect.from(fn(_) { render.reset_clock() }))

    ToggleMute -> {
      let muted = !model.muted
      #(
        Model(..model, muted: muted),
        effect.from(fn(_) { sound.set_muted(muted) }),
      )
    }

    // Only drawdyn depends on the mouse; redraw it without restarting the clock.
    MouseMoved(x, y) ->
      case model.dynamic && { x != model.mouse_x || y != model.mouse_y } {
        True ->
          run_and_draw(Model(..model, mouse_x: x, mouse_y: y), False, False)
        False -> #(Model(..model, mouse_x: x, mouse_y: y), effect.none())
      }

    SelectDrawing(name) -> open_drawing(model, name)

    // A blank name means the prompt was cancelled; rebuild the menu so it shows
    // the open drawing again.
    NewDrawing("") -> #(
      Model(..model, menu_version: model.menu_version + 1),
      effect.none(),
    )
    NewDrawing(name) ->
      case list.key_find(model.library.drawings, name) {
        Ok(_) -> open_drawing(model, name)
        Error(_) ->
          open_drawing(
            Model(
              ..model,
              library: Library(
                ..model.library,
                drawings: list.append(model.library.drawings, [
                  #(name, default_code),
                ]),
              ),
            ),
            name,
          )
      }

    // Moving the shape slider redraws without restarting the clock.
    SetShapeSlider(value) ->
      run_and_draw(Model(..model, shape_slider: value), False, False)

    // Raising the step limit lets more complex drawings finish; redraw with it.
    SetStepLimit(limit) ->
      case limit >= 1 {
        False -> #(model, effect.none())
        True -> {
          limits.set_step_limit(limit)
          run_and_draw(Model(..model, step_limit: limit), False, False)
        }
      }

    SetSpeed(rate) -> #(
      Model(..model, speed: rate),
      effect.from(fn(_) { render.set_speed(rate) }),
    )
  }
}

// The library with the open drawing's source replaced by text.
fn with_source(model: Model, text: String) -> Library {
  Library(
    ..model.library,
    drawings: list.map(model.library.drawings, fn(drawing) {
      case drawing.0 == model.library.current {
        True -> #(drawing.0, text)
        False -> drawing
      }
    }),
  )
}

// Open the named drawing in the editor and draw it (or its error).
fn open_drawing(model: Model, name: String) -> #(Model, Effect(Msg)) {
  let library = Library(..model.library, current: name)
  data.save(library)
  let source = data.source_of(library, name)
  let #(model, draw) =
    run_and_draw(
      Model(
        ..model,
        library: library,
        source: source,
        menu_version: model.menu_version + 1,
      ),
      True,
      True,
    )
  #(model, effect.batch([editor.mount(source, SetCode), draw]))
}

fn run_and_draw(
  model: Model,
  reset: Bool,
  clear_on_error: Bool,
) -> #(Model, Effect(Msg)) {
  let #(dynamic, result) = run_source(model)
  let model = Model(..model, dynamic: dynamic)
  case result {
    // Parsed and evaluated: show the result.
    Ok(drawn) -> #(
      Model(..model, output: ""),
      effect.from(fn(_) {
        case reset {
          True -> render.reset_clock()
          False -> Nil
        }
        render.set_drawing(
          list.map(drawn.paths, fn(p) { render.render_path(p.0, p.1) }),
        )
        // After set_drawing, since notes can extend the drawing's end time.
        sound.set_notes(drawn.notes)
      }),
    )
    // Broken (parse or evaluation): show the error.
    Error(msg) -> #(Model(..model, output: msg), case clear_on_error {
      True ->
        effect.from(fn(_) {
          render.set_drawing([])
          sound.set_notes([])
        })
      False -> effect.none()
    })
  }
}

// ── View ──────────────────────────────────────────────────────────────────
//
// Two side-by-side panes: the code editor on the left and its rendered output on
// the right. The code column can be hidden to expand the right pane.

pub fn view(model: Model) -> Element(Msg) {
  let app_class = case model.code_open {
    True -> "app"
    False -> "app code-hidden"
  }
  // The code column still exists even when hidden (CSS collapses it) so the
  // mounted CodeMirror editor keeps its state across show/hide.
  html.div([attr.class(app_class)], [
    html.div([attr.class("code-col")], [
      editor.view_panel(ToggleCode, view_menu(model)),
    ]),
    view_anim(model),
  ])
}

fn view_anim(model: Model) -> Element(Msg) {
  html.div([attr.class("canvas-area")], [
    view_reveal_code(model),
    view_controls(model),
    html.canvas([
      attr.id("animation-canvas"),
      attr.class("canvas"),
      event.throttle(event.on("mousemove", mouse_decoder()), 16),
    ]),
    view_error(model),
  ])
}

// A mousemove's position over the canvas, scaled to the -500..500 world that
// Points use (positive y toward the bottom).
fn mouse_decoder() -> decode.Decoder(Msg) {
  use x <- decode.field("offsetX", decode.float)
  use y <- decode.field("offsetY", decode.float)
  use w <- decode.subfield(["target", "clientWidth"], decode.float)
  use h <- decode.subfield(["target", "clientHeight"], decode.float)
  case w >. 0.0 && h >. 0.0 {
    True ->
      decode.success(MouseMoved(
        float.round(x /. w *. 1000.0 -. 500.0),
        float.round(y /. h *. 1000.0 -. 500.0),
      ))
    False -> decode.failure(MouseMoved(0, 0), "a sized canvas")
  }
}

fn view_menu(model: Model) -> Element(Msg) {
  let options =
    list.map(model.library.drawings, fn(drawing) {
      html.option(
        [
          attr.value(drawing.0),
          attr.selected(drawing.0 == model.library.current),
        ],
        drawing.0,
      )
    })
  let select =
    html.select(
      [
        attr.attribute("data-test-id", "drawing-select"),
        event.on_input(fn(value) {
          case value {
            "" -> NewDrawingRequested
            name -> SelectDrawing(name)
          }
        }),
      ],
      list.append(options, [html.option([attr.value("")], "New drawing…")]),
    )
  // Keyed by version so the browser's selection is rebuilt after a cancel.
  keyed.div([attr.class("drawing-menu")], [
    #(int.to_string(model.menu_version), select),
  ])
}

// The bar along the top of the animation pane: drawing menu, sliders, and reset.
// The error from the user's code, in a red box along the bottom of the pane.
fn view_error(model: Model) -> Element(Msg) {
  case model.output {
    "" -> element.none()
    message -> html.pre([attr.class("output")], [html.text(message)])
  }
}

fn view_controls(model: Model) -> Element(Msg) {
  html.div([attr.class("controls")], [
    view_sliders(model),
    html.button(
      [
        attr.class("icon-btn reset-btn"),
        attr.attribute("title", "Restart animation"),
        event.on_click(ResetClock),
      ],
      [html.text("↺ Reset")],
    ),
    html.button(
      [
        attr.class("icon-btn reset-btn"),
        attr.attribute("title", case model.muted {
          True -> "Turn sound on"
          False -> "Mute"
        }),
        event.on_click(ToggleMute),
      ],
      [
        html.text(case model.muted {
          True -> "🔇"
          False -> "🔊"
        }),
      ],
    ),
  ])
}

fn view_sliders(model: Model) -> Element(Msg) {
  html.div([attr.class("sliders")], [
    html.label([attr.class("slider")], [
      html.text("Shape: " <> int.to_string(model.shape_slider)),
      html.input([
        attr.type_("range"),
        attr.attribute("data-test-id", "shape-slider"),
        attr.min("0"),
        attr.max("100"),
        attr.step("1"),
        attr.value(int.to_string(model.shape_slider)),
        event.on_input(fn(v) {
          SetShapeSlider(result.unwrap(int.parse(v), model.shape_slider))
        }),
      ]),
    ]),
    html.label([attr.class("slider")], [
      html.text("Max steps"),
      html.input([
        attr.type_("number"),
        attr.attribute("data-test-id", "step-limit"),
        attr.class("max-input"),
        attr.min("1"),
        attr.step("50000"),
        attr.value(int.to_string(model.step_limit)),
        event.on_input(fn(v) {
          SetStepLimit(result.unwrap(int.parse(v), model.step_limit))
        }),
      ]),
    ]),
    html.label([attr.class("slider")], [
      html.text("Speed: " <> float.to_string(model.speed) <> "x"),
      html.input([
        attr.type_("range"),
        attr.attribute("data-test-id", "speed-slider"),
        attr.min("-3"),
        attr.max("3"),
        attr.step("0.1"),
        attr.value(float.to_string(model.speed)),
        event.on_input(fn(v) {
          // Whole numbers like "1" arrive without a decimal point.
          SetSpeed(case float.parse(v), int.parse(v) {
            Ok(rate), _ -> rate
            _, Ok(n) -> int.to_float(n)
            _, _ -> model.speed
          })
        }),
      ]),
    ]),
  ])
}

// The button that brings the code column back, overlaid on the top-left of the
// right pane. Nothing is rendered while the column is already showing (its own
// header holds the button that hides it).
fn view_reveal_code(model: Model) -> Element(Msg) {
  case model.code_open {
    True -> element.none()
    False ->
      html.button(
        [
          attr.class("icon-btn reveal-code"),
          attr.attribute("title", "Show code"),
          event.on_click(ToggleCode),
        ],
        [html.text("⟩")],
      )
  }
}

// ── Main ───────────────────────────────────────────────────────────────────────

pub fn main() -> Nil {
  let app = lustre.application(init, update, view)
  let assert Ok(_) = lustre.start(app, "#app", Nil)
  Nil
}

//# sourceMappingURL=app.mjs.map
import * as $decode from "../gleam_stdlib/gleam/dynamic/decode.mjs";
import * as $float from "../gleam_stdlib/gleam/float.mjs";
import * as $int from "../gleam_stdlib/gleam/int.mjs";
import * as $list from "../gleam_stdlib/gleam/list.mjs";
import * as $result from "../gleam_stdlib/gleam/result.mjs";
import * as $lustre from "../lustre/lustre.mjs";
import * as $attr from "../lustre/lustre/attribute.mjs";
import * as $effect from "../lustre/lustre/effect.mjs";
import * as $element from "../lustre/lustre/element.mjs";
import * as $html from "../lustre/lustre/element/html.mjs";
import * as $keyed from "../lustre/lustre/element/keyed.mjs";
import * as $event from "../lustre/lustre/event.mjs";
import * as $builtins from "./builtins.mjs";
import * as $data from "./data.mjs";
import { Library } from "./data.mjs";
import * as $drawing from "./drawing.mjs";
import * as $editor from "./editor.mjs";
import * as $errors from "./errors.mjs";
import {
  Ok,
  Error,
  List$Empty$const as $List$Empty$const,
  prepend as listPrepend,
  CustomType as $CustomType,
  makeError,
  divideFloat,
} from "./gleam.mjs";
import * as $limits from "./limits.mjs";
import * as $parser from "./parser.mjs";
import * as $render from "./render.mjs";
import * as $sound from "./sound.mjs";

const FILEPATH = "src/app.gleam";

export class Model extends $CustomType {
  constructor(source, code_open, output, shape_slider, step_limit, speed, library, menu_version, mouse_x, mouse_y, dynamic, muted) {
    super();
    this.source = source;
    this.code_open = code_open;
    this.output = output;
    this.shape_slider = shape_slider;
    this.step_limit = step_limit;
    this.speed = speed;
    this.library = library;
    this.menu_version = menu_version;
    this.mouse_x = mouse_x;
    this.mouse_y = mouse_y;
    this.dynamic = dynamic;
    this.muted = muted;
  }
}
export const Model$Model = (source, code_open, output, shape_slider, step_limit, speed, library, menu_version, mouse_x, mouse_y, dynamic, muted) =>
  new Model(source,
  code_open,
  output,
  shape_slider,
  step_limit,
  speed,
  library,
  menu_version,
  mouse_x,
  mouse_y,
  dynamic,
  muted);
export const Model$isModel = (value) => value instanceof Model;
export const Model$Model$source = (value) => value.source;
export const Model$Model$0 = (value) => value.source;
export const Model$Model$code_open = (value) => value.code_open;
export const Model$Model$1 = (value) => value.code_open;
export const Model$Model$output = (value) => value.output;
export const Model$Model$2 = (value) => value.output;
export const Model$Model$shape_slider = (value) => value.shape_slider;
export const Model$Model$3 = (value) => value.shape_slider;
export const Model$Model$step_limit = (value) => value.step_limit;
export const Model$Model$4 = (value) => value.step_limit;
export const Model$Model$speed = (value) => value.speed;
export const Model$Model$5 = (value) => value.speed;
export const Model$Model$library = (value) => value.library;
export const Model$Model$6 = (value) => value.library;
export const Model$Model$menu_version = (value) => value.menu_version;
export const Model$Model$7 = (value) => value.menu_version;
export const Model$Model$mouse_x = (value) => value.mouse_x;
export const Model$Model$8 = (value) => value.mouse_x;
export const Model$Model$mouse_y = (value) => value.mouse_y;
export const Model$Model$9 = (value) => value.mouse_y;
export const Model$Model$dynamic = (value) => value.dynamic;
export const Model$Model$10 = (value) => value.dynamic;
export const Model$Model$muted = (value) => value.muted;
export const Model$Model$11 = (value) => value.muted;

export class SetCode extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SetCode = ($0) => new SetCode($0);
export const Msg$isSetCode = (value) => value instanceof SetCode;
export const Msg$SetCode$0 = (value) => value[0];

export class SetShapeSlider extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SetShapeSlider = ($0) => new SetShapeSlider($0);
export const Msg$isSetShapeSlider = (value) => value instanceof SetShapeSlider;
export const Msg$SetShapeSlider$0 = (value) => value[0];

export class SetStepLimit extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SetStepLimit = ($0) => new SetStepLimit($0);
export const Msg$isSetStepLimit = (value) => value instanceof SetStepLimit;
export const Msg$SetStepLimit$0 = (value) => value[0];

export class SetSpeed extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SetSpeed = ($0) => new SetSpeed($0);
export const Msg$isSetSpeed = (value) => value instanceof SetSpeed;
export const Msg$SetSpeed$0 = (value) => value[0];

export class SelectDrawing extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SelectDrawing = ($0) => new SelectDrawing($0);
export const Msg$isSelectDrawing = (value) => value instanceof SelectDrawing;
export const Msg$SelectDrawing$0 = (value) => value[0];

export class NewDrawing extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$NewDrawing = ($0) => new NewDrawing($0);
export const Msg$isNewDrawing = (value) => value instanceof NewDrawing;
export const Msg$NewDrawing$0 = (value) => value[0];

export class NewDrawingRequested extends $CustomType {}
export const Msg$NewDrawingRequested$const = new NewDrawingRequested();
export const Msg$NewDrawingRequested = () => Msg$NewDrawingRequested$const;
export const Msg$isNewDrawingRequested = (value) =>
  value instanceof NewDrawingRequested;

export class ResetClock extends $CustomType {}
export const Msg$ResetClock$const = new ResetClock();
export const Msg$ResetClock = () => Msg$ResetClock$const;
export const Msg$isResetClock = (value) => value instanceof ResetClock;

export class ToggleMute extends $CustomType {}
export const Msg$ToggleMute$const = new ToggleMute();
export const Msg$ToggleMute = () => Msg$ToggleMute$const;
export const Msg$isToggleMute = (value) => value instanceof ToggleMute;

export class MouseMoved extends $CustomType {
  constructor(x, y) {
    super();
    this.x = x;
    this.y = y;
  }
}
export const Msg$MouseMoved = (x, y) => new MouseMoved(x, y);
export const Msg$isMouseMoved = (value) => value instanceof MouseMoved;
export const Msg$MouseMoved$x = (value) => value.x;
export const Msg$MouseMoved$0 = (value) => value.x;
export const Msg$MouseMoved$y = (value) => value.y;
export const Msg$MouseMoved$1 = (value) => value.y;

export class ToggleCode extends $CustomType {}
export const Msg$ToggleCode$const = new ToggleCode();
export const Msg$ToggleCode = () => Msg$ToggleCode$const;
export const Msg$isToggleCode = (value) => value instanceof ToggleCode;

const default_code = "// Loop conductor.\n//   up/down     = melody pitch (the whole 8-note pattern moves up or down the scale)\n//   left/right  = bass note (each step to the right is a new root, low on the left)\n// An 8-step pattern loops at a steady tempo, with the bass on every other step.\nfn drawdyn(shape_slider: Int, mouse_x: Int, mouse_y: Int) -> List(Path) {\n  let melody_step = { 500 - mouse_y } / 125\n  let bass_step = { mouse_x + 500 } / 125\n  list.flatten([\n    guides(mouse_x, mouse_y),\n    pattern_shape(mouse_x, mouse_y, 0),\n    beats(0, 160, melody_step, bass_step),\n  ])\n}\n\n// C major pentatonic across three octaves.\nfn nth(xs: List(Int), i: Int) -> Int {\n  case xs {\n    [] -> 60\n    [x, ..rest] ->\n      case i <= 0 {\n        True -> x\n        False -> nth(rest, i - 1)\n      }\n  }\n}\n\nfn scale(i: Int) -> Int {\n  nth([48, 50, 52, 55, 57, 60, 62, 64, 67, 69, 72, 74, 76, 79, 81, 84], i)\n}\n\n// The looping pattern, in steps up the scale from the melody's starting note.\nfn pattern(i: Int) -> Int {\n  nth([0, 2, 4, 2, 5, 4, 2, 1], i % 8)\n}\n\n// A crosshair through the cursor: a blue line across for the melody, an orange\n// line up and down for the bass.\nfn guides(mx: Int, my: Int) -> List(Path) {\n  [\n    set_color(70, 140, 255),\n    Path(Line(Point(-480, my), Point(480, my)), 0, 0, 1),\n    set_color(255, 150, 60),\n    Path(Line(Point(mx, -480), Point(mx, 480)), 0, 0, 1),\n  ]\n}\n\n// The pattern's shape drawn as a little melody line next to the cursor.\nfn pattern_shape(mx: Int, my: Int, i: Int) -> List(Path) {\n  case i == 7 {\n    True -> []\n    False -> {\n      let a = Point(mx + 20 + i * 18, my - pattern(i) * 12)\n      let b = Point(mx + 38 + i * 18, my - pattern(i + 1) * 12)\n      [set_color(160, 210, 255), Path(Line(a, b), 0, 0, 3), ..pattern_shape(mx, my, i + 1)]\n    }\n  }\n}\n\n// 160 steps of 3 tenths of a second (about 48 seconds, 20 loops). Moving the mouse\n// re-runs this and changes only the steps still to come, so the loop retunes\n// itself as you move.\nfn beats(k: Int, n: Int, melody_step: Int, bass_step: Int) -> List(Path) {\n  case k == n {\n    True -> []\n    False -> {\n      let t = k * 3\n      let melody = [set_instrument(0), play_note(scale(melody_step + 5 + pattern(k)), t, 3)]\n      let bass = case k % 2 == 0 {\n        True -> [set_instrument(3), play_note(scale(bass_step) - 12, t, 6)]\n        False -> []\n      }\n      list.flatten([melody, bass, beats(k + 1, n, melody_step, bass_step)])\n    }\n  }\n}\n";

/**
 * Your app's public address, once you've deployed it in Problem 13, such as
 * "https://your-username.github.io/animator/".
 */
export const public_url = "";

/**
 * Set to True if you would like your app's URL included in the course gallery.
 */
export const include_app_in_gallery = true;

/**
 * A link to your video from Problem 14, which anyone with the link can watch.
 */
export const video_url = "";

/**
 * Set to True if you would like your video included in the course gallery.
 */
export const include_video_in_gallery = false;

export function init(_) {
  let library = $data.load();
  let source = $data.source_of(library, library.current);
  return [
    new Model(
      source,
      true,
      "",
      10,
      250_000,
      1.0,
      library,
      0,
      0,
      0,
      false,
      false,
    ),
    $effect.batch(
      listPrepend(
        $editor.mount(source, (var0) => { return new SetCode(var0); }),
        listPrepend(
          $effect.from((dispatch) => { return dispatch(new SetCode(source)); }),
          $List$Empty$const,
        ),
      ),
    ),
  ];
}

function run_source(model) {
  let $ = $parser.parse_program(model.source, $builtins.global_frame());
  if ($ instanceof Ok) {
    let program = $[0];
    return [
      $drawing.is_dynamic(program),
      (() => {
        let _pipe = $drawing.try_draw_full(
          model.shape_slider,
          model.mouse_x,
          model.mouse_y,
          program,
          "white",
        );
        return $result.map_error(_pipe, $errors.error_message);
      })(),
    ];
  } else {
    let msg = $[0];
    return [false, new Error(msg)];
  }
}

function run_and_draw(model, reset, clear_on_error) {
  let $ = run_source(model);
  let dynamic = $[0];
  let result = $[1];
  let model$1 = new Model(
    model.source,
    model.code_open,
    model.output,
    model.shape_slider,
    model.step_limit,
    model.speed,
    model.library,
    model.menu_version,
    model.mouse_x,
    model.mouse_y,
    dynamic,
    model.muted,
  );
  if (result instanceof Ok) {
    let drawn = result[0];
    return [
      new Model(
        model$1.source,
        model$1.code_open,
        "",
        model$1.shape_slider,
        model$1.step_limit,
        model$1.speed,
        model$1.library,
        model$1.menu_version,
        model$1.mouse_x,
        model$1.mouse_y,
        model$1.dynamic,
        model$1.muted,
      ),
      $effect.from(
        (_) => {
          if (reset) {
            $render.reset_clock();
          } else {
            undefined;
          }
          $render.set_drawing(
            $list.map(
              drawn.paths,
              (p) => { return $render.render_path(p[0], p[1]); },
            ),
          );
          return $sound.set_notes(drawn.notes);
        },
      ),
    ];
  } else {
    let msg = result[0];
    return [
      new Model(
        model$1.source,
        model$1.code_open,
        msg,
        model$1.shape_slider,
        model$1.step_limit,
        model$1.speed,
        model$1.library,
        model$1.menu_version,
        model$1.mouse_x,
        model$1.mouse_y,
        model$1.dynamic,
        model$1.muted,
      ),
      (() => {
        if (clear_on_error) {
          return $effect.from(
            (_) => {
              $render.set_drawing($List$Empty$const);
              return $sound.set_notes($List$Empty$const);
            },
          );
        } else {
          return $effect.none();
        }
      })(),
    ];
  }
}

function open_drawing(model, name) {
  let _block;
  let _record = model.library;
  _block = new Library(_record.drawings, name);
  let library = _block;
  $data.save(library);
  let source = $data.source_of(library, name);
  let $ = run_and_draw(
    new Model(
      source,
      model.code_open,
      model.output,
      model.shape_slider,
      model.step_limit,
      model.speed,
      library,
      model.menu_version + 1,
      model.mouse_x,
      model.mouse_y,
      model.dynamic,
      model.muted,
    ),
    true,
    true,
  );
  let model$1 = $[0];
  let draw = $[1];
  return [
    model$1,
    $effect.batch(
      listPrepend(
        $editor.mount(source, (var0) => { return new SetCode(var0); }),
        listPrepend(draw, $List$Empty$const),
      ),
    ),
  ];
}

function with_source(model, text) {
  let _record = model.library;
  return new Library(
    $list.map(
      model.library.drawings,
      (drawing) => {
        let $ = drawing[0] === model.library.current;
        if ($) {
          return [drawing[0], text];
        } else {
          return drawing;
        }
      },
    ),
    _record.current,
  );
}

export function update(model, msg) {
  if (msg instanceof SetCode) {
    let text = msg[0];
    let model$1 = new Model(
      text,
      model.code_open,
      model.output,
      model.shape_slider,
      model.step_limit,
      model.speed,
      with_source(model, text),
      model.menu_version,
      model.mouse_x,
      model.mouse_y,
      model.dynamic,
      model.muted,
    );
    $data.save(model$1.library);
    return run_and_draw(model$1, true, false);
  } else if (msg instanceof SetShapeSlider) {
    let value = msg[0];
    return run_and_draw(
      new Model(
        model.source,
        model.code_open,
        model.output,
        value,
        model.step_limit,
        model.speed,
        model.library,
        model.menu_version,
        model.mouse_x,
        model.mouse_y,
        model.dynamic,
        model.muted,
      ),
      false,
      false,
    );
  } else if (msg instanceof SetStepLimit) {
    let limit = msg[0];
    let $ = limit >= 1;
    if ($) {
      $limits.set_step_limit(limit);
      return run_and_draw(
        new Model(
          model.source,
          model.code_open,
          model.output,
          model.shape_slider,
          limit,
          model.speed,
          model.library,
          model.menu_version,
          model.mouse_x,
          model.mouse_y,
          model.dynamic,
          model.muted,
        ),
        false,
        false,
      );
    } else {
      return [model, $effect.none()];
    }
  } else if (msg instanceof SetSpeed) {
    let rate = msg[0];
    return [
      new Model(
        model.source,
        model.code_open,
        model.output,
        model.shape_slider,
        model.step_limit,
        rate,
        model.library,
        model.menu_version,
        model.mouse_x,
        model.mouse_y,
        model.dynamic,
        model.muted,
      ),
      $effect.from((_) => { return $render.set_speed(rate); }),
    ];
  } else if (msg instanceof SelectDrawing) {
    let name = msg[0];
    return open_drawing(model, name);
  } else if (msg instanceof NewDrawing) {
    let $ = msg[0];
    if ($ === "") {
      return [
        new Model(
          model.source,
          model.code_open,
          model.output,
          model.shape_slider,
          model.step_limit,
          model.speed,
          model.library,
          model.menu_version + 1,
          model.mouse_x,
          model.mouse_y,
          model.dynamic,
          model.muted,
        ),
        $effect.none(),
      ];
    } else {
      let name = $;
      let $1 = $list.key_find(model.library.drawings, name);
      if ($1 instanceof Ok) {
        return open_drawing(model, name);
      } else {
        return open_drawing(
          new Model(
            model.source,
            model.code_open,
            model.output,
            model.shape_slider,
            model.step_limit,
            model.speed,
            (() => {
              let _record = model.library;
              return new Library(
                $list.append(
                  model.library.drawings,
                  listPrepend([name, default_code], $List$Empty$const),
                ),
                _record.current,
              );
            })(),
            model.menu_version,
            model.mouse_x,
            model.mouse_y,
            model.dynamic,
            model.muted,
          ),
          name,
        );
      }
    }
  } else if (msg instanceof NewDrawingRequested) {
    return [
      model,
      $effect.from(
        (dispatch) => {
          return dispatch(new NewDrawing($data.prompt_drawing_name()));
        },
      ),
    ];
  } else if (msg instanceof ResetClock) {
    return [model, $effect.from((_) => { return $render.reset_clock(); })];
  } else if (msg instanceof ToggleMute) {
    let muted = !model.muted;
    return [
      new Model(
        model.source,
        model.code_open,
        model.output,
        model.shape_slider,
        model.step_limit,
        model.speed,
        model.library,
        model.menu_version,
        model.mouse_x,
        model.mouse_y,
        model.dynamic,
        muted,
      ),
      $effect.from((_) => { return $sound.set_muted(muted); }),
    ];
  } else if (msg instanceof MouseMoved) {
    let x = msg.x;
    let y = msg.y;
    let $ = model.dynamic && ((x !== model.mouse_x) || (y !== model.mouse_y));
    if ($) {
      return run_and_draw(
        new Model(
          model.source,
          model.code_open,
          model.output,
          model.shape_slider,
          model.step_limit,
          model.speed,
          model.library,
          model.menu_version,
          x,
          y,
          model.dynamic,
          model.muted,
        ),
        false,
        false,
      );
    } else {
      return [
        new Model(
          model.source,
          model.code_open,
          model.output,
          model.shape_slider,
          model.step_limit,
          model.speed,
          model.library,
          model.menu_version,
          x,
          y,
          model.dynamic,
          model.muted,
        ),
        $effect.none(),
      ];
    }
  } else {
    return [
      new Model(
        model.source,
        !model.code_open,
        model.output,
        model.shape_slider,
        model.step_limit,
        model.speed,
        model.library,
        model.menu_version,
        model.mouse_x,
        model.mouse_y,
        model.dynamic,
        model.muted,
      ),
      $effect.none(),
    ];
  }
}

function view_error(model) {
  let $ = model.output;
  if ($ === "") {
    return $element.none();
  } else {
    let message = $;
    return $html.pre(
      listPrepend($attr.class$("output"), $List$Empty$const),
      listPrepend($html.text(message), $List$Empty$const),
    );
  }
}

function mouse_decoder() {
  return $decode.field(
    "offsetX",
    $decode.float,
    (x) => {
      return $decode.field(
        "offsetY",
        $decode.float,
        (y) => {
          return $decode.subfield(
            listPrepend("target", listPrepend("clientWidth", $List$Empty$const)),
            $decode.float,
            (w) => {
              return $decode.subfield(
                listPrepend(
                  "target",
                  listPrepend("clientHeight", $List$Empty$const),
                ),
                $decode.float,
                (h) => {
                  let $ = (w > 0.0) && (h > 0.0);
                  if ($) {
                    return $decode.success(
                      new MouseMoved(
                        $float.round(((divideFloat(x, w)) * 1000.0) - 500.0),
                        $float.round(((divideFloat(y, h)) * 1000.0) - 500.0),
                      ),
                    );
                  } else {
                    return $decode.failure(
                      new MouseMoved(0, 0),
                      "a sized canvas",
                    );
                  }
                },
              );
            },
          );
        },
      );
    },
  );
}

function view_sliders(model) {
  return $html.div(
    listPrepend($attr.class$("sliders"), $List$Empty$const),
    listPrepend(
      $html.label(
        listPrepend($attr.class$("slider"), $List$Empty$const),
        listPrepend(
          $html.text("Shape: " + $int.to_string(model.shape_slider)),
          listPrepend(
            $html.input(
              listPrepend(
                $attr.type_("range"),
                listPrepend(
                  $attr.attribute("data-test-id", "shape-slider"),
                  listPrepend(
                    $attr.min("0"),
                    listPrepend(
                      $attr.max("100"),
                      listPrepend(
                        $attr.step("1"),
                        listPrepend(
                          $attr.value($int.to_string(model.shape_slider)),
                          listPrepend(
                            $event.on_input(
                              (v) => {
                                return new SetShapeSlider(
                                  $result.unwrap(
                                    $int.parse(v),
                                    model.shape_slider,
                                  ),
                                );
                              },
                            ),
                            $List$Empty$const,
                          ),
                        ),
                      ),
                    ),
                  ),
                ),
              ),
            ),
            $List$Empty$const,
          ),
        ),
      ),
      listPrepend(
        $html.label(
          listPrepend($attr.class$("slider"), $List$Empty$const),
          listPrepend(
            $html.text("Max steps"),
            listPrepend(
              $html.input(
                listPrepend(
                  $attr.type_("number"),
                  listPrepend(
                    $attr.attribute("data-test-id", "step-limit"),
                    listPrepend(
                      $attr.class$("max-input"),
                      listPrepend(
                        $attr.min("1"),
                        listPrepend(
                          $attr.step("50000"),
                          listPrepend(
                            $attr.value($int.to_string(model.step_limit)),
                            listPrepend(
                              $event.on_input(
                                (v) => {
                                  return new SetStepLimit(
                                    $result.unwrap(
                                      $int.parse(v),
                                      model.step_limit,
                                    ),
                                  );
                                },
                              ),
                              $List$Empty$const,
                            ),
                          ),
                        ),
                      ),
                    ),
                  ),
                ),
              ),
              $List$Empty$const,
            ),
          ),
        ),
        listPrepend(
          $html.label(
            listPrepend($attr.class$("slider"), $List$Empty$const),
            listPrepend(
              $html.text(("Speed: " + $float.to_string(model.speed)) + "x"),
              listPrepend(
                $html.input(
                  listPrepend(
                    $attr.type_("range"),
                    listPrepend(
                      $attr.attribute("data-test-id", "speed-slider"),
                      listPrepend(
                        $attr.min("-3"),
                        listPrepend(
                          $attr.max("3"),
                          listPrepend(
                            $attr.step("0.1"),
                            listPrepend(
                              $attr.value($float.to_string(model.speed)),
                              listPrepend(
                                $event.on_input(
                                  (v) => {
                                    return new SetSpeed(
                                      (() => {
                                        let $ = $float.parse(v);
                                        let $1 = $int.parse(v);
                                        if ($ instanceof Ok) {
                                          let rate = $[0];
                                          return rate;
                                        } else if ($1 instanceof Ok) {
                                          let n = $1[0];
                                          return $int.to_float(n);
                                        } else {
                                          return model.speed;
                                        }
                                      })(),
                                    );
                                  },
                                ),
                                $List$Empty$const,
                              ),
                            ),
                          ),
                        ),
                      ),
                    ),
                  ),
                ),
                $List$Empty$const,
              ),
            ),
          ),
          $List$Empty$const,
        ),
      ),
    ),
  );
}

function view_controls(model) {
  return $html.div(
    listPrepend($attr.class$("controls"), $List$Empty$const),
    listPrepend(
      view_sliders(model),
      listPrepend(
        $html.button(
          listPrepend(
            $attr.class$("icon-btn reset-btn"),
            listPrepend(
              $attr.attribute("title", "Restart animation"),
              listPrepend(
                $event.on_click(Msg$ResetClock$const),
                $List$Empty$const,
              ),
            ),
          ),
          listPrepend($html.text("↺ Reset"), $List$Empty$const),
        ),
        listPrepend(
          $html.button(
            listPrepend(
              $attr.class$("icon-btn reset-btn"),
              listPrepend(
                $attr.attribute(
                  "title",
                  (() => {
                    let $ = model.muted;
                    if ($) {
                      return "Turn sound on";
                    } else {
                      return "Mute";
                    }
                  })(),
                ),
                listPrepend(
                  $event.on_click(Msg$ToggleMute$const),
                  $List$Empty$const,
                ),
              ),
            ),
            listPrepend(
              $html.text(
                (() => {
                  let $ = model.muted;
                  if ($) {
                    return "🔇";
                  } else {
                    return "🔊";
                  }
                })(),
              ),
              $List$Empty$const,
            ),
          ),
          $List$Empty$const,
        ),
      ),
    ),
  );
}

function view_reveal_code(model) {
  let $ = model.code_open;
  if ($) {
    return $element.none();
  } else {
    return $html.button(
      listPrepend(
        $attr.class$("icon-btn reveal-code"),
        listPrepend(
          $attr.attribute("title", "Show code"),
          listPrepend($event.on_click(Msg$ToggleCode$const), $List$Empty$const),
        ),
      ),
      listPrepend($html.text("⟩"), $List$Empty$const),
    );
  }
}

function view_anim(model) {
  return $html.div(
    listPrepend($attr.class$("canvas-area"), $List$Empty$const),
    listPrepend(
      view_reveal_code(model),
      listPrepend(
        view_controls(model),
        listPrepend(
          $html.canvas(
            listPrepend(
              $attr.id("animation-canvas"),
              listPrepend(
                $attr.class$("canvas"),
                listPrepend(
                  $event.throttle($event.on("mousemove", mouse_decoder()), 16),
                  $List$Empty$const,
                ),
              ),
            ),
          ),
          listPrepend(view_error(model), $List$Empty$const),
        ),
      ),
    ),
  );
}

function view_menu(model) {
  let options = $list.map(
    model.library.drawings,
    (drawing) => {
      return $html.option(
        listPrepend(
          $attr.value(drawing[0]),
          listPrepend(
            $attr.selected(drawing[0] === model.library.current),
            $List$Empty$const,
          ),
        ),
        drawing[0],
      );
    },
  );
  let select = $html.select(
    listPrepend(
      $attr.attribute("data-test-id", "drawing-select"),
      listPrepend(
        $event.on_input(
          (value) => {
            if (value === "") {
              return Msg$NewDrawingRequested$const;
            } else {
              let name = value;
              return new SelectDrawing(name);
            }
          },
        ),
        $List$Empty$const,
      ),
    ),
    $list.append(
      options,
      listPrepend(
        $html.option(
          listPrepend($attr.value(""), $List$Empty$const),
          "New drawing…",
        ),
        $List$Empty$const,
      ),
    ),
  );
  return $keyed.div(
    listPrepend($attr.class$("drawing-menu"), $List$Empty$const),
    listPrepend([$int.to_string(model.menu_version), select], $List$Empty$const),
  );
}

export function view(model) {
  let _block;
  let $ = model.code_open;
  if ($) {
    _block = "app";
  } else {
    _block = "app code-hidden";
  }
  let app_class = _block;
  return $html.div(
    listPrepend($attr.class$(app_class), $List$Empty$const),
    listPrepend(
      $html.div(
        listPrepend($attr.class$("code-col"), $List$Empty$const),
        listPrepend(
          $editor.view_panel(Msg$ToggleCode$const, view_menu(model)),
          $List$Empty$const,
        ),
      ),
      listPrepend(view_anim(model), $List$Empty$const),
    ),
  );
}

export function main() {
  let app = $lustre.application(init, update, view);
  let $ = $lustre.start(app, "#app", undefined);
  if (!($ instanceof Ok)) {
    throw makeError(
      "let_assert",
      FILEPATH,
      "app",
      555,
      "main",
      "Pattern match failed, no pattern matched the value.",
      {
        value: $,
        start: 17062,
        end: 17111,
        pattern_start: 17073,
        pattern_end: 17078
      }
    )
  }
  return undefined;
}

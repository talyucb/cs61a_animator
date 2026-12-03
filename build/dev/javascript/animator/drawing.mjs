//# sourceMappingURL=drawing.mjs.map
import * as $int from "../gleam_stdlib/gleam/int.mjs";
import * as $list from "../gleam_stdlib/gleam/list.mjs";
import * as $result from "../gleam_stdlib/gleam/result.mjs";
import * as $errors from "./errors.mjs";
import { BadDrawing, EvalError$PathLimit$const } from "./errors.mjs";
import * as $evaluator from "./evaluator.mjs";
import { VData, VFunc, VInt, VList } from "./evaluator.mjs";
import {
  Ok,
  Error,
  Empty as $Empty,
  List$Empty$const as $List$Empty$const,
  prepend as listPrepend,
  CustomType as $CustomType,
} from "./gleam.mjs";
import * as $limits from "./limits.mjs";
import * as $mutable_dict from "./mutable_dict.mjs";
import * as $shape from "./shape.mjs";
import { Line, Path, Point } from "./shape.mjs";
import * as $sound from "./sound.mjs";
import { Note } from "./sound.mjs";

export class Drawing extends $CustomType {
  constructor(paths, notes) {
    super();
    this.paths = paths;
    this.notes = notes;
  }
}
export const Drawing$Drawing = (paths, notes) => new Drawing(paths, notes);
export const Drawing$isDrawing = (value) => value instanceof Drawing;
export const Drawing$Drawing$paths = (value) => value.paths;
export const Drawing$Drawing$0 = (value) => value.paths;
export const Drawing$Drawing$notes = (value) => value.notes;
export const Drawing$Drawing$1 = (value) => value.notes;

function to_point(v) {
  if (v instanceof VData) {
    let $ = v.fields;
    if ($ instanceof $Empty) {
      return new Error(new BadDrawing("expected a Point"));
    } else {
      let $1 = $.tail;
      if ($1 instanceof $Empty) {
        return new Error(new BadDrawing("expected a Point"));
      } else if ($1.tail instanceof $Empty) {
        let $2 = $.head;
        if ($2 instanceof VInt) {
          let $3 = $1.head;
          if ($3 instanceof VInt && v.tag === "Point") {
            let x = $2[0];
            let y = $3[0];
            return new Ok(new Point($int.to_float(x), $int.to_float(y)));
          } else {
            return new Error(new BadDrawing("expected a Point"));
          }
        } else {
          return new Error(new BadDrawing("expected a Point"));
        }
      } else {
        return new Error(new BadDrawing("expected a Point"));
      }
    }
  } else {
    return new Error(new BadDrawing("expected a Point"));
  }
}

function to_shape(v) {
  if (v instanceof VData) {
    let $ = v.fields;
    if ($ instanceof $Empty) {
      return new Error(
        new BadDrawing("a Path's shape must be a recognized shape"),
      );
    } else {
      let $1 = $.tail;
      if ($1 instanceof $Empty) {
        return new Error(
          new BadDrawing("a Path's shape must be a recognized shape"),
        );
      } else if ($1.tail instanceof $Empty && v.tag === "Line") {
        let start = $.head;
        let end = $1.head;
        return $result.try$(
          to_point(start),
          (a) => {
            return $result.try$(
              to_point(end),
              (b) => { return new Ok(new Line(a, b)); },
            );
          },
        );
      } else {
        return new Error(
          new BadDrawing("a Path's shape must be a recognized shape"),
        );
      }
    }
  } else {
    return new Error(
      new BadDrawing("a Path's shape must be a recognized shape"),
    );
  }
}

function to_path(v) {
  if (v instanceof VData) {
    let $ = v.fields;
    if ($ instanceof $Empty) {
      return new Error(new BadDrawing("some element is not a well-formed path"));
    } else {
      let $1 = $.tail;
      if ($1 instanceof $Empty) {
        return new Error(
          new BadDrawing("some element is not a well-formed path"),
        );
      } else {
        let $2 = $1.tail;
        if ($2 instanceof $Empty) {
          return new Error(
            new BadDrawing("some element is not a well-formed path"),
          );
        } else {
          let $3 = $2.tail;
          if ($3 instanceof $Empty) {
            return new Error(
              new BadDrawing("some element is not a well-formed path"),
            );
          } else if ($3.tail instanceof $Empty) {
            let $4 = $1.head;
            if ($4 instanceof VInt) {
              let $5 = $2.head;
              if ($5 instanceof VInt) {
                let $6 = $3.head;
                if ($6 instanceof VInt && v.tag === "Path") {
                  let shape = $.head;
                  let start = $4[0];
                  let end = $5[0];
                  let thickness = $6[0];
                  return $result.try$(
                    to_shape(shape),
                    (s) => {
                      return new Ok(
                        new Path(
                          s,
                          $int.to_float(start),
                          $int.to_float(end),
                          $int.to_float(thickness),
                        ),
                      );
                    },
                  );
                } else {
                  return new Error(
                    new BadDrawing("some element is not a well-formed path"),
                  );
                }
              } else {
                return new Error(
                  new BadDrawing("some element is not a well-formed path"),
                );
              }
            } else {
              return new Error(
                new BadDrawing("some element is not a well-formed path"),
              );
            }
          } else {
            return new Error(
              new BadDrawing("some element is not a well-formed path"),
            );
          }
        }
      }
    }
  } else {
    return new Error(new BadDrawing("some element is not a well-formed path"));
  }
}

/**
 * Call the program's draw function on shape_slider, returning its list of
 * paths or the evaluation error, so the app can show failures.
 */
export function try_draw(shape_slider, global) {
  let $ = $evaluator.run(
    "draw",
    listPrepend(new VInt(shape_slider), $List$Empty$const),
    global,
  );
  if ($ instanceof Ok) {
    let $1 = $[0];
    if ($1 instanceof VList) {
      let items = $1[0];
      let $2 = $list.length(items) > $limits.path_limit;
      if ($2) {
        return new Error(EvalError$PathLimit$const);
      } else {
        return $list.try_map(items, to_path);
      }
    } else {
      return new Error(new BadDrawing("return value of draw is not a list"));
    }
  } else {
    return $;
  }
}

/**
 * Whether the program defines drawdyn, the interactive version of draw.
 */
export function is_dynamic(global) {
  let $ = $mutable_dict.get(global, "drawdyn");
  if ($ instanceof Ok && $[0] instanceof VFunc) {
    return true;
  } else {
    return false;
  }
}

function rgb(r, g, b) {
  return ((((("rgb(" + $int.to_string(r)) + ",") + $int.to_string(g)) + ",") + $int.to_string(
    b,
  )) + ")";
}

function collect(
  loop$items,
  loop$color,
  loop$instrument,
  loop$note_count,
  loop$paths,
  loop$notes
) {
  while (true) {
    let items = loop$items;
    let color = loop$color;
    let instrument = loop$instrument;
    let note_count = loop$note_count;
    let paths = loop$paths;
    let notes = loop$notes;
    if (items instanceof $Empty) {
      return new Ok(new Drawing($list.reverse(paths), $list.reverse(notes)));
    } else {
      let $ = items.head;
      if ($ instanceof VData) {
        let $1 = $.fields;
        if ($1 instanceof $Empty) {
          let item = $;
          let rest = items.tail;
          return $result.try$(
            to_path(item),
            (path) => {
              return collect(
                rest,
                color,
                instrument,
                note_count,
                listPrepend([path, color], paths),
                notes,
              );
            },
          );
        } else {
          let $2 = $1.tail;
          if ($2 instanceof $Empty) {
            let $3 = $1.head;
            if ($3 instanceof VInt && $.tag === "SetInstrument") {
              let rest = items.tail;
              let n = $3[0];
              loop$items = rest;
              loop$color = color;
              loop$instrument = n;
              loop$note_count = note_count;
              loop$paths = paths;
              loop$notes = notes;
            } else {
              let item = $;
              let rest = items.tail;
              return $result.try$(
                to_path(item),
                (path) => {
                  return collect(
                    rest,
                    color,
                    instrument,
                    note_count,
                    listPrepend([path, color], paths),
                    notes,
                  );
                },
              );
            }
          } else {
            let $3 = $2.tail;
            if ($3 instanceof $Empty) {
              let item = $;
              let rest = items.tail;
              return $result.try$(
                to_path(item),
                (path) => {
                  return collect(
                    rest,
                    color,
                    instrument,
                    note_count,
                    listPrepend([path, color], paths),
                    notes,
                  );
                },
              );
            } else if ($3.tail instanceof $Empty) {
              let $4 = $1.head;
              if ($4 instanceof VInt) {
                let $5 = $2.head;
                if ($5 instanceof VInt) {
                  let $6 = $3.head;
                  if ($6 instanceof VInt) {
                    let $7 = $.tag;
                    if ($7 === "SetColor") {
                      let rest = items.tail;
                      let r = $4[0];
                      let g = $5[0];
                      let b = $6[0];
                      loop$items = rest;
                      loop$color = rgb(r, g, b);
                      loop$instrument = instrument;
                      loop$note_count = note_count;
                      loop$paths = paths;
                      loop$notes = notes;
                    } else if ($7 === "Note") {
                      let rest = items.tail;
                      let pitch = $4[0];
                      let start = $5[0];
                      let duration = $6[0];
                      let $8 = note_count >= $sound.note_limit;
                      if ($8) {
                        return new Error(
                          new BadDrawing(
                            ("too many notes (at most " + $int.to_string(
                              $sound.note_limit,
                            )) + ")",
                          ),
                        );
                      } else {
                        let note = new Note(
                          pitch,
                          $int.to_float(start),
                          $int.to_float(duration),
                          instrument,
                        );
                        loop$items = rest;
                        loop$color = color;
                        loop$instrument = instrument;
                        loop$note_count = note_count + 1;
                        loop$paths = paths;
                        loop$notes = listPrepend(note, notes);
                      }
                    } else {
                      let item = $;
                      let rest = items.tail;
                      return $result.try$(
                        to_path(item),
                        (path) => {
                          return collect(
                            rest,
                            color,
                            instrument,
                            note_count,
                            listPrepend([path, color], paths),
                            notes,
                          );
                        },
                      );
                    }
                  } else {
                    let item = $;
                    let rest = items.tail;
                    return $result.try$(
                      to_path(item),
                      (path) => {
                        return collect(
                          rest,
                          color,
                          instrument,
                          note_count,
                          listPrepend([path, color], paths),
                          notes,
                        );
                      },
                    );
                  }
                } else {
                  let item = $;
                  let rest = items.tail;
                  return $result.try$(
                    to_path(item),
                    (path) => {
                      return collect(
                        rest,
                        color,
                        instrument,
                        note_count,
                        listPrepend([path, color], paths),
                        notes,
                      );
                    },
                  );
                }
              } else {
                let item = $;
                let rest = items.tail;
                return $result.try$(
                  to_path(item),
                  (path) => {
                    return collect(
                      rest,
                      color,
                      instrument,
                      note_count,
                      listPrepend([path, color], paths),
                      notes,
                    );
                  },
                );
              }
            } else {
              let item = $;
              let rest = items.tail;
              return $result.try$(
                to_path(item),
                (path) => {
                  return collect(
                    rest,
                    color,
                    instrument,
                    note_count,
                    listPrepend([path, color], paths),
                    notes,
                  );
                },
              );
            }
          }
        }
      } else {
        let item = $;
        let rest = items.tail;
        return $result.try$(
          to_path(item),
          (path) => {
            return collect(
              rest,
              color,
              instrument,
              note_count,
              listPrepend([path, color], paths),
              notes,
            );
          },
        );
      }
    }
  }
}

/**
 * Like try_draw, but calls drawdyn(shape_slider, mouse_x, mouse_y) instead if the
 * program defines it, and the list may also hold set_color, play_note, and
 * set_instrument values. Each path gets the color of the last set_color before
 * it (default_color if none), and each note the instrument of the last
 * set_instrument before it (0, a sine wave, if none).
 */
export function try_draw_full(
  shape_slider,
  mouse_x,
  mouse_y,
  global,
  default_color
) {
  let _block;
  let $1 = is_dynamic(global);
  if ($1) {
    _block = [
      "drawdyn",
      listPrepend(
        new VInt(shape_slider),
        listPrepend(
          new VInt(mouse_x),
          listPrepend(new VInt(mouse_y), $List$Empty$const),
        ),
      ),
    ];
  } else {
    _block = ["draw", listPrepend(new VInt(shape_slider), $List$Empty$const)];
  }
  let $ = _block;
  let name = $[0];
  let args = $[1];
  let $2 = $evaluator.run(name, args, global);
  if ($2 instanceof Ok) {
    let $3 = $2[0];
    if ($3 instanceof VList) {
      let items = $3[0];
      let $4 = $list.length(items) > $limits.path_limit;
      if ($4) {
        return new Error(EvalError$PathLimit$const);
      } else {
        return collect(
          items,
          default_color,
          0,
          0,
          $List$Empty$const,
          $List$Empty$const,
        );
      }
    } else {
      return new Error(
        new BadDrawing(("return value of " + name) + " is not a list"),
      );
    }
  } else {
    return $2;
  }
}

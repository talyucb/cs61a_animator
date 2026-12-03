//# sourceMappingURL=data.mjs.map
import * as $json from "../gleam_json/gleam/json.mjs";
import * as $decode from "../gleam_stdlib/gleam/dynamic/decode.mjs";
import * as $list from "../gleam_stdlib/gleam/list.mjs";
import * as $result from "../gleam_stdlib/gleam/result.mjs";
import {
  storageGet as storage_get,
  storageSet as storage_set,
  promptDrawingName as prompt_drawing_name,
} from "./data_ffi.mjs";
import * as $examples from "./examples.mjs";
import {
  Ok,
  Empty as $Empty,
  List$Empty$const as $List$Empty$const,
  prepend as listPrepend,
  CustomType as $CustomType,
} from "./gleam.mjs";

export { prompt_drawing_name, storage_get, storage_set };

export class Library extends $CustomType {
  constructor(drawings, current) {
    super();
    this.drawings = drawings;
    this.current = current;
  }
}
export const Library$Library = (drawings, current) =>
  new Library(drawings, current);
export const Library$isLibrary = (value) => value instanceof Library;
export const Library$Library$drawings = (value) => value.drawings;
export const Library$Library$0 = (value) => value.drawings;
export const Library$Library$current = (value) => value.current;
export const Library$Library$1 = (value) => value.current;

const library_key = "library";

function first_name(drawings) {
  if (drawings instanceof $Empty) {
    return "";
  } else {
    let name = drawings.head[0];
    return name;
  }
}

function library_decoder() {
  let drawing = $decode.field(
    "name",
    $decode.string,
    (name) => {
      return $decode.field(
        "source",
        $decode.string,
        (source) => { return $decode.success([name, source]); },
      );
    },
  );
  return $decode.field(
    "current",
    $decode.string,
    (current) => {
      return $decode.field(
        "drawings",
        $decode.list(drawing),
        (drawings) => { return $decode.success(new Library(drawings, current)); },
      );
    },
  );
}

/**
 * The library as saved in localStorage, or one holding just the examples if
 * there is no saved library (or it can't be read).
 */
export function load() {
  let _block;
  let _pipe = storage_get(library_key);
  _block = $result.try$(
    _pipe,
    (text) => {
      let _pipe$1 = $json.parse(text, library_decoder());
      return $result.replace_error(_pipe$1, undefined);
    },
  );
  let saved = _block;
  if (saved instanceof Ok) {
    if (saved[0].drawings instanceof $Empty) {
      return new Library($examples.all, first_name($examples.all));
    } else {
      let library = saved[0];
      let current = saved[0].current;
      let $ = $list.key_find(library.drawings, current);
      if ($ instanceof Ok) {
        return library;
      } else {
        return new Library(library.drawings, first_name(library.drawings));
      }
    }
  } else {
    return new Library($examples.all, first_name($examples.all));
  }
}

/**
 * Save the library to localStorage.
 */
export function save(library) {
  let _pipe = $json.object(
    listPrepend(
      ["current", $json.string(library.current)],
      listPrepend(
        [
          "drawings",
          $json.array(
            library.drawings,
            (drawing) => {
              return $json.object(
                listPrepend(
                  ["name", $json.string(drawing[0])],
                  listPrepend(
                    ["source", $json.string(drawing[1])],
                    $List$Empty$const,
                  ),
                ),
              );
            },
          ),
        ],
        $List$Empty$const,
      ),
    ),
  );
  let _pipe$1 = $json.to_string(_pipe);
  return ((_capture) => { return storage_set(library_key, _capture); })(_pipe$1);
}

/**
 * The source of the named drawing, or "" if there is none.
 */
export function source_of(library, name) {
  return $result.unwrap($list.key_find(library.drawings, name), "");
}

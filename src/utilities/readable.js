"use strict";

import { Buffer } from "buffer";

import { END, DATA, ERROR, MAXIMUM_CONTENT_LENGTH } from "../constants"

export function contentFromReadable(readable, callback) {
  let content = Buffer.from([]);  ///

  readable.on(ERROR, () => {
    if (content !== null) {
      content = null;

      callback(content);
    }
  });

  readable.on(DATA, (data) => {
    if (content !== null) {
      content = Buffer.concat([ content, data ]); ///

      const contentLength = content.length;

      if (contentLength > MAXIMUM_CONTENT_LENGTH) {
        content = null;

        callback(content);
      }
    }
  });

  readable.on(END, () => {
    if (content !== null) {
      callback(content);
    }
  });
}

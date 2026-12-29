"use strict";

import { Buffer } from "buffer";

import { END, DATA, ERROR } from "../constants"

export function contentFromReadable(readable, maximumContentLength, callback) {
  if (callback === undefined) {
    callback = maximumContentLength;  ///

    maximumContentLength = null;
  }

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

      if (maximumContentLength !== null) {
        const contentLength = content.length;

        if (contentLength > maximumContentLength) {
          content = null;

          callback(content);

          readable.destroy();
        }
      }
    }
  });

  readable.on(END, () => {
    if (content !== null) {
      callback(content);
    }
  });
}

export default {
  contentFromReadable
};

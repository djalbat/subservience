"use strict";

import { Buffer } from "buffer";
import { characters } from "necessary";

import { END, DATA, ERROR, INDEX_HTML, HTTP_PROTOCOL, HTTPS_PROTOCOL, MAXIMUM_CONTENT_LENGTH } from "../constants"

const { FORWARD_SLASH_CHARACTER } = characters;

export function urlFromRequest(request) {
  let url;

  ({ url } = request);

  const { socket, headers } = request,
        { encrypted } = socket,
        { host } = headers,
        protocol = encrypted ?
                     HTTPS_PROTOCOL :
                       HTTP_PROTOCOL;

  url = new URL(url, `${protocol}://${host}`);

  return url;
}

export function contentFromRequest(request, callback) {
  let content = Buffer.from([]);  ///

  request.on(ERROR, () => {
    if (content !== null) {
      content = null;

      callback(content);
    }
  });

  request.on(DATA, (data) => {
    if (content !== null) {
      content = Buffer.concat([ content, data ]); ///

      const contentLength = content.length;

      if (contentLength > MAXIMUM_CONTENT_LENGTH) {
        content = null;

        callback(content);
      }
    }
  });

  request.on(END, () => {
    if (content !== null) {
      callback(content);
    }
  });
}

export function requestedFilePathFromRequest(request) {
  let pathname;

  ({ pathname } = request);

  if (pathname === FORWARD_SLASH_CHARACTER) {
    pathname = INDEX_HTML;  ///
  }

  const requestedFilePath = `.${pathname}`;

  return requestedFilePath;
}

export default {
  urlFromRequest,
  contentFromRequest,
  requestedFilePathFromRequest
};

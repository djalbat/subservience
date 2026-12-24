"use strict";

import { characters } from "necessary";

import { contentFromReadable } from "../utilities/readable";

import { INDEX_HTML, HTTP_PROTOCOL, HTTPS_PROTOCOL, DEFAULT_MAXIMUM_CONTENT_LENGTH } from "../constants"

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
  const readable = request, ///
        maximumContentLength = DEFAULT_MAXIMUM_CONTENT_LENGTH;

  contentFromReadable(readable, maximumContentLength, callback);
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

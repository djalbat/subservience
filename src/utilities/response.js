"use strict";

import { contentFromReadable } from "../utilities/readable";

import { DEFAULT_MAXIMUM_CONTENT_LENGTH } from "../constants";

export function contentFromResponse(response, callback) {
  const readable = response, ///
        maximumContentLength = DEFAULT_MAXIMUM_CONTENT_LENGTH;

  contentFromReadable(readable, maximumContentLength, callback);
}

export default {
  contentFromResponse
};

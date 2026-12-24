"use strict";

import { contentFromReadable } from "../utilities/readable";

export function contentFromResponse(response, callback) {
  const readable = response; ///

  contentFromReadable(readable, callback);
}

export default {
  contentFromResponse
};

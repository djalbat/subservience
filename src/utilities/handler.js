"use strict";

import { isResultPromise } from "../utilities/promise";
import { CONTINUATION_HANDLER_LENGTH } from "../constants";

export function handle(handler, request, response, abort, proceed, complete) {
  try {
    const length = handler.length;

    if (length === CONTINUATION_HANDLER_LENGTH) {
      handler(request, response, (error) => {
        error ?
          abort() :
            complete();
      });

      return;
    }

    const result = handler(request, response),
          resultPromise = isResultPromise(result);

    if (resultPromise) {
      result
        .then(complete)
        .catch(abort);

      return;
    }

    complete();
  } catch (error) {
    abort();
  }
}

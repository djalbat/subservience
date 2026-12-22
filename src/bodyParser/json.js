"use strict";

import { methods } from "necessary";

import Middleware from "../middleware";

import { UTF8 } from "../constants";
import { contentFromRequest } from "../utilities/request";

const { POST_METHOD } = methods;

export default class JSONBodyParser extends Middleware {
  handle(request, response, abort, proceed, complete) {
    const { method } = request;

    if (method !== POST_METHOD) {
      proceed();

      return;
    }

    contentFromRequest(request, (content) => {
      if (content === null) {
        abort();

        return;
      }

      const contentString = content.toString(UTF8);

      try {
        const json  = JSON.parse(contentString);

        Object.assign(request, {
          json
        });
      } catch (error) {
        abort();

        return;
      }

      proceed();
    });
  }
}

"use strict";

import { parse } from "node:querystring";

import { methods } from "necessary";

import Middleware from "../middleware";

import { UTF8 } from "../constants";
import { contentFromRequest } from "../utilities/request";

const { POST_METHOD } = methods;

export default class URLEncodedBodyParser extends Middleware {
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

      const contentString = content.toString(UTF8),
            form = parse(contentString);  ///

      Object.assign(request, {
        form
      });

      proceed();
    });
  }
}

"use strict";

import Middleware from "../middleware";

import { SEMI_COLON, EQUALS_SIGN } from "../constants";

export default class CookieParser extends Middleware {
  handle(request, response, abort, proceed, complete) {
    let cookies;

    ({ cookies } = request);

    if (cookies !== undefined) {
      proceed();

      return;
    }

    cookies = {};

    const { headers } = request,
          { cookie } = headers;

    if (cookie !== undefined) {
      const cookieHeader = cookie,  ///
            cookieStrings = cookieHeader.split(SEMI_COLON);

      for (const cookieString of cookieStrings) {
        const index = cookieString.indexOf(EQUALS_SIGN);

        if (index === -1) {
          continue;
        }

        const name = cookieString.slice(0, index).trim(),
              encodedValue = cookieString.slice(index + 1).trim();

        let value;

        try {
          value = decodeURIComponent(encodedValue);
        } catch (error) {
          value = encodedValue; ///
        }

        cookies[name] = value;
      }
    }

    Object.assign(request, {
      cookies
    });

    proceed();
  }
}

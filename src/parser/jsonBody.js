"use strict";

import { headers, contentTypes } from "necessary";

import Middleware from "../middleware";

import { UTF8 } from "../constants";
import { contentFromRequest } from "../utilities/request";

const { CONTENT_TYPE_HEADER } = headers,
      { APPLICATION_JSON_CONTENT_TYPE } = contentTypes;

export default class JSONBodyParser extends Middleware {
  handle(request, response, abort, proceed, complete) {
    const { json } = request;

    if (json !== undefined) {
      proceed();

      return;
    }

    const { headers } = request,
          contentType = headers[CONTENT_TYPE_HEADER] || null;

    if (contentType === null) {
      proceed();

      return;
    }

    const contentTypeStartsWithApplicationJSONContentType = contentType.startsWith(APPLICATION_JSON_CONTENT_TYPE);

    if (!contentTypeStartsWithApplicationJSONContentType) {
      proceed();

      return;
    }

    contentFromRequest(request, (content) => {
      if (content === null) {
        abort();

        return;
      }

      const contentLength = content.length;

      if (contentLength === 0) {
        proceed();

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

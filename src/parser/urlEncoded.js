"use strict";

import { parse } from "node:querystring";

import { headers, contentTypes, requestUtilities } from "necessary";

import Middleware from "../middleware";

import { UTF8 } from "../constants";

const { contentFromRequest } = requestUtilities,
      { CONTENT_TYPE_HEADER } = headers,
      { APPLICATION_X_WWW_FORM_ENCODED_CONTENT_TYPE } = contentTypes;

export default class URLEncodedBodyParser extends Middleware {
  handle(request, response, abort, proceed, complete) {
    const { form } = request;

    if (form !== undefined) {
      proceed();

      return;
    }

    const { headers } = request,
          contentType = headers[CONTENT_TYPE_HEADER] || null;

    if (contentType === null) {
      proceed();

      return;
    }

    const contentTypeStartsWithApplicationXWWWFormEncodedContentType = contentType.startsWith(APPLICATION_X_WWW_FORM_ENCODED_CONTENT_TYPE);

    if (!contentTypeStartsWithApplicationXWWWFormEncodedContentType) {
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

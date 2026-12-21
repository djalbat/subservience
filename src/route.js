"use strict";

import Middleware from "./middleware";

import { CONTINUATION_HANDLER_LENGTH } from "./constants";

export default class Route extends Middleware {
  constructor(path, method, handler, urlPattern) {
    super();

    this.path = path;
    this.method = method;
    this.handler = handler;
    this.urlPattern = urlPattern;
  }

  getPath() {
    return this.path;
  }

  getMethod() {
    return this.method;
  }

  getHandler() {
    return this.handler;
  }

  getURLPattern() {
    return this.urlPattern;
  }

  match(request) {
    let matches = false;

    const { method } = request;

    if (method === this.method) {
      const { pathname } = request,
            result = this.urlPattern.exec(pathname);

      if (result !== null) {
        const { pathname } = result,
              { groups } = pathname,
              params = groups;  ///

        Object.assign(request, {
          params
        });

        matches = true;
      }
    }

    return matches;
  }

  handle(request, response, abort, proceed, complete) {
    const matches = this.match(request);

    if (!matches) {
      proceed();

      return;
    }

    const length = this.handler.length;

    if (length === CONTINUATION_HANDLER_LENGTH) {
      this.handler(request, response, (error) => {
        error ?
          abort() :
            proceed();
      });

      return;
    }

    this.handler(request, response);

    complete();
  }

  static fromMethodPathAndHandler(method, path, handler) {
    const urlPattern = urlPatternFromPath(path),
          route = new Route(path, method, handler, urlPattern);

    return route;
  }
}

function urlPatternFromPath(path) {
  const pathname = path,  ///
        urlPattern = new URLPattern({
          pathname
        });

  return urlPattern;
}

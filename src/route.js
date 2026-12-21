"use strict";

import Middleware from "./middleware";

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

  handle(request, response, callback) {
    let error = null;

    const matches = this.match(request);

    if (!matches) {
      callback(error);

      return;
    }

    this.handler(request, response, callback);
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

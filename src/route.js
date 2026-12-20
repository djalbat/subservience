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

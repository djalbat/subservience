"use strict";

import Middleware from "../middleware";

export default class HandlerMiddleware extends Middleware {
  constructor(handler) {
    super();

    this.handler = handler;
  }

  getHandler() {
    return this.handler;
  }

  handle(request, response, abort, proceed, complete) {
    this.handler(request, response, abort, proceed, complete);
  }

  static fromHandler(handler) {
    const handlerMiddleware = new HandlerMiddleware(handler);

    return handlerMiddleware;
  }
}

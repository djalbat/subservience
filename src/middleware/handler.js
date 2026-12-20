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

  handle(request, response, next) {
    this.handler(request, response, next);
  }

  static fromHandler(handler) {
    const handlerMiddleware = new HandlerMiddleware(handler);

    return handlerMiddleware;
  }
}

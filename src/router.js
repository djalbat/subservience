"use strict";

import { methods } from "necessary";

import Route from "./route";
import HandlerMiddleware from "./middleware/handler";

import { FUNCTION } from "./constants";

const { GET_METHOD } = methods;

export default class Router {
  constructor(middlewares = []) {
    this.middlewares = middlewares;
  }

  getMiddlewares() {
    return this.middlewares;
  }

  get(path, handler) {
    const method = GET_METHOD,  ///
          route = Route.fromMethodPathAndHandler(method, path, handler),
          middleware = route; ///

    this.use(middleware);
  }

  use(middlewareOrHandler) {
    let middleware;

    if (typeof middlewareOrHandler === FUNCTION) {
      const handler = middlewareOrHandler,
            functionMiddleware = HandlerMiddleware.fromHandler(handler);

      middleware = functionMiddleware;  ///
    } else {
      middleware = middlewareOrHandler;  ///
    }

    this.middlewares.push(middleware);
  }
}

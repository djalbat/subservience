"use strict";

import { methods, asynchronousUtilities } from "necessary";

import Route from "./route";
import HandlerMiddleware from "./middleware/handler";

import { FUNCTION } from "./constants";

const { forEach } = asynchronousUtilities,
      { GET_METHOD, POST_METHOD, DELETE_METHOD } = methods;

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

  post(path, handler) {
    const method = POST_METHOD,  ///
      route = Route.fromMethodPathAndHandler(method, path, handler),
      middleware = route; ///

    this.use(middleware);
  }

  delete(path, handler) {
    const method = DELETE_METHOD,  ///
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

  handle(request, response, abort, proceed, complete) {
    let aborted = false,
        completed = false;

    forEach(
      this.middlewares,
      (middleware, next, done) => {
        middleware.handle(
          request,
          response,
          () => {
            aborted = true;

            done();
          },
          () => {
            next();
          },
          () => {
            completed = true;

            done();
          }
        );
      },
      () => {
        if (aborted) {
          abort();

          return;
        }

        if (completed) {
          complete();

          return;
        }

        proceed();
      }
    );
  }
}

"use strict";

import { methods, asynchronousUtilities } from "necessary";

import Route from "./route";
import HandlerMiddleware from "./middleware/handler";

import { FUNCTION } from "./constants";

const { forEach } = asynchronousUtilities,
      { GET_METHOD, PUT_METHOD, POST_METHOD, PATCH_METHOD, DELETE_METHOD, OPTIONS_METHOD } = methods;

export default class Router {
  constructor(middlewares = []) {
    this.middlewares = middlewares;
  }

  getMiddlewares() {
    return this.middlewares;
  }

  get(pathOrPaths, handler) {
    const method = GET_METHOD;

    this.add(method, pathOrPaths, handler);
  }

  put(pathOrPaths, handler) {
    const method = PUT_METHOD;

    this.add(method, pathOrPaths, handler);
  }

  post(pathOrPaths, handler) {
    const method = POST_METHOD;

    this.add(method, pathOrPaths, handler);
  }

  patch(pathOrPaths, handler) {
    const method = PATCH_METHOD;

    this.add(method, pathOrPaths, handler);
  }

  delete(pathOrPaths, handler) {
    const method = DELETE_METHOD;

    this.add(method, pathOrPaths, handler);
  }

  options(pathOrPaths, handler) {
    const method = OPTIONS_METHOD;

    this.add(method, pathOrPaths, handler);
  }

  add(method, pathOrPaths, handler) {
    const pathOrPathsArray = Array.isArray(pathOrPaths);

    let paths;

    if (pathOrPathsArray) {
      paths = pathOrPaths;  ///
    } else {
      const path = pathOrPaths; ///

      paths = [
        path
      ];
    }

    paths.forEach((path) => {
      const route = Route.fromMethodPathAndHandler(method, path, handler),
            middleware = route; ///

      this.use(middleware);
    });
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

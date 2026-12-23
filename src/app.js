"use strict";

import { createServer } from "node:http";

import { statusCodes } from "necessary";

import Router from "./router";

import { urlFromRequest } from "./utilities/request";
import { queryFromURL, pathnameFromURL } from "./utilities/url";

const { NOT_FOUND_404_STATUS_CODE, INTERNAL_SERVER_ERROR_500_STATUS_CODE } = statusCodes;

export default class App {
  constructor(router = new Router()) {
    this.server = createServer((request, response) => {
      this.handle(request, response);
    });

    this.router = router;
  }

  getServer() {
    return this.server;
  }

  getRouter() {
    return this.router;
  }

  get(path, handler) { this.router.get(path, handler); }

  use(middlewareOrHandler) { this.router.use(middlewareOrHandler); }

  on(eventName, eventHandler) { this.server.on(eventName, eventHandler); }

  listen(port, callback) { this.server.listen(port, callback); }

  handle(request, response) {
    const url = urlFromRequest(request),
          query = queryFromURL(url),
          pathname = pathnameFromURL(url);

    Object.assign(request, {
      query,
      pathname
    });

    this.router.handle(
      request,
      response,
      () => {
        const statusCode = INTERNAL_SERVER_ERROR_500_STATUS_CODE;

        Object.assign(response, {
          statusCode
        });

        response.end();
      },
      () => {
        const statusCode = NOT_FOUND_404_STATUS_CODE;

        Object.assign(response, {
          statusCode
        });

        response.end();
      },
      () => {
        ///
      }
    );
  }
}

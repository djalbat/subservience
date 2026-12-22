"use strict";

import { createServer } from "node:http";

import { statusCodes } from "necessary";

import Router from "./router";

import { urlFromRequest } from "./utilities/request";
import { queryFromURL, pathnameFromURL } from "./utilities/url";

const { NOT_FOUND_404_STATUS_CODE, INTERNAL_SERVER_ERROR_500_STATUS_CODE } = statusCodes;

export default class App {
  constructor(router = new Router(), server = null) {
    this.router = router;
    this.server = server;
  }

  getRouter() {
    return this.router;
  }

  getServer() {
    return this.server;
  }

  get(path, handler) { this.router.get(path, handler); }

  use(middlewareOrHandler) { this.router.use(middlewareOrHandler); }

  listen(port) {
    const handle = this.handle.bind(this);

    this.server = createServer(handle);

    this.server.listen(port);

    return this.server;
  }

  handle(request, response) {
    const url = urlFromRequest(request),
          query = queryFromURL(url),
          pathname = pathnameFromURL(url);

    Object.assign(request, {
      query,
      pathname
    });

    this.router.handle(request, response, abort, proceed, complete);

    function abort() {
      const statusCode = INTERNAL_SERVER_ERROR_500_STATUS_CODE;

      Object.assign(response, {
        statusCode
      });

      response.end();
    }

    function proceed() {
      const statusCode = NOT_FOUND_404_STATUS_CODE;

      Object.assign(response, {
        statusCode
      });

      response.end();
    }

    function complete() {
      ///
    }
  }
}

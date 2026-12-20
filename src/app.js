"use strict";

import Router from "./router";

export default class App {
  constructor(router = new Router()) {
    this.router = router;
  }

  getRouter() {
    return this.router;
  }

  get(path, handler) { this.router.get(path, handler); }

  use(middlewareOrHandler) { this.router.use(middlewareOrHandler); }

  listen(port) {
    debugger
  }
}

"use strict";

import Middleware from "../middleware";

export default class JSONBodyParser extends Middleware {
  static fromNothing() {
    const jsonBodyParser = new JSONBodyParser();

    return jsonBodyParser;
  }
}

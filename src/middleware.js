"use strict";

export default class Middleware {
  handle(request, response, abort, proceed, complete) {
    proceed();
  }
 }

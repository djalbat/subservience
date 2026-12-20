"use strict";

export default class Middleware {
  handle(request, response, next) {
    next();
  }
 }

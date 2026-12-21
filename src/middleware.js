"use strict";

export default class Middleware {
  handle(request, response, callbcak) {
    const error = null;

    callbcak(error);
  }
 }

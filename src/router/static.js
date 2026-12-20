"use strict";

export default class StaticRouter {
  constructor(directoryPath) {
    this.directoryPath = directoryPath;
  }

  getDirectoryPath() {
    return this.directoryPath;
  }
}

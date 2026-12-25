"use strict";

import { stat } from "node:fs/promises";
import { resolve, sep } from "node:path";
import { createReadStream } from "node:fs";

import { headers, methods } from "necessary";

import Middleware from "../middleware";

import { contentTypeFromFilePath } from "../utilities/contentType";
import { requestedFilePathFromRequest } from "../utilities/request";
import { ERROR, FINISH, ENOENT, ENOTDIR } from "../constants";

const { GET_METHOD } = methods,
      { CONTENT_TYPE_HEADER } = headers;

export default class StaticRouter extends Middleware {
  constructor(directoryPath) {
    super();

    this.directoryPath = directoryPath;
  }

  getDirectoryPath() {
    return this.directoryPath;
  }

  getAbsoluteServedDirectoryPath() {
    const absoluteDirectoryPath = resolve(this.directoryPath),
          absoluteDirectoryPathEndsWithSep = absoluteDirectoryPath.endsWith(sep),
          absoluteServedDirectoryPath = absoluteDirectoryPathEndsWithSep ?
                                          absoluteDirectoryPath :
                                           `${absoluteDirectoryPath}${sep}`;

    return absoluteServedDirectoryPath;
  }

  handle(request, response, abort, proceed, complete) {
    const { method } = request;

    if (method !== GET_METHOD) {
      proceed();

      return;
    }

    const absoluteServedDirectoryPath = this.getAbsoluteServedDirectoryPath(),
          requestedFilePath = requestedFilePathFromRequest(request),
          filePath = resolve(absoluteServedDirectoryPath, requestedFilePath),
          filePathStartsWithAbsoluteServedDirectoryPath = filePath.startsWith(absoluteServedDirectoryPath);

    if (!filePathStartsWithAbsoluteServedDirectoryPath) {
      proceed();

      return;
    }

    stat(filePath)
      .then((stats) => {
        const file = stats.isFile();

        if (!file) {
          proceed();

          return;
        }

        this.setHeaders(response, filePath);

        const stream = createReadStream(filePath);

        stream.on(ERROR, () => {
          response.end();
        });

        response.once(FINISH, () => {
          complete();
        });

        stream.pipe(response);
      })
      .catch((error) => {
        const { code } = error;

        ((code === ENOENT) || (code === ENOTDIR)) ?
          proceed() :
            abort();
      });
  }

  setHeaders(response, filePath) {
    const contentType = contentTypeFromFilePath(filePath);

    if (contentType !== null) {
      response.setHeader(CONTENT_TYPE_HEADER, contentType);
    }
  }
}

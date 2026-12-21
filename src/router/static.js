"use strict";

import { stat } from "node:fs/promises";
import { resolve, sep } from "node:path";
import { createReadStream } from "node:fs";

import { headers, methods } from "necessary";

import Middleware from "../middleware";

import { ERROR } from "../constants";
import { contentTypeFromFilePath } from "../utilities/contentType";
import { requestedFilePathFromRequest } from "../utilities/request";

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

  handle(request, response, callback) {
    let error = null;

    const { method } = request;

    if (method !== GET_METHOD) {
      callback(error);

      return;
    }

    const absoluteServedDirectoryPath = this.getAbsoluteServedDirectoryPath(),
          requestedFilePath = requestedFilePathFromRequest(request),
          filePath = resolve(absoluteServedDirectoryPath, requestedFilePath),
          filePathStartsWithAbsoluteServedDirectoryPath = filePath.startsWith(absoluteServedDirectoryPath);

    if (!filePathStartsWithAbsoluteServedDirectoryPath) {
      callback(error);

      return;
    }

    stat(filePath)
      .then((stats) => {
        const file = stats.isFile();

        if (!file) {
          callback(error);

          return;
        }

        const contentType = contentTypeFromFilePath(filePath);

        if (contentType !== null) {
          response.setHeader(CONTENT_TYPE_HEADER, contentType);
        }

        const stream = createReadStream(filePath);

        stream.on(ERROR, (error) => {
          callback(error);
        });

        stream.pipe(response);
      })
      .catch(() => {
        callback(error);
      });
  }
}

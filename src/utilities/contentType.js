"use strict";

import { extname } from "node:path";

import { contentTypes } from "necessary";

const { IMAGE_PNG_CONTENT_TYPE,
        IMAGE_SVG_CONTENT_TYPE,
        IMAGE_JPEG_CONTENT_TYPE,
        IMAGE_ICON_CONTENT_TYPE,
        TEXT_CSS_CONTENT_TYPE,
        TEXT_HTML_CONTENT_TYPE,
        TEXT_PLAIN_CONTENT_TYPE,
        TEXT_JAVASCRIPT_CONTENT_TYPE,
        APPLICATION_JSON_CONTENT_TYPE } = contentTypes

const contentTypeMap = {
  ".txt": TEXT_PLAIN_CONTENT_TYPE,
  ".html": TEXT_HTML_CONTENT_TYPE,
  ".js": TEXT_JAVASCRIPT_CONTENT_TYPE,
  ".css": TEXT_CSS_CONTENT_TYPE,
  ".svg": IMAGE_SVG_CONTENT_TYPE,
  ".png": IMAGE_PNG_CONTENT_TYPE,
  ".ico": IMAGE_ICON_CONTENT_TYPE,
  ".jpg": IMAGE_JPEG_CONTENT_TYPE,
  ".jpeg": IMAGE_JPEG_CONTENT_TYPE,
  ".json": APPLICATION_JSON_CONTENT_TYPE
};

export function contentTypeFromFilePath(filePath) {
  const extension = extname(filePath).toLowerCase(),
        contentType = contentTypeMap[extension] || null;

  return contentType;
}

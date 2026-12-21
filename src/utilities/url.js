"use strict";

export function pathnameFromURL(url) {
  const { pathname } = url;

  return pathname;
}

export function queryFromURL(url) {
  const { searchParams } = url,
        entries = searchParams, ///
        query = Object.fromEntries(entries);

  return query;
}
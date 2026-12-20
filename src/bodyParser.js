"use strict";

import JSONBodyParser from "./bodyParser/json";

function json() {
  const jsonBodyParser = new JSONBodyParser();

  return jsonBodyParser;
}

export default {
  json
};

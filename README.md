# Subservience

A lightweight HTTP server.

Subservience is inspired by Express and is more or less compatible, albeit with the following caveats:

* It uses Node's native [URLPattern](https://developer.mozilla.org/en-US/docs/Web/API/URLPattern) class and therefore requires at least Node@24.
* The shape and functionality of both route and middleware handlers is more restrictive, see below.
* Imports are standardised. No more shims and assignments, Subservience simply exports the requisite classes.

Subservience also natively supports functionality such as parsing JSON bodies. 
You do not have to import other packages.
One difference is that the JSON is assigned to the request object by way of a `json` property rather than Express' `body` property.
In fact Subservience's production dependencies number just one. 

## Installation

You can install Subservience via [npm](https://www.npmjs.com/):

    npm install --global subservience

You may need to prepend [`sudo`](https://en.wikipedia.org/wiki/Sudo), depending on your setup.

If you would like to contribute or would simply like to have a look at the code, you can clone the repository with [Git](https://git-scm.com/)...

    git clone https://github.com/djalbat/subservience.git

...then install the dependencies with npm from within the project's root directory:

    npm install

## Usage

At the topmost level, simply import the App class and call its constructor:

```
"use strict";

const { App, StaticRouter } = require("subservience");

const app = new App(),
      staticRouter = new StaticRouter(".");

app.use(staticRouter);

app.listen(8888);
```

The same for the static router.

Routes and middleware follow a similar pattern:

```
"use strict";

const { Router, JSONBodyParser } = require("subservience");

function createJSONRouter() {
  const jsonRouter = new Router(),
        jsonBodyParser = new JSONBodyParser();

  jsonRouter.use(jsonBodyParser);

  return jsonRouter;
}

module.exports = {
  createJSONRouter
};
```

A little more care is needed when creating handlers for both middleware and routes.
In fact they are handled identically.
They must:

* Handle the request fully by setting the requisite headers, status code, body, etc.
* They must call the `end()` method on the `response` object.
* They *cannot* signal an unwllingness to handle the request.
* They can signal failure, however, by one means or another, see below, in which case an internal error status code will be set if it is not too late to do so.

There are three patterns.

1. A strictly synchronous pattern:

```
function (request, response) {
  const { method } = request;
    
  if (method !== POST_METHOD) {
    const statusCode = NOT_FOUND_404_STATUS_CODE;
    
    Object.assign(response, {
      statusCode
    });
    
    response.end();
    
    return;
  }
    
  executeTransaction(store, request, response)
};
```

Note that the headers are set and the `end()` method called in the event of the wrong method.
Such handlers can also safely throw exceptions.

2. A continuation style pattern:

```
function (request, response, next) {
  const { method } = request;
    
  if (method !== POST_METHOD) {
    const statusCode = NOT_FOUND_404_STATUS_CODE;
    
    Object.assign(response, {
      statusCode
    });
    
    response.end();
    
    return;
  }
    
  executeTransaction(store, request, response, next)
};
```

This pattern will be more familiar to those with experience of Express.
Note that you *must not* throw exceptions.
Instead you must call the `next()` callback with a *truthy* argument.
Also note that you *must* call the `next()` method one way or another, and only once, regardless of the execution path.

3. An asynchronous pattern

```
async function (request, response) {
  const { method } = request;
    
  if (method !== POST_METHOD) {
    const statusCode = NOT_FOUND_404_STATUS_CODE;
    
    Object.assign(response, {
      statusCode
    });
    
    response.end();
    
    return;
  }
    
  await executeTransaction(store, request, response)
};
```

There is no problem with handling asynchronous handler functions.
Again, exceptions can be thrown.

It is worth repeating that, unlike genuine middleware, handler functions must handle the request, they cannot signal that they want to abrogate this responsibility.

The other thing worth noting is that you generally should not use the continuation style pattern as there is no need to halt the continatuion until the response is ended.
The pattern is suggested only for those who expect to see the familiar `next()` argument and although strictly speaking it is not an anti-pattren, nonetheless it gains you nothing.

## Contact

* james.smith@djalbat.com

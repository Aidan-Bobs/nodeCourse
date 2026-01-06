/* OVERVIEW:
  This is a Custom Router Module that:
  1. Storage: Holds route-handler functions in a nested object.
  2. Registration: Allows adding routes dynamically via exports.get and exports.post.
  3. Dispatching: The 'handle' function matches incoming requests to stored functions.
  4. Error Safety: Manages 404 errors and catches execution exceptions.
*/

const httpStatus = require("http-status-codes");

const htmlContentType = {
  "Content-Type": "text/html",
};

// The 'database' of routes: functions are stored by Method -> URL
const routes = {
  GET: {
    "/info": (req, res) => {
      res.writeHead(httpStatus.OK, {
        "Content-Type": "text/plain",
      });
      res.end("Welcome to the Info Page!");
    },
  },
  POST: {},
};

// The main function used by http.createServer to process every request
exports.handle = (req, res) => {
  try {
    // Check if the requested Method and URL exist in our 'routes' object
    if (routes[req.method][req.url]) {
      // Execute the function associated with that route
      routes[req.method][req.url](req, res);
    } else {
      // If no match is found, return a 404 error
      res.writeHead(httpStatus.NOT_FOUND, htmlContentType);
      res.end("<h1>No such file exists</h1>");
    }
  } catch (ex) {
    // Log any unexpected errors to the console to prevent server crash
    console.log("error: " + ex);
  }
};

// Function to add a new GET route to the routes object
exports.get = (url, action) => {
  routes["GET"][url] = action;
};

// Function to add a new POST route to the routes object
exports.post = (url, action) => {
  routes["POST"][url] = action;
};

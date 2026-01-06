/* OVERVIEW:
  This is the Main Application Controller for "Confetti Cuisine":
  1. Organization: Imports custom utility, router, and content-type modules.
  2. Static Serving: Explicitly routes requests for CSS, JS, and Images.
  3. UI Routing: Connects URLs like /courses and /contact to their HTML files.
  4. Post-Handling: Directs form submissions (POST) to a "thanks" page.
*/

"use strict";

const port = 3000,
  http = require("http"),
  httpStatus = require("http-status-codes"),
  router = require("./router"), // Handles path matching logic
  contentTypes = require("./contentTypes"), // Maps extensions to MIME types
  utils = require("./utils"); // Contains the getFile helper function

// --- WEB PAGE ROUTES (HTML) ---
router.get("/", (req, res) => {
  res.writeHead(httpStatus.OK, contentTypes.html);
  utils.getFile("views/index.html", res);
});

router.get("/courses.html", (req, res) => {
  res.writeHead(httpStatus.OK, contentTypes.html);
  utils.getFile("views/courses.html", res);
});

router.get("/contact.html", (req, res) => {
  res.writeHead(httpStatus.OK, contentTypes.html);
  utils.getFile("views/contact.html", res);
});

// Handle form submissions (e.g., a newsletter signup)
router.post("/", (req, res) => {
  res.writeHead(httpStatus.OK, contentTypes.html);
  utils.getFile("views/thanks.html", res);
});

// --- IMAGE ASSETS ---
router.get("/graph.png", (req, res) => {
  res.writeHead(httpStatus.OK, contentTypes.png);
  utils.getFile("public/images/graph.png", res);
});

router.get("/people.jpg", (req, res) => {
  res.writeHead(httpStatus.OK, contentTypes.jpg);
  utils.getFile("public/images/people.jpg", res);
});

router.get("/product.jpg", (req, res) => {
  res.writeHead(httpStatus.OK, contentTypes.jpg);
  utils.getFile("public/images/product.jpg", res);
});

// --- STYLESHEETS (CSS) ---
router.get("/confetti_cuisine.css", (req, res) => {
  res.writeHead(httpStatus.OK, contentTypes.css);
  utils.getFile("public/css/confetti_cuisine.css", res);
});

router.get("/bootstrap.css", (req, res) => {
  res.writeHead(httpStatus.OK, contentTypes.css);
  utils.getFile("public/css/bootstrap.css", res);
});

// --- CLIENT-SIDE JAVASCRIPT ---
router.get("/confetti_cuisine.js", (req, res) => {
  res.writeHead(httpStatus.OK, contentTypes.js);
  utils.getFile("public/js/confetti_cuisine.js", res);
});

// Create and start the server
http.createServer(router.handle).listen(port);
console.log(`The server is listening on port number: ${port}`);

/* OVERVIEW:
  This script implements a sophisticated File-Serving Server:
  1. Modular Routing: Uses an external router to clean up the main file.
  2. File Reading: Asynchronously fetches HTML files using the 'fs' module.
  3. Content Headers: Manages different content types (Plain Text vs HTML).
  4. Method Handling: Supports both GET and POST requests.
*/

const port = 3000;
const http = require("http");
const httpStatusCodes = require("http-status-codes");
const router = require("./router"); // Custom local module to handle URL routes
const fs = require("fs"); // Built-in File System module

// Constant objects for reusable header configurations
const plainTextContentType = { "Content-Type": "text/plain" };
const htmlContentType = { "Content-Type": "text/html" };

// Helper function to read a file and pipe its content into the response
const customReadFile = (file, res) => {
  // Reads files relative to the project root (e.g., ./views/index.html)
  fs.readFile(`./${file}`, (errors, data) => {
    if (errors) {
      console.log("Error reading the file...");
      // Ideally, you'd send a 404 or 500 error response here
    }
    res.end(data); // Send the file content to the client
  });
};

// Route: Handle GET request for the root path
router.get("/", (req, res) => {
  res.writeHead(httpStatusCodes.OK, plainTextContentType);
  res.end("INDEX"); // Returns simple text
});

// Route: Handle GET request for a specific HTML file
router.get("/index.html", (req, res) => {
  res.writeHead(httpStatusCodes.OK, htmlContentType);
  customReadFile("views/index.html", res); // Triggers the file read helper
});

// Route: Handle POST request (e.g., submitting a form)
router.post("/", (req, res) => {
  res.writeHead(httpStatusCodes.OK, plainTextContentType);
  res.end("POSTED");
});

// Start the server using the router's handle function to process incoming traffic
http.createServer(router.handle).listen(3000);
console.log(`The server is listening on port number: ${port}`);

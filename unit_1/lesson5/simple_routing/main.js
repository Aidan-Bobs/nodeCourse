/* OVERVIEW:
  This script creates a Routing Web Server:
  1. Mapping: A lookup table matches URLs to HTML content.
  2. Routing: The server checks 'req.url' to decide what to send back.
  3. Latency Simulation: Uses setTimeout to delay the response (Asynchronous behavior).
  4. Defaulting: Handles undefined paths with a generic welcome message.
*/

// A dictionary mapping URL paths to their respective HTML responses
const routeResponseMap = {
  "/info": "<h1>Info Page</h1>",
  "/contact": "<h1>Contact Us</h1>",
  "/about": "<h1>Learn More About Us.</h1>",
  "/hello":
    '<h1>Say hello by emailing us <a href="https://mail.google.com/">here</a></h1>',
  "/error": "<h1>Sorry the page you are looking for is not here.</h1>",
};

const port = 3000;
const http = require("http");
const httpStatus = require("http-status-codes");

const app = http.createServer((req, res) => {
  // Standard header for successful HTML delivery
  res.writeHead(httpStatus.OK, {
    "Content-Type": "text/html",
  });

  // Check if the current request URL exists as a key in our map
  if (routeResponseMap[req.url]) {
    // Simulates a 2000ms (2 second) delay before sending the response
    setTimeout(() => {
      res.end(routeResponseMap[req.url]);
    }, 2000);
  } else {
    // If the URL is not in the map (e.g., the homepage "/"), show this:
    res.end("<h1>Welcome!</h1>");
  }
});

app.listen(port);
console.log(`The server has started and is listening on port number: ${port}`);

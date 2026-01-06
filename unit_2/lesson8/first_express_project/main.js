/* OVERVIEW:
  This script creates an Express.js Web Server:
  1. Efficiency: Replaces complex native HTTP logic with a streamlined framework.
  2. Inspection: Captures and logs detailed request metadata (params, body, query).
  3. Routing: Defines a simple GET route for the homepage.
  4. Automation: Express handles status codes and headers automatically behind the scenes.
*/

const port = 3000;
const express = require("express"); // Import the Express framework

// Initialize the Express application
const app = express();

/**
 * Route Handler: Listens for GET requests at the root URL ("/")
 * req: The Request object (incoming data)
 * res: The Response object (outgoing data)
 */
app.get("/", (req, res) => {
  // Log different parts of the request to the console for debugging
  console.log(req.params); // Captures values in the URL path (e.g., /user/:id)
  console.log(req.body); // Captures data submitted in the request body
  console.log(req.url); // The specific path requested
  console.log(req.query); // Captures URL parameters (e.g., ?search=pizza)

  // Send a plain text or HTML response to the browser
  res.send("Hello, Universe!");
});

// Start the server and listen for connections on port 3000
app.listen(port, () => {
  console.log(
    `The Express.js server has started and is listening on port number: ${port}`
  );
});

/* OVERVIEW:
  This script creates a functional Node.js Web Server:
  1. Configuration: Defines the port (3000) and imports HTTP modules.
  2. Logic: Sets up a callback function to handle incoming browser requests.
  3. Response: Sends back an HTML "Hello, Universe!" message with a 200 OK status.
  4. Connection: Starts the server to listen for traffic.
*/

const port = 3000; // The address "door" on your computer where the server will live
const http = require("http"); // Native Node.js module to handle network requests
const httpStatus = require("http-status-codes"); // Library to use readable names for status codes

// Create the server instance
const app = http.createServer((request, response) => {
  console.log("Received an incoming request!");

  // Send the HTTP header: Status 200 (OK) and the type of content being sent
  response.writeHead(httpStatus.OK, {
    "Content-Type": "text/html",
  });

  // Define the HTML content to display in the browser
  let responseMessage = "<h1>Hello, Universe!</h1>";

  // Write the message to the response and close the connection
  response.write(responseMessage);
  response.end();

  console.log(`Sent a response : ${responseMessage}`);
});

// Start the server so it begins waiting for visitors
app.listen(port);

console.log(`The server has started and is listening on port number: ${port}`);

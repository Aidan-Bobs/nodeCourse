/* OVERVIEW:
  This script creates a diagnostic Node.js Server that:
  1. Data Streaming: Collects incoming data chunks into a readable body.
  2. Metadata Logging: Prints the HTTP Method, URL, and Headers to the console.
  3. Formatting: Uses a helper function to make JSON data easy to read.
  4. Finalizing: Sends a simple HTML confirmation back to the client.
*/

const port = 3000;
const http = require("http");
const httpStatus = require("http-status-codes");

const app = http.createServer();

// Helper function to convert objects to pretty-printed JSON strings
const getJSONString = (obj) => {
  return JSON.stringify(obj, null, 2); // 2-space indentation for readability
};

// Event Listener: Triggered every time the server receives an HTTP request
app.on("request", (req, res) => {
  let body = [];

  // 'data' event: Fires as chunks of data (Buffers) arrive from the client
  req.on("data", (bodyData) => {
    body.push(bodyData); // Collect the chunks in an array
  });

  // 'end' event: Fires once all data chunks have been received
  req.on("end", () => {
    body = Buffer.concat(body).toString(); // Merge chunks and convert to a string
    console.log(`Request Body Contents: ${body}`);
  });

  // Logging the request details for debugging
  console.log(`Method: ${getJSONString(req.method)}`); // GET, POST, etc.
  console.log(`URL: ${getJSONString(req.url)}`); // The path (e.g., /home)
  console.log(`Headers: ${getJSONString(req.headers)}`); // Browser & connection info

  // Prepare the response
  res.writeHead(httpStatus.OK, {
    "Content-Type": "text/html",
  });

  let responseMessage = "<h1>This will show on the screen.</h1>";
  res.end(responseMessage); // Send message and close the connection
});

app.listen(port);
console.log(`The server has started and is listening on port number: ${port}`);

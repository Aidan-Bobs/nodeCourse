/* OVERVIEW:
  This Controller module handles specific request logic:
  1. Parameter Extraction: Pulls variable data from the URL path.
  2. Data Logging: Inspects POST bodies and URL queries for incoming information.
  3. Response Generation: Sends dynamic feedback to the user based on their input.
*/

// Function to handle dynamic GET requests (e.g., /vegetable/:vegetable)
exports.sendReqParam = (req, res) => {
  // Accesses the 'vegetable' variable defined in the route path
  let veg = req.params.vegetable;

  // Responds with a customized message using the extracted variable
  res.send(`This is the page for ${veg}`);
};

// Function to handle POST requests (usually form submissions)
exports.sendPost = (req, res) => {
  // Log data sent in the request body (e.g., JSON or Form data)
  console.log(req.body);

  // Log data sent in the URL query string (e.g., ?id=123)
  console.log(req.query);

  // Send a confirmation message back to the client
  res.send("POST Successful!");
};

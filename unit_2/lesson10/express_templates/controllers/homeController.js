/* OVERVIEW:
  This Controller module manages dynamic routing and view rendering:
  1. Route Parameters: Extracts specific keywords from the URL path.
  2. Request Inspection: Logs body and query data for debugging.
  3. Template Rendering: Passes server-side variables into HTML templates using res.render.
*/

// Handles requests like /vegetable/:vegetable
exports.sendReqParam = (req, res) => {
  let veg = req.params.vegetable;
  res.send(`This is the page for ${veg}`);
};

// Handles data submission (POST)
exports.sendPost = (req, res) => {
  console.log(req.body); // Data from form inputs
  console.log(req.query); // Data from URL search params (?id=1)
  res.send("POST Successful!");
};

/**
 * respondWithName: Renders a template file and injects dynamic data.
 * In this case, it looks for a file named "index" in your 'views' folder.
 */
exports.respondWithName = (req, res) => {
  // res.render(viewName, dataObject)
  // The value from the URL (myName) is passed into the HTML as 'firstName'
  res.render("index", { firstName: req.params.myName });
};

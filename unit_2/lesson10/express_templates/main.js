/* OVERVIEW:
  This is the Application Entry Point:
  1. Setup: Configures the View Engine (EJS) and Port settings.
  2. Middleware: Global functions that handle layouts, parsing, and logging.
  3. Routing: Maps incoming GET and POST requests to controller actions.
  4. Server: Ignites the engine to start listening for web traffic.
*/

const express = require("express");
const app = express();
const homeController = require("./controllers/homeController");
const layouts = require("express-ejs-layouts");

// CONFIGURATION
app.set("port", process.env.PORT || 3000); // Use the system port or default to 3000
app.set("view engine", "ejs"); // Tell Express to use EJS for templates

// MIDDLEWARE SETUP
app.use(layouts); // Enables the use of 'layout.ejs' for all views
app.use(
  express.urlencoded({
    extended: false, // Parses incoming form data into req.body
  })
);
app.use(express.json()); // Parses incoming JSON data into req.body

// CUSTOM MIDDLEWARE: Logging
app.use((req, res, next) => {
  console.log(`request made to: ${req.url}`);
  next(); // "Next" is critical; it tells Express to move to the next function/route
});

// ROUTING
// Example: visiting /items/carrot triggers the sendReqParam function
app.get("/items/:vegetable", homeController.sendReqParam);

// Handles form submissions to the homepage
app.post("/", homeController.sendPost);

// Example: visiting /name/Jada renders index.ejs with the name Jada
app.get("/name/:myName", homeController.respondWithName);

// SERVER START
app.listen(app.get("port"), () => {
  console.log(`Server running at http://localhost:${app.get("port")}`);
});

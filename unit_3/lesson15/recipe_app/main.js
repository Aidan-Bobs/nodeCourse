/* OVERVIEW:
  This is a Full-Stack Database-Integrated Application:
  1. Persistence: Connects to MongoDB to store and retrieve subscriber data.
  2. Models: Uses the Subscriber model to perform CRUD (Create, Read, Update, Delete) operations.
  3. Controller Logic: subscriberController manages the business logic for subscriptions.
  4. View Rendering: Dynamically displays database results in the browser.
*/

"use strict";

const express = require("express"),
  app = express(),
  errorController = require("./controllers/errorController"),
  homeController = require("./controllers/homeController"),
  layouts = require("express-ejs-layouts"),
  mongoose = require("mongoose"),
  Subscriber = require("./models/subscriber"), // The Schema for subscriber data
  subscriberController = require("./controllers/subscribersController");

// DATABASE CONNECTION
// Connects to MongoDB running locally on the default port
mongoose.connect("mongodb://0.0.0.0:27017/recipe_db", {
  useNewUrlParser: true,
});

const db = mongoose.connection;

// Logs a message once the connection to the database is successful
db.once("open", () => {
  console.log("Successfully connected to MongoDB using Mongoose!");
});

// DATABASE QUERY EXAMPLE
// Searches the collection for a subscriber by name and logs the result
const query = Subscriber.find({ name: "Leotha Gradwell" }).exec();
query
  .then((docs) => {
    console.log(docs); // Handle and display the found documents
  })
  .catch((err) => {
    console.error(err); // Handle potential database errors
  });

// APP CONFIGURATION
app.set("port", process.env.PORT || 3000);
app.set("view engine", "ejs");

// MIDDLEWARE
app.use(express.static("public")); // Serves CSS, JS, and Images
app.use(layouts); // Uses layout.ejs wrapper
app.use(express.urlencoded({ extended: false })); // Parses form data
app.use(express.json()); // Parses JSON data
app.use(homeController.logRequestPaths); // Custom middleware to log visitor paths

// ROUTES
app.get("/", homeController.index);
app.get("/courses", homeController.showCourses);

/**
 * DATABASE ROUTE:
 * 1. Runs 'getAllSubscribers' to fetch data.
 * 2. The data is attached to 'req.data'.
 * 3. The final function renders the view with that data.
 */
app.get(
  "/subscribers",
  subscriberController.getAllSubscribers,
  (req, res, next) => {
    res.render("subscribers", { subscribers: req.data });
  }
);

// SUBSCRIPTION ROUTES
app.get("/contact", subscriberController.getSubscriptionPage); // Show form
app.post("/subscribe", subscriberController.saveSubscriber); // Save form data to DB

// ERROR HANDLING
app.use(errorController.logErrors); // Log errors to console
app.use(errorController.respondNoResourceFound); // 404 handler
app.use(errorController.respondInternalError); // 500 handler

app.listen(app.get("port"), () => {
  console.log(`Server running at http://localhost:${app.get("port")}`);
});

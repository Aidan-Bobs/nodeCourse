"use strict";

const express = require("express"),
  app = express(),
  errorController = require("./controllers/errorController"),
  homeController = require("./controllers/homeController"),
  layouts = require("express-ejs-layouts"),
  mongoose = require("mongoose"),
  Subscriber = require("./models/subscriber"),
  subscriberController = require("./controllers/subscribersController");

// --- DATABASE CONNECTION ---
mongoose.connect("mongodb://0.0.0.0:27017/recipe_db", {
  useNewUrlParser: true,
});
const db = mongoose.connection;

db.once("open", () => {
  console.log("Successfully connected to MongoDB using Mongoose!");
});

// Example of a standalone query using Promises
const query = Subscriber.find({ name: "Leotha Gradwell" }).exec();
query
  .then((docs) => {
    console.log("Found Document:", docs);
  })
  .catch((err) => {
    console.error("Query Error:", err);
  });

// --- APP SETTINGS ---
app.set("port", process.env.PORT || 3000);
app.set("view engine", "ejs");

// --- GLOBAL MIDDLEWARE ---
app.use(express.static("public")); // Serves images, CSS, and client-side JS
app.use(layouts); // Enables the use of layout.ejs
app.use(express.urlencoded({ extended: false })); // Parses form data into req.body
app.use(express.json()); // Parses JSON data into req.body
app.use(homeController.logRequestPaths); // Custom logger for every click/visit

// --- ROUTES ---
app.get("/", homeController.index);
app.get("/courses", homeController.showCourses);

/**
 * CHAINED ROUTE:
 * 1. subscriberController.getAllSubscribers runs first to get data from DB.
 * 2. It attaches that data to the 'req' object.
 * 3. The anonymous function then uses that data to render the EJS view.
 */
app.get(
  "/subscribers",
  subscriberController.getAllSubscribers,
  (req, res, next) => {
    res.render("subscribers", { subscribers: req.data });
  }
);

app.get("/contact", subscriberController.getSubscriptionPage);
app.post("/subscribe", subscriberController.saveSubscriber);

// --- ERROR HANDLING ---
// These must be at the end to catch "unhandled" requests
app.use(errorController.logErrors);
app.use(errorController.respondNoResourceFound);
app.use(errorController.respondInternalError);

app.listen(app.get("port"), () => {
  console.log(`Server running at http://localhost:${app.get("port")}`);
});

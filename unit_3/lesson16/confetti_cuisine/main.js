/* OVERVIEW:
  This is the Master Entry Point for the Confetti Cuisine App:
  1. Database: Connects to MongoDB to enable data storage for subscribers.
  2. Middleware: Configures EJS layouts, static file serving, and body parsing.
  3. Routing Logic: Maps URLs to specific home and subscriber controller actions.
  4. Rendering: Passes database records into EJS templates for dynamic display.
*/

"use strict";

const express = require("express"),
  app = express(),
  errorController = require("./controllers/errorController"),
  homeController = require("./controllers/homeController"),
  layouts = require("express-ejs-layouts"),
  mongoose = require("mongoose"),
  Subscriber = require("./models/subscriber"),
  subscriberController = require("./controllers/subscribersController");

// DATABASE SETUP
// Connecting to the 'confetti_cuisine' database on the local MongoDB instance
mongoose.connect("mongodb://0.0.0.0:27017/confetti_cuisine", {
  useNewUrlParser: true,
});

const db = mongoose.connection;

// Verifies the database connection is active
db.once("open", () => {
  console.log("Successfully connected to MongoDB using Mongoose!");
});

// APP SETTINGS
app.set("port", process.env.PORT || 3000);
app.set("view engine", "ejs"); // Sets EJS as the templating language

// GLOBAL MIDDLEWARE
app.use(express.static("public")); // Automates serving of CSS, Images, and JS
app.use(layouts); // Uses layout.ejs as the master template
app.use(express.urlencoded({ extended: false })); // Decodes form data
app.use(express.json()); // Decodes JSON payloads

// GENERAL NAVIGATION ROUTES
app.get("/", homeController.index); // Renders home page
app.get("/courses", homeController.showCourses); // Renders courses page
app.post("/contact", homeController.postedSignUpForm); // Handles general contact form

// SUBSCRIBER MANAGEMENT ROUTES
/**
 * Chained Route:
 * 1. getAllSubscribers fetches data from MongoDB and attaches it to req.data.
 * 2. The anonymous function then renders the 'subscribers' view with that data.
 */
app.get(
  "/subscribers",
  subscriberController.getAllSubscribers,
  (req, res, next) => {
    res.render("subscribers", { subscribers: req.data });
  }
);

app.get("/contact", subscriberController.getSubscriptionPage); // Shows subscription form
app.post("/subscribe", subscriberController.saveSubscriber); // Saves form data to MongoDB

// ERROR HANDLING
// These catch-all functions run if no other routes match the request
app.use(errorController.respondNoResourceFound); // 404 Error
app.use(errorController.respondInternalError); // 500 Error

// START SERVER
app.listen(app.get("port"), () => {
  console.log(`Server running at http://localhost:${app.get("port")}`);
});

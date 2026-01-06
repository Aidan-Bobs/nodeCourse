/* OVERVIEW:
  This is the final Integrated Application Entry Point:
  1. Static Content: Enables the 'public' folder for CSS/Images/JS.
  2. Rendering: Uses EJS for views and 'express-ejs-layouts' for structural consistency.
  3. Routing: Maps specific URLs to dedicated Home Controller actions.
  4. Error Management: Handles 404 (Not Found) and 500 (Server Error) cases gracefully.
*/

"use strict";

const express = require("express"),
  app = express(),
  homeController = require("./controllers/homeController"),
  errorController = require("./controllers/errorController"),
  layouts = require("express-ejs-layouts");

// VIEW ENGINE SETUP
app.set("view engine", "ejs"); // Set EJS as the templating language
app.set("port", process.env.PORT || 3000); // Define the listener port

// GLOBAL MIDDLEWARE
app.use(
  express.urlencoded({
    extended: false, // Parses form submissions into req.body
  })
);
app.use(express.json()); // Parses JSON data into req.body
app.use(layouts); // Enables the master layout.ejs wrapper

/**
 * STATIC FILES:
 * This line automatically serves any file inside the 'public' folder.
 * If you have 'public/css/style.css', it's now available at '/css/style.css'.
 */
app.use(express.static("public"));

// PRIMARY ROUTES
app.get("/", (req, res) => {
  res.render("index"); // Renders the homepage view
});

// Navigation and Form Routes
app.get("/courses", homeController.showCourses); // Display courses list
app.get("/contact", homeController.showSignUp); // Display the signup form
app.post("/contact", homeController.postedSignUpForm); // Handle form submission data

// ERROR HANDLING MIDDLEWARE
// Note: These must come AFTER all other routes.
app.use(errorController.pageNotFoundError); // Catches 404 errors
app.use(errorController.internalServerError); // Catches 500 errors

// SERVER INITIALIZATION
app.listen(app.get("port"), () => {
  console.log(`Server running at http://localhost:${app.get("port")}`);
});

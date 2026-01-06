/* OVERVIEW:
  This is the Master Configuration File (main.js):
  1. Separation of Concerns: Routes are moved to an external module for cleanliness.
  2. Identity: Passport.js is fully integrated for user sessions.
  3. Database: Mongoose connects to 'recipe_db' with Promise support.
  4. Global State: res.locals provides user info to every EJS template.
*/

"use strict";

const express = require("express"),
  app = express(),
  // All routes are now organized in the /routes/index.js file
  router = require("./routes/index"),
  layouts = require("express-ejs-layouts"),
  mongoose = require("mongoose"),
  methodOverride = require("method-override"),
  passport = require("passport"),
  // ... session, cookie, flash, and validator modules ...
  User = require("./models/user");

// DATABASE SETUP
mongoose.Promise = global.Promise;
mongoose.connect("mongodb://0.0.0.0:27017/recipe_db", {
  useNewUrlParser: true,
});
mongoose.set("useCreateIndex", true);

const db = mongoose.connection;
db.once("open", () => {
  console.log("Connected to MongoDB!");
});

// APP SETTINGS
app.set("port", process.env.PORT || 3000);
app.set("view engine", "ejs");

// MIDDLEWARE PIPELINE
app.use(express.static("public"));
app.use(layouts);
app.use(express.urlencoded({ extended: false }));
app.use(express.json());
app.use(methodOverride("_method", { methods: ["POST", "GET"] }));

// SESSION & AUTHENTICATION
app.use(cookieParser("secret_passcode"));
app.use(
  expressSession({
    secret: "secret_passcode",
    cookie: { maxAge: 4000000 },
    resave: false,
    saveUninitialized: false,
  })
);

// Initialize Passport and link it to the User model session
app.use(passport.initialize());
app.use(passport.session());
passport.use(User.createStrategy());
passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());

app.use(connectFlash());

// CUSTOM MIDDLEWARE: Sets global variables for UI feedback
app.use((req, res, next) => {
  res.locals.loggedIn = req.isAuthenticated();
  res.locals.currentUser = req.user;
  res.locals.flashMessages = req.flash();
  next();
});

app.use(expressValidator());

// MOUNTING THE ROUTER
// This tells Express to use the external routes file for all requests
app.use("/", router);

app.listen(app.get("port"), () => {
  console.log(`Server running at http://localhost:${app.get("port")}`);
});

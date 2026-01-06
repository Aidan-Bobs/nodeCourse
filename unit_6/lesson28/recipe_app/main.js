/* OVERVIEW: 
  The Final Application Hub (main.js):
  1. API Readiness: Configures a secret token for potential API integrations.
  2. Middleware Stack: Sets up parsing, sessions, and validation.
  3. Authentication: Plugs in Passport.js for user identity management.
  4. Routing: delegates all URL handling to the modular /routes/index.js.
*/

"use strict";

const express = require("express"),
  app = express(),
  router = require("./routes/index"), // Centralized router
  layouts = require("express-ejs-layouts"),
  mongoose = require("mongoose"),
  methodOverride = require("method-override"),
  expressSession = require("express-session"),
  cookieParser = require("cookie-parser"),
  connectFlash = require("connect-flash"),
  expressValidator = require("express-validator"),
  passport = require("passport"),
  User = require("./models/user");

// DATABASE SETUP
mongoose.Promise = global.Promise;
mongoose.connect("mongodb://0.0.0.0:27017/recipe_db", {
  useNewUrlParser: true,
});
mongoose.set("useCreateIndex", true);

const db = mongoose.connection;
db.once("open", () => {
  console.log("Successfully connected to MongoDB!");
});

// APP CONFIGURATION
app.set("port", process.env.PORT || 3000);
app.set("view engine", "ejs");

/**
 * API TOKEN SETUP:
 * Sets a secret token for securing API routes. This can be used in
 * headers to verify external applications.
 */
app.set("token", process.env.TOKEN || "recipeT0k3n");

// --- MIDDLEWARE ---
app.use(express.static("public"));
app.use(layouts);
app.use(express.urlencoded({ extended: false }));
app.use(methodOverride("_method", { methods: ["POST", "GET"] }));
app.use(express.json());

// --- SESSION & AUTHENTICATION ---
app.use(cookieParser("secret_passcode"));
app.use(
  expressSession({
    secret: "secret_passcode",
    cookie: { maxAge: 4000000 },
    resave: false,
    saveUninitialized: false,
  })
);

// Initialize Passport to handle User logins
app.use(passport.initialize());
app.use(passport.session());
passport.use(User.createStrategy());
passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());

app.use(connectFlash());

// --- GLOBAL VARIABLES FOR VIEWS ---
app.use((req, res, next) => {
  res.locals.loggedIn = req.isAuthenticated(); // Lets the header know to show "Logout"
  res.locals.currentUser = req.user; // Lets the page show "Hello, [User]"
  res.locals.flashMessages = req.flash(); // Displays success/error alerts
  next();
});

app.use(expressValidator());

// MOUNT ROUTER
app.use("/", router);

app.listen(app.get("port"), () => {
  console.log(`Server running at http://localhost:${app.get("port")}`);
});

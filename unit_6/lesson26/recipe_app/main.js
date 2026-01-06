/* OVERVIEW:
  This is a Secure, Full-Stack Web Application:
  1. Identity Management: Passport.js handles secure logins and logouts.
  2. Data Integrity: express-validator checks user input before it hits MongoDB.
  3. UI Feedback: connect-flash provides success/error alerts to the user.
  4. RESTful API: Full CRUD support for three distinct data models.
*/

"use strict";

const express = require("express"),
  layouts = require("express-ejs-layouts"),
  app = express(),
  router = express.Router(),
  // ... controllers ...
  mongoose = require("mongoose"),
  methodOverride = require("method-override"),
  passport = require("passport"),
  cookieParser = require("cookie-parser"),
  expressSession = require("express-session"),
  expressValidator = require("express-validator"),
  connectFlash = require("connect-flash"),
  User = require("./models/user");

// --- DATABASE ---
mongoose.connect("mongodb://0.0.0.0:27017/confetti_cuisine", {
  useNewUrlParser: true,
});

// --- MIDDLEWARE CONFIGURATION ---
router.use(methodOverride("_method", { methods: ["POST", "GET"] }));
router.use(layouts);
router.use(express.static("public"));
router.use(expressValidator());
router.use(express.urlencoded({ extended: false }));
router.use(express.json());

// --- SESSION & COOKIE SETUP ---
router.use(cookieParser("secretCuisine123"));
router.use(
  expressSession({
    secret: "secretCuisine123",
    cookie: { maxAge: 4000000 },
    resave: false,
    saveUninitialized: false,
  })
);
router.use(connectFlash());

// --- PASSPORT CONFIGURATION ---
router.use(passport.initialize());
router.use(passport.session());
// Use the logic defined in the User model for authentication
passport.use(User.createStrategy());
passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());

// --- SYSTEM-WIDE VARIABLES ---
router.use((req, res, next) => {
  // These variables are now accessible in every EJS file automatically
  res.locals.loggedIn = req.isAuthenticated(); // Boolean: true if logged in
  res.locals.currentUser = req.user; // The actual user object
  res.locals.flashMessages = req.flash(); // Any alert messages
  next();
});

// --- ROUTES ---
router.get("/", homeController.index);

// User Auth Routes
router.get("/users/login", usersController.login);
router.post("/users/login", usersController.authenticate);
router.get(
  "/users/logout",
  usersController.logout,
  usersController.redirectView
);

// (CRUD Routes for Users, Subscribers, and Courses continue below...)
// ...

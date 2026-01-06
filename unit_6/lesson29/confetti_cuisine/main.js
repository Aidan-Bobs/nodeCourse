"use strict";

const express = require("express"),
  layouts = require("express-ejs-layouts"),
  app = express(),
  router = require("./routes/index"), // Loads centralized routes
  mongoose = require("mongoose"),
  methodOverride = require("method-override"),
  passport = require("passport"),
  cookieParser = require("cookie-parser"),
  expressSession = require("express-session"),
  expressValidator = require("express-validator"),
  connectFlash = require("connect-flash"),
  User = require("./models/user");

// --- DATABASE CONNECTION ---
mongoose.connect("mongodb://0.0.0.0:27017/confetti_cuisine", {
  useNewUrlParser: true,
});
mongoose.set("useCreateIndex", true); // Ensures unique indexes (like email) work correctly

app.set("port", process.env.PORT || 3000);
app.set("view engine", "ejs");

// --- MIDDLEWARE CONFIGURATION ---

// Allows HTML forms to act as PUT or DELETE via a query parameter (?_method=DELETE)
app.use(methodOverride("_method", { methods: ["POST", "GET"] }));

app.use(layouts); // Uses layout.ejs for consistent UI
app.use(express.static("public")); // Serves CSS, Images, and Client JS
app.use(expressValidator()); // Checks for valid email/passwords
app.use(express.urlencoded({ extended: false }));
app.use(express.json());

// --- AUTHENTICATION & SESSIONS ---
app.use(cookieParser("secretCuisine123"));
app.use(
  expressSession({
    secret: "secretCuisine123",
    cookie: { maxAge: 4000000 },
    resave: false,
    saveUninitialized: false,
  })
);
app.use(connectFlash()); // Enables temporary success/error messages

// Passport initialization
app.use(passport.initialize());
app.use(passport.session());
passport.use(User.createStrategy());
passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());

// --- GLOBAL VIEW VARIABLES ---
// This middleware runs on every request to set data for EJS templates
app.use((req, res, next) => {
  res.locals.loggedIn = req.isAuthenticated(); // Boolean for login status
  res.locals.currentUser = req.user; // The logged-in user object
  res.locals.flashMessages = req.flash(); // Flash notifications
  next();
});

// --- MOUNTING ROUTES ---
app.use("/", router);

app.listen(app.get("port"), () => {
  console.log(`Server running at http://localhost:${app.get("port")}`);
});

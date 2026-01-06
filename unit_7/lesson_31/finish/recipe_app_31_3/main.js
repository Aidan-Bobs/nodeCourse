/* OVERVIEW: The Complete Real-Time Ecosystem (main.js)
  1. Infrastructure: Express, EJS, and Mongoose for data and views.
  2. Identity & Security: Passport.js and Express-Validator.
  3. Feedback Systems: Connect-Flash for alerts and res.locals for UI state.
  4. Real-Time: Socket.io integration for instant user interaction.
*/

"use strict";

const express = require("express"),
  app = express(),
  router = require("./routes/index"), // Centralized modular routing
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
mongoose.connect("mongodb://localhost:27017/recipe_db", {
  useNewUrlParser: true,
  useFindAndModify: false,
});
mongoose.set("useCreateIndex", true);

const db = mongoose.connection;
db.once("open", () => {
  console.log("Successfully connected to MongoDB using Mongoose!");
});

// CONFIGURATION
app.set("port", process.env.PORT || 3000);
app.set("view engine", "ejs");
app.set("token", process.env.TOKEN || "recipeT0k3n"); // API Security Token

// MIDDLEWARE
app.use(express.static("public"));
app.use(layouts);
app.use(express.urlencoded({ extended: false }));
app.use(methodOverride("_method", { methods: ["POST", "GET"] })); // Supports PUT/DELETE
app.use(express.json());

// SESSIONS & AUTHENTICATION
app.use(cookieParser("secret_passcode"));
app.use(
  expressSession({
    secret: "secret_passcode",
    cookie: { maxAge: 4000000 },
    resave: false,
    saveUninitialized: false,
  })
);

// Initialize Passport for hashed password login
app.use(passport.initialize());
app.use(passport.session());
passport.use(User.createStrategy());
passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());

app.use(connectFlash());

// GLOBAL UI VARIABLES
app.use((req, res, next) => {
  res.locals.loggedIn = req.isAuthenticated(); // Used to toggle Login/Logout buttons
  res.locals.currentUser = req.user; // Used to display user name in views
  res.locals.flashMessages = req.flash(); // Used to display alerts/notifications
  next();
});
app.use(expressValidator()); // Sanitizes user input

// ROUTING
app.use("/", router);

// --- SERVER & REAL-TIME SOCKETS ---
const server = app.listen(app.get("port"), () => {
    console.log(`Server running at http://localhost:${app.get("port")}`);
  }),
  // Initialize Socket.io on top of the HTTP server
  io = require("socket.io")(server);

// Link the socket engine to the chat controller logic
require("./controllers/chatController")(io);

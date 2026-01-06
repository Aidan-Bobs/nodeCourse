/* OVERVIEW: The Complete Real-Time Web Stack
  1. Infrastructure: Express, EJS, and Mongoose.
  2. Identity: Passport.js for hashed password authentication.
  3. Validation: Express-Validator to sanitize user input.
  4. Real-Time: Socket.io for bidirectional communication (Chat).
*/

"use strict";

const express = require("express"),
  app = express(),
  router = require("./routes/index"), // Loads the centralized route hub
  layouts = require("express-ejs-layouts"),
  mongoose = require("mongoose"),
  methodOverride = require("method-override"),
  passport = require("passport"),
  cookieParser = require("cookie-parser"),
  expressSession = require("express-session"),
  expressValidator = require("express-validator"),
  connectFlash = require("connect-flash"),
  User = require("./models/user");

// --- DATABASE CONNECTION ---
mongoose.connect("mongodb://localhost:27017/confetti_cuisine", {
  useNewUrlParser: true,
});
mongoose.set("useCreateIndex", true); // Ensures efficient searching/uniqueness

app.set("port", process.env.PORT || 3000);
app.set("view engine", "ejs");

// --- MIDDLEWARE ---
// Enables PUT and DELETE via a query parameter (e.g., ?_method=DELETE)
app.use(methodOverride("_method", { methods: ["POST", "GET"] }));

app.use(layouts);
app.use(express.static("public"));
app.use(expressValidator());
app.use(express.urlencoded({ extended: false }));
app.use(express.json());

// --- SESSIONS & AUTHENTICATION ---
app.use(cookieParser("secretCuisine123"));
app.use(
  expressSession({
    secret: "secretCuisine123",
    cookie: { maxAge: 4000000 },
    resave: false,
    saveUninitialized: false,
  })
);
app.use(connectFlash());

// Initialize Passport to use the Strategy and Session logic in the User model
app.use(passport.initialize());
app.use(passport.session());
passport.use(User.createStrategy());
passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());

// --- GLOBAL VARIABLES ---
// Passes session data and flash messages to every EJS view automatically
app.use((req, res, next) => {
  res.locals.loggedIn = req.isAuthenticated();
  res.locals.currentUser = req.user;
  res.locals.flashMessages = req.flash();
  next();
});

// --- ROUTING ---
app.use("/", router);

// --- SERVER & SOCKET.IO ---
// 1. Capture the running server instance
const server = app.listen(app.get("port"), () => {
    console.log(`Server running at http://localhost:${app.get("port")}`);
  }),
  // 2. Wrap the server in a socket.io instance
  io = require("socket.io")(server),
  // 3. Initialize the chat controller with the socket instance
  chatController = require("./controllers/chatController")(io);

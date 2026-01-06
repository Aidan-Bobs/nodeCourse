/* OVERVIEW:
  The Complete Real-Time Web Application (main.js):
  1. Infrastructure: Express, EJS Layouts, and Mongoose for data persistence.
  2. Security: Passport.js for authentication and express-validator for data safety.
  3. Feedback: connect-flash and res.locals for dynamic UI updates.
  4. Real-Time: Socket.io integration for live chat features.
*/

"use strict";

const express = require("express"),
  app = express(),
  router = require("./routes/index"),
  layouts = require("express-ejs-layouts"),
  mongoose = require("mongoose"),
  methodOverride = require("method-override"),
  expressSession = require("express-session"),
  cookieParser = require("cookie-parser"),
  connectFlash = require("connect-flash"),
  expressValidator = require("express-validator"),
  passport = require("passport"),
  User = require("./models/user");

// DATABASE CONNECTION
mongoose.Promise = global.Promise;
mongoose.connect(
  "mongodb://localhost:27017/recipe_db",
  { useNewUrlParser: true, useFindAndModify: false } // useFindAndModify: false is a Mongoose best practice
);
mongoose.set("useCreateIndex", true);

const db = mongoose.connection;
db.once("open", () => {
  console.log("Successfully connected to MongoDB using Mongoose!");
});

// APP SETTINGS
app.set("port", process.env.PORT || 3000);
app.set("view engine", "ejs");
app.set("token", process.env.TOKEN || "recipeT0k3n"); // Token for API authentication

// MIDDLEWARE PIPELINE
app.use(express.static("public"));
app.use(layouts);
app.use(express.urlencoded({ extended: false }));
app.use(methodOverride("_method", { methods: ["POST", "GET"] }));
app.use(express.json());

// SESSIONS & COOKIES
app.use(cookieParser("secret_passcode"));
app.use(
  expressSession({
    secret: "secret_passcode",
    cookie: { maxAge: 4000000 },
    resave: false,
    saveUninitialized: false,
  })
);

// PASSPORT AUTHENTICATION
app.use(passport.initialize());
app.use(passport.session());
passport.use(User.createStrategy());
passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());

app.use(connectFlash());

// GLOBAL VIEW VARIABLES
app.use((req, res, next) => {
  res.locals.loggedIn = req.isAuthenticated();
  res.locals.currentUser = req.user;
  res.locals.flashMessages = req.flash();
  next();
});

app.use(expressValidator());

// MOUNT ROUTER
app.use("/", router);

// --- SOCKET.IO & SERVER START ---
// 1. Start the server and store it in a constant
const server = app.listen(app.get("port"), () => {
    console.log(`Server running at http://localhost:${app.get("port")}`);
  }),
  // 2. Initialize Socket.io on the running server
  io = require("socket.io")(server);

// 3. Inject the socket instance into the chat controller
require("./controllers/chatController")(io);

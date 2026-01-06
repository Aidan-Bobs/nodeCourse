"use strict";

const express = require("express"),
  layouts = require("express-ejs-layouts"),
  app = express(),
  router = require("./routes/index"),
  morgan = require("morgan"), // Added: Professional request logging
  mongoose = require("mongoose"),
  methodOverride = require("method-override"),
  passport = require("passport"),
  cookieParser = require("cookie-parser"),
  expressSession = require("express-session"),
  expressValidator = require("express-validator"),
  connectFlash = require("connect-flash"),
  User = require("./models/user");

// --- DATABASE CONNECTION ---
// Uses a production URI if available, otherwise defaults to local
mongoose.connect(
  process.env.MONGODB_URI || "mongodb://localhost:27017/confetti_cuisine",
  { useNewUrlParser: true, useFindAndModify: false }
);
mongoose.set("useCreateIndex", true);

app.set("port", process.env.PORT || 3000);
app.set("view engine", "ejs");

// --- MIDDLEWARE STACK ---
// 1. Logging & Method Support
app.use(morgan("combined"));
app.use(methodOverride("_method", { methods: ["POST", "GET"] }));

// 2. Static Assets & Layouts
app.use(layouts);
app.use(express.static("public"));

// 3. Data Parsing & Validation
app.use(expressValidator());
app.use(express.urlencoded({ extended: false }));
app.use(express.json());

// 4. Sessions & Cookies
app.use(cookieParser("secretCuisine123"));
app.use(
  expressSession({
    secret: "secretCuisine123",
    cookie: { maxAge: 4000000 },
    resave: false,
    saveUninitialized: false,
  })
);

// 5. Authentication (Passport)
app.use(connectFlash());
app.use(passport.initialize());
app.use(passport.session());
passport.use(User.createStrategy());
passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());

// 6. Global View Variables
app.use((req, res, next) => {
  res.locals.loggedIn = req.isAuthenticated();
  res.locals.currentUser = req.user;
  res.locals.flashMessages = req.flash();
  next();
});

// --- ROUTES ---
app.use("/", router);

// --- SERVER & SOCKETS ---
const server = app.listen(app.get("port"), () => {
    console.log(`Server running at http://localhost:${app.get("port")}`);
  }),
  // Initialize socket.io on the listener
  io = require("socket.io")(server),
  // Pass the socket engine to your specialized chat controller
  chatController = require("./controllers/chatController")(io);

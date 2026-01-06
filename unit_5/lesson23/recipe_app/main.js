"use strict";

const express = require("express"),
  app = express(),
  router = express.Router(),
  layouts = require("express-ejs-layouts"),
  mongoose = require("mongoose"),
  errorController = require("./controllers/errorController"),
  homeController = require("./controllers/homeController"),
  subscribersController = require("./controllers/subscribersController"),
  usersController = require("./controllers/usersController"),
  coursesController = require("./controllers/coursesController"),
  methodOverride = require("method-override"),
  expressSession = require("express-session"),
  cookieParser = require("cookie-parser"),
  connectFlash = require("connect-flash"),
  expressValidator = require("express-validator"); // Middleware for data sanitization

// Database Connection
mongoose.connect("mongodb://0.0.0.0:27017/recipe_db", {
  useNewUrlParser: true,
});
mongoose.set("useCreateIndex", true);

app.set("port", process.env.PORT || 3000);
app.set("view engine", "ejs");

// --- MIDDLEWARE ---
router.use(express.static("public"));
router.use(layouts);
router.use(express.urlencoded({ extended: false }));
router.use(express.json());
router.use(expressValidator()); // MUST be placed after body parsers

router.use(methodOverride("_method", { methods: ["POST", "GET"] }));

router.use(cookieParser("secret_passcode"));
router.use(
  expressSession({
    secret: "secret_passcode",
    cookie: { maxAge: 4000000 },
    resave: false,
    saveUninitialized: false,
  })
);

router.use(connectFlash());

// Middleware to pass flash messages to all EJS views
router.use((req, res, next) => {
  res.locals.flashMessages = req.flash();
  next();
});

// --- ROUTES ---

// Login logic
router.get("/users/login", usersController.login);
router.post(
  "/users/login",
  usersController.authenticate,
  usersController.redirectView
);

// User CRUD with Validation
router.get("/users", usersController.index, usersController.indexView);
router.get("/users/new", usersController.new);
// Note the 'validate' step before 'create'
router.post(
  "/users/create",
  usersController.validate,
  usersController.create,
  usersController.redirectView
);

// ... (Subscriber and Course routes remain RESTful)

// Error Handling
router.use(errorController.logErrors);
router.use(errorController.respondNoResourceFound);
router.use(errorController.respondInternalError);

app.use("/", router);

app.listen(app.get("port"), () => {
  console.log(`Server running at http://localhost:${app.get("port")}`);
});

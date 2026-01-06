"use strict";

const express = require("express"),
  app = express(),
  router = express.Router(), // Creates a mini-app for handling routes
  layouts = require("express-ejs-layouts"),
  mongoose = require("mongoose"),
  errorController = require("./controllers/errorController"),
  homeController = require("./controllers/homeController"),
  subscribersController = require("./controllers/subscribersController"),
  usersController = require("./controllers/usersController"),
  coursesController = require("./controllers/coursesController"),
  methodOverride = require("method-override");

// --- SESSION & MESSAGING ---
const expressSession = require("express-session"),
  cookieParser = require("cookie-parser"),
  connectFlash = require("connect-flash");

// Database configuration
mongoose.connect("mongodb://0.0.0.0:27017/recipe_db", {
  useNewUrlParser: true,
});
mongoose.set("useCreateIndex", true); // Ensures efficient searching

app.set("port", process.env.PORT || 3000);
app.set("view engine", "ejs");

// --- MIDDLEWARE STACK ---
router.use(express.static("public"));
router.use(layouts);
router.use(express.urlencoded({ extended: false }));
router.use(express.json());

// Allows HTML forms to simulate PUT and DELETE requests
router.use(methodOverride("_method", { methods: ["POST", "GET"] }));

// Setup Cookies and Sessions
router.use(cookieParser("secret_passcode"));
router.use(
  expressSession({
    secret: "secret_passcode",
    resave: false,
    saveUninitialized: false,
    cookie: { maxAge: 4000000 },
  })
);

// Setup Flash Messages
router.use(connectFlash());
router.use((req, res, next) => {
  // Makes 'flashMessages' available in all EJS templates automatically
  res.locals.flashMessages = req.flash();
  next();
});

// --- RESTFUL ROUTES ---

// Example User CRUD Pattern:
// 1. Index (List all)
router.get("/users", usersController.index, usersController.indexView);
// 2. New (Show form)
router.get("/users/new", usersController.new);
// 3. Create (Process form)
router.post(
  "/users/create",
  usersController.create,
  usersController.redirectView
);
// 4. Show (View single)
router.get("/users/:id", usersController.show, usersController.showView);
// 5. Edit (Show edit form)
router.get("/users/:id/edit", usersController.edit);
// 6. Update (Process edit)
router.put(
  "/users/:id/update",
  usersController.update,
  usersController.redirectView
);
// 7. Delete (Remove)
router.delete(
  "/users/:id/delete",
  usersController.delete,
  usersController.redirectView
);

// (Repeated patterns for Subscribers and Courses...)

// --- ERROR HANDLING ---
router.use(errorController.logErrors);
router.use(errorController.respondNoResourceFound);
router.use(errorController.respondInternalError);

// Mount the router to the main app
app.use("/", router);

app.listen(app.get("port"), () => {
  console.log(`Server running at http://localhost:${app.get("port")}`);
});

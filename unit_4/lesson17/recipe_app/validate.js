/* OVERVIEW:
  This script interacts with a MongoDB database via Mongoose:
  1. Connection: Connects to 'recipe_db' on the local machine.
  2. Creation: Uses Subscriber.create() to instantiate and save new records.
  3. Retrieval: Uses Subscriber.findOne() to search for specific documents.
  4. Instance Logic: Utilizes a custom helper method (getInfo) on the returned data.
*/

"use strict";

const mongoose = require("mongoose"),
  Subscriber = require("./models/subscriber");

// Establish connection to MongoDB
mongoose.connect("mongodb://0.0.0.0:27017/recipe_db", {
  useNewUrlParser: true,
});

// Configure Mongoose to use the standard ES6 Promise library
mongoose.Promise = global.Promise;

// --- CREATE & FIND: JON ---
Subscriber.create({
  name: "Jon",
  email: "jon@jonwexler.com",
  zipCode: "12345",
})
  .then((subscriber) => console.log("Created Jon:", subscriber))
  .catch((error) => console.log("Creation Error:", error.message));

// Searching for 'Jon'
Subscriber.findOne({ name: "Jon" }).then((result) => {
  // 'result' is the document found in the database
  let subscriber = result;
  if (subscriber) {
    console.log("Found Jon using getInfo():", subscriber.getInfo());
  }
});

// --- CREATE & FIND: PAUL ---
Subscriber.create({
  name: "Paul",
  email: "Paul@jonwexler.com",
  zipCode: "12146",
})
  .then((subscriber) => console.log("Created Paul:", subscriber))
  .catch((error) => console.log("Creation Error:", error.message));

Subscriber.findOne({ name: "Paul" }).then((result) => {
  let subscriber = result;
  if (subscriber) {
    console.log("Found Paul using getInfo():", subscriber.getInfo());
  }
});

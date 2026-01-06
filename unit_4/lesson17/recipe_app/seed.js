/* OVERVIEW:
  This is a Seeding Script for the Recipe Database:
  1. Connection: Establishes a link to the local MongoDB server.
  2. Wipe: Clears out all current documents in the Subscriber collection.
  3. Transformation: Converts an array of raw objects into Mongoose 'create' promises.
  4. Execution: Runs all saves in parallel and shuts down the connection on completion.
*/

"use strict";

const mongoose = require("mongoose");
const Subscriber = require("./models/subscriber");

// Connect to the local MongoDB database
mongoose.connect("mongodb://0.0.0.0:27017/recipe_db", {
  useNewUrlParser: true,
});

// Initial seed data (the information we want in the DB)
let contacts = [
  { name: "Jon Wexler", email: "jon@jonwexler.com", zipCode: 10016 },
  { name: "Chef Eggplant", email: "eggplant@recipeapp.com", zipCode: 20331 },
  { name: "Professor Souffle", email: "souffle@recipeapp.com", zipCode: 19103 },
];

// STEP 1: Clear the database
// deleteMany({}) without criteria removes everything from that collection
Subscriber.deleteMany()
  .exec()
  .then(() => {
    console.log("Subscriber data is empty!");
  });

// STEP 2: Prepare insertion commands
let commands = [];

contacts.forEach((c) => {
  // Push the 'create' promise into our array (does not execute immediately)
  commands.push(
    Subscriber.create({
      name: c.name,
      email: c.email,
      // Note: zipCode is excluded here based on this specific create call
    })
  );
});

// STEP 3: Execute all promises at once
Promise.all(commands)
  .then((r) => {
    // Log the results (the newly created database documents)
    console.log(JSON.stringify(r));
    // Important: Close the connection so the script finishes and exits the terminal
    mongoose.connection.close();
  })
  .catch((error) => {
    console.log(`ERROR: ${error}`);
  });

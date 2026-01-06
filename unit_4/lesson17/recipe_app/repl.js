/* OVERVIEW:
  This script demonstrates Mongoose Relationships and Population:
  1. Cleanup: Removes all existing data to prevent duplicates.
  2. Creation: Creates a Subscriber and a Course independently.
  3. Association: Links the Course to the Subscriber via an ObjectID.
  4. Population: Converts a stored ID into the full Course object for display.
  5. Reverse Query: Finds subscribers based on the courses they are enrolled in.
*/

"use strict";

const mongoose = require("mongoose"),
  Subscriber = require("./models/subscriber"),
  Course = require("./models/course");

var testCourse, testSubscriber;

mongoose.connect("mongodb://0.0.0.0:27017/recipe_db", {
  useNewUrlParser: true,
});

// Assign native promises to Mongoose
mongoose.Promise = global.Promise;

// 1. Wipe Subscriber collection
Subscriber.remove({})
  .then((items) => console.log(`Removed ${items.n} records!`))
  // 2. Wipe Course collection
  .then(() => Course.remove({}))
  .then((items) => console.log(`Removed ${items.n} records!`))
  // 3. Create a new Subscriber
  .then(() => {
    return Subscriber.create({
      name: "Jon",
      email: "jon@jonwexler.com",
      zipCode: "12345",
    });
  })
  .then((subscriber) => {
    console.log(`Created Subscriber: ${subscriber.getInfo()}`);
  })
  // 4. Retrieve that subscriber to ensure we have the DB version
  .then(() => Subscriber.findOne({ name: "Jon" }))
  .then((subscriber) => {
    testSubscriber = subscriber;
    console.log(`Found one subscriber: ${subscriber.getInfo()}`);
  })
  // 5. Create a new Course
  .then(() => {
    return Course.create({
      title: "Tomato Land",
      description: "Locally farmed tomatoes only",
      zipCode: 12345,
      items: ["cherry", "heirloom"],
    });
  })
  .then((course) => {
    testCourse = course;
    console.log(`Created course: ${course.title}`);
  })
  // 6. ASSOCIATE: Push the course ID into the subscriber's courses array
  .then(() => {
    testSubscriber.courses.push(testCourse); // Mongoose extracts the _id automatically
    return testSubscriber.save(); // Save the updated subscriber record
  })
  // 7. POPULATE: Exchange the Course ID for the actual Course data
  .then(() => {
    return Subscriber.populate(testSubscriber, "courses");
  })
  .then((subscriber) => {
    console.log("Subscriber with Populated Courses:");
    console.log(subscriber);
  })
  // 8. QUERY: Find any subscriber who has this specific course ID in their array
  .then(() => {
    return Subscriber.find({
      courses: mongoose.Types.ObjectId(testCourse._id),
    });
  })
  .then((subscriber) =>
    console.log("Subscribers found by Course ID:", subscriber)
  );

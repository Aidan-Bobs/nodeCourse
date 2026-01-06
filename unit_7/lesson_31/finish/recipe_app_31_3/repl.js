"use strict";

const mongoose = require("mongoose"),
  Subscriber = require("./models/subscriber"),
  Course = require("./models/course");

var testCourse, testSubscriber;

// Connect to the local MongoDB instance
mongoose.connect("mongodb://localhost:27017/recipe_db", {
  useNewUrlParser: true,
});

mongoose.set("useCreateIndex", true);
mongoose.Promise = global.Promise;

// 1. CLEANUP PHASE: Remove existing records to start fresh
Subscriber.remove({})
  .then((items) => console.log(`Removed ${items.n} records!`))
  .then(() => Course.remove({}))
  .then((items) => console.log(`Removed ${items.n} records!`))

  // 2. CREATE PHASE: Create the Subscriber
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

  // 3. FETCH PHASE: Retrieve the subscriber to use their document in memory
  .then(() => Subscriber.findOne({ name: "Jon" }))
  .then((subscriber) => {
    testSubscriber = subscriber;
    console.log(`Found one subscriber: ${subscriber.getInfo()}`);
  })

  // 4. CREATE PHASE: Create the Course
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

  // 5. ASSOCIATION PHASE: Link the course to the subscriber
  .then(() => {
    // We push the whole 'testCourse' object; Mongoose extracts the ID automatically
    testSubscriber.courses.push(testCourse);
    return testSubscriber.save(); // Save the link to the DB
  })

  // 6. POPULATION PHASE: Convert the ID reference into full Course data
  .then(() => {
    return Subscriber.populate(testSubscriber, "courses");
  })
  .then((subscriber) => {
    console.log("Subscriber with populated course data:");
    console.log(subscriber);
  })

  // 7. QUERY PHASE: Find any subscriber associated with this specific course ID
  .then(() => {
    return Subscriber.find({
      courses: mongoose.Types.ObjectId(testCourse._id),
    });
  })
  .then((subscriber) =>
    console.log("Found subscriber by course search:", subscriber)
  );

  
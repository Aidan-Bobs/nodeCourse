/*
====================================
Overview:
This JavaScript program demonstrates basic language features:
1. It performs simple arithmetic operations.
2. It logs text and variables to the console.
3. It defines a class called 'Goat' with a method that outputs what the goat eats.
4. It then creates an instance of the 'Goat' class and calls its method.

The program illustrates variables, classes, methods, and console output.
====================================
*/

// Enables strict mode, which helps catch common coding errors
"use strict";

// Basic arithmetic operation: adds 3 + 3 (result = 6, but not logged)
3 + 3;

// Division by zero example (results in Infinity, but not logged)
3 / 0;

// Prints a greeting message to the console
console.log("Hello Universe!");

// Declares a variable 'name' and assigns it the value "Aidan"
let name = "Aidan";

// Logs the value of 'name' to the console
console.log(name);

// Defines a class named 'Goat'
class Goat {
  // The 'eat' method takes a parameter 'foodType' and logs a message
  eat(foodType) {
    console.log(`I love eating ${foodType}`);
  }
}

// Creates an instance (object) of the Goat class named 'billy'
let billy = new Goat();

// Calls the 'eat' method on the 'billy' object, passing "tin cans" as the argument
billy.eat("tin cans");

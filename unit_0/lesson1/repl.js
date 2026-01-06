/* OVERVIEW:
  This script demonstrates JavaScript fundamentals:
  1. Safety: Using Strict Mode for cleaner code.
  2. Logic: Basic math and variable management.
  3. OOP: Defining a 'Goat' blueprint and creating a 'billy' object from it.
*/

"use strict";

// Basic math evaluations
3 + 3;
3 / 0;

// Simple logging and variable assignment
console.log("Hello Universe!");
let name = "Jada Mathele";
console.log(name);

// Blueprint for a Goat object
class Goat {
  // Defines a behavior (method) for all goats
  eat(foodType) {
    console.log(`I love eating ${foodType}`);
  }
}

// Creating and using a specific Goat instance
let billy = new Goat();
billy.eat("tin cans");

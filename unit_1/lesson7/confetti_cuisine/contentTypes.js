/* OVERVIEW:
  This module acts as a Header Configuration Library:
  1. Standardization: Defines official Content-Type strings for various formats.
  2. Reusability: Exports an object that other files can import via require().
  3. Accuracy: Ensures browsers distinguish between text, scripts, and images.
*/

"use strict";

// Exporting an object containing pre-configured HTTP header definitions
module.exports = {
  // Used for standard web pages
  html: {
    "Content-Type": "text/html",
  },
  // Used for raw text files
  text: {
    "Content-Type": "text/plain",
  },
  // Used for client-side scripts
  js: {
    "Content-Type": "text/javascript", // Note: text/javascript is the standard
  },
  // Used for JPEG photographic images
  jpg: {
    "Content-Type": "image/jpg",
  },
  // Used for PNG images with transparency
  png: {
    "Content-Type": "image/png",
  },
  // Used for Cascading Style Sheets
  css: {
    "Content-Type": "text/css",
  },
};

/**
 * TECHNICAL NOTES:
 * 1. module.exports: This allows other files (like main.js) to access this data
 * using: const contentTypes = require("./contentTypes");
 * * 2. MIME Types: "Multipurpose Internet Mail Extensions" are labels that
 * tell the browser if it's looking at an image it should render or a
 * script it should execute.
 */

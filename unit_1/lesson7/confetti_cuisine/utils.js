/* OVERVIEW:
  This is the Utility Module for file operations:
  1. Helper Function: getFile simplifies the process of reading and serving assets.
  2. Error Management: Specifically handles cases where files cannot be found or read.
  3. Non-Blocking I/O: Uses the asynchronous 'fs.readFile' to maintain server speed.
*/

"use strict";

const fs = require("fs"), // Node.js built-in module for interacting with the file system
  httpStatus = require("http-status-codes"), // Library for standardized status codes
  contentTypes = require("./contentTypes"); // Local module for MIME type headers

module.exports = {
  /**
   * getFile: Reads a file from the local directory and sends it as a response.
   * @param {string} file - The path to the file (relative to project root).
   * @param {object} res - The HTTP response object.
   */
  getFile: (file, res) => {
    // Look for the file on the hard drive
    fs.readFile(`./${file}`, (error, data) => {
      if (error) {
        // If the file is missing or locked, send a 500 status code
        res.writeHead(httpStatus.INTERNAL_SERVER_ERROR, contentTypes.html);
        res.end("There was an error serving content!");
        return; // Exit the function to prevent res.end(data) from running
      }
      // If successful, send the file data (images, text, or code) to the browser
      res.end(data);
    });
  },
};

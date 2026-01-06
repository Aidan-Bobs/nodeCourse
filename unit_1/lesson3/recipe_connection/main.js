/* OVERVIEW:
  This script demonstrates working with external Node.js modules:
  1. Integration: Importing the 'cities' library.
  2. Functionality: Using a lookup method to find geographic data.
  3. Output: Displaying a structured object containing city details.
*/

// Import the 'cities' library to gain access to its database and methods
const cities = require("cities");

// Use the zip_lookup method to find information associated with the ZIP code "10016"
// This returns an object containing keys like 'city', 'state', 'latitude', and 'longitude'
let myCity = cities.zip_lookup("10016");

// Output the resulting object to the console
console.log(myCity);

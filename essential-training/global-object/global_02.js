// Common Module JS
const path = require("path");

// This path point directly to the directory where the file is located.
console.log(__dirname);
console.log(
  `The file name is ${path.basename(__filename)}`
);

for (let key in global) {
  console.log(key);
}
const assert = require("assert");
const fs = require("fs");

assert.ok(fs.existsSync("./index.js"), "index.js is missing");

console.log("Test passed!");
const d = require("./dedupe.js"), assert = require("assert");
const rows = [{e:"A@x.com",n:"1"},{e:" a@x.com ",n:"2"},{e:"",n:"3"},{e:"",n:"4"},{e:"b@x.com",n:"5"}];
assert.equal(d(rows, ["e"], true).length, 4);   // loose: A@x.com == a@x.com; blanks kept
assert.equal(d(rows, ["e"], false).length, 5);  // exact
assert.equal(d(rows, ["e","n"], true).length, 5);
assert.equal(d.csvText("a,b"), "a,b"); assert.equal(d.csvText("café"), "\ufeffcafé");
console.log("ok");

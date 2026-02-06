let hello = "Hello World from Node.js";

// This command is going to console 'undefined' because variables are scoped to this file/module
// console.log(global.hello);

// This command is going to console 'Hello World from Node.js' because variables are scoped to this file/module
console.log(hello);

// We can use javascript in this file because nodejs use Chrome V8 interpreter/engine.
let justNode = hello.slice (17);
console.log(`Who let the ${justNode} out?`);
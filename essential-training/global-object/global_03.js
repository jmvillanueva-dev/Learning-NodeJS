// process-object

// One of the things that we can do with the process object is collect information from the terminal
// This information is store in the process.argv
// console.log(process.argv);

function grab(flag){
  let indexAfterFlag = process.argv.indexOf(flag) + 1;
  return process.argv[indexAfterFlag];
}

let greeting = grab("--greeting");
let user = grab("--user");

console.log(greeting);
console.log(user);



// process-object

// Another feature of process objets is standar input/output
// This two option offer a solid communicate with the process while it's running. 

process.stdout.write("Hello \n");

const questions = [
  "What is your name?",
  "What would you rather be doing?",
  "What is your preferred programming language"
]

const answers = [];

function ask( i = 0 ) {
  process.stdout.write(`\n\n ${questions[i]}`);
  process.stdout.write(` > `);
}

ask();

// Event listeners
process.stdin.on("data", function(data) {
  answers.push(data.toString().trim());
  if (answers.length < questions.length) {
    ask(answers.length);
  } else {
    process.exit();
  }
});

process.on ("exit", function() {
  process.stdout.write("\n\n");
  process.stdout.write(
    `Go ${answers[1]} ${answers[0]} you can finish writing ${answers[2]} later`);
})





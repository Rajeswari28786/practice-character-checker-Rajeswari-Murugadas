const readline = require('readline-sync');
let phrase = readline.question("Enter a word or phrase ");
console.log(phrase);
let index = readline.questionInt("Enter an index number: ");
let character = phrase[index];
console.log("Character at index " + index + " is: " + character);
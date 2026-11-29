// Joshua Soriano Rosario
// IV BSIT B
// N2
// 11/29/2026

const operations = require("./operations");
const formatResult = require("./formatter");

const path = require("path");

const args = process.argv.slice(2);

const operation = args[0];
const x = Number(args[1]);
const y = Number(args[2]);

console.log("Calculator:", path.basename(__filename));

if (args.length !== 3 || isNaN(x) || isNaN(y)) {
    console.log("Error: Please enter an operation and two valid numbers.");

} else if (operation === "divide" && y === 0) {
    console.log("Error: Cannot divide by zero.");

} else if (!operations[operation]) {
    console.log("Error: Unknown operation.");

} else {
    const result = operations[operation](x, y);

    console.log(formatResult(operation, x, y, result));
}

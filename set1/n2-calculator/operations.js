// Joshua Soriano Rosario
// IV BSIT B
// N2
// 11/29/2026

const add = (x, y) => x + y;

const subtract = (x, y) => x - y;

const multiply = (x, y) => x * y;

const divide = (x, y) => {
    if (y === 0){
        return ("!!!cannot divide by zero!!!")
    }

    return x/y;
};

const average = (x,y) => (x + y) / 2;

module.exports = {
    add,
    subtract,
    multiply,
    divide,
    average
};
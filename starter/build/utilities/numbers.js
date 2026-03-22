"use strict";
// multiply
Object.defineProperty(exports, "__esModule", { value: true });
exports.square = exports.subtract = exports.divide = exports.sum = exports.multiply = void 0;
const multiply = (num1, num2) => {
    return num1 * num2;
};
exports.multiply = multiply;
// add
const sum = (num1, num2) => {
    return num1 + num2;
};
exports.sum = sum;
// divide
const divide = (num1, num2) => {
    return num1 / num2;
};
exports.divide = divide;
// subtract
const subtract = (num1, num2) => {
    return num1 - num2;
};
exports.subtract = subtract;
// square
const square = (num) => {
    return num * num;
};
exports.square = square;
exports.default = {
    multiply: exports.multiply,
    subtract: exports.subtract,
    divide: exports.divide,
    sum: exports.sum,
    square: exports.square
};
